---
id: research.historico.labs-clique-maximo-espacos-remocao-ordem-2026-11-08
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/remocao-ordem-2026-11-08.md
criado_em: 2026-11-08
atualizado_em: 2026-11-08
---

# Histórico — remocao-ordem-2026-11-08.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-11-08 | arquiteto | ordem do dono em chat, 2026-11-08 | criacao | pergunta do Guilherme: a ordem de remocao de arestas em K5 determina o total de cliques? ordem nao importa (so o conjunto); quantidade removida nao basta; formula de inclusao-exclusao so com as removidas bate em 1024/1024; saida de experimentos/remocao-ordem-k5.js | e387a0a24b3f |
| 2 | 2026-11-08 | arquiteto | ordem do dono em chat, 2026-11-08 | extensao | ideia do Guilherme: lista de cliques por tamanho com linhas de Pascal deslocadas; a_k = soma c_p C(n-p,k-p), n+1 pesos; c2=-m, c3=cerejas-triangulos de H; 1324/1324 contra forca bruta (experimentos/remocao-pascal.js); c e inversivel para a, entao nao e atalho | 5fc4c5183a1c |
| 3 | 2026-11-08 | arquiteto | ordem do dono em chat, 2026-11-08 | extensao | ideia do Guilherme: primo por vertice, clique = produto; repeticao ingenua ate 5.62x; mmc conserta (300/300); mmc distintos <= 2^n (2097151 termos -> 225); peso do mmc = Mobius de 'e clique' (300/300), circular; saida de experimentos/remocao-primos-mmc.js | 6b6483438b7d |
| 4 | 2026-11-08 | arquiteto | ordem do dono em chat, 2026-11-08 | extensao | ideia do Guilherme: numero pre-calculado por aresta combinado por multiplicacao (K4); primo por aresta so identifica (tabela 2^m); primo por clique + mmc e mascara + AND acertam 64/64; custo 2^n-1 bits por aresta; saida de experimentos/numero-por-aresta-k4.js | 5bbe694fc365 |
| 5 | 2026-11-08 | arquiteto | pedido do Guilherme em chat: desenvolver o caminho número por aresta | extensao | liga o §3d à continuação da versão C comprimida, para quem lê o teto 2^n − 1 achar onde ele foi derrubado | fe68017fe9da |
