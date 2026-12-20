---
id: research.taxonomia.relacoes.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-04
---

# Canonical relations and modes of support

*(English translation of `research/taxonomia/relacoes.md`. The Portuguese original is normative: the **values** in the first column are the exact controlled vocabulary and stay in Portuguese; only the semantics are translated.)*

**Intellectual author:** Guilherme Farias Lima

Only the values of this norm may appear in `relacoes` and
`modo_sustentacao`. Direction is always origin → target.

## Relations

| Value | Minimal semantics |
|---|---|
| `define` | document or statement → term/notation |
| `depende_de` | entity → necessary prerequisite |
| `deriva_de` | result → premises or earlier result |
| `apoia` | evidence → supported statement |
| `apoia_parcialmente` | evidence → part or limited scope of the statement |
| `refuta` | counter-evidence → incompatible statement |
| `demonstra` | formal proof → demonstrated mathematical statement |
| `reproduz` | execution → known result obtained again |
| `replica` | independent study → earlier study or result |
| `valida` | audit/control → validated method, data or execution |
| `contradiz` | entity → entity with incompatible content not yet resolved |
| `corrige` | correction → corrected clause |
| `retrata` | retraction → withdrawn clause or statement |
| `substitui` | new entity → superseded entity, preserved in the history |
| `cita` | document/statement → located source |
| `gera` | process or execution → artifact produced |

### Semantic restrictions

- Only formal demonstration may use `demonstra`.
- A study, benchmark, simulation, correlation or numerical fit never uses `demonstra`.
- `apoia_parcialmente` must identify the clause or the cut supported.
- `refuta` requires logical incompatibility within the scope; partial tension uses `contradiz`.
- `substitui`, `corrige` and `retrata` do not erase the target.
- Inverse relations are not new values; the direction is recorded in the origin
  document and resolved by the projection.

## Modes of support

| Value | Use |
|---|---|
| `definicional` | support arising from an explicit definition |
| `referencia_primaria` | original source or primary authority |
| `referencia_secundaria` | traceable synthesis or commentary |
| `argumento_teorico` | conceptual argument or inconclusive derivation |
| `evidencia_computacional` | calculation, simulation or program execution |
| `evidencia_experimental` | controlled experiment |
| `evidencia_observacional` | observation without controlled intervention |
| `evidencia_estatistica` | statistical inference with declared uncertainty |
| `demonstracao_formal` | formal mathematical proof |
| `contraexemplo` | verified object that invalidates a universal statement |
| `hibrida` | explicitly decomposed combination of the earlier modes |
| `nao_aplicavel` | statement with no probative load, such as a question or notation |

The mode alone does not determine `rigor`, `estado_epistemico` or the strength of the conclusion.
