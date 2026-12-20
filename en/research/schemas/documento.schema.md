---
id: research.schemas.documento.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-10
---

# Canonical Markdown document schema

*(English translation of `research/schemas/documento.schema.md`. The Portuguese original is normative; field names and vocabulary values stay in Portuguese.)*

**Intellectual author:** Guilherme Farias Lima

## Minimum front matter

```yaml
---
id: <unique and stable ID>
tipo_documento: <research/taxonomia/documentos.md>
estado_documental: <research/taxonomia/estados.md>
autoria: Guilherme Farias Lima
criado_em: <ISO-8601>
atualizado_em: <ISO-8601>
---
```

`id`, `tipo_documento`, `estado_documental`, `autoria`, `criado_em` and `atualizado_em` are
mandatory. Epistemological values only appear when the document contains or represents
a statement.

The equivalent contract for code, data and binary is in
[[research/schemas/cabecalho.schema.md]] — same vocabulary, different carriers.
Every document also has a companion history `<name>.log.md`, per
[[research/schemas/historico.schema.md]].

## Optional epistemological fields

```yaml
tipo_enunciado: <research/taxonomia/enunciados.md>
estado_epistemico: <research/taxonomia/estados.md>
estado_prova: <when applicable>
estado_execucao: <when applicable>
rigor: <R0-R4>
originalidade: <research/taxonomia/estados.md>
estado_publicacao: <when applicable>
modo_sustentacao:
  - <research/taxonomia/relacoes.md>
relacoes:
  apoia:
    - <full locator>
```

## Normative conditionals

- `tipo_enunciado: hipotese_experimental` with `estado_epistemico:
  confirmado_no_escopo` requires `rigor: R3` or `R4`.
- `tipo_enunciado: conjectura_matematica` with `confirmado_no_escopo` requires
  `estado_prova: verificada_independentemente`.
- `tipo_documento: formal.prova` requires `estado_prova: completa` or
  `verificada_independentemente`.
- `formal.rascunho_demonstracao` does not admit a complete proof.
- A study or benchmark cannot declare relation `demonstra`.
- `fato_cientifico` and `descoberta` are derived and forbidden in the front matter.
- Relations use only the names in `research/taxonomia/relacoes.md`.

## Minimum body

1. title;
2. scope;
3. identifiable content or statements;
4. provenance;
5. limitations;
6. relations, when there are any.
