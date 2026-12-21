---
id: LAB-RAMSEY-ISOMORFISMO-5V
tipo_documento: investigacao.lab
estado_documental: ativo
autoria: Guilherme Farias Lima
estado_lab: suspensa
origem_legada: legacy/labs_archive/ramsey_isomorfismo_5v/
origem: migracao do conceito de lab, a partir de obsidian/labs_archive
criado_em: 2026-08-12
atualizado_em: 2026-08-14
---

# LAB-RAMSEY-ISOMORFISMO-5V — ramsey_isomorfismo_5v

*(English translation of `research/labs/ramsey-isomorfismo-5v/lab.md`. The Portuguese original is the record and the one the tools read; front matter, ids, lab names, task and opportunity ids, claim ids and file names are unchanged. Decimal commas of the original are written as points.)*

## Object

Formulated by the director (agente-1) on 2026-08-14, from `obsidian/labs_archive/ramsey_isomorfismo_5v/README.md` and `validacao_e_proximos_passos.md`, frozen in the bundle of `T-034`:

The **completeness radius of the local edge descriptor** `Local(e) = (c, d_1, d_2, n_11, n_00)` and of the FWL algorithm built on it — is there a finite pair `(M, T)` such that `FWL(M,T)` is a **complete** isomorphism invariant for all `N`, or is there a minimal `N` at which any fixed `(M,T)` collides?

Measured in the legacy: `Local(e)` is a complete invariant up to `M = 8` (12.346 graphs, zero collisions) and **breaks** at `M = 9` (1.337 collisions, 0.48%); `FWL(M=8, T=3)` resolves the 274.668 graphs of `N=9` with **zero** collisions, and separates Rook `L_2(4)` from Shrikhande, which 1-WL does not separate. Measured cost `O(N.d)`, linear up to `N=5.000`.

## What this lab is NOT

- It is not the maximum clique in Paley graphs — the object of `LAB-RAMSEY-PALEY-CLIQUE`;
- It is not the clique deficit in the arithmetic disjunction graph — the object of `LAB-INEVITABILIDADE-ESTRUTURAL-PRIMOS-RAMSEY`;
- It is not the computation of Ramsey numbers `R(k,k)`;
- It is not ordered generation nor factorization by degree sequences: they are instruments already closed (34 graphs in 34 iterations, zero backtracking), not the object.

**To check before any promotion:** the legacy's label "Rigor R3" does not come with a precedence sweep. The `k`-WL hierarchy and the expressiveness of networks on graphs are extensive literature, and §17/`LT-008` apply here with force: the absence of a precedent does not prove originality, and the internal precedence (`REGISTRY.md`) also counts.

## Inheritance

Legacy lab at `legacy/labs_archive/ramsey_isomorfismo_5v/`. The content remains there and was not migrated; what migrates here is the ENTITY, so that the flow knows this research exists and is open.

## Closing criterion

Formulated by the director (agente-1) on 2026-08-14. It closes as `refutada` — and this is the **cheapest and most informative** outcome — if the **minimal counterexample** appears: a non-isomorphic pair with the same `FWL(M=8,T=3)` at `N >= 10`; the search must start exactly where the descriptor already broke (`M=9`, theta families and long paths, and SRGs of the same parametrization). It closes as `resolvida` if there is a proof of completeness, or a proved bound of `T` as a function of `N`. It closes as `abandonada` if the cost of enumerating `N = 10` makes the test infeasible and no analytic route replaces it.

## Discarded techniques

<!-- Append-only. Each line: technique, why it failed, and where the evidence is.
     It exists to prevent an agent from repeating an attempt already marked as a failure —
     data is recomputed, a failed attempt is repeated. -->

- Treating `Local(e)` (radius 1) as a complete invariant beyond `M = 8`: **measured break** at `M = 9` — 1.337 collisions in 274.668 graphs (0.48%), caused by long-range symmetries (theta graphs, long paths) that exceed the descriptor's radius. Increasing `M` without increasing `T` does not fix the class of the defect.
- Treating `FWL(M=8,T=3)` of `research/tarefas/T-144/outbox/codigo/fractal_wl_m8.py` (C-089) as an isomorphism test (2026-11-08, in chat, at Guilherme's request; outside the three-actor rite). Source: `py -3.11 -I research/labs/ramsey-isomorfismo-5v/experimentos/testar-fwl.py research/tarefas/T-144/outbox/codigo`, seed 20261108 [relato: fixed in `random.Random(...)` inside `testar-fwl.py`]. Two measured defects:
  1. **It is not an invariant** — the 8-vertex egonet breaks ties between neighbors of the same degree by the vertex index, so renaming the vertices changes the signature. Count of random graphs `G(n,1/2)` (200 per `n`) whose signature changed with ONE random renaming: `n=8: 0`, `n=9: 98`, `n=10: 141`, `n=12: 179`, `n=16: 185`, `n=20: 199`. Shrikhande: changed in 100 of 100 renamings. So the separation Rook `L_2(4)` × Shrikhande of the legacy is an artifact of the labeling, not of the method.
  2. **It is not complete** — CFI (Cai–Fürer–Immerman) pairs over `K_{3,3}`, prism (60 vertices) and Petersen (100 vertices): the pair receives the SAME signature, and it did not change in 50 renamings of each side (1 signature per graph, 1 in common). The non-isomorphism of the pairs is the CFI theorem, not rechecked here by an exact algorithm (no `networkx` in the environment).
  It is polynomial: measured time `n=200: 0.067 s`, `n=400: 0.405 s` (×6 on doubling `n`, between `n²` and `n³` with an adjacency matrix; not `O(N·d)`). But a polynomial test that errs in both directions does not solve isomorphism. The `refutada` closing criterion of this lab asks for a pair at `N >= 10` with the same `FWL(M=8,T=3)`: CFI(`K_{3,3}`) is one, with `N = 60`.

## Correction of FWL in two layers (2026-11-09)

At Guilherme's request in chat, outside the three-actor rite; a draft, it promotes nothing. Source: `py -3.11 -I research/labs/ramsey-isomorfismo-5v/experimentos/fwl-exato.py` (seed fixed in the script).

- **Layer 1 — invariant FWL (polynomial):** initial label = descriptors `Local(e)` over the **whole** closed ball `N[v]`, center marked; then 1-WL until it stabilizes. Renaming does not change the answer: 0 errors in 100 pairs per `n ∈ {9,12,16,20,30}` and in 50 renamings of Rook and of Shrikhande. It now really separates Rook × Shrikhande (neighborhood `2K_3` × `C_6`). It remains **incomplete**: it says "may be equal" in the four CFI pairs tested (`K_{3,3}`, prism, Petersen, cube).
- **Layer 2 — exact search (individualization-refinement with backtracking):** 0 disagreements against brute force in 300 pairs with `n = 7` (164 isomorphic); it separates the four CFI pairs and finds the isomorphism of each renamed `G0`. That also checks by algorithm the non-isomorphism of the CFI pairs that was left open in the previous entry.
- **Cost of layer 2:** search nodes for non-isomorphic CFI pairs over the prism `C_k × K_2`: `n=60: 397`, `80: 3057`, `100: 2581`, `120: 6169`, `140: 21533`, `160: 32801` (160 vertices: 140.70 s). Six points do not decide between polynomial and exponential, and the search does not prune by automorphisms. [hipotese] the worst case is exponential — the literature of individualization-refinement has exponential lower bounds (Neuen–Schweitzer, NOT READ).

In summary: the two layers together always get it right, but are not guaranteed polynomial. Polynomial **and** always right is the problem of graph isomorphism in P, open (the best known is quasi-polynomial, Babai 2016, cited in this lab's preprint, NOT READ here).

## Data to check

<!-- To check: the inventory of the legacy lab has not yet been verified in this layer. -->
