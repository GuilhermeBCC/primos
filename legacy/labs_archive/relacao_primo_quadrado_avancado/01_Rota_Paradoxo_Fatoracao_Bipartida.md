# Rota 1: O Paradoxo da Fatoração Bipartida

**Hipótese Central:** O coeficiente binomial central $\binom{2n}{n}$ possui uma divisão estrutural exata em $p = \sqrt{2n}$. O comportamento caótico das potências ocorre exclusivamente abaixo dessa raiz, enquanto a imensidão dos primos acima forma um bloco estritamente *squarefree*.

## Tarefas Computacionais:
1. Extrair os fatores primos do coeficiente central $\binom{2n}{n}$ para valores grandes de $n$.
2. Separar os fatores em duas classes:
   - **A (Ruído)**: $p \le \sqrt{2n}$ (acumular todas as potências).
   - **B (Núcleo Squarefree)**: $p > \sqrt{2n}$ (acumular).
3. Medir a razão assintótica do tamanho (número de bits / logaritmo) de $B$ em relação a $A$.
4. Avaliar se o termo isolado $B$ fornece uma aproximação de contagem de primos $\pi(x)$ mais estável do que o número total $\binom{2n}{n}$.

## Anotações
- Base teórica: Teorema de Kummer e Teorema de Granville-Ramaré (1996).

## Resultados Empíricos (Experimento 1)
Script `rota1_extracao.js` executado até $n = 100.000$ (avaliando os fatores de $\binom{200.000}{100.000}$):
*   **Massa Total do Coeficiente**: $\approx 138.623$
*   **Bloco A (Ruído $p \le \sqrt{2n}$)**: $\ln(A) = 517.17$
*   **Bloco B (Núcleo Squarefree $p > \sqrt{2n}$)**: $\ln(B) = 138.105,93$

**Conclusão Parcial:** 
A hipótese estrutural está absolutamente validada. A "massa" do núcleo Squarefree domina o número de forma colossal (uma razão de domínio de **267x** sobre o ruído). Impressionantes **99,62%** da densidade estrutural da coluna central do Triângulo de Pascal é rigorosamente *squarefree*. O ruído provocado pelas múltiplas potências dos primos pequenos gera apenas um "erro" minúsculo (0,37%) na contagem de primos de Chebyshev.
