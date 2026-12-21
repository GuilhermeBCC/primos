---
id: EVD-A-BRAIN-C-074
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-31
alvo: "[[research/evidencias/brain/C-074/evidencia.md#^A-BRAIN-C-074]]"
tipo_enunciado: reproducao_resultado_conhecido
estado_epistemico: confirmado_no_escopo
rigor: R3
originalidade: conhecida
modo_sustentacao:
  - evidencia_computacional
  - referencia_primaria
legado_id: C-074
legado_status: CONFIRMED
legado_claim_sha256: e15c00b1204dbc8e27c3bd1d5ed3863e5f1ef8d8b033b6bbae81aeeb87414e99
legado_evidencia_sha256: 77ea06a7cef9283f0a84cd89d987f66a8c45fc836512e9dd3d649bdda32d72b0
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Prepared dossier — C-074

*(English translation of `research/evidencias/brain/C-074/evidencia.md`. The Portuguese original is the dossier of record and the one the validator reads; front matter, ids, file names, commands and digests are unchanged. `DESPERTAR.md` cited below is a file removed by `DEC-013`; see `DECISOES.md`.)*

> [!afirmacao] A-BRAIN-C-074 — reproducao_resultado_conhecido
> Closed formula c₄(P_p) via Jacobi Sums: polynomial in (p, u) where p=a²+b²
> Evidence: [[research/evidencias/brain/C-074/evidencia.md]]
^A-BRAIN-C-074

## Target statement

`[[research/evidencias/brain/C-074/evidencia.md#^A-BRAIN-C-074]]` — the statement block above,
transcribed verbatim from the `REGISTRY` cell and **not rewritten by this document**.

Read in explicit form, and this reading is this dossier's and not the legacy's: for `p ≡ 1 mod 4`,
writing `p = a² + b²`, the count of 4-cliques of the Paley graph normalized by `p(p−1)`
is a polynomial in the two variables `(p, a)`.

## Scope

**Domain where the statement is made:** primes `p ≡ 1 mod 4`. `P_p` is the Paley graph
(vertices `Z/p`, `u ~ v` iff `u − v` is a quadratic residue).

**Domain where it was measured in this layer:** the **39** primes `p ≡ 1 mod 4` with `p ≤ 409`
(`T-095`). The statement is about every `p ≡ 1 mod 4`; the own measurement covers 39 of them. The bridge
between the two is the Evans–Pulham–Sheehan 1981 theorem, which is **literature and not a measurement of this
project** — and that is why the `tipo_enunciado` is `reproducao_resultado_conhecido` and the
`originalidade` is `conhecida`.

**Out of scope:** `c₅` and `c₆`. `T-095` measured that the same ansatz **does not close** for them, and
that is the object of `C-075` and of the block on `c₆`/`W₃`, not of this claim.

## Legacy state

- Status: CONFIRMED
- Scope: F-09
- Date: 23/May

## Evidence recorded in the legacy

Evans+1981 reproduced, `c5_frobenius_verify.js`, 147 primes

## Evidence

**Two, and they are independent of each other.**

**(1) Primary reference — what the legacy declares.** The `Evidência` cell of the `REGISTRY`
records *"Evans+1981 reproduced, `c5_frobenius_verify.js`, 147 primes"*. It is the source
that supports the statement for every `p ≡ 1 mod 4`. **Declared limit:** the cited script was not
re-executed by this dossier, and the 147 primes were not rechecked here.

**Caveat about the cited script (`T-207`, 2026-09-25).** In the reading recorded in `OP-675`
(made at `2026-09-08 12:58:36` UTC and **not rechecked by this dossier**), the header of
`c5_frobenius_verify.js` declares
`c₅: VERIFY T₅ = Σ_{x ∈ F_p\{0,1}} χ(x) × a_x² + (p-3)` — a verification of `c₅`, a quantity that
`Scope` leaves outside this claim; the passage read does not mention `c₄`. The transcription of the legacy cell, in `Evidence recorded in the
legacy`, stays as it is: what this caveat records is that leg (1) is the legacy's declaration
that EPS1981 was reproduced, pointing to a file whose header names another quantity.
What the script actually computes was not measured here; it is not a declared origin in
`fontes-legadas/` (assembly of `T-207`) and was neither read nor re-executed by this dossier. The
caveat does not change `rigor`, `estado_epistemico`, `originalidade` nor the phase, and does not touch leg
(2), which is independent of (1).

**(2) Own computational evidence — `T-095`, concluded, R2.** Exact count of `c₄(P_p)`
by an implementation written in this repository, over 39 primes `p ≤ 409`, with the system fitted in
exact rational arithmetic:

| quantity | value |
|---|--:|
| primes measured | 39 |
| monomials in the basis `(p, a)` | 9 |
| equations | 39 |
| excess (overdetermination) | 30 |
| rank | 9 |
| residual | **exactly zero in 39/39** |

Form recovered from the fit, **not copied from any source**:

```
c_4/(p(p−1)) = 27/512 + (1/384)·a² − (11/768)·p + (1/1536)·p²
             = [p² − 22p + 81 + 4a²] / 1536
```

This is the EPS1981 theorem **recovered term by term**. Regenerable artifacts in
`research/tarefas/T-095/outbox/`: `codigo-contagem.cpp`, `codigo-ajuste.js`,
`dados-contagens.csv`, `saida-bruta.txt` and `como-regenerar.md`.

## Controls and ground truth

**Instrument ground truth.** `c₃` has the classical closed form `p(p−1)(p−5)/48`. `T-095`
checked its own count against it and matched in **39/39**. A count that gets `c₃` wrong
could not get `c₄` right; the gate passed before any fit.

**Robustness control.** Every contiguous window of 10 primes (the smallest overdetermined system
possible for `k=4`, excess 1) closes: **30/30**. The result does not depend on an atypical prime.

**Negative positive control, in the same instrument.** Measured in `T-095` §9.1 (L383–L389),
with the instrument that solves linear systems in exact rationals — not the discovery
harness below. Deliberately impoverishing the basis, with only powers of `p` and without the
coordinate `a`, `c₄` **does not close** — and the answer was known beforehand by an independent
source. The instrument produces `FECHA` and `NÃO FECHA` in two cases of known verdict, and
gets both right. It was the control that `RC-T-055` measures as absent from this line. **It is here, and not
in the harness below, that `a` is measured as arithmetically necessary** (`RC-T-126`, finding 2).

**Discovery harness, run on 2026-08-31 for this dossier.** Engine
`research/ferramentas/harness/motor.py`, version `v001-9d1da09bef44`. Corpus = state of the art
(EPS1981 + the own count + the availability of `a` as an invariant); destination and criterion =
**this claim**.

| run | corpus and methods | status | termination | steps | `toca_conjectural` | obstacles |
|---|---|---|---|--:|---|--:|
| case | with `a`, 3 methods (includes the terminal one that declares the criterion) | **`plan_found`** | `first_verified_solution` | 3 | **no** | 0 |
| control | without `a` **and** without the terminal method | **`no_verified_path`** | `frontier_exhausted` (exhaustive) | — | no | 0 |

**How to read this, and the two limits that `research/schemas/execucao.schema.md` requires declaring:**

- `plan_found` **alone misleads** — the engine's rule is *non-empty* evidence, not
  good evidence. Here `toca_conjectural` is **false**: none of the 3 steps is conjectural, and each cites
  a line of `T-095/outbox/resultado.md`. That says the declared route from `T-095` to this
  claim is a well-formed chain of 3 non-conjectural steps, and nothing beyond that: the engine
  compares the strings the input's author wrote and does not evaluate the formula;
- the control ended with an **empty** `blocking_frontier`, and that does **not** mean "I found what is
  missing". The proposer is deterministic and never generates an obstacle. It means: no declared
  route closed the destination when one removes, in the same manipulation, the assertion `P2` of the
  corpus **and** the terminal method that declares the criterion.

**What this control does NOT measure, and it must be said:** `RC-T-126` (finding 2) separated the two
removals — CTRL-A (only `P2` out of the corpus, the 3 methods kept) and CTRL-B (`P2` kept, only
the terminal method removed) — and the two, in isolation, already suffice for `no_verified_path` /
`frontier_exhausted`. The control above, which removes both things together, does not discriminate
*"`a` is arithmetically necessary"* from *"I cut a link of the declared chain"*. It measures that the
chain as a whole (corpus + declared methods) is necessary to the harness's verdict, and that
is a property of the input the author wrote, not of `c₄(P_p)`: neither the case nor the control
is a merit control on this claim (see `Limitations`). Nor do they isolate `a`. The
arithmetic necessity of `a` is measured in `T-095` §9.1, above, not here.

## Expected and obtained result

**Expected**, declared by the primary source before any measurement of this project: there exists a
closed polynomial form in `(p, a)` for the normalized `c₄(P_p)` (EPS1981).

**Obtained:** the form was **recovered by exact fit** over our own count, with residual
zero in 39/39 primes, and coincides term by term with the expected one. The harness run of
2026-08-31 does not enter here as an obtainment: it is recorded in `Controls and ground truth`, and its
verdict does not depend on the formula (see `Limitations`).

**What this is NOT.** It is not a discovery and not a novelty: `k=4` is a known result since
1981, and `T-095` declares textually that for `k=4` the run is *"numerical validation of
`C-074`, and not discovery"*. It is not a proof: it is exact numerical reproduction in a finite domain plus a
reference to the published demonstration. The `R3` of the front matter was not rechecked by this
dossier. The two legs gathered here are a reference not re-executed — the legacy cell, which
declares EPS1981 reproduced by `c5_frobenius_verify.js` in 147 primes, without the script having
been re-executed here nor the 1981 article being among this dossier's sources — and an
own R2 measurement (`T-095`, 39 primes).

## Limitations

Equivalent in phase `preparada`: it is not authoritative and does not alter the legacy claim. Classification and equivalence require review by the revisor-integrador.

**Added on completing the dossier on 2026-08-31:**

- **the own measurement covers 39 primes, and the statement is about infinitely many.** The universality comes
  from EPS1981, not from here. Whoever cites this dossier as if the 39 primes established the general case
  cites wrongly;
- **the script `c5_frobenius_verify.js` and the 147 primes of the legacy cell were not re-executed**
  in this dossier. Leg (1) of the Evidence is a reference, not a reproduction;
- **the harness cites, it does not check.** The engine requires non-empty evidence and loads the citation
  by path; it does not open the file to verify that the cited lines say what the method
  asserts. Whoever audits has to open `T-095/outbox/resultado.md` at the cited lines;
- **the harness's corpus was declared by whoever ran it.** `frontier_exhausted` in the control is
  relative to that corpus, and the same dependence holds for the `plan_found` of the case;
- **executor == assembler in this task** (`T-126`), against `DESPERTAR.md` §1. Recorded in the
  assembly event. The merit opinion remains a third party's.

**Added on 2026-09-11 (`T-137`, fix of `RC-T-126` finding 1):**

- **the harness's verdict is invariant to the truth of the declared effect.** The success
  criterion is a string that the input's author also writes as the effect of the last method, and
  the engine closes the destination by finding it again. Measured in `RC-T-126` (finding 1) on the engine
  `v001-9d1da09bef44`, that of this run: swapping the closed form for a false one
  (`[p^2 - 999p + 7 + 13a^2]/1000`) in the effect and in the criterion, the output was identical to the case's.
  On 2026-09-04 the engine of the time already refused that swap through the number check against
  the citation, and still returned an identical `plan_found` for the swap of one digit (`4a^2` for
  `5a^2`) (`RC-T-126`, history, entry 3). The engine left the repository on 2026-09-10
  (`T-181`). Whoever reads `plan_found` in this dossier reads the well-formedness of the input, not the formula.

## Provenance and reproduction

Source: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 of the file: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

**How to regenerate the computational evidence (leg 2).** All in
`research/tarefas/T-095/outbox/`: `como-regenerar.md` gives the step by step; `codigo-contagem.cpp`
counts `c₃..c₆` by bitset, `codigo-ajuste.js` builds and solves the system in exact rationals, and
`dados-contagens.csv` plus `saida-bruta.txt` are the raw output to check against.

**The harness run: what was done, and why it no longer regenerates.** The run happened
on 2026-08-31, for this dossier (`T-126`), on the engine `research/ferramentas/harness/motor.py`,
version `v001-9d1da09bef44`, with the command
`python research/ferramentas/harness/motor.py <case>.json --saida <folder>`, once for the case and
once for the control (`T-126`, `outbox/resultado.md` §2.1 and §4); the verdicts are in the table of
`Controls and ground truth`. It is **no longer regenerable**, for two independent reasons. (1) The
engine, the version `v001-9d1da09bef44` and `PROVENIENCIA.md` left the repository on 2026-09-10 with
all of `research/ferramentas/harness/` (`T-181`, `outbox/resultado.md` §3, which records the removal
file by file; commit `535525b4`), together with the `.gitignore` rule on
`research/execucoes/**/relatorio.json`. (2) Before that the input was already not complete in the
repository: the `caso.json` transcribed in `T-126` (`outbox/resultado.md` §2.1) has the `pre`
elided and lacks the field `rotulo` that the engine required, and did not run as it is (`RC-T-126`,
finding 3; history of the opinion, entry 3, on 2026-09-04); the `controle.json` is only described in
prose, and the `outbox/` of `T-126` keeps neither as a file. What is left of the run is
this record — date, version, command and the transcribed verdicts —, not a reproduction.

**What the shadow read checks.** `node research/ferramentas/migrar.js compare-claim --claim C-074`
compares the three legacy digests of this front matter against the live line of the `REGISTRY`. None of
the three was altered on completing the dossier: completing added sections, did not rewrite
the transcription.
