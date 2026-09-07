#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-159.outbox.recontar-degraus
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-07
// atualizado_em: 2026-09-07
"use strict";

// RECONTAGEM DOS ARTEFATOS JA PUBLICADOS DE T-159 — volta 2.
//
// Este arquivo existe por causa do item 2 do criterio de morte reescopado: numero publicado nao
// se corrige na prosa, corrige-se republicando o artefato E o comando que o produz. Ele e o
// comando.
//
// O QUE ELE NAO FAZ, e isso e contrato: ele NAO roda `despertar` nenhuma vez, nao copia fila,
// nao escreve em ledger nenhum e nao aceita `--root`. Ele le as `linhas` que ja estao gravadas
// em `outbox/tabelas/*.json` e reaplica sobre elas as mesmas funcoes exportadas por
// `medir-rodadas.js` (`abaixoDaFaixaDeExecucao`, `chaveDaOrdem`). Recontar dado congelado nao e
// medicao nova; re-rodar o gerador seria — e seria pior que o defeito, porque as raizes de
// scratchpad das corridas originais nao existem mais e uma corrida nova produziria OUTRO dataset
// com os mesmos nomes de arquivo, quebrando os `sha256` que os dois pareceres conferiram.
//
// Uso:
//   node research/tarefas/T-159/outbox/codigo/recontar-degraus.js
//   node research/tarefas/T-159/outbox/codigo/recontar-degraus.js rodadas-V2.json

const fs = require("node:fs");
const path = require("node:path");

const { abaixoDaFaixaDeExecucao, chaveDaOrdem } = require("./medir-rodadas.js");

const TABELAS = path.join(__dirname, "..", "tabelas");
const PADRAO = ["rodadas-V1.json", "rodadas-V1b.json", "rodadas-V2.json", "rodadas-V2b.json", "rodadas-V5.json"];

// Os campos de `resumo` que sao funcao PURA de `linhas`. `segundos_parede`,
// `segundos_por_rodada`, `motor` e `root` nao sao: eles descrevem a corrida, nao as linhas, e
// por isso nao entram na conferencia.
function derivarDeLinhas(linhas) {
  const contagem = new Map();
  for (const l of linhas) contagem.set(chaveDaOrdem(l), (contagem.get(chaveDaOrdem(l)) || 0) + 1);
  let maiorCorrida = 0, corrida = 0, anterior = null;
  for (const l of linhas) {
    const k = chaveDaOrdem(l);
    corrida = k === anterior ? corrida + 1 : 1;
    anterior = k;
    if (corrida > maiorCorrida) maiorCorrida = corrida;
  }
  return {
    rodadas: linhas.length,
    ordens_distintas: contagem.size,
    maior_corrida_da_mesma_ordem: maiorCorrida,
    rodadas_com_degrau_abaixo_da_execucao: linhas.filter(abaixoDaFaixaDeExecucao).length,
    rodadas_sem_ordem: linhas.filter((l) => !l.papel && !l.erro).length,
    rodadas_que_alcancaram_lab: linhas.filter((l) => l.lab).length,
    rodadas_com_reserva_recusada: linhas.filter((l) => l.reserva_recusada).length,
  };
}

// As tres grandezas de pasta que `RC-T-159` achado 2 e achado 5 pedem, e que o `resumo`
// original nao publica. A distincao que faz os numeros 25 / 27 / 39 nao coincidirem:
//
// - SERVIDA: a pasta apareceu numa ordem;
// - TRANSICIONOU: a ordem tinha `proximo` E a reserva NAO foi recusada. Linha com `proximo`
//   nao-nulo e `reserva_recusada` preenchido nao moveu nada — e o caso de T-127 em V2;
// - par (tarefa|papel|estado): a chave que `ordens_distintas` conta. Como `estado` e o estado
//   DEPOIS da transicao, uma mesma pasta entra duas vezes quando e servida em dois estados.
function derivarPastas(linhas) {
  const comTarefa = linhas.filter((l) => l.tarefa);
  const transicoes = comTarefa.filter((l) => l.proximo && !l.reserva_recusada);
  const ultimoEstado = new Map();
  for (const l of comTarefa) ultimoEstado.set(l.tarefa, l.estado);
  const censo = {};
  for (const [, estado] of ultimoEstado) censo[estado] = (censo[estado] || 0) + 1;
  return {
    pastas_distintas_servidas: new Set(comTarefa.map((l) => l.tarefa)).size,
    pastas_distintas_que_transicionaram: new Set(transicoes.map((l) => l.tarefa)).size,
    rodadas_de_transicao_efetivada: transicoes.length,
    pares_tarefa_papel_estado_distintos: new Set(comTarefa.map((l) => `${l.tarefa}|${l.papel}|${l.estado}`)).size,
    estado_final_das_pastas_tocadas: censo,
  };
}

function recontar(nome, tabelas = TABELAS) {
  const arquivo = path.join(tabelas, nome);
  const dados = JSON.parse(fs.readFileSync(arquivo, "utf8"));
  const derivado = derivarDeLinhas(dados.linhas);
  const divergencias = Object.entries(derivado)
    .filter(([campo, valor]) => dados.resumo[campo] !== undefined && dados.resumo[campo] !== valor)
    .map(([campo, valor]) => ({ campo, publicado: dados.resumo[campo], recontado: valor }));
  return {
    arquivo: nome,
    root_da_corrida_original: dados.resumo.root,
    motor: dados.resumo.motor,
    derivado_das_linhas: derivado,
    pastas: derivarPastas(dados.linhas),
    divergencias_contra_o_resumo_publicado: divergencias,
  };
}

function main(argv = process.argv.slice(2)) {
  const alvos = argv.length ? argv : PADRAO;
  const saida = alvos.map((nome) => recontar(nome));
  process.stdout.write(`${JSON.stringify(saida, null, 1)}\n`);
  return saida;
}

module.exports = { derivarDeLinhas, derivarPastas, main, recontar, TABELAS };

if (require.main === module) {
  try { main(); } catch (e) { process.stderr.write(`[RECONTAR-DEGRAUS] ${e.stack}\n`); process.exitCode = 1; }
}
