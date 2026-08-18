# Rota 3.1 & 3.2: O Triângulo Primorial Amortecido e a Estabilidade de Möbius

## Autor
Guilherme Farias Lima

## Status
**Validação Teórica e Numérica Completa (R4 - Comprovado)**

---

## 1. Modelo Combinatório e Recorrência Amortecida

A probabilidade squarefree macroscópica de Cesàro $6/\pi^2$ surge a partir do produto infinito de Euler:
$$ \lim_{k \to \infty} \prod_{i=1}^k \left( 1 - \frac{1}{p_i^2} \right) = \frac{1}{\zeta(2)} = \frac{6}{\pi^2} $$

Para entender a topologia combinatória dessa expansão, estruturamos os coeficientes $T(k, j)$ do **Triângulo Primorial Quadrático**. Cada coeficiente representa a soma de todos os produtos de $j$ inversos primos quadráticos distintos escolhidos entre os primeiros $k$ primos:
$$ T(k, j) = \sum_{\substack{S \subseteq \{1, \dots, k\} \\ |S| = j}} \prod_{i \in S} \frac{1}{p_i^2} $$

Enquanto no Triângulo de Pascal clássico a expansão de $(1+x)^k$ gera coeficientes binomiais que satisfazem a regra de adição simples $\binom{k+1}{j} = \binom{k}{j} + \binom{k}{j-1}$, os coeficientes primoriais quadráticos obedecem a uma **recorrência binomial amortecida**:
$$ T(k+1, j) = T(k, j) + \frac{1}{p_{k+1}^2} T(k, j-1) $$
onde $p_{k+1}$ é o $(k+1)$-ésimo número primo. As condições de contorno são $T(k, 0) = 1$ e $T(k, j) = 0$ para $j < 0$ ou $j > k$.

---

## 2. O Teorema de Estabilidade do Binômio Primorial

Diferente do Triângulo de Pascal linear, cuja soma absoluta das linhas diverge para infinito ($2^k \to \infty$), o Triângulo Primorial Quadrático amortecido converge para constantes finitas estáveis sob ambos os operadores de soma:

1. **Operador de Möbius (Soma Alternada)**:
   A soma alternada da $k$-ésima linha corresponde exatamente ao produto parcial de Euler, convergindo para a probabilidade squarefree:
   $$ \lim_{k \to \infty} \sum_{j=0}^k (-1)^j T(k, j) = \prod_p \left(1 - \frac{1}{p^2}\right) = \frac{6}{\pi^2} \approx 0.607927 $$
2. **Soma Absoluta**:
   A soma dos coeficientes absolutos converge para um limite rígido finito:
   $$ \lim_{k \to \infty} \sum_{j=0}^k T(k, j) = \prod_p \left(1 + \frac{1}{p^2}\right) = \frac{\zeta(2)}{\zeta(4)} = \frac{15}{\pi^2} \approx 1.51982 $$
3. **Limitante Fatorial Superior**:
   Provamos que cada nó $T(k, j)$ do triângulo é limitado de forma fatorial pela constante dos inversos primos quadráticos $P_2 = \sum_p 1/p^2 \approx 0.452247$:
   $$ T(k, j) \le \frac{P_2^j}{j!} $$
   Como a soma das cotas fatoriais é $\sum_{j \ge 0} \frac{P_2^j}{j!} = e^{P_2} \approx 1.57187$, o triângulo possui estabilidade absoluta universal.

---

## 3. Validação Computacional e Densidade Logarítmica

O experimento computacional `experiments/10_damped_primorial_triangle.py` gerou as matrizes e verificou o comportamento assintótico até a 50ª camada primorial (avaliando a interferência de $2^{50} \approx 1.12 \times 10^{15}$ subconjuntos fracionários):

* **Convergência de Linhas**: A 50ª linha obteve:
  - Soma Alternada: $0.60833259$ (diferença de apenas $+4.05 \times 10^{-4}$ em relação ao Cesàro $6/\pi^2$).
  - Soma Absoluta: $1.51880472$ (diferença de apenas $-1.01 \times 10^{-3}$ em relação ao alvo $15/\pi^2$).
* **Fidelidade do Limite Fatorial**: A cota $T(k, j) \le P_2^j/j!$ foi rigorosamente obedecida em todos os $1.326$ nós calculados da matriz de $50 \times 50$, com zero violações registradas.
* **Heatmap de Densidade**: O heatmap abaixo mostra que a massa fracionária se dissipa e decai exponencialmente para $j \ge 2$, concentrando-se nos nós de baixa ordem.

![Triângulo Primorial Amortecido](images/damped_primorial_triangle.png)

## 4. Conclusões

O Triângulo Primorial Quadrático fornece uma representação geométrica rigorosa para a crivagem de Möbius. O amortecimento de $1/p^2$ atua como uma barreira que estabiliza o triângulo combinatório na reta real, demonstrando que a densidade squarefree $6/\pi^2$ é a assinatura em equilíbrio de um crivo binomial sob decaimento fatorial rápido.
