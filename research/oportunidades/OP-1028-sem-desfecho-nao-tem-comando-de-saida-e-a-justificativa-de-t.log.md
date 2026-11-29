---
id: research.historico.oportunidades-op-1028-sem-desfecho-nao-tem-comando-de-saida-e-a-justificativa-de-t
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-1028-sem-desfecho-nao-tem-comando-de-saida-e-a-justificativa-de-t.md
criado_em: 2026-11-28
atualizado_em: 2026-11-28
---

# Histórico — OP-1028-sem-desfecho-nao-tem-comando-de-saida-e-a-justificativa-de-t.md

Append-only. Protocolo: `research/governanca/FLUXO.md` §9.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-11-28 | sistema | RC-T-311 e T-311/outbox/propostas.md | criacao | achado em RC-T-311 e T-311/outbox/propostas.md: sem_desfecho nao tem comando de saida e a justificativa de T-311 o chama de reversivel | 173118762c1c |
| 2 | 2026-11-28 | revisor-critico | critico-T311-s1 | extensao | corpo preenchido a partir da proposta 1 de T-311 e do achado 1 de RC-T-311; busca de duplicata declarada como nao feita | ad95e3072fc3 |
| 3 | 2026-11-29 | planejador | oportunidades.js aceitar | reclassificacao | Criterio de morte nao disparou: grep em oportunidades.js mostra ORIGENS_QUE_ENCERRAM sem sem_desfecho e nenhuma aresta de saida; FLUXO secao 7 e DEC-006 declaram o custo e dizem 'ate a saida existir', logo a norma admite a saida. Bloqueia OP-681 (pedido do dono). | 91b3476c28b7 |
| 4 | 2026-11-29 | planejador | planejar.js | reclassificacao | triada por sub-orq-m; aceita pelo planejador e encaminhada para T-315; sem esta marca a oportunidade voltaria a ser candidata na proxima rodada | 2dac28606d73 |
| 5 | 2026-11-29 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/tarefas/T-315/outbox/resultado.md — sub-orq-p: node --test research/testes/oportunidades-saida-sem-desfecho.test.js -> tests 3, pass 3, fail 0 (vermelho antes: 2 de 3 contra a versao anterior, pelo parecer de sub-orq-o); catraca-normativa quorum --id T-315 -> ATINGIDO, 3 linhagens (executor sub-orq-n, critico sub-orq-o, integrador sub-orq-p); preflight PASSOU; resultado produzido por sub-orq-n; T-315 concluida | 409408c9dbfa |
