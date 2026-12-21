---
id: research.labs.clique-maximo-espacos.fronteira
tipo_documento: sintese.nota_tecnica
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-12-02
atualizado_em: 2026-12-09
---

# Frontier of the clique lab: what the state of the art has, and which number this lab tries to move

*(English translation of `research/labs/clique-maximo-espacos/fronteira.md`. The Portuguese original is the record. Front matter, ids, wikilinks, paths, commands, reading markers (`[LIDO — ...]`, `[relato: ...]`, `[hipótese]`, `[juízo]`, `[NÃO LIDO]`) and numbers are unchanged; decimal commas are written as points.)*

File required by `AGENTS.md` §2.13 (`DEC-015`, 2026-12-02). This is a living lab, so the frontier is written in the
first session after the rule. Guilherme's request in chat, 2026-12-02: "Sim, escrever aqui" ("Yes, write it here").

**Read this before `lab.md`.** What does not move a number on this page is **instrument**, not progress (§2.13).

## 1. The best published result

**Exact algorithm in practice.**
- The 2024–2026 survey ([arXiv:2403.09742](https://arxiv.org/abs/2403.09742) v2, §2.3.1 and Table 1) says that 77 of the 80
  DIMACS instances have ω proved.
  - It presents CliSAT (San Segundo et al.) as the exact solver that surpasses the earlier ones on DIMACS (§3.1.2).
  - `[LIDO — §2.3.1, Tabela 1 e §3.1.2, por subagente de leitura; o resto do artigo não foi lido]`.
- In the lab, CliSAT came out from 5.1 to 944.8 times ahead of the mixed method
  (`estado-do-lab-2026-11-30.md` l. 95, §5z16 of `aresta-pascal-vizinhanca-2026-11-08.md`).

**The three open instances.** They are the rows of Table 1 that have "≥" instead of the mark of proved optimum.
- The floor comes from the survey, with the same marker above.
- The certified ceiling comes from Krpan & Povh, [arXiv:2607.11726](https://arxiv.org/abs/2607.11726) §9.2.
  `[LIDO — texto completo]` in [[research/labs/clique-maximo-espacos/literatura-krpan-povh-2026-11-24.md]].

| instance | n | edges | published floor | published ceiling | earlier ceiling | gap ceiling − floor | K–P ceiling clock |
|---|---|---|---|---|---|---|---|
| C500.9 | 500 | 112332 | 57 | 73 | 83 | 16 | 4d 9h |
| C1000.9 | 1000 | 450079 | 68 | 115 | 122 | 47 | 4d 14h |
| C2000.9 | 2000 | 1799532 | 80 | 168 | 177 | 88 | 17d 18h |

- The density and gap columns came from `node -e` in this session. The density gave 0.9005, 0.9011 and 0.9002.
- What Krpan & Povh did, per the lab's reading note (l. 73–78):
  - **only C500.9 used core and truss.** C1000.9 and C2000.9 used **only the vertex core**, because the truss "was too
    expensive";
  - the local ceiling is Lovász's theta;
  - they tried 72 on C500.9 and stopped after three days.
- An extended search on 2026-12-02 did not find a lower published ceiling after 2026-07-13 `[NÃO LIDO — só resultados de
  busca]`. The floor (57, 68, 80) may have improved and was not checked in a newer source.

**Theoretical worst case.**
- The best published exact time for maximum independent set (the clique of the complement) is 1.1996^n · n^O(1), by
  Xiao & Nagamochi, *Information and Computation* 2017 `[NÃO LIDO — só resultados de busca]`.
- A polynomial algorithm would be P = NP (`estado-do-lab-2026-11-30.md` §2).

## 2. The open problem, as the source states it

Table 1 of the survey says: "optimal values are marked with '∗'". C500.9, C1000.9 and C2000.9 appear without the mark,
with ω ≥ 57, ≥ 68 and ≥ 80. **The value of ω of these three is unknown.** Any certified ceiling lower than that of
Krpan & Povh, or any clique larger than the floor, changes the state of the art.

## 3. The target delta

**Main target: certify ω(C1000.9) ≤ 114**, one below the published ceiling.

**Why this one, and not the others** `[juízo]`:
- On C1000.9 the published ceiling **did not use the edge level**: the truss was left out for cost.
- The edge level is this lab's own line. Since 2026-11-08, Guilherme's question is "the edge carries its
  clique": the number per edge, the common neighborhood, the peeling by edge.
- It is the only point at which what the lab studied touches a published number that is still open.

**Secondary targets:** C500.9 ≤ 72, where Krpan & Povh gave up after three days, and C2000.9 ≤ 167.

**The certificate** `[hipótese]`:
- The form of the lab's `theta-lovasz.js` is already self-certifying. Any symmetric matrix M with M_ii = 1 and M_ij = 1 on the
  edges gives λ_max(M) ≥ ϑ ≥ ω, so an error in the optimization only weakens the ceiling, never invalidates it.
- The certificate of "ω(W) ≤ k" is M itself, with the proof that (k + 1)·I − M is positive definite. That proof is
  a Cholesky factorization with controlled-error arithmetic.
- A third party checks this without running the optimization.

**Scale.** Mean values, from the `node -e` computation of this session (common neighborhood estimated by p²·(n − 2)):
- vertex of C1000.9: 900.2 neighbors;
- edge of C1000.9: 810.3 in the common neighborhood, and there are 450079 edges.

The current `theta-lovasz.js` uses dense Jacobi and subgradient. It was made for graphs of tens of vertices and does not reach
that scale.

## 4. Delta deadline

| milestone | by | what must exist | if it does not exist |
|---|---|---|---|
| 1. instrument | 2026-12-16 | certified theta ceiling (M + Cholesky) on a neighborhood of about 810 vertices of density 0.9, in measured time, with ceiling ≤ dsatur and ≥ known ω on controls | the line switches to C500.9 (common neighborhood of about 404 vertices) or closes |
| 2. delta | 2027-01-31 | ω(C1000.9) ≤ 114 certified, or C500.9 ≤ 72 | the line closes with what it measured, and the frontier records how far the ceiling descended |

**State on 2026-12-03:** milestone 1 was met, according to
[[research/labs/clique-maximo-espacos/theta-escala-2026-12-03.md]].
- On the median edge (810 vertices in the common neighborhood), the certified ceiling was 111, so every clique that contains that
  edge has at most 113, below the 114 that the target requires. On the vertex, the ceiling was 118.
- The largest common neighborhood (859) gives 117 in a single pass, and needs iterated peeling.
- The obstacle of milestone 2 is cost: from 150 to 411 s per edge, or from 781 to 2141 days per pass in one process.

**State on 2026-12-05: milestone 2 has a computational result under test**, according to
[[research/labs/clique-maximo-espacos/arvore-c1000-2026-12-03.md]] §4.
- **The result.** ω(C1000.9) ≤ 114 came out certified, node by node, by a "first vertex" tree of 75314 nodes:
  - 48438 nodes by theta with Cholesky;
  - 16137 by dsatur;
  - 10651 for free, by size;
  - 88 branched.
- **The cost.** 33.9 h of clock on 11 workers, against the 781 to 2141 days per pass of peeling by edge.
- **The checks.**
  - The structural one, independent of the driver, gave 0 errors.
  - The re-execution of 41 theta certificates regenerated all 41.
- **What is still missing.** This is **not yet progress** by §2.13: the bar of `AGENTS.md` §2.5 is missing, with the
  critic's opinion and the integrator's conformity. The rounding margin of the Cholesky remains `[hipótese]`.
- **If it passes,** the ceiling of C1000.9 descends from 115 to 114, and milestone 2 is met before the deadline of 2027-01-31.

**State on 2026-12-07: milestone 2 passed the bar as a conditional claim.**
- **The claim.** [[research/evidencias/brain/C-114/evidencia.md]] (C-114) is native, R3 and `apoiado`, and asserts
  ω(C1000.9) ≤ 114 **conditional on H1–H3**:
  - H1: the backward-error theorem of Cholesky, with a primary source not read (OP-1066);
  - H2: the label `theta` implies full Cholesky;
  - H3: the file is the DIMACS graph.
- **The rite.** It went through three tasks with distinct actors, all `concluida`:
  - T-320: independent verification, RC-T-320 `menor`;
  - T-321: search for a published ceiling ≤ 114, zero on the list, RC-T-321 `menor`;
  - T-322: draft of the claim, RC-T-322 `menor`.
  Details in the report, §5.
- **Reading by §2.13.** The published ceiling of C1000.9 is 115, and this lab has ω ≤ 114 on the canonical surface, conditional
  on the theorem. Milestone 2 is met in that form, before the deadline of 2027-01-31.
  - For the unconditional form, the primary source of the theorem must be read, without the hypothesis of a positive definite matrix
    (OP-1066).
  - Originality and publication are Guilherme's (`AGENTS.md` §2.12).

**State on 2026-12-09: H1 left C-114.**
- **What changed.** The condition H1 (backward-error theorem of Cholesky, primary source not read) was replaced by
  a proof of our own from the IEEE model and from ECMA-262,
  [[research/labs/clique-maximo-espacos/cholesky-ieee-sem-higham-2026-12-07.md]], plus the environment hypothesis (E):
  Node complies with the standard. C-114 remains R3, `apoiado` and conditional, now on H1-a (the Proposition), H1-b (E), H2 and H3.
- **The rite.** T-324 checked the proof (RC-T-324 `maior`, non-blocking; OP-1066 `sem_desfecho`, because Higham remains
  unread). T-325 re-executed 44 real nodes drawn with seed 325 (44 of 44 `true`) and wrote the amendment; it was
  returned once (RC-T-325, three `maior`, resolved) and accepted after RC-T-325-r2 `menor`. The integrator
  applied the amendment and closed OP-1076.
- **What remains conditional.** (E) was checked only in today's environment, because the run did not record Node nor CPU;
  the code epoch of the first lines of the TSV remains unmeasured; 109 of 48438 theta nodes were re-executed.

Milestone 1 needs the C1000.9 file of the DIMACS collection. It was downloaded on 2026-12-02 with Guilherme's authorization,
to `dados/C1000.9.clq`, and checked against the 1000 vertices and the 450079 edges published:
[[research/labs/clique-maximo-espacos/dados/C1000.9.clq.meta.md]]. Before that it was not in the repository: a search
for `C1000.9*`, `C500.9*`, `C2000.9*` and `*.clq` at the root, outside `node_modules`, found no file.

## 5. What of the lab counts, and what is instrument

- **Instrument:**
  - the ruler of edge queries in the worst case;
  - the number per edge (positional, factored, with exceptions);
  - the ladder and the peeling;
  - the recurrent barrier of [[research/labs/clique-maximo-espacos/barreira-recorrente-2026-12-02.md]];
  - the map of where each method wins;
  - the line of k-clique counting by inclusion-exclusion (2026-11-30 to 2026-12-02, recorded here on 2026-12-03 at
    Guilherme's request, "Sim, registre" — "Yes, record it"). The notes are:
    - [[research/labs/clique-maximo-espacos/quadrados-vs-grafos-2026-11-30.md]],
      [[research/labs/clique-maximo-espacos/cromatico-whitney-2026-11-30.md]],
      [[research/labs/clique-maximo-espacos/matriz-arvore-2026-11-30.md]] and
      [[research/labs/clique-maximo-espacos/aglomerados-log-2026-11-30.md]];
    - [[research/labs/clique-maximo-espacos/contador-aglomerados-2026-12-01.md]] and
      [[research/labs/clique-maximo-espacos/contador-aglomerados-escala-2026-12-01.md]];
    - [[research/labs/clique-maximo-espacos/omega-contagem-vs-mis-2026-12-02.md]].

    The results: the counter of a_K by clusters came out right on 55/55 graphs, up to n = 2560 and K = 6; the sieve
    by formula too, from 3 to 5 times slower. "Counting until zero" does not reach ω: it stopped at K ≤ 7 on the 25 graphs
    of `omega-contagem-vs-mis`. None of this touches the delta of §3. The line ran without a frontier of its own and was not
    compared with published k-clique counters `[relato: de memória, NÃO LIDO]`. If it returns, it opens with
    a frontier of its own and an external search before the first experiment (opportunity recorded on 2026-12-03).

  All of this is useful knowledge and is not erased, but it does not move any number of §1.
- **Already known**, by lesson 6 of `estado-do-lab-2026-11-30.md`:
  - identity of the edge (Hoede & Li, 1994);
  - chordal ⇔ Pascal (Rose–Tarjan–Lueker, 1976);
  - the ladder that descends from the ceiling (Krpan & Povh, 2026);
  - splitting on the non-edge (Bron–Kerbosch).
- **Would count as progress:** only the delta of §3, or another number of §1 that the lab moves.

## 6. How to know whether this frontier failed

- 2026-12-16 arrives without milestone 1 measured and without a recorded change of target.
- A published ceiling below 115 for C1000.9 appears that this page does not cite.
- The lab opens a new experiment that does not say which number of §1 it tries to move.

## 7. New line (2026-12-10): guess + evaluation, from the floor side

Guilherme's request in chat, 2026-12-10: an algorithm that, on a random graph, gives a good guess and evaluates the guess.
The external search was done before the first experiment in
[[research/labs/clique-maximo-espacos/literatura-chute-inicial-2026-12-10.md]].

1. **Best published result.** Theory: in G(n,1/2) the best known polynomial guess is the greedy one, which finds about
   log₂ n, half of the optimum; finding (1+ε)log₂ n is Karp's open problem (1976) `[LIDO — introdução de
   arXiv:2611.28307]`. Practice: the floors of C500.9, C1000.9 and C2000.9 are 57, 68 and 80 (§1 above).
2. **Open problem.** The same as §2: ω of the three instances is unknown; a clique larger than the floor changes the state
   of the art.
3. **Target delta:** a clique of 58 in C500.9 or of 69 in C1000.9. `[hipótese]` by the first moment
   (`node research/labs/clique-maximo-espacos/experimentos/primeiro-momento-chao.js`): log₁₀ E = 1.44 and 1.62 at those
   sizes, that is, tens of cliques expected if the instance behaves like G(n,p). On C2000.9 the 81 gives
   log₁₀ E = −2.03 and is not a target [relato: saída de primeiro-momento-chao.js, 2026-12-10].
4. **Delta deadline: 2027-01-31**, the same as milestone 2. Without a new clique by then, the line closes with what it measured.
5. **Pending before the first experiment:** check whether any work after the survey arXiv:2403.09742 has already raised
   those floors.

**State on 2026-12-10.** Precedence checked: no floor above 57 and 68 found in an extended search. First
measurement in [[research/labs/clique-maximo-espacos/chute-avaliacao-2026-12-10.md]]: plateau local search reaches 68 on
C1000.9 in all 8 seeds and does not go beyond. No number on this page moved.

**State on 2026-12-10 (2).** C500.9 downloaded and measured: the same search stops at 57 (the floor) in all 8 seeds, and 6 of them
find the same clique, which admits no 1-for-1 swap. No number on this page moved.

**State on 2026-12-20.** Radius-j evaluation in [[research/labs/clique-maximo-espacos/chute-avaliacao-2026-12-20.md]]:
the three 57s of C500.9 and five of the seven 68s of C1000.9 are optimal up to swaps of 4 vertices (exact, with a cutoff of 240 s);
a clique of 58 in C500.9, if it exists, shares at most 52 vertices with each of them. No number on this page moved.

**State on 2026-12-21.** Pruning by the cliques found was measured before implementing and discarded: radius 4 excludes
less than 1% of the expected. The first-moment computation failed near a known clique (it predicted 10^4.22, the exact one gave
zero), which weakens the `[hipótese]` of target §7.3. Next reading: Marino-Kirkpatrick arXiv:2209.04824. No number
on this page moved.

**State on 2026-12-21 (2).** Reading of Marino-Kirkpatrick (Sci Rep 2023) in
[[research/labs/clique-maximo-espacos/literatura-marino-kirkpatrick-2026-12-21.md]]. The second-moment bound does not
concentrate at p = 0.9 at these n, so the `[hipótese]` of §7.3 is left **without support** (not refuted); target 58/69 remains
the number this line can move. Next experiment: SM0 → iter[SMi] of the article, from the cliques found.

**State on 2026-12-21 (3).** Complete SM2 and SM0 → iter[SM4] of Marino-Kirkpatrick in
[[research/labs/clique-maximo-espacos/sm-iter-2026-12-21.md]]: SM2 stays below local search (56 and 66); iter[SM4]
returns to 57 and 68, always near the starting clique. Three methods stop at the same floor. No number on this page moved.
