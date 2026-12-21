---
id: research.labs.curvas-elipticas-schoof.fronteira
tipo_documento: sintese.nota_tecnica
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-03
atualizado_em: 2026-12-03
---

# Frontier of the elliptic curves lab: bridge curve → prime → isogeny graph

*(English translation of `research/labs/curvas-elipticas-schoof/fronteira.md`. The Portuguese original is the record; front matter, ids, arXiv ids, commands, claim and opportunity ids and numbers are unchanged. Decimal commas of the original are written as points. The reading markers keep the project's Portuguese form.)*

File required by `AGENTS.md` §2.13 (`DEC-015`). A new line opened at Guilherme's request in chat, 2026-12-03:
"a bridge relation elliptic curves → primes → graphs", with the isogeny graph chosen by him. **Read this
before reading the results.** What does not move a number on this page is **instrument**, not progress (§2.13).

## 1. The best published result

All the readings below are `[LIDO — resultado de busca web, só o trecho devolvido; nenhum artigo foi aberto]`.
For none of them can one assert what the body of the article contains or lacks (§2.11).

- **Volcano structure.** Kohel (thesis) proved, and Fouquet–Morain used in the SEA algorithm, that an ordinary component
  of the graph of ℓ-isogenies over F_q, outside j = 0 and 1728, is an ℓ-volcano, of depth `v_ℓ(f)` with
  `t² − 4q = f²·d_K`. Sources: [arXiv:1208.5370](https://arxiv.org/abs/1208.5370) (Isogeny volcanoes) and
  [Morain, Isogeny volcanoes and the SEA algorithm](https://www.lix.polytechnique.fr/~morain/Articles/Volcano.short.pdf).
- **Supersingular case.** The graph is (ℓ+1)-regular and Ramanujan (Pizer, 1990, via Deligne); the adjacency matrix is the
  Brandt matrix `B(ℓ)`. Source: an encyclopedia article
  [Supersingular isogeny graph](https://en.wikipedia.org/wiki/Supersingular_isogeny_graph) and the Leiden theses that
  the search returned. A secondary source; Pizer's article was neither found nor opened.
- **Recent frontier found, not read:** [arXiv:2512.14469](https://arxiv.org/abs/2512.14469) (Distribution questions
  for isogeny graphs over finite fields), [arXiv:2210.01086](https://arxiv.org/abs/2210.01086) (inverse volcano
  problem), [arXiv:2604.11330](https://arxiv.org/abs/2604.11330). Only the titles were seen.

## 2. The open problem

No source in this search states an open problem **about the resonance** `rho(q,d)`. What the search did not return:
the spectral analysis of the ordinary volcano. The sentence of one source, "returned no source that analyzes the spectral gap of
ordinary volcanoes", is a result of **my search**, not a statement about the literature (§2.11).

## 3. Target delta

The bridge **as built reproduces** Kohel's theorem (instrument). The lab statement that it puts to the test is
another: **"`rho(q,d) > 1 ⇔ (d/q) = +1`"** (`lab.md`, Object). Under the hypothesis that Frobenius equidistributes in
`(O_K/q)^*`, the count gives `rho = q(2q−3)/(q−1)²` (q split), `q/(q²−1)` (inert) and `q/(q−1)` (**ramified**).
The ramified one stays **above 1** with `(d/q) = 0`. The target delta is, therefore:

> The lab's statement changes from "⇔ `(d/q)=+1`" to the triple above, **with proof**, or the lab's statement survives
> `q | d` for a reason this count does not see.

This moves a **lab statement**, not a number of the published state of the art. It is probable that the triple is
known in the literature of Koblitz's conjecture (Galois image mod q of CM curves). That is **recollection, not
reading**: no source was opened. Until precedence is checked, the result is **instrument**.

## 4. Delta deadline

2026-12-17. If by then precedence is found and the triple is a known result, the line closes as
instrument, with a record in the history. The precedence search is the first task and comes before any extension of the
experiment (§2.13: a precedent found afterwards is a process defect).

## 5. Precedence checked (2026-12-03, subagent `explorador`, 3 search queries)

**Conclusion: a close form is known.** For `q` split and `q` inert, the triple is already implicit in Zywina,
[arXiv:0909.5280](https://arxiv.org/abs/0909.5280) (header and Prop. 2.8 checked by `grep` on the text extracted from the PDF), local factor of Prop. 2.8 (CM case, count in `(O_F/ℓ)^×`).
`[LIDO — §2.3 (Prop. 2.7 e 2.8), §7 e §9.2; o resto do corpo não foi lido]`. The PDF extraction came out partially
illegible: the subagent redid the computation of the two cases and it coincides with the triple (`(2ℓ−3)/(ℓ−1)²` and `1/(ℓ²−1)`, before
multiplying by `q`). That is a check by the subagent, not a reading of the printed formula.

- **Difference named.** Zywina gives the proportion of the complementary event (`N(1−a)` unit), without multiplying by `q`, and
  it holds under the hypothesis of full Galois image. For `ℓ` dividing the discriminant or the conductor he excludes the prime from
  Prop. 2.8 and computes curve by curve (he does `ℓ=2` on `y²=x³−x`).
- **Ramified.** `q/(q−1)` was not found printed in the sections read. It is the subagent's computation in `F_ℓ[ε]/ε²`, equal to
  mine. A statement of absence: **not supported** (body of Zywina outside the sections cited, Cojocaru 2003 and Koblitz 1988
  not read).
- **Warning for my result.** For `q | d` equidistribution may fail, and `rho` comes to depend on the `Q`-rational
  curve (the measurement uses a twin per `j`). The agreement of up to 1.20 deviations with `p ≤ 3000` does not cover the exact image.
- **Literature gaps (§2.11):** Cojocaru, Trans. AMS 2003 (the AMS did not open [relato: subagente explorador]; only a search excerpt), Gupta–Murty,
  Lang–Trotter CM, Koblitz 1988, Kohel (volcano and `v_2(f)`). None opened.

**Effect on the delta (§3).** The lab statement only changes into a new form for the **ramified** case, and there the result depends
on the exact Galois image of each curve. The split and inert fractions stay as **instrument** (reproduction of
literature). OP-1055 remains open, with the question reduced: the lab restricts to `q ∤ d`, and what the exact image gives
at `q | d`, curve by curve.

## 6. Sub-line (2026-12-07): `p → X_p` and `X_p → p`, supersingular graph of 2-isogenies

Focus requested by Guilherme in chat, 2026-12-07. Written **before** the experiment of this sub-line.

**Best published result.**
- Number of vertices `n(p) = ⌊p/12⌋ + {0,1,1,2}` for `p ≡ 1,5,7,11 (mod 12)` and Eichler's mass formula
  `Σ_j 1/|Aut(E_j)| = (p−1)/24`. `[LIDO — trechos de busca: Wikipedia "Supersingular isogeny graph" e
  arXiv:2608.14145; nenhum artigo aberto]`. With the mass, the **weighted graph** returns `p`: the exact inverse is already
  published, and what this sub-line does in that form is **instrument**.
- Loops and multiple edges of `X_p(ℓ)`: Arpin et al., [arXiv:2101.08761](https://arxiv.org/abs/2101.08761)
  `[NÃO LIDO — só título]`. A probable precedent for the count of loops (trace of the matrix).
- Spectrum of isogeny graphs: Codogni–Lido, [arXiv:2308.13913](https://arxiv.org/abs/2308.13913)
  `[NÃO LIDO — só trecho de busca]`.

**Open problem.** No source of the search states whether the **characteristic polynomial** (only the spectrum, without weights nor
labels) of `X_p(2)` determines `p`. That is what the search did not return (two queries, one `extended`), not absence from the
literature (§2.11).

**Target delta.** Statement: *"for every prime `p ≥ 17`, the characteristic polynomial of `X_p(2)` determines `p`"*, with
proof (via the Eichler–Selberg trace formula for Brandt matrices) or counterexample. It changes a statement not
found published; if Codogni–Lido or Arpin et al. have it, the sub-line becomes instrument.

**Deadline.** 2026-12-21. The first pending item is to read Arpin et al. and Codogni–Lido in the body.

## 7. Precedence of sub-line §6 checked (2026-12-07)

A reading subagent (`model: sonnet`). The PDFs were downloaded and extracted with `pdftotext`. The counts below come from
`grep -c -i -E` (GNU grep 3.0) over the extracted texts, each with a positive control.

**Correction of authorship.** §6 attributed [arXiv:2101.08761](https://arxiv.org/abs/2101.08761) to "Arpin et al.". The author is
**Wissam Ghantous** (header of the PDF, checked by `head`). Arpin et al. is *Adventures in Supersingularland*,
[arXiv:1909.07779](https://arxiv.org/abs/1909.07779).

**What is published:**
- **Trace formula.** Ghantous, Theorem 2.4, cites Gross Prop. 1.9. `[LIDO — Ghantous §2.3, Teorema 2.4]`.
- **Loops.** Number of loops of `X_p(ℓ)` = `tr B(ℓ)`; Theorem 3.1 ("No-Loop"). Example 3: `X_p(2)` without loops iff
  `p ≡ 1, 9, 25 (mod 56)`. That is the case `t_1 = 0` of the formula for `t_1`. `[LIDO — Ghantous §3.1, eq. (3), Teorema 3.1,
  Exemplo 3; conferido nesta sessão por grep nas linhas 426, 581, 592–603]`.
- **Number of vertices.** Ghantous §2.3, as `Tr B(1)`. `[LIDO — por subagente; relato]`.
- **Loops in the equation.** Arpin et al. §2.2.1 locates the loops of `G_2` by `Φ_2(X,X)` at `j = −3375, 1728, 8000`.
  `[LIDO — §2.2.1, por subagente; relato]`.

**What was not found in the parts read:** the decoder `(n, t_1, t_2) → p` and the statement that the spectrum of `X_p`
determines `p`.
- Ghantous (1346 lines, control `Brandt` = 14): `isospectral|cospectral` = 0; `determine(s) p|recover p` = 0;
  `characteristic polynomial` = 0.
- Arpin et al. (2556 lines, control `supersingular` = 99): the same three terms = 0.
- Codogni–Lido (2990 lines, control `Brandt` = 2): `cospectral` = 1, in the introduction, on "cospectral mates" in general;
  `determine p|recover p` = 0; `characteristic polynomial` = 3, on Frobenius eigenvalues and an internal lemma.

**Caveats (§2.11).**
- None of the three was read from end to end: directed grep plus the sections cited.
- Zero in grep is not absence from the text (another wording would escape).
- Not read: Gross 1987, the Leiden thesis, arXiv:2410.06123, arXiv:1905.04297, arXiv:1912.06911 and the last ~28 thousand characters [relato: subagente de leitura]
  of [arXiv:2502.00638](https://arxiv.org/abs/2502.00638). [relato: subagente de leitura]

**Effect on the delta (§6).**
- The formulas for `n` and `t_1`, and the use of `t_2` via `B(2)² = B(4) + 2`, are **instrument** (published).
- The decoder and the injectivity corollary remain candidates for a delta: not found, without proof of absence.
- Originality is the owner's decision (`AGENTS.md` §2.12).
