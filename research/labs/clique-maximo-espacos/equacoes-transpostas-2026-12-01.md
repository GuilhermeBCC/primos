---
id: research.labs.clique-maximo-espacos.equacoes-transpostas-2026-12-01
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-01
atualizado_em: 2026-12-01
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Equações de grafos transpostas para os números

Pedido do Guilherme (2026-12-01): aproveitar a relação "ω = maior quadrado com forma de clique"
([[research/labs/clique-maximo-espacos/primo-por-aresta-quadrados-2026-11-30.md]] §5). A ideia é transpor equações
conhecidas de grafos para os números do modelo 1 (um primo por aresta) e ver o quanto elas ajudam a achar o clique
máximo.

Fonte de todos os números: `node experimentos/equacoes-transpostas.js 1`. São 8 grafos aleatórios, com n = 20 e 30 e
densidade 0,3, 0,5, 0,7 e 0,9 [relato: parâmetros do script]. As contas usam só os números dos vértices, a lista de
primos e mdc. O grafo só aparece no controle, um Bron–Kerbosch em bitset.

## O dicionário das equações

| nível | o que se usa | equação de grafo | versão em números |
|---|---|---|---|
| 0 | só N_G e n | m arestas | m = número de primos de √N_G |
| 0 | só N_G e n | Turán: ω ≥ ⌈n²/(n² − 2m)⌉ | L0 |
| 0 | só N_G e n | C(ω,2) ≤ m | U0 = ⌊(1 + √(1 + 8m))/2⌋ |
| 1 | os números | grau d_v | número de primos que dividem V_v; Σ d_v = 2m (aperto de mão) |
| 1 | os números | Caro–Wei no complemento: ω ≥ ⌈Σ 1/(n − d_v)⌉ | L1 |
| 1 | os números | k vértices de grau ≥ k − 1 | U1 |
| 2 | mdc | degenerescência + 1 | U2: descascar pelo grau vivo, número de primos de mdc(V_v, L/V_v), com L = produto dos vivos |
| 2 | mdc | coloração (conjunto independente = cor) | U3: grupos de números dois a dois coprimos; o teste é um mdc com o produto do grupo |

No nível 0, o exemplo da §5 (P4 contra K3 ∪ K1, os dois com N_G = 900) dá n = 4, m = 3, L0 = 2 e U0 = 3. A faixa
contém os dois valores reais, então o número sozinho não pode fazer melhor que isso.

## Resultado

A saída resume: `8/8 grafos com todas as cotas válidas e ω exato igual ao controle; cotas sozinhas certificam ω em 0/8`.

| n | densidade | ω | L0 Turán | L1 Caro–Wei | U3 cores | U2 núcleo | U1 graus | U0 arestas |
|---|---|---|---|---|---|---|---|---|
| 20 | 0,3 | 4 | 2 | 2 | 5 | 6 | 8 | 11 |
| 20 | 0,9 | 10 | 6 | 6 | 10 | 15 | 16 | 18 |
| 30 | 0,5 | 6 | 2 | 2 | 8 | 12 | 15 | 20 |
| 30 | 0,9 | 15 | 9 | 9 | 17 | 24 | 26 | 28 |

- **Ordem das cotas de cima, em todos os 8 grafos:** cores ≤ núcleo ≤ graus ≤ arestas. A melhor é a das cores
  coprimas, que acertou ω em 2 grafos (n = 20, densidade 0,7 e 0,9).
- **Cotas de baixo:** Caro–Wei foi igual a Turán em 7 de 8 grafos e superou em 1 (n = 30, densidade 0,7: 4 contra 3).
  As duas ficam longe de ω.
- **Ramificação e poda só com mdc** (estilo MCQ). As duas versões acham o ω exato em 8/8. A cota de cores coprimas
  corta muitos nós:

| n | densidade | nós com cores | nós sem cores | chamadas de mdc com / sem |
|---|---|---|---|---|
| 20 | 0,9 | 15 | 291 | 598 / 2240 |
| 30 | 0,7 | 55 | 833 | 2338 / 6232 |
| 30 | 0,9 | 19 | 4033 | 1771 / 45721 |

## Leitura

1. **Medido:** as equações transpostas valem nos números e dão cotas corretas. Com elas, uma busca que só usa mdc acha
   o clique máximo exato.
2. **Medido:** nenhuma combinação de cotas fecha ω sozinha (0/8). A busca continua necessária.
3. `[juízo]` A transposição mais útil é **conjunto independente = números dois a dois coprimos**. A coloração vira
   agrupar números coprimos, com um mdc por teste. Mas isso é a cota de cores do MCQ escrita em aritmética. O lab já
   usa essa cota em bitset, e lá ela custa menos.
4. **Precedência interna:** as cotas de nível 0 e 1 já tinham sido medidas no lab, direto no grafo e com o mesmo
   veredito. `razoes-2026-11-04.md` (`razoes-omega.js`) mediu turan, caroWei, grau, arestas, Kruskal–Katona e Wilf,
   com 0,00% de certificados no regime ω = 9 [relato: tabela daquele relatório]. `zona-intermediaria-2026-11-07.md`
   (`piso-moon-moser.js`) tem pisos melhores que Turán, os de Moon–Moser. O que este experimento acrescenta é só a
   tradução para mdc. A tradução é exata (8/8 iguais ao controle) e por isso não acrescenta informação.
5. `[juízo]` **Nenhuma equação transposta muda a classe de dificuldade.** Turán, Caro–Wei, graus e núcleo são
   polinomiais e frouxos. A coloração gulosa é polinomial e é só uma cota. O ϑ de Lovász, polinomial e entre ω e χ, já
   foi medido no lab e não fechou a junção de Grötzsch a custo aceitável (`camada-de-bits` §"Próxima rodada", M4 de
   `claims-certas`).
6. `[hipótese, não testada]` A estrutura aritmética poderia ajudar se os números tivessem relações próprias, além das
   que o grafo impõe (como nos inteiros 1..N do modelo 2, com o corte em √N). No modelo 1 com primos sorteados, os
   números não carregam nada além do grafo.

## Precedência

- Turán (1941), Caro (1979) e Wei (1981), degenerescência e coloração gulosa como cotas de ω, e a ramificação MCQ de
  Tomita com cota de cores: literatura clássica `[NÃO LIDO — de memória]`.
- No lab, achados com `git grep -n -i -E "caro.?wei|tur[aá]n"` em `research/labs/clique-maximo-espacos` (git 2.47.1;
  490 arquivos rastreados):
  - Turán e Caro–Wei em `razoes-2026-11-04.md` e `experimentos/razoes-omega.js`;
  - Turán = MM2 em `zona-intermediaria-2026-11-07.md` e `experimentos/piso-moon-moser.js`.
- Também no lab: a cota de cores e o MCQ já são a base dos experimentos de `claims-certas`, e o ϑ de Lovász foi medido
  em `experimentos/theta-lovasz.js`. Uma versão anterior deste texto dizia que Turán e Caro–Wei não apareciam no lab.
  A busca desmentiu isso antes do registro.
- Limite do teste: n ≤ 30, porque o controle Bron–Kerbosch usa máscara de 32 bits.
