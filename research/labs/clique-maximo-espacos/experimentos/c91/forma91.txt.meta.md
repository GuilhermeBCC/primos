---
id: research.labs.clique-maximo-espacos.experimentos.c91.forma91
tipo_documento: evidencia.dataset
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-01
atualizado_em: 2026-12-01
alvo: research/labs/clique-maximo-espacos/experimentos/c91/forma91.txt
alvo_sha256: 18fb266556f3a6255988558815a0113e12b765f3d8fec5ef7a91be1dbfd15470
---

# §91: forma da partição de cada c, nos 48 grafos novos, gravada antes das rodadas

Pedido do Guilherme em chat (2026-12-01): *"Sim, testar"*.

Gerador, da pasta `experimentos/c91/` (com `G` = pasta dos 48 grafos gerados pela lista do cabeçalho de `rodar.sh`):
`for f in $G/*.json; do nome=$(basename "$f" .json); (cd ..; SO_ESTIMA=1 CORTE=auto RAMOS_MAX=30 ROTULOS=1 node aresta-pedacos-exato.js inteiro "$f") | sed "s/^/g4 | ${nome} | /"; done > forma91.txt`

Para cada grafo e cada c = 0, 1, 2: número de pedaços, maior pedaço, cortes entre pedaços, log2(ramos) estimado e bits
líquidos (modelo da §84); e o c que a v2 escolhe (linha ESCOLHA). Não roda B&B. Foi gravado antes das rodadas de c fixo,
para fixar a escolha da v2 (c = 0 em 8, c = 1 em 27, c = 2 em 13); a ordem só tem a hora dos arquivos como prova. É
entrada de `juntar.js`, que simula a v1 a partir das linhas FORMA.
