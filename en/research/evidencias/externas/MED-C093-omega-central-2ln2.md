---
id: MED-C093-omega-central-2ln2
tipo_documento: avaliacao.auditoria
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: OP-119
alvo_entidade: C-093
fonte_avaliada: obsidian/labs_archive/relacao_primo_quadrado_avancado/22_Rota_Teorema_Soma_Valoracoes_Central_Kummer.md (seção 3.2)
origem: adendo externo Discovery Harness 2026-08-16 (claim_c093.py); regeneracao local independente
ator: arquiteto
tipo_enunciado: medicao
estado_epistemico: confirmado_no_escopo
rigor: R1
originalidade: reconstrucao_independente
modo_sustentacao:
  - evidencia_computacional
  - argumento_teorico
criado_em: 2026-08-16
atualizado_em: 2026-08-16
---

# Measurement — `Ω(C(2n,n))/π(n)` up to `n = 10⁸`: the asymptotic half of Route 22 is false

*(English translation of `research/evidencias/externas/MED-C093-omega-central-2ln2.md`. The Portuguese original is the record and the one the validator reads; front matter, ids, file names and commands are unchanged. Decimal commas of the original are written as points.)*

**Route 22** states and "proves" (`Q.E.D.` in section 3.2)

    lim Ω(C(2n,n)) / π(n) = 3/2

Item **7** of `C-093` itself — the claim that Route 22 supports — states the **same**
quantity as `2·ln2·π(n)`. `2·ln2 = 1.386294…`, and `3/2 = 1.5`. The contradiction did not come from
outside: it was already written in two documents of the project.

This measurement decides which of the two holds. **It is `2·ln2`.**

## 1. The contradiction was already inside the project

| document | what it says about the same quantity |
|---|---|
| `22_Rota_Teorema_Soma_Valoracoes_Central_Kummer.md`, §2 and §3.2 | `lim = 3/2`, with `Q.E.D.` |
| `propostas_arquivadas/P-012_.../PROPOSTA.md`, item 7 of `C-093` | *"scales **exactly** as `2 ln 2 · π(n)`"* |
| `obsidian/brain/REGISTRY.md` line 208 (audit P-012) | *"7 ~ `2·ln2·π(n)`"* |

Two incompatible numbers for a single quantity, both on a canonical or adjacent surface, neither with a
note of divergence. No earlier sweep crossed the two — the attribution audit of P-012 looked at **origin**
(Kummer 1852 / Legendre), not at **value**.

## 2. Method, and why it is exact

No simulation. Legendre's identity, exact for every `p`:

    v_p(C(2n,n)) = ( 2·s_p(n) − s_p(2n) ) / (p−1)

where `s_p(x)` is the sum of the digits of `x` in base `p`. Summing over `p ≤ 2n` (above that the
valuation is 0) gives `Ω(C(2n,n))` **without arbitrary-precision arithmetic** — the binomial is never
built, which at `n = 10⁸` has ~6·10⁷ digits.

That is the **exact part** of Route 22 (section 3.1), and it is correct. It is not what is in dispute.

**Cross-check by a distinct mechanism, in the same execution:** `v_p` recomputed as the number
of *carries* when adding `n + n` in base `p` (Kummer's Theorem, 1852) — a different loop,
without division by `p−1`. The program compares the two totals line by line and **aborts** at
any divergence. Zero divergences in the 6 points of the ladder.

## 3. The measurement

Ladder `n = 10³ … 10⁸`; `2.2 s` in total.

| `n` | `Ω(C(2n,n))` | `Ω/π(n)` measured | model **2ln2** | model **3/2** | error 2ln2 | error 3/2 |
|---:|---:|---:|---:|---:|---:|---:|
| 10³ | 217 | 1.2917 | 1.2732 | 1.3869 | 0.018 | 0.095 |
| 10⁴ | 1 563 | 1.2718 | 1.2545 | 1.3682 | 0.017 | 0.096 |
| 10⁵ | 12 271 | 1.2793 | 1.2702 | 1.3839 | 0.009 | 0.105 |
| 10⁶ | 101 545 | 1.2936 | 1.2864 | 1.4001 | 0.007 | 0.107 |
| 10⁷ | 867 823 | 1.3058 | 1.2991 | 1.4128 | 0.007 | 0.107 |
| 10⁸ | 7 579 835 | 1.3156 | 1.3095 | 1.4232 | 0.006 | 0.108 |

The "models" are the **same formula of Route 22 evaluated at finite `n`**, swapping only the term
in dispute; the small-primes term (`p ≤ √(2n)`) enters **identically** in both, so as not to
favor either:

    model_2ln2 = π(2n)/π(n) − 1 + (2ln2 − 1) + π(√2n)/π(n)
    model_3/2  = π(2n)/π(n) − 0.5            + π(√2n)/π(n)

The error of the `2ln2` model **falls** (0.018 → 0.006) and that of `3/2` **grows** (0.095 → 0.108). It is
not a matter of slow convergence: one model is converging to the measurement and the other is moving
away from it.

> Be careful when reading the `Ω/π(n)` column alone: at `n = 10⁸` it is worth 1.3156, far from 1.3863
> **and** from 1.5, because `π(2n)/π(n) = 1.9229` is not yet 2. The convergence is logarithmic. The
> discriminant is the comparison with the model, not the raw value.

## 4. The defective step, measured directly

Route 22, §3.2, region 2, primes `p ∈ (√(2n), n]`:

> *"the valuation `v_p = 1` if and only if the remainder `n mod p ≥ p/2`. **Under the hypothesis of
> uniform distribution of residues, the probability is 1/2**, contributing `½(π(n) − π(√2n))`
> primes."*

The "if and only if" is right. The **probability 1/2 is not**. The uniformity hypothesis is
declared and never tested — and it is false. Measuring the fraction directly:

| `n` | `#{p ∈ (√2n, n] : n mod p ≥ p/2} / π(n)` |
|---:|---:|
| 10³ | 0.3690 |
| 10⁴ | 0.3881 |
| 10⁵ | 0.3921 |
| 10⁶ | 0.3930 |
| 10⁷ | 0.3928 |
| 10⁸ | 0.3923 |

Stable at ~0.392 across four decades. **It is not 0.5.** There is no decade in which it was 0.5.

## 5. Why the value is `2ln2 − 1`, and not 1/2

`{n/p}` is not uniform over the primes `p ≤ n`: for small `p` `n/p` is large, and the mass of
primes concentrates on the large `p`, where `n/p` is small. Partitioning by `m = ⌊n/p⌋`:

    {n/p} ≥ 1/2  ⟺  n/p ≥ m + 1/2  ⟺  p ≤ n/(m + ½)

so the good `p` of each band are `p ∈ ( n/(m+1), n/(m+½) ]`, and the count is

    π(n)·Σ_{m≥1} [ 1/(m+½) − 1/(m+1) ]  =  π(n)·[ (ψ(1) − ψ(½)) − 1 ]  =  π(n)·(2ln2 − 1)

with `2ln2 − 1 = 0.386294…`. The measurement gives 0.392 and descends slowly — the residual is the
logarithmic correction of `π(n/c) ~ n/(c·ln(n/c))`, which inflates the bands of large `m`.

Substituting into the computation of Route 22:

    Ω ≈ (π(2n) − π(n)) + (2ln2 − 1)·π(n)  ~  π(n)·(1 + 2ln2 − 1)  =  2ln2·π(n)

The incorrect `1/2` is exactly what turns `2ln2` into `3/2`: `1 + 0.5 = 1.5`.

## 6. What falls and what stands

**Falls:** the asymptotic half of Route 22 — the `lim = 3/2` of the statement, the `Q.E.D.` of §3.2, and
§4 (*"the empirical ratio converges stably to the theoretical limit of 1.5"*). §4 declares
convergence to 1.5 over data that, at the reachable scales, are worth 1.27–1.32.

**Stands:**

- the exact identity `Ω = Σ_p (2s_p(n) − s_p(2n))/(p−1)` (§3.1) — verified by two independent
  mechanisms up to `n = 10⁸`, zero divergences;
- item 7 of `C-093` as written in `P-012` and in the `REGISTRY` (`2·ln2·π(n)`) — the
  measurement **supports** it;
- the attribution already recorded: the identity is Legendre/Kummer [known theorem].

**Not decided here:** whether the value `2ln2` is a finding of the project or known literature. The
quantity `Ω(C(2n,n))` is studied; the attribution of item 7 needs the same precedence sweep
that `OP-105`/`OP-106` did for `C-081`. It is left for the derived task.

## 7. Regeneration

    gcc -O2 -o omega_central research/evidencias/omega-central-binomial.c -lm
    ./omega_central 100000000

2.2 s, ~200 MB of sieve. CSV output with the columns of the tables of §3 and §4. A divergence between the
two paths aborts with `rc=1`.
