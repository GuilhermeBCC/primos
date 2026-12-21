---
id: research.avaliacoes.fluxo-ciencia-2026-09-07
tipo_documento: avaliacao.auditoria
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-09-07
atualizado_em: 2026-09-07
---

# Architectural assessment: is the flow producing research?

*(English translation of `research/avaliacoes/fluxo-ciencia-2026-09-07/avaliacao.md`. The Portuguese original is the record and the one the validator reads; front matter, ids, commands, file names, task ids and numbers are unchanged. Decimal commas of the original are written as points. Quoted `Infinity` and `null` are as in the source.)*

## Scope and conclusion

An assessment requested by Guilherme Farias Lima, made in the role of architect. It is not a merit opinion on the measurements themselves, nor an authorization for scientific integration. It does not change norms, priorities or tasks.

**The flow produces scientific investigation, but does not guarantee its continuity.** The evidence supports a system dominated by detection and processing of internal problems, with insufficient classification to measure the scientific product, generation of work greater than recent closing, and the direction of the labs depending on whether the earlier queue allows it. It does not support asserting that nothing scientific was done, that all review is waste or that housekeeping alone explains the problem.

The main problem is one of **selection, continuity and measurement of the work**. Preserving the separation of executor, critic and integrator is compatible with changing those three points.

## Method and reproduction

**M1 — operational census:** `node research/avaliacoes/fluxo-ciencia-2026-09-07/medir.js`. Output preserved in `medidas.json`, capture started at **2026-09-07T21:25:34.326Z**. It reads tasks with `listTasks` and `readTask`, events, opportunities, opinions and labs; it calls `retrospectiva.medir` and `planejar.planejar` without reserving or emitting work. It includes hashes of the task documents, events, opportunities, opinions and telemetry read.

**M2 — analysis of the snapshot:** `node research/avaliacoes/fluxo-ciencia-2026-09-07/analisar.js`. Output preserved in `resumo.json`. All the operational numbers below come from M1/M2, unless an expressly different source is given. The reproduction of M2 does not depend on the queue continuing to change.

**M3 — semantic check:** reading directed by `Get-Content` of the files named in each finding; the objectives are also in M1. For the mathematical delivery T-148, sections 0, 4–5 and 13, the inventory of sections and the list of artifacts were read. For T-108, sections 1–2; for T-109, section 0. A new full review of those experiments was not made.

**M4 — verification of the layer:** `npm run research:preflight`, executed in this assessment. Result: it failed because of `research/evidencias/brain/C-020/evidencia.md`, a hypothesis confirmed within scope without R3/R4. It also warned of a digest divergence in the ownership history and in RC-T-159-r3. The C-020 error is already recorded in OP-661, located by `rg -n '^# OP-.*preflight' research/oportunidades -g '*.md' -g '!*.log.md'`.

Reproduction limits: M1 is a sequential read in a repository with concurrent work, not a frozen transaction. Its date marks the start of the capture. A new execution measures another state; the hashes allow comparing the documents captured, but do not preserve each version of all the code dependencies. The `Infinity` of the cap was serialized as `null` by JSON: **it does not mean a zero cap**. The constant was checked with `Get-Content research/ferramentas/planejar.js`.

## Measurements

### Stock and input

| Exact quantity | Result | Source |
|---|---:|---|
| Tasks in the census | 172 | M2, `totais.tarefas` |
| Concluded / failed / canceled | 80 / 10 / 28 | M2, `totais.estados` |
| Non-terminal | 54, difference between total and terminal | M2, same fields |
| Created / blocked / pending context | 28 / 15 / 6 | M2, `totais.estados` |
| Live tasks without a transition for more than 72 hours | 25 | M2, `paradas_72h` |
| Opportunities of defect / record / research | 562 / 70 / 28 | M2, `totais.oportunidades` |
| Total opportunities | 660, sum of the classes | M2, same field |
| Opportunities accepted / in task / open | 132 / 29 / 79 | M2, `totais.oportunidades_estados` |
| Candidates of the triage: defect / research / record | 152 / 10 / 16 | M2, `planejamento.candidatas` |
| Position of the first research candidate | 153rd | M2, `planejamento.primeira_pesquisa_posicao` |

An opportunity is not a task, nor an hour worked. These counts show the composition of the recorded demand; they do not directly measure the fraction of the budget consumed by maintenance. Nor do they semantically classify all the opportunities: they use the typing recorded.

### Input and output per window

Source: M2, `periodos`. Dates in the project's time zone; the last window is partial. "Terminal" includes cancellation and failure, therefore it does not mean a scientific result. They are tasks currently terminal whose last event falls in the window, not all the terminal events that have occurred.

| Window | Tasks created | Terminal tasks | Difference | Returns recorded |
|---|---:|---:|---:|---:|
| 10–16/Aug | 58 | 43 | +15 | 0 |
| 17–23/Aug | 43 | 15 | +28 | 2 |
| 24–30/Aug | 23 | 45 | −22 | 20 |
| 31/Aug–06/Sep | 39 | 11 | +28 | 14 |
| 07/Sep to the capture | 9 | 4 | +5 | 10 |

Since 31/Aug: **48 entries for 15 terminals**, a difference of **33** (M2, `desde_31ago`). This demonstrates a recent imbalance between input and output. It does not demonstrate by itself that removing the cap caused the imbalance: there is no control for composition, availability of actors or complexity.

### Where calendar time accumulates

Source: M2, `espera`, produced by `retrospectiva.medirVazao`.

| State | Summed hours of residence |
|---|---:|
| bloqueada | 6257.3 |
| contexto_pendente | 4339.7 |
| criada | 3965.0 |
| em_conformidade | 1790.5 |
| montando_contexto | 258.4 |
| executando | 66.8 |

These are cumulative sums between records, with tasks able to coexist. **They are not CPU hours, hours of the agents or an estimate of financial cost.** They do not authorize saying that only a small percentage of the effort was science: part of the work may occur before the transition that declares it. They support locating stock and waiting, not productivity per person.

## Findings

### A — The central indicator mixes different products

M2 records **83** tasks of class `pesquisa`; **76** of them have no lab. The origin recognized by the pulse extractor is `defeito` in **10**, `registro` in **1**, `pesquisa` in **1** and unrecognized in **71**. "Unrecognized" does not mean without provenance: the regex requires a specific wording. The fix of OP-114 covers the origin channel it can recognize; it does not resolve the semantic classification of every task.

Reading the objectives recorded in M1, there are concrete counterexamples to the use of the class as a scientific product: T-129 counts dossiers, T-132 treats documentary promotion, T-136 decides storage of origins, T-137 corrects a section, T-140 adds a layer of triage by embedding, T-142 sizes the documentary liability, T-144 decides the destination of absent code and T-145 extends an audit tool. All are labeled `pesquisa` in the snapshot. That does not imply uselessness; it implies that they cannot be counted as mathematical questions answered.

**Consequence:** it is not defensible to publish a historical rate of scientific production from those classes. This assessment does not invent a "true" percentage without classifying the corpus of deliveries. It demonstrates that the current counter does not identify the product requested.

### B — There is real research, but operational conclusion does not close the question

The current pulse counts **3 hypotheses tested since 03/Sep**: T-108, T-109 and T-148 (M2, `pulso`). The directed reading differentiates:

| Task | What the delivery investigates | Declared result / limit of the assessment |
|---|---|---|
| T-108 | Existence of low-divergence mutants in the carry comparator | Negative by the kill criterion; it is validation of an instrument with arithmetic content. Reading sections 1–2 shows that the earlier table already allowed the negative to be anticipated. That has value as reproduction, but is not equivalent to an entirely new question. |
| T-109 | Blindness of the comparator to support to families of mutations | Systematic validation of an instrument; section 0 declares enumeration and checks. It is not a simple text fix. |
| T-148 | Robustness of the spectral signature of the counting error of power-free numbers | Mathematical investigation with reproduction, controls and caveats; the front matter and section 13 say `inconclusivo`, although the task is `concluida`. |

Reading sources: `Get-Content research/tarefas/T-108/outbox/resultado.md`, likewise T-109 and T-148; sections described in M3. I did not re-execute those experiments nor attest mathematical originality. The scientific numerical results of those reports are not promoted by this assessment.

The counterexample T-148 is particularly useful: there was production of evidence and partial reduction of uncertainty, but the question did not receive a closed verdict. `medirPulso`, read in `research/ferramentas/retrospectiva.js`, accepts a `concluida` task without consulting the delivery's `estado_execucao`. Thus the same output "hypothesis tested" gathers reproduction, validation of an instrument and an inconclusive result.

**A necessary adjustment to my earlier answer:** demanding only "question answered" would also hide legitimate partial progress. They must appear separately: experiment executed, uncertainty reduced, question closed and originality established.

### C — The protection of research is conditional and indirect

M1 executed `congelamentoPesquisaAtivo`: **false**. The freeze OP-378 **does not explain the current situation**. The reading of the history of OP-378 records its closing on 26/Aug; the current effect was measured, not inferred from that history.

M2 measured the emptiness rule **switched off**, fed by the stored pulses of 03/Sep and 07/Sep, with **0 and 1**. This differs from the pulse recomputed in M1, which already counts **3**: one is the persisted signal consumed by the planner, the other a new measurement. They are not competing numbers of the same instant.

The first research candidate is at position **153**, behind **152 defects**. That position is of triage, **it does not equal 152 rounds of waiting**: the planner may process more than one candidate per round. Even so it demonstrates that the normal ordering places the scientific demand after the selected liability.

Reading `despertar.js` in the bands of housekeeping, states, blocked ones, orphan labs and planning, the generation of scientific direction is only considered after the earlier queues. The housekeeping policy, read in `FLUXO.md`, requires priority draining. That demonstrates a structural possibility of deprivation; the census does not identify how many rounds were effectively consumed by that band. There is no causal trial here that isolates housekeeping from blocks, reviews or lack of actors.

The default cap is at `Infinity`, by a decision documented in the comment of `planejar.js`; therefore a lack of vacancies under the default cap **does not explain the current situation**. The current risk is admitting work without guaranteeing capacity to execute it.

### D — The link between tasks and scientific program is incomplete

Of the **9 open labs**, **7** have no linked live task. In the others, the live task is T-129, counting dossiers, or T-149, investigation of the amplitude exponent, still `criada` and with only the creation event. Source: M2, `labs_abertos` and `casos`.

The official indicator "labs with activity" marks **3 of 18**. The reading of `medirPulso` explains that a single linked non-terminal task suffices; it does not require recent execution. For that reason a lab with a merely created or blocked task may seem active. In addition, research without a `lab` field is invisible to that link; T-148 is an example, although the delivery treats an object related to the unification lab, whose `lab.md` was read in this assessment.

There is a second blind spot: **the 10 `falhou` tasks have no lab**, while the official counter reports **0 failures not absorbed**. Source: M2, `falhas`; reading of `retrospectiva.js`, a filter that returns false when `!f.lab`. The zero means that no linked failure required absorption; **it does not prove that every negative result fed a next scientific decision**. Nor does it prove that nothing was reused: proposals and references between tasks may transmit knowledge by another path.

### E — Review contains value, but redelivery accumulates cost

There are **46 transitions to `devolvida` in 26 tasks**. T-148 records **52 events, 8 deliveries and 7 returns**; T-109, **29 events, 3 deliveries and 2 returns**. T-108 reached the negative result with **1 delivery and no returns**. Source: M2, `totais` and `casos`.

Reading the errata and section 13 of T-148, some reviews corrected relevant matter: attribution of an independence that did not exist, interpretation of the criterion and universals that the nulls did not support. Other corrections treat transcription fidelity, hashes and wording. It is not legitimate to conclude that all the turns were bureaucratic or dispensable.

What can be concluded: a scientific delivery may consume repeated cycles of writing and judgment. This assessment lacks an experiment that compares the same delivery under consolidated review with the current protocol; hence there is no demonstrated estimate of savings from simplifying.

### F — The flow can turn study of the instrument into a continuous front

Reading the objectives of T-112 to T-125 and T-162 to T-169 in M1, there is a sequence of studies of window, rounding, quantiles, seeds and selection of the wait indicator. T-168 and T-169 are `pesquisa`, although born from that investigation of the flow's telemetry. There are testable statistical questions there; the problem is their distance from the number-theory object and the absence, in those objectives, of a nominal scientific decision that depends on the next refinement.

That supports a hypothesis of cause: **a system that opens new tasks at each limitation found can do methodologically careful research on itself indefinitely**. The local validity of the task does not guarantee global priority. A kill criterion per task does not replace a closing criterion for the maintenance front.

### G — Earlier fixes improved parts, without demonstrating sustained recovery

The stored pulse of 07/Sep-8 compares with 03/Sep and records a drop from **34 to 23 targets with a blocking opinion** and from **17 to 15 blocked tasks**. Source: `Get-Content research/projecoes/retrospectiva-2026-09-07-8.md`, Encerrados section, generator `retrospectiva.js`. They are published historical numbers, not an independent reconstruction of each closing.

In snapshot M2 there are **24 open blocking opinions**, while M1 records **23 targets**: opinions and targets are different quantities. Mixing them would erase precisely the improvement that is meant to be assessed.

The correction of the class channel is documented in OP-114 and OP-212, read with `Get-Content`; the current classification still contains the counterexamples of finding A. The emission of the retrospective follows a pending item recorded in OP-569 (`aceita` in the census). The effect that matters — sustained scientific production — cannot be established by comparing only those drops: the recent input remains greater than the output and the link to the labs remains incomplete.

## Rival explanations and what did not fall

- **"There are no scientific ideas."** It does not explain everything: there are eligible research opportunities and T-149 created, besides the production T-148. The quality of all the candidates was not reviewed; existence does not equal readiness.
- **"The fixes are all unnecessary."** Refuted as a universal by the reading of substantive corrections of T-148. The reliability of the measurements really does depend on certain fixes.
- **"Assembly is the dominant bottleneck."** It is not what the accumulated residence indicates. The largest wait is in bloqueada, contexto pendente and criada; that does not measure the cognitive cost of the bundle.
- **"More actors would solve it."** It is an untested possibility. Increasing service may decrease stock, but alone does not fix the composition of the demand, the labels or the scientific chaining.
- **"The system does not work."** Too strong. There is traceability, negative results, reported re-executions and review capable of correcting conclusions. The failure demonstrated is converting those capabilities into a continuous scientific program.

## Proposals proportional to the evidence

1. **Give explicit capacity to an existing scientific front**, including its execution and review. The front must name the mathematical question, the experiment that separates alternatives and the next decision in each outcome. The denominator must be orders effectively served; not titles with class research. My earlier suggestion of a 2:1 proportion was a design choice, **not a ratio derived from the data**.
2. **Limit interruption to the demonstrated impediment of the chosen task.** A defect that invalidates the result requires a solution or rescope. A telemetry refinement can wait. That requires naming the consumer and the command that fails, leveraging the provenance already required; it asks for no new committee nor a new catalog of norms.
3. **Close the maintenance front by operational sufficiency.** Before a new task on the instrument, make explicit which decision changes with the result. If the refinement does not change the decision, record it without automatically converting it into priority execution. Apply first to the calibration sequence of the wait indicator.
4. **Correct the reading of the product using the existing artifacts.** Separate maintenance, migration, validation of an instrument and mathematical investigation; show negative, partial/inconclusive result and closed question. The first step may be an explicit classification of the pilot front, without retroactively migrating the whole tree.
5. **Close the chaining of the pilot front.** Link each delivery to the question and to the lab, and choose the next test from the result, including when negative. A missing field must appear as unknown coverage; not as zero absorption failures.

These are proposals to the owner, not changes executed. The assessment does not recommend abolishing independent judgment nor promoting claims to improve a dashboard.

## How to assess whether the change worked

Use one front and the same records already available. Declare before the pilot: question, service capacity, effort limit, controls, possible outcomes and what interrupts execution. Measure orders served, arrival at the first evidence, returns and the scientific decision produced. Compare with the baseline without treating calendar duration as effort.

The pilot improves the process if it manages to produce examinable evidence and a scientific decision compatible with it, within the declared limit. A negative or partial result may count as learning; it must not automatically become "question closed". If only the number of tasks, reports or labeled hypotheses grows, the problem remains.

## Not applied, closed and final limits

No policy was altered in this assessment. OP-569 remains as an already recorded pending item; OP-114 and OP-212 are precedents of the class fixes; OP-343 is a precedent of the difficulty of measuring lab activity. The partial improvement in blocks was acknowledged above, without automatic causal attribution.

The set of theorems or claims of the corpus was not revalidated. Tokens, financial cost, availability of the actors, execution outside the events or full coverage of the dispatches were not measured. The collection of the objectives and the reading of the titles were census-like; the human reading of the objectives and deliveries was directed and identified. For that reason this report offers a complete operational diagnosis within the declared scope and delimited causal hypotheses, **not a definitive count of scientific discoveries nor a causal proof of which change maximizes research**.

The preflight prevents declaring the global layer validated. The files of this assessment stay as a draft for examination; they were not integrated as a canonical decision.

Final verification: M2 was re-executed and its JSON compared structurally to the preserved `resumo.json`, with exact equality. A cross-check by `node -e` of the snapshot compared the `status` of each task to the destination of the last transition, using `criada` in the absence of a transition: all 172 matched. The preflight was repeated after creating the headers and histories; it kept the same C-020 error and the same warnings, without pointing to an error in the artifacts of this assessment. This validates the consistency of those aggregations, it does not amount to an independent review of their interpretations.

## Erratum of 2026-09-07 — residence attributed to the wrong capture

The adversarial review of the proposal found a difference between the residence table above and M2. A check by `node research/avaliacoes/fluxo-ciencia-2026-09-07/analisar.js` and a JSON reading of `medidas.json` and `resumo.json` confirmed: both preserved files agree. The table in the text used a preliminary execution, but attributed its numbers to the later snapshot. The attribution was wrong; there is no evidence of alteration of the snapshot.

The values of M2 for the affected states are: `bloqueada` **6257.7 h**, `contexto_pendente` **4339.9 h**, `criada` **3965.6 h**, `montando_contexto` **258.5 h**. The other values of the table check out. The check command is `node -e "const fs=require('fs');const a=JSON.parse(fs.readFileSync('research/avaliacoes/fluxo-ciencia-2026-09-07/resumo.json','utf8').replace(/^\uFEFF/,''));console.log(a.espera.map(x=>x.estado+': '+x.horas).join('\n'));"`. They are summed hours of residence, with the same limitations already declared. The order of the states and the diagnosis do not change. The original table was preserved as a dated record, corrected by this note.
