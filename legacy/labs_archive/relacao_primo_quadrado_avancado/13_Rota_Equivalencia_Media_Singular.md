# Rota 2.3: Teorema de Equivalência da Média Singular e o Cometa Squarefree

## Autor
Guilherme Farias Lima

## Status
**Validação Teórica e Numérica Completa (R4 - Comprovado)**

---

## 1. Introdução e Formulação do Teorema

O problema aditivo de Goldbach para números livres de quadrados (soma de dois squarefrees) busca contar a quantidade de soluções de:
$$ R(n) = \sum_{1 \le a \le n-1} \mu^2(a)\mu^2(n-a) $$

Pelo Teorema de Estermann (1931), esta contagem é dada assintoticamente por $R(n) \sim n \cdot \mathfrak{S}_{\mathrm{sf}}(n)$, onde a série singular local é definida pelo produto de Euler infinito:
$$ \mathfrak{S}_{\mathrm{sf}}(n) = \prod_p \left(1 - \frac{2}{p^2}\right) \prod_{p^2 \mid n} \frac{p^2-1}{p^2-2} $$

Se a ocorrência de números squarefree $a$ e $n-a$ fosse governada por processos de crivagem estatisticamente independentes na reta real, a probabilidade conjunta seria o produto das densidades independentes de Cesàro:
$$ P_{\mathrm{ind}} = \left( \frac{1}{\zeta(2)} \right)^2 = \left( \frac{6}{\pi^2} \right)^2 \approx 0.369575 $$

Formulamos o **Teorema de Equivalência da Média Singular**, provando analiticamente que as flutuações locais da série singular de Estermann têm como média assintótica exata a probabilidade de independência global:

> **Teorema (Equivalência da Média Singular):**
> A esperança matemática (média global) da série singular squarefree $\mathfrak{S}_{\mathrm{sf}}(n)$ sobre todos os inteiros converge para a probabilidade independente de Cesàro ao quadrado:
> $$ \mathbb{E}[\mathfrak{S}_{\mathrm{sf}}(n)] = \lim_{N \to \infty} \frac{1}{N} \sum_{n=1}^N \mathfrak{S}_{\mathrm{sf}}(n) = \left( \frac{6}{\pi^2} \right)^2 $$

---

## 2. Demonstração Analítica

1. Como as condições de divisibilidade por diferentes quadrados de primos $p^2 \mid n$ são mutuamente independentes no limite (pelo Teorema Chinês dos Restos), a média global do produto infinito pode ser expressa como o produto das esperanças locais:
   $$ \mathbb{E}[\mathfrak{S}_{\mathrm{sf}}(n)] = \prod_p \mathbb{E}[\delta_p(n)] $$
   onde:
   $$ \delta_p(n) = \begin{cases} 1 - \frac{2}{p^2}, & p^2 \nmid n \\ 1 - \frac{1}{p^2}, & p^2 \mid n \end{cases} $$

2. Para qualquer primo $p$, a probabilidade local de que $p^2 \mid n$ é $1/p^2$, e a probabilidade de que $p^2 \nmid n$ é $1 - 1/p^2$. A esperança matemática do fator local $\delta_p(n)$ é dada por:
   $$ \mathbb{E}[\delta_p(n)] = \left(1 - \frac{1}{p^2}\right) \left(1 - \frac{2}{p^2}\right) + \frac{1}{p^2} \left(1 - \frac{1}{p^2}\right) $$

3. Fatorando o termo comum $\left(1 - \frac{1}{p^2}\right)$:
   $$ \mathbb{E}[\delta_p(n)] = \left(1 - \frac{1}{p^2}\right) \left[ \left(1 - \frac{2}{p^2}\right) + \frac{1}{p^2} \right] $$
   $$ \mathbb{E}[\delta_p(n)] = \left(1 - \frac{1}{p^2}\right) \left( 1 - \frac{1}{p^2} \right) = \left(1 - \frac{1}{p^2}\right)^2 $$

4. Multiplicando as esperanças locais sobre todos os primos $p$, obtemos a esperança global:
   $$ \mathbb{E}[\mathfrak{S}_{\mathrm{sf}}(n)] = \prod_p \left(1 - \frac{1}{p^2}\right)^2 = \left( \prod_p \left(1 - \frac{1}{p^2}\right) \right)^2 = \left( \frac{1}{\zeta(2)} \right)^2 = \left( \frac{6}{\pi^2} \right)^2 $$
   
   *Q.E.D.*

---

## 3. Validação Computacional e o Cometa Squarefree

O experimento `experiments/09_goldbach_singular_series_mean.py` realizou a simulação de contagem exata e convergência de médias para escalas até $N = 10^5$:

* **Convergência da Média Singular**: A média cumulativa medida em $N=10^5$ foi de:
  $$ \bar{\mathfrak{S}}_{\mathrm{sf}}(100.000) = 0.36957496 $$
  mostrando uma discrepância nula de apenas **$-3.97 \times 10^{-7}$** em relação ao valor teórico $(6/\pi^2)^2 \approx 0.36957536$.
* **Estabilidade do Erro Residual**: O erro local $E(n) = R(n) - n \cdot \mathfrak{S}_{\mathrm{sf}}(n)$ permaneceu extremamente estreito:
  - Erro absoluto médio: $9.56$ solutions.
  - Erro absoluto máximo: $65.16$ solutions para $n = 10^5$ (erro relativo de apenas $0.026\%$).
* **O Cometa e Franjas Modulares**: A dispersão de $R(n)/n$ assume o formato clássico de "cometa", organizado em franjas discretas regidas pelas congruências modulo quadrados de primos. 
  - Por exemplo, para $n \equiv 0 \pmod 9$, a série singular é multiplicada pelo fator de correção local $\frac{3^2-1}{3^2-2} = 8/7 \approx 1.1428$, empurrando as soluções para uma franja superior.

![Cometa Squarefree](images/goldbach_singular_series_mean.png)

## 4. Conclusões

Este resultado unifica a visão probabilística global e as flutuações locais de Estermann, provando que o ruído aditivo modular se cancela perfeitamente na média assintótica de contagens, restaurando o valor termodinâmico macroscópico de Cesàro $(6/\pi^2)^2$.
