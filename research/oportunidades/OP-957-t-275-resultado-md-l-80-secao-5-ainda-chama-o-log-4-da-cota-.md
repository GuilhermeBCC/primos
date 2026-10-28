---
id: OP-957
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aberta
origem: T-275 / RC-T-275-r2
criado_em: 2026-10-27
atualizado_em: 2026-10-27
---

# OP-957 — T-275 resultado.md l.80 (secao 5) ainda chama o log_4 da cota GPT 5.6 Sol de anomalia, contra a secao 1.2 corrigida

## Oportunidade

A frase da seção 5 (l.80) de `research/tarefas/T-275/outbox/resultado.md`, "o `log_4` da cota GPT 5.6 Sol ficou como anomalia", contradiz a seção 1.2 da mesma entrega, que a retirou como erro de comparação (Sol/FGKMT = t/(ln t)^2, t = log_3 X, cresce sem limite; RC-T-275 achado 2).

## Por que vale

Quem ler só as limitações herda uma anomalia que não existe. Não altera classificação nem o critério de morte; é menor de atribuição. T-275 foi fechada sem nova devolução (precedente T-273) e o resultado é registro congelado, então a correção fica aqui.

## Custo estimado

Uma frase em arquivo congelado; nota datada em vez de reescrita (AGENTS.md 2.4).

## Critério de morte

Morre se `grep -n anomalia research/tarefas/T-275/outbox/resultado.md` mostrar a frase da l.80 retirada ou anotada, ou se T-275 for reaberta e reentregue.

## Busca de duplicata

`ls research/oportunidades | grep -E "OP-95[3-6]"`: OP-953..956 tratam de nota em draft, defeito de EH, linha de base gulosa e vão de literatura; nenhuma trata desta frase.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
