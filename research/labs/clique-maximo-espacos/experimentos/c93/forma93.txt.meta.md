---
id: research.labs.clique-maximo-espacos.experimentos.c93.forma93
tipo_documento: evidencia.dataset
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-02
atualizado_em: 2026-12-02
alvo: research/labs/clique-maximo-espacos/experimentos/c93/forma93.txt
alvo_sha256: af36b2ec6f638a9e9d0becfa3b9c4c575eebc2739cea238494f6a436a9a30a31
---

# §93: escolhas da v3 e da v4 nos 24 grafos, gravadas antes das rodadas

Pedido do Guilherme em chat (2026-12-01): *"faça uma revisão depois siga para o proximo passo"*.

Gerador, da pasta `experimentos/`, para cada json dos 24 (lista no cabeçalho de `c93/rodar.sh`):
`PIVO=min RAMOS_EXATOS=1 RAMOS_MAX=30 CORTE=auto SO_ESTIMA=1 node aresta-pedacos-exato.js inteiro <json> | sed "s/^/v3 | <arquivo> | /"`
e o mesmo com `RAMOS_ADAPTA=1`, prefixado `v4`; 8 processos, um arquivo por grafo e regra, concatenados no fim. 144 linhas
`FORMA` (24 grafos × 3 cortes × 2 regras) e 48 linhas `ESCOLHA`. Cada `FORMA` dá m, pedaços, maior pedaço, cortes,
log2 ramos estimados, bits, quantos componentes ficaram na cota de Moon–Moser e o piso de log2 ramos. Escrito de
00:18:33 a 00:28:06 de 2026-12-02, antes de `p93-c0.txt` (criado às 00:28:06.849), pela saída do job e pela hora dos
arquivos.
