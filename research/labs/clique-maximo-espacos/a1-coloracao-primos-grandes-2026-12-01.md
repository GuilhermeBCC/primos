---
id: research.labs.clique-maximo-espacos.a1-coloracao-primos-grandes-2026-12-01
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

# A1: primos grandes para uma coloração

Pedido do Guilherme (2026-12-01): medir A1 de [[research/labs/clique-maximo-espacos/possibilidades-paridade-2026-12-01.md]].
É a forma "por tamanho" do palpite dele de usar primos especiais em vez da sequência normal.

Fonte: `node experimentos/a1-coloracao-primos-grandes.js 1`. A contagem dos aleatórios foi feita com `node -e` sobre essa
saída.

## A codificação

O modelo é o 2, com aresta quando mdc = 1.
1. **Primos grandes.** Escolhe-se uma coloração de G: classes independentes e disjuntas que cobrem todos os vértices. Cada
   classe recebe um primo **grande**. Assim, cada vértice tem exatamente um primo grande, como os inteiros ≤ N têm no
   máximo um primo > √N.
2. **Primos pequenos.** As não-arestas entre classes diferentes são cobertas, de forma gulosa, por conjuntos independentes
   com primos **pequenos**. k_pequeno é o número deles.
3. **ω exato.** Programação dinâmica sobre as 2^k_pequeno máscaras, com as classes de cor no papel dos grupos "no máximo um
   por clique". É a mesma programação dinâmica de `modelo2-omega-inteiros`.

Foram testadas duas colorações, DSATUR e "maiores primeiro". O resultado compara k_pequeno com o k da cobertura gulosa sem
coloração (`modelo2-coprimos`) e com n.

## Resultado

**Correção.** O script resume `20/20 casos com codificação exata (as duas colorações) e ω da programação dinâmica = Bron–Kerbosch (quando k_peq ≤ 22)`.

| caso | n | k gulosa | cores (DSATUR) | k_pequeno | k_pequeno / n |
|---|---|---|---|---|---|
| multipartido 6 × 4 | 24 | 6 | 6 | **0** | 0.00 |
| multipartido 12 × 3 | 36 | 12 | 12 | **0** | 0.00 |
| pares de K6 (p·q) | 15 | 6 | 4 | 5 | 0.33 |
| pares de K8 (p·q) | 28 | 8 | 6 | 7 | 0.25 |
| coprimos 1..30 (π(√N) = 3) | 30 | 6 | 11 | **2** | 0.07 |
| coprimos 1..60 (π(√N) = 4) | 60 | 10 | 18 | **3** | 0.05 |
| aleatório p = 0,3 | 24 | 27 | 5 | 21 | 0.88 |
| aleatório p = 0,5 | 24 | 38 | 6 | 30 | 1.25 |
| aleatório p = 0,5 | 36 | 66 | 8 | 55 | 1.53 |
| aleatório p = 0,7 | 36 | 72 | 12 | 63 | 1.75 |
| aleatório p = 0,9 | 36 | 54 | 19 | 39 | 1.08 |

Nos 12 grafos aleatórios (n = 12, 24, 36; p = 0,3 a 0,9), conforme a contagem
`aleatórios: 12 | k_peq >= n: 6 | k_peq/k_gulosa min 0.64 max 0.91 | DSATUR <= maiores em 12`:
- k_pequeno ≥ n em 6 de 12;
- a coloração reduz os primos pequenos para 0,64 a 0,91 do k da gulosa;
- DSATUR foi tão bom quanto ou melhor que "maiores primeiro" em todos.

## Leitura

1. **Medido:** A1 é uma tradução perfeita (20/20 exatas). Quando o grafo tem a estrutura certa, A1 a encontra.
   - Nos multipartidos, sobra k_pequeno = 0, e ω sai sem nenhuma máscara.
   - Nos coprimos de 1..N, o DSATUR achou **menos** primos pequenos que a codificação natural: 3 contra π(√60) = 4.
     `[juízo]` A coloração absorve na parte grande alguns primos pequenos dos inteiros.
2. **Medido:** em grafos aleatórios, A1 **não** recria a facilidade dos inteiros. k_pequeno fica da ordem de n
   (0,58 a 1,75 de k_pequeno/n), e a programação dinâmica 2^k_pequeno não ganha da força bruta 2^n em metade dos casos.
3. `[juízo]` **O que o palpite mostra.** Escolher quais primos são grandes é uma alavanca real, mas ela só aproveita
   estrutura que o grafo já tem. Num grafo aleatório não há estrutura a aproveitar, e nenhuma escolha de primos cria essa
   estrutura, porque, por P1, o mdc não vê quais primos são.
4. `[hipótese, não testada]` **A pergunta que fica é qual é a classe de grafos com k_pequeno pequeno.**
   - Essa classe contém os multipartidos (k_pequeno = 0), os coprimos de 1..N (k_pequeno ≤ π(√N)) e os complementos de
     grafo de linha (pares: k_pequeno ≈ k − 1).
   - Para ela, ω sai em n · 2^k_pequeno, um algoritmo parametrizado.
   - Grafos aleatórios estão fora dela.
   - Isso é a frente 1h do levantamento.
5. **Limites:**
   - a cobertura pequena é gulosa, então k_pequeno é uma cota de cima do mínimo;
   - uma semente;
   - n ≤ 36 nos aleatórios;
   - programação dinâmica só com k_pequeno ≤ 22.

## Precedência

- DSATUR (Brélaz 1979) e algoritmos de clique parametrizados por cobertura: `[NÃO LIDO — de memória]`.
- No lab: a cobertura gulosa é de `modelo2-coprimos.js`, e a programação dinâmica é a de `modelo2-omega-inteiros.js`, com
  os grupos trocados pelas classes de cor.
