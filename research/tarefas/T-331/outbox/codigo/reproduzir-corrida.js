#!/usr/bin/env node
// research-meta
// id: research.tarefas.t-331.reproduzir-corrida
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-20
// atualizado_em: 2026-12-20
"use strict";

// T-331 / OP-1096: reproduz, em raiz sintetica, a corrida da faixa de bloqueada de causa viva.
// Uma tarefa T-801 bloqueada por OP-8001 (aberta, causa viva) e mais nada na raiz: o que importa
// e QUANTOS diretores ineditos recebem T-801 (o que a faixa serve a cada um e o que sobra para as
// faixas de baixo). Cinco diretores ineditos, um por vez, cada um com --reservar. Imprime a tarefa
// que cada um recebeu e, no fim, o que muda quando a OP de bloqueio
// muda de estado (fato novo). Uso: node reproduzir-corrida.js
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const RAIZ = path.resolve(__dirname, "..", "..", "..", "..", "..");
const { createTask, transitionTask } = require(path.join(RAIZ, "research", "ferramentas", "tarefas.js"));
const { despertar } = require(path.join(RAIZ, "research", "ferramentas", "despertar.js"));

function op(dir, id, estado) {
  fs.writeFileSync(path.join(dir, `${id}-causa.md`), `---\nid: ${id}\ntipo_documento: investigacao.oportunidade\nestado: ${estado}\n---\n`);
}

async function executar() {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "t331-corrida-"));
  const root = path.join(raiz, "research", "tarefas"), ops = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(ops, { recursive: true });
  op(ops, "OP-8001", "aberta");
  await createTask(root, { id: "T-801", title: "Bloqueada por OP-8001", role: "agente-cientifico", objective: "o", instructions: "i", morte: "m" });
  await transitionTask(root, "T-801", "contexto_pendente");
  await transitionTask(root, "T-801", "montando_contexto", { ator: "montador-801" });
  await transitionTask(root, "T-801", "bloqueada", { ator: "montador-801", reason: "causa viva", oportunidade: "OP-8001", at: "2026-12-01T10:00:00.000Z" });

  const saida = { passos: [] };
  for (const ator of ["diretor-r1", "diretor-r2", "diretor-r3", "diretor-r4"]) {
    const r = await despertar({ root, ator, reservar: true });
    saida.passos.push({ ator, tarefa: r.ordem?.tarefa ?? null, papel: r.ordem?.papel ?? null, recusadas: r.recusadas.filter((x) => x.id === "T-801").map((x) => x.motivo) });
  }
  // Fato novo: a OP de bloqueio muda de estado (aberta -> aceita). Um diretor inedito volta a receber T-801.
  op(ops, "OP-8001", "aceita");
  const r5 = await despertar({ root, ator: "diretor-r5", reservar: true });
  saida.passos.push({ ator: "diretor-r5 (depois de OP-8001 aberta -> aceita)", tarefa: r5.ordem?.tarefa ?? null, papel: r5.ordem?.papel ?? null, recusadas: r5.recusadas.filter((x) => x.id === "T-801").map((x) => x.motivo) });
  saida.tentativas_T801 = fs.readFileSync(path.join(root, "T-801", "tentativas.jsonl"), "utf8").trim().split(/\r?\n/).map((l) => JSON.parse(l));
  fs.rmSync(raiz, { recursive: true, force: true });
  return saida;
}

module.exports = { executar };
if (require.main === module) {
  executar().then((s) => process.stdout.write(`${JSON.stringify(s, null, 2)}\n`)).catch((e) => { console.error(e); process.exitCode = 1; });
}
