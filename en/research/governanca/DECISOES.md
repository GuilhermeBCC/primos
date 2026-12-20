---
id: research.governanca.decisoes
tipo_documento: governanca.decisao
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-11-28
atualizado_em: 2026-12-09
---

# Owner's decisions

*(English translation of `research/governanca/DECISOES.md`. The Portuguese original is normative. Quotations of the owner are translated from the Portuguese verbatim texts; the original wording is in the Portuguese file.)*

The single record of the `DEC-*` decisions: what each one decided and what still holds. The living rule is already
in `AGENTS.md`, [[research/governanca/FLUXO.md]] or the role's file; what stays here is where
it came from. The full text of the consolidated decisions is in Git, in commit `348f3182`
(`git show 348f3182:research/governanca/<file>`).

A new decision goes **into this file**, as a new section with the next number, and the rule it
creates goes to one of the three places of norm. No new file is created per decision.

| id | date | in one line | holds? |
|---|---|---|---|
| `DEC-001` | 2026-08-04 | `research/` is born, incremental migration, no dual-write, no `brain.db` | yes |
| `DEC-002` | 2026-08 | ROADMAP is history; `objetivos` and `fronteiras` are projection | yes — [[research/migracao/DEC-002-regra-dos-talvez.md]] |
| `DEC-003` | 2026-08 | decision on the ten open opportunities of the time | record — [[research/oportunidades/DEC-003-decisao-das-oportunidades-abertas.md]] |
| `DEC-004` | 2026-08-12 | full autonomy: the evidence bar replaces the owner as gate | yes, with the amendments below |
| `DEC-005` | 2026-08-12 | condition 3 is one refuter, plus a rite auditor | yes |
| `DEC-006` | 2026-09-07 | an opportunity whose task concluded without resolving it goes to `sem_desfecho` | yes |
| `DEC-007` | 2026-09 | whoever moves the opportunity on conclusion is the `revisor-integrador` | yes |
| `DEC-008` | 2026-09-08 | scientific-front pilot: the admitted front is served before everything | yes, while `piloto-frente-admitida.md` exists |
| `DEC-009` | 2026-09-08 | three primary directives; the norm becomes editable by the flow | yes |
| `DEC-010` | 2026-09-08 | the quorum to change norm scales with its level | yes |
| `DEC-011` | 2026-09-09 | publication withheld until a Millennium Problem is solved | yes |
| `DEC-012` | 2026-10-07 | two weeks of research only | **expired** on 2026-10-21 |
| `DEC-013` | 2026-11-28 | the norm is consolidated in three places; one agent with subagents operates the flow | yes |
| `DEC-016` | 2026-12-09 | state `arquivada`: an `aceita` opportunity whose target or premise ceased to exist leaves by its own terminal edge | yes |

## DEC-001 — controlled coexistence (2026-08-04)

Creation of `research/` at the root, incremental migration, explicit ownership per entity,
prohibition of dual-write, derived projections and local Git as recovery. An unmigrated item
remains canonical in the legacy (today `fontes-legadas/`, `AGENTS.md` §4); a migrated item has
`research/` as its only origin. `brain.db` is not a source, cache or fallback. It lives in `AGENTS.md`
§2.7 and §4 and in `FLUXO.md` §11.

## DEC-004 — full autonomy (2026-08-12)

The owner said: *"the system is fully autonomous, it cannot depend on me, I will have my
ideas and put them in the task queue to be carried out by the agents"*.

- **The four-condition bar replaces the owner's approval** (`AGENTS.md` §2.5). It also applies
  to the owner: the owner vetoes, does not promote by signature.
- **The owner is source and veto.** Creating a task is optional and it goes to the front; accepting an opportunity belongs to the
  `planejador`; vetoing is at any time, without justifying.
- **Autonomy does not authorize:** the planner creating a task that promotes; a task without a kill
  criterion; silencing.
- **Amendments:** condition 3 was replaced by `DEC-005`. "Changing norm remains exclusive to the owner"
  fell by `DEC-009`. The queue cap was switched off by the owner's order on 2026-09-01
  (`TETO_PADRAO = Infinity` in `planejar.js`), and that switched off the per-class quota with it; whether the quota
  should come back by itself remains in `OP-567`.

## DEC-005 — one refuter plus one auditor (2026-08-12)

The norm said "adversarial quorum of two actors, each instructed to refute", and the system never
did that: the second actor is the integrator, who checks the rite. Condition 3 became **one merit
opinion** by the `revisor-critico`; condition 4 takes on the second actor. The term "adversarial
quorum" left the norm. **What remains unprotected, and it is said:** a merit error that a single critic
does not see crosses. The text of conditions 3 and 4 is that of `AGENTS.md` §2.5.

## DEC-006 — `sem_desfecho` (2026-09-07)

Question: what state does the opportunity have when its task ends without resolving it? The owner:
*"New state, e.g. `sem_desfecho`."* A single edge `em_tarefa → sem_desfecho`, only with the task
`concluida`, by an act with a trace (`FLUXO.md` §7). The earlier liability of orphans remains undecided; the
`falhou`/`cancelada` band was decided on 2026-11-28 (note below). Note of
2026-11-27, owner's decision, literal text *"Yes, link the OP to the task"*: `tarefas.js create
--oportunidade OP-NNN` records the link and takes the OP to `em_tarefa` (`T-309`); the automatic exit
from `em_tarefa` remains without a hook. **Note of 2026-11-28:** the `falhou`/`cancelada` band was
decided by the flow (`T-311`, `OP-670`; `DEC-009` §4 took the decision away from the owner and the owner ordered that
nothing depend on the owner): `cancelada` and `falhou` with `--oportunidade` go to `sem_desfecho`; `falhou` by
kill criterion goes to `sem_desfecho` if the trigger differs from the OP's and to `encerrada` (by `encerrar`)
if it coincides. `DEC-006` §6b said "decide this sub-band or escalate again"; the 2026-09-07 paragraph of the
original document (commit `348f3182`) stays as it was written. Owner, in chat, 2026-11-28: *"one of the project's
premises is that it runs on its own without me, so there is no 'this is a decision only you can make', there has to be
a validation flow that proceeds without me"*. The rule, the grounds per case (`OP-1020 → T-310`, `OP-681 →
T-176`, `OP-598 → T-150`, `OP-694 → T-179`, `OP-018 → T-032`), the re-measured duplicate guard and the cost of
`sem_desfecho` having no exit (`OP-1028`; the exit `sem_desfecho → encerrada`, the integrator's only and with an artifact, was installed by `T-315` on 2026-11-29) are in `FLUXO.md` §7 and in item 10 of
`papeis/revisor-integrador.md`. This resolves part (2) of `Z-111` for this text.

## DEC-007 — who moves the opportunity (2026-09)

The duty to move the originating opportunity on concluding the task belongs to the `revisor-integrador`, and is
written in its role (item 10 of the verification order): transition first, move afterwards; "or
record why not" is part of the duty. It did not extend `sem_desfecho` to `falhou`/`cancelada`; that
band was decided later (`T-311`, note to `DEC-006` above).

## DEC-008 — scientific-front pilot (2026-09-08)

The eligible stage of the front declared in `research/governanca/piloto-frente-admitida.md` — task
and lab — is served **before housekeeping and all bands**, with the same separation and lease
guards; without an eligible stage, the refusal goes to `tentativas.jsonl` and the ladder proceeds as before. The
front's file is written by the owner or by whoever the owner authorized; its absence is the earlier behavior. Quotas: preparation 12 rounds; science 24 rounds or 7 days; no automatic extension.
Maintenance only interrupts the front for a demonstrated impediment. With the preflight red, the front
may execute and be reviewed, but nothing is integrated. The pilot ends by quota, deadline or removal of the
file; the code stays, inactive.

## DEC-009 — primary directives (2026-09-08)

1. **Directive 1 is the end:** cutting-edge scientific research. The whole platform is a means.
2. **Directive 2 is the test:** every recordable decision declares how it serves directive 1.
3. **Directive 3 is the form:** nothing is fulfilled by a means that depends on a human decision.

Where an existing norm conflicts with the three, the norm yields. The item "changing norm belongs to the owner" fell: the
norm became editable by the flow, by the competent role, with the rite of any deliverable. The
item "write in `legacy/`" lost its object when the folder left. Originality and
publication, unreconstructible intent and veto survived — today `AGENTS.md` §2.12. **The named risk:** the
flow can loosen its own bar; the answer belongs to the flow, not to the owner (`DEC-010`). **How to tell
whether it failed:** dependence on the owner returns under another name; or the bar or the owner's list loosens —
and then it is reverted first.

## DEC-010 — quorum by level (2026-09-08)

The owner: *"the system must be fully alterable by the agents, but we need to create mechanisms
for changes to more important norms, for example: the higher the level of the norm the more independent
agents must agree with the change"*. The design was delivered by `T-176`/`T-177` (level 3 ratchet
and quorum enforcement in `tarefas.js`) and is in `FLUXO.md` §14. The ratchet protects the
mechanism itself, and that is a loop that code alone does not close: it is closed with code plus quorum.

## DEC-011 — publication withheld (2026-09-09)

The owner: *"we will not submit until one of the millennium problems has been solved.. we will incorporate everything
we learned into the project"*. Read as withholding **submitting or publishing** any artifact of the
project. "Solved", for the flow: there is a claim in `research/evidencias/brain/` whose target statement
is the official statement of one of the seven Clay Mathematics Institute problems (or a case the
statement itself names as sufficient), passing the four conditions with formal demonstration and
rigor `R4`. Publishing remains the owner's act; the flow only checks the condition. Nothing waits for it:
ready articles stay ready and unsubmitted. Carriers of the lessons: `OP-691` to `OP-694`.

## DEC-012 — two weeks of research only (2026-10-07 to 2026-10-21)

The owner chose the option *"Two weeks of research only"*: the planner and the director did not create
platform or migration tasks, except to unblock live research or a red preflight.
**It expired on 2026-10-21** and no longer holds.

## DEC-013 — the norm in three places, operated by one agent with subagents (2026-11-28)

The owner, verbatim: *"I need to simplify this (below), you will work on this alone, you will use a
subagent as reviewer. the process of this chat will follow outside the normal flow (own flow, you and
the critical reviewer subagent). The amount of rule files is absurd, in practice I am
using only one agent (with subagents) to carry out the complete flow."*

**What is decided:**

1. **The norm lives in three places:** `AGENTS.md`, `research/governanca/FLUXO.md` and
   `research/governanca/papeis/`. This file records the decisions. Of the 34 files that were in
   `research/governanca/`, 25 leave — ten `DEC-*`, `DESPERTAR.md`, `PAPEIS.md`,
   `FONTES-E-ESCRITA.md`, `PROTOCOLO-DE-CONVIVENCIA.md`, the ten protocols and the file of the
   retired role —, each with its `.log.md`, and the text of both is in commit `348f3182`
   (`FLUXO.md` §9). Two stayed until `T-311` finished, because it edited them: `DEC-006` and
   `protocolos/oportunidades.md`. **Note of 2026-11-28:** `T-311` merged their §5 into `FLUXO.md` §7 and into the
   DEC-006 section of this file and deleted them with the `.log.md`; the two are already among the 25 removals counted against `348f3182` (`git diff --name-status 348f3182 HEAD -- research/governanca/`, D lines only, without `.log.md`: 25), and do not add to them. `FLUXO.md` was rewritten to
   absorb them; the seven roles and `piloto-frente-admitida.md` stayed.
2. **One agent orchestrates and subagents execute and judge**, each with its own `--ator`. The
   separation of actors remains enforced by the code (`FLUXO.md` §2).
3. **The owner's list, the bar, the three directives and the protection of the legacy are level 3**, all in
   `AGENTS.md` (§2.0, §2.5, §2.12, §4). The ratchet was re-pointed and guards 28 anchors, as before:
   those of `escalada-ao-dono.md` §1 and of `DEC-009` went to `AGENTS.md`. The four conditions did not
   change a word.
4. *(Reversed by `DEC-014`.)* **Subagents of one orchestrator are a single lineage** (`FLUXO.md` §1): they sign
   `sub-<orchestrator>-<letter>`, never a role name, and level 3 asks for three orchestrators.

**How it was done, and the limit.** By the owner's order, outside the task rite: one agent wrote and one
critical-reviewer subagent attacked the consolidation. There was no task, no separate integrator and no three
lineages — which level 3 would ask for. It is the owner exercising the norm directly, and it is reversible by
the owner at any time. The critical review found ten failures; the ones fixed here were rules that
disappeared (migration cutover, lease, another's root, orphan folder, native claim promotion, block
filters, legacy authority), the directives without level 3, wrong pointers and `FLUXO.md`
outside the bundle. The last finding — a role name counted as its own lineage — became code:
`linhagensDaTarefa` does not count a lineage whose name is a role (`critico-x`, `integrador-y`, `diretor`). **How to tell whether it failed:** a rule that held before is in none of the
three places and is missed in a round; or a new norm file is born again.

## DEC-014 — an independent subagent counts as its own lineage (2026-11-28)

The owner, verbatim, on learning that `T-311` does not conclude because of `QUORUM_N3_INSUFICIENTE` (one lineage of
three): *"the independent helpers count as 1 separate"*.

**What is decided:** it reverses item 4 of `DEC-013`. In the level 3 quorum, each independent
subagent — launched from scratch, with its own `--ator` and without inheriting the context of whoever executed or
judged the previous stage — counts as **one** lineage. Level 3 still asks for three; what changes is what
counts as one.

**What does not change:** the four conditions of `AGENTS.md` §2.5, the separation of actors of `FLUXO.md`
§2 and the test anchor `linhagemDe`. A role name alone (`critico`, `diretor`) still does not
count: the lineage is the subagent's label, not the role.

**Directive 2:** it serves directive 1 because it unblocks the flow, which under `DEC-013` operates with one
orchestrator and so would never reach three orchestrators; without this no change that touches
level 3 closes, not even the one that fixes the quorum itself (`OP-1029`). It serves directive 3 because it stops
depending on a person opening three sessions.

**The risk, stated:** an orchestrator can now close a level 3 change alone, with three
subagents. Independence is of context, not of model nor of whoever writes the request. It is the
path that `AGENTS.md` §2.12 describes; here it comes from the owner (veto and reversal), not from the flow, and is
reversible by the owner. **How to tell whether it failed:** a level 3 change closes with three subagents and
a fourth actor finds in it a merit defect that the three should have seen.

**Implementation:** by the rite, in a task from `OP-1029` (code in
`catraca-normativa.js` and text in `FLUXO.md` §1 and §14).

## DEC-015 — state of the art first: progress is measured against the published frontier (2026-12-02)

The owner, verbatim, in chat (2026-12-02, recorded in `OP-1051`): *"There is no reason for this
project, after so long, to have not a single piece of progress.. progress is just taking something that
was never done and trying it (we have a new result)... what we are doing in this project is
wrong, we need better directives, alignments that do not let us rediscover the wheel, we
have to take the state of the art and seek progress"*.

**What is decided:** `AGENTS.md` §2.13 holds.

- Progress is only what changes the published state of the art: solving or refuting a statement a published
  source declares open; improving a published number against the best published value; a new proof
  or counterexample for a published statement. Reproducing, reformulating or measuring an object that only the lab
  defines is instrument.
- No line of research begins without `fronteira.md` (best published result with the §2.11 reading
  marker, open problem as the source states it, target delta, delta deadline). The owner's idea is
  positioned on the frontier, not refused.
- External search comes before the experiment; a precedent found afterwards is a process defect
  (`defeito` opportunity). Deadline passed without moving a frontier number: the line closes or changes
  target, with a record.
- A new line writes the frontier before the first experiment; a living line, at the next session that
  touches it. No lab stops because of this.

**What does not change:** the four conditions of `AGENTS.md` §2.5 and the list of §2.12. Nothing starts
waiting for the owner: the delta is named by the competent role (planner, director,
`agente-cientifico`).

**Directive 2:** it serves directive 1 because cutting-edge research is moving the state of the art, and the flow
measured rite and correctness, not distance to the frontier: measured in `OP-1051`, Hoede-Li entered the clique lab 11 days after opening, Krpan-Povh 26 days after, and C-100, C-101 and C-105 were
Theorem 1 of Zagier 2017, found only on 2026-12-02. It serves directive 3 because the delta is named by
role, with no human decision to open a line.

**The risk, stated:** the frontier becomes one more rite filled in without reading (generic delta, copied reading
marker). A new line that only makes sense by an internal measure may be barred for lack
of a published delta, and the cost of that is exploratory research that the rule pushes into "instrument".
**How to tell whether it failed:** a new line opens without `fronteira.md`; a published precedent appears
after the first experiment without a `defeito` opportunity; or, with the deadlines passed, no
frontier had a number moved and no line closed or changed target.

**Implementation:** `T-319`, from `OP-1051` (text in `AGENTS.md` §2.13, `FLUXO.md` §1,
`diretor.md` §2, `planejador.md` §2 and `agente-cientifico.md` §0.2). Enforcement in code stays
in an opportunity of its own.

## DEC-016 — state `arquivada` for an obsolete accepted opportunity (2026-12-09)

The owner, verbatim, in chat (2026-12-09, recorded in the contract of `T-327`, opened from `OP-827`): *"create an archived state and move the obsolete ones there"*.

**What is decided:** `FLUXO.md` §7 and `research/schemas/oportunidade.schema.md` hold.

- The state `arquivada` exists: an `aceita` opportunity whose **target or premise** ceased to exist or was superseded, with nothing resolving it and nobody refusing it. It is not `recusada` (a decision on an `aberta` opportunity, never worked), nor `encerrada` (there is an artifact that resolved it), nor `sem_desfecho` (the task on its way ended without resolving).
- The edge is only one, `aceita → arquivada`, an act of the `planejador`: `oportunidades.js arquivar --id OP-NNN --motivo "<what changed, with the command that proves it>" --papel planejador`, reason with at least 20 characters, recorded in the `## Decisão` section and in the `.log.md` in the same act. `arquivada` is terminal: there is no `arquivada → *` edge, and it drops the block cause of a task held by it, like `recusada`.
- "Move the obsolete ones there" is a **later step**: whoever decides which `aceita` opportunities are obsolete is the `planejador`, in a task of its own, one by one and with the command that proves the obsolescence. `T-327` installs the state and the edge and archives no real opportunity.

**What does not change:** the four conditions of `AGENTS.md` §2.5, the list of §2.12 and the other opportunity edges (`aberta → aceita`, `→ encerrada`, `em_tarefa → sem_desfecho`, `aberta → recusada`).

**Directive 2:** it serves directive 1 because an `aceita` opportunity that nobody will execute competes with live research for the planner's attention, and there was no exit that told the truth: `encerrada` requires an artifact that resolved, `recusada` has no edge from `aceita`, and what was left was editing the field by hand. On 2026-12-09, in a copy of the repository, `node research/ferramentas/oportunidades.js listar --estado aceita` returns 224 opportunities (measured in `research/tarefas/T-327/outbox/resultado.md`). It serves directive 3 because whoever archives is the competent role, with the criterion written in the reason, without a human decision.

**The risk, stated:** `arquivada` becomes a basket for inconvenient opportunities, archived without proof of obsolescence; and the validator requires the written reason, not the trace of the act, so a document put into `arquivada` by hand with the section filled in passes. **How to tell whether it failed:** an `arquivada` opportunity whose reason's command, re-executed, does not confirm the obsolescence; or an `arquivada` without an entry in the `.log.md` with origin `oportunidades.js arquivar`.

**Implementation:** `T-327`, from `OP-827` (`oportunidades.js`, `validar.js`, `despertar.js`, `retrospectiva.js`, `oportunidade.schema.md`, `FLUXO.md` §3 and §7, test `oportunidades-arquivada.test.js`).
