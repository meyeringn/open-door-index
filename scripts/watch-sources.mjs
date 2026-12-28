// Watches every source for changes, so a person knows the day a city page is updated.
//   npm run watch:sources -- --dry-run            fetch every source twice and report; saves nothing
//   npm run watch:sources -- --dir .source-watch  compare with saved snapshots and save new ones
//   add --issues to open a GitHub issue for each change (needs GITHUB_TOKEN and GITHUB_REPOSITORY)
//
// Runs daily in GitHub Actions (.github/workflows/watch.yml). Snapshots live on the source-watch
// branch, never on main, so the live site does not change. A change is a lead, not a finding:
// the robot never edits data/bodies.js or the "checked" date. A person reads the page and uses
// the update-finding skill. No dependencies; needs Node 18 or newer for fetch.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadData } from './load-data.mjs';

const args = process.argv.slice(2);
const DRY = args.includes('--dry-run');
const ISSUES = args.includes('--issues') && !DRY;
const DIR = args.includes('--dir') ? args[args.indexOf('--dir') + 1] : '.source-watch';
const TODAY = new Date().toISOString().slice(0, 10);

// Calendars list every upcoming meeting, so their text changes almost daily. The weekly and daily
// link check still covers them; watching them would bury real changes in noise.
// The Council agenda log grows on every check, so it is skipped for the same reason.
const SKIP = new Set(['legistar', 'li_appeals', 'council_watch']);

const ODI = loadData();
const UA = 'Mozilla/5.0 (compatible; OpenDoorIndexSourceWatch/1.0; +https://github.com/meyeringn/open-door-index)';
const sleep = ms => new Promise(r => setTimeout(r, ms));

// ---------- reading a page ----------

const NAMED = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', rsquo: "'", lsquo: "'", rdquo: '"', ldquo: '"',
  ndash: '-', mdash: '-', hellip: '...', middot: '·', copy: '©', reg: '®', trade: '™', bull: '•' };
const decode = s => s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
  if (e[0] === '#') { const n = e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10); return Number.isFinite(n) ? String.fromCodePoint(n) : m; }
  return NAMED[e.toLowerCase()] ?? m;
});

// The readable text of a page, one line per paragraph or list item. Page chrome (menus, header,
// footer, scripts) is dropped so a redesign of the site's frame doesn't look like a new policy.
// Links to documents keep their address, because a new agenda PDF is often the change that matters.
export function extractText(html) {
  let h = html.replace(/<!--[\s\S]*?-->/g, '');
  for (const tag of ['head', 'script', 'style', 'noscript', 'svg', 'template', 'iframe', 'form'])
    h = h.replace(new RegExp(`<${tag}\\b[\\s\\S]*?</${tag}>`, 'gi'), ' ');
  const main = h.match(/<main\b[\s\S]*<\/main>/i);
  if (main) h = main[0];
  for (const tag of ['nav', 'header', 'footer', 'aside'])
    h = h.replace(new RegExp(`<${tag}\\b[\\s\\S]*?</${tag}>`, 'gi'), ' ');
  h = h.replace(/<a\b[^>]*?href\s*=\s*["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi, (m, href, inner) =>
    /\.pdf(\?|#|$)|\/media\/\d|primegov|View\.ashx/i.test(href) ? `${inner} [${decode(href)}]` : inner);
  h = h.replace(/<(br|hr)\b[^>]*>/gi, '\n')
       .replace(/<\/?(p|div|li|ul|ol|h[1-6]|tr|td|th|table|section|article|dd|dt|dl|blockquote|pre|figure|figcaption|details|summary|button|label|option)\b[^>]*>/gi, '\n')
       .replace(/<[^>]+>/g, ' ');
  return decode(h).split('\n').map(l => l.replace(/[\s ]+/g, ' ').trim()).filter(Boolean).join('\n');
}

async function get(url) {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch(url, { redirect: 'follow', headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(60000) });
      if (res.ok) return { ok: true, type: res.headers.get('content-type') || '', bytes: Buffer.from(await res.arrayBuffer()) };
      if (attempt || res.status < 500) return { ok: false, why: String(res.status) };
    } catch (e) { if (attempt) return { ok: false, why: e.cause?.code || e.name }; }
    await sleep(5000);
  }
}

// What we save for a source: the page text, or for a PDF, a fingerprint of the file.
function snapshotOf({ type, bytes }) {
  const isPdf = /pdf/i.test(type) || bytes.subarray(0, 5).toString() === '%PDF-';
  if (isPdf) return { kind: 'pdf', body: `PDF file, ${bytes.length} bytes, sha256 ${createHash('sha256').update(bytes).digest('hex')}` };
  return { kind: 'page', body: extractText(bytes.toString('utf8')) };
}

// ---------- comparing ----------

// Lines removed and added, in page order. Moved lines are not reported.
export function diffLines(oldText, newText) {
  const count = text => text.split('\n').reduce((m, l) => m.set(l, (m.get(l) || 0) + 1), new Map());
  const pick = (text, other) => { const left = new Map(other); return text.split('\n').filter(l => { const n = left.get(l) || 0; if (n) { left.set(l, n - 1); return false; } return true; }); };
  return { removed: pick(oldText, count(newText)), added: pick(newText, count(oldText)) };
}

const header = (url, date) => `# ${url}\n# saved ${date}\n`;
function readSnapshot(key) {
  const file = join(DIR, 'snapshots', `${key}.txt`);
  if (!existsSync(file)) return null;
  const raw = readFileSync(file, 'utf8');
  const [, url, date, body] = raw.match(/^# (.*)\n# saved (\d{4}-\d{2}-\d{2})\n([\s\S]*)$/) || [];
  return url ? { url, date, body } : null;
}
function writeSnapshot(key, url, body) {
  mkdirSync(join(DIR, 'snapshots'), { recursive: true });
  writeFileSync(join(DIR, 'snapshots', `${key}.txt`), header(url, TODAY) + body);
}

// ---------- GitHub issues ----------

const LABEL = 'source-changed';
async function gh(path, opts = {}) {
  const res = await fetch(`${process.env.GITHUB_API_URL || 'https://api.github.com'}/repos/${process.env.GITHUB_REPOSITORY}${path}`, {
    ...opts, headers: { Authorization: `Bearer ${process.env.GITHUB_TOKEN}`, Accept: 'application/vnd.github+json', 'User-Agent': UA, 'Content-Type': 'application/json' },
  });
  if (!res.ok && !(opts.method === 'POST' && path === '/labels' && res.status === 422)) throw new Error(`GitHub ${opts.method || 'GET'} ${path}: ${res.status} ${await res.text()}`);
  return res.status === 204 ? null : res.json();
}

const citing = key => ODI.BODIES.flatMap(b => ODI.PRACTICES.filter(p => b.p[p.id].src.includes(key))
  .map(p => `- ${b.name}: ${p.name} (now ${ODI.LABEL[b.p[p.id].s]})`));

const clip = (lines, sign, max = 40) => [...lines.slice(0, max).map(l => `${sign} ${l.length > 300 ? l.slice(0, 300) + '...' : l}`),
  ...(lines.length > max ? [`${sign} ... and ${lines.length - max} more line(s)`] : [])];

export function issueBody(key, title, url, before, snap, d) {
  const uses = citing(key);
  const changes = snap.kind === 'pdf'
    ? `The PDF file itself is different (it was ${before.body.replace(/^PDF file, /, '')}; it is now ${snap.body.replace(/^PDF file, /, '')}). Open it to see what changed.`
    : ['```diff', ...clip(d.removed, '-'), ...clip(d.added, '+'), '```'].join('\n');
  return [
    `The daily source watch found that this source changed since ${before.date}.`,
    '',
    `**Source:** [${title}](${url})`,
    `**Archived copy from before:** https://web.archive.org/web/${before.date.replace(/-/g, '')}/${url}`,
    '',
    '**Findings that cite it:**',
    ...(uses.length ? uses : ['- None. This source supports the "Your rights" section or the method.']),
    '',
    '**What changed** (text only; lines starting with - were removed, + were added):',
    changes,
    '',
    'A change is a lead, not a finding. Open the page and read it. If a finding should change, use the `update-finding` skill and add a row to `CORRECTIONS.md`. If the change does not affect any finding, close this issue. The "checked" date on the site moves only when a person re-verifies.',
  ].join('\n').slice(0, 60000);
}

// ---------- run ----------

const sources = Object.entries(ODI.SOURCES).filter(([k]) => !SKIP.has(k));
const changed = [], unreachable = [], baselined = [];
let openIssues = [];
if (ISSUES) {
  if (!process.env.GITHUB_TOKEN || !process.env.GITHUB_REPOSITORY) { console.error('--issues needs GITHUB_TOKEN and GITHUB_REPOSITORY'); process.exit(2); }
  await gh('/labels', { method: 'POST', body: JSON.stringify({ name: LABEL, color: 'f2b632', description: 'A source page changed; a person should re-read it' }) });
  openIssues = await gh(`/issues?state=open&labels=${LABEL}&per_page=100`);
}

console.log(`${DRY ? 'Dry run: fetching each source twice' : `Watching ${sources.length} sources`} (skipping calendars: ${[...SKIP].join(', ')})\n`);
for (const [key, [title, url]] of sources) {
  const res = await get(url);
  if (!res.ok) { unreachable.push(`${key} (${res.why})`); console.log(`SKIP    ${key}  could not open (${res.why}); the link check covers this`); continue; }
  const snap = snapshotOf(res);

  if (DRY) { // fetch again to see if the page text is stable from one load to the next
    await sleep(3000);
    const again = await get(url);
    if (!again.ok) { console.log(`ONCE    ${key}  ${snap.kind}, opened once, then ${again.why}`); continue; }
    const d = diffLines(snap.body, snapshotOf(again).body);
    const n = d.removed.length + d.added.length;
    console.log(`${n ? 'NOISY ' : 'STABLE'}  ${key}  ${snap.kind}, ${snap.body.split('\n').length} lines${n ? `, ${n} line(s) differ between two loads:` : ''}`);
    if (n) console.log([...clip(d.removed, '-', 5), ...clip(d.added, '+', 5)].map(l => '          ' + l).join('\n'));
    continue;
  }

  const before = readSnapshot(key);
  if (!before || before.url !== url) { writeSnapshot(key, url, snap.body); baselined.push(key); console.log(`SAVED   ${key}  first snapshot`); continue; }
  if (before.body === snap.body) { console.log(`SAME    ${key}`); continue; }

  const d = diffLines(before.body, snap.body);
  if (snap.kind === 'page' && !d.removed.length && !d.added.length) { console.log(`SAME    ${key}  (lines only reordered)`); continue; }
  changed.push(key);
  console.log(`CHANGED ${key}  ${snap.kind === 'pdf' ? 'PDF file differs' : `${d.removed.length} line(s) removed, ${d.added.length} added`}`);

  if (ISSUES) {
    const body = issueBody(key, title, url, before, snap, d);
    const open = openIssues.find(i => i.title.endsWith(`[${key}]`));
    if (open) await gh(`/issues/${open.number}/comments`, { method: 'POST', body: JSON.stringify({ body: `Changed again on ${TODAY}.\n\n${body}` }) });
    else await gh('/issues', { method: 'POST', body: JSON.stringify({ title: `Source changed: ${title} [${key}]`, labels: [LABEL], body }) });
    console.log(`        ${open ? `commented on issue #${open.number}` : 'opened an issue'}`);
  }
  writeSnapshot(key, url, snap.body); // only after the issue is filed, so a failed issue is retried tomorrow
}

if (!DRY && !existsSync(join(DIR, 'README.md'))) writeFileSync(join(DIR, 'README.md'),
  '# Source snapshots\n\nThe readable text of every Open Door Index source, saved by the daily source watch (`.github/workflows/watch.yml`).\nThe watch compares each day\'s text with these files and opens an issue when a source changes.\nThis branch is written by the robot. Findings live on `main` in `data/bodies.js`.\n');

console.log(`\n${DRY ? 'Dry run done' : `${changed.length} changed, ${baselined.length} first snapshots, ${sources.length - changed.length - baselined.length - unreachable.length} the same`}${unreachable.length ? `, ${unreachable.length} could not be opened: ${unreachable.join(', ')}` : ''}.`);
