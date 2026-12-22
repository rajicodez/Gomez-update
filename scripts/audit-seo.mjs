import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';
import ts from 'typescript';

const require = createRequire(import.meta.url);
const cache = new Map();
async function loadTs(file) {
  const resolved = path.resolve(file);
  if (cache.has(resolved)) return cache.get(resolved);
  const mod = { exports: {} };
  cache.set(resolved, mod.exports);
  const source = await fs.readFile(resolved, 'utf8');
  const transpiled = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  }).outputText;

  // Synchronous preload of local @/ imports via regex scan isn't needed if we preload in dependency order;
  // use fs.readFileSync inside custom require.
  const fsSync = require('node:fs');
  const syncLoad = (targetPath) => {
    const abs = path.resolve(targetPath);
    if (cache.has(abs)) return cache.get(abs);
    const m = { exports: {} };
    cache.set(abs, m.exports);
    const src = fsSync.readFileSync(abs, 'utf8');
    new Function('require', 'module', 'exports', ts.transpileModule(src, {
      compilerOptions: { module: ts.ModuleKind.CommonJS },
    }).outputText)(
      (id) => id.startsWith('@/') ? syncLoad(path.resolve('src', id.slice(2) + '.ts'))
        : id.startsWith('.') ? syncLoad(path.resolve(path.dirname(abs), id + '.ts'))
        : require(id),
      m,
      m.exports
    );
    return m.exports;
  };

  new Function('require', 'module', 'exports', transpiled)(
    (id) => id.startsWith('@/') ? syncLoad(path.resolve('src', id.slice(2) + '.ts'))
      : id.startsWith('.') ? syncLoad(path.resolve(path.dirname(resolved), id + '.ts'))
      : require(id),
    mod,
    mod.exports
  );
  return mod.exports;
}

const { doctors, getDoctorSlug, getSpecialtyDisplayName } = await loadTs('src/data/doctors.ts');
const { branches } = await loadTs('src/data/branches.ts');
const { getEligibleBranchDoctors, isIndexableMainDoctor } = await loadTs('src/lib/doctor-profiles.ts');

// Run against a production build: npm run start -- --port 3100
// Then: node scripts/audit-seo.mjs http://127.0.0.1:3100
const base = process.argv[2] || 'http://127.0.0.1:3100';
const production = 'https://gomezhospital.com';
const decode = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const attrs = tag => Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(m => [m[1], decode(m[2])]));
const tags = (html, name) => [...html.matchAll(new RegExp('<' + name + '\\b[^>]*>', 'g'))].map(m => attrs(m[0]));
const visibleHtml = html => html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '');
const text = html => decode(visibleHtml(html).replace(/<[^>]*>/g, ' '));
const get = async pathUrl => { const response = await fetch(base + pathUrl); assert.equal(response.status, 200, pathUrl); return response.text(); };

const doctorNames = doctors.map(doctor => doctor.name);
assert.equal(new Set(doctorNames).size, doctorNames.length, 'Unique doctor names');
const doctorSlugs = doctors.filter(isIndexableMainDoctor).map(getDoctorSlug);
const hanwellaBranch = branches.find(b => b.slug === 'hanwella');
const eligibleBranchDoctors = getEligibleBranchDoctors(hanwellaBranch);
const branchProfilePaths = eligibleBranchDoctors.map(d => `/branches/hanwella/doctors/${getDoctorSlug(d.name)}`);

const sitemap = await get('/sitemap.xml');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => decode(m[1]));
assert.equal(new Set(urls).size, urls.length, 'Duplicate sitemap URLs');
const routes = urls.map(url => { assert.equal(new URL(url).origin, production); return new URL(url).pathname; });

const expected = [
  '/', '/about', '/services', '/doctors', '/health-packages', '/branches/hanwella', '/promotion', '/event', '/careers', '/contact', '/collecting-centers',
  ...'abcdefghi'.split('').map(id => '/health-packages/' + id),
  ...doctorSlugs.map(slug => '/doctors/' + slug),
  ...branchProfilePaths,
];
assert.deepEqual([...routes].sort(), expected.sort(), 'Sitemap route coverage');

const pages = new Map(await Promise.all(routes.map(async pathUrl => [pathUrl, await get(pathUrl)])));
const titles = new Set(), descriptions = new Set(), links = new Set();
const result = [];
const badPhrases = [
  /specialist ENT Specialist/i,
  /specialist Cardiologist/i,
  /specialist Consultant Physician/i,
  /specialist Family Doctor/i,
  /CardiologistConsultants/i,
  /Consultant Physician Consultants/i,
  /All Orthopaedic Consultants/i,
];

for (const [pathUrl, html] of pages) {
  const title = decode(html.match(/<title>([^<]+)<\/title>/)?.[1] || '');
  assert(title.includes('Gomez Hospital'), pathUrl + ': branded title');
  assert(!titles.has(title), pathUrl + ': duplicate title: ' + title); titles.add(title);
  const meta = tags(html, 'meta');
  const description = meta.find(m => m.name === 'description')?.content;
  assert(description, pathUrl + ': description');
  assert(!descriptions.has(description), pathUrl + ': duplicate description: ' + description); descriptions.add(description);
  assert(!meta.some(m => ['robots', 'googlebot'].includes(m.name) && /noindex/.test(m.content)), pathUrl + ': indexability');
  const canonical = tags(html, 'link').filter(m => m.rel === 'canonical');
  assert.equal(canonical.length, 1, pathUrl + ': canonical count');
  assert.equal(new URL(canonical[0].href).href, new URL(production + pathUrl).href, pathUrl + ': canonical');
  assert.equal(new URL(meta.find(m => m.property === 'og:url')?.content).href, new URL(production + pathUrl).href, pathUrl + ': OG URL');
  assert.equal(meta.find(m => m.property === 'og:title')?.content, title, pathUrl + ': OG title');
  assert.equal(meta.find(m => m.name === 'twitter:card')?.content, 'summary_large_image', pathUrl + ': Twitter card');
  const ogImage = meta.find(m => m.property === 'og:image')?.content;
  assert(ogImage?.startsWith(production + '/images/'), pathUrl + ': hospital social image');
  await fs.access('public' + new URL(ogImage).pathname);

  const content = visibleHtml(html);
  const pageText = text(html);
  for (const bad of badPhrases) {
    assert(!bad.test(title), `${pathUrl}: awkward title phrase (${bad})`);
    assert(!bad.test(description), `${pathUrl}: awkward description phrase (${bad})`);
    assert(!bad.test(pageText), `${pathUrl}: awkward body phrase (${bad})`);
  }

  assert.equal((content.match(/<h1\b/g) || []).length, 1, pathUrl + ': one h1');
  let headingLevel = 0;
  for (const heading of content.matchAll(/<h([1-6])\b/g)) {
    const level = Number(heading[1]);
    assert(level <= headingLevel + 1, pathUrl + ': skipped heading level h' + level);
    headingLevel = level;
  }
  for (const input of [...tags(content, 'input'), ...tags(content, 'select'), ...tags(content, 'textarea')]) {
    assert(input['aria-label'] || input['aria-labelledby'] || input.type === 'hidden', pathUrl + ': accessible form control');
  }
  for (const image of tags(content, 'img')) {
    assert('alt' in image, pathUrl + ': missing image alt');
    const url = new URL(image.src, production);
    const imagePath = url.pathname === '/_next/image' ? url.searchParams.get('url') : url.pathname;
    if (imagePath?.startsWith('/images/')) await fs.access('public' + decodeURIComponent(imagePath));
  }
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]));
  assert(schemas.some(s => s['@graph']?.some(n => n['@type'] === 'Hospital')), pathUrl + ': Hospital schema');
  if (pathUrl !== '/') assert(schemas.some(s => s['@type'] === 'BreadcrumbList'), pathUrl + ': breadcrumbs');

  const isMainDoctor = pathUrl.startsWith('/doctors/') && pathUrl !== '/doctors';
  const isBranchDoctor = /^\/branches\/[^/]+\/doctors\/[^/]+$/.test(pathUrl);
  if (isMainDoctor || isBranchDoctor) {
    const person = schemas.find(s => s['@type'] === 'Person');
    assert(person, pathUrl + ': Person schema present');
    assert.equal(person['@id'], production + pathUrl + '#doctor', pathUrl + ': Person @id');
    assert(person.jobTitle, pathUrl + ': Person jobTitle');
    assert(person.url, pathUrl + ': Person url');
    assert(person.workLocation?.['@id'], pathUrl + ': Person workLocation @id');
    if (isMainDoctor) {
      assert.equal(person.workLocation['@id'], production + '/#hospital', pathUrl + ': main workLocation');
      assert(title.includes('Avissawella'), pathUrl + ': Avissawella in title');
    } else {
      assert.equal(person.workLocation['@id'], production + '/branches/hanwella#clinic', pathUrl + ': Hanwella workLocation');
      assert(pageText.includes('93/4/1, Main Street, Hanwella'), pathUrl + ': Hanwella address');
      assert(pageText.includes('036 225 0550'), pathUrl + ': Hanwella phone');
      assert(person.affiliation?.name, pathUrl + ': Hanwella profile affiliation');
    }
    if (person.affiliation) {
      assert(!person.affiliation.name.toLowerCase().includes('please contact'), pathUrl + ': confirmed affiliation only');
    }
    assert(!schemas.some(s => s['@type'] === 'Physician'), pathUrl + ': do not use Physician schema for individual doctors');
    const webPage = schemas.find(s => s['@type'] === 'WebPage');
    assert.equal(webPage?.mainEntity?.['@id'], person['@id'], pathUrl + ': WebPage mainEntity links to Person');
  }

  for (const a of tags(content, 'a')) {
    const href = a.href; if (!href || (/^(tel:|mailto:|https?:)/.test(href) || href.startsWith('//'))) continue;
    assert.notEqual(href, '#', pathUrl + ': placeholder link');
    links.add(href);
    const target = new URL(href, production);
    assert(pages.has(target.pathname), pathUrl + ': invalid internal route ' + href);
    if (target.hash) {
      const ids = [...visibleHtml(pages.get(target.pathname)).matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
      assert(ids.includes(decodeURIComponent(target.hash.slice(1))), pathUrl + ': missing anchor ' + href);
    }
  }
  assert(schemas.some(s => ['WebPage', 'AboutPage', 'ContactPage'].includes(s['@type'])), pathUrl + ': page entity');
  assert(!schemas.some(s => s['@type'] === 'AggregateRating' || s.aggregateRating), pathUrl + ': no invented ratings');
  result.push({ path: pathUrl, title, description, canonical: canonical[0].href, h1Count: 1, htmlBytes: Buffer.byteLength(html), schemas: schemas.map(s => s['@type'] || s['@graph'].map(n => n['@type'])) });
}

// Doctor list page checks
const doctorText = text(pages.get('/doctors'));
for (const name of doctorNames) assert(doctorText.includes(name), 'Doctor missing from initial HTML: ' + name);
for (const doctor of doctors) {
  assert(doctorText.includes(getSpecialtyDisplayName(doctor.specialty)), 'Specialty missing: ' + doctor.specialty);
  assert(doctorText.includes(doctor.hospital), 'Hospital missing: ' + doctor.name);
}
assert(pages.get('/').includes('href="/doctors"'), 'Homepage body links to /doctors');

// ItemList schema on /doctors checks
const doctorPageSchemas = [...pages.get('/doctors').matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]));
const itemList = doctorPageSchemas.find(s => s['@type'] === 'ItemList');
assert(itemList, '/doctors: ItemList schema present');
assert.equal(itemList.itemListElement.length, doctorNames.length, '/doctors: all doctors in ItemList');
for (const item of itemList.itemListElement) {
  assert(item.url.startsWith(production + '/doctors/'), 'ItemList item url');
  assert.equal(item.item['@type'], 'Person', 'ItemList item Person type');
  assert(item.item['@id'], 'ItemList item @id');
  assert.equal(item.item.workLocation?.['@id'], production + '/#hospital', 'ItemList Person workLocation');
  if (item.item.affiliation) {
    assert(!item.item.affiliation.name.toLowerCase().includes('please contact'), 'ItemList confirmed affiliation only');
  }
}

// Branch and package checks
const branchSource = await fs.readFile('src/data/branches.ts', 'utf8');
const branchNames = [...branchSource.matchAll(/name: "((?:Dr\.|Mr\.)[^"]+)"/g)].map(m => m[1]);
const hanwellaHtml = pages.get('/branches/hanwella');
for (const name of branchNames) assert(text(hanwellaHtml).includes(name), 'Branch specialist missing: ' + name);
assert.equal(new Set(branchNames).size, branchNames.length, 'Unique branch specialist names');
for (const branchPath of branchProfilePaths) {
  assert(hanwellaHtml.includes(`href="${branchPath}"`), 'Hanwella table links to branch doctor profile: ' + branchPath);
}
const branchSchemas = [...hanwellaHtml.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]));
const branchList = branchSchemas.find(s => s['@type'] === 'ItemList');
assert.equal(branchList?.numberOfItems, branchNames.length, 'Hanwella schema count');
assert.equal(branchList.itemListElement.length, branchNames.length, 'Hanwella schema coverage');
const relocated = [
  ['Dr. Rashanthi Perera', 'Obstetrician and Gynaecologist', 'Ninewells Hospital, Colombo', '/branches/hanwella/doctors/rashanthi-perera'],
  ['Dr. Poorna Weerasinghe', 'Dermatologist', 'DGH - Negombo', '/branches/hanwella/doctors/poorna-weerasinghe'],
  ['Dr. Heshani De Silva', 'Chest Physician', 'Nawalapitiya Base Hospital', '/branches/hanwella/doctors/heshani-de-silva'],
  ['Dr. Ajith Dissanayake', 'Cardiologist', 'Teaching Hospital Ragama', '/branches/hanwella/doctors/ajith-dissanayake'],
];
for (const [name, specialty, hospital, profilePath] of relocated) {
  assert(!doctorText.includes(name), 'Relocated doctor on main directory: ' + name);
  const entry = branchList.itemListElement.find(item => item.item.name === name);
  assert.equal(entry?.url, production + profilePath, name + ': branch ListItem url');
  const person = entry?.item;
  assert.equal(person?.['@id'], production + profilePath + '#doctor', name + ': branch Person @id');
  assert.equal(person?.jobTitle, specialty, name + ': specialty');
  assert.equal(person?.affiliation.name, hospital, name + ': hospital');
  assert.equal(person?.workLocation['@id'], production + '/branches/hanwella#clinic', name + ': branch');
  for (const field of [name, specialty, hospital]) assert(text(hanwellaHtml).includes(field), 'Hanwella visible text: ' + field);
}
const packageSource = await fs.readFile('src/data/packages.ts', 'utf8');
const prices = [...packageSource.matchAll(/price: "([^"]+)"/g)].map(m => m[1]);
for (const [index, id] of [...'abcdefghi'].entries()) {
  assert(text(pages.get('/health-packages/' + id)).includes(prices[index]), 'Package price missing: ' + id);
  assert(text(pages.get('/health-packages')).includes('Package ' + id.toUpperCase()), 'Package listing missing: ' + id);
}

const robots = await get('/robots.txt');
assert.match(robots, /Allow: \//); assert(!/Disallow: \/(?:\s|$)/.test(robots));
assert(robots.includes('Sitemap: ' + production + '/sitemap.xml'));
for (const iconPath of ['/favicon.ico', '/icon.png', '/apple-icon.png']) { const res = await fetch(base + iconPath); assert.equal(res.status, 200, iconPath); }

// Security headers check
const homeHeaders = (await fetch(base + '/')).headers;
assert.equal(homeHeaders.get('x-content-type-options'), 'nosniff', 'X-Content-Type-Options header');
assert.equal(homeHeaders.get('referrer-policy'), 'strict-origin-when-cross-origin', 'Referrer-Policy header');
assert.equal(homeHeaders.get('x-frame-options'), 'SAMEORIGIN', 'X-Frame-Options header');

// 404 tests (including thin/duplicate branch doctor exclusions)
for (const missingPath of [
  '/branches/nonexistent',
  '/health-packages/nonexistent',
  '/services/nonexistent',
  '/doctors/nonexistent',
  '/branches',
  '/branches/hanwella/doctors/nonexistent',
  '/branches/hanwella/doctors/manivannan',
  '/branches/hanwella/doctors/pradeep-gunasekara',
]) {
  const res = await fetch(base + missingPath);
  assert.equal(res.status, 404, missingPath);
  assert((await res.text()).includes('noindex'), missingPath + ': 404 noindex');
}

// Trailing slash redirect tests
for (const slashPath of ['/doctors/', '/services/', '/branches/hanwella/']) {
  const res = await fetch(base + slashPath, { redirect: 'manual' });
  assert.equal(res.status, 308, slashPath + ': trailing slash redirect');
}

// Historical doctor slug redirects (single-hop direct permanent redirects)
const redirects = [
  ['/doctors/rashanthi-perera', '/branches/hanwella/doctors/rashanthi-perera'],
  ['/doctors/rashanthie-perera', '/branches/hanwella/doctors/rashanthi-perera'],
  ['/doctors/poorna-weerasinghe', '/branches/hanwella/doctors/poorna-weerasinghe'],
  ['/doctors/heshani-de-silva', '/branches/hanwella/doctors/heshani-de-silva'],
  ['/doctors/ajith-dissanayake', '/branches/hanwella/doctors/ajith-dissanayake'],
  ['/doctors/v-g-abeywickrama', '/doctors/vg-abeywickrama'],
  ['/doctors/a-w-p-manjula', '/doctors/awp-manjula'],
  ['/doctors/tharaka-nanayakkara', '/doctors/tharaka-s-nanayakkara'],
  ['/doctors/lilani-weerasekara', '/doctors/lilani-p-weerasekara'],
];
for (const [src, dest] of redirects) {
  const res = await fetch(base + src, { redirect: 'manual' });
  assert.equal(res.status, 308, `Redirect status 308 for ${src}`);
  assert.equal(res.headers.get('location'), dest, `Redirect location for ${src}`);
  const target = new URL(dest, base);
  const targetRes = await fetch(target, { redirect: 'manual' });
  assert.equal(targetRes.status, 200, 'Redirect must land directly on HTTP 200 without chain: ' + src);
  if (target.hash) assert(pages.get(target.pathname).includes('id="' + target.hash.slice(1) + '"'), 'Redirect anchor exists');
}

const queryPage = await get('/doctors?q=Sandamali&specialty=Family%20Doctor');
assert.equal(tags(queryPage, 'link').find(l => l.rel === 'canonical')?.href, production + '/doctors');
for (const name of doctorNames) assert(text(queryPage).includes(name), 'Query page initial directory: ' + name);
for (const query of ['?q=Shakthiraj', '?specialty=Cardiologist', '?q=Thimali&specialty=ENT%20Specialist']) {
  const response = await fetch(base + '/doctors' + query);
  assert.equal(response.status, 200, 'Search remains available');
  assert.equal(response.headers.get('x-robots-tag'), 'noindex, follow', 'Search variant noindex: ' + query);
}
const emptyQueryPage = await get('/doctors?q=&specialty=');
assert.equal(tags(emptyQueryPage, 'link').find(l => l.rel === 'canonical')?.href, production + '/doctors', 'Empty filters canonicalize to full directory');
const contactPage = pages.get('/contact');
assert(text(contactPage).includes('This form does not send messages.'), 'Contact delivery limitation is visible');
assert(!text(contactPage).includes('Message Sent'), 'No unsupported delivery success claim');
assert(tags(contactPage, 'button').some(button => button.type === 'submit' && 'disabled' in button), 'Unconfigured contact submission is disabled');
assert(!(await fetch(base + '/doctors')).headers.get('x-robots-tag')?.includes('noindex'), 'Main directory remains indexable');

const report = {
  passed: true,
  publicPages: routes.length,
  doctorNames: doctorNames.length,
  branchSpecialists: branchNames.length,
  branchDoctorProfiles: branchProfilePaths.length,
  packages: prices.length,
  internalLinks: links.size,
  robots,
  doctorProfilesTested: doctorSlugs.length + branchProfilePaths.length,
  redirectsTested: redirects.length,
  metadata: result,
};
if (process.argv[3]) await fs.writeFile(process.argv[3], JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify({ ...report, metadata: `${result.length} unique page metadata records validated` }, null, 2));
