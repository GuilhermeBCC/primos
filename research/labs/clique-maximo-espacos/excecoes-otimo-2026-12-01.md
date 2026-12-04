---
id: research.labs.clique-maximo-espacos.excecoes-otimo-2026-12-01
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

# Produto com correções: guloso contra ótimo, e quantas exceções cada grafo exige

Continuação de [[research/labs/clique-maximo-espacos/aresta-produto-correcoes-2026-12-01.md]], pedida pelo Guilherme em
2026-12-01. Lá a hipótese 5 dizia que o parâmetro natural da forma é quantos vértices é preciso tirar para o resto ter boa
decomposição, e que faltava medir isso e comparar o guloso com o X ótimo em n pequeno.

Fonte: `node experimentos/excecoes-otimo.js 1`, com o resumo
`20/20 com ω igual ao Bron–Kerbosch (guloso, ótimo ≤ 3 e X_cog); guloso = ótimo ≤ 3 em 19/20`. Uma semente, n ≤ 20.

## O que se mede

- **S(X):** tamanho da forma produto com correções com exceções X, como no relatório anterior.
- **Guloso:** até 3 exceções, cada passo põe o vértice que mais reduz S, e para quando S não melhora.
- **Ótimo ≤ 3:** menor S entre **todos** os X com até 3 vértices (busca exaustiva).
- **d:** distância de vértices até cografo, o menor |X| com G − X cografo. Busca exata por subconjuntos de tamanho
  crescente. Num cografo a forma fatorada não tem nó primo, então S(X_cog) ≤ 2^d · (tamanho linear).
- **Controle:** o ω da forma, para os três X, conferido contra o Bron–Kerbosch.

## Resultado

| grafo | n | maximais | S sem X | guloso \|X\|:S | ótimo ≤ 3 | d | d/n | S(X_cog) |
|---|---|---|---|---|---|---|---|---|
| MM + x + y, t = 4 | 14 | 81 | 97 | 2:30 | 2:30 | 2 | 0.14 | 30 |
| MM + x + y, t = 5 | 17 | 243 | 262 | 2:36 | 2:36 | 2 | 0.12 | 36 |
| MM + x + y, t = 6 | 20 | 729 | 751 | 2:42 | 2:42 | 2 | 0.10 | 42 |
| MM + 3 quebradores, t = 4 | 15 | 81 | 72 | 3:36 | 3:36 | 3 | 0.20 | 36 |
| MM + 3 quebradores, t = 5 | 18 | 243 | 263 | 3:43 | 3:43 | 3 | 0.17 | 43 |
| MM + 6 quebradores, t = 4 | 18 | 81 | 101 | 2:96 | 3:90 | 6 | 0.33 | 54 |
| Moon–Moser ε = 0,03, t = 6 | 18 | 474 | 47 | 0:47 | 0:47 | 3 | 0.17 | 132 |
| Moon–Moser ε = 0,1, t = 6 | 18 | 257 | 121 | 1:65 | 1:65 | 4 | 0.22 | 158 |
| G(12; 0,5) | 12 | 13 | 28 | 0:28 | 0:28 | 3 | 0.25 | 44 |
| G(16; 0,5) | 16 | 29 | 48 | 0:48 | 0:48 | 7 | 0.44 | 158 |
| G(20; 0,3) | 20 | 31 | 53 | 0:53 | 0:53 | 9 | 0.45 | 125 |
| G(20; 0,5) | 20 | 43 | 65 | 0:65 | 0:65 | 10 | 0.50 | 188 |
| G(20; 0,7) | 20 | 80 | 102 | 0:102 | 0:102 | 10 | 0.50 | 368 |
| G(20; 0,9) | 20 | 103 | 125 | 1:104 | 1:104 | 5 | 0.25 | 356 |

As outras linhas de G(n; p), com n = 12 e 16, estão na saída do script. Em todas, o guloso empatou com o ótimo ≤ 3.

## Leitura

1. **Medido: o guloso é quase ótimo.** Ele empatou com o melhor X de até 3 vértices em 19 dos 20 grafos. A única perda
   foi no MM + 6 quebradores (t = 4): o guloso parou em 2 exceções com S = 96, e o ótimo usa 3 com S = 90. É o caso
   em que um vértice sozinho não melhora S, mas três juntos melhoram.
2. **Medido: nos grafos construídos, as exceções que o grafo exige são exatamente as plantadas.** MM + x + y tem d = 2
   e MM + 3 quebradores tem d = 3. Nesses grafos S(X_cog) é igual ao ótimo e cresce como n: 30, 36, 42 em t = 4, 5, 6.
3. **Medido: no MM + 6 quebradores, d = 6 passa do limite de 3 exceções.** Com as 6 exceções, S(X_cog) = 54, abaixo do
   ótimo ≤ 3 (90). Isso confirma, em n pequeno, o que o relatório anterior viu em t = 11: a compressão parcial vinha do
   limite de 3 exceções, não da forma.
4. **Medido: nos grafos aleatórios, d não é quase n, ao contrário da hipótese 5 do relatório anterior.** Ficou entre
   0.13 e 0.50 de n, e, em densidade 0,5, subiu com n: 0.25, 0.44, 0.50 em n = 12, 16, 20.
   - `[juízo]` Com n ≤ 20 não dá para dizer se d/n se estabiliza ou continua subindo.
5. **Medido: o menor d não é o menor S.** Nos grafos aleatórios e no Moon–Moser com ruído, S(X_cog) ficou **acima** de S
   sem exceção. Exemplos: 188 contra 65 no G(20; 0,5), e 132 contra 47 no Moon–Moser ε = 0,03.
   - `[juízo]` O motivo é o fator 2^d: tirar d vértices para chegar a um cografo paga uma correção por clique dentro de
     X, e isso custa mais do que guardar os poucos maximais do quociente primo.
   - `[juízo]` Então a distância até cografo é uma **cota** do custo da forma (pior caso 2^d · n), não o parâmetro que
     ela minimiza. O parâmetro certo mistura as duas coisas: exceções mais maximais dos quocientes primos que sobram.
6. `[juízo]` Para a linha "a aresta carrega o seu clique", o quadro fica assim:
   - os grafos de pior caso construídos (Moon–Moser com quebradores) exigem poucas exceções, e o guloso as acha;
   - os grafos aleatórios exigem muitas exceções, mas têm poucos maximais, e a forma sem exceção já é pequena;
   - nenhuma família medida aqui tem as duas coisas ao mesmo tempo, muitos maximais **e** muitas exceções. Se existir uma
     assim, ela é o pior caso da forma. O argumento padrão (P ≠ NP) diz que ela existe, ou que achar a forma é caro
     `[NÃO LIDO — de memória]`.
7. `[hipótese, não testada]` Um candidato natural para esse pior caso é o MM com r quebradores, com r da ordem de t.
   Nele d cresce com r, e os maximais continuam perto de 3^t. Medir isso exige n maior que a busca exata de d permite
   aqui (n ≤ 20).

## Precedência

- Distância de vértices até cografo ("cograph vertex deletion") e algoritmos parametrizados por ela: literatura de
  complexidade parametrizada `[NÃO LIDO — de memória]`. Nada aqui se reivindica como novo nessa parte. O que é da linha do
  Guilherme é ler as exceções como parte do "número da aresta".
- No lab: `aresta-produto-correcoes-2026-12-01.md` (a forma e o guloso) e `aresta-fatores-modulares-2026-12-01.md` (as
  construções).
