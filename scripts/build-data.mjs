// Writes the downloadable copies of the data and fills the findings into index.html,
// then makes the Spanish page from it. Run after any edit to data/bodies.js:
//   npm run build:data
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { loadData, rows, toCSV, toJSON, prerender } from './load-data.mjs';
import { buildSpanish } from './build-es.mjs';

const ODI = loadData();
writeFileSync(new URL('../data/open-door-index.csv', import.meta.url), toCSV(rows(ODI)));
writeFileSync(new URL('../data/open-door-index.json', import.meta.url), toJSON(ODI));
const page = new URL('../index.html', import.meta.url);
const html = prerender(readFileSync(page, 'utf8'), ODI);
writeFileSync(page, html);
mkdirSync(new URL('../es/', import.meta.url), { recursive: true });
writeFileSync(new URL('../es/index.html', import.meta.url), buildSpanish(html, ODI));
console.log(`Wrote index.html, es/index.html, data/open-door-index.csv and .json (${ODI.BODIES.length} bodies, checked ${ODI.CHECKED_ISO}).`);
