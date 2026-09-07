#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-170.sonda-estado-novo
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-07
// atualizado_em: 2026-09-07
"use strict";

// T-170 — AS DUAS SAIDAS, por experimento e nao por leitura.
//
// O teste de regressao que esta entrega instala (`research/testes/operacao.test.js`, caso
// "DEC-006/T-170") reprova na arvore sem o conserto ja na primeira asercao, que e a de simbolo:
// `STATES` nao tem `sem_desfecho`. Uma asercao de simbolo nao mostra COMPORTAMENTO, e o que o
// contrato pede e a diferenca de comportamento. Esta sonda pula a asercao de simbolo e mede
// direto o que as ferramentas FAZEM com uma oportunidade nesse estado, nas duas arvores.
//
// Rodar contra a arvore de hoje:
//   node research/tarefas/T-170/outbox/codigo/sonda-estado-novo.js
// Rodar contra uma copia pristina de HEAD (extraida com `git archive HEAD research lib test`):
//   node <copia>/research/tarefas/... nao existe la; use --ferramentas <copia>/research/ferramentas
//
// A sonda resolve as ferramentas por `--ferramentas <dir>` justamente para poder ser apontada
// para a arvore SEM o conserto sem que nada seja escrito nela. Tudo o que ela escreve vive em
// `os.tmpdir()`; nenhum arquivo do repositorio e tocado.

const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

function arg(nome, padrao) {
  const i = process.argv.indexOf(`--${nome}`);
  return i === -1 ? padrao : process.argv[i + 1];
}

const FERRAMENTAS = path.resolve(arg("ferramentas", path.resolve(__dirname, "..", "..", "..", "..", "ferramentas")));
const ESTADO = arg("estado", "sem_desfecho");

const { validateResearch } = require(path.join(FERRAMENTAS, "validar.js"));
const { triar } = require(path.join(FERRAMENTAS, "planejar.js"));
const { despertar } = require(path.join(FERRAMENTAS, "despertar.js"));
const { createTask, transitionTask } = require(path.join(FERRAMENTAS, "tarefas.js"));

function temp(prefixo) {
  return fs.mkdtempSync(path.join(os.tmpdir(), `T-170-${prefixo}-`));
}

// (b) O VALIDADOR. Uma oportunidade com o estado novo passa ou nao passa?
function medirValidador() {
  const raiz = temp("validador");
  const dir = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "OP-902-fixture.md"), [
    "---", "id: OP-902", "tipo_documento: investigacao.oportunidade", "estado_documental: ativo",
    "autoria: Guilherme Farias Lima", "tipo: defeito", `estado: ${ESTADO}`, "origem: sonda de T-170",
    "criado_em: 2026-09-07", "atualizado_em: 2026-09-07", "---", "", "# OP-902 — fixture", "",
    "Encaminhada para T-902, que terminou sem resolver isto.", "",
  ].join("\n"));
  const issues = validateResearch(raiz).issues.filter((i) => /OP-902/.test(i));
  fs.rmSync(raiz, { recursive: true, force: true });
  // Duas queixas sao da FIXTURE e nao do estado — a raiz temporaria nao tem `.log.md`
  // companheiro nem `RESERVAS.jsonl`. Elas aparecem identicas nas duas arvores, entao ficam
  // publicadas mas fora do veredito: o que a sonda mede e a queixa sobre o ESTADO.
  const doEstado = issues.filter((i) => /estado de oportunidade invalido|exige nomear a tarefa/.test(i));
  return { issues_sobre_a_op: issues, issues_sobre_o_estado: doEstado, aceita: doEstado.length === 0 };
}

// (c) O DESPERTAR. A tarefa bloqueada por essa OP: o bloqueio caiu, e o que a ordem DIZ?
async function medirDespertar() {
  const raiz = temp("despertar");
  const root = path.join(raiz, "research", "tarefas");
  const ops = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(ops, { recursive: true });
  fs.writeFileSync(path.join(ops, "OP-9021-causa.md"),
    `---\nid: OP-9021\ntipo_documento: investigacao.oportunidade\nestado: ${ESTADO}\n---\n`);
  await createTask(root, {
    id: "T-902", title: "Bloqueada por OP-9021", role: "agente-cientifico",
    objective: "sonda", instructions: "sonda", morte: "sonda",
  });
  await transitionTask(root, "T-902", "contexto_pendente");
  await transitionTask(root, "T-902", "montando_contexto", { ator: "montador-902" });
  await transitionTask(root, "T-902", "bloqueada", {
    ator: "montador-902", reason: "causa medida", oportunidade: "OP-9021", at: "2026-09-07T10:00:00.000Z",
  });
  const r = await despertar({ root, ator: "diretor-902" });
  const porque = r.ordem ? r.ordem.porque : null;
  fs.rmSync(raiz, { recursive: true, force: true });
  return {
    estado_da_oportunidade: r.ordem ? r.ordem.estado_da_oportunidade : null,
    bloqueio_caiu: r.ordem ? r.ordem.bloqueio_caiu : null,
    porque,
    afirma_que_nao_foi_localizada: /nao foi localizada em research\/oportunidades/.test(String(porque)),
    afirma_tarefa_a_caminho: /tem tarefa a caminho ou em curso/.test(String(porque)),
  };
}

// (d) A TRIAGEM. Tem de recusar dos dois lados: e a porta que mantem o laco fechado.
function medirTriagem() {
  const recusas = triar({ id: "OP-902", estado: ESTADO, oportunidade: "enunciado", morte: "criterio", tipo: "defeito" }, []);
  return { recusas, recusada: recusas.some((m) => /nao e candidato/.test(m)) };
}

async function main() {
  const saida = {
    medido_em: new Date().toISOString(),
    ferramentas: FERRAMENTAS.replace(/\\/g, "/"),
    estado_sondado: ESTADO,
    b_validador: medirValidador(),
    c_despertar: await medirDespertar(),
    d_triagem: medirTriagem(),
  };
  console.log(JSON.stringify(saida, null, 2));
  return 0;
}

if (require.main === module) main().then((c) => { process.exitCode = c; }).catch((e) => { console.error(e); process.exitCode = 1; });
module.exports = { main };
