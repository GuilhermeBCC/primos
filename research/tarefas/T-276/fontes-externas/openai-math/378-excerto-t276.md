---
id: research.tarefas.t-276.fontes-externas.openai-math.378-excerto
tipo_documento: evidencia.fonte_primaria
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-10-27
atualizado_em: 2026-10-27
fonte_url: "https://github.com/openai/math/blob/7ef5c0cc5ca4b0e072b7a050fca09ab24bc6fa3a/preprints/The-Exponential-Time-Hypothesis-is-False-October-25-2026/paper.pdf"
fonte_sha256: "5b1612dc2eebb2cad5b4cbe62d1fed2982f01ab1908c26f70010a651487e8123"
fonte_commit: "7ef5c0cc5ca4b0e072b7a050fca09ab24bc6fa3a"
---

# Excerto da familia 378 (openai/math, commit 7ef5c0cc) para T-276

Extrato do projeto, nao copia verbatim do PDF. Geracao: curl do PDF (tmpdir vazio), `pdftotext -layout -enc UTF-8` (Xpdf/Poppler 4.00), texto integral com sha256 e7e673b570e2c0d12c10a560300997acb756bcb8e0bdd959c7d30f30f27af57c (igual ao de T-270); `node research/tarefas/T-270/fontes-externas/scripts/excerto-trechos.js <texto.txt> 1-13 72-95 108-114 136-182 237-250 283-326 413-416 3624-3640 3707-3722 4655-4664` (espacos colapsados, linhas vazias removidas; intervalos omitidos marcados). Licenca: Apache-2.0 no nivel do repositorio; por manuscrito nao conferida (OP-897); excerto curto. Escolha dos intervalos: juizo do executor. Numeros de linha abaixo = linhas do texto integral extraido.

## A. Excerto do manuscrito

```text
THE EXPONENTIAL TIME HYPOTHESIS IS FALSE
OPENAI
Abstract. We give a deterministic algorithm for exactly counting the satisfying assignments of
an arbitrary k-CNF formula. For every fixed k ⩾ 2, on a formula with n variables and m clauses,
our algorithm uses space and runs in time m)Ok (1) 2 n/(log n) 1 +o(1) . Our algorithm
2
polyk(n, m) (n +
refutes the Exponential Time Hypothesis (ETH), which postulates that deciding 3-SAT on n variables
[... linhas omitidas 14-71 do texto integral ...]
2 OPENAI
Theorem 1.1. For each fixed k ⩾ 2, there exists a deterministic algorithm that, given a k-CNF F
on n ⩾ 20 declared variables with m clauses, computes #F as defined in (1.1) in
√
(n + m)Ok(1)2Ok(n log log n/ log n)
bit operations and (n + m)Ok(1) bits of space. For each fixed D > 0, its running time on inputs with
m ⩽ Dn is √
(n + m)Ok,D(1)2Ok,D(n/ log n).
The rational interpolation argument in Section 6.4 gives the weaker exponent Ok(ρ(n)), where
n(log log n)2 n
ρ(n) = √ = .
log n 1 +o(1)
(log n) 2
Appendix D proves both bounds in Theorem 1.1 by tensor contraction.
[... linhas omitidas 96-107 do texto integral ...]
Corollary 1.2. For every fixed k ⩾ 2 and ε > 0, there exists a randomized algorithm that, given a
k-CNF F on n ⩾ 20 variables with m clauses, finds an assignment satisfying at least OPT(F ) − εm
clauses with probability 1 − 2−Ω(n), in
(n + m)Ok,ε(1)2Ok,ε(ρ(n))
time and (n + m)Ok,ε(1) space.
[... linhas omitidas 115-135 do texto integral ...]
Note that runtime bounds of the form 2o(n) do not transfer under general polynomial-time
reductions (2no(1) would be needed for this), so our result does not imply that general NP problems
admit subexponential time algorithms. However we do obtain subexponential time algorithms for
counting graph colorings and perfect matchings.
Corollary 1.3. On simple graphs with v vertices and e edges, the number of independent sets and,
for each fixed q ⩾ 2, the number of proper q-colorings can be computed deterministically in 2o(v) time
and polyq(v, e) space. The number of perfect matchings can be computed deterministically in 2o(v+e)
time and poly(v, e) space.
THE EXPONENTIAL TIME HYPOTHESIS IS FALSE 3
Proof. For G = (V, E), introduce a Boolean variable xu for each u ∈ V . Satisfying assignments of
(¬xu ∨ ¬xw)
{u,w}∈E
correspond bijectively to the independent sets {u ∈ V : xu = 1}. For proper q-colorings, use one
Boolean variable per vertex and color, require exactly one color at each vertex, and forbid equal
colors at adjacent vertices. This gives a counting-preserving q-CNF encoding with qv variables and
Oq(v + e) clauses.
For perfect matchings, use one Boolean variable per edge and a linear-size circuit checking that
exactly one selected edge meets each vertex. The standard circuit-to-3-CNF reduction [Bar23,
Lemmas 15.9–15.10] gives O(v + e) variables and clauses. The gate variables have unique values
once the edge bits are fixed, so this encoding also preserves the count. Theorem 1.1 gives the stated
time and space bounds. □
The fixed-density case of Theorem 1.1 gives a circuit lower bound for ENP, the class of languages
decidable in deterministic time 2O(n) with an NP oracle.
Corollary 1.4. Let CL(n) be the minimum number of noninput gates in a circuit computing L on
{0, 1}n, allowing arbitrary Boolean gates of fan-in at most two and unrestricted fan-out. There exist
a language L ∈ ENP and a constant c > 0 such that
CL(n) > c n log n for infinitely many n. (1.2)
Appendix C.1 proves the corollary. Appendix C.2 gives algorithms for inversion and exact preimage
counting of Boolean maps with constant output locality.
[... linhas omitidas 183-236 do texto integral ...]
The Gap Exponential Time Hypothesis (Gap-ETH) strengthens ETH by postulating constants
δ, γ > 0 for which no O(2γn)-time algorithm can distinguish a satisfiable 3-CNF from one in which
every assignment violates at least a δ fraction of the clauses, even when m = O(n) [Din16, MR17].
The randomized version rules out an algorithm with the same running time that distinguishes
the two cases with probability at least 2/3 on every promised input [CCK+20, Conjecture 2.5].
It has been used to prove hardness of approximating Label Cover [Din16] and dense constraint
satisfaction problems [MR17]. It also rules out nontrivial fixed-parameter approximations for Clique
and Dominating Set. For Clique, the excluded ratios are o(OPT), where OPT is the maximum
clique size [CCK+20, Corollaries 5.3 and 5.6].
[... linhas omitidas 251-282 do texto integral ...]
The counting Exponential Time Hypothesis (#ETH) asserted that exactly counting the satisfying
assignments of a 3-CNF requires 2Ω(n) deterministic time [DHM+14, Section 1]. Under #ETH,
Curticapean [Cur18] rules out deterministic 2o(v)-time algorithms for counting perfect matchings
even in unweighted bipartite graphs with v vertices and O(v) edges. The perfect-matching algorithm
THE EXPONENTIAL TIME HYPOTHESIS IS FALSE 5
in Corollary 1.3 applies in particular to these graphs. Our algorithm (Theorem 1.1) solves #3-SAT
deterministically in 2o(n) poly(n, m) time and therefore refutes #ETH.
1.1.3. Implications for fine-grained complexity. ETH and SETH became standard assumptions for
parameterized and fine-grained complexity [IPZ01, VW19]. ETH-based reductions yielded lower
bounds for the dependence on solution size in Clique [CHKX06], and on treewidth in constraint
satisfaction and partitioned subgraph isomorphism [Mar10]. SETH supported sharp exponential
bounds for Hitting Set and Set Splitting [CDL+16], and for Independent Set and Dominating Set
parameterized by treewidth [LMS18]. It also gave bounds on possible speedups of pseudopolynomial
algorithms for Subset Sum and Bicriteria Path [ABHS19].
For problems in P, SETH was used to rule out polynomial-factor speedups over quadratic running
times for edit distance [BI18], longest common subsequence and dynamic time warping [BK15],
Fréchet distance [Bri14], and regular-expression matching [BI16]. Other applications concerned
approximating graph diameter [RV13] and maintaining reachability counts or the size of the largest
strongly connected component under graph updates [AW14]. Together these results made SETH a
common basis for explaining the apparent optimality of algorithms across quite different problems.
Our refutation of ETH and SETH removes one basis for the hardness claims above. Some
of the same lower bounds follow from weaker hypotheses that may still hold. For example, the
lower bounds for longest common subsequence and regular-expression matching follow from the
Orthogonal Vectors Conjecture (OVC) [BK15, BI16]. OVC asserts that for every fixed ε > 0, no
O(N 2−ε poly(d))-time algorithm can decide whether two sets of N Boolean vectors of dimension
d contain an orthogonal pair, one vector from each set. The reduction from SAT to Orthogonal
Vectors shows that SETH implies OVC [Wil05, VW19]. The lower bounds for Fréchet distance,
graph diameter approximation, and the treewidth dependence of Independent Set and Dominating
Set also follow from the hypothesis that unrestricted CNF-SAT admits no 2(1−δ)n poly(n, m)-time
algorithm for any constant δ > 0 [Bri14, RV13, LMS18]. Theorem 1.1 gives a running-time guarantee
for each fixed clause width k, while this hypothesis allows the width to grow with n.
To obtain a faster algorithm for a target problem from our SAT algorithm, we need a reduction in
the other direction, from that problem to fixed-width SAT, that controls the number of variables.
Set Splitting with sets of size at most k has such a reduction [CDL+16, Observation 3.6]: use one
Boolean variable per element to specify its side of the split. For each set, one clause requires at least
one of its variables to be true, and a second requires at least one to be false. The resulting k-CNF
has one variable per universe element, so for fixed k Theorem 1.1 gives subexponential time in the
universe size, up to a polynomial input-size factor.
[... linhas omitidas 327-412 do texto integral ...]
Theorem 1.1 invites a renewed search for algorithms for problems whose known hardness results
relied on ETH or SETH. The examples in Section 1.1.3 suggest both immediate consequences and
problems for which new algorithmic ideas are needed.
[... linhas omitidas 417-3623 do texto integral ...]
Appendix C. Additional Consequences of Refuting ETH
Theorem 1.1 gives a circuit lower bound and subexponential-time algorithms for inverting Boolean
maps with constant output locality. The fixed-density case gives the quantitative circuit lower bound
in Corollary 1.4. Both circuit arguments use only the decision version of our 3-SAT algorithm. Exact
preimage counting uses its full counting guarantee.
C.1. Circuit lower bounds for ENP. For the qualitative bound below, write SIZE(O(n)) for the
languages having nonuniform circuits with O(n) bounded-fan-in AND, OR, and NOT gates.
Corollary C.1. We have
ENP ⊈ SIZE(O(n)).
Proof. Williams proved that if ETH is false, then ENP does not have linear-size circuits [Wil13,
Theorem 6.1]. Apply this implication to the deterministic subexponential-time 3-SAT algorithm
[... linhas omitidas 3641-3706 do texto integral ...]
C.2. Inverting Boolean maps with constant output locality. Fix a constant d. Consider a
Boolean map G : {0, 1}n → {0, 1}m whose ith output bit has the form
G(⃗x)i = gi(⃗x|Si), Si ⊆ [n], |Si| ⩽ d.
The input description of G lists the sets Si and the truth tables of the Boolean functions gi. Thus
each output inspects only constantly many input bits, although the sets Si may overlap arbitrarily.
Given a target ⃗b ∈ {0, 1}m, inversion asks for any ⃗x with G(⃗x) = ⃗b.
Corollary C.2. For every fixed d and n ⩾ 20, the number |G−1(⃗b)| can be computed exactly, and a
preimage can be found whenever one exists, in deterministic time
(n + m)Od(1)2Od(ρ(n))
and space (n + m)Od(1).
[... linhas omitidas 3723-4654 do texto integral ...]
[CCK+20] Parinya Chalermsook, Marek Cygan, Guy Kortsarz, Bundit Laekhanukit, Pasin Manurangsi, Danupon
Nanongkai, and Luca Trevisan. From Gap-Exponential Time Hypothesis to Fixed Parameter Tractable
Inapproximability: Clique, Dominating Set, and More. SIAM Journal on Computing 49(4), 2020, 772–810.
Conference version in FOCS 2017. 4
[CW21] Timothy M. Chan and R. Ryan Williams. Deterministic APSP, Orthogonal Vectors, and More: Quickly
Derandomizing Razborov–Smolensky. ACM Transactions on Algorithms 17(1), Article 2, 2021, 1–14.
Authors’ manuscript, Theorems 1.6 and 2.5. 4, 36
[CHKX06] Jianer Chen, Xiuzhen Huang, Iyad A. Kanj, and Ge Xia. Strong Computational Lower Bounds via
Parameterized Complexity. Journal of Computer and System Sciences 72(8), 2006, 1346–1367. 5
[CLWYY25] Zongchen Chen, Aditya Lonkar, Chunyang Wang, Kuan Yang, and Yitong Yin. Counting Random
```

## B. Estado de verificacao declarado (extrato de lean/formalization.yaml, T-270, sha256 0fc47b12...3a6da, extrato do catalogo Lean)

```yaml
status:
  scope: "Partial progress."
  # Entries use source-qualified declaration names and the files containing them.

    - comparator_config: ComparatorChallenges/HodgeConjectureCMAbelianVarieties/main.json
      declaration: HodgeCM.hodge_conjecture_for_cm_abelian_varieties
      file: ComparatorChallenges/HodgeConjectureCMAbelianVarieties/Solution.lean

    - comparator_config: ComparatorChallenges/SubexponentialSAT.json
      declaration: OAI.Algorithms.SubexponentialSAT.SqrtLogSpace.exact_count_and_sat
      file: OAI/Algorithms/SubexponentialSAT/SqrtLogSpace/Final.lean

review:
  status: unchecked
```
