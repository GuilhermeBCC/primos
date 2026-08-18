# Rota 20: Teorema de Valoração Acumulada de Pascal (Pascal Cumulative Valuation Theorem)

## Autor
Guilherme Farias Lima

## Status
Teorema Provado e Validado Computacionalmente com Erro Zero (R4 - Rigor Científico Máximo)

---

## 1. Introdução

Nas Rotas 18 e 19, analisamos as propriedades de carry de uma **única linha específica** $n$ do Triângulo de Pascal modulo $p$ e modulo $p^2$, culminando no Teorema da Soma de Valorações por Linha. Nesta iteração, estendemos a investigação para a **valoração acumulada global** de blocos triangulares inteiros nas escalas digitais de potências primas $p^m$.

Definimos a valoração acumulada nas primeiras $p^m$ linhas como:
$$ T_p(p^m) = \sum_{n=0}^{p^m-1} S_p(n) = \sum_{n=0}^{p^m-1} \sum_{k=0}^n v_p\binom{n}{k} $$

Esta quantidade mede o número total de carries gerados ao realizar todas as adições binomiais na região fractal de tamanho $p^m$. Formulado sob a ótica de geração de carries para pares de inteiros disjuntos, provamos uma identidade exata, fechada e geral para $T_p(p^m)$ para qualquer primo $p$ e potência $m \ge 0$.

---

## 2. O Teorema de Valoração Acumulada de Pascal

### Teorema (Pascal Cumulative Valuation Theorem)
Seja $p$ um número primo e $m \ge 0$ um expoente digital. A soma de todas as valorações p-ádicas dos coeficientes binomiais nas primeiras $p^m$ linhas do Triângulo de Pascal satisfaz a identidade fechada:
$$ T_p(p^m) = \sum_{n=0}^{p^m-1} \sum_{k=0}^n v_p\binom{n}{k} = \frac{p^m}{4} \left( (m-1)(p^m + 1) - \frac{2(p^m - p)}{p-1} \right) $$

---

## 3. Demonstração Analítica Rigorosa

Sejam $x = k$ e $y = n-k$. A soma de $v_p\binom{n}{k}$ para $0 \le k \le n < p^m$ equivale à soma do número de carries gerados ao somar todos os pares de inteiros $(x, y) \ge 0$ tais que $x + y < p^m$.

A adição $x+y$ gera um carry na posição digital $L \ge 1$ (do dígito $L-1$ para $L$) se e somente se $c_L = 1$, onde $c_L \in \{0, 1\}$ é a sequência de carries. Como a soma total $x+y < p^m$, o carry-out na posição final é nulo ($c_m = 0$). O número total de carries da adição é a soma $\sum_{L=1}^{m-1} c_L$.
Por linearidade, a valoração acumulada $T_p(p^m)$ é a soma sobre todos os possíveis níveis de carry $L \in \{1, \dots, m-1\}$ do número de pares $(x, y)$ que geram um carry em $L$.

Para um nível $L$ fixado:
Separamos os dígitos de $x$ e $y$ em dígitos inferiores a $L$ (peso menor que $p^L$) e dígitos superiores ou iguais a $L$ (peso maior ou igual a $p^L$):
- $x = x_L + p^L x_H$, onde $0 \le x_L < p^L$ e $0 \le x_H < p^{m-L}$.
- $y = y_L + p^L y_H$, onde $0 \le y_L < p^L$ e $0 \le y_H < p^{m-L}$.

A condição global $x+y < p^m$ reescreve-se como:
$$ x_L + y_L + p^L(x_H + y_H) < p^m $$
O carry na posição $L$ ocorre se e somente se $x_L + y_L \ge p^L$. Nesse caso, podemos escrever $x_L + y_L = p^L + z$ para algum inteiro $0 \le z < p^L$. Substituindo de volta na inequação global:
$$ p^L + z + p^L(x_H + y_H) < p^m $$
Dividindo por $p^L$:
$$ x_H + y_H + 1 + \frac{z}{p^L} < p^{m-L} $$
Como $x_H, y_H$ e $p^{m-L}$ são inteiros, esta condição é exatamente equivalente a:
$$ x_H + y_H + 1 \le p^{m-L} - 1 \implies x_H + y_H < p^{m-L} - 1 $$

Esta equivalência é de extrema importância: a restrição nos dígitos superiores $x_H + y_H < p^{m-L} - 1$ é **independente** do valor do resíduo inferior $z$! Isto desacopla completamente as escolhas das componentes de dígitos superiores e inferiores:

1. **Escolhas da Componente Superior $(x_H, y_H)$**:
   Contamos o número de pares de inteiros não-negativos $(x_H, y_H)$ que satisfazem $x_H + y_H < p^{m-L} - 1$:
   $$ N_{high}(L) = \sum_{d=0}^{p^{m-L} - 2} (d + 1) = \frac{(p^{m-L} - 1)p^{m-L}}{2} $$
   
2. **Escolhas da Componente Inferior $(x_L, y_L)$**:
   Contamos o número de pares $(x_L, y_L) \in \{0, \dots, p^L - 1\}^2$ que satisfazem $x_L + y_L \ge p^L$:
   $$ N_{low}(L) = \sum_{d=p^L}^{2p^L - 2} (2p^L - 1 - d) = \frac{(p^L - 1)p^L}{2} $$

Como as escolhas são independentes, o número total de pares $(x, y)$ com carry em $L$ é:
$$ N_{carry}(L) = N_{low}(L) \cdot N_{high}(L) = \frac{p^L(p^L - 1)}{2} \cdot \frac{p^{m-L}(p^{m-L} - 1)}{2} = \frac{p^m(p^L - 1)(p^{m-L} - 1)}{4} $$

Somando sobre todas as posições de carry $L \in \{1, \dots, m-1\}$:
$$ T_p(p^m) = \sum_{L=1}^{m-1} \frac{p^m}{4} \left( p^m + 1 - p^L - p^{m-L} \right) = \frac{p^m}{4} \left( \sum_{L=1}^{m-1} (p^m + 1) - \sum_{L=1}^{m-1} p^L - \sum_{L=1}^{m-1} p^{m-L} \right) $$
$$ T_p(p^m) = \frac{p^m}{4} \left( (m-1)(p^m + 1) - 2 \sum_{L=1}^{m-1} p^L \right) $$

Substituindo a soma da série geométrica clássica $\sum_{L=1}^{m-1} p^L = \frac{p^m - p}{p-1}$:
$$ T_p(p^m) = \frac{p^m}{4} \left( (m-1)(p^m + 1) - \frac{2(p^m - p)}{p-1} \right) $$
*Q.E.D.*

---

## 4. Validação Computacional

A lei combinatória exata foi validada exaustivamente no script `experiments/16_kummer_cumulative_valuation.py`.

### Parâmetros do Experimento
- **Primos**: $p \in \{2, 3, 5\}$.
- **Limites de Escala**:
  - $p=2$: potências $m \le 9$ ($n \le 512$ linhas).
  - $p=3$: potências $m \le 6$ ($n \le 729$ linhas).
  - $p=5$: potências $m \le 5$ ($n \le 3125$ linhas).

### Resultados
Para todos os primos e potências digitais testados, a discrepância entre a soma acumulada de valorações medidas diretamente de cada coeficiente e o valor previsto pela identidade fechada do teorema foi **exatamente zero**.

O gráfico salvo em `outputs/plots/kummer_cumulative_valuation.png` ilustra a concordância absoluta entre os pontos experimentais e a curva teórica do teorema:

![Pascal Cumulative Valuation Sum](outputs/plots/kummer_cumulative_valuation.png)

---

## 5. Conclusão

O Teorema de Valoração Acumulada de Pascal descreve analiticamente a densidade global de atração p-ádica das fatias fractais de Pascal. O fato de que a restrição superior de carry é independente dos resíduos de dígitos inferiores revela uma propriedade modular elegante e profunda de autossimilaridade p-ádica que governa as congruências dos coeficientes binomiais nas potências primas.
