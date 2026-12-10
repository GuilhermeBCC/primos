---
id: OP-1087
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
origem: zeladoria Z-102 e Z-103 (rodada sub-orq1210-d)
papel_alvo: planejador
criado_em: 2026-12-10
atualizado_em: 2026-12-10
---

# OP-1087 — tarefas.js: titulo com ' #' corrompe a cadeia de eventos na criacao (Z-102) e latencia de transition/pareceresEm sem medida (Z-103)

## Oportunidade

Se `createTask` recusar ou escapar titulo com ' #' (ou `eventFromFile` ler `titulo` entre aspas), a cadeia de eventos deixa de reprovar com 'Hash invalido no evento 1' em tarefa recem-criada; a latencia de `transition`/`pareceresEm` (Z-103) e medida antes de decidir restringir a varredura a research/revisoes.

## Por que vale

Z-102 reproduziu o defeito (relato do item, nao reproduzido por mim): titulo `refutacao (x): #k-CNF em 2^n` gera `Hash invalido no evento 1`; T-282 nasceu corrompida uma vez. Z-103 nao tem corpo preenchido: o achado de T-281 propostas.md #2 precisa de medicao.

## Custo estimado

Pequeno para Z-102 (uma guarda mais teste de regressao; tarefas.js e parcialmente ancorado pela catraca, preservar as duas linhas). Z-103 exige medir tempo por fase.

## Critério de morte

Z-102: titulo com ' #' passa a criar cadeia que `verifyEvents` aceita, ou o script de reproducao ainda reprova depois do conserto. Z-103: a medicao mostra que `pareceresEm` e menos que a fracao de tempo que justificaria o conserto.

## Busca de duplicata

Zeladoria: `grep -n -i cerquilha` em research/ferramentas/tarefas.js e research/testes/*.js nao achou conserto nem teste de Z-102 (leitura sem controle positivo). Z-100 e Z-101 sao outro defeito, ja fechado por T-309.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
