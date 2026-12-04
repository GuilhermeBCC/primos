---
id: research.labs.clique-maximo-espacos.modelo2-coprimos-2026-11-30
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-30
atualizado_em: 2026-11-30
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Modelo 2 a fundo: coprimalidade, produto de Euler e contador por máscara

Pedido do Guilherme (2026-11-30): aprofundar o modelo 2 de
[[research/labs/clique-maximo-espacos/vertice-livre-de-quadrado-2026-11-30.md]], em que o vértice é um número livre
de quadrado e a aresta existe quando os dois são coprimos.

Fonte de todos os números: `node experimentos/modelo2-coprimos.js 1` (seções A a D da saída).

## A forma certa de ler o modelo 2

Cada primo p define um grupo Vₚ, o conjunto dos vértices que p divide. Então:

> S é clique ⟺ |S ∩ Vₚ| ≤ 1 para todo primo p.

A proibição de cada primo não é "p entra em S", e sim "p entra **duas vezes** em S". Isso é o p² dos livres de
quadrados. Dito de outro jeito, cada grupo Vₚ é um conjunto independente de G, e o conjunto dos grupos cobre todas as
não-arestas.

## A. Inteiros 1..N: existe produto de Euler para cliques

No grafo de coprimalidade dos inteiros 1..N, a densidade de k-cliques foi comparada com o produto de Tóth
`T_k = ∏ₚ (1 − 1/p)^(k−1) · (1 + (k−1)/p)`. O fator local é a probabilidade de no máximo um dos k números ser
múltiplo de p. Com k = 2, ele volta a ser 1 − 1/p², o 6/π².

| N | k | densidade real | T_k | razão |
|---|---|---|---|---|
| 400 | 2 | 0,60999 | 0,60793 | 1,0034 |
| 400 | 3 | 0,28866 | 0,28675 | 1,0067 |
| 400 | 4 | 0,11603 | 0,11488 | 1,0100 |

A convergência não é monótona. Na mesma saída, N = 100 e N = 200 dão razões entre 1,0083 e 1,0515, e o k = 4 em
N = 200 (1,0515) fica mais longe que em N = 100 (1,0083).
Controle do revisor com N maior, razões perto de 1 para k = 2, 3, 4 [relato: controle do revisor crítico, fora do repo, não reproduzido].

Para esse grafo específico, **o "produto de Euler dos cliques" existe**. A fórmula é de Tóth (2002)
`[relato: memória do lab legado de Ramsey, referência conferida em 2026-07-17; corpo não lido nesta sessão]`.

## B. Grafo arbitrário: quantos primos, e o contador por máscara

O contador por máscara processa os vértices um a um. O estado é o conjunto de primos já usados, e o valor é quantos
cliques chegam a cada estado. Ele generaliza o produto de Euler: quando os grupos são disjuntos, os estados se
fundem. Nos 22 casos testados, ele bateu com a força bruta em todos.

| grafo | primos (1 por não-aresta → guloso) | cliques | estados finais |
|---|---|---|---|
| aleatório n = 24, p = 0,5 [relato: parâmetro do script] (#0) | 135 → 38 | 687 | 688 |
| aleatório n = 24, p = 0,5 [relato: parâmetro do script] (#2) | 150 → 30 | 467 | 468 |
| K6 ∪ K6 (complemento K6,6) | 36 → 36 | 126 | 126 |
| multipartido K6,6,6 | 45 → 3 | 342 | **8** |

**Nos 9 grafos aleatórios testados (p = 0,5 [relato: parâmetro do script], n de 12 a 24), o contador praticamente
não comprime: os estados finais ficaram iguais ao número de cliques ou a esse número mais 1.** Um exemplo sem o +1 é
n = 12 (#0) na cobertura gulosa: 96 estados e 96 cliques. A cobertura gulosa reduz o número de primos, mas não o de
estados. Dois cliques só se fundem quando usam exatamente o mesmo conjunto de primos, e nesses grafos isso quase
nunca aconteceu. Isso não foi medido em outras densidades nem em outras famílias. No multipartido, todos os vértices de uma parte
têm o mesmo primo (são gêmeos), e os cliques colapsam em 8 estados.

## C. O produto de probabilidades acerta nos inteiros e erra nos grafos testados

Aqui o teste é C(n,k) · ∏ₚ P(|S ∩ Vₚ| ≤ 1) contra a contagem real. Nos inteiros, os grupos são os de cada primo.
Nos grafos, são os da cobertura gulosa, que dependem da ordem e do algoritmo. A representação "um primo por
não-aresta" daria outro produto e não foi testada.

| grafo | k | razão real/produto |
|---|---|---|
| inteiros 1..400 | 3 | 0,9899 |
| inteiros 1..400 | 4 | 0,9835 |
| aleatório n = 18 (#1) | 4 | 1,4022 |
| aleatório n = 24 (#1) | 4 | 4,3253 |
| multipartido K6,6,6 | 4 | 0,0000 (real 0, produto 638,5) |

> **Correção (2026-11-30, apontada pelo revisor crítico):** a primeira versão trocava os rótulos n = 18 e n = 24
> nas linhas acima. A ordem da saída é n = 18 #0..#2 e depois n = 24 #0..#2.

Nos 12 testes com grafos aleatórios (6 grafos, k = 3 e 4), a razão foi de 0,9475 a 4,3253. Ela erra para os dois
lados, e há casos perto de 1 (n = 18 #2, k = 4: 0,9475). Nos inteiros, o erro fica perto de 1% em N = 400. O controle
do revisor deu 0,9645 (k = 3) e 0,9355 (k = 4) em N = 100 [relato: controle do revisor crítico, fora do repo], então
"acerta" vale no limite, não em N pequeno.

O multipartido mostra dois produtos diferentes:

- o produto **de funções geradoras** ∏(1 + |Vₚ|x) é exato quando os grupos são disjuntos (300/300 no relatório
  anterior);
- o produto **de probabilidades** falha mesmo assim, porque o tamanho k é fixo e os grupos disputam as mesmas vagas.

`[juízo, causa não testada]` Nos inteiros, o produto de probabilidades acerta porque os eventos "p divide x" são
independentes entre primos (Teorema Chinês do Resto).

## D. Nos inteiros o contador comprime

> **Correção (2026-11-30, mesmo dia):** a primeira versão desta tabela tinha contagens erradas (241951 em N = 30). O
> contador reaproveitava o array do estado ao copiar o mapa. Com o número 1 (máscara 0), o estado somava em si mesmo
> durante a leitura. Corrigido em `modelo2-coprimos.js` (cópia dos arrays). A força bruta independente dá 31231 em
> N = 30 e 214271 em N = 40 [relato: script de força bruta no scratchpad da sessão], e agora o contador bate. As
> seções B e C não eram afetadas: B continua 22/22 contra a força bruta, e C não usa o contador.

| N | primos ≤ N | cliques (todos os tamanhos) | estados | cliques por estado |
|---|---|---|---|---|
| 30 | 10 | 31231 | 1024 | 30,5 |
| 40 | 12 | 214271 | 4096 | 52,3 |
| 50 | 15 | 2815999 | 32768 | 85,9 |
| 60 | 17 | 16162815 | 131072 | 123,3 |

Os estados são exatamente 2^(primos ≤ N), e a razão cliques/estado cresce com N. Muitos cliques diferentes têm o
mesmo produto, como {6,35}, {14,15} e {2,3,5,7}, todos com produto 210 [relato: node -e conferindo mdc e produtos]. A fatoração única faz essas fusões acontecerem.

## E. Gêmeos: quem comprime são os falsos gêmeos

Fonte: `node experimentos/modelo2-gemeos-raiz.js 1`, seção E. Partindo de um H aleatório com t = 8 vértices e 31
cliques, cada vértice vira uma classe de s gêmeos.

| tipo de gêmeo | s | n | cliques de G | estados |
|---|---|---|---|---|
| falsos (classe independente) | 1 | 8 | 31 | 31 |
| falsos | 4 | 32 | 736 | 31 |
| verdadeiros (classe clique) | 2 | 16 | 357 | 357 |
| verdadeiros | 4 | 32 | 27345 | 27345 |

- **Falsos gêmeos:** os estados ficam em 31 para todo s. O contador custa o número de cliques de H, não o de G. Até
  a cobertura gulosa achou essa representação.
- **Gêmeos verdadeiros:** com as sementes 1 e 4, nenhuma compressão: os estados acompanham os cliques de G. Com a
  semente 3 a cobertura gulosa funde poucos estados (`node experimentos/modelo2-gemeos-raiz.js 3`):
  - s = 2: 355 estados contra 375 cliques;
  - s = 4: 73423 contra 73695.

  Os falsos gêmeos ficaram constantes nas sementes 1, 3 e 4 (31, 21 e 22 estados). Na semente 3, H já comprime
  sozinho: 21 estados para 27 cliques. O revisor relatou fusões também na semente 4, mas isso não se reproduziu aqui. Dois gêmeos verdadeiros são adjacentes, então precisam ser coprimos
  e não podem compartilhar primo. A representação "um primo por classe" não existe para eles (`canonico=false` na
  saída). O número de estados medido é um limite superior desta construção gulosa, não um mínimo provado.

## F. Inteiros com corte em √N

Fonte: `node experimentos/modelo2-gemeos-raiz.js 1`, seção F. Os primos maiores que √N entram por grupo (no máximo
um número do grupo no clique), e o estado guarda só os primos ≤ √N.

Tempos de uma única rodada de relógio, só como pista. Na rodada do revisor eles foram maiores.

| N | primos ≤ √N | estados | tempo | conferência |
|---|---|---|---|---|
| 60 | 4 | 16 | 1 ms | total = 16162815, bate com a seção D |
| 400 | 8 | 256 | 36 ms | k = 2, 3, 4 batem com a contagem por bitset da seção A |
| 1000 | 11 | 2048 | 181 ms | sem controle |
| 2000 | 14 | 16384 | 3541 ms | sem controle |

Os estados caem de 2^(primos ≤ N) para 2^(primos ≤ √N), e a contagem continua exata. Em N = 60 são 16 estados
contra 131072.

## Leitura

1. `[juízo]` **O lugar certo da analogia não é "cliques de um grafo qualquer", e sim a distribuição dos vértices.** O produto
   de Euler sai quando os vértices estão espalhados como produto independente sobre os primos, que é o caso dos
   inteiros 1..N. Num grafo arbitrário, os vértices são um multiconjunto arbitrário de assinaturas de primos, e a
   independência some (seção C).
2. **O custo do contador é o emaranhamento das assinaturas, não o número de primos.** Ele comprime quando muitos
   cliques têm a mesma união de primos (inteiros, falsos gêmeos, multipartido). Nos grafos aleatórios testados,
   praticamente não comprime (seção B).
   `[juízo]` Isso combina com k-CLIQUE ser NP-completo: todo grafo admite o modelo 2, e o pior caso não ganha nada.
3. **Medido (seção E):** só os falsos gêmeos comprimem. Classes independentes fundem estados (31 estados de s = 1 a
   s = 4, constante também nas sementes 3 e 4), e gêmeos verdadeiros fundem pouco ou nada. A semelhança com a "neighborhood diversity" `[NÃO LIDO]` vale só
   pela metade.
4. **Medido (seção F):** o corte em √N leva os estados a 2^(primos ≤ √N), com contagem exata. `[juízo]` Isso explica
   por que os inteiros são fáceis. Cada número tem no máximo um primo grande, então os grupos dos primos grandes
   são disjuntos entre si, como no caso multipartido. Só os primos pequenos ficam emaranhados, e eles são poucos.

## Precedência

- O modelo 2 é o grafo de disjunção já medido na `N-008`. Lá, a coprimalidade dos inteiros agia como déficit de
  cliques em relação ao nulo com os mesmos graus. Aqui a comparação é outra: contra o produto de Euler, não contra o
  nulo.
- A fórmula de Tóth é conhecida e não é deste lab.
- O contador por máscara de primos, com o corte em √N da seção F, é uma programação dinâmica conhecida para
  "subconjuntos dois a dois coprimos" `[juízo, fonte não buscada]`.
- A representação de grafos por inteiros via mdc tem literatura própria (por exemplo, Erdős–Evans 1989, sobre
  representar grafos por congruências) `[NÃO LIDO, citado de memória pelo revisor crítico]`. As identidades Q1/Q2 do
  relatório anterior devem estar lá.
- O controle independente desta correção (força bruta em N = 30 e 40, revisão de sementes) ainda está fora do repo.
  Falta um controle por força bruta dentro de `modelo2-coprimos.js` (apontado pelo revisor).
