---
id: research.labs.clique-maximo-espacos.literatura-krpan-povh-2026-11-24
tipo_documento: sintese.nota_tecnica
estado_documental: rascunho
autoria: Guilherme Farias Lima
fonte_autoria: Aljaž Krpan e Janez Povh (arXiv:2607.11726v1)
fonte_url: https://arxiv.org/abs/2607.11726
fonte_data: 2026-07-13
criado_em: 2026-11-24
atualizado_em: 2026-11-24
---

# Krpan and Povh 2026: external precedence of peeling by ceiling and of the descending ladder

*(English translation of `research/labs/clique-maximo-espacos/literatura-krpan-povh-2026-11-24.md`. The Portuguese original is the record. Ids, commands, paths, tags (`[LIDO]`, `[relato]`, `[juízo]`, `[hipotese]`), digests and numbers are unchanged; decimal commas are written as points.)*

> [!aviso] **The article is not this project's.** Guilherme's request in chat (2026-11-24): *"Sim, ler Krpan-Povh"* ("Yes, read Krpan-Povh"),
> after the sweep [[research/avaliacoes/arxiv-labs-2026-11-24/varredura.md]] and `OP-996`. Read by the agent
> (architect, in chat). Reviewed by a reviewer subagent against the PDF and against the lab. Nothing passed through
> `revisor-critico` nor `revisor-integrador`.

**Depth:** [LIDO — texto completo].
- Pages 1 to 24 (§1 to §8.1): a subagent read the arXiv HTML and paraphrased.
- Pages 25 to 40 (§8.1 to the references): the agent read the PDF directly.
- The reviewer read the 40 pages as images and checked each statement. Tables 1 and 2 are too small to read
  number by number; no per-graph value is cited here.

## 0. Correction of this note on the same day

The first version said the lab did **not** have "peeling by neighborhood ceiling" as a piece of its own. **Wrong.**

- I had read only `estado-do-lab-2026-11-10.md`, which covers `claims-certas` up to §25.
- The lab's ladder is in §26 to §80, consolidated in `estado-do-lab-2026-11-24.md`, line 29: "ceiling by pieces,
  peeling, descent".
- The lab already has the article's exact cut (`claims-certas-2026-11-03.md`, l. 1269): "the vertex dies if ceiling(N) <= m-2, the
  edge if ceiling(W) <= m-3", with W the common neighborhood of the edge.
- Finding of the reviewer, checked with `sed -n` on those lines.

## 1. What the article does

- **Ceiling ω^u.** It is any function with ω(G) ≤ ω^u(G) ≤ |V|.
  - For the peeled piece to be unique, the ceiling must be **increasing**: a subgraph does not have a larger ceiling (Def. 3).
  - Lovász theta, vector coloring, degree and density are increasing.
  - DSatur "is not guaranteed to be increasing".
- **(k,ω^u)-core (Def. 9).** It removes the vertex v if the ceiling of its neighborhood is smaller than k, and repeats.
- **(k,d,ω^u)-truss (Def. 16 and 17).** An edge uv stays if it is in a clique K of d+2 vertices whose **common neighborhood**
  has ceiling ≥ k − d. With d = 0, it is the common neighborhood of uv. The authors say that larger d "may give stronger reductions"
  and costs more.
- **Correctness.** No k-clique is lost (Props. 12, 20 and 25). It holds even for a ceiling that is not increasing (Remark 13).
- **Time (Prop. 19).** The truss costs O(n + (√m + w)·m^{(d+4)/2}) when d > 0 or the ceiling is edge-sensitive.
  - With d = 0 and an insensitive ceiling, the exponent falls to 3/2.
  - There is a version with more memory.
  - The core costs O(n + w·m) (Prop. 11).
  - Here w is the cost of one ceiling computation.
- **Improvement loop (Alg. 6 and 7).**
  - It starts with k = ω^u(G) and applies truss_core with threshold k − 1.
  - If the ceiling of what is left falls below k, then ω < k: the loop lowers k and restarts from the whole graph.
  - If not, it raises d. It stops when d + 2 > k: then a real k-clique is left.
- **Remark 29.** One can directly test a k that is not known to be a ceiling; if the test passes, ω < k is certified.
- **tc+rs (Alg. 8).** It alternates truss_core with "structions", which lower ω by exactly 1.

## 2. What they measured

- **Graphs.** The article does not generate graphs. It uses 73 from the DIMACS, EVIL and Sloane collections, and gives 25 minutes to each.
  Size cutoff: fewer than 45000 edges `[relato: PDF pág. 29]`. The collection includes C125.9, C250.9, p_hat, brock and san.
- **"sdp".** It is a hybrid ceiling: Lovász theta if the density exceeds 0.5, vector coloring if not (p. 28).
- **Fig. 1.** Mean gap above the optimum:
  - DSatur with tc stays near 10% on the small ones and 20 to 25% on the medium ones;
  - with the trivial ceiling, tc+rs brings the gap down in the first minute on the small ones, but on the medium ones it still stays near 130% at
    25 minutes.
- **Fig. 3.** Compares DSatur with tc+rs against the direct computation of sdp:
  - below density 0.7, DSatur with tc+rs gets there faster on all graphs;
  - from 0.8 up, it wins only in 14 of 44 `[relato: PDF pág. 33, contado pelo revisor no mapa de calor]`;
  - the authors say the reduction "is less effective on very dense graphs".
- **§9.2: new certified ceilings.** C500.9 went from 83 to 73, C1000.9 from 122 to 115 and C2000.9 from 177 to 168.
  - Only C500.9 used core and truss with d = 0. The other two used **only the core**, because the truss "was too expensive".
  - The neighborhood ceiling was Lovász theta.
  - On C2000.9 they directly tested k = 169 (Remark 29), chosen by trial.
  - It took 4d 9h, 4d 14h and 17d 18h of clock, on nodes of 24 to 192 threads.
  - They tried 72 on C500.9 and stopped after three days.
- **Code.** It is public, on GitHub `Rudolfovoorg/Improving_Upper_Bounds_of_MCP_using_Reduction_Rules` and on Zenodo
  10.5281/zenodo.21336337 `[relato: PDF pág. 38]`. It was not downloaded here.

## 3. What this says to the lab `[juízo]`

1. **External precedence of the ladder.** The lab built, in §26 to §80 of `claims-certas` (November 2026):
   - peeling by neighborhood ceiling, of vertex and of edge (l. 1269);
   - the ladder that descends from the ceiling, one m at a time (l. 1640–1644).
   The article, submitted on 2026-07-13, has both pieces: the (k,ω^u)-core, the (k,0,ω^u)-truss and Alg. 7. It comes
   **before**. What the lab did was reach the same design by another path and measure something else (edge queries in the
   worst case). From here on, that part of the ladder is not a piece of the lab's own.
2. **What the article has and the lab did not find.**
   - **Witness clique with d > 0:** the edge must be in a clique of d+2 vertices whose common neighborhood has
     ceiling ≥ k − d. The reviewer did not find this in the lab, but warns he did not search deeply.
   - **Structions,** reductions that lower ω by 1 and alternate with peeling.
   - **Lovász theta as a ceiling inside peeling,** on graphs of the size of C500.9 to C2000.9.
   - Caveat: the lab already measured "theta + peeling" (M4 of `claims-certas`, l. 77). The excess of the ceiling still grows.
3. **The wall is the same.** The lab says the wall is the random graph without shape, of medium to high density (lab
   state 11-10 §7; `claims-certas` §6). The article:
   - loses strength on the densest ones (Fig. 3);
   - did not go beyond 73 on C500.9 in three days.
   That the C family is random with density 0.9 is `[relato: de memória sobre o DIMACS, não conferido]`.
4. **It does not change the lab's "superseded" criterion.** That criterion speaks of nucleus decomposition, which the lab attributes to
   Sariyüce 2015 `[NÃO LIDO]`. The article cites Sariyüce et al. as [45], in ACM TWEB 2017. It says its pieces "are
   different from nucleus decompositions", because they use a ceiling.
5. **Another ruler.** The article measures clock time and size of the ceiling. The lab measures edge queries in the worst case.
   Nothing in the article speaks of the worst case.

## 4. What stays open

- `OP-996` changes question. It is no longer "test peeling by ceiling", which the lab already does. It becomes:
  - (a) does the truss with witness clique d > 0 lower the worst-case queries of the lab's descent on the 70 graphs of §79?
  - (b) do the structions help there?
- The cheap path is the public code. Using it requires downloading the repository, and that needs Guilherme's yes.
- Any text of the lab that presents the descending ladder, or peeling by ceiling, as its own contribution must
  cite this article.

## 5. Their code, compiled here (2026-11-24)

Guilherme's request in chat: *"Sim, baixar"* ("Yes, download").

- **Download.** A shallow clone from GitHub, commit `79d3fe7dcfb09237042ad5059a4f1352838e3ba2`, in a temporary folder outside the
  repository. Their repository **has no license** (GitHub API: `license null`), so their code does not enter
  here. Only the recipe stays: [[research/labs/clique-maximo-espacos/experimentos/krpan-povh/compilar.sh]].
- **What this machine lacked.** Boost and MOSEK. The code uses only `boost::dynamic_bitset`, replaced by a substitute
  written here (`experimentos/krpan-povh/shim/`). Without MOSEK, the **sdp** ceiling (theta and vector coloring) does not run. The
  trivial, degree_density and dsatur ceilings run.
- **Control.** We ran C125-9 with `greedy dsatur tc` and compared with the record they saved
  (`paper_results/DSatur/tc/C125-9.out`). The sequence of ceilings matches line by line: from 52 down to 38, and then d rises up to
  3. It was 21 lines in 120 s and 19 lines in 60 s, redone with the recipe's binary. Only the floor differs (31 here, 34 there),
  because their batch program reads the floor from a file `lower_bounds.lbs`.
- **Full control (same day).** The agent did it, because the reviewer subagent stopped at the usage limit before
  finishing. So **there was no independent review** of this section.
  - The graphs were run with the same floor their record uses (`lower_bounds.lbs`: MANN-a9 16, brock200-2 12,
    1dc.128 16) and with the DSatur ceiling.
  - `tc_struc`: on the three graphs, the sequence of `lb/ub` and the final `Clique number` are **equal** line by line (6, 22
    and 8 lines).
  - `tc`: on the three graphs, the sequence of ceilings and the final ω are equal. Ours prints one extra line at the end
    ("ceiling = ω" before "Clique number"). `[juízo]` That is a printing difference: their records came from the
    batch program, not from `ub_improve`.
  - Reading of the code: no `dbs_t` is used as a map key nor with a hash. The constructor `dbs_t(n, true)`
    (`reductions.cpp` l. 435) turns on only bit 0, both in Boost and in the substitute.
- **What has not been done yet.** The run on the 70 graphs was done (§6). Counting edge queries on the §74 ruler is missing.
  Their code works with bit words, not query by query. So that count asks for instrumenting their
  code or reimplementing the structions in the lab.

## 6. Their code on the 70 graphs of §79 (2026-11-24)

Guilherme's request in chat: *"Sim, rodar nos 70"* ("Yes, run on the 70"). A reviewer subagent (2026-11-24) checked again, on its
own, the 65 cliques printed and the counts. It found nothing blocking, and his three corrections are applied.
Nothing passed through `revisor-critico` nor `revisor-integrador`.

**How.**
- The graphs came from the lab itself: `DUMP=<pasta> node experimentos/corrida-final.js <itens>`. The items are `todos`,
  the 22 J:/P: taken from the names in the table of §79 and the 32 Z: of §77.
- [[research/labs/clique-maximo-espacos/experimentos/krpan-povh/rodar-70.js]] converts each graph and runs
  `greedy dsatur tc` and `greedy dsatur tc_struc`, 300 s each, 8 runs at the same time.
- The script checks, against the lab's matrix, the clique that the program prints.
- [[research/labs/clique-maximo-espacos/experimentos/krpan-povh/comparar-70.js]] joins everything with the table of §79.
- Outputs: `rodar-70.saida.txt` and `comparar-70.saida.txt` (sidecars with sha256).

**What came out** (`comparar-70.saida.txt`, last line and counts by `grep`/`awk` on the same output):
- `tc_struc` certified ω in **56 of 70**. `tc` certified in **9 of 70**.
- In all the certificates, ω equals the lab's, and the printed clique is a real clique. Zero false ones.
- **Grötzsch joins:** the 32 `Z:` and the 8 joins without seed (8 to 16 pieces, plus the pure one) all came out with
  `tc_struc`. The slowest of the `Z:` took 0.5 s.
  - That includes the two that the lab never finished: `Z:12:16:5` (ω = 24, the first number for that graph) and
    `Z:11:10:5` (ω = 22, which only `hibrido` had given).
  - It also includes the worst case of the descent, `Z:11:22:5` (60702859607 queries in the lab), in 0.2 s.
  - In its record, the struction shrinks the graph from 121 vertices to 10 and puts 21 in the clique
    (`[struction:end] n=10 m=0 clique_reduced=21`).
- **14 failed** in 300 s, all joins of random graphs: 6 joins of planted ones and 8 joins of G(n,p). In those, the
  ceiling stopped 3 to 29 above the floor (`awk` over the `tc_struc` column of `comparar-70.saida.txt`). The table of §79 brings
  ω for the 14, so the lab finished on them within the limit of one hour. §79 does not give the time of each one.
- **Identity of the graphs.** In the 56 certified, ω equal to the lab's confirms that the graph is the same. The 14 that failed
  match **by name only**: same item, same generator (`DUMP` of `corrida-final.js`). There is no check of ω, n or m
  on them.
- **Loose G(n,p) and the planted n=120:** all came out. The slowest was G(120, 0.8), with 116.9 s.

**What this says** `[juízo]`:
1. The structions win just where the lab's descent loses, which are the Grötzsch joins. In the joins of random ones, the
   lab finished in up to an hour and the structions did not finish in 300 s, with 8 processes together. That does **not** show
   that they lose with the same time. With that caveat, neither of the two rules the whole set.
2. The lab's measured worst case (§79, M212 and M214) comes entirely from Grötzsch joins. Against structions, that family
   is not hard. So the **measured** worst case on the 70 graphs is weak against an adversary with structions. Outside that
   family, the worst case may be in the random ones, where the structions failed.
3. `[hipotese]` The structions win in the joins because the complement of a join is the disjoint union of the
   complements of the pieces. There, reducing the independent set works piece by piece. Not checked in their code.
4. **This does not measure the lab's ruler.** The time is clock time, with 8 processes together, and does not count queries. The kill criterion of
   `OP-996` remains unmeasured.

**Next step to answer `OP-996`:** count the edge queries of the structions. Either their code is instrumented,
or a struction that counts each query is written in the lab.

## 7. Structions counted on the lab's ruler (2026-11-24)

Guilherme's request in chat: *"Sim, contar"* ("Yes, count").

**How.**
- [[research/labs/clique-maximo-espacos/experimentos/krpan-povh/struction-contada.js]] is an own rewrite, in JS,
  of the initial structions phase of `tc_struc`. Their code was only read, not copied.
- Each pair reading counts 1, present or absent, as in §74. That holds also on the reduced graphs.
- Finding the neighbors of the pivot costs n − 1. Finding the edges among the non-neighbors costs |B|(|B| − 1)/2.
- The order is theirs, including the early stop. The only declared difference is the order of the C-C groups. That order
  changes where the count stops, but does not change which pivot wins.
- **Control.** On the 70 graphs, the final n, the final m and the number of structions match the first
  line `[struction:end]` of their record. `comparar-struction.saida.txt`, first line: `bate 70, difere 0`.
- The struction alone certifies ω when it ends with m = 0. Then ω = structions + 1, because each struction lowers ω by
  exactly 1. Their code tests this in `tests.cpp` l. 150. The reviewer (2026-11-24) compared ω(G) with ω(G') + 1
  by brute force on 3000 G(n,p) with n ≤ 12, at all pivots: 19482 pairs, no counterexample `[relato: revisor subagente, script dele no scratchpad, não guardado aqui]`.
- The initial reading of the graph, n(n − 1)/2, is charged: the limit m0 asks to know the m of the whole graph. The first version
  forgot that term (finding of the reviewer); with it, the worst case rose by less than 0.001%.

**What came out** (`comparar-struction.saida.txt`):
- The struction alone certifies ω in **43 of the 70**: the 40 Grötzsch joins and 3 more (joins of 4 G(20, 0.7),
  6 G(20, 0.7) and 8 G(15, 0.6)). ω equals the lab's in the 42 that have ω in the lab; `Z:12:16:5` has nothing to compare with.
- **In the 42 certified that have a number in the lab, the struction costs fewer queries than the descent in all.** The ratio
  struction ÷ descent goes from `4.49e-5` (`Z:11:10:5`) to `3.30e-1` (join of 4 G(20, 0.7)), in the column
  `struction/desce` of the output.
- The lab's frozen worst case is `Z:11:10:5`: 127719858276 queries descending (§80, M216). The struction certifies that
  graph with 5734582 queries.
- `Z:12:16:5`, without a number in the lab (M215): ω = 24, with 8167204 queries.
- The most expensive of the 43 is the join of 16 Grötzsch, with 24621840 queries.
- In the other 27, the struction does not certify. In 23 of them it applies none: the graph stays the same. In the remaining 4,
  joins of G(30, 0.7), it applies 10 to 18 structions, but edges are left.

**Algorithm together.** `[juízo]` The simplest way to use this: run the structions; if they do not certify, run the
descent of §75 on the **original** graph. The cost is struction + descent.
- Worst case on the 70: **9457280031** queries, on the join of 6 planted(40, 0.7, 11). That is **0.0740** of the frozen
  worst case of the descent. That worst case is the maximum of the 69 of §80: the cost of the descent on `Z:12:16:5` is not known and
  may be larger.
- It covers the 70, including the two that the descent had not closed in one hour.
- Replacing the descent by the smaller of descent and `hibrido`, when the struction fails, gives the same worst case.

**What this says** `[juízo]`:
1. The kill criterion of `OP-996` was "neither of the two lowers the worst case, on the query ruler of §74". The
   structions lower it. Part (b) of the OP stays **alive**. Part (a), the truss with witness clique d > 0, was not measured.
2. The lab's worst case moves from the Grötzsch joins to the joins of planted ones. That holds only for this set of 70
   and for the algorithm together. It is the maximum over 70 fixed graphs, not a worst case against an adversary.
3. The structions are a piece **of Krpan-Povh** and of the literature they cite, not of the lab. If the lab adopts them, it must cite.
4. **Limits:**
   - the rewrite is mine; the control compares only the final state, not pivot by pivot;
   - in the 4 graphs where edges are left, the descent would run on the reduced graph, which is smaller; using the original overestimates the
     cost, and the real number was not measured;
   - the descent was not run again here; its numbers are those of §79 and §80.

## 8. The truss with d = 0 and d = 1 in the descent (2026-11-26)

Measured in `claims-certas-2026-11-03.md` §85. Guilherme's request in chat: *"finalize o que ficou em aberto"* ("finish what was left open").

- The lab's frozen descent only peels vertices, which is the article's (k, ω^u)-core.
- Turning on the edge rule (the truss with d = 0) worsens the worst case of "struction, otherwise descent" to 4.517 times, on the 27
  graphs that the struction does not close.
- The triangle rule (d = 1) never receives a live edge there (counter 0). The test is empty for it: it does not show that it
  helps nor that it does not.
- `[juízo]` Of the article's new pieces, only the structions help on the lab's ruler, on these 70 graphs. The truss was not measured
  used as the article uses it: certifying ω < k alone, without the descent search.
