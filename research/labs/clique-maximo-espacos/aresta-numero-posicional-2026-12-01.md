---
id: research.labs.clique-maximo-espacos.aresta-numero-posicional-2026-12-01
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

# A aresta carrega o clique: um número só, uma casa por tamanho

Ideia do Guilherme (2026-12-01), refinando [[research/labs/clique-maximo-espacos/aresta-cliques-maximais-2026-12-01.md]]:

> clique 4v tem 6 arestas, todas as arestas devem ter o mesmo valor que representa um clique-4 (1 4 6 4 1); quando
> retirar uma aresta sobra 5 arestas que devem representar os cliques que sobraram, 1 4 5 2 0. O número do grafo
> precisa representar todos esses cliques, 6 4 1. A cada remoção os valores das arestas precisam ser o valor
> correspondente à quantidade de cliques. Precisa encontrar uma forma de diferenciar cada tamanho de clique dentro do
> valor.

Fonte: `node experimentos/aresta-numero-posicional.js 1`, seções E1 a E5. Uma semente.

## A forma: número posicional

- **Cada tamanho de clique é uma casa** de um número em base b. Com c_k cliques de k vértices:
  - lido da esquerda para a direita, como o Guilherme escreveu: N(G) = Σ_k c_k · b^(n−k);
  - no script, a forma equivalente Σ_k c_k · b^k, com as casas lidas a partir das unidades.
- **O número da aresta uv** guarda os cliques que contêm uv, por tamanho. São os cliques da vizinhança comum
  N(u) ∩ N(v), cada um somado a u e v.
- **As casas não se misturam** quando b é maior que a maior contagem.
  - b = 10 serve até K4: K5 já tem 10 arestas, e 11^5 = 161051 transborda.
  - b = 2^n serve sempre, porque c_k ≤ C(n, k) < 2^n.

## E1. O exemplo, em base 10

| | casas | número do grafo | número de cada aresta |
|---|---|---|---|
| K4 | 1 4 6 4 1 | 14641 = 11^4 | todas as 6: 1 2 1 → 121 |
| K4 sem cd | 1 4 5 2 0 | 14520 | ab: 1 2 0; ac, ad, bc, bd: 1 1 0 |

- **Tirar a aresta é uma subtração:** 14641 − 121 = 14520. O número do grafo menos o número da aresta tirada dá o
  novo número do grafo (conta pelo `node -e` da sessão, que deu diferenca 121).
- **O número do grafo sai das arestas:** c_k = Σ_e (casa k da aresta e) / C(k, 2). No K4 sem cd isso dá 5 2 0. Um
  clique de k vértices aparece em cada uma das suas C(k, 2) arestas.
- No K4 todas as arestas têm o mesmo número, como pedido. Depois da remoção, ab carrega os dois triângulos e as outras
  quatro, um cada.

## Resultados

- **E2, a subtração vale sempre, e sem "empresta um".** Foram 380 remoções, até esvaziar, em 16 grafos (n = 6 a 12,
  b = 2^n). Falhas: 0 na identidade, 0 contra a força bruta, 0 na leitura de ω pela casa mais alta e 0 em c_k pelas
  arestas.
- **E2, quais números de aresta mudam.** Ao tirar uv, muda exatamente o número das arestas e tais que e ∪ {u, v} é
  clique, e a variação é o número desse clique. Foram 0 falhas nas duas conferências.

  | n | p | arestas que mudam por remoção (média / máx.) | arestas presentes (média) |
  |---|---|---|---|
  | 8 | 0,5 | 0.85 / 5 | 6.3 |
  | 12 | 0,5 | 1.88 / 11 | 16.3 |
  | 12 | 0,8 | 5.87 / 32 | 25.3 |

- **E3, a forma fatorada vira aritmética** (47/47 iguais à contagem direta):
  - K_n = (b + 1)^n, a linha de Pascal;
  - junção (série) = produto dos números;
  - união (paralelo) = soma − 1, na forma lida a partir das unidades;
  - nó primo com quociente Q e módulos M_i: Σ_{K clique de Q} ∏_{i ∈ K} (N(M_i) − 1);
  - Moon–Moser = (1 + 3b)^t. Em t = 4 as casas são 1 12 54 108 81.
- **E4, as arestas sozinhas não se atualizam.** Achou-se um conflito em 142 triângulos. As três arestas tinham o mesmo
  número nos dois grafos (casas 1 6 11 8 2 em cada aresta). Mas os cliques que contêm o triângulo eram 1 4 5 2 num grafo
  e 1 5 6 2 no outro.
  - Ou seja, para atualizar uma aresta é preciso o número do triângulo, que os números das arestas não dão. Para
    atualizar o triângulo, o do clique de 4, e assim por diante.
- **E5, o número é pequeno.**

  | grafo | n | ω | cliques (total) | menor base | bits do número |
  |---|---|---|---|---|---|
  | G(40; 0,5) | 40 | 8 | 5728 | 2136 | 90 |
  | G(25; 0,9) | 25 | 15 | 337152 | 73738 | 246 |
  | Moon–Moser t = 8 | 24 | 8 | 65536 | 20413 | 128 |

## Leitura

1. **Medido:** a forma pedida existe e é exata. Cada tamanho de clique tem uma casa, e todas as regras pedidas valem:
   - o K4 tem as 6 arestas iguais;
   - tirar uma aresta é subtrair o número dela (14641 − 121 = 14520);
   - as casas não se misturam com b maior que a maior contagem;
   - o número do grafo sai das arestas;
   - ω é a casa mais alta não nula.
2. **Medido:** o número é pequeno. Tem no máximo n + 1 casas de n bits (b = 2^n). Nos grafos medidos, com a menor base, ficou
   entre 37 e 246 bits. É bem menos que a lista de maximais. No Moon–Moser, os 3^t maximais viram (1 + 3b)^t, de 128 bits em
   t = 8.
3. **Medido:** a atualização não é local nos números das arestas (E4). A aresta precisa do número do triângulo, que
   precisa do número do clique de 4. Guardar um número por clique é guardar todos os cliques: 65536 no Moon–Moser t = 8,
   mais que os maximais.
4. `[juízo]` Então o custo mudou de lugar. O número do grafo é pequeno, mas calculá-lo é contar cliques de todos os
   tamanhos. Isso é #P-difícil em geral, e a casa mais alta não nula já é o próprio ω (NP-difícil decidir)
   `[NÃO LIDO — de memória]`. A pergunta útil é **de onde vem o número da aresta**:
   - pela vizinhança comum, que é a recursão do lab (`aresta-pascal-vizinhanca-2026-11-08.md`, o andador);
   - ou pela forma fatorada (E3), que dá o número por produto e soma nos cografos, e nos nós primos pede os cliques do
     quociente.
   - **Medido depois** em [[research/labs/clique-maximo-espacos/aresta-numero-fatorado-2026-12-01.md]]: o número de cada
     aresta sai da árvore modular com exceções, como produto de fatores ao longo do caminho dela. O MM + 6 quebradores
     com t = 11 cabe em 124 símbolos, contra 4206592 cliques.
5. `[juízo]` E3 liga esta linha à de hoje sobre fatores. Na forma fatorada o número do grafo é aritmético:
   - a junção multiplica, a união soma, e o MM + x + y precisa da lista de cliques do quociente primo;
   - é a mesma parede de `aresta-fatores-modulares-2026-12-01.md`, mas agora com contagem em vez de lista;
   - [[research/labs/clique-maximo-espacos/excecoes-otimo-2026-12-01.md]] mede quantas exceções cada grafo exige.

## Precedência

- O vetor (1 4 6 4 1) é o polinômio de cliques C(G, x) = Σ c_k x^k. A identidade "tirar uv subtrai x²·C(vizinhança
  comum)" é de Hoede & Li (1994), Corolário 3.6, `[LIDO]` no lab, como registra `estado-do-lab-2026-11-30.md`. A leitura
  "c_k pelas arestas / C(k, 2)" já está em `pascal-porcentagem-2026-11-28.md`. A fita de Pascal do K_n está em
  `fita-pascal-remocao-2026-11-09.md`.
- O número posicional é C(G, b): avaliar um polinômio numa base grande para guardar os coeficientes em casas é a
  substituição de Kronecker `[NÃO LIDO — de memória]`. O produto na junção e a soma na união para o polinômio de cliques
  são da literatura de polinômios de grafos `[NÃO LIDO — de memória]`.
- O que é da linha do Guilherme: pedir que **um só número** carregue todos os tamanhos e que a remoção seja uma conta
  sobre ele. O que é deste relatório: medir que isso vale sem "empresta um" (E2), que a forma fatorada vira aritmética
  (E3), e que as arestas sozinhas não se atualizam (E4).
- Busca no lab: `git grep -n -E "11\^|14641|C\(k, ?2\)|binom\(k, ?2\)|base b"` e, em seis notas de Pascal e do número por
  aresta, `git grep -n -i -E "um (só|unico|único) n[uú]mero|posicional|em base|casas? de|d[ií]gitos?"`, nos .md do lab (git 2.47.1) não achou codificação posicional da
  linha da aresta. O controle positivo foi "C(k, 2)", achado em `pascal-porcentagem-2026-11-28.md`.
