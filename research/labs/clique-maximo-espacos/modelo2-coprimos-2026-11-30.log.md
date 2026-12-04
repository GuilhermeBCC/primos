---
id: research.historico.labs-clique-maximo-espacos-modelo2-coprimos-2026-11-30
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/modelo2-coprimos-2026-11-30.md
criado_em: 2026-11-30
atualizado_em: 2026-11-30
---

# Histórico — modelo2-coprimos-2026-11-30.md

Append-only. Protocolo: `research/governanca/FLUXO.md` §9.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-11-30 | arquiteto | pedido do Guilherme em chat, 2026-11-30 | criacao | pedido do Guilherme em chat: aprofundar o modelo 2 (coprimalidade); Toth bate nos inteiros (razao 1,0034-1,0100 em N=400), contador por mascara nao comprime em grafo aleatorio (estados = cliques + 1) e comprime nos inteiros (2^pi(N) estados, 737,3 cliques/estado em N=60); produto de probabilidades so vale nos inteiros; saida de experimentos/modelo2-coprimos.js 1 | 53e20fa9eafe |
| 2 | 2026-11-30 | arquiteto | pedido do Guilherme em chat, 2026-11-30 | correcao | pedido do Guilherme em chat (medir as hipoteses 3 e 4): (a) CORRECAO da secao D - o contador reaproveitava arrays ao copiar o mapa e mascara 0 somava no proprio estado; forca bruta da 31231 (N=30) e 214271 (N=40), valores antigos 241951 e 1555711 estavam errados; B (22/22) e C nao afetados; (b) secao E: falsos gemeos comprimem (31 estados para s=1..4), verdadeiros nao (27345 estados = cliques); (c) secao F: corte em raiz de N da 2^pi(raiz N) estados com contagem exata (N=400 bate k=2,3,4 com secao A); saida de experimentos/modelo2-gemeos-raiz.js 1 | f8cf6889db5c |
| 3 | 2026-11-30 | arquiteto | parecer do revisor critico pedido pelo Guilherme em chat, 2026-11-30 | correcao | parecer do revisor critico (subagente distinto, 2026-11-30): corrige rotulos n=18/n=24 trocados na secao C (1,4022 e n=18 #1; 4,3253 e n=24 #1); suaviza 'so vale nos inteiros' e 'nao comprime nada' para o medido (9 grafos aleatorios p=.5); marca CRT e Leitura 1 como juizo; gemeos verdadeiros: semente 3 funde poucos estados (355 vs 375), sementes 1 e 4 nao (reexecutado nesta sessao; semente 4 do revisor nao reproduziu); tempos marcados como relogio de uma rodada; precedencia Erdos-Evans [NAO LIDO]. Nota: o 737,3 da entrada 1 foi invalidado pela correcao da entrada 2 (valor certo 123,3) | 3824edea7f5e |
