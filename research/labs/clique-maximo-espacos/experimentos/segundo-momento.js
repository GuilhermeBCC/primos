// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.segundo-momento
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-21
// atualizado_em: 2026-12-21
// Pedido do Guilherme ("Sim, seguir", 2026-12-21). Cota de Matula na forma de Marino-Kirkpatrick (Sci Rep 2023, eq. 4).
// X = número de k-cliques em G(n,p). Primeiro momento: P(ω >= k) <= E[X] = C(n,k) p^C(k,2).
// Segundo momento (Cauchy-Schwarz, P(X>0) >= E[X]^2/E[X^2]):
//   E[X^2]/E[X]^2 = Σ_j C(k,j) C(n-k,k-j)/C(n,k) · p^(-C(j,2)),   então P(ω >= k) >= 1/(essa soma).
// Vale para G(n,p) sorteado; a instância DIMACS é UM sorteio, então isto é probabilidade a priori, não prova sobre ela.
// Uso: node segundo-momento.js
'use strict';
const lf = x => { let s = 0; for (let i = 2; i <= x; i++) s += Math.log(i); return s; };
const lc = (a, b) => (b < 0 || b > a) ? -Infinity : lf(a) - lf(b) - lf(a - b);
for (const [nome, n, p, ks] of [['C500.9', 500, 0.90046, [56, 57, 58, 59]], ['C1000.9', 1000, 0.90106, [67, 68, 69, 70]], ['C2000.9', 2000, 0.90020, [79, 80, 81]]]) {
  for (const k of ks) {
    const lE = lc(n, k) + (k * (k - 1) / 2) * Math.log(p);
    const t = []; for (let j = 0; j <= k; j++) t.push(lc(k, j) + lc(n - k, k - j) - lc(n, k) - (j * (j - 1) / 2) * Math.log(p));
    const m = Math.max(...t); const lR = m + Math.log(t.reduce((a, x) => a + Math.exp(x - m), 0));
    const sup = Math.min(1, Math.exp(lE)), inf = Math.exp(-lR);
    console.log(`${nome} k=${k} log10E=${(lE / Math.LN10).toFixed(2)} P(omega>=k) em [${inf.toExponential(2)}, ${sup.toExponential(2)}]`);
  }
}
