# Hub de Pesquisa: Programa Squarefree-Espectral e Kummer-Pascal

> **Objetivo:** Investigar a transição estrutural codificada pela função $\mu^2(n)$ e a aritmética digital de carries de Kummer módulo $p^2$, dividida em dois artigos independentes.

---

## Artigo 1: A Squarefree-Spectral Program
*Foco: Grafos de coprimalidade, séries aditivas de Estermann, ressonâncias espectrais e zeros de Riemann.*

*   [[07_Rota_Unificacao_Draft_beta]] - Manuscrito do Preprint 1: *A Squarefree-Spectral Program: Coprimality Graphs, Additive Singular Series, and Zeta Oscillations*.
*   [[06_Rota_Sintese_Combinadica_Grafos]] - Conexão entre a densidade de coprimalidade e o Gap Espectral da matriz de adjacência $A_N$.
*   [[08_Rota_Constante_Hardy_Littlewood]] - Prova e teste da Série Singular Local módulo $p^2$ nas contagens aditivas (Teorema de Estermann, 1931).
*   [[13_Rota_Equivalencia_Media_Singular]] - Rota 2.3: Teorema de Equivalência da Média Singular e o Cometa Squarefree.
*   [[15_Rota_Grande_Sintese_Ponte]] - Rota 4.1: A Grande Síntese e a Ponte Discreto-Contínuo.
*   [[09_Rota_Conexao_Riemann_Mobius]] - Análise harmônica e FFT logarítmica com normalização $x^{-1/4}$ evidenciando múltiplos zeros de Riemann.
*   [[14_Rota_Triangulo_Primorial_Damped]] - Rota 3.1: O Triângulo Primorial Amortecido e a Estabilidade de Möbius.
*   [[10_Rota_Geometria_Pascal_P2]] - Modelo visual p-ádico: Pascal Módulo $p^2$ regido pelo Teorema de Kummer ($v_p \le 1$) como analogia geométrica local.

---

## Artigo 2: Kummer Carries and Central Binomial Factorization
*Foco: Decomposição bipartida binomial central, estimador Chebyshev e os 7 teoremas analíticos de carries.*

*   [[24_Rota_Fatoracao_Central_Kummer_Preprint]] - Manuscrito do Preprint 2: *Kummer Carries and Central Binomial Factorization*.
*   [[11_Rota_Fatoracao_Bipartida]] - O paradoxo da Fatoração Bipartida (Coluna Central): Bloco A (ruído sublinear $O(\sqrt{n})$) e Bloco B (squarefree puro).
*   [[12_Rota_Super_Chebyshev]] - Rota 1.3: Limites Super-Chebyshev e Identidades Exatas do Bloco Squarefree.
*   [[16_Rota_Teorema_Carry_Unico_Kummer]] - Rota 5.1: O Teorema do Carry Único de Kummer e a Densidade Exata do Pascal Módulo $p^2$.
*   [[17_Rota_Teorema_Geral_Carries_Kummer]] - Rota 5.2: O Teorema Geral dos Carries de Kummer e a Divisibilidade por $p^{c+1}$.
*   [[18_Rota_Teorema_Carry_Linha_Kummer]] - Rota 5.3: O Teorema dos Carries por Linha de Kummer e a contagem exata por linha.
*   [[19_Rota_Teorema_Soma_Valoracoes_Kummer]] - Rota 5.4: O Teorema da Soma de Valorações por Linha de Kummer e a identidade fechada de Legendre.
*   [[20_Rota_Teorema_Valoracao_Acumulada_Kummer]] - Rota 5.5: O Teorema de Valoração Acumulada de Pascal de Kummer e a autossimilaridade p-ádica.
*   [[21_Rota_Teorema_Escala_Asintotica_Valoracao_Kummer]] - Rota 5.6: O Teorema de Escala Asintótica da Valoração Pascal e o decaimento exponencial do erro.
*   [[22_Rota_Teorema_Soma_Valoracoes_Central_Kummer]] - Rota 5.7: O Teorema da Soma de Valorações Centrais de Kummer e a escala $2\ln 2 \cdot \pi(n)$.
*   [[23_Rota_Teorema_Densidade_Nula_Squarefree_Kummer]] - Rota 5.8: O Teorema da Densidade Nula de Coeficientes Binomiais Squarefree no Pascal.

---

## Status e Descobertas
*   **Reestruturação**: O manuscrito monolítico anterior foi cindido em dois preprints focados e independentes.
*   **Artigo 1**: Compilado com sucesso em `paper_spectralsquarefree.pdf`. Apresenta picos espectrais Riemann zeros consistentes e gap de coprimalidade até $N=20.000$.
*   **Artigo 2**: Compilado com sucesso em `paper_kummercarries.pdf`. Contém a teoria de bipartição de Chebyshev (estimador exato condicionado a $B_n$), os sete teoremas analíticos de carries e valorações, e a prova do Teorema da Densidade Nula de binomiais squarefree com decaimento exponencial de $O(N^{-0.415})$.
*   **Validação Red-Team**: Ambas as fontes LaTeX foram anotadas com marcações de confiabilidade (`[Teorema conhecido]`, `[Teorema demonstrado]`, `[Identidade algébrica]`, `[Heurística]`, `[Evidência experimental]`, `[Conjectura]`) para total clareza acadêmica.
