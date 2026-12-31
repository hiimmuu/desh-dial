import test from 'node:test'; import assert from 'node:assert/strict'; import { officers, isDC, spList, mobile, guard, tables, gov } from '../parse.mjs';
const T = `<table><tr><th>#</th><th>ছবি</th><th>শিরোনাম</th><th>পদবি</th><th>অফিস শাখা</th><th>ই-মেইল</th><th>মোবাইল নং</th><th>ফোন (অফিস)</th><th>ব্যাচ (বিসিএস)</th></tr>
<tr><td>১</td><td><img src="/files/a.jpg"></td><td>নমুনা এক</td><td>অতিরিক্ত জেলা প্রশাসক</td><td></td><td>a@mopa.gov.bd</td><td>০১৭০০০০০০০১</td><td></td><td>৩০</td></tr>
<tr><td>২</td><td><img src="/files/b.jpg"></td><td>নমুনা দুই</td><td>জেলা প্রশাসক ও জেলা ম্যাজিস্ট্রেট</td><td></td><td>dcx@mopa.gov.bd</td><td>+৮৮০১৭০০-০০০০০২</td><td>০২৯৯</td><td>২৮</td></tr></table>`;
test('finds the DC, not the additional DC', () => { const o = officers(T, 'http://x.gov.bd/p').find(x => isDC(x.post)); assert.deepEqual([o.name, o.mob, o.batch, o.photo, o.mail], ['নমুনা দুই', '01700000002', '28', 'https://x.gov.bd/files/b.jpg', 'dcx@mopa.gov.bd']); });
test('mobile parsing', () => { assert.equal(mobile('01733-300 215'), '01733300215'); assert.equal(mobile('0331-74000'), ''); assert.equal(mobile('N/A'), ''); });
test('employee-list layout', () => { const o = officers('<table><tr><th>নং</th><th>ছবি</th><th>নাম</th><th>পদবি</th><th>অফিসের নাম</th><th>ইমেইল</th><th>মোবাইল</th><th>ফোন (অফিস)</th></tr><tr><td>১</td><td>No Image</td><td>ক</td><td>উপজেলা নির্বাহী অফিসার</td><td>পবা উপজেলা</td><td>unopaba@mopa.gov.bd</td><td>০১৭৩৩৩৫২০০১</td><td>—</td></tr></table>', 'https://x')[0]; assert.deepEqual([o.name, o.office, o.mob, o.photo], ['ক', 'পবা উপজেলা', '01733352001', '']); });
test('SP pairs, spelling variants', () => assert.deepEqual(spList('<table><tr><td>১.</td><td>ঢাকা</td><td>০১৩২০-০৮৯৩০০</td><td>৩৩.</td><td>ফেনী</td><td>০১৩২০-১১২৯০০</td></tr></table>', [[47, 'ঢাকা'], [2, 'ফেনী']]), { 47: '01320089300', 2: '01320112900' }));
test('guard holds a broken page', () => { const p = Object.fromEntries([...Array(10)].map((_, i) => [i, 'a' + i])); assert.equal(guard(p, { ...p, 1: 'z' }).ok, true); assert.equal(guard(p, Object.fromEntries(Object.keys(p).map(k => [k, 'z']))).ok, false); });

test('the DC, not the assistant of the DC', () => { for (const p of ['জেলা প্রশাসক', 'জেলা প্রশাসক ও জেলা ম্যাজিস্ট্রেট', 'Deputy Commissioner']) assert.ok(isDC(p), p); for (const p of ['জেলা প্রশাসকের গোপনীয় সহকারী', "Deputy Commissioner's PA", 'Additional Deputy Commissioner']) assert.ok(!isDC(p), p); });

test('messy tables: missing end tags, comments, scripts, entities, nested', () => {
  assert.deepEqual(tables('<table><!-- <tr><td>no</td></tr> --><tr><td>A&amp;B<br>x<td><script>if(a<b){"<td>"}</script>&#x995;<tr><th>c</table>').map(t => t.map(r => r.map(c => c.text.trim()))), [[['A&B x', 'ক'], ['c']]]);
  assert.equal(tables('<table><tr><td>a<table><tr><td>b</td></tr></table>c</td></tr></table>')[0][0][0].text, 'ac');
});
test('hostile page: outside pictures refused, long names cut, deep nesting is quick', () => {
  const H = '<table><tr><th>ছবি</th><th>নাম</th><th>পদবি</th><th>মোবাইল</th></tr>', row = (i, n) => `<tr><td><img src="${i}"></td><td>${n}</td><td>জেলা প্রশাসক</td><td>01700000001</td></tr>`;
  const o = officers(H + row('https://evil.example/a.jpg', 'ক'.repeat(999)) + row('javascript:alert(1)', 'x') + '</table>', 'https://a.gov.bd/');
  assert.deepEqual(o.map(x => [x.photo, x.name.length]), [['', 80], ['', 1]]);
  const t = Date.now(); tables('<table><tr><td>'.repeat(100000)); tables('<'.repeat(1e6)); tables('<td '.repeat(5e5)); assert.ok(Date.now() - t < 3000);
  for (const u of ['https://x.gov.bd.evil.com', 'http://x.gov.bd', 'https://evilgov.bd', 'javascript:1']) assert.ok(!gov(u), u); assert.ok(gov('https://www.feni.gov.bd/x'));
});
