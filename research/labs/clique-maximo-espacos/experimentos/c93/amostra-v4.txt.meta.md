---
id: research.labs.clique-maximo-espacos.experimentos.c93.amostra-v4
tipo_documento: evidencia.dataset
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-02
atualizado_em: 2026-12-02
alvo: research/labs/clique-maximo-espacos/experimentos/c93/amostra-v4.txt
alvo_sha256: 7eee6466f1d63988c8623dd64a2e9bb4766cb64654049dc834123ff16d150c9e
---

# §93 (M279): estimativas da v3 e da v4 nos cinco grafos da amostra que motivaram a v4

Pedido do Guilherme em chat (2026-12-01): *"faça uma revisão depois siga para o proximo passo"*.

Gerador, da pasta `experimentos/c93/`: `sh amostra.sh <json>... > amostra-v4.txt`, com os json das controles de 6 e 8
G(30,0.7) (`e89/g2` da §90), de 8 G(30,0.7) com triângulos (`e89/g3`) e de 5 G(30,0.75) com cerejas e com triângulos
(`g5` da §92), todos no scratchpad da sessão. As 10 estimativas (5 grafos × v3, v4) correram juntas, ao lado de 4
repetições da §93: 14 processos em 12 núcleos, das 02:21:10 às 02:25:18 de 2026-12-02. Linhas `FORMA`, `ESCOLHA` e
`TEMPO` (ms de parede de cada estimativa), prefixadas por `v3 | <arquivo> |` ou `v4 | <arquivo> |`, em ordem de
chegada.
