---
id: research.taxonomia.aliases-legado.v1
tipo_documento: governanca.norma
estado_documental: substituido
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-11
---

# Non-canonical aliases of the legacy

*(English translation of `research/taxonomia/aliases-legado.md`. The Portuguese original is normative. This file is superseded. The alias terms in the first column are English by nature and are kept as is; the canonical values in the second column stay in Portuguese.)*

> **SUPERSEDED on 2026-08-11.** This table maps 37 **English** terms. None of them
> occurs in the project's real corpus: the 8 most central were searched in the 1266
> `.md` files of `obsidian/` and returned **zero occurrences each**. The real legacy is Portuguese.
>
> The mapping that holds is [[research/migracao/MAPEAMENTO-LEGADO.md]], surveyed by reading the
> full corpus: 1218 documents, 220 terms.
>
> **Do not use this table to convert anything.** It stays as a record of what was supposed before
> measuring — deleting it would hide the supposition instead of correcting it.

**Intellectual author:** Guilherme Farias Lima

This file allows historical reading. The left column must never be emitted in a new
document. The conversion preserves the original value in the provenance.

## English artifact types

| Legacy alias | Canonical value | Rule |
|---|---|---|
| `direction_note` | `investigacao.proposta` | review if it is only a diary |
| `hypothesis_record` | `investigacao.hipoteses` | does not promote state |
| `briefing` | `operacao.briefing` | direct conversion |
| `protocol_spec` | `estudo.protocolo` | direct conversion |
| `source_code` | `evidencia.codigo` | direct conversion |
| `dataset` | `evidencia.dataset` | direct conversion |
| `run_record` | `estudo.registro_execucao` | direct conversion |
| `raw_output` | `evidencia.saida_bruta` | direct conversion |
| `checkpoint` | `evidencia.resultado_processado` | review if it is still raw output |
| `execution_note` | `estudo.relatorio` | structural conversion |
| `validation_report` | `avaliacao.relatorio_validacao` | direct conversion |
| `benchmark_report` | `estudo.relatorio` | declare benchmark in the design |
| `literature_report` | `sintese.revisao_narrativa` | review the search protocol |
| `proof_draft` | `formal.rascunho_demonstracao` | direct conversion |
| `formal_proof` | `formal.prova` | validate the proof state |
| `counterexample` | `formal.contraexemplo` | direct conversion |
| `pre_review` | `avaliacao.parecer` | direct conversion |
| `adversarial_review` | `avaliacao.revisao_adversarial` | direct conversion |
| `red_team_report` | `avaliacao.red_team` | direct conversion |
| `counter_audit` | `avaliacao.auditoria` | mark the target of the counter-audit |
| `verdict` | `avaliacao.veredito` | direct conversion |
| `lab_proposal` | `investigacao.proposta` | direct conversion |
| `integration_proposal` | `investigacao.proposta` | preserve the integration purpose |
| `claim_record` | `evidencia.dossie` | requires target and separate axes |
| `retraction_record` | `avaliacao.retratacao` | direct conversion |
| `decision_record` | `governanca.decisao` | direct conversion |
| `conflict_record` | `avaliacao.auditoria` | preserve the conflicting sources |
| `research_article` | `publicacao.artigo` | direct conversion |
| `preprint` | `publicacao.preprint` | direct conversion |
| `closure_document` | `sintese.relatorio_final` | direct conversion |
| `technical_note` | `sintese.nota_tecnica` | direct conversion |
| `log_entry` | `operacao.log` | direct conversion |
| `diary_entry` | `operacao.diario` | direct conversion |
| `state_projection` | `operacao.estado` | projection, not a scientific source |
| `queue_projection` | `operacao.fila` | projection, not a scientific source |
| `context_bundle` | `operacao.manifesto_contexto` | direct conversion |
| `handoff_record` | `operacao.briefing` | structural conversion |

## English statement types

| Legacy alias | Canonical value |
|---|---|
| `definition` | `definicao` |
| `observation` | `observacao` |
| `empirical_hypothesis` | `hipotese_experimental` |
| `mathematical_conjecture` | `conjectura_matematica` |
| `conditional_assertion` | `afirmacao_condicional` |
| `proved_proposition` | `proposicao_demonstrada` |
| `theorem` | `teorema` |
| `finite_computational_result` | `resultado_computacional` |
| `experimental_result` | `resultado_experimental` |
| `estimate` | `estimativa` |
| `benchmark_result` | `resultado_benchmark` |
| `negative_result` | `resultado_negativo` |
| `verification_of_known_result` | `reproducao_resultado_conhecido` |
| `counterexample_statement` | `contraexemplo` |

`candidate_assertion` has no automatic conversion: classify by the real content.

## English execution states

| Legacy alias | Canonical value |
|---|---|
| `not_run` | `nao_executado` |
| `passed` | `passou` |
| `failed` | `falhou` |
| `inconclusive` | `inconclusivo` |

`invalid` requires review: use `erro` only for execution failure and record the scientific
invalidity in the corresponding opinion.

## Safe English relations

| Legacy alias | Canonical value |
|---|---|
| `supports` | `apoia` |
| `refutes` | `refuta` |
| `reproduces` | `reproduz` |
| `validates_method` | `valida` |
| `cites` | `cita` |
| `generated` | `gera` |
| `supersedes` | `substitui` |

Any other English `relation_type` requires semantic review. It is not permitted to create
a new canonical synonym to avoid that review.

## Rule for migration

1. record the alias and the original value;
2. apply only a safe conversion;
3. when the table requires review, do not infer from the file name;
4. validate the converted document;
5. never alter the epistemological state during lexical conversion.
