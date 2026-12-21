---
id: research.avaliacoes.fluxo-ciencia-2026-09-07.proposta-final
tipo_documento: investigacao.proposta
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-09-07
atualizado_em: 2026-09-08
---

# Final proposal — a flow that sustains scientific investigation

*(English translation of `research/avaliacoes/fluxo-ciencia-2026-09-07/proposta-final.md`. The Portuguese original is the record and the one the validator reads; front matter, ids, commands, file names, task ids, state names and numbers are unchanged. Decimal commas of the original are written as points. `DESPERTAR.md`, `PAPEIS.md` and `escalada-ao-dono.md` cited here are files later removed by `DEC-013`; see `DECISOES.md`.)*

**Intellectual author: Guilherme Farias Lima.** A version consolidated after two adversarial reviews: the first on the initial proposal, the second on the 2026-09-07 version of this document, whose digest is recorded in the history. "Final" identifies this delivery of the proposal; the document remains a draft, is not a norm in force, does not authorize scientific promotion and does not declare the implementation concluded.

## 1. Proposed decision

Organize the work around a mathematical question and guarantee service to the path that produces evidence, judgment and a decision of continuity. Use the existing roles, tasks, bundles and records. Start with one scientific front; widen only after observing how it works.

The central change is one of **service and continuity**. Scientific direction already has useful duties written; the pilot must make them happen without depending on emptying the entire internal liability. Maintenance continues to receive service, with extraordinary interruptions justified by a demonstrable effect.

Not prerequisites of the pilot: reclassifying the whole corpus, migrating all claims, redoing the dashboard, calibrating a new statistical indicator or simplifying all of review.

## 2. Basis and limits of the decision

Sources:

- [[research/avaliacoes/fluxo-ciencia-2026-09-07/avaliacao.md]], including the dated erratum.
- [[research/avaliacoes/fluxo-ciencia-2026-09-07/revisao-adversarial-proposta.md]], opinion on the initial design.
- `node research/avaliacoes/fluxo-ciencia-2026-09-07/analisar.js`, which reads the preserved snapshot, without consulting the live queue.
- [[research/avaliacoes/fluxo-ciencia-2026-09-07/revisao-adversarial-proposta-final.md]], opinion on the 2026-09-07 version of this document.
- `node research/avaliacoes/fluxo-ciencia-2026-09-07/contar-rondas.js`, which estimates actor rounds in the same snapshot by grouping consecutive events of the same actor less than 45 minutes apart. It is a declared approximation, not a count of orders.

The first command records **48 tasks created and 15 terminal since 31/Aug**, **7 of the 9 open labs without a linked live task**, and the first research candidate at **153rd position of the triage**. The quantities are, respectively, operational input/output, task link and ordering of candidates. They are not effort, mathematical production or rounds of waiting.

The second command estimates the cost of the three scientific cases of the assessment. It groups events by actor in a 45-minute window and excludes names with the prefix `sub-` in the column without subagents. That heuristic does not rebuild parent/child links nor identify exactly the responsible rounds defined in §4; it serves as an approximate reference for the parameters, not as an instrument for charging the quota:

| Case | Estimated rounds without `sub-` names | Distinct subagents | Returns | Calendar days |
|---|---:|---:|---:|---:|
| T-108 | 9 | 0 | 0 | 12.7 |
| T-109 | 14 | 0 | 2 | 13.3 |
| T-148 | 22 | 9 | 7 | 2.8 |

It also records about **143 estimated rounds in the 7 days before the snapshot**, and **90 estimated rounds in the system since the creation of T-149**. In the snapshot T-149 has only the creation event; the query `Test-Path research/tarefas/T-149/tentativas.jsonl` returned false. That demonstrates an absence of transition and of that attempt record, not a proven absence of any order or work: the telemetry is not a full inventory of dispatches. Those numbers guide the judgment of the parameters of §5 and the target of the delta of §6; they do not measure effort nor quality.

The assessment also identifies mathematical investigation in T-148 and validation of instruments in T-108/T-109, by directed reading of the results, not by a new mathematical reproduction. Therefore the proposal seeks continuity and better choice of work; it does not start from the claim that no science exists.

The first adversarial opinion found blocks to literal adoption: protected priority contradicts the current precedence of housekeeping; "service" was not defined; interruption by direct dependency was too narrow; simplifying returns required a normative change. The second opinion pointed out the insufficient quota for the cases with returns and the selection delta concentrated on housekeeping, empty in the query of that review, when the front also loses its turn in the state bands. **Correction of the opinion's formulation:** 12 is not less than any observed case, since T-108 has 9 estimated rounds; 14 and 31 exceed 12. The additional preparation was not measured by those cases. This text incorporates the limitations demonstrated without concluding that every pilot would fail by construction. A successful pilot will demonstrate **local viability**, not causal superiority nor an optimal proportion of capacity.

## 3. Desired scientific path

```text
Pergunta e evidência atual
        ↓
Próximo ataque, com limite e produto examinável
        ↓
Contexto congelado → execução → artefatos
        ↓
Revisão crítica → conformidade → integração permitida pelo gate
        ↓
Decisão: continuar, reformular, suspender ou encerrar
        ↓
Próximo ataque, quando houver motivo e capacidade
```

*(In English: Question and current evidence → Next attack, with a limit and an examinable product → Frozen context → execution → artifacts → Critical review → conformance → integration allowed by the gate → Decision: continue, reformulate, suspend or close → Next attack, when there is reason and capacity.)*

### Direction: deciding what is worth pursuing

The director starts from the lab's object, the discarded techniques and the available evidence. It proposes the priority question, the next attack and the alternatives of continuation. It must be possible to explain how the result changes a decision about the research.

The study proposal contains: question; sources and background needed; uncertainty that will be examined; method; execution limit; expected product; acceptance and abandonment criteria of the attempt; destination of the possible results. They are elements of the existing contract, not a new parallel form.

The planner treats the priority between fronts and admission by capacity. The director remains responsible for the content of its lab's plan. The executor does not decide the global priority of the ideas it records.

### Exploration, confirmation and proof have contracts of their own

| Modality | Requirement before starting | What the delivery may establish |
|---|---|---|
| Exploration | Delimited object, domain/sources, search limit and examinable product; abandonment criterion of the route | Candidate pattern, obstruction, useful representation or absence of a candidate in the cut |
| Hypothesis test | Prediction or contrast, pertinent controls and a criterion fixed before the confirmation evidence | Support, refutation within scope or an inconclusive result |
| Demonstration or counterexample | Statement, hypotheses, scope and verifiable obligations | An examinable proof, counterexample or an identified formal gap |
| Reproduction/validation of an instrument | Target, independent reference when available and criteria of agreement | Reliability or limitation of the instrument in the domain verified |

Exploration does not need to anticipate every hypothesis it may generate. A pattern found is not confirmed retroactively with the same data that suggested it. Statistical controls are not required by imitation when the task is an exhaustive enumeration or a proof.

All tasks respect the contract and the frozen bundle. Adjustments already foreseen fit within execution; changes of source, scope or criterion follow the applicable rescope and new freezing. Exhausting the budget does not make a mathematical hypothesis false. In exploration, the kill criterion reaches the delimited attempt, not a nonexistent universal conjecture.

### Delivery and judgment

The delivery opens with the question, the result obtained and the limitation that affects its interpretation. Methods and artifacts allow the conclusion to be rebuilt. It must distinguish: execution carried out, evidence obtained, hypothesis examined and question closed.

Executor, critic and integrator remain distinct actors in the judgment of the same delivery. A blocking opinion prevents promotion. The integrator does not produce the fix nor downgrade the critical finding.

**The pilot keeps the current review rite.** The initial proposal to consolidate corrections and verify only alterations is postponed. Its eventual adoption requires a specific decision that preserves the detection of substantial defects and treats the current instruction to stop at the first failure. There is no licence to ignore a formal error by calling it small.

### Continuity: deciding what the result changed

After the delivery, the front needs a grounded decision: continue by a defined attack, reformulate, suspend with a condition of resumption or close. A partial result may justify any of these decisions, without being counted as a resolved question.

Creating another task is not mandatory. A continuation already foreseen and confirmed may be used without inventing a new deliberative round; when the result requires replanning, direction receives protected service within the pilot's budget.

Lab updates proposed by the director go through `outbox/propostas.md` and confirmation by another actor, per the reading of `diretor.md` §6. Direct writing to the lab by the proposer is not authorized. The link to the lab locates the continuity; it does not certify that the task is scientific.

## 4. Protected service and maintenance

### The unit to be counted

A **service** is a round of the **responsible actor** with work effectively recorded: assembly/execution, opinion, integration or direction proposal. The record references the corresponding event, run, opinion or proposal. Subagents launched within the round do not count separately: whoever answers for the round is the actor, as `zelador.md` already establishes for housekeeping. They are recorded in a column of their own in the final report, outside the quota, so that the cost of delegation is visible without punishing the internal review that the project requires. Resumptions and fixes count; changing the actor's name does not renew the budget.

An order offered, refusal by separation, lack of lease or impossibility of executing are recorded as **offers without service**, with a reason, in the `tentativas.jsonl` of the front's task, which `despertar.js` already keeps for an order received without transition and for a refusal in selection. The delta of §6 extends that record to the case "actor woke up and the front had no eligible stage for it". Offers without service do not count as science carried out. Nor does a transition, alone, prove scientific progress. Duration of work is not recorded by any current instrument; the report uses timestamps of the transitions and does not infer effort from residence between states.

### Experimental reserve

Propose for the pilot the rule **front first if eligible**: in the round of any actor, the selector serves the next eligible stage of the task admitted in the front, whatever its state, before any state band of the ordinary queue; if the front has no eligible stage for that actor, by separation, lease or state, the round goes to the ordinary queue as today. The rule has no global state: there is no turn counter nor alternation between rounds. The 2026-09-07 version proposed 1:1 alternation; it required shared memory of "whose turn it is" between concurrent actors, which `despertar.js` does not have, and was replaced. The reserve accompanies execution, critique, conformance and direction; it does not depend only on the class recorded in the task.

The quota of §5 is what limits the consumption of the front; the selection rule only guarantees that the front does not wait behind maintenance. When the front has no eligible stage for the actor that woke up, the refusal is recorded with a reason and the service debt remains visible, without fabricating progress. Interruptions do not cancel work in execution nor violate leases.

The selected task must declare its substantive product: knowledge of the mathematical object, indispensable validation of an instrument or maintenance of the system. Attaching maintenance to a lab does not turn it into scientific service. The planner checks that distinction when admitting the front, supported by the objective and by the decision that depends on it.

### When maintenance may interrupt

| Case | Evidence required | Exit |
|---|---|---|
| Impediment of the scientific stage | A command/artifact that fails, task affected and consequence for the measurement | Smallest repair or rescope that allows validly executing |
| Impediment of the integration gate | A concrete failure and the requirement that was not satisfied | Fix by the competent role; do not integrate while failing |
| Shared integrity incident | A demonstrable effect on inputs, outputs, records or recovery, even without a single nominal consumer | Contain the effect and restore the affected property |
| Improvement without a demonstrated impediment | Proposed benefit, without a failure that justifies interruption | Stays in the ordinary capacity |

Each interruption records evidence, scope, smallest repair and test/exit condition. Being an ancestor of a tool or promising "more reliability" is not enough. The repair ends when the declared condition is satisfied; new improvements return to ordinary selection.

Every interruption whose declared impediment names the front's task consumes the scientific quota, although it is counted as maintenance; the attribution follows the affected task named in the interruption's evidence, not a later choice. A global problem cannot be worked around to declare a successful integration. Work that can validly be preserved as a draft keeps that state; it does not count as an integrated cycle.

**Round gate red for an outside cause.** The review recorded a failure in C-020 and associated it with OP-661. The reading of `DESPERTAR.md` §6 orders recording and not fixing an outside defect in one's own round; **it does not authorize integration with the gate red**, since `AGENTS.md` §3 says "If it fails, do not integrate anything — fix it or record the impediment". The proposal keeps OP-661 in the ordinary queue, without making it fail the scientific hypothesis or prevent execution that can be validly preserved as a draft. The report separates **observed scientific viability** from **integration released or pending**. An outside global problem is not a scientific failure, but prevents declaring the cycle integrated as long as the applicable integration rule does not allow it. The preparation only activates the selection after it is integrated, per §5: if the global gate prevents that integration, explicitly record that activation impediment, without pretending the pilot started. Altering the scope of the global gate would require a specific normative decision; this proposal does not waive it. If the front itself causes a failure, that integrates its repair and budget.

## 5. Minimal pilot and closing criterion

**Proposed parameters, defined by judgment and subject to decision before activation:** one existing front; one investigation task admitted at a time in that front; the rule "front first if eligible"; two separate quotas, counted in rounds of the responsible actor per §4.

| Quota | Proposed limit | Counts | Starts | When exhausted |
|---|---|---|---|---|
| Preparation | **12 rounds** [juízo] | Platform task that implements the selection of §6: execution, review, conformance and its repairs | At the first round of that task | The pilot closes as **not made viable**, with the impediment recorded |
| Science | **24 rounds or 7 calendar days** [juízo], whichever occurs first | Assembly, execution, redeliveries, review, conformance, direction and interruptions attributed to the front | At the first round of the front after the selection of §6 is integrated and the task admitted | The pilot closes in the outcome that the table below describes |

The limits remain design choices, informed by the estimates of §2: 24 exceeds the reference of T-148 without `sub-` names, of 22 rounds, but the units are not exactly equivalent. Comparing the preparation to a scientific task does not validate its technical budget; 12 is a proposed limit to experiment with. The estimate of about 20 daily rounds of the whole system does not guarantee service at that rate to the front: availability and separation of roles matter. The limit of 7 days may end before the quota; T-108 and T-109 had greater calendar durations in the sample. Report which limit ended the pilot, without automatically attributing that ending to a defect of the flow. The independent ordinary queue enters neither quota. The pilot only admits the front after the preparation is integrated by the normal rite.

Before starting, record in the pilot's contract: lab and task chosen; question; why that case was chosen; evidence already available; work already done; known dependencies; eligible actors for the roles; and the parameters above. Do not choose retroactively the case that ended best. The concrete selection belongs to direction and planning; this document does not rescope T-149 nor any other task. Today there is a single candidate linked to a lab, T-149, whose objective depends on the result of T-148, which the delivery itself declares inconclusive. If T-149 is the one chosen, the readiness check of step 2 of §7 is the first work of the pilot, and the first direction decision treats that dependency before executing.

Do not cancel the existing stock to satisfy the local limit. New possibilities remain as proposals until there is a decision and capacity; that does not prevent independent research outside the pilot. Do not open a second register of questions: use the lab's object and plan, tasks and evidence that exist.

The preparation must produce only the minimum that makes the reserve viable. If it discovers that it needs a broad reform, the preparation quota is exhausted and the pilot closes as **not made viable**. Budget or deadline are not automatically extended. An extension or a new pilot requires an explicit decision, preserving the earlier consumption.

| Operational outcome | Condition |
|---|---|
| Viability demonstrated in the case | Examinable evidence, merit review and conformance concluded without waiver of the gate, plus a decision of continuity/closing recorded by the competent path |
| Partial at the limit | Evidence produced, but review, integration or decision still pending; state exactly the open point, separating an outside global impediment from a failure of the front |
| Not made viable | The path did not reach examinable evidence; record the impediment, including preparation or availability |

"Partial" and "not made viable" above describe the pilot, without creating new states of the task machine. The scientific hypothesis keeps the state that its evidence supports. A negative result may complete a viable pilot; a positive result without judgment does not complete.

In the final assessment, show offers without service, rounds per quota, subagents launched in a column of their own, timestamps of the transitions, artifacts, returns, interruptions, state of the round gate and decision produced. The selection rule is not the criterion of success; it is a condition of implementation. One complete case authorizes considering a controlled continuation, not concluding sustainability or causality. Subsequent cycles must show that the path continues to work without constant extraordinary intervention.

## 6. What needs to change to adopt

The norms below were consulted with `Get-Content`; the code points with `rg -n 'PRIORIDADE|tarefaAlvo|ignorarZeladoria|options.tarefa' research/ferramentas/despertar.js` and `rg -n 'classe|lab' research/ferramentas/propor.js`; the order of the bands with `node -p "require('./research/ferramentas/despertar.js').PRIORIDADE.map(f=>f.estado).join(' > ')"`. The table distinguishes reading of the current state from proposed alteration.

**Where the front may lose its turn.** `PRIORIDADE` is strict and ordered by state: `devolvida > resultado_entregue > em_conformidade > em_revisao > executando > reivindicada > contexto_pronto > montando_contexto > contexto_pendente > criada`; housekeeping is band 0, above all. A newly admitted task is in `criada`, the last band; an eligible maintenance task in an earlier band precedes it. The data of §2 show T-149 without a transition in the period, but do not isolate the cause of each round. The delta needs to beat the state bands, not only band 0.

| Surface | Relevant current reading | Alteration/condition of adoption |
|---|---|---|
| `FLUXO.md`, `PAPEIS.md`, housekeeping role and `DESPERTAR.md` | Housekeeping precedes the other bands and must drain to zero; today the queue is empty, which is not guaranteed during the pilot | An explicit decision by the owner: during the pilot, the front's eligible stage is served before housekeeping and the state bands; housekeeping drains in the rounds in which the front has no eligible stage. No informal guidance to the executor replaces that decision |
| `despertar.js` | Strict selection by state bands; the `tarefaAlvo` path already filters the inventory to one task and is restricted to sub-actors by the guard `options.tarefa && !/^sub-agente-/.test(ator)`; at commit `e00ba210`, the last that touched the file, they are on lines 959 and 1455, and change with each edit; `tentativas.jsonl` already records an order without transition and a refusal in selection | Before the band loop, if there is an admitted front, try to serve its eligible stage to the actor by reusing the `tarefaAlvo` path, with the same separation and lease guards; if there is no eligible stage, record a refusal with a reason in the front's `tentativas.jsonl` and proceed to the bands as today. No turn counter. Reversible by removing the admitted front. Do not use `--tarefa` as a generic bypass |
| Contract of the front and direction output | The director proposes via outbox; the lab is not written directly by it | Name question, link, consumption and forwarding within the existing records; reserve service for an eventual replanning |
| `planejar.js` / `propor.js` | Class and lab are operational fields, with distinct creation paths | In the pilot, explicit admission by question and product; do not require a global reform of those tools before the test |
| Integrator's role and review protocol | A formal defect generates a return | Keep in the minimal pilot; an eventual consolidated review will be a separate change |
| `retrospectiva.js` / pulse | Class and terminality are proxies of product | Use an explicit reading of the pilot's artifacts; later evolution must separate product, outcome and coverage without compulsory historical reclassification |

**Limit of reusing `tarefaAlvo`.** The reading of `despertar.js` by `rg -n 'tarefaAlvo|for \(const faixa|prioridadeEfetiva'` and `Get-Content` shows a return of the linked mode before the routes of blocking and lab direction. Reusing the filter and its guards is useful, but wrapping that mode literally does not guarantee service of the whole chain. The implementation must include the protected forwarding of blocking/opinion and the direction decision after the terminal, keeping the roles. Those paths are part of the acceptance, without freeing `--tarefa` for generic use.

Changing norm is the owner's attribution, per the reading of `research/governanca/protocolos/escalada-ao-dono.md` §1. The alteration of `despertar.js` goes through a platform task with review and conformance. Its creation with `prioridade: 0` is preserved as a proposal, but **does not guarantee service before the earlier bands**: `prioridadeEfetiva` orders candidates within the loop by state. The mention of T-050 in `DESPERTAR.md` describes a task of priority zero that stayed stalled; it does not demonstrate otherwise. To make the preparation viable without depending on the selection that it itself will implement, the adoption needs to name that task for directed service, by order of the owner, with distinct actors and transitions verified by the normal rite. That is a cut of preparation, not a bypass of separation nor a generic use of `--tarefa`. The request of this round is to consolidate the proposal; none of those normative changes was executed. After adoption, routine decisions remain with the competent roles.

## 7. Sequence of execution and verification

1. **Adopt the cut:** record the limited policy of the pilot, parameters and return to the earlier behavior. Preserve the evidence bar and the separation of actors.
2. **Choose the case and check readiness:** direction/planning verify question, sources, product and actors. Check the current gate before promising integration; a failure follows the competent rite.
3. **Implement only the necessary selection, within the preparation quota:** exercise the reserve through the whole chain, a front without an eligible stage for the actor that woke up, concurrent lease, shared incident and exhaustion. Verify return to the earlier selection when closing the pilot. Do not launch an optimization benchmark of the proportion.
4. **Execute the path within the limit:** record evidence, review, repairs and decision. Proposals do not automatically generate a new execution front.
5. **Assess viability and decide on expansion:** leverage the existing record to identify what worked and what prevented. Expand only on the basis of observed cycles; alter parameters prospectively.

Minimum criteria to accept the implementation of selection: a `criada` task of the front is served before a maintenance task in `em_conformidade` or in any other state band; a delivery under review keeps its reserve; blocking and return to direction keep protected forwarding; a hindered actor does not receive a forbidden role; a task already under lease is not duplicated; a front without an eligible stage for the actor generates a refusal recorded in `tentativas.jsonl` and the round goes to the ordinary queue; an incident does not waive integrity; the scientific quota includes redelivery and the preparation quota includes repairs of the implementation itself; closing the pilot restores the earlier behavior. They are criteria proposed for future tests, not tests executed in this round.

## 8. Fate of the adversarial findings

| Finding of the opinion | Treatment in this proposal |
|---|---|
| B1 — conflict with the norm in force | Sections 3 and 6: current review preserved; explicit precedence delta; direction by outbox |
| B2 — capacity without unit/deadline | Sections 4 and 5: definition of service, frustrated offers, total consumption and a finite limit |
| M1 — interruption poorly delimited | Section 4: direct impediment, gate and shared integrity separated |
| M2 — exploration artificially confirmatory | Section 3: contracts by modality and abandonment of the attempt distinct from refutation |
| M3 — pilot confused with causal efficacy | Section 5: earlier readiness, partial exit and local viability |
| M4 — link to the lab as a seal | Sections 3–5: substantive product and decision of continuity verified |
| M5 — broad reform as a prerequisite | Sections 1, 5–7: minimal change; preparation in the budget; reforms postponed |
| m1 — "final" suggesting an active norm | Header and opening: proposal in draft |
| m2 — times attributed to the wrong capture | Dated erratum in the base assessment; the proposal does not use the discrepant times |

Second opinion, on the 2026-09-07 version of this document:

| Finding of the second opinion | Treatment in this version |
|---|---|
| B1 — insufficiency of the initial quota | Sections 2 and 5: estimates and limit of the heuristic; the universal "less than any case" corrected, since T-108 has 9; science 24 separated from preparation |
| B2 — the delta aimed at housekeeping, the front loses its turn in the state bands | Section 6: order of the bands made explicit; housekeeping line conditional; `despertar.js` line names the mechanism and the `tarefaAlvo` path; new acceptance criterion in §7 |
| M1 — 1:1 alternation required a nonexistent global state | Section 4: rule "front first if eligible", without a counter; refusal recorded in `tentativas.jsonl` |
| M2 — preparation without owner nor position | Sections 5 and 6: its own quota, priority zero and directed service to adopt; priority zero alone does not beat bands; front after integration |
| M3 — red gate by OP-661 decided the outcome | Section 4: scientific viability and integration separated; an outside impediment does not refute science, but the gate in force is not waived |
| M4 — counting subagents punished the required review | Section 4: subagents outside the quota, in a column of their own in the report |
| m1 — attribution of repair without an arbiter | Section 4: attribution follows the task named in the interruption's evidence |
| m2 — the single candidate depends on an inconclusive result | Section 5: T-149 and T-148 named; readiness is the first work of the pilot |
| m3 — minutes never available | Sections 4 and 5: mention withdrawn; the report uses timestamps of the transitions |

These tables record the proposal author's response to the opinions. They do not turn any of the reviews into an independent approval of this wording nor into an integration opinion. New divergences must remain identified; nobody judges their own work.

## 9. Expected result and limits

The expected result is a scientific path that receives service and ends in a grounded decision, even when the hypothesis falls or the question remains open. The proposal accepts producing fewer tasks to complete that path.

There is no promise of discovery, a deadline for a theorem, quantified savings or an optimal proportion. The sufficiency of the implementation, the effect of the reserve and the real continuity still need to be observed. The next decision recommended is to adopt the delimited pilot, not to start a general reform.
