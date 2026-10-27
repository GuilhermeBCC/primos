// research-meta
// id: research.tarefas.t-272.medir-bloqueios-t272
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-26
// atualizado_em: 2026-10-26
//
// Exploratorio de T-272: parcela das transicoes em tarefas que passaram por bloqueada. Somente leitura.
// Executor: cientifico-T272-s1. Node, sem dependencias.
// Uso: node research/tarefas/T-272/outbox/codigo/medir_bloqueios_t272.js > research/tarefas/T-272/outbox/tabelas/saida_bloqueios.txt
"use strict";
function main() {
const fs = require("fs"), path = require("path");
const R = "research/tarefas";
let total = 0, totalBloq = 0, nTarefas = 0, nBloq = 0, entradas = 0;
const porOrigem = {};
for (const t of fs.readdirSync(R).filter((x) => /^T-\d+$/.test(x) && x !== "T-272")) {
  const evs = fs.readdirSync(path.join(R, t, "eventos")).sort().map((f) => fs.readFileSync(path.join(R, t, "eventos", f), "utf8"))
    .filter((s) => /^tipo_evento: tarefa\.transicao$/m.test(s))
    .map((s) => ({ de: (s.match(/^estado_anterior: (.+)$/m) || [])[1], para: (s.match(/^estado_destino: (.+)$/m) || [])[1] }));
  nTarefas++; total += evs.length;
  const bl = evs.filter((e) => e.para === "bloqueada");
  if (bl.length) { nBloq++; totalBloq += evs.length; entradas += bl.length; for (const e of bl) porOrigem[e.de] = (porOrigem[e.de] || 0) + 1; }
}
console.log(JSON.stringify({ tarefas: nTarefas, transicoes_total: total, tarefas_que_passaram_por_bloqueada: nBloq, transicoes_dessas_tarefas: totalBloq, pct_das_transicoes: Math.round((10000 * totalBloq) / total) / 100, entradas_em_bloqueada: entradas, pct_entradas_no_total: Math.round((10000 * entradas) / total) / 100, entradas_por_origem: porOrigem }, null, 2));

}

if (require.main === module) main();
module.exports = { main };
