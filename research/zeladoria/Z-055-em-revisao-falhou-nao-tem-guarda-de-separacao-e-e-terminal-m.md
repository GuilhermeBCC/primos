---
id: Z-055
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: promovida
alvo: tarefas.js
origem: RC-T-108
ator_fechamento: agente-1
op: OP-639
criado_em: 2026-09-06
atualizado_em: 2026-09-06
---

# Z-055 — em_revisao -> falhou nao tem guarda de separacao e e terminal: medido com --dry-run que agente-3, juiz de merito de T-108 por ter aberto em_revisao no evento 000015, recebe ok:true para fechar a tarefa sozinho; a guarda de tarefas.js alcanca so concluida e devolvida, e e a mesma aresta que OP-406 fechou em em_conformidade->concluida

## O que esta errado

`research/ferramentas/tarefas.js`, bloco `QUORUM_INSUFICIENTE` de `exigirSeparacao`: a guarda
testa `status === "concluida" || status === "devolvida"`, entao a aresta terminal
`em_revisao -> falhou` (`NEXT.em_revisao.add("falhou")`) nao e coberta e o proprio juiz de
merito a atravessa sozinho — confirmado por `--dry-run` em `T-108`, onde `agente-3` (evento
`000015`) recebe `ok: true` e o executor `agente-2` recebe `[SEPARACAO_VIOLADA]`.

## O menor conserto

Nao cabe num ato de zeladoria. Os dois consertos possiveis se contradizem dentro do proprio
arquivo — o comentario de `NEXT.em_revisao.add("falhou")` entrega a aresta ao juiz de merito
("merito reprovado encerra na hora"), o comentario de `em_revisao -> bloqueada` diz que
"`falhou` e decisao do integrador", e `OP-362` ja decidiu pela primeira leitura. Escolher
entre elas e decidir como `AGENTS.md` §2.5 se aplica a um degrau terminal de merito, o que e
norma e nao e do zelador. Promovido em `OP-639`.
