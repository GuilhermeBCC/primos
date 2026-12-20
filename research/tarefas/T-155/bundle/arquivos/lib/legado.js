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

// T-328 (pedido do dono, 2026-12-09): as oito raizes de fonte (`fontes-legadas/` e as `fontes-tNNN/`)
// deixaram a raiz do repositorio e moram sob `fontes/`, com o nome interno preservado:
// `fontes/fontes-legadas/`, `fontes/fontes-t225/` ... O nome interno preservado e o ponto: toda
// citacao historica `fontes-legadas/x` ou `fontes-tNNN/x` e SUFIXO do caminho novo, e por isso a
// compatibilidade se escreve em UM lugar so, aqui, sem reescrever registro datado (`AGENTS.md`
// §2.4). A regra e `resolverCompat`: o caminho como esta escrito; se nao existe e e do padrao
// antigo, o mesmo caminho com o prefixo `fontes/`.
//
// O que cada lado faz:
//  - LER por compatibilidade (wikilink, `origem_legada` do ledger, caminho de manifesto): aceita o
//    nome antigo e o novo. Nao ha reescrita das linhas existentes do ledger.
//  - GRAVAR (`relativoLegado`, `raizDuravel`): grava o caminho NOVO quando o arquivo esta la.
//  - CRIAR ou RECONHECER raiz de copia congelada: so o padrao `fontes/fontes-tNNN/`
//    (`RAIZ_COPIA_CONGELADA`, regex ancorada). `fontes/<outra-coisa>/` e recusado, e a pasta
//    `fontes-tNNN/` na raiz do projeto deixa de ser reconhecida (e `validar.js` a acusa).
//
// NAO cobre (declarado em `research/tarefas/T-328/outbox/resultado.md`): comando de shell e script que
// montam o caminho antigo por conta propria (`node x.js fontes-t225/...`, `path.join(root,
// "fontes-t225")`) — compatibilidade vale para quem passa por esta funcao, nao para quem concatena;
// caminho com caixa diferente (`Fontes-Legadas/`) nao casa o padrao; e citacao relativa (`../fontes-...`).

// Nomes LOGICOS das raizes legadas, na ordem de preferencia. `legacy` primeiro porque e onde o legado
// estaria; `fontes-legadas` e a copia preservada das 547 origens declaradas.
const NOMES_LEGADOS = ["legacy", "obsidian", "fontes-legadas"];

// Onde cada nome logico pode estar em disco, do mais novo para o mais antigo. `fontes-legadas`
// tem duas moradas: `fontes/fontes-legadas` (vigente) e `fontes-legadas` (anterior a T-328).
const MORADAS = {
  legacy: ["legacy"],
  obsidian: ["obsidian"],
  "fontes-legadas": ["fontes/fontes-legadas", "fontes-legadas"],
};

// A ORDEM importa e nao pode ser invertida (e ja era assim antes de T-328): a copia preservada contem apenas as
// origens DECLARADAS no manifesto, nao a arvore legada inteira. Promove-la enquanto `legacy/` existe encolheria
// silenciosamente o que varreduras recursivas enxergam; por isso ela entra por ULTIMO, e a morada nova
// (`fontes/fontes-legadas`) antes da antiga, que so existe numa arvore ainda nao movida.
// Lista plana das moradas candidatas, na ordem de preferencia de `raizLegada`. `legacy/` e `obsidian/`
// nao existem mais; ficam porque a regra de `AGENTS.md` §4 manda tratar raiz ausente como nao resolvida,
// nao como erro.
const RAIZES = ["legacy", "obsidian", "fontes/fontes-legadas", "fontes-legadas"];

// As moradas da copia PRESERVADA (parcial: so as origens declaradas), para quem precisa saber se a raiz
// que respondeu e a arvore inteira (`brain.js`, `auditar-escala.js`).
const RAIZES_PRESERVADAS = ["fontes/fontes-legadas", "fontes-legadas"];

// Padrao do NOME ANTIGO de raiz de fonte: `fontes-legadas` ou `fontes-tNNN`, ancorado, minusculo. E o
// unico que a compatibilidade completa com o prefixo `fontes/`.
const CITACAO_ANTIGA = /^(?:fontes-legadas|fontes-t\d+)(?:\/|$)/;

// Padrao NOVO de raiz de copia congelada, ancorado: so `fontes/fontes-tNNN`, minusculo (FLUXO.md §10).
const NOME_COPIA_CONGELADA = /^fontes-t\d+$/;
const RAIZ_COPIA_CONGELADA = /^fontes\/fontes-t\d+$/;

// `fontes/<nome>` com nome conhecido: o que pode existir como filho direto de `fontes/`.
function nomeDeRaizDeFonte(nome) {
  return nome === "fontes-legadas" || NOME_COPIA_CONGELADA.test(nome);
}

const comBarras = (valor) => String(valor).replace(/\\/g, "/");

// Tira o prefixo `fontes/` quando vem antes de uma raiz de fonte: o NOME CANONICO usado para comparar
// citacao antiga e nova (`fontes/fontes-legadas/x` -> `fontes-legadas/x`). Nao toca em mais nada.
function nomeCanonico(relativo) {
  const r = comBarras(relativo);
  const m = r.match(/^fontes\/((?:fontes-legadas|fontes-t\d+)(?:\/.*)?)$/);
  return m ? m[1] : r;
}

// A regra de compatibilidade. Devolve `{ relativo, absoluto, compat }`: o caminho como esta escrito se
// existe; senao, se e do padrao antigo, o caminho com prefixo `fontes/` se ESSE existe (`compat: true`);
// senao o pedido intacto (quem chamou decide o que fazer com inexistente). Nao aceita `..`, caminho
// absoluto nem caixa diferente, e nunca devolve caminho fora de `projectRoot`.
function resolverCompat(projectRoot, relativo) {
  const rel = comBarras(relativo).replace(/^\.\//, "");
  const intacto = { relativo: rel, absoluto: path.join(projectRoot, ...rel.split("/")), compat: false };
  if (!rel || path.isAbsolute(rel) || rel.split("/").some((parte) => parte === "..")) return intacto;
  if (fs.existsSync(intacto.absoluto)) return intacto;
  if (!CITACAO_ANTIGA.test(rel)) return intacto;
  const novo = `fontes/${rel.replace(/\/$/, "")}`;
  const absoluto = path.join(projectRoot, ...novo.split("/"));
  return fs.existsSync(absoluto) ? { relativo: novo, absoluto, compat: true } : intacto;
}

// Partes de um caminho sob raiz legada, aceitando as DUAS formas de `fontes-legadas`:
// `fontes-legadas/x` e `fontes/fontes-legadas/x`. `root` e o nome LOGICO.
function partesLegadas(relativo) {
  const partes = comBarras(relativo).split("/");
  const inicio = partes[0] === "fontes" && partes[1] === "fontes-legadas" ? 1 : 0;
  const root = partes[inicio];
  const cauda = partes.slice(inicio + 1);
  return NOMES_LEGADOS.includes(root) && cauda.length ? { root, tail: cauda.join("/") } : null;
}

// Caminhos candidatos, em ordem, para um pedido sob raiz legada: o pedido como escrito; as outras moradas
// do mesmo nome logico; depois as outras raizes (a ordem que `resolverAliasLegado` ja tinha).
function candidatosLegados(relativo) {
  const p = partesLegadas(relativo);
  if (!p) return [];
  const escrito = comBarras(relativo);
  const mesmas = MORADAS[p.root].map((m) => `${m}/${p.tail}`);
  const outras = NOMES_LEGADOS.filter((n) => n !== p.root).flatMap((n) => MORADAS[n]).map((m) => `${m}/${p.tail}`);
  return [...new Set([escrito, ...mesmas, ...outras])];
}

// A raiz que existe em disco. Sem nenhuma delas, devolve a preferida: quem chamar vai falhar
// ao ler, e falhar apontando para `legacy/` diz a verdade sobre o que se esperava encontrar.
function raizLegada(projectRoot) {
  return RAIZES.find((raiz) => fs.existsSync(path.join(projectRoot, ...raiz.split("/")))) || RAIZES[0];
}

// Caminho absoluto dentro do legado: caminhoLegado(root, "brain", "REGISTRY.md").
function caminhoLegado(projectRoot, ...partes) {
  return path.join(projectRoot, ...raizLegada(projectRoot).split("/"), ...partes);
}

// A raiz DURAVEL de um arquivo especifico: a que vai continuar existindo depois de `legacy/`
// ser excluida. Preferencia pela copia preservada **quando aquele arquivo esta la** — e nao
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
//
// T-328: a morada vigente e `fontes/fontes-legadas`; a anterior (`fontes-legadas`) so responde
// numa arvore ainda nao movida. As linhas JA gravadas no ledger com o nome antigo nao sao
// reescritas: `resolverCompat` as resolve.
function raizDuravel(projectRoot, ...partes) {
  if (partes.length) {
    for (const preservada of RAIZES_PRESERVADAS) {
      if (fs.existsSync(path.join(projectRoot, ...preservada.split("/"), ...partes))) return preservada;
    }
  }
  return raizLegada(projectRoot);
}

// O mesmo, em forma relativa com barras normais — que e como o ledger e os dossies gravam.
// Grava a raiz DURAVEL de proposito: valor persistido tem de sobreviver a exclusao de
// `legacy/`. Quem quer saber onde o arquivo esta AGORA usa `caminhoLegado`, que continua
// resolvendo pela raiz viva.
function relativoLegado(projectRoot, ...partes) {
  return [raizDuravel(projectRoot, ...partes), ...partes].join("/");
}

// Raizes de copia congelada existentes em disco, no padrao NOVO e so nele: `fontes/fontes-tNNN`.
// Devolve caminhos absolutos ordenados. `fontes/<outra-coisa>` nao entra.
function raizesDeCopiaCongelada(projectRoot) {
  const base = path.join(projectRoot, "fontes");
  if (!fs.existsSync(base)) return [];
  return fs.readdirSync(base, { withFileTypes: true })
    .filter((e) => e.isDirectory() && NOME_COPIA_CONGELADA.test(e.name))
    .map((e) => path.join(base, e.name))
    .sort();
}

// O que esta FORA do padrao em relacao a `fontes/`: filhos de `fontes/` que nao sao `fontes-legadas` nem
// `fontes-tNNN` (arquivo ou pasta) e pastas `fontes-tNNN` na raiz do projeto (lugar antigo, que nao e
// mais reconhecido). `fontes-legadas/` na raiz NAO entra: a arvore ainda nao movida continua legivel
// por compatibilidade, e a fase `legado` da propriedade nao depende do lugar.
function foraDoPadraoDeFontes(projectRoot) {
  const achados = [];
  const base = path.join(projectRoot, "fontes");
  if (fs.existsSync(base)) {
    for (const e of fs.readdirSync(base, { withFileTypes: true })) {
      if (!(e.isDirectory() && nomeDeRaizDeFonte(e.name))) achados.push({ caminho: `fontes/${e.name}`, motivo: "fora do padrao: so fontes/fontes-legadas/ e fontes/fontes-tNNN/ existem sob fontes/" });
    }
  }
  if (fs.existsSync(projectRoot)) {
    for (const e of fs.readdirSync(projectRoot, { withFileTypes: true })) {
      if (e.isDirectory() && NOME_COPIA_CONGELADA.test(e.name)) achados.push({ caminho: e.name, motivo: `raiz de copia congelada no lugar antigo; o caminho vigente e fontes/${e.name}/` });
    }
  }
  return achados;
}

module.exports = {
  CITACAO_ANTIGA, NOME_COPIA_CONGELADA, NOMES_LEGADOS, RAIZ_COPIA_CONGELADA, RAIZES, RAIZES_PRESERVADAS,
  candidatosLegados, caminhoLegado, foraDoPadraoDeFontes, nomeCanonico, nomeDeRaizDeFonte, partesLegadas,
  raizDuravel, raizLegada, raizesDeCopiaCongelada, relativoLegado, resolverCompat,
};
