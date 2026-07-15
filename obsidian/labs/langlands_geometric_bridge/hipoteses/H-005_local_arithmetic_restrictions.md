# Hipótese H-005: Restrições Aritméticas Locais para Autovalores Hecke de Siegel

## Autor

Guilherme Farias Lima (IA Assistente na formalização)

## Status

Hipótese formulada e pronta para simulação numérica (R2 — Avançado)

## Nível de Rigor

R2

---

## 1. A Aritmética das Redes E6 e A2 e Torção no Nível 3

As formas modulares de Siegel $\beta_3$ e $\delta_3$ estão associadas ao subgrupo $\Gamma_0(3)$ com caráter quadrático $\psi_3(p) = \left(\frac{-3}{p}\right)$. A aritmética destas formas é fortemente regulada pelo primo $p = 3$ e pelas propriedades de ramificação das redes que as definem:
* A rede de raízes $A_2$ corresponde ao anel de inteiros de Eisenstein $\mathbb{Z}[\omega]$.
* A rede de raízes $E_6$ tem determinante 3.
* O caráter $\psi_3(p)$ assume valores no conjunto $\{1, -1, 0\}$ correspondendo à decomposição do primo $p$ no corpo quadrático imaginário $\mathbb{Q}(\sqrt{-3})$:
  - $p \equiv 1 \pmod 3 \implies \psi_3(p) = 1$ (primo split)
  - $p \equiv 2 \pmod 3 \implies \psi_3(p) = -1$ (primo inerte)

Esta dicotomia de split/inerte induz restrições modulares muito rígidas sobre os coeficientes de Fourier $A(T)$ e, consequentemente, sobre os autovalores Hecke $\lambda_p$:

### A. Para primos inertes ($p \equiv 2 \pmod 3$)
O caráter $\psi_3(p) = -1$.
A fórmula Hecke para a matriz de teste $2 I$ torna-se:
$$\lambda_p A(2 I) = A(2 p I) - p A_{sub}(2 I, p)$$
Nesse caso, a soma central $A_{sub}(2 I, p)$ é ponderada pelo fator negativo $-p$.
Como o número de representações quadráticas de $p$ na rede $A_2$ é zero para primos inertes (já que $p$ não se decompõe em $\mathbb{Z}[\omega]$), muitas contagens de vetores curtos nas redes $A_2^3$, $E_6$ e $E_6^*$ sofrem simplificações drásticas.
Postulamos que para primos inertes $p \equiv 2 \pmod 3$, os autovalores Hecke satisfazem a congruência:
$$\lambda_p \equiv 0 \pmod 3$$
ou se mantêm em classes residuais altamente restritas.

### B. Para primos split ($p \equiv 1 \pmod 3$)
O caráter $\psi_3(p) = 1$.
O primo $p$ se fatora de forma única (a menos de unidades) como $p = \pi \bar{\pi}$ em $\mathbb{Z}[\omega]$, onde $p = x^2 - xy + y^2$.
Os autovalores Hecke dependem diretamente destas coordenadas locais $(x,y)$, herdando sua estrutura aritmética.

## 2. Assinatura Aritmética de W3(p)

Como $W_3(p)$ deve ser uma combinação linear desses autovalores Hecke de Siegel $\lambda_p(\beta_3)$ e $\lambda_p(\delta_3)$ e termos polinomiais corretivos:
$$W_3(p) = c_1 \lambda_p(\beta_3) + c_2 \lambda_p(\delta_3) + P(p)$$
a assinatura aritmética local (as classes de equivalência mod 3, 9 e 27) de $W_3(p)$ deve refletir exatamente essa estrutura local das formas de Siegel.
Em particular, após removermos a parte polinomial $P(p)$, o resíduo puramente modular de $W_3(p)$ deve satisfazer a divisão local de split/inerte mod 3 e 9.

## 3. Roteiro de Teste
Implementaremos um script Python `local_restrictions_verifier.py` para analisar o resíduo $W_3(p)$ extraído e verificar se existe uma diferença significativa na distribuição de $W_3(p)$ (modulo 3, 9 e 27) para primos $p \equiv 1 \pmod 3$ versus primos $p \equiv 2 \pmod 3$.
Se confirmarmos essa diferença sistemática, teremos uma prova numérica robusta da assinatura local de Siegel em $W_3(p)$.
