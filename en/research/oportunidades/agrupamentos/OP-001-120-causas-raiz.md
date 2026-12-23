---
id: AUD-OP-001-120-CAUSAS-RAIZ
tipo_documento: avaliacao.auditoria
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-24
atualizado_em: 2026-08-24
---

# Root-cause audit — OP-001 to OP-120

*(English translation of `research/oportunidades/agrupamentos/OP-001-120-causas-raiz.md`. The Portuguese original is the record and the one the validator reads; front matter, ids, paths, commands, code blocks and their output are unchanged.)*

## Scope and limit

A planning audit, in read-only mode, of the opportunities with ID between `OP-001` and `OP-120`
whose front matter declared `estado: aberta` on 2026-08-24. The work groups items by root cause
and looks for two classes of safe queue reduction:

1. semantic duplicate, with a canonical OP that fully covers the same object;
2. item already absorbed or resolved by a task or terminal artifact.

This audit does not judge scientific merit, does not decide lab state, does not promote claims
and does not alter any individual OP.

## Population measured

The PowerShell command below read the source documents, excluded `.log.md` companions, limited
the ID to the range and counted `estado: aberta` by `tipo`:

```powershell
$c=0;$d=@{};Get-ChildItem research/oportunidades -File -Filter 'OP-*.md' |
  Where-Object {$_.Name -notmatch '\.log\.md$'} |
  ForEach-Object {
    if ($_.BaseName -match '^OP-(\d+)-' -and [int]$matches[1] -le 120) {
      $x=Get-Content -Raw $_.FullName
      if ($x -match '(?m)^estado:\s*aberta\s*$') {
        $c++
        $null=$x -match '(?m)^tipo:\s*(\S+)'
        $k=$matches[1]
        $d[$k]=1+($d[$k]??0)
      }
    }
  }
"abertas=$c"
$d.GetEnumerator() | Sort-Object Name
```

Exact output:

```text
abertas=40
defeito=24
pesquisa=9
registro=7
```

## Groups by root cause

The eight groups below partition the 40 open opportunities; each ID appears once. Grouping does
not declare semantic equivalence among the items of a group.

| # | root cause | OPs | count | planning reading |
|--:|---|---|--:|---|
| 1 | curation, topology and state of labs | `OP-058`, `OP-059`, `OP-062`, `OP-063`, `OP-064`, `OP-065`, `OP-066` | 7 | decisions on overlap, own object and closure; each OP names a distinct lab or pair of labs |
| 2 | coverage and fidelity of the migration | `OP-061`, `OP-073`, `OP-082`, `OP-094`, `OP-102`, `OP-109` | 6 | false negative, coverage restricted to `.md`, divergent transcription/classification, ID elision and absent producer |
| 3 | negative gates incomplete by list of terms, spellings or tests | `OP-074`, `OP-076`, `OP-093` | 3 | negative produced without covering the necessary universe; the instances and the layers affected are distinct |
| 4 | integrity of context assembly | `OP-098`, `OP-101`, `OP-103`, `OP-104`, `OP-113`, `OP-117`, `OP-120` | 7 | encoding ingestion, build order, ceiling accounting, mutability between plan/build, import graph and verbatim citation |
| 5 | workflow, routing, metadata and closure | `OP-100`, `OP-108`, `OP-110`, `OP-112`, `OP-114` | 5 | opinion not re-evaluated, absent actor, fix not applied, schedule race and fixed operational class |
| 6 | legacy documentary contradiction or residue | `OP-020`, `OP-097` | 2 | incompatible assertions or missing explanation inside the record/deliverable |
| 7 | power and semantics of controls and samples | `OP-116`, `OP-118` | 2 | gate over partial support and control without power against the realized candidates |
| 8 | new research | `OP-060`, `OP-086`, `OP-087`, `OP-088`, `OP-089`, `OP-106`, `OP-107`, `OP-115` | 8 | questions about the object of study; they stay outside the prioritization of non-scientific cleanup |

Total: `7 + 6 + 3 + 7 + 5 + 2 + 2 + 8 = 40`.

## Search for semantic duplicates

Mentions of the IDs outside their own document, and declared relations with terms of
duplication, absorption and resolution, were searched for:

```powershell
rg -l --glob '!research/oportunidades/**' --glob '!research/projecoes/**' \
  --glob '!research/CONTEXT.md' --glob '!legacy/**' --fixed-strings OP-NNN research

rg -n --glob 'OP-*.md' --glob '!OP-*.log.md' \
  '(duplicat|absorv|resolv|encerra|mesma forma|mesma causa|supersed|subsum|reproduz)' \
  research/oportunidades
```

Reading of the results:

- `OP-074`, `OP-093` and `OP-147` are declared as the same family and distinct instances;
  `OP-147` expressly records that it is not a duplicate;
- `OP-076` and `OP-286` measure the same form of defect in distinct lineages and layers;
- `OP-108` and `OP-139` are origin and correction of reach/cost, not two formulations of the same
  item;
- `OP-114` and `OP-212` reach distinct tools, `planejar.js` and `propor.js`;
- `OP-118`, `OP-132` and `OP-149` share the form of a control without power, but measure
  distinct objects.

Conclusion of this search: **zero provable semantic duplicates** among the 40 open in the range.
The common root cause justifies visual consolidation, but does not support refusing or closing
one OP in favor of another.

## Search for absorption or terminal resolution

The links with tasks, events, deliverables and opinions were searched for by:

```powershell
rg -n --glob 'research/tarefas/T-*/tarefa.md' \
  --glob 'research/tarefas/T-*/eventos/*.md' 'OP-(020|058|059|060|061|062|063|064|065|066|073|074|076|082|086|087|088|089|093|094|097|098|100|101|102|103|104|106|107|108|109|110|112|113|114|115|116|117|118|120)' \
  research/tarefas
```

The two closest candidates for absorption do not satisfy the closure schema:

- `T-053/eventos/000004-tarefa-transicao.md` says `OP-117` stayed closed **for that assembly**.
  The OP's criterion asks for a structural sweep of the bundles' imports; a local inclusion of
  the module does not resolve the general form;
- `T-095` executed the reimplementable leg of `OP-107`, but event `000013` and the final
  deliverable record that the execution does not validate the OP under the predefined criterion;
  the external lemma and its artifacts remain absent.

Additional controls against premature closure:

- `T-052/outbox/resultado.md`, lines 401–403, explicitly refers `OP-106` to the director;
- `T-053/outbox/resultado.md`, lines 142–149, keeps `OP-116` valid for the family of strata;
- the five `lab.md` files affected by `OP-062`–`OP-066` remain open or suspended, without the
  proposed act of closure;
- `revisao-critica.js criar` still does not record the actor measured by `OP-108`, per
  recurrences recorded in later opinions;
- `research/ferramentas/planejar.js:264` and `research/ferramentas/propor.js:138` still stamp
  `classe: "pesquisa"`, the form measured by `OP-114` and by the later instance;
- `T-034/outbox/resultado.md` still contains the dichotomy contested by `OP-110`;
- `OP-020` remains composed of unclosed residues: the table of `C-013` and the retraction prose
  still diverge, and the origin of `R-01`, `R-02`, `R-05` and `R-06` was not decided.

Conclusion of this search: **zero items fully absorbed or resolved by a terminal artifact**
among the 40 open in the range.

## Operational conclusion

This audit alters **zero states**. In particular:

- zero OPs can be refused as duplicates with the current evidence;
- zero OPs can be closed by pointing to an artifact that fully resolved them;
- the eight new-research opportunities remain identified, but outside the requested cleanup
  priority;
- the other 32 stay grouped by root cause for planning systemic fixes.

Closing any of the 40 merely to reduce the count would produce a state without the reason or
artifact the opportunities protocol demands.
