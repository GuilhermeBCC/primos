# Roadmap Completo e Atualizado: Relação Primo-Quadrado Avançada (v1.2)

Este roadmap estrutura a evolução da pesquisa de ponta a ponta, conectando cada rota e sub-rota aos arquivos correspondentes, scripts de teste e preprints acadêmicos associados.

---

## 🎯 Rota 1: O Paradoxo da Fatoração Bipartida (Coluna Central)
*Foco do [Preprint 2: Kummer Carries and Central Binomial Factorization](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/relacao_primo_quadrado_avancado/24_Rota_Fatoracao_Central_Kummer_Preprint.md)*

*   **Sub-rota 1.1: Extração e Separação Empírica**
    *   *Objetivo*: Isolar o **Bloco A** (ruído quadrático: $p \le \sqrt{2n}$) e o **Bloco B** (núcleo squarefree puro: $p > \sqrt{2n}$) na coluna central $\binom{2n}{n}$.
    *   *Status*: **Concluído e Demonstrado** (Teorema de Fatoração Bipartida).
    *   *Validação*: [experiments/06_central_binomial_factorization.py](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/relacao_primo_quadrado_avancado/experiments/06_central_binomial_factorization.py).
*   **Sub-rota 1.2: Análise Assintótica e Razão de Densidade**
    *   *Objetivo*: Determinar o limite de crescimento de $\ln A_n \sim C\sqrt{2n}$ e deduzir a constante de ruído analítica.
    *   *Status*: **Concluído e Demonstrado** (constante limite analítica $C = \frac{1}{2} + \eta(1/2) \approx 1.1048986$).
    *   *Validação*: [experiments/21_noise_constant_convergence.py](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/relacao_primo_quadrado_avancado/experiments/21_noise_constant_convergence.py) com erro relativo de $0.11\%$ até $N=10^{11}$.
*   **Sub-rota 1.3: Formulação de Novos Limites (Super-Chebyshev)**
    *   *Objetivo*: Construir limitantes de contagem de primos exatos condicionados ao bloco squarefree $B_n$.
    *   *Status*: **Concluído** (Identidade Algébrica Super-Chebyshev).
    *   *Validação*: [experiments/08_super_chebyshev_bounds.py](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/relacao_primo_quadrado_avancado/experiments/08_super_chebyshev_bounds.py).

---

## 🎯 Rota 2: Goldbach Quadrático (Soma Squarefree)
*Foco do [Preprint 1: A Squarefree-Spectral Program](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/relacao_primo_quadrado_avancado/07_Rota_Unificacao_Draft_beta.md)*

*   **Sub-rota 2.1: Modelagem Computacional de Alta Performance**
    *   *Objetivo*: Computar a partição aditiva squarefree exata $R(n)$ e gerar "O Cometa Squarefree".
    *   *Status*: **Concluído** (script JS super otimizado).
    *   *Validação*: [experiments/02_additive_singular_series.js](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/relacao_primo_quadrado_avancado/experiments/02_additive_singular_series.js).
*   **Sub-rota 2.2: Verificação do Fundo Base**
    *   *Objetivo*: Demonstrar que as flutuações locais aditivas se cancelam na média global converge para a probabilidade independente de Cesàro $(6/\pi^2)^2$.
    *   *Status*: **Concluído e Demonstrado** (Teorema de Equivalência da Média Singular).
    *   *Validação*: [experiments/09_goldbach_singular_series_mean.py](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/relacao_primo_quadrado_avancado/experiments/09_goldbach_singular_series_mean.py) com discrepância compatível com zero.
*   **Sub-rota 2.3: Descoberta da Função de Correção Modular $C(n)$**
    *   *Objetivo*: Provar a fórmula do fator de correção aditiva local de Estermann e deduzir a identidade do divisor.
    *   *Status*: **Concluído e Demonstrado** (Identidade do Divisor Singular: $C(n) = \sum_{r^2 \mid n} \mu^2(r) g(r)$).
    *   *Validação*: [experiments/11_grand_synthesis_bridge.py](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/relacao_primo_quadrado_avancado/experiments/11_grand_synthesis_bridge.py).

---

## 🎯 Rota 3: A Geometria do Binômio Primorial² e Espectro de Coprimalidade
*Foco do [Preprint 1: A Squarefree-Spectral Program](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/relacao_primo_quadrado_avancado/07_Rota_Unificacao_Draft_beta.md)*

*   **Sub-rota 3.1: Matriz de Inclusão-Exclusão Quadrática**
    *   *Objetivo*: Mapear a crivagem combinatória de $\prod_i (1 - 1/p_i^2)$ via Triângulo Primorial Amortecido $T(k, j)$.
    *   *Status*: **Concluído e Demonstrado** (Teorema de limitante fatorial e convergência).
    *   *Validação*: [experiments/10_damped_primorial_triangle.py](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/relacao_primo_quadrado_avancado/experiments/10_damped_primorial_triangle.py).
*   **Sub-rota 3.2: Topologia da Convergência (A Ancoragem em Cesàro)**
    *   *Objetivo*: Provar as somas alternadas e absolutas das linhas de $T(k, j)$ convergindo para $6/\pi^2$ e $15/\pi^2$.
    *   *Status*: **Concluído e Demonstrado**.
*   **Sub-rota 3.3: Estrutura Espectral de Coprimalidade**
    *   *Objetivo*: Obter o raio espectral $\lambda_1/N \to C_{\mathrm{spec}}$, o gap espectral normalizado $\Delta_N/N$ e descrever o espectro completo $\lambda_S/N$.
    *   *Status*: **Concluído e Demonstrado** (Teorema de Estruturação Espectral, Raio Espectral e Retificação do Gap Espectral $C_{\mathrm{spec}} - P_{\{2, 3\}} \approx 0.60902864$).
    *   *Validação*: [experiments/20_coprime_eigenvector_weights.py](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/relacao_primo_quadrado_avancado/experiments/20_coprime_eigenvector_weights.py) e [experiments/22_coprime_spectral_structuring.py](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/relacao_primo_quadrado_avancado/experiments/22_coprime_spectral_structuring.py).

---

## 🎯 Rota 4: A Grande Síntese e Oscilações Analíticas
*Foco do [Preprint 1: A Squarefree-Spectral Program](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/relacao_primo_quadrado_avancado/07_Rota_Unificacao_Draft_beta.md)*

*   **Sub-rota 4.1: A Ponte Discreto-Contínuo**
    *   *Objetivo*: Unificar a representação combinatória de crivo com a média local aditiva da série singular de Estermann.
    *   *Status*: **Concluído e Demonstrado** (Conexão descrita na Seção 4).
*   **Sub-rota 4.2: Flutuações Analíticas de Riemann**
    *   *Objetivo*: Filtrar o termo de erro squarefree normalizado $E(x)x^{-1/4}$ via FFT para expor os cinco primeiros zeros de Riemann $\gamma_n/2$.
    *   *Status*: **Concluído (Evidência Experimental Robustecida)**.
    *   *Validação*: [experiments/04_fft_riemann_squarefree.py](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/relacao_primo_quadrado_avancado/experiments/04_fft_riemann_squarefree.py) e [experiments/07_fft_significance.py](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/relacao_primo_quadrado_avancado/experiments/07_fft_significance.py) com SNR de até 58.3 e p-valor $p < 0.01$.

---

## 🎯 Rota 5: Aritmética Digital e Carries de Kummer
*Foco do [Preprint 2: Kummer Carries and Central Binomial Factorization](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/relacao_primo_quadrado_avancado/24_Rota_Fatoracao_Central_Kummer_Preprint.md)*

*   **Sub-rota 5.1: Densidade Módulo $p^2$**
    *   *Objetivo*: Deduzir a proporção exata de coeficientes com exatamente 1 carry modulo $p^2$ em blocos digitais do Triângulo de Pascal.
    *   *Status*: **Concluído e Demonstrado** (Teorema do Carry Único).
    *   *Validação*: [experiments/12_kummer_single_carry.py](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/relacao_primo_quadrado_avancado/experiments/12_kummer_single_carry.py).
*   **Sub-rota 5.2: Divisibilidade Módulo $p^{c+1}$**
    *   *Objetivo*: Generalizar a proporção de carries para o limite arbitrário $c$ modulo $p^{c+1}$.
    *   *Status*: **Concluído e Demonstrado** (Teorema Geral dos Carries).
    *   *Validação*: [experiments/13_kummer_general_carry.py](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/relacao_primo_quadrado_avancado/experiments/13_kummer_general_carry.py).
*   **Sub-rota 5.3: Distribuição por Linha**
    *   *Objetivo*: Calcular o número exato de nós com $K$ carries na linha $n$ do Pascal.
    *   *Status*: **Concluído e Demonstrado** (Teorema dos Carries por Linha).
    *   *Validação*: [experiments/14_kummer_row_carry.py](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/relacao_primo_quadrado_avancado/experiments/14_kummer_row_carry.py).
*   **Sub-rota 5.4: Soma de Valorações por Linha**
    *   *Objetivo*: Obter a soma total de valorações p-ádicas $S_p(n)$ ao longo da linha $n$.
    *   *Status*: **Concluído e Demonstrado** (Teorema da Soma de Valorações por Linha).
    *   *Validação*: [experiments/15_kummer_valuation_sum.py](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/relacao_primo_quadrado_avancado/experiments/15_kummer_valuation_sum.py).
*   **Sub-rota 5.5: Valoração Acumulada em Blocos**
    *   *Objetivo*: Computar a valoração acumulada $T_p(p^m)$ em blocos digitais triangulares completos.
    *   *Status*: **Concluído e Demonstrado** (Teorema de Valoração Acumulada).
    *   *Validação*: [experiments/16_kummer_cumulative_valuation.py](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/relacao_primo_quadrado_avancado/experiments/16_kummer_cumulative_valuation.py).
*   **Sub-rota 5.6: Escala Assintótica e Cota de Erro**
    *   *Objetivo*: Estimar a valoração média em base $p$ e demonstrar o decaimento exponencial do erro residual.
    *   *Status*: **Concluído e Demonstrado** (Teorema de Escala Asintótica).
    *   *Validação*: [experiments/17_kummer_asymptotic_valuation.py](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/relacao_primo_quadrado_avancado/experiments/17_kummer_asymptotic_valuation.py).
*   **Sub-rota 5.7: Soma Central e Contagem de Primos**
    *   *Objetivo*: Mostrar a equivalência assintótica $\Omega\binom{2n}{n} \sim 2\ln 2 \cdot \pi(n)$ corrigida para escalas finitas.
    *   *Status*: **Concluído e Demonstrado** (Teorema da Soma de Valorações Centrais).
    *   *Validação*: [experiments/18_kummer_central_valuation_sum.py](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/relacao_primo_quadrado_avancado/experiments/18_kummer_central_valuation_sum.py).
*   **Sub-rota 5.8: Densidade Nula Squarefree**
    *   *Objetivo*: Demonstrar que a densidade de coeficientes binomiais squarefree no Pascal tende a zero como $O(N^{-0.415})$.
    *   *Status*: **Concluído e Demonstrado** (Teorema da Densidade Nula).
    *   *Validação*: [experiments/19_squarefree_binomial_density.py](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/relacao_primo_quadrado_avancado/experiments/19_squarefree_binomial_density.py).
