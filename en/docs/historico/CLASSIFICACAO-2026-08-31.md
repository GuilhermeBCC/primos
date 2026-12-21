# Proposed classification of the 547 lineages — 2026-08-31

*(English translation of `docs/historico/CLASSIFICACAO-2026-08-31.md`. Historical record; vocabulary values, paths and numbers unchanged.)*

Direct order from the owner, via `/goal`: *"I want to insert the knowledge of the fonte-legadas folder into
/research, the files must be inserted with their level of verification (no need to run
anything, if you need proof or to run some file indicate it in the knowledge file)"*.

## What was done

All **547** lineages in `research/linhagens/` in the phases `preparada` (173) and `validada`
(374) — excluding the 80 `C-*` claims and the 13 `R-*` retractions, which already have a
complete classification by their own track (`migrar.js prepare-claim`) — received a
**proposed classification** block, inserted in the body of the document (never in the front matter, never
over the transcription block), with:

- `tipo_enunciado`, `estado_epistemico`, `rigor`, `originalidade`, `modo_sustentacao`;
- a line of **pending verification** naming the artifact to run when one was cited in the
  body, or saying that none was cited.

**Nothing was executed.** The classification comes only from what the body already transcribes: a mechanical label
(`Status:`, `Rigor: Rn`) when present, a prose signal when not, and the most honest default of the
taxonomy (`nao_testado`, `R0`, `nao_avaliada`) when neither exists.

## Why it is a "proposal" and not an attribution

`research/governanca/protocolos/migracao-entidade.md`: *"a prepared document does not carry an
epistemological field in the front matter"* and assigning a classification is **the reviewer's act**, not the
conversion's. This work was done by direct order, outside the reviewer role — for that reason each
block declares itself `**Classificação proposta — pendente de confirmação do revisor.**` and stays
in the body, never in the front matter. Confirming (or correcting) each one remains the work of
another actor.

## How the engine decided — rules, not new judgment

1. **A mechanical signal rules.** If the line `"o original declara:"` contains `Rn` or a recognized
   status label (`PASSOU`/`CONFIRMED`/`REFUTADO`/...), that value is **transcribed**, not
   reinterpreted.
2. **Container documents are not scanned for prose.** `REGISTRY`, `STATE`, `ROADMAP`,
   literature compilations and any document citing 6+ distinct artifacts aggregate
   third-party statements — labeling the whole document as if it were a single claim
   would produce noise (that is how the whole `REGISTRY` became "inconclusive" in the first
   draft, because "diverge"/"inconsistent" appeared in other people's sub-claims inside it).
   For those: `observacao` / `nao_testado` / `R0`, with a note explaining it is an aggregation.
3. **Prose, only in a single-claim document**, with a deliberately restricted lexicon
   (`sustenta`, `confirma`, `refuta`, `invalida`, `não bate`, `não reproduz`...) to reduce
   false positives.
4. **`condicional`/`pendente`/`preliminar` on the declared line** becomes an explicit caveat —
   an `"R3 CONDICIONAL"` is not treated as a clean confirmation.
5. **An artifact cited in the body** (`.cpp`/`.py`/`.js`/...) is listed by name in the pending
   verification — it is the direct answer to "if you need to run something, indicate the file".

## Numbers

| | |
|---|--:|
| population | 547 |
| structure errors | 0 |
| container documents (aggregation) | 52 |
| `estado_epistemico: nao_testado` | 207 |
| `apoiado_parcialmente` | 199 |
| `inconclusivo` | 53 |
| `apoiado` | 80 |
| `refutado` (mechanical signal of retraction/refutation) | 8 |
| `rigor R0` | ~223 |
| `rigor R1` | ~245 |
| `rigor R2` | ~51 |
| `rigor R3` (transcribed from the original) | ~28 |

The 8 `refutado` are a direct reading of a mechanical label of the original itself (e.g. *"Status:
Local strategy refuted"*), not inference — they retract no claim, they only name what the
document already said about itself.

## What this does NOT do

- it changes no phase in `research/migracao/propriedade.md` — all remain `preparada`/
  `validada`;
- it does not touch the 80 `C-*` claims nor the 13 `R-*` retractions (already classified by their own
  track; the 8 `C-*` without a dossier remain in the scope of `T-127`, on `main`);
- it does not decide the destination of `fontes-legadas/` — that remains `T-136` (created by the pipeline
  on `main` during this same session: decide the `hash_legado` gate);
- it does not confirm anything as a final attribution — every block is a proposal.

## Record

Each of the 547 files gained an entry in its companion `.log.md` (`appendHistory`), with the
reason written at length. `validar.js` passes (4550 documents, the remaining warnings are from
concurrent writing by the pipeline on `main`, not from this branch). `npm test`: 239 passing, 0
failing.

## Next step, for whoever reviews

Confirm (or correct) the proposals — in batch for the mechanical-signal cases (high confidence,
only transcription), document by document in the ~53% with a prose-only signal (they require reading),
and decide whether the ~44% with no signal at all (most of the `nao_testado`/`R0`) should indeed
remain so or whether some deserve the investigation that the `verificação pendente` names.
