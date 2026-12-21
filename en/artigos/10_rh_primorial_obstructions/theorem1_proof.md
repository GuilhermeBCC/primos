# Theorem 1 (Parseval No-Go) — Statement and Proof

*(English translation of `artigos/10_rh_primorial_obstructions/theorem1_proof.md`. Formulas, file names and ids unchanged.)*

> **Paper 10, §3.** Complete, self-contained proof. Rigor R4 (proof). Numerical validation in
> `experiments/exp04_parseval_identity.js`. On originality, see §5 (the identity is classical;
> the contribution is the **use as an obstruction theorem**).

---

## 1. Notation

Fix a modulus $q\ge 3$ (in our case, a **primorial** $q=N_k=\prod_{i\le k}p_i$).

| symbol | definition |
|---|---|
| $\Lambda$ | von Mangoldt function |
| $\psi(x)=\sum_{n\le x}\Lambda(n)$ | Chebyshev |
| $\Delta(x)=\psi(x)-x$ | global error |
| $\psi(x;q,a)=\sum_{n\le x,\ n\equiv a\,(q)}\Lambda(n)$ | Chebyshev in a progression |
| $\psi(x,\chi)=\sum_{n\le x}\chi(n)\Lambda(n)$ | sum twisted by $\chi$ |
| $\chi_0$ | principal character mod $q$ |
| $\sum_a^{*}$ | sum over $a\in(\mathbb Z/q\mathbb Z)^{*}$ ($\varphi(q)$ terms) |
| $\delta_q(x)=\sum_{p\mid q}\ \sum_{m\ge1,\ p^m\le x}\log p$ | mass of the primes dividing $q$ |

Note that $\delta_q(x)=\sum_{p\mid q}(\log p)\lfloor \log_p x\rfloor \le \omega(q)\log x = O_q(\log x)$.

**Central object — the fixed-modulus variance:**
$$V_q(x)\ :=\ \sum_{a}^{*}\Big|\psi(x;q,a)-\frac{x}{\varphi(q)}\Big|^{2}.$$

The "primorial variance conjecture" is the hope that the CRT structure of a primorial $q$ forces
$V_q(x)\ll_q x(\log x)^{B}$ — and that RH then falls "for free". Theorem 1 shows that this is not a shortcut.

---

## 2. Lemma (decomposition by characters)

**Lemma.** For $(a,q)=1$:
$$\text{(i)}\quad \psi(x;q,a)=\frac{1}{\varphi(q)}\sum_{\chi \bmod q}\bar\chi(a)\,\psi(x,\chi),
\qquad\qquad
\text{(ii)}\quad \psi(x,\chi_0)=\psi(x)-\delta_q(x).$$

*Proof.* (i) is the orthogonality of the characters of $(\mathbb Z/q\mathbb Z)^{*}$: for $(n,q)=1$,
$\frac{1}{\varphi(q)}\sum_\chi \bar\chi(a)\chi(n)=\mathbb 1[n\equiv a\ (q)]$; multiply by $\Lambda(n)$ and sum over $n\le x$
(the $n$ with $(n,q)>1$ are annihilated by every $\chi$).
(ii) $\chi_0(n)=\mathbb 1[(n,q)=1]$, hence $\psi(x,\chi_0)=\sum_{n\le x,(n,q)=1}\Lambda(n)$, which is $\psi(x)$ minus the
contribution of the powers $p^m\le x$ with $p\mid q$ — that is, $\delta_q(x)$. $\square$

---

## 3. Theorem 1 (Parseval identity — **exact**)

> **Theorem 1.** For every $q\ge3$ and every $x\ge2$,
> $$\boxed{\ V_q(x)\;=\;\underbrace{\frac{\big(\Delta(x)-\delta_q(x)\big)^{2}}{\varphi(q)}}_{\chi_0\text{ term}\ \to\ \textbf{RH}}\;+\;\underbrace{\frac{1}{\varphi(q)}\sum_{\chi\neq\chi_0}\big|\psi(x,\chi)\big|^{2}}_{\text{non-principal characters}\ \to\ \textbf{GRH}}\ }\tag{$\star$}$$
> with $\delta_q(x)=O_q(\log x)$. **There is no error term:** ($\star$) is an exact identity.

**Proof.** Write $E_q(a):=\psi(x;q,a)-x/\varphi(q)$. By Lemma (i), and using $\bar\chi_0(a)=1$ for $(a,q)=1$,
$$E_q(a)=\frac{1}{\varphi(q)}\sum_{\chi}\bar\chi(a)\psi(x,\chi)-\frac{x}{\varphi(q)}
=\sum_{\chi}c_\chi\,\bar\chi(a),$$
where we absorbed the $-x/\varphi(q)$ into the principal coefficient:
$$c_{\chi_0}=\frac{\psi(x,\chi_0)-x}{\varphi(q)}\overset{\text{Lemma (ii)}}{=}\frac{\Delta(x)-\delta_q(x)}{\varphi(q)},
\qquad c_\chi=\frac{\psi(x,\chi)}{\varphi(q)}\ \ (\chi\neq\chi_0).$$

That is, $(c_\chi)_\chi$ is the Fourier transform of $E_q$ on the finite abelian group $(\mathbb Z/q\mathbb Z)^{*}$.
Applying the orthogonality relation $\sum_a^{*}\bar\chi(a)\chi'(a)=\varphi(q)\,\mathbb 1[\chi=\chi']$ (Plancherel):
$$V_q(x)=\sum_a^{*}\Big|\sum_\chi c_\chi\bar\chi(a)\Big|^{2}
=\sum_{\chi,\chi'}c_\chi\overline{c_{\chi'}}\sum_a^{*}\bar\chi(a)\chi'(a)
=\varphi(q)\sum_\chi|c_\chi|^{2}.$$
Separating $\chi_0$ and substituting the $c_\chi$:
$$V_q(x)=\varphi(q)\left[\frac{(\Delta-\delta_q)^2}{\varphi(q)^2}+\sum_{\chi\neq\chi_0}\frac{|\psi(x,\chi)|^2}{\varphi(q)^2}\right]
=\frac{(\Delta-\delta_q)^2}{\varphi(q)}+\frac{1}{\varphi(q)}\sum_{\chi\neq\chi_0}|\psi(x,\chi)|^2. \qquad\square$$

**Numerical verification** (`exp04_parseval_identity.js`, $x=10^{6}$, **primorial** moduli; relative error $<10^{-9}$
in all cases — ($\star$) is exact, not asymptotic):

| $q$ | $\varphi(q)$ | $V_q(x)$ | $\chi_0$ term | characters term | **% in $\chi_0$** |
|---:|---:|---:|---:|---:|---:|
| $30=5\#$ | 8 | $3.667\times10^{5}$ | $2.561\times10^{4}$ | $3.411\times10^{5}$ | **6.983%** |
| $210=7\#$ | 48 | $1.393\times10^{6}$ | $4.529\times10^{3}$ | $1.388\times10^{6}$ | **0.325%** |
| $2310=11\#$ | 480 | $3.063\times10^{6}$ | $4.765\times10^{2}$ | $3.062\times10^{6}$ | **0.016%** |

The last column is Corollary 2 in quantitative form: the $\chi_0$ term — **the only one that sees RH** — carries
a fraction of the variance that **collapses** as $q$ grows primorially (7% → 0.3% → 0.016%). Practically
all the mass of $V_q$ lives in the non-principal characters. Controlling $V_q$ is, in essence, controlling
$\varphi(q)-1$ $L$-functions: it is a **GRH** statement, with RH appearing only as a residue of negligible
measure. The route is not "cheaper RH" — it is GRH in disguise.

*(Detail of the check: we use $\sum_\chi|\psi(x,\chi)|^2=\varphi(q)\sum_a^{*}\psi(x;q,a)^2$, also by
orthogonality, which dispenses with building the character table.)*

---

## 4. Corollaries

### Corollary 1 (the conjecture **implies** RH)
*If $V_q(x)\ll_q x(\log x)^{B}$ for some fixed $q$ and some $B$, then RH holds.*

**Proof.** Summing Lemma (ii) over residues, $\sum_a^{*}E_q(a)=\big(\psi(x)-\delta_q(x)\big)-x=\Delta(x)-\delta_q(x)$.
By Cauchy–Schwarz over the $\varphi(q)$ terms,
$$|\Delta(x)-\delta_q(x)|\ \le\ \sqrt{\varphi(q)}\Big(\sum_a^{*}|E_q(a)|^2\Big)^{1/2}=\sqrt{\varphi(q)\,V_q(x)}\ \ll_q\ x^{1/2}(\log x)^{B/2}.$$
Since $\delta_q(x)=O_q(\log x)$, it follows that $\Delta(x)=O_{q,\varepsilon}(x^{1/2+\varepsilon})$, and by the von Koch criterion, RH. $\square$

*(Alternatively: the same bound comes directly from ($\star$), discarding the $\chi\neq\chi_0$ terms, which are $\ge0$.)*

### Corollary 2 (the conjecture is **equivalent to RH $\wedge$ GRH** — hence, not a shortcut)
*For fixed $q$, $V_q(x)\ll_q x(\log x)^{B}$ (some $B$) $\iff$ RH $\wedge$ GRH$(\bmod\ q)$.*

**Proof.** ($\Rightarrow$) In ($\star$) the two blocks are **non-negative**, so each is $\ll x(\log x)^B$:
- from the $\chi_0$ block: $\Delta(x)\ll_q x^{1/2}(\log x)^{B/2}\Rightarrow$ **RH** (Corollary 1);
- from the characters block: for **each** $\chi\neq\chi_0$, $|\psi(x,\chi)|^2\le \varphi(q)\,V_q(x)$, that is
  $|\psi(x,\chi)|\ll_q x^{1/2}(\log x)^{B/2}$, which is the **GRH** criterion for $L(s,\chi)$.

($\Leftarrow$) Under RH $\wedge$ GRH$(\bmod\,q)$, $|\psi(x,\chi)|\ll x^{1/2}\log^2 x$ for every $\chi$, and ($\star$) gives
$V_q(x)\ll_q x\log^4 x$. $\square$

> **Consequence.** The fixed-modulus variance route is not a path *to* RH: it is
> **strictly stronger** than RH (it also asks GRH for all $\varphi(q)-1$ non-principal characters).
> Proving the conjecture would require the analytic input that one wanted to avoid — and more.

### Corollary 3 (No-Go: **no** primorial reorganization reduces $V_q$)
The passage $\big(\psi(x;q,a)\big)_{a}\ \longmapsto\ \big(\psi(x,\chi)\big)_{\chi}$ is, up to the factor $\sqrt{\varphi(q)}$,
a **unitary** transformation between $L^2\big((\mathbb Z/q\mathbb Z)^{*}\big)$ and its dual — it is the step "$V_q=\varphi(q)\sum_\chi|c_\chi|^2$"
of the proof. Since $V_q$ is (the square of) the $L^2$ norm of the error vector, it is **invariant** under any unitary
change of basis — in particular under any reindexing, grouping or CRT factorization of the residues.

Therefore the primorial structure of $q$ **cannot** reduce the variance: it only rewrites the same norm in a
different basis. This explains — and makes predictable, not accidental — the empirical observation
$\sigma_{\text{eff}}(\text{PRIM})=\sigma_{\text{eff}}(\text{GEN})$ for moduli of comparable size: the equality
is **forced by unitarity**, not a numerical coincidence to be explained. $\square$

---

## 5. Originality and positioning (§17)

The identity ($\star$) is the standard computation of variance in arithmetic progressions via characters
(Davenport, *Multiplicative Number Theory*, ch. 27–28); its average over $q\le Q$ is the
**Barban–Davenport–Halberstam** theorem. **Nothing in ($\star$) is new, and the paper does not claim it.**

The contribution of paper 10 is the **use of ($\star$) as an obstruction theorem**:

1. making explicit that the fixed-modulus primorial route **contains** RH $\wedge$ GRH (Cor. 2) — closing the
   hope that the CRT would deliver the analytic input for free;
2. identifying **unitarity** as the structural reason why no primorial reorganization helps
   (Cor. 3), converting a numerical observation ($\sigma_{\text{eff}}$ invariant) into a consequence of a theorem;
3. placing this in the paper's **obstruction map**, next to the $M_2$-EC wall (R-09, verified) and BTT/P-014.

**To be checked before submission:** a literature sweep on explicit formulations of "no-go"
for fixed-modulus variance routes (the computation is classical; the *framing* as an obstruction may already
exist in BDH/Montgomery–Vaughan surveys).

---

## 6. Status

| item | status |
|---|---|
| Statement + proof ($\star$) | ✅ complete (R4) |
| Corollaries 1–3 | ✅ complete |
| Numerical validation ($q=30$, $x=10^5$) | ✅ error $<10^{-6}$ |
| Literature sweep (§5) | ⏳ pending pre-submission |
| LaTeX conversion (mold of papers 01–09) | ⏳ pending |
