// TSV sintetico com as mesmas contagens e extremos de m por (a, status) da tabela de "Dados transcritos 1"
// (bundle/manifesto.md). O TSV real (2811774 B) nao cabe no bundle. cholesky-ieee-cota.js so le as colunas m, a e status.
// Uso: node gerar-tsv-sintetico.js saida.tsv
'use strict';
// corpo embrulhado em main() por exigencia do portao CODIGO_SEM_INTERFACE (tarefas.js); a logica abaixo e a original
function main() {
const fs = require('fs');
const T = [[112,'dsatur',15964,113,296],[112,'livre',10531,0,112],[112,'theta',47819,253,771],
  [113,'dsatur',173,114,284],[113,'falhou',11,829,836],[113,'grande',77,810,874],[113,'livre',120,0,113],[113,'theta',619,269,809]];
const out = ['chave\tm\ta\tstatus\tdsatur\tlambda\titeracoes\tms']; let k = 0;
for (const [a, st, n, lo, hi] of T) for (let i = 0; i < n; i++) out.push(`${k++}\t${i === n - 1 ? hi : lo}\t${a}\t${st}\t\t\t\t`);
fs.writeFileSync(process.argv[2], out.join('\n') + '\n'); console.log(out.length - 1, 'linhas de dados');
}
module.exports = { main };
if (require.main === module) main();
