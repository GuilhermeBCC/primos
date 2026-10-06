#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-189.conferir-fluxo-prioridade
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-06
// atualizado_em: 2026-10-06
"use strict";

// T-189, criterio de morte de T-147: "tabela de FLUXO.md conferida contra o array PRIORIDADE
// por script". Le as linhas numeradas da tabela da escada em FLUXO.md cuja condicao e um estado
// entre crases e compara, na ordem, com `PRIORIDADE.map(f => f.estado)` do despertar.js dado.
// Os degraus que nao sao estado (0, 7, 8, 13-17) ficam fora do array por desenho e sao
// conferidos so quanto a posicao relativa: 7 e 8 imediatamente antes de `contexto_pronto`.
//
// Uso: node conferir-fluxo-prioridade.js --despertar <despertar.js> --fluxo <FLUXO.md>

const fs = require("node:fs");
const path = require("node:path");

function linhasDaEscada(textoFluxo) {
  const linhas = [];
  for (const l of textoFluxo.split(/\r?\n/)) {
    const m = l.match(/^\|\s*(\d+)\s*\|\s*(.*?)\s*\|\s*(.*?)\s*\|\s*$/);
    if (!m) continue;
    const estado = m[2].match(/^`([a-z_]+)`$/);
    linhas.push({ numero: Number(m[1]), condicao: m[2], estado: estado ? estado[1] : null });
  }
  return linhas;
}

function conferir(caminhoDespertar, caminhoFluxo) {
  const { PRIORIDADE } = require(path.resolve(caminhoDespertar));
  const doArray = PRIORIDADE.map((f) => f.estado);
  const tabela = linhasDaEscada(fs.readFileSync(caminhoFluxo, "utf8"));
  const daTabela = tabela.filter((l) => l.estado).map((l) => l.estado);
  const iguais = doArray.length === daTabela.length && doArray.every((e, i) => e === daTabela[i]);
  const posPronto = tabela.find((l) => l.estado === "contexto_pronto")?.numero;
  const sete = tabela.find((l) => l.numero === 7), oito = tabela.find((l) => l.numero === 8);
  const adjacencia = posPronto === 9 && /parecer/.test(sete?.condicao || "") && /causa já caiu|causa ja caiu/.test(oito?.condicao || "");
  return { doArray, daTabela, iguais, contexto_pronto_na_tabela: posPronto, degraus_7_8_antes_de_contexto_pronto: adjacencia, ok: iguais && adjacencia };
}

module.exports = { conferir, linhasDaEscada };

if (require.main === module) {
  const arg = (nome) => { const i = process.argv.indexOf(nome); return i > 0 ? process.argv[i + 1] : null; };
  const despertar = arg("--despertar"), fluxo = arg("--fluxo");
  if (!despertar || !fluxo) { console.error("uso: --despertar <despertar.js> --fluxo <FLUXO.md>"); process.exit(2); }
  const r = conferir(despertar, fluxo);
  process.stdout.write(`${JSON.stringify(r, null, 2)}\n`);
  process.exitCode = r.ok ? 0 : 1;
}
