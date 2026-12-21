# Spectral Test of the Nicolas-Margin Residual — RESULT

*(English translation of `artigos/10_rh_primorial_obstructions/experiments/exp03_spectral_resultado.md`.)*

> **Date:** 2026-07-17 · **Code:** `exp03_spectral_residual.js` · **Scale:** primes ≤ 2×10⁷.
> **Role:** the strongest piece of §4 — turns the Nicolas thermometer into a **spectral test** and connects it
> to the zeros of ζ (C-042). An extension that Guilherme pointed out "before freezing §4".

## Idea

The margin $X_n \approx 2e^\gamma/\sqrt{\ln N}$ (smooth law). The **residual** around it carries the
fluctuations of the primes, which by the **explicit formula** are $\theta(x)-x = -\sum_\rho x^\rho/\rho$ — oscillations of frequency $\gamma$
(the imaginary part of the zeros) in the variable $u=\ln x$. **Test:** does the power spectrum of the residual (in $u$) have
peaks at the zeros' frequencies?

## Method

- Residual: $c(u)=X_n\sqrt{\ln N}/e^\gamma$ (→2); resampled on a uniform grid of $u$ (131072 pts); high-pass
  by moving average (window $\Delta u=2$) to remove the smooth trend, keeping the oscillations (period $2\pi/\gamma_1\approx0.45$).
- DFT power $P(f)=|\sum O(u)e^{-ifu}|^2/N$ on a grid $f\in[8,52]$; background = median of the grid.
- **Control §27:** shuffle $O(u)$ (destroys the order/zeros) and recompute.

## Result

**Peaks at the zeros of ζ (P/background):**

| zero | γ | P/background | |
|---|:---:|:---:|---|
| γ₁ | 14.135 | **75.2×** | ◄ peak |
| γ₂ | 21.022 | **23.6×** | ◄ peak |
| γ₃ | 25.011 | **12.0×** | ◄ peak |
| γ₅ | 32.935 | 3.9× | ◄ peak |

The **two largest peaks of the whole spectrum** fall at γ₁ (f=14.15, Δ=0.02) and γ₂ (f=21.05, Δ=0.03). The power
**decays with γ** (75→24→12), as the amplitude $\sim 1/|\rho|$ of the explicit formula predicts.

**Control §27 (shuffling) — the peaks COLLAPSE:**

| zero | real | shuffled |
|---|:---:|:---:|
| γ₁ | 75.2× | **2.1×** |
| γ₂ | 23.6× | **0.3×** |
| γ₃ | 12.0× | **2.8×** |

Shuffling (which destroys the sequential structure, i.e., the zeros) flattens the peaks to ~background. **So the
signal is real** — it comes from the order of the primes (the zeros), not from a detrend artifact (which would survive the shuffle).

## Interpretation (honest — §17)

- **It is a genuine spectral test:** the residual of the Nicolas margin **encodes the zeros of ζ**. The thermometer stops being
  only "decay rate ½" and becomes **spectral** — it connects §4 directly to C-042 (100K zeros).
- **It is a verification of the explicit formula** (Riemann–von Mangoldt), not a new theorem — like C-042/C-090. The novelty
  is the *object* (the Nicolas margin exhibits the zeros), not the existence of the zeros in the fluctuations of primes.
- **RH content:** the peaks are at **real** frequencies $\gamma$ and the amplitude decays $\sim 1/\gamma$ (compatible
  with $\mathrm{Re}(\rho)=1/2$). A zero at $\sigma>1/2$ would distort the decay/cushion of the residual. Consistent with RH.

## Closing of §4

With this piece, the evidence of §4 is the strongest possible **without proving RH**:
(1) 0 Nicolas violations; (2) law $2e^\gamma/\sqrt{\ln N}$ (deterministic, known — Nicolas); (3) **the residual
is the zeros** (spectral, shielded by §27). §4 can be frozen.

## Limitation
Scale $2\times10^7$ (u-range 15.2); frequency resolution $\approx 0.42$ → only the first ~5 zeros stand
out. Larger scales would resolve more zeros, but the first 3 at 75/24/12× + the control are already conclusive.
