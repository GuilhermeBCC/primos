---
id: research.historico.labs-clique-maximo-espacos-aresta-cliques-maximais-2026-12-01
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/aresta-cliques-maximais-2026-12-01.md
criado_em: 2026-12-01
atualizado_em: 2026-12-01
---

# Histórico — aresta-cliques-maximais-2026-12-01.md

Append-only. Protocolo: `research/governanca/FLUXO.md` §9.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-12-01 | arquiteto | ideia do Guilherme em chat, 2026-12-01 | criacao | Guilherme propôs que o número de cada aresta represente o clique a que pertence, com os cliques menores implícitos (K4: 6 arestas iguais; tirando uma, 2 triângulos e 5 arestas). Registra a forma 'um primo por clique maximal': R1 reproduz o exemplo; R2 a R5 (aresta-cliques-maximais.js) mostram leitura exata, remoção e crescimento locais e exatos, e rótulo = mdc dos vértices no modelo 1. O custo é o número de maximais, 3^(n/3) no pior caso (Moon-Moser medido). | 2b5478690e51 |
| 2 | 2026-12-01 | arquiteto | pedido do Guilherme em chat, 2026-12-01 | extensao | Aponta para a continuação medida (aresta-fatores-modulares-2026-12-01), que testa a hipótese 5 (fatores que fundem maximais). | 2b5478690e51 |
| 3 | 2026-12-01 | arquiteto | conferência própria, 2026-12-01 | correcao | A entrada 2 anunciou o vínculo para aresta-fatores-modulares antes de ele estar escrito no texto. Agora está escrito, no item 5 da Leitura. | b57e91989d99 |
