---
id: OP-197
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-052 (agente-3, montador-contexto)
papel_alvo: montador-contexto
criado_em: 2026-08-19
atualizado_em: 2026-08-24
---

# OP-197 — RX_RESEARCH_META consome todo comentario // ate a primeira linha de codigo e joga a prosa no parser YAML: os 2 unicos .c de research/evidencias/ lancam excecao em vez de resolver, e montar-contexto.js aborta o build inteiro em vez de registrar referencia nao resolvida

## Oportunidade

`RX_RESEARCH_META`, em `research/ferramentas/metadata.js:139`, casa
`// research-meta` seguido de `((?:\/\/[^
]*?
)*)` — **toda** linha `//` consecutiva ate a
primeira linha que nao e comentario. Arquivo cujo cabecalho `research-meta` continua em prosa
comentada antes do primeiro `/* */` ou da primeira linha de codigo entrega essa prosa a
`parseYamlSubset`, que **lanca** `MetadataError`. `montar-contexto.js` chama
`parseMarkdownFile` dentro de `researchFrameworkSource` sem `try/catch`, entao a excecao sobe e
**aborta o build inteiro** — nao vira `unresolved`, nao vira `exclusion`, nao aparece em
`prova-contexto.md`.

## Por que vale

Medido (comandos, nao leitura), em 2026-08-19, na montagem de `T-052`:

1. Varredura de `research/` sobre `.c`, `.js`, `.py`, `.h` com bloco `// research-meta`:
   **28 parseiam, 2 falham, 33 nao tem bloco**. Os 2 que falham sao
   `research/evidencias/omega-paley-exato.c` e `research/evidencias/omega-central-binomial.c`
   — os **unicos dois `.c` de `research/evidencias/`**, e os dois programas que regeneram as
   medicoes exatas que as retratacoes citam (`MED-C081-omega-exato-ate-1493.md` /
   `OP-105`, e `MED-C093-omega-central-2ln2.md` / `OP-119`). A mensagem, identica em forma nos
   dois: `linha YAML nao suportada: 'Regenera a medicao de MED-...'`.

2. `node research/ferramentas/montar-contexto.js build --task-dir <copia de T-052>
   --project-root . --manifest <manifesto escrito a mao com a linha do .c e o sha256
   `27398010a9a4f2aec1a38f365b1ad2bd2285157ee458a7a6143dd92ddd7db2d8`>` -> `exit != 0`,
   saida unica `[ERROR] ...omega-paley-exato.c:8: linha YAML nao suportada`. Nenhum bundle foi
   escrito: a falha e total, nao parcial.

3. O mesmo comando **sem** a linha do `.c` monta e retorna `OK` — o defeito e do arquivo, nao
   do manifesto.

O que se perde ao nao fazer: `T-052` manda, com todas as letras, *"PRIMEIRO: reproduza a
medicao voce mesmo antes de escrever qualquer coisa (compile e rode os dois modos, inclusive o
cross-check sem a reducao arco-transitiva)"*. Sem o `.c` congelado o executor nao tem o que
compilar, e a unica saida que sobra e transcrever o numero de outro ator — exatamente o que a
tarefa proibe. `T-052` esta bloqueada por isto. A mesma parede espera qualquer tarefa que
precise de `omega-central-binomial.c`.

Este e residuo do conserto de `OP-141`: antes dele `parseMarkdownFile` devolvia `null` para
esses arquivos e a fonte virava referencia **nao resolvida**, que o rito sabe tratar. Depois
dele o mesmo arquivo **lanca**, e a excecao e mais destrutiva que a ausencia que o conserto
removeu. `OP-141` ja registra, no proprio corpo, que ninguem **valida** os blocos
`research-meta` (`validar.js` varre so `.md`) — este achado e a consequencia concreta dessa
lacuna, medida num arquivo real.

## Custo estimado

Baixo para o conserto, medio para o rito. Duas saidas, e elas nao sao equivalentes:

- **(a) fechar o bloco no parser** — encerrar `RX_RESEARCH_META` na primeira linha `//` que nao
  case `chave: valor`, ou num terminador explicito. Uma linha de regex em `metadata.js`, mais
  teste de regressao com os dois `.c`. Nao toca artefato cientifico e nao move hash nenhum;
- **(b) editar os dois `.c`** para separar o cabecalho da prosa. Mais barato de escrever e
  **pior**: muda o `sha256` de dois artefatos `evidencia.codigo` que `MED-C081` e `MED-C093`
  citam como produtores dos numeros, e o montador nao tem autoridade para editar artefato
  cientifico (`montador-contexto.md` §6).

O que encarece: (a) precisa decidir o terminador sem quebrar os 28 arquivos que hoje parseiam,
e `validar.js` deveria passar a conferir o bloco — que e o item (b) que `OP-141` deixou aberto.

## Critério de morte

Qualquer uma mata a tarefa derivada:

- `node -e "require('./research/ferramentas/metadata.js').parseMarkdownFile('research/evidencias/omega-paley-exato.c').metadata.id"`
  ja imprimir `research.evidencias.omega-paley-exato` **antes** de qualquer conserto — entao a
  medicao acima estava errada e nao ha defeito;
- a varredura dos 63 arquivos de codigo de `research/` acusar falha em arquivo que **nao** seja
  um dos dois `.c` — entao a causa nao e a prosa apos o cabecalho e a hipotese esta mal
  formulada;
- `montar-contexto.js build` com a linha do `.c` retornar `exit=0` registrando referencia nao
  resolvida em vez de lancar — entao o abort total nao existe e so sobra o item cosmetico.

## Busca de duplicata

Buscado em `research/oportunidades/` por `research-meta` (5 arquivos), por
`omega-paley-exato`, `parseResearchMeta` e `RX_RESEARCH_META` (3 arquivos). Encontradas e lidas:

- **`OP-141`** (aberta, `papel_alvo: montador-contexto`) — mede o estado **anterior**:
  `parseMarkdownFile` devolvendo `null` para as 21 ferramentas `.js`, fonte virando referencia
  nao resolvida, `build` retornando OK assim mesmo. O conserto de 2026-08-18 fechou aquilo. Este
  achado e o **residuo** dele, com sinal oposto (lanca, nao devolve `null`) e alvo diferente
  (`.c` de `research/evidencias/`, nao `.js` de `research/ferramentas/`). Nao e duplicata, e
  cita `OP-141` como origem;
- **`OP-187`** (aberta, `papel_alvo: planejador`) — registra que a montagem de `T-046` congelou
  4 ferramentas `.js`, fechando o item (a) de `OP-141`. Confirma que o conserto funciona para
  `.js` e por isso **nao** alcanca este caso;
- **`OP-174`** (aberta, `papel_alvo: montador-contexto`) — arquivo de `outbox/` **sem** bloco
  algum devolvendo `id` nulo. Causa distinta: la falta cabecalho, aqui o cabecalho existe e
  esta correto ate a linha 7.

Nenhuma cobre a greedy do `//` nem o abort sem `try/catch`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**Encerrada em 2026-08-24. `RX_RESEARCH_META` agora termina na primeira linha comentada que não seja `chave: valor`, impedindo que prosa entre no YAML. Artefato resolvente: commit `2ca5eda`, `research/ferramentas/metadata.js` linhas 138–149.**
