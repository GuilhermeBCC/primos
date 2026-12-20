---
id: research.governanca.fluxo.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-12-09
---

# Work flow

*(English translation of `research/governanca/FLUXO.md`. The Portuguese original is normative. Identifiers, commands, state names, error codes and role ids stay in Portuguese on purpose.)*

**Intellectual author:** Guilherme Farias Lima

This is the whole operating manual. Together with `AGENTS.md` (rules for everyone) and the files in
`research/governanca/papeis/` (how to do each role), it is the project's entire norm. The decisions
that originated it are in [[research/governanca/DECISOES.md]]. Until 2026-11-28 this content
was spread over 34 files; the old text is in commit `348f3182` (`DEC-013`).

## 1. Who does what

**One agent orchestrates** (`DEC-013`). It takes the order, hands each stage to a subagent with the
role's file, transitions what is its own and runs the preflight. It does **not** execute or judge by
proxy: a verdict belongs to the subagent that read the artifacts (§2). Every subagent of its
signs `sub-<orchestrator>-<letter>`, a new letter per stage (§2.1) — **never** just the role name
(`integrador`, `critico`): the lineage is the subagent's label, and a role name alone does not count.
Since `DEC-014`, each independent subagent — launched from scratch, with its own `--ator` and without inheriting
the context of whoever executed or judged the previous stage — is **one** lineage, and level 3 (§14)
asks for three of them, which an orchestrator alone reaches with three subagents.

**The subagent reads only the role file and the folder.** The role file is self-sufficient:
whoever acts in a role does not look for norm outside it and does **only** what it authorizes.

| role | file | does | never does |
|---|---|---|---|
| `planejador` | [[research/governanca/papeis/planejador.md]] | turns an opportunity into a task: kill criterion, artifact, duplicate check, smallest fix, fits in one cycle; refuses by default, with a reason | create a task that promotes a claim or has no kill criterion; execute what it created; judge merit |
| `curador` | [[research/governanca/papeis/curador.md]] | opens a **lab** when the opportunity is too big for one task (four tests, three pass, the 3rd is mandatory) | open a lab without a closing criterion; direct the lab it opened |
| `diretor` | [[research/governanca/papeis/diretor.md]] | per lab: formulates the object and closing criterion, draws up the plan, unblocks a blocked task, records a discarded technique, extrapolates, declares exhaustion | execute what it created; repeat a discarded technique without saying what changed |
| `agente-cientifico` | [[research/governanca/papeis/agente-cientifico.md]] | stage 0: assembles and freezes the bundle; stage 1: accepts the contract, executes, delivers into `outbox/` | widen the bundle after it is frozen; change the objective or criterion; promote; integrate its own deliverable |
| `revisor-critico` | [[research/governanca/papeis/revisor-critico.md]] | judges **merit**: does the evidence support the conclusion? Builds the cheapest rival explanation; closes the opinion; criticizes the flow (§13) | integrate; rewrite the deliverable; review what it produced or assembled |
| `revisor-integrador` | [[research/governanca/papeis/revisor-integrador.md]] | judges **conformance** and integrates: one canonical, idempotent transition; moves the originating opportunity; creates a native claim (§12) | re-execute with new parameters; fix a result; integrate without the full bar |
| `zelador` | [[research/governanca/papeis/zelador.md]] | drains the `research/zeladoria/` queue to zero: each item leaves by `resolver` or `promover` | judge merit; change norm (an item that changes norm always promotes) |

Curator, director and planner decide **what to pursue**; none of them judges, classifies or promotes.

**Where the task and the lab are born, the frontier comes first** (`AGENTS.md` §2.13, `DEC-015`). A line of
research — task, lab or exploration in chat — only opens with `fronteira.md`: best published
result, open problem, target delta and deadline. The planner asks for the delta before accepting a
`pesquisa` opportunity; the director reads the frontier before `lab.md` and, if there is none, formulating it is the
first deliverable; the `agente-cientifico` does the external search before the experiment. None of this waits
for the owner. A lab and a task already alive write the frontier at the next session that touches them.

The delivery chain is `agente-cientifico → revisor-critico → revisor-integrador → canonical`, and
nobody skips a stage. The `montador-contexto` role was retired on 2026-08-25 and became stage 0
of the `agente-cientifico` (`research/ferramentas/papeis.js` translates the old name).

**The owner** is source and veto (`AGENTS.md` §2.12). What the owner creates enters the queue at the front, without
going through the planner's triage.

## 2. Separation of actors

Each actor signs with its own `--ator`, on every transition. The separation is **per deliverable**, not
per identity: on different tasks, any combination is allowed. The code enforces:

| exclusion | where | why |
|---|---|---|
| critic ≠ executor | transition to `em_revisao` | nobody judges the merit of what they produced |
| integrator ≠ executor | transition to `concluida` | nobody attests the rite of what they produced |
| integrator ≠ critic | transition to `concluida` | two opinions by the same actor are one opinion written twice |
| executor ≠ judge, already at assembly | transition to `montando_contexto` | whoever judged does not choose the sources for the fix of their own verdict. Four judges count: whoever opened the merit, whoever closed it, whoever returned and whoever blocked by rite |
| whoever signs = whoever assembled | transition to `contexto_pronto` | without this the judge assembled the bundle and asked a third party to stamp it |

"Who gave the merit opinion" are the two steps: whoever opened `em_revisao` and whoever closed
`em_revisao → em_conformidade`. Refusals appear as `SEPARACAO_VIOLADA` and
`QUORUM_INSUFICIENTE`.

`executor ≠ assembler` fell with the `montador-contexto` role. What it protected ("whoever chooses the
sources does not measure inside them") is now guaranteed by written proof: the bundle freezes by
digest before execution, `prova-contexto.md` records what was left out and why, and the critic
judges the selection of sources (question 10 of `revisor-critico.md` §2). If that question leaves,
the trade-off ceases to exist.

### 2.1 Subagents

A blocked separation means **a lack of actors, not a lack of work**. The subagent solves it,
and it is legitimate because the separation protects independent judgment, not a list of names: it
has its own context and reads the artifacts with its own eyes.

- **Name:** `sub-<actor>-<letter>` — what `despertar` allocates in the `subator` field when it offers one;
  otherwise, the next free letter for your name. Never
  reuse the name of a subator that has already transitioned; two contexts under one name erase in the ledger what
  the separation measures.
- **The subator's first wake-up** preserves the link:
  `npm run research:despertar -- --ator <subator> --tarefa <T-NNN> --reservar`. The `--tarefa` is
  for subators only: it does not jump the priority, does not take housekeeping, does not look for a substitute. If a
  guard refuses, the refusal is the result.
- **Hand it** the identity, the task folder and the role file. Nothing else. Say in
  writing that refusing is a legitimate result and that `concluida`, `falhou` and `cancelada` are
  irreversible.
- **Never:** hand over a verdict ("the deliverable is good", "the opinion is `menor`"); choose the proof
  (point to the folder, it reads); spawn another subator to get another answer — **one subator
  per stage, and its refusal stands**; transition in its name, or it in yours.
- **Depth 1:** a subator does not create a subator. If `subator` comes as `null`, you are a subator: go
  to §5.

An empty queue is not solved with a subator: that would be fabricating work. The difference is in
`recusadas` — exhaustion names the blocked; an empty queue names nobody.

## 3. Taking work: the wake-up

```
npm run research:despertar -- --ator <actor> --reservar
```

The order brings `tarefa` (or `lab`), `papel`, `arquivo_do_papel`, `pasta`, `proximo_estado`,
`porque` and `oportunidades` (open findings that reach the order — read them; the cap is 12, and the
excess comes in `oportunidades_omitidas` with the command that lists the rest). In an exhaustion order
`subator` also comes.

- **`ordem: null`** — read `recusadas`. Empty queue: stop and say so in one line. Exhaustion
  (*"no eligible actor"*): §2.1.
- **`proximo_estado: null`** — verdict step. Reserving creates a 1 h **verdict lease**
  (`lease_veredito_token`); you judge and transition yourself, with `--verdict-token`.
- **One order per actor per round.** Chaining makes the same actor all three roles.

The ladder, in the order `despertar.js` serves it (rows 1–6 and 9–12 are the `PRIORIDADE`
array; check with `node -p "require('./research/ferramentas/despertar.js').PRIORIDADE.map(p=>p.estado)"`
before touching this):

| # | condition | role |
|--:|---|---|
| — | eligible stage of the front admitted in `piloto-frente-admitida.md` (`DEC-008`) | whatever the state asks — before everything, when active |
| 0 | `aberta` item in the housekeeping queue | `zelador` |
| 1 | `devolvida` | the executor: fixing a formal defect belongs to whoever delivers |
| 2 | `resultado_entregue` | `revisor-critico` |
| 3 | `em_conformidade` | `revisor-integrador` |
| 4 | `em_revisao` | `revisor-critico` |
| 5 | `executando` with expired lease | the task's role: reacquire and resume |
| 6 | `reivindicada` with expired lease | the task's role: check before reacquiring (`OP-376`) |
| 7 | `aberta` `bloqueante` opinion blocking a live task in `bloqueada` | `revisor-critico`: close by `resolver` or `retirar` |
| 8 | `bloqueada` task whose cause has already fallen | `diretor`: one transition (reopen or cancel) |
| 9 | `contexto_pronto` | `agente-cientifico` |
| 10 | `montando_contexto` | the same, and only the current owner of the assembly |
| 11 | `contexto_pendente` | the same: assembling is its stage 0 |
| 12 | `criada` | idem |
| 13 | `bloqueada` task whose cause has not fallen | `diretor`: decompose, rescope or `--superar-bloqueio` |
| 14 | failure the lab did not absorb | `diretor`: record discarded technique |
| 15 | open lab without a live task | `diretor`: formulate object and draw up plan |
| 16 | opportunity with `destino: lab` | `curador` |
| 17 | vacancy in the queue and eligible opportunity | `planejador` |
| — | the guards prove no eligible actor is left | spawn subator (§2.1); fires from inside the band |
| — | nothing serves | stop |

Why the order is this: closing what has already been paid for comes before opening a new front. Housekeeping comes
first because it is the only queue that ends at zero every round. Step 7 only serves an opinion that
**blocks** a live task, and the critic reopens nothing — once the opinion is closed, the cause falls and 8 serves
the director. **Fallen cause** requires all three: the opportunity of the last block is `encerrada`,
`recusada` or `arquivada`; no earlier cause is still alive; and no `bloqueante` opinion remains `aberta`
against the task. In bands 8 and 13, whoever produced the block does not decide its own rescope, and a task frozen by
`OP-378` is not served (`bloqueadasElegiveis`). Steps 7 and 8 yield after `ATORES_ANTES_DE_ESCALAR` (2) distinct actors
receive the folder without it moving. Whoever wrote the opinion may close it; whoever executed the
judged deliverable may not.

## 4. Task cycle

```
criada → contexto_pendente → montando_contexto → contexto_pronto → reivindicada →
executando → resultado_entregue → em_revisao → em_conformidade → concluida | falhou | cancelada
```

- `em_revisao` goes straight to `falhou`: failed merit ends it at once.
- **Return for formal defect:** `em_conformidade → devolvida → reivindicada → executando →
  resultado_entregue → em_revisao …`. The redelivery compares the `outbox/` digest and refuses if nothing
  changed: the return is undone by a fix, never by a transition.
- **Entering `executando`**, two routes: direct, `contexto_pronto → executando`, only for whoever
  signed `contexto_pronto` (4 h lease, token in `CLAIM_TOKEN=` on stderr); or long,
  `contexto_pronto → reivindicada → executando` (5 min claim lease, renewed for 4 h). The
  return always goes through the 5 min lease. If it expires before `executando`, the **owner**
  (the actor of the last `reivindicada` and the `owner` recorded in the lease) reacquires it by
  `reivindicada → reivindicada` (`T-277`, `OP-935`): only with the lease expired, only that actor, a judge
  remains barred, a new 5 min window and a new token. A live lease refuses with `LEASE_BUSY`, and that
  includes the owner — it is not a renewal.
- **Assembly:** `create → contexto_pendente → montando_contexto → [assemble bundle] →
  contexto_pronto`. Assemble **after** `montando_contexto`, never before. `assemble` already does the
  `plan`: use `plan` to inspect or `assemble` to assemble, never both in the same
  directory. An abandoned assembly expires in 4 h; the self-edge `montando_contexto →
  montando_contexto` records the new possession.
- **Token:** it is issued by the system at `reivindicada` and read from `lease/lease.md`. A wrong token
  returns `CLAIM_LEASE_REQUIRED`; first check that the token came from the lease. Renew a long execution
  before it expires: `node research/ferramentas/lease.js renew --lease <folder>/lease --token <token> --ttl-ms 14400000`.
- **Transition:**
  `node research/ferramentas/tarefas.js transition --root research/tarefas --id <T-NNN> --status <state> --reason "<what happened>" --ator <actor> [--claim-token <token>] [--verdict-token <token>]`.
- Each transition writes `eventos/NNNNNN-*.md`, append-only, hash-chained; `tarefa.md` is
  a projection of the chain and `verify` checks it.
- **Isolation:** the executor sees only `research/tarefas/T-NNN/`, reads only the bundle and writes only into
  `outbox/`, within the allowlist of `bundle/outbox/MANIFESTO.md`. An absolute path, `..`, symbolic
  link and destination outside the task are refused. It is an application control, not an operating-system
  sandbox.

## 5. When the task does not move

The doors that bar, and all of them are right:

- `PROPOSTAS_PENDENTES` — the executor proposed something in the outbox; run `propor.js confirmar` before reviewing;
- `PARECER_AUSENTE` — `em_conformidade` requires an opinion:
  `node research/ferramentas/revisao-critica.js criar --alvo <T-NNN> --severidade bloqueante|maior|menor --titulo "<what was measured>"`;
- `PARECER_BLOQUEANTE_ABERTO` — the opinion is resolved (`resolvida`/`retirada`) or the task goes to
  `bloqueada` with `--oportunidade`. Lifting a block is closing it, not going around it;
- `SEPARACAO_VIOLADA` / `QUORUM_INSUFICIENTE` — do not force and do not give up: another actor, or a subagent (§2.1);
- `BLOQUEIO_SEM_ACHADO` — blocking requires `--oportunidade OP-NNN`;
- `FALHA_SEM_RASTRO` — failing requires `--por-criterio-de-morte` (the effect was not there: that is a
  **result**) or `--oportunidade OP-NNN` (the failure found something that goes back to the queue).

**A real limit** — a corpus above the context ceiling, a nonexistent input, authority that the role
does not have — does not produce a partial artifact. It produces, in this order: an opportunity recorded with the measurement,
and the task in `bloqueada` citing it. The task becomes the `diretor`'s work: it leaves as
`contexto_pendente` (rescoped) or `cancelada` (decomposed). Do not confirm the block of whoever came
before without measuring again.

**Before closing the round:** `npm run research:preflight`. If it fails because of something you
wrote, fix it. If it fails because of something else, record an opportunity and say so — do not fix what
is not yours. With the gate red, nothing is integrated (`DEC-008`).

**One line at the end:** role, task and what changed state. If you did nothing, say why.

## 6. Critical review and integration

**Critical review is mandatory** for a deliverable that asserts a result, measures a quantity or supports a
statement (reduced scope when it only reproduces a known result). It is waived, with a reason, for
operational failure, formal return and a purely documentary task. There is no waiver for haste.

The critic receives the bundle and the deliverable, not the discussion. Sequence: contract → execution → gap
between the two → null → controls → language → cheapest rival explanation (if it exists and was not
excluded, it is `bloqueante`) → what survived. Output: `avaliacao.revisao_critica` with
`## Contrato e execução`, `## Achados` (severity and smallest fix), `## Explicação rival`,
`## O que não caiu` and `## Oportunidades`. The opinion decides whether the deliverable can be integrated **as
written**; whoever proposes the substitute thesis stops being the critic. A `bloqueante` finding prevents
integration and the integrator does not downgrade it.

**The integrator checks**, in this order: provenance and hashes; schema; contract and scope; ground
truth; consistency between output and report; controls; epistemic language; originality
when pertinent; integration authorization. Valid decisions: `accept_delivery`,
`reject_formal`, `reject_operational`, `record_scientific_failure`, `return_for_formal_fix`.
Acceptance generates exactly one canonical event; projections derive afterwards.

**Postcondition:** without inferred prose, one can answer which bundle governed the execution, which
code and input produced each output, which evidence supports or refutes each statement, who
reviewed, which transition was integrated and which projections derive from it.

## 7. Opportunities

An opportunity is something worth doing that nobody asked for. **Any role detects it, at any time,
without interrupting the task. Whoever detects it does not decide whether it is worth it.**

**Triggers:** numerical coincidence (record it before judging); structural anomaly; unexplored
adjacency (say why it has not been explored yet); a well-made negative result; at the end of a
task with a positive signal, three questions that are not the obvious next step, one from another
domain. A speculation is born with one sentence of hypothesis, one of why it might work and one of minimal
test, or it is not ready.

**Type, before anything.** If the ideal outcome is an edit to a project document, it is not
`pesquisa`.

| type | what it is | who resolves |
|---|---|---|
| `pesquisa` | question about the object of study | `planejador` decides to turn it into a task |
| `defeito` | error in a tool, schema, norm or process | `planejador` decides; whoever has permission fixes |
| `registro` | wrong classification, inflated scope, statement without uncertainty | the rite of the affected artifact |

**ID:** only `node research/ferramentas/oportunidades.js criar` allocates `OP-NNN` (lockfile and
`research/oportunidades/RESERVAS.jsonl`). Never choose the ID by adding 1 to the largest. Before creating,
the tool requires a duplicate search; what already exists receives evidence on the same line.
`origem` names task and artifact. To route to the right role, declare `--papel-alvo <role>`.

**States:** `aberta → aceita → em_tarefa → encerrada`; `aceita → encerrada`; `aberta →
encerrada`; `sem_desfecho → encerrada`; `em_tarefa → sem_desfecho`; `aberta → recusada`; `aceita → arquivada` (`DEC-016`; `arquivada` is terminal, with no exit edge). Every change is an act with a trace, by the
tool, never a manual edit:

| act | command | who |
|---|---|---|
| accept | `oportunidades.js aceitar --id OP-NNN --motivo "<criterion>" --papel planejador` | `planejador` |
| refuse | written reason; silence is not refusal | `planejador` |
| turn into a task | `planejar.js --criar`, or `tarefas.js create ... --oportunidade OP-NNN --ator <who>` | whoever creates the task |
| archive | `oportunidades.js arquivar --id OP-NNN --motivo "<what changed, with the command that proves it>" --papel planejador`; only from `aceita`; `--motivo` min. 20 characters, recorded in the `## Decisão` section and in the `.log.md` in the same act (`DEC-016`, `T-327`) | `planejador` |
| close | `oportunidades.js encerrar` with an existing artifact, a command that rechecks the criterion and closer ≠ producer; origins `aberta`, `aceita`, `em_tarefa` and `sem_desfecho` (`T-315`) | only `revisor-integrador` |
| no outcome | `oportunidades.js sem-desfecho --id OP-NNN --tarefa T-NNN --motivo "..."`, after the task is in a terminal state (`concluida`, `falhou` or `cancelada`); in `falhou` by kill criterion, with `--criterio-da-op coincide or difere` | `revisor-integrador`, on concluding or in its own round after `falhou`/`cancelada` |

`sem_desfecho` asserts only this: nothing resolved the opportunity and no task is on the way. It does not return
by itself to the queue and keeps holding a blocked task (only `encerrada`, `recusada` and `arquivada` drop the
cause). It leaves by one edge only, `sem_desfecho → encerrada` (`T-315`, `OP-1028`): `encerrar`, only with `--papel revisor-integrador`, `--artefato` (min. 3 characters) and `--motivo` (min. 20), and the history records `[saida de sem_desfecho]` next to the artifact. Whoever uses it **asserts** that an artifact resolved the question the task did not resolve; without a named artifact the tool refuses. There is no edge from `sem_desfecho` to `aberta` or `aceita`. `recusada` does not go to `encerrada`.

**`arquivada` (`DEC-016`, `T-327`).** It asserts this and nothing more: the **target or premise** of the `aceita` opportunity has ceased to exist or was superseded, nothing resolved it and nobody refused it. It differs from `recusada` (the planner's decision on an `aberta` opportunity, never worked), from `encerrada` (there is an artifact that resolved it) and from `sem_desfecho` (the task on its way ended without resolving). The act is the `planejador`'s and the edge is only one, `aceita → arquivada`: the command refuses any other origin (`aberta`, `em_tarefa`, `sem_desfecho`, `recusada`, `encerrada` and `arquivada` itself), refuses a `--papel` other than `planejador` and a `--motivo` of fewer than 20 characters. The reason says what changed and brings the command that proves it, and goes into the `## Decisão` section and the `.log.md` in the same act. It is terminal: no edge leaves it, and so it drops the block cause of a task held by it (§3), like `recusada`. Declared limits: the act does not check whether a live task cites the opportunity or whether an open blocking opinion exists at the origin, and the validator requires the written reason, not the trace of the act — a document put into `arquivada` by hand, with the section filled in, passes (`research/tarefas/T-327/outbox/resultado.md`).

**`falhou`/`cancelada` band — decided by the flow on 2026-11-28 (`T-311`, `OP-670`; `DEC-006` §6b, `DEC-009` §4).**
`DEC-006` §6b ordered "decide this sub-band or escalate again"; escalating ceased to be an exit (`DEC-009` §4) and the
owner ordered on 2026-11-28 that nothing depend on the owner. The rule is read from the task's **terminal event**:

1. **`cancelada` → `sem_desfecho`.** Nothing was answered. Whoever cancels is the `diretor` (measured: 32 of the 38
   `cancelada` leave from `bloqueada`, 5 from `criada`, 1 from `em_revisao`) and the task never passes through the integrator;
2. **`falhou` with `--oportunidade` → `sem_desfecho`.** The finding went back to the queue as a new OP and the OP's question
   remains open (case `OP-018 → T-032`: the declared trigger did not fire, `OP-027` carried the finding);
3. **`falhou` by `--por-criterio-de-morte`** depends on whether the trigger that fired was the OP's own, declared
   in `--criterio-da-op` (a label, like `--papel`: the tool does not compare the texts):
   - **`difere` → `sem_desfecho`.** Case `OP-681 → T-176`: the OP dies by answer, refutation or duplicate, and
     `T-176` died by trigger 3 of its criterion (no verification existing that would fail a loosening) —
     none of the three. The question remains open;
   - **`coincide` → `encerrada`, by `oportunidades.js encerrar`** (artifact + three proofs). Case
     `OP-1020 → T-310`: the OP's criterion is the same text that `T-310` declared, and the trigger that fired was that one;
     the OP's question was answered and the artifact that answered it exists, which is what line 47 of
     `research/schemas/oportunidade.schema.md` covers. `sem-desfecho` **refuses** this case and points to `encerrar`;
   - what counts is the trigger that **fired**, not the criterion the task inherited by copying the OP's.

**Who applies it:** the `revisor-integrador` (`DEC-007`), in any round of its own after the terminal transition. It is not "in the
round that concludes": `falhou` leaves from `em_conformidade` (25 of 33) or from `em_revisao` (8 of 33, before the
integrator sees the task), and `cancelada` never passes through it. `--papel` is a declared, unauthenticated label.
The `--papel agente-cientifico` that appears in the three acts of 2026-11-28 (`OP-681`, `OP-598`, `OP-694`) is the only
exception: retroactive application by the task that installed the rule, declared in the `.log.md` of each and subject to the
integrator's conformance check of that task. From here on the act is the integrator's.

**Why `sem_desfecho` and not another state.** `encerrada` requires the artifact that **resolved** (`DEC-006` §2; schema
line 47) and in 1, 2 and 3-`difere` nothing resolved. `recusada` is the planner's decision on an unworked OP and has
no edge from `em_tarefa`. `aceita`/`aberta` reopen the recreation loop, and the duplicate guard does not close it:
by actually calling `planejar.triar`, it fires on 33 of 66 OP→task pairs (30 pointing at the right task) and on
**none** of the four stuck cases; `tarefasVinculadasA` finds a task for 0 of 67 OPs (re-measured on 2026-11-28).

**The event's `oportunidade` field is not the origin.** In `falhou`'s it names the new finding; in `bloqueada`'s, which
precedes `cancelada`, it names the **cause of the block** (`T-150 → OP-606`, `T-179 → OP-758`; 0 of the 38 `cancelada`
carry it in the terminal event). The origin is the declared `--id`, and the command refuses an `--id` that appears in that field
without being the link recorded in `tarefa.criada`.

**When in doubt, `difere` — and the cost is declared.** `sem_desfecho` has **one** exit per tool,
`sem_desfecho → encerrada` (`ORIGENS_QUE_ENCERRAM` in `oportunidades.js` is `aberta`, `aceita`, `em_tarefa`,
`sem_desfecho`, since `T-315`/`OP-1028`), and it requires an artifact that **resolved**; `aceitar` only leaves from `aberta`, and
`sem_desfecho` does not return to the queue. `encerrada` has no exit. So an `encerrada` given by mistake cannot be undone, and the
choice stays epistemic: `encerrada` **asserts** that something resolved the question (and drops the block cause of a task held by
it), and asserting resolution without proof is what `AGENTS.md` §2.2 forbids; `sem_desfecho` only denies resolution. The price of
a wrong `difere` is a stalled OP, visible in the retrospective, until the integrator closes it with an artifact. A doubt that reading the opinion and
the event resolves is resolved by reading, not by declaring.

**Projection:** `node research/ferramentas/oportunidades.js fila` generates
`research/projecoes/fila-oportunidades.md`. Never edited by hand, never a source.

## 8. Housekeeping

Queue in `research/zeladoria/`, for defects of the **flow itself**: target in `research/governanca/`,
`schemas/`, `taxonomia/`, `AGENTS.md`, or document text and consistency. A target in
`research/ferramentas/*.js`, `lib/`, `brain.js`, `server.js`, `test/`, `research/linhagens/`,
`research/evidencias/` or REGISTRY belongs to the opportunity queue, and `zeladoria.js criar` refuses it
on its own. The `zelador` takes **all** the items; each leaves by `zeladoria.js resolver` or
`zeladoria.js promover --op`. With `--reservar`, the lease is of the whole queue; release it with the command
in the order. Detail in [[research/governanca/papeis/zelador.md]].

## 9. History per file

For every `X.md` under `research/` there is an `X.log.md`, created **in the same act**
(`npm run research:historico -- criar|registrar <target> --motivo "..." [--tipo] [--papel] [--origem]`).
Exempt, closed list: the `*.log.md` files themselves; `research/projecoes/`; a task's `bundle/`, `lease/` and
`outbox/`; `eventos/`; `tarefa.md`. Whoever already has history by construction does not get a
second one.

- **Append-only, literal.** A recorded entry is never edited or removed; a correction is a new entry.
- **The `motivo` is the product.** It answers *"why did this file need to change?"*. Rejected:
  "updates document", "fixes text", "improvement", "owner's request". Accepted: "the schema accepted
  two terminal states at the same time".
- **Format:** `| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |`, with
  `tipo_mudanca` in `criacao | correcao | extensao | reclassificacao | retratacao | consolidacao
  | migracao | remocao` and `digest_depois` = SHA-256 of the target after the change, 12 hexadecimal characters.
- **Removing a file** is the only exception to append-only, and only by a decision recorded in
  `DECISOES.md`: the `X.log.md` receives a final `remocao` entry with the decision and the commit where
  both remain legible, and the pair leaves together. (`DEC-013` removed without that final entry; commit
  `348f3182` keeps the logs whole.)
- **A change without an entry is a defect.** The fix is to add the entry with the real reason, never to
  adjust the digest to silence the alarm.

## 10. Sources and writing

**Single writer.** Each entity and transition has one canonical surface and one role authorized to
integrate it. Forbidden: editing the canonical source and a view as two operations; using a human view as a
write fallback; resolving divergence by choosing the most recent copy; the executor marking the
task and also integrating.

| surface | nature | who writes |
|---|---|---|
| canonical record | identity, statement, events | `revisor-integrador` |
| bundle | immutable context snapshot | `agente-cientifico`, stage 0 |
| task workspace | outputs and manifests | `agente-cientifico` |
| integration decision | opinion and transition | `revisor-integrador` |
| projection | regenerable view | deterministic generator, never a role |
| legacy (`fontes/fontes-legadas/`) | historical record | nobody; only overlay/relation |
| `artigos/` | authorial text born in the repository | `revisor-integrador`, by a visible dated note |
| `fontes/fontes-tNNN/` | verbatim copy of an external source or one existing only in git | `agente-cientifico`, stage 0, with sidecar; immutable afterwards |
| `research/tarefas/T-NNN/fontes-externas/` | extract of an external source | `agente-cientifico` |
| `research/objetivos/OBJETIVOS.md` | text of the objectives | body: only the owner; dated notes: `revisor-integrador` |

```text
CANONICAL --snapshot--> BUNDLE --execution--> DELIVERY
   ^                                      |
   |------------ reviewed integration ----|
CANONICAL --derivation--> PROJECTIONS
```

There is no `DELIVERY → PROJECTION` nor `PROJECTION → CANONICAL`. Integration requires a lease on the
entity — an expired lease does not authorize overwriting: it requires a new check of the canonical state — and has `integration_key = bundle_id + task_id + delivery_digest + decision_type`: the same
key does not generate two events. A divergent projection: block consumption, preserve both readings
as evidence, regenerate from the canonical; never copy the "right" value by hand on both sides.

**`artigos/`.** The `agente-cientifico` proposes in `outbox/`; the integrator writes, after a
merit opinion, only a **visible dated note** (date, task, opportunity, caveat that it is not
the author's text), between markers `% --- nota datada T-NNN / OP-NNN (data) ---` and
`% --- fim da nota datada T-NNN ---` in the `.tex` (an HTML comment in the `.md`). The annotated text does not
change by a byte. Changing a statement, proof or conclusion, creating an article or publishing is an act of the author or of the
owner. The `.pdf` stays outdated until the owner recompiles it. History in `<full-file-name>.log.md`; there
is no code guard, the enforcement is by rite.

**Frozen copy.** Criterion: are the bytes the evidence? Yes (citation by line or by sha256 outside
a bundle, or text with no other living copy) → verbatim copy in `fontes/fontes-tNNN/` (`NNN` = the
creating task; only that pattern is recognized — `fontes/<anything-else>/` is refused, and `fontes-tNNN/` at the root
of the repository is no longer recognized), with sidecar `<file>.meta.md` (`alvo`,
`alvo_sha256`, `alvo_bytes`, task, `fonte_referencia`) and histories, all in the same act; afterwards,
immutable — a correction is a new root. Each task creates its own root; a later task does not add a
file to another's root (it creates `fontes/fontes-tMMM`). No (project extract) → `research/tarefas/T-NNN/fontes-externas/`
with its own front matter. Text that exists only in git is the same class: `fonte_referencia` carries
`git show <full-commit>:<path>`, and recovery uses `execFileSync`/`spawnSync`. Historical
exceptions that are not a model: `fontes/fontes-t225/` (named, and not extended to another root) and
`research/tarefas/T-080/fontes-externas/`. `T-328` moved the `fontes-tNNN/` and `fontes-legadas/` roots from the repository
root to `fontes/`, with the internal name preserved; sidecar and history of those copies did not change by a byte, and the
sidecar's `alvo` (`fontes-tNNN/...`) resolves through `lib/legado.js`.

**Objectives.** The block between `<!-- inicio-texto-do-dono -->` and `<!-- fim-texto-do-dono -->` of
`research/objetivos/OBJETIVOS.md` belongs to the owner alone. Agents only add dated notes under
`## Notas datadas`, between `<!-- inicio-nota ... -->` and `<!-- fim-nota ... -->`, applied by the
integrator; a note does not change an objective's status or text.

## 11. Legacy and entity migration

**One flow per entity.** It migrates whole or stays in the legacy. Forbidden: a task in both
ledgers, current status in two records, the executor updating Markdown and the canonical event,
integrating the same deliverable through both protocols. The migration record declares only `legado | preparada | validada | migrada`.
`migrada` is the only phase that transfers authority to `research/`. Creating another phase that transfers
authority would first require a normative bar and a gate of its own.

**Non-usurpation.** The layer does not modify a historical artifact, does not renumber IDs, does not declare a
projection obsolete on its own, does not create a claim or retraction without the rite. A legacy document is
read through the map `research/migracao/MAPEAMENTO-LEGADO.md`, and the original text remains.

**Shadow read** in `preparada` and `validada`: assemble a read-only bundle, resolve references,
detect conflict, simulate projection. It writes no scientific transition; the difference becomes a
`conflict_record`. Cutover is by lineage or closed task, never the whole repository, and requires all seven: no
task in execution; legacy state frozen and identified; initial bundle generated; ID aliases
resolved; canonical writer named; documentary rollback defined; projections marked as
derived.

**Where the legacy is.** `fontes/fontes-legadas/` (`AGENTS.md` §4). A ledger line that says `fontes-legadas/...` is not rewritten and
resolves through `lib/legado.js` (the path as it is and, if it does not exist, with the `fontes/` prefix); a new line records the new path
(`relativoLegado`).

**Bundle and legacy:** the `agente-cientifico` reads the legacy while assembling. Once the bundle is frozen, only the
bundle; if context is missing, it returns. Reopening the legacy would be redoing stage 0 knowing what the
result needs.

**Steps:** (1) record in `research/migracao/propriedade.md`; (2) create the `preparada`
equivalent, **transcribing** without **attributing**; (3) compare body, digest, IDs, relations and
transcription; (4) block divergence; (5) `validada` after audit; (6) `migrada` in a single
change; (7) legacy only as a projection. There is never bidirectional synchronization.

| verb | what it is | who | when |
|---|---|---|---|
| transcribe | copy, as a literal quotation, what the legacy declares about itself | whoever prepares | step 2 |
| attribute | decide `tipo_enunciado`, `rigor`, `estado_epistemico`, `originalidade`, `modo_sustentacao` | reviewer | before step 6 |

| phase | requires |
|---|---|
| `preparada` | equivalent created, origin and digest, transcription in a delimited block (no epistemological field in the front matter) |
| `validada` | **fidelity** audit: body identical by digest, transcription checked, IDs and relations |
| `migrada` | **canonical classification assigned by a reviewer**, with the evidence for each assignment |

Non-Markdown backing is declared in `lastro_nao_markdown` (`caminho_historico`, `estado`
`preservado|nao_preservado`, `funcao`); an absent list means backing **not assessed**. For `REGISTRY`
claims, `npm run research:migrate -- prepare-claim` requires the reviewer to supply the
classifications; `compare-claim` compares hashes before validating.

**Safe failure** — blocks integration: divergent digest, blocking ambiguous reference, invalid
schema, state conflict, dual-write, a conclusion stronger than the evidence.

## 12. Native claim

A claim that has **no** line in the legacy `REGISTRY`: dossier `research/evidencias/brain/C-NNN/evidencia.md`
without `legado_id`. List: `grep -L -E '^legado_id:' research/evidencias/brain/C-*/evidencia.md`
(with denominator and positive control, `AGENTS.md` §2.10). It does not get a line in `propriedade.md`.

**Who creates it:** the `revisor-integrador`, after accepting the deliverable, and `ator_criacao` ≠ executor ≠
critic. The task delivers `outbox/evidencia.md` with `<N>` in place of the ID; the opinion covers
the statement **and** classification and declares *native claim candidate*.

**Steps**, at the repository root:

1. re-execute the artifact and compare the `sha256` (LF) of the code and output with the declared ones;
2. `node research/ferramentas/revisao-critica.js bloqueios` at the moment of creation, with
   denominator and positive control; a blocking opinion against the task or a dependency: stop;
3. check the opinion and the acceptance event (`tarefas.js verify --root research/tarefas --id <T-X>` gives
   `status concluida`), three distinct actors and no `maior`/`bloqueante` finding open;
4. rigor: R0, R1 and R2 do not enter `research/evidencias/brain/` in any `estado_documental`
   (`rascunho` does not take them off the surface); only `R3` and `R4` are born, with `estado_documental: ativo`;
5. ID = `max(C-NNN in brain/, C-NNN in REGISTRY) + 1`, and reserve with `mkdir` **without `-p`** (and without
   `-Force` in PowerShell); if it fails, recompute. An orphan empty folder is removed or reused in the
   same act, never left for the next actor;
6. rule out dual-write: `grep -c -E '^\| C-<N> ' research/migracao/propriedade.md fontes/fontes-legadas/brain/REGISTRY.md`
   gives zero in both, and the control with `C-112` gives 1 in each;
7. write the dossier from the bytes of the `outbox/`, with `rascunho_sha256`, changing only the mechanical
   (id, target, title, `[!afirmacao]` block, provenance) and the `menor` whose fix the opinion
   wrote; `maior` or `bloqueante` are returned. Statement, scope, numbers and classification do not
   change;
8. `historico.js criar` in the same act, with the command and output of each condition in the reason;
9. `npm run research:preflight`; if this act broke it and there is no fix, remove only the folder created.

Mandatory header: `id: EVD-A-BRAIN-C-<N>`, `estado_documental: ativo`, `alvo`, `tipo_enunciado`, `estado_epistemico`,
`rigor`, `originalidade: nao_avaliada`, `modo_sustentacao`, `origem_claim: nativa`,
`tarefa_origem`, `parecer_merito`, `conformidade_evento`, `ator_executor`, `ator_critico`,
`ator_criacao`, `rascunho_sha256`, `relacoes.apoia` — contract in
[[research/schemas/evidencia.schema.md]]. Guard `(d) claims nativos` of
`research/ferramentas/guardas-superficie.js` checks presence and coherence in the preflight, not
truth. A number already seen by a green preflight is not reused; giving up is a retraction. Going from `em_revisao` to
`ativo` is a **promotion** and pays the whole bar again.

## 13. Continuous improvement and the research pulse

The `revisor-critico` has a second target: the **flow**. The retrospective
(`npm run research:retrospectiva`) runs by accumulation, not by calendar: 10 terminal tasks, 3
returns or rejections, 1 recurrent `bloqueante`, or 1 norm or tool defect that
stalled the flow.

- **Inputs, all with numbers:** time per state in the events; files corrected more than once
  in the `*.log.md`; recurrent findings; failures by class; stalled opportunities; earlier
  proposals not applied.
- **Questions:** where it stopped; what was redone; what recurred; what the norm demanded and nobody
  fulfilled; what was decided and not applied; what became more expensive without becoming safer (removing a
  rite is a legitimate result).
- **Output:** `avaliacao.retrospectiva` with `## Medidas`, `## Achados`, `## Propostas`,
  `## Não aplicado`, `## Encerrados` and `## Pulso da pesquisa`. A finding becomes a `defeito` opportunity;
  there is no queue of its own.
- **Limits:** it does not change norm (it proposes); it does not evaluate agents; it does not create a new rite before trying to
  remove what failed; "more discipline" is not a proposal.

**Research pulse**, in the same act: hypotheses tested (a terminal that answered its own
question, including `falhou` by kill criterion; with an open blocking opinion it counts as
*contested*), research/rite ratio, claims that changed state or phase, active and stalled labs,
research opportunities. **Emptiness rule:** two consecutive pulses with zero hypotheses tested
invert the `planejador`'s order — research with a ready artifact goes ahead of a traceability
defect, until there is a tested hypothesis; a defect that blocks still goes first. A negative
result is progress.

## 14. Changing the norm

The norm is editable by the flow, by the competent role, with the rite of any deliverable: a task with
kill criterion, merit opinion, conformance and an entry in the `.log.md` (`DEC-009`). The quorum
scales with the level (`DEC-010`):

| level | what | quorum | enforcement |
|---|---|---|---|
| 3 | all of `AGENTS.md` (the anchors stay in §2.0, §2.5, §2.12 and §4) and the mechanism itself: `catraca-normativa.js`, `validar.js`, `catraca-normativa.test.js`, plus the quorum call in `tarefas.js` | 3 independent lineages (3 subagents with distinct labels, §1, `DEC-014`) | ratchet in the preflight + `tarefas.js` refuses `concluida` below 3 lineages with a role |
| 2 | the rest of `research/governanca/` | 3 distinct labels | rite of `tarefas.js` |
| 1 | the rest of the corpus | 3 distinct labels | rite of `tarefas.js` |

"Lineage" is the actor's full label, with no spaces at the ends and in lowercase (`DEC-014`, which reverses
item 4 of `DEC-013`): `sub-orq-a`, `sub-orq-b` and `critico-T311-s1` are three lineages, and the
same label in three transitions is one. A label that is exactly a role name (`critico`,
`diretor`) does not count. Independence is of context, not of model nor of whoever writes the request;
the risk of an orchestrator alone closing a level 3 change is stated in `DEC-014`. The ratchet guards text anchors within the window of
each protected section and fails an annulment marker inside it; adding text around passes.
It does not prevent its own deletion — it makes it visible, with `validar.js` and `npm test` red in the
same act.

Since `T-317` (`OP-1035`) the ratchet also guards the **body** of whoever decides the quorum
(`exigirQuorumNivel3`, `janelaNivel3`, `arquivosNivel3Tocados`, `NIVEIS`, `linhagensDaTarefa` and the
rest of `CORPOS_GUARDADOS`): one digest per declaration, repeated in the test. Rewriting a body
fails in the preflight and names the function. Rewriting body, table and mirror in a single act still
passes: what holds it is the quorum of 3 lineages, enforced by the rewritten code itself (limit
measured in `T-317`, cases QG and LE). `concluida` runs the ratchet when the deliverable touched level 3
(`CATRACA_N3_REPROVADA`), and the quorum tests run in the preflight (`npm run research:testes-quorum`).

Since `T-318` (`OP-1040`) that gate is also not blind to what `node --test` forgives. `node --test`
exits 0 with a skipped test (`test.skip`, `todo`, `{ skip: true }`, `t.skip()`) and with a test that
vanished; therefore `TESTES_QUORUM` (in `catraca-normativa.js`, with digest and mirror in the test) lists
by full name the tests that must run. `conferir` fails skip/todo/only in code, a removed,
renamed or duplicated name, and a test that the `package.json` filter selects without being on the
list; and `research:superficies`, a leg of the preflight, runs `gate-testes-quorum.js`, which reads the TAP and
requires each name executed and `ok`, with no `# SKIP`, `# TODO`, fail or cancelled. `concluida` runs only
the static check; the TAP runs in the preflight. Measured limit (`T-318`, `outbox/resultado.md`
§5): whoever deletes the tests, takes the names off the list and recomputes table and mirror in a single act still
passes, and what holds it is the quorum of 3 lineages. The measured floor of that loop is 6 edits in 3
files, in case QZ of opinion `RC-T-318` (emptying the body of routes A and B with `return;`, keeping
names and lists): the new layer catches skip and removal, and does not catch a test with intact name and emptied
body. The floor of the loop before `T-318` was 7, so it did not rise.

Before adding a rule, look for one that can go. A new rule lives in one of these three places —
`AGENTS.md`, this file or the role's file —, never in a new norm file; the decision that
originated it goes into [[research/governanca/DECISOES.md]].
