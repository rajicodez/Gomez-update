import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import ts from 'typescript';

const require = createRequire(import.meta.url);
const cache = new Map();
function load(file, source = fs.readFileSync(file, 'utf8')) {
  if (cache.has(file)) return cache.get(file);
  const mod = { exports: {} };
  cache.set(file, mod.exports);
  const imports = id => id.startsWith('@/') ? load(path.resolve('src', id.slice(2) + '.ts'))
    : id.startsWith('.') ? load(path.resolve(path.dirname(file), id + '.ts')) : require(id);
  new Function('require', 'module', 'exports', ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
  }).outputText)(imports, mod, mod.exports);
  cache.set(file, mod.exports);
  return mod.exports;
}

// Preserve all existing medical/business records, including the Hanwella update.
for (const file of ['doctors', 'branches', 'packages', 'services', 'site', 'events', 'promotions', 'centers', 'clinics', 'specialties']) {
  const sourcePath = `src/data/${file}.ts`;
  const baseline = execFileSync('git', ['show', `HEAD:${sourcePath}`], { encoding: 'utf8' });
  if (file === 'doctors' || file === 'clinics') {
    // Search logic and icon typing may change; the underlying records must not.
    const recordKey = file === 'doctors' ? 'doctors' : 'clinics';
    assert.deepEqual(load(path.resolve(sourcePath))[recordKey],
      load(path.resolve(sourcePath) + '.baseline', baseline)[recordKey], `${file} records preserved`);
  } else {
    assert.equal(fs.readFileSync(sourcePath, 'utf8').replace(/\r\n/g, '\n'),
      baseline.replace(/\r\n/g, '\n'), `${file} data preserved`);
  }
}
assert.equal(createHash('sha256').update(fs.readFileSync('src/components/home/Hero.tsx')).digest('hex'),
  '7e8aec09159905837490b25cd57b50396b949a4304525bddfb1567afaa5db49b', 'Existing uncommitted Hero edit preserved');

const { doctors, specialties, matchesDoctorSearch, getDoctorSuggestions, getDoctorSlug } = load(path.resolve('src/data/doctors.ts'));
const { resolveSpecialtyFilter } = load(path.resolve('src/data/services.ts'));
const { branches } = load(path.resolve('src/data/branches.ts'));
const { redactAnalyticsUrl } = load(path.resolve('src/lib/analytics-privacy.ts'));
assert.equal(doctors.length, 32);
assert.equal(new Set(doctors.map(getDoctorSlug)).size, doctors.length);
const requested = [
  ['Dr. Shakthiraj', 'Cardiologist'],
  ['Dr. Thimali Kiriella', 'ENT Specialist'],
  ['Dr. Kanishka Samarasinghe', 'Orthodontist'],
];
let searchChecks = 0;
for (const [name, specialty] of requested) {
  const matches = doctors.filter(d => d.name === name);
  assert.equal(matches.length, 1, name + ': one record');
  const doctor = matches[0];
  assert.equal(doctor.specialty, specialty);
  assert.equal(doctor.hospital, 'Avissawella Base Hospital', 'Existing affiliation preserved');
  for (const term of [name, name.replace('Dr. ', ''), specialty, 'ENT', doctor.hospital].filter(t => t !== 'ENT' || specialty === 'ENT Specialist')) {
    for (const query of [term, term.toUpperCase(), term.toLowerCase(), term.slice(1, -1)]) {
      assert(matchesDoctorSearch(doctor, query), `${name}: ${query}`);
      assert(getDoctorSuggestions(query, { specialty, maxResults: doctors.length }).some(d => d.name === name), name + ': suggestion');
      searchChecks++;
    }
  }
  const filter = resolveSpecialtyFilter(specialty, specialties);
  assert(filter.includes(doctor.specialty), name + ': specialty filter');
}
const hospitalQueries = ['Awissawella', 'Avissawella', 'AWISSAWELLA BASE HOSPITAL', 'avissawella base hospital', 'awissawella-base-hospital', 'AWISSAWELLA_BASE_HOSPITAL'];
const expectedHospitalNames = doctors.filter(d => d.hospital === 'Avissawella Base Hospital').map(d => d.name).sort();
for (const term of hospitalQueries) {
  assert.deepEqual(doctors.filter(d => matchesDoctorSearch(d, term)).map(d => d.name).sort(), expectedHospitalNames, 'Equivalent hospital search: ' + term);
  assert.deepEqual(getDoctorSuggestions(term, { maxResults: doctors.length }).map(d => d.name).sort(), expectedHospitalNames, 'Equivalent hospital suggestions: ' + term);
  searchChecks++;
}
const entDoctor = doctors.find(d => d.name === 'Dr. Thimali Kiriella');
for (const term of ['ENT', 'ENT Specialist', 'ent', 'ent specialist']) {
  assert(matchesDoctorSearch(entDoctor, term), 'ENT search: ' + term);
  assert(getDoctorSuggestions(term).some(d => d.name === entDoctor.name), 'ENT suggestion: ' + term);
  searchChecks++;
}
assert(resolveSpecialtyFilter('ent-clinic', specialties).includes('ENT Specialist'));
const hanwella = branches.find(b => b.slug === 'hanwella');
assert.equal(hanwella.doctors.length, 31);
assert.equal(new Set(hanwella.doctors.map(d => d.name)).size, 31);
const expected = [
  ['Dr. Rashanthi Perera', 'Obstetrician and Gynaecologist', 'Ninewells Hospital, Colombo'],
  ['Dr. Poorna Weerasinghe', 'Dermatologist', 'DGH - Negombo'],
  ['Dr. Heshani De Silva', 'Chest Physician', 'Nawalapitiya Base Hospital'],
  ['Dr. Ajith Dissanayake', 'Cardiologist', 'Teaching Hospital Ragama'],
];
let query = '';
const tableSource = fs.readFileSync('src/components/BranchDoctorTable.tsx', 'utf8');
const tableModule = { exports: {} };
new Function('require', 'module', 'exports', ts.transpileModule(tableSource, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
}).outputText)(id => id === 'react' ? { useState: () => [query, () => {}], useMemo: fn => fn() } : require(id), tableModule, tableModule.exports);
const { renderToStaticMarkup } = require('react-dom/server');
for (const [name, specialty, hospital] of expected) {
  assert(!doctors.some(d => d.name === name), name + ': excluded from main directory');
  assert.deepEqual(hanwella.doctors.filter(d => d.name === name), [{ name, specialty, hospital }]);
  for (const term of [name, specialty, hospital, hospital.split(' ').find(word => word.length > 4)]) {
    for (const value of [term, term.toUpperCase(), term.toLowerCase(), term.slice(1, -1)]) {
      query = value;
      const html = renderToStaticMarkup(tableModule.exports.BranchDoctorTable({ doctors: hanwella.doctors }));
      assert(html.includes(name), name + ': branch search ' + value);
      searchChecks++;
    }
  }
}

// Telemetry receives no query, fragment, or URL credentials; no event is mutated.
for (const url of [
  'https://gomezhospital.com/doctors?q=private-test&specialty=ENT#private-test',
  'https://gomezhospital.com/contact?name=private-test&phone=private-test',
  'https://username:password@gomezhospital.com/doctors?q=private-test',
]) {
  const event = { url, type: 'pageview' };
  const result = redactAnalyticsUrl(event);
  assert(result);
  assert.equal(event.url, url, 'Original event not mutated');
  assert(!/private-test|username|password|\?|#/.test(result.url));
}
assert.equal(redactAnalyticsUrl({ url: 'invalid URL' }), null);
console.log(JSON.stringify({ passed: true, preservedDataFiles: 10, preservedHero: true, doctors: doctors.length,
  hanwellaSpecialists: hanwella.doctors.length, searchChecks, specialtyFilters: 4, privacyChecks: 4 }, null, 2));
