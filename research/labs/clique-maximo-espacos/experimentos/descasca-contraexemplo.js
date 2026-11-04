// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.descasca-contraexemplo
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-03
// atualizado_em: 2026-11-03
// Contraexemplo construído para "descasca" (atacar-falha-peca.js), que não errou em sorteio nem na busca adversária
// (descasca-adversario.js) até n = 14/20.
// Construção: clique K de tamanho k e uma família de blocos T ⊆ K que cobre cada par de K EXATAMENTE uma vez. Cada
// bloco T recebe um "enfeite" H_T (grafo à parte, ligado a todos os vértices de T e a mais nada) com grau mínimo D e
// clique c tais que  D + |T| > k - 1  (na peça de uv ⊆ T, o enfeite tem mais vizinhos que os vértices de K fora de T)
// e  c + |T| < k  (o enfeite não cria clique de tamanho k). Como cada par está em um só bloco, um vértice de K fora de
// T não vê nenhum enfeite presente na peça, e fica com grau k - 1: o descasque o tira primeiro, e o clique se perde.
// Enfeites: K_{3,3} (D = 3, c = 2) para bloco de 3; octaedro K_{2,2,2} (D = 4, c = 3) para bloco de 2.
// Testes: (A) k = 6, blocos {1,2,3},{1,4,5},{2,4,6},{3,5,6} (K33) e {1,6},{2,5},{3,4} (octaedro): 6 + 7*6 = 48 vértices;
//         (B) k = 6, todo par com seu octaedro: 6 + 15*6 = 96 vértices.
// Usa BigInt como máscara (n > 31). Uso: node descasca-contraexemplo.js
'use strict';
const pc = m => { let c = 0; while (m) { m &= m - 1n; c++; } return c; };
const bits = m => { const o = []; let i = 0; while (m) { if (m & 1n) o.push(i); m >>= 1n; i++; } return o; };
const B = i => 1n << BigInt(i);
function montar(k, blocos) {
  const arestas = [];
  for (let a = 0; a < k; a++) for (let b = a + 1; b < k; b++) arestas.push([a, b]);
  let n = k;
  for (const T of blocos) {
    const H = [...Array(6).keys()].map(i => n + i); n += 6;
    if (T.length === 3) { for (const x of H.slice(0, 3)) for (const y of H.slice(3)) arestas.push([x, y]); }       // K33
    else { for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) if (j !== i + 3) arestas.push([H[i], H[j]]); } // octaedro (i, i+3 opostos)
    for (const h of H) for (const t of T) arestas.push([h, t - 1]);
  }
  const adj = new Array(n).fill(0n);
  for (const [a, b] of arestas) { adj[a] |= B(b); adj[b] |= B(a); }
  return { n, adj };
}
function omega({ n, adj }) {
  let best = 0;
  (function bk(R, P, X) {
    if (!P && !X) { best = Math.max(best, pc(R)); return; }
    if (pc(R) + pc(P) <= best) return;
    let piv = -1, m = -1; for (const u of bits(P | X)) { const g = pc(P & adj[u]); if (g > m) { m = g; piv = u; } }
    for (const v of bits(P & ~adj[piv])) { bk(R | B(v), P & adj[v], X & adj[v]); P &= ~B(v); X |= B(v); }
  })(0n, (1n << BigInt(n)) - 1n, 0n);
  return best;
}
function descasca({ n, adj }) {
  let c = 1;
  for (let u = 0; u < n; u++) for (const v of bits(adj[u])) if (v > u) {
    let P = (adj[u] & adj[v]) | B(u) | B(v);
    for (;;) {
      let pior = -1, gp = 1e9, cheio = true, s = pc(P);
      for (const x of bits(P)) { const g = pc(adj[x] & P); if (g < s - 1) cheio = false; if (g < gp && x !== u && x !== v) { gp = g; pior = x; } }
      if (cheio || pior < 0) break;
      P &= ~B(pior);
    }
    c = Math.max(c, pc(P));
  }
  return c;
}
function cl0({ n, adj }) {
  let c = 1;
  for (let u = 0; u < n; u++) for (const v of bits(adj[u])) if (v > u) {
    const P = (adj[u] & adj[v]) | B(u) | B(v);
    if (bits(P).every(x => ((adj[x] | B(x)) & P) === P)) c = Math.max(c, pc(P));
  }
  return c;
}
const casos = {
  'A (k=6, 4 blocos K33 + 3 octaedros)': montar(6, [[1, 2, 3], [1, 4, 5], [2, 4, 6], [3, 5, 6], [1, 6], [2, 5], [3, 4]]),
  'B (k=6, um octaedro por par)': montar(6, (() => { const o = []; for (let a = 1; a <= 6; a++) for (let b = a + 1; b <= 6; b++) o.push([a, b]); return o; })()),
};
for (const [nome, G] of Object.entries(casos)) {
  const arestas = G.adj.reduce((s, x) => s + pc(x), 0) / 2;
  console.log(`${nome} | vertices=${G.n} arestas=${arestas} | ω=${omega(G)} | descasca=${descasca(G)} | cl0=${cl0(G)}`);
}
