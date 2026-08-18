# Rota 16: Teorema do Carry Único de Kummer e Geometria Fractal Modulo p²

## Autor
Guilherme Farias Lima

## Status
Teorema Provado e Validado Numericamente (R4 - Rigor Científico Máximo)

---

## 1. Introdução

A caracterização morfológica das restrições de divisibilidade quadrática módulo potências primas $p^2$ encontra um modelo natural na projeção fractal do Triângulo de Pascal módulo $p^2$. A condição clássica de não-divisibilidade por $p$ é ditada pelo Teorema de Lucas, que estabelece que o coeficiente binomial $\binom{n}{k} \not\equiv 0 \pmod p$ se e somente se a adição de $k$ e $n-k$ em base $p$ não produz carries (vai-um). O fractal resultante é o clássico Triângulo de Sierpinski.

Para caracterizar o comportamento do termo de erro e do padrão de divisibilidade modulo $p^2$, analisamos a valoração p-ádica sob o Teorema de Kummer:
$$ v_p\binom{n}{k} = \#(\text{carries na base } p) $$

A não-divisibilidade por $p^2$ equivale a ter no máximo 1 carry ($v_p \le 1$). Formulamos e demonstramos aqui o **Teorema do Carry Único de Kummer**, que descreve analiticamente a densidade exata de nós não-divisíveis por $p^2$ na escala de potências $p^m$.

---

## 2. O Teorema do Carry Único de Kummer

### Teorema (Carry Único de Kummer)
Seja $p$ um número primo e $m \ge 1$ um inteiro. O número de coeficientes binomiais nas primeiras $p^m$ linhas do Triângulo de Pascal que não são divisíveis por $p$ é denotado por $\mathcal{N}_p(p^m)$, e o número de coeficientes binomiais que não são divisíveis por $p^2$ é denotado por $\mathcal{N}_{p^2}(p^m)$. A razão entre essas quantidades satisfaz a identidade linear exata:
$$ \frac{\mathcal{N}_{p^2}(p^m)}{\mathcal{N}_p(p^m)} = 1 + (m - 1) \frac{(p - 1)^2}{(p + 1)^2} $$

### Demonstração Analítica Rigorosa
Pelo Teorema de Lucas, a ausência de carries exige que para cada dígito $i \in \{0, \dots, m-1\}$ nas expansões base $p$:
$$ k_i + (n_i - k_i) < p $$
O número de pares de dígitos locais $(k_i, y_i)$ que satisfazem essa condição (sem carry) é:
$$ S_0 = \sum_{a=0}^{p-1} (a + 1) = \frac{p(p+1)}{2} $$
Uma vez que os dígitos em cada posição são escolhidos de forma independente sob a restrição $n < p^m$, o total de coeficientes binomiais ativos (não-nulos modulo $p$) é dado pelo produto sobre as $m$ posições:
$$ \mathcal{N}_p(p^m) = S_0^m = \left(\frac{p(p+1)}{2}\right)^m $$

Agora, para a condição modulo $p^2$, exigimos $v_p\binom{n}{k} \le 1$. Isso engloba duas classes de coeficientes binomiais disjuntas:
1. Aqueles com exatamente 0 carries (cuja contagem é $\mathcal{N}_p(p^m)$).
2. Aqueles com exatamente 1 carry.

Seja $i \in \{0, 1, \dots, m-2\}$ a posição do dígito onde o único carry se inicia. Um carry se inicia em $i$ e se propaga para $i+1$ sob as seguintes regras locais:
- Na posição $i$, ocorre um carry: $k_i + y_i \ge p$. Como não há carry vindo de $i-1$, o número de pares que produzem carry é:
  $$ S_1 = \frac{p(p-1)}{2} $$
- Na posição $i+1$, o carry vindo de $i$ é somado. Para que ele não se propague além, gerando um segundo carry, a soma dos dígitos em $i+1$ mais o carry de entrada deve ser estritamente menor que $p$:
  $$ k_{i+1} + y_{i+1} + 1 < p \implies k_{i+1} + y_{i+1} \le p - 2 $$
  O número de pares que satisfazem essa condição é:
  $$ S_2 = \sum_{a=0}^{p-2} (a + 1) = \frac{p(p-1)}{2} $$
- Em todas as outras $m-2$ posições digitais $j \neq i, i+1$, nenhum carry é gerado, o que nos dá $S_0$ possibilidades para cada dígito.

Note que um carry não pode iniciar na posição $m-1$ porque ele se propagaria para a posição $m$. Como a borda do triângulo exige $n < p^m$, o dígito na posição $m$ deve ser zero tanto em $n$, $k$ quanto em $n-k$. Um carry na posição $m$ forçaria o dígito $n_m = 0 + 0 + 1 = 1$, violando a restrição $n < p^m$. Portanto, existem exatamente $m-1$ posições válidas para a ocorrência do carry único ($i \in \{0, \dots, m-2\}$).

Somando a contribuição de todas as possíveis localizações do carry único:
$$ \mathcal{N}_{p^2}(p^m) - \mathcal{N}_p(p^m) = (m-1) S_1 S_2 S_0^{m-2} = (m-1) \left(\frac{p(p-1)}{2}\right)^2 \left(\frac{p(p+1)}{2}\right)^{m-2} $$

Dividindo por $\mathcal{N}_p(p^m) = S_0^m$:
$$ \frac{\mathcal{N}_{p^2}(p^m) - \mathcal{N}_p(p^m)}{\mathcal{N}_p(p^m)} = (m-1) \frac{S_1 S_2}{S_0^2} = (m-1) \frac{\left(\frac{p(p-1)}{2}\right)^2}{\left(\frac{p(p+1)}{2}\right)^2} = (m-1) \frac{(p-1)^2}{(p+1)^2} $$

Portanto:
$$ \frac{\mathcal{N}_{p^2}(p^m)}{\mathcal{N}_p(p^m)} = 1 + (m-1) \frac{(p-1)^2}{(p+1)^2} $$
*Q.E.D.*

---

## 3. Validação Computacional

Implementamos o experimento no script `experiments/12_kummer_single_carry.py` para medir a consistência da relação analítica sobre múltiplos primos $p$ e ordens $m$.

### Resultados da Simulação
Os dados coletados mostram discrepância nula (dentro do limite de ponto flutuante da máquina, $\approx 10^{-16}$) para todos os casos testados:

| Primo $p$ | Expoente $m$ | Linhas $p^m$ | Nós $\mathcal{N}_p$ | Nós $\mathcal{N}_{p^2}$ | Razão Obs. | Razão Teórica | Discrepância |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 2 | 1 | 2 | 3 | 3 | 1.000000 | 1.000000 | 0.00e+00 |
| 2 | 2 | 4 | 9 | 10 | 1.111111 | 1.111111 | 0.00e+00 |
| 2 | 3 | 8 | 27 | 33 | 1.222222 | 1.222222 | 0.00e+00 |
| 2 | 4 | 16 | 81 | 108 | 1.333333 | 1.333333 | 0.00e+00 |
| 2 | 5 | 32 | 243 | 351 | 1.444444 | 1.444444 | 0.00e+00 |
| 2 | 6 | 64 | 729 | 1134 | 1.555556 | 1.555556 | 0.00e+00 |
| 2 | 7 | 128 | 2187 | 3645 | 1.666667 | 1.666667 | 2.22e-16 |
| 2 | 8 | 256 | 6561 | 11664 | 1.777778 | 1.777778 | 0.00e+00 |
| 3 | 1 | 3 | 6 | 6 | 1.000000 | 1.000000 | 0.00e+00 |
| 3 | 2 | 9 | 36 | 45 | 1.250000 | 1.250000 | 0.00e+00 |
| 3 | 3 | 27 | 216 | 324 | 1.500000 | 1.500000 | 0.00e+00 |
| 3 | 4 | 81 | 1296 | 2268 | 1.750000 | 1.750000 | 0.00e+00 |
| 3 | 5 | 243 | 7776 | 15552 | 2.000000 | 2.000000 | 0.00e+00 |
| 5 | 1 | 5 | 15 | 15 | 1.000000 | 1.000000 | 0.00e+00 |
| 5 | 2 | 25 | 225 | 325 | 1.444444 | 1.444444 | 0.00e+00 |
| 5 | 3 | 125 | 3375 | 6375 | 1.888889 | 1.888889 | 0.00e+00 |
| 5 | 4 | 625 | 50625 | 118125 | 2.333333 | 2.333333 | 4.44e-16 |
| 7 | 1 | 7 | 28 | 28 | 1.000000 | 1.000000 | 0.00e+00 |
| 7 | 2 | 49 | 784 | 1225 | 1.562500 | 1.562500 | 0.00e+00 |
| 7 | 3 | 343 | 21952 | 46648 | 2.125000 | 2.125000 | 0.00e+00 |

O gráfico correspondente a essa validação linear pode ser visto em `outputs/plots/kummer_single_carry.png`.

---

## 4. Conclusões

Este teorema estabelece uma lei de escala exata para as restrições p-ádicas de divisibilidade quadrática que regem a estrutura local de Pascal. O fato de que a razão de crescimento é estritamente linear em $m$, com inclinação dada exclusivamente pela razão de quadrados de primos vizinhos $\frac{(p-1)^2}{(p+1)^2}$, demonstra a rigidez topológica das restrições de carry e consolida nossa compreensão das sub-redes geométricas locais módulo $p^2$.
