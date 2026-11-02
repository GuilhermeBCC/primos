// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.camada-cliques-grandes
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-02
// atualizado_em: 2026-11-02
// Pedido do Guilherme (2026-11-02): camada-de-bits.js e camada-rotacao.js só testaram cliques de 3 a 5
// vértices; testar cliques maiores. Aqui os três métodos rodam em TODAS as camadas k = 3..n:
//  modo A (cópias + AND, ordem lex), modo B (apagar pelas arestas ausentes), giro em Z_p (p primo >= n).
// Grafos densos e com clique plantado, para que existam cliques grandes. Confere cada camada contra a
// força bruta (conta direta de k-conjuntos que são cliques) e imprime o maior k com camada não vazia.
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const ehPrimo = x => { if (x < 2) return false; for (let d = 2; d * d <= x; d++) if (x % d === 0) return false; return true; };
const proxPrimo = x => { while (!ehPrimo(x)) x++; return x; };
function conjuntos(n, k) { const o = []; (function rec(i, cur) { if (cur.length === k) { o.push(cur); return; } for (let j = i; j < n; j++) rec(j + 1, [...cur, j]); })(0, []); return o; }
const ehClique = (A, S) => S.every((a, i) => S.every((b, j) => j <= i || A[a][b]));
// modo A e modo B em ordem lex, camada por camada
function modoA(A, n) { const cont = []; let ant = conjuntos(n, 2), Lant = ant.map(([a, b]) => A[a][b]), id = new Map(ant.map((s, i) => [s.join(","), i]));
  for (let k = 3; k <= n; k++) { const c = conjuntos(n, k); const L = c.map(s => s.every((_, i) => Lant[id.get(s.filter((_, j) => j !== i).join(","))]) ? 1 : 0); cont[k] = L.reduce((x, y) => x + y, 0); id = new Map(c.map((s, i) => [s.join(","), i])); Lant = L; } return cont; }
function modoB(A, n) { const aus = []; for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (!A[u][v]) aus.push([u, v]); const cont = [];
  for (let k = 3; k <= n; k++) { const L = conjuntos(n, k).map(() => 1); conjuntos(n, k).forEach((s, t) => { for (const [u, v] of aus) if (s.includes(u) && s.includes(v)) { L[t] = 0; break; } }); cont[k] = L.reduce((x, y) => x + y, 0); } return cont; }
// giro em Z_p
function orbita(S, p) { let best = null, bt = 0; for (let t = 0; t < p; t++) { const R = S.map(x => (x - t + p) % p).sort((a, b) => a - b); if (best === null || R.join(",") < best.join(",")) { best = R; bt = t; } } return [best, bt]; }
const estCache = new Map();
function estrutura(p) { if (estCache.has(p)) return estCache.get(p); const L = []; for (let k = 2; k < p; k++) { const reps = new Map(); for (const S of conjuntos(p, k)) { const [R] = orbita(S, p); reps.set(R.join(","), R); } L[k] = [...reps.values()]; }
  const plano = []; for (let k = 3; k < p; k++) { const ix = new Map(L[k - 1].map((R, i) => [R.join(","), i])); plano[k] = L[k].map(R => R.map((_, i) => { const [S0, t] = orbita(R.filter((_, j) => j !== i), p); return [ix.get(S0.join(",")), t]; })); }
  const e = { L, plano }; estCache.set(p, e); return e; }
function giro(A, n) { const p = proxPrimo(n + 1), est = estrutura(p), M = (1n << BigInt(p)) - 1n, rot = (v, t) => t === 0 ? v : ((v >> BigInt(t)) | (v << BigInt(p - t))) & M;
  let F = est.L[2].map(([, d]) => { let v = 0n; for (let x = 0; x < p; x++) { const a = x, b = (x + d) % p; if (a < n && b < n && A[a][b]) v |= 1n << BigInt(x); } return v; });
  const cont = []; for (let k = 3; k <= n; k++) { F = est.plano[k].map(cop => cop.reduce((acc, [s, t]) => acc & rot(F[s], t), M));
    let c = 0; est.L[k].forEach((R, i) => { for (let x = 0; x < p; x++) if (F[i] >> BigInt(x) & 1n) { if (R.every(r => (r + x) % p < n)) c++; } }); cont[k] = c; } return cont; }
function bruto(A, n) { const cont = []; for (let k = 3; k <= n; k++) cont[k] = conjuntos(n, k).filter(S => ehClique(A, S)).length; return cont; }
function grafo(n, q, plantado, r) { const A = Array.from({ length: n }, () => Array(n).fill(0)); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < q) A[i][j] = A[j][i] = 1;
  const vs = [...Array(n).keys()].sort(() => r() - 0.5).slice(0, plantado); for (const a of vs) for (const b of vs) if (a !== b) A[a][b] = 1; return A; }

const r = rng(31); let camadasOk = 0, camadasTot = 0, maiorK = 0;
console.log("CASO | n | densidade | clique plantado | maior k com camada nao vazia | cliques por camada k=3.. (bruto) | A=B=giro=bruto");
for (const [n, q, pl] of [[10, 0.9, 0], [10, 0.5, 9], [12, 0.85, 0], [12, 0.6, 11], [13, 0.95, 0], [14, 0.7, 12], [14, 0.9, 0], [16, 0.8, 13], [16, 0.5, 16]]) {
  const A = grafo(n, q, pl, r), cb = bruto(A, n), ca = modoA(A, n), cbB = modoB(A, n), cg = giro(A, n); let todos = true;
  for (let k = 3; k <= n; k++) { camadasTot++; if (ca[k] === cb[k] && cbB[k] === cb[k] && cg[k] === cb[k]) camadasOk++; else todos = false; }
  let mk = 2; for (let k = 3; k <= n; k++) if (cb[k] > 0) mk = k; maiorK = Math.max(maiorK, mk);
  console.log(`CASO | ${n} | ${q} | ${pl} | ${mk} | ${cb.slice(3, mk + 1).join(" ")} | ${todos ? "sim" : "NAO"}`); }
console.log(`CONFERENCIA | camadas iguais nos 3 metodos e na forca bruta: ${camadasOk}/${camadasTot} | maior clique testado: k=${maiorK}`);
