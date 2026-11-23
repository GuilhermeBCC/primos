// research-meta
// id: COD-T-290-H1STAR-ADVERSARIAL
// tipo_documento: investigacao.codigo
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico (cientista-t290)
// criado_em: 2026-11-23
// PRE-REGISTRO: tentativa de viesar R(x) por CRT. x = c*L - 1 (psi(x/p) = +1/2 - 1/(2p)... para todo p | L) e x = c*L + floor(L/2)? nao:
//  usa x = c*L - 1 e x = c*L, L = lcm(1..K), K=10..38. Predicao: o vies e limitado por (1/2) teta(K) ~ K/2, logo R(x) ~ K/(2 sqrt x) << rms(iid); nenhum |R| cresce com K acima do rms(iid).
// Morte: |R(cL-1)| > 3 * rms(iid) no mesmo x em algum (K, X).  Rigor R1.
'use strict';
function principal() {
const LIM = 1e8; const c = new Uint8Array(LIM + 1); const P = [];
for (let i = 2; i <= LIM; i++) { if (!c[i]) { P.push(i); if (i * i <= LIM) for (let j = i * i; j <= LIM; j += i) c[j] = 1; } }
console.log('GROUND TRUTH pi(1e8)=' + P.length + ' (5761455)'); if (P.length !== 5761455) process.exit(1);
const LN = P.map(Math.log); const g = (a, b) => b ? g(b, a % b) : a;
function Rf(x) { const y = Math.floor(Math.sqrt(x)); let s = 0; for (let i = 0; i < P.length && P[i] <= y; i++) s += LN[i] * ((x % P[i]) / P[i] - 0.5); return s / Math.sqrt(x); }
function nullrms(x) { const y = Math.floor(Math.sqrt(x)); let q = 0; for (let i = 0; i < P.length && P[i] <= y; i++) q += LN[i] ** 2; return Math.sqrt(q / 12) / Math.sqrt(x); }
console.log('K\tX\tL\tn\tmax|R(cL-1)|\tmax|R(cL)|\tnull_rms\tmax/null');
for (const X of [1e10, 1e12, 1e14]) for (let K = 10; K <= 38; K += 4) {
  let L = 1; for (let k = 2; k <= K; k++) L = L / g(L, k) * k; if (L * 50 > X) continue;
  const c0 = Math.floor(X / L); let m1 = 0, m2 = 0, n = 0;
  for (let t = 0; t < 60; t++) { const cc = c0 + t; const x1 = cc * L - 1, x2 = cc * L; if (!Number.isSafeInteger(x1)) continue; m1 = Math.max(m1, Math.abs(Rf(x1))); m2 = Math.max(m2, Math.abs(Rf(x2))); n++; }
  const nr = nullrms(X); console.log([K, X.toExponential(0), L.toExponential(2), n, m1.toExponential(2), m2.toExponential(2), nr.toExponential(2), (Math.max(m1, m2) / nr).toFixed(2)].join('\t'));
}
}
if (require.main === module) principal();
module.exports = { principal };
