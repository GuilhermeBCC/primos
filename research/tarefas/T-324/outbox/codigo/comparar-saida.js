// compara a reexecucao com a saida transcrita (bundle/instrucoes.md, Dados transcritos 2), linha a linha
'use strict';
// corpo embrulhado em main() por exigencia do portao CODIGO_SEM_INTERFACE (tarefas.js); a logica abaixo e a original
function main() {
const fs = require('fs');
const ins = fs.readFileSync(process.argv[2], 'utf8').replace(/\r/g, '');
const i = ins.indexOf('### Dados transcritos 2'); const a = ins.indexOf('```\n', i) + 4, b = ins.indexOf('\n```', a);
const orig = ins.slice(a, b).split('\n'), novo = fs.readFileSync(process.argv[3], 'utf8').replace(/\r/g, '').trimEnd().split('\n');
console.log('linhas', orig.length, novo.length);
orig.forEach((l, k) => console.log(k + 1, l === novo[k] ? 'IGUAL' : 'DIFERE: ' + (novo[k] || '').slice(0, 100)));
}
module.exports = { main };
if (require.main === module) main();
