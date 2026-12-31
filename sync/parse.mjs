// Pure parsing, no network: easy to test when a portal changes its layout.
// Every table as rows of cells { text, img }. One pass over the text, no outside packages.
const ENT = { nbsp: ' ', amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", ndash: '–', mdash: '—' };
const cp = n => n > 0 && n <= 0x10ffff && !(n >= 0xd800 && n <= 0xdfff) ? String.fromCodePoint(n) : '';
const dec = s => s.replace(/&(?:#(\d{1,7})|#x([\da-f]{1,6})|([a-z]{2,6}));/gi, (m, d, h, n) => d ? cp(+d) : h ? cp(parseInt(h, 16)) : ENT[n.toLowerCase()] ?? m);
export function tables(html) {
  const out = [], stack = []; let at = 0, skip = ''; html = String(html).slice(0, 5e6);
  const text = s => { const t = stack.at(-1); if (t?.cell && s) t.cell.text += dec(s); };
  for (const m of html.matchAll(/<!--|-->|<(\/?)([a-z][a-z0-9]*)([^<>]*)>/gi)) {
    if (!skip) text(html.slice(at, m.index)); at = m.index + m[0].length;
    const tag = m[2]?.toLowerCase(), end = !!m[1];
    if (skip) { if (skip == '--' ? m[0] == '-->' : end && tag == skip) skip = ''; continue; }
    if (m[0] == '<!--') { skip = '--'; continue; } if (!tag) continue;
    if (!end && (tag == 'script' || tag == 'style')) { skip = tag; continue; }
    const t = stack.at(-1);
    if (tag == 'table') { if (end) stack.pop(); else { const n = { rows: [], cell: null }; stack.push(n); out.push(n.rows); } }
    else if (t && tag == 'tr') { t.cell = null; if (!end) t.rows.push([]); }
    else if (t && (tag == 'td' || tag == 'th')) { t.cell = null; if (!end) { if (!t.rows.length) t.rows.push([]); t.cell = { text: '', img: '' }; t.rows.at(-1).push(t.cell); } }
    else if (t?.cell && tag == 'img') t.cell.img ||= dec((m[3].match(/\ssrc\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"']+))/i) || []).slice(1).find(Boolean) || '');
    else text(' ');
  }
  return out.map(r => r.filter(c => c.length)).filter(r => r.length);
}
export const en = s => String(s ?? '').replace(/[০-৯]/g, d => '০১২৩৪৫৬৭৮৯'.indexOf(d));
export const mobile = s => { const m = en(s).replace(/[\s()\-–]/g, '').match(/(?:\+?88)?(01[3-9]\d{8})(?!\d)/); return m ? m[1] : ''; };
export const norm = s => String(s ?? '').normalize('NFD').replace(/[\u09bc\u200c\u200d\s]/g, '').replace(/ী/g, 'ি').replace(/ূ/g, 'ু').replace(/ণ/g, 'ন');
const clean = s => String(s ?? '').replace(/\s+/g, ' ').trim();
const COL = [['photo', /ছবি|image|photo/i], ['post', /পদবি|designation/i], ['office', /অফিসের নাম/], ['mail', /ই-?মেইল|email/i], ['mob', /মোবাইল|mobile/i], ['phone', /ফোন|phone/i], ['batch', /ব্যাচ|batch/i], ['name', /শিরোনাম|^নাম$|title|name/i]];
// Government portal officer tables, matched by header text and not by column position
export const gov = u => { try { const x = new URL(u); return x.protocol === 'https:' && /(^|\.)gov\.bd$/i.test(x.hostname); } catch { return false; } };
export function officers(html, base) {
  const out = [], cut = (s, n) => clean(s).slice(0, n);
  for (const rows of tables(html)) {
    const map = {}; rows[0].forEach((c, i) => { const h = clean(c.text), k = COL.find(([k, re]) => !(k in map) && re.test(h)); if (k) map[k[0]] = i; });
    if (!('mob' in map) || !('post' in map)) continue;
    for (const c of rows.slice(1)) {
      const g = k => k in map ? clean(c[map[k]]?.text) : '';
      let photo = 'photo' in map ? c[map.photo]?.img || '' : '';
      if (/no.?image|default|avatar/i.test(photo)) photo = '';
      try { photo = photo && new URL(photo, base).href.replace(/^http:/, 'https:'); } catch { photo = ''; }
      if (!gov(photo)) photo = '';
      out.push({ name: cut(g('name'), 80), post: cut(g('post'), 120), office: cut(g('office'), 120), mail: (g('mail').match(/[\w.+-]{1,64}@[\w-]+(?:\.[\w-]+)+/) || [''])[0], mob: mobile(g('mob')), phone: en(g('phone')), batch: en(g('batch')).replace(/\D/g, '').slice(0, 3).replace(/^0$/, ''), photo });
    }
  }
  return out;
}
// The DC only: not "জেলা প্রশাসকের গোপনীয় সহকারী" or "Deputy Commissioner's PA"
export const isDC = p => /^জেলা প্রশাসক(?!ের)/.test(p) && !/সহকারী|কার্যালয়/.test(p) || /^deputy commissioner(?!['’]?s\b|.*(additional|assistant|office|\bpa\b))/i.test(p);
// Police Headquarters page: serial, district, mobile, repeated across each row
export function spList(html, names) {
  const by = new Map(names.map(([id, bn]) => [norm(bn), id])), out = {};
  for (const r of tables(html).flat()) { const c = r.map(x => clean(x.text)); c.forEach((x, i) => { const id = by.get(norm(x)), m = mobile(c[i + 1]); if (id && m && !(id in out)) out[id] = m; }); }
  return out;
}
// Refuse a batch that looks like a broken page rather than real transfers
export function guard(prev, next, max = .3) {
  const k = Object.keys(prev); if (k.length < 5) return { ok: true, changed: [] };
  const changed = k.filter(x => next[x] && next[x] !== prev[x]), lost = k.filter(x => !next[x]);
  return { ok: changed.length <= k.length * max && lost.length <= k.length * .5, changed, lost };
}
