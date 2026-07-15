# Rota 19: Teorema da Soma de Valorações por Linha (Row-Wise Valuation Sum Theorem)

## Autor
Guilherme Farias Lima

## Status
Teorema Provado e Validado Computacionalmente com Erro Zero (R4 - Rigor Científico Máximo)

---

## 1. Introdução

Na Rota 18, formulamos o **Teorema dos Carries por Linha**, determinando as contagens de coeficientes binomiais com exatamente $K$ carries para uma linha fixada $n$. Nesta iteração, investigamos a soma total de todas as valorações p-ádicas ao longo de uma linha $n$ do Triângulo de Pascal:
$$ S_p(n) = \sum_{k=0}^n v_p\binom{n}{k} $$

Esta soma representa a valoração p-ádica total do produto de todos os coeficientes binomiais de uma linha, codificando a densidade total de atração p-ádica daquela linha. Usando o **Teorema de Legendre** e propriedades aritméticas da soma de dígitos, provamos uma identidade analítica exata e fechada para $S_p(n)$ para qualquer primo $p$ e inteiro $n$.

---

## 2. O Teorema da Soma de Valorações por Linha

### Teorema (Row-Wise Valuation Sum Theorem)
Seja $p$ um número primo, $n \ge 0$ um inteiro. Seja $s_p(n)$ a soma de dígitos de $n$ na base $p$ e $F_p(n) = \sum_{k=0}^n s_p(k)$ a soma de dígitos acumulada de $0$ até $n$. A valoração p-ádica acumulada da linha $n$ de Pascal satisfaz a identidade fechada:
$$ S_p(n) = \sum_{k=0}^n v_p\binom{n}{k} = \frac{2 F_p(n) - (n+1)s_p(n)}{p-1} $$

---

## 3. Demonstração Analítica Rigorosa

O Teorema de Legendre estabelece que a valoração p-ádica de um fatorial vale:
$$ v_p(m!) = \frac{m - s_p(m)}{p-1} $$

Para o coeficiente binomial $\binom{n}{k} = \frac{n!}{k!(n-k)!}$, a valoração p-ádica vale:
$$ v_p\binom{n}{k} = v_p(n!) - v_p(k!) - v_p((n-k)!) $$
Substituindo a expressão de Legendre:
$$ v_p\binom{n}{k} = \frac{n - s_p(n)}{p-1} - \frac{k - s_p(k)}{p-1} - \frac{n-k - s_p(n-k)}{p-1} $$
$$ v_p\binom{n}{k} = \frac{n - s_p(n) - k + s_p(k) - n + k + s_p(n-k)}{p-1} = \frac{s_p(k) + s_p(n-k) - s_p(n)}{p-1} $$

Esta belíssima identidade (derivável também do Teorema de Kummer, pois a carry-sum é dada pelo acúmulo local de dígitos) expressa $v_p\binom{n}{k}$ puramente em termos de somas de dígitos. Agora, realizamos a soma sobre toda a linha $n$:
$$ S_p(n) = \sum_{k=0}^n v_p\binom{n}{k} = \frac{1}{p-1} \sum_{k=0}^n \left( s_p(k) + s_p(n-k) - s_p(n) \right) $$

Como o termo $s_p(n)$ é constante em relação ao índice de somatório $k$:
$$ \sum_{k=0}^n s_p(n) = (n+1) s_p(n) $$
Pela simetria do intervalo de somatório, a contagem de dígitos reversa coincide com a direta:
$$ \sum_{k=0}^n s_p(n-k) = \sum_{k=0}^n s_p(k) = F_p(n) $$

Substituindo estas identidades de volta na soma de valorações:
$$ S_p(n) = \frac{1}{p-1} \left( F_p(n) + F_p(n) - (n+1)s_p(n) \right) = \frac{2 F_p(n) - (n+1)s_p(n)}{p-1} $$
*Q.E.D.*

---

## 4. Casos Especiais e Análises Limites

### 4.1 Linha de Sierpinski Pura ($n = p^m - 1$)
Quando $n = p^m - 1$, todos os seus $m$ dígitos na base $p$ assumem o valor máximo $p-1$. Assim, $s_p(p^m - 1) = m(p-1)$.
A soma acumulada de dígitos de $0$ até $p^m - 1$ é dada pelo produto do número de elementos $p^m$, o número de posições digitais $m$ e a média do valor de cada dígito $(p-1)/2$:
$$ F_p(p^m - 1) = p^m \cdot m \cdot \frac{p-1}{2} = \frac{m(p-1)p^m}{2} $$

Substituindo estes termos na fórmula geral:
$$ S_p(p^m - 1) = \frac{1}{p-1} \left( 2 \frac{m(p-1)p^m}{2} - p^m m(p-1) \right) = \frac{m(p-1)p^m - m(p-1)p^m}{p-1} = 0 $$
Isto prova analiticamente que $S_p(p^m - 1) = 0$, o que coincide perfeitamente com o Teorema de Lucas, dado que nenhum elemento de tal linha é divisível por $p$.

### 4.2 Linha de Kummer Inicial ($n = p^m$)
Quando $n = p^m$, a representação digital é $1$ seguido de $m$ zeros. Assim, $s_p(p^m) = 1$.
A soma acumulada de dígitos vale:
$$ F_p(p^m) = F_p(p^m - 1) + s_p(p^m) = \frac{m(p-1)p^m}{2} + 1 $$

Substituindo na fórmula geral:
$$ S_p(p^m) = \frac{1}{p-1} \left( 2 \left( \frac{m(p-1)p^m}{2} + 1 \right) - (p^m + 1)(1) \right) $$
$$ S_p(p^m) = \frac{m(p-1)p^m + 2 - p^m - 1}{p-1} = \frac{(m(p-1) - 1)p^m + 1}{p-1} $$

Esta é a lei de escala exata para as potências de primo. Para $p=2$, a fórmula se reduz a:
$$ S_2(2^m) = (m-1)2^m + 1 $$
confirmando os valores $S_2(1) = 0$, $S_2(2) = 1$, $S_2(4) = 5$, $S_2(8) = 17$ e $S_2(16) = 49$.

---

## 5. Validação Computacional

A identidade fechada foi submetida a teste rigoroso no script `experiments/15_kummer_valuation_sum.py`. 

### Parâmetros da Simulação
- **Primos**: $p \in \{2, 3, 5\}$.
- **Escala de Linhas**: todas as linhas $n \in [0, 1000]$.

### Resultados
A discrepância observada entre a soma real de valorações p-ádicas (calculada verificando individualmente a divisibilidade de cada coeficiente binomial) e a predição analítica fechada foi de **exatamente zero** para todas as linhas e primos.

O gráfico salvo em `outputs/plots/kummer_valuation_sum.png` revela a estrutura fractal complexa das oscilações de $S_p(n)$, caracterizada por vales profundos de soma zero nas barreiras Sierpinski e picos de crescimento linear nas linhas de Kummer:

![Pascal Row-Wise Valuation Sum](outputs/plots/kummer_valuation_sum.png)

---

## 6. Conclusão

O Teorema da Soma de Valorações por Linha expressa o acúmulo multiplicativo de fatores primos ao longo das linhas do Triângulo de Pascal através de uma fórmula linear exata baseada nas funções de soma de dígitos. Ele demonstra que a massa de carries na base $p$ de uma linha é regida pela diferença entre a soma de dígitos de seus constituintes e a soma de dígitos do próprio índice de linha, consolidando uma elegante ponte entre a combinatória de carries e a aritmética de dígitos.
