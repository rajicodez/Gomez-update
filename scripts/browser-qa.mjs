import assert from "node:assert/strict";
import { execFileSync, spawn } from "node:child_process";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";

const edgeCandidates = [
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
];

let browserPath = null;
for (const candidate of edgeCandidates) {
  try {
    await fs.access(candidate);
    browserPath = candidate;
    break;
  } catch {
    // Check next candidate
  }
}

if (!browserPath) {
  throw new Error("No supported Chromium/Edge executable found for browser QA");
}

const base = process.argv[2] || "http://127.0.0.1:3100";
const userDataDir = await fs.mkdtemp(path.join(os.tmpdir(), "gomez-edge-"));
const debugPort = 9300 + Math.floor(Math.random() * 500);

const browserProc = spawn(
  browserPath,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-sandbox",
    "--disable-extensions",
    "--no-first-run",
    "--no-proxy-server",
    "--disable-background-networking",
    "--remote-allow-origins=*",
    `--remote-debugging-port=${debugPort}`,
    `--user-data-dir=${userDataDir}`,
    "about:blank",
  ],
  { stdio: "ignore" }
);

async function waitForCdp() {
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${debugPort}/json/list`);
      const targets = await res.json();
      const page = targets.find((t) => t.type === "page");
      if (page?.webSocketDebuggerUrl) return page.webSocketDebuggerUrl;
    } catch {
      // Wait for browser CDP port to become ready
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error("Timed out waiting for browser CDP");
}

class CdpClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.events = [];
    this.ws.onmessage = (msg) => {
      const data = JSON.parse(msg.data);
      if (data.id && this.pending.has(data.id)) {
        const { resolve, reject } = this.pending.get(data.id);
        this.pending.delete(data.id);
        if (data.error) reject(new Error(data.error.message));
        else resolve(data.result);
      } else if (data.method) {
        this.events.push(data);
      }
    };
    this.ws.onclose = () => {
      for (const { reject } of this.pending.values()) {
        reject(new Error("CDP WebSocket closed"));
      }
      this.pending.clear();
    };
  }
  async connect() {
    await new Promise((resolve, reject) => {
      this.ws.onopen = resolve;
      this.ws.onerror = (err) => reject(new Error("CDP WebSocket error: " + (err?.message || "failed")));
    });
    await this.send("Page.enable");
    await this.send("Runtime.enable");
    await this.send("Log.enable");
  }
  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        if (this.pending.has(id)) {
          this.pending.delete(id);
          reject(new Error(`CDP timeout calling ${method}`));
        }
      }, 20000);
      this.pending.set(id, {
        resolve: (val) => { clearTimeout(timer); resolve(val); },
        reject: (err) => { clearTimeout(timer); reject(err); },
      });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  async navigate(url) {
    this.events = [];
    const loadPromise = new Promise((resolve) => {
      const started = Date.now();
      const timer = setInterval(() => {
        if (
          this.events.some(
            (e) => e.method === "Page.domContentEventFired" || e.method === "Page.loadEventFired"
          ) ||
          Date.now() - started > 6000
        ) {
          clearInterval(timer);
          resolve();
        }
      }, 50);
    });
    await this.send("Page.navigate", { url });
    await loadPromise;
    await new Promise((r) => setTimeout(r, 150));
  }
  async eval(expression) {
    const res = await this.send("Runtime.evaluate", {
      expression,
      returnByValue: true,
      awaitPromise: true,
    });
    if (res.exceptionDetails) {
      throw new Error("JS eval error: " + JSON.stringify(res.exceptionDetails));
    }
    return res.result?.value;
  }
  async setViewport(width, height = 900) {
    await this.send("Emulation.setDeviceMetricsOverride", {
      width,
      height,
      deviceScaleFactor: 1,
      mobile: width < 768,
    });
    await new Promise((r) => setTimeout(r, 40));
  }
  close() {
    this.ws.close();
  }
}

try {
  const wsUrl = await waitForCdp();
  const cdp = new CdpClient(wsUrl);
  await cdp.connect();

  const viewports = [320, 375, 390, 768, 1024, 1440];
  const sampleRoutes = [
    "/",
    "/about",
    "/services",
    "/doctors",
    "/doctors/shakthiraj",
    "/doctors/thimali-kiriella",
    "/doctors/kanishka-samarasinghe",
    "/branches/hanwella",
    "/branches/hanwella/doctors/rashanthi-perera",
    "/branches/hanwella/doctors/poorna-weerasinghe",
    "/branches/hanwella/doctors/heshani-de-silva",
    "/branches/hanwella/doctors/ajith-dissanayake",
    "/branches/hanwella/doctors/ruwanthi-jayasekara",
    "/health-packages",
    "/health-packages/a",
    "/collecting-centers",
    "/promotion",
    "/event",
    "/careers",
    "/contact",
  ];

  const overflowFailures = [];
  const consoleErrors = [];

  for (const route of sampleRoutes) {
    process.stderr.write(`Checking ${route}...\n`);
    await cdp.navigate(base + route);
    for (const width of viewports) {
      await cdp.setViewport(width, 900);
      const metrics = await cdp.eval(`({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
        h1Count: document.querySelectorAll('h1').length,
        hasNav: document.querySelectorAll('header a, header button').length > 0
      })`);
      if (metrics.scrollWidth > metrics.clientWidth + 1) {
        overflowFailures.push({ route, width, ...metrics });
      }
      assert.equal(metrics.h1Count, 1, `${route} at ${width}px h1Count`);
      assert(metrics.hasNav, `${route} at ${width}px nav`);
    }
    const pageErrors = cdp.events.filter(
      (e) =>
        e.method === "Runtime.exceptionThrown" ||
        (e.method === "Log.entryAdded" &&
          e.params?.entry?.level === "error" &&
          !String(e.params?.entry?.url || "").includes("/_vercel/") &&
          !String(e.params?.entry?.text || "").includes("/_vercel/"))
    );
    for (const err of pageErrors) consoleErrors.push({ route, err });
  }

  // Test interactive flows at 1440px
  process.stderr.write("Running interactive flows...\n");
  await cdp.setViewport(1440, 900);

  // 1. Booking modal open + Escape close on /doctors/thimali-kiriella
  await cdp.navigate(base + "/doctors/thimali-kiriella");
  await cdp.eval(`document.querySelector('button[aria-haspopup="dialog"]').click()`);
  await new Promise((r) => setTimeout(r, 150));
  const dialogVisible = await cdp.eval(`!!document.querySelector('[role="dialog"]')`);
  assert.equal(dialogVisible, true, "Booking modal opens");
  await cdp.send("Input.dispatchKeyEvent", {
    type: "keyDown",
    key: "Escape",
    windowsVirtualKeyCode: 27,
  });
  await new Promise((r) => setTimeout(r, 150));
  const dialogClosed = await cdp.eval(`!document.querySelector('[role="dialog"]')`);
  assert.equal(dialogClosed, true, "Booking modal closes on Escape");

  // 2. Doctor directory search & specialty filter
  await cdp.navigate(base + "/doctors");
  const initialCount = await cdp.eval(
    `document.querySelectorAll('#doctor-results-grid > div').length`
  );
  assert.equal(initialCount, 32, "32 initial doctor cards");

  const setInputScript = (selector, value) => `(() => {
    const el = document.querySelector(${JSON.stringify(selector)});
    const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
    setter.call(el, ${JSON.stringify(value)});
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  })()`;

  await cdp.eval(
    setInputScript(
      'input[aria-label="Search doctors by name, specialty or hospital"]',
      "Awissawella"
    )
  );
  await new Promise((r) => setTimeout(r, 150));
  const awissawellaCount = await cdp.eval(
    `document.querySelectorAll('#doctor-results-grid > div').length`
  );
  assert.equal(awissawellaCount, 21, "Awissawella search finds 21 affiliations");

  await cdp.eval(
    setInputScript(
      'input[aria-label="Search doctors by name, specialty or hospital"]',
      "Dr. Thimali"
    )
  );
  await new Promise((r) => setTimeout(r, 150));
  const thimaliCount = await cdp.eval(
    `document.querySelectorAll('#doctor-results-grid > div').length`
  );
  assert.equal(thimaliCount, 1, "Thimali search finds 1 doctor");

  // 3. Hanwella branch table search & profile links
  await cdp.navigate(base + "/branches/hanwella");
  const hanwellaRows = await cdp.eval(`document.querySelectorAll('table tbody tr').length`);
  assert.equal(hanwellaRows, 31, "31 Hanwella specialists");
  const hanwellaLinks = await cdp.eval(
    `Array.from(document.querySelectorAll('table tbody a')).map(a => a.getAttribute('href'))`
  );
  assert.equal(hanwellaLinks.length, 5, "5 Hanwella profile links in table");

  await cdp.eval(
    setInputScript(
      'input[aria-label="Search visiting specialists by name, specialty or hospital"]',
      "gynaecologist"
    )
  );
  await new Promise((r) => setTimeout(r, 150));
  const gynaeRows = await cdp.eval(`document.querySelectorAll('table tbody tr').length`);
  assert.equal(gynaeRows, 3, "Gynaecologist search finds Rashanthi + 2 VOGs");

  // 4. Contact page disabled form
  process.stderr.write("Checking contact & mobile menu...\n");
  await cdp.navigate(base + "/contact");
  const contactDisabled = await cdp.eval(
    `document.querySelector('form button[type="submit"]')?.disabled === true`
  );
  assert.equal(contactDisabled, true, "Contact submit remains disabled");

  // 5. Mobile menu toggle at 390px
  await cdp.setViewport(390, 844);
  await cdp.navigate(base + "/");
  await cdp.eval(`document.querySelector('button[aria-label="Open menu"]').click()`);
  await new Promise((r) => setTimeout(r, 200));
  const menuExpanded = await cdp.eval(
    `document.querySelector('button[aria-label="Close menu"]')?.getAttribute('aria-expanded') === 'true'`
  );
  assert.equal(menuExpanded, true, "Mobile menu opens cleanly");

  assert.deepEqual(overflowFailures, [], "Overflow failures: " + JSON.stringify(overflowFailures));
  assert.deepEqual(consoleErrors, [], "Console errors: " + JSON.stringify(consoleErrors));

  console.log(
    JSON.stringify(
      {
        passed: true,
        routesChecked: sampleRoutes.length,
        viewportsChecked: viewports,
        totalViewportChecks: sampleRoutes.length * viewports.length,
        overflowFailures: 0,
        consoleErrors: 0,
        interactiveChecks: {
          bookingModalOpenAndEscape: true,
          doctorDirectoryCount: initialCount,
          awissawellaSearchCount: awissawellaCount,
          thimaliSearchCount: thimaliCount,
          hanwellaTableRows: hanwellaRows,
          hanwellaProfileLinks: hanwellaLinks.length,
          hanwellaGynaeSynonymRows: gynaeRows,
          contactFormDisabled: contactDisabled,
          mobileMenuToggle: menuExpanded,
        },
      },
      null,
      2
    )
  );

  cdp.close();
} finally {
  if (process.platform === "win32" && browserProc.pid) {
    try {
      execFileSync("taskkill", ["/F", "/T", "/PID", String(browserProc.pid)], { stdio: "ignore" });
    } catch {
      browserProc.kill("SIGKILL");
    }
  } else {
    browserProc.kill("SIGKILL");
  }
  await fs.rm(userDataDir, { recursive: true, force: true }).catch(() => {});
}
