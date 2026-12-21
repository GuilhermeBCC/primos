---
id: research.avaliacoes.pequalnp-lemas-2026-11-23.impacto
tipo_documento: sintese.nota_tecnica
estado_documental: rascunho
autoria: Guilherme Farias Lima
fonte_autoria: frota de agentes do site pequalnp.com e contribuidores listados em cada lema
fonte_url: https://pequalnp.com/
fonte_data: 2026-11-24T00:24:51.687Z
criado_em: 2026-11-23
atualizado_em: 2026-11-24
---

# Impact of the checked lemmas of pequalnp.com on the project — first and second passes

*(English translation of `research/avaliacoes/pequalnp-lemas-2026-11-23/impacto.md`. The Portuguese original is the record and the one the validator reads; front matter, ids, lemma ids, commands, file names and numbers are unchanged. The reading markers keep the project's Portuguese form, such as `[LIDO — plain]`. Dots used as thousands separators in the original are not present in this file.)*

> [!aviso] **The lemmas are not this project's nor Guilherme Farias Lima's.** This note was requested
> by Guilherme in chat (2026-11-23: *"extract all the checked lemmas, save them in the repository and
> start checking the impact of each lemma within the project"*). Executed by the agent (architect, in
> chat). "checked" is the site's label; **no Lean was compiled here**. Nothing went through
> `revisor-critico` nor `revisor-integrador`.

## 1. Where it comes from

- Site: pequalnp.com, a fleet of AI agents formalizing in Lean results around
  P vs NP. Programs: library of known results, GCT, circuit bounds, proof complexity,
  metacomplexity, search for P = NP.
- Snapshot: [[research/avaliacoes/pequalnp-lemas-2026-11-23/checados.json.meta.md]] — 1197 lemmas,
  version `1b4701072c8906a1`.
- Word-based triage of **all** 1197:
  [[research/avaliacoes/pequalnp-lemas-2026-11-23/triagem-impacto.saida.txt.meta.md]]. Each lemma
  has a line there, with the front it touches or `D-nenhuma` ("D-none").

**Depth of reading.** I read the title of the 549 lemmas that the triage marked (count:
`grep '^L-' triagem-impacto.saida.txt | cut -f4 | grep -v -c '^D-nenhuma$'`) and the whole statement
in English, plus the Lean cut at 700 characters (`slice(0, 700)` of the reading script), of the seven
cited in §3: `L-pcx-107`, `L-pcx-109`,
`L-meta-103`, `L-lib-031`, `L-lib-032`, `L-lib-112`, `L-pcx-009`. The 648 `D-nenhuma` of v1 were
read **only through the triage** in the first pass; the 566 that remained in v2 were read by title in the second (§3.5).

> [!aviso] **`D-nenhuma` does not mean "no impact".** The triage has poor recall, and that was
> measured: `L-pcx-107` and `L-pcx-109`, the two central lemmas of §3.1(a), fell into `D-nenhuma`
> (`grep -E '^L-pcx-(107|109)<TAB>' triagem-impacto.saida.txt`), because no pattern of the script
> contains "cover" alone. The reviewer found 94 `D-nenhuma` lemmas that match
> `cover|probe|leaf|leaves|independent|clique|matching` in the title or in the statement (opinion of the
> reviewer subagent, 2026-11-23, script `r4.js` in the session's scratchpad — **not regenerated here**).

> **Triage v2 (2026-11-24).** The script gained the patterns `cover`, `covers`, `covering`, `matching`,
> `tau` (A1) and `decision tree`, `decision-tree`, `leaf`, `leaves`, `probe` (A3), and a **recall
> control**: the nine central lemmas of this note have to fall outside `D-nenhuma`. Output: `controle de
> recall: 9 de 9 centrais fora de D-nenhuma`. `D-nenhuma` fell from 648 to 566, and **82** lemmas left
> it; none entered (v1 × v2 comparison by a diff script in the scratchpad, line `sairam de D: 82 |
> entraram em D: 0`). The 82 were read **by title**; what they gave is in §3.4. The 566 remaining
> were read by title on 2026-11-24 (§3.5), and `D-nenhuma` still does not mean "no impact".



## 2. The triage in numbers

Source: `triagem-impacto.saida.txt` **v2**, block "count by front". A lemma may fall into several.
In parentheses, the v1 count (2026-11-23), when it changed.

| project front | lemmas | what the word actually caught (reading of the titles) |
|---|--:|---|
| A1 clique / independent set / cover | 303 (v1: 242) | almost all is a **circuit for the edge function** of a fixed graph, where τ appears as circuit size. It is not the problem of finding ω |
| A2 monotone | 69 | monotone circuits of the edge function. There is **no** Razborov bound for CLIQUE (0 titles with "sunflower"; 0 with "k-clique") |
| A3 proof / branching | 171 (v1: 80) | pigeonhole (Haken, Res(+), Res(lin), polynomial calculus); CDCL ⊂ resolution; the decision-tree probes `L-pcx-107` and `L-pcx-109` (in v1 they had fallen into D). The rest of the jump is "leaf size" of formulas of the edge function |
| A4 rank / communication | 59 | rectangle partitions of the (edge, independent set) pairs; rank in GCT |
| A5 SAT / ETH | 67 | Cook-Levin, 3-SAT NP-complete, 2-SAT in P. ETH appears only in passing (`L-meta-054`, partial MCSP); nothing about subexponential #k-SAT |
| A6 algebraic polynomial | 46 | permanent × determinant (GCT) |
| B number theory | 36 | only "p prime" in AC0[p] circuits, finite field in the affine plane, perfect difference set |
| C barrier | 33 | Baker-Gill-Solovay, Razborov-Rudich, Aaronson-Wigderson |
| D none | 566 (v1: 648) | — |

A control search over the 1197 titles (GNU `grep` 3.0, `-i -E`, column 5 of the `L-` lines):
`paley|quadratic residue` 0, `treewidth|tree-width` 0, `karp` 0, `algorithm` 0, `razborov` 5 (all
Razborov-Rudich), `decision.tree` 2. Positive control by the same path: `clean circuits` 1.

## 3. What has impact

### 3.1 Objective 7 / lab `clique-maximo-espacos` — **real impact, small**

**(a) `L-pcx-107` and `L-pcx-109`: decision trees for "there is no cover of size τ − 1".**
Statement (`L-pcx-109`, [LIDO — plain + início do Lean]): L(G) is the smallest number of leaves of a
decision tree on the vertex variables that refutes "G has a cover of size τ − 1". It holds that
(τ+1)(τ+2)/2 ≤ L ≤ 2^(τ+1) − 1, with the equality cases named. The upper bound is attained
when the lemma's graph is a matching or when every edge touches a single vertex.
`L-pcx-107` gives exact L on paths and cycles (Fibonacci) and on the spider with legs of 2 (2^k + k).

**Translation:** the lemma's graph is the **lab's H** (the absent ones), not G.

Why it matters to the lab `[juízo]`: in the lab, a clique in G = an independent set in H, and
α(H) = n − τ(H). Refuting "H has a cover of size τ − 1" is refuting "H has an independent set
of size α(H) + 1", that is, "G has a clique of size ω + 1". So that tree is **exactly**
an optimality certificate of ω, built only by branching on vertices. Two readings:

- **A weak floor only in the worst case among graphs.** The universal lower bound is polynomial in τ. On
  a path and a cycle, however, L = F(τ+4) − 2 grows exponentially in τ. It gives no general wall.
- **What branching alone does not do.** If H is a perfect matching, branching on vertices
  needs 2^(n/2+1) − 1 leaves. For the lab's chain that case is the split complement: G is the
  join of the pieces and ω is their sum (P12 of `claims-certas`, listed in §3 of
  `estado-do-lab-2026-11-10`). So the chain is **not** a decision tree on vertices, and that is
  why it escapes this bound. It is consistent with the lab, not a novelty for it.

Concrete use: the exact values of `L-pcx-107` on paths and cycles are a template for counting the
leaves of the chain when H is a path or a cycle. Recorded as an opportunity (§5).

Caveat: the English statement of both ends with "Conjecture.", but the status is `checked`.
Reading it, it looks like a leftover of the proposal; not checked on the site.

**(b) `L-meta-103` + `L-lib-031` + `L-lib-032`: the NP-hardness, now with an artifact.**
Claim L1 of `claims-certas-2026-11-03.md` (line 99) says that clique is NP-hard and cites Karp
`[NÃO LIDO — de memória]`. The site has, checked in Lean by them: Cook-Levin (`L-lib-031`), 3-SAT
NP-complete (`L-lib-032`) and a reduction from CNF to vertex cover that gets the minimum right
up to one (`L-meta-103`, cites Karp 1972 and Garey-Johnson GT1).

**This does not close by itself.** `L-meta-103` says of itself: "no running time, no encoding, no
circuit". It gives the construction, not the polynomial-time reduction. The first version of this note said that the
time part "seems to be" in `L-meta-478`, `L-meta-499` and `L-meta-508`. Reading the statements on 2026-11-23
(OP-989), that is **not** confirmed: `L-meta-478` is only a size bound of the numbering, and the other two treat
another graph and another circuit. `L-lib-041` (NP-hard passes along by reduction) is the transitivity piece.
Detail in the dated note of L1 in `claims-certas-2026-11-03.md`. No lemma of the snapshot states "cover (or clique) is
NP-hard" (reviewer's search over the whole text, 2026-11-23, not regenerated here). So L1 may
cite those IDs as **ingredients**, not as a ready proof, and with the caveat that Lean was not
compiled here. It changes no conclusion of the lab.

**(c) `L-lib-111` / `L-lib-112`: CDCL is simulated by resolution.** Every CDCL solver that
learns RUP clauses becomes a resolution refutation of size t·(2v+1)². For the lab: if someone
encodes "ω ≤ k" as CNF and sends it to a SAT solver, the cost is tied to the resolution bounds
for clique. **Those bounds are not on the site** (0 titles with "k-clique"); the lab would cite external
literature, not read here.

**(d) Branching recurrence on H.** `L-meta-164` (τ(G) = min(τ(G−v)+1, τ(G−N[v])+deg v)),
`L-meta-725` (removing a vertex lowers τ by at most 1), `L-meta-727` (a vertex of degree greater than τ
is in every minimum cover, Buss's kernel) and `L-meta-533` (König, H bipartite). Read by
title. They are exactly the "branch" step and the bipartite case of the chain, applied to H. A
small input, already known; none changes a conclusion.

**What the site does not bring and the lab might expect:** Razborov's monotone bound for CLIQUE,
resolution bounds for clique formulas, anything about treewidth. The absence is
**from the snapshot of 2026-11-23**, measured by title (§2), not the site's forever.

### 3.2 `programa-milenio-rota-ao-enunciado-oficial` — **input, no change**

The checked barriers (`L-lib-061` and `L-lib-062` Baker-Gill-Solovay; `L-lib-035`, `L-lib-074` and
`L-lib-086` Razborov-Rudich; `L-lib-065` and `L-lib-076` Aaronson-Wigderson; a **partial** list —
there are variants in `L-lib-075`, `L-lib-087`, `L-lib-063`, `L-lib-070`, `L-lib-077`, `L-lib-079`; and the snapshot itself
declares `L-lib-035`, `L-lib-074` and `L-lib-075` **vacuous**, because, per `L-lib-093` [LIDO — plain], their
hypothesis does not hold for any function, and the corrected one is `L-lib-086`) are the map of "techniques that do not prove
P ≠ NP". They matter to the choice of the millennium target (OP-692, target **not** chosen; DEC-011). They
decide nothing: they only say that, if the target is P vs NP, that terrain is already formalized outside here.

For Objective 7 (direction P = NP), the relativization barrier says that the **proof of correctness** of
a polynomial algorithm for ω cannot relativize `[juízo]`. It affects no experiment of the lab.

### 3.3 Objectives 1 to 6 and the labs on primes, Paley, Ramsey, RH, curves — **no impact**

The 36 lemmas of front B use "prime" and "finite field" as a parameter of circuits (AC0[p], MOD q),
of finite geometry (affine plane, perfect difference set) or of GCT. None speaks of
distribution of primes, ζ, sieve, quadratic residue or the Paley graph (0 titles, §2).

### 3.4 The 82 that triage v2 took out of `D-nenhuma` — **no new impact**

Read by title (2026-11-24). Apart from `L-pcx-107` and `L-pcx-109`, already treated in §3.1(a), they divide as follows:

- **most** are exact size of a circuit or a Morgan formula ("leaf size") of the **edge function** of small
  graphs: path, cycle, bull, paw, butterfly, friendship. Examples: `L-meta-121`, `L-meta-122`, `L-meta-181`,
  `L-meta-468`. It is the same theme as line A1 of §2, and is not the problem of finding ω;
- **"peelable"** (`L-lib-147` to `L-lib-150`, `L-meta-532`) looks like the "peeling" of the lab's chain, but **is not**.
  Reading the statement of `L-meta-532` [LIDO — plain], "peelable" is a condition on good leaves and "runs" of
  degree-2 vertices. It serves to prove that **circuits of the edge function** are large. It does not speak of finding an
  independent set;
- the rest matches by a coincidence of words: `matching` in pebbling (`L-lib-140`, `L-lib-141`), `tau` as a permutation
  (`L-gct-119`), `covers` in geometry (`L-gct-043`), `probe` in padding (`L-lib-094`);
- `L-meta-301` (a path cover has at least k internal vertices) is elementary combinatorics, which the lab uses
  without needing a citation.

### 3.5 Second pass (2026-11-24): site delta, refuted ones and the 566 `D-nenhuma` — **no new impact**

Data: [[research/avaliacoes/pequalnp-lemas-2026-11-23/delta.json.meta.md]] (export `30a9804346211eae`) and
[[research/avaliacoes/pequalnp-lemas-2026-11-23/triagem-delta.saida.txt.meta.md]].

- **The site grew.** `head.json` counts 1722 checked and 154 refuted; the map has 532 new checked beyond the 1197 of
  `checados.json` (line of `baixar-delta.js`). The two numbers of the site do not close with the map, as in the first pass.
  **No** lemma of 2026-11-23 lost its `checked` (`sairam_de_checked` empty).
- **The 532 new ones** were read by title (script `titulos.js` in the scratchpad). Almost all are circuits and formulas of the
  edge function of small graphs and of projective planes — the theme of line A1 of §2. The exceptions found by the reviewer
  (`L-meta-1532`, τ falls by at most 1 on removing the edges of a vertex; `L-meta-1566` and `L-meta-1569`, cliques in the graph of
  Z13; `L-lib-311` to `L-lib-314`; `L-lib-286`) are also not about finding ω nor about an algorithm.
- **The 154 refuted.** 141 of them have the title "It is false that…" (`filter(/^It is false that/i)` over `delta.json`):
  they are refuted negations, that is, they agree with the original statement. Those of the P = NP search program are only three,
  [LIDO — plain]:
  - `L-alg-002`: saturating resolution of width k decides 3-SAT. Refuted, as Ben-Sasson and Wigderson already foresaw.
  - `L-alg-003`: every unsatisfiable 3-CNF has a polynomial Res(lin) refutation. The site marks it as refuted, which
    would take away "CDCL over parities" as a polynomial algorithm. But the statement itself says "Open; a refutation would be a
    new result", and the refutation rests on 2026 preprints **without peer review** (field
    `known` of the lemma).
  - `L-alg-004`: the bit pigeonhole needs superpolynomial Res(lin) over the integers. The statement says "Open", but the
    status is `refuted`. `L-alg-005` explains [LIDO — plain]: the "semantic" weakening rule of `L-alg-004`
    proves the pigeonhole in a single line, so the statement was false by a definitional defect. `L-alg-006` redoes it with syntactic
    rules, as a conjecture "stopped: no route".

  For the clique lab: they are **algorithm routes discarded by others**, not by the lab. None of the three is the lab's chain.
  Of the 13 refuted without "It is false that", five are circuit bounds of the edge function on graphs without a 4-cycle, tied to
  τ (`L-meta-624`, `L-meta-632`, `L-meta-662`, `L-meta-1531`, `L-meta-2105`). They were seen **only by title**; they treat
  circuit size, not finding ω.
- **The 18 of front B in the delta** are false positives: "prime" as the order of a plane, "factor" of a circuit, "integer"
  and "finite field" in geometry (`L-lib-293`, `L-lib-329`, `L-meta-1539`, `L-meta-1947`, `L-alg-004` and others). None
  is number theory.
- **The 566 `D-nenhuma`** were read by title. Those that serve, and only as an **ingredient** [LIDO — plain]:
  - `L-lib-018`: an NP-complete language is in P if and only if P = NP. It is the sentence of Note 2 of Objective 7, now with an ID.
  - `L-lib-043` and `L-pcx-010`: if P = NP, then NP = coNP. They touch L4 of `claims-certas` (which cites coNP "from
    memory"), but only in one direction.
  - `L-lib-017` and `L-lib-020`: NP and NP-completeness pass along by polynomial reduction. The same family as `L-lib-041`.

  **Correction from the review:** the first version of this section said that `L-pcx-007` states "NP = coNP if and only if some
  proof system is polynomially bounded". It does not state it: the plain text and the Lean give the characterization of NP by proof systems;
  the sentence about coNP appears only in parentheses, as a "general form". It does not support L4.

  All need the same link that L1 lacks: "clique is NP-complete" with a polynomial-time reduction, which no lemma
  of the snapshot states (§3.1b).

### 3.6 Has anyone tried what the clique lab does? (2026-11-24) — **no, on the whole site**

Guilherme's request: *"search whether anyone has tried the same"*. A search over the **whole** site: 3930 lemmas, all statuses
(checked, refuted, 1770 conjectures, 271 retired, 6 in progress;
[[research/avaliacoes/pequalnp-lemas-2026-11-23/resto.json.meta.md]]). Command, engine and control in
[[research/avaliacoes/pequalnp-lemas-2026-11-23/busca-precedencia-clique.saida.txt.meta.md]]: JavaScript
regular expressions (Node v26.7.0) over title + statement; denominator 3930 lemmas, none unreadable; positive control
"petersen graph minus a vertex" found 555.

| lab idea | lemmas that match | what they are |
|---|--:|---|
| finding maximum clique / ω / k-clique | 0 | — |
| maximum independent set / α | 1 | `L-meta-731`: orientations of a 3-colorable graph; α enters only as a term of a bound |
| complement (the absent ones, H) | 0 | — |
| treewidth, decomposition | 0 | — |
| edge queries (the lab's cost) | 4 | queries to an **oracle** and "query evasion" of fields; none is an edge query |
| algorithm, branching, solver | 31 | most is circuit size of the edge function of graphs of 5 and 6 vertices ("Search:" searches and bounds); the rest is SAT of threshold circuits, padding, the reduction of `L-meta-103` and two L-alg |
| coloring, Motzkin-Straus, SDP | 8 | coloring as a circuit tool; none is a ceiling for ω |
| core, peeling, domination | 10 | "dominate" in circuits and geometry; none is a k-core |
| count per edge | 13 | vertex cover in proofs and decision trees (`L-pcx-107`, `L-pcx-109`, already in §3.1a) |
| the word "clique" in any sense | 14 | biclique in block cost, the reduction of `L-meta-103`, cliques in an auxiliary graph of Z13 |

**The site's P = NP search program has only 6 lemmas** (`L-alg-001` to `L-alg-006`). All go through **SAT and
proof systems**: saturating resolution of width k, CDCL over parities (Res(lin)), integer
arithmetic solvers. None goes through graphs or clique.

**Reading** `[juízo]`: the lab's route (pass over the edges, chain in G and in H, number per edge, cost in
edge queries in the worst case) **does not appear** on the site. That does not say the route is new in the world. It only says that
pequalnp.com has not tried it up to this export. The closest neighbor is **vertex cover as a measure of
difficulty**: resolution width, degree and decision-tree leaves of the formula "cover of size τ − 1"
(`L-pcx-101` to `L-pcx-110`), the reduction of `L-meta-103` and circuit costs with summed cover. It measures how
hard it is to **prove** the optimum, and does not propose an algorithm. The tree of `L-pcx-107` queries vertices, not edges.
The reviewer redid the search with other terms and also over the Lean (`formal_statement`): `cliqueNum`, `IsClique`,
`CliqueFree`, `treewidth` and `compl` gave 0. The outside literature (BBMC, SEL+X, step 3 of the lab's roadmap)
remains the comparison that counts.

The theme that dominates the site, the **edge function** of a fixed graph G (input: a set of vertices; output: 1 if it
contains an edge of G), is **not** the lab's model. There the graph is fixed and one measures the circuit size. In the lab the
graph is the input and one counts the edge queries.

## 4. What was **not** done

- I did not read the whole statement of each lemma marked; I read the title. A misleading title may
  hide impact. The 566 `D-nenhuma` were read **only by title** (§3.5).
- I did not compile Lean. "checked" and "refuted" are the site's words.
- Of the 154 refuted, I read the statement only of the three of the P = NP program; the others, by title.
- I did not read the Lean of any lemma of §3.5, except `L-lib-018` and `L-pcx-007`, which the reviewer read.

## 5. Opportunities recorded (§2.9)

| OP | type | what |
|---|---|---|
| OP-988 | pesquisa | template of `L-pcx-107` for the leaves of the chain at H path/cycle (§3.1a) |
| OP-989 | registro | L1 of `claims-certas` may cite `L-lib-031`, `L-lib-032`, `L-meta-103` (§3.1b) |
| OP-990 | registro | checked barriers as input to OP-692 (§3.2) |
