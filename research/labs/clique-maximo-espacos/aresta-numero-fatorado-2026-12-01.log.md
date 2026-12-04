---
id: research.historico.labs-clique-maximo-espacos-aresta-numero-fatorado-2026-12-01
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/aresta-numero-fatorado-2026-12-01.md
criado_em: 2026-12-01
atualizado_em: 2026-12-01
---

# Histórico — aresta-numero-fatorado-2026-12-01.md

Append-only. Protocolo: `research/governanca/FLUXO.md` §9.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-12-01 | arquiteto | node research/labs/clique-maximo-espacos/experimentos/aresta-numero-fatorado.js 1 (e 1 plantado) | criacao | Guilherme pediu medir de onde vem o número da aresta pela forma fatorada com exceções. Mede a fórmula por aresta (produto ao longo do caminho na árvore modular, somas b^\|Y\| sobre as exceções), conferida contra contagem direta: 14/15 com guloso (a falha é do guloso, preso no inviável) e 4/4 com os quebradores plantados. | e4650982f1a2 |
| 2 | 2026-12-01 | arquiteto | node research/labs/clique-maximo-espacos/experimentos/aresta-numero-fatorado.js 1 distinguidores | extensao | Guilherme pediu melhorar o guloso para achar exceções que só funcionam juntas. Seção nova: guloso por distinguidores de pares (gêmeos a poucas exceções), comparado ao antigo e aos plantados: acha todos os plantados até o limite de 8, mais rápido, ≤ antigo em 12/15; perde em 3 (Moon–Moser ε=0,03 e G(20;0,5)). | d0d4ad3cb5e9 |
| 3 | 2026-12-01 | arquiteto | node research/labs/clique-maximo-espacos/experimentos/aresta-numero-fatorado.js 1 distinguidores muitos (com e sem DMAX=99) | extensao | Guilherme pediu medir o MM com muitos quebradores sem o limite de 8. Seção nova: forma passa a enumerar só cliques de X (plantado reconferido igual); soltos plantados crescem linear em r (358 símbolos para 4243456 cliques); ligados crescem com 2^r mas o grafo também tem poucos cliques; distinguidores acertam até r = t e falham com r > t, corte \|D\| ≤ 6 piorava; proposição curta S(X) ≤ c(G) + O(n²)·c(G[X]), não revisada. | 00a7d4db6c41 |
| 4 | 2026-12-01 | arquiteto | DMAX=99 node research/labs/clique-maximo-espacos/experimentos/aresta-numero-fatorado.js 1 distinguidores porque | extensao | Guilherme pediu medir por que o guloso falha com mais quebradores que trios. Seção nova: o acerto depende só do 1º escolhido (11/11 linhas); pares de quebradores são quase gêmeos entre si (\|D\| ≈ 4t/3) e muito mais numerosos que os pares de trio (\|D\| = 2r/3), e a pontuação migra para os vértices MM; o guloso par-mais-barato não conserta; hipótese: penalizar c(G[X]). | ca6e5b316e9a |
| 5 | 2026-12-01 | arquiteto | DMAX=99 node research/labs/clique-maximo-espacos/experimentos/aresta-numero-fatorado.js 1 distinguidores penaliza | extensao | Guilherme pediu testar o guloso que penaliza cliques dentro de X. Seção nova: penalidade A (cliques novos em X) e B (vizinhança de candidatos fortes); B conserta MM+18 t=9 e MM+24 t=11 chegando ao S plantado, fica ≤ sem penalidade em 16/16 linhas; ambas falham com r ≈ 2,5t. | eccec8afd95d |
