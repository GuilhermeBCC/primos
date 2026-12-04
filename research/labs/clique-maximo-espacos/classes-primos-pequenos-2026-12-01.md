---
id: research.labs.clique-maximo-espacos.classes-primos-pequenos-2026-12-01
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

# Quais classes de grafos têm poucos primos pequenos

Pedido do Guilherme (2026-12-01): frente 1h de [[research/labs/clique-maximo-espacos/possibilidades-paridade-2026-12-01.md]],
depois do [[research/labs/clique-maximo-espacos/a1-coloracao-primos-grandes-2026-12-01.md]]. Pergunta: para quais classes
de grafos a codificação A1 (uma coloração recebe os primos grandes e uma cobertura gulosa cobre o resto) deixa poucos
primos pequenos? Nessas classes, ω sai em n · 2^k_pequeno.

Fonte: `node experimentos/classes-primos-pequenos.js 1`. São 15 classes com n ≈ 16, 32 e 48. As funções da codificação
são as de `a1-coloracao-primos-grandes.js`, que agora as exporta; a saída dele foi conferida idêntica antes e depois.

## Duas medidas

- **k_pequeno:** a menor quantidade de primos pequenos entre as colorações DSATUR e "maiores primeiro". É uma **cota de
  cima** do mínimo, porque tanto a coloração quanto a cobertura são gulosas.
- **piso:** uma **cota de baixo**, válida para qualquer coloração e qualquer cobertura.
  - Cada conjunto independente cobre no máximo C(α,2) não-arestas.
  - Uma coloração, cujas classes são disjuntas e têm tamanho ≤ α, cobre no máximo n(α − 1)/2.
  - Logo k_pequeno ≥ ⌈(não-arestas − n(α − 1)/2) / C(α,2)⌉.
  - α vem do Bron–Kerbosch no complemento.

A mesma conta sem a coloração dá k ≥ não-arestas / C(α,2) para **qualquer** codificação do modelo 2. Por P1, a escolha
dos primos não muda isso.

**Correção.** O script resume `45/45 casos com codificação exata e ω DP = BK (quando k_peq ≤ 22)`. O piso nunca passou de
k_pequeno: o script tem um alarme para isso, e a saída não tem nenhuma linha `<<<`.

## Resultado no maior n

| classe | n | α | k_pequeno (cima) | piso (baixo) | k_pequeno/n | piso/n |
|---|---|---|---|---|---|---|
| multipartido (partes de 3) | 48 | 3 | **0** | 0 | 0.00 | 0.00 |
| coprimos 1..n | 48 | 24 | **3** | 0 | 0.06 | 0.00 |
| pares de K_k (Kneser k,2) | 45 | 9 | **9** | 5 | 0.20 | 0.11 |
| grade r × r | 49 | 25 | 15 | 2 | 0.31 | 0.04 |
| união de cliques (tamanho 4) | 48 | 12 | 42 | 12 | 0.88 | 0.25 |
| intervalo aleatório | 48 | 13 | 57 | 9 | 1.19 | 0.19 |
| aleatório p = 0,5 | 48 | 7 | 93 | **20** | 1.94 | 0.42 |
| Paley(53) | 53 | 5 | 97 | **59** | 1.83 | 1.11 |
| co-bipartido aleatório | 48 | 2 | 238 | **238** | 4.96 | 4.96 |

Crescimento com n, no formato k_pequeno/piso:

| classe | n ≈ 16 | n ≈ 32 | n ≈ 48 |
|---|---|---|---|
| multipartido | 0/0 | 0/0 | 0/0 |
| coprimos | 2/0 | 2/0 | 3/0 |
| pares de K_k | 5/3 | 7/4 | 9/5 |
| união de cliques | 15/12 | 30/12 | 42/12 |
| limiar | 9/1 | 12/1 | 24/1 |
| cografo | 15/2 | 21/2 | 77/3 |
| split | 8/1 | 15/0 | 24/1 |
| intervalo | 10/2 | 25/4 | 57/9 |
| co-intervalo | 3/0 | 13/1 | 16/1 |
| bipartido | 8/2 | 18/2 | 33/2 |
| grade | 8/2 | 14/2 | 15/2 |
| aleatório p = 0,1 | 5/1 | 12/2 | 22/3 |
| aleatório p = 0,5 | 15/3 | 49/11 | 93/20 |
| Paley | 21/17 | 43/27 | 97/59 |
| co-bipartido | 22/22 | 115/115 | 238/238 |

## Leitura

1. **Medido, codificação barata.** Multipartidos (0), coprimos de 1..n (≤ 3) e pares de K_k (9 em n = 45, perto de √(2n)).
   Nessas classes, a programação dinâmica dos inteiros transfere.
2. **Provado pelo piso, codificação cara.**
   - Co-bipartido: o piso é igual a k_pequeno, 238 em n = 48. Com α = 2, cada não-aresta precisa de um primo.
     **Nota (2026-12-02, de [[research/labs/clique-maximo-espacos/mapa-classes-2026-12-02.md]]):** as classes de cor
     também cobrem não-arestas, até n/2 delas. O correto é X − n/2 ≤ k* ≤ X, com X o número de não-arestas.
   - Paley(53): piso 59 > n.
   - Aleatório p = 0,5: o piso cresce 3 → 11 → 20.
   - Nessas classes, **nenhuma** coloração nem escolha de primos deixa poucos primos pequenos.
   - `[hipótese, não testada]` Em G(n, 1/2), α ≈ 2 log₂ n `[NÃO LIDO — de memória]`. Então o piso cresce como n²/log² n,
     mais rápido que n. A programação dinâmica 2^k ficaria pior que a força bruta, por uma margem que cresce.
   - **Nota (2026-12-01, revisão de [[research/labs/clique-maximo-espacos/cobertura-melhor-2026-12-01.md]]).** O item
     juntou dois graus de evidência. Co-bipartido e Paley têm piso ≥ n numa instância medida, e isso é prova de que a
     programação dinâmica não ganha da força bruta ali. O aleatório tem piso crescente mas abaixo de n (20 em n = 48 aqui,
     36 com o piso de `cobertura-melhor.js`): é indício, apoiado na hipótese acima, não prova. O critério de "cara" passou
     a ser escrito no relatório seguinte. A estimativa "s² · log t" do item 3 também foi revista lá, de memória, para
     "log t com alfabeto fixo".
3. **Indecidido: a heurística pode ser o gargalo.** União de cliques, limiar, cografo, split, intervalo, co-intervalo,
   bipartido, grade e esparso têm piso pequeno e k_pequeno grande.
   - O caso mais claro é a união de cliques: o piso fica constante em 12, e a gulosa cresce de 15 para 42.
   - `[hipótese]` Famílias de transversais do tipo "arranjos de cobertura" deveriam cobrir com cerca de s² · log t primos
     (t cliques de tamanho s) `[NÃO LIDO — de memória]`.
   - Para decidir essas classes, falta uma cobertura melhor que a gulosa: exata em n pequeno, ou construções explícitas.
4. `[juízo]` **Codificação barata não coincide com ω fácil.**
   - Co-bipartido, bipartido, grade, intervalo, cografo e split têm ω fácil por outros caminhos (König, cordais, cografos)
     `[NÃO LIDO — de memória]`.
   - Mesmo assim, o co-bipartido tem codificação provadamente cara.
   - Então "poucos primos pequenos" é uma condição suficiente para a programação dinâmica funcionar, não uma
     caracterização das classes fáceis.
5. `[juízo]` **O que manda é α.** O piso mostra que uma codificação barata exige conjuntos independentes grandes em
   relação às não-arestas. Grafos com α pequeno e muitas não-arestas são caros em qualquer escolha de primos: aleatórios,
   Paley e co-bipartidos. Isso responde, por contagem, por que os grafos aleatórios ficaram fora no A1.
6. **Limites:**
   - coloração e cobertura gulosas, então k_pequeno é só cota de cima;
   - uma semente;
   - n ≤ 53;
   - α exato por Bron–Kerbosch, o que limita o tamanho.

## Próximos passos possíveis `[juízo]`

- **Cobertura exata ou construída** nas classes indecididas, começando pela união de cliques, para fechar o intervalo
  entre piso e k_pequeno.
- **Complemento (P2) nas classes caras com α pequeno**, como o co-bipartido.
  - `[hipótese, não testada]` Codificar o complemento, que tem α grande, e buscar cliques de G como conjuntos dois a dois
    não coprimos.
  - Isso exige outro algoritmo, porque a programação dinâmica acha conjuntos coprimos.

## Precedência

- Cotas de α em G(n, 1/2) e em grafos de Paley; arranjos de cobertura; algoritmos polinomiais de ω em grafos bipartidos,
  cordais e cografos; número de interseção e suas cotas de contagem: `[NÃO LIDO — de memória]`.
- No lab: as funções vêm de `a1-coloracao-primos-grandes.js`.
- Paley já é estudado no lab: `git grep -c -i -E "paley"` acha `binomio-paley-2026-10-29.md`,
  `aresta-pascal-vizinhanca-2026-11-08.md`, `algoritmo-em-construcao.md` e outros. Este relatório só acrescenta o custo de
  codificar Paley no modelo 2. Não foi conferido se outro relatório já tratava esse custo.
