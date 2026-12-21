---
id: research.avaliacoes.arxiv-labs-2026-11-24.varredura
tipo_documento: sintese.nota_tecnica
estado_documental: rascunho
autoria: Guilherme Farias Lima
fonte_autoria: autores dos artigos do arXiv citados
fonte_url: https://arxiv.org/
fonte_data: 2026-11-24
criado_em: 2026-11-24
atualizado_em: 2026-11-24
---

# Recent arXiv articles (May to November 2026) that touch the open labs

*(English translation of `research/avaliacoes/arxiv-labs-2026-11-24/varredura.md`. The Portuguese original is the record and the one the validator reads; front matter, ids, arXiv ids, lab names and file names are unchanged. The reading markers keep the project's Portuguese form, such as `[LIDO — abstract]`.)*

> [!aviso] **The articles are not this project's nor Guilherme Farias Lima's.** Guilherme's request in chat
> (2026-11-24): *"now search arxiv for recent publications related to the labs"*. Executed by the agent
> (architect, in chat). **Everything here was read only by the abstract** [LIDO — abstract]. No article body was read.
> So no sentence below says what an article does **not** do. Nothing went through `revisor-critico` nor
> `revisor-integrador`.

## 1. How it was done

- Data: [[research/avaliacoes/arxiv-labs-2026-11-24/arxiv.json.meta.md]]. 24 queries by topic over the 11 open
  labs, plus a control one, which found 108. Articles submitted from 2026-05-01: 122 unique.
- I read the titles of the 122 and the abstract of 31, chosen by title (list in the script `abs-ax.js` of the session's
  scratchpad, **not** kept here; only those cited below have an id in the note). An adversarial reviewer (subagent, 2026-11-24)
  checked each statement against the `resumo` field and found five corrections, applied.
- I checked precedence in the labs with `grep -rlE "<term>" research/labs fontes-legadas/labs` (GNU grep 3.0; control
  `Paley`: 35 files in `research/labs`).

## 2. What is worth looking at, by lab

Strength of the link `[juízo]`: **strong** means the article treats the lab's quantity or an immediate neighbor of it;
**medium** means tool or context.

### `clique-maximo-espacos`

- **strong — arXiv:2607.11726, Krpan and Povh, "Improving Upper Bounds for the Maximum Clique Problem using Reduction
  Rules".** By the abstract, they combine core and truss with a ceiling test for ω, the (k,ω^u)-core and the (k,d,ω^u)-truss, with a
  peeling algorithm and a proof of correctness. **Read in the full text on 2026-11-24:**
  [[research/labs/clique-maximo-espacos/literatura-krpan-povh-2026-11-24.md]]. It is a neighbor of the lab's ladder of filters (core, truss, nucleus) and of the
  ceilings NUCLEO5 and ARESTA5 of `algoritmo-em-construcao.md`. The lab's "superseded" criterion speaks of the nucleus decomposition of
  Sariyüce 2015, not of this article. Precedence: `Krpan|Povh` gave 0 files in the labs. `truss` gave 10,
  because the lab already knows core, truss and nucleus (`camada-de-bits-2026-11-02.md` l. 979).
- **medium — arXiv:2610.01911, Miri, Emami and Wang.** Regularized Motzkin-Straus, with minimum τ/ω(G). The lab already has
  `motzkin-straus-ordem-2026-11-03.md`.
- **medium — arXiv:2607.17118, Huleihel.** Detecting a planted subgraph with **non-adaptive** edge queries. It is the
  closest to the lab's yardstick (edge queries), but the model is statistical, not worst case.
- **medium — arXiv:2609.18635, Diddapur.** **Deterministic** space lower bound for approximate maximum clique in an
  edge stream.
- **medium — arXiv:2609.40263, Gilani and Zhou.** **Quantum** query lower bound for finding K_r. The lab counts
  classical, deterministic queries in the worst case; it is another model.
- **medium — arXiv:2605.16948, Yang, Yu, Liu and Gu.** Branch and bound for a clique with up to k edges **missing**. It is
  a relative of the lab's "absent" ones, and the abstract says it finds intermediate subproblems that are solved quickly without
  branching.
- **medium — arXiv:2611.28307, Le, Pavan, Pérez-Giménez and Vinodchandran.** Finding large cliques in G(n,1/2). The lab
  measures on that family. The abstract gives an algorithm for a clique of size (1+η)log n and says that sampling those cliques
  better gives faster algorithms for the maximum clique.

### `sato-tate-vertical-cliques`

- **strong, but already known — arXiv:2607.17418, Buchaev and Tsfasman.** Quadratic-residue patterns of length 4
  and 5, counted by Frobenius traces on hyperelliptic curves. The PDF and the text are already in
  `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/`, and the lab's precedence audit has a section on
  it. **Nothing new.**
- **medium — arXiv:2609.32077, Bogart and Jiménez-Salazar.** By the abstract, the codegree-3 coefficient of the chromatic
  polynomial of Paley graphs is **not** polynomial in the number of vertices, from some point on. It touches the lab's
  question, which is whether `c_k(P_p)` has a closed formula in p **and** in the quadratic invariants. Precedence: 0 files.

### `curvas-elipticas-schoof`

- **medium — arXiv:2609.30573, Lee, Mayle and Rakvi, "Congruence obstructions in the refined Koblitz conjecture".** The lab
  measures ρ(q,d), the frequency of q | N_p divided by 1/q, on curves with CM discriminant d. By the abstract, the article
  classifies the congruence obstructions for curves **without** CM and shows that they are decided at level 210. It is the same
  tool (Galois image mod q), but the abstract does not treat the lab's CM case.
- **medium — arXiv:2608.17639, Wang, "Prescribed Complex Multiplication in Reductions of Elliptic Curves".** Primes at
  which the reduction has CM by a given imaginary quadratic field. It touches the lab's d more closely, but also starts from
  curves without CM. Precedence: `Zywina|Koblitz` only appears in
  two references on hypergeometrics, from another lab.
- **medium — arXiv:2608.29938, Güloğlu, Hamakiotes, Lee and Wang.** Koblitz on average, with p in an arithmetic progression.

### `informacao-crivo-gaps`

- **strong — arXiv:2608.26384, Holt, "Discrete dynamics of Eratosthenes sieve".** By the abstract, the cycle of gaps
  G(p#) of each stage of the sieve and a recursion for the next, with Markov chains that give **exact** models of the
  populations of constellations. The lab measures bits about local classes of gaps coming from primorial hyperplanes; this is
  the exact model on the sieve side. Precedence: `Holt` gave 0 files.
- **medium — arXiv:2606.08395, Liao.** Information theory on twin-prime events and gaps, up to 5×10⁹. The topic
  is close; by the abstract it is an empirical study of Markov models.

### `mertens-oscilacao-segunda-ordem`

- **strong — arXiv:2608.01498, Broadbent, Fiori, Kadiri, Ng and others, "Bounds for Mertens Sums".** New explicit bounds
  for ∏(1 − 1/p), which is the lab's `restante(p)`. They serve as a theoretical envelope for O(p). Precedence: 0 files.
- **medium — arXiv:2607.25002, Verjovsky.** "How random is the Möbius function", expository. It speaks to the lab's lesson
  that no statistic tested separates the primes from random sequences.
- Pintz (arXiv:2608.24878, oscillation of M(x)) and Hurst (arXiv:2607.07566, M(10^24)) treat the Möbius function, not the
  product `restante(p)`; they are left out.

### `crivagem-kummer-altas-dimensoes` and `p007-lei-parabolica-r3`

- **medium — arXiv:2609.08343, Rousseau and Rousseau, "Pascal tiling".** Congruences mod N in Pascal's triangle,
  extended to multinomials, with emphasis on N a prime power. The Kummer lab measures the density of multinomials with
  bounded p-adic valuation; it is the closest neighbor of this search.
- **medium — arXiv:2608.08098, Jelinek, "Binomial coefficients coprime to 6".** First non-trivial bound for the number
  of binomials coprime to 6. The first case with two primes at once.

### No useful finding in this search

`crivo-tensorial-bridge` (the query on variance in progressions gave closed geodesics, a false positive; that on
primorials gave Robin and cyclotomic-prime extractors),
`generalizacao-espectral-algebrica` (the coprime graph appears only in Ramsey and labeling), `unificacao-fine-structure-alpha`
and `programa-milenio-rota-ao-enunciado-oficial`. For the millennium came criteria equivalent to RH (arXiv:2611.10726,
2610.10584, 2608.24827, 2609.26787), not proofs. Zero here is **this** search's by-word zero, not absence from the literature.

## 3. Opportunities recorded (§2.9)

One per strong and new finding; see the queue. Whoever detects does not decide whether it is worth it.
