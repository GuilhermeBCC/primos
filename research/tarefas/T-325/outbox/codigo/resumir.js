// research-meta
// id: research.tarefas.T-325.outbox.codigo.resumir
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-08
// atualizado_em: 2026-12-08
//
// T-325. Cruza tabelas/amostra.tsv (sorteio declarado) com tabelas/reexec.saida.txt (uma linha por no) e conta, por regra de sorteio
// e por nivel a: nos, certificado true/false, Cholesky refeita true/false, lambda (4 casas) e iteracoes iguais ao TSV, interrompidos/erros.
// Uso: node resumir.js tabelas/amostra.tsv tabelas/reexec.saida.txt
'use strict';
function main() {
const fs = require('fs');
const [amostra, saida] = process.argv.slice(2);
const am = fs.readFileSync(amostra, 'utf8').split(/\r?\n/).filter(l => l).slice(1).map(l => { const c = l.split('\t'); return { chave: c[0], m: +c[1], a: +c[2], lam: c[3], it: c[4], idx: +c[6], regra: c[7], amb: c[8], ja: c[9] }; });
const res = new Map();
for (const l of fs.readFileSync(saida, 'utf8').split(/\r?\n/)) {
  const m = l.match(/^NO (\S+) \| (\S+) \| amb (\S+) \| exit (\d+) \| parede (\d+) ms \| (.*)$/); if (!m) continue;
  const r = m[6].match(/certificado (\w+) \| Cholesky refeita (\w+) \| λ (\S+) \(TSV (\S+)\) \| it (\d+) \(TSV (\d+)\)/);
  res.set(m[1], { estado: m[2], amb: m[3], parede: +m[5], cert: r && r[1], chol: r && r[2], lam: r && r[3], lamTsv: r && r[4], it: r && r[5], itTsv: r && r[6] });
}
const grupos = {};
const soma = (k, f) => { const g = grupos[k] || (grupos[k] = { nos: 0, certT: 0, certF: 0, cholT: 0, cholF: 0, lamIg: 0, itIg: 0, naoConcl: 0, semLinha: 0, ja: 0 }); f(g); };
for (const r of am) {
  const x = res.get(r.chave);
  for (const k of ['TOTAL', 'regra ' + r.regra.split('-')[0].split(':')[0], 'nivel a=' + r.a, 'ambiente ' + r.amb]) soma(k, g => {
    g.nos++; if (r.ja === 'sim') g.ja++;
    if (!x) { g.semLinha++; return; }
    if (x.estado !== 'CONCLUIDO') { g.naoConcl++; return; }
    x.cert === 'true' ? g.certT++ : g.certF++; x.chol === 'true' ? g.cholT++ : g.cholF++;
    if (x.lam === x.lamTsv) g.lamIg++; if (x.it === x.itTsv && x.it === r.it) g.itIg++;
  });
}
console.log('grupo\tnos\tcert_true\tcert_false\tchol_true\tchol_false\tlambda_igual_TSV\tit_igual_TSV\tnao_concluidos\tsem_linha\tja_em_C114');
for (const k of Object.keys(grupos).sort()) { const g = grupos[k]; console.log([k, g.nos, g.certT, g.certF, g.cholT, g.cholF, g.lamIg, g.itIg, g.naoConcl, g.semLinha, g.ja].join('\t')); }
const pw = am.map(r => res.get(r.chave)).filter(Boolean).map(x => x.parede);
console.log(`parede por no (ms): min ${Math.min(...pw)} max ${Math.max(...pw)} | soma ${pw.reduce((a, b) => a + b, 0)}`);
}
module.exports = { main };
if (require.main === module) main();
