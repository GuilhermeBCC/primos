# Worktree `classificar-linhagens`

*(English translation of `docs/historico/LEIA-ME-WORKTREE.md`. Historical record; paths and ids unchanged.)*

**Branch:** `migracao/classificar-linhagens` · **created on:** 2026-08-31 · **base:** `main` at `5a981ca0`

## Why this worktree exists

Owner's order on 2026-08-31, after the owner corrected the understanding of `fontes-legadas/`:

> *"the legacy sources were supposed to be just knowledge that was passed from the legacy to the new
> project — it should be in the knowledge files with the proper classification"*

The owner is right, and the half that is missing is the **classification**. Classifying 630 entities touches the
canonical surface en masse (`research/linhagens/`, `research/migracao/propriedade.md`), and the
pipeline runs on `main` every ~15 minutes. Two hands writing the same ledger is the defect
this separation avoids.

## What stays on each side

| | where |
|---|---|
| **task record** (`T-133`) | `main` — the ledger is the visible surface for the flow |
| **the work** (reading, classification, churn) | **here**, on this branch |
| delivery | comes back by merge |

## What is already measured, and does not need to be remeasured

- **547 of 547** origins declared in the manifest are already cited by some document in
  `research/linhagens/` — there are **548** documents. **The transfer of knowledge happened.**
- **0 of the 548** carry `rigor`, `estado_epistemico` or `tipo_enunciado`. And not by oversight:
  each one's header declares that the `preparada` phase **transcribes and does not attribute**.
- phases of the 630 lines: **256 `preparada`, 374 `validada`, 0 `migrada`**.
- each lineage carries in its own header `origem legada:` and `digest da origem:` — **the
  provenance already lives inside the knowledge**, and that is why the manifest's column
  is redundant with it.
- **a `migrada` line may drop `origem_legada` and `hash_legado`, and the validator accepts it.**
  Checked in a temporary root: dropping only one of the two, or pointing at a nonexistent file, is
  refused. **This is the path that frees `fontes-legadas/`, and it does not require changing norm.**
- `fontes-legadas/` has **700** files and the manifest declares **547** origins: **153 have no
  line at all**. Their destination is a separate decision.

## The complete path, for whoever picks this up later

1. **classify** each lineage (`tipo_enunciado`, `rigor`, `estado_epistemico`) — the real
   work, and `T-133` first measures whether it fits in a batch;
2. **promote** to `migrada` — `migrar.js promote`, written by `T-128`, with four gates;
3. **drop** `origem_legada` and `hash_legado` on the promoted line;
4. when the 630 are like this, `fontes-legadas/` is left without reference and may go.

`T-133` is only step 0: **measure before deciding the plan.** Classifying in batch without knowing the
proportion of derivable versus judgment is the risk it exists to avoid.

## Rules of this branch

- do not work on `main` from here;
- do not promote any entity until `T-133` delivers the number;
- `validar.js` and `npm test` hold here equally: the branch is not a free area.

## Update — 2026-08-31, same day: step 1 happened

The owner corrected the framing by `/goal`: *"no need to run anything, if you need proof or to
run some file indicate it in the knowledge file"*. That unblocked exactly the 44%
that `T-133` had locked as "not classifiable" — they do not need a definitive judgment,
they need a **proposed and honest** classification, with what is missing named.

Result: the **547** lineages (`preparada` + `validada`, excluding `C-*`/`R-*`, which already have a
classification by their own track) received a proposed-classification block in the body —
never in the front matter, never over the transcription. Full detail, numbers and the rules of the
classification engine: **[`CLASSIFICACAO-2026-08-31.md`](CLASSIFICACAO-2026-08-31.md)**.

`validar.js` passes, `npm test` 239/0. Each file gained an entry in its `.log.md`.

**What this changes in the path of the section above:** step 1 is done, as a *proposal*. What is left is to
confirm (reviewer) and then steps 2–4 proceed as they were.
