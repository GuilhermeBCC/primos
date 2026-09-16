#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-161.outbox.medir-rodadas
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-06
// atualizado_em: 2026-09-16
// Copia de research/tarefas/T-159/outbox/codigo/medir-rodadas.js (congelada no bundle desta
// tarefa, sha256 publicado em manifesto-montagem.md), com UMA troca: `--motor freio` carrega
// `despertar-corrigido.js` (a versao corrigida de T-161) em vez do prototipo de T-159.
"use strict";

// GERADOR DA MEDICAO DE T-159. Ele existe porque `OP-626` declarou, como defeito da propria
// oportunidade, que o gerador do numero central ("39 de 40") ficou no scratchpad e nao no
// repositorio — "reproduzivel em principio e nao em ato". Este arquivo fecha essa lacuna.
//
// O que ele faz: roda N rodadas de `despertar` com ATOR INEDITO em cada uma, sobre uma raiz
// de tarefas dada (sempre uma COPIA — ele escreve no ledger da raiz que recebe), e imprime o
// que foi servido em cada rodada mais o resumo que o criterio de morte pede.
//
// AVISO DE ESCOPO, e ele e a leitura correta do numero: 40 atores ineditos que recebem ordem
// e nao fazem nada NAO sao 40 agentes reais. O que a corrida mede e uma propriedade do
// SELETOR — dado que ninguem age, a mesma ordem volta? —, nao uma previsao de quantas rodadas
// reais se perderiam. Um agente de verdade que recebesse a ordem de `resultado_entregue` com
// `reserva_recusada: PROPOSTAS_PENDENTES` poderia rodar `propor.js confirmar` e destravar a
// fila na primeira rodada. O defeito medido e que o fluxo nao APRENDE com a recusa: ele nao
// grava nada no ledger e serve a mesma ordem de novo, indefinidamente, para todo mundo.
//
// Uso:
//   node medir-rodadas.js --root <raiz de tarefas, absoluta> --n 40 --prefixo r1 \
//     [--motor vivo|freio] [--saida <arquivo.json>]
//
//   --motor vivo  (padrao) usa research/ferramentas/despertar.js
//   --motor freio usa o prototipo despertar-com-freio.js, ao lado deste arquivo

const fs = require("node:fs");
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

// A chave de agrupamento e a tripla que a ordem entrega ao agente: QUAL pasta, em QUE papel,
// em QUE estado. Duas rodadas com a mesma tripla sao a mesma ordem, ainda que o texto do
// `porque` mude.
function chaveDaOrdem(linha) {
  if (linha.erro) return `ERRO: ${linha.erro}`;
  if (!linha.tarefa && !linha.lab) return `${linha.papel || "(sem ordem)"} | ${linha.titulo || ""}`;
  return `${linha.tarefa || linha.lab} | ${linha.papel} | ${linha.estado}`;
}

// "Degrau abaixo da faixa de execucao" e a grandeza do item 3 do criterio de morte de T-159,
// e ela e definida pelo ESTADO servido, nunca pelo papel. O campo `papel` da ordem vem de
// `t.papel` nas faixas de execucao, entao uma tarefa cujo papel EXECUTOR e `diretor` (T-147,
// por exemplo) sai com `papel: "diretor"` estando em `contexto_pendente` — bem dentro da
// faixa de execucao. Contar por papel superestima; a primeira versao deste arquivo fazia isso
// e marcava 2 falsos positivos em 40.
//
// Os degraus que a selecao so alcanca DEPOIS do laco de PRIORIDADE sao: bloqueada com causa
// viva (degrau 13), falha nao absorvida (estado `falhou`), lab parado, curadoria de
// oportunidade marcada para lab, planejamento, e reavaliacao condicional. Todos, sem excecao,
// ou servem um estado que nao esta na escada (`bloqueada`, `falhou`) ou nao servem tarefa
// nenhuma (`estado_atual: null`). A escalada por esgotamento e o unico caso que serve um
// estado da escada de fora dela, e se declara por `tipo_ordem`.
const ESTADOS_DA_ESCADA = new Set([
  "devolvida", "resultado_entregue", "em_conformidade", "em_revisao",
  "executando", "reivindicada", "contexto_pronto", "montando_contexto",
  "contexto_pendente", "criada",
]);
function abaixoDaFaixaDeExecucao(l) {
  if (!l.papel || l.erro) return false;
  if (l.tipo_ordem === "escalada_esgotamento") return true;
  if (l.lab) return true;
  return !ESTADOS_DA_ESCADA.has(l.estado);
}

async function main() {
  const f = flags(process.argv.slice(2));
  const root = f.root;
  const n = Number(f.n || 40);
  const prefixo = f.prefixo || "medicao";
  const motor = f.motor === "freio" ? "freio" : "vivo";
  if (!root || !Number.isInteger(n) || n <= 0) {
    process.stderr.write("Uso: medir-rodadas.js --root <raiz de tarefas> --n 40 --prefixo r1 [--motor vivo|freio] [--saida x.json]\n");
    process.exitCode = 1;
    return;
  }
  let modulo = path.join(RAIZ_PROJETO, "research", "ferramentas", "despertar.js");
  let ferramentasTemp = null;
  if (motor === "freio") {
    // `despertar-corrigido.js` usa `require("./tarefas")` etc. -- precisa dos IRMAOS reais de
    // `research/ferramentas/` ao lado dele para carregar quando executado fora do lugar.
    ferramentasTemp = fs.mkdtempSync(path.join(require("node:os").tmpdir(), "T-161-ferramentas-"));
    fs.cpSync(path.join(RAIZ_PROJETO, "research", "ferramentas"), ferramentasTemp, { recursive: true });
    fs.copyFileSync(path.join(__dirname, "despertar-corrigido.js"), path.join(ferramentasTemp, "despertar.js"));
    modulo = path.join(ferramentasTemp, "despertar.js");
  }
  const { despertar } = require(modulo);

  const t0 = Date.now();
  const linhas = [];
  for (let i = 1; i <= n; i += 1) {
    const ator = `${prefixo}-${String(i).padStart(3, "0")}`;
    let r;
    try {
      r = await despertar({ root, ator, reservar: true, ttlMs: 3_600_000 });
    } catch (e) {
      linhas.push({ i, ator, erro: e.message });
      continue;
    }
    const o = r.ordem;
    linhas.push({
      i,
      ator,
      tarefa: o ? (o.tarefa ?? null) : null,
      lab: o ? (o.lab ?? null) : null,
      papel: o ? o.papel : null,
      estado: o ? (o.estado_atual ?? null) : null,
      proximo: o ? (o.proximo_estado ?? null) : null,
      tipo_ordem: o ? (o.tipo_ordem ?? null) : null,
      reserva_recusada: o && o.reserva_recusada ? o.reserva_recusada.codigo : null,
      titulo: o ? String(o.titulo || "").slice(0, 80) : null,
      recusadas: r.recusadas.length,
    });
  }
  const segundos = (Date.now() - t0) / 1000;

  const contagem = new Map();
  for (const l of linhas) contagem.set(chaveDaOrdem(l), (contagem.get(chaveDaOrdem(l)) || 0) + 1);
  let maiorCorrida = 0, corrida = 0, anterior = null;
  for (const l of linhas) {
    const k = chaveDaOrdem(l);
    corrida = k === anterior ? corrida + 1 : 1;
    anterior = k;
    if (corrida > maiorCorrida) maiorCorrida = corrida;
  }
  const resumo = {
    motor,
    root,
    rodadas: linhas.length,
    segundos_parede: Number(segundos.toFixed(3)),
    segundos_por_rodada: Number((segundos / linhas.length).toFixed(3)),
    ordens_distintas: contagem.size,
    maior_corrida_da_mesma_ordem: maiorCorrida,
    ordem_mais_servida: [...contagem].sort((a, b) => b[1] - a[1])[0] || null,
    rodadas_com_degrau_abaixo_da_execucao: linhas.filter(abaixoDaFaixaDeExecucao).length,
    rodadas_sem_ordem: linhas.filter((l) => !l.papel && !l.erro).length,
    rodadas_que_alcancaram_lab: linhas.filter((l) => l.lab).length,
    rodadas_com_reserva_recusada: linhas.filter((l) => l.reserva_recusada).length,
    distribuicao: [...contagem].sort((a, b) => b[1] - a[1]).map(([k, v]) => ({ ordem: k, rodadas: v })),
  };
  const saida = { resumo, linhas };
  if (f.saida) fs.writeFileSync(f.saida, `${JSON.stringify(saida, null, 1)}\n`, "utf8");
  if (ferramentasTemp) fs.rmSync(ferramentasTemp, { recursive: true, force: true });
  process.stdout.write(`${JSON.stringify(resumo, null, 1)}\n`);
}

module.exports = { ESTADOS_DA_ESCADA, abaixoDaFaixaDeExecucao, chaveDaOrdem, main };

if (require.main === module) {
  main().catch((e) => { process.stderr.write(`[MEDIR-RODADAS] ${e.stack}\n`); process.exitCode = 1; });
}
