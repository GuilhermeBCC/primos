// research-meta
// id: research.tarefas.t-311.codigo.guarda-triar
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-28
// atualizado_em: 2026-11-28
"use strict";

// T-311 (OP-670). Remede a guarda de duplicata CHAMANDO `planejar.triar` (nao reimplementa a regex):
// para cada par OP->tarefa ("Encaminhada para T-NNN", tarefa existente), `triar` recusa a OP devolvida
// a `aceita` com "ja existe tarefa para ..."? E nos quatro casos presos e em OP-018?
// Uso: node guarda-triar.js
const fs = require("node:fs");
const path = require("node:path");
const RAIZ = path.resolve(__dirname, "..", "..", "..", "..", "..");

function medir(raiz = RAIZ) {
  const { listTasks } = require(path.join(raiz, "research", "ferramentas", "tarefas.js"));
  const { listOpportunities } = require(path.join(raiz, "research", "ferramentas", "oportunidades.js"));
  const { triar } = require(path.join(raiz, "research", "ferramentas", "planejar.js"));
  const tarefas = listTasks(path.join(raiz, "research", "tarefas"));
  const porId = new Map(tarefas.map((t) => [t.id, t]));
  const candidata = (id) => ({ id, estado: "aceita", oportunidade: "x", morte: "y", tipo: "defeito", destino: "tarefa", evidencia: null });
  const dispara = (id) => triar(candidata(id), tarefas).find((m) => /ja existe tarefa para/.test(m)) || null;
  let pares = 0, guardaDispara = 0, apontaCerta = 0, disparaComTarefaTerminal = 0;
  for (const o of listOpportunities()) {
    const id = o.metadata.id;
    const alvo = new Set([...fs.readFileSync(o.file, "utf8").matchAll(/Encaminhada para `?(T-\d+)`?/g)].map((m) => m[1]));
    for (const tid of alvo) {
      const t = porId.get(tid);
      if (!t) continue;
      pares += 1;
      const recusa = dispara(id);
      if (!recusa) continue;
      guardaDispara += 1;
      if (recusa.includes(tid)) apontaCerta += 1;
      if (["concluida", "falhou", "cancelada"].includes(t.status)) disparaComTarefaTerminal += 1;
    }
  }
  const presas = {};
  for (const [op, t] of [["OP-1020", "T-310"], ["OP-681", "T-176"], ["OP-598", "T-150"], ["OP-694", "T-179"], ["OP-018", "T-032"]]) presas[`${op}->${t}`] = !!dispara(op);
  return { pares, guardaDispara, apontaCerta, disparaComTarefaTerminal, guarda_dispara_nos_casos_reais: presas };
}

module.exports = { medir };

if (require.main === module) console.log(JSON.stringify(medir()));
