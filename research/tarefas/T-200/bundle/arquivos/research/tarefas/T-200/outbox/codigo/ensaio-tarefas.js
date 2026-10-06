#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-200.outbox.codigo.ensaio-tarefas
// tipo_documento: evidencia.codigo
// estado_documental: final
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico
// criado_em: 2026-09-24
// atualizado_em: 2026-09-24
//
// Compara o modulo congelado com a copia corrigida sem instalar codigo no repositorio.
"use strict";
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const Module = require("node:module");
const crypto = require("node:crypto");

const project = path.resolve(__dirname, "../../../../..");
const liveFile = path.join(project, "research/ferramentas/tarefas.js");
const frozenFile = path.join(project, "research/tarefas/T-200/bundle/arquivos/research/ferramentas/tarefas.js");
const fixedFile = path.join(__dirname, "tarefas.js");

function load(file) {
  const mod = new Module(liveFile, module);
  mod.filename = liveFile;
  mod.paths = Module._nodeModulePaths(path.dirname(liveFile));
  mod._compile(fs.readFileSync(file, "utf8") + "\nmodule.exports.__exigirSeparacao = exigirSeparacao;\n", liveFile);
  return mod.exports;
}
function code(error) { return error?.code || String(error); }
async function probe(api) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "t200-"));
  try {
    const root = path.join(tmp, "research", "tarefas");
    await api.createTask(root, { id: "T-900", title: "Ensaio", role: "agente-cientifico", objective: "Testar as portas", instructions: "Ensaio isolado", classe: "plataforma", morte: "Falha se qualquer porta aceitar transicao indevida." });
    await api.transitionTask(root, "T-900", "contexto_pendente", { reason: "Ensaio." });
    const semAtor = await api.transitionTask(root, "T-900", "bloqueada", { oportunidade: "OP-999", dryRun: true }).then(() => "ok", code);
    const comAtor = await api.transitionTask(root, "T-900", "bloqueada", { oportunidade: "OP-999", ator: "juiz", dryRun: true }).then(() => "ok", code);
    await api.createTask(root, { id: "T-901", title: "Ensaio cancelamento", role: "agente-cientifico", objective: "Testar cancelamento", instructions: "Ensaio isolado", classe: "plataforma", morte: "Falha se cancelamento sem ator for aceito." });
    const cancelada = await api.transitionTask(root, "T-901", "cancelada", { reason: "Cancelar ensaio.", dryRun: true }).then(() => "ok", code);
    // Monta a fixture minima usada pela propria suite operacional para alcancar em_revisao.
    const id = "T-902", ator = "executor";
    await api.createTask(root, { id, title: "Ensaio de merito", role: "agente-cientifico", objective: "Testar falhou", instructions: "Ensaio isolado", classe: "plataforma", morte: "Falha se o juiz fechar sozinho." });
    const dir = path.join(root, id), bundle = path.join(dir, "bundle");
    await api.transitionTask(root, id, "contexto_pendente");
    await api.transitionTask(root, id, "montando_contexto", { ator });
    const contexto = "---\nid: b:ctx\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\n---\n\n# Contexto\n";
    fs.writeFileSync(path.join(bundle, "contexto.md"), contexto);
    fs.writeFileSync(path.join(bundle, "manifesto.md"), `---\nid: b:man\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_id: ${id}\n---\n`);
    fs.copyFileSync(path.join(dir, "tarefa.md"), path.join(bundle, "tarefa.md"));
    const sha = b => crypto.createHash("sha256").update(b).digest("hex");
    fs.writeFileSync(path.join(bundle, "prova-contexto.md"), `---\nid: b:prova\ntipo_documento: avaliacao.auditoria\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_sha256: ${sha(fs.readFileSync(path.join(dir, "tarefa.md")))}\ncontexto_sha256: ${sha(Buffer.from(contexto))}\n---\n`);
    fs.mkdirSync(path.join(bundle, "outbox"));
    fs.writeFileSync(path.join(bundle, "outbox", "MANIFESTO.md"), "---\nid: b:out\ntipo_documento: operacao.manifesto_contexto\nestado_documental: ativo\nautoria: Guilherme Farias Lima\n---\n\n# Outbox\n\n- resultado.md\n");
    fs.writeFileSync(path.join(dir, "outbox", "resultado.md"), "resultado");
    await api.transitionTask(root, id, "contexto_pronto", { ator });
    const claim = await api.transitionTask(root, id, "reivindicada", { ator, claimTtlMs: 600000 });
    await api.transitionTask(root, id, "executando", { claimToken: claim.claimLease.token });
    await api.transitionTask(root, id, "resultado_entregue", { claimToken: claim.claimLease.token, ator });
    await api.transitionTask(root, id, "em_revisao", { ator: "juiz", reason: "Abrir revisao." });
    const falhouDryRun = await api.transitionTask(root, id, "falhou", { ator: "juiz", reason: "Reprovado pelo criterio.", porCriterioDeMorte: true, dryRun: true }).then(() => "ok", code);
    // A separacao usa os mesmos eventos do ledger; o alvo e esta guarda, nao outra porta.
    const events = [
      { type: "tarefa.transicao", payload: { estado_anterior: "executando", estado_destino: "resultado_entregue", ator: "executor" } },
      { type: "tarefa.transicao", payload: { estado_anterior: "resultado_entregue", estado_destino: "em_revisao", ator: "juiz" } }
    ];
    const falhouJuiz = (() => { try { api.__exigirSeparacao(events, "falhou", "juiz", "em_revisao"); return "ok"; } catch (e) { return code(e); } })();
    const falhouTerceiro = (() => { try { api.__exigirSeparacao(events, "falhou", "integrador", "em_revisao"); return "ok"; } catch (e) { return code(e); } })();
    const bloqueioJuiz = (() => { try { api.__exigirSeparacao(events, "bloqueada", "juiz", "em_revisao"); return "ok"; } catch (e) { return code(e); } })();
    return { semAtor, comAtor, cancelada, falhouDryRun, falhouJuiz, falhouTerceiro, bloqueioJuiz };
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
}
async function main() {
  const original = await probe(load(frozenFile));
  const corrigida = await probe(load(fixedFile));
  const expected = {
    original: { semAtor: "ok", comAtor: "ok", cancelada: "ok", falhouDryRun: "ok", falhouJuiz: "ok", falhouTerceiro: "ok", bloqueioJuiz: "ok" },
    corrigida: { semAtor: "ATOR_OBRIGATORIO", comAtor: "ok", cancelada: "ATOR_OBRIGATORIO", falhouDryRun: "QUORUM_INSUFICIENTE", falhouJuiz: "QUORUM_INSUFICIENTE", falhouTerceiro: "ok", bloqueioJuiz: "ok" }
  };
  const observed = { original, corrigida };
  const ok = JSON.stringify(observed) === JSON.stringify(expected);
  const sha = file => crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
  console.log(JSON.stringify({ original_sha256: sha(frozenFile), corrigida_sha256: sha(fixedFile), ...observed, esperado: expected, passou: ok }, null, 2));
  if (!ok) process.exitCode = 1;
}
module.exports = { main, probe };
if (require.main === module) main().catch(e => { console.error(e); process.exitCode = 1; });
