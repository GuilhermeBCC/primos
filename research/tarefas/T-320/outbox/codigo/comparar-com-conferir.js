// research-meta
// id: research.tarefas.T-320.outbox.codigo.comparar-com-conferir
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-07
// atualizado_em: 2026-12-07
// T-320, etapa (2). Compara, campo a campo, a saida de conferencia-propria.js com conferir.saida.txt do lab (so le texto).
// Uso: node comparar-com-conferir.js conferencia-propria.saida.txt conferir.saida.txt
'use strict';
function main() {
const fs = require('fs');
const a = fs.readFileSync(process.argv[2], 'utf8'), b = fs.readFileSync(process.argv[3], 'utf8');
const campos = [
  ['nos exigidos', /nos exigidos (\d+)/, /nós exigidos pela árvore: (\d+)/],
  ['linhas do TSV', /linhas de dados (\d+)/, /TSV rodada-alvo115.tsv: (\d+) linhas/],
  ['chaves repetidas', /chaves repetidas (\d+)/, /\((\d+) chaves repetidas\)/],
  ['saidas por tipo', /ARVORE saidas (\{[^}]*\})/, /saídas: (\{[^}]*\})/],
  ['dsatur com gulosa insuficiente', /"dsatur":(\d+)\}/, /dsatur: (\d+) nós em que a gulosa por grau não bastou/],
  ['menor folga', /folga do theta[^)]*\) ([0-9.]+) no/, /menor folga do theta: ([0-9.]+)/],
  ['no da menor folga', /no (\d+\/\d+) \|/, /\(nó (\d+\/\d+),/],
  ['linhas fora da arvore', /fora da arvore (\d+)/, /linhas do TSV fora da árvore: (\d+)/],
];
let diverge = 0;
for (const [nome, ra, rb] of campos) { const x = a.match(ra), y = b.match(rb); const vx = x && x[1], vy = y && y[1]; const ig = vx !== undefined && vx === vy; if (!ig) diverge++; console.log(`${ig ? 'IGUAL  ' : 'DIVERGE'} ${nome}: propria ${vx} | lab ${vy}`); }
// o lab reporta mais um campo: "erros: 0"; a propria reporta falhas como "sem linha" e "outras falhas"
const sl = a.match(/sem linha (\d+) \| outras falhas (\d+)/); const er = b.match(/erros: (\d+)/);
console.log(`${sl && er && +sl[1] + +sl[2] === +er[1] ? 'IGUAL  ' : 'DIVERGE'} erros: propria (sem linha + outras) ${sl && (+sl[1] + +sl[2])} | lab ${er && er[1]}`);
console.log(`campos divergentes: ${diverge}`);
}
module.exports = { main };
if (require.main === module) main();
