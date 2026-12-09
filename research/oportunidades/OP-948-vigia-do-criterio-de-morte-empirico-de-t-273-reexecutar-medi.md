---
id: OP-948
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: T-273
papel_alvo: diretor
criado_em: 2026-10-27
atualizado_em: 2026-12-09
---

# OP-948 — Vigia do criterio de morte empirico de T-273: reexecutar medir_aresta_t273.js ate 20 tarefas pela rota direta

## Oportunidade

O criterio de morte de T-273 tem uma clausula empirica que ficou PENDENTE (`veredito: PENDENTE: 0 de 20`): reexecutar `node research/tarefas/T-273/outbox/codigo/medir_aresta_t273.js` quando houver 20 tarefas pela rota direta `contexto_pronto -> executando` e decidir se a contagem de `contexto_pronto -> reivindicada` por tarefa cai de 1 para 0 e se `reivindicada -> executando` acima de 5 min some nelas.

## Por que vale

Sem o vigia a clausula fica pendente para sempre e a aresta passa a valer por teste, nao por efeito medido. Origem: RES-T-273 secao 6 e RC-T-273 (criada pelo critico-T273-s1).

## Custo estimado

Um comando por rodada; so e caro se alguem reexecutar antes de haver 20 tarefas (o script devolve PENDENTE).

## Critério de morte

Morre se o script, com 20 ou mais tarefas pela aresta, devolver contagem `contexto_pronto -> reivindicada` igual a 0 e nenhuma `reivindicada -> executando` acima de 5 min (vira resultado positivo e encerra) ou o inverso (a aresta falha o criterio de T-273).

## Busca de duplicata

Nao reconferido por integrador-T273-s1 com busca propria; o critico registrou a OP sem duplicata na criacao (RC-T-273, secao Oportunidades). Diretor decide.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
