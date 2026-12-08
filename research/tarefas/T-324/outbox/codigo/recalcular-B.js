'use strict';
// Passo 2 de T-324: recalculo independente (codigo novo, nao copiado de cholesky-ieee-cota.js) da folga e da cota B
// da Proposicao para os dois niveis, e sensibilidade a mu e a s. Racionais exatos em BigInt.
// Uso: node recalcular-B.js
// corpo embrulhado em main() por exigencia do portao CODIGO_SEM_INTERFACE (tarefas.js); a logica abaixo e a original
function main() {
const frac = (n, d = 1n) => ({ n, d }), plus = (a, b) => frac(a.n * b.d + b.n * a.d, a.d * b.d), minus = (a, b) => frac(a.n * b.d - b.n * a.d, a.d * b.d), times = (a, b) => frac(a.n * b.n, a.d * b.d);
const potr = (a, k) => frac(a.n ** BigInt(k), a.d ** BigInt(k)), cmpf = (a, b) => { const v = a.n * b.d - b.n * a.d; return v < 0n ? -1 : v > 0n ? 1 : 0; };
const aprox = a => { const sh = 80n; const q = (a.n << sh) / a.d; return Number(q) / 2 ** Number(sh); }; // so para imprimir (a>=2^-80)
const aproxPeq = a => { const e = a.n.toString(2).length - a.d.toString(2).length; const sh = 60 - e; const q = sh >= 0 ? (a.n << BigInt(sh)) / a.d : a.n / (a.d << BigInt(-sh)); return Number(q) * 2 ** (-sh); };
const dv = new DataView(new ArrayBuffer(8));
function exato(x) { dv.setFloat64(0, x); const b = dv.getBigUint64(0), ex = Number((b >> 52n) & 0x7ffn), fr = b & ((1n << 52n) - 1n), m = ex ? fr | (1n << 52n) : fr, e = (ex || 1) - 1075; const v = e >= 0 ? frac(m << BigInt(e)) : frac(m, 1n << BigInt(-e)); return b >> 63n ? frac(-v.n, v.d) : v; }
const dois = e => (e >= 0 ? frac(1n << BigInt(e)) : frac(1n, 1n << BigInt(-e)));
function B(n, d, kS, expMu) { // u = 2^-53; s = 2^-kS; mu = 2^expMu; tr = n d; lmax = (Y+1)/2
  const u = dois(-53), s = dois(-kS), um = frac(1n), mu = dois(expMu), N = frac(BigInt(n));
  const inv = x => frac(x.d, x.n);
  const Xv = times(potr(inv(minus(um, u)), n), potr(inv(minus(um, s)), 2));
  const eps = minus(Xv, um), Y = times(Xv, plus(d, times(times(N, mu), Xv))), lmax = times(plus(Y, um), frac(1n, 2n));
  const primeiro = times(times(eps, Xv), plus(times(N, d), times(times(times(N, N), mu), Xv)));
  const segundo = times(times(times(N, Xv), mu), plus(N, lmax));
  return plus(primeiro, segundo);
}
for (const [a, n] of [[112, 771], [113, 809]]) {
  const L = a + 1, t = L - 1e-6 * L; let dh = -1; dh += t; const folga = minus(frac(BigInt(L)), plus(exato(dh), frac(1n)));
  const linha = [`a=${a} n=${n} L=${L} t=${t} d_hat=${dh} folga=L-(d_hat+1)=${aproxPeq(folga).toExponential(6)}`];
  for (const [rot, kS, eMu] of [['s=u, mu=2^-1075 (norma)', 53, -1075], ['mu=0', 53, -4000], ['mu=2^-1022 (se subnormais fossem zerados, FTZ)', 53, -1022], ['s=2^-40', 40, -1075]]) {
    const b = B(n, exato(dh), kS, eMu); linha.push(`  ${rot}: B=${aproxPeq(b).toExponential(6)} folga/B=${(aproxPeq(folga) / aproxPeq(b)).toExponential(4)} ${cmpf(b, folga) < 0 ? 'cobre' : 'NAO cobre'}`);
  }
  // monotonia em n: B(n) crescente em n (verificada em n = 2..1000 passo 1 no nivel a)
  let mono = true, prev = null; for (let m = 2; m <= 1000; m++) { const b = B(m, exato(dh), 53, -1075); if (prev && cmpf(b, prev) <= 0) mono = false; prev = b; }
  linha.push(`  B(n) estritamente crescente em n=2..1000 (d_hat fixo): ${mono}; B(1000)=${aproxPeq(prev).toExponential(4)} cobre folga: ${cmpf(prev, folga) < 0}`);
  console.log(linha.join('\n'));
}
console.log('Node ' + process.version);
}
module.exports = { main };
if (require.main === module) main();
