---
id: research.historico.oportunidades-op-312-a-guarda-executor-montador-de-tarefas-js-444-esta-chaveada-n
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-312-a-guarda-executor-montador-de-tarefas-js-444-esta-chaveada-n.md
criado_em: 2026-08-20
atualizado_em: 2026-08-20
---

# Histórico — OP-312-a-guarda-executor-montador-de-tarefas-js-444-esta-chaveada-n.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-20 | sistema | T-083 (agente-2, despertar --reservar em 2026-08-20T20:0xZ) | criacao | achado em T-083 (agente-2, despertar --reservar em 2026-08-20T20:0xZ): a guarda executor != montador de tarefas.js:444 esta chaveada no ESTADO reivindicada e nao no degrau contexto_pronto -> reivindicada, e alcanca tambem devolvida -> reivindicada: o despertar serve a ordem de conserto ao executor original de T-083 e o --reservar estoura, gastando a rodada inteira | fca7a09dbfd2 |
| 2 | 2026-08-20 | sistema | T-083 (agente-2) | correcao | corpo preenchido por agente-2 no mesmo ato do registro: oportunidade falseavel, medicao do incidente (despertar serviu T-083 com recusadas vazia e --reservar saiu exit=1 sem mover o estado), custo de rodada medido em copia da fila (T-086 era a ordem seguinte), custo estimado com as duas alternativas de conserto, criterio de morte nas duas direcoes, e busca de duplicata contra OP-125, OP-241 e OP-269 | b8f752cd74af |
| 3 | 2026-08-25 | arquiteto | priorizacao operacional do dono; regressao OP-312 em 2026-08-25 | reclassificacao | Encerramento apos corrigir a guarda no degrau contexto_pronto -> reivindicada e adicionar regressao bilateral: retomada pos-devolucao passa sem liberar a primeira execucao pelo montador. | 9a3b967c9288 |
