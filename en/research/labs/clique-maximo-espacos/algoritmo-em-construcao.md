---
id: research.labs.clique-maximo-espacos.algoritmo-em-construcao
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-04
atualizado_em: 2026-11-04
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Algorithm under construction — pass over the edges + links of the 4-cliques

*(English translation of `research/labs/clique-maximo-espacos/algoritmo-em-construcao.md`. The Portuguese original is the record. Ids, commands, paths, tables, tags (`[juizo]`, `[relato]`) and numbers are unchanged; decimal commas are written as points. Quoted speech of Guilherme is translated.)*

**Intellectual author:** Guilherme Farias Lima. This is the fixed place of the algorithm he is
building; each new session continues from here. The agent (architect, in chat) records, measures and checks.

**State:** under construction. Part 1 has a deduction and a measurement. Part 2 is open. No opinion from
`revisor-critico` nor `revisor-integrador` (`AGENTS.md` §2.5).

**Where it came from.** The sections "pass erases links" and "rule of the indices" of
[[research/labs/clique-maximo-espacos/quatro-cliques-2026-11-03.md]], and the test
`experimentos/ligacoes-validas.js testar`.

## The idea, in his words

> The rule: two linked pieces share everything but one vertex each. The two vertices left over form
> the outside pair. If the outside pair is an edge, the two pieces together form a larger clique. If the outside
> pair is missing, the pass over the edges erases that link. So, after the pass, every link that is left
> is already a larger clique.
>
> Passing over the edges is the first part, just guarantee that it is polynomial. The second part is relating
> the links that were left. (Guilherme, chat, 2026-11-04)

## The objects

- **Piece:** a 4-set of vertices. Tape L4 with one bit per piece: `C(n,4)` bits.
- **Link:** two pieces that share 3 vertices. It is fully described by `(S, {u,v})`:
  `S` = the 5 vertices of the union and `{u,v}` = the outside pair. Each 5-set has 10 pairs, so there are
  `10·C(n,5)` links.

## Part 1 — the pass over the edges (polynomial: deduced and measured)

**Steps:**

1. Turn on all the bits of L4 and of the links tape.
2. For each pair `{u,v}` (1 step to look whether it is an edge). If the pair is **missing**:
   - erase the pieces that contain `u` and `v`: `C(n−2,2)` steps;
   - erase the links whose outside pair is `{u,v}`: `C(n−2,3)` steps.
3. Final reading: a link lives if its bit is on **and** the two pieces at its ends live
   (1 step per link).

**Ceiling (deduction).** Steps ≤ `C(n,4) + 20·C(n,5) + C(n,2) + C(n,2)·(C(n−2,2) + C(n−2,3))`. Each
term is a polynomial in `n`, and the largest is of degree 5. Hence part 1 is `O(n^5)`. The worst case is the
empty graph, where every pair is missing.

**What is left (deduction).** The piece `P` lives ⇔ no pair inside it is missing ⇔ `P` is a 4-clique. The
link `(S,{u,v})` lives ⇔ `S−v` and `S−u` are 4-cliques and `{u,v}` is an edge ⇔ every pair of `S` is an edge
⇔ `S` is a 5-clique. So **the live links are exactly the 5-cliques, each one 10 times**.

**Measurement.** Source: `node experimentos/passada-arestas.js 8,12,16,24,32,40` (2026-11-04, 8 s).
It counts the steps and checks everything against brute force.

| n | steps, empty graph (= ceiling) | steps, G(n,1/2) | steps, complete | errors | local p (empty) |
|--:|--:|--:|--:|--:|--:|
| 8 | 2198 | 1743 | 1218 | 0 | - |
| 12 | 27291 | 22011 | 16401 | 0 | 6.21 |
| 16 | 143900 | 116145 | 89300 | 0 | 5.78 |
| 24 | 1349778 | 1121319 | 860982 | 0 | 5.52 |
| 32 | 6293496 | 5156261 | 4063976 | 0 | 5.35 |
| 40 | 20380750 | 16825679 | 13252330 | 0 | 5.27 |

- In the 18 graphs measured (6 values of `n` × 3 graphs), the live links gave 10 × (number of
  5-cliques), and the check gave 0 errors.
- The local exponent `p = ln(steps2/steps1)/ln(n2/n1)` falls toward 5, as the ceiling `O(n^5)` predicts.

**Caveat.** `O(n^5)` holds because the piece size is **fixed** at 4. If the same pass were
done on pieces of size `k`, the tape would have `C(n,k)` bits. That ceases to be polynomial when `k`
grows with `n` [juizo: `C(n,n/2)` grows as `2^n/√n`, the "belly" measured in
`experimentos/subida-fita.js`].

## Part 2 — relating the links that were left (OPEN)

**What is already known (deduction from part 1):** each live link is a 5-clique. Relating links is,
then, relating 5-cliques.

**What has already been measured on this:**

- **Climbing layer by layer.** Two live links that share 4 vertices form a 6-clique ⇔ their outside pair
  is an edge. It is the same rule one level up. Repeating until the end is the climb of the tape.
  - It checks 1 pair instead of `k−1` subsets, and gets 2–4.5× cheaper
    (`experimentos/ligacoes-validas.js subida`).
  - But it goes through the belly: in `K_n`, the middle layer has `C(n,n/2)` cliques
    (`experimentos/subida-fita.js`).
  - In the family G(n,1/2), the climb had a local exponent larger than BK's at every `n` measured up to 30
    (`experimentos/subida-fita.js familia 30 21`).
- **Indices.** The order of the children and the index jump between them have a closed formula (R1, R2,
  `experimentos/indices-subida.js conferir 14`). It says **where** the neighbors are on the tape, but does not
  say how many of them go up.

**Open question (for the next session):** how to relate the live links and reach the size of the maximum
clique **without** going through the belly, that is, without listing all the cliques of the middle?

**External limit.** Maximum clique is NP-hard [relato: Karp 1972, de memória, NÃO LIDO]. So part 2 will only be polynomial in the worst case with a **proof**. A measurement at small `n` is not enough.

**Comparison with the K-FLOOR of pequalnp.com (2026-12-03):**
[[research/labs/clique-maximo-espacos/kfloor-parte2-2026-12-03.md]]. An exact and polynomial part 2 would refute that
conjecture. Part 1, the climb and the tree without a cut are monotone circuits, and for those there is an exponential bound
[LIDO — Alon–Boppana 1987, Teorema 3.9; leitura em
[[research/labs/clique-maximo-espacos/literatura-monotono-fatias-2026-12-03.md]]]. Triage each new idea for part 2
by monotonicity before measuring.

## Part 2 — exploratory: what the lab has already tested, applied to the live links (2026-11-04)

**Guilherme's request:** "let's go to part 2, start with an exploratory of everything we tested
applied to this part now".

**Source of all the numbers in this section:** `node experimentos/parte2-exploratorio.js 41`
(2026-11-04). It uses 41 graphs drawn per row, with a fixed seed; "MAX" is the worst case among them.
The step is counted in the same unit as `subida-fita.js`. The steps of part 1 are not included (they are
`O(n^5)`, section above). The ω of every exact method was checked against BK on G, and the script stops if any
diverges: none diverged.

**What went in:**

| lab idea | where it comes from | how it was applied to the live links |
|---|---|---|
| climb of the tape, 1 check | `subida-fita.js`, `ligacoes-validas.js` | climbs from L5 (the live links) |
| BK with a cut by colors | `subida-fita.js` (reference) | on the graph G' = only the edges that are in some live link |
| core (peeling by count) | `nucleo-j.js`, `grafo-4-cliques.js` | ceiling: per vertex, counting live 5-cliques (NUCLEO5), and per edge (ARESTA5) |
| ceiling by colors | `claims-certas` §3 | greedy coloring of G' |
| greedy clique as a floor | `motzkin-straus-ordem.js` (cheap order) | order = how many live 5-cliques contain the vertex |
| ratios between counts | `razoes-omega.js` | guess `4 + 5·c5/c4` |

**Result (worst case, n = 28):**

| family | BK on G | BK on G' (search only) | SUBIDA1 | read the links (`10·c5`) | max error of the ceiling CORES / NUCLEO5 / ARESTA5 | closed without search |
|---|--:|--:|--:|--:|---|--:|
| G(n,0.5) | 636 | 605 | 230 | 3040 | 4 / 0 / 0 | 26/41 |
| G(n,0.75) | 1788 | 1788 | 52856 | 84750 | 4 / 3 / 1 | 15/41 |
| G(n,0.9) | 4555 | 4555 | 4262076 | 452960 | 5 / 4 / 3 | 9/41 |
| K_n − matching (n = 26) | 547 | 547 | 4658400 | 411840 | 0 / 0 / 0 | 1/1 |

**Reading (what the measurement shows):**

1. **In a dense graph, part 1 removes nothing.** In G(n,0.75), G(n,0.9) and K_n − matching, the
   BK on G' gave the same steps as the BK on G, in every row. The reason (deduction): when every edge
   is in some 5-clique, G' = G. So part 2 receives the whole problem. Any method
   applied to the live links costs the same as applied to the original graph.
2. **In G(n,0.5) part 1 helps little:** the worst case of BK fell from 636 to 605 at n = 28.
3. **The climb (exact) grows too fast.** In K_n − matching, the local exponent was
   12.8, 11.4, 12.1, 13.6 (rising). BK stayed at 1.8–1.9. This is the belly: the family
   has `3^(n/2)` cliques [juizo: each pair of the matching enters with 0, 1 or the other vertex].
4. **The ceilings without search are polynomial, but not exact.**
   - NUCLEO5 and ARESTA5 got ω right in every G(n,0.5) and every K_n − matching measured.
   - In the dense case they err: up to 4 (NUCLEO5) and 3 (ARESTA5) in G(28,0.9).
   - "Closed without search" (floor = ceiling) fell from 41/41 to 9/41 in G(n,0.9), from n = 12 to n = 28.
   - Their worst-case cost (465167 in G(28,0.9)) already exceeds BK's (4555).
5. **RAZAO does not serve:** it got 0/41 right in G(n,0.9) from n = 20.
6. **Reading the links** had a local exponent between 2.2 and 9.0 in the rows measured (small n jumps).
   But it is bounded by `10·C(n,5)`, so it is `O(n^5)` (deduction).

**What did not go in, and why.** H', complete Motzkin–Straus, sieve of the index, Lovász theta, pieces and
holes, split complement. All were already measured on the graph G. By reading 1, in the dense case part 2 receives G' = G. So, there, their result is the same already recorded in the lab. They would only change
in a sparse graph, where part 1 removes edges. That stays as a possible test, not done.

**Conclusion of the exploratory [juizo].** Nothing the lab already had, applied to the live links, gave an
exact method with growth smaller than BK's. What is polynomial (cores, colors, floor) is a ceiling or a
floor. What is exact (climb, BK) is the usual search. Part 2 needs an idea that uses the
links in a way that the graph alone does not give. Reading 1 says where this is hardest: in the dense case,
the live links carry the same information as the graph.

## How many 4-cliques make an m-clique (addition of 2026-11-04)

**Guilherme's question:** "is the hard part continuing to climb? to form a 6-clique how many 4-cliques
do we need?". It came from the page's example, with 6 vertices: node 49 = {3,4,5,6}. Removing the edges
of 2 erased the links to 45–48. 4 links were left, to 41 = {1,3,4,5}, 42 = {1,3,4,6},
43 = {1,3,5,6} and 44 = {1,4,5,6}.

- The indices come from `node experimentos/flor-de-4-cliques.js exemplo`.
- The reading of the links comes from Guilherme's print [relato].

**Reading of the example (deduction).** The 4 live links are **the same 5-clique**, {1,3,4,5,6}, seen 4
times. Each joins 49 with another 4-clique inside it. Counting live links, then, is not counting
5-cliques: a 5-clique appears as 10 links.

**The rule (deduction, checked).** A set `S` of `m` vertices is a clique ⇔ its `m − 3` 4-cliques
that have in common the **3 smallest vertices** of `S` are all alive and linked two by two by
live links.

- For a **6-clique**: **3** 4-cliques suffice, with the same triangle, linked two by two (a
  triangle of links).
- For an m-clique: `m − 3` suffice.
- The 6 outside pairs of those links are exactly the edges that none of the 3 contains.
- Source: `node experimentos/flor-de-4-cliques.js conferir 11 30`. It looked at 72900 sets of 5 to 8
  vertices, in 30 graphs per n, from n = 6 to 11. The rule got 72900/72900 right.

**3 or 8? (Guilherme's observation, same day).** He counted **8**: with 6 vertices, each 4-clique has 8
links (`4·(n − 4)`, table of `ligacoes-4-cliques.js`). The two counts measure different things
(deduction):

- **8** = how many links **one** 4-clique has. If the 6 vertices form a 6-clique, the 8 links of
  49 stay alive, so seeing the 8 is **necessary**. But it is not sufficient: their outside pairs are
  always {vertex of 49, vertex outside}, and the edge {1,2}, between the two outside ones, is never looked at.
  It closes with one more link, for example {1,4,5,6}–{2,4,5,6}, whose outside pair is {1,2}.
- **3** = the smallest group that **proves** the 6-clique: 1234, 1235 and 1236, linked two by two. They cover
  6 + 3 + 3 = 12 edges, and the 3 links (outside pairs 45, 46, 56) cover the other 3. That gives the 15
  edges of 6 vertices.

**"It is enough to look at the 8 consecutive connections" (Guilherme's observation, same day).** On the page, with 6
vertices, the links of 49 have the edge numbers **1 to 8, consecutive**. Source of everything below:
`node experimentos/flor-de-4-cliques.js seguidas`.

- **Almost.** In K6 without the edge {1,2}, the 8 links of 49 stay alive (8/8), and {1..6} is **not** a
  6-clique. The edge **0** = {1,2} is missing. With it, the numbers 0 to 8 are exactly the edges that
  leave {1,2}. Together with edges 9 to 14, which are inside 49, that gives the 15 edges.
- **"Consecutive" is a 6-vertex thing.** With 7 vertices, the 12 links of the last 4-clique have the
  numbers 2–5 and 7–14: it skips 6 = {2,3}. With 8, they are 3–6, 9–12 and 14–21. With 6 vertices only one
  outside pair is left, {1,2}, and that is why there is no gap in the middle (deduction).

**The logic of the skips (Guilherme's request: "it may be consecutive in the first, and in the 7 there must be another
logic").** Source: `node experimentos/flor-de-4-cliques.js blocos 6` and `blocos 7`. For each 4-set
P, the script writes the tape of the edges, row by row (row `a` = edges `{a,b}` with `b > a`):
`d` = inside P, `L` = link of P, `f` = outside-outside (no vertex in P).

- **In the first it is not consecutive.** {1,2,3,4} gives 3 blocks of `L` with 6 vertices (`dddLL|ddLL|dLL|LL|f|`)
  and 3 with 7.
- **The last 4-clique is the one with the fewest blocks:** 1 with 6 vertices and 2 with 7 (the minimum of the two
  lists). Its tape is a staircase. Each outside vertex has a row "some `f`, then 4 `L`", and
  the rows of P itself come last, with only `d`.
  - 7 vertices: `ffLLLL|fLLLL|LLLL|ddd|dd|d|`
  - 6 vertices: `fLLLL|LLLL|ddd|dd|d|`
- **The skips are the `f`, and the `f` are the edges between the outside vertices** (deduction, visible in the
  tapes). With 6 vertices there is only one `f`, the edge 0 = {1,2}, and it falls before the first `L`. That is
  why the links come out consecutive, 1 to 8. With 7 vertices there are 3 `f`: the edges 0, 1 and 6 ({1,2}, {1,3},
  {2,3}). The 6 falls in the middle and breaks the sequence.
- **Count per 4-clique (deduction):** `6` d + `4·(n − 4)` L + `C(n − 4, 2)` f = `C(n,2)`. With 7 vertices:
  6 + 12 + 3 = 21.

Reading: the skips are not noise. They are exactly the edges that the links of P do **not** look at.
For P to grow into a larger clique, the `f` between the chosen vertices must also be edges, and
choosing those vertices is again the clique problem, now among the outside vertices.

**The 15 4-cliques of the first 6-clique, spread on the tape (Guilherme's question, 2026-11-05).**
Source: `node experimentos/flor-de-4-cliques.js dentro6`. The 6-clique {1..6} has `C(6,4)` = 15 4-cliques,
for any n. On the tape, they sit like this:

- n = 6: they occupy the whole layer, 35..49.
- n = 7: 56 57 58 60 61 63 66 67 69 72 76 77 79 82 86. The layer goes from 56 to 90.
- n = 8: 84 85 86 89 90 93 99 100 103 109 119 120 123 129 139. The layer goes from 84 to 153.

By stretch (same first 3 vertices), in bits (1 = is in {1..6}):

- n = 6: `123:111 124:11 125:1 134:11 …`
- n = 7: `123:1110 124:110 125:10 126:0 …`
- n = 8: `123:11100 124:1100 125:100 126:00 127:0 …`

Pattern (seen in the three outputs; the deduction is that the stretch `abc` lists the 4th vertex in increasing order):
- each stretch of the 6-clique **keeps its 1s at the start** and gains `n − 6` zeros at the end;
- the new stretches (prefix with 6 or more) are all zeros.

So the 15 never mix: they are the **start of each stretch** that has a prefix inside {1..5}.

**Second clique (Guilherme's request, 2026-11-05).** Source: `node experimentos/flor-de-4-cliques.js
clique N S`.
- The 2nd 6-clique of 7 vertices is {1,2,3,4,5,7}. It has the **same counts per stretch** as the 1st
  ({1..6}): `a=1: [3 2 1 0] [2 1 0] [1 0] [0] | …`.
- The bits change: in each stretch, the last 1 moves one place to the right (`123:1110` becomes
  `123:1101`), because the 4th vertex 6 was swapped for 7.
- With 8 vertices the same holds: the 1st and 2nd 7-cliques ({1..7} and {1..6,8}) have the same counts, and
  `123:11110` becomes `123:11101`.
- The 3rd 6-clique of 7 vertices, {1,2,3,4,6,7}, already changes the counts (`a=1: [3 2 0 1] [2 0 1] [0 1] [0]`).
  The swapped vertex is now 5, which appears as the 3rd vertex of stretches (125 becomes empty).
- Reading (deduction): the count of each stretch `abc` is how many vertices of the clique are above `c`.
  So it only changes when the swap touches the vertices that can be `a`, `b` or `c`.

**What this says about "the hard part".** The `m − 3` 4-cliques have the same first 3 vertices. So
they are in the **same stretch** of the tape. Inside a stretch, the live links form a graph on the
extension vertices. The maximum clique of G is 3 + the largest clique of that graph, searched over all
stretches (deduction).

That is good and bad:
- **Good:** each piece is smaller and sits in a known place of the tape.
- **Bad:** finding the largest clique inside the stretch is the **same problem**, in a smaller graph. It is the stretch
  of `indices-pares-4-cliques.js`, which was already known to be the common neighborhood of the 3 vertices
  [juizo: it is the recursion that BK does when choosing vertices].

The hard part remains climbing: the climb only swaps the large graph for many smaller graphs of the same
type.

## Check between stretches (test of 2026-11-04)

**Guilherme's request:** "you can test". The idea is the next step proposed in chat: an m-clique appears
at the same time in all `C(m,3)` stretches of the triangles inside it. So a ceiling that demands that
support from many stretches together may be tighter than the ceiling of a single stretch.

**The TRECHO (stretch) ceiling (deduction).**
- The stretch of a triangle `C` is the graph of the common neighbors of the 3 vertices. The live links
  between the 4-cliques `C+x` are the edges between the `x` (outside-pair rule).
- For a candidate `m`, the triangle is **strong** if the greedy colors of its stretch give ≥ `m − 3`.
  In the stretch only the `x` whose 3 new triangles (`{a,b,x}`, `{a,c,x}`, `{b,c,x}`) are also
  strong count.
- Repeat until it stops. If no strong triangle is left, ω < `m`.
- **It never falls below ω.** In an m-clique, every triangle of it sees the other `m − 3` vertices, and the colors
  of a graph with an `(m − 3)`-clique are ≥ `m − 3`. The script also checks this and stops if it
  fails; it did not fail.
- **Cost:** polynomial (triangles `O(n^3)`, colors `O(n^2)`, rounds and values of `m` bounded).

**Random.** Source: `node experimentos/trechos-consistencia.js 41`, with the same seeds as
`parte2-exploratorio.js`.
- TRECHO got ω right in **all** 576 graphs with a 5-clique (sum of the column "TRECHO exact").
- NUCLEO5 erred by up to 4 (G(28,0.9)), and the colors by up to 5.
- "Closed without search" in G(28,0.9) rose from 6/41 (floor = the smaller of CORES and NUCLEO5) to 30/41 (floor =
  TRECHO). What is missing now is the **floor** (greedy clique), not the ceiling.
- **Cost:** TRECHO spends more steps than BK at every n measured. For example, in G(28,0.9) the worst case
  was 819372 against 4555.

**Hard graphs.** Source: `node experimentos/trechos-consistencia.js dificil`.

| graph | n | ω | ceiling CORES | ceiling TRECHO |
|---|--:|--:|--:|--:|
| join of 2 C5 | 10 | 4 | 6 | 4 |
| join of 3 C5 | 15 | 6 | 9 | 6 |
| join of 4 C5 | 20 | 8 | 12 | 9 |
| join of 5 C5 | 25 | 10 | 15 | 12 |
| join of 6 C5 | 30 | 12 | 18 | 15 |
| Paley 29 | 29 | 4 | 10 | 4 |

- **TRECHO is not exact.** In the join of t copies of C5, the error is 0, 0, 1, 2, 3 for t = 2..6. It
  grows with t.
- The reason is the usual one: the ceiling of each stretch is colors, and each C5 asks for 3 colors for a
  clique of 2 [juizo: the odd cycle is the obstruction that `claims-certas` §8–§9 already treated with pieces].
- The adversarial search found no error. It does 1500 edge swaps (`it < 1500` in the `dificil` mode of
  `trechos-consistencia.js`), with 3 seeds, for n = 10, 12, 14. But it
  drifts to graphs of small ω, where TRECHO is easy. That does not count as proof.

**Reading [juizo].** It is the tightest ceiling the lab has measured with polynomial cost: it erred 0 on the
random ones and less than half of the colors on the joins of C5. But it is not exact, and the error in the
built family grows. So it does not close part 2.

## Better ceiling inside the stretch (addition of 2026-11-04)

**Guilherme's request:** "you can continue", that is, do step 0 below. The script
`experimentos/trechos-teto-interno.js` replaces the ceiling inside each stretch with:
- **PECAS (pieces):** a simple version of the pieces rule (`claims-certas` §14). It finds an induced C5 and accepts it
  if `2 + colors(rest)` lowers the count. A clique uses at most 2 vertices of an induced C5.
  Limit of 60 attempts, the same as `peca-barata.js`.
- **NIVEL2:** TRECHO itself, applied to the graph of the stretch.

Both never fall below ω, and the script checks this: it did not fail.

**Joins of C5** (`node experimentos/trechos-teto-interno.js juncao`):

| graph | n | ω | TRECHO with CORES / PECAS / NIVEL2 | steps BK / CORES / PECAS / NIVEL2 |
|---|--:|--:|---|---|
| join of 4 C5 | 20 | 8 | 9 / **8** / **8** | 4674 / 125161 / 170715 / 3338870 |
| join of 5 C5 | 25 | 10 | 12 / **10** / **10** | 23539 / 385071 / 661335 / 80013890 |
| join of 6 C5 | 30 | 12 | 15 / **12** / **12** | 117904 / 924391 / 1908315 / 749379393 |
| join of 6 C5 without 6 edges | 30 | 12 | 14 / **12** / **12** | 49971 / 1476380 / 2651820 / 1030796023 |

- PECAS and NIVEL2 fix the joins of C5.
- PECAS costs up to about 2× the TRECHO with colors. NIVEL2 grows too fast: 749379393 steps at
  n = 30.

**Random** (`node experimentos/trechos-teto-interno.js sorteados 21`, n = 12..24, q = 0.5, 0.75,
0.9): all three got ω right in the 252 graphs (12 rows × 21). The worst case of PECAS in G(24,0.9) was 809290 steps, against 1746 for BK.

**Pieces that PECAS does not know** (`node experimentos/trechos-teto-interno.js outros`):

| graph | n | ω | TRECHO with CORES / PECAS |
|---|--:|--:|---|
| join of 3 C̄7 | 21 | 9 | 9 / 9 |
| join of 4 C̄7 | 28 | 12 | 13 / **13** |
| join of 4 C7 | 28 | 8 | 9 / **9** |
| join of 2 Grötzsch | 22 | 4 | 4 / 4 |

**Reading [juizo].**
- TRECHO **inherits the weakness of the ceiling inside**. Each new piece fixes its family (C5), and
  a family with another obstruction (C7, C̄7) errs again from 4 copies.
- It is the same race as `claims-certas` §8–§21: a new piece, a new family that escapes.
- What the check between stretches really gives: with the same ceiling inside, it errs less than that
  ceiling applied to the whole graph. But it does not become exact on its own.
- It recalls the "lift and project" hierarchies (Sherali–Adams, Lasserre), which join
  local checks into levels [relato: de memória, NÃO LIDO]. That is precedence to read before
  following this path.

## Climb tree (Guilherme's idea, 2026-11-05)

**The idea:** "follow a verification line starting from the smaller clique and always trying to reach the larger
clique", in a tree. Script: `experimentos/arvore-subida.js`. It only reads what part 1 left: the live
4-cliques and the live links.

- **Roots:** the live 4-cliques.
- **Child of S:** S + v, with v larger than all the vertices of S. It exists if, with C = the 3
  smallest of S, the 4-clique C+v is alive and the links of C+v with each C+e (e ∈ S − C) are alive.
  It is the m − 3 rule. It costs 1 + (|S| − 3) bit reads.
- Each clique appears once, and ω is the deepest floor.
- With a **cut**: it only descends if |S| + (how many children) > the best already found.

**Example** (`node experimentos/arvore-subida.js exemplo`, K7 without {1,2} and {5,7}):
- 16 live 4-cliques, 20 nodes, ω = 5, 37 tape reads.
- The 4 branches that climb: {1,3,4,5} → {1,3,4,5,6}; {1,3,4,6} → {1,3,4,6,7}; {2,3,4,5} → {2,3,4,5,6};
  {2,3,4,6} → {2,3,4,6,7}.

**Measurement** (`node experimentos/arvore-subida.js medir 21`; ω was checked against BK in all the
graphs):

| family | n | nodes of the tree (worst case) | reads without cut | reads with cut | steps BK |
|---|--:|--:|--:|--:|--:|
| G(n,0.5) | 24 | 436 | 2538 | 2105 | 439 |
| G(n,0.9) | 24 | 1315808 | 10180157 | 253095 | 4122 |
| K_n − matching | 22 | 175584 | 1239648 | 614448 | 397 |

- **Reading (deduction):** without a cut, the tree visits **all** the cliques of 4 or more vertices.
  So the cost is the number of cliques, which is exponential in K_n − matching (`3^(n/2)` cliques).
- The cut helps (G(24,0.9): 10180157 → 253095), but the local exponent keeps rising: 8.9, 9.7, 11.4 in
  K_n − matching. BK stayed at 1.8–1.9.
- BK wins for two reasons: the pivot (it does not enter branches that would give the same clique by another
  path) and the ceiling by colors at each node.
- The tree is the right structure to **organize** the check. To become cheap, it needs to
  cut whole branches before entering them, and the cut of "how many children are left" is weak.

## Possible next steps

0. ~~**Replace the colors inside each stretch**~~ done (section above): PECAS fixes C5 and falls on
   C7/C̄7. Original text of the step: **replace the colors inside each stretch with a ceiling that knows odd cycles** (the pieces rule
   of `claims-certas` §8–§14), or with TRECHO again, inside the stretch (level 2). Measure whether the join of
   C5 closes and how much the cost rises.

1. Measure how many live links each 5-clique has with other 5-cliques (the "degree" on the links
   tape), in G(n,1/2) and in Paley. See whether that number separates ω.
2. Replace the climb with a summary of the links tape (count per vertex, per edge) and measure whether the
   summary gets ω right in the worst case.

## History

`algoritmo-em-construcao.log.md`.

**Visualization of the logic of the skips:** `experimentos/fita-ligacoes.html`, published at
`https://claude.ai/artifact/JttjvYEXDi9Sujf3vBcCJ4`.
