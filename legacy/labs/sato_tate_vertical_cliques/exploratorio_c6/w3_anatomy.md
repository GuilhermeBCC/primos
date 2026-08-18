# W₃ Anatomy — Complete Decomposition

> ⛔ **c₆/W₃ — veredito consolidado em [`DOSSIE_C6.md`](../DOSSIE_C6.md).**
> A "fórmula exata" de `W₃` via ₃F₂ / newform de peso 3 é **sobreajuste** (34 features
> para 34 primos). Já foi declarada "R3 confirmada" por cinco agentes de IA — todas
> erradas. **Leia o dossiê antes de usar qualquer número deste arquivo.**


## Architecture

```
16384 subsets → 996 orbits S₄ → 958 resolved (poly+u+T₅) → 38 W₃ orbits
38 W₃ orbits → 6 distinct value patterns → 3 independent (R0, R1, R3)
```

### Linear Relations (EXACT, max|err| = 0):
```
R2 = 2 × R1        P2 = 2 × P1
R4 = 1.5 × R3      P4 = 1.5 × P3
R5 = 0.25 × R3     P5 = 0.25 × P3

W₃_total = R0 + 3·R1 + 2.75·R3
```

---

## The 3 Fundamental Invariants

### R3 — Growth ~p^0.45, 35 subsets

> [!IMPORTANT]
> **Fully factorized via H(x,y) = -a_p(E_{x,y})**

```
R3 = Term_A + Term_B + Term_C

Term_A = (1/2) Σ_{x<y} prefix · a_p(E_{x,y})²
Term_B = Σ_{x<y} χ(x)χ(y)χ(x-y) · a_p(E_{x,y})
Term_C = ((5-p)/2) · u     [polynomial]
```

where `prefix = χ(x)χ(x-1)χ(y)χ(y-1)χ(x-y)` and `E_{x,y}: Y² = X(X-x)(X-y)`

**Eichler-Selberg identity** (verified 10 primes, exact):
```
Term_A = (1/2) Σ prefix · a_p(Sym²(E_{x,y})) + p·u/2
```

This connects R3 to **weight-3 modular forms** via the Symmetric Square lifting!

### R1 — Growth ~p^1.01, 252 subsets

```
P1 = Σ_{x<y} χ(x)χ(y)χ(x-y) · a_p(E_{0,1,x}) · a_p(E_{0,1,y})  [dominant]
   + corrections of order O(p)
```

where `E_{0,1,v}: Y² = X(X-1)(X-v)` is a **fixed-root family**.

This is a **Rankin-Selberg convolution** of the family E_{0,1,v}.

### R0 — Growth ~p^0.73, 360 subsets

Decomposes into products of Frobenius traces from **4 curve families**:

| Family | Curve | Roots | # Orbits in P0 |
|:-------|:------|:------|:---------------:|
| E_{0,1,v} | Y²=X(X-1)(X-v) | fixed 0,1 | 8 |
| E_{x,y} | Y²=X(X-x)(X-y) | variable 0,x,y | 9 |
| E_{1,x,y} | Y²=(X-1)(X-x)(X-y) | semi-fixed 1,x,y | 6 |
| C_{0,1,x,y} | Y²=X(X-1)(X-x)(X-y) | quartic genus-1 | 3 |

---

## The Hierarchy of Frobenius Traces in c_k

| Level | Object | Appears in | Langlands |
|:------|:-------|:-----------|:----------|
| c₃ | χ(x) | character sum | GL(1) |
| c₄ | u = a² - b² | Gauss sum | GL(1)×GL(1) |
| c₅ | a_p(E_x)² via T₅ | 1-param Frobenius² | GL(2) |
| c₆ Term_B | a_p(E_{x,y}) | 2-param Frobenius | GL(2) family |
| c₆ Term_A | a_p(Sym²(E_{x,y})) | **Sym² lift** | **GL(2) → GL(3)** |
| c₆ R1 | a_p(E_{0,1,x})·a_p(E_{0,1,y}) | **Rankin-Selberg** | GL(2)×GL(2) |

> [!TIP]
> The original claim "W₃ is a Langlands cross-term" was **wrong in specifics** but **right in spirit**.
> The correct connection is via the **Symmetric Square lifting** (GL(2)→GL(3)) and
> **Rankin-Selberg convolutions** (GL(2)×GL(2)), not GL(2)×GSp(4).

---

## Verified Properties

| Property | Status | Evidence |
|:---------|:------:|:--------|
| dim(W₃) = 3 | ✅ | PCA sv₃/sv₄ > 10⁵, 21 DOF |
| R2=2R1, R4=1.5R3, R5=0.25R3 | ✅ | max\|err\| = 0.0000 |
| W₃ ⊥ T₅ | ✅ | corr = 0.000000 EXACT |
| W₃ ⊥ u | ✅ | corr = 0.000000 EXACT |
| Term_A = Sym² + polynomial | ✅ | 10 primes, exact match |
| Σ prefix = u | ✅ | 10 primes |
| P1 ≈ Rankin-Selberg(E_{0,1,·}) | ✅ | 10 primes, dominant term |

## Files

- [exp13_H_factorization.js](file:///C:/Users/guilh/projects/javascript/primos/obsidian/labs/sato_tate_vertical_cliques/exploratorio_c6/codigo/exp13_H_factorization.js) — R3 via H(x,y)
- [exp14_R0_R1_factorization.js](file:///C:/Users/guilh/projects/javascript/primos/obsidian/labs/sato_tate_vertical_cliques/exploratorio_c6/codigo/exp14_R0_R1_factorization.js) — R0/R1 analysis
- [LOG.md](file:///C:/Users/guilh/projects/javascript/primos/obsidian/labs/sato_tate_vertical_cliques/exploratorio_c6/LOG.md) — Full experimental log
