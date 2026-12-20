---
id: research.objetivos.v1
tipo_documento: investigacao.objetivo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-10-12
atualizado_em: 2026-12-08
---

# Research objectives

*(English translation of `research/objetivos/OBJETIVOS.md`. The Portuguese original is the live surface: the block between the markers belongs exclusively to Guilherme, and this translation is a reading aid, not a second source. Markers, ids and paths are kept as in the original. Relative links such as `codigo/...` point to files that, as the text itself says, are not in the repository.)*

> Live surface of the text of the objectives (`research/governanca/FONTES-E-ESCRITA.md` section 9). The block between the markers is of
> Guilherme's exclusive authorship: only he alters text and status. Agents only add dated notes under `## Notas datadas`.
> Revised on 2026-12-08 by the owner's instruction (see `OBJETIVOS.log.md`). Initialized as a verbatim copy of lines 46 to 84 of `fontes-t225/git/brain-README.md` (sha256 of the file 1d12a42a41eb014a5706b4af8bdc5860a7d9954def3cc4e75c6debfce079b139).

<!-- inicio-texto-do-dono -->
## Current State of the Research Objectives

Below, the synthesized results of each of the 13 research and modeling objectives. Objectives 1 to 6 come from the legacy README and **the original text is preserved**, with a **Revision of 2026-12-08** added to each; 7 is the owner's (2026-10-27) and had its status declared; objectives 8 to 13 gather what the project has actually done since August 2026 (labs, claims and formal verification). Revision made by the agent, by direct instruction of the owner in chat on 2026-12-08, based on the labs and dossiers cited; the owner vetoes or reverts any line. The reason and the pin are in `OBJETIVOS.log.md`.

### Objective 1: Deterministic Generation of Primes
**Status: ✅ ACHIEVED**
Construction of very-high-performance sieves using the algebraic structure of the Primorial Wheel.
* **Results:** Architectures such as `SpokeBitElevationFracV3` compete with the state of the art (`primesieve`), surpassing the gold reference at massive scales (such as 2T and 5T) by mitigating cache latency. The Cayley fusion algorithm reaches $0.71\times$ of *primesieve*'s time in the best-of-5 domain.
* **Code proof:** [SpokeBitElevationFracV3.c](codigo/spokebit/SpokeBitElevationFracV3.c) | [v11_fusion_cayley.c](codigo/cayley/v11_fusion_cayley.c)

**Revision of 2026-12-08** (written by the agent on the owner's instruction; the owner vetoes or reverts whenever wanted): the numbers above (`0.71×` of *primesieve*, `2T` and `5T`) come from the legacy README (`fontes-t225/git/brain-README.md`) and **were not regenerated in this revision**; under `AGENTS.md` §2.4 they stay unverified until there is a script, command and output. The code files cited in "Code proof" **are not in the repository** (`git ls-files | grep -E "SpokeBitElevationFracV3|v11_fusion_cayley"` over 30325 tracked files: zero lines; positive control: `git ls-files | grep -c -E "research/ferramentas/validar\.js"` gives 14), and the relative paths above do not resolve. No lab open for this objective; the engine measured against the frontier (`primesieve`, in `vendor/primesieve/`) is instrument, not progress (§2.13).

### Objective 2: O(1) Primality Verification
**Status: ✅ ACHIEVED (With Memory Limits)**
Computational modeling of static formulations. Determines whether a number is prime via O(1) tables anchored in the Chinese Remainder Theorem.
* **Results and limitations:** The engine reaches microscopic latency (`1.7 ns`), with a 247× speedup over Miller-Rabin. **However**, the approach is strictly memory-bound: precomputing the bitmap requires exponential space relative to the density of the primorial wheel used. It is perfect for ultra-dense research segments, but impractical as a universal primality test for integers of arbitrary cryptographic size.
* **Code proof:** [crt_primality_extensive.c](codigo/crt_primality_extensive.c)

**Revision of 2026-12-08** (written by the agent on the owner's instruction; the owner vetoes or reverts whenever wanted): the `1.7 ns` and the `247×` over Miller-Rabin come from the same legacy README and **were not regenerated**; the file `crt_primality_extensive.c` is not in the repository (same `git ls-files` sweep as objective 1: zero lines). The article `artigos/01_primality_verification/` is a draft (`artigos/INDEX.md`). No lab open.

### Objective 3: Hybrid Factoring of Semiprimes
**Status: ✅ ACHIEVED (Effective on Specific Keys)**
Factoring via Fermat's Geometric Method ($N = A^2 - B^2$) restricted to Cayley inversion groups.
* **Results and limitations:** The restrictive topology of the primorial matrix annihilates **~98%** of the search space in vulnerable matrices. *Torus* engines annihilated weak 39-digit RSA keys in milliseconds. **However**, the attack relies heavily on the topological neighborhood of the square root. For properly generated modern keys (where P and Q inhabit distant and chaotic domains), the reduction to sub-exponential is not enough to break 2048-bit keys without hyper-massive clusters.
* **Code proof:** [fatorador_crt_omp.c](codigo/fatorador_crt_omp.c) | [v32_rsa_cuda.cu](codigo/v32_rsa_cuda.cu)

**Revision of 2026-12-08** (written by the agent on the owner's instruction; the owner vetoes or reverts whenever wanted): the `~98%` and the "39 digits in milliseconds" come from the legacy README and **were not regenerated**; `fatorador_crt_omp.c` and `v32_rsa_cuda.cu` are not in the repository. Everything the text itself says as a limit remains valid and is what holds: the reduction holds for weak keys, and does not break a 2048-bit key. No lab open.

### Objective 4: Topology Applied to the ECDLP (Bitcoin Puzzle)
**Status: 🟡 EXPANDING (Scalable Bottleneck at 135 bits)**
Acceleration of collision on secp256k1 curves using primorial tensor hyperplanes.
* **Results and limitations:** We completed real breaks of Puzzles 45 (7s) and 66 (4 min). **The reality about 135 bits:** The V56 Kangaroo engine is in technical validation and manages to reach more than 20 million jumps/s. However, the 135-bit scale is computationally colossal. A single RTX 3050 GPU is not statistically viable for finding the key without the orchestration of a massive distributed *grid/cluster*. What we have is a deterministic *blueprint*, but it requires exponential hardware.
* **Code proof:** [v45_kangaroo_ultimate_135.cu](codigo/v45_kangaroo_ultimate_135.cu) | [v47_algebraic_elevation.cu](codigo/v47_algebraic_elevation.cu)

**Revision of 2026-12-08** (written by the agent on the owner's instruction; the owner vetoes or reverts whenever wanted): two routes to reduce the ECDLP by primorial structure were **measured and closed** in the closed labs, and this objective does not support them. `research/labs/caminho-b`: the bias of `f(X,Y) mod W` on the orbits `m·Q` is structural to the curve `y² = x³ + 7` and does not depend on the key `k` (it replicates with correlation ≥ 0.995 across 8 keys). `research/labs/ecdlp-orbit-investigation`: the telescoping sum has no known closed form because the PRODUCT → SUM passage requires the logarithm in `F_p`, which is the DLP itself (Barrier 7). The article `artigos/03_primorial_cryptanalysis/` claims sub-exponential reduction and **is not validated** (draft, `artigos/INDEX.md`). What remains is engineering: the dossier `artigos/puzzle135_dossie/dossie_puzzle135.tex` declares the engine's combined gain as `√3 × √2 ≈ 2.45×`, that is, a **constant factor** and not a change of complexity class. No `delta alvo` (§2.13) was named for this objective.

### Objective 5: Thermodynamic Theory and Entropy of Primes
**Status: 🟢 MATURE (Empirical Model, Not Causal)**
Formalization of thermodynamic analogues applied to the sequential distribution of prime numbers.
* **Results and limitations:** We verified the harmonic decrease of Shannon Entropy and mapped a behavior that mimics the cooling of gases (Julia-Spector's Primon Gas) combined with the Bekenstein Law. **However**, this model is strictly heuristic-physical. It describes the *analytic behavior* with extreme precision, but does not constitute a strict arithmetic or topological derivation for the mechanical formation of primes.
* **Theoretical documentation:** `objetivos/obj_5_fisica_termodinamica/`

**Revision of 2026-12-08** (written by the agent on the owner's instruction; the owner vetoes or reverts whenever wanted): no lab open; the objective is a description of behavior and remains as the text says (heuristic model, not derivation). The `α ↔ X` analogy of the lab `unificacao-fine-structure-alpha` is **not** an object of research: the lab itself declares it a formal analogy without a kill criterion; what it measures is the spectral signature of the sieve error (Objective 10).

### Objective 6: Riemann Hypothesis (RH) — Primorial Dilation Framework
**Status: 🟢 MAIN FOCUS (Conditional Theorem)**
Geometric-bridge model addressing the error bound of the analytic grouping.
* **Results and limitations:** It was validated mathematically that the Primorial Wheel has an elastic rigidity that prevents a "False Zero" on the non-critical line ($\sigma > 1/2$), because the perturbation $O(x^\sigma)$ would violate the rigid boundaries of the CRT. **Academic honesty requires stating:** This is a **conditional** framework. It proves coherence with the Riemann Hypothesis based on Gallagher's identity and tensor variance, but it lacks the unification of the proof in strict algebra required by rigorous academia to resolve the Millennium Problem formally.
* **Theoretical documentation:** `objetivos/obj_6_riemann_hypothesis/` and preprint `paper_primorial_dilation.md`

**Revision of 2026-12-08** (written by the agent on the owner's instruction; the owner vetoes or reverts whenever wanted): the status "MAIN FOCUS" no longer describes the work. The primorial framework as a **proof route** was reassessed by the claims: `C-109` (R4, marked as a **known** result) shows that the variance `V_q` being `≪ x log^B x` is equivalent to RH and GRH (a circular route); `C-110` (R3) refutes Strong CUN, with the gap growing in `k`; `C-111` (R3) stays as a **conditional** reduction (BTT), never a non-circular route; and the article `artigos/10_rh_primorial_obstructions/` was closed as **DO NOT SUBMIT** (the anchor theorem is already known). The decision to withhold publication until a Millennium Problem is solved is `DEC-011`; the question of whether a declarable route to the official statement exists is Objective 12. Dated note 1, below, records the external source (release `openai/math`) for σ > 7/8 and remains valid.

### Objective 7: Polynomial algorithm for the maximum clique problem
**Status: 🟡 UNDER RESEARCH (no polynomial algorithm; the attack is the worst case and the open instances)**
Registered on 2026-10-27 by the owner's decision, in chat, with the words: *"the objective is not directly P vs NP but a polynomial algorithm for the maximum clique problem, you can register it as 7"*.
* **Frontier reading (`AGENTS.md` §2.13).** A polynomial algorithm for maximum clique implies P = NP (dated note 2); for that reason the lab acts on two measurable targets. The first is the **worst case**: the lab's criterion is the number of steps in the worst case (`estado-do-lab-2026-11-30.md`, l. 57), and no result measured on chosen graphs replaces it. The second is a published open instance: the **target delta** is to certify ω(C1000.9) ≤ 114, one below the published ceiling of Krpan and Povh (arXiv:2607.11726, §9.2; `research/labs/clique-maximo-espacos/fronteira.md`).
* **Result so far.** `C-114` (R3, `apoiado`, **conditional** on three hypotheses H1–H3 declared in the dossier; originality **not assessed**) records the ceiling ω(C1000.9) ≤ 114 by a tree certified with theta and Cholesky. It is not publication, it is not external review, and the rounding constant H1 was read only in lecture notes. Peeling by ceiling and the descending ladder are already Krpan and Povh's (`research/labs/clique-maximo-espacos/literatura-krpan-povh-2026-11-24.md`): that is instrument, and only what moves a number on the frontier counts as progress.
* **State and source:** `research/labs/clique-maximo-espacos/lab.md` and `estado-do-lab-2026-11-30.md`. Dated notes 2 and 3, below, record the two 2026 sources on ETH, and neither gives a polynomial algorithm.

### Objective 8: Closed formulas for the clique layers of the Paley graph (vertical Sato–Tate)
**Status: 🟡 UNDER RESEARCH (layers 3 to 5 with a formula; 6 and 7 open)**
For the Paley graph `P_p` (`p ≡ 1 mod 4`), decide whether each clique layer `c_k(P_p)` has a closed formula in `p` and the quadratic invariants, reading `c_k` as a vertical moment of Frobenius traces of the Legendre family, and prove the formula before promoting it.
* **Results and limitations:** according to the lab itself, `c_3` to `c_5` have a validated formula and formal composition (internal R3 for `J(p) = 2u`); `c_6`/`W_3` is **blocked** for validation; `c_7` is open and the decomposition is incomplete. The `exploratorio_c6/` subtree is rigor R1–R2, with retractions recorded. The formula for `c_3` is **known** (Dawsey–McCarthy 2020, Cor. 2.10): what is new is the machine verification (Objective 13).
* **Lab:** `research/labs/sato-tate-vertical-cliques/lab.md`. The `omega(P_p)` branch and BacktrackGreedy stayed in `research/labs/ramsey-paley-clique` (closed) and in `artigos/09_paley_clique_ramsey/`.

### Objective 9: Noise and Kummer carries in the central binomial and in multinomials
**Status: 🟡 UNDER RESEARCH (exact value for k = 2; general form conditional; squarefree exponent supported by literature not read in full)**
The noise constant of the binomial `binom(mn, rn)` and of the multinomials, and the density of squarefree or `K`-free coefficients.
* **Results and limitations:** `C-091` (R3): for the central binomial the exact noise is `C = 1/2 + η(1/2) = 1.1048986`. `C-113` (R3, `apoiado`, created on 2026-11-26 by the native claim rite): closed form `C(N) → (k−1)/2 − ζ(1/2)(Σ√θ_j − 1)`, **conditional** on Sander, *Crelle* 430, Theorem 3, and without a rate. The linear law `C_k = (k−1)C` is **retracted** (`R-04`). The decay exponent of the squarefree density appears in Granville–Ramaré (1996); the lab records it as a corollary **conditional** on transcribed theorems, whose proofs were not read in full (`research/labs/crivagem-kummer-altas-dimensoes/expoente-squarefree-2026-11-22.md`).
* **Labs:** `p007-lei-parabolica-r3` (seat of the line), `crivagem-kummer-altas-dimensoes`, `generalizacao-ruido-central` and `relacao-primo-quadrado-avancado` (the last two closed).

### Objective 10: Coprimality spectrum, oscillations and sieve information
**Status: 🟠 MIXED (the core is known; the generalizations are open; no statistic separates primes from pseudoprimes)**
* **Results and limitations:** `C-100` (R3) gives the spectral limit `λ₁(A_N)/N → 0.67846226` (Euler product), and `C-101` the energy `6/π²`; the state of the art is that `C-100`, `C-101` and `C-105` coincide with Theorem 1 of Zagier (2017), found only on 2026-12-02 (`AGENTS.md` §2.13): **instrument**, not progress. Open: the spectral constant over `Z[i]` (`generalizacao-espectral-algebrica`). In the lab `mertens-oscilacao-segunda-ordem`, the larger result is negative: no `O(p)` statistic tested so far distinguishes primes from random sequences of the same density. `informacao-crivo-gaps` measures the bits about local classes of gaps removed by partial signature of primorial hyperplanes, after discounting negative controls. `unificacao-fine-structure-alpha` tests whether the FFT signature of the squarefree sieve error at `γ_n/2` survives at `N = 10⁷`. `crivo-tensorial-bridge` asks whether `V̂(k,x)` is `O(1)` or grows as `ln q`.

### Objective 11: Resonance of elliptic curves with primorial factors
**Status: 🟡 UNDER RESEARCH (instrument until precedence is checked)**
The Resonator Law: the excess `ρ(q,d)` of the frequency of `q | N_p` over `1/q` satisfies `ρ > 1 ⇔ (d/q) = +1` and depends only on the CM discriminant `d`. Schoof's algorithm in `O(log⁵ p)` is **instrument** (it measures `a_p` at cryptographic scale); the recorded blocker is the `O(p)` fallback for `ℓ ≥ 3` on generic curves.
* **Lab and frontier:** `research/labs/curvas-elipticas-schoof/lab.md` and `fronteira.md`. The results of `ponte-isogenias-2026-12-03.md` still **have no opinion**.

### Objective 12: Declarable route to the official statement of a millennium problem
**Status: 🔵 OPEN QUESTION (no target chosen; `DEC-011`)**
Is there, from some open lab, a finite chain of statements (a claim with the rigor it has, a published theorem with the reading depth of §2.11, or a hypothesis named as a hypothesis) up to the official Clay statement of one of the seven problems, or up to a case that the statement itself names as sufficient? The question is binary and **no** is an accepted answer.
* **Rule in force:** publication stays withheld until a millennium problem is solved, with an official statement passing the evidence bar (`DEC-011`); researching, reviewing and integrating do not wait for that. Choosing the target by deduction ("the project is about primes, therefore Riemann") is a target without a route.
* **Lab and studies:** `research/labs/programa-milenio-rota-ao-enunciado-oficial/lab.md`; `research/avaliacoes/estudo-prova-rh-2026-11-22/` (a registered study of what the RH proof announced in 2026-11 could give the labs as mechanism, without reproducing it).

### Objective 13: Formal verification of the claims in Lean 4 over Mathlib
**Status: 🟡 INFRASTRUCTURE READY, 0 claims linked**
Make regenerable the "complete formal proof" modality of condition 1 of the bar (`AGENTS.md` §2.5): each claim of mathematical statement with a `.lean` without `sorry`, with only the standard axioms, and a critic who checks the **fidelity of the statement**, which the machine does not check.
* **State (`npm run lean:verificar`, `npm run lean:controle`, `npm run lean:inventario`):** project `lean/` with 3 verified theorems (the environment pilot and `c_3` of the Paley graph, `PrimosPaley.paley_c3`, over any finite field with `|F| ≡ 1 mod 4`), a negative control that fails `sorry`, and the inventory of the 78 claim dossiers with triage by class (35 mathematical statement, 28 finite computation, 5 negative, 7 out of reach, 3 retracted; triage is judgment, not fact). **No `C-NNN` dossier has a Lean proof yet.**
* **Missing:** link the verification to the rite (a field in the dossier and a check in the validator, which is a level 3 tool), and formalize class A in the order of the inventory.
* **Project:** `lean/README.md`; `lean/INVENTARIO.md`.

### How progress is measured (`DEC-015`, `AGENTS.md` §2.13)
Progress is only what changes the published state of the art: solving or refuting a statement a published source declares open, improving a published number against the best published value, or a new proof or counterexample for a published statement. Reproducing, reformulating or measuring an object that only the lab defines is **instrument**. A new line writes `fronteira.md` before the first experiment; today there is a written frontier for clique (Objective 7) and for elliptic curves (Objective 11), and the other live lines write theirs at the next session that touches them.
<!-- fim-texto-do-dono -->

## Notas datadas

### Note 1 - target: Objective 6, "False Zero" and "conditional framework" (line 83 of the copy in fontes-t225/git/brain-README.md)

<!-- inicio-nota T-228 / OP-878 -->
> **Dated note - 2026-10-09 (T-228; origin OP-878; basis RES-T-225 and RC-T-225; surface created by T-237, OP-889).** The
> public release `openai/math` (commit `fd4aeeb2`, family 003, manuscript *The Quasi-Riemann Hypothesis:
> A Zero-Free Half-Plane ℜs > 7/8*) claims to prove, without conditional hypothesis, that ζ(s) and every
> Dirichlet L-function has no zero in ℜs > 7/8 (Theorem 1.1: *"has no zero in ℜs > 7/8."*
> [LIDO - excerpt of 003a: §1-§2 + references + windows, l.102]). Verification state
> declared on 2026-10-09: the two target statements (ζ and Dirichlet, 7/8) appear in `main_results`
> of the release's Lean catalog; the catalog declares `review: status: unchecked` and does not declare
> `sorry_count` for them (not declared incomplete is not the same as declared without `sorry`); the Lean
> was not compiled nor verified by this project; no external review declared. The manuscript does not assert the Riemann Hypothesis (l.109).
> For this text: the exclusion of a "False Zero" with σ > 1/2, presented as a conditional framework,
> now has, in the sub-range σ > 7/8, an unconditional declaration from an external source.
> This note does not retract nor weaken any conditional implication of this text (RC-T-225 A2:
> superseded only in the sub-range σ > 7/8; the range 1/2 < σ ≤ 7/8 stays exactly as it is). Everything above
> is conditional on the correctness of the manuscript, which the project did not judge. Historical record: the owner's
> text above this note was not altered.
<!-- fim-nota T-228 / OP-878 -->

### Note 2 - target: Objective 7, "Polynomial algorithm for the maximum clique problem"

<!-- inicio-nota T-276 / OP-952 -->
> **Dated note - 2026-10-27 (T-276, `falhou` by kill criterion; record OP-952; basis RES-T-276 and RC-T-276).**
> (1) Equivalence: the decision problem CLIQUE is NP-complete (Karp 1972, not read; Wikipedia page
> *Clique problem*, a secondary source, read by tool). Hence a polynomial algorithm for maximum clique
> implies P = NP, and P = NP would give such an algorithm by binary search on the size. It is a logical argument,
> judgment and not experiment; the owner's text above was not altered. (2) What T-276 established: item 378
> (`openai/math`, false ETH) counts #k-SAT in subexponential time; if correct, the
> standard encoding with a threshold circuit of O(v) gates would give maximum clique in 2^{o(v)}, which is subexponential
> and **not polynomial**. That derivation is conditional on the correctness of 378 and on the threshold circuit (source
> not read), and no external reviewer verified it. Item 378 contains no algorithm for clique, no line
> of the project tied to Objective 7 changed its reading, and the route stayed as an R1 record. This note does not retract
> nor weaken the objective.
<!-- fim-nota T-276 / OP-952 -->

### Note 3 - target: Objective 7, "Polynomial algorithm for the maximum clique problem" (complement to Note 2)

<!-- inicio-nota T-282 / OP-962 -->
> **Dated note - 2026-10-31 (T-282; origin OP-962; basis RES-T-282).** Complement to Note 2, which is not altered. The Anthropic paper *A 2^{o(n)} Time Algorithm for 3-SAT* (folder `eth/` of `anthropics/formal-math`, commit `16a5ce41304f`, Apache-2.0; `paper.pdf` sha256 `7af518b09342c967ea371c74b8989806684c5d02aabe5763ca08554aff5025a0`, copied into `fontes-t282/`) claims to refute ETH and states, as Corollary 7 (pp. 21–22), that for every δ > 0 it counts in O(2^{δn}) the independent sets and the cliques of size s of a graph with n vertices (any number of edges) and decides Clique in the same time [LIDO - §7, Corollary 7 and proof, full text of the PDF, statement checked on the image of p. 21]. The counting proof reduces clique to independent set in the complement and uses a circuit of O(n) gates that tests |S| = s, citing Impagliazzo–Paturi–Zane (2001, proof of Theorem 5); the decision reduction is cited, not reproduced. Separation: what the paper brings as its own argument is the counting and Dominating Set; the decision of Clique in O(2^{δn}) the paper itself says "follow[s] from prior work [IPZ01, FG04]" [LIDO - §1, p. 2; proof of Corollary 7, p. 21]. The paper's circuit is "a circuit with O(n) gates of two inputs" that tests |S| = s, cited from IPZ01, without threshold vocabulary [LIDO - Corollary 7, proof, p. 21; 0 hits for "threshold circuit" in the extracted text]; it counts subsets of exact size and is not, by reading, the threshold circuit of Note 2. Relative to Note 2: the construction of the circuit remains unread by this project (IPZ01 not opened), the explicit rate 2^{O(v log log v/√(log v))} is not stated in Corollary 7 (only 2^{δv} for every δ > 0), and the Lean of the source states `ETHIsFalse` and Theorem 1 (k-CNF counting), not Corollary 7. The result remains **subexponential and not polynomial**; the paper itself says it does not resolve P vs NP directly nor give practical algorithms [LIDO - §1, pp. 1–2]. The paper declares itself concurrent with and independent of 378 (OpenAI) [LIDO - §1, p. 2]; this project verified neither source, and two sources declaring the same type of result are not verification. This note does not retract nor weaken the objective, nor alter the owner's text.
<!-- fim-nota T-282 / OP-962 -->
