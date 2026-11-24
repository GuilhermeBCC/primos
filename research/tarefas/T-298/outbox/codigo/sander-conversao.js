// research-meta
// id: research.tarefas.t-298.sander-conversao
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-24
// atualizado_em: 2026-11-24
"use strict";
// T-298: conversao n -> N do Teorema 1 de Sander (Mathematika 39, a=2, d=0), aritmetica fechada.
// log s_2(n,0) = C_2 sqrt(n) + o(sqrt n), C_2 = 2^(1/2) (1/2)^(2-1) sum_k ((2k-1)^(-1/2) - (2k)^(-1/2)) = (2^(1/2)-2)(1/2)^(1) zeta(1/2).
// C(2n,n) = s^2 q; N = 2n; ln(maior quadrado) = 2 log s = 2 C_2 sqrt(N/2) = sqrt(2) C_2 sqrt(N).
function principal() {
const Z = -1.4603545088095868; // zeta(1/2), valor tabelado (ground truth: OEIS A059750 = -1.4603545088...)
const eta = (1 - Math.SQRT2) * Z; // eta(1/2) = (1 - 2^(1-1/2)) zeta(1/2)
const C2_fechada = (Math.SQRT2 - 2) * 0.5 * Z;
// serie parcial com soma de Euler-Maclaurin simples: sum_{k<=K} ((2k-1)^-.5 - (2k)^-.5); cauda ~ 1/(4 sqrt(2K))... usa K grande e cauda
let s = 0; const K = 2e7; for (let k = 1; k <= K; k++) s += Math.pow(2 * k - 1, -0.5) - Math.pow(2 * k, -0.5);
const C2_serie = Math.SQRT2 * 0.5 * (s);
console.log(`GT eta(1/2) = ${eta.toFixed(10)} (esperado 0.6048986434)`);
console.log(`C_2 pela forma fechada (2^(1/2)-2)(1/2)zeta(1/2) = ${C2_fechada.toFixed(10)}`);
console.log(`C_2 pela serie (K=${K}, sem cauda)              = ${C2_serie.toFixed(10)}`);
console.log(`(sqrt2/2 - 1) zeta(1/2)                         = ${((Math.SQRT2 / 2 - 1) * Z).toFixed(10)}`);
console.log(`sqrt(2)*C_2 = ${(Math.SQRT2 * C2_fechada).toFixed(10)}  vs eta(1/2) = ${eta.toFixed(10)}  diferenca = ${(Math.SQRT2 * C2_fechada - eta).toExponential(2)}`);
}
if (require.main === module) principal();
module.exports = { principal };
