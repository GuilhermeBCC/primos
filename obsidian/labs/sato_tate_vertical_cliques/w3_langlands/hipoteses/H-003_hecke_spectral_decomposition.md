# Hipótese H-003: Decomposição Espectral de Hecke de W3(p) via GSp(4)

## Autor

Guilherme Farias Lima (IA Assistente na formalização)

## Status

Hipótese formulada e pronta para validação numérica (R2 — Avançado)

## Nível de Rigor

R2

---

## 1. Contexto e Motivação Geométrica

A contagem de 6-cliques ($c_6$) no grafo de Paley $P_p$ gera o resíduo não-polinomial $W_3(p)$, que tem peso aritmético 3. Como estabelecido na hipótese [H-002](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/langlands_geometric_bridge/hipoteses/H-002_genus2_a1_sum_governs_W3.md), o objeto geométrico subjacente a essa contagem é a família de curvas hiperelípticas de gênero 2 (família de Rosenhain):

$$C_{x,y,z} : Y^2 = X(X-1)(X-x)(X-y)(X-z)$$

A soma dos traços de Frobenius linear $a_1(C_{x,y,z})$ com pesos de caracteres Dirichlet de Paley representa um traço global na variedade de moduli. Pela correspondência de Langlands para GSp(4), esse traço é espectralmente equivalente ao traço dos operadores de Hecke $T_p$ agindo sobre o espaço vetorial de formas modulares de Siegel de grau 2, peso 3 e nível compatível com o locus singular da família de curvas.

## 2. O Locus Singular e o Nível N

A família de curvas $C_{x,y,z}$ apresenta má redução (fibras singulares) quando dois ou mais pontos de ramificação na reta projetiva $\mathbb{P}^1(\{0, 1, x, y, z, \infty\})$ colidem. Os divisores de bordo correspondentes são:

1. $x, y, z \in \{0, 1, \infty\}$ (colisão com pontos fixos)
2. $x - y = 0$, $x - z = 0$, $y - z = 0$ (colisão mútua)

Esses 10 divisores definem o bordo da compactação de Deligne-Mumford $\overline{M}_{0,5}$.
* **Monodromia de Legendre/Rosenhain**: A monodromia geométrica da família de Rosenhain é governada pelo grupo de congruência principal de nível 2, $\Gamma(2) \subset Sp(4, \mathbb{Z})$. Isso significa que as formas de Siegel associadas ao Jacobiano da família têm nível natural divisor ou múltiplo de 2 (por exemplo, $\Gamma_0(2)$ ou $\Gamma_0(4)$).
* **Torção e Caracteres**: A presença de twists por caracteres de Paley de condutor 3 (ou outros pequenos primos) introduz ramificações adicionais, ativando espaços de formas modulares de Siegel de nível $N = 3$ ou $N = 4$ com caráter correspondente.

## 3. A Decomposição Espectral de Hecke

De acordo com a teoria do anel graduado de formas de Siegel para o grupo de congruência $\Gamma_0(3)$ com caráter quadrático $\psi_3 = \left(\frac{-3}{\cdot}\right)$, existem exatamente dois geradores independentes de peso 3:

* **$\beta_3$** (peso 3)
* **$\delta_3$** (peso 3)

Eles são expressos como combinações lineares de séries teta de Siegel de grau 2 das redes quadráticas $E_6$, seu dual $E_6^*$ e a rede $A_2$:

$$\beta_3 = \theta_{E_6} - 10\theta_{A_2}^3 + 9\theta_{E_6^*}$$
$$\delta_3 = \theta_{E_6} - 9\theta_{E_6^*}$$

A nossa hipótese principal é que a soma espectral $W_3(p)$ decompõe-se exatamente como uma combinação linear dos autovalores Hecke $T_p$ dessas duas formas modulares de Siegel, possivelmente adicionada de termos polinomiais de correção de bordo de grau inferior e twists locais:

$$W_3(p) = c_1 \lambda_p(\beta_3) + c_2 \lambda_p(\delta_3) + P(p, u, a, b)$$

onde:
* $\lambda_p(\beta_3)$ e $\lambda_p(\delta_3)$ são os autovalores de Hecke do operador $T_p$ agindo em $\beta_3$ e $\delta_3$.
* $P(p, u, a, b)$ é um polinômio corretivo nos parâmetros do primo $p$ ($p$, $u = a^2 - b^2$, $a$, $b$, onde $p = a^2 + b^2$ é a decomposição gaussiana).

## 4. Roteiro de Validação Numérica

1. **Cálculo das Séries Teta**: Computar os coeficientes de Fourier $A(T)$ para as redes $E_6$, $E_6^*$ e $A_2$ em matrizes semi-definidas positivas 2x2.
2. **Extração de Autovalores**: Utilizar a relação entre coeficientes de Fourier e operadores de Hecke $T_p$ para determinar $\lambda_p(\beta_3)$ e $\lambda_p(\delta_3)$ para $p \le 293$.
3. **Ajuste Linear Robusto**: Resolver o sistema de regressão linear para os coeficientes $c_1$ e $c_2$ com divisão rigorosa de treino/teste out-of-sample (Regra de Rigor R2/R3 de `AGENTS.md`).
