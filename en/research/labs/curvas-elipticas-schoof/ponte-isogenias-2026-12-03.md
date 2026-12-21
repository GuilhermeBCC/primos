---
id: research.labs.curvas-elipticas-schoof.ponte-isogenias-2026-12-03
tipo_documento: sintese.nota_tecnica
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-03
atualizado_em: 2026-12-03
---

# Bridge elliptic curve → prime → isogeny graph: what was built and what it measured

*(English translation of `research/labs/curvas-elipticas-schoof/ponte-isogenias-2026-12-03.md`. The Portuguese original is the record; ids, commands, paths and numbers are unchanged; decimal commas are written as points. The thousands separator of the original ("14 768", "2136") is kept as written there.)*

Status: **draft, without an opinion.** Nothing here has passed the bar of `AGENTS.md` §2.5 (the `revisor-critico` and the
`revisor-integrador` are missing). Read [[research/labs/curvas-elipticas-schoof/fronteira.md]] first: what follows is
**instrument** until precedence is checked.

## 1. The bridge

1. **Curve → prime.** For `E/Q` with CM and `p` ordinary, `N_p = p + 1 − a_p`.
2. **Prime → graph.** The graph `G_2(p)` has as vertices the `j ∈ F_p`; `j → j'` when `Φ_2(j, j') = 0` in `F_p`.
   Each ordinary component is a volcano (Kohel).
3. **Graph → curve.** The vertex `j(E mod p)` has neighbors in `G_2(p)` exactly when `E(F_p)` has a point of order 2,
   that is, when `2 | N_p`. The local degree in the graph is therefore the count of rational 2-torsion, and the
   resonance `rho(2,d)` is the frequency of vertices with positive degree or with a loop.

## 2. Experimental results

**A. Volcano** (`experimentos/ponte-isogenias.js`, `node ... 600 --json`, output
`experimentos/saidas/ponte-isogenias-p600.json`). Quantity: **ordinary** components of `G_2(p)`, p prime, 5 ≤ p ≤ 600
(107 primes), excluding those that contain `j=0` or `j=1728` and the supersingular ones (355 ignored). In all 14 768
tested, the rounds of leaf peeling (with loop vertices protected) equal `v_2(f)`, and `|t|` is constant
on the component. Failures: 0.

- **Defect caught and fixed the same day.** The first version did not protect vertices with a loop and gave 21 failures in 2136
  components (p ≤ 200), all crater components with a single vertex (`h(O_K)=1`, 2 split), where the horizontal edges
  are loops. This is a failure of the measurement, not of Kohel's theorem.
- **Limit.** This checks the implementation against Kohel; it is not a new result.

**B. Resonance by q** (`experimentos/ressonancia-prevista-por-anel.js 3000`, output
`experimentos/saidas/ressonancia-prevista-p3000.txt`). Quantity: `rho(q,d) = q · freq(q | N_p)`, over **ordinary**
primes 5 < p ≤ 3000, `n` from 206 to 210 per line; `d ∈ {−7,−8,−11,−19,−43}`, `q ∈ {2,3,5,7,11}`; curve
`y² = x³ + Ax + B` with the given `j` (quadratic twin of `E/Q`; for odd `q` the twin changes `N_p` to `p+1+a_p`, and the
expected frequency is the same by the symmetry `π → −π`: **argument, not measured**).

- The 25 cells stay within at most 1.20 standard deviations (`|measured − predicted| / approx_standard_deviation`, computed over the output file) of the prediction `q(2q−3)/(q−1)²`, `q/(q²−1)` or `q/(q−1)`.
- The 3 cells with `(d/q) = 0` (`d=−8,q=2`; `d=−7,q=7`; `d=−11,q=11`) give 2, 1.1 and 1.275, all `> 1`, and the prediction
  is `q/(q−1)`: 2, 1.167 and 1.1.
- `j=0` and `j=1728` were left **out** of table B: `j` does not determine the curve (4 and 6 twins), and `rho` changes with the twin.

## 3. Hypothesis, evidence and what it does not do

- **Hypothesis (from the argument, not proved):** Frobenius equidistributes in `(O_K/q)^*`. It delivers the triple above.
- **Evidence:** table B, 25 cells.
- **What stays open:** if `q | d`, the lab's statement (`rho > 1 ⇔ (d/q) = +1`) is contradicted by the measurement
  (`rho = 2 > 1` with `(d/q) = 0`, at `d = −8, q = 2`), unless the lab restricts to `q ∤ d`. The legacy text that
  formulates the Law was not reread in this turn; it is **not known** whether it already excludes `q | d`.
- It is **not** a proof, not progress, and precedence was not checked.

## 4. How to reproduce

```bash
node research/labs/curvas-elipticas-schoof/experimentos/ponte-isogenias.js 600 --json
node research/labs/curvas-elipticas-schoof/experimentos/ressonancia-prevista-por-anel.js 3000
```
