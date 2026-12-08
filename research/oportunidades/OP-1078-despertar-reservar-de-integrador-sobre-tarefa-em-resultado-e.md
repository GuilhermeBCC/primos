---
id: OP-1078
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
origem: T-325, sub-integ-w, 2026-12-08
papel_alvo: diretor
criado_em: 2026-12-08
atualizado_em: 2026-12-08
---

# OP-1078 — despertar --reservar de integrador sobre tarefa em resultado_entregue com parecer ja escrito abre em_revisao em nome do integrador, que fica barrado (QUORUM_INSUFICIENTE) de devolver ou concluir a mesma tarefa

## Oportunidade

Se `despertar --reservar` oferece a integrador a tarefa em `resultado_entregue` com parecer ja escrito, o evento `resultado_entregue -> em_revisao` fica gravado com o ator do integrador e a separacao (`QUORUM_INSUFICIENTE`) o impede de devolver ou concluir.

## Por que vale

Em T-325 (eventos 000007 e 000008, ator sub-integ-w), `tarefas.js transition --status devolvida --ator sub-integ-w` foi recusado. Sem corrigir, a tarefa em `em_conformidade` precisa de segundo integrador e cada integrador reservado gasta o ator.

## Custo estimado

Baixo: ajuste de ordem em despertar.js (nao reservar integrador sobre tarefa sem em_revisao aberto por outro ator, ou deixar a abertura ao critico).

## Critério de morte

Morre se despertar passar a abrir em_revisao so em nome de ator que nao e o integrador, ou se a leitura de despertar.js mostrar que o evento 000007 foi causado por outra rota.

## Busca de duplicata

Nao feita por grep neste ato (leitura do estado de T-325 apenas); verificar OP de despertar/em_revisao antes de aceitar.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
