// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.teto-degeneracao
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-07
// atualizado_em: 2026-12-07
// Pedido do Guilherme (2026-12-07): atacar o teto do esparso de grau médio fixo, G(n, c/n), sem depender do grau máximo.
// Prova em teto-degeneracao-2026-12-07.md. Construção: ordem de degeneração (cada vértice tem ≤ d vizinhos antes dele);
// cada primo pequeno sorteia S com probabilidade p = 1/(d+1) por vértice e fica com os u ∈ S sem vizinho anterior em S.
// O conjunto é independente, e um par não adjacente cai nele com probabilidade ≥ p²(1−p)^(2d) ≥ 1/(e²(d+1)²).
// Teto provado: ⌊e²(d+1)²·ln X⌋ + 1, com X = número de não-arestas (cores = vértices sozinhos).
// Este script:
//  1. mede degeneração d, grau máximo Δ e arestas isoladas (emparelhamento induzido) de G(n, c/n) até n = 10^6;
//  2. sorteia primos pequenos até cobrir todos os pares não adjacentes (n ≤ 4000), e compara com o teto por d e por Δ;
//  3. confere a codificação em inteiros pelo mdc, todos os pares (n ≤ 300).
// Uso: node teto-degeneracao.js [semente=1]
'use strict';
const { exata } = require('./a1-coloracao-primos-grandes.js');
const { codifica } = require('./cobertura-melhor.js');

// gerador mulberry32 (inteiros de 32 bits com Math.imul). O congruencial (seed*1103515245+12345) % 2^31 em ponto
// flutuante, usado em outros scripts do lab, perde os bits baixos e cai num ciclo de período 10466 (revisão de 2026-12-07).
let seed = (Number(process.argv[2] || 1) * 2654435761) >>> 0;
const rnd = () => { seed = (seed + 0x6D2B79F5) >>> 0; let z = seed; z = Math.imul(z ^ (z >>> 15), z | 1); z ^= z + Math.imul(z ^ (z >>> 7), z | 61); return ((z ^ (z >>> 14)) >>> 0) / 4294967296; };

// G(n, c/n) em listas de adjacência; sorteio por saltos geométricos sobre os C(n,2) pares
function gnp(n, p) {
  const adj = Array.from({ length: n }, () => []); let v = 1, w = -1; const lq = Math.log(1 - p);
  while (v < n) { w += 1 + Math.floor(Math.log(1 - rnd()) / lq); while (w >= v && v < n) { w -= v; v++; } if (v < n) { adj[v].push(w); adj[w].push(v); } }
  return adj;
}
// degeneração por remoção do vértice de menor grau (baldes); devolve d e a ordem (o vértice removido primeiro vem por último)
function degeneracao(adj) {
  const n = adj.length, deg = adj.map(a => a.length), maxd = deg.reduce((m, g) => Math.max(m, g), 0), b = Array.from({ length: maxd + 1 }, () => new Set());
  deg.forEach((g, v) => b[g].add(v)); const fora = new Uint8Array(n), rem = []; let d = 0, i = 0;
  for (let t = 0; t < n; t++) { while (i > 0 && b[i - 1].size) i--; while (!b[i].size) i++; const v = b[i].values().next().value; b[i].delete(v);
    fora[v] = 1; rem.push(v); d = Math.max(d, i);
    for (const w of adj[v]) if (!fora[w]) { b[deg[w]].delete(w); deg[w]--; b[deg[w]].add(w); if (deg[w] < i) i = deg[w]; } }
  return { d, ordem: rem.reverse() };   // na ordem devolvida, cada vértice tem ≤ d vizinhos antes dele
}
const arestasIsoladas = adj => adj.reduce((s, a, v) => s + (a.length === 1 && adj[a[0]].length === 1 && v < a[0] ? 1 : 0), 0);
const tetoPor = (x, X) => Math.floor(Math.E ** 2 * (x + 1) ** 2 * Math.log(X)) + 1;

// ---------- 1. degeneração, Δ, arestas isoladas ----------
console.log('1. G(n, c/n): degeneração d, grau máximo Δ, arestas isoladas (emparelhamento induzido)');
console.log('   c    n         d   Δ    isoladas  isoladas/n   (c/2)e^(−2c)');
for (const c of [1, 3, 6]) for (const n of [1000, 10000, 100000, 1000000]) {
  const adj = gnp(n, c / n), { d } = degeneracao(adj), D = adj.reduce((m, a) => Math.max(m, a.length), 0), iso = arestasIsoladas(adj);
  console.log(`   ${String(c).padEnd(4)} ${String(n).padEnd(9)} ${String(d).padEnd(3)} ${String(D).padEnd(4)} ${String(iso).padEnd(9)} ${(iso / n).toFixed(4).padEnd(12)} ${(c / 2 * Math.exp(-2 * c)).toFixed(4)}`);
}

// ---------- 2. sorteio até cobrir ----------
function sorteia(adj, d, ordem, limite) {
  const n = adj.length, pos = new Int32Array(n); ordem.forEach((v, i) => { pos[v] = i; });
  const ant = adj.map((a, v) => a.filter(w => pos[w] < pos[v]));
  const viz = new Uint8Array(n * n); adj.forEach((a, v) => a.forEach(w => { viz[v * n + w] = 1; }));
  const desc = new Uint8Array(n * n); let resta = 0;
  for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (!viz[u * n + v]) { desc[u * n + v] = 1; resta++; }
  const X = resta, p = 1 / (d + 1), conj = [];
  while (resta > 0 && conj.length < limite) {
    const S = new Uint8Array(n); for (let v = 0; v < n; v++) if (rnd() < p) S[v] = 1;
    const I = []; for (let v = 0; v < n; v++) if (S[v] && ant[v].every(w => !S[w])) I.push(v);
    for (let i = 0; i < I.length; i++) for (let j = i + 1; j < I.length; j++) { const a = Math.min(I[i], I[j]), b = Math.max(I[i], I[j]); if (desc[a * n + b]) { desc[a * n + b] = 0; resta--; } }
    conj.push(I);
  }
  return { conj, resta, X, independentes: conj.every(I => I.every(u => I.every(v => u === v || !viz[u * n + v]))) };
}
console.log('\n2. primos pequenos sorteados até cobrir todos os pares não adjacentes (c = 3)');
console.log('   n      d  Δ   sorteios  sorteios/ln n  teto por d  teto por Δ  independentes  exata (mdc, n ≤ 300)');
for (const n of [50, 100, 200, 300, 500, 1000, 2000, 4000]) {
  const adj = gnp(n, 3 / n), { d, ordem } = degeneracao(adj), D = adj.reduce((m, a) => Math.max(m, a.length), 0);
  const { conj, resta, X, independentes } = sorteia(adj, d, ordem, 100000);
  let ex = '-';
  if (n <= 300) { const A = Array.from({ length: n }, () => new Uint8Array(n)); adj.forEach((a, v) => a.forEach(w => { A[v][w] = 1; }));
    ex = exata(n, A, codifica(n, Array.from({ length: n }, (_, v) => [v]), conj).V) ? 'true' : 'FALSE'; }
  console.log(`   ${String(n).padEnd(6)} ${String(d).padEnd(2)} ${String(D).padEnd(3)} ${String(conj.length + (resta ? ' (incompleto)' : '')).padEnd(9)} ${(conj.length / Math.log(n)).toFixed(1).padEnd(14)} ${String(tetoPor(d, X)).padEnd(11)} ${String(tetoPor(D, X)).padEnd(11)} ${String(independentes).padEnd(14)} ${ex}`);
}

// ---------- 3. a cota de degeneração do primeiro momento ----------
// P(algum S com s vértices tem ≥ t·s arestas) ≤ [e·(ec/(2t))^t·(s/n)^(t−1)]^s; com t ≥ max(3, e·c) a soma sobre s vai a 0.
// Então d ≤ 2t − 1 com alta probabilidade. Mostra t e 2t − 1 ao lado do d medido.
console.log('\n3. cota de degeneração pelo primeiro momento: t = max(3, ⌈e·c⌉), d ≤ 2t − 1');
for (const c of [1, 3, 6]) { const t = Math.max(3, Math.ceil(Math.E * c)); console.log(`   c = ${c}: t = ${t}, cota d ≤ ${2 * t - 1}; teto por essa cota em n = 10^6: ${tetoPor(2 * t - 1, 1e12 / 2)}`); }
