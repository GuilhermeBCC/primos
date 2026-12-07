---
id: research.labs.clique-maximo-espacos.teto-degeneracao-2026-12-07
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-07
atualizado_em: 2026-12-07
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Teto por degeneração: k* = O(d² log n), e o esparso G(n, c/n) é Θ(log n)

Pedido do Guilherme (2026-12-07): atacar o teto do esparso de grau médio fixo, a última classe "entre as duas" de
[[research/labs/clique-maximo-espacos/mapa-classes-2026-12-02.md]]. O teto de lá dependia do grau máximo Δ, que em
G(n, c/n) cresce com n.

k* é o menor número de primos pequenos da codificação A1, sobre todas as colorações e coberturas (definição em
[[research/labs/clique-maximo-espacos/piso-kneser-coprimos-2026-12-03.md]]).

Fonte: `node experimentos/teto-degeneracao.js 1` (Node v26.7.0, cerca de 60 s). As partes da saída são citadas como §1..§3
do script.

## 1. Teto por degeneração

Um grafo é **d-degenerado** se todo subgrafo tem um vértice de grau ≤ d. Equivalentemente, há uma ordem dos vértices em que
cada vértice tem no máximo d vizinhos antes dele (remove-se repetidamente um vértice de grau mínimo e inverte-se a ordem).

**Proposição.** Se G é d-degenerado, com d ≥ 1 e X ≥ 1 pares não adjacentes, então k*(G) ≤ ⌊e²(d + 1)²·ln X⌋ + 1.

**Prova.**
- Cores: cada vértice sozinho. Todo par não adjacente tem de cair num primo pequeno.
- Fixe a ordem de degeneração. Um primo pequeno é sorteado assim: cada vértice entra em S com probabilidade p, de forma
  independente, e I = {u ∈ S : nenhum vizinho anterior de u está em S}.
- **I é independente.** Se u e w são vizinhos, com u antes de w, e os dois estão em I, então u ∈ S. Mas w ∈ I exige que
  nenhum vizinho anterior de w esteja em S, e u é um deles. Contradição.
- **Um par não adjacente cai em I com boa chance.** Para u, v não adjacentes, nenhum é vizinho anterior do outro. O evento
  "u, v ∈ S e nenhum vizinho anterior de u ou de v em S" envolve no máximo 2 + 2d vértices distintos. Então
  P(u, v ∈ I) ≥ p²(1 − p)^(2d).
- Com p = 1/(d + 1): p²(1 − p)^(2d) = (d/(d + 1))^(2d)/(d + 1)² ≥ 1/(e²(d + 1)²), porque (1 + 1/d)^d ≤ e.
- Com R sorteios independentes, o número esperado de pares descobertos é ≤ X·(1 − q)^R < X·e^(−qR), com
  q = 1/(e²(d + 1)²). Isso é < 1 quando R > e²(d + 1)²·ln X. Então existe escolha de R conjuntos que cobre tudo.

É o argumento do teto de [[research/labs/clique-maximo-espacos/exato-abertas-2026-12-01.md]] §3, com o grau máximo Δ
trocado pela degeneração d. Δ só entrava para limitar quantos vizinhos podem matar u. Com a ordem, basta olhar os vizinhos
anteriores.

**Consequências diretas.** A proposição vale para toda classe com degeneração limitada; nessas, k* = O(log n):
- árvores e florestas (d = 1);
- grafos planares (d ≤ 5 `[NÃO LIDO — de memória: todo planar tem vértice de grau ≤ 5]`);
- grau máximo fixo (d ≤ Δ), que era o caso de `exato-abertas`.

## 2. G(n, c/n) tem degeneração limitada

**Lema.** Fixe c > 0 e t = max(3, ⌈e·c⌉). Com probabilidade que tende a 1, todo conjunto de s vértices de G(n, c/n)
induz menos de t·s arestas. Logo todo subgrafo tem grau médio < 2t, um vértice de grau ≤ 2t − 1, e d ≤ 2t − 1.

**Prova (primeiro momento).**
- Só importam conjuntos com t·s ≤ C(s, 2), isto é, s ≥ 2t + 1.
- Usando C(a, b) ≤ (ea/b)^b, a probabilidade de algum S com |S| = s ter ≥ t·s arestas é no máximo
  C(n, s)·C(C(s,2), ts)·(c/n)^(ts) ≤ (en/s)^s·(e·s/(2t))^(ts)·(c/n)^(ts) = [e·(ec/(2t))^t·(s/n)^(t−1)]^s.
- Com t ≥ e·c, (ec/(2t))^t ≤ 2^(−t), e o colchete é ≤ e·2^(−t)·(s/n)^(t−1) ≤ 0,34·(s/n)^(t−1), porque t ≥ 3.
- **s ≤ √n:** cada termo é ≤ n^(−(t−1)s/2) ≤ n^(−(t−1)(2t+1)/2) ≤ n^(−7), e são no máximo √n termos.
- **s > √n:** cada termo é ≤ 0,34^√n, e são no máximo n termos.
- A soma vai a 0.

**Medido (§1 do script).** A degeneração medida fica muito abaixo da cota do lema:

| c | d em n = 10^3 | n = 10^4 | n = 10^5 | n = 10^6 | cota 2t − 1 |
|---|---|---|---|---|---|
| 1 | 1 | 2 | 2 | 2 | 5 |
| 3 | 2 | 2 | 2 | 2 | 17 |
| 6 | 4 | 4 | 4 | 4 | 33 |

No mesmo sorteio, Δ cresce: de 10 a 14 em c = 3 e de 16 a 22 em c = 6.

**Teorema (esparso).** Com probabilidade que tende a 1, k*(G(n, c/n)) ≤ ⌊e²·(2t)²·ln C(n,2)⌋ + 1 = O(c² log n), pela
Proposição com d ≤ 2t − 1.

## 3. Piso

- As arestas isoladas de G(n, c/n) formam um emparelhamento induzido.
- O número esperado delas é C(n,2)·(c/n)·(1 − c/n)^(2(n−2)) ≈ (c/2)·e^(−2c)·n. A concentração vem do segundo momento
  `[NÃO LIDO — de memória: argumento padrão]`.
- O script mede a razão "isoladas/n" perto de (c/2)e^(−2c): 0,0665 contra 0,0677 em c = 1, e 0,0036 contra 0,0037 em
  c = 3, ambos em n = 10^6 (§1).
- Com emparelhamento induzido m = Θ(n), o piso de `exato-abertas` §2 dá k* ≥ B(m) ~ ½·log₂ n (teorema dos dois
  conjuntos de Bollobás `[NÃO LIDO — de memória]`).
- Em c = 6 a constante é minúscula: 19 arestas isoladas em n = 10^6. O piso é assintótico.

**Conclusão.** k*(G(n, c/n)) = Θ(log n) com probabilidade que tende a 1. O teto está provado aqui. O piso está provado
dado Bollobás e a concentração das arestas isoladas.

## 4. Sorteio medido (§2 do script, c = 3)

| n | d | Δ | sorteios até cobrir | sorteios/ln n | teto por d | teto por Δ | exata (mdc) |
|---|---|---|---|---|---|---|---|
| 50 | 3 | 9 | 347 | 88.7 | 833 | 5201 | true |
| 100 | 3 | 8 | 511 | 111.0 | 1002 | 5072 | true |
| 200 | 2 | 8 | 413 | 77.9 | 658 | 5916 | true |
| 300 | 2 | 9 | 440 | 77.1 | 712 | 7908 | true |
| 500 | 2 | 8 | 505 | 81.3 | 780 | 7020 | — |
| 1000 | 2 | 10 | 595 | 86.1 | 873 | 11729 | — |
| 2000 | 2 | 9 | 620 | 81.6 | 965 | 10720 | — |
| 4000 | 2 | 10 | 676 | 81.5 | 1057 | 14211 | — |

- **O que as colunas mostram.**
  - Todos os conjuntos sorteados eram independentes (coluna "independentes" do script).
  - A codificação em inteiros reproduz o grafo, conferida par a par pelo mdc, em n ≤ 300.
  - De n = 200 a 4000, "sorteios/ln n" fica entre 77 e 87: crescimento logarítmico.
- **Só assintótico.** Os sorteios passam de n até n = 500 ou mais. Para n desse tamanho, a codificação é muito pior que
  usar um primo por vértice. O teto por Δ é de 7 a 13 vezes o teto por d na tabela.

## Leitura

1. **A última classe "entre as duas" fecha como barata: k*(G(n, c/n)) = Θ(log n).** O teto não depende do grau máximo,
   só da degeneração, que é constante em G(n, c/n).
2. **O critério do teto passa a ser a degeneração.** Toda classe de degeneração limitada é barata por cima: árvores,
   planares, grau limitado, união de cliques de tamanho fixo (d = s − 1), grade e ciclo (d = 2). As caras e as
   intermediárias do mapa têm degeneração que cresce com n:
   - Kneser K(m,2) é regular de grau C(m − 2, 2) (os pares disjuntos de um par fixo), e grafo r-regular tem degeneração
     exatamente r. Então d = C(m − 2, 2) = Θ(n), e o teto daqui não serve; o valor certo, m − 1, veio de outra construção;
   - bipartido aleatório e G(n, p) com p fixo têm grau mínimo Θ(n).
3. `[juízo]` **A Leitura 1 do mapa ("desordem densa do complemento") ganha uma forma mais precisa:** o teto é governado pela
   degeneração do próprio grafo. Isso não decide cografo e intervalo. Um intervalo pode ter cliques grandes e, portanto,
   degeneração grande. Lá o piso ≥ n numa instância continua sem explicação assintótica.

## Precedência

- **Alon 1986** ("Covering graphs by the minimum number of equivalence relations", Combinatorica 6): se G tem n vértices,
  grau mínimo ≥ 1 e grau máximo ≤ d, então cc(Ḡ) ≤ 2e²(d + 1)²·ln n `[LIDO — via citação na Introdução de B. Ning,
  arXiv:2608.11132 (HTML); o PDF de Alon é digitalizado e não foi extraível]`.
  - Como k* ≤ cc(Ḡ) (cores sozinhas, primos pequenos = cliques do complemento), o teto por grau máximo de `exato-abertas`
    §3 **é essencialmente o de Alon**, com ln C(n,2) no lugar de 2 ln n.
  - Ning diz que a construção de Alon é "aleatória em dois estágios", mas o artigo não foi lido. Não sei se é a mesma
    construção usada aqui.
  - Segundo a mesma busca, o caso d = 2 era de de Caen, Gregory e Pullman.
- **A versão por degeneração** não apareceu em duas consultas na web (2026-12-07, modo padrão):
  - "Alon covering graphs by minimum number of equivalence relations complement maximum degree d O(d^2 log n) clique cover";
  - "edge clique cover number complement of d-degenerate graph upper bound log n".
- O resumo da segunda consulta não trouxe enunciado com degeneração, e o corpo de Ning (cerca de 74% lido no HTML) também
  não tem. Isto não é afirmação de ausência: a busca foi curta e sem controle positivo. A troca de Δ por d é um passo
  curto, e pode ser folclore. Não reivindicar.
- **Alcance (AGENTS.md §2.13).** k* é objeto do lab. Isto é **instrumento**.
- **Vão de literatura.** O PDF de Alon é digitalizado e não foi extraível. O mais perto da fonte foi a citação por Ning.
