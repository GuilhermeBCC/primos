// research-meta
// id: research.tarefas.t-239.classifica-consumidores
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-12
// atualizado_em: 2026-10-12
//
// Classifica cada candidato de `tabelas/varredura-consumidores.txt` (classes tarefa e doc/codigo; as 63 de classe OP/RC
// ficam fora, ver cabecalho da varredura) em afetado | nao-afetado | indeterminado, POR REGRA DE CAMINHO + evidencia
// escrita. A regra e a classificacao do executor (cientifico-T239-s1) e nao e verificada por segundo ator; a coluna
// `evidencia` aponta o trecho do bundle que a sustenta. Caminho sem regra aborta (nada fica sem classe).
// Uso: node research/tarefas/T-239/outbox/codigo/classifica-consumidores.js [varredura.txt] > classificacao-consumidores.csv
"use strict";
const fs = require("fs");
const vf = process.argv[2] || "research/tarefas/T-239/outbox/tabelas/varredura-consumidores.txt";
const linhas = fs.readFileSync(vf, "utf8").split("\n");
const ini = linhas.findIndex((l) => l.startsWith("## candidatos"));
const fim = linhas.findIndex((l) => l.startsWith("## primeiras linhas"));
const caminhos = linhas.slice(ini + 1, fim).filter((l) => l.includes(" | ")).map((l) => l.split(" | ")[0].trim());
const T = (ids) => new RegExp("^research/tarefas/(" + ids.join("|") + ")/");
const R = [
  [/m2_ec_fast\.cpp$/, "afetado", "objeto", "m2_ec_fast.cpp l.122: guarda `c[i]==c[0]||c[i]==-c[0]` (medido em medicao-ap-30000.txt: 290 erros em 1609)"],
  [/m2_ec_psiE\.cpp$/, "indeterminado", "outro-programa", "compute_ap_fast propria (OP-152); fonte nao esta no bundle e nao foi medida; o hit L161 e comentario"],
  [/resultados_m2_ec_2026-05-14\.md$|PSQ-resultados-m2-ec-2026-05-14\.md$/, "afetado", "doc-resultado", "tabela theta_EC(raw,50M)=1.10 e (detrended)=0.894 de 50.8M primos; L55 atribui a m2_ec_fast.cpp"],
  [/resultados_m2_ec_2026-05-16\.md$|PSQ-resultados-m2-ec-2026-05-16\.md$/, "afetado", "doc-resultado", "tabela de conclusao: `m2_ec_fast (50.8M) 1.10 / 0.894` atribuido a m2_ec_fast.cpp; ressalva: as linhas S1/psi_E/S3 de 5.76M primos (10^8) nao nomeiam produtor e ficam indeterminadas"],
  [/resultados_m2_ec_logdetrend_2026-05-17\.md$|PSQ-resultados-m2-ec-logdetrend-2026-05-17\.md$/, "afetado", "doc-resultado", "50.8M primos, S2_final=6433402.87, mu_linear=0.12652340; programa m2_ec_logdetrend.cpp, que contem a mesma guarda (T-211 codigo-recuperado l.116); S2 e mu identicos aos de T-087/saida_m2_ec_fast.txt"],
  [/resultados_m2_ec_logdetrend_v2_2026-05-17\.md$|PSQ-resultados-m2-ec-logdetrend-v2-2026-05-17\.md$/, "indeterminado", "doc-resultado", "programa m2_ec_logdetrend_v2.cpp nao esta no bundle; se compute_ap_fast tem a guarda e desconhecido (theta_LIN 0.893 coincide com o de logdetrend)"],
  [/verify_r09_wall_resultado\.md$|CES-verify-r09-wall-resultado\.md$|T-021\/outbox\/linhagens/, "nao-afetado", "doc-teorico", "a_p vem de `verify_r09_wall_shuffle.js` por contagem de pontos (L21), nao de compute_ap_fast; ressalva: cita theta 0.41/0.44 de P-009 (programa scale10, ausente) como relato, nao como produto proprio"],
  [/P-009_hecke_eisenstein_m2_scale10\/PROPOSTA\.md$|PRP-propostas-arquivadas-p-009/, "indeterminado", "proposta-arquivada", "cita m2_ec_logdetrend_scale10.cpp (variante ausente do bundle) e theta 0.41/0.44; documento nao lido integralmente"],
  [T(["T-087", "T-089", "T-090", "T-093", "T-094", "T-096", "T-097", "T-104"]), "afetado", "execucao-theta", "scripts compilam e rodam copia de m2_ec_fast.cpp / m2_ec_logdetrend.cpp (com a guarda) e publicam theta/S2/mu derivados de a_p (ver scripts g++ e saidas no bundle)"],
  [T(["T-091", "T-092"]), "afetado", "mede-o-defeito", "portam compute_ap_fast verbatim (divergencia_ap*.cpp) e medem a divergencia e o mu; o numero e propriedade do defeito, nao e invalidado por ele (mu 53x: T-091 titulo; esta tarefa mede razao 53.26 ate 10^6)"],
  [/^research\/tarefas\/T-211\/outbox\/codigo-recuperado\/m2_ec_logdetrend\.cpp$/, "afetado", "objeto", "copia recuperada de m2_ec_logdetrend.cpp: compute_ap_fast l.92-127 com a mesma guarda na l.116"],
  [T(["T-211"]), "nao-afetado", "ferramenta", "extracao de bytes do blob git e fixture de montagem (OP-813); nenhum a_p calculado"],
  [T(["T-045", "T-049", "T-056", "T-061", "T-066", "T-084", "T-085", "T-088", "T-033"]), "nao-afetado", "leitura-estatica", "le/hasheia/atribui por texto; T-045 L250: 'rodar m2_ec_fast.cpp' consta como o que FALTARIA medir; T-088 tarefa.md: 'por leitura dos dois fontes'; os valores 0.894/1.10 citados sao relatos de terceiros"],
  [T(["T-229", "T-235"]), "nao-afetado", "cornacchia", "mede `cornacchia`/`eisenstein_bf` (T-235 L111-114: a troca nao e drop-in e o defeito de compute_ap_fast esta em OP-899), nao a_p"],
  [/^research\/evidencias\/cornacchia-v2/, "nao-afetado", "cornacchia", "sucessor de cornacchia e sua medicao (T-235); nao calcula a_p"],
  [T(["T-058"]), "indeterminado", "tarefa-nao-lida", "tarefa.md cita 'rodar m2_ec_fast.cpp (produtor declarado do 0.894)' como criterio de morte; resultado de T-058 nao esta no bundle"],
  [T(["T-129", "T-136", "T-139", "T-141", "T-173", "T-184", "T-200", "T-214", "T-216", "T-218", "T-230"]), "nao-afetado", "varredura-ou-indice", "indices, arvores, varreduras de termo, testes e pedidos que citam o nome do programa/funcao; nenhum a_p"],
  [/^research\/(ferramentas|governanca|migracao)\//, "nao-afetado", "norma-ou-ferramenta", "cita nome de arquivo em comentario, norma ou ledger; nenhum a_p"],
];
function main() {
const cont = {}; const out = ["caminho;classe;grupo;evidencia"];
for (const c of caminhos) {
  const r = R.find(([re]) => re.test(c));
  if (!r) { console.error("SEM REGRA: " + c); process.exit(2); }
  out.push(`${c};${r[1]};${r[2]};${r[3].replace(/;/g, ",")}`);
  cont[r[1]] = (cont[r[1]] || 0) + 1;
}
console.log(out.join("\n"));
console.error("total=" + caminhos.length + " " + JSON.stringify(cont));
}
module.exports = { main };
if (require.main === module) main();
