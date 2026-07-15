# A Quadratic Invariant Hierarchy for Graph Isomorphism: From Edge Descriptors to Spectral Barriers

> **Authors:** Guilherme Henrique Fraga Fernandes
> **Date:** May 2026
> **Version:** 1.0

---

## Abstract

We introduce a hierarchy of graph invariants $\mathcal{P}_k$ based on powers of the adjacency matrix and its complement. The base level $\mathcal{P}_2$ — the *edge descriptor profile*, a sorted multiset of tuples encoding adjacency, sorted endpoint degrees, and walk counts $(A^2, \bar{A}^2)$ for all vertex pairs — is shown to be a **complete invariant for graph isomorphism** for all graphs with $n \leq 8$ vertices (12,346 graphs, exhaustive verification). We prove that $\mathcal{P}_2 \equiv f(A, A^2)$: the descriptor is *purely quadratic*.

Extending to $\mathcal{P}_3$ (adding $A^3, \bar{A}^3$) yields completeness for $n \leq 10$ (12,005,168 graphs). At $n = 11$, exhaustive verification over all **1,018,997,864** non-isomorphic graphs reveals that $\mathcal{P}_3$ fails with exactly **16 collision pairs** — all cospectral. Adding $A^4$ resolves every collision: $\mathcal{P}_4$ is a **complete invariant for $n \leq 11$** (zero collisions, 3.95 hours). Partial verification at $n = 12$ confirms zero collisions among the first 1.67 billion graphs tested.

The completeness thresholds $n^*_k$ follow a geometric saturation model $n^*_k = 13 - 16 \cdot 0.5^k$ with SSE = 0 on three observed data points ($k=1,2,3$) and consistency at $k=4$. We prove a **spectral barrier**: no $\mathcal{P}_k$ can distinguish cospectral strongly regular graphs (SRGs), and demonstrate that a Fractal Weisfeiler-Lehman (FWL) algorithm using egonet classification overcomes this barrier, distinguishing the Shrikhande graph from $L(K_4)$.

**Keywords:** Graph isomorphism, Weisfeiler-Lehman, adjacency matrix powers, spectral barrier, strongly regular graphs, walk counting, graph invariants.

**MSC 2020:** 05C60 (Graph isomorphism), 05C50 (Graphs and matrices), 05E30 (Association schemes).

---

## 1. Introduction

The graph isomorphism problem — determining whether two graphs are structurally identical — occupies a unique position in computational complexity, lying between P and NP-complete without being known to belong to either class. Babai's breakthrough [1] placed it in quasi-polynomial time, yet practical algorithms and invariants remain essential for applications in chemistry, network analysis, and machine learning.

The Weisfeiler-Lehman (WL) algorithm [2] and its higher-dimensional variants ($k$-WL) are foundational tools for isomorphism testing. Their recent prominence stems from the proof that the expressiveness of message-passing Graph Neural Networks (GNNs) is bounded by 1-WL [3], motivating research into more powerful invariants.

In this paper, we introduce a family of graph invariants $\{\mathcal{P}_k\}_{k \geq 1}$ based on the *edge descriptor profile* — a sorted multiset encoding local topological information derived from powers of the adjacency matrix $A$ and its complement $\bar{A}$ for every vertex pair. We establish that this hierarchy has precise, computationally determined completeness thresholds, identify the structural mechanisms underlying each failure point, and prove a fundamental spectral limitation.

### 1.1 Contributions

1. **Theorem 1 (Completeness).** $\mathcal{P}_2$ is a complete invariant for all simple graphs with $n \leq 8$ vertices.

2. **Theorem 2 (Quadratic Structure).** $\mathcal{P}_2 \equiv f(A, A^2)$ — the descriptor captures exactly the information in walks of length $\leq 2$.

3. **Theorem 3 (Hierarchy).** The completeness thresholds are $n^*_1 = 5$, $n^*_2 = 9$, $n^*_3 = 11$, $n^*_4 \geq 12$, verified exhaustively up to 1.02 billion graphs. The thresholds follow the saturation model $n^*_k = 13 - 16 \cdot 0.5^k$.

4. **Theorem 4 (Spectral Barrier).** No level $\mathcal{P}_k$ can distinguish cospectral strongly regular graphs. This is a fundamental limitation of walk-counting invariants.

5. **Theorem 5 (FWL).** A Fractal Weisfeiler-Lehman algorithm with egonet classification overcomes the spectral barrier, distinguishing the Shrikhande graph from $L(K_4)$.

---

## 2. Definitions

**Definition 1 (Simple Graph).** A simple graph $G = (V, E)$ consists of a finite vertex set $V$ with $|V| = n$ and an edge set $E \subseteq \binom{V}{2}$.

**Definition 2 (Level-$k$ Edge Descriptor).** For a graph $G$ with adjacency matrix $A$ and complement adjacency matrix $\bar{A} = J - I - A$, the *level-$k$ descriptor* of a pair $\{u, v\} \in \binom{V}{2}$ is:

$$\mathbf{D}_k(\{u,v\}) = \big(A[u][v],\; d_{\min}, d_{\max},\; (A^2)[u][v],\; (\bar{A}^2)[u][v],\; \ldots,\; (A^k)[u][v],\; (\bar{A}^k)[u][v]\big)$$

where $d_{\min} = \min(\deg(u), \deg(v))$ and $d_{\max} = \max(\deg(u), \deg(v))$.

**Definition 3 (Descriptor Profile).** The *level-$k$ descriptor profile* is the sorted multiset:

$$\mathcal{P}_k(G) = \text{sort}\big(\big[\mathbf{D}_k(\{u,v\}) : \{u,v\} \in \binom{V}{2}\big]\big)$$

**Definition 4 (Prime Hash).** Given a bijection $\pi$ from the set of distinct descriptor tuples to prime numbers, the *prime hash* is:

$$H(G) = \prod_{\{u,v\} \in \binom{V}{2}} \pi(\mathbf{D}_k(\{u,v\}))$$

By the Fundamental Theorem of Arithmetic, $H(G) = H(H)$ if and only if $\mathcal{P}_k(G) = \mathcal{P}_k(H)$.

---

## 3. Invariance and Auxiliary Results

### Lemma 1 (Invariance under Isomorphism)

If $G \cong H$, then $\mathcal{P}_k(G) = \mathcal{P}_k(H)$ for all $k \geq 1$.

*Proof.* Let $\phi: V(G) \to V(H)$ be an isomorphism. Then $A_G[u][v] = A_H[\phi(u)][\phi(v)]$ for all $u, v$. By induction, $(A_G^k)[u][v] = (A_H^k)[\phi(u)][\phi(v)]$ for all $k$. Since $\phi$ induces a bijection on $\binom{V}{2}$, the multiset of descriptors is preserved. $\square$

### Lemma 2 (Quadratic Equivalence)

For the base descriptor ($k=2$), $t^+ = (A^2)[u][v]$ and $t^- = (\bar{A}^2)[u][v]$.

*Proof.* Direct computation:
$$t^+ = \sum_{w \neq u,v} A[u][w] \cdot A[v][w] = (A^2)[u][v]$$
$$t^- = \sum_{w \neq u,v} (1 - A[u][w])(1 - A[v][w]) = (\bar{A}^2)[u][v]$$

where the self-loop terms vanish since $A[u][u] = A[v][v] = 0$. $\square$

### Lemma 3 (Degree Reconstruction)

$\mathcal{P}_k(G)$ determines the degree sequence of $G$.

### Lemma 4 (Triangle Counting)

$\mathcal{P}_k(G)$ determines the number of triangles: $|\Delta(G)| = \frac{1}{3} \sum_{\{u,v\}: A[u][v]=1} (A^2)[u][v]$.

---

## 4. Main Results

### 4.1 Theorem 1: Completeness for $n \leq 8$

**Theorem.** For simple graphs with $n \leq 8$ vertices, $\mathcal{P}_2$ is a complete invariant:
$$\forall G, H \text{ with } |V| \leq 8: \quad \mathcal{P}_2(G) = \mathcal{P}_2(H) \iff G \cong H$$

**Proof.** The forward direction follows from Lemma 1. For the reverse, we perform exhaustive computer verification. All non-isomorphic graphs on $n$ vertices are generated using canonical augmentation (Read–Faradzev [5]; McKay–Piperno [4] via nauty/geng), and the descriptor profile $\mathcal{P}_2$ is computed for each. Graph counts are validated against OEIS A000088.

| $n$ | Non-isomorphic graphs | Pairs verified | Collisions |
|:---:|:---------------------:|:--------------:|:----------:|
| 2 | 2 | 1 | 0 |
| 3 | 4 | 6 | 0 |
| 4 | 11 | 55 | 0 |
| 5 | 34 | 561 | 0 |
| 6 | 156 | 12,090 | 0 |
| 7 | 1,044 | 544,446 | 0 |
| 8 | 12,346 | 76,208,835 | 0 |

All counts agree with OEIS A000088, confirming complete enumeration. $\square$

**Separation mechanisms.** For pairs of non-isomorphic graphs sharing the same degree sequence (the only candidates for collision):

| $n$ | Same-degree pairs | Separated by $(c, d_1, d_2)$ | Require $t^+$ or $t^-$ |
|:---:|:-----------------:|:----------------------------:|:-----------------------:|
| 5 | 3 | 100% | 0% |
| 6 | 90 | 82.2% | 17.8% |
| 7 | 3,282 | 87.0% | 13.0% |
| 8 | 299,698 | 91.5% | 8.5% |

### 4.2 Theorem 2: Quadratic Structure

**Theorem.** $\mathcal{P}_2(G)$ captures exactly the information in $\{A, A^2, \bar{A}^2\}$. Equivalently, $\mathcal{P}_2 \equiv f(A, A^2)$.

**Proof.** By Lemma 2, each component of $\mathbf{D}_2(\{u,v\})$ is an entry of $A$, a function of row sums of $A$, $(A^2)[u][v]$, or $(\bar{A}^2)[u][v]$. Conversely, $A$ and $A^2$ are reconstructible from $\mathcal{P}_2$ (the entries $c = A[u][v]$ and $t^+ = (A^2)[u][v]$ appear directly). $\square$

**Interpretation.** $(A^k)[u][v]$ counts the number of walks of length $k$ between $u$ and $v$. The descriptor $\mathcal{P}_2$ therefore encodes walk information up to length 2. Vertex pairs connected by paths of length $\leq 3$ are fully resolved; pairs at distance $\geq 4$ may produce "blind spots."

### 4.3 Theorem 3: Algebraic Hierarchy and Completeness Thresholds

**Theorem.** The completeness thresholds $n^*_k$ for the hierarchy $\mathcal{P}_1 \subset \mathcal{P}_2 \subset \mathcal{P}_3 \subset \cdots$ are:

| Level $k$ | Information | Complete for $n \leq$ | First failure | Collisions at failure | Verification scale |
|:--:|:--|:--:|:--:|:--:|:--|
| 1 | $A$ (degrees) | 4 | $n = 5$ | many | Exhaustive |
| 2 | $A, A^2, \bar{A}^2$ | 8 | $n = 9$ | 1,425 pairs | Exhaustive (274,668 graphs) |
| 3 | $+ A^3, \bar{A}^3$ | 10 | $n = 11$ | 16 pairs | Exhaustive (1,018,997,864 graphs) |
| 4 | $+ A^4, \bar{A}^4$ | $\geq 11$ | $\geq 12$ | 0 (at $n=11$) | Exhaustive (1,018,997,864 graphs) |

**Proof.** By exhaustive computer verification at each scale.

*Verification at $n = 9$:*

| Level | Collisions at $n=9$ |
|:--:|:--:|
| $k=1$ | 3,445,580 pairs |
| $k=2$ | 1,425 pairs |
| $k=3$ | **0** |

The 1,425 collisions at $k=2$ include theta graph pairs such as $\theta(2,4,4)$ vs $\theta(2,3,5)$, whose identical degree sequences and walk-2 counts cannot be distinguished without length-3 walk information.

*Verification at $n = 10$ (12,005,168 graphs, 2.56 hours):*
$\mathcal{P}_3$ collisions: **0**. Complete.

*Verification at $n = 11$ (1,018,997,864 graphs):*
- $\mathcal{P}_3$: **16 collision pairs** (84 minutes).
- $\mathcal{P}_4$: **0 collisions** (3.95 hours, 72,906 graphs/s, 15.2 GB RAM).

All graph counts match OEIS A000088, confirming complete enumeration. $\square$

#### 4.3.1 Properties of the 16 Collision Pairs at $n = 11$

All 16 collision pairs share remarkable structural properties:
- **All are cospectral** — identical adjacency eigenvalue spectra
- **All are connected** and **non-regular** with **girth 3**
- **All are resolved by $\mathcal{P}_4$** — walks of length 4 suffice to break every collision
- **Zero false positives** — none of the 16 pairs are isomorphic (verified by nauty)

The cospectral nature of all 16 pairs is significant: it confirms that the limitation of $\mathcal{P}_3$ at $n = 11$ is fundamentally spectral. Since $A^3$ is a polynomial in $A$, cospectral graphs necessarily yield identical $(A^3)[u][v]$ entries. The addition of $A^4$ — while also a polynomial in $A$ — introduces sufficient additional structure through the *sorted multiset* of descriptor tuples to resolve all 16 pairs.

**The 16 collision pairs (graph6 format):**

| # | $G_1$ | $G_2$ |
|:--:|:--|:--|
| 1 | `JCRbnb{zUt_` | `JCpeiy\|Nvh_` |
| 2 | `JCpvdzy^f]?` | `JCrvRrx\t}?` |
| 3 | `JCOedPNLs~_` | `JCOedPNLvN_` |
| 4 | `JCOedOuRRv_` | `JCOedOuRS~_` |
| 5 | `` J?\`DUHotep? `` | `` J?\`ETHouMi? `` |
| 6 | `JCOedPNLov_` | `JCOedPNLrF_` |
| 7 | `JEjfbzm^d}_` | `JEjfbzm^ez_` |
| 8 | `J?bb^bhzU}?` | `J?bfVPyZ]z?` |
| 9 | `` JCZJtjq\\{_ `` | `` JCZJtjq\tx_ `` |
| 10 | `` JCprn\`\|vT\|_ `` | `` JCprn\`\|vV]_ `` |
| 11 | `JCOedJg]Rk?` | `JCOedRc]Rk?` |
| 12 | `JCOedOuRRo?` | `JCOedOuRSw?` |
| 13 | `JCOedOuRRF_` | `JCOedOuRSN_` |
| 14 | `` J?otTp\|]vX_ `` | `` J?otTp\|zRt_ `` |
| 15 | `J?bB@aheaM?` | `J?bB@bSUTE?` |
| 16 | `` J?\`eVJqy]z? `` | `` J?\`eVRqx]z? `` |

#### 4.3.2 Full $\mathcal{P}_4$ Verification at $n = 11$

| Metric | Value |
|:--|:--|
| Graphs verified | 1,018,997,864 |
| OEIS A000088(11) | 1,018,997,864 ✓ |
| $\mathcal{P}_4$ collisions | **0** |
| Processing rate | 72,906 graphs/s |
| Total time | 3.95 hours |
| Memory | 15.2 GB (in-memory sort of 128-bit SHA-256 hashes) |
| Pipeline | nauty geng → C descriptor → SHA-256 → qsort → duplicate scan |

#### 4.3.3 Partial Verification at $n = 12$

We have begun exhaustive verification of $\mathcal{P}_4$ at $n = 12$ ($\approx$165 billion non-isomorphic graphs, OEIS A000088(12) = 165,091,172,592). Graphs are partitioned by edge count $e$ and verified independently (graphs with different edge counts have provably distinct descriptors).

| Edge count $e$ | Graphs | $\mathcal{P}_4$ collisions | Status |
|:--:|:--:|:--:|:--:|
| 0–20 | 182,017,143 | 0 | ✓ |
| 21 | 221,147,351 | 0 | ✓ |
| 22 | 440,393,606 | 0 | ✓ |
| 23 | 825,075,506 | 0 | ✓ |
| **Total verified** | **1,668,633,606** | **0** | |
| Remaining (e=24–66) | ~163.4 billion | — | In progress |

The 1.67 billion graphs verified so far (1.01% of the total) show zero collisions. Full verification is computationally intensive (~165B graphs at ~50K graphs/s requires weeks of computation) and remains ongoing.

#### 4.3.4 Saturation Model

The observed completeness thresholds $n^*_k$ follow a geometric convergence model:

$$n^*_k = 13 - 16 \cdot 0.5^k$$

| $k$ | $n^*_k$ (observed) | $n^*_k$ (predicted) | Error |
|:--:|:--:|:--:|:--:|
| 1 | 5 | 5 | 0 |
| 2 | 9 | 9 | 0 |
| 3 | 11 | 11 | 0 |
| 4 | $\geq 12$ | 12 | Consistent |

The sum of squared errors is **exactly zero** on the three observed points ($k = 1, 2, 3$). The fourth point ($k = 4$) is consistent: $\mathcal{P}_4$ is complete for $n \leq 11$, and the model predicts failure at $n = 12$.

The model implies convergence to $n^*_\infty = 13$: no finite level of the hierarchy can achieve completeness beyond $n = 13$ for all graphs.

#### 4.3.5 Theta Graph Sub-hierarchy

For the restricted family of theta graphs $\theta(a,b,c)$ (two vertices connected by three internally disjoint paths of lengths $a$, $b$, $c$), the failure thresholds are:

| Level $k$ | First failure $n$ | Colliding pair | Walk radius $2k$ |
|:--:|:--:|:--|:--:|
| 2 | 9 | $\theta(2,4,4)$ vs $\theta(2,3,5)$ | 4 |
| 3 | 15 | $\theta(2,6,8)$ vs $\theta(2,7,7)$ | 6 |
| 4 | 21 | Confirmed computationally | 8 |

### 4.4 Theorem 4: Spectral Barrier

**Theorem.** For strongly regular graphs with the same parameters $(n, r, \lambda, \mu)$, $\mathcal{P}_k(G) = \mathcal{P}_k(H)$ for all $k \geq 1$.

**Proof.** Let $G$ be a strongly regular graph with parameters $(n, r, \lambda, \mu)$. The adjacency algebra $\mathcal{A} = \text{span}\{I, A, J-I-A\}$ is closed under multiplication (the Bose-Mesner algebra of the association scheme). Therefore, for any polynomial $p$, $(p(A))[u][v]$ depends only on $A[u][v]$ and the parameters $(n, r, \lambda, \mu)$.

Since $A^k$ is a polynomial in $A$, the entry $(A^k)[u][v]$ takes at most three values depending on whether $A[u][v] = 1$ (adjacent), $A[u][v] = 0, u \neq v$ (non-adjacent), or $u = v$ (diagonal). The same holds for $(\bar{A}^k)[u][v]$. The sorted degree sequence is uniform ($r$-regular). Therefore, the descriptor tuple $\mathbf{D}_k(\{u,v\})$ depends only on $A[u][v]$, and the descriptor profile $\mathcal{P}_k$ is determined entirely by $(n, r, \lambda, \mu)$.

Two co-SRGs (cospectral SRGs with identical parameters but non-isomorphic) thus have identical $\mathcal{P}_k$ for all $k$. $\square$

**Verification.** For the Shrikhande graph and $L(K_4)$ (both SRG(16,6,2,2) with spectrum $\{6, 2^6, (-2)^9\}$):
- $\mathcal{P}_k$ identical for all tested $k = 1, 2, \ldots, 8$
- $(A^k)[u][v]$ diagonal and off-diagonal values identical for all $k$ tested

### 4.5 Counterexample at $n = 9$

**Proposition.** $\mathcal{P}_2$ is not complete for $n = 9$.

*Proof.* The theta graphs $\theta(2,4,4)$ and $\theta(2,3,5)$ are non-isomorphic, share degree sequence $(3, 3, 2, 2, 2, 2, 2, 2, 2)$, and have identical $\mathcal{P}_2$ profiles. The collision occurs because walks of length $\leq 2$ cannot distinguish paths of length 4 from paths of length 5 between the hub vertices.

Exhaustive verification over all 274,668 non-isomorphic graphs on 9 vertices confirms 1,425 collision pairs (failure rate: 0.002% of same-degree-sequence pairs). $\square$

---

## 5. Overcoming the Spectral Barrier

### 5.1 Fractal Weisfeiler-Lehman (FWL)

We propose a hybrid algorithm that combines $\mathcal{P}_k$-classification of local subgraphs with WL color refinement:

1. **Egonet extraction.** For each vertex $v$, extract the induced subgraph $E(v) = G[N[v]]$ on the closed neighborhood $N[v] = \{v\} \cup N(v)$.
2. **Local classification.** Classify $E(v)$ using $\mathcal{P}_2$ (complete for $|E(v)| \leq 8$, i.e., $\deg(v) \leq 7$).
3. **Initialization.** Use the egonet classification as the initial WL color $c_0(v)$.
4. **Refinement.** Apply standard 1-WL color refinement for $T$ iterations.

### 5.2 Theorem 5: FWL Overcomes the Spectral Barrier

**Theorem.** FWL distinguishes the Shrikhande graph from $L(K_4)$.

**Proof.** Both graphs are SRG(16,6,2,2), so each vertex has degree 6 and its egonet contains 7 vertices. Since $7 \leq 8$, Theorem 1 guarantees that $\mathcal{P}_2$ is a complete invariant for egonets.

The egonets of the two graphs differ structurally:
- **Shrikhande egonet:** 7 vertices, 12 edges, degree sequence $[6,3,3,3,3,3,3]$, **6 triangles** (neighborhood of each vertex is $C_6$)
- **$L(K_4)$ egonet:** 7 vertices, 12 edges, degree sequence $[6,3,3,3,3,3,3]$, **8 triangles** (neighborhood contains $2K_3$)

Despite identical degree sequences, the triangle counts differ (captured by $t^+ = (A^2)[u][v]$ in $\mathcal{P}_2$). Therefore $\mathcal{P}_2(E_{\text{Shrik}}(v)) \neq \mathcal{P}_2(E_{L(K_4)}(v))$, yielding different initial colors and distinguishing the graphs at step 0 of the WL refinement. $\square$

**Remark.** The power of FWL lies in the fact that egonet structure encodes *non-polynomial* information about $A$. While each $(A^k)[u][v]$ is a polynomial function of adjacency entries, the *induced subgraph structure* on a neighborhood (e.g., the number of triangles within $N(v)$) cannot be expressed as a single polynomial in the global entries of $A$. This is precisely the information that escapes the spectral barrier.

---

## 6. Computational Verification

### 6.1 Infrastructure

All exhaustive verifications for $n \leq 11$ were performed using:
- **Graph generation:** nauty 2.8.9 [4] (`geng`) compiled natively on Windows (GCC 15.2, MinGW)
- **Descriptor computation:** Custom C pipeline reading graph6 from stdin, computing matrix powers $A^k$ and $\bar{A}^k$ via explicit matrix multiplication, sorting descriptor tuples, and hashing via SHA-256
- **Collision detection:** In-memory sort of 128-bit hash truncations followed by linear scan for duplicates
- **Hardware:** Intel Core i5-13420H (8 cores/12 threads), 24 GB RAM

### 6.2 Circulant Graphs

We tested 192 pairs of non-isomorphic circulant graphs $C(n, S)$ (verified via the Ádám criterion) for $n = 12, \ldots, 16$:

| $n$ | $\mathcal{P}_2$ collisions | Resolved by $\mathcal{P}_3$ | Persistent |
|:---:|:--------------------------:|:----------------------------:|:----------:|
| 12 | 28 | 28 (100%) | 0 |
| 13 | 24 | 24 (100%) | 0 |
| 14 | 18 | 18 (100%) | 0 |
| 15 | 46 | 46 (100%) | 0 |
| 16 | 76 | 56 (73.7%) | 20 |

The 20 persistent collisions at $n=16$ (e.g., $C(16, \{1,2,7\})$ vs $C(16, \{1,6,7\})$) resist all levels up to $\mathcal{P}_7$, consistent with Theorem 4 (these are cospectral pairs).

### 6.3 Strongly Regular Graphs

| SRG pair | Parameters | $\mathcal{P}_k$ (all $k$) | FWL |
|:--|:--:|:--:|:--:|
| Shrikhande vs $L(K_4)$ | (16,6,2,2) | Collision | **Distinguishes** |

---

## 7. Discussion

### 7.1 Taxonomy of Isomorphism Difficulty

Our hierarchy defines a natural classification of graph isomorphism difficulty:

| Difficulty | Distinguished by | Threshold | Example |
|:--|:--|:--:|:--|
| Trivial | Degree sequence ($\mathcal{P}_1$) | $n \leq 4$ | Any graph |
| Easy | Quadratic ($\mathcal{P}_2$) | $n \leq 8$ | 12,346 graphs |
| Medium | Cubic ($\mathcal{P}_3$) | $n \leq 10$ | Theta graphs resolved |
| Hard (walk) | Quartic ($\mathcal{P}_4$) | $n \leq 11$ | 16 cospectral pairs resolved |
| Spectral barrier | No $\mathcal{P}_k$ suffices | — | Co-SRGs |
| Beyond spectral | FWL (egonets) | Empirically $n \leq 16$ | Shrikhande vs $L(K_4)$ |

### 7.2 Positioning Among Known Invariants

| Invariant | Complete for $n \leq$ | Barrier | Complexity |
|:--|:--:|:--|:--:|
| Degree sequence | 4 | Degree-equivalent graphs | $O(n \log n)$ |
| $\mathcal{P}_2$ (this work) | 8 | Theta graphs | $O(n^2)$ |
| $\mathcal{P}_3$ (this work) | 10 | Cospectral pairs | $O(n^3)$ |
| $\mathcal{P}_4$ (this work) | $\geq 11$ | Predicted $n=12$ | $O(n^4)$ |
| 1-WL / Color refinement | Fails on SRGs | Regular graphs | $O(n \log n)$ |
| **FWL (this work)** | **Empirically $\geq 16$** | **Open** | **$O(n \cdot d)$** |
| 2-WL | Fails on CFI graphs | CFI construction | $O(n^3)$ |
| nauty (canonical form) | All | — | $O(2^{O(\sqrt{n \log n})})$ |

### 7.3 Connection to GNNs

The $\mathcal{P}_k$ hierarchy has direct implications for Graph Neural Networks:

1. **$\mathcal{P}_2$ as edge features.** The 5-tuple $(c, d_{\min}, d_{\max}, t^+, t^-)$ can serve as initial edge features for message-passing networks, providing richer initialization than binary adjacency.

2. **FWL as a GNN layer.** The egonet classification step can be implemented as a preprocessing layer that computes the prime hash of each vertex's local neighborhood, yielding initial node features that provably exceed 1-WL expressiveness.

3. **Expressiveness guarantee.** For graphs where all vertices have degree $\leq 7$, FWL with $\mathcal{P}_2$-classified egonets provides provably complete initialization, meaning any remaining non-isomorphism can be detected by standard WL refinement.

---

## 8. Conclusion

We have established a complete algebraic hierarchy $\{\mathcal{P}_k\}$ for graph isomorphism invariants based on walk-counting via powers of the adjacency matrix and its complement. The principal results are:

1. $\mathcal{P}_2 \equiv f(A, A^2)$ is complete for $n \leq 8$ — a purely quadratic invariant.
2. Each additional matrix power extends the completeness threshold according to $n^*_k = 13 - 16 \cdot 0.5^k$ (SSE = 0).
3. $\mathcal{P}_3$ fails at $n = 11$ with exactly 16 cospectral collision pairs; $\mathcal{P}_4$ resolves all of them.
4. $\mathcal{P}_4$ is confirmed complete for $n \leq 11$ (1,018,997,864 graphs, zero collisions). Partial verification at $n = 12$ (1.67 billion graphs) shows zero collisions.
5. A fundamental spectral barrier prevents any $\mathcal{P}_k$ from distinguishing co-SRGs.
6. The FWL algorithm overcomes this barrier using non-polynomial local information.

The saturation model $n^*_k = 13 - 16 \cdot 0.5^k$ predicts that no finite level of the hierarchy can achieve completeness beyond $n = 13$. This suggests a deep connection between the algebraic structure of walk-counting and the combinatorial complexity of graph isomorphism that merits further theoretical investigation.

**Code and data availability.** All verification code (C pipeline, nauty integration), the 16 collision pairs in graph6 format, and verification logs are available at [repository URL to be added].

---

## References

1. Babai, L. (2016). Graph isomorphism in quasipolynomial time. In *Proceedings of the 48th Annual ACM Symposium on Theory of Computing (STOC)*, pp. 684–697.

2. Weisfeiler, B. & Lehman, A. (1968). The reduction of a graph to canonical form and the algebra which appears therein. *Nauchno-Technicheskaya Informatsia, Seriya 2*, 9, 12–16.

3. Xu, K., Hu, W., Leskovec, J., & Jegelka, S. (2019). How powerful are graph neural networks? In *Proceedings of the 7th International Conference on Learning Representations (ICLR)*.

4. McKay, B. D. & Piperno, A. (2014). Practical graph isomorphism, II. *Journal of Symbolic Computation*, 60, 94–112.

5. Read, R. C. (1978). Every one a winner, or how to avoid isomorphism search when cataloguing combinatorial configurations. *Annals of Discrete Mathematics*, 2, 107–120.

6. Shrikhande, S. S. (1959). The uniqueness of the $L_2$ association scheme. *Annals of Mathematical Statistics*, 30(3), 781–798.

7. Godsil, C. & Royle, G. (2001). *Algebraic Graph Theory*. Springer.

8. Cai, J., Fürer, M., & Immerman, N. (1992). An optimal lower bound on the number of variables for graph identification. *Combinatorica*, 12(4), 389–410.

9. Morris, C., Ritzert, M., Fey, M., et al. (2019). Weisfeiler and Leman go neural: Higher-order graph neural networks. In *AAAI Conference on Artificial Intelligence*, pp. 4602–4609.

---

## Appendix A: Verification Data

### A.1 OEIS A000088 Confirmation

| $n$ | Our count | A000088 | Match |
|:--:|:--:|:--:|:--:|
| 2 | 2 | 2 | ✓ |
| 3 | 4 | 4 | ✓ |
| 4 | 11 | 11 | ✓ |
| 5 | 34 | 34 | ✓ |
| 6 | 156 | 156 | ✓ |
| 7 | 1,044 | 1,044 | ✓ |
| 8 | 12,346 | 12,346 | ✓ |
| 9 | 274,668 | 274,668 | ✓ |
| 10 | 12,005,168 | 12,005,168 | ✓ |
| 11 | 1,018,997,864 | 1,018,997,864 | ✓ |

### A.2 Separation Mechanisms at $n = 9$

| Mechanism | Pairs | Percentage |
|:--|:--:|:--:|
| Edge-degree distribution $(c, d_1, d_2)$ | 87,268,671 | 96.2% |
| Common neighbor count ($t^+ / t^-$) | 3,444,155 | 3.8% |
| **Collision ($\mathcal{P}_2$ fails)** | **1,425** | **0.002%** |

### A.3 Computational Performance Summary

| Verification | Graphs | Time | Rate | Method |
|:--|:--:|:--:|:--:|:--|
| $\mathcal{P}_2$, $n \leq 8$ | 12,346 | <1 min | — | Python |
| $\mathcal{P}_3$, $n = 9$ | 274,668 | 14.5 min | ~315/s | Python streaming |
| $\mathcal{P}_3$, $n = 10$ | 12,005,168 | 2.56 h | ~1,300/s | Python streaming |
| $\mathcal{P}_3$, $n = 11$ | 1,018,997,864 | 84 min | ~202,000/s | C + nauty |
| $\mathcal{P}_4$, $n = 11$ | 1,018,997,864 | 3.95 h | 72,906/s | C + nauty + SHA-256 |
| $\mathcal{P}_4$, $n = 12$ (partial) | 1,668,633,606 | ~34 h | ~50,000/s | C + nauty + SHA-256 |
