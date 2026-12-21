---
id: AUD-ZETA23
tipo_documento: avaliacao.auditoria
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: OP-022
fonte_avaliada: research/evidencias/externas/ZETA23-anthropic-dois-tercos-linha-critica.md
criado_em: 2026-08-12
atualizado_em: 2026-08-12
---

# AUD-ZETA23 — impact of the external result on the 79 claims of the REGISTRY

*(English translation of `research/evidencias/externas/AUD-ZETA23-impacto-nos-claims.md`. The Portuguese original is the record and the one the validator reads; front matter, ids, file names, claim ids and formulas are unchanged. Search terms are given in their English translation; the original searched the Portuguese corpus by the Portuguese terms.)*

Executed on 2026-08-12 at the owner's request, outside the task flow. It answers `OP-022` and the
specific question: **was the route Weil quadratic form / Sylvester inertia / rank–trace via
von Neumann trace explored in this research?**

## 1. Method

A term search over the whole of `obsidian/` and `research/` (`*.md`), plus directed reading of the
claims adjacent to ζ, RH, GRH and L-functions. Universe: **79 claims**; adjacent by textual
triage: **17** (C-017, C-040, C-042, C-045, C-046, C-072, C-073, C-088, C-090, C-091, C-097,
C-100, C-101, C-105, C-108, C-109, C-111).

## 2. Direct answer: the route was NOT explored

Count of files with an occurrence, across the whole corpus:

| term | files |
|---|--:|
| Sylvester's law of inertia | **0** |
| rank–trace inequality | **0** |
| von Neumann trace inequality | **0** |
| Kreĭn space / Pontryagin index | **0** |
| Weil explicit formula, as a named technique | **≥ 1** — see §7, erratum 1 |
| pair correlation (as a technical term) | **0** |
| positivity / positive definite form (as a proof technique) | **0** |
| quadratic form | 2 — both in another sense (modular quadratic form in prime generation; quadratic form in `(A,B)` in a clique summand) |
| von Neumann | 4 — von Neumann **entropy** (quantum analogy) and von Neumann **architecture** (CPU bottleneck) |

### 2.1 The trap of the name

`Weil` appears in **77 files**, and that does not contradict the above: in all of them, it is the **Weil bound
for character sums** (RH for curves over finite fields / Hasse–Weil / Kloosterman),
used in the work on Paley and cliques and in the sieve sums. A verbatim sample from the corpus: *"the
$k+2$ conditions are quasi-independent by Weil"*, *"we would need sub-Weil bounds for
Kloosterman sums"*.

**In almost all of them it is another theorem by the same author.** But *almost* was not what was written
here: see §7, erratum 1. What remains true, and was rechecked, is the more specific one:
the Weil hermitian form whose positivity on $C_c^\infty(\mathbb R)$ is **equivalent to RH**
— the Weil criterion (1952), with Bombieri (2000) and Yoshida (1992) — does not appear even once,
and `Sylvester`, `rank–trace` and `von Neumann trace` remain at zero.

The same trap in `Montgomery`, present in 67 files: almost all are the *Montgomery
trick* (modular arithmetic in ECC) or Goldston–Montgomery. Montgomery's pair correlation
(1973) appears as **GUE statistic / level repulsion**, never as proof
machinery.

## 3. Impact on the claims: none

**None of the 79 claims changes statement, epistemic state or rigor.** The reason is simple and
worth recording: **no claim of this project asserts anything about the proportion of zeros on the
critical line.** The jump 5/12 → 2/3 neither contradicts nor surpasses anything here.

Directed checks on the three closest candidates:

| claim | verdict | why |
|---|---|---|
| `C-109` (Parseval No-Go) | **intact** | Theorem E gives ≥ 2/3 of the zeros of a primitive Dirichlet L-function on the line; it **does not prove GRH(mod q)**. C-109 is an *if and only if* about the full condition `RH ∧ GRH(mod q)`, and a partial proportion does not establish it. |
| `C-111` (BTT conditional reduction) | **intact** | It depends on CUN and on bounds for $\max_{\chi\neq\chi_0}\|\psi(x,\chi)\|$. The external result is about the location of zeros, not about those bounds. |
| `C-108` (wall R-09, M₂ of $L(E,s)$) | **intact** | Theorem E covers **Dirichlet** L-functions, not elliptic-curve ones. Nothing touches the diagonal variance argument. |

**In the opposite direction — does any result of this project impact the study? No.** No claim
supplies input to the chain BGSTB24 → GS25/GS26 → finite compression, and none contradicts the theorem.

## 4. The contact point I pointed out — CLOSED as void on 2026-08-12

> **This paragraph is superseded. See §7, errata 2 and 3.** Gap 3 does not need PCC:
> Landau/Phragmén already gives, unconditionally, that a zero with $\mathrm{Re}\,\rho=\Theta>1/2$
> forces $\psi(x)-x=\Omega_\pm(x^{\Theta-\varepsilon})$ along a sequence, and a sequence suffices for the intended contradiction. And the route dies before that by circularity
> with `C-109` itself. Kept below as a record of what was thought.

### Original text (superseded)

`obsidian/brain/objetivos/obj_6_riemann_hypothesis/analises/fronteira3_limite_crt.md`, §7,
table "Formal Status", line **"Non-cancellation of zeros"**: marked `⚠️ Empirical ($10^{10}$)`,
with the note that *"the unconditional proof of non-cancellation requires the Montgomery Pair
Correlation Conjecture (PCC)"*.

**A lead to check, and that is all — it is not a conclusion.** The input of the external result is the evaluation
of Montgomery's primes side with a test function of Fourier support $\le 1$, which
`BGSTB24` made **unconditional**. Gap 3 of that document rests on GUE number variance
measured for $L < 1$, which is the same band-limited regime. If the non-cancellation that that
argument needs is expressible in that band, the gap changes from *"requires the PCC"* (an
open conjecture, equivalent to the GUE hypothesis) to *"requires an input that is today unconditional"* — which is a
change of nature, not of degree.

**Three caveats, and each may kill the lead:**

1. the paper **does not prove the PCC** and does not claim to anywhere;
2. the external machinery **counts zeros on the line**; it does not exclude zeros off it, and the argument
   of `fronteira3` is by contradiction from a supposed zero outside — different structures;
3. that document carries a gap of its own earlier than this one, in the same table: *"CRT → coprimes, not
   primes"*, marked `⚠️ Partial bridge`. Counting coprimes is not counting primes, and that defect is
   upstream of Gap 3.

It is not a claim, has no `C-ID`, and the document is analysis, not a result. Recorded as a lead.

## 5. The gap that the audit exposed

The catalog of RH equivalences of this project — `C-045` ("6 RH equivalences validated") and the
Nicolas criterion used in `artigos/10_rh_primorial_obstructions` — **does not contain the Weil
positivity criterion**, which is the equivalence on which the whole external result is
built.

And the contrast of method is worth more than the gap:

- **`C-109` reads an isometry.** It decomposes $V_q$ in the unitary basis of characters and concludes, by
  Parseval, that the norm is invariant — hence no primorial/CRT reorganization reduces it. It is a
  **no-go**: the invariant does not yield.
- **The external result reads a signature.** It takes a form whose global positivity *is* RH,
  restricts it to a finite-dimensional subspace, and measures the **signature deficit** — how many
  $(1,1)$ blocks fit. It extracts a **count** from an object that, whole, would be all-or-nothing.

They are the same gesture — compressing and reading the form — with opposite readings. This project used the
first and never the second.

## 6. Verdict

| question of `OP-022` | answer |
|---|---|
| does any claim change? | **no**, none of the 79 |
| does any claim impact the study? | **no** |
| was the route Weil/Sylvester/von Neumann explored? | **no**, and not even the Weil positivity criterion is cataloged |
| is there something to pursue? | a non-claim lead (§4) and a catalog gap (§5) |

The kill criterion of `OP-022` required pointing to the line of the claim or of the route that changes, and forbade
concluding impact by thematic adjacency. **No claim line was pointed to.** What
survived lies outside the set of claims, and so the answer to `OP-022`, in the part it
asked about, is **no measured impact** — which is a result, not a failure.

---

## 7. Erratum — 2026-08-12, after an independent adversarial review

A second adversarial reading (a subagent on a distinct model, instructed to attack the three
conclusions of this audit) found what follows. Each item was **rechecked by hand** before
entering here; none entered by trust in the reviewer.

### Erratum 1 — the line "explicit formula: 0 files" was FALSE

There exists `obsidian/artigos/07_selberg_duplication/preprint_selberg_duplication.tex`, whose
title is *"Spectral Duplication in the Weil Explicit Formula: The Quadratic Elevation
Operator Ê₂"* and which uses the Weil explicit formula **named and as a technique** (Fourier
pairs, dilation operator on the orbital side). `C-042` is the explicit formula used as
a technique of spectral reconstruction against 100K Odlyzko zeros.

Hence the absolute of §2.1 — *"in all of them, it is the Weil bound for character sums"* — was also
false. **A defect of my method:** I counted occurrences of terms in Portuguese and did not search
the term in English nor inspect `.tex`. A term search measures vocabulary, not idea, and I
presented one as if it were the other.

### Erratum 2 — Gap 3 of `fronteira3` is a false problem, not a gap

Line 252 of that document asserts that the unconditional proof of non-cancellation *"requires
the Montgomery Pair Correlation Conjecture"*. It does not. By Landau/Phragmén, if there exists a zero
with $\mathrm{Re}\,\rho=\Theta>1/2$ then $\psi(x)-x=\Omega_\pm(x^{\Theta-\varepsilon})$, and
that is classical and unconditional. Since the intended upper bound is claimed **for every**
$N$, one sequence suffices. The PCC was never needed there, and the lead I recorded in §4 —
*"the band-limited input is today unconditional, so the gap changes nature"* — chased
a hole that does not exist. Add to that that the unconditional input of `BGSTB24` is an
**integrated** evaluation over $[T,2T]$ and produces no pointwise bound at a given $N$, which is what
that argument would ask for.

### Erratum 3 — the route of `fronteira3` is circular, and the one that refutes it is `C-109`

**This is the most important finding of this erratum, and it is internal to the project.**

Lines 104-107 of `fronteira3_limite_crt.md` invoke Bombieri–Vinogradov *"via
Barban–Davenport–Halberstam"* to assert, **with the primorial modulus FIXED**:

$\sum_{a}\left|\psi(N;P_k\#,a)-\frac{N}{\varphi(P_k\#)}\right|^2 \ll N\,P_k\#\,(\ln N)^B$

BDH is an average over $q\le Q$; for **fixed** $q$ it does not deliver that. What the line assumes is
exactly $V_q$ with $q$ fixed — **the object of `C-109`** — and Corollary 2 of
`theorem1_proof.md` proves that this bound is equivalent to `RH ∧ GRH(mod q)`. The route assumes
what it wants to prove.

A revealing corollary: if the bound of §4 held for every $N$, RH would follow at once by von
Koch, and §§5-7 of that document would be superfluous. That is a symptom that the bound **is**
RH-and-more, not an input to it.

An additional record in the same table: Gap 1, marked `✅ CLOSED` via Siegel–Walfisz, does not
close — SW gives error $O(N e^{-c\sqrt{\ln N}}) = N^{1-o(1)}$, orders of magnitude above the
$\sqrt N(\ln N)^{B/2}$ that §5 needs.

**The project had, since `C-109`, the theorem that kills this route, and nobody put them side by
side.** Forwarded as `OP-024`.

### Erratum 4 — the "isometry vs signature" contrast of §5 does not hold

I keep the diagnosis, but the framing was wrong in three points and the formulation
"the same gesture, opposite readings" is rhetoric:

1. **it is not the same gesture.** Plancherel is a **complete** unitary change of basis: nothing is
   discarded. The paper's is a **restriction** to a finite-dimensional subspace, and the whole method
   lives in what survives the restriction (monotonicity of inertia under pull-back). In
   `C-109` there is no compression at all;
2. **the roles are swapped.** In `C-109` the zeros are in the **vector** and the form is the standard inner
   product; in the paper the zeros are in the **form** and the vectors are chosen test
   functions;
3. **"the invariant does not yield vs the signature yields" is wrong.** Inertia is also invariant — it is
   literally Sylvester's law.

And the real obstacle to reading a signature in $V_q$ **is not unitarity**: it is the squared
modulus. $|\psi(x,\chi)|^2$ destroys the sign before any choice of basis.

**The correct formulation**, and it is the paper's own (§1.4): there is a side (P), of **magnitude**,
classical and already unconditional, and a side (Z), of **sign/inertia**, which is the new ingredient.
$V_q$ is an object entirely of side (P). That is why `C-109` and the paper's method are
**orthogonal**, not opposed — and why `C-109` is **not** a no-go for the bridge: it
restricts statements of magnitude, and never had sign data to restrict.

### Erratum 5 — "never used the signature reading" was too broad

In the domain of ζ and L, it remains true. **Outside it, no:** the cliques lab uses the
**Hoffman bound**, which is literally reading the most negative eigenvalue of an indefinite form
to bound a count, and `LOG_DE_PESQUISA.md` §17 proves an *"(Impossibility) Theorem"*
— no distribution of eigenvalues in the Hoffman window certifies $\omega\le 4$ for
$V=42$ — which is the **structural twin** of Remark 1.1 of the paper (the 0.68185 ceiling of the
certificate itself). The project proved the combinatorial analogue of a result of the same kind.

Also not cataloged: `P-005`/`C-101` writes *"the spectral signature is $(-1)^{|S|}$"* and
proves exact identities of trace and energy — the pair $(\mathrm{tr}, \mathrm{tr}^2)$ that
carries the certificate of the paper.

### Erratum 6 — "Step A" of the RH synthesis is invalid as it stands

`sintese_caminho_rh_2026.md` §3 Step A: the reflection operator $R|k\rangle=|P\#-k\rangle$
has $R^2=I$, hence spectrum $\{\pm 1\}$. The following sentence — that the sieve frequencies
correspond to those eigenvalues, *"hence $\gamma$ is real"* — is a **non sequitur**: no map
between that spectrum and the zeros of ζ is ever defined. It is not a claim and has no `C-ID`;
recorded so that it does not become one.

## 8. What the erratum does NOT change

The verdict of `OP-022` stands: **none of the 79 claims changes**, and `C-109`, `C-111` and `C-108`
remain intact. The adversarial review confirmed the three and **reinforced** `C-108`: Remark
7.2(ii) of the paper shows that, for an individual GL(2) L-function, the method gives $c=6/13<1/2$
— that is, nothing. The paper declares in §1.5 that it has no relation to RH in either direction.

And the answer to the question that originated everything remains **no**: the route Weil form +
Sylvester inertia + rank–trace was never applied to ζ or L in this project, and the Weil
positivity criterion remains outside the catalog of equivalences.
