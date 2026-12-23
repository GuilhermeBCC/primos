---
id: DEC-003
tipo_documento: governanca.decisao
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# DEC-003 — decision on the ten open opportunities

*(English translation of `research/oportunidades/DEC-003-decisao-das-oportunidades-abertas.md`. The Portuguese original is the record and the one the validator reads; front matter, ids, paths, file names and numbers are unchanged.)*

The owner explicitly delegated: *"preciso que você decida da melhor forma sobre as OP abertas
/ o objetivo é ter um sistema confiável que gere descobertas novas"* ("I need you to decide in
the best way on the open OPs / the goal is to have a reliable system that generates new
discoveries"). This document records the decisions and the criterion that produced them. It
replaces `DECISOES-PENDENTES.md`, which existed precisely because the decision was still the
owner's.

## 1. The criterion, before the decisions

Two sentences govern everything below, and they come from the declared goal:

**Reliable** means that the record asserts only what the artifact supports. Where the evidence
already decides, decide now. Where it does not decide, **do not invent** — downgrade what is
asserted beyond what was measured and record the block.

**Generates discoveries** means that doubt does not become a note: it becomes a **task with a
death criterion**. An opportunity that stays open waiting for someone to think about it
produces nothing; the same doubt converted into an experiment with a declared failure
condition produces a result even when the result is "both hypotheses were wrong".

**The restriction I did not loosen:** nothing was written to `obsidian/`. The migration records
`hash_legado` for 461 entities and certified 374 as `validada` against those hashes. Editing the
legacy now would invalidate the certification that was just issued — the remedy would be worse
than any defect on this list.

## 2. What the system lacked, and which is the real fix

Before deciding case by case, a finding about the architecture, which `C-043` exposes better
than any other:

> an audit contradicting a claim stayed filed **as evidence for that claim**, and the claim
> remained marked `CONFIRMED` for three months.

Nothing in the system tied the opinion to the state of the entity. The `revisor-critico` role
existed, the protocol existed, the `avaliacao.revisao_critica` type existed — and none of them
**blocked** anything. An opinion that does not close a door is the same as an opinion that does
not exist.

**The door was installed.** `research/ferramentas/revisao-critica.js` issues and indexes
opinions; `validar.js` refuses any entity in the `migrada` phase that has an open opinion with
`bloqueante` severity. Lifting the block requires closing the opinion, not bypassing it. A test
covers the four cases: it does not block at `validada`, it blocks at `migrada`, it drops when
the opinion is resolved, and it does not block with `maior` severity.

This is what most increases reliability in this round. The individual decisions fix ten cases;
the door prevents the class.

## 3. A correction of mine, found while deciding

`OP-010` said that `auditoria_r_crivo.cpp` refutes `C-043`, and called this "the gravest finding
of the migration". **I reproduced the two fits outside the C++ before acting**, and the picture
is different:

| fit | L (limit) | RMSE |
|---|---:|---:|
| 10 points | **+0.034148** | 0.0195 |
| 9 points (without x=10⁹) | **−0.028887** | 0.00065 |

The audit prints that *"AMBOS contradizem"* (BOTH contradict). **Only the 10-point one
contradicts** — and it is the worse of the two by 30× in RMSE, because x=10⁹ is an obvious
outlier. The defensible fit gives the same sign as the claim.

Three consequences, and all change what I was going to do:

1. **`C-043` is not retractable.** The negative sign survives; retracting would assert that the
   statement fell, and it was the number that fell, not the statement. The "cheapest" exit that
   `OP-010` recommended was wrong;
2. **the claim's number is the limit of the bad fit with the sign flipped** — `|+0.034148| ≈
   0.034`, a five-digit coincidence. That is not weak evidence, it is swapped provenance;
3. **the audit has a defect of its own**, recorded as `OP-015`: the script is right and the
   script's summary is wrong. Running the artifact does not expose this — only comparing the
   output with the conclusion does. It is a failure that reproducibility alone does not catch.

I record this prominently because it is the kind of error the rest of this document exists to
prevent: I had written a conclusion stronger than the evidence supported, and only independent
verification brought it down.

## 4. The ten decisions

| OP | decision | destination |
|---|---|---|
| `OP-003` W₃, two causes | I do not decide which cause is real — I decide **how it is decided**: they separate by experiment | `T-012` |
| `OP-004` tautology detector | **minimal honest output**, not a full implementation | `T-013` |
| `OP-007` `C-020` | neither retract nor change the type: find the artifact or downgrade | `T-009` + `RC-C-020` blocking |
| `OP-008` `C-041` | the number **is right**; correct the citation and **sweep the class** | `T-010` + `RC-C-041` maior |
| `OP-009` `C-097` | **split**, and only if the barrier is an own result | `T-011` + `RC-C-097` blocking |
| `OP-010` `C-043` | **do not retract**; rewrite to what the data support | `T-008` + `RC-C-043` blocking |
| `OP-011` orphan retractions | separate correct-orphan from missing-link; do not touch the third | `T-014` |
| `OP-012` F-08 without a document | the claim list is **already resolved** by the projection; the prose is missing | `T-015` |
| `OP-013` 23 unlisted claims | **closed by a structural fix** | — |
| `OP-014` claim directly on an objective | **closed**: the model is right, the reverse index was missing | — |

### 4.1 Why only two close

`DECISOES-PENDENTES.md` §3 said: *"None of these is resolved by marking the opportunity as
closed without touching the cause"*. The rule holds, and that is why eight went to `em_tarefa`
and not to `encerrada`.

The two that close touched the cause, and touched it in the right place — not in the cases, in
their possibility:

- **`OP-013`** — reconciling 23 lists by hand would give the defect back at the next registered
  claim. The list of claims per frontier is now **generated** from the scope each claim declares
  (`projetar-espinha.js`). A derived list cannot be out of date with respect to the source: the
  defect ceases to be possible, instead of being corrected;
- **`OP-014`** — the architecture decision was taken: **a claim may link to a frontier or
  directly to an objective, and both forms are valid**. I checked before deciding that the 4
  claims of `O-01` are a different set from the 4 of `F-01`, so they are not badly scoped claims
  — forcing them through a frontier would create an artificial frontier. What was missing was
  the reverse index, and the projection now supplies it.

### 4.2 The three severities, and why `C-041` does not block

`C-020`, `C-043` and `C-097` received a **bloqueante** opinion: none of the three may have
authority transferred as it stands. `C-041` received **maior**: the statement holds, and the
defect is the link between assertion and artifact.

That distinction is what keeps the door from becoming bureaucracy. Blocking everything that has
a defect would stop the whole migration; blocking only what does not hold keeps the door
meaningful.

## 5. What these decisions leave open — on purpose

- **the mathematics of `OP-003` and `OP-004`.** I did not decide which cause produces the
  overfitting of W₃ nor whether the domain of `u` and `T₅` extends to composites. I have no way
  to, and deciding by authority instead of by measurement would be exactly the defect this
  architecture fights. What I decided was the design of the experiment and the death criterion;
- **the three retractions of category (c)** — `R-09`, `R-10`, `R-12`. Aligning them with the
  claims alters the canonical record, and `pendencias.md` already records them as blocked on
  scientific review. It remains the right answer;
- **the 51 OPs of the legacy ROADMAP**, the remaining **57 `talvez`** and the **branch merge**.
  None of them is an open opportunity in the queue, and the owner did not ask for a decision on
  them.

## 6. Limit of this decision

It alters no claim, retracts nothing, writes nothing to `obsidian/`, and closes none of the
eight referred cases — it creates the path by which they close. Eight tasks with declared
acceptance criterion, four opinions with a named smallest fix, and a door that prevents
promotion while the opinion is open.
