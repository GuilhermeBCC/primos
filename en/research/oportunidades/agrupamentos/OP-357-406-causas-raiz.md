---
id: AUD-OP-357-406-CAUSAS-RAIZ
tipo_documento: avaliacao.auditoria
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# OP-357–406 — grouping by root causes

*(English translation of `research/oportunidades/agrupamentos/OP-357-406-causas-raiz.md`. The Portuguese original is the record and the one the validator reads; front matter, ids, paths, commands and code blocks are unchanged.)*

Operational audit of the range `OP-357` to `OP-406`, done in the `arquiteto` role. The document
organizes the queue; it does not judge scientific merit, does not promote any entity and keeps
new research frozen.

## Universe and balance

The command

```powershell
node -e "const {listOpportunities}=require('./research/ferramentas/oportunidades'); /* filtrar IDs >= 357 e contar estado/tipo */"
```

measured **50 opportunities** in the cut: **39 open**, **10 closed** and **1 refused**; by type,
**45 defects**, **4 records** and **1 research**.

In this triage, `OP-385`, `OP-386`, `OP-388`, `OP-398`, `OP-405` and `OP-406` were absorbed by
the earlier root cause `OP-220`; `OP-401` was closed because the record itself carries out its
correction; `OP-402` was closed after `node research/ferramentas/historico.js deriva` returned
zero divergences. `OP-357` and `OP-360` were already closed, and `OP-368` was already refused.

## Remaining groups

| # | root cause | open OPs | joint treatment |
|--:|---|---|---|
| 1 | incomplete memory and separation of actors | `OP-383`, `OP-387`, `OP-390` | fix together with `OP-220`; `OP-354` is the guard against deadlock |
| 2 | concurrency and reservation without effective exclusion | `OP-358`, `OP-376`, `OP-381` | one lease policy for the judgment steps and long executions |
| 3 | opinion without identity or without a link to the judged blob | `OP-379`, `OP-380`, `OP-384` | version the opinion by round/blob and prevent an empty or ambiguous opinion |
| 4 | lifecycle of `labs.js` | `OP-391`, `OP-392`, `OP-393`, `OP-395` | one transactional change: paired history, guarded state and correct origin |
| 5 | incomplete bundle or silent cut | `OP-367`, `OP-372`, `OP-377`, `OP-394` | make dependencies and exclusions a verifiable part of the assembly |
| 6 | semantics of state, briefing and admission | `OP-361`, `OP-362`, `OP-366`, `OP-370`, `OP-374` | reconcile the task with the current world and close doors that promise a nonexistent transition |
| 7 | factual residue in a deliverable | `OP-359`, `OP-369`, `OP-375`, `OP-396`, `OP-397`, `OP-399`, `OP-400` | return only the affected text; do not open a research task |
| 8 | interpretation of instrument or time | `OP-371`, `OP-373`, `OP-382`, `OP-389` | correct what the measurement allows asserting; do not repeat the experiment by default |
| 9 | local tool defects | `OP-363`, `OP-403` | small regression and isolated fix |
| 10 | new research frozen | `OP-365` | no execution while `OP-378` is open |
| 11 | standing freeze rule | `OP-378` | keep open until the owner lifts the restriction or the operational liability reaches zero |

## Order of draining

1. Fix the two local defects (`OP-363`, `OP-403`).
2. Return the factual residues without new measurement (`OP-359`, `OP-396`, `OP-397`, `OP-399`,
   `OP-400`).
3. Close the opinion family (`OP-379`, `OP-380`, `OP-384`).
4. Implement the `OP-220` family with `OP-354` in the same patch.
5. Treat concurrency, assembly and `labs.js` as three independent batches.
6. Keep `OP-365` frozen.

## Limit

Grouping does not amount to asserting that all the IDs of a group are duplicates. Only the items
that converge on the same defect and the same fix were closed by absorption. Items that share an
area but require different death criteria remain open.
