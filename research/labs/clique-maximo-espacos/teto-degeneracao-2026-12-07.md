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

# Teto por degeneração e piso de Alon: k*(G(n, c/n)) = Θ(log n) com alta probabilidade

Pedido do Guilherme (2026-12-07): atacar o teto do esparso de grau médio fixo. Era a última classe "entre as duas" de
[[research/labs/clique-maximo-espacos/mapa-classes-2026-12-02.md]], e o teto de lá dependia do grau máximo Δ, que cresce
com n em G(n, c/n).

k* é o menor número de primos pequenos da codificação A1, sobre todas as colorações próprias e coberturas (definição em
[[research/labs/clique-maximo-espacos/piso-kneser-coprimos-2026-12-03.md]]).

Fonte: `node experimentos/teto-degeneracao.js <semente>`, com sementes 1, 2 e 3 (Node v26.7.0, cerca de 60 s cada). As
partes da saída são citadas como §1..§3 do script.

## 1. Teto por degeneração

Um grafo é **d-degenerado** se todo subgrafo tem um vértice de grau ≤ d. Equivalentemente, há uma ordem dos vértices em
que cada vértice tem no máximo d vizinhos antes dele: remove-se repetidamente um vértice de grau mínimo e inverte-se a
ordem.

**Proposição.** Seja G d-degenerado, com d ≥ 1 e X ≥ 1 pares não adjacentes. Então k*(G) ≤ ⌊e²(d + 1)²·ln X⌋ + 1.

**Prova.**
- **Cores:** cada vértice sozinho, o que é uma coloração própria. Todo par não adjacente tem de cair num primo pequeno.
- **Sorteio de um primo pequeno:** fixe a ordem de degeneração. Cada vértice entra em S com probabilidade p, de forma
  independente, e I = {u ∈ S : nenhum vizinho anterior de u está em S}.
- **I é independente.** Se u e w são vizinhos, com u antes de w, e os dois estão em I, então u ∈ S. Mas w ∈ I exige que
  nenhum vizinho anterior de w esteja em S, e u é um deles.
- **Um par não adjacente cai em I com boa chance.**
  - Para u, v não adjacentes, nenhum é vizinho anterior do outro.
  - O evento "u, v ∈ S e nenhum vértice de N⁻(u) ∪ N⁻(v) em S" tem probabilidade p²(1 − p)^|N⁻(u) ∪ N⁻(v)|, e esse
    conjunto tem no máximo 2d vértices.
  - Logo P(u, v ∈ I) ≥ p²(1 − p)^(2d).
- **Escolha de p:** com p = 1/(d + 1), p²(1 − p)^(2d) = (d/(d + 1))^(2d)/(d + 1)² ≥ 1/(e²(d + 1)²), porque
  (1 + 1/d)^d ≤ e.
- **Existência:** com R sorteios independentes, o número esperado de pares descobertos é < X·e^(−qR), com
  q = 1/(e²(d + 1)²). Isso é < 1 quando R > e²(d + 1)²·ln X, e então alguma escolha de R conjuntos cobre tudo.

É o Lema 3.2 de Alon 1986 (ver Precedência), com o grau máximo trocado pela degeneração. Lá um vértice sorteado sai se
**algum** vizinho foi sorteado, e a conta usa Δ. Aqui só os vizinhos anteriores contam, e a conta usa d. O teto de
[[research/labs/clique-maximo-espacos/exato-abertas-2026-12-01.md]] §3 é o de Alon.

**Consequências.** Toda classe de degeneração limitada tem k* = O(log n):
- árvores (d = 1);
- grade e ciclo (d = 2);
- união de cliques de tamanho s (d = s − 1);
- grau máximo Δ (d ≤ Δ);
- planares (d ≤ 5, porque um planar com n ≥ 3 vértices tem no máximo 3n − 6 arestas, logo grau médio < 6).

**Suficiente, não necessária.** O multipartido completo com partes de 3 tem k* = 0 e degeneração n − 3. Degeneração
limitada garante teto O(log n), mas não é critério de barata.

## 2. G(n, c/n) tem degeneração limitada

**Lema.** Fixe c > 0 e t = max(3, ⌈e·c⌉). Com probabilidade que tende a 1, todo conjunto de s vértices de G(n, c/n)
induz menos de t·s arestas. Logo todo subgrafo tem grau médio < 2t, e d ≤ 2t − 1.

**Prova (primeiro momento).**
- Só importam os s com t·s ≤ C(s, 2), isto é, s ≥ 2t + 1. Para s menor, nenhum conjunto tem tantas arestas.
- Usando C(a, b) ≤ (ea/b)^b:
  P(algum S com |S| = s tem ≥ ts arestas) ≤ C(n, s)·C(C(s,2), ts)·(c/n)^(ts) ≤ [e·(ec/(2t))^t·(s/n)^(t−1)]^s.
- Com t ≥ e·c vale (ec/(2t))^t ≤ 2^(−t). Com t ≥ 3, o colchete é ≤ (e/8)·(s/n)^(t−1) ≤ 0,34·(s/n)^(t−1).
- **s ≤ √n:** cada termo é ≤ n^(−(t−1)s/2) ≤ n^(−7), e são no máximo √n termos.
- **s > √n:** cada termo é ≤ 0,34^√n, e são no máximo n termos.
- A soma vai a 0.

O lema é frouxo. O valor de d em G(n, c/n) é dado pelos limiares de k-núcleo `[NÃO LIDO — de memória: Pittel–Spencer–
Wormald 1996; 3-núcleo aparece perto de c ≈ 3,35, 4-núcleo perto de 5,15, 5-núcleo perto de 6,8]`. Isso concorda com
d = 2 em c = 3 e d = 4 em c = 6 abaixo.

**Medido (§1 do script, três sementes).** d em n = 10^3, 10^4, 10^5 e 10^6:

| c | semente 1 | semente 2 | semente 3 | cota do lema 2t − 1 |
|---|---|---|---|---|
| 1 | 2, 1, 2, 2 | 2, 2, 2, 2 | 1, 2, 2, 2 | 5 |
| 3 | 2, 2, 2, 2 | 2, 2, 2, 2 | 2, 2, 2, 2 | 17 |
| 6 | 4, 4, 4, 4 | 4, 4, 4, 4 | 4, 4, 4, 4 | 33 |

Nos mesmos grafos, Δ cresce com n: de 9 a 16 em c = 3 e de 14 a 21 em c = 6, nas três sementes.

**Teorema (teto do esparso).** Com probabilidade que tende a 1, k*(G(n, c/n)) ≤ ⌊e²·(2t)²·ln C(n,2)⌋ + 1 = O(c² log n).
Basta aplicar a Proposição com d ≤ 2t − 1.

## 3. Piso pelo Teorema 1.1 de Alon

**Redução.**
- Seja L o grafo do lab e L̄ o seu complemento. Uma codificação A1 de L é uma cobertura das arestas de L̄ por grafos de
  equivalência (uniões disjuntas de cliques):
  - a coloração é um grafo de equivalência, porque as classes são cliques disjuntas de L̄;
  - cada primo pequeno é uma clique de L̄.
- Então eq(L̄) ≤ k*(L) + 1, onde eq é o número de cobertura por equivalências de Alon.

**Teorema 1.1 de Alon** `[LIDO — texto completo]`. Sejam U = (u_1..u_s) e W = (w_1..w_s) tais que u_i w_i não é aresta
de L̄ e, para i < j, u_i = w_j ou u_i w_j é aresta de L̄. Então eq(L̄) ≥ log₂ s.

**Aplicação.**
- Se a_i b_i (i = 1..m) é um emparelhamento induzido de L, tome U = (a_i) e W = (b_i):
  - a_i b_i é aresta de L, logo não é aresta de L̄;
  - a_i e b_j (i ≠ j) não são adjacentes em L, logo a_i b_j é aresta de L̄.
- Então k*(L) ≥ ⌈log₂ m⌉ − 1 para todo emparelhamento induzido de tamanho m.
- **Uma unidade melhor (Corolário 1.2 de Alon).** O emparelhamento induzido é um mK_2 induzido, e k* não cresce ao passar
  para subgrafo induzido (`cobertura-melhor-2026-12-01.md`). O complemento de mK_2 é o complemento de um emparelhamento
  perfeito em n = 2m vértices, com eq = ⌈log₂ 2m⌉ = 1 + ⌈log₂ m⌉. Logo **k*(L) ≥ ⌈log₂ m⌉**.
- Isso é melhor que o piso de `exato-abertas` §2, que vem de Bollobás e dá cerca de ½·log₂ m. Bollobás não foi lido;
  Alon foi.

**No esparso.**
- As arestas isoladas de G(n, c/n) formam um emparelhamento induzido. O número esperado delas é
  C(n,2)·(c/n)·(1 − c/n)^(2(n−2)) ≈ (c/2)·e^(−2c)·n.
- A concentração em torno da média vem do segundo momento `[padrão, não escrito aqui]`.
- O script mede a razão "isoladas/n" perto de (c/2)e^(−2c) em n = 10^6 (§1): 0,0673 a 0,0675 contra 0,0677 em c = 1, e
  0,0037 a 0,0039 contra 0,0037 em c = 3.
- Daí k* ≥ log₂ n − O_c(1) com alta probabilidade; a constante é cerca de −log₂((c/2)e^(−2c)) e depende de c.
- Em c = 6 a constante é minúscula: 16 a 24 arestas isoladas em n = 10^6, nas três sementes.

**Conclusão.** k*(G(n, c/n)) = Θ(log n) com probabilidade que tende a 1. O teto está provado aqui. O piso está provado
pelo Teorema 1.1 de Alon, dada a concentração do número de arestas isoladas.

## 4. Sorteio medido (§2 do script, c = 3, três sementes)

Todos os conjuntos sorteados eram independentes. A codificação em inteiros reproduz o grafo, conferida par a par pelo mdc,
em n ≤ 300, nas três sementes.

| n | sorteios até cobrir (sementes 1, 2, 3) | teto por d | teto por Δ |
|---|---|---|---|
| 50 | 309, 244, 458 | 470 a 833 | 3328 a 4217 |
| 100 | 347, 437, 332 | 564 a 1002 | 4009 a 6261 |
| 200 | 517, 368, 406 | 658 | 5916 a 7303 |
| 300 | 467, 387, 570 | 712 | 7908 a 9568 |
| 500 | 634, 578, 492 | 780 | 7020 a 10486 |
| 1000 | 526, 562, 546 | 873 | 9694 |
| 2000 | 624, 705, 551 | 965 | 10720 a 12971 |
| 4000 | 688, 671, 628 | 1057 | 16912 |

- "Sorteios/ln n", em n ≥ 200, ficou entre 67,8 e 102,0. Isso é compatível com log n, mas não discrimina log n de
  crescimentos parecidos. O logarítmico vem da prova, não da tabela. E os sorteios são cota de cima de k*, não k*.
- O teto por Δ é de 4 a 16 vezes o teto por d nas três sementes (conta por `awk` sobre as três saídas).
- **Só assintótico.** Os sorteios passam de n até n = 300 nas três sementes e em 2 de 3 em n = 500 (a semente 3 deu 492); ficam abaixo de n a partir de n = 1000. Em grau limitado,
  ω ≤ Δ + 1, e a força bruta sobre vizinhanças já é polinomial: na prática esta codificação não compete.

**Gerador.** A primeira versão do script usava o congruencial `(seed·1103515245 + 12345) % 2^31` em ponto flutuante,
igual ao de outros scripts do lab. O produto passa de 2^53 e perde bits, e a sequência cai num ciclo de período 10466 nas
sementes 1, 2, 7 e 12345 (medido com um script de detecção de ciclo no scratchpad da sessão; a revisão achou o mesmo).
O script agora usa mulberry32. Com o gerador antigo, as tabelas não eram reprodutíveis com outro gerador (a revisão refez as contas com outro e obteve a mesma ordem de grandeza, mas outros valores pontuais), e os números acima substituem
os daquela rodada. 71 dos 299 scripts de `experimentos/` contêm a constante 1103515245 (`grep -l -E "1103515245"
experimentos/*.js | wc -l`). Isso fica registrado como oportunidade de defeito.

## Leitura

1. **A última classe "entre as duas" fecha como barata: k*(G(n, c/n)) = Θ(log n) com alta probabilidade.** O teto
   depende só da degeneração, que é constante em G(n, c/n).
2. **A degeneração limitada é condição suficiente para teto O(log n), não necessária.** O multipartido (k* = 0,
   d = n − 3) mostra isso. As caras e as intermediárias do mapa têm degeneração que cresce, e o teto daqui não lhes serve:
   - Kneser K(m,2) é regular de grau C(m − 2, 2), e grafo r-regular tem degeneração r. Então d = Θ(n), e o valor certo,
     m − 1, veio de outra construção;
   - bipartido aleatório e G(n, p) com p fixo têm grau mínimo Θ(n) com alta probabilidade `[padrão, não provado aqui]`.
3. **O piso por emparelhamento induzido sobe para ⌈log₂ m⌉, por Alon (lido).** Isso substitui a dependência de
   Bollobás nas linhas do mapa (grade, ciclo, grau limitado, união de cliques, esparso).
4. **Ciclo, com fonte publicada:**
   - por cima, k*(C_n) ≤ cc(C̄_n) = log₂ n + Θ(log₂ log₂ n) (Ning 2026, ver Precedência);
   - por baixo, k*(C_n) ≥ eq(C̄_n) − 1 ≥ log₂ n − 2 (Corolário 1.3 de Alon), ou ⌈log₂⌊n/3⌋⌉ pelo emparelhamento induzido de
     ⌊n/3⌋ arestas do ciclo, que é um pouco melhor.
   - Então k*(C_n) = log₂ n + O(log log n).
5. `[juízo]` Isto não decide cografo nem intervalo. Um intervalo pode ter cliques grandes e, portanto, degeneração grande.
   Lá o piso ≥ n numa instância continua sem explicação assintótica.

## Precedência

- **Alon 1986.** N. Alon, "Covering graphs by the minimum number of equivalence relations", Combinatorica 6 (1986)
  201–206 `[LIDO — texto completo, 6 páginas, lidas como imagem do PDF digitalizado]`.
  - **Teorema 1.4.** Se H tem grau máximo ≤ d e grau mínimo ≥ 1, então
    log₂ n − log₂ d ≤ eq(H̄) ≤ cc(H̄) ≤ 2e²(d + 1)²·ln n.
  - **Teorema 1.1:** é o piso usado na §3.
  - **Corolário 1.2:** eq do complemento de um emparelhamento perfeito em n vértices é ⌈log₂ n⌉. Com n = 2m, daí
    k*(mK_2) ≥ ⌈log₂ 2m⌉ − 1 = ⌈log₂ m⌉, abaixo do
    número de Sperner medido em `exato-abertas`.
  - **Corolário 1.3:** log₂ n − 1 ≤ eq(C̄_n) ≤ log₂ n + 3.
  - **Lema 3.2:** é a construção aleatória da §1, com grau máximo em vez de degeneração. A seção 3 do artigo não fala de
    degeneração nem de G(n, c/n).
  - Alon credita o caso d = 2 a de Caen, Gregory e Pullman, e cc do complemento de um emparelhamento a Gregory e Pullman
    `[NÃO LIDO — citados por Alon]`.
- **Ning 2026.** B. Ning, "Kohayakawa's conjecture and clique coverings of complements of paths and cycles",
  arXiv:2608.11132: cc(P̄_n) = log₂ n + Θ(log₂ log₂ n) e cc(C̄_n) = log₂ n + Θ(log₂ log₂ n) `[LIDO — resumo e cerca de 74%
  do corpo em HTML, por subagente de leitura]`. Nas partes lidas não há cota por degeneração. Isso não é afirmação de
  ausência sobre o artigo inteiro.
- **Versão por degeneração.** Não apareceu em duas consultas na web (2026-12-07, modo padrão):
  - "Alon covering graphs by minimum number of equivalence relations complement maximum degree d O(d^2 log n) clique cover";
  - "edge clique cover number complement of d-degenerate graph upper bound log n".
  - A busca foi curta e sem controle positivo. A troca de Δ por d é um passo curto e pode ser folclore. Não reivindicar.
- **Alcance (AGENTS.md §2.13).** k* é objeto do lab. Isto é **instrumento**: diz para quais grafos a codificação A1 deixa
  a programação dinâmica polinomial. Não muda número publicado.
