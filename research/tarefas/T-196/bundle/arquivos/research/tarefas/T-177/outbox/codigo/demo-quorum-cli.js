#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-177.demo-quorum-cli
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-09
// atualizado_em: 2026-09-09
//
// T-177 — a demonstracao POR COMANDO das duas pontas do conserto 4, exigida pelo gatilho 3 do
// criterio de morte. Os testes de `research/testes/operacao.test.js` ja prendem as duas pontas
// chamando `transitionTask` como MODULO; este script prende a mesma coisa pela CLI real
// (`node research/ferramentas/tarefas.js transition ...`), que e o que um agente de verdade
// digita. A diferenca importa: se a cobranca vivesse so no caminho de modulo, a CLI fecharia a
// tarefa e o portao nao existiria onde ele precisa existir.
//
// Monta TRES arvores sinteticas em `fs.mkdtempSync`, cada uma com `AGENTS.md` copiado do
// repositorio (a cobranca so olha raiz que E copia do repositorio), e leva cada tarefa ate
// `em_conformidade` pelo modulo — porque o preparo nao e o objeto medido. O ato medido, o
// fechamento em `concluida`, sai pela CLI, com exit code e stderr colados.
//
//   CASO A — a entrega NAO toca arquivo guardado por ancora: espera-se exit=0, tarefa fechada;
//   CASO B — a entrega TOCA `AGENTS.md` e os tres atores sao a MESMA linhagem: espera-se
//            exit!=0 com `QUORUM_N3_INSUFICIENTE`;
//   CASO C — a entrega TOCA `AGENTS.md` e ha TRES linhagens com papel: espera-se exit=0.
//
// C existe para que B nao seja lido como "a cobranca reprova tudo que toca nivel 3": o portao
// tem de deixar passar a entrega que PAGOU o quorum, senao ele nao e portao, e parede.
"use strict";

const assert = require("node:assert");
const crypto = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const REPO = path.resolve(__dirname, "..", "..", "..", "..", "..");
const TAREFAS = path.join(REPO, "research/ferramentas/tarefas.js");
const { createTask, transitionTask } = require(TAREFAS);

const sha256 = (b) => crypto.createHash("sha256").update(b).digest("hex");

function parecer(raiz, alvo) {
  const destino = path.join(raiz, "revisoes");
  fs.mkdirSync(destino, { recursive: true });
  fs.writeFileSync(path.join(destino, "RC-" + alvo + ".md"), "---\nid: RC-" + alvo + "\ntipo_documento: avaliacao.revisao_critica\nestado_documental: ativo\nautoria: Guilherme Farias Lima\nalvo_entidade: " + alvo + "\nseveridade: menor\nestado: aberta\n---\n\n# Parecer\n");
}

async function ateConformidade(root, id, titulo, executor, critico) {
  await createTask(root, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id, title: titulo, role: "agente-cientifico", objective: "medir", instructions: "medir e entregar" });
  const dir = path.join(root, id), bundle = path.join(dir, "bundle");
  await transitionTask(root, id, "contexto_pendente");
  await transitionTask(root, id, "montando_contexto", { ator: executor });
  const contexto = "---\nid: b:ctx\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\n---\n\n# Contexto\n";
  fs.writeFileSync(path.join(bundle, "contexto.md"), contexto);
  fs.writeFileSync(path.join(bundle, "manifesto.md"), "---\nid: b:man\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_id: " + id + "\n---\n");
  fs.copyFileSync(path.join(dir, "tarefa.md"), path.join(bundle, "tarefa.md"));
  fs.writeFileSync(path.join(bundle, "prova-contexto.md"), "---\nid: b:prova\ntipo_documento: avaliacao.auditoria\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_sha256: " + sha256(fs.readFileSync(path.join(dir, "tarefa.md"))) + "\ncontexto_sha256: " + sha256(Buffer.from(contexto)) + "\n---\n");
  fs.mkdirSync(path.join(bundle, "outbox"), { recursive: true });
  fs.writeFileSync(path.join(bundle, "outbox", "MANIFESTO.md"), "---\nid: b:out\ntipo_documento: operacao.manifesto_contexto\nestado_documental: ativo\nautoria: Guilherme Farias Lima\n---\n\n# Outbox\n\n- resultado.md\n");
  fs.writeFileSync(path.join(dir, "outbox", "resultado.md"), "resultado");
  await transitionTask(root, id, "contexto_pronto", { ator: executor });
  const c = await transitionTask(root, id, "reivindicada", { claimTtlMs: 600000, ator: executor });
  await transitionTask(root, id, "executando", { claimToken: c.claimLease.token });
  await transitionTask(root, id, "resultado_entregue", { claimToken: c.claimLease.token, ator: executor });
  await transitionTask(root, id, "em_revisao", { reason: "abre merito", ator: critico });
  parecer(path.join(root, ".."), id);
  await transitionTask(root, id, "em_conformidade", { reason: "fecha merito", ator: critico });
}

// O ato medido: `concluida` pela CLI de producao, nao pelo modulo.
function fecharPelaCLI(root, id, ator) {
  const r = spawnSync(process.execPath, [TAREFAS, "transition", "--root", root, "--id", id, "--status", "concluida", "--reason", "conformidade atestada", "--ator", ator], { encoding: "utf8", windowsHide: true });
  return { exit: r.status, saida: ((r.stdout || "") + (r.stderr || "")).trim() };
}

async function montarCaso(c) {
  const proj = fs.mkdtempSync(path.join(os.tmpdir(), "t177-demo-"));
  const raiz = path.join(proj, "research"), root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  const agents = path.join(proj, "AGENTS.md");
  fs.copyFileSync(path.join(REPO, "AGENTS.md"), agents);
  // Envelhece `AGENTS.md` ANTES do preparo: assim o caso A nao acusa "tocado" so porque a
  // copia acabou de ser feita. O caso que TOCA regrava o mtime depois, deliberadamente.
  const antigo = new Date("2020-01-01T00:00:00Z");
  fs.utimesSync(agents, antigo, antigo);
  await ateConformidade(root, c.id, c.titulo, c.executor, c.critico);
  if (c.tocarAgents) { const agora = new Date(); fs.utimesSync(agents, agora, agora); }
  const r = fecharPelaCLI(root, c.id, c.integrador);
  fs.rmSync(proj, { recursive: true, force: true });
  return r;
}

async function main() {
  const casos = [
    { rotulo: "CASO A — NAO toca arquivo ancorado; tres atores da MESMA linhagem", id: "T-950", titulo: "entrega que nao toca nivel 3", executor: "agente-a", critico: "agente-b", integrador: "agente-c", tocarAgents: false, esperado: "exit=0 (transiciona como sempre transicionou)" },
    { rotulo: "CASO B — TOCA AGENTS.md; tres atores da MESMA linhagem", id: "T-951", titulo: "entrega que toca nivel 3 sem quorum", executor: "agente-a", critico: "agente-b", integrador: "agente-c", tocarAgents: true, esperado: "exit!=0 com QUORUM_N3_INSUFICIENTE" },
    { rotulo: "CASO C — TOCA AGENTS.md; TRES linhagens distintas com papel", id: "T-952", titulo: "entrega de nivel 3 com quorum pago", executor: "agente-1", critico: "auditoria", integrador: "diretor", tocarAgents: true, esperado: "exit=0 (o portao deixa passar quem pagou)" },
  ];
  let falhas = 0;
  for (const c of casos) {
    const r = await montarCaso(c);
    const bloqueou = r.exit !== 0 && /QUORUM_N3_INSUFICIENTE/.test(r.saida);
    const querBloquear = c.esperado.startsWith("exit!=0");
    const ok = querBloquear ? bloqueou : r.exit === 0;
    if (!ok) falhas += 1;
    console.log("\n[" + c.rotulo + "]");
    console.log("  comando: node research/ferramentas/tarefas.js transition --root <tmp>/research/tarefas --id " + c.id + " --status concluida --reason \"conformidade atestada\" --ator " + c.integrador);
    console.log("  atores : executor=" + c.executor + " critico=" + c.critico + " integrador=" + c.integrador);
    console.log("  esperado: " + c.esperado);
    console.log("  exit=" + r.exit);
    console.log(r.saida.split("\n").map((l) => "  | " + l).join("\n") || "  | (sem saida)");
    console.log("  VEREDITO: " + (ok ? "COMO ESPERADO" : "DIVERGIU DO ESPERADO"));
  }
  console.log("\n[RESUMO] 3 casos, " + falhas + " divergencia(s). A cobranca e ESTREITA (A passa), MORDE (B reprova) e NAO E PAREDE (C passa).");
  assert.equal(falhas, 0, "algum caso divergiu do esperado");
}

if (require.main === module) main().catch((e) => { console.error(e); process.exitCode = 1; });

module.exports = { parecer, ateConformidade, fecharPelaCLI, montarCaso, main };
