// research-meta
// id: research.tarefas.t-311.codigo.medir-faixa
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-28
// atualizado_em: 2026-11-28
"use strict";

// T-311 (OP-670). Le o evento terminal de toda tarefa `falhou`/`cancelada` com `readTask` (estado
// REDUZIDO da cadeia, nao a projecao) e cruza com as OPs `em_tarefa` que dizem "Encaminhada para T-NNN".
// Uso: node medir-faixa.js
const fs = require("node:fs");
const path = require("node:path");
const RAIZ = path.resolve(__dirname, "..", "..", "..", "..", "..");

function medir(raiz = RAIZ) {
  const { readTask, listTasks } = require(path.join(raiz, "research", "ferramentas", "tarefas.js"));
  const { listOpportunities } = require(path.join(raiz, "research", "ferramentas", "oportunidades.js"));
  const root = path.join(raiz, "research", "tarefas");
  const terminais = [];
  for (const t of listTasks(root).filter((x) => x.status === "falhou" || x.status === "cancelada")) {
    const lida = readTask(root, t.id);
    const ev = lida.events.at(-1);
    terminais.push({
      id: t.id, status: t.status, anterior: ev.payload.estado_anterior, ator: ev.payload.ator || null,
      por_criterio: ev.payload.por_criterio_de_morte || null, oportunidade_no_terminal: ev.payload.oportunidade || null,
      oportunidade_na_criacao: lida.events[0].payload.oportunidade || null,
    });
  }
  const falhou = terminais.filter((o) => o.status === "falhou");
  const cancelada = terminais.filter((o) => o.status === "cancelada");
  const contagem = {};
  for (const o of terminais) { const k = `${o.status}<-${o.anterior}`; contagem[k] = (contagem[k] || 0) + 1; }
  const porId = new Map(terminais.map((o) => [o.id, o]));
  const presas = [];
  for (const o of listOpportunities().filter((x) => x.metadata.estado === "em_tarefa")) {
    const texto = fs.readFileSync(o.file, "utf8");
    for (const m of texto.matchAll(/Encaminhada para `?(T-\d+)`?/g)) {
      if (porId.has(m[1])) presas.push({ op: o.metadata.id, tarefa: m[1], ...porId.get(m[1]) });
    }
  }
  return {
    terminais: terminais.length, falhou: falhou.length, cancelada: cancelada.length,
    falhou_por_criterio: falhou.filter((o) => o.por_criterio).length,
    falhou_so_oportunidade: falhou.filter((o) => !o.por_criterio && o.oportunidade_no_terminal).length,
    falhou_ambos: falhou.filter((o) => o.por_criterio && o.oportunidade_no_terminal).length,
    cancelada_com_oportunidade_no_terminal: cancelada.filter((o) => o.oportunidade_no_terminal).length,
    contagem, presas,
  };
}

module.exports = { medir };

if (require.main === module) {
  const r = medir();
  console.log(JSON.stringify({ ...r, presas: undefined }));
  console.log("presas (OP em_tarefa + tarefa terminal falhou/cancelada, vinculo por 'Encaminhada para'):");
  for (const p of r.presas) console.log(JSON.stringify(p));
}
