---
id: OP-529
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: T-128 outbox/propostas.md item 1
papel_alvo: diretor
criado_em: 2026-08-31
atualizado_em: 2026-08-31
---

# OP-529 — T-130 e T-128 tem o mesmo objeto e nasceram por dois canais de admissao que nao se consultam: ordem direta do dono e confirmacao de proposta de outbox

## Oportunidade

T-130 e T-128 nomeiam o mesmo ato — dar a `migrar.js` o comando que promove entidade para `migrada` — e nasceram no mesmo dia por dois canais que nao se consultam: T-128 por ordem direta do dono, T-130 pelo revisor de T-126 confirmando a proposta equivalente. Uma das duas e trabalho ja entregue.

## Por que vale

O cruzamento nao e erro de ator: ordem direta e confirmacao de proposta sao dois canais legitimos de admissao, e nenhum le a fila do outro antes de criar. Vai repetir toda vez que o dono mandar fazer algo que ja esta proposto numa outbox pendente de revisao. Sem registro, o custo aparece so como tarefa duplicada na fila e alguem gasta uma rodada descobrindo que o trabalho ja existe.

## Custo estimado

Baixo para registrar; o conserto (fazer `createTask` procurar titulo ou objeto equivalente entre as tarefas vivas antes de cunhar ID) e de meia rodada. O que o torna caro e decidir o que conta como 'mesmo objeto' sem produzir falso positivo que barre tarefa legitima.

## Critério de morte

Se uma varredura das tarefas vivas nao encontrar nenhum outro par com objeto equivalente admitido por canais distintos, o achado e caso unico e nao sustenta mecanismo — vira nota em T-128 e a oportunidade se encerra.

## Busca de duplicata

Buscado em `research/oportunidades/` por 'duplicata' e por 'T-130'; nada encontrado. O registro nasce da proposta 1 da outbox de T-128, escrita pelo executor e confirmada por agente-3 em 2026-08-31.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
