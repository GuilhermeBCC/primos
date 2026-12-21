# Paper 06 — Tensorial Uniformity of Character Sums over Primorial Moduli

*(English translation of `artigos/06_tensorial_uniformity/README.md`.)*

## Status: Ready for arXiv (math.NT)

### Abstract
Strong computational evidence that $C_k = \max|S(\chi)|^2/\text{avg}|S(\chi)|^2 = O(k)$ for primorial moduli ($k = 3, \ldots, 8$, up to 1.66M characters), vs. $O(\phi(q))$ for generic primes. We show that this uniformity is **arithmetic** (not purely group-theoretic) — it fails for non-arithmetic functions on the same group. We derive a conditional Bombieri-Vinogradov-type result at level $1-\varepsilon$ for primorials.

### Contents
- §1-3: CRT framework, tensorial weight, large sieve
- §4: Computational data ($k=3,\ldots,8$)
- §5: Unconditional per-spoke bound (Theorem 5.1 — **proved**)
- §6: Proof sketch via Bonami-Beckner (with an identified gap)
- §7: Entropic argument (heuristic)
- §8: Counterexamples for generic functions (**new result**)
- §9: BV at level $1-\varepsilon$ for primorials (**conditional**)
- §10: Open problems (Gowers $U^2$, smooth moduli, gaps)

### Compilation
```bash
cd en/
pdflatex main.tex
pdflatex main.tex  # second pass for references
```

### Key references
- Montgomery-Vaughan (1973): Large sieve
- Bonami (1970), Beckner (1975): Hypercontractivity
- Green-Tao (2008): Gowers norms of Λ
- Maassen-Uffink (1988): Entropic uncertainty

### Supporting data
- `labs/em_validacao_3/verify_C7_C8.js` — multi-dimensional DFT for C₇, C₈
- `labs/em_validacao_3/test_Ck_arbitrary.js` — Counterexamples
- `labs/em_validacao_3/verify_Ck_bound.js` — Original verification
