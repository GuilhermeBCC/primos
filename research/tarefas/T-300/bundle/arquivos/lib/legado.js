#!/usr/bin/env node
// research-meta
// id: research.lib.legado
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-21
// atualizado_em: 2026-08-28
"use strict";

// Onde mora o legado, hoje.
//
// O commit 425706c renomeou `obsidian/` para `legacy/` em 2026-08-18 — 3695 arquivos, rename
// puro. `montar-contexto.js` foi atualizado no mesmo commit; `migrar.js`, `projetar.js` e
// `auditar-escala.js` nao foram, e as tres passaram a abortar com `ENOENT` na primeira
// leitura. Medido em 2026-08-21 (`OP-317`): `research/projecoes/index.md` estava congelado
// desde 15/ago declarando "Contestados: 3" enquanto os tres pareceres tinham sido resolvidos,
// e `migrar.js prepare-claim` nao conseguia preparar entidade nenhuma.
//
// A licao do conserto anterior e por que este arquivo existe: quem escreveu `"obsidian"` tres
// vezes em tres arquivos pagou o rename tres vezes, e uma dessas vezes ninguem pagou. O nome
// da raiz passa a ser resolvido num lugar so.
//
// Mora em `lib/` e nao em `research/ferramentas/` porque as duas camadas precisam dele: a
// varredura de 21/ago mostrou `brain.js` e `server.js` lendo do caminho antigo, e ferramenta
// de pesquisa nao e dependencia legitima da aplicacao. `lib/registry-parser.js` ja e
// compartilhado assim, e as ferramentas de `research/` o alcancam por `../../lib/`.
//
// Os DOIS prefixos continuam validos, e nao por nostalgia: bundles congelados guardam copias
// sob o caminho antigo, e registro historico datado nao se reescreve (`AGENTS.md` §2.4). A
// ordem da lista e a ordem de preferencia — `legacy/` primeiro porque e onde o legado esta.
//
// O que este modulo NAO faz: nao normaliza o rotulo `origem_atual: obsidian` de
// `propriedade.md`, nem o `source: "obsidian"` das projecoes. Esses dois sao VALOR DE ENUM
// com o sentido "o lado legado", nao caminho, e trocar por `legacy` mudaria o vocabulario do
// ledger sem que nenhuma leitura pedisse. `montar-contexto.js` faz a mesma distincao desde o
// dia do rename.

const fs = require("node:fs");
const path = require("node:path");

// `fontes-legadas/` entra por ULTIMO, e a posicao e o ponto. Ela guarda copias byte a byte das
// 547 origens que `research/migracao/propriedade.md` declara, criadas na liberacao de `OP-414`
// e espelhando a mesma estrutura de caminho (`legacy/brain/X` virou `fontes-legadas/brain/X`).
//
// Enquanto `legacy/` existir, nada muda: ela vence a busca e todo consumidor le exatamente o
// que lia antes. Quando ela sair, os caminhos declarados continuam resolvendo, agora contra a
// copia preservada — mesmos bytes, mesmo sha256, mesma conferencia.
//
// A ordem importa e nao pode ser invertida: `fontes-legadas/` contem apenas as origens
// DECLARADAS no manifesto, nao a arvore legada inteira. Promove-la enquanto `legacy/` existe
// encolheria silenciosamente o que varreduras recursivas enxergam.
const RAIZES = ["legacy", "obsidian", "fontes-legadas"];

// A raiz que existe em disco. Sem nenhuma delas, devolve a preferida: quem chamar vai falhar
// ao ler, e falhar apontando para `legacy/` diz a verdade sobre o que se esperava encontrar.
function raizLegada(projectRoot) {
  return RAIZES.find((raiz) => fs.existsSync(path.join(projectRoot, raiz))) || RAIZES[0];
}

// Caminho absoluto dentro do legado: caminhoLegado(root, "brain", "REGISTRY.md").
function caminhoLegado(projectRoot, ...partes) {
  return path.join(projectRoot, raizLegada(projectRoot), ...partes);
}

// A raiz DURAVEL de um arquivo especifico: a que vai continuar existindo depois de `legacy/`
// ser excluida. Preferencia por `fontes-legadas/` **quando aquele arquivo esta la** — e nao
// pela raiz em geral, porque a copia guarda so as origens DECLARADAS no manifesto. Caminho que
// nao tem copia continua apontando para a raiz viva, que e a verdade sobre onde ele mora.
//
// Existe por causa de uma armadilha de sequenciamento que uma revisao adversarial mediu em
// 2026-08-26: `relativoLegado` devolvia `legacy/brain/REGISTRY.md` enquanto a pasta existisse,
// e `migrar.js` grava esse valor em `origem_legada` no manifesto. Qualquer
// `migrar.js prepare-claim` rodado ANTES da exclusao plantava uma linha que `propriedade.js`
// reprovaria no dia seguinte com `origem legada nao existe` — derrubando o preflight inteiro.
// As 630 linhas ja existentes apontam 100% para `fontes-legadas/`; a armadilha era so para as
// linhas novas.
function raizDuravel(projectRoot, ...partes) {
  const preservada = "fontes-legadas";
  if (partes.length && fs.existsSync(path.join(projectRoot, preservada, ...partes))) return preservada;
  return raizLegada(projectRoot);
}

// O mesmo, em forma relativa com barras normais — que e como o ledger e os dossies gravam.
// Grava a raiz DURAVEL de proposito: valor persistido tem de sobreviver a exclusao de
// `legacy/`. Quem quer saber onde o arquivo esta AGORA usa `caminhoLegado`, que continua
// resolvendo pela raiz viva.
function relativoLegado(projectRoot, ...partes) {
  return [raizDuravel(projectRoot, ...partes), ...partes].join("/");
}

module.exports = { RAIZES, caminhoLegado, raizDuravel, raizLegada, relativoLegado };
