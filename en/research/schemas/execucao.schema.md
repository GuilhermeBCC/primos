---
id: research.schemas.execucao.v1
tipo_documento: governanca.norma
estado_documental: arquivado
autoria: Guilherme Farias Lima
criado_em: 2026-08-26
atualizado_em: 2026-09-10
---

# Canonical solution-graph execution schema

*(English translation of `research/schemas/execucao.schema.md`. The Portuguese original is normative; field names, state names and vocabulary values stay in Portuguese. This schema is archived.)*

**Intellectual author:** Guilherme Farias Lima

> **Archived on 2026-09-10 by `T-181`.** The record this schema describes no longer has a producer: the driver and the frozen copy of the engine that generated it were removed from the repository by the owner's order. The body below stays as a record; the wikilinks to the removed files became plain paths in code, with no other change, so as not to flag a dead link.

Applicable to `tipo_documento: investigacao.execucao`.

An execution is the record of **one** question taken to the solution-graph engine
frozen in `research/ferramentas/harness/` (origin, digests and check command in
`research/ferramentas/harness/PROVENIENCIA.md`). The engine decides whether
a destination **follows from a declared corpus by cited methods**, and separates "I proved
there is no path" — `search_exhaustive: true` with
`termination_reason: frontier_exhausted` — from "I gave up".

The document is written by `node research/ferramentas/execucoes.js nova`, never by
hand: every digest in the front matter comes from the run's own `saida/resumo.json`, and
a digest transcribed by a human is a digest nobody checks.

## Mandatory front matter

```yaml
---
id: HX-<NNNN>
tipo_documento: investigacao.execucao
estado_documental: <rascunho|em_revisao|ativo|final|substituido|arquivado>
autoria: Guilherme Farias Lima
lab: LAB-<ID of the lab that asked the question>
gatilho: <encerrar|auditar_cadeia|antes_de_gastar|controle>
par_de_controle: <HX-NNNN | pendente>
revisor_da_entrada: <actor, necessarily different from whoever wrote the input>
status: <plan_found|no_verified_path>
search_exhaustive: <true|false>
termination_reason: <stop reason returned by the engine>
toca_conjectural: <true|false>
run_id: <run id of the report>
input_sha256: <digest of the assembled problem>
contract_sha256: <digest of the origin-destination contract>
motor_sha256: <engine_sha256 of the three ENGINE_SOURCES>
verdict_epoch: <integer>
medido_em:
  - <path relative to the project root>@<sha256 truncated to 12>
criado_em: <ISO-8601>
atualizado_em: <ISO-8601>
---
```

`medido_em` is the assessment of `research/ferramentas/evidencia.js`, with the verdicts
`intacto | movido | sumido | sem_base`. It declares the four versioned artifacts of the
run — `entrada/entrada.json`, `entrada/problema.json`, `entrada/contrato.json`
and `saida/resumo.json`. It does **not** declare `relatorio.json`: it is derived, gitignored and
regenerable, and a digest over a file that is not in the repository would always assess
as `sumido` in any clone.

## Closed vocabularies

### `gatilho` — why this run was paid for

| value | when |
|---|---|
| `encerrar` | decide whether the declared corpus already establishes the lab's object, and the lab can close |
| `auditar_cadeia` | check whether an already written chain holds on the citations it claims |
| `antes_de_gastar` | before buying computation or time, ask whether the destination already follows from what is published |
| `controle` | the deliberate pair of another execution, with a modeling choice swapped on purpose |

**`nomear_fronteira` does not exist, and its absence is measured.** The engine's proposer
is deterministic and only offers a step that a declared method supports — so it never
proposes a step that fails, and therefore **never generates an obstacle**. In the pilot of
2026-08-26, two runs ended in `frontier_exhausted` with **zero**
obstacles. An empty `blocking_frontier` means "no declared route", not
"I found what is missing". Naming what is missing requires a proposer that TRIES, and that today
means a language model, with cost and with the whole corpus exposed. No
document of this class promises `blocking_frontier`.

### `status`

`plan_found` | `no_verified_path`.

**`plan_found` alone misleads.** The engine's rule is **non-empty** evidence, not
good evidence: in the pilot, a run reached the destination by a single step marked
`conjectural:` and the engine accepted. That is why `toca_conjectural` is a field of its own in the
front matter, and the projection
`research/projecoes/execucoes.md` marks `plan_found ⚠` every row in which it is
true. `plan_found` with `toca_conjectural: true` is never read the same as a clean
`plan_found`.

**The form of `citation:` and what is checked of it, updated since `T-135`.**
Until 2026-08-31 the engine never opened the cited file — a `caso.json` with a citation
to the wrong line, or to a nonexistent file, produced an identical
`plan_found` (`OP-526`,
[[research/oportunidades/OP-526-o-harness-carrega-a-citacao-pelo-caminho-e-nunca-abre-o-arqu.md]]).
That changed: `motor.py:355` fixes the grammar —

```
citation:<path>[#L<a>[-L<b>]]
```

— `<path>` relative to the project root, and the optional suffix `#L<a>-L<b>` (without
it, the whole file counts as the method's corpus). `conferir_citacoes`
(`motor.py:440`) runs **at the door**, before the engine sees the problem, and
**REFUSES** — does not warn — when: the cited file does not exist; `a < 1`;
`a > b` (inverted interval); or `b` goes past the end of the file. A reference that
does not start with `citation:` (e.g. `claim:0`, generated by the engine itself) does not
go through this check. A refusal here aborts the run with exit code
`2`, before any cost of the engine.

After `T-135` came Layer 1 (`conferir_numeros`, `motor.py:371`,
also at the door): every number with 2+ digits that appears in a method's `efeito` has to
appear in some citation **of that same method** — digit presence, string comparison,
deterministic, without a language model. A method may declare `numeros_nao_conferiveis: "<reason>"` to escape
this layer with an auditable escape in the output.

**What remains NOT guaranteed, and is the limit that still stands:** neither the
existence check nor Layer 1 checks that the cited line
**supports** the declared effect — the right number in the wrong context passes, and
negation passes equally. The only additional property the engine measures is
presence (of file, of interval, of digit), never meaning. Judging meaning
requires a reader — today that means a language model, with cost per
run and with the corpus exposed — and is outside the purpose of this deterministic driver. Recorded in
[[research/oportunidades/OP-536-conferir-existencia-da-citacao-nao-confere-sentido-e-esse-de.md]].

**The verdict is invariant to the truth of the declared `efeito` — the criterion is always
a sentence that the input's own author wrote.** In `motor.py:216-236`
(`ProponenteCorpus.structured`) a method's applicability is
`set(pre) <= set(afirmado)` and the advance is a comparison of **strings**; the entry's
`criterio` becomes the problem's `success_criteria`
(`motor.py:150-168`), and the last declared method has that same text as
`efeitos`. Measured in `RC-T-126`: swapping a case's true closed form for an invented
and false formula, in both places where it appears
(the step's effect and the `criterio`), the engine returned **identical** output —
`plan_found`, same steps, same `toca_conjectural`, same auditor.
No arithmetic is evaluated; closing the destination is finding the same sentence again. Recorded in
[[research/oportunidades/OP-528-o-veredito-do-harness-e-invariante-a-verdade-do-efeito-decla.md]].

### reading degree, in `## Corpus declarado`

`integral | trecho_citado | abstract | nao_lido`.

The generator writes `a_declarar` in each item, and `a_declarar` is a refusal of record,
not neutrality: whoever does not state the degree is declaring a corpus without saying what was read.

## Mandatory sections

- `## Pergunta` — statement, destination and success criterion, as given to the engine;
- `## Corpus declarado` — **one item per statement of the corpus, each with its reading degree**;
- `## Decisões de modelagem` — see below; it is the section that exists because of a measured defect;
- `## Resultado` — status, exhaustiveness, path with the references of each step;
- `## Limitações`;
- `## Proveniência e reprodução` — command, frozen input, engine seal, author and reviewer.

## `## Decisões de modelagem`, and why it is mandatory

**The modeling decides the verdict, and the independent auditor does not catch it.** Demonstrated
on 2026-08-26: swapping **one string** of the input — from
`"C4-parcial: entropia aplicada a classes de gaps"` to
`"C4: quantidade informacional equivalente a H(G) - H(G|assinatura)"` — the same
corpus went from `no_verified_path`/`frontier_exhausted` to `plan_found` with four
steps, all with `citation:` and `toca_conjectural: false`. **The auditor approved
both.** It checks the internal consistency of the report; it does not check whether the wording represents
the source faithfully.

Hence the two requirements, which are human control and have no mechanical substitute:

1. `revisor_da_entrada` is **mandatory** and must be an actor **different** from whoever
   wrote the input. `execucoes.js nova` refuses without a reviewer, and refuses a reviewer
   equal to the author;
2. each wording choice that carried weight — how an effect was named, what a
   precondition required, what was left out of the corpus — is written in this section, at
   length. It is there that the verdict is decided.

## `par_de_controle`

Present and non-empty in every document of this class. Accepts `HX-NNNN` when the pair
already exists, and `pendente` while the control run has not been done. The guard in
`validar.js` is a floor, not proof: it forces **answering** about the control, and does not
establish that it exists. An execution without a pair is still an execution of a single wording, which
is exactly the failure mode of the previous section.

## Conditionals

- `status: plan_found` with `toca_conjectural: true` requires `## Resultado` to say
  which step is conjectural and `## Limitações` to keep the caveat. It is not
  confirmation of a claim;
- `search_exhaustive: true` is only read as "there is no path through the declared corpus"
  when `termination_reason` is `frontier_exhausted`;
- `motor_sha256` different from today's digest suspends the verdict until re-execution —
  see step 3 of "Atualizar" in `research/ferramentas/harness/PROVENIENCIA.md`.
  `execucoes.js aferir` is what makes that comparison;
- no document of this class converts `plan_found` into a confirmed claim.
  `PASSOU` is not proof — principle 4 of the [[research/MANIFESTO.md]].
