#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-161.outbox.reproducao-freio
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-16
// atualizado_em: 2026-09-16
"use strict";

// Reproducao CONTROLADA do defeito que T-159 mediu e que T-161 instala o conserto para.
// A fila real, no instante desta rodada, nao tem nenhuma pasta presa numa porta batida
// (rodadas-antes.json mediu rodadas_com_reserva_recusada: 0 em 40), entao 40 rodadas sobre a
// fila real nao exercitam o freio nem para o motor vivo nem para o corrigido -- o criterio
// fica vacuamente satisfeito, o que nao prova que o freio funciona quando precisa.
//
// Este script constroi UMA tarefa presa (T-999, PROPOSTAS_PENDENTES, o mesmo cenario de
// Z-010/Z-071 em research/testes/operacao.test.js) numa raiz sintetica isolada, e roda N
// atores ineditos contra ela com --reservar, para os dois motores.
//
// Uso: node reproducao-freio.js --motor vivo|freio --n 12

const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const RAIZ_PROJETO = path.resolve(__dirname, "..", "..", "..", "..", "..");

function flags(argv) {
  const f = {};
  for (let i = 0; i < argv.length; i += 1) {
    if (!argv[i].startsWith("--")) continue;
    f[argv[i].slice(2)] = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[(i += 1)] : "true";
  }
  return f;
}

async function construirFixture(root) {
  const { createTask, transitionTask } = require(path.join(RAIZ_PROJETO, "research", "ferramentas", "tarefas.js"));
  const { sha256 } = require(path.join(RAIZ_PROJETO, "research", "ferramentas", "montar-contexto.js"));
  const id = "T-999";
  await createTask(root, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id, title: "Reproducao do freio", role: "agente-cientifico", objective: "medir", instructions: "medir e entregar" });
  const dir = path.join(root, id), bundle = path.join(dir, "bundle");
  await transitionTask(root, id, "contexto_pendente");
  await transitionTask(root, id, "montando_contexto", { ator: "executor-a" });
  const contexto = "---\nid: b:ctx\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\n---\n\n# Contexto\n";
  fs.writeFileSync(path.join(bundle, "contexto.md"), contexto);
  fs.writeFileSync(path.join(bundle, "manifesto.md"), `---\nid: b:man\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_id: ${id}\n---\n`);
  fs.copyFileSync(path.join(dir, "tarefa.md"), path.join(bundle, "tarefa.md"));
  fs.writeFileSync(path.join(bundle, "prova-contexto.md"), `---\nid: b:prova\ntipo_documento: avaliacao.auditoria\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_sha256: ${sha256(fs.readFileSync(path.join(dir, "tarefa.md")))}\ncontexto_sha256: ${sha256(Buffer.from(contexto))}\n---\n`);
  fs.mkdirSync(path.join(bundle, "outbox"), { recursive: true });
  fs.writeFileSync(path.join(bundle, "outbox", "MANIFESTO.md"), "---\nid: b:out\ntipo_documento: operacao.manifesto_contexto\nestado_documental: ativo\nautoria: Guilherme Farias Lima\n---\n\n# Outbox\n\n- resultado.md\n");
  fs.writeFileSync(path.join(dir, "outbox", "resultado.md"), "resultado");
  await transitionTask(root, id, "contexto_pronto", { ator: "executor-a" });
  const c = await transitionTask(root, id, "reivindicada", { claimTtlMs: 600_000, ator: "executor-a" });
  await transitionTask(root, id, "executando", { claimToken: c.claimLease.token });
  await transitionTask(root, id, "resultado_entregue", { claimToken: c.claimLease.token, ator: "executor-a" });
  // Proposta esquecida, sem `- morte:` valido pra ficar pendente -- o mesmo padrao de Z-010.
  fs.appendFileSync(path.join(dir, "outbox", "propostas.md"),
    ["", "### tarefa: proposta esquecida", "- morte: um criterio qualquer", ""].join("\n"));
  return id;
}

async function main() {
  const f = flags(process.argv.slice(2));
  const n = Number(f.n || 12);
  const motor = f.motor === "freio" ? "freio" : "vivo";
  let modulo = path.join(RAIZ_PROJETO, "research", "ferramentas", "despertar.js");
  let ferramentasTemp = null;
  if (motor === "freio") {
    // `despertar-corrigido.js` usa `require("./tarefas")` etc. -- precisa dos IRMAOS reais de
    // `research/ferramentas/` ao lado dele para carregar. Copia leve (so o diretorio, nao o
    // repo inteiro) que recria essa vizinhanca e sobrescreve so o despertar.js pela correcao.
    ferramentasTemp = fs.mkdtempSync(path.join(os.tmpdir(), "T-161-ferramentas-"));
    fs.cpSync(path.join(RAIZ_PROJETO, "research", "ferramentas"), ferramentasTemp, { recursive: true });
    fs.copyFileSync(path.join(__dirname, "despertar-corrigido.js"), path.join(ferramentasTemp, "despertar.js"));
    modulo = path.join(ferramentasTemp, "despertar.js");
  }
  const { despertar } = require(modulo);

  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "T-161-reproducao-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  const id = await construirFixture(root);

  const linhas = [];
  for (let i = 1; i <= n; i += 1) {
    const ator = `rep-${motor}-${String(i).padStart(3, "0")}`;
    const r = await despertar({ root, ator, reservar: true, ttlMs: 3_600_000 });
    const o = r.ordem;
    linhas.push({
      i, ator,
      tarefa: o ? o.tarefa : null,
      papel: o ? o.papel : null,
      estado: o ? o.estado_atual : null,
      tipo_ordem: o ? (o.tipo_ordem ?? null) : null,
      reserva_recusada: o && o.reserva_recusada ? o.reserva_recusada.codigo : null,
      subator: o ? (o.subator ?? undefined) : undefined,
    });
    // Cada rodada e uma AGENDA nova (ator inedito), entao a lease de rodada de um ator nunca
    // colide com a do proximo -- nao precisa encerrar rodada entre chamadas.
  }
  fs.rmSync(raiz, { recursive: true, force: true });
  if (ferramentasTemp) fs.rmSync(ferramentasTemp, { recursive: true, force: true });

  // Mesma chave e mesma metrica de `medir-rodadas.js`: (tarefa, papel, estado) identicos em
  // sequencia sao a MESMA ordem servida de novo.
  const chave = (l) => `${l.tarefa || "-"} | ${l.papel || "-"} | ${l.estado || "-"}`;
  let maiorCorrida = 0, corrida = 0, anterior = null;
  for (const l of linhas) {
    const k = chave(l);
    corrida = k === anterior ? corrida + 1 : 1;
    anterior = k;
    if (corrida > maiorCorrida) maiorCorrida = corrida;
  }
  const primeiraEscalada = linhas.find((l) => l.tipo_ordem === "escalada_esgotamento");
  const resumo = {
    motor,
    rodadas: linhas.length,
    tarefa_fixture: id,
    maior_corrida_da_mesma_ordem: maiorCorrida,
    rodadas_com_reserva_recusada: linhas.filter((l) => l.reserva_recusada).length,
    primeira_escalada_na_rodada: primeiraEscalada ? primeiraEscalada.i : null,
    papel_na_escalada: primeiraEscalada ? primeiraEscalada.papel : null,
    tipo_ordem_na_escalada: primeiraEscalada ? primeiraEscalada.tipo_ordem : null,
    subator_na_escalada: primeiraEscalada ? primeiraEscalada.subator : undefined,
  };
  process.stdout.write(`${JSON.stringify({ resumo, linhas }, null, 1)}\n`);
}

module.exports = { construirFixture };

if (require.main === module) {
  main().catch((e) => { process.stderr.write(`[REPRODUCAO-FREIO] ${e.stack}\n`); process.exitCode = 1; });
}
