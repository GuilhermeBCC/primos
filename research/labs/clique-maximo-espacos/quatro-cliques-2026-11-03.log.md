---
id: research.historico.labs-clique-maximo-espacos-quatro-cliques-2026-11-03
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/quatro-cliques-2026-11-03.md
criado_em: 2026-11-03
atualizado_em: 2026-11-03
---

# Histórico — quatro-cliques-2026-11-03.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-11-03 | arquiteto | ordem do dono em chat, 2026-11-03 | criacao | ideia do Guilherme: o 4-clique como peca chave; deducoes D1-D4 (L4 decide as camadas de cima, tetos por contagem, nucleo de 4-cliques); nucleo exato em todos os grafos de 7v com 4-clique e quase exato a 1/2 ate 30v, cai em denso (78.94% em n=30) e a busca adversaria acha excesso 2 em 12v; saida de experimentos/quatro-cliques.js | 8029501039a3 |
| 2 | 2026-11-03 | arquiteto | ordem do dono em chat, 2026-11-03 | extensao | pedido do Guilherme: nucleo de 4-cliques como corte numa busca exata; resolve 82-100% sem busca, mas montar o nucleo custa mais que o BK com cores em media e no maximo em todos os grupos (n=30 denso 351396 vs 7415); saida de experimentos/nucleo-poda.js | 438c01e8b2ca |
| 3 | 2026-11-03 | arquiteto | ordem do dono em chat, 2026-11-03 | extensao | pedido do Guilherme: subir o nucleo para pecas de 5 e 6; maior erro cai 3->2->1 e acerto sobe em densos de 14 a 22v, custo maximo sobe ~n^j; nenhum exato (nucleo6 erra por 1 em sorteados); busca adversaria corrigida para so aceitar omega>=J; saida de experimentos/nucleo-j.js | afe6045b73f0 |
| 4 | 2026-11-03 | arquiteto | ordem do dono em chat, 2026-11-03 | extensao | pedido do Guilherme: continuar subindo a peca do nucleo ate 8; erro cai rapido a cada degrau (n=18: maior erro 4,3,2,1,0), peca que zera a amostra sobe com n (6,7,8 em 14,16,18) mas pode acompanhar omega; custo maximo em n=20 vai de 1258727 a 145448139; saida de experimentos/nucleo-j.js denso N Q 8 | 8cd71b4f8296 |
| 5 | 2026-11-04 | arquiteto | ordem do dono em chat, 2026-11-04 | extensao | pedido do Guilherme: tabela de vertices, 4-cliques e ligacoes entre 4-cliques (por triangulo e por aresta) no grafo completo; formulas conferidas por contagem ate n=14; saida de experimentos/ligacoes-4-cliques.js | 06d18aa1b3b9 |
| 6 | 2026-11-04 | arquiteto | ordem do dono em chat, 2026-11-03 | extensao | pedido do Guilherme: separar se a peca que basta acompanha n ou omega; com omega=7 fixo o erro nao sobe de 12 a 30v (peca 5 sempre exata), com omega=9 a peca 4 erra mais e a 5 erra em n=22; peca necessaria acompanha omega e fica abaixo dele; saida de experimentos/nucleo-j.js omegafixo | 069a5e970679 |
| 7 | 2026-11-04 | arquiteto | ordem do dono em chat, 2026-11-04 | extensao | observacao do Guilherme: em 6v cada 4-clique tem 8 ligacoes; a tabela mostrava total de pares; acrescenta colunas por 4-clique (4(n-4) e 6C(n-4,2)); saida de experimentos/ligacoes-4-cliques.js | 913af8ccb4e0 |
| 8 | 2026-11-04 | arquiteto | ordem do dono em chat, 2026-11-04 | extensao | ideia do Guilherme: grafo G4 (vertices = 4-cliques, arestas = dividem triangulo); mede que omega(G4) != omega(G) e que omega(G4) = max(c4(t), 5); experimentos/grafo-4-cliques.js | 9c9251beba02 |
| 9 | 2026-11-04 | arquiteto | ordem do dono em chat, 2026-11-04 | extensao | pedido do Guilherme: nucleo por grau em G4; mede que erra nos mesmos grafos que D3 e em mais alguns, custa mais passos; exemplo K10 menos emparelhamento; experimentos/grafo-4-cliques.js modos testemunhas e nucleo | d0ea914322cf |
| 10 | 2026-11-04 | arquiteto | ordem do dono em chat, 2026-11-04 | extensao | pedido do Guilherme: familia K_n menos emparelhamento; mede que os dois nucleos dao n-3 para m>=3 e o excesso cresce como m-3; deducao pelo triangulo com n-6 extensoes; experimentos/grafo-4-cliques.js nucleo emparelhamento 16 | 45472411fb1f |
| 11 | 2026-11-04 | arquiteto | ordem do dono em chat, 2026-11-04 | extensao | pedido do Guilherme: ligacao por aresta no nucleo (nao acertou grafo a mais, custa mais passos) e de-para clique de G -> bloco de G4 em 7v e 8v; experimentos/grafo-4-cliques.js modos nucleo, testemunhas, depara | 512e106d1839 |
| 12 | 2026-11-04 | arquiteto | ordem do dono em chat, 2026-11-04 | extensao | pedido do Guilherme: sair do nucleo e olhar o tabuleiro; raio-x por linha de G4 (s3,s2,s1,s0,ext,minT); mede se o topo de cada sinal esta num clique maximo; s3/ext/minT acertam ate n=10 e erram em n=12; experimentos/grafo-4-cliques.js raiox | 059b6cc5bced |
| 13 | 2026-11-04 | arquiteto | ordem do dono em chat, 2026-11-04 | correcao | pedido do Guilherme: medir a folga com omega 11 e 13; folga cresce com omega (2 a 7) mas com omega alto a peca necessaria sobe com n (omega=13: 6,7,>7 em n=18,22,26); corrige a secao anterior, que dizia que o erro nao sobe com n (vale so para omega=7); saida de experimentos/nucleo-j.js omegafixo N Q W 7 | 0fe23fbd0498 |
| 14 | 2026-11-04 | arquiteto | ordem do dono em chat, 2026-11-04 | extensao | pedido do Guilherme: abrir a falha de s3 em n=12; empate no topo com a linha {1,5,6,11}, uma flor de 6 vizinhos por triangulo com vertices novos todos diferentes; ext separa certo; raiox exemplo e depara | 4a455c707b21 |
| 15 | 2026-11-04 | arquiteto | ordem do dono em chat, 2026-11-04 | extensao | pedido do Guilherme: abrir a falha de ext em n=12; confirma a flor um andar acima ({1,3,6,9} estende para 2,7,10 que nao se ligam); tabela do padrao por andar; raiox exemplo e depara | 75977a3e0e35 |
| 16 | 2026-11-04 | arquiteto | ordem do dono em chat, 2026-11-04 | extensao | perguntas do Guilherme: taxa de crescimento da peca, se cada grafo tem a sua, se e facil achar; mede a peca minima por grafo (nucleo-j.js minimo) com omega 9, 11, 13; peca media sobe com n so com omega alto; nenhuma subida se certificou sem testemunha | 0ad2612b529d |
| 17 | 2026-11-04 | arquiteto | ordem do dono em chat, 2026-11-04 | correcao | corrige total de grafos da secao peca minima: 2200 pela soma das linhas MINIMO, nao o valor escrito antes; sementes citadas pela linha do script | f643577b13a9 |
| 18 | 2026-11-04 | arquiteto | ordem do dono em chat, 2026-11-04 | extensao | pedido do Guilherme: testar outras formas de representar os 4-cliques (link por aresta, por triangulo, pesos Mt.M, arestas ausentes, MS2/MS4); BASE e AUSENTES ganham no pior caso, as formas que listam 4-cliques perdem; experimentos/representacoes-4-cliques.js | 751d57913692 |
| 19 | 2026-11-04 | arquiteto | ordem do dono em chat, 2026-11-04 | extensao | Guilherme pediu tratar o 4-clique como unidade; registra que relações de pares não distinguem K5 de uma flor (mesmo tabuleiro, ω diferente) e que a relação mínima é de trios, com fonte unidades-pares.js | d7300f0d1074 |
| 20 | 2026-11-04 | arquiteto | ordem do dono em chat, 2026-11-04 | extensao | Guilherme pediu ver a fita subindo a partir dos 4-cliques; corrige 'pares não bastam' (vale só sem nome), registra a regra ligar+conferir, o exemplo n=8 e a barriga das camadas que faz a subida perder do BK, com fonte subida-fita.js | cbf4c954866f |
| 21 | 2026-11-04 | arquiteto | ordem do dono em chat, 2026-11-04 | extensao | Guilherme pediu pistas nos índices da camada 4 sobre os pares que formam 5-clique; registra que o par fica no mesmo trecho, que as conferências são o mesmo bit em 3 trechos conhecidos (E de 4 trechos), que o trecho é a vizinhança comum, e a medida de passos, com fonte indices-pares-4-cliques.js | 5d9ac717b6eb |
| 22 | 2026-11-04 | arquiteto | ordem do dono em chat, 2026-11-04 | extensao | Guilherme observou que o 4-clique é homogêneo pelas arestas (adjacentes e paralelas); registra a contagem, o grafo H' de pares paralelos (clique pela metade), a quebra de simetria por intervalos e a medida contra o BK, com fonte pares-paralelos.js | cbe3d4da2851 |
