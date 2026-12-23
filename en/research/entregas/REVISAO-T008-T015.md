---
id: REV-T008-T015
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-008..T-015
severidade: maior
estado: resolvida
origem: revisão das oito entregas, a pedido do dono
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# Review of deliverables T-008 to T-015

*(English translation of `research/entregas/REVISAO-T008-T015.md`. The Portuguese original is the record and the one the validator reads; front matter, ids, paths and numbers are unchanged.)*

## 0. The separation is compromised, and that is declared

The protocol separates who executes from who judges merit, and the reason is structural: *"the
critic who proposes the substitute thesis has stopped being a critic and becomes an interested
party, and the opinion loses value by construction"*. **I executed all eight and reviewed all
eight.** The owner asked for it that way.

There is no way to compensate for that by willpower. What can be done is what was done:
attack each deliverable trying to bring it down, and **measure** the quantitative assertions
instead of rereading the text that contains them. It was measurement that found the defects —
not reading.

Two deliverables were rejected and corrected; one gained a declared gap; one gained a caveat of
authorship. A review that approved all eight on the first pass would be evidence that the
separation was not only compromised, but abandoned.

## 1. Verdict

| task | verdict | what fell |
|---|---|---|
| T-008 | **rejected, corrected** | exclusion criterion was circular; the conclusion changed |
| T-009 | approved | — |
| T-010 | **rejected, corrected** | coverage overestimated 17× |
| T-011 | approved | — |
| T-012 | approved with a declared gap | the 34-feature condition was never measured |
| T-013 | approved | — |
| T-014 | approved | — |
| T-015 | approved with a caveat | the question is authored, not derived |

## 2. T-008 — the exclusion criterion did not survive

The deliverable justified excluding x=10⁹ as *"the only point beyond 3 deviations from the
cluster of the other nine"*. **I never computed that.** Computed:

| reference | z of −0.153 |
|---|---:|
| against the nine that exclude it | −17.88 |
| **against the ten** | **−2.81** |

The point only exceeds 3 deviations when measured against the set that already removed it. As
an exclusion criterion, it is circular — and the deliverable explicitly claimed to have
declared it *before* the refit.

**The replacement changed the conclusion, and for the better.** Leave-one-out over the ten
points: removing any of the nine others leaves the limit **positive** (+0.033 to +0.053); only
removing x=10⁹ flips it to −0.0289. The sign of the extrapolated limit is decided by **one
point in ten**.

The deliverable asserted `L = −0.0289` under a condition. The revised version asserts that
**the sign of the limit is not determined by these data**. Weaker, and it is the one the
diagnostic allows.

This also reinforces the verdict of `RC-C-043`: `C-043` must not assert any limit value, neither
the old nor the new.

## 3. T-010 — the coverage was overestimated 17×

The deliverable said *"the real coverage is 17 claims, not 79"*. Measured: **1 claim was
compared**. Seventeen assert a magnitude; sixteen fall by another cause before the comparison.

It is worth naming what this is: the deliverable about the tool that detects *a magnitude
asserted beyond what the artifact supports* claimed a coverage 17× larger than the measured
one. The defect the tool hunts, on the page that describes it.

The fix brought out the finding that was hidden behind the wrong number: **the 16 are the
result**. Claims that assert a number and whose evidence does not allow checking — three cite a
nonexistent artifact, four cite no executable, three cite a document, six have an artifact with
no declared limit.

## 4. T-012 — a gap the deliverable did not declare

The deliverable listed three limitations (degree not manipulated, no null, `R-06` not checked)
and omitted a fourth: **there is no 34-feature script in the lab**, so the condition that
`DOSSIE_C6.md` §2 accuses was never run. The table describes the trend, not the accused case.

**It does not overturn the conclusion** — the argument is that 1 feature already fails, and
that suffices against saturation. But omitting the gap made the deliverable look as if it
measured what it did not. Declared.

## 5. T-009, T-011, T-013, T-014 — what resisted the attack

- **T-009:** I searched for "Front A" across the whole code directory — it does not exist. The
  deliverable asserted that only two of the three fronts are named, and the assertion is
  confirmed;
- **T-011:** the citations by section and line check out in `TEOREMA_COMPLETUDE.md`. The finding
  about the reach of the proof is verifiable by reading §8 and stands as it is;
- **T-013:** both regimes were exercised — three ground truths come out `DIRETO`/`tautologico`,
  verified at composites; a control noise field is not flagged;
- **T-014:** the four lines of `REGISTRY.md` were read directly. The contradiction is textual,
  not interpretive.

## 6. What this review does not do

It does not check the mathematics of the legacy artifacts — it checks whether each deliverable
asserts what it measured. `RC-C-020`, `RC-C-043` and `RC-C-097` remain **blocking**: no
deliverable altered `obsidian/`, so nothing was fixed in the canonical record.

And it does not replace independent review. If any of these eight is used to move the canonical
record, it needs to pass through a critic who is not me.
