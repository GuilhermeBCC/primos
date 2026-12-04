---
id: research.labs.clique-maximo-espacos.de-para-grafo-modelo2-2026-12-01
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

# De-para: grafo ↔ modelo 2

Pedido do Guilherme (2026-12-01): um de-para de equivalência entre o grafo e o modelo atual, destacando onde é preciso
trabalhar para completar a paridade.

**Modelo 2.** Cada vértice é um número v, e só o conjunto de primos de v importa. Há aresta uv ⟺ mdc(u, v) = 1. Um grafo
arbitrário entra de dois jeitos:
- **um primo por não-aresta:** sempre funciona, mas gasta muitos primos;
- **cobertura gulosa:** um primo por conjunto independente, e gasta menos primos.

Os inteiros {1..N} são o caso nativo.

O de-para junta os relatórios do lab. As linhas sem medição anterior foram conferidas com
`node experimentos/de-para-modelo2.js 1` (seções C1 a C5).

**Estados:**
- **✔** identidade provada ou medida, em qualquer grafo;
- **◐** vale ou ajuda só nos inteiros, ou só em parte;
- **✘** falta: não há forma aritmética, ou não foi estudado.

## 1. Objetos

| grafo | modelo 2 | estado | fonte |
|---|---|---|---|
| vértice | número v (o que conta é o conjunto de primos de v) | ✔ definição | — |
| aresta uv | mdc(u, v) = 1 | ✔ definição | — |
| não-aresta uv | u e v têm um primo comum | ✔ definição | — |
| subgrafo induzido | subconjunto S dos números | ✔ identidade | — |
| vértice universal | o número 1 | ✔ identidade | mdc(1, x) = 1 |
| clique | conjuntos de primos disjuntos; com um primo por não-aresta, produto livre de quadrado | ✔ provado | `vertice-livre-de-quadrado-2026-11-30.md` |
| falsos gêmeos | mesmo conjunto de primos | ✔ medido: comprimem o contador | `modelo2-coprimos-2026-11-30.md` §E |
| gêmeos verdadeiros | sem forma nativa (primos diferentes com a mesma vizinhança) | ◐ medido: quase não comprimem | `modelo2-coprimos-2026-11-30.md` §E |
| conjunto independente | dois a dois com primo comum. Critério exato com um primo por não-aresta (C(\|S\|,2) primos ao quadrado) ou com um primo por independente maximal (primo comum). Só a cobertura gulosa perde o primo comum: {6, 10, 15} | ◐ perfeito nas codificações 1a e 1d; não na gulosa (corrigido, era ✘) | C1; `possibilidades-paridade.js` P3, P4 (36/36) |
| complemento | os mesmos números lidos com mdc > 1 (modelo 1) | ✔ perfeito (corrigido, era ✘) | `possibilidades-paridade.js` P2 (36/36) |
| grafo arbitrário | um primo por não-aresta, ou cobertura gulosa | ✔ sempre existe | `modelo2-coprimos-2026-11-30.md` §B (n = 24: de 135 para 38 primos) |

## 2. Operações

| grafo | modelo 2 | estado | fonte |
|---|---|---|---|
| remover vértice | tirar o número de S | ✔ identidade | — |
| remover aresta uv | multiplicar u e v por um primo novo | ✔ local | por construção |
| acrescentar aresta uv, um primo por não-aresta | dividir u e v pelo primo do par | ✔ local | por construção |
| **acrescentar aresta uv, cobertura gulosa** | tirar de u e de v os primos comuns | **✘** não é local | C4, abaixo |
| **produto de todos os vértices** | (∏ p)² com um primo por não-aresta | **✘** não determina ω | C3: estrela K1,3 e K3 ∪ K1 dão os dois 900, com ω 2 e 3 |

C4, inserções de aresta que não mudam nenhum outro par na cobertura gulosa:

| n | densidade | inserções locais | pares afetados (média / máx.) |
|---|---|---|---|
| 12 | 0,3 | 4/49 | 3.67 / 13 |
| 24 | 0,3 | 6/198 | 4.69 / 22 |
| 24 | 0,7 | 24/79 | 1.29 / 6 |

## 3. Contagens, invariantes e algoritmos

| grafo | modelo 2 | estado | fonte |
|---|---|---|---|
| grau de v | Möbius: Σ_{d \| rad v} μ(d) · #{s ∈ S : d \| s} | ✔ medido | C2: 2894/2894 vértices |
| número de k-cliques | contador por máscara de primos; nos inteiros, densidade de Tóth | ◐ exato sempre, só comprime nos inteiros e nos falsos gêmeos | `modelo2-coprimos-2026-11-30.md` §A, B, D, F |
| ω, inteiros | programação dinâmica \|S\| · 2^π(√N) (ARIT) | ◐ só inteiros | `modelo2-omega-inteiros-2026-12-01.md` |
| ω, poucos primos por número | complemento de grafo de linha do multigrafo dos primos; clique = emparelhamento (EMP) | ◐ exato e de 1 nó quando os leves dominam | `modelo2-emparelhamento-2026-12-01.md` |
| **ω, muitos primos por número** | empacotamento de conjuntos; nos inteiros, ω ≤ π(N^(1/3)) + 1 | **✘** a família mix-grandes resiste aos três métodos | `modelo2-emparelhamento-2026-12-01.md` |
| coloração | cada vértice recebe um dos seus primos; a classe "tem o primo p" é independente; χ ≤ k | ◐ válida sempre; justa nos triplos, frouxa nos pares (17 contra ω = 9) | `modelo2-omega-inteiros-2026-12-01.md` |
| **cotas clássicas** (Turán, Caro–Wei, graus, núcleo, cores) | transpostas e medidas só no modelo 1 | **✘** no modelo 2 | `equacoes-transpostas-2026-12-01.md` |
| **ϑ de Lovász, χ exato, componentes** | sem forma aritmética | **✘** não estudado no modelo 2 | — |

## 4. Onde a paridade quebra: o custo da codificação

O que tornou os inteiros fáceis foram três propriedades que um grafo arbitrário não traz:
1. **poucos primos pequenos:** k = π(√N);
2. **um só primo grande por número:** os grupos dos primos grandes são disjuntos;
3. **muitos números leves:** com ≤ 2 primos, onde o emparelhamento resolve.

C5 mede isso na cobertura gulosa de grafos aleatórios:

| n | densidade | primos k | k/n | vértices leves | primos por vértice |
|---|---|---|---|---|---|
| 12 | 0,5 | 11 | 0.92 | 4/12 | 3.17 |
| 24 | 0,5 | 34 | 1.42 | 0/24 | 5.79 |
| 48 | 0,5 | 99 | 2.06 | 0/48 | 10.31 |
| 48 | 0,9 | 83 | 1.73 | 12/48 | 3.65 |
| inteiros 2..30000 | — | 40 | 0.0013 | 14482/29999 | — |

- Num grafo aleatório, k fica igual ou acima de n em 9 dos 12 casos medidos: todos com n = 24 e n = 48, e um com n = 12. Então a programação dinâmica 2^k custa mais
  que a força bruta 2^n.
- Quase nenhum vértice é leve, então o emparelhamento não tem onde agir.
- Nos inteiros, k/n é três ordens de grandeza menor, e cerca de metade dos números é leve.

## 5. Onde trabalhar para completar a paridade

Em ordem de impacto `[juízo]`:

1. **Codificação compacta (o gargalo principal).** Achar, para um grafo dado, números com poucos primos, poucos primos
   por vértice e grupos disjuntos tem custo próprio. A menor cobertura das não-arestas por conjuntos independentes é um
   problema NP-difícil conhecido `[NÃO LIDO — de memória]`.
   - O trabalho útil é caracterizar **quais grafos** admitem codificação compacta, com k pequeno e muitos leves. Para esses
     grafos, os algoritmos dos inteiros transferem.
   - `[hipótese, não testada]` Isso define uma classe de grafos parametrizada por k, e não um atalho para grafos
     arbitrários.
2. **O análogo de "número ≤ N".** Nos inteiros, a condição p·q·r ≤ N força o menor primo abaixo de N^(1/3) e dá
   ω ≤ π(N^(1/j)) + 1.
   - Num grafo codificado não existe N.
   - Falta uma restrição de grafo que faça o mesmo papel: um peso ou uma ordem nos primos que limite quantos primos
     "caros" um vértice pode ter.
3. **mix-grandes.** É o caso dos inteiros que resiste à programação dinâmica, ao MCQ e ao EMP. A rota aberta é combinar a
   programação dinâmica sobre os primos < N^(1/3) com emparelhamento para o resto.
4. **Conjunto independente e complemento.** *Corrigido em 2026-12-01:* a primeira versão dizia que não tinham forma
   aritmética. Têm.
   - O complemento são os mesmos números lidos com mdc > 1.
   - O conjunto independente tem critério exato nas codificações "um primo por não-aresta" e "um primo por independente
     maximal".
   - Fontes: `possibilidades-paridade.js` P2 a P4 e [[research/labs/clique-maximo-espacos/possibilidades-paridade-2026-12-01.md]].
   - O que sobra é o custo: a codificação com primo comum gasta mais primos.
5. **Acrescentar aresta.** Na cobertura gulosa não é local: de 4/49 a 24/79 inserções locais em C4. Uma codificação
   dinâmica precisaria de recodificação parcial.
6. **Invariantes.** O produto de todos os vértices não determina ω (C3). As cotas clássicas, o ϑ de Lovász e os
   componentes ainda não foram transpostos para o modelo 2.

## Precedência

- Grafo de coprimos dos inteiros e o tamanho do maior conjunto dois a dois coprimo (Erdős); complemento de grafo de linha
  e emparelhamento (Edmonds); menor cobertura por cliques como problema NP-difícil: `[NÃO LIDO — de memória]`.
- No lab: o de-para junta `vertice-livre-de-quadrado`, `modelo2-coprimos`, `equacoes-transpostas`,
  `modelo2-omega-inteiros` e `modelo2-emparelhamento`. A cobertura gulosa de C4 e C5 é cópia da de `modelo2-coprimos.js`.
