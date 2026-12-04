---
id: research.labs.clique-maximo-espacos.experimentos.c90.forma90
tipo_documento: evidencia.dataset
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-30
atualizado_em: 2026-11-30
alvo: research/labs/clique-maximo-espacos/experimentos/c90/forma90.txt
alvo_sha256: 8e0a86bdf63ac1423d0a06809e07ca6944231dcfbec1cfb5b21a76a45938e415
---

# §90: forma da partição de cada c, nos 88 grafos

Pedido do Guilherme em chat (2026-11-30): *"Sim, testar corte"*.

Gerador, da pasta `experimentos/c90/` (com `G` = pasta dos grafos):
`for f in $G/g2/*.json $G/g3/*.json; do (cd ..; SO_ESTIMA=1 SO_PEDACOS=1 CORTE=auto RAMOS_MAX=30 ROTULOS=1 node aresta-pedacos-exato.js inteiro "$f") | sed "s/^/<g2|g3> | <arquivo> | /"; done > forma90.txt`

Para cada grafo e cada c = 0, 1, 2: número de pedaços, maior pedaço, cortes entre pedaços, log2(ramos) estimado e bits
líquidos (modelo da §84); e o c que a v2 escolhe (linha ESCOLHA). Não roda B&B. É a entrada de `regra.js`.
