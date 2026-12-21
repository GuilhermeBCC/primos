---
id: research.avaliacoes.revisao-op-aceitas-2026-12-09.nota
tipo_documento: sintese.nota_tecnica
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-09
atualizado_em: 2026-12-09
---

# Review of the 224 OPs in state `aceita` — 2026-12-09

*(English translation of `research/avaliacoes/revisao-op-aceitas-2026-12-09/nota.md`. The Portuguese original is the record and the one the validator reads; front matter, ids, OP ids, commands and numbers are unchanged. The verdict names `MANTER`, `RESOLVIDA`, `OBSOLETA` and `REFORMULAR` are kept in Portuguese in the lists because they are the labels used by the review.)*

**Intellectual author:** Guilherme Farias Lima. The agent orchestrated the review and consolidated the result.

> [!aviso] This is a **triage note**, not a claim, opinion nor decision. The verdicts per OP are the
> **report** of the eight subagents `planejador-rev-aceitas-L1..L8` (read-only, each with 28 OPs),
> **not rechecked one by one** by the orchestrator. No OP changed state because of this note.

Question: does each `aceita` OP (accepted between Aug and Nov 2026, none became a task) still make sense today?

Regenerate the count and the coverage check (each `aceita` OP has exactly one verdict):

```bash
node research/avaliacoes/revisao-op-aceitas-2026-12-09/consolida.js > research/avaliacoes/revisao-op-aceitas-2026-12-09/consolida.saida.txt
```

## 1. Count (`consolida.saida.txt`)

| verdict | OPs |
|---|--:|
| MANTER (keep) | 89 |
| RESOLVIDA (propose closing) | 45 |
| OBSOLETA (obsolete) | 33 |
| REFORMULAR (reformulate) | 57 |

The sum equals the total of `aceita` OPs on the date (224 by `oportunidades.js listar`). The numbers come from the output of the script, not from a manual sum.

## 2. Lists by verdict [relato: subagentes L1..L8]

**RESOLVIDA** — some artifact or concluded task already answers what the OP asks for; only the act `oportunidades.js encerrar` by the `revisor-integrador` is missing, with an artifact and a closer distinct from the producer. Caveats per OP are in the batch reports (for example OP-200: only two of the four points checked; OP-313: wait for T-066 to leave `devolvida`; OP-576: resolved by a path other than the literal criterion; OP-993: `RC-T-298` open, severity `maior`).
OP-198 OP-199 OP-200 OP-238 OP-264 OP-276 OP-277 OP-278 OP-281 OP-292 OP-301 OP-304 OP-305 OP-313 OP-314 OP-333 OP-349 OP-371 OP-375 OP-396 OP-408 OP-419 OP-515 OP-521 OP-527 OP-566 OP-576 OP-600 OP-649 OP-662 OP-719 OP-724 OP-726 OP-727 OP-728 OP-729 OP-752 OP-758 OP-764 OP-789 OP-791 OP-795 OP-810 OP-820 OP-993

**OBSOLETA** — the target or premise no longer exists (the `vazão` lineage closed on 2026-09-23, Routes 16-23 and scripts deleted with `legacy/`, an old design replaced by DEC-013). **There is no edge `aceita → recusada`** (FLUXO §7); the only exit by the norm is `encerrar` with an artifact, and the artifact of these OPs would be the very fact that the target left.
OP-145 OP-160 OP-161 OP-162 OP-163 OP-171 OP-182 OP-246 OP-260 OP-293 OP-296 OP-297 OP-299 OP-300 OP-329 OP-340 OP-438 OP-450 OP-488 OP-491 OP-493 OP-499 OP-500 OP-503 OP-504 OP-505 OP-512 OP-516 OP-517 OP-520 OP-565 OP-617 OP-776

**REFORMULAR** — the underlying defect lives, but the target, criterion or premise cites a removed norm or file (`protocolos/`, `PAPEIS.md`, `DESPERTAR.md`, `ciclo-tarefa.md`, "norm is the owner's"), or a delta over the state of the art is missing (AGENTS §2.13).
OP-020 OP-127 OP-129 OP-131 OP-191 OP-203 OP-230 OP-235 OP-236 OP-250 OP-254 OP-255 OP-256 OP-258 OP-259 OP-266 OP-271 OP-284 OP-286 OP-288 OP-289 OP-290 OP-298 OP-303 OP-307 OP-332 OP-376 OP-389 OP-461 OP-501 OP-531 OP-533 OP-547 OP-575 OP-589 OP-597 OP-613 OP-632 OP-633 OP-643 OP-657 OP-658 OP-668 OP-671 OP-676 OP-677 OP-688 OP-705 OP-709 OP-732 OP-753 OP-762 OP-782 OP-785 OP-794 OP-806 OP-992

**MANTER** — the defect or the question remains alive, checked against the current code or file.
OP-146 OP-209 OP-263 OP-274 OP-275 OP-306 OP-308 OP-311 OP-319 OP-331 OP-350 OP-359 OP-365 OP-382 OP-407 OP-428 OP-449 OP-473 OP-478 OP-532 OP-536 OP-541 OP-544 OP-545 OP-557 OP-563 OP-567 OP-568 OP-569 OP-570 OP-572 OP-573 OP-574 OP-582 OP-592 OP-601 OP-605 OP-611 OP-619 OP-629 OP-630 OP-637 OP-638 OP-640 OP-647 OP-652 OP-653 OP-656 OP-664 OP-666 OP-667 OP-690 OP-695 OP-698 OP-699 OP-702 OP-708 OP-715 OP-718 OP-723 OP-731 OP-733 OP-738 OP-746 OP-750 OP-757 OP-759 OP-760 OP-775 OP-778 OP-779 OP-780 OP-781 OP-783 OP-787 OP-788 OP-790 OP-793 OP-799 OP-800 OP-802 OP-809 OP-812 OP-814 OP-817 OP-822 OP-823 OP-825 OP-985

## 3. Patterns that cut across the batches [relato]

1. **The blocking premise lapsed.** Many OPs were accepted "blocked" by `PAPEIS.md §7`, `protocolos/*`, `escalada-ao-dono` or "writing in the legacy is the owner's". Those files no longer exist; the norm is editable by a task (FLUXO §14, DEC-009). The real obstacle that remains is AGENTS §4: one does not write in `fontes-legadas/`, so the fix becomes a dated note, overlay or dossier.
2. **Resolved inside a task and never closed.** The edge `aceita → encerrada` only came to exist with T-217; the tasks that consumed the OPs did not close them. In OP-371 and OP-408 the planner had already written "formal closing pending" in October. T-104 remains `bloqueada` by OP-576, whose resolution already exists.
3. **Norm gaps repeated across several OPs**, candidates for a few level-2 editing tasks: a kill criterion unsatisfiable by construction (OP-235, 250, 254, 255, 258); rate and tautology gate (OP-284, 286, 292, 301, 298, 259); `PREC-C093` (OP-271, 274, 275); `despertar.js`/`tarefas.js` (OP-781, 782, 788, 790).
4. **Obsolete ones with no exit by the norm** (see §2): it is a process decision, and not this note's, whether to open the edge `aceita → recusada` or whether the integrator closes with the artifact "target removed".
5. **Liability with no trace.** One subagent measured 218 `encerrada` OPs with no trace of the act (OP-671); the same value as of 2026-09-07 [relato, script in the subagent's scratchpad, not regenerated].

## 4. What this note does not do

- It neither closes, refuses nor reformulates any OP.
- It does not recheck the verdicts per OP: each subagent cites the commands it ran in its report, which is not versioned here.
- Statements of absence made by `grep` in the batch reports hold as a strong reading, not as proof (AGENTS §2.10).
