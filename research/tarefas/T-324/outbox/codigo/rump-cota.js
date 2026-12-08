'use strict';
// Conferencia cruzada de T-324 com Rump 2006, Teorema 2.3 (LIDO: texto extraido com simbolos gregos degradados; a formula abaixo e
// a RECONSTRUCAO que o executor fez do enunciado, ver resultado.md). Aplicada ao caso denso (s(i,j) <= min(i,j)-1, Observacao 1):
//   gamma_k = k eps/(1 - k eps), eps = 2^-53 ; Delta_ij = gamma_{s+2} d_i d_j + M eta, s <= n-1 -> gamma_{n+1};
//   d_j = ((1-gamma_{n+1})^-1 a_jj)^(1/2) ; M = 3 (2n + max a_jj)... ; eta = 2^-1074.
//   Todo A~ = Delta e de posto 1 mais M eta 11^T, entao ||Delta||_2 <= gamma_{n+1} sum_j d_j^2 + n M eta.
// Racionais exatos; saida: o valor e a razao ao B da Proposicao (B de recalcular-B.js).
// corpo embrulhado em main() por exigencia do portao CODIGO_SEM_INTERFACE (tarefas.js); a logica abaixo e a original
function main() {
const fr = (n, d = 1n) => ({ n, d }), P = (a, b) => fr(a.n * b.n, a.d * b.d), S = (a, b) => fr(a.n * b.d + b.n * a.d, a.d * b.d), Sb = (a, b) => fr(a.n * b.d - b.n * a.d, a.d * b.d);
const apr = a => { const e = a.n.toString(2).length - a.d.toString(2).length, sh = 60 - e, q = sh >= 0 ? (a.n << BigInt(sh)) / a.d : a.n / (a.d << BigInt(-sh)); return Number(q) * 2 ** (-sh); };
const dv = new DataView(new ArrayBuffer(8)); const ex = x => { dv.setFloat64(0, x); const b = dv.getBigUint64(0), e = Number((b >> 52n) & 0x7ffn), f = b & ((1n << 52n) - 1n), m = e ? f | (1n << 52n) : f, E = (e || 1) - 1075; return E >= 0 ? fr(m << BigInt(E)) : fr(m, 1n << BigInt(-E)); };
for (const [a, n] of [[112, 771], [113, 809]]) {
  const L = a + 1, t = L - 1e-6 * L; let dh = -1; dh += t; const D = ex(dh), eps = fr(1n, 1n << 53n);
  const gam = k => { const ke = P(fr(BigInt(k)), eps); return P(ke, fr(ke.d, ke.d - ke.n)); };   // k eps / (1 - k eps)
  const g = gam(n + 1), um = fr(1n), inv = x => fr(x.d, x.n);
  const soma_d2 = P(fr(BigInt(n)), P(D, inv(Sb(um, g))));             // sum d_j^2 = n a/(1-gamma)
  const M = P(fr(3n), S(fr(BigInt(2 * n)), D)), eta = fr(1n, 1n << 1074n);
  const R = S(P(g, soma_d2), P(fr(BigInt(n)), P(M, eta)));
  console.log(`a=${a} n=${n}: cota de Rump (caso denso) = ${apr(R).toExponential(6)}  (B da Proposicao: ${a === 112 ? '7.410742e-9' : '8.231095e-9'}; razao Rump/B = ${(apr(R) / (a === 112 ? 7.410742e-9 : 8.231095e-9)).toFixed(3)})`);
}
console.log('Node ' + process.version);
}
module.exports = { main };
if (require.main === module) main();
