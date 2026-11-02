// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.grafo-inteiro
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-02
// atualizado_em: 2026-11-02
// Pergunta do Guilherme (2026-11-02): "algum modo olha o grafo inteiro de uma vez?" Os modos de camada (A..F)
// olham uma camada por vez. Aqui, contas que usam a matriz inteira A e devolvem algo sobre ω de uma vez:
//  (1) teto espectral: ω <= λ1 + 1   (λ1 = maior autovalor de A; vem de ω <= χ <= λ1 + 1, Wilf 1967)
//  (2) piso espectral: ω >= n / (n - λ1)   (Wilf 1986)
//  (3) Motzkin–Straus: max x^T A x sobre x >= 0, soma 1, vale 1 - 1/ω. Aproximado pela dinâmica do replicador
//      x <- x ∘ (A x) / (x^T A x), que só faz contas com a matriz inteira; parte do centro (todos iguais).
//      Um ponto parado dá um clique maximal; o tamanho k sai de 1/(1 - valor).
// Precedência: as três fórmulas são conhecidas [NÃO LIDO — nomes e enunciados de memória]; Motzkin–Straus já
// citado na §34 do relatório. Nada aqui é novo como matemática; o que se mede é quanto cada uma acerta ω.
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function grafo(n, q, plantado, r) { const A = Array.from({ length: n }, () => Array(n).fill(0)); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < q) A[i][j] = A[j][i] = 1;
  const vs = [...Array(n).keys()].sort(() => r() - 0.5).slice(0, plantado); for (const a of vs) for (const b of vs) if (a !== b) A[a][b] = 1; return A; }
// ω exato por ramificação simples
function omega(A) { const n = A.length; let best = 0; (function rec(tam, P) { if (tam + P.length <= best) return; if (!P.length) { best = tam; return; } for (let i = 0; i < P.length; i++) { if (tam + P.length - i <= best) return; const v = P[i]; rec(tam + 1, P.slice(i + 1).filter(u => A[v][u])); } })(0, [...Array(n).keys()]); return best; }
const mult = (A, x) => A.map(l => l.reduce((s, a, j) => s + a * x[j], 0));
function lambda1(A) { let x = A.map(() => 1), lam = 0; for (let it = 0; it < 2000; it++) { const y = mult(A, x); const nr = Math.hypot(...y) || 1; lam = y.reduce((s, v, i) => s + v * x[i], 0) / x.reduce((s, v) => s + v * v, 0); x = y.map(v => v / nr); } return lam; }
function replicador(A) { const n = A.length; let x = Array(n).fill(1 / n), f = 0, it = 0;
  for (; it < 20000; it++) { const Ax = mult(A, x); f = x.reduce((s, v, i) => s + v * Ax[i], 0); if (f === 0) break; const y = x.map((v, i) => v * Ax[i] / f); const d = y.reduce((s, v, i) => s + Math.abs(v - x[i]), 0); x = y; if (d < 1e-13) break; }
  const sup = x.map((v, i) => [v, i]).filter(([v]) => v > 1e-6).map(([, i]) => i);
  const ehClique = sup.every(a => sup.every(b => a === b || A[a][b]));
  return { k: Math.round(1 / (1 - f)), suporte: sup.length, ehClique, it }; }
const r = rng(53);
console.log("CASO | grafo | ω exato | piso espectral n/(n-λ1) | Motzkin–Straus (replicador): k / suporte é clique? / iterações | teto λ1+1");
let acertoMS = 0, acertoTeto = 0, acertoPiso = 0, tot = 0;
for (const [n, q, pl] of [[20, 0.5, 0], [20, 0.9, 0], [30, 0.5, 0], [30, 0.7, 0], [30, 0.5, 12], [40, 0.5, 0], [40, 0.8, 0], [40, 0.3, 15], [60, 0.5, 0], [60, 0.9, 0], [60, 0.5, 20]]) {
  const A = grafo(n, q, pl, r), w = omega(A), l1 = lambda1(A), piso = Math.ceil(n / (n - l1) - 1e-9), teto = Math.floor(l1 + 1 + 1e-9), ms = replicador(A); tot++;
  if (ms.k === w) acertoMS++; if (teto === w) acertoTeto++; if (piso === w) acertoPiso++;
  console.log(`CASO | G(${n},${q})${pl ? "+K" + pl : ""} | ${w} | ${piso} | ${ms.k} / ${ms.suporte} / ${ms.ehClique ? "sim" : "nao"} / ${ms.it} | ${teto}`); }
console.log(`ACERTOS de ω exato em ${tot} grafos | piso espectral ${acertoPiso} | Motzkin–Straus do centro ${acertoMS} | teto espectral ${acertoTeto}`);
