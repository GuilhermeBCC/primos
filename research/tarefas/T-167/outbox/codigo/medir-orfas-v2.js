#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-167.medir-orfas-v2
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-07
// atualizado_em: 2026-09-07
"use strict";

// T-167, PECA 4: o terceiro caminho de vinculo, achado por LEITURA dos nove documentos
// `sem_vinculo` congelados no bundle, e nao por adivinhacao.
//
// O que a leitura mostrou, e que nenhum dos dois caminhos do gerador de OP-651 alcanca:
//
//   `OP-003` linha 61: "Encaminhada para **`T-012`**"      (grifo em NEGRITO antes da crase)
//   `OP-105`         : "Tarefa derivada: `T-052`"           (OUTRA redacao do mesmo carimbo)
//
// O caminho B do gerador (`/[Ee]ncaminhada para\s*`?(T-\d{3,})`?/`) NAO casa nenhum dos dois:
// o `\s*` seguido de crase opcional nao tolera os dois asteriscos do negrito, e a redacao
// "Tarefa derivada:" nao existe no padrao. Logo as nove `sem_vinculo` nao sao "anteriores a
// convencao": elas SEGUEM a convencao, escrita a mao com grifo, e o instrumento e que nao as
// enxerga. Este script mede quanto o alcance muda quando o instrumento tolera o grifo.
//
//   B2 = carimbo na `## Decisao` da OP, tolerante a **negrito**, `crase` e a redacao
//        "Tarefa derivada:".
//
// ---------------------------------------------------------------------------------------
// RODADA 2, CONSERTO DE `RC-T-167`: O CAMINHO D FOI RETIRADO DESTE INSTRUMENTO.
//
// A rodada 1 propunha tambem um caminho `D` — "linha da tabela `## Entradas` do `.log.md` que
// menciona `em_tarefa` e nomeia um `T-NNN`". `agente-1` refutou-o com a tabela desta propria
// entrega e `agente-3` confirmou: D aceita MENCAO como se fosse ORIGEM, e por isso
// acrescentou `T-159` a `OP-651`, cuja tarefa derivada e `T-167`. `T-159` aparece na linha 1
// do historico de `OP-651` por acidente — como origem do REGISTRO, e ao lado da palavra
// `em_tarefa` que descreve OUTRA oportunidade. E o mesmo modo de falha do caminho C, que esta
// tarefa ja havia descartado por conta propria.
//
// D nao recuperou nenhum vinculo que B2 nao recuperasse. Saldo medido: 0 vinculo verdadeiro,
// 1 falso. A regra de D nao foi apagada: ela esta reproduzida, isolada e fora de qualquer
// vinculo, em `auditar-caminhos-vinculo.js`, que publica esse saldo por comando.
//
// Consequencia para os numeros: NENHUMA. Os 25 orfas, o alcance 29/29 e o `sem_vinculo: 0`
// saem inteiros de B2 — `so_por_D` ja era vazio nas nove recuperadas da rodada 1.
// ---------------------------------------------------------------------------------------
//
// Rodar: `node research/tarefas/T-167/outbox/codigo/medir-orfas-v2.js`
// Somente-leitura.

const path = require("node:path");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..", "..", "..", "..");
const base = require(path.join(__dirname, "medir-orfas.js"));
const { TERMINAL, ESTADOS_VIVOS } = require(path.join(PROJECT_ROOT, "research", "ferramentas", "tarefas.js"));

// B2: mesma secao, mesmo ato, tolerante ao grifo e a segunda redacao.
const RE_B2 = /(?:[Ee]ncaminhad[ao]s? para|[Tt]arefas? derivadas?:?)\s*[*_`\s]{0,6}(T-\d{3,})/g;
function caminhoB2(op) {
  const alvos = new Set();
  for (const m of String(op.corpo).matchAll(new RegExp(RE_B2.source, "g"))) alvos.add(m[1]);
  for (const m of String(op.log).matchAll(new RegExp(RE_B2.source, "g"))) alvos.add(m[1]);
  return alvos;
}

// O instrumento inteiro, num lugar so, para que o auditor de `auditar-caminhos-vinculo.js`
// chame exatamente o mesmo codigo em vez de reimplementa-lo.
function medirVinculo({ ops, tarefas, A }) {
  const linhas = [];
  for (const op of ops) {
    if (op.estado !== "em_tarefa" && op.estado !== "encerrada") continue;
    const a = A.get(op.id) || new Set();
    const b = base.caminhoB(op);
    const b2 = caminhoB2(op);
    const uniaoAB = new Set([...a, ...b]);
    const uniaoTudo = new Set([...a, ...b, ...b2]);
    const conhecidasAB = [...uniaoAB].filter((t) => tarefas.has(t)).sort();
    const conhecidasTudo = [...uniaoTudo].filter((t) => tarefas.has(t)).sort();
    linhas.push({
      id: op.id,
      estado: op.estado,
      criado_em: op.criado_em,
      alcancada_por_AB: conhecidasAB.length > 0,
      ganho_de_B2: conhecidasTudo.length > 0 && conhecidasAB.length === 0,
      tarefas: conhecidasTudo.map((t) => ({ id: t, estado: tarefas.get(t).estado_reduzido })),
      so_por_B2: [...b2].filter((t) => !a.has(t) && !b.has(t)).sort(),
    });
  }

  const emTarefa = linhas.filter((l) => l.estado === "em_tarefa");
  const encerradas = linhas.filter((l) => l.estado === "encerrada");
  const classifica = (conj) => {
    const orfas = [], vivas = [], sem = [];
    for (const l of conj) {
      if (!l.tarefas.length) { sem.push(l); continue; }
      (l.tarefas.every((t) => TERMINAL.has(t.estado)) ? orfas : vivas).push(l);
    }
    return { orfas, vivas, sem };
  };
  const antes = classifica(emTarefa.map((l) => ({ ...l, tarefas: l.alcancada_por_AB ? l.tarefas.filter(Boolean) : [] })));
  const depois = classifica(emTarefa);

  const encerradasAlcancadas = encerradas.filter((l) => l.tarefas.length);
  const encerradasComTarefaViva = encerradasAlcancadas.filter((l) => l.tarefas.some((t) => ESTADOS_VIVOS.has(t.estado)));

  return {
    caminhos: {
      A: "linha `Oportunidade de origem: ... (OP-NNN)` no corpo da tarefa (planejar.js:342)",
      B: "carimbo `Encaminhada para T-NNN` SEM grifo, como o gerador de OP-651 o le",
      B2: "o MESMO carimbo tolerando **negrito**, `crase` e a redacao 'Tarefa derivada:'",
      D_RETIRADO: "descartado por RC-T-167 (mencao != origem); auditado em auditar-caminhos-vinculo.js",
    },
    em_tarefa: {
      total: emTarefa.length,
      alcance_A_ou_B: emTarefa.filter((l) => l.alcancada_por_AB).length,
      alcance_com_B2: emTarefa.filter((l) => l.tarefas.length).length,
      recuperadas_por_B2: emTarefa.filter((l) => l.ganho_de_B2).length,
      orfas_antes: antes.orfas.length,
      orfas_depois: depois.orfas.length,
      vivas_depois: depois.vivas.length,
      sem_vinculo_depois: depois.sem.length,
    },
    orfas_depois: depois.orfas.map((l) => `${l.id} -> ${l.tarefas.map((t) => `${t.id}:${t.estado}`).join(",")}`),
    vivas_depois: depois.vivas.map((l) => `${l.id} -> ${l.tarefas.map((t) => `${t.id}:${t.estado}`).join(",")}`),
    sem_vinculo_depois: depois.sem.map((l) => l.id),
    recuperadas: emTarefa.filter((l) => l.ganho_de_B2).map((l) => ({ id: l.id, so_por_B2: l.so_por_B2, tarefas: l.tarefas })),
    criado_em_das_orfas: depois.orfas.map((l) => `${l.id} ${l.criado_em}`),
    peca_3_simetrica_com_B2: {
      encerradas_no_acervo: encerradas.length,
      encerradas_alcancadas: encerradasAlcancadas.length,
      encerradas_com_tarefa_viva: encerradasComTarefaViva.length,
      detalhe: encerradasComTarefaViva.map((l) => `${l.id} -> ${l.tarefas.map((t) => `${t.id}:${t.estado}`).join(",")}`),
    },
  };
}

function main() {
  const t0 = Date.now();
  const ops = base.lerOportunidades();
  const { mapa: tarefas } = base.lerTarefas();
  const A = base.caminhoA(tarefas);
  const medido = medirVinculo({ ops, tarefas, A });
  const saida = Object.assign({
    medido_em: new Date().toISOString(),
    duracao_ms: Date.now() - t0,
    medidor: "research/tarefas/T-167/outbox/codigo/medir-orfas-v2.js (agente-2, T-167, peca 4, rodada 2 sem o caminho D)",
  }, medido);
  console.log(JSON.stringify(saida, null, 2));
  return 0;
}

if (require.main === module) process.exitCode = main();
module.exports = { main, caminhoB2, medirVinculo, RE_B2 };
