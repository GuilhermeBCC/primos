---
id: research.schemas.evidencia.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-12-08
---

# Canonical evidence dossier schema

*(English translation of `research/schemas/evidencia.schema.md`. The Portuguese original is normative; field names, state names and vocabulary values stay in Portuguese.)*

**Intellectual author:** Guilherme Farias Lima

Applicable to `tipo_documento: evidencia.dossie`.

## Mandatory front matter

```yaml
---
id: EVD-<namespace>-<number>
tipo_documento: evidencia.dossie
estado_documental: <rascunho|em_revisao|ativo|final|substituido|arquivado>
autoria: Guilherme Farias Lima
alvo: <ID of the statement>
tipo_enunciado: <canonical value>
estado_epistemico: <canonical value>
rigor: <R0-R4>
originalidade: <canonical value>
modo_sustentacao:
  - <canonical value>
relacoes:
  apoia:
    - <full locator of the target>
---
```

## Mandatory sections

- `## Enunciado-alvo`
- `## Escopo`
- `## Evidências`
- `## Controles e ground truth`
- `## Resultado esperado e obtido`
- `## Limitações`
- `## Proveniência e reprodução`

## Conditionals

- Computational evidence requires code, digest/revision, environment, command, inputs,
  raw output and `estado_execucao`.
- Statistical evidence requires population/sample, metric, uncertainty and the applicable statistical
  controls.
- A benchmark requires prior correctness, same input/configuration, absolute times,
  environment, warm-up and number of repetitions.
- `demonstracao_formal` requires the relation `demonstra` to a complete `formal.prova`.
- `verificacao_formal` (an **optional** field, next section) points at the Lean proof that `validar.js` checks.
  It **complements and does not replace** `demonstracao_formal`: it does not waive the relation `demonstra` nor the
  complete `formal.prova`, and the requirement above stays as it is.
- `contraexemplo` requires an object, a verifier and the domain where the statement is refuted.
- `hibrida` enumerates each component mode; it does not replace their documentation.
- The absence of a precedent never allows `originalidade_aprovada` automatically.
- `origem_claim: nativa` (a dossier without `legado_id`, created by the rite of
  `research/governanca/protocolos/claim-nativo.md`, cited without a Wikilink on purpose: a Wikilink from here would make it a normative source of every bundle and the mold of its §9, with `C-<N>`, would fail the assembly) requires, **in addition** to the front matter above, the eight
  provenance fields of the next section.

## Provenance fields of the native claim (conditional on `origem_claim: nativa`)

They apply **only** to the native dossier at `research/evidencias/brain/C-NNN/evidencia.md`. A dossier with
`legado_id` does not carry them and is not checked by them. The "checked by" column names what the guard `(d) claims nativos`
of `research/ferramentas/guardas-superficie.js` verifies today (`npm run research:superficies`, part of the preflight); what
is not there is declared, not promised.

| field | value | checked by (guard `(d)`) |
|---|---|---|
| `origem_claim` | literal `nativa` | presence and equality with `nativa` |
| `tarefa_origem` | ID of the task that produced the candidate, `T-NNN` | `research/tarefas/<tarefa_origem>/tarefa.md` exists |
| `parecer_merito` | `id` of the merit opinion (`RC-…`) | an opinion with that `id` and `alvo_entidade` equal to `tarefa_origem` exists, and **every** opinion with that `id` and target has `ator` equal to `ator_critico` (T-304, OP-1008) |
| `conformidade_evento` | path of the acceptance event, `research/tarefas/<tarefa_origem>/eventos/NNNNNN-….md` | exists, is in the origin task's folder, has `estado_destino: concluida` and `tarefa_id` equal to `tarefa_origem`, and its `ator` exists and differs from `ator_executor` and from `ator_critico` (T-304, OP-1008) |
| `ator_executor` | actor who executed the origin task | presence; distinct from `ator_critico` and from `ator_criacao` |
| `ator_critico` | actor who signed the merit opinion | presence; distinct from the other two; equal to the opinion's `ator` |
| `ator_criacao` | actor (`revisor-integrador`) who created the dossier | presence; distinct from the other two. It is **not** cross-checked with the event's `ator`: the guard only requires that the event not be the executor's or the critic's |
| `rascunho_sha256` | 64-character hex `sha256`, with LF line endings, of `outbox/evidencia.md` before the creation edits | **presence only**; the value is checked by the integrator at step 7 of `claim-nativo.md`, not by the guard |

"Presence", in the table, means **non-empty text** (`typeof` string and `trim()` different from empty): a key without a value or with a
list or object fails. The `ator` of the opinion and of the event is compared as text, without normalizing case or type.

The list of eight fields is the constant `CAMPOS_NATIVOS` of the guard; changing one changes the other. None of these fields makes the dossier
pass the bar of `AGENTS.md` §2.5: the guard checks **presence and coherence**, not their truth (limit declared in
`claim-nativo.md` §11).

## Optional field `verificacao_formal` (Lean proof)

Applies to `tipo_documento: evidencia.dossie`, in any dossier, native or not. **If absent, nothing is checked** (no-op:
no dossier today uses it). If present, `research/ferramentas/validar.js` (`npm run research:validate`, part of the
preflight) checks what is **recorded**, reading only `lean/registro.json`, `lean/verificacao.json` and the `.lean` on disk. It never runs
`lake`, `lean` or a child process: whoever regenerates the artifact is `npm run lean:verificar` (minutes, requires a compiled Mathlib).

```yaml
verificacao_formal:
  teorema: <Lean name of the theorem, as in lean/registro.json, e.g. PrimosPaley.paley_c3>
  modulo: <Lean module, e.g. Primos.Paley.C3, which lives in lean/Primos/Paley/C3.lean>
```

Only these two keys; another key, a missing key or a value that is not a Lean name fails. The check fails, with a message that
names the dossier and the reason, if:

| # | condition | comes from |
|---|---|---|
| 1 | the pair `teorema` + `modulo` is not in `lean/registro.json`, or the registry links it to a `claim` different from the dossier's `C-NNN` (the folder `research/evidencias/brain/C-NNN/`) | `lean/registro.json` |
| 2 | the pair does not appear in `lean/verificacao.json`, or `build_rc` is not 0, or the entry has `ok` different from `true`, non-empty `motivos`, `claim` different from the registry | `lean/verificacao.json` |
| 3 | `sorryAx` in the axiom list, or an axiom outside `propext`, `Classical.choice`, `Quot.sound` | `lean/verificacao.json` |
| 4 | the entry has no `sha256_lean` (file recorded before `T-326`: run `npm run lean:verificar`), or the module's `.lean` on disk has another `sha256` (changed after the verification) | `lean/verificacao.json` and the `.lean` |

`sha256_lean` is the hex sha256 of the file that `lake build` compiles (`lean/<module with / in place of .>.lean`, **not** the origin copy
in `research/tarefas/T-NNN/outbox/`), with `CRLF` replaced by `LF` before hashing (`AGENTS.md` §6).

**Relation to `demonstracao_formal` and `formal.prova`.** The field **complements and does not replace**. A dossier that lists
`demonstracao_formal` in `modo_sustentacao` still requires the relation `demonstra` to a complete `formal.prova` (line in
"Conditionals" above, unchanged); `verificacao_formal` alone **does not authorize** `demonstracao_formal` nor `demonstra`. What the
field adds is the machine-regenerable artifact of condition 1 of `AGENTS.md` §2.5, which the dossier points to and the validator checks.
The critic keeps reading `enunciado_como_o_lean_o_imprime` (in `verificacao.json`) against the dossier's `## Enunciado-alvo`.

**What the check does not prove** (`lean/README.md` §5, and the measurement of `T-326`): that the `.lean` compiles today; that the Lean statement
is the claim; that `lean/verificacao.json` was generated by `lean:verificar` (a hand-edited file with `ok: true` and the
`sha256_lean` recomputed passes); nor the `Primos.*` modules that the `.lean` imports (the digest is of the module's file). What closes
the first two gaps is the critic reading the statement and whoever integrates running `npm run lean:verificar`; the third, the `git log`
of `lean/verificacao.json`.
