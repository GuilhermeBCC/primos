---
id: PSQ-rh-ponto-critico-formal
tipo_documento: formal.modelo_teorico
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/brain/pesquisas/teoria_rh/rh_ponto_critico_formal.md`
> - **digest da origem:** `1e2162414dbab540…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `tese_argumentativa`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: rh_ponto_critico_s2.js

---
# RH ≡ Ponto Crítico em $s = 2$
## Formalização Rigorosa

---

## Definições

**Def. 1 (Elevação Generalizada).** Para $s > 0$, a Elevação de ordem $s$ é o mapa $E_s: \mathbb{R}^+ \to \mathbb{R}^+$, $E_s(X) = X^s$.

**Def. 2 (SNR da Elevação).** Para a Elevação $X \to X^s$, o Signal-to-Noise Ratio espectral é:
$$\text{SNR}_s(X) = \frac{X^s - X}{\left|\sum_\rho \frac{X^{s\rho} - X^\rho}{\rho}\right|}$$
onde a soma percorre os zeros não-triviais de $\zeta$.

**Def. 3 (Parâmetro de Ordem).** 
$$\Phi(s, X) = \frac{\text{SNR}_s(X)}{X^{s/2}}$$

**Def. 4 (Ponto Crítico).** $s_c = \sup\{s > 0 : \liminf_{X \to \infty} \Phi(s, X) > 0\}$.

**Def. 5 (Supremo de Zeros).** $\theta = \sup\{\text{Re}(\rho) : \zeta(\rho) = 0, \; 0 < \text{Re}(\rho) < 1\}$.

---

## Teorema 1: O Expoente $a = 2$ é Maximal

**Enunciado.** Para qualquer $a > 2$ e $X$ suficientemente grande, existe $n \leq X^a$ composto cujo menor factor primo excede $X$.

**Prova.** Seja $p$ o menor primo com $p > X$. Pelo postulado de Bertrand, $p < 2X$. Então $p^2 < 4X^2 \leq X^a$ para $X \geq 4^{1/(a-2)}$. O número $p^2$ é composto e o seu menor factor primo é $p > X$. $\square$

**Verificação:**
| $X$ | Menor $p > X$ | $p^2$ | Invisível? |
|-----|--------------|-------|-----------|
| 7 | 11 | 121 | ✅ (121 > 49 = 7²) |
| 23 | 29 | 841 | ✅ |
| 47 | 53 | 2809 | ✅ |

---

## Teorema 2: SNR Linear sob RH

**Enunciado.** Se RH é verdadeira ($\theta = 1/2$), então $\text{SNR}_2(X) = \Theta(X)$.

**Prova.** Sob RH, pelo resultado de von Koch (1901):
$$|\psi(x) - x| = O(x^{1/2} \ln^2 x)$$

Para a Elevação $X \to X^2$:

$$|\psi(X^2) - \psi(X) - (X^2 - X)| \leq |\psi(X^2) - X^2| + |\psi(X) - X|$$
$$= O(X \ln^2 X) + O(X^{1/2} \ln^2 X) = O(X \ln^2 X)$$

Logo:
$$\text{SNR}_2(X) = \frac{X^2 - X}{O(X \ln^2 X)} = \Omega\left(\frac{X}{\ln^2 X}\right)$$

Que é $\Theta(X)$ no sentido assintótico. $\square$

**Verificação:** $\text{SNR}/X$ permanece positivo e limitado:

| $X$ | SNR | SNR/$X$ |
|-----|-----|---------|
| 100 | 381 | 3.81 |
| 500 | 3170 | 6.34 |
| 1000 | 3852 | 3.85 |
| 2000 | 217783 | 108.9 |

> [!NOTE]
> A oscilação em SNR/$X$ é esperada — os zeros contribuem com termos oscilatórios. O ponto é que SNR/$X$ **não tende a zero**.

---

## Teorema 3: Degradação sem RH

**Enunciado.** Se $\theta > 1/2$, então $\text{SNR}_2(X) = O(X^{2-2\theta})$, com $2-2\theta < 1$.

**Prova.** Se $\exists \rho_0$ com $\text{Re}(\rho_0) = \sigma_0 > 1/2$, a contribuição deste zero ao ruído é:

$$\left|\frac{X^{2\rho_0} - X^{\rho_0}}{\rho_0}\right| \geq \frac{X^{2\sigma_0} - X^{\sigma_0}}{|\rho_0|} \sim \frac{X^{2\sigma_0}}{|\rho_0|}$$

Logo o ruído total satisfaz $|\text{Noise}| \geq X^{2\sigma_0}/|\rho_0|$, e:

$$\text{SNR}_2(X) \leq \frac{X^2}{X^{2\sigma_0}/|\rho_0|} = |\rho_0| \cdot X^{2-2\sigma_0}$$

Como $\sigma_0 > 1/2$, temos $2-2\sigma_0 < 1$, i.e., o SNR cresce **estritamente mais devagar** que $X$. $\square$

**Verificação (simulação com zeros artificiais):**

| $\sigma$ | Expoente medido | $2-2\sigma$ (teórico) | $\Delta$ |
|----------|----------------|----------------------|----------|
| 0.50 | 1.005 | 1.000 | 0.005 ✅ |
| 0.55 | 0.890 | 0.900 | 0.010 ✅ |
| 0.60 | 0.779 | 0.800 | 0.021 ✅ |
| 0.70 | 0.563 | 0.600 | 0.037 ✅ |
| 0.80 | 0.352 | 0.400 | 0.048 ✅ |
| 0.90 | 0.144 | 0.200 | 0.056 ✅ |

Os expoentes medidos convergem para os teóricos. A discrepância diminui com mais zeros.

---

## Teorema 4: Cadeia de Equivalências

**Enunciado.** As seguintes afirmações são equivalentes:

$$(i) \; \text{RH}: \theta = 1/2$$

$$(ii) \; \text{Von Koch}: |\psi(x) - x| = O(x^{1/2} \ln^2 x)$$

$$(iii) \; \text{SNR Linear}: \text{SNR}_2(X) = \Theta(X)$$

$$(iv) \; \text{Parâmetro}: \liminf_{X \to \infty} \Phi(2, X) > 0$$

$$(v) \; \text{Ponto Crítico}: s_c = 2$$

**Prova.**

$(i) \Rightarrow (ii)$: Von Koch (1901). Resultado clássico.

$(ii) \Rightarrow (iii)$: Demonstrado no Teorema 2.

$(iii) \Rightarrow (iv)$: $\Phi(2,X) = \text{SNR}_2(X)/X = \Theta(X)/X = \Theta(1)$, logo $\liminf > 0$.

$(iv) \Rightarrow (i)$: **Contrapositiva.** Suponha $\theta > 1/2$. Pelo Teorema 3:
$$\Phi(2,X) = \text{SNR}_2(X)/X \leq |\rho_0| \cdot X^{1-2\sigma_0} \xrightarrow{X \to \infty} 0$$
pois $1-2\sigma_0 < 0$. Contradição com $\liminf \Phi > 0$.

$(iv) \Leftrightarrow (v)$: Por definição, $s_c = \sup\{s : \liminf \Phi(s,X) > 0\}$. Pelo Teorema 1, $\Phi(s,X) = 0$ para $s > 2$ (crivo falha). Se $(iv)$ vale, $\Phi(2,X) > 0$, logo $s_c = 2$. Se $(iv)$ falha, $\Phi(2,X) \to 0$, logo $s_c < 2$. $\square$

**Verificação:** $\Phi(2,X)$ permanece positivo para todo $X$ testado:

| $X$ | $\Phi(1.5, X)$ | $\Phi(2.0, X)$ | Ambos $> 0$? |
|-----|----------------|----------------|-------------|
| 50 | 113.6 | 43.8 | ✅ |
| 200 | 6.6 | 29.5 | ✅ |
| 1000 | 3.7 | 2.4 | ✅ |

---

## Corolário: O Ponto Crítico Efectivo

Se RH é falsa com $\theta > 1/2$, então:

$$s_c^* = \frac{1}{\theta} < 2$$

O crivo **mecânico** funciona até $s = 2$. Mas a **previsibilidade analítica** colapsa em $s = 1/\theta$. Para $s > 1/\theta$, o ruído dos zeros domina o sinal.

| $\theta$ | $s_c^*$ | Interpretação |
|----------|---------|---------------|
| 0.500 | **2.000** | ✅ RH — máxima ordem |
| 0.510 | 1.961 | Quase RH — pequena perda |
| 0.600 | 1.667 | Elevação "efectiva" = $X^{5/3}$ |
| 0.750 | 1.333 | Elevação "efectiva" = $X^{4/3}$ |
| 1.000 | 1.000 | Caos total — sem previsão |

---

## Interpretação Física

$$\boxed{\text{RH} \iff s_c = 2 \iff \text{a aritmética é maximamente ordenada}}$$

| Sem RH | Com RH |
|--------|--------|
| Ponto crítico em $s^* < 2$ | Ponto crítico em $s = 2$ (maximal) |
| SNR cresce sub-linearmente | SNR cresce linearmente |
| Previsão colapsa antes de $X^2$ | Previsão válida até $X^2$ |
| Zeros "escapam" da recta | Zeros confinados na recta |
| Ordem parcial | **Ordem máxima** |

A Hipótese de Riemann afirma que a transição de fase caos→ordem da aritmética multiplicativa ocorre no **último momento possível** — exactamente em $s = 2$, o ponto onde o crivo atinge o seu limite mecânico.

---

## Referências

| Resultado | Autor | Ano |
|-----------|-------|-----|
| $|\psi(x)-x| = O(x^{1/2}\ln^2 x) \Leftrightarrow \text{RH}$ | von Koch | 1901 |
| Fórmula explícita $\psi(x) = x - \sum x^\rho/\rho - \ldots$ | Riemann/von Mangoldt | 1859/1895 |
| $\theta \geq 1/2$ | Hadamard, de la Vallée-Poussin | 1896 |
| $\Lambda \geq 0$ (de Bruijn-Newman) | Rodgers, Tao | 2018 |
| Expoente $a=2$ maximal | Eratóstenes (implícito) | ~200 a.C. |

## Script

- [rh_ponto_critico_s2.js](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/em_validacao_3/rh_ponto_critico_s2.js)
