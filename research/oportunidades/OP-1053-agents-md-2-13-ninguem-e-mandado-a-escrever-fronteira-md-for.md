---
id: OP-1053
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aberta
origem: RC-T-319
criado_em: 2026-12-02
atualizado_em: 2026-12-02
---

# OP-1053 — AGENTS.md 2.13: ninguem e mandado a escrever fronteira.md fora do caso diretor/lab (tarefa do dono, chat, curador)

## Oportunidade

A §2.13 de `AGENTS.md` manda que toda linha tenha `fronteira.md`, mas só o diretor (lab) e o agente-cientifico (§0.2, que a confere e não a cria) recebem ordem de escrevê-la; tarefa criada pelo dono, exploração em chat e abertura de lab pelo `curador` ficam sem papel nomeado (RC-T-319 achado 1, maior).

## Por que vale

Sem executor nomeado, a regra falha exatamente nos casos que a motivaram (ideia do dono e exploração em chat, OP-1051). Conserto mínimo apontado pelo crítico: dizer em §2.13 e em `agente-cientifico.md` §0.2 que quem executa a primeira linha sem fronteira a escreve antes, e incluir `curador.md`.

## Custo estimado

Uma tarefa de norma: editar §2.13 (nível 3, quórum de 3 linhagens), `agente-cientifico.md` §0.2 e `curador.md`, com histórico.

## Critério de morte

Morre se, depois do conserto, tarefa criada pelo dono ou exploração em chat ainda puder começar sem que algum papel nomeado tenha a ordem de escrever a fronteira, ou se o conserto exigir decisão humana para abrir linha (diretriz 3).

## Busca de duplicata

`ls research/oportunidades | grep -E "OP-105[0-9]"`: OP-1051 (origem), OP-1052 (cobrança em código; não cobre a atribuição de papel), esta e OP-1054 (definições). Nenhuma duplica. Origem: RC-T-319 achado 1.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
