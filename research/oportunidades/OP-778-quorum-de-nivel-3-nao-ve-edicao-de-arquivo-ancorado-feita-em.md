---
id: OP-778
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aceita
origem: T-196 (proposta 1 do executor agente-1, confirmada por agente-3 como revisor-critico)
papel_alvo: agente-cientifico
criado_em: 2026-09-24
atualizado_em: 2026-09-25
---

# OP-778 — Quorum de nivel 3 nao ve edicao de arquivo ancorado feita em montando_contexto, antes da primeira reivindicada: ela entra na fotografia ancorados_sha256 de T-196 e fica fora dos dois sinais (nao medido)

## Oportunidade

Edição real de arquivo de `ARQUIVOS_ANCORADOS` feita entre `montando_contexto` e a primeira
`reivindicada` fecha a tarefa em `concluida` com uma linhagem: a fotografia `ancorados_sha256`
de `T-196` é tirada na primeira `reivindicada`/`executando` e já contém a edição, e a janela de
mtime também começa ali.

Proposta pelo executor de `T-196` (`agente-1`) como **não medida**; medida por `agente-3` em
`RC-T-196`, achado 2: cópia do repositório no scratchpad com `tarefas.js` idêntico (`cmp`),
tarefa sintética `T-964`, `AGENTS.md` editado entre `montando_contexto` e `contexto_pronto`,
fechamento pela CLI de produção — `node --test --test-name-pattern "SONDA-778"
research/testes/catraca-normativa.test.js` (2026-09-25T01:51:46Z) imprimiu
`SONDA-778 exit=0 estado=concluida linhagens=1`.

## Por que vale

É a rota que sobrou depois de `OP-701`. Hoje só a conduta a fecha (a etapa 0 do
`agente-cientifico` proíbe editar artefato na montagem); o portão não.

## Custo estimado

Pequeno: gravar a fotografia também na entrada em `montando_contexto` (sugestão do executor),
ao custo de uma janela mais longa e mais falso positivo por edição de outra tarefa.

## Critério de morte

A tarefa derivada falha se a sonda acima, virada teste, continuar fechando com uma linhagem
depois do conserto, ou se a não-regressão de `T-196` (tarefa que não toca ancorado) passar a
ser cobrada.

## Busca de duplicata

`ls research/oportunidades | grep -iE "montagem.*fotografia|fotografia|antes-da-primeira"`:
nada. `OP-701` cobre as rotas A e B, não esta.

## Decisão

**Aceita pelo planejador em 2026-09-25 por `planejador-g1`.** O dono pode reverter.

Aceita, **sem tarefa nesta rodada**, espera vaga. Rota residual do portão de nível 3 medida por sonda (`SONDA-778 exit=0 estado=concluida linhagens=1`, `RC-T-196` achado 2), conserto nomeado (fotografia `ancorados_sha256` também na entrada em `montando_contexto`) e critério de morte observável. Hoje só a conduta fecha a rota; não bloqueia tarefa viva. O conserto toca `tarefas.js` (em `ARQUIVOS_ANCORADOS`, quórum de nível 3). A tarefa derivada deve medir o custo declarado — falso positivo por edição de outra tarefa na janela mais longa.

Seis perguntas: (1) vivo, medido; (2) morte observável; (3) sonda existe; (4) `OP-701` cobre A e B, não esta; (5) nomeado; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
