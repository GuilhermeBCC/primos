---
id: research.labs.curvas-elipticas-schoof.xp-ida-e-volta-2026-12-07
tipo_documento: sintese.nota_tecnica
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-07
atualizado_em: 2026-12-07
---

# `p → X_p → p`: round trip between the prime and the supersingular graph of 2-isogenies

*(English translation of `research/labs/curvas-elipticas-schoof/xp-ida-e-volta-2026-12-07.md`. The Portuguese original is the record; ids, commands, paths, reading markers and numbers are unchanged; decimal commas are written as points. The thousands separators of the original are kept.)*

Draft, without an opinion (`AGENTS.md` §2.5). Frontier in [[research/labs/curvas-elipticas-schoof/fronteira.md]] §6.
`X_p`: vertices = supersingular `j` in `F_{p²}`; `M[i][k]` = multiplicity of `j_k` as a root of `Φ_2(j_i, Y)`.

Source of all the numbers: `node research/labs/curvas-elipticas-schoof/experimentos/xp-ida-e-volta.js 5000 4`, output
in `experimentos/saidas/xp-ida-e-volta-p5000.txt`: 667 graphs, one per prime `5 ≤ p ≤ 5000`.

## 1. Forward: `p → X_p`

Roots of `Φ_2(j,Y)` by Cantor–Zassenhaus in `F_{p²}`, starting from a `j ∈ F_p` with `a_p = 0`. In 667 of 667
graphs the rows of `M` sum to 3 and `n = ⌊p/12⌋ + {0,1,1,2}` (`p ≡ 1,5,7,11 mod 12`), without failure.

## 2. Return A, through the graph: `p = 1 + 12·Σ_j π_j`

**Derivation (done in chat; uses two recalled facts, not read in this session).** Fact 1: `Φ_2(j(E),Y) = Π_C (Y − j(E/C))`
over the 3 subgroups `C` of order 2. Fact 2: mass formula `Σ_j 1/|Aut(E_j)| = (p−1)/24` (Eichler–Deuring).
1. By fact 1, `M_ik = #{C ⊂ E_i : E_i/C ≅ E_k}`.
2. Each such `C` gives exactly `|Aut(E_k)|` isogenies of degree 2 `E_i → E_k`, because `Aut(E_k)` acts freely by
   post-composition (`α∘φ = φ` with `φ` surjective forces `α = id`); so `|Hom_2(E_i,E_k)| = M_ik·|Aut(E_k)|`.
3. The dual is a bijection `Hom_2(E_i,E_k) ↔ Hom_2(E_k,E_i)`, so `M_ik·|Aut(E_k)| = M_ki·|Aut(E_i)|`.
4. With `π_j = 2/|Aut(E_j)| ∈ {1, 1/2, 1/3}`, that is `π_i M_ik = π_k M_ki`: `M` is reversible and `π` comes out of the graph,
   up to scale. The scale is the only one that takes everything to `{1,1/2,1/3}` with at most one `1/2` (`j=1728`) and at most one
   `1/3` (`j=0`). Fact 2 gives `p = 1 + 12·Σ π_j`.

**Measurement.** Inconsistent reversibility in 0 graphs; `p` decoded wrongly in 0; the scale is not unique only for
`p ∈ {5, 7, 13}`. The three have the same `X_p` (one vertex, three loops), so **no** inverse
separates them. **This is instrument:** it is the published mass formula, read off the graph.

## 3. Return B, from the characteristic polynomial alone

The characteristic polynomial gives `n` (degree) and the traces `t_k = tr(M^k)`.
- **`n` alone:** `p ∈ {12n−13, 12n−7, 12n−5, 12n+1}`. Checked on all primes `5 ≤ p ≤ 5000` by
  `node research/labs/curvas-elipticas-schoof/experimentos/xp-colisoes-n-t1.js 5000` (output
  `experimentos/saidas/xp-colisoes-n-t1-p5000.txt`), from the formulas for `n` and `t_1` that the experiment confirmed. Up to 4 candidates.
- **`t_1` (loops):** hypothesis derived in chat, counting endomorphisms of norm 2 (discriminants −4, −7, −8):
  `t_1 = (1−(−8/p))/2 + (1−(−7/p)) + (1−(−4/p))/2`. It matched in 667 of 667 graphs. Probable precedent: Ghantous,
  arXiv:2101.08761 `[NÃO LIDO — só título]`.
- **`(n, t_1)`:** 46 classes still collide with `p ≥ 17`, and **all** are pairs `{p, p+8}` (the same output lists the 46). That is what the formula
  predicts: `p` and `p+8` have the same `p mod 8`, so `(−4/p)` and `(−8/p)` coincide and only `(−7/p)` can separate.
- **`(n, t_1, t_2)`:** **no** collision with `p ≥ 17`; only `{5, 7, 13}` remains. Also zero with `t_3` and `t_4`.

**Hypothesis (not proved):** for every prime `p ≥ 17`, `(n, t_1, t_2)` determines `p`, and therefore the characteristic
polynomial of `X_p` too. Proof route: `t_2 = tr T_4 + 2n` (`T_2² = T_4 + 2` for `p ∤ 2`), and the Eichler–Selberg
trace formula for `T_4` has the discriminant term `−12 = 4·(−3)`. It would bring `(−3/p)`, which
distinguishes `p` from `p+8` because `8 ≢ 0 (mod 3)`. It remains to show that the other terms (`(−15/p)`, `(−7/p)`, `(−4/p)`) do not
cancel that difference. The evidence is the absence of collision up to 5000, and it is not a proof.

## 4. Critical opinion of 2026-12-07 (reviewer subagent, `model: sonnet`)

[relato: revisor crítico] The reviewer **failed to refute** the content. The construction matched brute force on 24 primes
(5 to 101), and the derivation of Return A closes. The defect pointed out was procedural: the statements of §3 cited a script
outside the repository. It was fixed with `xp-colisoes-n-t1.js`.

**Route proposed by the reviewer, not reproduced here:**
- He fitted a closed form of `t_2` (weighted Hurwitz sum + `3n` + correction `ε` by `p mod 12`), with no
  divergence against measured `t_2` up to `p ≤ 1500`. [relato: revisor crítico]
- With it, `(n, t_1, t_2)` would depend only on `p mod 840` and on the size, and the hypothesis of Return B would fall into a [relato: revisor crítico]
  finite check over the classes mod 840. In his sweep, no pair of classes collides. [relato: revisor crítico]
- Limits: `ε` is a fit and not an Eichler–Selberg derivation; the form was not validated from 1500 to 5000; his scripts [relato: revisor crítico]
  are in the scratchpad and **not** in the repository. **This is not a proof** and is not regenerable evidence here.

## 5. Proof of Return B

A conditional proposition and an explicit decoder in
[[research/labs/curvas-elipticas-schoof/xp-volta-b-prova-2026-12-07.md]], with `t_2` derived by the Brandt trace formula,
without fitting, and checked against the graphs.

## 6. What stays open

- Derive `t_2` by Eichler–Selberg (without fitting) and version the mod 840 check of §4: that would close Return B. [relato: revisor crítico]
- Proof of Return B: §5. Precedence checked in [[research/labs/curvas-elipticas-schoof/fronteira.md]] §7.
- `p ∈ {5, 7, 13}`: no inverse, by construction.
