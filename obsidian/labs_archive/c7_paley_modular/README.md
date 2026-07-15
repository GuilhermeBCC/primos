# Modularity of 7-Cliques ($c_7$) in Paley Graphs

This laboratory is dedicated to the arithmetic and modularity of the 7-clique count $c_7(P_p)$ in Paley graphs $P_p$ for primes $p \equiv 1 \pmod 4$.

---

## 1. Mathematical Framework and Clique Reduction

Using the edge-transitivity of the Paley graph under the affine group $\mathrm{AGL}_0(\mathbb{F}_p)$, the count of 7-cliques reduces to the count of 5-cliques in the common neighborhood of an edge:
$$ c_7(P_p) = \frac{p(p-1)}{42} c_5(\Gamma) $$
where $\Gamma = N(0) \cap N(1)$ and $c_5(\Gamma)$ is the count of 5-cliques in the subgraph induced on $\Gamma$.

---

## 2. Walsh-Hadamard Decomposition of $c_5(\Gamma)$

The indicator function of a 5-clique in $\Gamma$ consists of:
* $5$ vertex-membership indicators: $\prod_{i=1}^5 \frac{(1+\chi(v_i))(1+\chi(v_i-1))}{4}$ (contributing $10$ character factors).
* $10$ edge indicators for the pairs in $K_5$: $\prod_{1 \le i < j \le 5} \frac{1+\chi(v_i-v_j)}{2}$ (contributing $10$ character factors).

Expanding this product of $20$ character factors yields $2^{20} = 1,048,576$ character sums:
$$ 2^{20} \cdot 5! \cdot c_5(\Gamma) = \sum_{S=0}^{1048575} T_S $$
Under the action of the symmetric group $S_5$ permuting the 5 vertices, these $2^{20}$ subsets collapse to exactly **12,208 orbits**. 

Subtracting the polynomial components yields the weight-4 residual $W_5(p)$:
$$ W_5(p) = c_7(P_p) - \text{poly}(p, u, c_5, W_3) $$

---

## 3. The Vertical Moment Hierarchy of $E_{0,1,v}$

The modularity of $W_5(p)$ is governed by the Legendre elliptic curve family $E_{0,1,v}: Y^2 = X(X-1)(X-v)$ through its vertical moments. We define the following fundamental invariants:

### 1st Twisted Moment (Weight 2)
$$ \operatorname{invH} = \sum_{v=2}^{p-1} \chi(v^2-1) a_p(E_{0,1,v}) $$
This represents the first vertical moment of Legendre traces weighted by the quadratic residuacity of $v^2-1$.

### 2nd Twisted Moment (Weight 2/3)
$$ T_{q2} = \sum_{v=2}^{p-1} \chi(v^2-1) a_p(E_{0,1,v})^2 $$
This represents the second vertical moment of Legendre traces weighted by the same character $\chi(v^2-1)$.

### Gaussian Symmetric Square Twist (Weight 3)
$$ P_1^2 \times u = u \sum_{v=2}^{p-1} \chi(v+1) a_p(E_{0,1,v})^2 $$
This acouples the Symmetric Square trace $\operatorname{Sym}^2(E_{0,1,v}) \approx a_p^2 - p$ with the Gaussian integer norm $u = a^2 - b^2$.

### Gaussian Rankin-Selberg Twist (Weight 3)
$$ \text{ABC} \times u = u \sum_{x<y \in V} \chi(x-y) a_p(E_{0,1,x}) a_p(E_{0,1,y}) $$
where $V = \{v : \chi(v) = \chi(v-1) = 1\} = \Gamma$ is the eligible set.

---

## 4. Current Modularity Model (34-Term Regression)

The regression model on the 134-prime dataset ($p = 113$ to $1997$) includes:
* **Polynomial terms** in $p, u$ (16 terms).
* **Weight-2 elliptic moments** ($c_5$ scaled by polynomials, 5 terms).
* **Weight-3 Symmetric Square / Rankin-Selberg products** ($\text{invA}, \text{invB}, \text{invC}$ scaled by polynomials, 9 terms).
* **Twisted 1st and 2nd moments** ($T_{q2}$, $T_{q2} \cdot p$, and $\operatorname{invH} \times u$, 4 terms).

This 34-term model achieves:
* **Residual Growth**: $|res| \sim p^{0.64}$ (drastic reduction from the baseline $p^{0.93}$).
* **Max Residual**: $\approx 158,511$ at $p = 1997$ (compared to raw $c_7(1997) \approx 2.4 \times 10^9$).

The remaining growth exponent of $p^{0.64}$ indicates that additional weight-2 or weight-3 modular invariants are still missing to achieve a perfect integer fit (residual $\approx 0$).
