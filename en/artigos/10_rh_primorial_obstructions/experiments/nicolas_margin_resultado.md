# Nicolas Margin Curve (OP-022) — RESULT

*(English translation of `artigos/10_rh_primorial_obstructions/experiments/nicolas_margin_resultado.md`. Formulas and numbers unchanged.)*

> **Date:** 2026-07-17 · **Code:** `nicolas_margin.js` · **Scale:** primes ≤ 2×10⁷ (1.270.607 primorials).
> **Role:** star of §4 of paper 10 — 2nd thermometer of θ=½, **independent** of $M_2$ (C-040).

## Definition

Nicolas (1983): RH ⟺ $\dfrac{N_k}{\varphi(N_k)} > e^\gamma\ln\ln N_k$ for every primorial $N_k=\prod_{i\le k}p_i$.
$$\text{margin}(k) = \frac{N_k}{\varphi(N_k)} - e^\gamma\ln\ln N_k = \prod_{i\le k}\frac{p_i}{p_i-1} - e^\gamma\ln\big(\theta(p_k)\big).$$
Both factors are **incremental** (without forming $N_k$). $\Sigma\ln p$ with Kahan compensated sum.

## Results

**Consistency with RH:** margin > 0 on **all 1.270.607 primorials** (0 violations). Global minimum margin
$= 0.000797$ at $\ln N \approx 2\times10^7$.

**Decay per decade of $\ln N$:**

| $\log_{10}\ln N$ | $\ln N_k$ | minimum margin | ratio vs. previous |
|:---:|:---:|:---:|:---:|
| 10⁰ | 7.8 | 1.166560 | — |
| 10¹ | 97.7 | 0.396933 | 2.94 |
| 10² | 998 | 0.124493 | 3.19 |
| 10³ | 1.0×10⁴ | 0.038646 | 3.22 |
| 10⁴ | 1.0×10⁵ | 0.011834 | 3.27 |
| 10⁵ | 1.0×10⁶ | 0.003656 | 3.24 |
| 10⁶ | 1.0×10⁷ | 0.001133 | 3.23 |
| 10⁷ | 2.0×10⁷ | 0.000797 | — |

The ratio per decade converges to $\sqrt{10}\approx 3.16$ — the signature of $(\ln N)^{-1/2}$ decay.

**Measured exponent** ($\text{margin}\sim(\ln N)^{-\beta}$):
- $\beta = 0.4999$ (fit of the minima per decade).
- $\beta = 0.5012$ (fit of the running-min envelope).
- **RH prediction: $\beta = 1/2$.** Error < 0.3%.

## Interpretation (for §4)

- **It is a 2nd thermometer of $\theta=1/2$, independent of C-040.** C-040 measures $|\psi(x)-x|\sim x^{1/2}$ (Chebyshev
  fluctuation); this one measures the Nicolas margin via $\prod p/(p-1)$ and $\theta(p_k)$ — different quantities, same exponent.
  Two independent gauges of the same ½ is evidence of another category.
- **Honest framing (§4 of the paper):** *consistent with* RH, **it does not prove it**. A violation could occur beyond
  $2\times10^7$; the value $\beta\approx 0.500$ is the RH-compatible rate, not a theorem.
- **Falsifiability:** if there were a zero at $\sigma>1/2$, the exponent would deviate from ½ and/or the margin would cross zero.
  Neither occurs up to $\ln N=2\times10^7$.

## Rigor level

**R2→R3 candidate:** 7 decades + 1.27M primorials + exact exponent to <0.3% = reproducible over a wide range (§31).
Suggestion: record as a claim in F-05 (e.g.: "Nicolas margin decays as $(\ln N)^{-0.500}$; 2nd thermometer of ½"),
**via approval in chat (§41)**. It feeds §4 of the paper independently of its fate as a claim.

## Next (optional)
Scale 10⁹ (segmented, the 50.8M primes of C-041) would harden β, but 0.500 to <0.3% over 7 decades is already strong.

---

## Independent validation (Fable 5, 2026-07-17) — CONFIRMED, with upgrade

An independent reimplementation reproduced **exactly** all the numbers: 1.270.607 primorials,
0 violations, global minimum margin 0.000797 at $\ln N = 2{\times}10^7$, all the per-decade minima
of the table, and $\beta = 0.4999$ in the per-decade fit.

**Upgrade — the full law, not only the exponent.** The normalized constant
$c(\ln N) = \text{margin}\cdot\sqrt{\ln N}/e^\gamma$ converges monotonically to **2**:

| decade | 10² | 10³ | 10⁴ | 10⁵ | 10⁶ | 2×10⁷ |
|--------|-----|-----|-----|-----|-----|-------|
| $c$    | 2.208 | 2.170 | 2.101 | 2.053 | 2.012 | **2.0005** |

That is, empirically: $\ \text{margin}(k) \approx \dfrac{2e^\gamma}{\sqrt{\ln N_k}}\ $ (deviation 0.025% at the endpoint).

This **resolves a fine tension** in the data: the local slopes per decade stabilize at ~0.508
(not 0.500) — which is exactly the effect of the coefficient $c(\ln N)$ still decaying. With the full
law, everything is consistent: exponent ½ **and** coefficient $2e^\gamma$.

**Two interpretation cautions for §4 of the paper:**
1. The smooth part of the decay has a **deterministic** component (bookkeeping of prime
   powers, $\psi-\theta \approx \sqrt{x}$, and Mertens/li corrections) — a candidate to explain the
   coefficient 2 (derivation open: 1 from the $\theta$ inside $\ln\ln$, 1 from the Mertens side;
   check against Nicolas 1983/2012 before claiming novelty). Therefore the RH content of the
   curve is not the exponent itself, but: (i) **0 violations**, and (ii) the **residual**
   $\text{margin} - 2e^\gamma/\sqrt{\ln N}$ remaining bounded — under a zero at $\sigma>1/2$, the
   term $(\ln N)^{\sigma-1}$ would eventually dominate the cushion $2e^\gamma(\ln N)^{-1/2}$.
2. **Natural next upgrade:** analyze the residual around the law and overlay the prediction of the
   explicit formula with the 100K zeros of C-042 — it would turn the thermometer into a spectral test.

## Literature check (2026-07-17) — the margin is NOT a novelty

The margin sequence $X_n = \prod_{q\le p_n}(q/(q-1)) - e^\gamma\ln\theta(p_n)$ is a **classical, studied object**:

- **Nicolas, J.-L. (1983)** — "Petites valeurs de la fonction d'Euler" (original criterion).
- **arXiv 1012.3613**, *"On Nicolas criterion for the Riemann Hypothesis"* — studies exactly this $X_n$
  (search confirmed; the PDF extraction failed to cite the precise asymptotic formula — **check the closed
  formula and coefficient 2 there before claiming any novelty**).

**Consequence (§17):** the curve and the law $\sim c/\sqrt{\ln N}$ are **known/deterministic**. Our
contribution is (a) the **computational verification** at $\ln N=2\times10^7$ (1.27M primorials, 0 violations,
$c\to 2.0005$) and (b) the **framing as a 2nd thermometer of ½**. Do **not** claim the law nor the coefficient 2.
If enacted as a claim, it is of the **verification** type (like C-090), citing Nicolas — not a discovery.
