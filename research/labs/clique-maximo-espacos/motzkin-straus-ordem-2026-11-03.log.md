---
id: research.historico.labs-clique-maximo-espacos-motzkin-straus-ordem-2026-11-03
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/motzkin-straus-ordem-2026-11-03.md
criado_em: 2026-11-03
atualizado_em: 2026-11-03
---

# Histórico — motzkin-straus-ordem-2026-11-03.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-11-03 | arquiteto | pedido do dono em chat, 2026-11-03 | criacao | ideia do Guilherme (densidade maxima esconde o maior clique) ligada a Motzkin-Straus; mede a areia do replicador como ordem e piso da MCQ no pior caso, de experimentos/motzkin-straus-ordem.js: replicador completo morre pelo custo, ordem-oraculo e a melhor, versoes baratas nao batem o grau | 659b4f66be31 |
| 2 | 2026-11-03 | arquiteto | pedido do dono em chat, 2026-11-03 | extensao | pedido do Guilherme: procurar ordem tao barata quanto o grau perto do oraculo; acrescenta vizinhos, nucleo e triangulos ao script com custo cobrado e tres sementes adversariais: nucleo e vizinhos batem o grau em n=14 e 18 e crescem mais devagar, perdem em n<=6, triangulos perde; ruido do adversario do tamanho da diferenca | f5937043a96c |
| 3 | 2026-11-03 | arquiteto | pedido do dono em chat, 2026-11-03 | correcao | pedido do Guilherme: adversario mais forte (3000 trocas, piscina cruzada) em n=14..26, tres sementes; corrige a secao anterior: vantagem de nucleo e vizinhos em n=14 e 18 nao se reproduziu, grau ganha ali; em n=22 e 26 nucleo vence o grau com folga e cresce como o oraculo | a61c1e58b2dd |
| 4 | 2026-11-03 | arquiteto | revisao propria no mesmo turno | correcao | item 1 da secao do adversario forte dizia 'vale nas tres sementes' e logo depois apontava a excecao da semente 4242; texto ajustado para nao se contradizer | 4b065b113675 |
| 5 | 2026-12-08 | arquiteto | triagem-op1063-2026-12-07 | extensao | OP-1063: nota na Leitura 1 de 3000 trocas; com mulberry32 o item vale em n=26 e não em n=22 (vizinhos 3838 contra nucleo 4325) | bb3e1473bb1a |
