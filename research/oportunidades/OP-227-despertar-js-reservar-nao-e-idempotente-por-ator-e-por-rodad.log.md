---
id: research.historico.oportunidades-op-227-despertar-js-reservar-nao-e-idempotente-por-ator-e-por-rodad
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-227-despertar-js-reservar-nao-e-idempotente-por-ator-e-por-rodad.md
criado_em: 2026-08-19
atualizado_em: 2026-08-19
---

# Histórico — OP-227-despertar-js-reservar-nao-e-idempotente-por-ator-e-por-rodad.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-19 | sistema | T-073, montagem de agente-1 em 2026-08-20 | criacao | achado em T-073, montagem de agente-1 em 2026-08-20: despertar.js --reservar nao e idempotente por ator e por rodada: duas chamadas do mesmo agente-1 no intervalo de 37s reservaram T-072 e T-073, e a proibicao de encadear ordem so existe como prosa em DESPERTAR.md secao 7 | 077276eb359f |
| 2 | 2026-08-19 | montador-contexto | manual | correcao | corpo preenchido pelo montador de T-073 no mesmo ato do registro: a medicao dos dois eventos 000002 de T-072 e T-073, a distincao de eixo contra OP-030/OP-037 e o criterio de morte | a7755a217523 |
| 3 | 2026-08-25 | arquiteto | OP-267 | consolidacao | OP-267 mediu uma segunda ocorrencia da mesma reserva nao idempotente e foi consolidada nesta causa-raiz anterior. | 7c62b0353d69 |
| 4 | 2026-08-26 | arquiteto | OP-227 e OP-327 | correcao | encerrada ao priorizar contexto_pendente sobre criada: a segunda reserva continua a montagem iniciada em vez de abrir outra tarefa, sem inventar janela temporal de rodada | cd603d3807f8 |
