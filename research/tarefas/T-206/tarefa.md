---
id: T-206
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-206
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 2
criterio_de_morte: falha se, depois do conserto, uma tarefa nova criada de oportunidade com `## Oportunidade` acima de 400 caracteres ainda produzir `## Objetivo` sem marcador de corte ou cortado no meio de uma palavra, ou se uma oportunidade abaixo do limite produzir objetivo diferente do de hoje.
criado_em: 2026-09-25T01:45:49.538Z
atualizado_em: 2026-09-25T12:38:10.120Z
---

# T-206 — planejar.js grava o objetivo da tarefa cortado a 400 caracteres no meio da palavra e sem marcador (OP-754)

## Objetivo

Depois do conserto, uma tarefa criada por planejar.js a partir de oportunidade com `## Oportunidade` acima do limite tem `## Objetivo` cortado em fronteira de palavra e com marcador de corte visivel (ou nao cortado), e as tarefas abaixo do limite saem identicas as de hoje.

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-754-*.md (medida em T-179). Entradas: research/ferramentas/planejar.js linha 371 (`.slice(0, 400)`, grep em 2026-09-24), research/testes/planejar.test.js. Saidas: copia corrigida e teste na outbox, com um caso acima e um abaixo do limite. NAO fazer: nao reescrever o `## Objetivo` de tarefas ja criadas (sao historico); nao mudar tituloDeTarefa nem o criterio de morte gravado. NAO promover claim, nao classificar, nao escrever em legacy/ nem em fontes-legadas/ (a barra e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador). Criterio de aceitacao: a entrega declara o que mediu (com comando e saida), o que nao mediu, e o limite do que afirma; npm test e npm run research:preflight rodados depois da mudanca, com a saida registrada.
