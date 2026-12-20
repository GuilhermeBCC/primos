---
id: research.taxonomia.documentos.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-10
---

# Canonical document types

*(English translation of `research/taxonomia/documentos.md`. The Portuguese original is normative: the **values** in the first column are the exact controlled vocabulary and stay in Portuguese; only the descriptions are translated.)*

**Intellectual author:** Guilherme Farias Lima

This is the canonical source of the `tipo_documento` field. The values are hierarchical,
written in Portuguese and must be used exactly as they appear below. A folder name,
extension or title does not replace the classification.

## Governance (governanca)

| Value | Function |
|---|---|
| `governanca.norma` | versioned normative rule |
| `governanca.constituicao` | superior principles of the architecture |
| `governanca.protocolo` | mandatory procedure |
| `governanca.papel` | duties and limits of a role |
| `governanca.template` | reusable structure with no scientific content of its own |
| `governanca.decisao` | authorized decision and its justification |

## Operation (operacao)

| Value | Function |
|---|---|
| `operacao.tarefa` | operational projection of a task |
| `operacao.briefing` | handoff contract between roles |
| `operacao.fila` | derived projection of items awaiting action |
| `operacao.estado` | derived projection of the global state |
| `operacao.roadmap` | opportunities and priorities |
| `operacao.log` | curated memory of attempts and decisions |
| `operacao.diario` | chronology of a session or cycle |
| `operacao.manifesto_contexto` | frozen, immutable context delivered to the executor |
| `operacao.evento` | operational extension: immutable event of the state machine |
| `operacao.lease` | operational extension: temporary single-writer grant |
| `operacao.historico_arquivo` | append-only history of a file's changes, with reasons |

`operacao.evento` and `operacao.lease` are strictly operational extensions. They do not
classify evidence, statements or scientific results.

## Investigation (investigacao)

| Value | Function |
|---|---|
| `investigacao.pergunta` | delimited research question |
| `investigacao.objetivo` | measurable objective |
| `investigacao.hipoteses` | set of hypotheses and kill criteria |
| `investigacao.conjectura` | formal mathematical conjecture |
| `investigacao.tese_argumentativa` | thesis supported by arguments and sources |
| `investigacao.proposta` | proposal not yet integrated |
| `investigacao.pre_registro` | hypotheses, metrics and criteria frozen before the test |
| `investigacao.plano_estudo` | planned design of a study |
| `investigacao.oportunidade` | detected item not yet decided, with type and kill criterion |

## Formal (formal)

| Value | Function |
|---|---|
| `formal.definicoes` | definitions, notation and formal scope |
| `formal.modelo_teorico` | model and its hypotheses |
| `formal.derivacao` | derivation chain not yet declared a proof |
| `formal.rascunho_demonstracao` | incomplete or unverified demonstration |
| `formal.prova` | complete demonstration within the declared scope |
| `formal.contraexemplo` | object that refutes a universal statement |
| `formal.obstrucao_no_go` | demonstrated obstruction or impossibility |

## Study (estudo)

| Value | Function |
|---|---|
| `estudo.protocolo` | executable, pre-specified design |
| `estudo.relatorio` | analysis and conclusion limited to the study |
| `estudo.registro_execucao` | reproducible record of a concrete execution |

## Evidence (evidencia)

| Value | Function |
|---|---|
| `evidencia.dossie` | canonical point of support for a statement |
| `evidencia.dataset` | identified data set |
| `evidencia.dados_entrada` | concrete inputs of an execution |
| `evidencia.codigo` | code identified by version or digest |
| `evidencia.workflow` | reproducible chaining of operations |
| `evidencia.ambiente` | runtime, machine, dependencies and flags |
| `evidencia.saida_bruta` | uninterpreted, immutable output |
| `evidencia.resultado_processado` | traceable transformation of the raw output |
| `evidencia.figura_tabela` | derived representation with declared source |
| `evidencia.fonte_primaria` | original source or primary authority |
| `evidencia.fonte_secundaria` | synthesis or commentary on a primary source |

## Assessment (avaliacao)

| Value | Function |
|---|---|
| `avaliacao.relatorio_validacao` | expected, obtained, controls and conclusion of the test |
| `avaliacao.red_team` | explicit attempt at refutation |
| `avaliacao.revisao_adversarial` | independent critique of method or conclusion |
| `avaliacao.revisao_critica` | merit opinion on a deliverable, with severity and smallest fix |
| `avaliacao.retrospectiva` | measured critique of the work flow, not of the research |
| `avaliacao.parecer` | structured opinion |
| `avaliacao.auditoria` | verification of integrity, provenance or process |
| `avaliacao.veredito` | application of the pre-registered criteria |
| `avaliacao.reproducao_independente` | repetition by an independent path |
| `avaliacao.correcao` | localized correction, preserving history |
| `avaliacao.retratacao` | duly authorized total or partial withdrawal |

## Synthesis (sintese)

| Value | Function |
|---|---|
| `sintese.nota_tecnica` | delimited technical explanation |
| `sintese.revisao_narrativa` | non-systematic literature review |
| `sintese.revisao_sistematica` | review with a search and selection protocol |
| `sintese.estado_da_arte` | critical overview of current knowledge |
| `sintese.meta_analise` | quantitative synthesis of studies |
| `sintese.relatorio_final` | honest closing of a line or task |

## Publication (publicacao)

| Value | Function |
|---|---|
| `publicacao.preprint` | public manuscript not published by a journal |
| `publicacao.artigo` | scientific article |
| `publicacao.tese_academica` | academic thesis |
| `publicacao.dissertacao` | academic dissertation |
| `publicacao.suplemento` | supplementary material |
| `publicacao.apresentacao` | presentation |
| `publicacao.poster` | scientific poster |

## Invariants

- `tipo_documento` describes the artifact; `tipo_enunciado` describes a statement.
- A container does not automatically inherit the epistemological state of its content.
- `fato_cientifico` and `descoberta` are derived classifications and are not permitted
  declarative fields.
- English terms survive only as documented aliases in
  `research/taxonomia/aliases-legado.md`.
