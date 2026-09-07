#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-167.medir-estados-acervo
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-07
// atualizado_em: 2026-09-07
"use strict";

// T-167, rodada 2 (conserto de `RC-T-167-r2`). Este script existe por causa de um DEFEITO DA
// PROPRIA ENTREGA: a secao 7.1 publicou "a unica `cancelada` do acervo, `T-001`". Isso e
// verdade sobre as tarefas vinculadas as 29 oportunidades `em_tarefa`, e FALSO sobre o
// repositorio. `agente-1` mediu 28 `cancelada` em 167 tarefas; `agente-3` reproduziu.
//
// A entrega afirmou sobre o acervo sem ter rodado o comando que mede o acervo. Este e o
// comando, e ele mede as duas coisas de uma vez para que o escopo fique impossivel de
// confundir:
//
//   1. `acervo`  — a distribuicao de estado de TODAS as tarefas `research/tarefas/T-*`, com o
//                  estado REDUZIDO DOS EVENTOS (`readEvents` + `reduceEvents`), o mesmo
//                  criterio de `medir-orfas.js`, e nao a projecao `tarefa.md`;
//   2. `vinculadas_a_em_tarefa` — a mesma distribuicao restrita as tarefas alcancadas por
//                  A/B/B2 a partir das oportunidades `em_tarefa`. E este o escopo que a
//                  secao 7.1 realmente mediu.
//
// A projecao entra tambem, a parte, so para mostrar que os dois criterios coincidem hoje —
// se divergirem, a divergencia fica visivel em vez de escondida.
//
// Rodar: `node research/tarefas/T-167/outbox/codigo/medir-estados-acervo.js`
// Somente-leitura.

const fs = require("node:fs");
const path = require("node:path");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..", "..", "..", "..");
const RAIZ_TAREFAS = path.join(PROJECT_ROOT, "research", "tarefas");
const { parseMarkdownFile } = require(path.join(PROJECT_ROOT, "research", "ferramentas", "metadata.js"));
const { TERMINAL, readEvents, reduceEvents } = require(path.join(PROJECT_ROOT, "research", "ferramentas", "tarefas.js"));
const base = require(path.join(__dirname, "medir-orfas.js"));
const v2 = require(path.join(__dirname, "medir-orfas-v2.js"));

function contar(pares) {
  const c = {};
  for (const [, estado] of pares) c[estado] = (c[estado] || 0) + 1;
  return Object.fromEntries(Object.entries(c).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])));
}

function main() {
  const t0 = Date.now();

  const porEventos = [];
  const porProjecao = [];
  const divergentes = [];
  for (const nome of fs.readdirSync(RAIZ_TAREFAS).sort()) {
    if (!/^T-\d{3,}$/.test(nome)) continue;
    const dir = path.join(RAIZ_TAREFAS, nome);
    const arquivo = path.join(dir, "tarefa.md");
    if (!fs.existsSync(arquivo)) continue;
    const eventos = readEvents(dir);
    const reduzido = eventos.length ? String(reduceEvents(eventos).status) : null;
    let projetado = null;
    try { projetado = String((parseMarkdownFile(arquivo).metadata || {}).estado_operacional || "") || null; } catch { projetado = null; }
    porEventos.push([nome, reduzido || "(sem cadeia reduzivel)"]);
    porProjecao.push([nome, projetado || "(sem front matter)"]);
    if (reduzido && projetado && reduzido !== projetado) divergentes.push({ tarefa: nome, reduzido, projetado });
  }

  const contagemEventos = contar(porEventos);
  const listaPorEstado = {};
  for (const [id, estado] of porEventos) (listaPorEstado[estado] = listaPorEstado[estado] || []).push(id);

  // O escopo que a secao 7.1 realmente mediu: as tarefas alcancadas a partir das `em_tarefa`.
  const ops = base.lerOportunidades();
  const { mapa: tarefas } = base.lerTarefas();
  const A = base.caminhoA(tarefas);
  const vinculadas = new Set();
  for (const op of ops) {
    if (op.estado !== "em_tarefa") continue;
    for (const t of new Set([...(A.get(op.id) || new Set()), ...base.caminhoB(op), ...v2.caminhoB2(op)])) {
      if (tarefas.has(t)) vinculadas.add(t);
    }
  }
  const paresVinculadas = porEventos.filter(([id]) => vinculadas.has(id));

  const saida = {
    medido_em: new Date().toISOString(),
    duracao_ms: Date.now() - t0,
    medidor: "research/tarefas/T-167/outbox/codigo/medir-estados-acervo.js (agente-2, T-167, rodada 2)",
    por_que_existe: "RC-T-167-r2: a secao 7.1 afirmou 'a unica cancelada do acervo' sem ter medido o acervo.",
    terminal_de_tarefas_js: [...TERMINAL].sort(),
    acervo: {
      escopo: "todas as tarefas research/tarefas/T-* com tarefa.md",
      estado_lido_de: "reducao da cadeia de eventos (readEvents + reduceEvents)",
      tarefas_lidas: porEventos.length,
      por_estado: contagemEventos,
      soma_conferida: Object.values(contagemEventos).reduce((a, b) => a + b, 0),
      terminais: Object.entries(contagemEventos).filter(([e]) => TERMINAL.has(e)).reduce((a, [, n]) => a + n, 0),
      canceladas: listaPorEstado.cancelada || [],
      falhou: listaPorEstado.falhou || [],
    },
    projecao_para_comparar: {
      estado_lido_de: "front matter estado_operacional de tarefa.md",
      por_estado: contar(porProjecao),
      divergencias_projecao_x_eventos: divergentes,
    },
    vinculadas_a_em_tarefa: {
      escopo: "tarefas alcancadas por A, B ou B2 a partir das oportunidades `estado: em_tarefa` (o escopo que a secao 7.1 mediu)",
      tarefas: paresVinculadas.length,
      por_estado: contar(paresVinculadas),
      canceladas: paresVinculadas.filter(([, e]) => e === "cancelada").map(([id]) => id),
      falhou: paresVinculadas.filter(([, e]) => e === "falhou").map(([id]) => id),
    },
  };
  console.log(JSON.stringify(saida, null, 2));
  return 0;
}

if (require.main === module) process.exitCode = main();
module.exports = { main };
