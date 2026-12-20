# How the project works — flows and transition rules

> Consolidated reference document. Written on 2026-09-01 from `AGENTS.md`, `research/MANIFESTO.md`,
> `research/governanca/FLUXO.md`, `research/governanca/papeis/`, `research/governanca/DECISOES.md` and the schemas cited below. Since 2026-11-28 (`DEC-013`) the norm lives only in `AGENTS.md`, `FLUXO.md` and `papeis/`; the old files cited below are in commit `348f3182`.
> `AGENTS.md` remains the official router by role — this document is the top-down reading map.

*(English translation of `FUNCIONAMENTO.md`. Identifiers, commands, paths, state names and role ids are kept in Portuguese on purpose. Line references such as `AGENTS.md:10-13` point to the Portuguese originals.)*

## 0. How to read this

The project no longer has a single file that "explains everything" — `AGENTS.md` used to be that (1467 lines, 47 sections) and
was redistributed by role (`AGENTS.md:10-13`). This document exists to rebuild the overall picture,
but the source of truth remains the individual files linked in each section.

Recommended reading order the first time:

1. `AGENTS.md` — router: sends each agent to the file for its role
2. `research/MANIFESTO.md` — the epistemic chain in one sentence
3. `research/governanca/FLUXO.md` — the flow end to end
4. `research/governanca/FLUXO.md` §1–§2 — contract and separation of each role

## 1. The epistemic chain (what the project does, in one sentence)

`research/MANIFESTO.md:16-23`:

```
question → frozen context → task → execution → evidence → review → integration → projections
```

Everything else in this document details how each arrow above becomes a concrete rule.

## 2. Directory structure

| folder | role |
|---|---|
| `research/` | living, normative and operational layer — where the flow actually happens today |
| `research/tarefas/T-NNN/` | one folder per task, with `bundle/`, `outbox/`, `eventos/` |
| `research/oportunidades/OP-NNN-*.md` | opportunity queue |
| `research/zeladoria/Z-NNN-*.md` | housekeeping queue (each item has a companion `.log.md`) |
| `research/labs/<slug>/lab.md` | long-running open research |
| `research/evidencias/brain/C-NNN/evidencia.md` | migrated claims — current living source |
| `research/schemas/` | formal contracts for each entity (task, opportunity, ...) |
| `research/taxonomia/`, `research/governanca/` | norms of the flow and of the roles |
| `research/governanca/protocolos/` | only `oportunidades.md`, to be absorbed into `FLUXO.md` §7; the rest went into `FLUXO.md` (`DEC-013`) |
| `research/linhagens/` | legacy documents transcribed **verbatim**, one per origin (`src/`, `stv/`, `ctb/`, `ipr/`, `mer/`, `prp/`) |
| `research/migracao/propriedade.md` | migration state of each legacy entity |
| `research/projecoes/` | regenerable output (e.g. `fila-oportunidades.md`) — never a source, always derived |
| `artigos/` | preprints; `artigos/INDEX.md` — **warning:** see §8, it is out of date with respect to the current vocabulary |
| `fontes/fontes-legadas/` | byte-for-byte copy of the 547 legacy origins declared in `propriedade.md` — not the whole archive |
| `legacy/` | **no longer exists** — removed on 2026-08-26 by `OP-414` |

## 3. Main pipeline — from "waking up without a role" to claim/article

There is no owner who opens the gate. Every agent starts by running:

```bash
npm run research:despertar -- --ator <name> --reservar
```

`research/ferramentas/despertar.js` walks through **15 conditions in fixed order** (`FLUXO.md:34-52`) and returns
`ator`, `papel`, `tarefa/lab`, `proximo_estado` and the opportunities routed to that order. The most
important rule of the ladder: **closing stalled work always comes before opening a new task** (states such as
`devolvida`, `resultado_entregue`, `em_conformidade` are drained first).

There is no `scheduler` role (`FLUXO.md:19`, explicit). "SCHEDULER" survives only as the name of one specific legacy
document of the vertical Sato-Tate lab (`research/linhagens/stv/STV-scheduler-pesquisa.md`); it is not
a component of the living flow.

### Stages of a task (`FLUXO.md:64-163`)

1. **Assembly** — resolves sources, freezes digests, emits the bundle. Since 2026-08-25 it is stage 0 of the
   `agente-cientifico` (before, it was a role of its own, `montador-contexto`, now retired).
2. **Scientific acceptance** — validates that the bundle is intact before touching any data.
3. **Execution** — run record → ground truth → evidence → manifest → delivery to the `revisor-critico`.
4. **Critical review** (`revisor-critico`) — judges merit: statement/evidence/conclusion chain, null,
   confounders, the hypothesis's kill criterion. A `bloqueante` (blocking) finding **cannot** be downgraded by the
   integrator (`FLUXO.md:119-121`).
5. **Conformance review** (`revisor-integrador`) — provenance, schema, scope, authorization.
6. **Integration** — valid decisions: `accept_delivery | reject_formal | reject_operational |
   record_scientific_failure | return_for_formal_fix`. `escalate_to_owner` **no longer exists** (`DEC-004`).

### From claim to article

A claim is born inside a task or lab and only enters the canonical surface
(`research/evidencias/brain/C-NNN/`) when it passes the **evidence bar** — see §6. Articles
(`artigos/NN_*/`) consume claims that are already mature.

## 4. Roles and coordination

There are no "free agents" and no central agent REGISTRY. Coordination is **per task**, via
`despertar.js`. `research/governanca/FLUXO.md` §1 defines the roles, in this order of judgment (§8):

| role | function | does not |
|---|---|---|
| **planejador** (planner) | converts opportunity → task; refuses by default | does not execute the task it plans |
| **curador** (curator) | opens a `lab` when the work does not fit in one task | — |
| **diretor** (director) | directs an existing lab, decomposes blockers, absorbs failure by technique (per lab, not global) | does not decide for other labs |
| **agente-cientifico** (scientific agent) | assembles context (stage 0) + executes | does not judge its own merit |
| **revisor-critico** (critical reviewer) | judges scientific merit | cannot be whoever executed |
| **revisor-integrador** (integrating reviewer) | judges formal conformance | cannot be whoever executed nor whoever did the critique |
| **zelador** (housekeeper) | drains the housekeeping queue (created 2026-08-26) | resolves only what fits in the round — the rest becomes an opportunity |
| **dono** (owner) | source of context + veto | is **never** an approval gate (`DEC-004`) |

Actor exclusion rule (`FLUXO.md` §2): critic ≠ executor, integrator ≠ executor,
integrator ≠ critic, executor ≠ judge already at assembly time.

A name such as `agente-3` (seen in the git log) is an `--ator`, not a role — its role in each task
comes from whatever `despertar.js` returns at that moment.

## 5. Ticket system

| prefix | meaning | born in | live queue? |
|---|---|---|---|
| `OP-NNN` | **opportunity** (not "production order") | `research/ferramentas/oportunidades.js criar` | yes — `research/oportunidades/` |
| `Z-NNN` | **housekeeping** item | `research/ferramentas/zeladoria.js criar`, or routed automatically when `oportunidades.js criar` targets a tool of the flow itself | yes — `research/zeladoria/` |
| `T-NNN` | **task** | `tarefas.js` / `planejar.js`, from an accepted opportunity or a director's plan | yes — `research/tarefas/` |
| `C-NNN` | **claim** | inside a task/lab, promoted by the evidence bar | yes, but with two sources — see §8 |
| `R-NN` | retraction | append-only, never edits an existing line | no — today it exists only as a verbatim legacy copy |
| `F-NN` | research frontier | vocabulary of the old REGISTRY | no — only cited in `artigos/INDEX.md`, out of date |
| `DEC-NNN` | owner's governance decision | `research/governanca/DEC-NNN-*.md` | yes — permanent, annotated only by a later decision |
| `RC-T-NNN` / `RC-C-NNN` | critical review opinion | `research/revisoes/` | yes |
| `P-NNN` | research proposal | legacy | no — only in `fontes/fontes-legadas/propostas*/` |

## 6. State machines

### Task (`research/schemas/tarefa.schema.md:72-97`)

```
criada → contexto_pendente → montando_contexto → contexto_pronto → reivindicada →
executando → resultado_entregue → em_revisao → em_conformidade → concluida | falhou | cancelada
```

- Side exit **bloqueada**: requires an associated `--oportunidade`.
- Side exit **devolvida**: only from `em_conformidade`, for a formal defect; goes back to `reivindicada`.
- **cancelada**: allowed from any non-terminal state.
- `contexto_pronto` requires a frozen context manifest; `concluida` requires an idempotent
  integrator decision; `falhou` requires class + reason + evidence and is **not** equivalent to refuting the hypothesis.

### Opportunity (`research/schemas/oportunidade.schema.md:25`)

```
aberta → aceita → em_tarefa → encerrada
aberta → recusada
em_tarefa → sem_desfecho
```

`aceita`/`recusada` is the planner's decision (since `DEC-004`). `recusada` requires a reason. `encerrada`
requires pointing to the artifact that resolved the opportunity.

`sem_desfecho` (`DEC-006`, installed by `T-170` on 2026-09-07) is the exit that `em_tarefa` did not
have: the derived task reached `concluida` and **nothing resolved** the opportunity. The label asserts
two things and no more — nothing resolved it, and there is no task on the way or in progress; it does **not**
say the opportunity is wrong, dead or refused, and so it does not replace `encerrada`, which
remains the only one that points to the resolving artifact. Entry is an act with a trace
(`node research/ferramentas/oportunidades.js sem-desfecho --id OP-NNN --tarefa T-NNN --motivo "..."`),
never a manual edit, and the edge is only that: there is no way back to `aceita` or `aberta`.

> **The identifier `sem_desfecho` is a PROPOSAL to the owner, not an agent's decision** (`DEC-006` §3, which
> decided the form and not the name). Until the owner seals it, this line only reproduces what the schema and
> `research/governanca/FLUXO.md` §7 already carry — it is a derived map, and the source
> of truth remains those two. If the name changes, all three change in the same act.

### Housekeeping (`research/governanca/papeis/zelador.md:97-131`)

```
aberta → resolvida         (the fix fit in the round)
aberta → promovida (→ OP-NNN)   (needs judgment by another role)
```

Hard rule: the queue **ends at zero** per round. An item whose fix depends on a future event
does not even enter the queue.

### Lab (`research/labs/<slug>/lab.md`, contract in `FLUXO.md` §1)

- Opening requires: object, negative scope, inheritance, closing criterion, data to check.
- `estado_lab: aberta` in the front matter.
- Closing has two legitimate outcomes: **resolvida** (formula/complete proof) or a documented
  formal obstruction inside `lab.md` itself.
- A discarded technique is recorded in `lab.md` itself (not in a separate file).

### Legacy entity under migration (`research/migracao/propriedade.md:14-21`)

```
legado → preparada → validada → migrada
```

It only loses `origem_legada`/`hash_legado` on reaching `migrada`. Current situation (see
`LEIA-ME-WORKTREE.md:31`): **256 preparada, 374 validada, 0 migrada.**

## 7. Precedence rules (formal governance)

- **Evidence bar** (`AGENTS.md:76-104`) — 4 simultaneous conditions for any promotion or
  retraction of a claim: regenerable artifact; no open blocking review; merit opinion by the
  `revisor-critico` who tried to refute and failed; conformance by the `revisor-integrador`.
- `DEC-004` (`DECISOES.md`) — takes the owner out of the acceptance/promotion gate; the owner becomes source + veto.
- `DEC-005` (`DECISOES.md`) — fixes condition 3 of the evidence bar:
  it is no longer "quorum of two refuters", it is one refuter (`revisor-critico`) + one rite auditor
  (`revisor-integrador`).
- Actor exclusions per transition — `FLUXO.md` §2. The exclusion `executor != assembler`
  (in force 2026-08-12 → 2026-08-25) was **retired**, replaced by written proof instead of
  separation of actors.
- Retraction is always an **append-only addition** — never an edit/deletion of an existing line. The rule holds
  both for the legacy history and for the housekeeping `.ledger.jsonl`.

## 8. Legacy vs. living — points of attention before trusting a file

1. **`artigos/INDEX.md`** still uses the vocabulary of the old REGISTRY (`F-NN`, `O-NN`, wikilinks
   `[[F-01]]`). It has not been reclassified to the current `research/` vocabulary — treat it as
   out of date until proven otherwise.
2. **Claims have two sources**: `research/linhagens/src/SRC-BRAIN-REGISTRY.md` is frozen history
   (79 claims, stopped on 20 Jul, verbatim). `research/evidencias/brain/C-NNN/evidencia.md` is the living
   trail — today no entity has reached `migrada` (see §6). Do not mix the two when citing a C-NNN.
3. **Autocommit** — the pattern `autocommit: <timestamp>` appears in `git log`, but no script, hook
   or task inside the repository produces it (`.git/hooks/` only has `*.sample`; `.agents/`, `.codex/`
   empty; `package.json` without that script). The mechanism exists outside what is versioned here —
   worth confirming with Guilherme where that scheduler runs.
4. The SCHEDULER cited in an old memory (`S1-311` → `T-050`) was not found in this sweep;
   it may be in a document outside `research/governanca/` and `research/linhagens/`.

## 9. Key files

- [AGENTS.md](AGENTS.md)
- [research/MANIFESTO.md](research/MANIFESTO.md)
- [research/governanca/FLUXO.md](research/governanca/FLUXO.md)
- [research/governanca/DECISOES.md](research/governanca/DECISOES.md)
- [research/schemas/tarefa.schema.md](research/schemas/tarefa.schema.md)
- [research/schemas/oportunidade.schema.md](research/schemas/oportunidade.schema.md)
- [research/governanca/papeis/zelador.md](research/governanca/papeis/zelador.md)
- [research/migracao/propriedade.md](research/migracao/propriedade.md)
- [research/labs/sato-tate-vertical-cliques/lab.md](research/labs/sato-tate-vertical-cliques/lab.md)
- [artigos/INDEX.md](artigos/INDEX.md) (out of date — see §8.1)
- [LEIA-ME-WORKTREE.md](docs/historico/LEIA-ME-WORKTREE.md)

## 10. What this document does not cover

Not read in depth: the source code of `research/ferramentas/*.js` (only names and docstrings
cited by other norms), and the old protocols, now consolidated in `FLUXO.md` (old text in commit `348f3182`).
