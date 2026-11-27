// research-meta
// id: research.labs.crivagem-kummer-altas-dimensoes.experimentos.razao-chances-squarefree
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-27
// atualizado_em: 2026-11-27
// Confere a relacao registrada pelo Guilherme em 2026-11-27: com p = 1/zeta(2) (densidade dos
// inteiros livres de quadrados), (1-p)/p = zeta(2)-1 e p/(1-p) = 1/(zeta(2)-1). Calcula as
// constantes em forma fechada (zeta(2) = pi^2/6) e compara com a contagem empirica ate N.
// Uso: node razao-chances-squarefree.js [N=10000000]
'use strict';
const N = Number(process.argv[2] || 1e7);
const z2 = Math.PI * Math.PI / 6;
const p = 1 / z2;
// crivo: marca n divisivel por algum d^2, d >= 2
const tem = new Uint8Array(N + 1);
for (let d = 2; d * d <= N; d++) for (let m = d * d; m <= N; m += d * d) tem[m] = 1;
let sf = 0; for (let n = 1; n <= N; n++) if (!tem[n]) sf++;
const pe = sf / N;
const f = x => x.toFixed(6);
console.log(`zeta(2) = pi^2/6           = ${f(z2)}`);
console.log(`p = 1/zeta(2) (densidade)  = ${f(p)}`);
console.log(`1 - p                      = ${f(1 - p)}`);
console.log(`(1-p)/p                    = ${f((1 - p) / p)}`);
console.log(`zeta(2) - 1                = ${f(z2 - 1)}`);
console.log(`diferenca das duas linhas  = ${((1 - p) / p - (z2 - 1)).toExponential(2)}`);
console.log(`p/(1-p) = 1/(zeta(2)-1)    = ${f(p / (1 - p))}`);
console.log(`--- empirico, n <= ${N}`);
console.log(`livres de quadrados        = ${sf} (fracao ${f(pe)})`);
console.log(`(1-pe)/pe                  = ${f((1 - pe) / pe)}`);
