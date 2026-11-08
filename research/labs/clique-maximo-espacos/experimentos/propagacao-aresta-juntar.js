// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.propagacao-aresta-juntar
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-08
// atualizado_em: 2026-11-08
// Junta as partes de propagacao-aresta-completo.c (testes T = triangulo, K = K4) e de propagacao-aresta-k4-uw.c
// (testes F, S, N; ultima coluna = vezes que a chave apareceu, para medir se a amostra testou a chave) e diz, por teste, quantas chaves e quantas ambiguas (mesma chave, delta diferente).
// Uso: node propagacao-aresta-juntar.js n parte1.txt parte2.txt ...
'use strict';
const fs = require('fs');
const [n, ...arqs] = process.argv.slice(2); const N = +n;
const ROT = { T: 'delta_uw por (c_uv, c_uw, c_vw)', K: "delta_ww' pelas 6 listas do K4",
  F: 'delta_uw por triangulo + K4 {u,v,w,x} em volta (forte, na posicao)', S: 'delta_uw por triangulo + K4 em volta (fraca, sem posicao)',
  N: 'delta_uw por triangulo + so o numero de x' };
let rem = 0, perr = 0; const m = {}, hits = {};
for (const a of arqs) for (const l of fs.readFileSync(a, 'utf8').split('\n')) { if (!l) continue; const p = l.split(' ');
  if (p[0] === 'R') { rem += +p[1]; perr += +p[2]; continue; }
  const mp = m[p[0]] || (m[p[0]] = new Map()); if (!mp.has(p[1])) mp.set(p[1], new Map()); if (!mp.get(p[1]).has(p[2])) mp.get(p[1]).set(p[2], p[3]);
  if (p[4] !== undefined) { const h = hits[p[0]] || (hits[p[0]] = new Map()); h.set(p[1], (h.get(p[1]) || 0) + +p[4]); } }
console.log(`COMPLETO n=${N} grafos=${2 ** (N * (N - 1) / 2)} casos=${rem} partes=${arqs.length}`);
if ('T' in m) console.log(`  perda != c_uv: ${perr}`);
const L = N - 1, lista = h => h.match(/../g).map(x => parseInt(x, 16)).join('.');
for (const t of Object.keys(m)) {
  const amb = [...m[t].entries()].filter(([, s]) => s.size > 1);
  const rep = hits[t] ? ` vistas>=2=${[...hits[t].values()].filter(x => x >= 2).length}` : '';
  console.log(`  ${t} ${ROT[t] || t}: chaves=${m[t].size} ambiguas=${amb.length}${rep}`);
  if (amb.length) { const [k, s] = amb[0];
    if (k.length === 2 * L * 3 || k.length === 2 * L * 6) console.log(`    exemplo chave: ${k.match(new RegExp(`.{${2 * L}}`, 'g')).map(lista).join(' | ')}`);
    for (const [v, ex] of s) console.log(`      delta=[${lista(v)}] exemplo=${ex}`); }
}
