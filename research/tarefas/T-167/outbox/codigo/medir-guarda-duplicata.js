#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-167.medir-guarda-duplicata
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-07
// atualizado_em: 2026-09-07
"use strict";

// T-167, PECA 5: a guarda de duplicata de `planejar.triar`, conferida por caminho proprio.
//
// A guarda, verbatim de `research/ferramentas/planejar.js`:
//
//   const jaTem = tarefas.find((t) => new RegExp(`\\b${op.id}\\b`).test(String(t.titulo || "")));
//   if (jaTem) recusas.push(`ja existe tarefa para ${op.id}: ${jaTem.id}`);
//
// e o titulo que ela le vem de `tituloDeTarefa(op.titulo)`, onde `op.titulo` e, em
// `lerOportunidades`:
//
//   titulo: (parsed.body.match(/^#\s+\S+\s+—\s+(.+)$/m) || [])[1] || String(meta.id),
//
// ou seja, o texto DEPOIS do travessao do `# OP-NNN — <titulo>`. O id fica do lado esquerdo do
// travessao e nunca entra. Este script mede a consequencia: para cada oportunidade `em_tarefa`
// de hoje, a guarda dispararia se ela voltasse a ser candidata?
//
// Rodar: `node research/tarefas/T-167/outbox/codigo/medir-guarda-duplicata.js`. Somente-leitura.

const path = require("node:path");
const PROJECT_ROOT = path.resolve(__dirname, "..", "..", "..", "..", "..");
const base = require(path.join(__dirname, "medir-orfas.js"));
const v2 = require(path.join(__dirname, "medir-orfas-v2.js"));
const { tituloDeTarefa } = require(path.join(PROJECT_ROOT, "research", "ferramentas", "tarefas.js"));

function main() {
  const t0 = Date.now();
  const ops = base.lerOportunidades();
  const { mapa: tarefas } = base.lerTarefas();
  const A = base.caminhoA(tarefas);
  const listaTarefas = [...tarefas.values()];

  // A guarda, reimplementada byte a byte a partir do fonte citado acima.
  const guardaDispara = (opId) => listaTarefas.filter((t) => new RegExp(`\\b${opId}\\b`).test(String(t.titulo || "")));

  // O titulo que `planejar.criar` produziria HOJE para cada oportunidade: `tituloDeTarefa` da
  // propria `tarefas.js`, aplicado ao titulo lido do `# OP-NNN — ...`.
  const tituloProduzido = (op) => {
    const bruto = (String(op.corpo).match(/^#\s+\S+\s+—\s+(.+)$/m) || [])[1] || op.id;
    return tituloDeTarefa(bruto);
  };

  const emTarefa = ops.filter((op) => op.estado === "em_tarefa");
  const linhas = emTarefa.map((op) => {
    const vinculo = new Set([
      ...(A.get(op.id) || new Set()),
      ...base.caminhoB(op),
      ...v2.caminhoB2(op),
      // O caminho D saiu na rodada 2 (RC-T-167): produzia vinculo falso. Ver
      // `auditar-caminhos-vinculo.js`. Aqui o vinculo serve para dizer se a guarda apontaria a
      // tarefa CERTA — usar um caminho que inventa vinculo era exatamente o risco errado.
    ]);
    const tarefasReais = [...vinculo].filter((t) => tarefas.has(t)).sort();
    const casadas = guardaDispara(op.id);
    const titulo = tituloProduzido(op);
    return {
      id: op.id,
      titulo_que_planejar_produziria: titulo,
      id_aparece_no_proprio_titulo: new RegExp(`\\b${op.id}\\b`).test(titulo),
      guarda_dispararia: casadas.length > 0,
      tarefas_que_a_guarda_apontaria: casadas.map((t) => t.id),
      tarefa_de_origem_de_verdade: tarefasReais,
      guarda_apontaria_a_tarefa_certa: casadas.some((t) => tarefasReais.includes(t.id)),
    };
  });

  const saida = {
    medido_em: new Date().toISOString(),
    duracao_ms: Date.now() - t0,
    medidor: "research/tarefas/T-167/outbox/codigo/medir-guarda-duplicata.js (agente-2, T-167, peca 5)",
    tarefas_lidas: tarefas.size,
    oportunidades_em_tarefa: emTarefa.length,
    quantas_teriam_o_proprio_id_no_titulo_produzido: linhas.filter((l) => l.id_aparece_no_proprio_titulo).length,
    quantas_a_guarda_barraria: linhas.filter((l) => l.guarda_dispararia).length,
    quantas_a_guarda_barraria_APONTANDO_A_TAREFA_CERTA: linhas.filter((l) => l.guarda_apontaria_a_tarefa_certa).length,
    barradas_por_acidente: linhas.filter((l) => l.guarda_dispararia && !l.guarda_apontaria_a_tarefa_certa)
      .map((l) => ({ id: l.id, apontaria: l.tarefas_que_a_guarda_apontaria, origem_real: l.tarefa_de_origem_de_verdade })),
    conclusao_mecanica: [
      "A guarda so barra quando o id da OP aparece no TITULO de alguma tarefa. `tituloDeTarefa`",
      "recebe o texto depois do travessao do cabecalho da OP, onde o id nunca esta. Logo o",
      "numero que importa e `quantas_teriam_o_proprio_id_no_titulo_produzido`.",
    ].join(" "),
    detalhe: linhas,
  };
  console.log(JSON.stringify(saida, null, 2));
  return 0;
}

if (require.main === module) process.exitCode = main();
module.exports = { main };
