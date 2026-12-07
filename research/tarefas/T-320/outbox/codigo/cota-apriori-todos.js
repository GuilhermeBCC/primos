// research-meta
// id: research.tarefas.T-320.outbox.codigo.cota-apriori-todos
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-07
// atualizado_em: 2026-12-07
// T-320, etapa (4). Aplica a cota a priori do erro de arredondamento da Cholesky a CADA linha theta do TSV (so m e a
// entram; nenhuma M e reexecutada): cota = |fl(t-1)-(t-1)| + γ_{m+1}/(1-γ_{m+1}) · m·fl(t-1), t = (a+1) - 1e-6·(a+1),
// γ_k = k·u/(1-k·u), u = 2^-53. Compara com a margem efetiva (a+1) - t. Condicional: vale se o teorema de erro de
// Cholesky citado em resultado.md (Higham, Thm 10.3/10.7, de memoria, NAO LIDO) vale e se a Cholesky de cada no completou.
// Uso: LAB=<pasta do lab> node cota-apriori-todos.js
'use strict';
function main() {
const fs = require('fs'), path = require('path');
const LAB = process.env.LAB || path.join(__dirname, '..', '..', '..', '..', 'labs', 'clique-maximo-espacos');
const U = Math.pow(2, -53), gama = k => k * U / (1 - k * U);
const L = fs.readFileSync(path.join(LAB, 'experimentos', 'arvore-c1000', 'rodada-alvo115.tsv'), 'utf8').split(/\r?\n/).filter(l => l.length).slice(1);
let n = 0, maxCota = 0, minRazao = Infinity, pior = null, maxM = 0, hipFalha = 0; const porA = {};
for (const l of L) {
  const c = l.split(String.fromCharCode(9)); if (c[3] !== 'theta') continue; const m = +c[1], a = +c[2]; n++;
  const lim = a + 1, t = lim - 1e-6 * lim, margem = lim - t, d = t - 1; const s = t + -1, bb = s - t, errDiag = Math.abs((t - (s - bb)) + (-1 - bb));
  if (!((m + 1) * U < 0.1)) hipFalha++;
  const g = gama(m + 1), cota = errDiag + g / (1 - g) * (m * d), razao = margem / cota;
  maxM = Math.max(maxM, m); porA[a] = (porA[a] || 0) + 1;
  if (cota > maxCota) maxCota = cota; if (razao < minRazao) { minRazao = razao; pior = { chave: c[0], m, a, cota, margem }; }
}
console.log(`linhas theta ${n} | m maximo ${maxM} | por a ${JSON.stringify(porA)} | hipotese (m+1)u < 0,1 falha em ${hipFalha}`);
console.log(`cota a priori maxima ${maxCota.toExponential(4)} | menor razao margem/cota ${minRazao.toExponential(3)} no ${pior.chave} (m ${pior.m}, a ${pior.a}, cota ${pior.cota.toExponential(4)}, margem ${pior.margem.toExponential(6)})`);
console.log(`cota < margem em todas: ${maxCota < Math.min(1e-6 * 114, 1e-6 * 113) * 0.99}`);
}
module.exports = { main };
if (require.main === module) main();
