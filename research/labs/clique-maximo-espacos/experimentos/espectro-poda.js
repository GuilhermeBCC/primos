// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.espectro-poda
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-02
// atualizado_em: 2026-11-02
// Pergunta do Guilherme (2026-11-02): o piso e o teto espectrais (grafo-inteiro.js) removem tamanhos de clique.
// Quanto tempo levaria verificar os tamanhos removidos, comparado com o tempo de calcular λ1?
// Mede, por grafo:
//  - ms para calcular λ1 (potência da matriz, 2000 passos) e daí piso = ceil(n/(n-λ1)), teto = floor(λ1+1);
//  - tamanhos removidos: k < piso (resposta "sim" garantida) e k > teto (resposta "não" garantida);
//  - (a) custo de verificar os removidos por modo direto F, em leituras: soma de C(n,k)*C(k,2) (fórmula);
//  - (b) busca binária por perguntas "existe K_k?" (ramificação com teto de cores, como a §28 do relatório),
//        em [1, n] e em [piso, teto]: perguntas, nós e ms. Isso é o que a poda espectral poupa de verdade.
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const binom = (n, k) => { if (k < 0 || k > n) return 0; let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; };
function grafo(n, q, r) { const A = Array.from({ length: n }, () => Array(n).fill(0)); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < q) A[i][j] = A[j][i] = 1; return A; }
function lambda1(A) { let x = A.map(() => 1), lam = 0; for (let it = 0; it < 2000; it++) { const y = A.map(l => l.reduce((s, a, j) => s + a * x[j], 0)); const nr = Math.hypot(...y) || 1; lam = y.reduce((s, v, i) => s + v * x[i], 0) / x.reduce((s, v) => s + v * v, 0); x = y.map(v => v / nr); } return lam; }
// "existe K_k?" por ramificação com teto de cores gulosas; devolve [resposta, nós]
function existe(A, k) { const n = A.length; let nos = 0, achou = false;
  function cores(P) { const cor = []; const classes = []; for (const v of P) { let c = 0; while (classes[c] && classes[c].some(u => A[v][u])) c++; (classes[c] = classes[c] || []).push(v); cor.push(c + 1); } const ord = []; classes.forEach((cl, c) => cl.forEach(v => ord.push([v, c + 1]))); return ord; }
  (function rec(tam, P) { nos++; if (achou) return; if (tam >= k) { achou = true; return; } if (tam + P.length < k) return; const ord = cores(P);
    for (let i = ord.length - 1; i >= 0 && !achou; i--) { const [v, c] = ord[i]; if (tam + c < k) return; const resto = ord.slice(0, i).map(([u]) => u); rec(tam + 1, resto.filter(u => A[v][u])); } })(0, [...Array(n).keys()]);
  return [achou, nos]; }
function binaria(A, lo, hi) { let perg = 0, nos = 0; const t0 = performance.now(); while (lo < hi) { const m = Math.ceil((lo + hi) / 2); const [s, nn] = existe(A, m); perg++; nos += nn; if (s) lo = m; else hi = m - 1; } return { w: lo, perg, nos, ms: performance.now() - t0 }; }
const r = rng(61);
console.log("CASO | grafo | ω | λ1 ms | piso..teto | removidos | (a) verificar removidos por modo F, leituras | (b) binaria [1,n]: perg/nos/ms | binaria [piso,teto]: perg/nos/ms");
for (const [n, q] of [[30, 0.5], [30, 0.9], [60, 0.5], [60, 0.7], [60, 0.9], [100, 0.5], [100, 0.7], [150, 0.5]]) {
  const A = grafo(n, q, r); const t0 = performance.now(); const l1 = lambda1(A); const msL = performance.now() - t0;
  const piso = Math.max(1, Math.ceil(n / (n - l1) - 1e-9)), teto = Math.min(n, Math.floor(l1 + 1 + 1e-9));
  let leit = 0; for (let k = 1; k < piso; k++) leit += binom(n, k) * binom(k, 2); for (let k = teto + 1; k <= n; k++) leit += binom(n, k) * binom(k, 2);
  const cheio = binaria(A, 1, n), podado = binaria(A, piso, teto);
  const rem = (piso - 1) + (n - teto);
  console.log(`CASO | G(${n},${q}) | ${cheio.w}${cheio.w === podado.w ? "" : " ERRO " + podado.w} | ${msL.toFixed(1)} | ${piso}..${teto} | ${rem} de ${n} | ${leit.toExponential(2)} | ${cheio.perg}/${cheio.nos}/${cheio.ms.toFixed(1)} | ${podado.perg}/${podado.nos}/${podado.ms.toFixed(1)}`);
}
