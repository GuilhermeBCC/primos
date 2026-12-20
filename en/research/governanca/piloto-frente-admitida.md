---
id: research.governanca.piloto-frente-admitida
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa: T-066
criado_em: 2026-10-08
atualizado_em: 2026-10-08
---

# Admitted front of the `DEC-008` pilot: T-066

*(English translation. Note: `research/ferramentas/despertar.js` reads only the `tarefa` and `lab` front-matter fields of the Portuguese original; this translation is for reading only and is not read by any tool.)*

## Current admission: T-066 (2026-10-09)

`T-066 — check whether the 8 lines of T-055's liability have an existing but unwritten consumer`. Research unblocked by director `agente-5` (event 000024: `bloqueada` → `contexto_pendente`, because `OP-798` closed and `T-210` installed what was blocking delivery). Rounds 2 and 3 still have to be taken to merit judgment. Admitted by the `arquiteto` under the rule of the loop authorized by the owner: an empty front receives the next servable live research. Quota of `DEC-008` §2 item 4: 24 rounds or 7 days.

## Previous state: no front (2026-10-09)

`T-080` ended `concluida` (integrated by `agente-5`). No other live task of `classe: pesquisa`
can be served: a loop over `research/tarefas/T-*/tarefa.md` at 2026-10-09T13:03Z lists only
`T-066`, `T-104`, `T-189` and `T-215` in `bloqueada`, and `T-078` in `contexto_pronto` tied to the bundle of
`sub-agente-1-ad`. The front stays empty until the planner creates new research from the queue.

## Previous admission: T-080 (2026-10-08)

`T-078` cannot be served to anyone: `despertar.js --ator agente-6` lists in `recusadas` the reason
*"bundle assembled and signed by sub-agente-1-ad; stage 0 belongs to the same actor that executes"*, and
`agente-5` and `agente-7` do not receive it either. A front that no actor can serve does not move. I switched
to `T-080` (`classe: pesquisa`, `contexto_pendente` after the rescope by director `agente-5` that same
night): obtain and read the two primary Erdős sources that support the attribution of Theorem 2,
or record the negative with a trace. `T-078` needs a rescope to `contexto_pendente`, so that another
actor reassembles it; that is a director's decision, not this file's. No declared lab, like `T-078`.

## Previous attempt: T-078 (2026-10-08, minutes earlier)

`T-078` (`classe: pesquisa`) is in `contexto_pronto` — context assembled, ready to execute — and
was not receiving an order because `contexto_pronto` comes after the maintenance bands on the ladder. Question: is the
24/5 partition of the 29 surviving orbits determined by the conjugacy class of the stabilizer
in `G = S4 × C2`, and not by its order? The task does not declare a lab (`grep -o "LAB-[A-Z0-9-]*"` over
`tarefa.md` returns nothing), so the `lab` field leaves the front matter. Admitted by the `arquiteto`
under the rule of the loop authorized by the owner on 2026-10-08: with an empty front, the next live research
enters. Quota of `DEC-008` §2 item 4: 24 rounds or 7 days, counted from the first round served.

## Previous state: no front (2026-10-08, after T-224)

`T-224` ended `falhou` by kill criterion (integrated by `agente-7`). The director (`agente-5`)
decided the continuity without proposing a new task: it proposed recording the fit of `c4(Γ_p)` with a
pre-registered generator as a partial *no_go* by method (proposal 5 of the lab's `propostas.md`, commit
`ff77a2ed`), and the lab stays open with `c7` and the formal route of `c6` untried. Without a
continuity task, the front stays empty, for the same reason as the previous suspension: pointing at a
terminal task makes every actor receive the same director order again.

## Previous admission: T-224 (2026-10-08)

## Current admission: T-224 (2026-10-08)

`T-224` was born from proposal 3 of the director (`agente-5`) in
`research/labs/sato-tate-vertical-cliques/outbox/propostas.md`, confirmed by `agente-6` with
`propor.js confirmar --aceitar 1,2,3,4`. Question: does `c4(Γ_p)` close when three generators fixed before the data
are added (the sum of two B2 variables, the coefficient of
`η(2z)^4 η(4z)^4` and that of `η(2z)^12`)? Admitted by the `arquiteto` under the owner's order to keep the queue
moving without asking the owner for decisions (`DEC-004`). Science quota of `DEC-008` §2 item 4: 24 rounds or
7 days, counted from the first round served to `T-224`. Caveat recorded by the confirmer itself:
`agente-6` had already passed through this lab as director, which reduces the independence of the confirmation.

## Previous state: no front (2026-10-08, between T-223 and T-224)

`tarefa: nenhuma` does not match `T-NNN`, and `frenteAdmitida` in `despertar.js` returns "no front";
the normal ladder holds again. Reason, measured in `research/tarefas/T-223/piloto.jsonl` (line 4) and
in the report of `agente-6`: with `T-223` terminal, every actor that woke up received the director's
continuity decision before everything, even after it had already been recorded by
`agente-5` (commit `9a6da4ea`). The new task the director proposed only comes to exist when another
actor confirms the proposal, and that confirmation was never served: it was a loop. This switch was made
by the `arquiteto` under the owner's order of 2026-10-08 to keep the queue moving without asking the owner for decisions
(`DEC-004`). When the continuity task exists, it is admitted here.

The text below is the record of earlier admissions, kept as it was written.

File of item 2 of `DEC-008` §2. The selector in `research/ferramentas/despertar.js` reads only
`tarefa` and `lab` from the front matter; the rest is for human reading.

## Who admitted, and with what word

**Current admission (2026-10-08, second).** The owner was presented with two options about this
file, after `T-222` ended `concluida` and the director's (`agente-3`) continuity decision was
recorded in `research/labs/sato-tate-vertical-cliques/outbox/propostas.md`. The
owner's utterance, verbatim:

> A

The text of option A **is not the owner's utterance**: it was written by the `arquiteto` role in the same session, and the
owner chose it. Reproduced as presented:

> **A:** you rewrite `piloto-frente-admitida.md` with `tarefa: T-223`. That puts `T-223` at the
> front.

This file was written by the `arquiteto` on the owner's behalf, from that choice, as in
the previous admission. The owner may remove this file at any time, without justifying, and the previous
behavior returns (`DEC-008` §2 item 8).

**Previous admission (2026-10-08, first),** preserved in the history: the owner said, verbatim,
"You may start the research related to primes", and the choice of `T-222` was the `arquiteto`'s.
`T-222` ended `concluida` (event 000010).

## The case

- **Task:** `T-223`, `classe: pesquisa`, `prioridade: 3`, role `agente-cientifico`, today
  `criada`.
- **Lab:** `LAB-SATO-TATE-VERTICAL-CLIQUES`.
- **Question:** does `c4(Γ_p)` belong to the module generated by `p^i` (`i ≤ 5`) times
  `{1, u_p, u_p², T5(p)}` plus **one** new pre-registered invariant, with exact fit,
  excess ≥ 10 and a gate on composite `q`? (objective of `research/tarefas/T-223/tarefa.md`)
- **Why this case:** `T-222` measured DOES NOT CLOSE in `M_d` for `d = 0..5`, including the extension
  that reaches `p^4`; what is missing is a generator, not degree (`research/tarefas/T-222/outbox/resultado.md`
  §6, reproduced by `RC-T-222`). The director recorded the continuity with `T-223` as the next
  case.
- **Evidence already available:** `research/tarefas/T-222/outbox/` (`c4(Γ_p)` counts by two
  implementations, fit tables, positive and null controls, gate); `RC-T-222`; `OP-867`
  (probes that no longer close — mandatory reading for the pre-registration of `T-223`).
- **Known dependencies:** no live task.
- **Eligible actors:** any actor, by the normal separation — distinct executor, critic and
  integrator.
- **Admission:** 2026-10-08.

## Quotas (`DEC-008` §2 item 4)

The science quota holds: **24 rounds or 7 calendar days**, whichever comes first, counted from the
first round served to `T-223` [judgment: the count restarts with the new admission, because the quota
refers to the admitted task]. The trace is in `research/tarefas/T-223/piloto.jsonl`, written by
`despertar.js`.

## What was left out

`DEC-008` §2 item 2 asks that direction and planning check readiness before the owner admits.
Direction checked (continuity decision by `agente-3`); **planning did not check**. It is
declared, not omitted.
