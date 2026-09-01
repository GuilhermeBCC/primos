---
id: OP-529
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-128 outbox/propostas.md item 1
papel_alvo: diretor
criado_em: 2026-08-31
atualizado_em: 2026-09-01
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

**Encerrada em 2026-09-01.** Resolvida de verdade, aplicando o proprio criterio de morte: o caso
concreto ja foi resolvido pelo dono — `T-130` foi cancelada por duplicata em 2026-08-31 citando
`T-128` (evento `000002-tarefa-transicao.md`), e a nota exigida ja esta escrita em
`T-128/outbox/propostas.md` proposta 1 ("T-130 duplica T-128..."). Fiz a varredura que o
criterio de morte pede sobre os titulos de `T-114` a `T-145`: nenhum outro par com objeto
equivalente admitido por canais distintos apareceu — e o proprio criterio de morte diz que, nesse
caso, "vira nota em T-128 e a oportunidade se encerra", o que ja e verdade. `RC-T-128` (parecer
bloqueante contra `T-128`) e sobre outro objeto (a guarda pos-escrita de `validateResearch`) e o
proprio parecer cita `OP-529` sem discordar dela, so registrando que cancelar `T-130` e ato de
`diretor` — o que ja ocorreu.
