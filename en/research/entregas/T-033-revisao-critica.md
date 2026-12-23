---
id: REV-T-033
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-033
severidade: bloqueante
estado: resolvida
origem: parecer de merito sobre research/tarefas/T-033/outbox/resultado.md, papel revisor-critico
ator: agente-1
criado_em: 2026-08-14
atualizado_em: 2026-08-21
---

# Merit opinion — T-033

*(English translation of `research/entregas/T-033-revisao-critica.md`. The Portuguese original is the record and the one the validator reads; front matter, ids, paths, line numbers, quoted ledger text and code are unchanged. The Portuguese original of the closing note is written without accents; the translation does not reproduce that.)*

> **Closed on 2026-08-21 by the architect**, by order of the owner to unblock the open blocking
> opinions. Finding 2.1 (`bloqueante`) **holds and was not pardoned** — it was enacted where it
> still has effect.
>
> `T-033` has been `concluida` since 14 Aug and its `outbox/` is immutable by construction: the
> label *"residuo irrecuperavel"* ("unrecoverable residue") in §2.5 of the deliverable cannot be
> rewritten without forging the executor's deliverable. **But the label did not stay loose:** it
> had come from the death criterion of `OP-020`, which ordered declaring unrecoverable residue
> when the source did not allow reconstruction. **That criterion was rewritten today**, with the
> test the opinion names (the ledger's `Evidencia` column separates the four without a field from
> the nine with one), and *"there was never a separate artifact"* became a valid outcome instead
> of a failure.
>
> `OP-020` also went back from `em_tarefa` to `aberta`. It had pointed to `T-033` since 12 Aug
> and `T-033` closed without closing it, so the queue was stalled pointing to the past — which
> is the practical reason proposal `P1`, **accepted and rescoped** in §5 of this opinion, was
> never created. With the opportunity open and the criterion corrected, it returns to the
> planner's triage with the scope this opinion determined.
>
> **What this opinion does NOT resolve, and stands:** finding 2.2 (`substantivo`) — the
> occurrence counts in §2.2 of the deliverable do not reproduce by the method it itself declares
> (2 against 11 for `R-01`, 2 against 10 for `R-02`, 10 against 18 for `R-05`, 13 against 17 for
> `R-06`) — and the six items of §6. None of them is blocking, and finding 2.2 lives in a
> deliverable that is already terminal: what it costs today is that nobody should reuse those
> numbers without remedying them.

**Verdict.** The deliverable **does not stand as written** because of one blocking finding, and
the fix is cheap: half (g) declares `resíduo irrecuperável` without building or excluding the
cheapest explanation, which is *there never having been an artifact*. Everything else I attacked
survived. I reproduced the appendix program from scratch and it matches at every published
digit; I checked the documentary citations one by one and all are literal. **It is not a weak
deliverable — it is a strong deliverable with a label that the measurement does not pay for.**

Declared stance: I tried to bring it down. What follows is what survived and what did not.

---

## 1. Contract and execution

| promised (death criterion of the task) | measured | gap |
|---|---|---|
| **(1)** if the legacy origin of `R-01`, `R-02`, `R-05`, `R-06` does not allow reconstructing what each one retracted, they stay **unrecoverable residue** and the half fails | sweep of the 47 bundle sources: `R-01`/`R-02` with no corroborating artifact; `R-05`/`R-06` partial via `P-018`, with the arithmetic recomputed | **the label.** "Unrecoverable" asserts that there was one and it was lost. The measurement does not distinguish this from "there never was" — §2.1 |
| **(2)** deliver the `C-012`/`C-013` choice **instructed**, saying what evidence supports each side; do not choose | side A with 4 named pieces (one reproduced from scratch), side B with 2 pieces and the best argument in its favor built by the author; 3 options with cost; `obsidian/` untouched | **none.** Met, and met well |
| acceptance criterion: declare what was measured, what was not, and the limit of what is asserted | §0 enumerates the unmeasured universe in a table, and §2.4 and §3.9 mark what is cited evidence and not verified | none |

Half (c) is the core of the task and is met. The block is entirely in half (g).

---

## 2. Findings

### 2.1 `bloqueante` — the rival explanation of half (g) was neither built nor excluded

**What the deliverable concludes:** `R-01` and `R-02` are *"unrecoverable residue"*, and the
project *"can no longer explain"* knowledge it paid to produce (premise inherited from
`OP-020`).

**The cheapest explanation that produces exactly the same measurement:** `R-01` and `R-02`
never had a separate artifact. They were born as red-team notes written directly into the
ledger, and there is no origin to recover because there was no origin outside it.

**The evidence for the rival is inside the deliverable itself, tabulated and unread.** The
ledger's `Evidência` column, which §2.2 transcribes as `—` for the four, separates the 13
retractions exactly like this (checked by me in `REGISTRY.md:220–232` and
`RETRACTIONS.md:4–11`):

| has an artifact named in the Evidência column | does not (`—`) |
|---|---|
| `R-03`, `R-04`, `R-07`, `R-08`, `R-09`, `R-10`, `R-11`, `R-12`, `R-13` | **`R-01`, `R-02`, `R-05`, `R-06`** |

The four without an evidence field **are exactly category (g)**. In `RETRACTIONS.md`, the lines
of `R-01` and `R-02` have four fields where the others have five: the field is not empty, it
**does not exist**. Category (g) is not "those that lost the artifact" — it is "those that were
written without an artifact field". That does not prove the rival, but it becomes the cheapest
reading of the same data, and the deliverable does not exclude it.

**Effect:** it invalidates the **label** of the verdict of half (g), not the measurement.
"No origin artifact recorded in the measured universe" is paid for. "Unrecoverable" is not — and
it is the difference between *loss* and *absence*, which changes what the owner should do next.

**Smallest fix** (no new experiment, with data already in the deliverable): replace the label of
§2.5 with *"no origin artifact recorded; the hypothesis that there never was a separate artifact
is compatible with the same data and was not excluded"*, and add the `Evidência` column above as
the test that separates the two readings. This also rewrites the death criterion of `P1` (§5 of
this opinion).

### 2.2 `substantivo` — the "exact count of occurrences" does not reproduce

§2.2 of the deliverable is titled *"Measurement — exact count of occurrences in the bundle"* and
declares the method: `grep -rn` over the 47 files. I ran the declared method on the same bundle:

| R | reported in the deliverable | measured by me (`grep -ro` / `grep -rc`) | distinct files |
|---|:--:|:--:|:--:|
| `R-01` | 2 | **11** (10 lines) | **7** |
| `R-02` | 2 | **10** | 7 |
| `R-05` | 10 | **18** | 7 |
| `R-06` | 13 | **17** | 8 |

And the cell *"outside the ledger: **none**"* for `R-01`/`R-02` is contradicted by the
deliverable itself three paragraphs below, which cites `propriedade.md:163` and
`pendencias.md:16` as reinforcements — two files that contain `R-01`. The remaining occurrences
are in `OP-011` (3), `T-014-retratacoes.md` (2) and `REGISTRY.md:234`.

**What survives:** the underlying conclusion. I checked each extra occurrence: they are meta
references — lists of orphans in `OP-011` and `T-014`, an inventory line in `propriedade.md`, a
pending-audit line in `pendencias.md`, and the footnote `R-01..R-13`. **None says what fell or
why.** The absence of a corroborating artifact is correct.

**What does not survive:** the number published under the label "exact count". A reader who
runs the declared method gets 11, not 2, and the project has a rule of its own for that —
*a number without a source becomes suspect*.

**Smallest fix:** rename the column to `corroborating occurrences`, publish the raw count beside
it, and declare the filter applied (it excludes meta lists, inventory and footnote). Two columns
and one sentence.

### 2.3 `substantivo` — "constant at 4 scales" entered without passing the tautology gate

§3.3 reproduces the table of `C-108` and concludes: *"The ratio of `C-108` reproduces to 3
decimal places at the 4 scales"*, using this as independent corroboration of side A. I measured
two things.

**(i) The "4 scales" are 4 nested cuts of one list.** One curve (`y²=x³+7`), one decade
(`2·10³`–`2·10⁴`), the same `a_p` vector cut at four points. They are not 4 independent scales.

**(ii) The ratio is not constant outside the tested decade.** I extended the computation:

| X | `E/(X/lnX)` | `E/π(X)` ← mean of `a_p²/p` |
|---:|:--:|:--:|
| 2 000 | 1.0842 | 0.9415 |
| 5 000 | 1.0897 | 0.9562 |
| 10 000 | 1.0913 | 0.9641 |
| 20 000 | 1.0897 | 0.9729 |
| **50 000** | **1.1071** | 0.9967 |
| **100 000** | **1.1033** | 0.9991 |
| **200 000** | **1.1010** | **1.0031** |

The appearance of constancy in `[2000, 20000]` is **a cancellation of two opposite drifts**:
`E(X)/π(X)` rises from 0.9415 to 0.9729 while `π(X)/(X/lnX)` falls from 1.1515 to 1.1201. The
clean quantity is `E(X) → π(X)` — the mean of `a_p²/p` converges to 1, which is the second
moment of Sato-Tate (`E[a_p²] = p`), and I measure 1.0031 at `X = 2·10⁵`.

**This does not bring down `C-108`** — on the contrary, it makes the diagonal energy even
**more** trivial than he asserts, which is his thesis. What it brings down is the use of the
reproduction as weight: reproducing the same number with the same design confirms **arithmetic**,
not **mechanism**, and the label "4 scales" is exactly the kind of apparent stability that the
project's tautology gate exists to catch.

**Smallest fix:** one line declaring *"one curve, one decade, four nested cuts"*, and replacing
*"constant at 4 scales"* with *"compatible with `E(X) ~ π(X)`, the prime count"*. The conclusion
of §3.10 does not change.

### 2.4 `menor` — the order-invariance control cannot fail

The deliverable lists, among the controls, that it summed the same list in both directions and
obtained `2200.686507` in both (I reproduced: difference `0.000e+0`). Summing **positive** terms
in swapped order is commutativity. The control has no way to fail, and a control without
discriminating power is not a control. The deliverable acknowledges (*"true by construction"*)
and nevertheless concludes *"it is now checked, not assumed"*.

**Smallest fix:** move it to "implementation sanity", next to Hasse and CM — which are real
controls, and passed.

### 2.5 `menor` — two materially distinct causes for `R-06`, and the deliverable does not close it

The ledger declares the cause: *"**Fabricado** — correto: 3.62M"*. The deliverable measures
arithmetic compatible with a swapped logarithm (`10⁸/ln(10⁸) = 5.429M`, 0.90 percentage points
from `5.38M`) and calls it an *"honest error"*. **Fabrication and a logarithm error are
materially distinct causes for the same fact**, and a retraction declares one. The deliverable
has the measurement and does not name the conflict.

**Smallest fix:** one sentence in §2.3 saying that the measurement contradicts the cause
declared in the ledger. Correcting the ledger is the owner's — it becomes an opportunity (§6).

### 2.6 `menor` — `P1` proposes reading what the bundle itself already reports as read

`P1` asks for a task to open `research/evidencias/brain/R-01/retratacao.md` and `R-02/`. The
bundle's own `prova-contexto.md`, line 71, declares that these files *"EXISTEM em disco e foram
lidos na montagem"* (EXIST on disk and were read at assembly) and says what they add: *"hash de
proveniência mais a frase 'nenhum claim do registro aponta para esta retratação'"*. The
deliverable lists them in §0 as "not measured" without citing this measurement by the assembler.

**Smallest fix:** cite line 71 and reduce `P1` to item (i) — the verification of the Git
history —, which remains legitimate because it is second-hand in §2.4.

### 2.7 `menor` — the date argument rests on a field that does not record editing

§3.6 concludes that lines 100–101 are an *"old photograph"* because their dates (16 May and
14 May) precede `R-09`/`R-10` (17 May). But the `REGISTRY` date column is the date of the
**claim**, not of the last touch to the line: there is no per-line edit field. A line may have
been reasserted afterwards without changing the date.

**What survives:** the conclusion, by another route. §3.6-1 shows that the `❌` format has
already been applied to `C-004`, `C-034` and `C-046` — the `REGISTRY` **knows** how to mark
retracted in the table and here did not mark it. That argument is independent of the dates and
does not depend on any absent field. I checked the three lines.

**Smallest fix:** declare what the date column means, and base §3.6 on the format argument, not
the date one.

---

## 3. Rival explanation

I built two, as the role requires. One caught, the other did not.

**Caught — half (g):** *there never was an artifact*, §2.1. It produces exactly the same
measurement and was not excluded. Blocking.

**Did not catch — half (c):** the obvious rival for the prose×table contradiction is *"nobody
edits the `REGISTRY` table, so the omission means nothing"*. **The deliverable already excluded
it**, with data, not argument: `C-004`, `C-034` and `C-046` are marked `❌` in the table. I
checked the three. The rival dies, and §3.6-1 stands. I record this because it is the step that
separates an opinion from a rubber stamp, and at this point the deliverable did it on its own.

---

## 4. What did not fall

I attacked and it survived. I reproduced or checked, one by one:

**The computation, redone from scratch from the appendix.** Ground truth in the output:
`π(10⁶) = 78498` OK, `π(10⁷) = 664579` OK. 2259 primes after excluding `{2,3,7}`. Hasse bound:
**0 violations in 2259**. CM sanity: **1136/1136**. `E(X)` = 285.281 / 639.716 / 1184.896 /
2200.687 and ratios 1.0842 / 1.0897 / 1.0913 / 1.0897 — **match the deliverable at every
published digit**.

**The anomaly of §3.4 is real and the cause is right.** `a_20011 = −112`;
`E(p ≤ 20011) = 2201.313`, which is exactly the value in the document; `E(p ≤ 20000) =
2200.687`. Off-by-one confirmed. The internal inconsistency the deliverable points out is also
real: the shuffle paragraph says "2259 primes" while the last row of the table requires 2260.
Chasing 0.613 to its cause instead of rounding is the right behavior.

**The documentary citations, all literal.** `REGISTRY` lines 21, 22, 100, 101; `RETRACTIONS` 4
and 5; `R-09` names `C-012` in the Evidência column and `R-10` names no claim; the `REGISTRY`
header says "Retrações: **9**" against 13 listed and a footnote saying 13; `R-02` diverges
between the two ledgers (`"δ→0 ⟹ Cramér"` × `"Conjectura: δ→0 ⟹ Cramér"`); `F-02` with
`claims: [C-010, C-011, C-014, C-015]`, `retracted: [C-012, C-013]`, `r3_date: 2026-05-17`; the
audit of 19 May with the section "Inconsistência de Registro" and `CV = 0.3024 / 0.9629 /
0.6104`; the 16 May base with 1.423 / 1.500 / 0.918; the 17 May base with 1.200 / 0.893 / 0.547 /
0.628; `C-013` dated 14 May with the 17 May base; the two bases disagreeing at 1.10×1.200 and
0.894×0.893. **47 files in the bundle**, confirmed.

**The `R-09`/`R-10` asymmetry (§3.7) is the deliverable's best own contribution.** `R-09`
literally copies the statement of `C-012` and names it; `R-10` retracts `"θ_S1 = 0.363 ..."` and
names no claim — a different number and estimator from those of `C-013`. The consequence the
deliverable draws (that `C-013` requires a second decision of the owner, with a precedent in
`R-12`/`C-044`) is paid for by the measurement. Nobody had made this distinction.

**The refusal to choose is met.** `obsidian/` untouched, no claim promoted or demoted, the three
options open with cost, and side B presented at its strongest point (§3.5-B3) instead of left
weak by omission. I checked.

**§0 and the second-hand marks are not decoration.** Without the table of the unmeasured
universe and without the warnings of §2.4 and §3.9, I would not have been able to separate what
the deliverable measured from what it cited — and three of my seven findings came from checking
exactly that separation. It is the practice the project paid dearly to learn, applied.

---

## 5. Decision on the executor's proposals

The channel `outbox/propostas.md` is **empty** (`propor.js listar` returns nothing): the bundle's
allowlist admitted only `resultado.md` and the executor recorded the proposals in §5 of the
deliverable. I decide here, and I record the rule collision as a flow defect (§6).

| # | proposal | decision | reason |
|---|---|:--:|---|
| `P1` | task to close (g) with the right role | **accepted, rescoped** | arises from the result and has a death criterion. But item (ii) is already partly answered by the bundle itself (§2.6), and the death criterion must absorb §2.1: *"there never was an artifact"* is a possible outcome and has to be written down, otherwise the task goes back to measuring absence and calling it loss |
| `P2` | `defeito` opportunity: line 101 incoherent with its own base document | **accepted** | checked: `C-013` dated 14 May, base of 17 May, keeps `0.894` (LINEAR, which the base calls "insufficient") and cites as evidence the finding that replaces it with `θ_LOG = 0.547`. It is separable from the merit decision, as the proposal argues |
| `P3` | `defeito` opportunity: `REGISTRY` header undercounts retractions | **accepted** | checked: "Retrações: 9" against 13 listed, with a footnote in the same file saying 13. One line, in `obsidian/`, the owner's |

---

## 6. Opportunities

1. **`C-108` asserts in the `REGISTRY` a constancy that does not hold.** Line 110 supports
   `C-108` with *"ratio ≈1.09 **constant at 4 scales**"*. Measured: 1.101 at `X = 2·10⁵`, and
   the 4 scales are nested cuts of one decade. The clean, stronger statement is
   `E(X) → π(X)`. It does **not** bring down `C-108` — it reinforces his thesis and corrects the
   support. Type `defeito`; lives in `obsidian/`, hence it is the owner's.
2. **`R-06` has two declared causes.** §2.5. Type `defeito`.
3. **The executor's `P2` and `P3`**, accepted above.
4. **Flow defect, under the role's second target:** `T-033` reached `concluida` without any
   `avaliacao.revisao_critica` existing. Event 009 (`agente-1`) advanced
   `em_revisao → em_conformidade` with the reason *"parecer de merito em curso"* without
   producing an artifact, and event 010 (`agente-3`) read that as *"merito ja julgado"* and
   closed the task. Separation of actors was satisfied in **form** while the **substance** — the
   opinion — was never written. This document is that opinion, written after the closing.
   Measurement, not diagnosis: 0 `avaliacao.revisao_critica` files with `alvo_entidade: T-033`
   in the repository before this one.
5. **`despertar` diverges from the ledger.** This round's order carried
   `estado_atual: em_conformidade` for a task whose event 010 records
   `estado_destino: concluida`. Index and ledger disagree, and the index is the surface that
   distributes work.
6. **Rule collision between bundle allowlist and role.** The bundle is assembled for the
   executor's role and its allowlist (`resultado.md`) does not provide for
   `outbox/propostas.md`, which the `agente-cientifico` role §9.5 requires. The executor
   resolved in favor of the allowlist and the proposals channel stayed empty, bypassing
   `propor.js`. None of the 10 outboxes in the repository has a `propostas.md`, which suggests
   that the collision is not this task's.

---

## 7. Limit of this opinion

I judged merit, not conformance — the rite belongs to the `revisor-integrador`. I did not rewrite
the deliverable nor propose a substitute thesis. I did not write to `obsidian/`. I promoted or
demoted no claim, and **did not choose** between `C-012`/`C-013`: the choice remains the
owner's, with the three options of the deliverable intact.

What I measured on my own: the appendix program re-executed from scratch, extended to
`X = 2·10⁵`; the occurrence counts by the method the deliverable declares; and the literal check
of the citations listed in §4. What I did **not** measure: the Git history, the `retratacao.md`
files excluded from the bundle, and the mathematics of `C-012`/`C-013`/`C-108` as a scientific
result.
