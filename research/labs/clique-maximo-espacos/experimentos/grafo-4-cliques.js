// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.grafo-4-cliques
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-04
// atualizado_em: 2026-11-04
// Ideia do Guilherme (2026-11-04): montar um grafo novo G4 em que cada VÉRTICE é um 4-clique de G e cada ARESTA liga
// dois 4-cliques que dividem um triângulo (a ligação "por 4-clique: triângulo", que cresce linear: 4·(n−4) em K_n).
// O script:
//   exemplo          — mostra a tabela de adjacência de G4 para K6 (15 vértices) e para um grafo pequeno com buraco;
//   medir N Q        — sorteia Q grafos de N vértices (densidade variada) e mede: vértices/arestas/grau de G4, ω(G),
//                      ω(G4), e confere a hipótese H abaixo.
// Hipótese H (a conferir, não provada aqui): ω(G4) = max( max_t c4(t), 5 se ω(G) >= 5 ), onde c4(t) = quantos 4-cliques
//   contêm o triângulo t. Motivo: 4-conjuntos que se cruzam dois a dois em 3 vértices ou têm um triângulo comum, ou
//   cabem num mesmo 5-conjunto.
// Uso: node grafo-4-cliques.js exemplo | node grafo-4-cliques.js medir N Q
'use strict';
const [modo, a1, a2] = process.argv.slice(2);
const pc = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
const bits = m => { const o = []; while (m) { const v = 31 - Math.clz32(m & -m); o.push(v); m &= m - 1; } return o; };
function omegaArr(adj, N) { // BK com pivô; adj = array de BigInt (serve para G e para G4)
  let best = 0; const pcB = x => { let c = 0; while (x) { x &= x - 1n; c++; } return c; };
  const bitsB = x => { const o = []; let i = 0; while (x) { if (x & 1n) o.push(i); x >>= 1n; i++; } return o; };
  (function rec(r, P, X) {
    if (!P && !X) { best = Math.max(best, r); return; }
    if (r + pcB(P) <= best) return;
    let piv = -1, m = -1; for (const u of bitsB(P | X)) { const g = pcB(P & adj[u]); if (g > m) { m = g; piv = u; } }
    for (const v of bitsB(P & ~adj[piv])) { const b = 1n << BigInt(v); rec(r + 1, P & adj[v], X & adj[v]); P &= ~b; X |= b; }
  })(0, (1n << BigInt(N)) - 1n, 0n);
  return best;
}
function grafo4(adj, n) { // vértices = 4-cliques (máscara), arestas = dividem 3 vértices
  const Q = [];
  for (let a = 0; a < n; a++) for (const b of bits(adj[a] & ~((2 << a) - 1))) { const Nab = adj[a] & adj[b];
    for (const c of bits(Nab & ~((2 << b) - 1))) for (const d of bits(Nab & adj[c] & ~((2 << c) - 1))) Q.push(1 << a | 1 << b | 1 << c | 1 << d); }
  const A = Q.map(() => 0n);
  for (let i = 0; i < Q.length; i++) for (let j = i + 1; j < Q.length; j++) if (pc(Q[i] & Q[j]) === 3) { A[i] |= 1n << BigInt(j); A[j] |= 1n << BigInt(i); }
  return { Q, A };
}
const nome = q => bits(q).map(v => v + 1).join('');
const adjDeAus = (N, aus) => { const a = new Array(N).fill((1 << N) - 1).map((x, i) => x & ~(1 << i)); if (aus) for (const s of aus.split(',')) { const [x, y] = s.split('-').map(t => +t - 1); a[x] &= ~(1 << y); a[y] &= ~(1 << x); } return a; };
function tabela(titulo, adj, n) {
  const { Q, A } = grafo4(adj, n), E = A.reduce((s, x) => s + bits32(x), 0) / 2;
  console.log(`\n${titulo}: G4 tem ${Q.length} vértices e ${E} arestas | ω(G)=${omegaArr(adj.map(BigInt), n)} | ω(G4)=${omegaArr(A, Q.length)}`);
  console.log('      ' + Q.map(nome).join(' ') + ' | grau');
  Q.forEach((q, i) => console.log(nome(q) + '  ' + Q.map((_, j) => (A[i] >> BigInt(j) & 1n ? '  1 ' : '  . ')).join(' ') + ' | ' + bits32(A[i])));
}
function bits32(x) { let c = 0; while (x) { x &= x - 1n; c++; } return c; }
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
if (modo === 'exemplo') {
  tabela('K6 (todos ligados)', adjDeAus(6, ''), 6);
  tabela('6 vértices sem a aresta 1-2', adjDeAus(6, '1-2'), 6);
} else if (modo === 'medir') {
  const n = +a1, Q = +a2, r = rng(7070 + n), t0 = Date.now();
  let tot = 0, comQ = 0, okH = 0, maxV = 0, maxE = 0, maxGrau = 0, ex = null; const pares = new Map();
  for (let i = 0; i < Q; i++) {
    const q = 0.3 + 0.68 * r(), adj = new Array(n).fill(0);
    for (let b = 1; b < n; b++) for (let a = 0; a < b; a++) if (r() < q) { adj[a] |= 1 << b; adj[b] |= 1 << a; }
    tot++; const { Q: L, A } = grafo4(adj, n); if (!L.length) continue; comQ++;
    const om = omegaArr(adj.map(BigInt), n), om4 = omegaArr(A, L.length);
    const ct = new Map(); for (const x of L) for (const v of bits(x)) { const t = x & ~(1 << v); ct.set(t, (ct.get(t) || 0) + 1); }
    const h = Math.max(...ct.values(), om >= 5 ? 5 : 0);
    if (h === om4) okH++; else if (!ex) ex = `ω(G)=${om} ω(G4)=${om4} H=${h}`;
    const k = `${om}->${om4}`; pares.set(k, (pares.get(k) || 0) + 1);
    maxV = Math.max(maxV, L.length); const E = A.reduce((s, x) => s + bits32(x), 0) / 2; maxE = Math.max(maxE, E);
    for (const x of A) maxGrau = Math.max(maxGrau, bits32(x));
  }
  console.log(`MEDIR | n=${n} | grafos=${tot} | com 4-clique: ${comQ} | ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  console.log(`  G4 maior: ${maxV} vértices, ${maxE} arestas, grau máximo ${maxGrau} (teto em K_n: 4·(n−4) = ${4 * (n - 4)})`);
  console.log(`  hipótese H (ω(G4) = max(max c4(t), 5 se ω>=5)): vale em ${okH} de ${comQ}${ex ? ` | falha ex: ${ex}` : ''}`);
  console.log(`  ω(G) -> ω(G4): ${[...pares].sort().map(([k, c]) => `${k}:${c}`).join(' ')}`);
}
