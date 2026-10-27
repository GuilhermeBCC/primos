---
id: OP-947
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: aberta
origem: T-272 (revisor-integrador, integrador-T272-s1)
criado_em: 2026-10-26
atualizado_em: 2026-10-26
---

# OP-947 — T-273 e T-274 criadas sem apontar RC-T-272 nem as correcoes de escopo de B e A

## Oportunidade

`tarefa.md` de T-273 e de T-274 (leitura com `grep -c RC-T-272`: 0 ocorrencias em `tarefa.md` e em `eventos/000001`) nao cita o parecer RC-T-272 e carrega como motivo os ganhos que o parecer corrige (195 transicoes de B; 42 de A como numero, sem o teto e o minimo desconhecido), de modo que o executor que as montar nao e levado a ler o parecer, que o bundle exclui por manifesto.

## Por que vale

O parecer RC-T-272 (achados 1 a 3, maior) diz que B e correcao de OP-935/OP-937 com ganho de 7 a 15 rodadas e rival (elevar `CLAIM_TTL_MS`) nao excluido, e que A e teto de 42. Sem o ponteiro, T-273 implementa B sem comparar com a alternativa de TTL e T-274 mede a queda de 30% contra premissa que o parecer chamou de teto. `tarefa.md` nao tem historico a parte, e `reescopo` so existe em `bloqueada`; o conserto barato e que o cientista de cada tarefa inclua RC-T-272 e a outbox corrigida de T-272 no manifesto de montagem (etapa 0).

## Custo estimado

Uma linha no manifesto de montagem de cada tarefa, mais a leitura do parecer. Cara so se exigir `bloqueada` + `reescopo` das duas tarefas.

## Critério de morte

Morre se o bundle congelado de T-273 e o de T-274 contiverem RC-T-272 (ou a outbox de T-272 reentregue com o escopo corrigido), conferido por `ls tarefas/T-27{3,4}/bundle/arquivos` e `grep -c RC-T-272` nos manifestos; ou se o parecer for incorporado ao `tarefa.md` por reescopo antes da montagem.

## Busca de duplicata

Origem: leitura de `tarefas/T-273/tarefa.md` e `tarefas/T-274/tarefa.md` pelo integrador-T272-s1 (item 3 da conformidade de T-272). Duplicata nao buscada alem de OP-945/OP-946/Z-101 (outros assuntos); a triagem confere.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
