// research-meta
// id: research.tarefas.T-288.outbox.codigo.telescopagem
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-23
// atualizado_em: 2026-11-23
// Uso: node telescopagem.js <ruido-kummer-componentes.saida.txt>
// Confronta, para o multinomial k-central, tres numeros: (a) forma candidata C_k = (k-1)/2 - zeta(1/2)(sqrt k - 1);
// (b) a soma telescopica escrita no criterio de encerramento do lab generalizacao-ruido-central:
//     C_k = sum_{j=2..k} C(1/j) sqrt(j/k), com C(theta) pela mesma forma candidata no binomial;
// (c) o C(N) medido em N ~ 7,9e15 (tabela A de ruido-kummer-componentes.saida.txt).
// A telescopagem soma o ruido de cada binom(jn,n) so ate sqrt(jn); o multinomial usa p <= sqrt(kn). Os primos em
// (sqrt(jn), sqrt(kn)] ficam fora de (b). Este script mede o tamanho da diferenca; nao prova nada alem dele.
'use strict';
const fs = require('fs');
const Z = -1.4603545088095868; // zeta(1/2), controle tabelado (ruido-kummer-componentes.js reproduz -1,460354508810)
const Cb = th => 0.5 - Z * (Math.sqrt(th) + Math.sqrt(1 - th) - 1);
function principal() {
const linhas = fs.readFileSync(process.argv[2], 'utf8').split('\n').map(l => l.split(' | ')).filter(c => c.length === 11 && /^\d+$/.test(c[3]));
console.log('k | (a) forma (k-1)/2-zeta(1/2)(sqrt k-1) | (b) soma telescopica | (b)/(a)-1 | (c) medido N~7.9e15 | (c)/(a)-1 | (c)/(b)-1');
for (const k of [2, 3, 4, 6, 7]) {
  const a = (k - 1) / 2 - Z * (Math.sqrt(k) - 1);
  let b = 0; for (let j = 2; j <= k; j++) b += Cb(1 / j) * Math.sqrt(j / k);
  const l = linhas.filter(c => c[0] === (k === 2 ? 'binom 1/2 (ancora C-091)' : `central k=${k}` + (k === 7 ? ' [novo]' : ''))).pop();
  const c = l ? parseFloat(l[4]) : NaN, N = l ? l[3] : '-';
  const pc = x => (100 * x).toFixed(2) + '%';
  console.log(`${k} | ${a.toFixed(5)} | ${b.toFixed(5)} | ${pc(b / a - 1)} | ${isNaN(c) ? '-' : c.toFixed(5)} (N=${N}) | ${isNaN(c) ? '-' : pc(c / a - 1)} | ${isNaN(c) ? '-' : pc(c / b - 1)}`);
}
}
if (require.main === module) principal();
module.exports = { Cb };
