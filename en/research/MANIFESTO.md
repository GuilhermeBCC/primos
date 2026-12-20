---
id: research.manifesto
tipo_documento: governanca.constituicao
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-29
---

# Manifesto of the Research Documentary Architecture

*(English translation of `research/MANIFESTO.md`. The Portuguese original is normative.)*

**Intellectual author:** Guilherme Farias Lima  
**Status:** initial implementation active with controlled coexistence  
**Scope:** the `research/` layer; it does not alter or reinterpret historical artifacts

## 1. Purpose

This architecture turns research into an auditable chain:

```text
question -> frozen context -> task -> execution -> evidence -> review
         -> integration -> projections
```

The goal is not to increase the number of documents. It is to guarantee that every statement
has an unambiguous nature, scope, evidence, state and responsibility.

## 2. Invariant principles

1. Every idea, hypothesis, proof, experiment, result and derivation belongs to
   **Guilherme Farias Lima**.
2. A historical document is immutable in the epistemic sense: it may receive a later annotation or
   relation, but its past state is not rewritten as if it had never
   existed.
3. Artifact type, statement type, rigor, test result, claim state,
   originality, editorial maturity and operational state are distinct dimensions.
4. `PASSOU` means that a test passed. It does not mean that a hypothesis was proved,
   that a claim was confirmed or that an article is publishable.
5. `R4` means formal or independently established evidence within the declared scope.
   Publishability and originality are judged on separate axes.
6. No scientific agent recomposes context on its own. It receives an
   **immutable bundle**, assembled and verifiable.
7. No authoritative surface admits dual-write. There is one writer per transition;
   human views are projections, never a second source of truth.
8. Integration is a different act from production. Whoever produces evidence does not integrate it alone
   into the canonical record.
9. The absence of a precedent does not prove originality. Numerical evidence does not prove a
   universal statement. A correct proof of a known result does not create novelty.
10. A conflict is not resolved by silent precedence: it becomes an explicit, blocking and
    traceable object.

## 3. The five layers

| layer | content | rule |
|---|---|---|
| normative | taxonomies, schemas, governance | versioned and cited by the bundle |
| context | selected sources + hashes + conflicts | immutable per task |
| work | task, execution, outputs and evidence | isolated by scope |
| integration | reviewed decision + canonical event | single writer |
| projection | summarized state, queues, indexes, dashboards | always regenerable |

## 4. Sources and projections

A piece of information is born once on the canonical surface of its class. Any repetition
is a reference or a projection.

- lifecycle events are append-only;
- scientific content has stable identity and explicit revisions;
- bundles are immutable and identified by digest;
- raw outputs are never overwritten;
- summaries never beat the canonical record;
- a divergent projection is a defect, not a competing source.

The detailed contract is in `research/governanca/FONTES-E-ESCRITA.md`.

## 5. Epistemic unit

The minimal unit is not the file, but the qualified statement:

```yaml
id: A-<namespace>-<number>
tipo_enunciado: hipotese_experimental
escopo: ...
rigor: R1
estado_epistemico: apoiado
modo_sustentacao: [evidencia_computacional]
```

A file may contain several statements, each with a different state. A partial retraction
must reach one clause, never bring down the whole document for convenience.

## 6. Contract of the roles

- **agente-cientifico:** at stage 0 it selects and freezes the context; from stage 1 on it
  executes only the task of the bundle it froze; it neither integrates nor promotes. The
  `montador-contexto` role, which did stage 0 until 2026-08-25, was retired into it;
- **revisor-critico:** attacks the merit of the deliverable and measures the distance between what was measured and what was
  concluded; does not integrate, does not promote and does not propose the substitute thesis;
- **revisor-integrador:** validates provenance, semantics and conformance; it is the only one that
  authorizes the transition to the corresponding canonical surface.

Merit and conformance are independent axes: a deliverable impeccable in procedure may
not support its own conclusion, and that is why the two reviewers are not the same role.

Before those four there are three that decide **what to pursue**, and which `DEC-004` created when it took the
owner out of the gate: **planejador** converts an opportunity into a task and refuses by default; **curador**
opens a lab when the opportunity does not fit in a task; **diretor** directs a lab that exists, decomposes a
blocked task and absorbs failure. None of the three executes, judges, classifies or promotes.
Full contract in [[research/governanca/FLUXO.md]] §1.

The owner keeps all the decisions that the higher norms reserve to Guilherme.

## 7. Criterion of architectural completion

A deliverable is only integrated when:

1. the originating bundle is identifiable and intact;
2. the artifacts satisfy the schema of their class;
3. all evidence points to inputs, command/method, outputs and scope;
4. the reviewer records decision and caveats;
5. a single canonical transition is appended;
6. projections can be rebuilt without interpreting free prose.

## 8. Historical compatibility

This layer does not renumber `C-NNN`, `R-NN`, `P-NNN`, `OP-NNN`, `B-NNN`, `N-NNN` or
`T-NNN`. Local IDs receive only a qualifying namespace. Legacy terms remain
citable, with aliases and classification recorded in `research/migracao/`.

## 9. Operational commands

```text
npm run research:validate
npm run research:project
npm run research:task -- create --root research/tarefas ...
npm run research:context -- assemble --task-dir research/tarefas/T-NNN --entities <IDs>
npm run research:migrate -- prepare-claim --claim C-NNN ...
```

`research:context -- assemble` resolves ownership, automatically includes the brain core,
role, norms and schemas, follows file Wikilinks and freezes everything in the bundle. The
assembly fails if any selected reference cannot be resolved.
