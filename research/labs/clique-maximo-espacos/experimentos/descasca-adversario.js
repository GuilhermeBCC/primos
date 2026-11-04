// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.descasca-adversario
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-03
// atualizado_em: 2026-11-03
// Continuação de atacar-falha-peca.js (2026-11-03): "descasca" não errou em grafos sorteados até n = 20. Critério do
// lab é pior caso, então aqui uma busca adversária procura grafo em que descasca < ω.
// descasca: para cada aresta uv, P = {u,v} ∪ N(u)∩N(v); tira o vértice (≠ u, v) com menos vizinhos em P até P ser
// clique; resposta = maior P final.
// Busca: subida com reinícios. Pontuação = número de arestas uv cujo descasque chega a ω (quer-se 0, com ω fixo pelo
// BK). Troca uma aresta por vez; aceita se a pontuação não sobe (e com chance pequena se sobe).
// Uso: node descasca-adversario.js N [reinicios] [passos]
'use strict';
const n = +process.argv[2], REIN = +(process.argv[3] || 200), PASSOS = +(process.argv[4] || 4000);
const pc = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
const bits = m => { const o = []; while (m) { const v = 31 - Math.clz32(m & -m); o.push(v); m &= m - 1; } return o; };
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function omega(adj) {
  let b = 0;
  (function bk(R, P, X) {
    if (!P && !X) { b = Math.max(b, pc(R)); return; }
    if (pc(R) + pc(P) <= b) return;
    let piv = 31 - Math.clz32((P | X) & -(P | X)), m = -1; for (const u of bits(P | X)) { const g = pc(P & adj[u]); if (g > m) { m = g; piv = u; } }
    for (const v of bits(P & ~adj[piv])) { bk(R | 1 << v, P & adj[v], X & adj[v]); P &= ~(1 << v); X |= 1 << v; }
  })(0, (1 << n) - 1, 0);
  return b;
}
function descascaPeca(adj, u, v) {
  let P = (adj[u] & adj[v]) | 1 << u | 1 << v;
  for (;;) {
    let pior = -1, gp = 99, cheio = true;
    for (const x of bits(P)) { const g = pc(adj[x] & P); if (g < pc(P) - 1) cheio = false; if (g < gp && x !== u && x !== v) { gp = g; pior = x; } }
    if (cheio || pior < 0) return pc(P);
    P &= ~(1 << pior);
  }
}
function avaliar(adj) {
  const om = omega(adj); let boas = 0, d = 1;
  for (let u = 0; u < n; u++) for (const v of bits(adj[u])) if (v > u) { const s = descascaPeca(adj, u, v); d = Math.max(d, s); if (s >= om) boas++; }
  return { om, boas, d };
}
const r = rng(31337 + n), t0 = Date.now();
let achados = 0, primeiro = null, melhorBoas = Infinity;
for (let k = 0; k < REIN && achados < 5; k++) {
  const adj = new Array(n).fill(0), q = 0.4 + 0.5 * r();
  for (let b = 1; b < n; b++) for (let a = 0; a < b; a++) if (r() < q) { adj[a] |= 1 << b; adj[b] |= 1 << a; }
  let cur = avaliar(adj);
  for (let p = 0; p < PASSOS && cur.boas > 0; p++) {
    const a = Math.floor(r() * n); let b = Math.floor(r() * (n - 1)); if (b >= a) b++;
    adj[a] ^= 1 << b; adj[b] ^= 1 << a;
    const nv = avaliar(adj);
    if (nv.boas <= cur.boas || r() < 0.02) cur = nv; else { adj[a] ^= 1 << b; adj[b] ^= 1 << a; }
  }
  melhorBoas = Math.min(melhorBoas, cur.boas);
  if (cur.boas === 0 && cur.om >= 2) {
    achados++;
    if (!primeiro) { const aus = []; for (let b = 1; b < n; b++) for (let a = 0; a < b; a++) if (!(adj[a] >> b & 1)) aus.push(`${a + 1}-${b + 1}`); primeiro = `ω=${cur.om} descasca=${cur.d} arestas=${adj.reduce((s, x) => s + pc(x), 0) / 2} ausentes=[${aus}]`; }
  }
}
console.log(`ADVERSARIO | n=${n} | reinicios ate ${REIN} x ${PASSOS} passos | grafos com descasca < ω: ${achados} | menor numero de arestas boas: ${melhorBoas} | ${((Date.now() - t0) / 1000).toFixed(1)} s`);
if (primeiro) console.log(`  exemplo: ${primeiro}`);
