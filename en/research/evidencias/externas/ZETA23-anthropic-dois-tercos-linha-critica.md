---
id: EXT-ZETA23
tipo_documento: evidencia.fonte_primaria
estado_documental: ativo
autoria: Guilherme Farias Lima
fonte_autoria: CLAUDE (modelo da Anthropic), com Jarred Sumner como co-autor humano declarado
fonte_titulo: "More than two thirds of the zeros of the Riemann zeta function lie on the critical line"
fonte_data: 2026-08-10
fonte_divulgacao: 2026-08-11
fonte_url: https://www-cdn.anthropic.com/564f962e60643842f5fcb4a17c9dbc8f608f1c37.pdf
fonte_anuncio: https://www.anthropic.com/research/riemann-zeta
fonte_formalizacao: https://github.com/anthropics/zeta-23-lean
estado_publicacao: preprint_pronto
entidades_vizinhas:
  - C-042
  - C-108
  - C-109
criado_em: 2026-08-12
atualizado_em: 2026-08-12
---

# EXT-ZETA23 — two thirds of the zeros of ζ on the critical line (Anthropic, Aug/2026)

*(English translation of `research/evidencias/externas/ZETA23-anthropic-dois-tercos-linha-critica.md`. The Portuguese original is the record and the one the validator reads; front matter, ids, file names, URLs and claim ids are unchanged. Decimal commas of the original are written as points.)*

> [!aviso] **THIS RESULT IS NOT THIS PROJECT'S AND DOES NOT BELONG TO GUILHERME FARIAS LIMA.**
> The `autoria` field identifies who wrote **this record**, not who proved the theorem. The
> authorship of the result is the source's, declared in `fonte_autoria`. Nothing here is a claim of this
> project, receives a `C-ID`, enters the `REGISTRY` nor may be cited as own evidence. An external record exists
> so that the project knows what it is working against.

## Why it is recorded

It moves the frontier of the state of the art in a subject adjacent to **F-01** and **F-04**, and the same
technique reaches **primitive Dirichlet L-functions**, which is where `C-109` makes its statement
about `RH ∧ GRH(mod q)`. A record without impact assessment: the assessment is `OP-022`.

## What the result asserts

Let `N(T,2T)` be the number of zeros `ρ = β + iγ` of ζ with `T < γ ≤ 2T` counted with
multiplicity, and `N₀*(T,2T)` the number of such **distinct** zeros with `β = 1/2`.

**Theorem A (unconditional).**

```
liminf_{T→∞}  N₀*(T,2T) / N(T,2T)  ≥  2/3
```

- **Theorem B** — at least `(2/3 − o(1))·N` of the zeros are **simple and** on the critical line;
- **Theorem C** — at least `(5/6 − o(1))·N` of the zeros are **distinct**;
- **Theorem D** — with the optimized test family, the three constants become
  `0.6725 · 0.6725 · 0.83625…` (recovering the Montgomery–Taylor core);
- **Theorem E** — the same results for a fixed primitive Dirichlet L-function.

## What was surpassed

| quantity | earlier record | authors | now |
|---|---|---|---|
| proportion on the critical line | `κ > 5/12 = 0.4166…` (2020) | Pratt, Robles, Zaharescu, Zeindler | `2/3` |
| distinct zeros | `0.6603` (2015) | Wu | `5/6` |

The entire earlier lineage used the **Levinson method**: Selberg (1942) → Levinson `1/3`
(1974) → Conrey `> 2/5` (1989) → Bui–Conrey–Young, Feng, PRZZ. Stalled since 2020.

## The method, and why it is not more of the same

It does not use Levinson. It makes **unconditional** Montgomery's pair-correlation argument
(1973). RH entered there for a single reason: to read the zeros side as a positive sum over
real ordinates. That step is replaced by linear algebra over a **finite compression of the
Weil hermitian form**:

- **Sylvester's law of inertia** — each pair off the line `{ρ, 1−ρ̄}` contributes a block of
  signature `(1,1)`; each distinct point on the line contributes a non-negative `rank-1` block;
- the **rank–trace inequality** for hermitian matrices, proved via von Neumann's trace
  inequality — the matrix analogue of the integrality steps `m² ≥ 2m − 1` and `m² ≥ 3m − 2`.

Analytic inputs: Baluyot–Goldston–Suriajaya–Turnage-Butterbaugh (`BGSTB24`) and
Goldston–Suriajaya (`GS25`, `GS26`) — who isolated exactly this obstacle and asked in
plain letters *what would follow if RH could be removed from Montgomery's proof*. The paper
answers that question. It uses no zero-density estimate, zero-free region nor
mollifier.

## The declared ceiling — and it is what prevents it from becoming a proof of RH

Remark 1.1 of the paper measures the limit of the technique itself: no certificate of this kind,
reading only data of bandwidth ≤ 1 and configuration by configuration, certifies more than
**0.68185**. The `2/3` is `0.016` from the ceiling of the method itself.

Reaching `0.70`, `0.80` and `0.90` would require pair correlation on Fourier supports of
approximately `1.04`, `1.26` and `1.70` — beyond what is known. **The remaining gap is
structural, not of effort.** Anthropic declares it does not expect the technique to lead to a proof of
RH.

## State of verification — and what is missing

| axis | state |
|---|---|
| formalization | **Lean 4 `sorry`-free** of Theorems A–E; no axiom beyond `propext`, `Classical.choice`, `Quot.sound` |
| internal review | Levent Alpöge and Ralph Furman; they take responsibility for the communication |
| external review | Brian Conrey and Dan Goldston, at the last minute |
| published opinions | **none** |
| peer review / journal | **none** until 2026-08-12 |

The formalization proves from scratch the Weil explicit formula, Riemann–von Mangoldt, Stirling
estimates for `Γ′/Γ`, Chebyshev–Mertens and the generalized Hilbert inequality of
Montgomery–Vaughan. The von Neumann trace and the two directions of Sylvester's law
did not exist in Mathlib and were contributed by that formalization.

**Reading in the vocabulary of this project:** correctness of the argument at high rigor and machine
verifiable; **originality and significance have not yet passed independent published
review**. They are distinct axes, and confusing them here would be the error that `research/taxonomia/`
exists to prevent.

## The discovery process — Appendix C

Recorded because it is methodologically relevant to this architecture, not because it validates the
result.

- a session conducted by **Jarred Sumner**; an earlier session attempted RH directly and produced
  106 candidates, **all** brought down in adversarial review;
- the model **refused** the instruction to "believe more", declaring it would not report RH
  as solved without a proof that survived the same review;
- **23 concurrent agents** on deliberately distant lines, each with three fixed instructions:
  write the chain of reasoning, test against **control objects where the RH analogue
  is false** (Davenport–Heilbronn, Epstein, Beurling systems with a planted zero), and
  **name the first unjustified step**;
- **adversarial reviewers blind to each other and blind to the agent that claimed**, each with an
  **assigned failure mode** (localization, side of the primes, linear algebra, technical
  approximations) instead of "check the proof";
- an independent agent failed the key step **from the statement alone**;
- the result arrived **sideways**: agent `E2` was investigating an upper bound for the Pontryagin
  index, found it empty, and noticed that the **dual** of the same computation was not;
- a stop declared after ten passes: the model judged that more internal review added no information
  and that the rest required a human number theorist.

## Neighboring entities — what the field means, and what it does not mean

`entidades_vizinhas` declares the claims on whose **terrain** this result bears, so
that whoever works on them should know it exists. The projection stamps this as
`[VIZINHANÇA EXTERNA]`.

**Neighborhood is not support and is not contestation.** No claim of this project was reinforced or
weakened by this result — see `AUD-ZETA23` §3 and §8. The field exists because the opposite
would also be a defect: a claim whose terrain has published external work and whose page does not
say so.

| claim | why it is a neighbor |
|---|---|
| `C-042` | spectral reconstruction via the **explicit formula** (`formula_650_zeros.cpp`, first line: *"EXPLICIT FORMULA with 650+ zeros"*) against 100K Odlyzko zeros. The whole §2 of the paper is the Weil explicit formula, and the Lean formalization proves it from first principles. The same tool. |
| `C-108` | wall R-09, on $M_2$ of $L(E,s)$ — degree 2. Remark 7.2(ii) of the paper treats exactly degree 2 and declares the method **"a degree-one method"**, with $c=6/13<1/2$ for an individual GL(2) L, *"i.e. nothing, whatever the window"*. The same terrain, **distinct** obstructions. |
| `C-109` | Parseval No-Go, on $V_q$ and `GRH(mod q)`. Theorem E operates on primitive Dirichlet L-functions. The same terrain, and `AUD-ZETA23` §7 erratum 4 explains why the two are **orthogonal**, not opposed. |

**`C-111` was deliberately excluded.** It depends on bounds for
$\max_{\chi\neq\chi_0}\|\psi(x,\chi)\|$, and the paper provides no bound on $\psi$ at all. The adjacency
there is only thematic — Dirichlet characters —, and concluding neighborhood from thematic
adjacency is what the kill criterion of `OP-022` prohibited.

## Relation to this project

No claim of this project cites `5/12` or the proportion on the critical line — checked by a search
in `research/evidencias/`, `research/linhagens/` and `research/projecoes/index.md` on
2026-08-12; the occurrences of `41.6` found are from `C-073` (squarefree density of
trinomials) and have no relation. The real impact assessment is `OP-022`; the method axis is
`OP-023`.

## References

- paper (PDF): <https://www-cdn.anthropic.com/564f962e60643842f5fcb4a17c9dbc8f608f1c37.pdf>
- announcement: <https://www.anthropic.com/research/riemann-zeta>
- Lean 4 formalization: <https://github.com/anthropics/zeta-23-lean>
- coverage: TechCrunch, 2026-08-11 —
  <https://techcrunch.com/2026/08/11/an-unreleased-anthropic-model-made-progress-on-one-of-maths-biggest-unsolved-problems/>
- MSC 2020 declared by the source: 11M06, 11M26, 15A42
