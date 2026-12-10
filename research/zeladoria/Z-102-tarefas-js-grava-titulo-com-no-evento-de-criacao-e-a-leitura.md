---
id: Z-102
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: promovida
alvo: tarefas.js
origem: planejador-OP962-964-s1, criacao da tarefa de OP-962 em 2026-10-31
ator_fechamento: sub-orq1210-d
op: OP-1087
criado_em: 2026-10-31
atualizado_em: 2026-12-10
---

# Z-102 — tarefas.js grava titulo com ' #' no evento de criacao e a leitura o trunca como comentario: a cadeia de eventos reprova com Hash invalido no evento 1 (T-282, 1a tentativa)

## O que esta errado

`createTask` (`research/ferramentas/tarefas.js`, perto da linha 1157) grava `titulo` cru no front matter do evento 1, e `eventFromFile` (perto da linha 575-595) le o campo como YAML simples em que ` #` abre comentario: titulo com ` #` volta truncado, o hash recalculado diverge e `readTask`/`verify` falham com `Hash invalido no evento 1`, sem que nada tenha sido adulterado. Reproduz com o script `C:/Users/guilh/AppData/Local/Temp/claude/C--Users-guilh-projects-javascript-primos/03455fda-cf03-4d8f-8aba-9c4e4c0112a6/scratchpad/repro-z102.js`, rodado em 2026-10-31 sobre raiz temporaria: titulo `titulo sem cerquilha` devolve `verifyEvents: ok`; titulo `refutacao (x): #k-CNF em 2^n` devolve `Hash invalido no evento 1.` Origem do caso real: o H1 de OP-962 contem ` #k-CNF`, `planejar.js` o passou a `createTask`, e a primeira T-282 nasceu com cadeia corrompida (tarefa recem-criada, nao tracked, removida e recriada com titulo sem cerquilha pelo planejador; o evento de criacao nao se corrige por causa da cadeia). Nao medi quantas das 282 tarefas existentes tem ` #` no titulo gravado.

## O menor conserto

Hipotese, nao testada: `createTask` recusa (ou escapa) titulo com ` #` na porta de criacao, ou `eventFromFile` passa a ler `titulo` entre aspas; qualquer das duas exige teste novo de regressao com o titulo do caso. Tarefa pode ser feita na zeladoria; `tarefas.js` esta parcialmente ancorado por `catraca-normativa.js` (duas linhas), entao o conserto preserva essas linhas.
