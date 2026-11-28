#!/usr/bin/env node
// research-meta
// id: research.ferramentas.papeis
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-25
// atualizado_em: 2026-08-25
"use strict";

// Papeis aposentados, e para onde o trabalho deles foi.
//
// `montador-contexto` foi absorvido pela etapa 0 de `agente-cientifico` em 2026-08-25. A
// medicao que motivou: 12 tarefas paradas em `contexto_pendente` esperando um segundo ator
// montar o bundle, contra ZERO em `contexto_pronto` — o handoff era o gargalo, e o papel
// existia so para atravessa-lo. A norma esta em `research/governanca/FLUXO.md` §1; o
// arquivo do papel, integral, no commit 348f3182 (`papeis/aposentados/`, removido pela DEC-013).
//
// Por que um de-para em codigo em vez de uma varredura que reescreve os arquivos: 56
// oportunidades ABERTAS declaram `papel_alvo: montador-contexto`, e 30 tarefas terminais
// gravaram `papel: montador-contexto` na propria `tarefa.md`. Reescrever esses arquivos
// falsificaria registro datado (`AGENTS.md` §2.4) e produziria 86 entradas de historico por
// uma decisao so. O precedente e `lib/legado.js`, que aceita `obsidian/` pelo mesmo motivo:
// o nome antigo continua sendo lido, e nenhum documento novo o emite.
//
// Mora aqui, e nao em `lib/`, apesar de `legado.js` ter o mesmo formato: `legado.js` esta em
// `lib/` porque `brain.js` e `server.js` — camada de aplicacao — tambem precisam da raiz.
// Papel e vocabulario da camada de pesquisa e de mais ninguem. Medido ao tentar o contrario:
// `tarefas.js` e a base de todas as ferramentas, e as fixtures de teste copiam
// `research/ferramentas/` sozinha para um diretorio temporario — um `require("../../lib/...")`
// ali derruba a suite inteira com MODULE_NOT_FOUND.

const APOSENTADOS = Object.freeze({
  "montador-contexto": "agente-cientifico",
});

// Nome de papel reduzido a forma canonica ANTES de qualquer comparacao. Sem isto o portao
// `PAPEL_APOSENTADO` era igualdade de string crua, e tres grafias passavam por ele:
// `Montador-Contexto` (caixa), `aposentados/montador-contexto` (o diretorio-cemiterio virou
// caminho valido para `fs.existsSync` em `oportunidades.js`) e `montador-contexto ` (espaco).
// Qualquer uma cunhava tarefa VIVA com papel morto.
function normalizarPapel(papel) {
  return String(papel || "").trim().toLowerCase().replace(/^.*[/\\]/, "");
}

// O papel vivo que responde por um nome, seja ele vivo ou aposentado. Nome desconhecido volta
// como veio: quem chamar decide se isso e erro — este modulo nao valida, so traduz.
function resolverPapel(papel) {
  const nome = String(papel || "").trim();
  return APOSENTADOS[normalizarPapel(nome)] || nome;
}

function papelAposentado(papel) {
  return Object.prototype.hasOwnProperty.call(APOSENTADOS, normalizarPapel(papel));
}

module.exports = { APOSENTADOS, normalizarPapel, papelAposentado, resolverPapel };
