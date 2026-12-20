---
id: research.schemas.historico.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

# Canonical file-history schema

*(English translation of `research/schemas/historico.schema.md`. The Portuguese original is normative; field names and vocabulary values stay in Portuguese.)*

Applicable to `tipo_documento: operacao.historico_arquivo`, in `<name>.log.md` files.
Protocol in [[research/governanca/FLUXO.md]] §9 (before, `protocolos/historico-de-arquivo.md`, commit 348f3182).

## Mandatory front matter

```yaml
---
id: research.historico.<slug of the target>
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: <path of the documented file, relative to the project root>
criado_em: <ISO-8601>
atualizado_em: <ISO-8601>
---
```

`alvo` is mandatory and must point to an existing file. An orphan history is a defect.

## Mandatory body

Title, and a single `## Entradas` table with the exact header:

```text
| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
```

## Content rules

- `#` is sequential from 1, with no gap and no reuse;
- the first entry is always `tipo_mudanca: criacao`;
- `papel` is a canonical role or `arquiteto` for structural changes of the layer;
- `motivo` is substantive and falsifiable — see the protocol's rejection table;
- `digest_depois` are the first 12 hexadecimal characters of the SHA-256 of the target after the change;
- an existing entry is never edited; a correction is a new entry citing the earlier `#`.

## Verified invariants

| invariant | effect of violation |
|---|---|
| every non-exempt `X.md` has `X.log.md` | validation error |
| `alvo` exists and matches the file's name | validation error |
| numbering without gap, starting at 1 | validation error |
| first entry is `criacao` | validation error |
| `motivo` with fewer than 20 characters | validation error |
| last entry's digest matches the target | warning: change outside the protocol |
