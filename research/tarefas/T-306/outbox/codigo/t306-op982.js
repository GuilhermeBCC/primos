// research-meta: tarefa T-306; autoria intelectual: Guilherme Farias Lima; executor: executor-t306
// Comando: node research/tarefas/T-306/outbox/codigo/t306-op982.js
// OP-982: recalcula zeta(1/2) por DUAS rotas independentes e (1-sqrt2)*zeta(1/2), 1/2 + (1-sqrt2)*zeta(1/2).
//  Rota 1: Euler-Maclaurin de zeta(s), s=1/2, com N=30 e N=60 (termos de Bernoulli B2..B16).
//  Rota 2: Borwein (alg. 1) para o eta de Dirichlet, eta(s) = (1-2^(1-s)) zeta(s), n=30; zeta = eta/(1-2^(1-s)).
"use strict";
const s = 0.5;
const B = [1 / 6, -1 / 30, 1 / 42, -1 / 30, 5 / 66, -691 / 2730, 7 / 6, -3617 / 510]; // B2, B4, ..., B16

function zetaEM(N) {
  let soma = 0; for (let k = 1; k < N; k++) soma += Math.pow(k, -s);
  soma += Math.pow(N, 1 - s) / (s - 1) + 0.5 * Math.pow(N, -s);
  let termo = s; // s (s+1) ... (s+2j-2)
  let fat = 1;
  for (let j = 1; j <= B.length; j++) {
    fat = fat * (2 * j - 1) * (2 * j); // (2j)!
    if (j > 1) termo *= (s + 2 * j - 3) * (s + 2 * j - 2);
    soma += (B[j - 1] / fat) * termo * Math.pow(N, -s - 2 * j + 1);
  }
  return soma;
}
function zetaBorwein(n) {
  const fact = (m) => { let r = 1; for (let i = 2; i <= m; i++) r *= i; return r; };
  const d = []; let acc = 0;
  for (let i = 0; i <= n; i++) { acc += n * fact(n + i - 1) * Math.pow(4, i) / (fact(n - i) * fact(2 * i)); d.push(acc); }
  let soma = 0; for (let k = 0; k < n; k++) soma += ((k % 2 ? -1 : 1) * (d[k] - d[n])) / Math.pow(k + 1, s);
  const eta = -soma / d[n];
  return { eta, zeta: eta / (1 - Math.pow(2, 1 - s)) };
}

function main() {
const z30 = zetaEM(30), z60 = zetaEM(60), bw = zetaBorwein(30);
const ref = -1.4603545088095868; // valor de referencia dado em T-306 (tarefa.md: -1,4603545088...)
const f = (x) => x.toFixed(13);
console.log(`# t306-op982.js — motor: node ${process.version}`);
console.log(`zeta(1/2) Euler-Maclaurin N=30 : ${f(z30)}`);
console.log(`zeta(1/2) Euler-Maclaurin N=60 : ${f(z60)}`);
console.log(`zeta(1/2) Borwein n=30         : ${f(bw.zeta)}`);
console.log(`referencia da tarefa (-1,4603545088...): ${f(ref)}; |EM60 - ref| = ${Math.abs(z60 - ref).toExponential(2)}; |Borwein - EM60| = ${Math.abs(bw.zeta - z60).toExponential(2)}`);
const z = z60, c = 1 - Math.SQRT2, prod = c * z;
console.log(`1 - sqrt(2)                    : ${f(c)}`);
console.log(`(1 - sqrt2) * zeta(1/2)        : ${f(prod)}   [= eta(1/2) de Dirichlet; Borwein direto eta = ${f(bw.eta)}]`);
console.log(`1/2 + (1 - sqrt2) * zeta(1/2)  : ${f(0.5 + prod)}`);
console.log(`1,1048986 - (1-sqrt2)*zeta(1/2): ${(1.1048986 - prod).toFixed(10)}  (diferenca ~ 1/2 : o enunciado omite o termo 1/2 na segunda igualdade)`);
console.log(`criterio de morte de OP-982 (T-306): morre se (1-sqrt2)*zeta(1/2) = 1,1048986 -> |valor - 1,1048986| = ${Math.abs(prod - 1.1048986).toFixed(7)} => ${Math.abs(prod - 1.1048986) < 1e-6 ? "MORRE" : "NAO morre"}`);
}

module.exports = { zetaEM, zetaBorwein, main };
if (require.main === module) main();
