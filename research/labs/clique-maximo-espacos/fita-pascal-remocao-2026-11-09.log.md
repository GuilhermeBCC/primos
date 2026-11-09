---
id: research.historico.labs-clique-maximo-espacos-fita-pascal-remocao-2026-11-09
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/fita-pascal-remocao-2026-11-09.md
criado_em: 2026-11-09
atualizado_em: 2026-11-09
---

# Histórico — fita-pascal-remocao-2026-11-09.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-11-09 | arquiteto | pedido do Guilherme em chat: fita binária de cliques em linha de Pascal, relação cheia × sem aresta | criacao | registra a relação posicional (zeros = cópia de K_{n-2}) e a fatorada (1+2x)(1+x)^(n-2), conferidas até n=12 | 6a1ea3eee214 |
| 2 | 2026-11-09 | arquiteto | pedido do Guilherme em chat: remova mais uma aresta e confira as relações | extensao | §4: segunda aresta nos dois casos (se tocam / não); zeros novos são cópia da fita removida menor ou da cheia K_{n-3}; polinômios (1+2x)²(1+x)^(n-4) e (1+3x+x²)(1+x)^(n-3) conferidos em todos os pares até n=10 | 60e6ccaccef8 |
| 3 | 2026-11-09 | arquiteto | pergunta do Guilherme em chat: dá para representar qualquer grafo como polinômio? | extensao | §5: polinômio por vértice devolve o grafo; P_G fatora pelos pedaços conexos das ausentes; conferido em todos os 2131019 grafos rotulados até n=7; P4 x estrela mostra que uma variável não basta | 4b078ca5cb83 |
