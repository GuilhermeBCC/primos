---
id: research.labs.clique-maximo-espacos.bipartido-contagem-2026-12-01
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

# Bipartido aleatório: outras colorações descem abaixo de n/2?

Pedido do Guilherme (2026-12-01), seguindo [[research/labs/clique-maximo-espacos/exato-abertas-2026-12-01.md]]: todo
bipartido tem k* ≤ n/2 com a bipartição como coloração. Outras colorações descem disso?

Notação: k* é o menor número de primos pequenos da codificação A1, sobre todas as colorações e todas as coberturas. "Com
probabilidade alta" quer dizer com probabilidade que tende a 1 quando n → ∞, em G(n/2, n/2, ½).

Fonte: `node experimentos/exato-abertas.js 1 bip` (Node v26.7.0). As instâncias são as mesmas da rodada principal de
`exato-abertas.js`: mesma semente por família, n e instância, e os k* de n = 16 conferem com a tabela de lá (6/6/5).

## 1. Piso por contagem que vale para qualquer coloração

Lados V₁, V₂. X = número de pares cruzados sem aresta (u ∈ V₁, w ∈ V₂).
- Todo conjunto independente I tem parte cruzada (I ∩ V₁) × (I ∩ V₂), que é um biclique do complemento. Então um primo
  pequeno cobre no máximo P = max |A|·|B| pares cruzados, com o máximo tomado sobre esses bicliques.
- As classes de cor também são conjuntos independentes, e são disjuntas. A classe c, com s_c vértices em V₁ e t_c em V₂,
  cobre s_c·t_c ≤ (s_c + t_c)·M pares cruzados, com M = max s·t/(s+t) sobre os bicliques. Como Σ(s_c + t_c) ≤ n, as cores
  cobrem no máximo n·M pares cruzados.
- Logo **k* ≥ ⌈(X − n·M)/P⌉**, qualquer que seja a coloração.

P e M são exatos: o script percorre todo A ⊆ V₁ cujo complemento-vizinhança comum B(A) em V₂ é não vazio. Basta B
maximal, porque s·t e s·t/(s+t) crescem com t. Por isso o modo vai até n = 64 (lados de 32 bits).

**Teto, conferido:** k* ≤ n/2, pela construção I_u = {u} ∪ (V₂ ∖ N(u)) com a bipartição como coloração. A codificação
reproduz o grafo nas 15 instâncias (coluna "teto exato" = `true`).

**Testes independentes (revisão)** [relato: scripts do revisor, fora do repositório]:
- P e M por força bruta própria contra a lógica do script, em 300 bipartidos com n = 6 a 14: 0 divergências.
- Piso ≤ k*, com k* por força bruta própria, em 180 bipartidos com n = 6, 8, 10: 0 violações; o piso foi positivo em 79.
- `exato` com a bipartição fixa contra força bruta, em 72 instâncias com n = 6 a 16: 0 divergências.
- O limite n ≤ 31 da busca exata não foi exercitado em n = 31.

## 2. Resultado

| n | X | P | P/(n/4) | n·M | piso | k* exato | k exato só com a bipartição | teto n/2 | heurística |
|---|---|---|---|---|---|---|---|---|---|
| 16 | 29/31/31 | 12/8/16 | 3.00/2.00/4.00 | 27/21/32 | 1/2/0 | 6/6/5 | 7/7/6 | 8 | 8/8/6 |
| 24 | 78/77/69 | 16/18/16 | 2.67/3.00/2.67 | 48/48/48 | 2/2/2 | — | 10/11/10 | 12 | 13/13/13 |
| 32 | 135/131/135 | 20/28/25 | 2.50/3.50/3.13 | 71/81/80 | 4/2/3 | — | — | 16 | 19/18/17 |
| 48 | 309/274/299 | 35/28/30 | 2.92/2.33/2.50 | 140/120/131 | 5/6/6 | — | — | 24 | 28/30/30 |
| 64 | 509/506/515 | 36/36/39 | 2.25/2.25/2.44 | 187/187/192 | 9/9/9 | — | — | 32 | 45/43/44 |

Três instâncias por n, separadas por barras. "Heurística" é a cobertura de `cobertura-melhor.js` com a bipartição e com
DSATUR. O exato com a bipartição fixa roda até n = 24 por padrão (`node experimentos/exato-abertas.js 1 bip [n máximo]`).
A busca exata usa máscaras de 32 bits e só vale para n ≤ 31; ao tentar n = 32 apareceu o defeito, já que `(1 << 32) − 1`
dá 0, e o script agora recusa n > 31. As rodadas registradas, todas com n ≤ 24, não foram afetadas.

## 3. Argumento assintótico

**Proposição (esboço; passos refeitos pela revisão adversarial, sem prova formal escrita).** Em G(n/2, n/2, ½), com probabilidade alta, k* = (1 − o(1))·n/2.

**Esboço.** Escreva N = n/2.
1. X é binomial com N² tentativas e chance ½, então X = (1 + o(1))·N²/2 = (1 + o(1))·n²/8.
2. M ≤ min(s, t) para todo biclique, porque s·t/(s+t) ≤ min(s, t). Então M é no máximo o lado r do maior biclique
   balanceado K_{r,r} no complemento. O número esperado de K_{r,r} é C(N,r)²·2^(−r²), que tende a 0 para
   r > 2·log₂ N + 1. Logo M = O(log n), e n·M = O(n log n) = o(n²).
3. P ≤ (1 + o(1))·n/4. Tome um biclique (A, B) com s = |A| ≤ t = |B|; o caso t < s é simétrico. Pelo item 2, s = O(log N).
   - Para A fixo, |B(A)| é binomial (N, 2^(−s)), com média N·2^(−s).
   - Por Chernoff e cota da união sobre os ≤ N^s conjuntos A `[NÃO LIDO — de memória: forma padrão da cota de Chernoff]`,
     todo A com |A| = s tem |B(A)| ≤ N·2^(−s) + O(√(N·s·log N) + s·log N).
   - Então s·t ≤ N·s·2^(−s) + O(s·√(N·s·log N)) ≤ N/2 + O(√N · log² N), porque s·2^(−s) ≤ ½.
4. Pelo piso da §1: k* ≥ (n²/8 − o(n²)) / ((1 + o(1))·n/4) = (1 − o(1))·n/2. Com o teto n/2, segue a proposição.

**Por que a tabela ainda está longe de n/2.** O termo de desvio do item 3 é grande em n pequeno: P/(n/4) vale 2.25 em
n = 64, e não 1. O piso/(n/2) vai de 0.00 a 0.28 entre n = 16 e 64; o maior por n é 0.25, 0.17, 0.25, 0.25, 0.28, e sobe devagar. A tabela é compatível com o esboço,
mas não o confirma.

## Leitura

1. **Resposta à pergunta em n = 16, nas 3 instâncias medidas: sim, por 1.** A coloração livre deu 6/6/5 e a bipartição
   fixa deu 7/7/6. A contribuição de outras colorações só foi medida aí. Em n = 24, a própria bipartição fixa já fica abaixo
   do teto (10/11/10 contra 12): ali o ganho vem da cobertura ótima, não de outra coloração.
   - A revisão comparou a coloração livre com a fixa em 48 instâncias com n ≤ 12: a livre ficou abaixo em 14 e nunca acima
     [relato: script do revisor, fora do repositório].
2. **Resposta assintótica, pelo esboço da §3: não além de o(n).** Se a proposição da §3 valer, nenhuma coloração desce de
   (1 − o(1))·n/2. As cores cobrem só O(n log n) dos cerca de n²/8 pares cruzados, porque cada classe tem lado menor
   O(log n). Os primos pequenos cobrem o resto, cada um no máximo cerca de n/4.
3. **Classificação do bipartido aleatório.**
   - Não é caro no critério "piso ≥ n", nem pode ser, porque k* ≤ n/2.
   - Se a proposição da §3 valer, é caro assintoticamente no sentido do relatório anterior: 2^k* = 2^((1−o(1))n/2),
     exponencial. A programação dinâmica só ganharia um fator 2 no expoente sobre a busca em subconjuntos.
   - `[juízo]` O critério "piso ≥ n" ficou estreito: ele separa "pior que a força bruta" de "não pior", e o bipartido cai
     no meio. Um critério em dois níveis (k* = O(log n): barata; k* = Θ(n): cara) classifica melhor o que foi medido até
     aqui.
4. **A heurística é frouxa no bipartido:** 43 a 45 em n = 64, acima do teto trivial 32. Ela não deve ser usada como
   indício de custo nesta classe.

## Precedência

- Cotas de Chernoff, primeiro momento para bicliques em grafos bipartidos aleatórios e cobertura por bicliques do
  complemento de um bipartido aleatório `[NÃO LIDO — de memória]`. O resultado "k ~ n/2 com a bipartição fixa" deve ser
  conhecido como número de cobertura por bicliques de bipartidos aleatórios. O que pode ser específico daqui é só o piso
  que vale para qualquer coloração (o termo n·M). Não busquei se ele já aparece na literatura.
- No lab: [[research/labs/clique-maximo-espacos/exato-abertas-2026-12-01.md]] (teto n/2, busca exata);
  `cobertura-melhor.js` (heurística).
