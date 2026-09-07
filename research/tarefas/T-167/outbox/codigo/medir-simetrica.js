#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-167.medir-simetrica
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-07
// atualizado_em: 2026-09-07
"use strict";

// T-167, PECA 3: a varredura SIMETRICA que `OP-651` declarou nao ter feito — quantas das 389
// `encerrada` foram fechadas com a tarefa delas ainda viva.
//
// O resultado principal desta peca nao e o numero de defeitos: e o ALCANCE. Por isso o script
// mede tres coisas separadas, e nao uma:
//
//   1. quantas `encerrada` tem vinculo recuperavel (A, B, B2 ou D);
//   2. entre essas, quantas tem tarefa viva (o defeito simetrico propriamente dito);
//   3. quantas `encerrada` sequer MENCIONAM um `T-NNN` em qualquer lugar do documento ou do
//      log — teto superior do que qualquer caminho de vinculo textual poderia alcancar.
//
// Sem (3) o zero de (2) se leria como "o defeito simetrico nao existe", quando o que ele diz
// e "o instrumento nao alcanca 99% do conjunto".
//
// Rodar: `node research/tarefas/T-167/outbox/codigo/medir-simetrica.js`. Somente-leitura.

const path = require("node:path");
const PROJECT_ROOT = path.resolve(__dirname, "..", "..", "..", "..", "..");
const base = require(path.join(__dirname, "medir-orfas.js"));
const v2 = require(path.join(__dirname, "medir-orfas-v2.js"));
const { TERMINAL, ESTADOS_VIVOS } = require(path.join(PROJECT_ROOT, "research", "ferramentas", "tarefas.js"));

function main() {
  const t0 = Date.now();
  const ops = base.lerOportunidades();
  const { mapa: tarefas } = base.lerTarefas();
  const A = base.caminhoA(tarefas);
  const encerradas = ops.filter((op) => op.estado === "encerrada");

  let comVinculo = 0, comTarefaViva = 0, mencionamAlgumT = 0;
  const detalheVivas = [], detalheVinculo = [];
  const semVinculoMasMencionam = [];

  for (const op of encerradas) {
    const uniao = new Set([
      ...(A.get(op.id) || new Set()),
      ...base.caminhoB(op),
      ...v2.caminhoB2(op),
      // O caminho D saiu na rodada 2 (RC-T-167): produzia vinculo falso. Ver
      // `auditar-caminhos-vinculo.js`. Do lado das `encerrada` ele nao alcancava nada que B2
      // nao alcance, e o 3 de 389 desta peca nao se move sem ele.
    ]);
    const conhecidas = [...uniao].filter((t) => tarefas.has(t)).sort();
    const menciona = /\bT-\d{3,}\b/.test(String(op.corpo)) || /\bT-\d{3,}\b/.test(String(op.log));
    if (menciona) mencionamAlgumT += 1;
    if (!conhecidas.length) { if (menciona) semVinculoMasMencionam.push(op.id); continue; }
    comVinculo += 1;
    const estados = conhecidas.map((t) => ({ id: t, estado: tarefas.get(t).estado_reduzido }));
    detalheVinculo.push(`${op.id} -> ${estados.map((t) => `${t.id}:${t.estado}`).join(",")}`);
    if (estados.some((t) => ESTADOS_VIVOS.has(t.estado))) {
      comTarefaViva += 1;
      detalheVivas.push(`${op.id} -> ${estados.map((t) => `${t.id}:${t.estado}`).join(",")}`);
    }
  }

  const saida = {
    medido_em: new Date().toISOString(),
    duracao_ms: Date.now() - t0,
    medidor: "research/tarefas/T-167/outbox/codigo/medir-simetrica.js (agente-2, T-167, peca 3)",
    terminal_de_tarefas_js: [...TERMINAL].sort(),
    estados_vivos_de_tarefas_js: [...ESTADOS_VIVOS].sort(),
    encerradas_no_acervo: encerradas.length,
    encerradas_com_vinculo_recuperavel: comVinculo,
    encerradas_com_tarefa_viva: comTarefaViva,
    encerradas_que_mencionam_algum_T: mencionamAlgumT,
    detalhe_com_vinculo: detalheVinculo,
    detalhe_com_tarefa_viva: detalheVivas,
    encerradas_sem_vinculo_mas_que_mencionam_T: semVinculoMasMencionam.length,
    limite_declarado: [
      "O defeito simetrico so pode ser medido onde ha vinculo recuperavel. Fora desse conjunto,",
      "o resultado nao e 'nao ha defeito': e 'nao ha instrumento'. O numero que carrega esta peca",
      "e o ALCANCE, e nao a contagem de defeitos.",
    ].join(" "),
  };
  console.log(JSON.stringify(saida, null, 2));
  return 0;
}

if (require.main === module) process.exitCode = main();
module.exports = { main };
