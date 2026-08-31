---
id: SHD-base-de-tudo-harmonica-primos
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
> - **origem legada:** `obsidian/brain/shared/teorias/legado/fundamentos/base_de_tudo_harmonica_primos.md`
> - **digest da origem:** `bfd97496a219c9b6…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: tabela_harmonica_primos.js, comparacao_harmonicas.js, erros_harmonica_series.js

---
# A Base de Tudo: A Harmônica e os Primos

> **Guilherme Farias Lima** — Universidade Federal do Pará
> Documento fundamental — 2026-04-28
> Script: [tabela_harmonica_primos.js](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/tabela_harmonica_primos.js)

---

## A Descoberta

A série harmônica $H(N) = 1 + \frac{1}{2} + \frac{1}{3} + \cdots + \frac{1}{N}$ atinge o valor de cada primo em um $N$ específico. Esse $N$ obedece a uma fórmula exata que conecta **inteiros**, **primos**, **logaritmo**, **número $e$** e **constante de Euler-Mascheroni $\gamma$**.

---

## A Tabela Fundamental

$$H(N) \geq p \quad \text{quando} \quad N \approx e^{\,p\, -\, \gamma}$$

| $k$ | Primo $p$ | $N$ (exato) | $H(N)$ | Erro $H(N)-p$ | $\approx 1/(2N)$ | $e^{p-\gamma}$ | $N/e^{p-\gamma}$ |
|-----|-----------|-------------|---------|---------------|-------------------|-----------------|-------------------|
| 1 | **2** | **4** | 2.08333333 | 8.33×10⁻² | 1.25×10⁻¹ | 4.1 | 0.964 |
| 2 | **3** | **11** | 3.01987734 | 1.99×10⁻² | 4.55×10⁻² | 11.3 | 0.975 |
| 3 | **5** | **83** | 5.00206827 | 2.07×10⁻³ | 6.02×10⁻³ | 83.3 | 0.996 |
| 4 | **7** | **616** | 7.00127410 | 1.27×10⁻³ | 8.12×10⁻⁴ | 615.7 | 1.000 |
| 5 | **11** | **33 617** | 11.00001771 | 1.77×10⁻⁵ | 1.49×10⁻⁵ | 33 616.9 | 1.000 |
| 6 | **13** | **248 397** | 13.00000123 | 1.23×10⁻⁶ | 2.01×10⁻⁶ | 248 397.2 | 1.000 |
| 7 | **17** | **13 562 027** | 17.00000001 | 1.0×10⁻⁸ | 3.69×10⁻⁸ | 13 562 027.3 | 1.000 |
| 8 | **19** | **100 210 581** | 19.00000001 | 1.0×10⁻⁸ | 4.99×10⁻⁹ | 100 210 580.5 | 1.000 |

O erro $H(N) - p$ decresce como $\approx 1/(2N)$ — quanto maior o primo, menor o excesso.

### Em linguagem natural

> Para a soma $1 + 1/2 + 1/3 + \cdots$ atingir o valor do primo $p$, são necessários aproximadamente $e^{p - 0.5772}$ termos. O excesso é da ordem de $1/(2N)$.

### A Fórmula Exata do Erro

A diferença entre a harmônica discreta e o logaritmo contínuo tem fórmula exata (Euler-Maclaurin):

$$\boxed{H(N) - \ln(N) - \gamma = \frac{1}{2N} - \frac{1}{12N^2} + \frac{1}{120N^4} - \frac{1}{252N^6} + \cdots}$$

Os coeficientes são os **números de Bernoulli** $B_{2k}$:

$$H(N) = \ln(N) + \gamma + \sum_{k=1}^{\infty} \frac{B_{2k}}{2k \cdot N^{2k}}$$

| Termo | Valor para $N=616$ ($p=7$) | Para $N=33617$ ($p=11$) |
|-------|---------------------------|------------------------|
| $1/(2N)$ | $8.12 \times 10^{-4}$ | $1.49 \times 10^{-5}$ |
| $-1/(12N^2)$ | $-2.20 \times 10^{-7}$ | $-7.38 \times 10^{-11}$ |
| $1/(120N^4)$ | $5.79 \times 10^{-14}$ | $5.48 \times 10^{-21}$ |

> O primeiro termo $1/(2N)$ domina. Para $N > 100$, os demais são desprezíveis.

---

## As Três Fórmulas Interligadas

### Fórmula 1: Euler (1734)

$$H(N) = \ln(N) + \gamma + O(1/N)$$

A harmônica é essencialmente o logaritmo natural mais a constante de Euler-Mascheroni.

### Fórmula 2: Inversão — do primo ao inteiro

$$H(N) \geq p \implies N \approx e^{\,p - \gamma}$$

Invertendo: se quero que a harmônica atinja o primo $p$, preciso de $e^{p-\gamma}$ inteiros.

### Fórmula 3: Do inteiro ao primo

$$p \approx \ln(N) + \gamma$$

O primo é o logaritmo do inteiro mais a constante de Euler.

### Verificação

| Primo $p$ | $N$ | $\ln(N) + \gamma$ | Erro |
|-----------|-----|--------------------|----- |
| 2 | 4 | 1.9635 | -1.8% |
| 3 | 11 | 2.9751 | -0.8% |
| 5 | 83 | 4.9961 | -0.08% |
| 7 | 616 | 7.0005 | +0.007% |
| 11 | 33 617 | 11.0000 | 0.00000% |
| 13 | 248 397 | 13.0000 | 0.00000% |
| 17 | 13 562 027 | 17.0000 | 0.00000% |
| 19 | 100 210 581 | 19.0000 | 0.00000% |

---

## O Círculo Completo: Tudo Interligado

### Os 5 pilares que se conectam

| Pilar | Símbolo | Papel |
|-------|---------|-------|
| **Inteiros** | $1, 2, 3, 4, \ldots$ | Os termos da soma |
| **Primos** | $2, 3, 5, 7, \ldots$ | Os valores que a soma atinge |
| **Logaritmo** $\ln$ | $H(N) \approx \ln(N)$ | A velocidade da harmônica |
| **Número $e$** | $N \approx e^p$ | Quantos inteiros para chegar ao primo |
| **Euler-Mascheroni $\gamma$** | $0.5772\ldots$ | A "calibração" entre $\ln$ e $H$ |

### O diagrama

```
                    INTEIROS
                  1, 2, 3, 4, 5, ...
                        │
                   soma 1/n
                        │
                        ↓
              HARMÔNICA H(N) = ln(N) + γ ← LOGARITMO + EULER-MASCHERONI
                        │
                   H(N) ≥ p
                        │
                        ↓
              N = e^{p-γ}  ← NÚMERO e
                        │
                        ↓
                     PRIMOS
                  2, 3, 5, 7, 11, ...
                        │
              ┌─────────┴─────────┐
              ↓                   ↓
       PRODUTO DE EULER      BASES PRIMORIAIS
       Π 1/(1-1/p^s)        P# = 2×3×5×7×...
       = Σ 1/n^s                  │
              │                   ↓
              ↓              TABELA 4
       SÉRIE GEOMÉTRICA      N = Σ c_k × Base_k
       1+1/p+1/p²+...            │
              │                   │
              └──── MESMA ────────┘
              ESTRUTURA
```

### A interpretação

1. **Somando inversos de inteiros** ($1 + 1/2 + 1/3 + \cdots$), a soma cresce como $\ln(N)$
2. **Quando a soma atinge o valor $p$**, o número de termos necessários é $e^{p-\gamma}$
3. **Esse mesmo primo $p$** é o que a cascata primorial usa para filtrar o vazio
4. **As bases primoriais** ($2, 6, 30, 210, \ldots$) são o produto acumulado dos primos que $H(N)$ descobre
5. **A Tabela 4** organiza os inteiros usando essas bases como sistema de coordenadas
6. **O Produto de Euler** faz a mesma coisa multiplicativamente: $\sum 1/n^s = \prod 1/(1-p^{-s})$

---

## As Constantes e Seus Papéis

### $e = 2.71828\ldots$

O número $e$ governa a **taxa de crescimento**: para a harmônica "subir" de $p$ a $p+1$, os inteiros precisam crescer por um fator de $e \approx 2.718$.

- De $p=5$ (N=83) a $p=7$ (N=616): fator 616/83 = **7.42** ≈ $e^2 = 7.39$ ✅
- De $p=7$ (N=616) a $p=11$ (N=33617): fator 33617/616 = **54.6** ≈ $e^4 = 54.6$ ✅

### $\gamma = 0.57721\ldots$

A constante de Euler-Mascheroni é a **diferença entre a harmônica discreta e o logaritmo contínuo**. Ela "calibra" o discreto (inteiros) com o contínuo (logaritmo).

$$\gamma = \lim_{N \to \infty} \left(H(N) - \ln N\right) = \int_1^{\infty} \left(\frac{1}{\lfloor x \rfloor} - \frac{1}{x}\right) dx$$

É a medida de "quanto os inteiros desviam da continuidade".

### $\ln$ — o logaritmo natural

O logaritmo é a função que **conta os primos**: $\pi(N) \approx N/\ln N$ (PNT). E aqui aparece novamente: $p \approx \ln(N) + \gamma$. O primo É o logaritmo (com correção $\gamma$).

---

## Conexão com as Bases Primoriais

| $k$ | $p_k$ | $N$ para $H \geq p$ | $P_k\# = \prod p_i$ | $P\#/N$ |
|-----|--------|---------------------|---------------------|---------|
| 1 | 2 | 4 | 2 | 0.500 |
| 2 | 3 | 11 | 6 | 0.545 |
| 3 | 5 | 83 | 30 | 0.361 |
| 4 | 7 | 616 | 210 | 0.341 |
| 5 | 11 | 33 617 | 2 310 | 0.069 |
| 6 | 13 | 248 397 | 30 030 | 0.121 |
| 7 | 17 | 13 562 027 | 510 510 | 0.038 |
| 8 | 19 | 100 210 581 | 9 699 690 | 0.097 |

O primorial $P_k\#$ é sempre **menor** que o $N$ necessário para $H(N) \geq p_k$, e a razão $P\#/N$ **decai para zero**:

$$\frac{P_k\#}{N} = e^{\theta(p_k)-p_k+\gamma}$$

> **Nota:** O PNT garante $\theta(p)/p \to 1$ (a **razão** converge), mas $\theta(p) - p \to -\infty$ (a **diferença** diverge como $\sim\sqrt{p}$ sob RH). Portanto $P\#/N \to 0$, **não** $e^\gamma$ como afirmado em versões anteriores deste documento.

---

## Conclusão: A Equação que Unifica

$$\boxed{1 + \frac{1}{2} + \frac{1}{3} + \cdots + \frac{1}{N} \geq p \quad \iff \quad N \geq e^{\,p\,-\,\gamma}}$$

Em palavras:

> **A soma dos inversos dos primeiros $N$ inteiros atinge o valor do primo $p$ quando $N$ é aproximadamente $e$ elevado a $p$ menos a constante de Euler.**

Essa equação conecta:
- Os **inteiros** (os termos da soma)
- Os **primos** (o valor que a soma atinge)
- O **logaritmo** (a taxa de crescimento)
- O **número $e$** (a base do crescimento)
- A **constante $\gamma$** (a calibração discreta↔contínua)
- As **bases primoriais** (os produtos dos primos descobertos)
- A **Tabela 4** (o sistema de coordenadas baseado nesses primorials)

Tudo é uma única estrutura.

---

## O Paralelo: Séries Geométricas de Cada Primo

Enquanto a harmônica soma **todos** os $1/n$, cada primo tem sua própria série geométrica:

$$S(p) = 1 + \frac{1}{p} + \frac{1}{p^2} + \frac{1}{p^3} + \cdots = \frac{p}{p-1}$$

### Tabela: Convergência de cada série

| Primo $p$ | $p/(p-1)$ | 3 termos | Erro₃ | 5 termos | Erro₅ | 10 termos | Erro₁₀ | $k$ p/ $\varepsilon < 10^{-6}$ |
|-----------|-----------|----------|-------|----------|-------|-----------|--------|------|
| **2** | 2.000000 | 1.750000 | 2.5×10⁻¹ | 1.937500 | 6.3×10⁻² | 1.998047 | 2.0×10⁻³ | **20** |
| **3** | 1.500000 | 1.444444 | 5.6×10⁻² | 1.493827 | 6.2×10⁻³ | 1.499975 | 2.5×10⁻⁵ | **12** |
| **5** | 1.250000 | 1.240000 | 1.0×10⁻² | 1.249600 | 4.0×10⁻⁴ | 1.250000 | 1.3×10⁻⁷ | **8** |
| **7** | 1.166667 | 1.163265 | 3.4×10⁻³ | 1.166597 | 6.9×10⁻⁵ | 1.166667 | 4.1×10⁻⁹ | **7** |
| **11** | 1.100000 | 1.099174 | 8.3×10⁻⁴ | 1.099993 | 6.8×10⁻⁶ | 1.100000 | 4.2×10⁻¹¹ | **5** |
| **13** | 1.083333 | 1.082840 | 4.9×10⁻⁴ | 1.083330 | 2.9×10⁻⁶ | 1.083333 | 7.9×10⁻¹² | **5** |
| **17** | 1.062500 | 1.062284 | 2.2×10⁻⁴ | 1.062499 | 7.5×10⁻⁷ | 1.062500 | 5.3×10⁻¹³ | **4** |
| **19** | 1.055556 | 1.055402 | 1.5×10⁻⁴ | 1.055555 | 4.3×10⁻⁷ | 1.055556 | 1.7×10⁻¹³ | **4** |
| **23** | 1.045455 | 1.045369 | 8.6×10⁻⁵ | 1.045454 | 1.6×10⁻⁷ | 1.045455 | 2.5×10⁻¹⁴ | **4** |
| **29** | 1.035714 | 1.035672 | 4.3×10⁻⁵ | 1.035714 | 5.1×10⁻⁸ | 1.035714 | 2.7×10⁻¹⁵ | **4** |
| **37** | 1.027778 | 1.027757 | 2.0×10⁻⁵ | 1.027778 | 1.5×10⁻⁸ | 1.027778 | 0 | **3** |
| **71** | 1.014286 | 1.014283 | 2.8×10⁻⁶ | 1.014286 | 5.6×10⁻¹⁰ | 1.014286 | 0 | **3** |

### A Fórmula do Erro da Série Geométrica

$$\boxed{\text{Após } k \text{ termos: erro} = \frac{1}{p^{k-1} \times (p-1)}}$$

$$\text{Para erro} < \varepsilon: \quad k > \frac{\ln(1/(\varepsilon(p-1)))}{\ln(p)} + 1$$

### Observações

- **Primos maiores convergem mais rápido**: o primo 71 precisa de apenas 3 termos, enquanto o 2 precisa de 20.
- A **harmônica** é a soma de TODAS as séries geométricas multiplicadas entre si (Euler Product expandido).
- Cada fator $p/(p-1)$ da harmônica smooth é o **limite** de uma dessas séries.
- As **bases primoriais** da Tabela 4 são os primorials $2, 6, 30, 210, \ldots$ que resultam do produto desses limites.

---

## Comparação: Harmônica Total vs Geométrica de Cada Primo

Duas séries, dois comportamentos opostos:

- **Harmônica** $H(N) = 1 + 1/2 + 1/3 + \cdots + 1/N$ → **diverge** (atinge qualquer valor)
- **Geométrica** $G_p(k) = 1 + 1/p + 1/p^2 + \cdots + 1/p^k$ → **converge** para $p/(p-1)$

### Tabela Comparativa

| Primo $p$ | Harmônica: $N$ termos p/ $H \geq p$ | Erro $H(N)-p$ | Geométrica: limite $p/(p-1)$ | Gap $p - \text{limite}$ | Alcança $p$? | Termos p/ 99% |
|-----------|--------------------------------------|---------------|------------------------------|-------------------------|--------------|---------------|
| **2** | **4** | 8.3×10⁻² | **2.000** | **0.000** | **✅ SIM** | 7 |
| **3** | **11** | 2.0×10⁻² | 1.500 | 1.500 | ❌ falta 1.5 | 5 |
| **5** | **83** | 2.1×10⁻³ | 1.250 | 3.750 | ❌ falta 3.75 | 3 |
| **7** | **616** | 1.3×10⁻³ | 1.167 | 5.833 | ❌ falta 5.83 | 3 |
| **11** | **33 617** | 1.8×10⁻⁵ | 1.100 | 9.900 | ❌ falta 9.9 | 2 |
| **13** | **248 397** | 1.2×10⁻⁶ | 1.083 | 11.917 | ❌ falta 11.9 | 2 |
| **17** | **13 562 027** | 1.5×10⁻⁸ | 1.063 | 15.938 | ❌ falta 15.9 | 2 |
| **19** | **100 210 581** | 9.7×10⁻⁹ | 1.056 | 17.944 | ❌ falta 17.9 | 2 |
| **29** | $\approx e^{28.4} \approx 2.1 \times 10^{12}$ | — | 1.036 | 27.964 | ❌ falta 28.0 | 2 |
| **47** | $\approx e^{46.4} \approx 1.5 \times 10^{20}$ | — | 1.022 | 45.978 | ❌ falta 46.0 | 2 |

### A Descoberta

> A série geométrica de $p$ **nunca alcança** o valor $p$ — exceto para $p = 2$ (único caso onde $p/(p-1) = p$).
>
> O gap cresce como $p - p/(p-1) = p(p-2)/(p-1) \approx p$ para primos grandes.

### MAS: o PRODUTO das geométricas alcança TUDO

Sozinhas, as séries são finitas. **Multiplicadas**, divergem:

| Primos na base | $\prod p_i/(p_i-1)$ | $= P\#/\varphi(P\#)$ |
|---------------|---------------------|----------------------|
| {2} | **2.000** | 2/1 |
| {2, 3} | **3.000** | 6/2 |
| {2, 3, 5} | **3.750** | 30/8 |
| {2, 3, 5, 7} | **4.375** | 210/48 |
| {2, 3, 5, 7, 11} | **4.813** | 2310/480 |
| {2, 3, 5, 7, 11, 13} | **5.214** | 30030/5760 |
| {2, ..., 17} | **5.539** | 510510/92160 |
| {2, ..., 19} | **5.847** | 9699690/1658880 |
| {2, ..., 29} | **6.331** | → $\zeta(1) = \infty$ |

> Cada geométrica sozinha converge para $p/(p-1) \approx 1$. Mas o **produto** cresce sem limite ($\to \zeta(1) = \infty$). É este produto que reconstrói a harmônica total — e é exatamente o anti-filtro $P\#/\varphi(P\#)$ da cascata primorial.

---

## Referências

- [comparacao_harmonicas.js](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/comparacao_harmonicas.js) — Comparação harmônica vs geométrica
- [erros_harmonica_series.js](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/erros_harmonica_series.js) — Script de erros
- [tabela_harmonica_primos.js](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/tabela_harmonica_primos.js) — Tabela expandida
- [serie_geometrica_primorial.md](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/teorias/descobertas/serie_geometrica_primorial.md) — Isomorfia série ↔ cascata
- [sintese_motor_primos.md](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/teorias/descobertas/sintese_motor_primos.md) — O Motor dos Primos
- [dualidade_inteiros_primos.md](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/teorias/descobertas/dualidade_inteiros_primos.md) — Inteiros ↔ Primos
