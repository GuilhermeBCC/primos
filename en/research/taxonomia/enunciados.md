---
id: research.taxonomia.enunciados.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-04
---

# Canonical statement types

*(English translation of `research/taxonomia/enunciados.md`. The Portuguese original is normative: the **values** in the first column are the exact controlled vocabulary and stay in Portuguese; only the meanings are translated.)*

**Intellectual author:** Guilherme Farias Lima

This is the canonical source of the `tipo_enunciado` field. The type identifies the
epistemological function of the statement, not its degree of rigor, state, originality or merit.

## Structure and method

| Value | Meaning |
|---|---|
| `definicao` | explicit choice of meaning |
| `notacao` | symbolic convention |
| `escopo` | domain where the text applies |
| `premissa` | condition assumed by the argument |
| `metodo` | procedure employed |
| `pergunta` | question without an asserted answer yet |
| `intuicao` | generative idea without sufficient support |

## Investigation and thesis

| Value | Meaning |
|---|---|
| `hipotese_experimental` | statement falsifiable by observation or experiment |
| `conjectura_matematica` | formal mathematical statement not yet demonstrated |
| `predicao` | result expected before the test |
| `tese_argumentativa` | conclusion supported by arguments and sources |

## Formal mathematics

| Value | Meaning |
|---|---|
| `axioma` | adopted formal premise |
| `lema` | demonstrated auxiliary result |
| `proposicao_demonstrada` | demonstrated result of delimited scope |
| `teorema` | mathematical result accompanied by a valid proof |
| `corolario` | demonstrated consequence of an earlier result |
| `identidade` | equality valid under the declared conditions |
| `equivalencia` | demonstrated logical or mathematical equivalence |
| `limite` | asymptotic or convergence statement |
| `afirmacao_condicional` | conclusion dependent on named hypotheses |
| `contraexemplo` | verified object that refutes a universal statement |
| `no_go` | demonstrated impossibility or obstruction |

## Observation and result

| Value | Meaning |
|---|---|
| `observacao` | observed fact with no mechanism attributed |
| `medicao` | value obtained by a declared procedure |
| `estimativa` | approximation with uncertainty or error |
| `resultado_computacional` | conclusion limited to the computation and domain executed |
| `resultado_experimental` | conclusion limited to the experiment executed |
| `resultado_estatistico` | statistical conclusion with declared population and uncertainty |
| `resultado_benchmark` | performance conclusion in the declared environment |
| `resultado_negativo` | absence, failure or obstruction supported within the scope |
| `reproducao_resultado_conhecido` | reproduction with no claim of novelty |

## Interpretation and decision

| Value | Meaning |
|---|---|
| `interpretacao` | explanatory reading distinguished from the raw result |
| `limitacao` | known restriction of the evidence or conclusion |
| `afirmacao_precedencia` | verifiable statement about priority |
| `afirmacao_originalidade` | statement of difference relative to the literature |
| `veredito` | result of applying pre-registered criteria |
| `correcao` | localized replacement of an earlier statement |
| `retratacao` | total or partial withdrawal of an earlier statement |

## Rules of use

- `tipo_enunciado` does not change automatically when a test passes.
- `conjectura_matematica` can only be reclassified after a complete proof; when the
  proof is independent, `estado_prova` records that separately.
- `resultado_computacional`, `resultado_experimental`, `resultado_estatistico` and
  `resultado_benchmark` never authorize generalization beyond the measured scope.
- `teorema`, `lema`, `proposicao_demonstrada` and `corolario` require traceability
  to a `formal.prova`.
- A single note may contain several statements; each receives its own ID and classification
  when it supports a decision or claim.
