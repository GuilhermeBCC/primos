---
id: research.labs.clique-maximo-espacos.estado-do-lab-2026-11-30
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-30
atualizado_em: 2026-11-30
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# State of maximum clique on 2026-11-30: what all the conversations found

*(English translation of `research/labs/clique-maximo-espacos/estado-do-lab-2026-11-30.md`. The Portuguese original is the record. Ids, commands, paths, tags (`[juizo]`, `[LIDO]`, `[NÃO LIDO]`), names of conversations and numbers are unchanged; decimal commas are written as points. The names of the user's chat conversations are kept in Portuguese since they are titles of external records.)*

**Intellectual author:** Guilherme Farias Lima. His request in chat (2026-11-30): *"Integrate the recent studies on the
maximum clique problem. We have several conversations approaching the subject from different perspectives. I need you to
make the consolidation of the main discoveries and of what we can learn from all this."* The agent (architect, in chat) read the
lab notes and the conversations listed in §1 and put them together here.

**State:** exploratory. This page **brings no new result** and did not go through `revisor-critico` nor
`revisor-integrador` (`AGENTS.md` §2.5). Each number points to the note of origin, and there are the script and the command.
The lessons of §7 are `[juizo]`.

**Continues:** [[research/labs/clique-maximo-espacos/estado-do-lab-2026-11-10.md]] (up to 11-10) and
[[research/labs/clique-maximo-espacos/estado-do-lab-2026-11-24.md]] (`claims-certas` §26–§80). What came
after enters here (§81–§88, notes from 11-28 to 11-30, items 21–31 of the edge note) and the conversations that stayed outside the lab.

## 0. In one sentence `[juizo]`

All the perspectives (bits, primes, polynomials, Pascal line, indices, ladder, walker, pieces) reached the same
wall: **where the graph has shape, there is a large gain; in the random graph without shape, of medium to high density, all
routes stay exponential**, and the published engineering (CliSAT, structions of Krpan–Povh) is ahead of the lab in that
region.

## 1. The conversations and where each left its result

| perspective | conversations | where it is |
|---|---|---|
| the goal and the theoretical frontier | "Avanços matemáticos OpenAI", "Hipótese de Riemann" | `research/objetivos/OBJETIVOS.md`, Objective 7 and Notes 2–3 |
| primes, bits, tape and layers | "torre clique", "Solução de clique máximo em grafos", "fita de bits", "4-cliques adjacencia", "K4 e lista de cliques" | `relatorio-2026-10-29`, `camada-de-bits`, `peneira-indice`, `quatro-cliques`, `algoritmo-em-construcao` |
| density, worst case and rules | "Cliques máximos e densidade em grafos", "Zona cinzenta" | `claims-certas` §1–§25, `regras-de-exclusao`, `zona-intermediaria` |
| edge removal and isomorphism | "Cliques em grafo por ordem de remoção", "Remoção de aresta com isomorfia", "Algoritmo de isomorfismo de grafos" | `remocao-ordem`, `remocao-de-aresta`, `fita-pascal-remocao` |
| graphs are polynomials (number per edge, walker, mixed) | "grafos são polinomios" 1, 2 and 3 | `aresta-pascal-vizinhanca` §1–§5z18, `polinomio-de-cliques-consolidado`, `forma-das-ausentes/` |
| ladder, descent and literature | the same, plus the rounds of `claims-certas` | `claims-certas` §26–§88, `literatura-krpan-povh`, `roteiro-2026-11-23` |
| Pascal line of the edge | "Linha de Pascal em grafo 7v" | `pascal-porcentagem-2026-11-28` §1–§17 |
| index of the clique by the edges | (same block of 11-28 to 11-30) | `indice-por-arestas-2026-11-28` §1–§10 |
| split by the non-edge | "Bron–Kerbosch" (outside the repository, session temporary folder) | only in the conversation; summary in §3 below |

## 2. The goal and what the theory says

- **Objective 7** (Guilherme's text): a polynomial algorithm for maximum clique. Note 2 records that this is
  equivalent to P = NP, because the clique decision is NP-complete (Karp 1972, `[NÃO LIDO — de memória]`).
- **The best that external sources declare** is subexponential, not polynomial: 2^{o(n)} conditional on the refutation of ETH
  (OpenAI, Note 2) and O(2^{δn}) for every δ > 0 by Corollary 7 of Anthropic's paper (Note 3, `[LIDO]`), which the paper
  itself attributes to earlier work. **Neither source was verified by the project.**
- Practical consequence: measuring "steps in the worst case" is the right criterion, but no result measured on chosen
  graphs can, alone, speak about P vs NP.

## 3. What is proved (holds for every graph)

| result | where | precedence |
|---|---|---|
| **Identity of the edge:** C(G) − C(G − uv) = x²·C(G[N(u) ∩ N(v)]) | `aresta-pascal-vizinhanca` §1 | Hoede & Li 1994, Cor. 3.6 `[LIDO]` |
| C(G) = I(complement of G): a clique in G = independent in the absent edges | `forma-das-ausentes` §1 | Hoede & Li 1994 `[LIDO]` |
| The Pascal order exists **if and only if** G is chordal | `aresta-pascal-vizinhanca` §5l, §5z6 | corollary of Rose, Tarjan & Lueker 1976 |
| Cuts: pieces of G → ω is the maximum; pieces of the complement (join) → ω is the sum; for every partition, ω ≤ Σ ω(P_i) | `claims-certas` P12, §8 | known |
| **Factorization of the number of the edge:** if the complement of G[W] has components W_i, C(G[W]) = Π C(G[W_i]) | `claims-certas` §83 | — |
| Inclusion-exclusion on the distant non-edges (R4) gives the exact Pascal line of each edge, and the "hot edges" (L_e[ω−2] > 0) give exactly the maximum cliques | `pascal-porcentagem` Prop. 2 and 3 | standard computations `[NÃO LIDO]` |
| Without K4, the cost of the whole line (F22) minus that of the LIST is **T + comP − n** | `pascal-porcentagem` §17d | — |
| The index of the clique comes only from the edge list, with the position d↓(v) of each vertex; **no fixed sum per edge** gives the dense index (k ≥ 3, n − k ≥ 3) | `indice-por-arestas` §2, §4 | probable in Knuth TAOCP 7.2.1.3 `[NÃO LIDO]` |
| Splitting by the non-edge (S − u, S − v) finds ω; pure it costs up to 2ⁿ − 1, with memory and pruning it stays near 3^(n/3) (Moon–Moser) | conversation "Bron–Kerbosch" | it is the idea of Bron–Kerbosch |

## 4. What was measured after 11-24

**Ladder, struction and literature (`claims-certas` §81–§82).**
- Krpan–Povh's struction certifies ω alone in 43 of the 70 graphs, including `Z:11:10:5` (5734582 queries against
  127719858276 descending) and `Z:12:16:5` (ω = 24), M219.
- "Struction, otherwise the descent" has a worst case of 9457280031 in the 70: **0.0740** of the frozen worst case (M220).
- The reimplemented literature (STD, SEL+X) with struction in front stays more than 13 times above; without struction, it ties
  stays at least 1.018 times above the descent alone, because it hits the limit of 1.3e11 (M223–M225 and the reviewer's note). The piece that brought down the worst case **is external**.

**Stage 4: does the number of the edge see the join? (§83–§88).**
- Exact factorization saves a lot in joins of small pieces and almost nothing in those of large random pieces (M231).
- ω by pieces: worst case 504637350 in the 70, 0.0534 of that of struction + descent (§86).
- **An adversary breaks the gain:** removing the same 20 edges, but with a common neighbor in the complement, takes the worst case to
  more than 2e10 in 4 of 12 graphs (M244). Of the "losses" against SEL+X, 4 of 6 were only the order of the labels (note of §87).
- Accepting up to c common neighbors in the cut: c = 2 sees the join with an adversary in the pieces of 40 and 50, but c ≥ 1 explodes in the
  pieces G(30; 0.7). **No c serves all the families** (M249–M251).
- A caveat that remains open: all those tests are of ω(V), with W = V, and not of the number of an edge.

**Walker and mixed against published engineering (`aresta-pascal-vizinhanca` §5z15–§5z18).**
- On DIMACS, the mixed one does not compete with CliSAT nor with open-mcs (§5z15).
- Over a strong base (MCS and infra-chromatic bound), the mixed one loses in cost in 12 of 14 graphs, and the best base still
  takes from 5.1 to 944.8 times the time of CliSAT (§5z16).
- The gain that seemed the walker's on san200_0.7_1 comes from **local twins**; pruning by the sibling (IRM1) catches that without
  the walker, but on 13 new graphs it ties (mean 1.006). **The walker line was closed** (§5z18).

**Pascal line of the edge (`pascal-porcentagem`).**
- The original percentage rule (R1) errs the total of cliques by 11–14% with n = 7 and 30–47% with n = 10; the corrections
  R2 and R3 lower that; R4 is exact, but has up to 2^{C(m,2)} terms per edge (§4b, §5).
- The whole line (F19–F22) is cheaper than the LIST only when there are few triangles (T + comP < n); with p = 0.3 and
  n ≥ 15 it loses, because it pays each triangle in 3 edges and the LIST in 2 (§17).

**Index of the clique by the edges (`indice-por-arestas` §10).**
- Replacing the index with random garbage gives the **same** ω, the same steps and the same queries in 1000 of 1000 graphs.
  The index names the clique; it decides nothing in the search.
- What lowered cost was the color bound and the **order of the vertices**: in san200_0.9_1 the order alone takes MCQ from 122255150
  to 419150 queries.

**Fold + index + pruning (`peneira-indice`, 11-28).** It works and the pruning cuts a lot (maximum from 37945295 to 8532 steps
at n = 26), but it loses to BK with pivot and colors (2347), and reading the bit chain costs up to 2ⁿ words.

## 5. What fell (do not repeat), summing the three consolidations

- Prime-mod, 2ⁿ-bit sieve, meet in the middle for ω, ETH blocks at a fixed cut (`lab.md`, "Discarded techniques").
- The 25 rules X1–X25 of [[research/labs/clique-maximo-espacos/regras-de-exclusao.md]].
- Numbers from walks or spectrum alone: Shrikhande and the 4×4 tower have the same ones and different ω (C-112).
- Nodes and clock as the ruler; `MATA`; a race of two orders as a cure (state of 11-24 §5).
- **New since 11-24:**
  - the index of the clique (any form) as a search accelerator; the memo by index has 0 hits by construction;
  - the bit chain as a path to ω (it serves as a map, not a shortcut);
  - R1–R3 to find ω (they leave broken values);
  - IRM1 and the walker as a general gain (they only serve the san graphs);
  - a fixed cut of c common neighbors for all the families.

## 6. The best tool today

For exact ω, on the query ruler and on the lab's 70 graphs: **Krpan–Povh's struction, then the frozen descent of
§75** (M220). For graphs with shape: the chain of `forma-das-ausentes` §3 (split G, split the complement, peel,
eliminate with small width). For DIMACS and general graphs: the published solvers (CliSAT) are far ahead.

## 7. What we can learn `[juizo]`

1. **Rewriting the graph does not change the cost.** Primes, bits, indices, polynomials and Pascal lines keep the same
   information under another name. The index with garbage in its place gives the same cost (1000/1000). There is only a gain when the information
   enters a **decision**: a bound, an order of visit or a pruning.
2. **The number per edge is exact, but returns the same problem.** It keeps the polynomial of the common neighborhood, so
   reading it is solving clique on a smaller graph (§5n of the edge note). The exact version (R4) is exponential inclusion-exclusion;
   the approximate ones err precisely at the top, where ω is.
3. **The difficulty has a known shape.** Where there is partition, join, chordality or small width of the absent edges, the
   problem drops a lot. The wall is always the same: a random graph without shape, medium to high density. The useful question is
   "what structure does a method see", not "which encoding is cleverer".
4. **A worst case measured on a chosen set is not the worst case.** Changing the seed found graphs 6.228 times worse
   (M204); rearranging the same 20 edges dismantled the gain by pieces (M244); pruning by the sibling only served the san graphs. Each
   fine adjustment runs the risk of being overfitting to the test set.
5. **The ruler decides the result.** Nodes and clock came to flip the sign of comparisons (M192). The order of the labels,
   alone, explains several "wins" and "losses" (M247; MCQ 122M → 419k). Always compare in the same order and in
   edge queries.
6. **Much of what seemed new already existed.** The identity of the edge (Hoede & Li, 1994), chordal ⇔ Pascal (Rose–Tarjan–
   Lueker, 1976), the ladder that descends from the ceiling (Krpan–Povh, 2026), splitting by the non-edge (Bron–Kerbosch). Raising
   precedence **before** building saves weeks.
7. **Published engineering is far ahead.** Competing in constant against CliSAT is not where the lab contributes. What
   the lab has of its own is the worst-case ruler by queries and the question about structure seen by the number per edge.
8. **Adversarial review paid off.** It caught cells of different graphs being compared (§88), a "gain outside san" that did not
   exist (§5z18), the order of labels disguised as a loss (§87) and the index that decided nothing (§10 of the index).
9. **On the goal:** a polynomial algorithm would be P = NP. What this work shows is a map of where each method
   wins and why, and that has value even without reaching the polynomial.

## 8. What is open

1. ~~**Stage 4 with the number of one edge** (W = N(u) ∩ N(v)), and not W = V.~~ Done the same day, in §89 of
   `claims-certas`: the edge sees the join almost as W = V, and finding ω by the edges costs more than by W = V in 65 of 65
   comparable. The gain lives in the cut criterion (item 2), not in the scale.
2. ~~**A cut criterion that depends on the graph**, for example by the fraction of absences with up to c common neighbors
   (M251, reviewer's note).~~ Done the same day, in §90 of `claims-certas`: choosing c by the bits of §84 errs on the
   pieces G(30,0.7); with a cap on branches, it finishes on the 70 and on 17 of the 18, equal to the best fixed c in 68 of 70 and 16 of 17.
   The cap was tuned on the same graphs. Out of sample (§91, 2026-12-01, 48 new graphs in which the best c is 1 or 2
   in 42), v2 finishes on the 48. The error comes from the Moon–Moser bound in the estimate of branches, not from the pruning. Corrected by §92
   (`c92/r91.txt`): the death of c = 1 on the triangles of 5 G(30,0.7) was from the pivot of the Bron–Kerbosch of maximals (OP-1046),
   and with it v2 stays at the best fixed c in 44, with a largest loss of 1239.3356 and a worst case above the oracle. In §92 the
   premise of the new brake (OP-1045) fell. v3, which keeps the cap 30 and only counts exactly, finishes on all 46 (of the 48
   new graphs) in which some fixed c finishes, stays at the best fixed c in 44 and never costs more than v2; the death
   criterion of OP-1045 is ambiguous on one graph (M277). What remains: the bits err (maximum loss 30.0302), and the cap 30 is loose in
   time (in M275, 2^28.21 branches took 1825717 ms with 231252 queries).
   In §93 (2026-12-02, 24 new graphs chosen where the cap bites), the cap proved necessary on this set: without it the rule (largest bits)
   picks another c in 11 and, in 4, a c with 2^30.6 to 2^35.7 counted branches that does not finish even with 2700 s, where v3
   finishes (M281). v4 (recount up to 2^22 the component that stopped at 2^20) fixes two graphs of §90, but changed
   no choice in the 24, and its estimate took from 158513 to 247855 ms in the sample; v3 stays ([juizo], debatable:
   v4 did not lose on any). The data put the necessary cap between 27.28 and 30.6, only as to finishing.
3. **Struction + descent against the adversary** of §87: not measured.
4. The number of `Z:12:16:5` in the descent (M215).
5. **Change the network, not only join states** (state of 11-10 §8.1): the only door that the rank of the fixed cut left.
6. Second-order correction (Bonferroni) for R3 (`pascal-porcentagem` §6), and a method that counts several triangles
   per step in the sparse case (§17f).
7. Pending precedence readings: Knuth TAOCP 7.2.1.3 (index), Sariyüce et al. ("superseded" criterion of `lab.md`),
   the authors' code for SEL+X (X14).

**Suggested focus `[juizo]`:** stop the engineering adjustments and choose between (a) item 1, which is the lab's own question, and (b) characterizing families of graphs in which the number per edge gives ω in polynomial time, which is what the
proved results of §3 already point to (chordal, joins, small width of the absent edges).
