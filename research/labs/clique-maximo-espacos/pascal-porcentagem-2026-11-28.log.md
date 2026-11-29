---
id: research.historico.labs-clique-maximo-espacos-pascal-porcentagem-2026-11-28
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/pascal-porcentagem-2026-11-28.md
criado_em: 2026-11-28
atualizado_em: 2026-11-28
---

# Histórico — pascal-porcentagem-2026-11-28.md

Append-only. Protocolo: `research/governanca/FLUXO.md` §9.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-11-28 | arquiteto | pedido do Guilherme em chat (2026-11-28): nao-arestas tirando porcentagem da linha de Pascal da aresta; guardar no lab existente | criacao | Registra a regra de porcentagem do Guilherme (R1) e as tres correcoes (R2, R3, R4) com o erro medido em G(n,p) para n=7 e n=10, as provas curtas de que R2 e R4 sao exatas e a leitura do clique maximo pelas arestas quentes. Fica neste lab e nao em lab novo porque o centro (linha da aresta = cliques da vizinhanca comum) ja esta provado em aresta-pascal-vizinhanca-2026-11-08.md. | ea0e74849a13 |
| 2 | 2026-11-28 | arquiteto | pergunta do Guilherme em chat (2026-11-28): quantos passos estamos dando para calcular os cliques do grafo | extensao | Acrescenta o §8 com a contagem de passos de R1-R4 contra forca bruta e contra gerar cada clique uma vez, porque o relatorio so media erro e nao custo; a medida mostra que a R4, embora exata, custa mais que listar os cliques. | 4084314fc19b |
| 3 | 2026-11-28 | arquiteto | pedido do Guilherme em chat (2026-11-28): passar apenas uma vez por cada aresta, versao aproximada (R3) | extensao | Acrescenta o §9 com a passada unica pelos pares (formato da parte 1 de algoritmo-em-construcao), porque o Guilherme exige uma passada por aresta; mede que ela reproduz a R3, custa poucos passos, e que a segunda ordem so ajuda tomando o menor com R3. Acrescenta no §0 a atribuicao Hoede-Li 1994 ja registrada no lab. | 8227d940b71b |
| 4 | 2026-11-29 | arquiteto | pedido do Guilherme em chat (2026-11-29): levantar todas as formas e testar uma por uma para resolver o erro | extensao | Acrescenta o §10 com as onze formas de montar a linha depois da passada unica (Bonferroni, Poisson, cumulantes, cotas, niveis baixos exatos, modelo de configuracao, exato limitado), porque a R3 sozinha errava 4.3% e o Guilherme pediu para atacar o erro; registra que F11 cai para 0.5% e que o erro que sobra mora no grafo denso. | a3f0f961eb94 |
| 5 | 2026-11-29 | arquiteto | revisao adversarial por subagente (2026-11-29) dos §8-§10 | correcao | Corrige o que o revisor apontou: a passada do §9 le cada par uma vez no laco de fora mas consulta pares de novo por dentro (agora dito, com 24.4 a 185.7 consultas por par); cota n^4 trocada pela deducao n^5 da R3; 'sempre' virou 'nas 15 linhas'; ressalva de que F8 perde de F1 em omega em duas linhas densas; custos de F8, F9, F11 declarados como estimados; conferencia j=3 passa a citar script e saida do lab. | 640f198b76f6 |
| 6 | 2026-11-29 | arquiteto | Guilherme em chat (2026-11-29): 'A R5 sozinha errou 153,0% isso nao faz sentido' | correcao | Explica no §10 como um erro relativo passa de 100% (contar a mais nao tem teto), que o 153.0% e media de 15 linhas puxada pelas densas, e por que a 2a ordem de Bonferroni explode nos niveis altos, porque o numero sem essa leitura pareceu sem sentido ao Guilherme. | 77e12bd43cd8 |
| 7 | 2026-11-29 | arquiteto | pedido do Guilherme em chat (2026-11-29): deixar o nivel 4 exato tambem | extensao | Acrescenta o §11 com a formula do nivel 4 exato por padroes de nao-arestas (conferida em 17333 arestas), as formas F12-F15 (cadeia e calibracao) e a medida: o erro do total cai no grafo denso, mas omega nao melhora, porque o topo fica acima do nivel 4. | a91eabf4f259 |
| 8 | 2026-11-29 | arquiteto | revisao adversarial por subagente (2026-11-29) do §11 | correcao | Aplica os achados nao bloqueantes do revisor: segundo teste do nivel 4 com H denso sorteado direto (3000 de 3000), passos declarados como modelo de custo que conta por baixo, seed unica, excecao em p=0.8 onde F11 acerta omega mais que F13, F12 nao supera F11 em omega, e 'todas as formas' restrito a F8-F15. | 094246a9d085 |
| 9 | 2026-11-29 | arquiteto | pedido do Guilherme em chat (2026-11-29): deixe o nivel do topo exato tambem | extensao | Acrescenta o §12 com o topo exato de cada aresta (maior conjunto independente das nao-arestas, por ramificacao, conferido em 34276 arestas e 3000 casos) e as formas F16-F17, porque o nivel 4 exato nao consertou omega no denso; mede omega certo em 100.0% nas 15 linhas e registra o limite: o topo exato e o proprio clique maximo local, exponencial no pior caso. | 94d490ec7fe9 |
| 10 | 2026-11-29 | arquiteto | revisao adversarial por subagente (2026-11-29) do §12 | correcao | Aplica os seis achados nao bloqueantes do revisor: omega 'resolvido' virou 'certo nas 15 linhas, como a construcao preve'; custo sem juizo; erro dos niveis do meio marcado como hipotese; falta de decomposicao em componentes e o caso m=60 do revisor; comando grep e commit eb26e188 do diff nomeados; comparacao com a escada como pendencia. | ad862b9a1e89 |
| 11 | 2026-11-29 | arquiteto | pedido do Guilherme em chat (2026-11-29): deixe os niveis do meio exatos tambem | extensao | Acrescenta o §13 com a linha inteira exata por aresta (polinomio de independencia das nao-arestas, com componentes e memoria, conferido em 34670 arestas e 3000 casos) e a forma F18, porque o §12 deixava o meio estimado; mede F18 exata e mais barata que F13/F16 no denso, mas mais cara que listar os cliques em todas as 15 linhas, e explica a contagem repetida por aresta. | 9480b4c16484 |
