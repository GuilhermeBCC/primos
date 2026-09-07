#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-167.sonda-transicao-terminal
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-07
// atualizado_em: 2026-09-07
"use strict";

// T-167, CRITERIO DE MORTE 2, refutadores (a) e (b), por EXPERIMENTO e nao por leitura.
//
// O grep tem falso negativo conhecido aqui: `planejar.marcarEmTarefa` escreve num documento de
// oportunidade sem que a string "oportunidades" apareca perto da chamada de escrita (o caminho
// vem de `op.caminho`). Logo "nenhum grep achou" nao prova "nada escreve". O que prova e rodar
// a transicao terminal de verdade e comparar os BYTES do documento da oportunidade antes e
// depois.
//
// Montagem: uma raiz TEMPORARIA fora do repositorio (`os.tmpdir()`), com
// `<tmp>/research/tarefas` e `<tmp>/research/oportunidades` — o mesmo par de diretorios que
// `tarefas.js` resolve por `path.dirname(raizAbsoluta(root))`. Nada e escrito no repositorio.
//
// Predicoes pre-registradas (secao 0 de outbox/resultado.md):
//   (a) se existe escrita automatica, o sha256 do documento da OP muda depois da transicao;
//   (b) se existe portao, a transicao terminal e RECUSADA enquanto a OP estiver `em_tarefa`.
//
// Rodar: `node research/tarefas/T-167/outbox/codigo/sonda-transicao-terminal.js`

const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const crypto = require("node:crypto");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..", "..", "..", "..");
const { createTask, transitionTask } = require(path.join(PROJECT_ROOT, "research", "ferramentas", "tarefas.js"));

const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");

async function main() {
  const t0 = Date.now();
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "T-167-sonda-"));
  const raizTarefas = path.join(tmp, "research", "tarefas");
  const raizOps = path.join(tmp, "research", "oportunidades");
  fs.mkdirSync(raizTarefas, { recursive: true });
  fs.mkdirSync(raizOps, { recursive: true });

  const arquivoOp = path.join(raizOps, "OP-900-sonda.md");
  const corpoOp = [
    "---",
    "id: OP-900",
    "tipo_documento: investigacao.oportunidade",
    "estado_documental: ativo",
    "autoria: Guilherme Farias Lima",
    "tipo: defeito",
    "estado: em_tarefa",
    "origem: sonda de T-167",
    "criado_em: 2026-09-07",
    "atualizado_em: 2026-09-07",
    "---",
    "",
    "# OP-900 — sonda de transicao terminal",
    "",
    "## Decisao",
    "",
    "**Aceita pelo planejador em 2026-09-07.** Encaminhada para `T-900`.",
    "",
  ].join("\n");
  fs.writeFileSync(arquivoOp, corpoOp, "utf8");
  const antes = sha(fs.readFileSync(arquivoOp));

  const criada = await createTask(raizTarefas, {
    title: "sonda de transicao terminal para T-167",
    role: "agente-cientifico",
    objective: "sonda: medir se a transicao terminal escreve o estado da oportunidade de origem",
    instructions: "Oportunidade de origem: research/oportunidades/OP-900-sonda.md (OP-900).",
    authorship: "Guilherme Farias Lima",
    classe: "plataforma",
    morte: "sonda; falha se a transicao terminal escrever no documento da oportunidade de origem",
  });
  const idTarefa = criada.state?.id || criada.id;

  // A aresta `criada -> cancelada` existe (`NEXT.criada.add("cancelada")`) e `cancelada` esta
  // em TERMINAL. E o unico terminal alcancavel sem montar bundle, e serve para as duas
  // perguntas: escrita automatica e portao.
  let recusa = null, transicionou = false;
  try {
    await transitionTask(raizTarefas, idTarefa, "cancelada", {
      ator: "agente-2",
      reason: "sonda de T-167: transicao terminal com a oportunidade de origem ainda em_tarefa",
    });
    transicionou = true;
  } catch (erro) {
    recusa = { codigo: String(erro.code || "ERRO"), mensagem: String(erro.message || "") };
  }

  const depois = sha(fs.readFileSync(arquivoOp));
  const estadoDepois = (fs.readFileSync(arquivoOp, "utf8").match(/^estado:\s*(.+)$/m) || [])[1] || null;
  const estadoTarefa = (fs.readFileSync(path.join(raizTarefas, idTarefa, "tarefa.md"), "utf8").match(/^estado_operacional:\s*(.+)$/m) || [])[1] || null;

  const saida = {
    medido_em: new Date().toISOString(),
    duracao_ms: Date.now() - t0,
    medidor: "research/tarefas/T-167/outbox/codigo/sonda-transicao-terminal.js (agente-2, T-167)",
    raiz_temporaria: "os.tmpdir(); NENHUMA escrita no repositorio",
    tarefa_criada: idTarefa,
    aresta_testada: "criada -> cancelada (terminal, NEXT.criada.add('cancelada'))",
    refutador_b_portao: {
      transicao_terminal_aceita: transicionou,
      recusa: recusa,
      veredito: transicionou
        ? "NAO ha portao: a transicao terminal foi aceita com a oportunidade de origem em em_tarefa"
        : "HA recusa; leia o codigo do erro antes de concluir que e por causa da oportunidade",
      estado_final_da_tarefa: estadoTarefa,
    },
    refutador_a_escrita_automatica: {
      sha256_da_op_antes: antes,
      sha256_da_op_depois: depois,
      documento_mudou: antes !== depois,
      estado_da_op_depois: estadoDepois,
      veredito: antes === depois
        ? "NAO ha escrita automatica: os bytes do documento da oportunidade de origem sao identicos depois da transicao terminal"
        : "HOUVE escrita; comparar o diff antes de concluir",
    },
    limite_declarado: [
      "A sonda cobre a aresta `criada -> cancelada`. As outras duas terminais (`concluida`,",
      "`falhou`) nao foram sondadas aqui porque exigem bundle e lease; para elas a evidencia e",
      "OBSERVACIONAL e vem do proprio acervo: 25 oportunidades `em_tarefa` cuja tarefa ja chegou",
      "a `concluida` (24) ou `falhou` (1) e que continuam `em_tarefa` — medido por",
      "outbox/codigo/medir-orfas-v2.js.",
    ].join(" "),
  };
  console.log(JSON.stringify(saida, null, 2));
  fs.rmSync(tmp, { recursive: true, force: true });
  return 0;
}

if (require.main === module) main().then((c) => { process.exitCode = c; }).catch((e) => { console.error(e); process.exitCode = 1; });
module.exports = { main };
