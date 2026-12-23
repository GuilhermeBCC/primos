---
id: AUD-OP-121-240-CAUSAS-RAIZ
tipo_documento: avaliacao.auditoria
estado_documental: final
autoria: Guilherme Farias Lima
alvo_entidade: OP-121..OP-240
criado_em: 2026-08-24
atualizado_em: 2026-08-24
---

# OP-121..OP-240 — grouping by root cause

*(English translation of `research/oportunidades/agrupamentos/OP-121-240-causas-raiz.md`. The Portuguese original is the record and the one the validator reads; front matter, ids, paths, commit hashes, commands and code blocks are unchanged.)*

## Scope and role

Queue audit done in the `planejador` role. It does not judge scientific merit: it measures
identity of defect, existence of a resolving artifact and queue state. The cut read was `OP-121`
to `OP-240`, main documents only, excluding `*.log.md`.

Before the decisions below, the cut had **117 open OPs**. The audit found **24 items already
resolved or absorbed**, **3 semantic duplicates** and **90 remaining items**. After
application: **90 open, 26 closed, 3 refused and 1 in task** in the cut. Of the 26 closed, 24
were decisions of this triage and 2 were already closed before it.

## Fourteen remaining root-cause groups

| # | root cause | OPs | queue decision |
|--:|---|---|---|
| 1 | new research | `OP-144`, `OP-166`, `OP-172` | outside the current priority; not refused |
| 2 | bundle, source resolution and provenance | `OP-133`, `OP-143`, `OP-151`, `OP-153`, `OP-157`, `OP-174`, `OP-175`, `OP-176`, `OP-179`, `OP-196`, `OP-213`, `OP-217`, `OP-228`, `OP-233` | systemic fix before treating symptoms |
| 3 | queue, proposals, projections and retrospective | `OP-134`, `OP-138`, `OP-188`, `OP-189`, `OP-191`, `OP-192`, `OP-212`, `OP-215`, `OP-218`, `OP-226`, `OP-227`, `OP-230`, `OP-231` | consolidate by tool |
| 4 | actors, states, leases and telemetry | `OP-139`, `OP-207`, `OP-220`, `OP-221`, `OP-222`, `OP-232` | one state-machine front |
| 5 | task contract or criterion that is infeasible, ambiguous or with a false premise | `OP-130`, `OP-132`, `OP-154`, `OP-156`, `OP-167`, `OP-184`, `OP-185`, `OP-193`, `OP-194`, `OP-235` | correct the wording before executing |
| 6 | CRT/RH and result persistence | `OP-122`, `OP-123`, `OP-124`, `OP-131` | traceable documentary correction |
| 7 | `C-108` and provenance of `E(X)` | `OP-126`, `OP-127`, `OP-128`, `OP-129` | one provenance/generator task |
| 8 | `C-013`, retractions and ledgers | `OP-136`, `OP-137`, `OP-198`, `OP-199`, `OP-200`, `OP-201`, `OP-202`, `OP-203`, `OP-238` | reconcile ledger and producers together |
| 9 | Kummer Routes: validation declared versus measured | `OP-145`, `OP-146`, `OP-147`, `OP-148`, `OP-149`, `OP-160`, `OP-161`, `OP-162`, `OP-163`, `OP-171`, `OP-180`, `OP-182` | one coordinated correction of the Routes |
| 10 | instrument of `C-012` | `OP-152` | fix the sentinel and the failure counters |
| 11 | migration and Sato lineage | `OP-158`, `OP-159` | reconcile transcription and application of the fixes |
| 12 | active claims that are contradictory or conditional | `OP-177`, `OP-178` | qualify the statements without adjacent research |
| 13 | `MED-C081`: regeneration, citation and provenance | `OP-204`, `OP-205`, `OP-206`, `OP-209`, `OP-210` | one documentary review of the MED |
| 14 | scientific method and controls already measured, still without a documentary decision | `OP-168`, `OP-181`, `OP-234`, `OP-236`, `OP-237` | preserve as evidence; do not promote |

Each remaining OP appears once in the table. Thematic proximity was not treated as duplication
when the artifact, the corrected field or the smallest fix were distinct.

## Duplicates refused

| duplicate | canonical | evidence of identity |
|---|---|---|
| `OP-140` | `OP-218` | both measure the local `VIVAS` lists of `planejar.js`/`labs.js`; the canonical absorbs the omissions of `em_conformidade` and `devolvida` |
| `OP-150` | `OP-215` | same `recusadas` bucket and same rendering of decision in `propor.js`; `OP-215` contains the systemic formulation and the two instances |
| `OP-190` | `OP-226` | same criterion copied verbatim to a task with a different verb and inverted polarity |

## Items closed by a resolving artifact

| OPs | resolving artifact or event |
|---|---|
| `OP-125` | `research/governanca/papeis/revisor-critico.md`, lines 165–175; commit `7940b1d` |
| `OP-135` | `research/ferramentas/planejar.js`, reading of `papel_alvo`; commit `b1ca3a3`; `T-057` concluded |
| `OP-141`, `OP-187` | `research-meta` parser in `metadata.js`; commit `8787c09`; freezing measured in `T-046` |
| `OP-155`, `OP-169`, `OP-211` | `T-069` and `T-070`, terminal events `000010` |
| `OP-164` | `T-064/outbox/resultado.md`, non-degenerate control on the five primes; task concluded |
| `OP-165`, `OP-170`, `OP-186` | current preflight green and `legacy/`/`obsidian/` roots recognized; the distinct residue remains in `OP-233` |
| `OP-183` | `T-095/outbox/resultado.md`, falsifier and positive control executed; task concluded |
| `OP-195`, `OP-214`, `OP-216` | state `devolvida`, `ator_devolucao` and routing integrated by `T-070`; terminal event `000010` |
| `OP-197` | correct boundary of the `research-meta` block in `metadata.js`; commit `2ca5eda` |
| `OP-208` | `T-052/bundle/prova-contexto.md` includes `taxonomia/estados.md`, which defines R0–R4 |
| `OP-219` | `ator_merito` projection, `juizesDeMerito` and filters; commit `5af2996`; `T-069` concluded |
| `OP-223`, `OP-224`, `OP-225`, `OP-229` | `retrospectiva.js` separates stalled queue and bottleneck and labels the average; `T-073`, terminal event `000010` |
| `OP-239`, `OP-240` | `T-075/outbox/resultado.md`: families `24+5` and cross-check `11/11` against `0/11`; terminal event `000010` |

## Commands that produced the assertions

State inventory in the cut, before and after the decisions:

```powershell
$ops = Get-ChildItem research/oportunidades/OP-*.md |
  Where-Object { $_.Name -notlike '*.log.md' -and $_.Name -match '^OP-(\d+)-' -and
    [int]$Matches[1] -ge 121 -and [int]$Matches[1] -le 240 }
$ops | ForEach-Object {
  $raw = Get-Content -Raw $_.FullName
  [regex]::Match($raw, '(?m)^estado:\s*(\S+)').Groups[1].Value
} | Group-Object | Sort-Object Name
```

Confirmation of the three duplicates:

```powershell
rg -n "VIVAS|em_conformidade|devolvida" research/ferramentas/planejar.js research/ferramentas/labs.js
rg -n "recusadas|nao selecionada|encaminhar por|\*\*recusada\*\*" research/ferramentas/propor.js
rg -n "criterio.*(herdado|copiado).*verbatim|sinal invertido" research/oportunidades
```

Confirmation of the platform fixes and terminal events:

```powershell
rg -n "RX_RESEARCH_META|papel_alvo|DEVOLUCAO_SEM_CONSERTO|ator_devolucao|ator_merito|gargalo-por-estado" research/ferramentas
git log -S"meta.papel_alvo" --oneline -- research/ferramentas/planejar.js
git log -S"RX_RESEARCH_META" --oneline -- research/ferramentas/metadata.js
git log -S"ator_merito" --oneline -- research/ferramentas/tarefas.js
Get-Content research/tarefas/T-069/eventos/000010-tarefa-transicao.md
Get-Content research/tarefas/T-070/eventos/000010-tarefa-transicao.md
Get-Content research/tarefas/T-073/eventos/000010-tarefa-transicao.md
Get-Content research/tarefas/T-075/eventos/000010-tarefa-transicao.md
```

Gate of the layer after materialization:

```powershell
npm run research:preflight
```

## Limits

`encerrada` here means that an artifact exists that resolves the statement of the OP; it does not
promote a claim nor reclassify merit. `recusada` means only a queue duplicate, with the evidence
preserved in the refused document and pointed to the canonical. The document alters no ID
outside the cut nor decides the three new-research opportunities.
