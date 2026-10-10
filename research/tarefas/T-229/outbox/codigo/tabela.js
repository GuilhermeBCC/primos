// research-meta
// id: research.tarefas.t-229.tabela
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-09
// atualizado_em: 2026-10-09
//
// T-229: escreve tabelas/afirmacao-x-corolario.csv (uma linha por classificacao) e imprime a
// contagem por classe. Os ids de trecho (Q..) remetem a verifica-trechos.js.
// Uso (cwd = research/tarefas/T-229): node outbox/codigo/tabela.js
const fs = require("fs");
const L = [
  ["A-01", "fontes-legadas/brain/REGISTRY.md:30", "Q13;Q14", "complementada"],
  ["A-02", "fontes-legadas/brain/REGISTRY.md:130", "Q15;Q16", "complementada"],
  ["A-03a", "research/evidencias/externas/MED-C081-omega-exato-ate-1493.md:49;173", "Q18;Q20", "intocada"],
  ["A-03b", "research/evidencias/externas/MED-C081-omega-exato-ate-1493.md:130", "Q19", "complementada"],
  ["A-04", "research/evidencias/n-menor-nao-residuo.js:14", "Q21", "intocada"],
  ["A-05", "research/labs/ramsey-paley-clique/lab.md:47", "Q22", "complementada"],
  ["A-06", "fontes-legadas/brain/REGISTRY.md:125;OP-178:32", "Q17;Q23", "intocada"],
  ["A-07", "PREPRINT_DRAFT.md:373;376", "Q24;Q25", "intocada"],
  ["A-08", "preprint_paley_clique_ramsey.tex:146;857", "Q26;Q27", "intocada"],
  ["A-09a", "m2_ec_fast.cpp:1;21;22", "Q28;Q29;Q30", "complementada"],
  ["A-09b", "m2_ec_fast.cpp:110", "Q31", "complementada"],
  ["A-10", "OP-333:29;OP-209", "Q32", "intocada"],
  ["A-11/OP-105,OP-106", "OP-105:55-57;OP-106:42-45", "-", "complementada"],
  ["A-11/OP-206", "OP-206", "-", "intocada"],
];
function main() {
  const csv = ["id,afirmacao_arquivo_linha,trechos_verificados,classe_condicional_a_003a", ...L.map((r) => r.map((x) => `"${x}"`).join(","))].join("\n") + "\n";
  fs.writeFileSync("outbox/tabelas/afirmacao-x-corolario.csv", csv);
  const n = {}; for (const r of L) n[r[3]] = (n[r[3]] || 0) + 1;
  for (const k of ["superada", "contradita", "perde-precedencia", "complementada", "intocada"]) console.log(`${k} = ${n[k] || 0}`);
  console.log(`total_classificacoes = ${L.length}`);

}

module.exports = { L, main };

if (require.main === module) main();
