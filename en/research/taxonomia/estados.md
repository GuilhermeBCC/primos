---
id: research.taxonomia.estados.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-31
---

# Canonical states and independent axes

*(English translation of `research/taxonomia/estados.md`. The Portuguese original is normative: the state **values** (code spans) are the exact controlled vocabulary and stay in Portuguese; only the explanations are translated.)*

**Intellectual author:** Guilherme Farias Lima

Each axis answers a different question. It is forbidden to infer one axis from
another without an explicit rule and traceable evidence.

## `estado_documental`

`rascunho | em_revisao | ativo | final | substituido | arquivado`

Events and bundles use `final` when frozen. Their immutability is a rule of the
document type and of the hash chain, not a seventh state. `ativo` means a norm
or projection in force, not scientific validity.

## `estado_epistemico`

`nao_testado | em_teste | apoiado | apoiado_parcialmente | confirmado_no_escopo |
inconclusivo | contestado | refutado | retratado | superado`

- `confirmado_no_escopo` requires an explicit scope and compatible rigor.
- `contestado` prevents silent use as a premise.
- `retratado` preserves the historical record and points to the retraction.
- `superado` preserves historical validity, but indicates a successor formulation.

## `estado_prova`

`nao_iniciada | rascunho | incompleta | completa | verificada_independentemente |
invalidada`

`formal.prova` requires `completa` or `verificada_independentemente`.
`formal.rascunho_demonstracao` cannot declare these two states.

## `estado_execucao`

`nao_executado | executando | passou | falhou | inconclusivo | erro`

`passou` means only that the execution satisfied the pre-registered criterion. `erro`
identifies an invalid execution; it is not evidence against the hypothesis.

## `fase_estudo`

`planejamento | exploratorio | confirmatorio | reproducao | replicacao | sintese`

Reproduction repeats a result by the same controlled path; replication uses an independent source,
team or method. The phase does not replace `estado_execucao`.

## `desenho_estudo`

`experimento | observacional | simulacao | benchmark | estudo_de_caso |
prova_de_conceito | verificacao_exaustiva | analise_formal | revisao_literatura |
meta_analise`

Exhaustive verification demonstrates only the domain actually exhausted. Formal analysis
only uses `demonstra` when accompanied by a complete `formal.prova`.

## `originalidade`

`nao_avaliada | conhecida | reconstrucao_independente | adjacente |
candidata_original | originalidade_aprovada`

Only an authorized human decision after a precedence search may record
`originalidade_aprovada`. A search without results does not prove originality.

**Referent:** the axis classifies **the document that carries the field** — how that
artifact was produced (verbatim extraction, independent reconstruction, synthesis that is a candidate for
original) —, never the originality of the statement, formula or fact the document treats.
When what needs to be recorded is the precedence of the OBJECT (for example, "this theorem was already
known before this document existed"), that statement goes in prose in the body of the
document, with a citable source, and not in this field. A pair of documents describing the same
object (a measurement and a precedence note on it, for example) may legitimately
diverge in this field, because each is classifying its own production, not the common
object. Ambiguity measured in `OP-270`: two documents of the pair `MED-C093`/`PREC-C093` used
the field with different referents — one about its own production, the other about the statement —
without the norm declaring which of the two was right.

## `estado_publicacao`

`interno | rascunho | preprint_pronto | nao_submeter | submetido | publicado |
retirado`

## `rigor`

| Value | Minimal meaning |
|---|---|
| `R0` | declared idea or intuition |
| `R1` | exploratory test with ground truth when applicable |
| `R2` | substantial signal, still without complete validation |
| `R3` | validated within the scope and reproduced per the norm |
| `R4` | robust proof or independent validation publishable in the technical aspect |

Rigor does not encode originality or publication state.

## `forca_refutacao`

`D1 | D2 | D3`

D1–D3 measures exclusively the strength with which one proposal tries to refute another. It is not
a level of rigor, an epistemological state or a task priority.

## Task `estado_operacional`

Linear chain:

`criada | contexto_pendente | montando_contexto | contexto_pronto | reivindicada |
executando | resultado_entregue | em_revisao | em_conformidade | concluida | falhou |
cancelada`

Outside the linear chain, as side exits from working states: `bloqueada` and
`devolvida`.

- `em_revisao` is the **merit** opinion, by the `revisor-critico`. It goes straight to `falhou` when
  the merit is failed: there is no reason to check the rite of a deliverable whose conclusion does not
  hold.
- `em_conformidade` is the **closed** merit opinion, waiting for the **rite** attestation. It is the
  state that materializes the independence of the two axes, and it is where the third actor enters:
  whoever gave the opinion does not attest conformance. **Giving the opinion is the two steps:** opening
  `em_revisao` begins it, and closing `em_revisao → em_conformidade` asserts that the merit is
  judged — both acts exclude from the rite, even when they are by different actors (`OP-219`,
  measured in `T-069`).
- `devolvida` is the deliverable that the `revisor-integrador` refused for a **formal defect**: the core
  is intact, and what is missing is a fix of form. It leaves only from `em_conformidade`, and entering requires a
  reason — it is the only written thing that names **which** defect made the deliverable come back. Leaving is
  to `reivindicada` (the fix, which is the **executor's** work and not a reviewer's),
  `bloqueada` or `cancelada`. Redelivering after the fix compares the `outbox/` digest
  recorded in the return event and **refuses if nothing changed**: the return is undone by
  a fix, never by a transition.

  Until `T-070` the return pointed to `resultado_entregue`, and that put the task, the next
  instant, in the state that the wake-up serves to the `revisor-critico` — the queue re-offered
  **judgment** of a deliverable nobody had fixed. Measured in `T-040`, `T-045`,
  `T-050`, `T-056` and `T-062`: five tasks stalled with the fix ownerless (`OP-111`,
  `OP-155`, `OP-169`).
- `bloqueada` is a task that hit a real limit — a corpus above the ceiling, a nonexistent
  input, authority the role does not have. It leaves the execution queue and waits for
  whoever can decompose it. Entering requires `--oportunidade OP-NNN`: without it the measurement dies inside
  the folder. Leaving is to `contexto_pendente` (rescoped) or `cancelada` (decomposed, the
  daughters replace it).

Terminal states: `concluida`, `falhou`, `cancelada`.

The authoritative list is `STATES`/`NEXT` in `research/ferramentas/tarefas.js`; this section is the
same machine written in Portuguese, and diverging from it is a defect of **this** section.

## `fase` of ownership during migration

`legado | preparada | validada | migrada`

The phase controls the authorized writer of the entity; it does not alter the epistemological state.
Only `migrada` transfers authority to `research/`. Projection and the shutdown of
consumers are states of the infrastructure and do not create ownership phases.
