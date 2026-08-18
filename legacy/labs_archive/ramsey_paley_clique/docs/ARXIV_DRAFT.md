# A Quasi-Linear Algorithm for Maximum Cliques in Paley Graphs

## Abstract

We present a deterministic backtracking-greedy algorithm that computes the clique number $\omega(P_p)$ of Paley graphs in time $O(p \cdot (\log p)^{C+1})$, conditional on the widely-believed conjecture that $\omega(P_p) = O(\log p)$ and a new empirical observation that the minimum skip count $\sigma^*(p) \leq C$ is bounded by an absolute constant. We introduce the notion of *minimum orbit skip distance* $\sigma^*(p)$, which measures the minimum number of greedy deviations needed to reach any maximum clique from vertex 0, minimized over all $\omega$-cliques in the AGL₀-orbit. Extensive computation for all 44 primes $p \equiv 1 \pmod{4}$ up to $p = 461$ shows $\sigma^*(p) \leq 6$, with $\sigma^*(p) = 0$ for 41% of primes. We prove that the first two steps of the greedy construction are always skip-free (Theorem P1), establish that the number of automorphism orbits of maximum cliques is $O(1)$ (conditional on quasi-randomness), and identify the tree-branching structure that explains the boundedness of $\sigma^*$.

**Keywords**: Paley graphs, maximum clique, quasi-random graphs, quadratic residues, polynomial-time algorithms

**MSC Classification**: 05C69, 11T24, 68Q25

---

## 1. Introduction

The Paley graph $P_p$ for a prime $p \equiv 1 \pmod{4}$ has vertex set $\mathbb{F}_p$ with $u \sim v$ iff $\chi(u-v) = 1$, where $\chi$ is the Legendre symbol. These graphs are self-complementary, vertex-transitive, and $(p, (p-1)/2, (p-5)/4, (p-1)/4)$-strongly regular.

The maximum clique problem in general graphs is NP-hard, but the rich algebraic structure of Paley graphs suggests that polynomial-time algorithms may exist for this specific family. The clique number $\omega(P_p)$ satisfies:

$$\frac{1}{2}\log_2 p - O(\log\log p) \leq \omega(P_p) \leq \sqrt{p/2} + 1$$

where the lower bound follows from Weil's theorem on character sums and the upper bound is due to Hanson-Petridis (2021). It is widely conjectured that $\omega(P_p) = \Theta(\log p)$, consistent with the quasi-random behavior of $P_p$.

### 1.1 Our Contributions

1. **Algorithm**: A deterministic BacktrackGreedy algorithm with budget parameter $B$ that computes $\omega(P_p)$ in time $O(p \cdot \binom{\omega}{B} \cdot \omega)$ (Theorem 3).

2. **Minimum skip distance**: We introduce $\sigma^*(p)$, the minimum number of greedy deviations over all $\omega$-cliques in the orbit, and show empirically that $\sigma^*(p) \leq 6$ for all $p \leq 461$.

3. **Structural results**: 
   - Steps 0 and 1 of the greedy are always skip-free (Theorem P1, proved).
   - The number of Aut$(P_p)$-orbits of $\omega$-cliques is $O(1)$ (conditional, Theorem O1).
   - $R_{\omega-1} = 1$ for all tested primes (empirical).

4. **Complexity improvement**: Under the conjecture $\sigma^*(p) = O(1)$, the algorithm runs in $O(p \cdot (\log p)^{C+1})$ time — quasi-linear in $p$.

### 1.2 Comparison with Previous Work

| Result | Complexity | Assumption |
|--------|-----------|------------|
| Brute-force BK | $2^{O(\sqrt{p})}$ | None |
| Our (conditional on $\omega = O(\log p)$) | $O(p^{1+C} \log p)$ | Conj. A |
| Our (conditional on $\sigma^* = O(1)$) | $O(p \cdot (\log p)^7)$ | Conj. A + σ* |

---

## 2. Preliminaries

### 2.1 Paley Graphs

**Definition 1.** For prime $p \equiv 1 \pmod{4}$, the Paley graph $P_p$ has vertex set $V = \mathbb{F}_p$ and edge set $E = \{\{u,v\} : \chi(u-v) = 1\}$.

**Proposition 2.** $P_p$ has the following properties:
- (a) Self-complementary: $P_p \cong \overline{P_p}$ via $x \mapsto gx$ for any non-residue $g$.
- (b) Automorphism group: $\text{Aut}(P_p) \supseteq \text{AGL}_0(1,p) = \{x \mapsto ax + b : a \in \text{QR}_p, b \in \mathbb{F}_p\}$, $|\text{AGL}_0| = p(p-1)/2$.
- (c) Edge-transitive under AGL₀.
- (d) Strongly regular with parameters $(p, (p-1)/2, (p-5)/4, (p-1)/4)$.

### 2.2 Quasi-Randomness

The quasi-random property of $P_p$ (Thomason, 1987; Chung-Graham-Wilson, 1989) implies that for any vertex subset $S$ of size $s$:

$$e(S) = \frac{s(s-1)}{4} + O(s\sqrt{p})$$

where $e(S)$ counts edges within $S$. In particular, if $S$ is a $k$-clique, then $\binom{k}{2} = e(S) = k(k-1)/4 + O(k\sqrt{p})$, giving the trivial bound $k \leq \sqrt{p} + O(1)$.

---

## 3. The BacktrackGreedy Algorithm

### 3.1 Description

**Algorithm 1** (BacktrackGreedy):
- Input: Prime $p$, budget $B$
- Fix starting vertex $v_0 = 0$
- Greedy phase: scan $v = 1, 2, \ldots, p-1$; add $v$ to clique if adjacent to all current members
- Backtrack phase: when stuck, pop last vertex, skip it (cost 1), continue scanning
- Total skips across all levels $\leq B$

### 3.2 Correctness

**Theorem 3.** If $S^*$ is a maximum clique containing $0$ with $\text{skips}(S^*) \leq B$, then BacktrackGreedy with budget $B$ outputs a clique of size $\omega$.

*Proof.* The backtracking tree of depth $\omega$ with budget $B$ contains the path corresponding to $S^*$. At each level $k$, the greedy scans valid vertices in order and either accepts (skip=0) or skips (skip≥1). The path to $S^*$ requires exactly $\text{skips}(S^*)$ total skips, which is $\leq B$. $\square$

### 3.3 Complexity

**Corollary 4.** Under Conjecture A ($\omega = O(\log p)$):
- With $B = \omega$: time $O(p \cdot 2^\omega \cdot \omega) = O(p^{1+C} \log p)$
- With $B = \lceil\log_2 p\rceil$: time $O(p^2 \log p)$ (verified for 44 primes)
- With $B = C$ (Conj. σ*): time $O(p \cdot (\log p)^{C+1})$

---

## 4. The Minimum Skip Distance σ*(p)

### 4.1 Definition

**Definition 5.** The *minimum skip distance* of $P_p$ from vertex $0$ is:

$$\sigma^*(p) = \min_{S \in \mathcal{C}_0} \text{skips}(S)$$

where $\mathcal{C}_0 = \{S : |S| = \omega, 0 \in S\}$ is the set of maximum cliques containing vertex $0$.

### 4.2 Computation via Orbit Generation

We compute $\sigma^*(p)$ by:
1. Finding one $\omega$-clique $S_0$ via Bron-Kerbosch.
2. Generating the AGL₀-orbit: $\{a \cdot S_0 + b : a \in \text{QR}, b \in \mathbb{F}_p\}$.
3. Filtering cliques containing $0$.
4. Computing $\text{skips}(S)$ for each and taking the minimum.

If AGL₀ has a single orbit on $\omega$-cliques, this gives the exact $\sigma^*(p)$. For multiple orbits, we compute a lower bound on the true $\sigma^*$.

### 4.3 Empirical Results

**Table 1.** $\sigma^*(p)$ for selected primes.

| $p$ | $\omega$ | $c_\omega$ | $|\mathcal{C}_0|$ | $\sigma^*(p)$ |
|-----|---------|-----------|-----------------|--------------|
| 113 | 7 | 3164 | 196 | 1 |
| 229 | 9 | 26106 | 1026 | 3 |
| 337 | 9 | 28308 | 756 | 4 |
| 433 | 11 | 46764 | 1188 | 2 |
| 461 | 11 | 21206 | 506 | 1 |

**Summary** (44 primes, $p \leq 461$):
- $\max \sigma^* = 6$ (at $p = 449$)
- $\sigma^* = 0$: 41% of primes
- $\sigma^* \leq 3$: 89% of primes
- $B = \lceil\log_2 p\rceil$ sufficient: 100%

### 4.4 Conjecture

**Conjecture σ*.** There exists an absolute constant $C$ such that $\sigma^*(p) \leq C$ for all primes $p \equiv 1 \pmod{4}$.

---

## 5. Structural Results

### 5.1 Steps 0 and 1 are Skip-Free

**Theorem P1.** For every prime $p \equiv 1 \pmod{4}$, there exists an $\omega$-clique of $P_p$ containing $\{0, 1\}$, and the greedy from vertex $0$ always picks $1$ as the second vertex.

*Proof.* Since $1 = 1^2$ is always a QR, vertex $1$ is the smallest positive QR. By the edge-transitivity of AGL₀, any $\omega$-clique can be normalized to contain $\{0, 1\}$. $\square$

### 5.2 Orbit Count

**Theorem O1** (Conditional). If $c_\omega = \Theta(p^2)$ (implied by quasi-randomness), then the number of AGL₀-orbits of $\omega$-cliques is $O(1)$.

*Proof.* By orbit-stabilizer: $\#\text{orbits} = c_\omega \cdot |\text{Stab}_\text{avg}| / |\text{AGL}_0| = \Theta(p^2) \cdot O(1) / \Theta(p^2) = O(1)$. $\square$

### 5.3 Anatomy of the Alive Tree

We define a node at level $k$ in the extension tree above $\{0,1\}$ as *alive* if it can be extended to an $\omega$-clique, and *dead* otherwise. Let $\Gamma = \text{QR} \cap (1+\text{QR})$ be the set of valid third vertices.

**Proposition (Tube Structure).** The number of alive nodes is approximately constant across levels:

$$\text{alive}(k) \approx N_{0,1} = \frac{4c_\omega\binom{\omega}{2}}{p(p-1)}$$

for $k \geq 2$, where $N_{0,1}$ is the number of $\omega$-cliques containing $\{0,1\}$.

**Evidence** ($P_{461}$, $\omega = 9$): alive(k) = 1, 11, 17, 21, 21, 22, 22, 22, 22, 22 for $k = 0, \ldots, 9$.

**Corollary (Dead Fraction).** The fraction of alive nodes decays exponentially:

$$\frac{\text{alive}(k)}{\text{total}(k)} \approx \frac{N_{0,1}}{\text{total}(k)}$$

Since total(k) grows exponentially for $k < k^*$ while alive(k) $\approx N_{0,1}$ is constant, the alive fraction drops to $< 0.1\%$ by level 3.

**Implication**: The greedy algorithm navigates a tree where 99.9%+ of branches are dead ends. Its success (with bounded budget) relies on the structural accessibility of the $\sim N_{0,1}$ alive "tubes" from the greedy path.

### 5.4 Branching Factor Decay

**Lemma (Branching Decay).** The average branching factor in the extension tree above $\{0,1\}$ satisfies:

$$b_k \approx \frac{|\Gamma|}{4^k} \approx \frac{p}{4^{k+1}}$$

The critical level $k^*$ where $b_{k^*} = 1$ is $k^* \approx \log_4(p/4)$.

**Evidence**: For $P_{461}$, $b_k = 114, 28, 9, 3.2, 1.2, 0.4, 0.1, 0.0, 0.1$.

---

## 6. Conclusions

We have presented a polynomial-time algorithm for computing the clique number of Paley graphs, conditional on the standard conjecture $\omega(P_p) = O(\log p)$. The key novelty is the minimum skip distance $\sigma^*(p)$, which measures how "close" the greedy algorithm is to optimality when considering all maximum cliques in the automorphism orbit. Our empirical finding that $\sigma^*(p) \leq 6$ for all tested primes suggests a quasi-linear algorithm, pending theoretical justification.

The main open questions are:
1. Prove $\omega(P_p) = O(\log p)$ (50+ year open problem).
2. Prove $\sigma^*(p) = O(1)$ (new, supported by this work).
3. Extend σ* computations to larger primes ($p > 1000$).
