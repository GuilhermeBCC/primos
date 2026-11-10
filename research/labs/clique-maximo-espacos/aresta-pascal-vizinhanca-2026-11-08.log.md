---
id: research.historico.labs-clique-maximo-espacos-aresta-pascal-vizinhanca-2026-11-08
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/aresta-pascal-vizinhanca-2026-11-08.md
criado_em: 2026-11-08
atualizado_em: 2026-11-08
---

# Histórico — aresta-pascal-vizinhanca-2026-11-08.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-11-08 | arquiteto | pedido do Guilherme em chat: relação do número da aresta com o resultado final | criacao | registra a identidade da aresta (número = polinômio da vizinhança comum), a hipótese ordem de Pascal <=> cordal conferida em todos os grafos n<=6, e o defeito limitado pelo fill-in | dc92370fb56e |
| 2 | 2026-11-08 | arquiteto | pedido do Guilherme em chat: Medir ruins em grande | extensao | §5b: mede em G(n,p) até n=200 e DIMACS que quase toda aresta de preenchimento é ruim e o subproblema quase não encolhe; o número de Pascal não escala por esta receita | e6345a8812bf |
| 3 | 2026-11-08 | arquiteto | pedido do Guilherme em chat: Sim, testa (ordem misturada) | extensao | §5c: guloso misturado é pior que a receita; piso provado (C4 induzido força uma diagonal ruim) dá ~metade das arestas ruins em qualquer ordem, fechando a brecha do §5b | 5341569d5ee7 |
| 4 | 2026-11-08 | arquiteto | pergunta do Guilherme em chat: se usarmos 4-cliques? | extensao | §5d: passos de 4-clique fecham mais grafos pequenos mas o K_{2,3} trava; piso provado mostra que em grafo grande uma fração crescente das arestas cai em passo ruim; §5 corrige a precedência (identidade do §1 já estava em remocao-de-aresta-2026-11-05.md) | 644dfe9a908c |
| 5 | 2026-11-08 | arquiteto | Guilherme trouxe em chat o resumo da escada do K4 (quatro-cliques-2026-11-03.md) | extensao | §5e: prova que K_{2,k-1} trava passos em janelas de k vértices, então nenhuma janela fixa fecha; liga ao resultado da escada sem confundir as duas afirmações | 6f6978a0faf7 |
| 6 | 2026-11-08 | arquiteto | pedido do Guilherme em chat: descubra o quanto essa janela cresce | extensao | §5f: janela exata até n=7 (janela 2 = cordal, fração com janela n sobe) e piso K_{2,s} até n=800, que cresce como log n; teto trivial n; consequência condicional à ETH | fc7839e70a46 |
| 7 | 2026-11-08 | arquiteto | pedido do Guilherme em chat sobre a ETH | extensao | §5f: a consequência condicional à ETH fica suspensa, porque a premissa tem refutações anunciadas sem veredito | 0eae0286e1c6 |
| 8 | 2026-11-08 | arquiteto | pedido do Guilherme em chat: Sim, testa (número com sinal) | extensao | §5g: número multipartido Π(1+s x) fecha todos os grafos até n=5 e 32678 de 32768 em n=6; obstáculo novo (dois P3 ligados) provado; piso ~1/4 em grafo grande | 99df187ca49f |
| 9 | 2026-11-09 | arquiteto | pedido do Guilherme em chat: pode seguir com a 1 | extensao | §5h: número por componentes (produto da junção) generaliza Pascal e multipartido; em grafo grande a vizinhança comum é um pedaço só e o pior passo de qualquer ordem tem pedaço linear em n | 24aa5abbf1fd |
| 10 | 2026-11-09 | arquiteto | pedido do Guilherme em chat: pode seguir para proxima ideia | extensao | §5i: piso por contagem em Γ para a regra multipartida, com teto 1/2 em vez de 1/4; passa de 1/4 a partir de n=400 (0.331 a 0.453), então o número com sinal deixa perto de metade das arestas ruins em grafo grande | 42e507943430 |
| 11 | 2026-11-09 | arquiteto | pedido do Guilherme em chat: pode seguir (item 3) | extensao | §5j: passos de 4-clique com número multipartido fecham todos os grafos amostrados até n=7; o obstáculo novo é claw + P3, com prova; escada de obstáculos registrada como hipótese | 53c0be2a2a1a |
| 12 | 2026-11-09 | arquiteto | pedido do Guilherme em chat: pode seguir (item 4) | extensao | §5k: busca exata A* em n=10..18; em 34 de 34 resolvidos o mínimo é M − α(Γ); exaustivo até n=6 mostra diferença máxima 1 (C5); hipótese: mínimo = M − α(Γ) ou +1 | 00ebfbf083e9 |
| 13 | 2026-11-09 | arquiteto | pedido do Guilherme em chat: Sim, segue (provar mínimo = M − α(Γ) ou +1) | extensao | §5l: 'só se' de Pascal ⟺ cordal provado para todo G (lema: passo bom preserva cordal); hipótese do §5k caiu (dois C5 com aresta comum: piso 0, mínimo 2); candidato d_del caiu no K_{2,3} | 58a3b40c282b |
| 14 | 2026-11-09 | arquiteto | rodada longa do mesmo pedido (Sim, segue) | extensao | §5l: dois C5 com um vértice comum também dão mínimo 2 com piso 0; dois casos ficaram em aberto por memória | 41c10e92f94d |
| 15 | 2026-11-10 | arquiteto | pergunta do Guilherme sobre separar componentes conexos | extensao | §5m: prova que o mínimo de ruins e o piso somam sobre componentes, com teste em 268 pares; fecha o caso 2C5 disjuntos do §5l em 2 | 1d7c47397e8c |
| 16 | 2026-11-10 | arquiteto | chat 2026-11-10; subagente Opus | extensao | Pedido do Guilherme 'polinomio por aresta': novo §5m faz o item 3 do §6 (recursao completa do numero da aresta ruim), mede termos e profundidade, e registra que a separacao em pedacos das ausentes derruba as juncoes para linear mas nao salva o complemento de um ciclo; §6 ganha o item 4. | 1d7c47397e8c |
| 17 | 2026-11-10 | arquiteto | chat 2026-11-10 | correcao | Corrige a entrada 16: ela foi registrada antes de o texto entrar (a edicao falhou por falta de python) e chama a secao de §5m, numero ja usado no mesmo dia por outra sessao. O texto da recursao completa entra agora, como §5n; §6 ganha o item 4. | 98aa6c9c6a41 |
| 18 | 2026-11-10 | arquiteto | pergunta do Guilherme: qual é o caso difícil | correcao | §5m dizia 'o caso difícil é conexo' sem nomear; troca pelo caso que o repo registra como aberto (junção perturbada, M14/M47) e anota que a junção não soma nas ruins | d67a01fe3aba |
| 19 | 2026-11-10 | arquiteto | pedido do Guilherme: resolver árvore ou ciclo das ausentes antes | extensao | §5o: regra de descascar folhas do grafo das ausentes, conferida em 2000 grafos; fecha o complemento de ciclo do §5n (2 folhas) e mostra que a escada e H denso ainda explodem | 8d5654cea50a |
| 20 | 2026-11-10 | arquiteto | pedido do Guilherme: testar largura de árvore nas ausentes | extensao | §5p: eliminação de variáveis nas ausentes, conferida em 2000 grafos; a escada cai (largura 2, n=200 em 11 ms); em aleatórios a largura cresce com n e o pior caso fica | a9468223be66 |
| 21 | 2026-11-10 | arquiteto | chat 2026-11-10; subagente Opus | extensao | Pedido do Guilherme 'usar forma das ausentes': novo §5p com o andador de fronteira sobre o grafo das ausentes (generaliza o descascar do §5o, escrito no mesmo dia por outra sessao), o teto provado estados <= n x cliques, e a medicao em complemento de ciclo (linear) e Paley (cola no teto); §6 fecha o item 4 e ganha o item 5. | 48564bff40fc |
| 22 | 2026-11-10 | arquiteto | chat 2026-11-10 | correcao | Corrige a entrada 21: outra sessao gravou um §5p proprio (largura de arvore nas ausentes) no mesmo intervalo; a secao do andador de fronteira passa a se chamar §5q e aponta para o §5p, dizendo o que so ela tem (teto, misto R2, Paley). | 21c091b820f4 |
| 23 | 2026-11-10 | arquiteto | pedido do Guilherme: migrar para pasta à parte | correcao | §5o e §5p migrados para forma-das-ausentes/forma-das-ausentes-2026-11-10.md por conflito com o §5q; ficam stubs com o número da seção para as referências do §5q e do §6 continuarem valendo | c0201936778c |
| 24 | 2026-11-10 | arquiteto | chat 2026-11-10; subagente Opus | extensao | Pedido do Guilherme 'pode continuar': novo §5r com o andador so para o clique maximo (guarda o maior tamanho por estado, cortes DOM/COTA/COMP), comparado com o ramifica-e-corta por cores (MCQ); ganha quando as ausentes tem forma simples (juncao de C5), perde em Paley, aleatorio p<=0.9 e DIMACS; §6 fecha o item 5 e ganha o item 6. | 428eba620c24 |
| 25 | 2026-11-10 | arquiteto | pedido do Guilherme em chat: vamos continuar o experimento | extensao | §5s: misto (MCQ por fora, andador do §5r quando a largura das ausentes cabe em τ) conferido em 36867 grafos; fecha a união junção de C5 + pedaço sem forma, onde MCQ e W sozinhos explodem; fora disso fica 1,1 a 2,2 vezes o MCQ e perde em san200_0.9_1; §6 fecha o item 6 e ganha o item 7 | cba2e48d7c62 |
| 26 | 2026-11-10 | arquiteto | revisor adversarial (subagente) ao fim da tarefa | correcao | §5s: revisor confirmou correção e números reexecutados, mas apontou texto forte demais; 'W também exponencial' valia só com Paley, 'polinomial' vira 'compatível com polinomial em 5 pontos', pedágio ganha os casos piores de p=0,9 e 0,95, DIMACS marcados não regeneráveis | 744c927c7dd7 |
