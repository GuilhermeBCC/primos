---
id: research.historico.labs-clique-maximo-espacos-aresta-numero-posicional-2026-12-01
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/aresta-numero-posicional-2026-12-01.md
criado_em: 2026-12-01
atualizado_em: 2026-12-01
---

# Histórico — aresta-numero-posicional-2026-12-01.md

Append-only. Protocolo: `research/governanca/FLUXO.md` §9.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-12-01 | arquiteto | node research/labs/clique-maximo-espacos/experimentos/aresta-numero-posicional.js 1 | criacao | Guilherme pediu que um só número carregue os cliques de cada tamanho (K4: 1 4 6 4 1; sem uma aresta: 1 4 5 2 0) e que cada remoção atualize os valores. Mede o número posicional em base b: remoção = subtração sem empresta-um (380 remoções), forma fatorada vira aritmética (47/47), e as arestas sozinhas não se atualizam (conflito em triângulo). Precedência: polinômio de cliques, Hoede-Li lido no lab. | ffa8e9e2abbb |
| 2 | 2026-12-01 | arquiteto | node research/labs/clique-maximo-espacos/experimentos/aresta-numero-fatorado.js 1 plantado | extensao | Leitura 4 ganha nota 'medido depois' com link para aresta-numero-fatorado-2026-12-01.md: o número da aresta sai da árvore modular com exceções; MM+6 quebradores t=11 em 124 símbolos. | c95daed93cf0 |
