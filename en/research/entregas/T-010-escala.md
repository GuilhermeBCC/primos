---
id: ENT-T-010
tipo_documento: avaliacao.auditoria
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa: T-010
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# T-010 — scale sweep over the 79 claims

*(English translation of `research/entregas/T-010-escala.md`. The Portuguese original is the record and the one the validator reads; front matter, ids, paths, verdict labels and code blocks are unchanged.)*

## Deliverable 1 — the citation of `C-041`

Proposal: add `validacao_v2.cpp` to the evidence. `π(10⁹) = 50.847.534` and the source declares
`NIC_LIMIT = 1000000000`. It does not change statement, state, rigor or type. Applying it is an
act of the owner.

## Deliverable 2 — the tool, and what it found

`research/ferramentas/auditar-escala.js`. It compares the largest magnitude asserted in the
statement with the largest **declared** limit in the cited source. It executes nothing:
executing would change the question.

| verdict | n |
|---|--:|
| `nao_alcanca` | **1** |
| `nao_verificavel` | 78 |
| `alcanca` | 0 |

The only finding is `C-041`, which was the known case:

```
[NAO ALCANCA] C-041: enunciado afirma 50.8M (5.08e+7); o artefato citado alcanca
              6.20e+5 primos, de um limite 1.00e+7 (limite nomeado)
```

## The tool got its own case wrong, and the fix is the most useful result

The first version returned **`alcanca`** for `C-041` — the exact case it was built for. Cause:
it took the **largest numeric literal** in the source, and `frente_a_nicolas.cpp` contains a
`1e18` that is not the sweep limit. The script sweeps 10⁷; the tool read 10¹⁸.

Two fixes, and both are general:

1. **a named limit takes precedence.** `LIMIT`, `NMAX`, `BOUND` are a declaration of the
   author's intent; a loose literal is noise. When there is a named one, only it counts;
2. **units.** The claim counts **primes**; the source declares a limit in **x**. Comparing the
   raw numbers compares different things. When the statement speaks of primes, the effective
   reach is `π(limit)`, not the limit — in the case of `C-041`, 6.2×10⁵ and not 10⁷, and the
   real distance is 82×, not 5×.

Without the second fix the tool would get `C-041` right for the wrong reason.

## The 78 `nao_verificavel`, by cause — and why this is not a silent failure

| cause | n |
|---|--:|
| statement asserts no numeric magnitude ≥ 1000 | 62 |
| artifact found, but declares no literal limit | 6 |
| evidence cites no executable artifact | 4 |
| **cited artifact does not exist in the repository** | **3** |
| evidence cites a document, not code | 3 |

> **Corrected in review.** This section said "the real coverage is 17 claims, not 79".
> **That is wrong, and off by 17×.** Seventeen claims assert a magnitude; of these, sixteen
> fall by another cause before any comparison. **A single claim was actually compared** —
> `C-041`.

**The real coverage is 1 claim in 79.** The tool compares asserted magnitude with declared
reach, and only one claim in the corpus has both sides available.

It is uncomfortable and it is the right number. The irony is worth recording: the deliverable
about the tool that detects a magnitude asserted beyond what the artifact supports claimed a
coverage 17× larger than the measured one. The same defect, on the same page.

The 62 without a magnitude are out of scope by construction. **The other 16 are the real
finding of this sweep:** claims that assert a number and whose evidence does not allow
checking — three cite a nonexistent artifact, four cite no executable, three cite a document,
six have an artifact with no declared limit.

**The 3 with a nonexistent artifact are an adjacent finding** — same family as `OP-006` (dead
path), harvested for free by this sweep.

## Acceptance criterion, checked

- ✅ runs over the 79 and reports per claim, with the reason;
- ⚠️ **coverage of 1/79** — the tool meets the criterion, and the criterion reveals that almost
  nothing in the corpus is auditable by this route;
- ✅ no silence: every uncertainty becomes `nao_verificavel` **with a named cause**;
- ✅ acceptable false positive — none occurred, and the false **negative** that did occur was
  found and fixed.
