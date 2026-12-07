---
id: research.labs.clique-maximo-espacos.mapa-classes-2026-12-02
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-02
atualizado_em: 2026-12-02
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Mapa das classes: quantos primos pequenos cada classe de grafo exige

Pedido do Guilherme (2026-12-02): adotar o critério em dois níveis para "barata" e "cara" e refazer a tabela de classes.

O mapa reúne [[research/labs/clique-maximo-espacos/classes-primos-pequenos-2026-12-01.md]],
[[research/labs/clique-maximo-espacos/cobertura-melhor-2026-12-01.md]],
[[research/labs/clique-maximo-espacos/exato-abertas-2026-12-01.md]],
[[research/labs/clique-maximo-espacos/bipartido-contagem-2026-12-01.md]] e
[[research/labs/clique-maximo-espacos/uniao-cliques-log-2026-12-02.md]]. Fonte nova: `node experimentos/exato-abertas.js 1 mapa`
(Kneser, coprimos, multipartido; cerca de 6 min).

## Critério

k* é o menor número de primos pequenos da codificação A1, sobre todas as colorações e coberturas. A programação dinâmica dos
inteiros custa |S|·2^k* (custo de [[research/labs/clique-maximo-espacos/modelo2-omega-inteiros-2026-12-01.md]]).
- **Barata:** k* = O(log n). A programação dinâmica é polinomial.
- **Cara:** k* = Θ(n) ou mais. A programação dinâmica é exponencial.
- **Entre as duas (não decidida):** há teto o(n) provado, mas nenhum piso que separe de O(log n). A programação dinâmica é
  subexponencial, e não se sabe se é polinomial.
- **Intermediária (decidida, acrescentada em 2026-12-03):** k* = Θ(n^c) com 0 < c < 1, ou parecido, com piso e teto
  provados. A programação dinâmica é subexponencial e superpolinomial. Veio de
  [[research/labs/clique-maximo-espacos/piso-kneser-coprimos-2026-12-03.md]].

Substitui o critério "cara = piso ≥ n" de `cobertura-melhor-2026-12-01.md`. Aquele critério dizia se a programação
dinâmica perde da força bruta numa instância, e deixava o bipartido aleatório (k* ≤ n/2, exponencial) sem lugar.

O grau da evidência é anotado em cada linha:
- **provado:** argumento escrito e revisado (revisão adversarial registrada no histórico da fonte). Os pisos por
  emparelhamento induzido dependem do teorema dos dois conjuntos de Bollobás `[NÃO LIDO — de memória]`: "provado" nessas
  linhas quer dizer "provado, dado Bollobás". **Nota (2026-12-07):** desde
  [[research/labs/clique-maximo-espacos/teto-degeneracao-2026-12-07.md]] §3 esses pisos vêm do Teorema 1.1 de Alon 1986
  `[LIDO — texto completo]`, e do Corolário 1.2 de Alon 1986, que dão k* ≥ ⌈log₂ m⌉ para emparelhamento induzido de tamanho m, sem Bollobás;
- **esboço:** argumento escrito, passos conferidos, sem prova formal;
- **medido:** só instâncias.

## Mapa

| classe | k* | faixa | grau | de onde vem |
|---|---|---|---|---|
| multipartido (partes de 3) | 0 | barata | provado | cores = as partes; exato 0 em n = 24 (`mapa`) |
| grade, ciclo | Θ(log n); ciclo: log₂ n + O(log log n) | barata | provado (piso: Alon 1986, lido) | piso por emparelhamento induzido + teto O(Δ² log n) (`exato-abertas`); ciclo pelos Corolário 1.3 de Alon e Ning 2026 (`teto-degeneracao` Leitura 4) |
| todo grafo de grau máximo Δ fixo com e = Θ(n) arestas | Θ(log n) | barata | provado (piso: Alon 1986, lido) | mesmo par de cotas (`exato-abertas` §2–§3; o teto é o Lema 3.2 de Alon) |
| união de cliques de tamanho fixo | Θ(log n) | barata | provado (piso: Alon 1986, lido) | piso de Bollobás + teto por sorteio (`uniao-cliques-log`; revisão na entrada 2 do histórico) |
| coprimos 1..n | m(n) − 1 ∈ {π(√n) − 1, π(√n)}, isto é, Θ(√n/log n) | intermediária | provado para n ≥ 35 (dado o piso de Kneser) | piso: K(m(n),2) induzido por {p_i p_j}; teto: cor dos múltiplos do maior primo ≤ √n (`piso-kneser-coprimos`) |
| Kneser K(k,2), n = C(k,2) | k − 1 ≈ √(2n) | intermediária | provado para k ≥ 6; exato em k = 4..7 | piso por estrelas e triângulos (`piso-kneser-coprimos` §1); teto por estrelas (`mapa`) |
| esparso G(n, c/n) | Θ(log n), com alta probabilidade | barata | provado (teto por degeneração; piso por Alon, dada a concentração das arestas isoladas) | `teto-degeneracao` §1–§3 |
| todo grafo de degeneração d fixa | O(log n) (só teto) | barata por cima | provado | teto ⌊e²(d+1)² ln X⌋ + 1 (`teto-degeneracao` §1): árvores, planares, grau limitado |
| bipartido aleatório p = ½ | (1 − o(1))·n/2 | cara | teto n/2 provado; piso por esboço | `bipartido-contagem` |
| aleatório G(n, p), p fixo (0,5 e 0,1) | Ω(n²/log² n) | cara | esboço | piso por contagem com α = O(log n), §"Aleatório" abaixo |
| Paley(q) | Ω(n) | cara | esboço | piso por contagem com α ≤ √q, §"Paley" abaixo; piso medido 59 em q = 53 |
| co-bipartido aleatório | Θ(n²) | cara | provado, dado X = Θ(n²) não-arestas | §"Co-bipartido" abaixo; 238 = piso = cima numa instância de n = 48 (`cobertura-melhor`) |
| cografo, intervalo | — | sem classe assintótica | medido | piso ≥ n numa instância de n = 48 (77 e 52) |
| split, limiar, co-intervalo | — | sem classe assintótica | medido | piso abaixo de n em n = 48 |

### Construções novas (modo `mapa`)

- **Kneser K(k,2), teto k − 1.**
  - Para i < k, o primo pequeno i marca a estrela {pares que contêm i}. Ela é independente, porque dois pares com i em comum
    não são disjuntos.
  - A estrela de k vira uma cor; os demais pares ficam cada um na sua cor.
  - Um par que se intersecta em i < k partilha o primo pequeno i. Um par que se intersecta só em k está na mesma cor.
  - O script confere as duas versões, com k e com k − 1 estrelas pequenas: as duas dão codificação exata ("true/true")
    em k ∈ {5, 6, 7, 8, 10, 14, 20}. O exato é k − 1 em k = 5, 6, 7 (4, 5, 6).
- **Coprimos 1..n, teto π(√n).**
  - Cada número ≤ n tem no máximo um primo > √n. Os múltiplos de um tal primo formam um conjunto independente, que vira uma
    cor; números sem primo > √n ficam cada um na sua cor.
  - Os primos ≤ √n são os primos pequenos.
  - Dois números não coprimos partilham um primo ≤ √n (primo pequeno comum) ou um primo > √n (mesma cor).
  - É a codificação dos próprios inteiros, e π(√n) é o expoente da programação dinâmica ARIT. Codificação exata conferida
    em n = 12..200.

### Aleatório G(n, p), p fixo (esboço)

- Com probabilidade que tende a 1, α ≤ (2 + ε)·log_b n, com b = 1/(1 − p) `[NÃO LIDO — de memória: primeiro momento
  padrão]`.
- O piso por contagem de `classes-primos-pequenos.js` dá
  k* ≥ (não-arestas − n(α − 1)/2) / C(α, 2) ≈ ((1 − p)·n²/2) / (α²/2) = Θ(n²/log² n).
- **O aleatório p = 0,1 deixa de ser "aberto".** Em `cobertura-melhor-2026-12-01.md` ele aparecia com piso 3..20, porque em
  n = 48 seu α ainda é grande. Assintoticamente é caro, pelo esboço. O "esparso" que fica entre as duas é o de grau médio
  fixo (p = c/n), outra família.
- A afirmação é só assintótica, com constante enorme. Para p = 0,1, 2·log_b n ≈ 73 já passa de n = 48, e a fórmula não diz
  nada ali. Nenhuma medida do lab chega a esse regime.

### Co-bipartido

- α = 2, então cada primo pequeno marca no máximo 2 vértices e cobre no máximo uma não-aresta. As classes de cor também
  têm no máximo 2 vértices e cobrem, juntas, no máximo n/2 não-arestas.
- Logo X − n/2 ≤ k* ≤ X, com X o número de não-arestas (o teto: um primo pequeno por não-aresta).
- No co-bipartido aleatório (duas cliques, arestas cruzadas com chance ½), X é binomial com média n²/8, e com probabilidade
  que tende a 1 vale X = Θ(n²).
- Isso corrige a frase "cada não-aresta precisa de um primo" de `classes-primos-pequenos`: as cores cobrem até n/2 delas.

### Paley (esboço)

- `[NÃO LIDO — de memória]` α(P_q) ≤ √q.
- Pelo mesmo piso por contagem, k* ≥ (q(q−1)/4 − q(√q − 1)/2) / C(√q, 2), que é da ordem de q/2. Isso dá Ω(n), com n = q.
- O piso medido foi 59 em q = 53 (`classes-primos-pequenos`).

## Leitura

1. `[juízo]` **O que decide a faixa parece ser a desordem densa do complemento.**
   - As classes baratas são estruturadas (um vértice por clique, grau limitado, partes).
   - As caras são as aleatórias densas e Paley.
   - As que ficam entre as duas são aritméticas (coprimos, Kneser; intermediárias decididas desde 2026-12-03) ou esparsas
     aleatórias.
   - Tensão com isso: cografo e intervalo são estruturados e tiveram piso ≥ n numa instância. Sem modelo assintótico para os
     geradores deles, o mapa não os classifica, e o juízo pode não sobreviver a eles.
2. **Os próprios inteiros ficam entre as duas.** Os coprimos 1..n têm teto π(√n), o expoente da programação dinâmica ARIT,
   e o exato em n ≤ 24 está nele ou abaixo. Se k*(coprimos) for Θ(√n/log n), a programação dinâmica dos inteiros é a
   melhor que esta codificação dá. Fica como pergunta.
   - **Nota (2026-12-03, de `piso-kneser-coprimos-2026-12-03.md`):** respondida. k*(coprimos 1..n) = m(n) − 1 para
     n ≥ 35, que é π(√n) ou π(√n) − 1. A ARIT é ótima dentro da codificação A1, a menos de um primo. Coprimos e Kneser
     passam para a faixa intermediária.
3. **Codificação barata não coincide com ω fácil.**
   - Grade e ciclo são baratas, mas ω já é polinomial nelas por força bruta.
   - Co-bipartido e bipartido têm ω fácil `[NÃO LIDO — de memória: König e complementos de bipartidos]` e são caros.
   - Kneser tem ω fácil (cliques de pares disjuntos: ω = ⌊k/2⌋) e fica entre as duas.
4. **O que falta para decidir as "entre as duas":** um piso que cresça mais que log n em coprimos e em Kneser, e um teto que
   não dependa do grau máximo no esparso. Coprimos e Kneser foram decididos em 2026-12-03. O esparso foi decidido em
   2026-12-07 (Θ(log n), `teto-degeneracao`). Não resta classe "entre as duas"; só as sem classe assintótica.

## Precedência

- Toda cota de literatura usada aqui (α de G(n,p), α de Paley, Bollobás, arranjos de cobertura, grau máximo de G(n, c/n))
  está `[NÃO LIDO — de memória]`, como nos relatórios de origem. Exceção desde 2026-12-07: Alon 1986, `[LIDO — texto
  completo]` (Teoremas 1.1 e 1.4, Corolários 1.2 e 1.3, Lema 3.2), em `teto-degeneracao-2026-12-07.md`.
- O mapa só acrescenta as construções de Kneser (k − 1) e coprimos (π(√n)), curtas e escritas acima. Não busquei se elas
  já aparecem na literatura.
