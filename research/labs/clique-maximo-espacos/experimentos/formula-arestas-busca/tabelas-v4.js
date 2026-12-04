// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.formula-arestas-busca.tabelas-v4
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-30
// atualizado_em: 2026-11-30
// Memo por candidatos e poda pelo irmao (pedido do Guilherme, 2026-11-30). Ver indice-por-arestas-2026-11-28.md §11.
// Tabelas a partir dos JSON de medir-v4.js.
// Uso: node tabelas-v4.js melhor  arq.jsonl...   -> pior caso da MELHOR base (min sobre bases do max do conjunto; junta maximos de grafos diferentes)
//      node tabelas-v4.js base    arq.jsonl...   -> base a base: max(forma)/max(sem) da propria base
//      node tabelas-v4.js conta   arq.jsonl...   -> contagem de conjuntos em que cada forma baixa o pior caso (melhor base e base a base)
// Razao: modelos cons0, pal, P, Psc, P2 contra o max de consultas (cons0) do 'sem'; passosM contra o max de passos (passosM) do 'sem'.
'use strict';
const fs = require('fs');
const [modo, ...arqs] = process.argv.slice(2);
const MODS = ['cons0', 'passosM', 'pal', 'P', 'Psc', 'P2'];
const FORMAS = (process.env.FORMAS || 'memoP,memoP8,irm1,irmaos,subGlobal').split(',');
const R = []; for (const a of arqs) for (const l of fs.readFileSync(a, 'utf8').split(/\r?\n/)) if (l.trim()) R.push(JSON.parse(l));
const conjs = [...new Set(R.map(r => r.conj))];
const get = (c, b, f) => R.find(r => r.conj === c && r.base === b && r.forma === f);
const ok = r => r && r.est === 0;
const ref = (rs, m) => m === 'passosM' ? rs.max.passosM : rs.max.cons0;
const f3 = x => (x === Infinity || isNaN(x)) ? '-' : x.toFixed(3);
const cont = { melhor: {}, base: {} }; for (const f of FORMAS) { cont.melhor[f] = {}; cont.base[f] = {}; for (const m of MODS) { cont.melhor[f][m] = [0, 0]; cont.base[f][m] = [0, 0]; } }
const linhasM = [], linhasB = [];
for (const c of conjs) { const bases = [...new Set(R.filter(r => r.conj === c).map(r => r.base))];
  // melhor base
  const bestSem = m => { let v = Infinity, w = ''; for (const b of bases) { const s = get(c, b, 'sem'); if (ok(s) && ref(s, m) < v) { v = ref(s, m); w = b; } } return [v, w]; };
  const bestF = (f, m) => { let v = Infinity, w = ''; for (const b of bases) { const s = get(c, b, f); if (ok(s) && s.max[m] < v) { v = s.max[m]; w = b; } } return [v, w]; };
  const [s0, w0] = bestSem('cons0');
  if (s0 < Infinity) { const cel = FORMAS.map(f => { if (!bases.some(b => get(c, b, f))) return '-'; return MODS.map(m => { const [v] = bestF(f, m), q = v / bestSem(m)[0]; if (isFinite(q)) { cont.melhor[f][m][1]++; if (q < 1) cont.melhor[f][m][0]++; } return f3(q); }).join('/'); });
    linhasM.push(`| ${c} | ${w0} ${s0} | ` + cel.join(' | ') + ' |'); }
  for (const b of bases) { const s = get(c, b, 'sem'); if (!ok(s)) { linhasB.push(`| ${c} | ${b} | EST | ` + FORMAS.map(f => { const x = get(c, b, f); return x ? (ok(x) ? 'termina' : 'EST') : '-'; }).join(' | ') + ' |'); continue; }
    const cel = FORMAS.map(f => { const x = get(c, b, f); if (!x) return '-'; if (!ok(x)) return 'EST'; return MODS.map(m => { const q = x.max[m] / ref(s, m); cont.base[f][m][1]++; if (q < 1) cont.base[f][m][0]++; return f3(q); }).join('/') + ` (${x.poda}p, ${x.ent}e)`; });
    linhasB.push(`| ${c} | ${b} | ${s.max.cons0} | ` + cel.join(' | ') + ' |'); } }
const cab = '| conjunto | ' + (modo === 'melhor' ? 'melhor sem (base, max cons)' : 'base | max cons sem') + ' | ' + FORMAS.map(f => `${f} ${MODS.join('/')}`).join(' | ') + ' |';
if (modo === 'melhor') { console.log(cab); console.log('|---|---|' + FORMAS.map(() => '---').join('|') + '|'); linhasM.forEach(l => console.log(l)); }
else if (modo === 'base') { console.log(cab); console.log('|---|---|---|' + FORMAS.map(() => '---').join('|') + '|'); linhasB.forEach(l => console.log(l)); }
else { for (const t of ['melhor', 'base']) { console.log(`\n${t === 'melhor' ? 'MELHOR BASE' : 'BASE A BASE'}: conjuntos em que a forma baixa o pior caso, por modelo ${MODS.join(' / ')}`);
    for (const f of FORMAS) console.log(`  ${f.padEnd(10)} ` + MODS.map(m => `${cont[t][f][m][0]}/${cont[t][f][m][1]}`).join('  ')); } }
