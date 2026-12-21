#!/usr/bin/env node
// research-meta
// id: research.tarefas.t-331.reproduzir-faixa7-caida
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-20
// atualizado_em: 2026-12-20
"use strict";

// T-331, achado lateral (propostas.md): bloqueada de causa CAIDA freada na faixa 7 nao e servida na 13.
// Raiz sintetica; atencao: a raiz de labs e a real do repositorio (leitura), por isso d3 e d4 recebem
// uma ordem de lab quando a fila acaba. `despertar --reservar` so grava na raiz sintetica.
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const RAIZ = path.resolve(__dirname, "..", "..", "..", "..", "..");
const { createTask, transitionTask } = require(path.join(RAIZ, "research", "ferramentas", "tarefas.js"));
const { despertar } = require(path.join(RAIZ, "research", "ferramentas", "despertar.js"));

async function executar() {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "t331-caida-"));
  const root = path.join(raiz, "research", "tarefas"), ops = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(ops, { recursive: true });
  fs.writeFileSync(path.join(ops, "OP-8002-c.md"), "---\nid: OP-8002\ntipo_documento: investigacao.oportunidade\nestado: encerrada\n---\n");
  await createTask(root, { id: "T-811", title: "x", role: "agente-cientifico", objective: "o", instructions: "i", morte: "m" });
  await transitionTask(root, "T-811", "contexto_pendente");
  await transitionTask(root, "T-811", "montando_contexto", { ator: "m" });
  await transitionTask(root, "T-811", "bloqueada", { ator: "m", reason: "r", oportunidade: "OP-8002" });
  const passos = [];
  for (const ator of ["d1", "d2", "d3", "d4"]) {
    const r = await despertar({ root, ator, reservar: true });
    passos.push({ ator, tarefa: r.ordem?.tarefa ?? null, titulo: r.ordem?.titulo ?? null, recusadas: r.recusadas.filter((x) => x.id === "T-811").map((x) => x.motivo) });
  }
  fs.rmSync(raiz, { recursive: true, force: true });
  return passos;
}

module.exports = { executar };
if (require.main === module) {
  executar().then((s) => process.stdout.write(`${JSON.stringify(s, null, 2)}\n`)).catch((e) => { console.error(e); process.exitCode = 1; });
}
