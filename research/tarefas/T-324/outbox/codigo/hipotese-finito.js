'use strict';
// Achado de T-324 (passo 2): a Proposicao do rascunho supoe A~ finita; sem isso a etapa (a) tem furo.
// Roda choleskyOk (verbatim de theta-escala.js) em entradas nao finitas e imprime o que devolve.
// Uso: node hipotese-finito.js <theta-escala.js> <extrair-declaracao-js.js>
// corpo embrulhado em main() por exigencia do portao CODIGO_SEM_INTERFACE (tarefas.js); a logica abaixo e a original
function main() {
const fs = require('fs'), path = require('path');
const { extrairDeclaracaoJs } = require(path.resolve(process.argv[3]));
const choleskyOk = new Function(extrairDeclaracaoJs(fs.readFileSync(process.argv[2], 'utf8'), 'choleskyOk') + '\nreturn choleskyOk;')();
const I = Infinity;
console.log('n=1  A~=[+Inf]                       ->', choleskyOk(new Float64Array([-I]), 1, 0));
console.log('n=2  A~=[[+Inf,.],[0,1]]             ->', choleskyOk(new Float64Array([-I, 0, 0, -1]), 2, 0));
console.log('n=2  A~=[[1,.],[+Inf,1]]             ->', choleskyOk(new Float64Array([-1, 0, -I, -1]), 2, 0));
console.log('n=2  A~=[[1,.],[NaN,1]]              ->', choleskyOk(new Float64Array([-1, 0, NaN, -1]), 2, 0));
console.log('n=1  A~=[NaN]                        ->', choleskyOk(new Float64Array([NaN]), 1, 0));
console.log('Node ' + process.version);
}
module.exports = { main };
if (require.main === module) main();
