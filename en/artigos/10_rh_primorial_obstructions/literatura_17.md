# §17 — Literature Sweep (2026-07-20)

*(English translation of `artigos/10_rh_primorial_obstructions/literatura_17.md`. Formulas, arXiv ids and file names unchanged.)*

> **Short verdict:** Theorem 1 and Corollary 2 **are already in the literature** — and not as vague folklore, but
> as an explicit step of a 2022 paper on exactly this object. §2 **cannot** be presented
> as a contribution. The paper remains viable, but the axis has to change. Details below.

---

## 1. The object has a name: Hooley variance

Our $V_q(x)$ is a classical and active object. Fiorilli–Martin, *Disproving Hooley's Conjecture* (arXiv 2008.05837,
eq. 1), define **exactly** our quantity:

$$V_\Lambda(x;q):=\sum_{\substack{a\bmod q\\(a,q)=1}}\Big|\sum_{\substack{n\le x\\ n\equiv a\,(q)}}\Lambda(n)-\frac{1}{\varphi(q)}\sum_{\substack{n\le x\\(n,q)=1}}\Lambda(n)\Big|^2$$

(the only difference from ours is the **centering**: they center on the true mean $\psi(x,\chi_0)/\varphi(q)$,
we on $x/\varphi(q)$ — which is why in their version the $\chi_0$ term simply **does not appear**.)

**Associated literature we were not citing:**

| reference | content |
|---|---|
| Barban; Davenport–Halberstam | origin of the study of the variance |
| Hooley (series of 19 papers + 2 surveys) | **Hooley's Conjecture**: $G(x;q)\ll x\log q$ for $q\to\infty$, $x\ge q$ |
| Keating–Rudnick | Hooley's conjecture **proved** over function fields (via Katz) |
| Fiorilli (arXiv 1301.5663) | distribution of $e^{-y}V_\Lambda(e^y;q)$ under GRH + linear independence |
| **Fiorilli–Martin (2008.05837)** | **refute** Hooley's conjecture: $G(x;q)$ reaches $x(\log q+\log_3 x)^2/4$ |
| Littlewood; Davidoff | oscillation $\psi(x,\chi)=\Omega_\pm(x^{1/2}\log_3 x)$ — the engine of the refutations |
| Selberg; Goldston–Montgomery | analogue in short intervals |

## 2. ⚠️ Corollary 2 is a published step, not a contribution

Fiorilli–Martin, §1 (description of the methods), write that the first step of the paper is to show that
**"the upper bound (4) (in certain ranges) implies GRH"** — and the argument is *ours*: if $L(s,\chi)$ has a
zero off the critical line, $|\theta(x,\chi)|$ becomes large by Landau, and then **the Parseval identity is applied**.
They explicitly observe that this "works well for fixed moduli $q$".

And the identity they use (p. 2) is **literally ours**:
$$V_\Lambda(x;q)=\frac{1}{\varphi(q)}\sum_{\chi\ne\chi_0}|\psi(x,\chi)|^2$$
called by them, without ceremony, *"Parseval's identity"* — a routine tool.

**Consequence for the paper:**

| piece of ours | real status |
|---|---|
| Identity ($\star$) | ❌ **classical** — Fiorilli–Martin eq. (13); Davenport ch. 27–28 |
| Cor. 1 (bound ⟹ RH) | ❌ **known** (immediate by Cauchy–Schwarz + von Koch) |
| Cor. 2 (bound ⟺ RH ∧ GRH) | ❌ **published** — it is §2 of Fiorilli–Martin (direction ⟹ GRH) |
| Cor. 3 (unitarity ⟹ no primorial reorganization helps) | ⚠️ **probably folklore** — it is an immediate consequence of the identity being an isometry. No evidence that anyone wrote it *in this form*, but nobody would: it is obvious to whoever knows the identity |
| Table of the $\chi_0$ collapse (6.98%→0.016%) | ⚠️ **diagnostic/pedagogical** observation of ours; not a theorem |

## 3. Results in the literature that are STRONGER than ours

Worth citing, and they weaken any claim of novelty for §2:

- **Fiorilli–Martin, Theorem 1.2:** for **every fixed modulus** $q\ge3$,
  $$G(x;q)=\Omega\big(x(\log\log\log x)^2\big),$$
  and $\Re(\theta(x,\chi))=\Omega_-(x^{1/2}\log_3 x)$ for every fixed $\chi\ne\chi_0$. That is: it is already known
  **unconditionally** that the fixed-modulus variance oscillates above $x$ — our analysis does not come close to that.
- **Theorem 1.1:** Hooley's conjecture is false for $q\asymp\log\log x$.
- **Remark 1.4:** under GRH analogous oscillations hold for *all* moduli.

## 4. §4 (Nicolas) — checking the pending item on coefficient 2

Earlier pending item: *"check the closed formula and coefficient 2 in arXiv 1012.3613 before claiming novelty"*.

**I read the whole paper (Choie–Planat–Solé, *On Nicolas criterion for the RH*).** Result:

- ❌ **The law $2e^\gamma/\sqrt{\ln N}$ is NOT there.** Their object is the **ratio**
  $u_n=\frac{N_n}{\varphi(N_n)\log_2 N_n}$, with $\lim u_n=e^\gamma$ (Prop. 1) — not the **difference** we measured.
- The paper is about **monotonicity**: Prop. 2 (if $u_n$ decreasing ⟹ Nicolas holds), Prop. 4 ($u_n>u_{n+1}$
  is violated infinitely often, conditional on Cramér, via Littlewood oscillation), Prop. 5 ($u_n<u_{n+1}$
  violated infinitely often, unconditional). **Their conclusion: $u_n$ is not monotone.**
- ⚠️ **This is directly relevant to our §4:** the non-monotonicity of the margin is **expected and
  published**, and comes from Littlewood oscillation — the same mechanism our spectral test sees.
  Our minimum/envelope curve is legitimate precisely because the sequence is **not** monotone.

### Where coefficient 2 comes from — verified numerically (`exp05_coef2_decomposicao.js`)

The hypothesis raised in the validation (1 from the $\theta$ side + 1 from the Mertens side) **checks out**. Decomposing
$\text{margin}=A+B$ with $A=\prod\frac{p}{p-1}-e^\gamma\ln x$ (Mertens) and $B=e^\gamma(\ln x-\ln\theta(x))$ ($\theta$):

| $x$ | $A\sqrt x/e^\gamma$ | $B\sqrt x/e^\gamma$ | **sum** |
|---:|---:|---:|---:|
| $10^4$ | 1.157 | 1.023 | 2.180 |
| $10^5$ | 1.135 | 0.969 | 2.104 |
| $10^6$ | 0.549 | 1.506 | 2.055 |
| $5\times10^6$ | 1.367 | 0.637 | **2.004** |
| $10^7$ | 0.487 | 1.526 | **2.013** |
| $1.9\times10^7$ | 1.112 | 0.888 | **1.9997** |

**The sum converges cleanly to 2; the individual terms oscillate ±0.5 around 1, anticorrelated.**
Interpretation: each term carries the fluctuations of the primes (the zeros), which **cancel almost entirely in the
sum** — what is left is the deterministic law $2e^\gamma/\sqrt{\ln N}$. The residue of that imperfect cancellation is
exactly what the spectral test detects. The "2" is, therefore, **deterministic bookkeeping**
(Mertens + $\psi-\theta\approx\sqrt x$): **do not claim it**.

## 5. What is left as contribution — and the axis the paper needs

**No theorem is left.** What is left is honest, but of another nature:

1. **An obstruction map applied to a concrete program** — the value is documenting *why this specific line of
   research* (primorial/CRT) runs into known walls, with the computational verifications done.
2. **C-108 ($M_2$-EC wall)** — this remains an own, non-trivial verification; it is the most original piece.
3. **Computational verification at scale** — Nicolas up to $\ln N=2\times10^7$; the spectral test of the residual.
4. **The table of the $\chi_0$ collapse** — good didactic material to explain *why* the route is GRH in disguise.

**Editorial recommendation:** downgrade §2 from "anchor theorem" to **"§2. Preliminaries: the known obstruction"**,
with full attribution to Hooley / Fiorilli–Martin / BDH, and promote §3 (obstruction map, with C-108) to the
heart of the paper. The genre stops being "new no-go theorem" and becomes a **report on a negative program** — which was,
incidentally, the original intent of O-06 (negative result). A still more honest alternative: **do not submit as a
research paper**, and keep it as an internal closing document of the line.

## 6. Sources

- [Fiorilli & Martin, *Disproving Hooley's Conjecture*](https://arxiv.org/abs/2008.05837) — def. (1), Parseval identity (p. 2), Theorems 1.1–1.5.
- [Fiorilli, *The distribution of the variance of primes in APs*](https://arxiv.org/abs/1301.5663)
- [*Disproving a weaker form of Hooley's conjecture*](https://arxiv.org/abs/2407.01045)
- [Choie, Planat & Solé, *On Nicolas criterion for the RH*](https://arxiv.org/abs/1012.3613)
- Nicolas, *Petites valeurs de la fonction d'Euler*, J. Number Theory 17 (1983) 375–388.
- Davenport, *Multiplicative Number Theory*, ch. 27–28.
