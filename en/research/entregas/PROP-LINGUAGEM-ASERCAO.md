---
id: PROP-LINGUAGEM-ASERCAO
tipo_documento: investigacao.proposta
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-08-31
atualizado_em: 2026-08-31
---

# Assertion language — proposal

*(English translation of `research/entregas/PROP-LINGUAGEM-ASERCAO.md`. The Portuguese original is the record and the one the validator reads; front matter, ids, paths, code and YAML/JSON blocks are unchanged.)*

**Origin:** the owner's idea of 2026-08-31, formulated as a question: *"e se tivéssemos uma
linguagem própria com regras que podem ser validadas ou até inferidas?"* ("what if we had a
language of our own, with rules that can be validated or even inferred?") — in response to the
observation that judging whether a citation supports an effect would require a reader.

**State:** draft. Nothing was built. The numbers come from `T-139`, and the feasibility test
from `T-138`.

> **Revised on 2026-08-31 after a critical evaluation that redid the measurements.** Three
> corrections, and the first is mine: the showcase number (§3) was wrong because of a filter I
> applied and did not declare. The error hid a design requirement that is now §3.1 —
> **discriminating power**. The build order (§9) was also wrong. The diagnosis of §§1, 2, 6 and 7
> was rechecked and stands.

---

## 1. The problem, measured

The harness says whether a **declared route** to a destination exists. It does not say whether
the assertion is true — and `RC-T-126` measured this with an experiment I reproduced:

| closed form declared in the effect | verdict |
|---|---|
| `[p² − 22p + 81 + 4a²]/1536` (true) | `plan_found`, 3 steps |
| `[p² − 999p + 7 + 13a²]/1000` (invented) | **`plan_found`, 3 steps** |

Identical outputs. The cause is in `motor.py`: the applicability of a method is
`set(pre) ⊆ set(afirmado)` — **string comparison** — and the success criterion is a phrase the
input's own author wrote as the effect of one of their steps. Closing the destination is
re-finding one's own phrase.

This is **not a defect of the engine**. It is what it does by design. The defect was one of
reading: I wrote in the canonical dossier of `C-074` that the case/control pair gave content to
the verdict.

---

## 2. Why not a language model — measured, not assumed

Probe with the local Ollama, on 2026-08-31:

| route | result |
|---|---|
| `qwen3-embedding:0.6b` — right subject × foreign subject | 0.6956 × 0.3404 — **separates** |
| `qwen3-embedding:0.6b` — right formula × invented, **same citation** | 0.6956 × 0.6530 — **does not separate** (0.04 is noise) |
| `qwen3:0.6b` as judge, temp 0, 3 rounds | `SIM` for all three variants, including `/1537` × `/1536` |

A judge that says yes to everything is **worse than none**: `resumo.json` would start saying
"checked". It would be trading one false backing for another — exactly the defect `RC-T-126`
just brought down.

---

## 3. The proposal

**Stop comparing prose with prose. Make the effect evaluable.**

Today the effect is a phrase:

```json
"efeitos": ["P5: c_4(P_p)/(p(p-1)) = [p^2 - 22p + 81 + 4a^2]/1536, forma fechada polinomial em (p, a)."]
```

In the proposal, it is an assertion with a form:

```yaml
forma: igualdade
esquerda: c4 / (p * (p - 1))
direita: (p^2 - 22*p + 81 + 4*a^2) / 1536
sobre:   research/tarefas/T-095/outbox/dados-contagens.csv
colunas: { p: p, a: a, c4: c4_M0 }
dominio: p ≡ 1 mod 4, 5 ≤ p ≤ 409
```

Checking stops being *"does this text support that text?"* and becomes **executing**. There is
no judge: there is an evaluator.

### The test has been done — and the first version of this section was wrong

I evaluated the form of `C-074` against the CSV that `T-095` produced. **The correct numbers:**

| formula | match | fail |
|---|--:|--:|
| `/1536` | **39** | 0 |
| `/1537` | **3** | 36 |

The first version published `36 / 0` and `0 / 36`. **The error was mine and it is one of
method:** I applied a filter `p < 29` — the range where `c₄ = 0` — and **did not declare it**. A
number produced by an undeclared cut is the class `conclusao-alem-da-amostra` that this
repository tallies, and it appeared precisely in the section that sells the proposal.

Layer 1 of `T-138` also catches the `1537` — but because the digit does not appear in the cited
prose. **This one catches because the equality is false.** It is a difference of nature, not of
degree — and it remains so, with the right numbers.

**But the 3 that match with `/1537` are the finding, and it is bigger than the correction.**

---

## 3.1. Discriminating power — a requirement the first version did not have

The three rows that pass with `/1537` are these:

```
p=5,  a=1,  c4=0   → numerador p²−22p+81+4a² = 0
p=13, a=-3, c4=0   → numerador 0
p=17, a=1,  c4=0   → numerador 0
```

`0 = 0/1536 = 0/1537`. **They pass with any denominator.**

Hence the requirement, and it is the most important one in this document:

> An assertion can be **true on the data** while the data **have no power to distinguish** it
> from a false version.

If the CSV had only the three degenerate rows, `/1537` would come out **true**, the evaluator
would print `batem: 3, falham: 0` and nobody would know that it measured nothing.

**It is the failure of `RC-T-126` one floor up:** a verdict that looks like content and is not
content. This proposal exists to kill that class of error and recreated it in its own showcase.

**Therefore, in the format from the start and not as a later improvement:** the evaluator
reports `verdadeiro`/`falso` **and** the discriminating power — how many rows actually separate
this assertion from a tampered variant. A cheap way to measure it is the one the case itself
suggests: evaluate the assertion and a **perturbed variant** over the same rows, and count in
how many the two diverge. A row where they do not diverge measured nothing, and must appear as
such.

Without this, `verdadeiro` goes back to being weak backing — with better syntax.

## 4. The minimal vocabulary

Four forms cover what was measured in `T-139`:

| form | what it declares | example from the registry |
|---|---|---|
| `igualdade` | two computable sides | `C-074`, `C-075`, `C-079`, `C-100` |
| `limiar` | a computable side against a number or order | `C-001`, `C-076`, `C-110` |
| `contagem` | quantity over a declared set | `C-041` (`0 violações em 50,8M`), `C-095` (`colisões=0`) |
| `escala` | magnitude that an artifact reaches | already implemented, see §7 |

And a declared verifier: the data file, with the column mapping. Without it the assertion is not
evaluable and **that must be sayable** — an assertion without a verifier is the current state,
and the format cannot hide it.

And, by §3.1, a **perturbation** field: the variant against which to measure discriminating
power. For `igualdade` it is natural (tweak a coefficient); for `contagem` and `limiar` it has to
be thought through, and that is part of the design work and not an implementation detail.

---

## 5. On "inferring" — and where a model would fit without risk

Nobody writes the structured form of 630 entities by hand. The two halves separate well:

- **inferring** the candidate structure from prose — it is *parsing*;
- **evaluating** the structure — deterministic, and it is where the truth lives.

**The asymmetry is the point:** if a model ever enters, it **proposes structure and judges
nothing**. A wrong proposal fails at evaluation. A bad parser costs time; a bad judge costs
correctness.

And a good part of the inference needs no model: `auditar-escala.js` already extracts
magnitudes from prose by grammar (`10⁷`, `50.8M`, `1.018.997.864`) and that is how it found
that `C-041` claims 50.8M with an artifact that reaches 6.2e5.

---

## 6. Scope — 60 of 80, and the 20 that stay out

Measured in `T-139`, with the rule written before classifying:

| form | claims |
|---|--:|
| `igualdade` | 32 |
| `limiar` | 11 |
| `contagem` | 17 |
| **no executable form** | **20** |

**The 20 do not enter, and that is a result.** No language evaluates *"the barrier is
fundamental, not technical"* or *"the Resonator Law governs SAT→UNSAT"*. For them the opinion
rite remains the instrument — and **knowing which the 20 are is already worth something**,
because today the registry treats the 80 as if they were of the same nature.

---

## 7. The real blocker is not the grammar — it is the data

`T-139` measured the second column: **of the 80 claims, only 9 cite an artifact that exists on
disk**, and of those only 5 are of executable form.

The cause: the code artifacts **did not survive the deletion of `legacy/`** on 2026-08-26.
`fontes-legadas/` preserved the **547 origins declared in the manifest**, which are documents;
the code was never declared, so it was not copied. It is in git (`329f324e^`), not on disk — and
*recoverable by commit archaeology* is not *regenerable by a third party*.

**Consequence for this proposal:** a perfect language, built today, would evaluate **5** claims.
The `C-074` test only worked because `T-095` produced the CSV **in this layer**.

---

## 8. Boundary with the harness — and the first version got the argument wrong

**The conclusion of this section did not change. The reason changed entirely**, and the right
reason turns the boundary into a decision that the first version did not even formulate.
Finding 3 of `RC-PROP-LINGUAGEM-ASERCAO`.

### What the first version said, and why it does not hold

> *"Mixing them inside the same engine would recreate the confusion that `RC-T-126` dismantled:
> someone reading `plan_found` as the truth of the claim."*

That argument does not survive today's code. `research/ferramentas/harness/motor.py` **already
mixes**, and nobody claims that this recreated confusion:

```
:528   citacoes = conferir_citacoes(metodos)      # T-135  — na PORTA
:530   numeros  = conferir_numeros(...)           # T-138  — camada 1
:537   rel      = busca(...)                      # o motor
:538   codigo, veredito = audita(prob, rel)       # auditor, em SUBPROCESSO

:548   r["auditor"]  = {codigo, veredito}
:551   r["citacoes"] = citacoes
:552   r["numeros"]  = numeros
```

Reader confusion is solved with **distinct verdict fields** — which `resumo.json` already has —
and not with a tool in another repository. A language would be the fourth field, not the first.

### The argument that actually sustains the boundary

`audita()` runs in a subprocess and receives **only `spec.json` and `report.json`**. Nothing from
disk — and the function's own comment explains why: *"o auditor tem de poder discordar do motor,
e dividir processo com o código sob auditoria é como isso deixa de ser verdade"* (the auditor
must be able to disagree with the engine, and sharing a process with the code under audit is how
that stops being true).

An assertion evaluation reads a CSV whose path **is not in the spec**. Therefore:

> **the independent auditor has no way to re-derive `verdadeiro`.**

By this archive's rule, that makes `verdadeiro` a **self-report** — exactly of the nature of
`r["citacoes"]` and `r["numeros"]`, which today already sit beside the audited verdict without
ever passing through it. That is what `OP-546` records.

### The decision this opens, and that the first version did not formulate

The real boundary is not *"harness or a tool of its own"*. It is **"does the auditor see the
data?"** — and the answer forks:

| | the data | consequence |
|---|---|---|
| **A** | enters the declared corpus, content-addressed | the evaluation **is auditable**: it gains a mirror rule and a forgery, and fits **inside** the harness like any other capability |
| **B** | stays outside | `verdadeiro` has to be labeled a self-report, and never counts as audited |

**Route A dissolves the blocker of §7 in the same problem.** *"The artifacts did not survive
`legacy/`"* and *"the auditor does not see the data"* are the same sentence said twice: **the
data is not a declared corpus.** Fixing the declaration closes both — and it is the same step 1
of §9, said in a way that resolves more.

And it is cheap to test where this proposal already tested: the `C-074` CSV is **4819 bytes and
39 rows**. It fits in a spec without effort.

**This proposal does not decide between A and B.** The decision is the owner's, and both remain
defensible: A pays a data declaration and gains audit; B is cheaper and accepts that the verdict
is never audited. What the first version did was choose B **without knowing it was choosing**.

### What remains, with the reason corrected

- the **external engine** (`harness/versoes/<id>/`) stays frozen — it is a copy with provenance,
  and altering it would break the ability to run yesterday's input on yesterday's engine. This
  holds on both routes;
- the **driver** (`harness/motor.py`) may grow with deterministic checks — which is what `T-135`
  and `T-138` did, and where route B would live;
- route **A** is not "feeding the harness later": it is declaring the data and letting the
  evaluation be born auditable, under the same regime of mirror rule and forgery as every
  capability of the engine.

---

## 9. Proposed build order

**All four steps are behind step 1, and the first version said only 3 and 4 were.**

1. **Decide the fate of the artifacts** that left with `legacy/`. It is a decision, not code, and
   **nothing moves before it**.
2. **Extend `auditar-escala.js`** — which is already a one-dimensional language, with grammar and
   proven value. **But it does not run today:** executed on 2026-08-31 it returns
   *"varredura incompleta: raiz resolvida = fontes-legadas"*, and the message itself explains
   that only the 547 declared origins are there, not the legacy tree. Calling this step "cheaper"
   without saying so was an error of the first version: it too depends on step 1.
3. **`igualdade`** — the big target, 32 claims, and where evaluation has the power that no
   textual-checking layer has. It is born with the perturbation field of §3.1.
4. **`contagem` and `limiar`** — later, with what the first two teach, and with the perturbation
   of each form decided.

---

## 9.1. A liability that is not this proposal's and cannot stay as a footnote

`T-139` §3 recorded, and the first version of this document treated as a logistical detail of
the lack of data:

> *"On 21 Aug I named `np_cm_transition.cpp` in the `C-020` cell to close `RC-C-020`, and
> **recompiled and ran** `auditoria_r_crivo.cpp` to close `RC-C-043`."*

Both left the tree on 26 Aug. **This is not about the language.** It is that **two already
closed opinions rest on artifacts that nobody can run today** — and the closing of each asserts,
in writing, that the evidence is regenerable.

It is an open liability now, with or without a new language, and deserves an object of its own.
It is proposed in `PROP-T-139` as a task of decision on the artifacts; the cut of **closed
reviews resting on an absent artifact** is narrower and more urgent than that one, and still has
no owner.

## 10. What can go wrong, and it is honest to say so beforehand

- **The 60/20 classification is the judgment of a single actor.** `C-078` and `C-108` stayed on
  the border — they have an executable part inside a qualitative statement, and I classified by
  the main predicate. The opposite reading is defensible and moves the number that sustains this
  proposal;
- **evaluating is not proving.** An equality that holds on 36 primes remains a truth about 36
  primes. The language eliminates transcription error and the tampered formula; it **does not**
  raise rigor, and reading `verdadeiro` as `R3` would be the same reading error again, with
  better syntax;
- **a new format is new debt.** If the language covers fewer claims than it costs to maintain,
  the right outcome is not to build — and `T-139` was written to allow that outcome;
- **what this section did NOT foresee, and the review of 2026-08-31 found:** that **the
  evaluator itself needs to be auditable, and not just correct**. §10 anticipated error in the
  classification, in the reading of rigor and in the maintenance cost — and not that the
  evaluator's output could assert `verdadeiro` over rows that distinguish nothing. The correction
  became §3.1. The lesson that remains is that **every new checking layer must be born declaring
  what it does not measure**, because that is exactly what was missing in the harness, missing
  in layer 1 and missing here.
