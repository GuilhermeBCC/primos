// research-meta
// id: COD-T-290-H1STAR-ADV-DIAG
// tipo_documento: investigacao.codigo
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico (cientista-t290)
// criado_em: 2026-11-23
// DIAGNOSTICO da anomalia de h1star-adversarial.js (max/null = 4,11 em K=10, X=1e10 dispara o criterio de morte literal pre-registrado ali).
// Hipotese: e flutuacao (max de poucas amostras correlacionadas), nao vies. Teste: rms de R(cL) com 3000 valores de c versus R(cL+r), r aleatorio,
//  e versus R(x) aleatorio, em X = 1e10 e 1e12. Se rms(cL) ~ rms(iid) dentro de ~10 %, e flutuacao. Morte desta hipotese: rms(cL)/rms(aleatorio) fora de [0,85, 1,15] em 2 escalas.
'use strict';
function principal() {
const LIM = 1e7; const c = new Uint8Array(LIM + 1); const P = [];
for (let i = 2; i <= LIM; i++) { if (!c[i]) { P.push(i); if (i * i <= LIM) for (let j = i * i; j <= LIM; j += i) c[j] = 1; } }
console.log('GROUND TRUTH pi(1e7)=' + P.length + ' (664579)'); if (P.length !== 664579) process.exit(1);
const LN = P.map(Math.log); const g = (a, b) => b ? g(b, a % b) : a;
function Rf(x) { const y = Math.floor(Math.sqrt(x)); let s = 0; for (let i = 0; i < P.length && P[i] <= y; i++) s += LN[i] * ((x % P[i]) / P[i] - 0.5); return s / Math.sqrt(x); }
function mb(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const rnd = mb(777);
const rms = a => Math.sqrt(a.reduce((s, v) => s + v * v, 0) / a.length);
console.log('X\tK\tL\tn\trms R(cL)\trms R(cL+r)\trms R(x aleat)\tmax|R(cL)|/rms(aleat)\tmedia R(cL)');
for (const X of [1e10, 1e12]) for (const K of [6, 10, 14, 18]) {
  let L = 1; for (let k = 2; k <= K; k++) L = L / g(L, k) * k; const c0 = Math.floor(X / L); const n = 1500;
  const a = [], b = [], d = [];
  for (let t = 0; t < n; t++) { const cc = c0 + Math.floor(rnd() * c0 * 0.1) ; a.push(Rf(cc * L)); b.push(Rf(cc * L + Math.floor(rnd() * L))); d.push(Rf(Math.floor(X + rnd() * 0.1 * X))); }
  console.log([X.toExponential(0), K, L, n, rms(a).toExponential(3), rms(b).toExponential(3), rms(d).toExponential(3), (Math.max(...a.map(Math.abs)) / rms(d)).toFixed(2), (a.reduce((s, v) => s + v) / n).toExponential(2)].join('\t'));
}
}
if (require.main === module) principal();
module.exports = { principal };
