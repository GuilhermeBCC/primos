# Hipótese H-004: Decomposição por Lifts de Klingen-Eisenstein de Siegel

## Autor

Guilherme Farias Lima (IA Assistente na formalização)

## Status

Hipótese formulada e pronta para simulação numérica (R2 — Avançado)

## Nível de Rigor

R2

---

## 1. Fundamentação Teórica dos Lifts de Siegel

O espaço de formas modulares de Siegel de grau 2, peso 3 e nível $N$ com caráter quadrático $\psi_3$, denotado por $M_3(\Gamma_0(N), \psi_3)$, é governado por componentes cuspidais e componentes de Eisenstein.

Pela teoria clássica de redução de operadores de Hecke para formas de Siegel, a base do espaço pode ser decomposta em três tipos de formas que possuem autovalores Hecke $\lambda_p$ conhecidos em termos de formas modulares clássicas unidimensionais de GL(2):

### A. Séries de Eisenstein de Siegel
Correspondem a contribuições puramente polinomiais e de caracteres de Dirichlet. Para peso 3 e caráter $\psi_3(p) = \left(\frac{-3}{p}\right)$:
$$\lambda_p(\text{Eisenstein}) = (1 + p \psi_3(p))(1 + p^2 \psi_3(p)) = 1 + p \psi_3(p) + p^2 \psi_3(p) + p^3 \psi_3(p)^2$$

### B. Lifts de Klingen-Eisenstein (de formas clássicas de peso 3)
Seja $f \in S_3(\Gamma_0(N), \psi_3)$ uma nova forma clássica sobre GL(2) com autovalores Hecke $a_p(f)$. O lift de Klingen-Eisenstein de $f$ é uma forma modular de Siegel de grau 2 de peso 3 cujos autovalores Hecke $\lambda_p$ são dados por:
$$\lambda_p(\text{Klingen}_f) = a_p(f) \cdot (1 + p^2 \psi_3(p))$$

### C. Lifts de Saito-Kurokawa ou Yoshida
* Os lifts de Saito-Kurokawa tradicionais ocorrem apenas para pesos pares e não se aplicam diretamente ao peso 3.
* Os lifts de Yoshida mapeiam pares de formas de peso 2 para peso 3, com $\lambda_p = a_p(f_1) + a_p(f_2)$. No entanto, como $W_3(p)$ possui ordens de grandeza dominadas por $O(p^4)$ e $O(p^3)$, a presença do twist $p^2 \psi_3(p)$ nos lifts de Klingen é a candidata ideal para casar os graus.

## 2. A Equação do Sieve Espectral

Postulamos que o invariante aritmético $W_3(p)$ é composto por uma combinação linear dessas formas de Siegel que surgem como lifts:

$$W_3(p) = c_0 \lambda_p(\text{Eisenstein}) + \sum_{f} c_f \lambda_p(\text{Klingen}_f) + P(p, u, a, b)$$

onde:
* $\lambda_p(\text{Eisenstein}) = 1 + p \psi_3(p) + p^2 \psi_3(p) + p^3 \psi_3(p)^2$.
* $\lambda_p(\text{Klingen}_f) = a_p(f) \cdot (1 + p^2 \psi_3(p))$ para as formas modulares clássicas $f$ de peso 3 que temos em cache.
* $P(p, u, a, b)$ é um polinômio de borda e correção local.

## 3. Estratégia de Validação

Esta formulação permite construir as matrizes de regressão inteiramente a partir do nosso cache de autovalores de peso 3 clássicos em `all_cached_eigenvalues.json`. O modelo será testado usando regressão linear robusta e validação cruzada out-of-sample rigorosa. Se o erro de generalização for próximo de zero, teremos provado a decomposição de $W_3(p)$ em lifts espectrais sem a necessidade de SageMath.
