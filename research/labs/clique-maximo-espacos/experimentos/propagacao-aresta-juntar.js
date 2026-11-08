// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.propagacao-aresta-juntar
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-08
// atualizado_em: 2026-11-08
// Junta as partes de propagacao-aresta-completo.c e diz, por teste (T = triangulo, K = K4), quantas chaves
// e quantas ambiguas (mesma chave, delta diferente). Uso: node propagacao-aresta-juntar.js n parte1.txt parte2.txt ...
'use strict';
const fs = require('fs');
const [n, ...arqs] = process.argv.slice(2); const N = +n;
let rem = 0, perr = 0; const m = { T: new Map(), K: new Map() };
for (const a of arqs) for (const l of fs.readFileSync(a, 'utf8').split('\n')) { if (!l) continue; const p = l.split(' ');
  if (p[0] === 'R') { rem += +p[1]; perr += +p[2]; continue; }
  const mp = m[p[0]]; if (!mp.has(p[1])) mp.set(p[1], new Map()); if (!mp.get(p[1]).has(p[2])) mp.get(p[1]).set(p[2], p[3]); }
console.log(`COMPLETO n=${N} grafos=${2 ** (N * (N - 1) / 2)} remocoes=${rem} partes=${arqs.length}`);
console.log(`  perda != c_uv: ${perr}`);
const L = N - 1, lista = h => h.match(/../g).map(x => parseInt(x, 16)).join('.');
for (const [t, rot] of [['T', 'delta_uw por (c_uv, c_uw, c_vw)'], ['K', "delta_ww' pelas 6 listas do K4"]]) {
  const amb = [...m[t].entries()].filter(([, s]) => s.size > 1);
  console.log(`  ${rot}: chaves=${m[t].size} ambiguas=${amb.length}`);
  if (amb.length) { const [k, s] = amb[0]; const ks = k.match(new RegExp(`.{${2 * L}}`, 'g')).map(lista);
    console.log(`    exemplo chave: ${ks.join(' | ')}`);
    for (const [v, ex] of s) console.log(`      delta(k=2..n)=[${lista(v)}] exemplo=${ex}`); }
}
