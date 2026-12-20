---
id: research.schemas.cabecalho.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

# Canonical header schema — every file of the layer

*(English translation of `research/schemas/cabecalho.schema.md`. The Portuguese original is normative; field names and vocabulary values stay in Portuguese.)*

Extends [[research/schemas/documento.schema.md]] to **all file classes**, not
only Markdown. A file without a header is a file without an owner, a type and a date: it
cannot be classified, versioned or audited, and that is how a layer goes back to being
a folder of loose files.

## 1. Universal fields

Independent of the file's class:

| field | mandatory | function |
|---|:--:|---|
| `id` | yes | unique and stable identity in the layer |
| `tipo_documento` | yes | canonical classification (`research/taxonomia/documentos.md`) |
| `estado_documental` | yes | `rascunho \| em_revisao \| ativo \| final \| substituido \| arquivado` |
| `autoria` | yes | intellectual author |
| `criado_em` | yes | ISO-8601 |
| `atualizado_em` | yes | ISO-8601, equal to `criado_em` at creation |
| `relacoes` | no | map of canonical relation to targets |

Epistemological fields (`tipo_enunciado`, `rigor`, `estado_epistemico`, …) appear
only when the file contains or represents a statement.

## 2. Where the header lives, by class

| class | carrier | form |
|---|---|---|
| Markdown (`.md`) | the file itself | YAML front matter |
| code (`.js`, `.py`, `.c`, `.cpp`, `.cu`, `.wgsl`) | the file itself | comment block at the top, one directive per line |
| data and binary (`.csv`, `.json`, `.png`, `.pdf`, `.tex`) | sidecar | `<file>.meta.md`, with front matter and `alvo` |
| generated (`research/projecoes/`) | the generator | the header is emitted by the tool, not written by hand |

A sidecar is the way out for formats that have nowhere to write metadata. It is not a preference: it is the
only alternative to inventing a convention inside a binary.

## 3. Form in code

```text
// research-meta
// id: research.ferramentas.exemplo
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-05
// atualizado_em: 2026-08-05
```

The block starts on the first useful line, accepts the language's native comment (`//`, `#`)
and ends on the first line that is not a directive. Field names are identical to those of the
front matter — one vocabulary, three carriers.

## 4. Rules

- `id` is immutable. A file that changes identity is a new file, and the old one becomes
  `substituido` with relation `substitui`;
- `atualizado_em` changes **together with** the corresponding entry in the `.log.md`. One without the other
  is a defect;
- folder name, extension or title do **not** replace `tipo_documento`;
- `estado_documental: ativo` says the norm or projection is in force — it says nothing about
  scientific validity, which lives in `estado_epistemico`.

## 5. Boundary of application

Holds for `research/`. A legacy file under `legacy/` receives a header **only** when
migrated, by the migration protocol — rewriting the header of a historical artifact would erase
the provenance that the migration exists to preserve.
