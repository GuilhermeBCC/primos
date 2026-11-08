---
id: research.historico.labs-clique-maximo-espacos-meio-a-meio-2026-11-08
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/meio-a-meio-2026-11-08.md
criado_em: 2026-11-08
atualizado_em: 2026-11-08
---

# Histórico — meio-a-meio-2026-11-08.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-11-08 | arquiteto | ordem do dono em chat, 2026-11-08 | criacao | pergunta do Guilherme: o que falta para ganhar? leitura do lab (X3, X7, X15) e rota meio a meio: numero por vertice de n/2 bits, AND, tabela 2^(n/2); 59/59 contra forca bruta; omega=n/2 em K_n-emparelhamento ate n=40; saida de experimentos/meio-a-meio-contagem.js | cc46b2ff83d1 |
| 2 | 2026-11-08 | arquiteto | ordem do dono em chat, 2026-11-08 | extensao | escolha do Guilherme: testar a particao; guloso + crescer A enquanto o custo cai; 160/160 contra forca bruta; ganha 201.93x em G(44,0.5), perde 0.44x em K_n; pior caso continua 2^(n/2); saida de experimentos/meio-a-meio-particao.js | e78153d0e4b1 |
| 3 | 2026-11-08 | arquiteto | ordem do dono em chat, 2026-11-08 | extensao | escolha do Guilherme: tabela so ate omega (preguicosa, com memoria) + corte no lado A; 306/306 contra forca bruta; tabela cai para 22 estados em K_n-emp; gargalo vira cliques de A (3^11); saida de experimentos/meio-a-meio-omega.js | 8e4ac1d729f5 |
| 4 | 2026-11-08 | arquiteto | gancho numeros-sem-fonte, 2026-11-08 | correcao | corrige razoes contra o B&B (3480 escrito de cabeca; medido 3483) e cita o comando que as produz | 002f94b05775 |
| 5 | 2026-11-08 | arquiteto | ordem do dono em chat, 2026-11-08 | extensao | escolha do Guilherme: atacar o lado A; corte por omega dos candidatos via tabela preguicosa em A; 306/306; K_n-emp 177169 -> 54; comparado por operacoes (X23) com B&B com cores: ganha em n=40,44, margem 2.16x no denso; unidade ainda nao justa; saida de experimentos/meio-a-meio-omega-a.js | 23e3397d3a06 |
| 6 | 2026-11-08 | arquiteto | ordem do dono em chat, 2026-11-08 | extensao | pedido do Guilherme: comparacao justa (mesma unidade de palavra) com B&B por coloracao em bits; 180/180; BBMC ganha em aleatorios e plantado (67.5x em G(56,0.9)), meio a meio so ganha em K_n-emp (ate 1.47x); a vantagem anterior vinha da unidade; saida de experimentos/meio-a-meio-vs-bbmc.js | ffe74afe33c5 |
| 7 | 2026-11-08 | arquiteto | ordem do dono em chat, 2026-11-08 | extensao | escolha do Guilherme: hibrido cores + memoria de B; 180/180; perde para BBMC em toda linha (1.76x a 48.60x); memoria acerta no maximo 5 vezes; fecha a linha meio a meio para so omega; saida de experimentos/meio-a-meio-hibrido.js | 5f971715130d |
