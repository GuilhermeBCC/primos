---
id: montagem:T-141:f32806a1-989d-4e74-9d7c-e5eb4a064194
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-01
atualizado_em: 2026-09-01
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-141
papel: agente-cientifico
tarefa_sha256: ca9b19137db7d083f5b9c5cb52fb216811ede1c833f41c704a82eea28a8ec5bb
tarefa_contrato_sha256: dc70143e71277671733a035a74e3b32a3240c40ab7f63fea7ebce67f5e0ca35a
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-141

## Instrucoes

ORIGEM: ordem direta do dono em 2026-08-31, sobre o passo 1 de `PROP-LINGUAGEM-ASERCAO`.

O QUE JA ESTA MEDIDO, e nao precisa ser remedido:
- o commit `329f324e` (2026-08-26) removeu **3.697 arquivos** ao excluir `legacy/`;
- `fontes-legadas/` tem **1** arquivo de codigo. Ela preservou as **547 origens DECLARADAS** em
  `research/migracao/propriedade.md`, que sao documentos; codigo nunca esteve declarado, entao
  nao foi copiado — e o `README.md` dela diz exatamente para que serve, sem prometer mais;
- dos **80** claims do `REGISTRY`, **9** citam artefato que existe hoje em disco (`T-139`);
- pelo menos dois sao recuperaveis do git: `git cat-file -e 329f324e^:legacy/brain/codigo/...`
  resolve `auditoria_r_crivo.cpp` e `np_cm_transition.cpp`;
- `auditar-escala.js` **recusa rodar** hoje: "varredura incompleta: raiz resolvida =
  fontes-legadas". A ferramenta que procura artefato citado por claim esta parada pela mesma
  causa.

EMENDA DE 2026-08-31, POSTERIOR A CRIACAO: `OP-545` mediu o que esta tarefa nao sabia, e o numero
muda o peso da decisao. Varrendo `research/revisoes/` e cruzando cada arquivo de codigo citado
com `git ls-files`:

| | quantidade |
|---|--:|
| pareceres FECHADOS (`resolvida` ou `retirada`) | 25 |
| ...que citam arquivo de codigo | 21 |
| **...com pelo menos um arquivo FORA da arvore** | **10 (48%)** |

Nomeados na `OP-545`: `RC-C-020` (`np_cm_transition.cpp`), `RC-C-043`
(`auditoria_r_crivo.cpp`), `RC-C-097` (`algebraic_hierarchy.py`) e `RC-T-032` (os dois primeiros,
pelo caminho antigo).

POR QUE ISSO MUDA ESTA TAREFA, e nao e so contexto: como a tarefa foi escrita, a opcao (b) — nao
recuperar — custava "a linguagem de asercao avalia 5 claims". Com o numero medido, ela custa
tambem **10 pareceres fechados cujo lastro passa a existir so como blob de commit**, isto e,
conferivel por arqueologia e nao por terceiro. A conta da opcao (b) tem de incluir os dois lados,
e antes desta emenda incluia so um.

O QUE CONTINUA VALENDO: consertar esses 10 NAO e desta tarefa. `OP-545` e objeto proprio, com
criterio de morte proprio — ela morre se for medido que nos 10 casos o argumento do parecer se
sustenta SEM rodar o artefato, isto e, se a citacao era ilustrativa e nao load-bearing. Esta
tarefa decide o destino dos ARQUIVOS; aquela decide o que fazer com os PARECERES. Misturar faria
a decisao de arquitetura carregar um conserto de registro.

O QUE FAZER:

1. MEDIR, e as tres contagens sao o insumo da decisao: (i) quantos artefatos DISTINTOS as
celulas `Evidencia` dos 80 claims citam; (ii) quantos existem hoje na arvore; (iii) quantos sao
recuperaveis de `329f324e^`. Reporte a lista dos nao-recuperaveis, se houver — esses nao tem
decisao a tomar, tem perda a registrar.

2. APRESENTAR AS OPCOES, sem prejulgar, com custo e consequencia de cada uma:
   (a) **recuperar para pasta declarada** — e ai decidir QUAL pasta, e se entra no manifesto com
   `origem_legada`/`hash_legado` como as 547, o que a torna permanente pelo mesmo portao que
   `T-136` esta decidindo;
   (b) **nao recuperar** — e ai as celulas afetadas passam a dizer que o artefato vive so no
   historico do git, com o commit nomeado;
   (c) **recuperar so o que algum claim cita** — mais estreito que (a), e provavelmente o mais
   barato, mas exige a contagem do item 1 para saber se a diferenca importa.

3. RECOMENDAR, sustentado pelas contagens, e dizer o que a recomendacao deixa em aberto. A
recomendacao tem de pesar OS DOIS custos da opcao (b), pela emenda acima: quantos claims a
linguagem deixa de avaliar E quantos pareceres fechados ficam sem lastro conferivel. Recomendar
por um lado so foi o defeito que a emenda corrigiu na propria tarefa.

4. NAO EXECUTAR a recuperacao nesta tarefa. Recuperar do git para dentro da arvore e escrita em
superficie que o manifesto confere, e o `hash_legado` de `T-136` esta em decisao paralela —
recuperar antes dela seria criar 40 linhas novas sob uma regra que talvez mude.

ENTRADAS POR CAMINHO: `research/entregas/PROP-LINGUAGEM-ASERCAO.md` §7, §9 e §9.1;
`research/tarefas/T-139/outbox/resultado.md` §3; `fontes-legadas/README.md`;
`research/migracao/propriedade.md`; `research/ferramentas/auditar-escala.js`;
`fontes-legadas/brain/REGISTRY.md` (as celulas `Evidencia`). O commit da exclusao e `329f324e`.

O QUE NAO FAZER: nao consertar os pareceres fechados que se apoiam em artefato ausente — isso e
`PROP-LINGUAGEM-ASERCAO` §9.1 e e objeto proprio, mais estreito e mais urgente, e misturar os
dois faria a decisao de arquitetura carregar um conserto de registro; nao mexer em
`fontes-legadas/`; nao alterar celula do `REGISTRY` nesta tarefa, so especificar o que ela
passaria a dizer; nao decidir o portao de `hash_legado`, que e `T-136`.

CRITERIO DE ACEITACAO: a entrega traz as tres contagens com a lista dos IDs, as tres opcoes com
custo e consequencia, a recomendacao com o que a sustenta — pesando os dois custos da opcao (b)
—, e o texto exato que as celulas `Evidencia` passariam a ter caso a opcao (b) seja escolhida.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.


ANEXO DA MONTAGEM — dependencias estaticas de `auditar-escala.js` que o bundle nao consegue congelar como fonte.

`montar-contexto.js` so resolve fonte sob `research/` ou sob a raiz legada, e os dois arquivos abaixo moram em `lib/`. Eles aparecem em `Exclusoes` por essa razao e sao transcritos aqui INTEGRAIS para que a etapa 1 nao precise reabrir o repositorio. `sha256` sobre os bytes normalizados para LF, pela politica `* text=auto eol=lf` de `.gitattributes`.

Nota util para a leitura: a recusa que a tarefa cita — `[auditar-escala] varredura incompleta: raiz resolvida = fontes-legadas` — e emitida em `research/ferramentas/auditar-escala.js` linha 67, arquivo que ESTA congelado no bundle. Quem decide a raiz e `raizLegada()` de `lib/legado.js`, abaixo.

### `lib/registry-parser.js` (sha256 LF `4b804d694514635d6042f2b61d63dadb70364906beb1b0b643c83c27e3527112`)

```js
const fs = require("fs");
const path = require("path");

const STATUS_CELLS = [
  {
    test: (value) => value === "✅",
    marker: "✅",
    status: "CONFIRMED",
  },
  {
    test: (value) => /^⚠\uFE0F?$/.test(value),
    marker: "⚠️",
    status: "PARTIAL",
  },
  {
    test: (value) => value === "🟡",
    marker: "🟡",
    status: "PARTIAL",
  },
  {
    test: (value) => /^❌\s+R-\d+$/.test(value),
    marker: "❌",
    status: "RETRACTED",
  },
];

const DATE_CELL = /^(?:\d{1,2}\s*\/\s*)?(?:jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez)(?:\s*\([^)]*\))?$/i;

class RegistryValidationError extends Error {
  constructor(source, issues) {
    const summary = issues
      .map((issue) => `${source}:${issue.line}: ${issue.message}`)
      .join("\n");
    super(`REGISTRY invalido (${issues.length} erro(s)):\n${summary}`);
    this.name = "RegistryValidationError";
    this.source = source;
    this.issues = issues;
  }
}

function unescapedPipePositions(line) {
  const positions = [];
  for (let index = 0; index < line.length; index += 1) {
    if (line[index] !== "|") continue;

    let backslashes = 0;
    for (let previous = index - 1; previous >= 0 && line[previous] === "\\"; previous -= 1) {
      backslashes += 1;
    }
    if (backslashes % 2 === 0) positions.push(index);
  }
  return positions;
}

function cellBetween(line, positions, index) {
  return line.slice(positions[index] + 1, positions[index + 1]).trim();
}

function validateTableEnvelope(line, lineNumber, issues) {
  const positions = unescapedPipePositions(line);
  if (positions.length < 2 || positions[0] !== 0 || positions.at(-1) !== line.length - 1) {
    issues.push({
      line: lineNumber,
      message: "linha de tabela deve comecar e terminar com '|' nao escapado",
    });
    return null;
  }
  return positions;
}

function parseClaimRow(line, lineNumber, scope, issues) {
  const positions = validateTableEnvelope(line, lineNumber, issues);
  if (!positions) return null;

  const id = cellBetween(line, positions, 0);
  if (!/^C-\d+$/.test(id)) {
    issues.push({ line: lineNumber, message: `ID de claim invalido: '${id}'` });
    return null;
  }
  if (!scope) {
    issues.push({
      line: lineNumber,
      message: `${id} nao esta sob cabecalho '### Fronteira F-NN' ou '### Objetivo O-NN'`,
    });
  }

  const candidates = [];
  for (let index = 1; index < positions.length - 1; index += 1) {
    const value = cellBetween(line, positions, index);
    const definition = STATUS_CELLS.find((candidate) => candidate.test(value));
    if (definition) candidates.push({ index, value, definition });
  }

  if (candidates.length !== 1) {
    issues.push({
      line: lineNumber,
      message:
        candidates.length === 0
          ? `${id} sem status reconhecido (aceitos: ✅, ⚠️, 🟡, ❌ R-NN)`
          : `${id} tem ${candidates.length} celulas que parecem status; linha ambigua`,
    });
    return null;
  }

  const statusCell = candidates[0];
  const statusEnd = statusCell.index + 1;
  const dateStart = positions.length - 2;
  if (statusCell.index <= 1 || statusEnd >= dateStart) {
    issues.push({
      line: lineNumber,
      message: `${id} deve ter texto antes do status e evidencia/data depois dele`,
    });
    return null;
  }

  const claim = line.slice(positions[1] + 1, positions[statusCell.index]).trim();
  const evidence = line.slice(positions[statusEnd] + 1, positions[dateStart]).trim();
  const date = cellBetween(line, positions, dateStart);

  if (!claim) issues.push({ line: lineNumber, message: `${id} tem texto vazio` });
  if (!evidence) issues.push({ line: lineNumber, message: `${id} tem evidencia vazia` });
  if (!date) issues.push({ line: lineNumber, message: `${id} tem data vazia` });

  const retraction =
    statusCell.definition.status === "RETRACTED"
      ? statusCell.value.match(/R-\d+/)?.[0] || null
      : null;

  return {
    id,
    claim,
    status: statusCell.definition.status,
    statusMarker: statusCell.definition.marker,
    statusRaw: statusCell.value,
    retraction,
    evidence,
    date,
    scope,
    line: lineNumber,
  };
}

function parseRetractionRow(line, lineNumber, issues) {
  const positions = validateTableEnvelope(line, lineNumber, issues);
  if (!positions) return null;

  const id = cellBetween(line, positions, 0);
  if (!/^R-\d+$/.test(id)) {
    issues.push({ line: lineNumber, message: `ID de retratacao invalido: '${id}'` });
    return null;
  }

  const dateCandidates = [];
  for (let index = 1; index < positions.length - 1; index += 1) {
    const value = cellBetween(line, positions, index);
    if (DATE_CELL.test(value)) dateCandidates.push(index);
  }
  if (dateCandidates.length !== 1) {
    issues.push({
      line: lineNumber,
      message:
        dateCandidates.length === 0
          ? `${id} sem celula de data reconhecivel`
          : `${id} tem ${dateCandidates.length} celulas que parecem data; linha ambigua`,
    });
    return null;
  }

  const dateIndex = dateCandidates[0];
  const evidenceStart = positions.length - 2;
  if (dateIndex <= 1 || dateIndex + 1 >= evidenceStart) {
    issues.push({
      line: lineNumber,
      message: `${id} deve ter claim original, data, motivo e evidencia`,
    });
    return null;
  }

  const claim = line.slice(positions[1] + 1, positions[dateIndex]).trim();
  const date = cellBetween(line, positions, dateIndex);
  const reason = line.slice(positions[dateIndex + 1] + 1, positions[evidenceStart]).trim();
  const evidence = cellBetween(line, positions, evidenceStart);

  if (!claim) issues.push({ line: lineNumber, message: `${id} tem claim original vazio` });
  if (!reason) issues.push({ line: lineNumber, message: `${id} tem motivo vazio` });
  if (!evidence) issues.push({ line: lineNumber, message: `${id} tem evidencia vazia` });

  return { id, claim, date, reason, evidence, line: lineNumber };
}

function parseRegistry(content, options = {}) {
  const source = options.source || "REGISTRY.md";
  const issues = [];
  const claims = [];
  const retractions = [];
  const claimIds = new Map();
  const retractionIds = new Map();
  let scope = null;

  const lines = content.replace(/^\uFEFF/, "").split(/\r?\n/);
  lines.forEach((line, offset) => {
    const lineNumber = offset + 1;
    const scopeMatch = line.match(/^###\s+(?:Fronteira|Objetivo)\s+([FO]-\d+)\b/);
    if (scopeMatch) {
      scope = scopeMatch[1];
      return;
    }

    if (/^\|\s*C-/i.test(line)) {
      const claim = parseClaimRow(line, lineNumber, scope, issues);
      if (!claim) return;
      if (claimIds.has(claim.id)) {
        issues.push({
          line: lineNumber,
          message: `${claim.id} duplicado (primeira ocorrencia na linha ${claimIds.get(claim.id)})`,
        });
        return;
      }
      claimIds.set(claim.id, lineNumber);
      claims.push(claim);
      return;
    }

    if (/^\|\s*R-/i.test(line)) {
      const retraction = parseRetractionRow(line, lineNumber, issues);
      if (!retraction) return;
      if (retractionIds.has(retraction.id)) {
        issues.push({
          line: lineNumber,
          message: `${retraction.id} duplicado (primeira ocorrencia na linha ${retractionIds.get(retraction.id)})`,
        });
        return;
      }
      retractionIds.set(retraction.id, lineNumber);
      retractions.push(retraction);
    }
  });

  const retractionsById = new Map(retractions.map((item) => [item.id, item]));
  for (const claim of claims) {
    if (claim.status === "RETRACTED" && !retractionsById.has(claim.retraction)) {
      issues.push({
        line: claim.line,
        message: `${claim.id} referencia ${claim.retraction}, ausente na tabela de retratacoes`,
      });
    }
  }

  if (claims.length === 0) issues.push({ line: 1, message: "nenhum claim C-NNN encontrado" });
  if (issues.length > 0) throw new RegistryValidationError(source, issues);

  const claimsById = new Map(claims.map((item) => [item.id, item]));
  const counts = {
    claims: claims.length,
    retractions: retractions.length,
    confirmed: claims.filter((item) => item.status === "CONFIRMED").length,
    partial: claims.filter((item) => item.status === "PARTIAL").length,
    retracted: claims.filter((item) => item.status === "RETRACTED").length,
    byMarker: Object.fromEntries(
      ["✅", "⚠️", "🟡", "❌"].map((marker) => [
        marker,
        claims.filter((item) => item.statusMarker === marker).length,
      ])
    ),
  };

  return {
    source,
    content,
    claims,
    claimsById,
    retractions,
    retractionsById,
    counts,
  };
}

function parseRegistryFile(filePath) {
  const resolved = path.resolve(filePath);
  return parseRegistry(fs.readFileSync(resolved, "utf8"), { source: resolved });
}

module.exports = {
  RegistryValidationError,
  parseRegistry,
  parseRegistryFile,
};
```

### `lib/legado.js` (sha256 LF `718a8bad76137a5358206b6f46381819eb5de6fa1c547b88eac2458074277dbe`)

```js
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
```

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| research.manifesto | research/MANIFESTO.md | 66d0a5a69e26451cc32d4a24c953225d34ff1dce0eabb32ab04adc03531dc977 | perfil normativo e papel |  |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |  |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |  |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | af9cbfbd5f4f155f7db1a2098c2529d8ea3c1a74e13080ac0d62ae01b15c66ac | perfil normativo e papel |  |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |  |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |  |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |  |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |  |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |  |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 4ebcee17dc83f3446babc44bb23a8d2cf368997779e077b897c8eda85250b437 | perfil normativo e papel |  |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | 8ba5231b6fd861ea7424c57090a602b02635fc97d68a241a0a985d12ecb2b93e | perfil normativo e papel |  |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |  |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | c380b052e2785bee61685512b1e33c6a30d60532f33c81b9d20b04ec4bab0e45 | perfil normativo e papel |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 1926a3d00a022fe9f5412e0716cde1942bb2780e8ead31800b3f1bd99bd3f112 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | a29dadf6408b456db895fa289c860dbb88066f60ae88150a8cc4929e96d024dd | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 3aa7ad8aa3ffea22c53efd0cf20823835e6cef833c2e917e42243a2f2647fc5c | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 189578670f0e19216dd0b7d56378123d5b61a98ee9fb157caec1dc43f63060cc | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | cd2927f3022bee9123543b79d53080a8186b017242e4ebd87836cdb5395dd857 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | 3abc383ec02d8201157e52cc4290eb240873f9525a944e3b219d9f76eca8a1d7 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | b688137baad8a4b9521353845070149b6cc1137e5425b75cc25a58924a2f0e76 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | b05a40715a870ab759a85ba8079c4ab80660a45a37aa1b3c77be18a9c2002bd5 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |

| PROP-LINGUAGEM-ASERCAO | research/entregas/PROP-LINGUAGEM-ASERCAO.md | 9f7af14d68e4fcb2cb4ed46f45064d2afacd1471792f167543fc4d0b2feae985 | entrada declarada: a proposta cujo passo 1 e esta tarefa (§7, §9, §9.1) |  |
| RES-T-139 | research/tarefas/T-139/outbox/resultado.md | 8513280547d846dac20b927d8c736949a5ba337195fe32812aa0680c8959e640 | entrada declarada: §3 traz os 9 claims que citam artefato existente | bloqueada |
| SRC-FONTES-LEGADAS-README | fontes-legadas/README.md | 5af4e32556847f0ac3e77d1eb0b30c207cfbf43ec5930e54d8ce17ce4b7269e5 | entrada declarada: o que a raiz legada preserva e o que ela nao promete |  |
| research.ferramentas.auditar-escala | research/ferramentas/auditar-escala.js | 1408b356b3e51763ebb86d5350ef51eb9d687209c751ce47cbda335077b08689 | entrada declarada: a ferramenta parada pela mesma causa |  |
| research.tarefas.t-141.registry-coluna-evidencia | research/tarefas/T-141/fontes/registry-coluna-evidencia.txt | e1ecdd7c54bfc16ff5bd1e676d5172f6e380733267c8ba2114bca48e1b89d8a9 | derivado da montagem: coluna Evidencia verbatim das 80 linhas de claim |  |
| research.tarefas.t-141.arvore-hoje | research/tarefas/T-141/fontes/arvore-hoje.txt | 66206cd06b02a005a5f6292329d92b5a13c45994369422f5e212f487a8c5abeb | derivado da montagem: inventario da arvore hoje, para a contagem (ii) |  |
| research.tarefas.t-141.arvore-329f324e-pai | research/tarefas/T-141/fontes/arvore-329f324e-pai.txt | 084d4bbf15560722ec60c397d95a6213a8dda8c6c355f2977d746af8c9935555 | derivado da montagem: inventario de 329f324e^, para a contagem (iii) |  |

## Exclusoes

| caminho | motivo |
|---|---|
| lib/registry-parser.js | Dependencia estatica de research/ferramentas/auditar-escala.js, IRRESOLVIVEL por construcao: montar-contexto.js so aceita fonte sob research/ ou raiz legada, e o arquivo nao tem bloco research-meta, logo nao tem id para casar. Mesma classe registrada em T-071, T-115 e T-117. Transcrito INTEGRAL na secao Instrucoes, com sha256. |
| lib/legado.js | Dependencia estatica de research/ferramentas/auditar-escala.js, IRRESOLVIVEL pelo mesmo motivo: tem id (research.lib.legado) mas mora fora de research/, e researchFrameworkSource exige o prefixo. Transcrito INTEGRAL na secao Instrucoes, com sha256. |
| research/tarefas/, research/oportunidades/, research/revisoes/, research/projecoes/, research/linhagens/ (classe inteira, nos DOIS inventarios) | Ledger operacional deste fluxo: 10043 caminhos hoje e 8628 em 329f324e^. Exclusao FORCADA pelo teto: as duas arvores completas somam 1.067.911 bytes no formato agrupado, acima do teto de 1.000.000 de montar-contexto.js — medido ANTES de escolher o filtro. CONTROLE: dos 58 caminhos distintos da coluna Evidencia, 0 cai sob esses prefixos; research/entregas/ e research/evidencias/, que respondem por 3 deles, entram INTEIRAS nos inventarios. |
| .claude/worktrees/ (11015 arquivos) | Copia de worktree do proprio repositorio. Incluir contaria cada caminho duas vezes e inflaria a contagem (ii). Custo declarado: artefato que existisse SOMENTE no worktree nao aparece no inventario. |
| .git/ (5794 arquivos) e node_modules/ (dependencias instaladas) | Infraestrutura de versionamento e dependencias; nenhum caminho da coluna Evidencia comeca por eles. |
| fontes-legadas/ — 704 arquivos em disco, 4 incorporados (README.md, brain/REGISTRY.md, brain/.research/STATE.md, brain/.research/RETRACTIONS.md) | Os 4 sao as entradas declaradas pela tarefa mais as entidades-nucleo. Os outros 700 sao as origens documentais declaradas em propriedade.md; a tarefa nao pede seu conteudo, so a contagem de artefatos de CODIGO — e o inventario arvore-hoje.txt ja lista todos os 704 caminhos, de modo que a existencia deles e conferivel sem o corpo. |
| research/ fora do ledger — 530 arquivos em disco, 42 incorporados | Os 42 sao as entradas declaradas da tarefa mais o fecho normativo automatico do papel. Os demais nao foram nomeados pela tarefa nem alcancados pelo fecho; seus caminhos estao integralmente em arvore-hoje.txt. |
| OP-522 (aberta, papel_alvo agente-cientifico) | Roteada por declaracao de papel, nao por assunto: o objeto dela e medianaN no piso 10 do filtro C1 sobre pares (grade, W), outra frente. Nao toca o destino dos artefatos de codigo nem as celulas Evidencia. |
| OP-561 (encerrada, papel_alvo diretor) | Roteada pela intersecao heuristica de nome de ferramenta .js. Objeto: EPERM em renewLease no Windows. Ja encerrada e de outro papel. |
| OP-563 (aberta, papel_alvo planejador) | Roteada pela intersecao heuristica de nome de ferramenta. Objeto: nenhuma transicao confere o sha256 que a outbox publica. Vale registrar que este bundle NAO depende desse portao — as 7 fontes desta montagem estao pinadas por sha256 no manifesto e conferidas por resolveSources no build —, mas consertar a transicao e de outro papel. |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
