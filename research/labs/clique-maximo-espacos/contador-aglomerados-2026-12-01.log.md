---
id: research.historico.labs-clique-maximo-espacos-contador-aglomerados-2026-12-01
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/contador-aglomerados-2026-12-01.md
criado_em: 2026-12-01
atualizado_em: 2026-12-01
---

# Histórico — contador-aglomerados-2026-12-01.md

Append-only. Protocolo: `research/governanca/FLUXO.md` §9.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-12-01 | arquiteto | ordem do dono em chat, 2026-11-30 | criacao | pedido do Guilherme (Sim, escreva): contador de a_k pela expansao em aglomerados de log C(G,x) contra peneira e listagem; certo nas 4 linhas conferidas, mais rapido que a listagem no denso (397 contra 3465 ms em G(80,0.95), K=6), perde em G(40,0.7); a_5 de n=160 e 320 nao conferido; de experimentos/contador-aglomerados.js | b2e768db56e0 |
| 2 | 2026-12-01 | arquiteto | ordem do dono em chat, 2026-12-01 | extensao | pedido do Guilherme: conferir o a_5 dos grafos maiores; listagem independente com bitsets (experimentos/conferir-a5-bitset.js) deu a_1..a_5 iguais em G(160,0.95) e G(320,0.98); ela vence os aglomerados em n=160 (418 contra 653 ms) e perde em n=320 (19442 contra 580 ms), entao a leitura de velocidade foi ajustada | 79f352e9ec61 |
| 3 | 2026-12-01 | arquiteto | ordem do dono em chat, 2026-12-01 | extensao | pedido do Guilherme: mais sementes e grafos maiores; continuacao em contador-aglomerados-escala-2026-12-01 (35/35 grafos conferidos, n ate 2560); esta nota nao muda, scripts dela passaram a exportar funcoes sem mudar a saida | 79f352e9ec61 |
| 4 | 2026-12-03 | arquiteto | ordem do dono em chat, 2026-12-03 | extensao | pedido do Guilherme (Sim, registre): linha de contagem marcada como instrumento (AGENTS.md 2.13), sem tocar o delta da fronteira; OP-1060 registra a falta de fronteira propria e de comparacao com contadores publicados | 9c26c343082c |
| 5 | 2026-12-08 | arquiteto | triagem-op1063-2026-12-07 | extensao | OP-1063: nota; linhas G(160)/G(320) repetem o ciclo; conferências 10 de 10 nas 3 sementes mulberry32 | b7d8d6d77006 |
