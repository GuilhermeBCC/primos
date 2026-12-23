---
id: AUD-OP-241-356-CAUSAS-RAIZ
tipo_documento: avaliacao.auditoria
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-24
atualizado_em: 2026-08-24
---

# OP-241–356 — grouping by root causes

*(English translation of `research/oportunidades/agrupamentos/OP-241-356-causas-raiz.md`. The Portuguese original is the record and the one the validator reads; front matter, ids, paths, commands and code blocks are unchanged.)*

Operational audit of the range `OP-241` to `OP-356`, done in the `planejador` role. The document
groups the queue; it does not research, does not judge scientific merit and does not promote any
entity.

## Universe and result

The command below found **112 open opportunities** at the start of the audit:

```powershell
$open = @()
Get-ChildItem research/oportunidades -File |
  Where-Object { $_.Name -notmatch '\.log\.md$' } |
  ForEach-Object {
    if ($_.Name -match '^OP-(\d+)-') {
      $n = [int]$Matches[1]
      if ($n -ge 241 -and $n -le 356 -and
          (Get-Content -Raw $_.FullName) -match '(?m)^estado:\s*aberta\s*$') {
        $open += $n
      }
    }
  }
$open.Count
```

Decisions of this round:

- **9 refused as duplicates**: `OP-285`, `OP-294`, `OP-295`, `OP-316`, `OP-318`, `OP-322`,
  `OP-323`, `OP-324`, `OP-335`;
- **6 closed by artifact or absorption**: `OP-262`, `OP-265`, `OP-279`, `OP-282`, `OP-283`,
  `OP-352`;
- **97 remain** in the range. Grouping is not a decision to accept and does not create a task.

## Groups by root cause

Each opportunity appears once, in the primary group. The group names the smallest shared
systemic fix; it does not assert that all the symptoms are duplicates.

| root cause | opportunities | operational reading |
|---|---|---|
| state machine, segregation and dispatch | `241, 242, 244, 268, 269, 280, 295, 302, 312, 316, 322, 323, 327, 338, 354, 356` | selection offers an order that the transition refuses, or guards the actor at only one step |
| opinion contract, review and history | `243, 245, 248, 272, 286, 307, 335, 353` | norm, template, identity and persistence of the opinion diverge |
| bundle, outbox, context and paths | `249, 251, 262, 279, 281, 299, 336, 344` | required source or output does not fit, is not current or points to the wrong root |
| formulation of criterion and instrument | `250, 254, 255, 258, 276, 282, 292, 293, 300, 301, 311, 313, 319, 330, 337, 342, 347, 349, 350, 351` | criterion is unsatisfiable, satisfiable for the wrong reason, ambiguous or below the resolution |
| proposals, opportunities, idempotence and duplication | `261, 267, 285, 291, 294, 324, 348` | command does not record a prior decision, resolves the wrong root or duplicates work |
| precedence and external source of C-093 | `253, 257, 263, 264, 265, 266, 270, 271, 273, 274, 275, 278` | search, depth, citability or attribution do not support the declared reach |
| Paley, orbits and tautology gate | `246, 247, 252, 256, 283, 284, 346, 352, 355` | spelling, control or interface of the gate measures a different object from the one declared |
| null model and signatures of T-076/T-077 | `259, 260` | an injective or constant structural label contaminates the reading of the null |
| elliptic curves: provenance, code and quantization | `287, 288, 289, 290, 296, 297, 298, 304, 309, 310, 314, 318, 325, 326, 329, 331, 332, 339, 340, 341, 345` | producer, scale, failure return, grid or published precision do not align |
| legacy records and links | `303, 305, 306, 308, 321, 333, 334` | count, citation, hosting or dossier diverges from the surface that references it |
| process metrics and coverage | `277, 343` | gate covers a smaller range or metric counts editing as research |

## Duplicates decided

| entry decided | canonical | evidence of identity |
|---|---|---|
| `OP-285` | `OP-261` | same `propor.js confirmar`, `cwd`, phantom tree and colliding `T-001` |
| `OP-294` | `OP-053` + `OP-136` | its own body shows that one covers `R-10` and the other the unregistered retraction |
| `OP-295` | `OP-232` | its own body declares the same root cause and subordination; only the mode of damage changes |
| `OP-316` | `OP-312` | same `devolvida` band, same absent actor and same refusal in `T-083` |
| `OP-322` | `OP-312` | the deadlock is the expansion of the same defect of order between guard and exception |
| `OP-323` | `OP-302` | same event sequence of `T-083` and same absence of `executando` in the guard |
| `OP-318` | `OP-198` | `OP-324` checks same file, lines, ceiling value and death criterion |
| `OP-324` | `OP-198` | meta-record with no residual work after `OP-318` was refused |
| `OP-335` | `OP-245` | second opinion on the same target mints the same duplicated `id: RC-<target>` |

By the opportunities protocol, a duplicate still `aberta` follows the edge
`aberta -> recusada`, always with a reason; `encerrada` is not used to hide a refusal.

## Absorptions and resolving artifacts

| opportunity | resolving artifact | check |
|---|---|---|
| `OP-262` | `research/ferramentas/projetar.js` + `lib/legado.js` | `node research/ferramentas/projetar.js --help` ended in `[PROJECAO] PASSOU` |
| `OP-265` | `T-079`, `PREC-C093-item7-xylouris-2007.md` | terminal event `T-079/000010`: 46/46 sources and PDF in the Exclusions |
| `OP-279` | current living norms and `montar-contexto.js` | `rg` no longer finds the dead routings; what remains is declared historical compatibility |
| `OP-282` | `RES-T-064` sections 4.1, 4.2 and 5 | equivalent mutant measured over 9.913.500 pairs; useful control uses two properties |
| `OP-283` | `RES-T-064` sections 4.2 and 7.1 | denominator corrected to 60.300 and the 20 counts reproduce |
| `OP-352` | `OP-246`, `RES-T-095` and `RC-T-095` | evidence 0/39 against 39/39 incorporated into the canonical opportunity |

## Audit commands

```powershell
Get-Content -Raw research/governanca/papeis/planejador.md
Get-Content -Raw research/governanca/protocolos/oportunidades.md
Get-Content -Raw research/schemas/oportunidade.schema.md
node research/ferramentas/tarefas.js list --root research/tarefas
rg -n "OP-(241|242|...|356)" research/tarefas -g "!**/bundle/**"
rg -n "obsidian/" research/governanca/papeis/montador-contexto.md `
  research/governanca/papeis/curador.md research/governanca/papeis/diretor.md `
  research/governanca/papeis/planejador.md research/governanca/PAPEIS.md `
  research/governanca/DESPERTAR.md research/governanca/DEC-004-autonomia-total.md `
  research/ferramentas/montar-contexto.js
node research/ferramentas/projetar.js --help
rg -n "0/39|39/39|linha 169" research/tarefas/T-095/outbox/resultado.md research/revisoes
```

The commands support facts about the repository. The root-cause classifications are triage
decisions of the planner and do not replace reading each opportunity before executing a fix.
