// research-meta
// id: COD-T-290-H1STAR-A
// tipo_documento: investigacao.codigo
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico (cientista-t290)
// criado_em: 2026-11-23
// PRE-REGISTRO: H1* literal usa corte em p <= sqrt(N) com x = a N (a<1), isto e p <= x^(1/2) / sqrt(a): a soma passa de sqrt(x) por fator constante 1/sqrt(a).
// Predicao: Q_a(N) = N^(-1/2) soma_{p<=sqrt N} ln p psi(aN/p) tem rms por escala igual ao do modelo iid (sqrt(soma ln^2 p/12)/sqrt N) a 15 %, e cai com a escala, para a em {1, 1/2, 2/5, 1/3, 1/10, 1/20}.
// Morte: rms(Q_a)/null fora de [0,8; 1,25] em N >= 1e12 para algum a, ou rms que nao caia de 1e10 a 8e15.
'use strict';
function principal() {
const LIM = 1e8; const c = new Uint8Array(LIM + 1); const P = [];
for (let i = 2; i <= LIM; i++) { if (!c[i]) { P.push(i); if (i * i <= LIM) for (let j = i * i; j <= LIM; j += i) c[j] = 1; } }
console.log('GROUND TRUTH pi(1e8)=' + P.length + ' (5761455)'); if (P.length !== 5761455) process.exit(1);
const LN = P.map(Math.log);
function mb(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const rnd = mb(4242);
function Q(N, x) { const y = Math.floor(Math.sqrt(N)); let s = 0; for (let i = 0; i < P.length && P[i] <= y; i++) s += LN[i] * ((x % P[i]) / P[i] - 0.5); return s / Math.sqrt(N); }
function nul(N) { const y = Math.floor(Math.sqrt(N)); let q = 0; for (let i = 0; i < P.length && P[i] <= y; i++) q += LN[i] ** 2; return Math.sqrt(q / 12) / Math.sqrt(N); }
const as = [[1, 1], [1, 2], [2, 5], [1, 3], [1, 10], [1, 20]];
console.log('a\tN~\tn\trms Q_a\tnull\trms/null\tmax|Q_a|');
for (const [u, v] of as) for (const X of [1e10, 1e12, 1e14, 8e15 / 1.2]) {
  const n = X >= 1e14 ? 150 : 400; let q = 0, mx = 0, nn = 0;
  for (let t = 0; t < n; t++) { let N = Math.floor(X + rnd() * 0.1 * X); N = N - (N % 20); const x = N / v * u; if (!Number.isSafeInteger(N)) continue; const r = Q(N, x); q += r * r; mx = Math.max(mx, Math.abs(r)); nn++; }
  const nl = nul(X * 1.05); console.log([u + '/' + v, X.toExponential(1), nn, Math.sqrt(q / nn).toExponential(3), nl.toExponential(3), (Math.sqrt(q / nn) / nl).toFixed(3), mx.toExponential(2)].join('\t'));
}
}
if (require.main === module) principal();
module.exports = { principal };
