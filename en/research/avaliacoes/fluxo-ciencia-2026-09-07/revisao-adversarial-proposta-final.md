---
id: research.avaliacoes.fluxo-ciencia-2026-09-07.revisao-adversarial-proposta-final
tipo_documento: avaliacao.revisao_adversarial
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-09-07
atualizado_em: 2026-09-08
---

# Adversarial review of the final scientific flow proposal

*(English translation of `research/avaliacoes/fluxo-ciencia-2026-09-07/revisao-adversarial-proposta-final.md`. The Portuguese original is the record and the one the validator reads; front matter, ids, commands, file names, finding ids (B1, M1…), task ids, state names and numbers are unchanged. Decimal commas of the original are written as points. `DESPERTAR.md`, `PAPEIS.md` and `protocolos/` cited here are files later removed by `DEC-013`.)*

## Contract and execution

Object: `research/avaliacoes/fluxo-ciencia-2026-09-07/proposta-final.md`, bytes identified by `Get-FileHash -Algorithm SHA256` with digest `5cc73797092a5ada005f32df0b979fbafb7d47c19440eca5b684cb05cd7bcaa8`. It is the same digest that the delimited check of the earlier review examined; this opinion is a second reading, independent of that one.

Critical actor: an adversarial reviewer in a session separate from the one that drafted the proposal. Intellectual authorship: Guilherme Farias Lima. This document judges the merit of the design and its adherence to the code and norms it cites. It does not certify conformance, does not alter norm, does not rescope a task and does not authorize activating the pilot.

Method: (1) reproduce each number of the proposal by the command it cites; (2) check each normative reading in the file and line; (3) confront the parameters of the pilot with the observed cost of the three scientific cases that the base assessment identified; (4) locate, in the selector, where the scientific front really loses its turn. Facts below are command outputs or identified readings. Scenarios are conceptual refuters.

Commands executed:

- `node research/avaliacoes/fluxo-ciencia-2026-09-07/analisar.js` — totals of §2 of the proposal.
- `node research/avaliacoes/fluxo-ciencia-2026-09-07/contar-rondas.js` — script created in this review; it reads only the snapshot `medidas.json`. It estimates actor rounds by grouping consecutive events of the same `payload.ator` less than 45 minutes apart. It is a declared approximation of "service", not an exact measure.
- `node -p "require('./research/ferramentas/despertar.js').PRIORIDADE.map(f=>f.estado).join(' > ')"` — order of the bands.
- `Select-String -Path research/ferramentas/despertar.js -Pattern 'PRIORIDADE|tarefaAlvo|ignorarZeladoria|options.tarefa'` — the same code points the proposal cites.
- `Select-String -Path research/governanca/FLUXO.md,research/governanca/PAPEIS.md,research/governanca/DESPERTAR.md -Pattern 'zeladoria|ate o zero|--tarefa'`.
- `Get-Content research/governanca/papeis/diretor.md`, `.../revisor-integrador.md`, `.../zelador.md`, `research/governanca/protocolos/escalada-ao-dono.md`.
- `Get-Content research/zeladoria/*.md | Select-String '^estado:' | Group-Object` — state of the housekeeping queue in the live tree on 2026-09-07.
- `Test-Path research/tarefas/T-149/tentativas.jsonl` — whether T-149 ever received an order or refusal.
- `npm run research:preflight` — state of the gate.

## Verdict

The design continues to survive as a hypothesis to test, and the response to findings B1/B2/M1–M5 of the earlier review is faithful. **Activation with the parameters of §5 does not survive:** the budget is smaller than the cost of any of the three scientific cases observed, and the selection delta of §6 aims at the wrong band. With those two points as they are, the pilot ends "partial" or "not made viable" by construction, and the result measures the parameter, not the flow. The fixes are of parameter and diagnosis; they do not require a new layer of governance.

## Blocking findings

### B1 — The budget of 12 services is smaller than any scientific case observed

**Evidence:** `contar-rondas.js` over the snapshot, with the heuristic declared above.

| Case | Actor rounds | Without subagents | Distinct subagents | Calendar days | Returns |
|---|---:|---:|---:|---:|---:|
| T-108 (failed, 0 returns) | 9 | 9 | 0 | 12.7 | 0 |
| T-109 (concluded) | 14 | 14 | 0 | 13.3 | 2 |
| T-148 (concluded) | 31 | 22 | 9 | 2.8 | 7 |

The proposal counts in the same quota of **12**: preparation, execution, review, conformance, direction, redeliveries and **each subagent separately** (§4 and §5). Under that rule, the cheapest case observed, T-108, with no returns, would cost 9 in science alone. The only integrated case of the window, T-148, would cost 31. The preparation has not yet entered that count; see B2 and M2.

**Refuting scenario:** the chosen front follows exactly the rite that the proposal preserves and suffers a formal return, which §3 says is mandatory. Executor, critic and integrator return once each. The quota ends before the decision of continuity, the pilot closes "partial", and the final assessment cannot tell whether the flow failed or the quota was small.

**On the second limit:** in the 7 days before the snapshot there were about **143 rounds**, or **20 per day**, with **33 distinct subagents** active. With 1:1 alternation, the front would receive around 10 offers a day. The limit of 7 days is not what tightens; the quota of 12 is. The proposal presents the two as equivalent.

**Smallest fix:** (a) count the round of the responsible actor, not each subagent, aligned with `zelador.md`, which says that whoever answers for the round is the actor, not the subagent; (b) take the preparation out of the scientific quota, with a quota of its own; (c) fix the scientific quota by judgment anchored in what was observed, for example not less than T-148 without subagents, or declare that the pilot only admits a delivery without returns, which contradicts §3. It remains a design parameter; what changes is that it comes to be compared with the measured cost before being fixed.

### B2 — The selection delta aims at housekeeping, but the front loses its turn in the state bands

**Evidence of code:** `PRIORIDADE` in `despertar.js` is strict, in the order `devolvida > resultado_entregue > em_conformidade > em_revisao > executando > reivindicada > contexto_pronto > montando_contexto > contexto_pendente > criada`. `FLUXO.md` line 29 says that this is the exact order and the queue is of strict priority. Housekeeping is band 0, above all, per `FLUXO.md` line 43.

**Evidence of state:** in the live tree on 2026-09-07 the housekeeping queue has **0 open items** among 60 files (19 `promovida`, 41 `resolvida`). T-149, the only live investigation task linked to a lab, is in `criada`, the **last band**, with `prioridade: 3` and three days of aging, which puts it ahead of the other 27 `criada`. Even so, `Test-Path research/tarefas/T-149/tentativas.jsonl` returns false: in about **90 rounds** since its creation, no actor received an order about it nor was refused on it. What consumed those rounds were the earlier bands: in the snapshot there are 1 `em_conformidade`, 3 `em_revisao`, 1 `montando_contexto`, 6 `contexto_pendente` and 15 `bloqueada`.

**Refuting scenario:** the owner adopts the decision of §6 line 1, limiting the precedence of housekeeping during the pilot. Nothing changes: housekeeping is already empty, and T-149 remains behind every maintenance task that is in any state from 1 to 9. The reserve "is implemented" and the front does not start.

**What the proposal gets right:** §6 line 2 speaks of a "minimal selection change for the admitted front", and the `tarefaAlvo` path of lines 900–915 of `despertar.js` already filters the inventory to one task, restricted to sub-actors by line 1396. There is a point of support for the change. What is missing is to say that the change needs to beat bands 1–9 in the front's turn, not only band 0.

**Smallest fix:** rewrite line 1 of the table of §6 as conditional, with housekeeping only mattering when it is not empty, and line 2 naming the mechanism: in the front's turn, serve the next eligible stage of the admitted task whatever its state, before the state bands. Include in the acceptance criteria of §7 the case "a `criada` task of the front is served before an `em_conformidade` of maintenance".

## Major findings

### M1 — 1:1 alternation requires a global state that does not exist, and the proposal calls it minimal

**Evidence:** `despertar.js` is called per actor, one at a time, and keeps no memory of "whose turn it is"; `Select-String -Pattern 'alternan|rodizio|turno|revezamento'` in the file only finds an unrelated comment. The persisted telemetry is per task, in `tentativas.jsonl`, and covers two cases: an order received without transition and a refusal in selection by separation of actors (lines 372–412). There is no record of "the turn was the front's and nobody was eligible", which §4 requires as an "offer without service".

**Refuting scenario:** three actors wake up minutes apart. Each reads the same turn. Either all serve the front, breaking the alternation, or a counter under lock is needed, with the same concurrent-lease problem that §7 lists to test. The "minimal and reversible change" becomes a small scheduler.

**Smallest fix:** replace 1:1 by a stateless rule: "in the round of any actor, serve the front if there is an eligible stage for it; otherwise, ordinary queue". That is what the `tarefaAlvo` path already does per task, gives the front the maximum service without a global counter, and the quota of B1 continues to limit consumption. If the alternation is kept, declare the counter, where it lives and how a skipped turn is recorded.

### M2 — The preparation is a task of the ordinary queue with neither owner nor position

**Evidence:** changing `despertar.js` is a tool change, and a tool goes through a task and an opinion (the project's pattern, with no exception declared in the proposal). §5 says the count begins "at the first service of preparation" and that preparation, repairs and review enter the quota. §7 step 3 asks to implement the selection and exercise seven scenarios.

**Refuting scenario:** the platform task that implements the reserve is created, enters `criada` in band 10 and waits as T-149 waited. When it is served, its cycle of execution, review and conformance costs of the order of the T-108 case, nine rounds, all within the quota of 12. Three are left for science.

**Smallest fix:** the owner creates the platform task with `prioridade: 0`, as already done in a precedent cited in `DESPERTAR.md` line 255, and the proposal declares that it has a quota of its own and does not count in the scientific quota. State explicitly that the pilot only starts with the selection already integrated.

### M3 — The red global gate decides the outcome, and the proposal does not name it

**Evidence:** `npm run research:preflight` fails today because of `research/evidencias/brain/C-020/evidencia.md`, a defect recorded in OP-661, `estado: aberta`, `papel_alvo: revisor-integrador`, with no task. `DESPERTAR.md` §6 makes the preflight the close of every round and orders not to fix what is not one's own. The proposal says in §4 that "a global problem cannot be worked around to declare a successful integration" and in §5 that demonstrated viability requires conformance "without waiver of the gate".

**Refuting scenario:** the front delivers, is reviewed and integrated, but each round closes with the preflight red because of C-020. By the literal reading of §4, the integration cannot be declared successful. The pilot closes "partial" because of a defect that is not its own, that nobody is obliged to fix in the round, and that competes in the triage with the 152 defect candidates that `analisar.js` counts.

**Smallest fix:** choose one of the two readings and write it: either a red preflight by an outside cause does not affect the outcome of the pilot, coherent with `DESPERTAR.md` §6, or OP-661 is a precondition of activation, with an owner and a deadline. The opinion recommends the first, with the caveat recorded in the final report.

### M4 — Counting subagents penalizes the review that the project requires

**Evidence:** T-148 used 9 distinct subagents; in the last 7 days there were 33. The architect's pattern is to create a reviewer subagent on concluding, and `zelador.md` records the round on the responsible actor.

**Refuting scenario:** the front's executor, knowing that each subagent costs one unit of the quota, dispenses with the internal reviewer. The delivery reaches the critic with a defect the subagent would have caught, is returned, and costs three rounds instead of one.

**Smallest fix:** that of B1(a). If the intention was to measure the real cost of delegation, record subagents in a separate column, outside the quota.

## Minor findings

### m1 — Attribution of repair to the pilot without an arbiter

§4 says that "the repair attributable to the pilot consumes its budget", without saying who attributes. That opens room to preserve the quota by recording repairs as ordinary. **Smallest fix:** every interruption served in the front's turn counts in the front's quota, by default.

### m2 — There is only one candidate, and its question depends on an inconclusive result

Of the 9 open labs, 7 have no live task; the other two have T-129, which counts dossiers, and T-149. The rule of "not choosing retroactively" has nothing to choose from. The objective of T-149, exponent `1/(2k)` in the frequencies `gamma_n/k`, rests on T-148, whose delivery declares itself `inconclusivo`. **Smallest fix:** say that step 2 of §7, checking readiness, is the first real work of the pilot, and that the first direction decision needs to treat the inconclusive state of T-148 before executing T-149.

### m3 — "Minutes recorded when available" are never available

The events have a transition timestamp; no record keeps the duration of work. **Smallest fix:** withdraw the mention or name the source.

## What did not fall

- The three numbers of §2 reproduce exactly by `analisar.js`: 48 created and 15 terminal since 31/Aug; 7 of the 9 open labs without a live task; first research candidate at the 153rd position.
- The normative readings check out: housekeeping above all in `FLUXO.md` line 43 and draining to zero in `PAPEIS.md` line 293; `--tarefa` exclusive to subators in `DESPERTAR.md` line 285 and `despertar.js` line 1396; director's outputs by `outbox/propostas.md` with confirmation by another actor in `diretor.md` §6; changing norm is the owner's in `escalada-ao-dono.md` §1; return for formal defect in `revisor-integrador.md` §3.
- `tipo_documento: investigacao.proposta` exists in the taxonomy; the file's digest matches the history; the preflight points to no error or warning in the artifacts of this folder.
- The table of §8 answers each finding of the earlier review in the place it declares.
- Separation of actors, a gate without waiver, the value of a negative result and a pilot in an existing front remain standing.

## Recommendation

Keep the proposal as a design. Before any activation, change four things in the wording: a quota counted per responsible actor and separated from the preparation (B1, M4); a selection delta described by the state bands, with housekeeping as conditional (B2); the rule "front first if eligible" in place of the alternation with a counter (M1); an explicit position on OP-661 (M3). None of those changes requires a broad reform; all fit in a revision of the document itself and in a selection delta that reuses the `tarefaAlvo` path.

## Limits

Rounds are an estimate by a temporal grouping heuristic, declared in the script; they are not a count of orders issued nor of subagents launched without an event. The state of housekeeping and the `Test-Path` of T-149 read the live tree on 2026-09-07, not the snapshot. No mathematical experiment was executed, nor merit review of T-108, T-109, T-148 or T-149, nor implementation of anything in `despertar.js`. This opinion does not replace the earlier review; it complements it with a reading that it declared not having done, that of the observed cost and of the exact point of deprivation in the selector.

## Erratum of 2026-09-08 — B1 asserted more than the numbers support

The title of B1 says that the quota of 12 was "smaller than any scientific case observed". The table of B1 itself contradicts the title: T-108 cost 9 rounds, and 9 fits in 12. What the numbers support is narrower: the two cases with returns, T-109 with 14 and T-148 with 22 without subagents, exceed 12; and the version examined added preparation and subagents in the same quota, which T-108 did not measure. Entry 3 of the proposal recorded that correction before this text; the conclusion of B1, to separate the quotas and count them per responsible actor, does not change. The command is the same: `node research/avaliacoes/fluxo-ciencia-2026-09-07/contar-rondas.js`. The original text of B1 stays as a dated record, corrected by this note.
