// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.peneira-indice
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-03
// atualizado_em: 2026-11-03
// Algoritmo do Guilherme (2026-11-03): um bit por clique candidato, na ordem do ÍNDICE do lab (cliques-duas-cores.html):
// arestas primeiro (0 … C(n,2)−1, pelo combToIndex), depois os triângulos, e assim por diante; dentro de cada tamanho vale o
// combToIndex (posição lexicográfica). A cadeia começa toda em "1". Para cada aresta AUSENTE, apaga os cliques que ela toca.
// No fim, lê do último bit para o primeiro: o primeiro "1" é o clique máximo (o tamanho cresce com o índice).
// Precedência: peneira-bits-cliques.js (2026-11-01) é a mesma peneira na ordem das MÁSCARAS (bit = subconjunto); lá o
// clique máximo pede olhar o popcount de todos. Aqui a ordem por tamanho faz a primeira luz do fim ser a resposta.
// Como achar os índices sem esforço (dedução):
//   1. Os k-conjuntos com o mesmo começo (p_1 < … < p_j) ficam SEGUIDOS na ordem lexicográfica: são C(n − p_j, k − j).
//      Fixando o começo até b (o maior vértice da aresta {a,b}), todo o resto é livre: um trecho seguido de bits.
//   2. O passo i do combToIndex soma Σ_{x = prev+1}^{p−1} C(n − x, r), com r = k − i − 1. Pela soma do taco de hóquei
//      (Σ_{m ≤ M} C(m, r) = C(M+1, r+1)) isso é  C(n − prev, r+1) − C(n − p + 1, r+1): uma subtração, sem laço.
//   Então: percorre só os começos que contêm a e terminam em b; cada um dá um trecho, zerado palavra a palavra.
// Variante "de cima": faz a mesma coisa uma camada por vez, da maior para a menor, e para na primeira camada com "1".
// Confere contra BK com pivô (todos os grafos de 5 e 6 vértices; sorteados de 8 a 22) e conta passos na unidade do lab
// (uma operação de palavra; um nó do percurso de começos; uma palavra lida na varredura).
// Uso: node peneira-indice.js
'use strict';
let passos = 0;
const pc = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
function tabelas(n) {
  const C = Array.from({ length: n + 2 }, () => new Array(n + 2).fill(0));
  for (let i = 0; i <= n + 1; i++) { C[i][0] = 1; for (let j = 1; j <= i; j++) C[i][j] = C[i - 1][j - 1] + C[i - 1][j]; }
  const base = new Array(n + 2).fill(0); // base[k] = índice do primeiro k-conjunto
  for (let k = 3; k <= n + 1; k++) base[k] = base[k - 1] + C[n][k - 1];
  return { C, base, total: base[n + 1] };
}
// zera os bits [ini, ini + len) palavra a palavra
function zerar(B, ini, len) {
  let fim = ini + len;
  while (ini < fim) {
    const w = ini >>> 5, o = ini & 31, q = Math.min(32 - o, fim - ini);
    B[w] &= q === 32 ? 0 : ~(((1 << q) - 1) << o) | 0; passos++;
    ini += q;
  }
}
// apaga, na camada k, todos os k-conjuntos que contêm a e b (1 ≤ a < b ≤ n)
function apagarNaCamada(B, T, n, k, a, b) {
  const { C, base } = T;
  (function rec(i, prev, rank, temA) {           // i = posição a preencher (0-based); prev = último elemento (0 = nenhum)
    passos++;
    const r = k - i - 1;                          // quantos vêm depois desta posição
    // posição i recebe b: precisa já ter a; o resto (r elementos) sai de (b, n], um trecho seguido
    if (temA && n - b >= r) zerar(B, base[k] + rank + C[n - prev][r + 1] - C[n - b + 1][r + 1], C[n - b][r]);
    // posição i recebe x < b: sem a ainda, x ≤ a; precisa caber: depois de x faltam r posições, e b (e a, se faltar)
    const lim = temA ? b - 1 : a;
    for (let x = prev + 1; x <= lim; x++) {
      const falta = 1 + (temA || x === a ? 0 : 1);
      if (r < falta) continue; // x < a pede 2 posições depois (a e b); x = a pede só 1: não pode parar o laço
      rec(i + 1, x, rank + C[n - prev][r + 1] - C[n - x + 1][r + 1], temA || x === a);
    }
  })(0, 0, 0, false);
}
function varrerDoFim(B, T, k0 = 2, k1 = null) { // primeiro "1" de trás para frente, entre as camadas k0..k1
  const { base } = T, ini = base[k0], fim = base[(k1 || T.C.length - 2) + 1];
  for (let w = (fim - 1) >>> 5; w >= ini >>> 5; w--) {
    passos++;
    let x = B[w];
    if (w === (fim - 1) >>> 5 && (fim & 31)) x &= (1 << (fim & 31)) - 1 || -1;
    if (w === ini >>> 5) x &= ~((1 << (ini & 31)) - 1);
    if (x) return w * 32 + 31 - Math.clz32(x);
  }
  return -1;
}
function desfazer(idx, T, n) { // índice global -> conjunto (lista 1-based)
  const { C, base } = T; let k = 2; while (base[k + 1] <= idx) k++;
  let resto = idx - base[k], prev = 0; const S = [];
  for (let i = 0; i < k; i++) { const r = k - i - 1; let x = prev + 1; while (C[n - x][r] <= resto) { resto -= C[n - x][r]; x++; } S.push(x); prev = x; }
  return S;
}
function peneira(n, adj, deCima) {
  const T = tabelas(n), B = new Int32Array(Math.ceil(T.total / 32)).fill(-1);
  const aus = []; for (let a = 1; a <= n; a++) for (let b = a + 1; b <= n; b++) if (!(adj[a - 1] >> (b - 1) & 1)) aus.push([a, b]);
  if (!deCima) {
    for (const [a, b] of aus) for (let k = 2; k <= n; k++) apagarNaCamada(B, T, n, k, a, b);
    const i = varrerDoFim(B, T); return i < 0 ? (n ? [1] : []) : desfazer(i, T, n);
  }
  for (let k = n; k >= 2; k--) {
    for (const [a, b] of aus) apagarNaCamada(B, T, n, k, a, b);
    const i = varrerDoFim(B, T, k, k); if (i >= 0) return desfazer(i, T, n);
  }
  return n ? [1] : [];
}
function bk(n, adj) { // referência exata, com pivô; mesma unidade de passo
  let best = 0;
  (function rec(R, P, X) {
    passos++;
    if (!P && !X) { best = Math.max(best, pc(R)); return; }
    if (pc(R) + pc(P) <= best) return;
    let piv = -1, m = -1; for (let u = 0; u < n; u++) if ((P | X) >> u & 1) { passos++; const g = pc(P & adj[u]); if (g > m) { m = g; piv = u; } }
    for (let v = 0; v < n; v++) if ((P & ~adj[piv]) >> v & 1) { rec(R | 1 << v, P & adj[v], X & adj[v]); P &= ~(1 << v); X |= 1 << v; }
  })(0, (1 << n) - 1, 0);
  return best;
}
const ehClique = (adj, S) => S.every((u, i) => S.every((v, j) => j <= i || (adj[u - 1] >> (v - 1) & 1)));
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const adjDe = (n, bit) => { const a = new Array(n).fill(0); let e = 0; for (let b = 1; b < n; b++) for (let x = 0; x < b; x++, e++) if (bit(e)) { a[x] |= 1 << b; a[b] |= 1 << x; } return a; };

// 0. o exemplo do lab: 5 vértices sem {1,3} e {4,5}
{
  const n = 5, adj = adjDe(n, () => 1); for (const [a, b] of [[1, 3], [4, 5]]) { adj[a - 1] &= ~(1 << b - 1); adj[b - 1] &= ~(1 << a - 1); }
  const T = tabelas(n), B = new Int32Array(Math.ceil(T.total / 32)).fill(-1);
  for (const [a, b] of [[1, 3], [4, 5]]) for (let k = 2; k <= n; k++) apagarNaCamada(B, T, n, k, a, b);
  let s = ''; for (let i = 0; i < T.total; i++) s += (B[i >>> 5] >>> (i & 31)) & 1;
  const lista = []; for (let i = 0; i < T.total; i++) if ((B[i >>> 5] >>> (i & 31)) & 1) lista.push(`${i}={${desfazer(i, T, n)}}`);
  console.log(`EXEMPLO 5v sem {1,3},{4,5} | bits (índice 0 à esquerda, ${T.total} bits): ${s}`);
  console.log(`  ligados: ${lista.join(' ')}`);
  console.log(`  primeiro "1" do fim: {${peneira(n, adj, false)}}`);
}
// 1. conferência
for (const n of [5, 6]) {
  let ok = 0, tot = 0;
  for (let g = 0; g < 2 ** (n * (n - 1) / 2); g++) {
    const adj = adjDe(n, e => (g >>> e) & 1), om = bk(n, adj);
    for (const dc of [false, true]) { const S = peneira(n, adj, dc); tot++; if (S.length === om && ehClique(adj, S)) ok++; }
  }
  console.log(`CONFERENCIA | n=${n} todos | peneira e de-cima acertam ω e devolvem clique em ${ok}/${tot}`);
}
{
  const r = rng(1103); let ok = 0, tot = 0;
  for (const n of [8, 10, 12, 14, 16, 18, 20, 22]) for (let i = 0; i < 40; i++) {
    const q = 0.1 + 0.85 * r(), adj = adjDe(n, () => r() < q), om = bk(n, adj);
    for (const dc of [false, true]) { const S = peneira(n, adj, dc); tot++; if (S.length === om && ehClique(adj, S)) ok++; }
  }
  console.log(`CONFERENCIA | sorteados n=8..22 | acertos ${ok}/${tot}`);
}
// 2. passos: médio e MÁXIMO por n, densidade sorteada (critério do lab: o máximo)
console.log('PASSOS medio / MAXIMO (densidade sorteada, 200 grafos por n):');
for (const n of [10, 14, 18]) {
  const r = rng(77 + n), s = { peneira: [0, 0], 'de cima': [0, 0], 'BK pivo': [0, 0] };
  for (let i = 0; i < 200; i++) {
    const q = 0.05 + 0.93 * r(), adj = adjDe(n, () => r() < q);
    for (const [k, f] of [['peneira', () => peneira(n, adj, false)], ['de cima', () => peneira(n, adj, true)], ['BK pivo', () => bk(n, adj)]]) {
      passos = 0; f(); s[k][0] += passos; s[k][1] = Math.max(s[k][1], passos);
    }
  }
  console.log(`  n=${n} | bits=${tabelas(n).total} | ` + Object.entries(s).map(([k, [t, m]]) => `${k}=${(t / 200).toFixed(0)}/${m}`).join(' | '));
}
