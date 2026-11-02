// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.camada-rotacao
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-02
// atualizado_em: 2026-11-02
// Pergunta aberta de camada-de-bits-2026-11-02.md: existe uma ordem das luzes da camada k em que as k cópias
// do modo A andem TODAS em blocos grandes?
// Ordem testada: vértices em Z_p, p primo. Os k-conjuntos se juntam em órbitas pela translação x -> x+1.
// Com p primo e 2 <= k < p, toda órbita tem p elementos (S+t = S exige k*t ≡ 0 mod p).
// Cada órbita vira um CAMPO de p bits: bit x = conjunto R+x (R = representante da órbita).
// Cópia i de um campo de L_k: R \ {r_i} = S0 + t para um representante S0 de L_{k-1}, e então
// bit x do campo R na cópia i = bit (x+t) mod p do campo S0. Isso é uma ROTAÇÃO do campo inteiro.
// Logo: L_k[R] = AND_i rot(L_{k-1}[S0_i], t_i). Uma rotação por cópia por órbita.
// Grafo com n vértices não primo: completa com vértices isolados até o primo p >= n.
// Mede: conferência contra força bruta; rotações por camada; blocos da ordem lex (camada-de-bits.js);
// e o piso de palavras C(n,k)/64.
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const ehPrimo = x => { if (x < 2) return false; for (let d = 2; d * d <= x; d++) if (x % d === 0) return false; return true; };
const proxPrimo = x => { while (!ehPrimo(x)) x++; return x; };
function conjuntos(n, k) { const o = []; (function rec(i, cur) { if (cur.length === k) { o.push(cur); return; } for (let j = i; j < n; j++) rec(j + 1, [...cur, j]); })(0, []); return o; }
const binom = (n, k) => k < 0 || k > n ? 0 : k === 0 ? 1 : binom(n - 1, k - 1) * n / k;
// representante de órbita: o menor (lex) entre os transladados; devolve [rep, t] com S = rep + t
function orbita(S, p) {
  let best = null, bt = 0;
  for (let t = 0; t < p; t++) { const R = S.map(x => (x - t + p) % p).sort((a, b) => a - b); if (best === null || R.join(",") < best.join(",")) { best = R; bt = t; } }
  return [best, bt];
}
function montar(p, kmax) {
  const L = [];
  for (let k = 2; k <= kmax; k++) { const reps = new Map(); for (const S of conjuntos(p, k)) { const [R] = orbita(S, p); reps.set(R.join(","), R); } L[k] = [...reps.values()]; }
  const idx = k => new Map(L[k].map((R, i) => [R.join(","), i]));
  const plano = [];
  for (let k = 3; k <= kmax; k++) { const ix = idx(k - 1); plano[k] = L[k].map(R => R.map((_, i) => { const [S0, t] = orbita(R.filter((_, j) => j !== i), p); return [ix.get(S0.join(",")), t]; })); }
  return { L, plano };
}
function rot(v, t, p, M) { return t === 0 ? v : ((v >> BigInt(t)) | (v << BigInt(p - t))) & M; }
// L_2: campo por classe de distância d (rep {0,d}); bit x = aresta {x, x+d}
function camadas(A, n, p, est, kmax) {
  const M = (1n << BigInt(p)) - 1n, F = [];
  F[2] = est.L[2].map(([, d]) => { let v = 0n; for (let x = 0; x < p; x++) { const a = x, b = (x + d) % p; if (a < n && b < n && A[a][b]) v |= 1n << BigInt(x); } return v; });
  let rots = 0;
  for (let k = 3; k <= kmax; k++) F[k] = est.plano[k].map(cop => cop.reduce((acc, [s, t]) => { rots++; return acc & rot(F[k - 1][s], t, p, M); }, M));
  return { F, rots };
}
function contarCampo(F, est, k, n) { let c = 0; est.L[k].forEach((R, i) => { for (let x = 0; x < est.p; x++) if (F[k][i] >> BigInt(x) & 1n) { const S = R.map(r => (r + x) % est.p); if (S.every(v => v < n)) c++; } }); return c; }
function bruto(A, n, k) { let c = 0; for (const S of conjuntos(n, k)) if (S.every((a, i) => S.every((b, j) => j <= i || A[a][b]))) c++; return c; }
function gnp(n, q, r) { const A = Array.from({ length: n }, () => Array(n).fill(0)); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < q) A[i][j] = A[j][i] = 1; return A; }

// (1) conferência: 1024 grafos de 5v (p=5) e aleatórios com n primo e não primo
const r = rng(23); let ok = 0, tot = 0; const cache = new Map();
const estDe = (p, kmax) => { const ch = p + ":" + kmax; if (!cache.has(ch)) cache.set(ch, Object.assign(montar(p, kmax), { p })); return cache.get(ch); };
{ const est = estDe(5, 4); const E = conjuntos(5, 2); for (let g = 0; g < 1024; g++) { const A = Array.from({ length: 5 }, () => Array(5).fill(0)); E.forEach(([a, b], t) => { if (g >> t & 1) A[a][b] = A[b][a] = 1; }); const { F } = camadas(A, 5, 5, est, 4); for (let k = 3; k <= 4; k++) { tot++; if (contarCampo(F, est, k, 5) === bruto(A, 5, k)) ok++; } } }
for (const n of [7, 8, 11, 12, 13, 16]) { const p = proxPrimo(n), est = estDe(p, 5); for (const q of [0.3, 0.6, 0.9]) for (let rep = 0; rep < 4; rep++) { const A = gnp(n, q, r); const { F } = camadas(A, n, p, est, 5); for (let k = 3; k <= 5; k++) { tot++; if (contarCampo(F, est, k, n) === bruto(A, n, k)) ok++; } } }
console.log(`CONFERENCIA | rotacao = bruto em ${ok}/${tot} (1024 grafos de 5v, k=3..4; 72 grafos n=7,8,11,12,13,16 completados ate primo, k=3..5)`);

// exemplo do Guilherme: 5 vértices, faltam {1,3} e {4,5} (rótulos 0..4: faltam {0,2} e {3,4})
{ const est = estDe(5, 3), A = Array.from({ length: 5 }, (_, i) => Array.from({ length: 5 }, (_, j) => i !== j ? 1 : 0)); A[0][2] = A[2][0] = A[3][4] = A[4][3] = 0;
  const { F } = camadas(A, 5, 5, est, 3), bin = v => v.toString(2).padStart(5, "0");
  console.log("EXEMPLO 5v | L2 campos: " + est.L[2].map((R, i) => `{${R.map(x => x + 1)}}+x: ${bin(F[2][i])}`).join(" | "));
  console.log("EXEMPLO 5v | L3 campos: " + est.L[3].map((R, i) => `{${R.map(x => x + 1)}}+x: ${bin(F[3][i])} via ` + est.plano[3][i].map(([s, t]) => `rot(${bin(F[2][s])},${t})`).join(" & ")).join(" | "));
  console.log(`EXEMPLO 5v | 3-cliques = ${contarCampo(F, est, 3, 5)} (bruto ${bruto(A, 5, 3)})`); }

// (2) custo: rotações (= blocos) contra blocos da ordem lex, e piso de palavras
const blocosLex = (n, k) => { const c = conjuntos(n, k), cm = conjuntos(n, k - 1), id = new Map(cm.map((s, i) => [s.join(","), i])); let b = 0;
  for (let i = 0; i < k; i++) { const f = c.map(s => id.get(s.filter((_, j) => j !== i).join(","))); let bb = 1, passo = null; for (let t = 1; t < f.length; t++) { const d = f[t] - f[t - 1]; if (d !== 0 && d !== 1) { bb++; passo = null; continue; } if (passo === null) { passo = d; continue; } if (d !== passo) { bb++; passo = null; } } b += bb; } return b; };
console.log("CUSTO | n | p | k | luzes C(n,k) | luzes com folga p*orbitas | rotacoes (k por orbita) | bits por rotacao | blocos lex (soma das k copias) | piso C(n,k)/64");
for (const n of [13, 29, 31, 32, 61]) { const p = proxPrimo(n); for (const k of [3, 4]) { const orb = binom(p, k) / p;
  console.log(`CUSTO | ${n} | ${p} | ${k} | ${binom(n, k)} | ${binom(p, k)} | ${k * orb} | ${p} | ${n <= 32 ? blocosLex(n, k) : "-"} | ${Math.ceil(binom(n, k) / 64)}`); } }
