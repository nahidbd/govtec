// Checks every link in SOURCES (data.js) and writes tools/sources-report.json.
// Run by .github/workflows/check-sources.yml on the 1st of each month (and by hand). Sets SOURCES_CHECKED in data.js to the run date.
// Status: ok (page loads), blocked (site refuses automated checks: 401/403/429/503; check by hand), broken (404/410, other errors, no response).
import fs from 'node:fs';
import vm from 'node:vm';

const site = process.argv[2] || '.';
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(`${site}/data.js`, 'utf8'), ctx);
const { SOURCES } = ctx.window.DV;
const UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36 GovTec-link-check';

async function check(url) {
  for (const method of ['HEAD', 'GET']) {
    try {
      const r = await fetch(url, { method, redirect: 'follow', headers: { 'user-agent': UA, accept: 'text/html,*/*' }, signal: AbortSignal.timeout(25000) });
      if (r.ok) return { status: 'ok', code: r.status, final: r.url };
      if (method === 'HEAD') continue; // some sites refuse HEAD
      return { status: [401, 403, 429, 503].includes(r.status) ? 'blocked' : 'broken', code: r.status, final: r.url };
    } catch (e) { if (method === 'GET') return { status: 'broken', code: 0, error: String(e.cause?.code || e.name || e) }; }
  }
}

const list = SOURCES.filter(s => s.url);
const results = [];
for (let i = 0; i < list.length; i += 8) {
  results.push(...await Promise.all(list.slice(i, i + 8).map(async s => ({ name: s.name, url: s.url, ...(await check(s.url)) }))));
}
const today = new Date().toISOString().slice(0, 10);
const count = k => results.filter(r => r.status === k).length;
const report = { checked: today, total: results.length, ok: count('ok'), blocked: count('blocked'), broken: count('broken'),
  problems: results.filter(r => r.status !== 'ok'), all: results };
fs.writeFileSync(`${site}/tools/sources-report.json`, JSON.stringify(report, null, 1) + '\n');
const dataPath = `${site}/data.js`;
fs.writeFileSync(dataPath, fs.readFileSync(dataPath, 'utf8').replace(/const SOURCES_CHECKED = '[^']*';/, `const SOURCES_CHECKED = '${today}';`));
console.log(`Checked ${results.length} links: ${report.ok} ok, ${report.blocked} blocked, ${report.broken} broken`);
for (const p of report.problems) console.log(`${p.status.toUpperCase()} ${p.code} ${p.name} ${p.url} ${p.error || ''}`);
