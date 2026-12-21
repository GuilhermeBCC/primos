# Closing Document — The Primorial Route to the Riemann Hypothesis

*(English translation of `artigos/10_rh_primorial_obstructions/README.md`. Claim ids, file paths and formulas are unchanged. The text inside the `<details>` block is the original skeleton, preserved as history and outdated after the closing.)*

> ## 🔴 NOT A PAPER. DO NOT SUBMIT.
>
> **Status:** 📕 **LINE CLOSED** (2026-07-20, Guilherme's decision).
> **Type:** **internal** closing document. It is not a submission; it has no LaTeX version; it will not have one.
> **Author:** Guilherme Farias Lima.
>
> **Why:** the literature sweep ([`literatura_17.md`](literatura_17.md)) showed that the anchor theorem
> of this line — the Parseval no-go — **is already known**. The object is the **Hooley variance**; Fiorilli–Martin
> (arXiv 2008.05837) state the same identity as *"Parseval's identity"* and use "bound ⟹ GRH" as a routine
> step, for a fixed modulus. And their Theorem 1.2 is **stronger** than ours, unconditionally.
> Without a theorem of our own, there is no research paper. Closing is the honest reading.
>
> **What this document becomes:** the record of *why* the primorial/CRT route was abandoned,
> with the verifications we made. It serves so the path is not repeated — and to give context to whoever
> meets these ideas again in the brain.

## What survived the closing

Not everything died with the line. These remain valid, **as claims in the REGISTRY**:

| claim | what it is | holds because |
|---|---|---|
| **C-108** | verified $M_2$-EC wall (obstruction) | own verification; **not located in the literature** — the most original piece |
| **C-109** | Parseval no-go | correct proof + numerical validation of our own; **no** claim of novelty |
| **C-110** | Strong CUN refuted | own red team, clean refutation (24×→3892×) |
| **C-111** | conditional reduction $x^{2/3}$ | correct conditional theorem, with honest scope |
| **C-041/C-042** + exp01–05 | Nicolas up to $\ln N=2\times10^7$; spectral test of the residual | computational verification at scale |

The **spectral test** (`exp03`) and the **decomposition of coefficient 2** (`exp05`) remain the best
technical artifacts produced here — both honestly labeled as *verification of the explicit formula*,
not as new results.

## If it is ever reopened

The only thread with a chance of becoming something is **C-108**: an $M_2$ estimator for $L(E,s)$ that **subtracts the diagonal**
$\sum a_p^2/p$ and measures only the off-diagonal term. Before investing, check whether the wall is already described in the
Sato-Tate/moments literature — it was not checked.

---

<details>
<summary><b>Original content of the skeleton (preserved for historical reference — not updated after the closing)</b></summary>

## Working title *(obsolete)*

*"Structural Limits of a Primorial Approach to the Riemann Hypothesis: A No-Go Theorem, an Obstruction Map,
and Honest Computational Evidence."*

## Abstract (draft)

Reformulations of RH via the primorial wheel / Chinese Remainder Theorem are attractive because the exact decorrelation
of the CRT suggests control over the variance of $\psi(x)$. We show that this promise has a **structural limit**:
for a fixed (primorial) modulus $q$, the variance of $\psi$ over the reduced classes satisfies a Parseval
identity that decomposes it into $|\psi(x)-x|^2$ **plus** character sums — so that controlling it is *equivalent*
to RH $\wedge$ GRH(mod $q$), **strictly stronger** than RH. Since the change of basis residues↔characters is
unitary, no primorial reorganization can reduce the total variance (Theorem 1, "no-go"). We then catalog
the bridges that inherit this obstruction — the $M_2$ thermometer for $L(E,s)$ (which measures trivial variance $O(X/\ln X)$,
not the zeros) and the Tensorial Bridge BTT (which lives entirely in the non-principal sector and never touches $\psi(x)-x$) — and
present the computational evidence that the route **actually** delivers: verification of the equivalences of Nicolas,
Robin, Li and of the explicit formula at scales of $10^9$–$10^{11}$. We conclude by separating what the primorial sieve
**can** do (quantitative evidence, conditional framework) from what it **cannot** (close the circularity gap).

---

## Structure (sections)

### 1. Introduction: the primorial promise and the circularity gap
- The appeal: the CRT decorrelates exactly (OFF_k=0, C-002); it seems to control the variance of $\psi$.
- The circularity gap (O-06): the Rigidity Lemma assumes $\Delta\psi\le O(X^{1/2}\ln^2X)$ — which **is** RH.
- Thesis of the paper: the gap is not contingent; there is an obstruction theorem behind it.

### 2. ~~Anchor theorem~~ → **Preliminaries: the known obstruction**  *(**C-109**)*

> 🚨 **DOWNGRADED on 2026-07-20 by the literature sweep** ([`literatura_17.md`](literatura_17.md)).
> The object is the **Hooley variance**; the identity is stated as *"Parseval's identity"* and the
> consequence "bound ⟹ GRH" is a **routine step of §2 of Fiorilli–Martin** (arXiv 2008.05837), who
> observe that it works well for a fixed modulus. **It is not our contribution.** §2 becomes a preliminary
> with full attribution (Hooley; BDH; Fiorilli–Martin; Keating–Rudnick), and the **heart of the paper
> becomes §3** (obstruction map, anchored in C-108). See §6 of `literatura_17.md` for the
> two editorial options — including that of **not submitting as a research paper**.

> ✅ **Complete proof written: [`theorem1_proof.md`](theorem1_proof.md)** (R4) — statement, proof, Corollaries 1–3,
> numerical validation and an originality paragraph. The summary below is that of the blueprint.

**Theorem 1 (No-Go of the primorial variance).** Let $q$ be fixed and
$V_q(x)=\sum_{a\bmod q}^{*}\big|\psi(x;q,a)-\tfrac{x}{\varphi(q)}\big|^2$. Then, by orthogonality of characters,
the **exact** identity holds
$$V_q(x)=\frac{\big(\Delta(x)-\delta_q(x)\big)^2}{\varphi(q)}+\frac{1}{\varphi(q)}\sum_{\chi\neq\chi_0}|\psi(x,\chi)|^2,
\qquad \Delta(x)=\psi(x)-x,\quad \delta_q(x)=\!\!\sum_{p\mid q,\ p^m\le x}\!\!\log p=O_q(\log x).$$
> ⚠️ **Correction to the blueprint** (made when writing the proof): the earlier version was
> $\tfrac{1}{\varphi(q)}|\Delta|^2+\dots+O_q(\log^2x)$. That is **imprecise** — the cross term
> $2\Delta\delta_q/\varphi(q)$ is only $O(\log^2 x)$ if $\Delta$ is already small (which is what one wants to prove).
> With $(\Delta-\delta_q)^2$ the identity is exact and **has no error term**. Use this form in the paper.

Hence $V_q(x)\ll x(\log x)^B$ (for fixed $q$) $\iff$ **RH $\wedge$ GRH(mod $q$)** — strictly stronger than RH.
The change of basis residues↔characters is **unitary**; no primorial reorganization can reduce the total
variance (Parseval preserves the $L^2$ norm). In particular, $\sigma_{\text{eff}}(\text{PRIM})=\sigma_{\text{eff}}(\text{GEN})$
(observed empirically) is **forced**.

- **Corollary:** the route "control $V_q$ of a fixed primorial → RH via von Koch" **contains** RH; it does not reach it.
- **Quantitative** (`experiments/exp04_parseval_identity.js`, $x=10^6$): the fraction of $V_q$ in the $\chi_0$ term — the
  only one that sees RH — **collapses** with the primorial: **6.98%** ($q=30$) → **0.325%** ($210$) → **0.016%** ($2310$).
  Almost all the variance lives in the non-principal characters: controlling $V_q$ is controlling $\varphi(q)-1$ $L$-functions.
  It is GRH in disguise, with RH as a residue of negligible measure.
- **Originality (§17):** the identity and the BDH are **classical** (Davenport; Barban–Davenport–Halberstam).
  The contribution is *applying* them to diagnose the primorial conjecture — declare this explicitly.
- Basis in the brain: derivation in `labs/arquitetura_cientifica_2026` (§O-06) and `pesquisas/ponte_mat_cs/`.

### 3. Obstruction map: the bridges that inherit the wall

**3.1. The $M_2$ thermometer does not transfer from $\zeta$ to $L(E,s)$** *(**C-108** — verified obstruction, not evidence)*
- Estimator: $S(X)=\sum_{p\le X}a_p/\sqrt p$, detrend, exponent $\theta$ (R-09/R-10 retracted).
- **Verified mechanism (2026-07-17):** $\mathrm{Var}(S)$ is dominated by the diagonal $\sum a_p^2/p\sim X/\ln X$
  (Sato-Tate; measured ratio $\approx1.09$, order-invariant). Hence $\theta\to 0.5^-$ ($\approx0.44$) **with or without GRH**.
- ⛔ **It does NOT enter as evidence for GRH.** It enters as an obstruction: the critical line at $\mathrm{Re}(s)=1$ and the absence
  of an exact subtractable drift prevent isolating the signal. (Ref.: `labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md`.)
- *Subproduct that survives:* the sextuple 60× engine (C-107) — a footnote, not a result of the paper.

**3.2. The Tensorial Bridge (BTT) is a conditional reduction, not a non-circular path** *(**C-110**, **C-111**)*
- $\mathrm{Var}_a$ is centered at $\psi(x)/\varphi(q)$ → **removes the principal character by construction** → the bridge lives
  in $\chi\neq\chi_0$ and **never touches $\Delta(x)=\psi(x)-x$** (coherent with Theorem 1).
- Honest scope: statement with the correct factor $\sqrt{\varphi(q)}$; CUN **in-regime only up to $k\le 5$**; conditional
  bound $x^{2/3}$ in the regime $q\le x^{1/3}$; **Strong CUN refuted**; **Tensorial Cancellation refuted
  pointwise** (ratio up to 62×) — ⛔ not "promising".

### 4. What the primorial sieve DELIVERS: computational evidence  *(the positive side, honest)*

Verifications **consistent with** RH (not proofs — RH is about infinitely many zeros):

| Equivalence | Scale | Result | Claim |
|---|:---:|---|:---:|
| Nicolas ($N_k/\varphi(N_k)>e^\gamma\ln\ln N_k$) | $10^9$ (50.8M primes) | 0 violations + **margin curve** (OP-022) | C-041 |
| Robin ($\sigma(n)<e^\gamma n\ln\ln n$, $n>5040$) | $10^8$ | 0 violations (26 exceptions $\le5040$ predicted) | C-045 |
| $\theta_{M_2}(\psi-x)$ | $10^6$–$10^{11}$ | $\approx0.503$ (5 decades) | C-040 |
| Explicit formula (100K zeros) | $10^6$ | error 0.003 | C-042 |
| Li ($\lambda_n>0$), Re=0.5 vs 0.6 | 100K zeros | Re=0.5 wins 1286× | C-045 |

- **Star of the section — GENERATED + VALIDATED (OP-022, `experiments/nicolas_margin.js`):** the Nicolas margin
  $X_n = N_k/\varphi(N_k) - e^\gamma\ln\theta(p_k)$ is **> 0 on all 1.27M primorials** up to $\ln N=2\times10^7$
  (0 violations). We measured the **full law** (not only the exponent): $X_n \approx \dfrac{2e^\gamma}{\sqrt{\ln N_k}}$ —
  the normalized constant $X_n\sqrt{\ln N}/e^\gamma \to 2.0005$ (0.025% at the endpoint), which reconciles the exponent
  ½ with the local slopes of ~0.508 (coefficient still decaying).
  - ⚠️ **It is not a novelty (§17):** $X_n$ is the **classical Nicolas** margin sequence (Nicolas 1983; arXiv 1012.3613).
    The law $\sim c/\sqrt{\ln N}$ is largely **deterministic** (Mertens bookkeeping + $\theta(x)-x$); the
    coefficient $2$ probably comes from there — **cite Nicolas before claiming**. Our contribution: the
    **computational verification at scale** ($10^7$) and the use as a **2nd thermometer of ½ independent of $M_2$**.
  - **RH content (what shields the star):** it is NOT the exponent/law (deterministic), but **(i)** the 0 violations
    and **(ii)** the **residual** $X_n - 2e^\gamma/\sqrt{\ln N}$ remaining **bounded** — a zero at $\sigma>1/2$ would make
    the term $(\ln N)^{\sigma-1}$ eventually dominate the cushion $2e^\gamma(\ln N)^{-1/2}$. Detail + validation:
    `experiments/nicolas_margin_resultado.md`.

- **Spectral test of the residual — GENERATED AND SHIELDED (`experiments/exp03_spectral_residual.js`):** the power
  spectrum of the residual (in $u=\ln x$) has **peaks exactly at the zeros of ζ**: γ₁ (75×), γ₂ (24×), γ₃ (12×), with
  the **two largest peaks of the whole spectrum** at γ₁ (Δ=0.02) and γ₂ (Δ=0.03) and amplitude decaying $\sim1/\gamma$
  (explicit formula). **Control §27 (shuffling) collapses the peaks** (75→2.1, 24→0.3, 12→2.8) → real signal,
  not a detrend artifact. **The margin's residual IS the zeros** — the thermometer becomes a **spectral** test and connects
  §4 to C-042. Framing (§17): verification of the explicit formula (Riemann–von Mangoldt) on a new object, not a theorem.
  Detail: `experiments/exp03_spectral_resultado.md`. **→ §4 ready to freeze.**

### 5. Discussion: what it can and cannot do
- **Can:** conditional framework (RH ⟺ von Koch ⟺ $s_c=2$), quantitative evidence, a citable obstruction theorem.
- **Cannot:** close the circularity gap — Theorem 1 shows that the $L^2$ route over residues is $\ge$ RH.
  Higher moments remain $\ge$ GRH; the only unconditional respite (BDH) is an average over $q$, which does not feed von Koch.
- **Honesty of method:** the very cycle that produced this paper includes refutations with a pre-registered
  kill criterion (M₂-EC/R-09, pointwise Tensorial, extrapolation P-007) — a negative result is the material, not the refuse.

### 6. Conclusion
The primorial structure is **necessary but not sufficient** for RH: it reorganizes the variance (unitarily),
it does not create it. The value is in the clean diagnosis of the limit and in the evidence — not in a proof.

---

## Editorial cuts (what does NOT go in) — decided by Guilherme

- ❌ The $\theta=0.41$–$0.44$ of M₂-EC as evidence of GRH (only as an obstruction).
- ❌ Tensorial Cancellation as "promising" (enters as refuted pointwise).
- ❌ Language of "proof" / "solved" — it is a conditional framework + obstruction.

## Sources in the brain (tracing)

> **Rule (Guilherme, 2026-07-20): the paper cites only CLAIMS of the REGISTRY** — never proposals.
> All the raw material of this paper was enacted on 20 Jul; the proposal queue is zeroed.

| section | claims that support it |
|---|---|
| §2 — Theorem 1 (Parseval no-go) | **C-109** (R4, proof in `theorem1_proof.md`) |
| §3.1 — M₂-EC obstruction | **C-108** (verified R-09 wall); R-09/R-10 (retractions, §3) |
| §3.2 — BTT as a conditional reduction | **C-111** (conditional bound, corrected statement) + **C-110** (Strong CUN refuted) |
| §4 — computational evidence | **C-040**–**C-045** (F-05); Nicolas curve = OP-022 (ROADMAP) |
| footnote — sextuple engine | **C-107** |

Provenance (historical, **not citable in the paper**): P-009 and P-014 → `propostas_arquivadas/`, each with its
closing block pointing to the claims they generated.

## Pending items before submitting (do not block the skeleton)
1. ✅ **Done** — Nicolas margin curve (OP-022) + full law + **spectral test** of the residual (§4 frozen).
2. ✅ **Done** — complete proof of Theorem 1: [`theorem1_proof.md`](theorem1_proof.md) (Cor. 1–3, validated
   numerically on 3 primorials; corrected the form of the statement — see ⚠️ in §2).
3. ⏳ Convert to LaTeX in the mold of papers 01–09 — **BLOCKED** until the editorial decision below.
4. ✅ **Done** — literature sweep: [`literatura_17.md`](literatura_17.md). **Negative result for §2:**
   the theorem is known (Fiorilli–Martin). 🔴 **Pending decision by Guilherme:** (a) reframe as a report on a
   negative program with §3/C-108 at the center, or (b) do not submit and keep as an internal closing
   document of the line. **Do not convert to LaTeX before that.**

</details>
