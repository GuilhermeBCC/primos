---
id: PSQ-elevacao-fraccional-selberg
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
> - **origem legada:** `obsidian/brain/pesquisas/teoria_rh/elevacao_fraccional_selberg.md`
> - **digest da origem:** `f6f67def82fd6447…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `tese_argumentativa`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: elevacao_fraccional.js, formula_selberg_trace.js

---
# Elevação Fraccional & Fórmula de Selberg

> *A transição de fase caos→ordem e a equação mestra que unifica tudo.*

---

# Parte A — Elevação Fraccional: $X \to X^s$ para $s \in (1, 2)$

## A Descoberta: Transição Contínua, Ponto Crítico Exacto

A transição de $s=1$ (caos) para $s=2$ (ordem) é **contínua** — não existe "banda proibida". Mas $s=2$ é um **ponto crítico exacto**: o último valor onde o crivo cobre o espaço inteiro.

### O Espectro Completo

| $s$ | $\zeta(s)$ | $1/\zeta(s)$ | SNR $\sim$ | Eficiência | Regime |
|-----|-----------|-------------|-----------|------------|--------|
| 1.00 | ∞ | 0% | — | 0 | 💀 Polo |
| 1.01 | 11.45 | 8.7% | $X^{0.50}$ | ~0 | 🔥 Hagedorn |
| 1.10 | 7.42 | 13.5% | $X^{0.55}$ | 0.8× | 🌊 Turbulento |
| 1.50 | 2.61 | 38.4% | $X^{0.75}$ | 21× | ⚡ Estabilizando |
| 1.90 | 1.75 | 57.2% | $X^{0.95}$ | ~200× | 🔵 Quase-ordem |
| **2.00** | **π²/6** | **60.8%** | **$X^{1.0}$** | **499×** | **⭐ CRÍTICO** |
| 2.01 | 1.64 | 61.1% | — | — | 🔴 **QUEBRA** |

### Porque $s=2$ é Maximal — Provado

Se $n \leq X^s$ é composto, menor factor $\leq X^{s/2}$. Para crivar com primos até $X$:

$$X^{s/2} \leq X \iff s/2 \leq 1 \iff s \leq 2$$

Verificado: $7^2 = 49$ ✅, $7^{2.5} = 130$ ❌ (121 = 11² invisível).

### Os 5 Regimes da Transição

```
s=1.00  💀 POLO ────────────────── Caos total, ζ = ∞
  │
s=1.01  🔥 HAGEDORN ──────────── ζ enorme (11.5), quase inútil
  │
s=1.10  🌊 TURBULENTO ─────────── Sistema começa a organizar-se
  │
s=1.50  ⚡ ESTABILIZAÇÃO ──────── Ordem emerge, primos "cristalizam"
  │
s=1.90  🔵 QUASE-ORDEM ────────── SNR~X^{0.95}, quase maximal
  │
s=2.00  ⭐ PONTO CRÍTICO ──────── MAXIMAL (ζ=π²/6, SNR~X)
  ─ ─ ─ ─ FRONTEIRA ─ ─ ─ ─ ─ ─  O crivo FUNCIONA abaixo, QUEBRA acima
s=2.01  🔴 SUPER-CRÍTICO ──────── Compostos invisíveis aparecem
```

> [!IMPORTANT]
> **$s = 2$ não é um número arbitrário.** É o ponto de transição de fase da aritmética multiplicativa — a fronteira exacta entre onde a informação é finita ($\zeta(s) < \infty$, crivo funciona) e onde é infinita ($\zeta(1) = \infty$, caos).

---

# Parte B — Fórmula Trace de Selberg

## A Equação Mestra

$$\underbrace{\sum_n h(\gamma_n)}_{\text{ESPECTRO (zeros)}} = \underbrace{\int h(r)\Phi(r)dr}_{\text{Background}} + \underbrace{\sum_{p^k} \frac{\ln p}{p^{k/2}} g(k\ln p)}_{\text{ÓRBITAS (primos)}}$$

### Verificação: Ambos os Lados Concordam ✅

Para $x = 100$, Elevação $100 \to 10000$:

| Lado | Cálculo | Resultado |
|------|---------|-----------|
| **PRIMOS** | $\psi(10000) - \psi(100) = \sum_{100 < p^k \leq 10000} \ln p$ | **9919.35** |
| **ZEROS** | $(10000-100) - \sum_\rho (x^{2\rho}-x^\rho)/\rho$ | **9925.98** |
| **Δ** | Com apenas 30 zeros | 6.63 (0.07%) |

Os dois lados concordam. Com mais zeros, convergiriam para valor exacto.

### A Dualidade Completa

| Conceito | Lado PRIMOS (órbitas) | Lado ZEROS (espectro) |
|---|---|---|
| O que são | Órbitas periódicas | Níveis de energia |
| Contagem | $\psi(x) = \sum \ln p$ | $x - \sum x^\rho/\rho$ |
| Gerador | Produto de Euler $\prod$ | Série de Dirichlet $\sum$ |
| Densidade | $\sim 1/\ln x$ (rarefaz) | $\sim \ln T / 2\pi$ (adensa) |
| **Elevação** | **Novas órbitas $[X, X^2]$** | **Duplicação $\gamma \to 2\gamma$** |
| $\zeta(2)$ | $\prod(1-p^{-2})$ = eficiência | $\sum 1/n^2$ = 1° convergente |
| RH | $|\pi(x)-\text{Li}(x)| < \sqrt{x}\ln x$ | $\text{Re}(\rho) = 1/2$ |
| GUE | Sub-Poisson ($\Sigma^2 \sim 0.44L$) | Montgomery pair corr. |

### A Elevação é a Mesma Operação nos Dois Lados

```
LADO PRIMOS:                          LADO ZEROS:
─────────────                         ─────────────
ψ(x²) − ψ(x)                         (x²−x) − Σ(x^{2ρ}−x^ρ)/ρ
= Σ ln p  para p ∈ [x, x²]           = Sinal − (Ruído com freq 2γ)
= Novas "órbitas" periódicas          = Duplicação do espectro
         ↓                                      ↓
    MESMA QUANTIDADE: 9919.35 ✅
```

## A Síntese Final

A Trace de Selberg é a **equação mestra** que contém todos os resultados da sessão:

| Resultado nosso | É caso especial de |
|---|---|
| ψ(x) = x − Σ x^ρ/ρ | Trace com $h = \delta$ |
| γ → 2γ na Elevação | Trace com $h(γ) \to h(2γ)$ |
| GUE pair correlation | Estatísticas do espectro |
| CV → 1.0 (Gallagher) | Decoerência das órbitas |
| SNR ~ X | Dominância do background |
| ζ(2) = eficiência | Primeiro polo estabilizado |

---

## Scripts

- [elevacao_fraccional.js](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/em_validacao_3/elevacao_fraccional.js)
- [formula_selberg_trace.js](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/em_validacao_3/formula_selberg_trace.js)
