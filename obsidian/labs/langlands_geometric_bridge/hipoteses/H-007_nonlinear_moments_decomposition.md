# Hipótese H-007: Decomposição por Momentos Não-Lineares de Gênero 2

## Autor

Guilherme Farias Lima (IA Assistente na formalização)

## Status

Hipótese formulada e pronta para simulação numérica (R2 — Avançado)

## Nível de Rigor

R2

---

## 1. Operadores de Hecke de Siegel e Momentos de Frobenius de Grau Superior

Na correspondência de Langlands de maior dimensão, os coeficientes locais de Frobenius do Jacobiano de uma curva de gênero 2 $C$, $a_1(C)$ e $a_2(C)$, correspondem aos autovalores dos dois operadores de Hecke geradores locais $T_p$ e $T_{p^2}$ do grupo symplético $GSp(4)$.

A soma espectral global sobre uma família de curvas hiperelípticas (como a nossa família de Rosenhain $C_{x,y,z}$) é igual ao traço global dos operadores de Hecke agindo no espaço de formas modulares de Siegel de gênero 2 e peso correspondente.

Ao considerarmos somas e momentos de grau superior de $a_1(C_{x,y,z})$ (como $S\_a1\_sq = \sum a_1^2$ ou $S\_a1\_cube = \sum a_1^3$):
1. **$a_1^2$ e Autovalores de $T_p^2$**: A potência quadrática do traço local $a_1(C)^2$ está diretamente relacionada ao produto tensorial de representações locais e ao operador de Hecke quadrático $T_p^2$ agindo no espaço de Siegel.
2. **Formas de Peso Superior**: As somas globais desses momentos quadráticos e cúbicos representam traços globais de operadores de Hecke em espaços de formas modulares de Siegel de pesos mais altos (como peso 4, 5 e 6).
3. **Cancelamento de Bordo**: A introdução de produtos não-lineares desses momentos com termos polinomiais de $p$ e $u$ nos permite ajustar as correções e singularidades locais do bordo do moduli space $M_{0,5}$ de forma muito mais estável, cobrindo os graus aritméticos e graus de peso que estavam ausentes nos modelos lineares simples.

## 2. A Equação do Sieve Não-Linear

Postulamos que o invariante aritmético de peso 3, $W_3(p)$, pode ser representado como uma combinação linear de recursos não-lineares gerados pelos momentos de grau $\le 3$ de $a_1$ e $a_2$ de gênero 2 e suas torções locais por $p$ e $u$:

$$W_3(p) = \sum_{M} c_M \cdot M(p, u, S\_a1, S\_a2)$$

onde $M$ varia sobre monômios de grau combinado pequeno:
* Termos lineares: $S\_a1$, $S\_vert\_a1$, $S\_edge\_a1$, $S\_chi3\_a1$, $S\_a2$, $S\_chi\_a2$, etc.
* Termos não-lineares (quadráticos e cúbicos): $S\_a1\_sq$, $S\_chi\_a1\_sq$, $S\_a1\_cube$, $S\_chi\_a1\_cube$, $S\_a1a2$, $S\_chi\_a1a2$, $S\_a2\_sq$, etc.
* Suas normalizações por potências de $p$ (como $M/p, M/p^2$) e twists locais por potências de $u$ (como $M \cdot u$, $M \cdot u^2$).

## 3. Roteiro de Teste
Criaremos o script `nonlinear_moments_sieve.py` para construir este pool de recursos não-lineares expandido e rodaremos a regressão stepwise e a validação cruzada out-of-sample rigorosa (14 treino, 5 teste) para verificar a convergência do erro de generalização.
