import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { createRequire } from 'node:module';
import ts from 'typescript';

const require = createRequire(import.meta.url);
const doctorModule = { exports: {} };
const doctorSource = await fs.readFile('src/data/doctors.ts', 'utf8');
new Function('require', 'module', 'exports', ts.transpileModule(doctorSource, {
  compilerOptions: { module: ts.ModuleKind.CommonJS },
}).outputText)(require, doctorModule, doctorModule.exports);
const { doctors, getSpecialtyDisplayName } = doctorModule.exports;

// Run against a production build: npm run start -- --port 3100
// Then: node scripts/audit-seo.mjs http://127.0.0.1:3100
const base = process.argv[2] || 'http://127.0.0.1:3100';
const production = 'https://gomezhospital.com';
const decode = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const attrs = tag => Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(m => [m[1], decode(m[2])]));
const tags = (html, name) => [...html.matchAll(new RegExp('<' + name + '\\b[^>]*>', 'g'))].map(m => attrs(m[0]));
const visibleHtml = html => html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '');
const text = html => decode(visibleHtml(html).replace(/<[^>]*>/g, ' '));
const get = async path => { const response = await fetch(base + path); assert.equal(response.status, 200, path); return response.text(); };

const doctorNames = doctors.map(doctor => doctor.name);
assert.equal(new Set(doctorNames).size, doctorNames.length, 'Unique doctor names');
const getDoctorSlug = (name) => name.replace(/^Dr\.\s*|^Dr\s+/i, '').toLowerCase().replace(/\./g, '').trim().replace(/\s+/g, '-');
const doctorSlugs = doctorNames.map(getDoctorSlug);

const sitemap = await get('/sitemap.xml');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => decode(m[1]));
assert.equal(new Set(urls).size, urls.length, 'Duplicate sitemap URLs');
const routes = urls.map(url => { assert.equal(new URL(url).origin, production); return new URL(url).pathname; });

const expected = [
  '/', '/about', '/services', '/doctors', '/health-packages', '/branches/hanwella', '/promotion', '/event', '/careers', '/contact', '/collecting-centers',
  ...'abcdefghi'.split('').map(id => '/health-packages/' + id),
  ...doctorSlugs.map(slug => '/doctors/' + slug),
];
assert.deepEqual([...routes].sort(), expected.sort(), 'Sitemap route coverage');

const pages = new Map(await Promise.all(routes.map(async path => [path, await get(path)])));
const titles = new Set(), descriptions = new Set(), links = new Set();
const result = [];

for (const [path, html] of pages) {
  const title = decode(html.match(/<title>([^<]+)<\/title>/)?.[1] || '');
  assert(title.includes('Gomez Hospital'), path + ': branded title');
  assert(!titles.has(title), path + ': duplicate title: ' + title); titles.add(title);
  const meta = tags(html, 'meta');
  const description = meta.find(m => m.name === 'description')?.content;
  assert(description, path + ': description');
  assert(!descriptions.has(description), path + ': duplicate description: ' + description); descriptions.add(description);
  assert(!meta.some(m => ['robots', 'googlebot'].includes(m.name) && /noindex/.test(m.content)), path + ': indexability');
  const canonical = tags(html, 'link').filter(m => m.rel === 'canonical');
  assert.equal(canonical.length, 1, path + ': canonical count');
  assert.equal(new URL(canonical[0].href).href, new URL(production + path).href, path + ': canonical');
  assert.equal(new URL(meta.find(m => m.property === 'og:url')?.content).href, new URL(production + path).href, path + ': OG URL');
  assert.equal(meta.find(m => m.property === 'og:title')?.content, title, path + ': OG title');
  assert.equal(meta.find(m => m.name === 'twitter:card')?.content, 'summary_large_image', path + ': Twitter card');
  const ogImage = meta.find(m => m.property === 'og:image')?.content;
  assert(ogImage?.startsWith(production + '/images/'), path + ': hospital social image');
  await fs.access('public' + new URL(ogImage).pathname);
  const content = visibleHtml(html);
  assert.equal((content.match(/<h1\b/g) || []).length, 1, path + ': one h1');
  let headingLevel = 0;
  for (const heading of content.matchAll(/<h([1-6])\b/g)) {
    const level = Number(heading[1]);
    assert(level <= headingLevel + 1, path + ': skipped heading level h' + level);
    headingLevel = level;
  }
  for (const input of [...tags(content, 'input'), ...tags(content, 'select'), ...tags(content, 'textarea')]) {
    assert(input['aria-label'] || input['aria-labelledby'] || input.type === 'hidden', path + ': accessible form control');
  }
  for (const image of tags(content, 'img')) {
    assert('alt' in image, path + ': missing image alt');
    const url = new URL(image.src, production);
    const imagePath = url.pathname === '/_next/image' ? url.searchParams.get('url') : url.pathname;
    if (imagePath?.startsWith('/images/')) await fs.access('public' + decodeURIComponent(imagePath));
  }
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]));
  assert(schemas.some(s => s['@graph']?.some(n => n['@type'] === 'Hospital')), path + ': Hospital schema');
  if (path !== '/') assert(schemas.some(s => s['@type'] === 'BreadcrumbList'), path + ': breadcrumbs');
  
  // Doctor profile specific schema checks
  if (path.startsWith('/doctors/') && path !== '/doctors') {
    const person = schemas.find(s => s['@type'] === 'Person');
    assert(person, path + ': Person schema present');
    assert.equal(person['@id'], production + path + '#doctor', path + ': Person @id');
    assert(person.jobTitle, path + ': Person jobTitle');
    assert(person.url, path + ': Person url');
    if (person.affiliation) {
      assert(!person.affiliation.name.toLowerCase().includes('please contact'), path + ': confirmed affiliation only');
    }
    assert(!schemas.some(s => s['@type'] === 'Physician'), path + ': do not use Physician schema for individual doctors');
  }

  for (const a of tags(content, 'a')) {
    const href = a.href; if (!href || (/^(tel:|mailto:|https?:)/.test(href) || href.startsWith("//"))) continue;
    assert.notEqual(href, '#', path + ': placeholder link');
    links.add(href);
    const target = new URL(href, production);
    assert(pages.has(target.pathname), path + ': invalid internal route ' + href);
    if (target.hash) {
      const ids = [...visibleHtml(pages.get(target.pathname)).matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
      assert(ids.includes(decodeURIComponent(target.hash.slice(1))), path + ': missing anchor ' + href);
    }
  }
  assert(schemas.some(s => ['WebPage', 'AboutPage', 'ContactPage'].includes(s['@type'])), path + ': page entity');
  assert(!schemas.some(s => s['@type'] === 'AggregateRating' || s.aggregateRating), path + ': no invented ratings');
  result.push({ path, title, description, canonical: canonical[0].href, h1Count: 1, htmlBytes: Buffer.byteLength(html), schemas: schemas.map(s => s['@type'] || s['@graph'].map(n => n['@type'])) });
}

// Doctor list page checks
const doctorText = text(pages.get('/doctors'));
for (const name of doctorNames) assert(doctorText.includes(name), 'Doctor missing from initial HTML: ' + name);
for (const doctor of doctors) {
  assert(doctorText.includes(getSpecialtyDisplayName(doctor.specialty)), 'Specialty missing: ' + doctor.specialty);
  assert(doctorText.includes(doctor.hospital), 'Hospital missing: ' + doctor.name);
}

// ItemList schema on /doctors checks
const doctorPageSchemas = [...pages.get('/doctors').matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]));
const itemList = doctorPageSchemas.find(s => s['@type'] === 'ItemList');
assert(itemList, '/doctors: ItemList schema present');
assert.equal(itemList.itemListElement.length, doctorNames.length, '/doctors: all doctors in ItemList');
for (const item of itemList.itemListElement) {
  assert(item.url.startsWith(production + '/doctors/'), 'ItemList item url');
  assert.equal(item.item['@type'], 'Person', 'ItemList item Person type');
  assert(item.item['@id'], 'ItemList item @id');
  if (item.item.affiliation) {
    assert(!item.item.affiliation.name.toLowerCase().includes('please contact'), 'ItemList confirmed affiliation only');
  }
}

// Branch and package checks
const branchSource = await fs.readFile('src/data/branches.ts', 'utf8');
const branchNames = [...branchSource.matchAll(/name: "((?:Dr\.|Mr\.)[^"]+)"/g)].map(m => m[1]);
for (const name of branchNames) assert(text(pages.get('/branches/hanwella')).includes(name), 'Branch specialist missing: ' + name);
assert.equal(new Set(branchNames).size, branchNames.length, 'Unique branch specialist names');
const branchSchemas = [...pages.get('/branches/hanwella').matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]));
const branchList = branchSchemas.find(s => s['@type'] === 'ItemList');
assert.equal(branchList?.numberOfItems, branchNames.length, 'Hanwella schema count');
assert.equal(branchList.itemListElement.length, branchNames.length, 'Hanwella schema coverage');
const relocated = [
  ['Dr. Rashanthi Perera', 'Obstetrician and Gynaecologist', 'Ninewells Hospital, Colombo'],
  ['Dr. Poorna Weerasinghe', 'Dermatologist', 'DGH - Negombo'],
  ['Dr. Heshani De Silva', 'Chest Physician', 'Nawalapitiya Base Hospital'],
  ['Dr. Ajith Dissanayake', 'Cardiologist', 'Teaching Hospital Ragama'],
];
for (const [name, specialty, hospital] of relocated) {
  assert(!doctorText.includes(name), 'Relocated doctor on main directory: ' + name);
  const person = branchList.itemListElement.find(item => item.item.name === name)?.item;
  assert.equal(person?.jobTitle, specialty, name + ': specialty');
  assert.equal(person?.affiliation.name, hospital, name + ': hospital');
  assert.equal(person?.workLocation['@id'], production + '/branches/hanwella#clinic', name + ': branch');
  for (const field of [name, specialty, hospital]) assert(text(pages.get('/branches/hanwella')).includes(field), 'Hanwella visible text: ' + field);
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
for (const path of ['/favicon.ico', '/icon.png', '/apple-icon.png']) { const res = await fetch(base + path); assert.equal(res.status, 200, path); }

// 404 tests
for (const path of ['/branches/nonexistent', '/health-packages/nonexistent', '/services/nonexistent', '/doctors/nonexistent', '/branches']) {
  const res = await fetch(base + path);
  assert.equal(res.status, 404, path);
  assert((await res.text()).includes('noindex'), path + ': 404 noindex');
}

// Trailing slash redirect tests
for (const path of ['/doctors/', '/services/', '/branches/hanwella/']) {
  const res = await fetch(base + path, { redirect: 'manual' });
  assert.equal(res.status, 308, path + ': trailing slash redirect');
}

// Historical doctor slug redirects
const redirects = [
  ...['rashanthi-perera', 'rashanthie-perera', 'poorna-weerasinghe', 'heshani-de-silva', 'ajith-dissanayake'].map(slug => ['/doctors/' + slug, '/branches/hanwella#visiting-specialists']),
  ['/doctors/v-g-abeywickrama', '/doctors/vg-abeywickrama'],
  ['/doctors/a-w-p-manjula', '/doctors/awp-manjula'],
  ['/doctors/tharaka-nanayakkara', '/doctors/tharaka-s-nanayakkara'],
];
for (const [src, dest] of redirects) {
  const res = await fetch(base + src, { redirect: 'manual' });
  assert.equal(res.status, 308, `Redirect status 308 for ${src}`);
  assert.equal(res.headers.get('location'), dest, `Redirect location for ${src}`);
  const target = new URL(dest, base);
  assert.equal((await fetch(target)).status, 200, 'Redirect must have a live destination: ' + src);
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
  packages: prices.length,
  internalLinks: links.size,
  robots,
  doctorProfilesTested: doctorSlugs.length,
  redirectsTested: redirects.length,
  metadata: result,
};
if (process.argv[3]) await fs.writeFile(process.argv[3], JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify({ ...report, metadata: `${result.length} unique page metadata records validated` }, null, 2));
