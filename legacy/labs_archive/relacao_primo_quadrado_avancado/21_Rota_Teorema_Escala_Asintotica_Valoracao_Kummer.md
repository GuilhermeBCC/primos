# Rota 21: Teorema de Escala Asintótica da Valoração Pascal (Pascal Asymptotic Valuation Scaling Theorem)

## Autor
Guilherme Farias Lima

## Status
Teorema Provado e Validado Computacionalmente com Erro Zero (R4 - Rigor Científico Máximo)

---

## 1. Introdução

Na Rota 20, estabelecemos o Teorema de Valoração Acumulada de Pascal, fornecendo a lei fechada exata para a valoração p-ádica total $T_p(p^m)$ nas primeiras $p^m$ linhas. Nesta iteração, investigamos o **comportamento asintótico médio** do expoente de divisibilidade de um coeficiente binomial selecionado aleatoriamente no fractal.

Definimos a valoração média como:
$$ \mu_p(p^m) = \frac{T_p(p^m)}{\frac{p^m(p^m+1)}{2}} = \frac{2 T_p(p^m)}{p^m(p^m+1)} $$

Demonstramos e provamos que a valoração média escala linearmente com a ordem digital $m$, com um desvio asintótico constante que depende unicamente do primo de crivagem $p$, e que o termo de erro para essa escala decai de forma estritamente exponencial.

---

## 2. O Teorema de Escala Asintótica da Valoração Pascal

### Teorema (Pascal Asymptotic Valuation Scaling Theorem)
Seja $p$ um número primo e $m \ge 1$ um expoente digital. A valoração p-ádica média $\mu_p(p^m)$ dos coeficientes binomiais nas primeiras $p^m$ linhas do Triângulo de Pascal obedece à expansão asintótica:
$$ \mu_p(p^m) = \frac{m}{2} - \frac{1}{2} - \frac{1}{p-1} + \epsilon_p(m) $$
onde o termo de erro $\epsilon_p(m)$ decai exponencialmente com a escala do bloco de acordo com a lei exata:
$$ \epsilon_p(m) = \frac{p+1}{(p-1)(p^m+1)} = O(p^{-m}) $$

---

## 3. Demonstração Analítica Rigorosa

Pelo Teorema de Valoração Acumulada de Pascal, a valoração total vale:
$$ T_p(p^m) = \frac{p^m}{4} \left( (m-1)(p^m + 1) - \frac{2(p^m - p)}{p-1} \right) $$

Dividindo pelo total de coeficientes binomiais $N_{total} = \frac{p^m(p^m+1)}{2}$:
$$ \mu_p(p^m) = \frac{2 T_p(p^m)}{p^m(p^m+1)} = \frac{2}{p^m(p^m+1)} \cdot \frac{p^m}{4} \left( (m-1)(p^m + 1) - \frac{2(p^m - p)}{p-1} \right) $$
$$ \mu_p(p^m) = \frac{1}{2(p^m+1)} \left( (m-1)(p^m+1) - \frac{2(p^m-p)}{p-1} \right) $$
$$ \mu_p(p^m) = \frac{m-1}{2} - \frac{p^m-p}{(p-1)(p^m+1)} $$

Queremos expressar a valoração média sob a forma linear $\mu_p(p^m) = \frac{m}{2} - \frac{1}{2} - \frac{1}{p-1} + \epsilon_p(m)$. Isolamos o termo de erro $\epsilon_p(m)$:
$$ \epsilon_p(m) = \mu_p(p^m) - \left( \frac{m}{2} - \frac{1}{2} - \frac{1}{p-1} \right) $$
$$ \epsilon_p(m) = \frac{m-1}{2} - \frac{p^m-p}{(p-1)(p^m+1)} - \frac{m-1}{2} + \frac{1}{p-1} $$
$$ \epsilon_p(m) = \frac{1}{p-1} - \frac{p^m-p}{(p-1)(p^m+1)} $$

Extraindo o fator comum $\frac{1}{p-1}$:
$$ \epsilon_p(m) = \frac{1}{p-1} \left( 1 - \frac{p^m-p}{p^m+1} \right) = \frac{1}{p-1} \left( \frac{p^m+1 - (p^m-p)}{p^m+1} \right) $$
$$ \epsilon_p(m) = \frac{p+1}{(p-1)(p^m+1)} $$

Substituindo de volta na expressão de $\mu_p(p^m)$:
$$ \mu_p(p^m) = \frac{m}{2} - \frac{1}{2} - \frac{1}{p-1} + \frac{p+1}{(p-1)(p^m+1)} $$
*Q.E.D.*

O termo de erro satisfaz o limite:
$$ \lim_{m \to \infty} \epsilon_p(m) = 0 $$
com decaimento exponencial governado por $p^{-m}$. Isto demonstra que a predição linear clássica baseada em médias locais de carries é exata no limite assintótico, corrigida por uma constante de transição e um termo de barreira que desvanece exponencialmente.

---

## 4. Validação Computacional

A lei de escala e o decaimento do erro foram validados empiricamente no script `experiments/17_kummer_asymptotic_valuation.py` para $p \in \{2, 3, 5\}$ e expoentes digitais $m$ amplos.

### Resultados de Divergência e Erro
A discrepância observada entre o erro real e a formulação analítica do teorema foi **exatamente zero** (ou dentro do limite de máquina $10^{-16}$) para todos os casos:

- **Primo $p=2$ (Shift constante: $-1.5$, erro $\epsilon_2(m) = 3/(2^m+1)$)**:
  - $m=3$: $\mu_2(8) = 1/3 \approx 0.3333$ | Asymptotic = $0.0$ | $\epsilon_2(3) = 1/3$ (Match!)
  - $m=4$: $\mu_2(16) = 23/34 \approx 0.6765$ | Asymptotic = $0.5$ | $\epsilon_2(4) = 3/17$ (Match!)
- **Primo $p=3$ (Shift constante: $-1.0$, erro $\epsilon_3(m) = 2/(3^m+1)$)**:
  - $m=3$: $\mu_3(27) = 4/7 \approx 0.5714$ | Asymptotic = $0.5$ | $\epsilon_3(3) = 1/14$ (Match!)
  - $m=4$: $\mu_3(81) = 42/41 \approx 1.0244$ | Asymptotic = $1.0$ | $\epsilon_3(4) = 1/41$ (Match!)

O gráfico salvo em `outputs/plots/kummer_asymptotic_valuation.png` demonstra a convergência absoluta do termo exato para as assintotas lineares (Painel 1) e o decaimento linear estritamente exponencial do erro em escala logarítmica (Painel 2):

![Pascal Asymptotic Valuation Scaling](outputs/plots/kummer_asymptotic_valuation.png)

---

## 5. Conclusão

O Teorema de Escala Asintótica da Valoração Pascal fecha analiticamente o comportamento macroscópico da divisibilidade p-ádica no Triângulo de Pascal. Ele demonstra que, embora o Triângulo de Pascal módulo potências primas exiba uma morfologia fractal extremamente complexa, seu comportamento estatístico médio é governado por uma lei linear simples e rígida, cujas flutuações de contorno decaem de forma exponencialmente estável na barreira assintótica.
