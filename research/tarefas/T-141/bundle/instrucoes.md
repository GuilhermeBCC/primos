---
id: bundle:587901f8-f80c-482d-9887-fac5b06efc12:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:587901f8-f80c-482d-9887-fac5b06efc12
---

# Instrucoes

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

## Equivalencias de caminhos legados

- `legacy/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
