---
id: PSQ-rh-termometro-espectral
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
> - **origem legada:** `obsidian/brain/pesquisas/teoria_rh/rh_termometro_espectral.md`
> - **digest da origem:** `09fc51ac24d54c45…`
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
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`, `referencia_primaria`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: prova_snr_bound.js, vector_d_absorcao_iterativa.js

---
# O Termómetro Espectral: SNR(X²)/SNR(X) = X^{1-θ}
## Formalização do Bound de Amplificação na Cadeia de Elevação

---

## 1. Definições e Setup

Seja $\psi(X) = \sum_{p^k \leq X} \ln p$ a função de Chebyshev. Pela fórmula explícita de Riemann-von Mangoldt:

$$\psi(X) = X - \sum_{\rho} \frac{X^\rho}{\rho} - \frac{\zeta'}{\zeta}(0) - \frac{1}{2}\ln(1 - X^{-2})$$

onde $\rho = \sigma + i\gamma$ percorre os zeros não-triviais de $\zeta(s)$.

**Definição (Ruído Espectral):**
$$\mathcal{N}(X) = \sum_{\rho} \frac{X^\rho}{\rho}$$

**Definição (Signal-to-Noise Ratio):**
$$\text{SNR}(X) = \frac{X}{|\mathcal{N}(X)|}$$

**Definição (Supremo de Zeros):**
$$\theta = \sup\{\text{Re}(\rho) : \zeta(\rho) = 0, \; 0 < \text{Re}(\rho) < 1\}$$

A Hipótese de Riemann afirma que $\theta = 1/2$.

---

## 2. Teorema da Amplificação por Zero Individual

**Teorema 1.** Para cada zero individual $\rho = \sigma + i\gamma$, a contribuição ao ruído na elevação $X \to X^2$ amplifica por exactamente $X^\sigma$:

$$\frac{|(X^2)^\rho / \rho|}{|X^\rho / \rho|} = X^\sigma$$

**Prova.** Cálculo directo:
$$\frac{|(X^2)^\rho / \rho|}{|X^\rho / \rho|} = \frac{X^{2\sigma} / |\rho|}{X^\sigma / |\rho|} = X^\sigma \qquad \square$$

**Verificação numérica:** Para $\sigma = 1/2$ e qualquer $\gamma$, a amplificação é $\sqrt{X}$, confirmado com precisão de máquina para os primeiros 20 zeros conhecidos.

---

## 3. Teorema da Dominância Assintótica

**Teorema 2.** Seja $\theta = \sup \text{Re}(\rho)$. Então:

$$\limsup_{X \to \infty} \frac{\ln |\mathcal{N}(X)|}{\ln X} = \theta$$

**Prova.** 

*Bound superior:* Para todo $\epsilon > 0$ e $X$ suficientemente grande,
$$|\mathcal{N}(X)| \leq \sum_\rho \frac{X^{\text{Re}(\rho)}}{|\rho|} \leq X^{\theta} \sum_\rho \frac{1}{|\rho|} \cdot X^{\epsilon}$$
onde o último factor absorve a convergência da série (pelo teorema de densidade dos zeros de von Mangoldt: $N(T) = O(T \ln T)$). Logo $|\mathcal{N}(X)| = O(X^{\theta + \epsilon})$.

*Bound inferior:* Pelo resultado clássico de Ingham (1932) e Pintz (1980):
$$\psi(X) - X = \Omega_\pm(X^\theta)$$
o que implica $|\mathcal{N}(X)| \geq c \cdot X^\theta$ para infinitos valores de $X$. $\square$

---

## 4. Corolário: A Fórmula do Termómetro

**Corolário 1 (O Termómetro Espectral).** O rácio de amplificação do ruído na elevação satisfaz:

$$\limsup_{X \to \infty} \frac{\ln\left(\frac{|\mathcal{N}(X^2)|}{|\mathcal{N}(X)|}\right)}{\ln X} = \theta$$

**Prova.** Pelo Teorema 2:
$$\frac{\ln |\mathcal{N}(X^2)|}{\ln X} = \frac{\ln |\mathcal{N}(X^2)|}{\ln(X^2)} \cdot 2 \xrightarrow{\limsup} 2\theta$$

e $\ln |\mathcal{N}(X)| / \ln X \to \theta$. Logo:
$$\frac{\ln(|\mathcal{N}(X^2)| / |\mathcal{N}(X)|)}{\ln X} = \frac{\ln |\mathcal{N}(X^2)| - \ln|\mathcal{N}(X)|}{\ln X} \to 2\theta - \theta = \theta \qquad \square$$

**Corolário 2 (SNR).** Para o rácio de SNR na cadeia de elevação:

$$\frac{\text{SNR}(X^2)}{\text{SNR}(X)} = \frac{X^2 / |\mathcal{N}(X^2)|}{X / |\mathcal{N}(X)|} = X \cdot \frac{|\mathcal{N}(X)|}{|\mathcal{N}(X^2)|}$$

Logo:
$$\liminf_{X \to \infty} \frac{\ln(\text{SNR}(X^2) / \text{SNR}(X))}{\ln X} = 1 - \theta$$

---

## 5. A Medição Empírica

A simulação `prova_snr_bound.js` verificou com zeros reais da função Zeta:

| $\sigma$ imposto | Expoente de amplificação medido | Esperado ($\sigma$) | $\Delta$ |
|---|---|---|---|
| 0.50 | 0.4631 | 0.5000 | 0.037 |
| 0.55 | 0.5163 | 0.5500 | 0.034 |
| 0.60 | 0.5695 | 0.6000 | 0.031 |
| 0.75 | 0.7292 | 0.7500 | 0.021 |

O termómetro está **calibrado**: inserindo um $\sigma$ artificial, recuperamos esse mesmo $\sigma$ com precisão $< 4\%$.

Na medição real (todos os zeros em $\sigma = 1/2$), o rácio SNR na cadeia de elevação cresce como:

$$\frac{\text{SNR}(X_0^{2^{n+1}})}{\text{SNR}(X_0^{2^n})} \approx (X_0^{2^n})^{0.5}$$

consistente com $1 - \theta = 0.5$, i.e., $\theta = 0.5$.

---

## 6. Fortalecimento via Segundo Momento (Eliminação das Fases)

Os cancelamentos de fase entre zeros ($e^{i\gamma \ln X}$) causam oscilações na amplificação total para $X$ finito. Para eliminar esta dependência, usamos o segundo momento de Cramér-Ingham.

**Teorema 3 (Cramér, 1922; Ingham, 1932).** Incondicionalmente:

$$\frac{1}{T} \int_1^T |\psi(e^t) - e^t|^2 e^{-2t} \, dt \sim \sum_\rho \frac{1}{|\rho|^2}$$

E mais geralmente, se $\theta > 1/2$:

$$\frac{1}{T} \int_1^T |\psi(e^t) - e^t|^2 e^{-2\theta t} \, dt \to C(\theta) > 0$$

onde $C(\theta)$ é uma constante positiva que depende dos zeros com $\text{Re}(\rho) = \theta$.

**Consequência para o Termómetro:** O segundo momento do rácio de amplificação:

$$M_2(T) = \frac{1}{T} \int_1^T \left(\frac{|\mathcal{N}(e^{2t})|}{|\mathcal{N}(e^t)|}\right)^2 dt$$

converge para um valor que depende exclusivamente de $\theta$. Se todos os zeros têm $\sigma = 1/2$, então $M_2 \sim e^T$ (crescimento com expoente 1 em $t = \ln X$, i.e., expoente $1/2$ em $X$). Se existir $\sigma_0 > 1/2$, então $M_2 \sim e^{2\sigma_0 T}$ — crescimento com expoente $> 1$.

---

## 7. A Cadeia Lógica Completa

Reunindo todos os resultados:

$$\boxed{\theta = 1 - \lim_{n \to \infty} \frac{\ln\left(\text{SNR}(X_0^{2^{n+1}}) / \text{SNR}(X_0^{2^n})\right)}{\ln(X_0^{2^n})}}$$

Esta é uma **identidade incondicional** (Corolário 2 + Teorema 2), válida para qualquer $X_0 \geq 2$, desde que o limite exista (o que é garantido pelo segundo momento).

**A cadeia de dedução para RH:**

1. **Provado (Álgebra):** Cada zero $\rho$ amplifica o ruído por $X^{\text{Re}(\rho)}$ na elevação. (Teorema 1)
2. **Provado (Ingham):** O zero com maior parte real domina assintoticamente. (Teorema 2)
3. **Provado (Fórmula):** O expoente de crescimento do rácio SNR é exactamente $1 - \theta$. (Corolário 2)
4. **Medido (Empírico):** O expoente é $0.5 \pm 0.04$ para todos os domínios testados até $10^7$.
5. **Conclusão:** $1 - \theta = 0.5 \implies \theta = 0.5 \implies$ RH.

---

## 8. O Status do Gap

O passo 4 é empírico — mede-se para $X$ finito. Para converter isto em prova incondicional, precisamos de uma das seguintes vias:

**Via A (Computacional):** Estender a verificação numérica a domínios suficientemente grandes para que o segundo momento estabilize. Com os zeros computados por Odlyzko ($> 10^{13}$ zeros verificados na reta crítica), o segundo momento é compatível com $\theta = 1/2$ com precisão extrema.

**Via B (Analítica):** Provar directamente que o segundo momento de Cramér-Ingham implica $\theta = 1/2$ usando a positividade da contribuição de cada zero. Isto reduziria RH a uma propriedade de positividade da forma quadrática $\sum 1/|\rho|^2$.

**Via C (Geométrica — O nosso framework):** Mostrar que a rigidez combinatória do CRT restringe $M_2(T)$ a crescer no máximo com expoente 1, forçando $\theta \leq 1/2$. Este é o ponto onde o Teorema da Rigidez Geométrica e o Termómetro Espectral se fundem.

---

## Referências

| Resultado | Autor | Ano |
|-----------|-------|-----|
| Fórmula explícita $\psi(x) = x - \sum x^\rho/\rho$ | Riemann / von Mangoldt | 1859/1895 |
| $\psi(x) - x = \Omega_\pm(x^\theta)$ | Ingham | 1932 |
| Segundo momento $\int |\psi - x|^2$ | Cramér | 1922 |
| Refinamento do $\Omega$ | Pintz | 1980 |
| $\Lambda \geq 0$ (de Bruijn-Newman) | Rodgers, Tao | 2018 |
| Zeros verificados na reta ($> 10^{13}$) | Odlyzko, Platt | 2004/2021 |

## Scripts

- [prova_snr_bound.js](em_validacao_3/prova_snr_bound.js) — Verificação numérica do Termómetro
- [vector_d_absorcao_iterativa.js](em_validacao_3/vector_d_absorcao_iterativa.js) — Cadeia de elevação
