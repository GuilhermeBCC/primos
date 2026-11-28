// research-meta
// id: research.tarefas.t-311.codigo.medir-guarda
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-28
// atualizado_em: 2026-11-28
"use strict";

// T-311 (OP-670). Remede a guarda de duplicata que `DEC-006` secao 2 mediu cega (29 de 29):
// (a) a de `planejar.triar`: o TITULO da tarefa cita o id da OP?  (b) `tarefasVinculadasA`: acha tarefa?
// Pares OP->tarefa = OPs que dizem "Encaminhada para T-NNN" cuja tarefa existe.
// Uso: node medir-guarda.js
const fs = require("node:fs");
const path = require("node:path");
const RAIZ = path.resolve(__dirname, "..", "..", "..", "..", "..");

function medir(raiz = RAIZ) {
  const { listTasks, tarefasVinculadasA } = require(path.join(raiz, "research", "ferramentas", "tarefas.js"));
  const { listOpportunities } = require(path.join(raiz, "research", "ferramentas", "oportunidades.js"));
  const root = path.join(raiz, "research", "tarefas");
  const porId = new Map(listTasks(root).map((t) => [t.id, t]));
  let pares = 0, tituloCita = 0, opsComEncaminhada = 0, vinculadasAcha = 0;
  for (const o of listOpportunities()) {
    const id = o.metadata.id;
    const alvo = new Set([...fs.readFileSync(o.file, "utf8").matchAll(/Encaminhada para `?(T-\d+)`?/g)].map((m) => m[1]));
    if (!alvo.size) continue;
    opsComEncaminhada += 1;
    if (tarefasVinculadasA(root, id).length) vinculadasAcha += 1;
    for (const tid of alvo) {
      const t = porId.get(tid);
      if (!t) continue;
      pares += 1;
      if (new RegExp(`\\b${id}\\b`).test(String(t.titulo || ""))) tituloCita += 1;
    }
  }
  return { pares, titulo_cita_a_OP: tituloCita, titulo_nao_cita: pares - tituloCita, ops_com_encaminhada: opsComEncaminhada, tarefasVinculadasA_acha_alguma: vinculadasAcha };
}

module.exports = { medir };

if (require.main === module) console.log(JSON.stringify(medir()));
