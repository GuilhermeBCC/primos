---
id: research.labs.clique-maximo-espacos.piso-kneser-coprimos-2026-12-03
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-03
atualizado_em: 2026-12-03
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Piso de Kneser e dos coprimos: k*(K(m,2)) = m − 1 e k*(coprimos 1..n) = m(n) − 1

Pedido do Guilherme (2026-12-03): atacar o piso das duas classes "entre as duas" de
[[research/labs/clique-maximo-espacos/mapa-classes-2026-12-02.md]], Kneser e coprimos.

k* é o menor número de primos pequenos da codificação A1, sobre todas as colorações próprias e todas as coberturas:
- cada vértice recebe uma cor (um primo grande), e as classes de cor são conjuntos independentes;
- cada primo pequeno marca um conjunto independente;
- todo par não adjacente fica na mesma cor ou num mesmo primo pequeno.

Fonte: `node experimentos/piso-kneser-coprimos.js` (Node v26.7.0, cerca de 30 s). A saída tem quatro partes, citadas
como §1..§4 do script.

## 1. Kneser: k*(K(m,2)) = m − 1 para m ≥ 4

K(m,2) tem como vértices os pares de [m], com aresta entre pares disjuntos. A família de conjuntos independentes é a das
famílias de pares que se intersectam: cada uma está contida numa estrela (todos os pares com um elemento c) ou é um
subconjunto de um triângulo {ij, ik, jk}. Para ver isso: se três pares se intersectam dois a dois e não têm elemento
comum, eles são ij, ik, jk, e nenhum quarto par intersecta os três.

**Teto m − 1.** Está em `mapa-classes-2026-12-02.md`: estrelas de 1..m−1 como primos pequenos, e a estrela de m como cor.

**Proposição.** Para m ≥ 6, toda codificação A1 de K(m,2) usa pelo menos m − 1 primos pequenos.

**Prova.**
- Um par não adjacente é (ij, ik) com j ≠ k. Chamo i de **centro** dele. O par só é coberto por um conjunto que contém ij
  e ik: uma estrela em i ou o triângulo {ij, ik, jk}.
- Para cada centro i, seja H_i o grafo completo nos m − 1 elementos ≠ i. O par (ij, ik) corresponde à aresta jk de H_i.
  Cobrir tudo é cobrir as arestas de todos os H_i.
- Classifico os conjuntos com ≥ 2 pares. **Estrela em c:** todos os pares contêm c; isso inclui todo conjunto de 2 pares
  {cj, ck}, cujo centro é único. **Triângulo:** exatamente os 3 pares {ij, ik, jk}. Conjunto de 1 par não cobre nada.
- Primo pequeno que é estrela em c cobre arestas só de H_c. Primo pequeno triângulo {ij, ik, jk} cobre
  uma aresta em cada um de H_i, H_j, H_k.
- Seja A o conjunto dos centros com pelo menos um primo pequeno estrela, a = |A|, e B o resto, b = m − a. Cada primo
  pequeno estrela tem um só centro, então há pelo menos a primos pequenos estrela.
- **Cores em i.** Seja d_i o total de pares nas cores que são estrelas em i com ≥ 2 pares, e e_i = m − 1 − d_i. As
  cores são disjuntas, então essas estrelas cobrem, em H_i, cliques disjuntas com d_i vértices ao todo: no máximo
  C(d_i, 2) arestas. Uma cor triângulo que contém ij e ik cobre a aresta jk de H_i; essas cores também são disjuntas,
  e usam só elementos j com ij fora das estrelas em i. Então formam um emparelhamento em e_i vértices: no máximo e_i/2
  arestas.
- Para i ∈ B, as arestas restantes de H_i só podem vir de primos pequenos triângulo. São pelo menos
  U_i ≥ C(m−1, 2) − C(d_i, 2) − e_i/2 = e_i·(m − 2 − e_i/2) ≥ e_i·(m − 3)/2, porque e_i ≤ m − 1.
- **Os e_i somam muito em B.** Para i, j ∈ B, o par ij está numa só cor. Uma cor com ≥ 2 pares não é estrela em i e em j
  ao mesmo tempo. Logo j conta em e_i ou i conta em e_j, e Σ_{i∈B} e_i ≥ C(b, 2).
- Cada primo pequeno triângulo cobre no máximo uma aresta de cada H_i. Então são pelo menos ⌈Σ_{i∈B} U_i / 3⌉ ≥
  ⌈(m − 3)·C(b, 2)/6⌉ primos pequenos triângulo.
- Total: k ≥ (m − b) + ⌈(m − 3)·C(b, 2)/6⌉. O mínimo disso sobre b = 0..m é m − 1 para todo m ≥ 6.
  - Em b = 0 vale m, e em b = 1 vale m − 1.
  - Para b ≥ 2, a diferença para m − 1 é ⌈(m − 3)·C(b, 2)/6⌉ − (b − 1). Com m ≥ 9 ela é ≥ (b − 1)·((m − 3)·b/12 − 1) ≥ 0.
  - Em m = 6, 7, 8 a conta fecha com o teto inteiro, f(b) = m − b + ⌈(m − 3)·C(b, 2)/6⌉:
    - m = 6: b = 2..5 dá 5, 5, 5, 6 (empate com m − 1 em b = 1..4; sem o ⌈ ⌉ não fecharia);
    - m = 7: b = 2, 3, 4 dá 6, 6, 7;
    - m = 8: b = 2, 3 dá 7, 8.
    - Para b maior, f cresce. O script verifica isso (§1 dele: "cota = m − 1 em todo
    6 ≤ m ≤ 400: sim").

**m = 4 e 5.** A conta dá só 1 e 3. Os valores vêm do exato:
- K(4,2) é 3K_2, e k*(3K_2) = 3 (`exato-abertas-2026-12-01.md`, tabela do mK_2);
- k*(K(5,2)) = 4 (modo `mapa`, `mapa-classes-2026-12-02.md`).

Com o teto, k*(K(m,2)) = m − 1 para todo m ≥ 4. O exato também deu 5 e 6 em m = 6 e 7, de acordo com a proposição.
- **Conferência independente do exato:** a revisão reescreveu a busca exata sem o código do lab e achou 3, 4, 5, 6 em
  m = 4..7 [relato: script `bf.js` do revisor, fora do repositório; para cada escolha de primos pequenos entre estrelas e
  triângulos, testa se as componentes dos pares descobertos são independentes].
- m = 8 é o primeiro caso sem exato: ali o piso 7 vem só da prova.

**Conferência dos passos (§2 do script).**
- O script pega codificações A1 reais de K(m,2), para m = 5..10 e 12, todas conferidas pelo mdc:
  - a construção k − 1;
  - 40 colorações gulosas aleatórias com cobertura gulosa;
  - 20 casos com b ≥ 2 forçado (b = 2, 3, ⌊m/2⌋, m), com triângulos pequenos onde a cor não cobre.
- Em cada uma, testa cada passo:
  - todo primo pequeno é estrela ou triângulo;
  - Σ_{B} e_i ≥ C(b, 2);
  - U_i ≥ e_i(m − 3)/2, com U_i coberto só por triângulos pequenos;
  - k ≥ a + ⌈Σ U_i/3⌉ ≥ cota.
- Resultado: 61/61 em cada m. Os b vistos vão de 0 a m. A cobertura gulosa sozinha só produzia b ≤ 1, por isso os casos
  forçados.
- Isso testa a prova em instâncias, não a substitui.
  - Os casos com b ≥ 2 forçado são construídos para ter triângulos nos centros de B. Ali a checagem da cobertura é quase
    automática.
  - Nada no §2 procura uma codificação com k < m − 1. Um erro de mérito na prova passaria nos 61/61.
  - A evidência do piso é a prova, mais o exato em m ≤ 7.

## 2. Coprimos: k*(coprimos 1..n) = m(n) − 1 para n ≥ 35

Seja p_1 = 2 < p_2 < … a lista dos primos, e m(n) o maior m com p_{m−1}·p_m ≤ n.

**Piso por inclusão.** Os números p_i·p_j (i < j ≤ m(n)) estão em 1..n. Dois deles são coprimos se e só se os pares
{i, j} são disjuntos. Então induzem K(m(n), 2) no grafo dos coprimos. k* não cresce ao passar para um subgrafo induzido
(`cobertura-melhor-2026-12-01.md`). Logo k*(coprimos 1..n) ≥ k*(K(m(n), 2)) = m(n) − 1 quando m(n) ≥ 4, isto é, n ≥ 35
(5·7 = 35). O script confere a inclusão pelo mdc para n ≤ 10^6 (§3, coluna "sim").

**m(n) é π(√n) ou π(√n) + 1.**
- Os dois maiores primos ≤ √n têm produto ≤ n, então m(n) ≥ π(√n).
- Dois primos > √n têm produto > n, então m(n) ≤ π(√n) + 1.
- O script confere isso em n = 6..400, 529, 961, 1000, 1200 (§4).

**Teto m(n) − 1.**
- Se m(n) = π(√n) + 1, a construção de `mapa-classes` (primos ≤ √n como pequenos, um primo > √n por cor) já dá
  π(√n) = m(n) − 1.
- Se m(n) = π(√n), seja p o maior primo ≤ √n e p' o seguinte. Então p·p' > n, e nenhum múltiplo x ≤ n de p tem fator
  primo q > √n: senão p·q ≤ x ≤ n com q ≥ p'. Na construção, esses múltiplos estavam cada um na sua cor. Juntá-los numa
  cor só dá um conjunto independente, que cobre os pares que partilham p. Assim p sai dos primos pequenos, e o teto fica
  π(√n) − 1 = m(n) − 1.
- O script codifica as duas versões em inteiros e confere todos os pares pelo mdc: 399/399 valores de n, sendo 195 com
  m = π e 204 com m = π + 1 (§4).

**Valores.**
- Para n ≥ 35, k*(coprimos 1..n) = m(n) − 1 ∈ {π(√n) − 1, π(√n)}.
- O exato de `mapa-classes` em n = 12, 16, 20, 24 (1, 2, 2, 2) também é m(n) − 1. Ali m(n) ≤ 3, então essa parte é só
  medida.
- Exemplos (§3): n = 10^4 dá 25 = π(100); n = 10^6 dá 167 = π(1000) − 1; n = 10^12 dá 78498 = π(10^6).

## Leitura

1. **As duas classes saem de "entre as duas" e ficam decididas, numa faixa que o critério não tinha.**
   - Kneser: k* = m − 1 ≈ √(2n).
   - Coprimos: k* = π(√n) ou π(√n) − 1, isto é, Θ(√n/log n) (teorema dos números primos `[NÃO LIDO — de memória;
     resultado padrão]`).
   - Nenhuma das duas é O(log n), nem Θ(n). Com o custo |S|·2^k* da programação dinâmica (§Critério de `mapa-classes`,
     vindo de `modelo2-omega-inteiros-2026-12-01.md`, não revalidado aqui), ela custa 2^Θ(√n) e 2^Θ(√n/log n): subexponencial e
     superpolinomial. O mapa precisa de uma faixa "intermediária".
2. **Para os próprios inteiros, a programação dinâmica ARIT é ótima dentro da codificação A1, a menos de um primo.** Ela
   usa os primos ≤ √n como primos pequenos, e nenhuma coloração nem escolha de primos faz melhor que π(√n) − 1. A pergunta
   da Leitura 2 de `mapa-classes` tem resposta: sim.
3. **O piso não veio de contagem nem de emparelhamento induzido.** Veio da estrutura dos conjuntos independentes de K(m,2)
   (estrelas e triângulos). A inclusão K(m(n),2) ⊆ coprimos transfere esse piso para os inteiros. Os pisos genéricos do
   lab davam só O(log n) aqui.
4. **Alcance (§2.13 do AGENTS.md).** k* é objeto definido no lab. Isto é **instrumento**: diz até onde a codificação A1
   pode baratear a programação dinâmica nos inteiros, e não muda número publicado.

## Precedência

- **A busca.** Duas consultas na web (WebSearch, modo padrão), em 2026-12-03, na mesma sessão. A prova já estava esboçada,
  mas o relatório e o script ainda não tinham sido escritos. As consultas foram:
  - "edge clique cover number line graph of complete graph triangular graph stars and triangles";
  - "representing graphs by coprimality gcd integers minimum number of primes graph representation".
- Nenhuma página foi aberta. Tudo abaixo vem do resumo devolvido pela busca `[NÃO LIDO — só o resumo da busca]`.
- **Orlin.** Segundo o resumo, o número de cobertura por cliques do grafo de linhas de H ≠ K_3 é o número de vértices de
  grau ≥ 2 menos o número de "asas".
  - Aplicada ao grafo triangular T(m) = L(K_m), que é o complemento de K(m,2), essa fórmula daria m. Isso não foi
    verificado.
  - Se valer, é o análogo para o **total** de primos, com as cores contadas. Aqui as cores são gratuitas, só se contam os
    primos pequenos, e a resposta é m − 1.
- **pdim.** O resumo cita a dimensão de produto de primos (pdim, atribuída a West; Nešetřil–Pultr): é a representação
  módulo um produto de primos. É outro parâmetro.
- **O que não apareceu.** O resumo não trouxe k* nem "primos pequenos com cores gratuitas". Isso não é afirmação de
  ausência na literatura: não houve motor de busca local nem controle positivo. Fica como vão de literatura. Como o
  resultado é instrumento, não há reivindicação a proteger.

Endereços que o resumo da busca devolveu, nenhum aberto:
- en.wikipedia.com/wiki/Clique_edge_cover (assim no resultado; o domínio usual é .org);
- arxiv.org/pdf/1608.07686 (coberturas por cliques e grafos sem garra);
- www.lehigh.edu/~gi02/modd.pdf (representação módulo n, pdim).
