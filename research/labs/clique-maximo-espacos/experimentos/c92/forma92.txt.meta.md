---
id: research.labs.clique-maximo-espacos.experimentos.c92.forma92
tipo_documento: evidencia.dataset
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-01
atualizado_em: 2026-12-01
alvo: research/labs/clique-maximo-espacos/experimentos/c92/forma92.txt
alvo_sha256: ad530fe72a2d6020e34c2df934e5bb91795ff478e91d2476faf1705a5694cd4a
---

# §92: escolhas da v2 e da v3 nos 48 grafos, gravadas antes das rodadas

Pedido do Guilherme em chat (2026-12-01): *"Sim, tentar a v3"*.

Gerador, da pasta `experimentos/c92/`, para cada json em `G`:
`(cd ..; SO_ESTIMA=1 CORTE=auto RAMOS_MAX=30 ROTULOS=1 timeout 300 node aresta-pedacos-exato.js inteiro <json>) | sed "s/^/v2 | <nome> | /"`
e o mesmo com `PIVO=min RAMOS_EXATOS=1` na frente, prefixado `v3`. 288 linhas `FORMA` (48 grafos × 3 cortes × 2
regras) e 96 linhas `ESCOLHA`. Cada `FORMA` dá m, pedaços, maior pedaço, cortes, log2 ramos estimados e bits; a v2 usa a
cota de Moon–Moser acima de 40 vértices, a v3 conta os maximais até 2^20 por componente. Escrito de 19:00:39 a 19:06:20
de 2026-12-01, antes de `p92-c0.txt` (19:06:28), pela hora dos arquivos.
