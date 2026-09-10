---
id: T-183-pre-registro
tipo_documento: investigacao.pre_registro
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-183
ator: agente-2
criado_em: 2026-09-10
atualizado_em: 2026-09-10
---

# T-183 — pre-registro (escrito em `montando_contexto`, antes de qualquer edicao de codigo)

## Base do passo 0 (medida por agente-2, horas em UTC)

- `git status --short` de `research/ferramentas/tarefas.js`, `research/testes/operacao.test.js`,
  `research/testes/painel.test.js` em 2026-09-10T21:39:24Z: vazio (sem mudanca de outro ator).
  `git hash-object`: `tarefas.js` = `efd78a29d3d5a1e1bb595f1de79d610c9e9b6fed`,
  `operacao.test.js` = `b5c1070a62b43f23ea070cd37aac5e7d3d75779e`.
- `npm test` (inicio 2026-09-10T21:39:24Z): `tests 334`, `pass 332`, `fail 0`, `skipped 2`.
- `node research/ferramentas/validar.js` (2026-09-10T21:39:26Z): `PASSOU: 5838 documentos, 5838 IDs,
  3 aviso(s)` — `research/migracao/propriedade.md`, `OP-698`, `RC-T-159-r3`, todos preexistentes.
- `node research/ferramentas/catraca-normativa.js conferir` (2026-09-10T21:39:30Z): `PASSOU: 28 ancoras
  de nivel 3 intactas em 6 arquivos`.

## O que vou fazer

A saida (b) e so ela: `contexto_pendente` entra em `BLOQUEAVEIS` (`tarefas.js:104`), com
paragrafo de comentario no formato do de `OP-081`. **Nao** acrescento `cancelada` a
`NEXT.contexto_pendente`. Teste sintetico novo em `research/testes/operacao.test.js`, logo depois
do de `OP-081`, em raiz de `fs.mkdtempSync`.

## Predicoes falsificaveis (escritas ANTES de medir o antes e o depois)

- P1. Contra `tarefas.js` sem a mudanca, o teste novo FALHA em `contexto_pendente -> bloqueada`
  com `INVALID_TRANSITION` (a asercao sem `--oportunidade` espera `BLOQUEIO_SEM_ACHADO` e recebe
  `INVALID_TRANSITION`, porque o portao de `NEXT` vem antes da porta 3).
- P2. Com a mudanca, o teste PASSA: o ator X que abriu `em_revisao` e bloqueou leva a tarefa de
  `contexto_pendente` a `bloqueada` com `--oportunidade`, e o evento grava `ator`, `motivo` e
  `oportunidade`; sem `--oportunidade` da `BLOQUEIO_SEM_ACHADO`; `contexto_pendente -> cancelada`
  continua `INVALID_TRANSITION`; `montando_contexto` por X continua `SEPARACAO_VIOLADA`.
- P3. `npm test` depois: `tests 335`, `pass 333`, `fail 0`, `skipped 2` (base mais 1 teste novo).
- P4. `validar.js` depois: `PASSOU`, sem erro novo; avisos so os 3 preexistentes (o numero de
  documentos pode andar por escrita de outras sessoes).
- P5. `catraca-normativa.js conferir` depois: `PASSOU`, 28 ancoras; as duas linhas ancoradas de
  `tarefas.js` (o `require` de `./catraca-normativa.js` e a chamada `exigirQuorumNivel3(...)`)
  byte a byte iguais.
- P6. `operacao.test.js` "historia e fato, NEXT e politica" e `painel.test.js` (`LATERAIS` =
  `["bloqueada", "devolvida"]`) verdes sem edicao: (b) nao cria chave nova em `NEXT`.

## Varredura feita antes de editar

- `BLOQUEAVEIS` e local a `tarefas.js` (nao exportado): lido so em `tarefas.js:105`.
- `NEXT` e lido por `painel/quadro.js:65` (`LATERAIS` = chaves fora de `STATES`/`TERMINAL`; nenhuma
  chave nova) e, dentro de `tarefas.js`, pela reducao da historia (linha ~551) e por
  `transitionTask` (linha ~1110). `despertar.js` nao importa `NEXT`; so o cita em comentario.
- Norma: `FLUXO.md` §3-ter (linhas 212-219), `DESPERTAR.md` linha 374 e `taxonomia/estados.md`
  (linhas 118-119, 143-147) falam das saidas DE `bloqueada` e dizem que `bloqueada` e saida lateral
  de estados de trabalho; nenhuma diz que tarefa ja julgada so sai de `contexto_pendente` pela
  montagem. Gatilho 6 nao se aplica (conferencia fechada no resultado).

## Limite declarado do bundle

O bundle `bundle:7082d13f-0b6d-4a59-9a4f-1312bf7a06e5` NAO contem os objetos de codigo desta
tarefa. Tamanhos, cada um com a fonte:

- bundle: 515311 bytes [relato: campo `totalBytes` da saida de `montar-contexto.js assemble --task-dir research/tarefas/T-183 --project-root .`, 2026-09-10T21:42:52Z];
- `research/ferramentas/tarefas.js`: 95856 bytes [relato: `wc -c`, 2026-09-10T21:43Z];
- `research/testes/operacao.test.js`: 384654 bytes [relato: `wc -c`, 2026-09-10T21:43Z];
- `research/testes/painel.test.js`: 68875 bytes [relato: `wc -c`, 2026-09-10T21:43Z];
- `research/ferramentas/painel/quadro.js`: 24842 bytes [relato: `wc -c`, 2026-09-10T21:43Z].

Eles sao o que se edita ou o que se protege, e so `operacao.test.js` ja passaria da folga do
orcamento [juizo]. O congelamento deles e o `git hash-object` da base acima; o critico confere o
diff contra esses hashes.
