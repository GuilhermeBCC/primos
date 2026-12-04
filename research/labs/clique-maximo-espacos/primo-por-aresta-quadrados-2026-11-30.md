---
id: research.labs.clique-maximo-espacos.primo-por-aresta-quadrados-2026-11-30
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

# Um primo por aresta: quadrados no produto

Pedido do Guilherme (2026-11-30): registrar o método do K4 com um primo por aresta (modelo 1, aresta ⟺ mdc > 1),
vindo de um texto externo. Ele não falhou: é a representação Q1 de
[[research/labs/clique-maximo-espacos/vertice-livre-de-quadrado-2026-11-30.md]], em que a regra de remoção vale.

## 1. O K4

Fonte: `node experimentos/primo-por-aresta-k4.js`.

Os primos das arestas são 2, 3, 5, 7, 11 e 13. Os vértices são 30 = 2·3·5, 154 = 2·7·11, 273 = 3·7·13 e
715 = 5·11·13.

- As 6 arestas têm mdc 2, 3, 5, 7, 11 e 13, e o mdc dos 4 vértices é 1.
- O produto dos 4 vértices é 901800900, igual a (2·3·5·7·11·13)². Cada primo aparece uma vez em cada ponta da sua
  aresta.
- Tirando o 13 do 273 (que vira 21), só some a aresta 21–715: mdc(21, 715) = 1, e as outras 5 arestas ficam.

## 2. O critério dos quadrados

Com um primo por aresta, os primos ao quadrado em ∏S são exatamente as arestas com as duas pontas em S. Daí:

> S é clique ⟺ ∏S tem exatamente C(k,2) primos ao quadrado, com k = |S|.

Prova: cada primo p_uv divide só u e v. Então p_uv² divide ∏S ⟺ u, v ∈ S. O número de primos ao quadrado é o
número de arestas dentro de S, e esse número é C(k,2) ⟺ S é clique.

O script confere o critério em todos os subconjuntos com pelo menos 2 vértices: 11/11 no K4 e 11/11 depois da
remoção. Por exemplo, {30, 21, 715} fica com 2 primos ao quadrado em vez de 3.

É o espelho do modelo 2:

| modelo | um primo por… | S é clique ⟺ |
|---|---|---|
| 1 (mdc > 1) | aresta | ∏S tem todos os C(k,2) quadrados possíveis |
| 2 (mdc = 1) | não-aresta | ∏S não tem nenhum quadrado |

`[juízo]` O método representa o grafo e testa um conjunto dado. Ele não diz quais k vértices testar.

## 3. Quadrados perfeitos dentro de grafos aleatórios

Pedido do Guilherme: com esse método, procurar quadrados perfeitos dentro de grafos aleatórios.

Fonte: `node experimentos/primo-por-aresta-quadrados.js 1`. São 36 grafos: n = 10, 12 e 14, com densidade de 0,1 a
0,9 [relato: parâmetros do script], nos modelos 1 e 2. Para cada grafo, o script percorre **todos** os subconjuntos
não vazios, multiplica os números de verdade (BigInt, até 30 dígitos por vértice) e testa se o produto é quadrado
perfeito pela raiz inteira.

**Resultado, nos 36 grafos sem exceção:**

| o que foi testado | resultado |
|---|---|
| quantidade de quadrados perfeitos | exatamente 2^c − 1, com c = número de componentes conexas |
| quem são | todos são uniões de componentes inteiras |
| parte livre de quadrado de ∏S | é o produto dos primos das arestas de corte δ(S), em todos os subconjuntos |
| critério de clique (C(k,2) quadrados) | vale em todos os subconjuntos |

Alguns casos da saída:

| modelo | n | densidade | componentes | quadrados | quadrados que são clique |
|---|---|---|---|---|---|
| M1 | 14 | 0,5 | 1 | 1 | 0 |
| M1 | 14 | 0,1 | 6 | 63 | 3 |
| M1 | 10 | 0,1 | 7 | 127 | 0 |
| M2 | 10 | 0,9 | 7 | 127 | 57 |

Num grafo conexo, o único quadrado é o produto de todos os vértices, como no K4 da seção 1. No modelo 1, os poucos
quadrados que são clique são componentes que já são cliques (por exemplo, uma aresta isolada: o produto é p²). No
modelo 2, as componentes são as do complemento. Ali os quadrados que são clique vêm de vértices universais de G
(número 1) e de componentes do complemento que são cliques de G.

### Por que dá isso

Prova curta: pense em cada vértice como o vetor de paridade dos seus primos. ∏S é quadrado ⟺ cada primo aparece um
número par de vezes ⟺ toda aresta tem as duas pontas em S ou nenhuma ⟺ S não tem aresta de corte ⟺ S é união de
componentes. Os conjuntos "sem corte" são 2^c, e tirando o vazio sobram 2^c − 1.

`[juízo, fonte não buscada]` Isso é o fato conhecido de que a matriz de incidência tem posto n − c sobre GF(2).

### Leitura

1. **Quadrado perfeito acha componentes, não cliques.** Componentes se acham por busca em largura em tempo linear.
   Procurar quadrados é um jeito caro de fazer algo barato.
2. `[juízo]` **A distância até um quadrado mede corte e densidade.** No produto ∏S, as arestas internas viram
   quadrados e as arestas de corte ficam com expoente 1. Então:
   - "∏S quase quadrado" significa poucas arestas de corte, ou seja, corte mínimo, um problema polinomial;
   - "com |S| = k fixo, o máximo de quadrados" é o subgrafo mais denso de k vértices, um problema NP-difícil
     `[NÃO LIDO]`;
   - atingir C(k,2) quadrados é o k-clique.

   Assim, a aritmética dos quadrados só reescreve o mesmo problema. O lado fácil (corte) continua fácil e o lado
   difícil (densidade máxima) continua difícil.

Durante a escrita, a raiz inteira do script travava: o ajuste final andava de 1 em 1 a partir de uma estimativa de
ponto flutuante. Foi trocada por Newton começando acima da raiz, e conferida em 5003/5003 casos
[relato: teste da raiz no scratchpad da sessão] antes da rodada registrada.

## 4. Medição: a aritmética dos quadrados reescreve problemas de grafo conhecidos

Pedido do Guilherme (2026-12-01): medir a afirmação da leitura 2 da seção 3.

Fonte: `node experimentos/reescritas-quadrados.js 1`. São 12 grafos aleatórios: n = 10, 12, 14 e 16, com densidade
0,2, 0,5 e 0,8 [relato: parâmetros do script], no modelo 1 com um primo por aresta.

- **Lado aritmético:** para cada subconjunto S, calcula o produto real ∏S (BigInt) e conta os primos que aparecem ao
  quadrado e os que aparecem com expoente ímpar.
- **Lado grafo:** algoritmos independentes, sem números.

| reescrita | lado aritmético | lado grafo | iguais |
|---|---|---|---|
| R1 | ∏S é quadrado perfeito (raiz inteira) | uniões de componentes (busca em largura) | 12/12 |
| R2 | mínimo, sobre S próprio, de primos com expoente ímpar | corte mínimo global (Stoer–Wagner) | 12/12 |
| R3 | máximo de quadrados com \|S\| = k, para todo k | subgrafo mais denso de k vértices (força bruta em bitset) | 12/12 |
| R4 | maior k com C(k,2) quadrados | número de clique ω (Bron–Kerbosch com pivô) | 12/12 |

A saída resume: `12/12 grafos com R1, R2, R3 e R4 iguais nos dois lados`.

Tempos de uma rodada de relógio, só como pista:

| n | densidade | aritmético | busca em largura | Stoer–Wagner | mais denso (força bruta) | Bron–Kerbosch |
|---|---|---|---|---|---|---|
| 10 | 0,2 | 4,2 ms | 0,185 ms | 0,371 ms | 0,5 ms | 0,255 ms |
| 14 | 0,5 | 300,9 ms | 0,027 ms | 0,075 ms | 0,7 ms | 0,067 ms |
| 16 | 0,8 | 2344,8 ms | 0,010 ms | 0,091 ms | 2,0 ms | 0,056 ms |

### Leitura

1. **Medido:** as quatro reescritas dão as mesmas respostas que os algoritmos de grafo, em todos os 12 grafos.
2. **Medido:** o lado aritmético percorre os 2^n subconjuntos com multiplicação de inteiros grandes, e o tempo cresce
   junto: de 4,2 ms em n = 10 para 2344,8 ms em n = 16. A força bruta do subgrafo mais denso percorre os mesmos 2^n
   subconjuntos em bitset e ficou em 2,0 ms no maior caso. A aritmética é a mesma força bruta, com cada passo mais caro.
3. **Não medido aqui:** a coluna de dificuldade da seção 3 (linear, polinomial, NP-difícil, NP-completo) vem da
   literatura `[NÃO LIDO]`, não desta medição. O que a medição mostra é a equivalência das respostas e o custo nestes
   tamanhos. Bron–Kerbosch é exponencial no pior caso, mas foi rápido nestes grafos pequenos.

## 5. O número do grafo e o clique máximo

Pergunta do Guilherme (2026-12-01): com o valor final do grafo, dá para relacionar o clique máximo com um quadrado
perfeito? E, antes disso, como achar um quadrado perfeito dentro do número que representa o grafo?

Fonte: `node experimentos/quadrado-do-grafo.js 1`.

**O número do grafo.** No modelo 1, o produto de todos os vértices é N_G = (∏ p_e)², em que p_e são os primos das
arestas. Ele é sempre quadrado perfeito, como no K4 da seção 1.

**Os quadrados dentro dele.** Os divisores quadrados de N_G são os d², com d formado por um subconjunto F dos primos
das arestas. Existem 2^m deles, com m arestas. Um divisor d² tem **forma de clique** quando F contém todos os pares
dos vértices que F toca.

### A. N_G sozinho não determina ω

| grafo | vértices | N_G | ω |
|---|---|---|---|
| P4 (caminho 1-2-3-4) | 2, 6, 15, 5 | 900 | 2 |
| K3 ∪ K1 (triângulo + isolado) | 6, 10, 15, 1 | 900 | 3 |

Dois grafos com o mesmo número de arestas usam os mesmos primos e têm o mesmo N_G, mas ω diferente. O número final
só guarda **quantas** arestas existem. Para saber **quais pares** elas ligam, é preciso o dicionário primo → par, e
esse dicionário é o próprio grafo.

### B. Com o dicionário, o clique máximo é o maior quadrado com forma de clique

Em 12 grafos aleatórios (n de 6 a 9, densidade 0,4, 0,6 e 0,8 [relato: parâmetros do script]):

- os divisores quadrados com forma de clique são exatamente os cliques com 2 ou mais vértices;
- o maior suporte entre eles é ω.

A saída resume: `12/12 grafos com N_G = (∏p)^2, formas de clique = cliques e maior suporte = ω`.

| n | densidade | m | divisores quadrados (2^m) | subconjuntos de vértices (2^n) | com forma de clique | ω |
|---|---|---|---|---|---|---|
| 6 | 0,8 | 12 | 4096 | 64 | 23 | 4 |
| 8 | 0,8 | 20 | 1048576 | 256 | 58 | 5 |
| 9 | 0,8 | 24 | 16777216 | 512 | 46 | 4 |

### Leitura

1. **A relação existe e é exata:** ω é o número de vértices do maior divisor quadrado de N_G com forma de clique.
2. **Ela não ajuda a achar o clique.** Procurar entre os divisores quadrados é procurar entre 2^m subconjuntos de
   arestas, contra 2^n subconjuntos de vértices. Em n = 9, densidade 0,8, são 16777216 divisores contra 512
   subconjuntos. E reconhecer a forma de clique exige o dicionário, ou seja, o grafo.
3. `[juízo]` Achar um quadrado perfeito dentro de N_G é fácil, porque todos os 2^m divisores d² são quadrados. O
   difícil é achar o que tem forma de clique, e isso é o mesmo problema escrito em divisores.

## Precedência interna

- [[research/labs/clique-maximo-espacos/experimentos/grafo-por-arestas.js]] (2026-10-29) já dava a cada par de
  vértices o seu próprio primo e testava "produto das arestas dentro de S == id(S)^(|S|−1)".
- A entrada 4 do histórico de `remocao-ordem-2026-11-08` concluiu "primo por aresta só identifica (tabela 2^m)".
- O critério acima é a mesma contagem de arestas internas, escrita como contagem de quadrados.
