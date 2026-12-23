---
id: REV-T-024
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-024
severidade: menor
estado: aberta
origem: parecer de merito sobre research/tarefas/T-024/outbox/resultado.md e outbox/auditoria-fidelidade-kum.md, papel revisor-critico
ator: agente-3
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# Merit opinion — T-024

*(English translation of `research/entregas/T-024-revisao-critica.md`. The Portuguese original is the record and the one the validator reads; front matter, ids, paths, digests, line numbers and code are unchanged.)*

**Verdict.** The deliverable **stands as written**. I attacked every quantitative assertion and
none fell: I recomputed the three SHA-256 digests, the composition of the list, the `endsWith`
of the two prepared files, the single-population property of the 13 rows, the precedence gate
against `REGISTRY.md` and `P-008`, and the count of non-`.md` files — **everything matches**.
Two `menor` findings and two `observacao` remain, and none alters the conclusion. **Not having
found a blocking defect is a result, not an endorsement**: this deliverable asserts
transcription fidelity, and that is all I confirmed.

## Contract and execution

| promised (task criteria) | measured by me, independently | gap |
|---|---|---|
| verbatim body, `dest.endsWith(orig)` file by file | `true` in 2/2 (2417→3152 and 2575→3272 bytes) | see finding 1: the check is not independent of the tool |
| SHA-256 digest of the source recorded and checked | `8dccb7c6…65` and `34efda7f…5d` recomputed from the live sources; they match the prepared file, the bundle's frozen copy and the assembly's pre-registration | none |
| no historical ID renumbered | `KUM-01-topologia-p-adica-kummer`, `KUM-log-pesquisa`; neither basename matches a historical ID pattern | none |
| no epistemological field attributed | grep for `status`/`rigor`/`validade`/`classe` in the two sources: **zero** self-declarations; prepared headers identical to the precedent `CTB-N-001` | none |
| no write to `obsidian/` | `git status --porcelain`: zero entries under `obsidian/`, `research/linhagens/`, `research/migracao/propriedade.md` | none |
| audit recorded in `research/migracao/auditorias/` | it is in `outbox/`; the directory still has no KUM file | see finding 2 |
| do not advance to `validada` / `migrada` | state stayed `em_revisao`; legacy authoritative | none |

Checks the deliverable asserted and that I also redid from scratch: list with 13 rows, 2 `sim`
/ 11 `nao` / 0 `talvez`, 13 of 13 pointing to the same lab (`OP-048` indeed does not bite); the
lab has 16 files, 13 `.md` classified and **3 non-`.md` absent from every inventory slice** — I
confirmed that `script_multidimensional_kummer.py`, `estado-operacional.json` and
`ledger.jsonl` appear in no `.jsonl` of `research/migracao/inventario-bruto/`.

Precedence gate, checked against the sources and **not** against the executor's summary:
`REGISTRY.md` line 204 records `C-073` ✅ with `41.6% → 1.5%` over 12 scales, and the
transcribed document carries `41.61%` at `N=10`; `P-008` is in `propostas_arquivadas/` with
`Status: APROVADA PELO RED TEAM`, and the numbers of the refutation of the exponential model
(`λ` falling from `0.0530` at `N=40` to `0.0264` at `N=120`) are there, literal. The originality
searches also reproduce: `cubefree`, `K-free`, `simplexo`, `p-adica` and `p-ádica` give **0** in
`REGISTRY.md`, `RETRACTIONS.md` and `STATE.md`.

## Findings

**1 — `menor` — the `endsWith` is an invariant of the tool itself, and the audit presents it as verification.**
Audit §2 displays the `dest.endsWith(orig)` column as evidence of fidelity in 2 of 2. But
`preparar-linhagem.js` **aborts** if that condition does not hold (line 144,
`if (!fs.readFileSync(destAbs, "utf8").endsWith(conteudo))`). A true `endsWith` after execution
is therefore a consequence of the tool not having failed — it is not an independent
measurement. The evidence that really carries weight is another one, and it is there: the
SHA-256 of the source checked against the assembly's pre-registration **and** against the
bundle's frozen copy, three sides that only coincide if the source did not change between
assembly and execution.
*Smallest fix:* audit §2 marks the `endsWith` column as a **tool invariant** and names the
triple live-source × frozen-copy × pre-registered-digest as the independent evidence. No number
changes.

**2 — `menor` — acceptance criterion 8 is literally unmet in the deliverable.**
`research/migracao/auditorias/` still has no KUM file. The executor could not meet the
criterion: writing there is outside `outbox/`. It named the impossibility and pointed to `OP-041`
(open; same defective emission in 11/11 migration tasks), and the audit header already declares
the intended canonical destination (`kum-preparada-2026-08-14.md`). Recorded so that the
criterion is not marked as satisfied before it is.
*Smallest fix:* the `revisor-integrador` moves the file in act 2, together with `aplicar`. It
opens no new opportunity — `OP-041` already is that.

**3 — `observacao` — the correction the red team already applied does not travel with the document.**
`KUM-01-topologia-p-adica-kummer.md` carries, verbatim, *"decai exponencialmente"* and
*"comprovando o **Teorema da Densidade Nula Multidimensional**"*, besides `O(N^{-0.415})`. Both
have already been touched: the `P-008` red team refuted the pure exponentiality, and the `P-012`
audit downgraded `C-094` (`O(N^{-0.415})`) to 🟡 — *"empirical fit without closed form →
empirical power law **R2**, not a Proven Theorem"*. That knowledge exists **only** in
`outbox/resultado.md` §3, which does not go to the canonical surface. Whoever reads the prepared
file after integration sees proven-theorem language with no pointer to the downgrade. The
executor acted correctly in not annotating — annotating is exactly what criterion 5 forbids. The
risk belongs to whoever classifies in the `migrada` phase, and that is why it is an observation
and **not** a block.
*Smallest fix:* the `revisor-integrador` or the `curador` ties `C-073`, `C-094` and `P-008` to
the prepared file in the act of canonical classification, where attributing state is permitted.

**4 — `observacao` — `C-073` has two exponents, and the deliverable cited both without comparing them.**
The result §3 says `O(N^-1.5)` (correct: it is the one in `REGISTRY.md`) and, three paragraphs
later, `O(N^-1.44)` (also correct: it is the one in the approved `P-008`). Each number is
faithful to its source; what nobody observed is that **the two sources disagree** about the same
measurement, and one of them is the confirmed claim that serves as the originality barrier. It
is not a defect of the transcription — it is a defect of the legacy, which this task exposed.
*Smallest fix:* none in this deliverable. Recorded in `OP-051`.

## Rival explanation

The cheapest explanation that would produce exactly this result is: **"the digests match
because the tool copied bytes and then checked its own copy — the audit measured
`preparar-linhagem.js`, not the migration."** It is partly true, and it is the origin of finding
1: the `endsWith` column is circular. **But it does not survive whole**, and for a verifiable
reason: the digest of the source was pre-registered by the **assembly**, by a different actor
(`agente-1`, event 000004), before the tool ran, and the frozen copy in `bundle/arquivos/` is a
third independent exemplar. I recomputed the three sides now, after the delivery: they coincide.
A copy that checks itself does not explain a coincidence with a value recorded by another actor
at another time. The rival explanation falls.

Second rival, about the precedence gate: *"the executor described `C-073` from the summary the
bundle gave it, not from the source."* It also falls — the citations match literally with
`REGISTRY.md` line 204 and with the body of `P-008`, including the numbers `0.0530`/`0.0264`,
which do not appear in `REGISTRY.md` and exist only inside the archived proposal.

## What did not fall

- **The choice to prepare the whole `LOG_PESQUISA.md`.** I attacked it from the opposite side:
  migrating the whole file imports into the canonical surface the scaffolding of a rite being
  discontinued. The executor's defense resists, and resists by asymmetry of reversibility —
  transcribing too much is correctable in the next phase, transcribing too little erases legacy
  without a trace, and no digest would audit the cut afterwards. Besides, the inventory's
  `motivo` is not a normative criterion of the task: the acceptance criteria are, and criterion
  2 demands the whole file. Correct decision.
- **The migration of a `populacao: operacional` document.** I suspected a scope deviation,
  since the objective says *"scientific documents"*. I measured: 52 of the `migrar=sim` rows in
  the whole corpus are `operacional`. It is the norm of this migration, not an anomaly of this
  task.
- **`estado_documental: em_revisao` in the prepared header.** I tested whether it was a
  disguised epistemological attribution. It is not: it is documental state, identical to that of
  `CTB-N-001`, an already integrated lineage.
- **`0 com declaracao de estado transcrita`.** Confirmed against the sources: neither
  declares status, rigor or validity **about itself**. The two adjacent traps (`## Estado atual`
  of the lab; yellow `C-094`) were correctly identified as declarations about something else.
- **`npm run research:preflight`** passes: `1462 documentos, 1462 IDs`.

## Decision on the executor's proposal

The executor recorded **one** proposal, in `outbox/resultado.md` §6 and not in
`outbox/propostas.md` — and I checked that it was right about the channel: the bundle's
allowlist lists 5 files and none is `propostas.md`, and
`propor.js listar --task-dir research/tarefas/T-024` returns **empty**. It is the second
instance of `OP-036` (the first was T-033), and it is worth counting it as recurrence, not as an
isolated case.

**Proposal P1 — "the classification expresses a curation intent that no role executes":
refused as a task, converted into an opportunity.**

1. *Does it have a death criterion?* **No** — it brings two decision routes, no measurement that
   would make it fail. I did not write one for it: the criterion belongs to whoever proposes.
2. *Is it of this research?* **No** — it belongs to the migration flow, not to the Kummer lab.
3. *Does it arise from the result?* **Yes** — it arises from the conflict measured in this task,
   and points to the exact inventory line that requested it.

Two negatives suffice. **Refused as a task; recorded as `OP-050`**, which is the destination the
role prescribes for a proposal of another scope. The merit of the observation is real and is
fully preserved in the opportunity, now with a written death criterion.

## Opportunities

- **`OP-050`** — the `motivo` field carries a partial-migration intent that no tool executes or
  records (executor's proposal P1, converted).
- **`OP-051`** — confirmed `C-073` carries two materially distinct exponents: `O(N^-1.5)` in
  `REGISTRY.md` against `O(N^-1.44)` in the red-team-approved `P-008` (finding 4).
- I opened no opportunity for findings 1 and 2: 1 is a one-sentence fix in the audit itself, and
  2 is already `OP-041`.
