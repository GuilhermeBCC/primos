---
id: OP-964
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
origem: T-279 outbox/propostas.md #2, confirmada por critico-T279-s1
criado_em: 2026-10-29
atualizado_em: 2026-10-29
---

# OP-964 — pareceresEm varre research/ inteira a cada chamada (T-279)

## Oportunidade

`pareceresEm` (research/ferramentas/revisao-critica.js) varre e parseia todo research/ por consulta; um indice unico por varredura reduziria o custo de medicoes sobre pareceres.

## Por que vale

`medir_t279.js` chamou `pareceresEm` uma vez por tarefa citada e a execucao levou cerca de 3 min de parede (relato do executor em RES-T-279 §6; o critico reproduziu cerca de 3 min em RC-T-279). Custo por chamada isolada nao foi medido (propostas.md #2). Ao nao fazer, toda medicao futura sobre pareceres paga a varredura inteira.

## Custo estimado

Pequeno: indice em memoria por processo em `varrerPareceres`; exige parecer do critico por tocar ferramenta do fluxo.

## Critério de morte

Falha se, medido isoladamente, o tempo por chamada de `pareceresEm` for menor que 100 ms ou o indice nao reduzir o tempo total de `medir_t279.js` em pelo menos metade; limiares propostos.

## Busca de duplicata

Origem: propostas.md #2 de T-279. Duplicata nao buscada alem da fila na criacao; fica para a triagem.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
