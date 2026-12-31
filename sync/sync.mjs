// Daily sync: reads official portals and rewrites site/live.js.  Run: npm run sync
// A value that cannot be read keeps its last known version. A suspicious batch is held, not published.
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm'; import { fileURLToPath } from 'node:url';
import { officers, isDC, spList, norm, guard, gov } from './parse.mjs';
const site = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'site'), UA = 'DeshDialSync/1.0 (public directory; ' + (process.env.CONTACT_EMAIL || 'set CONTACT_EMAIL') + ')';
const w = {}; for (const f of ['content', 'districts', 'upazilas', 'live']) vm.runInNewContext(fs.readFileSync(path.join(site, f + '.js'), 'utf8'), { window: w });
const live = structuredClone(w.LIVE), today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Dhaka' }), report = [], robots = new Map();
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function raw(url) { const r = await fetch(url, { headers: { 'user-agent': UA }, signal: AbortSignal.timeout(25000), redirect: 'follow' }); if (!r.ok) throw new Error('HTTP ' + r.status); if (!gov(r.url)) throw new Error('left the government site: ' + r.url.slice(0, 80)); if (+r.headers.get('content-length') > 5e6) throw new Error('page too large'); return { html: await r.text(), url: r.url }; }
async function allowed(url) { // robots.txt, * group, Disallow prefixes
  const u = new URL(url); if (!robots.has(u.origin)) { let dis = [], on = false; try { for (const l of (await raw(u.origin + '/robots.txt')).html.split('\n')) { const [k, v = ''] = l.split('#')[0].split(/:(.*)/).map(s => s.trim()); if (/^user-agent$/i.test(k)) on = v === '*'; else if (on && /^disallow$/i.test(k) && v) dis.push(v); } } catch (e) { if (!/HTTP 4/.test(e.message)) dis = ['/']; } robots.set(u.origin, dis); }
  return !robots.get(u.origin).some(p => (u.pathname + u.search).startsWith(p.replace(/\*.*$/, ''))); }
async function get(url) { if (!await allowed(url)) throw new Error('blocked by robots.txt'); await sleep(2000); return raw(url); }
const put = (key, c, o) => {
  const old = live.contacts[key]?.m || builtin(key); if (c.m && old && c.m !== old) live.changes.unshift({ key, from: old, to: c.m, date: today });
  if (c.m || c.e) live.contacts[key] = { ...live.contacts[key], ...Object.fromEntries(Object.entries(c).filter(x => x[1] && x[0] !== 'url')), ...(c.m ? { seen: today, url: c.url } : {}) }; // the date moves only when the number itself was read
  if (o?.name) { if (live.officers[key]?.name && live.officers[key].name !== o.name) live.changes.unshift({ key, officer: [live.officers[key].name, o.name], date: today }); live.officers[key] = o; } };
const D = w.DISTRICTS, U = w.UPAZILAS, first = s => (s || '').split(',')[0].trim();
const builtin = k => { const [a, i] = k.split('-'); return a === 'dc' ? first(D.find(d => d.id == i).dc[0]) : a === 'sp' ? D.find(d => d.id == i).sp : first(U.find(u => u.id == i)?.uno?.[0]); };
const current = ks => Object.fromEntries(ks.map(k => [k, live.contacts[k]?.m || builtin(k)]).filter(x => x[1]));
const publish = (label, next, rows) => { const g = guard(current(Object.keys(next)), next); if (!g.ok && !process.env.FORCE) { report.push(`HELD ${label}: ${g.changed.length} of ${Object.keys(next).length} numbers changed at once. Check by hand.`); process.exitCode = 2; return; } for (const r of rows) put(...r); report.push(`ok ${label}: ${rows.length} read, ${g.changed.length} changed`); };

// 1. Deputy Commissioners, with name and photo, from each district portal
{ const next = {}, rows = [];
  for (const d of D) { let hit = null; for (const p of ['/bn/site/view/officer_list', '/pages/officers']) { try { const r = await get(`https://${d.w}${p}`), o = officers(r.html, r.url).find(x => isDC(x.post)); if (o) { hit = [o, r.url]; break; } } catch (e) { report.push(`skip ${d.en}${p}: ${e.message}`); } }
    if (!hit) continue; const [o, url] = hit, k = 'dc-' + d.id; if (o.mob) next[k] = o.mob; rows.push([k, { m: o.mob, url }, { name: o.name, batch: o.batch, photo: o.photo, url, seen: today }]); }
  publish('DC', next, rows); }
// 2. Superintendents of Police
try { const r = await get(w.SOURCES.phq[2]), s = spList(r.html, D.map(d => [d.id, d.bn])), next = Object.fromEntries(Object.entries(s).map(([i, m]) => ['sp-' + i, m])); publish('SP', next, Object.entries(next).map(([k, m]) => [k, { m, url: r.url }])); } catch (e) { report.push('skip SP: ' + e.message); }
// 3. UNOs, one page per division
for (const [v, host] of Object.entries({ 1: 'chittagongdiv', 2: 'rajshahidiv', 3: 'khulnadiv', 4: 'barisaldiv', 5: 'sylhetdiv', 6: 'dhakadiv', 7: 'rangpurdiv', 8: 'mymensinghdiv' })) try {
  const r = await get(`https://${host}.gov.bd/views/employee-list?designationId=7`), us = U.filter(u => D.find(d => d.id === u.d).v == v), next = {}, rows = [];
  for (const o of officers(r.html, r.url)) { const n = norm(o.office.replace(/উপজেলা|,.*/g, '')); let c = us.filter(u => norm(u.bn) === n); if (c.length > 1) c = c.filter(u => o.mail.includes(D.find(d => d.id === u.d).en.toLowerCase().slice(0, 5))); if (c.length !== 1) { report.push(`unmatched UNO: ${o.office}`); continue; }
    const k = 'uno-' + c[0].id; if (o.mob) next[k] = o.mob; rows.push([k, { m: o.mob, e: o.mail, url: r.url }, { name: o.name, photo: o.photo, url: r.url, seen: today }]); }
  publish('UNO ' + host, next, rows); } catch (e) { report.push(`skip UNO ${host}: ${e.message}`); }

live.changes = live.changes.slice(0, 200); if (report.some(r => /^ok .*: [1-9]/.test(r))) live.updated = today;
const f = path.join(site, 'live.js'); fs.writeFileSync(f + '.tmp', '// Written by sync/sync.mjs\nwindow.LIVE=' + JSON.stringify(live, null, 1).replace(/</g, '\\u003c') + ';\n'); fs.renameSync(f + '.tmp', f);
console.log(report.join('\n'));
