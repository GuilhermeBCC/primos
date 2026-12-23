---
id: ENT-T-013
tipo_documento: estudo.relatorio
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa: T-013
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# T-013 — the detector now declares the regime of the verdict

*(English translation of `research/entregas/T-013-detector.md`. The Portuguese original is the record and the one the validator reads; front matter, ids, paths, regime and verdict labels, and code blocks are unchanged.)*

Deliverable: **`research/evidencias/detector-tautologia-v2.js`**, successor of
`obsidian/labs/sato_tate_vertical_cliques/validacoes/detector_tautologia_polinomial.js`.

## What changes, and only that

No verdict leaves without saying in which regime it was produced:

| regime | meaning | decisive? |
|---|---|:--:|
| `DIRETO` | the field has a declared closed formula, evaluable at composite `p`. The test runs **outside** the set of primes | **yes** |
| `INTERPOLADO` | the field only exists measured on the primes. The verdict comes from a fit on primes | **no** |

An `INTERPOLADO` field with a low residual comes out as `suspeito_tautologico`, not
`tautologico`. Calling the two things by the same name was the defect.

## Measured on the real dataset

`w3_invariants_34primes.json`, 34 primes, 5 fields:

```
regime      | campo | grau | residuo  | veredito
INTERPOLADO | u     |    2 | 9.40e-1  | conteudo_aritmetico_aparente
INTERPOLADO | T5    |    4 | 9.83e-1  | conteudo_aritmetico_aparente
INTERPOLADO | I1    |    2 | 1.00e+0  | conteudo_aritmetico_aparente
INTERPOLADO | I2    |    1 | 1.00e+0  | conteudo_aritmetico_aparente
INTERPOLADO | I3    |    4 | 1.00e+0  | conteudo_aritmetico_aparente

5 campo(s): 0 com veredito DECISIVO, 5 apenas INTERPOLADO.
```

**Zero decisive verdicts on the data the project actually uses.** The original detector would
print `🟢 conteúdo aritmético real` on all five and `status_global: PASSOU` — which reads as a
release. The same numbers, with the same mathematics, now say: nothing here was tested
decisively.

That is the difference `OP-004` asked for. The gate did not become stricter; it became honest
about what it does not know.

## The direct test works where it applies

Against the three ground-truth orbits of the c7 retraction, evaluated at composites in the same
range:

```
DIRETO      | O_256 |    4 | 3.70e-13 | tautologico
DIRETO      | O_11  |    3 | 2.83e-14 | tautologico
DIRETO      | T[0]  |    5 | 6.91e-12 | tautologico
INTERPOLADO | ruido |    4 | 9.45e-1  | conteudo_aritmetico_aparente
```

The three identities survive evaluation at composites — which is what a polynomial tautology
does. A noise field injected as a control is not flagged.

## Two design decisions, and the reason for each

**The list of closed formulas is declared, not inferred.** Guessing that a field has an
extended domain is exactly what `OP-004` forbids: it would produce a test at composites on
values that do not exist, and a gate that always fails is worse than no gate. Extending the
domain of `u` and `T₅` remains a mathematical decision, and was not taken here.

**Control composites come from the same range as the dataset's primes.** Testing the identity
far from the range would make the extrapolation of the fit answer for a difference of scale,
not for a break in the identity — the test would be measuring something else.

I also added a **capacity** warning: fewer than 3 points per coefficient and the low residual
may be fitting capacity rather than identity. It was not in the task; it appeared while writing
the evaluator, and omitting it would leave the same kind of false comfort the task combats.

## Acceptance criterion, checked

- ✅ no field leaves with a verdict without declaring the regime;
- ✅ where the direct test applies, it is **executed** — not declared applicable and skipped;
- ✅ nothing was implemented for families with no domain defined outside the primes.

## Limit

The artifact lives in the new layer and does **not** replace the original in `obsidian/`.
Swapping the lab's detector is an act of the owner. While the two coexist, the lab's one keeps
emitting `PASSOU` on the same five fields — and that is the strongest argument for swapping it.
