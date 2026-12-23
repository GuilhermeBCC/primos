---
id: research.oportunidades.decisoes-pendentes.v1
tipo_documento: operacao.fila
estado_documental: substituido
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# Owner's pending decisions — opportunities the migration cannot resolve

*(English translation of `research/oportunidades/DECISOES-PENDENTES.md`. The Portuguese original is the record and the one the validator reads; front matter, ids, paths and file names are unchanged.)*

> **Superseded by `DEC-003` on 11 Aug.** The owner delegated the decision on the ten open
> opportunities to the architect. This document existed because the decision was his; it stops
> being valid as a queue and remains as a record of what was pending and why. The six described
> below were decided in `DEC-003` section 4.

Six opportunities stayed open **by rule, not for lack of work**. Each requires altering the
canonical record or taking a scientific decision, and neither of those is an act of migration.

> The rule that holds them: nothing enters or changes on the canonical surface without the
> owner's explicit approval, and no agent proposes claim wording outside the Proposal channel.
> Five of them touch the `REGISTRY`; the sixth is mathematics.

## 1. The six, by severity

### `OP-010` — `C-043` cites evidence that refutes it

The gravest of the migration. The claim asserts `R_crivo = -0.034`, is `CONFIRMED`, and the
script it cites as evidence concludes verbatim *"AMBOS contradizem 'R_crivo -> -0.034'"* and
*"O relatório original tinha ERRO DE SINAL no limite!"*.

The 10 measured points are negative and rise toward zero; the fit extrapolates **positive**.

**Three exits, and the first is the cheapest:**

1. **retract** — the audit already meets the floor for a confirmed retraction (named script,
   command, output). Cost: one line in `RETRACTIONS.md` and a status change;
2. **correct the statement** to what the data support — increasing negative values,
   extrapolated limit positive. It is a different assertion, and possibly a more interesting
   one;
3. **counter-audit** — if there is reason to believe that a linear fit in `1/ln(x)` is the wrong
   way to extrapolate. Then the artifact has to be produced by the counter-audit.

### `OP-007` — `C-020` confirmed without evidence that supports any classification

Declared evidence, in full: **"3 frentes unificadas"**. The correct type
(`hipotese_experimental`) combined with `CONFIRMED` and the rigor the evidence supports
**breaks the validator**. It is not a tool failure: it is the tool working.

**Exits:** produce a measurement of its own that supports R3; downgrade the epistemic state in
the registry; or defend another type of statement — but choosing a type for the guard it avoids
is the defect, not the exit.

### `OP-008` — `C-041` cites a script that does not reach the asserted scale

The claim says 50.8 million primes; the cited script sweeps 10⁷ (~620 thousand). The number
comes from `validacao_v2.cpp`, **not mentioned**. Rigor R3 survives because both scales exist —
but this is only visible by auditing the source.

**Exit:** add the correct script to the evidence. It changes neither rigor, state nor statement.
The adjacent step is worth taking: sweep the remaining claims for the same pattern.

### `OP-009` — `C-097` packs two statements

An algebraic equivalence **and** a spectral barrier, on the same line. A claim is the unit that
receives status, rigor and retraction; two statements in one make the state undecidable.

**Exit:** split into two claims, preserving `C-097` without renumbering and giving the second a
new ID, with an explicit relation. Mitigated in the migration by classifying as
`tese_argumentativa` — which treats the symptom, not the cause.

### `OP-003` — two causes for the same overfitting of `W₃`

`DOSSIE_C6.md` §2 says statistical overfitting (34 features / 34 points); hypothesis `H-002`
says polynomial-degree error plus a multidimensional Hecke space. **They are not equivalent**
and imply different corrections: change the validation protocol, or change the search space.

**Exit:** a merit decision — which cause is the real one, or whether both operate and in what
order. It is not a wording fix. Precedent: `R-06` carries the same defect ("Fabricated" ×
"CRT overlap").

### `OP-004` — the tautology detector does not implement the test that gives it its name

`detector_tautologia_polinomial.js` has a ground-truth self-test with abort, but **never
evaluates composite `p`**. The gap is acknowledged by the documents themselves as an
unimplemented recommendation.

**Why it is not mine:** for families in which `u` and `T₅` are not defined outside the primes,
"evaluating at composite `p`" first requires a **declared extension of the domain** — a
mathematical decision, not an architectural one. Implementing without resolving this would
produce a gate that always fails, worse than having no gate.

**Minimal honest exit, if the extension is not possible:** the detector declares in its output
that the direct test does not apply to that class, instead of emitting a silent verdict.

## 2. What has already been done for each

All six are documented with verifiable evidence, artifact path and the possible exits
enumerated. None requires new investigation to be decided — they require a **decision**.

Two have an immediate consequence on the migration: `C-020` and `C-043` were left out of the 70
prepared claims, and will remain out while they are not resolved.

## 3. What NOT to do

None of these is resolved by marking the opportunity as closed without touching the cause.
`OP-005` was closed because the norm **changed**; `OP-001`, `OP-002` and `OP-006` because the
artifact **was created**. Closing the six without a corresponding act would turn the queue into
theater — which is exactly the defect the legacy loop had, and which this architecture exists
not to repeat.
