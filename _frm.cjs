const fs = require('fs');
const buf = fs.readFileSync('public/schools-data.js');
const raw = buf.toString('utf8');
const schools = new Function(raw + '\nreturn SCHOOLS_DATA;')();
let fail = 0;
const T = (n, c) => { if (!c) fail++; console.log(`${c ? 'OK  ' : 'FAIL'} ${n}`); };

// Убираем содержимое <span class="formula"> и <a ...>...</a>, чтобы найти ОСТАТКИ формул
const strip = (html) => html
  .replace(/<span class="formula">[\s\S]*?<\/span>/g, '§')
  .replace(/<a class="status-tag[^"]*"[^>]*>[\s\S]*?<\/a>/g, '§')
  .replace(/<b>[\s\S]*?<\/b>/g, '§')
  .replace(/<br \/>/g, ' ');

const FORMULA_RE = /\b\d+d\d+\b|\[[AESPCIL]\]|Ранг \[[AESPCIL]\]|×\s*\d/;
let totalFormulas = 0;

console.log('=== остатки формул вне .formula ===');
for (const s of schools) {
  for (const r of s.ranks) {
    const n = (r.desc.match(/<span class="formula">/g) || []).length;
    totalFormulas += n;
    const leftover = strip(r.desc);
    const m = leftover.match(FORMULA_RE);
    const ok = !m;
    if (!ok) fail++;
    console.log(`${ok ? 'OK  ' : 'FAIL'} ${s.id} L${r.level} "${r.name}": ${n} формул${m ? ' | ОСТАЛОСЬ: ' + m[0] : ''}`);
  }
}

console.log(`\nВсего обёрнуто формул: ${totalFormulas}`);
T('формул больше 0', totalFormulas > 0);

console.log('\n=== ссылки на статусы не тронуты ===');
for (const s of schools) {
  const links = s.ranks.reduce((a, r) => a + (r.desc.match(/<a class="status-tag/g) || []).length, 0);
  T(`${s.id}: ${links} ссылок целы`, !s.ranks.some(r => r.desc.includes('class="formula"><a')));
}
const st = fs.readFileSync('public/statuses.html', 'utf8');
const tmpl = st.slice(st.indexOf('<template id="status-source">'), st.indexOf('</template>'));
const anchors = [...tmpl.matchAll(/<article[^>]*id="(status-[a-z]+)"/g)].map(m => m[1]);
const hrefs = [...new Set([...raw.matchAll(/statuses\.html#(status-[a-z]+)/g)].map(m => m[1]))];
T(`все ${hrefs.length} якорей резолвятся`, hrefs.every(h => anchors.includes(h)));

console.log('\n=== текст не изменён (сравнение без тегов) ===');
const plain = (h) => h.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const EXPECT = {
  'blood-1': '1 раз в раунд при нанесении урона — накладываешь на цель стаки [Кровотечение] в количестве = Ранг [C].',
  'blood-2': 'Атака оружием ближнего боя + хил 1d6 + Ранг [C] (2d6 + Ранг [C] если на цели есть [Кровотечение]). Можно как реакцию при атаке врага в ближнем бою (если не использовал в свой ход).',
};
const b = schools.find(s => s.id === 'blood');
T('blood L1 текст идентичен', plain(b.ranks[0].desc) === EXPECT['blood-1']);
T('blood L2 текст идентичен', plain(b.ranks[1].desc) === EXPECT['blood-2']);

console.log('\n=== CSS .formula ===');
for (const f of ['public/school.html', 'public/rulebook.html']) {
  const s = fs.readFileSync(f, 'utf8');
  const rule = /\.formula\s*\{([^}]*)\}/.exec(s)?.[1] || '';
  const ok = /font-weight:\s*700/.test(rule) && /color:\s*#fbbf24/.test(rule) &&
             /rgba\(251,\s*191,\s*36,\s*0?\.08\)/.test(rule) && /padding:\s*1px 5px/.test(rule) &&
             /border-radius:\s*3px/.test(rule) && /Courier New/.test(rule) && /white-space:\s*nowrap/.test(rule);
  if (!ok) fail++;
  console.log(`${ok ? 'OK  ' : 'FAIL'} ${f}`);
}

console.log('\n=== кодировка ===');
T('UTF-8 без BOM', !(buf[0] === 0xEF && buf[1] === 0xBB && buf[2] === 0xBF) && Buffer.from(raw, 'utf8').equals(buf) && !raw.includes('\uFFFD'));

console.log('\n' + (fail === 0 ? 'ALL CHECKS PASSED' : `FAILURES: ${fail}`));
process.exit(fail === 0 ? 0 : 1);
