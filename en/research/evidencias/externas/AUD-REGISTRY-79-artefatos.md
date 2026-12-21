---
id: AUD-REGISTRY-79
tipo_documento: avaliacao.auditoria
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: obsidian/brain/REGISTRY.md
criado_em: 2026-08-12
atualizado_em: 2026-08-12
---

# AUD-REGISTRY-79 — does the Evidence column of the 79 claims point to an artifact?

*(English translation of `research/evidencias/externas/AUD-REGISTRY-79-artefatos.md`. The Portuguese original is the record and the one the validator reads; front matter, ids, file names, claim ids and commands are unchanged. Dots used as thousands separators in the original, such as 12.346, are kept.)*

A sweep made on 2026-08-12 at the owner's request, outside the task flow. Origin: the delivery of
`T-032` measured that `C-020`, `C-043` and `C-097` have no regenerable artifact and proposed measuring the 79
instead of discovering three at a time.

## 1. Criterion — and it is the norm's, not mine

`AGENTS.md` §2.5, condition 1: a regenerable artifact is **script + command + output**, a complete formal
proof, **or a published source**.

The Evidence column of `REGISTRY.md` is a table cell and does not hold the three parts. What
it can carry, and what this sweep measures, is the **locator**: a file name, a
path, or a published source. Without a locator, condition 1 has nowhere to start from.

Measured: `lib/registry-parser.js` over `obsidian/brain/REGISTRY.md`, with an index of all the
files of the repository to check existence on disk.

## 2. The result

| class of the Evidence column | claims | % |
|---|--:|--:|
| names a **script** (`.cpp`, `.py`, `.js`, `.cu`, `.exe`…) | 48 | 61% |
| names a **document** (`.md`) | 4 | 5% |
| cites a **published source** | **0** | **0%** |
| **prose, with no locator at all** | **27** | **34%** |

**One in every three claims points nowhere.**

The four that name a document: `C-001`, `C-108`, `C-083`, `C-084`.

**Zero published sources in the evidence column** — even though `C-017` cites LMFDB and `C-095`/
`C-098` cite OEIS A000088 in the **statement**. The published source appears in what the claim
*asserts*, never in what supports it.

### 2.1 Distribution by frontier

| frontier | without locator | total |
|---|--:|--:|
| F-03 | 2 | 2 |
| F-06 | 2 | 2 |
| F-01 | 3 | 4 |
| F-02 | 8 | 13 |
| F-05 | 3 | 7 |
| F-04 | 3 | 8 |
| F-07 | 3 | 8 |
| O-01 | 1 | 4 |
| F-08 | 1 | 10 |
| F-09 | 1 | 21 |

`F-03` and `F-06` are **entirely** without a locator. `F-02` — elliptic curves, the frontier
declared "MATURE" with a preprint ready — has 8 of 13.

## 3. A named artifact that does NOT exist on disk

Eight names cited, checked against the index of the whole repository and then by stem
search under any extension.

**Seven stems do not exist anywhere**, affecting **6 claims**:

| claim | cited file that does not exist |
|---|---|
| `C-095` | `proof_phase1_n8.py`, `proof_phase1_exhaustive.py` |
| `C-096` | `test_srg.py` |
| `C-097` | `algebraic_hierarchy.py` |
| `C-098` | `find_cubic_threshold.py`, `verify_fast.py` |
| `C-099` | `verify_fast.py` |
| `C-031` | `moeda.exe` |

**Two resolve under another extension, and are a citation defect, not an absence of artifact:**

- `C-030` cites `test_simpson.exe`; there exists `obsidian/brain/codigo/pesquisas/ponte_mat_cs/codigo/test_simpson.cpp`;
- `C-065` cites `v58_kangaroo_glv.c`; there exists a `.cu` in three paths.

> **§3 and §3.1 are corrected by §7. Read the erratum before using these numbers.**

### 3.1 The most concentrated finding

**`C-095`, `C-096`, `C-097`, `C-098` and `C-099` are five consecutive claims of `F-09`, all
`CONFIRMED`, and all five name Python scripts that do not exist in the repository.**

`F-09` is the frontier with the best apparent hygiene in §2.1 — 1 of 21 without a locator. The sweep
by name shows the appearance came from naming a file, not from the file existing. **Naming is
easier to audit than existing, and that is why it deceives better.**

`C-097` is one of the three entities with an open blocking opinion. `T-032` concluded, without looking at the
disk, that the record was not enough; the sweep adds that the cited file **is not there
either**.

## 4. Nine claims without a dossier in `propriedade.md`

`C-012`, `C-013`, `C-020`, `C-043`, `C-044`, `C-083`, `C-092`, `C-093`, `C-094`.

This is **not** a defect in itself: absence from the manifest means a legacy entity, and `OP-025`
decided that this is resolution, not failure. It is worth recording because `C-012` and `C-013` are the two
that the `REGISTRY` declares retracted in prose and confirmed in the table — the contradiction of
`AUD-ZETA23` — and neither has a dossier where the retraction could be annotated.

## 5. Limit of what this sweep asserts

**It measures the record, not the research.** A claim without a locator may have been produced by impeccable
work whose script is on disk under another name. What this audit establishes is
that **the record does not let one reach it** — and condition 1 of the bar is about being able to reach.

**The separation between prose that measures and empty prose is not decidable by machine.** I tried: an
automatic cut by presence of a digit or reference classifies 21 of the 27 as "measures something".
The cut is bad and I do not use it as a result — `C-020` falls in "measures" because *"3 unified
fronts"* contains a `3`, and `C-050` because *"799-line article"* counts lines of the article, not
observations. What is left is the raw number: **27 without a locator**, with no subdivision I can
defend.

**I re-executed nothing.** Existence on disk was checked by name and stem; I did not open the 48
scripts nor verify whether they produce what the claim asserts. A file existing is not the artifact
regenerating.

## 6. What this does not change

**No claim is reclassified by this audit.** It measures a property of the record, and
promoting or retracting goes through the bar of `AGENTS.md` §2.5 with the four conditions. What it
produces is the size of the liability: **27 without a locator, 6 with a cited and absent artifact**, against
79 claims of which 72 are marked `CONFIRMED`.

---

## 7. Erratum — 2026-08-12, after a git search at the owner's request

### Erratum 1 — the five of `F-09` do NOT lack an artifact; I classified by first occurrence

My sweep recorded the class of each claim by the **first** locator that matched, and
then reported the missing script as if the claim had no artifact. Wrong: **the five
cite a second locator, and it exists.**

| claim | cited script | second locator | exists? |
|---|---|---|---|
| `C-095` | `proof_phase1_n8.py`, `proof_phase1_exhaustive.py` | `TEOREMA_COMPLETUDE.md` §3 | **yes** |
| `C-096` | `test_srg.py` | `TEOREMA_COMPLETUDE.md` §8 | **yes** |
| `C-097` | `algebraic_hierarchy.py` | `TEOREMA_COMPLETUDE.md` §6, §8 | **yes** |
| `C-098` | `find_cubic_threshold.py`, `verify_fast.py` | `TEOREMA_COMPLETUDE.md` §7 | **yes** |
| `C-099` | `verify_fast.py`, and **`geng`** (published tool, nauty) | `TEOREMA_COMPLETUDE.md` §7 | **yes** |

`obsidian/labs_archive/ramsey_isomorfismo_5v/TEOREMA_COMPLETUDE.md` has 418 lines, with
definitions, four lemmas, a main theorem with a `### Proof` section, a counterexample for $n=9$ and
corollaries. It is not a loose note.

**What survives, and is more precise than what I had written:** what is missing is the
**computational** leg, not the whole artifact. And the distinction decides case by case:

- `C-095`, `C-098` and `C-099` assert **exhaustive counts** — 12.346 graphs and 76.208.835
  pairs; 12.005.168 graphs; 1.018.997.864 graphs in 84 min. A theorem in `.md` **does not
  regenerate a count**. For these three, the document does not replace the script, and condition 1
  still has nowhere to start from;
- `C-096` and `C-097` assert **structural facts** — FWL distinguishes Rook from Shrikhande;
  algebraic equivalence plus spectral barrier. That is the kind of thing a proof
  establishes, and the cited document may carry it. Checking requires reading §6 and §8, and it is a merit
  review, not this audit's.

### Erratum 2 — `C-031` has an artifact; it is the citation that is mangled

`moeda.exe` does not exist, but `obsidian/brain/codigo/pesquisas/ponte_mat_cs/codigo/dois_lados_moeda.cpp`
exists, with 12 KB and a date of 15/May — the same date as the claim. It is the third case of citation
defect with the artifact present, together with `C-030` (`test_simpson.exe` → `.cpp`) and `C-065`
(`v58_kangaroo_glv.c` → `.cu`).

**Corrected count: 3 citation defects, not 2.**

### Erratum 3 — "does not exist anywhere" was too strong

I searched the seven stems in the whole git history (`--all --diff-filter=ADR`): six
appear in no commit. But **the repository has 54 commits and the first is from 2026-07-14**,
*"Initial commit: versioned baseline"* — and the `F-09` claims are from 30/May.

So the correct reading is **"absent from the repository since it began to be versioned"**, and
not *"never existed"*. The scripts may have existed in May and been lost before 14/Jul. Git
does not distinguish the two cases, and I should not have written the strong version.

### What the erratum does not change

The numbers of §2 stand: **27 of 79 without any locator** and **0 citing a published
source** in the evidence column. None of those 27 has a hidden second locator, because
the class `PROSA` is defined by the absence of any match — the first-occurrence defect only affected whoever already
had one.

And the finding of form still holds, now better grounded: `F-09` looked like the
best-documented frontier (1 of 21 without a locator) and is the one with five missing scripts. **Naming
is easier to audit than existing** — and, as this erratum shows, counting locators is
easier than checking each one of them.
