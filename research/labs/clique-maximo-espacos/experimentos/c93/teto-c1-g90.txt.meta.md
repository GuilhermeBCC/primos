---
id: research.labs.clique-maximo-espacos.experimentos.c93.teto-c1-g90
tipo_documento: evidencia.dataset
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-02
atualizado_em: 2026-12-02
alvo: research/labs/clique-maximo-espacos/experimentos/c93/teto-c1-g90.txt
alvo_sha256: 63d9d75e9464b44c3c23b106b9bf8a67e4ebd66a81b706a9a185519b5f30bbbb
---

# §93 (M278): c = 1 com o pivô mínimo nos três grafos da §90 em que a cota mudava o teto

Pedido do Guilherme em chat (2026-12-01): *"faça uma revisão depois siga para o proximo passo"*.

Gerador, da pasta `experimentos/`, com 3 processos (`xargs -P 3`), para cada um dos três json da §90 (scratchpad da
sessão, `e89/g2` para as controles de 6 G(30,0.7) e 8 G(30,0.7), `e89/g3` para 8 G(30,0.7) com triângulos):
`sh -c 'PIVO=min CORTE=1 ROTULOS=1 SO_PEDACOS=1 CAP=2e10 timeout 1200 node aresta-pedacos-exato.js inteiro "<json>" 2>&1 | grep -E "PEDACOS|RangeError|heap" || echo "MORREU | <json> | codigo $?"'`.
Três linhas: duas `PEDACOS` (consultas, ramos X de Y, ms) e um `MORREU`. O "codigo 1" do `MORREU` é o do `grep`
(não achou linha), não o do Node: a rodada não deixou `PEDACOS`, `RangeError` nem mensagem de heap, o que indica
morte por tempo (1200 s), mas o código do Node não foi guardado.
