---
id: MED-C081-omega-exato-ate-1493
tipo_documento: avaliacao.auditoria
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: OP-105
alvo_entidade: C-081
fonte_avaliada: obsidian/brain/REGISTRY.md (linha de C-081)
origem: relatorio externo Discovery Harness 2026-08-15; regeneracao local independente
ator: arquiteto
tipo_enunciado: medicao
estado_epistemico: confirmado_no_escopo
rigor: R1
originalidade: reconstrucao_independente
modo_sustentacao:
  - evidencia_computacional
criado_em: 2026-08-15
atualizado_em: 2026-08-31
---

# Measurement — exact `ω(P_p)` for every prime `p ≡ 1 (mod 4)`, `p ≤ 1493`

*(English translation of `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md`. The Portuguese original is the record and the one the validator reads; front matter, ids, file names and commands are unchanged. Decimal commas of the original are written as points. The table of §9 is copied from the original unchanged, apart from its header.)*

`C-081` records *"ω₀/ln(p) ≈ 1.17 for 95 primes (p≤1201)"* with evidence
`complexity_analysis.js`. Neither half reproduces: the cited script **does not compute
that ratio**, and the value **1.17 is the mean of 5 primes**, not of 95.

## 1. Method, and why it is exact

Paley graph `P_p`: vertices `0..p-1`, edge `{i,j}` when `i-j` is a quadratic residue
(requires `p ≡ 1 mod 4`, which guarantees `-1` is a residue and hence symmetry).

`P_p` is strongly regular of rank 3, hence **arc-transitive**: `x ↦ a²x + b` takes the arc
`(0,1)` to any arc `(u,v)` — it suffices to take `b = u` and `a² = v-u`, which is a residue by hypothesis.
So some maximum clique contains the edge `{0,1}`, and

    ω(P_p) = 2 + ω( G[ N(0) ∩ N(1) ] )

The subgraph has ~`p/4` vertices instead of `p`. On it runs Tomita MCQ — branch and bound
with a greedy-coloring bound, 64-bit bitsets. **It is not a heuristic: it is exhaustive search
with pruning that only discards a branch provably unable to beat the incumbent.**

Total cost: **2.2 s** for the 116 primes up to 1493.

## 2. Three checks before using the number

| check | result |
|---|---|
| B&B with the reduction × B&B on the whole graph (without reduction), `p ≤ 200` | **21/21 primes identical** (corrected from `26/26`, `OP-204`: there are exactly 21 primes `p ≡ 1 (mod 4)` with `p ≤ 200`, and `./omega_paley 200 b` produces 21 lines) |
| lower bound `ω(P_p) ≥ n(p)`, `n(p)` = least non-residue (the segment `{0,…,n(p)-1}` is a clique, since every difference is `< n(p)` and therefore a residue) | **0 violations in 116 primes** |
| known values `ω(P_13)=3`, `ω(P_17)=3`, `ω(P_41)=5`, `ω(P_101)=5`, `ω(P_109)=6` | match |

## 3. Where the 1.17 came from

`obsidian/labs_archive/ramsey_paley_clique/src/complexity_analysis.js` line 85:

    const primes = [13, 17, 29, 37, 41, 53, 61, 73];

Eight primes, and what it measures is **swap time** (formula × brute force) and the scaling exponent.
The ratio `ω/ln p` does not appear in the file.

The 1.17 is in `RESUMO.md` §7, pattern **P7**, which is `C-078` — and the evidence of `C-078` is
`pattern_search.js` line 147:

    const PRIMES = [13, 17, 29, 37, 41];

**Both scripts were executed, not just read** (2026-08-16).

`complexity_analysis.js` runs and never prints 1.17: the only mention of `ω` and `log p` in the output is
the static block of theoretical analysis (*"ω ≈ ½·log₂(p) (conjecture…)"*, *"Scenario 2: ω = O(log
p)"*). There is no ratio table.

`pattern_search.js` runs and prints, in block **P7**, exactly this table:

| p | √p | ω₀ | ω₀/√p | ln(p) | **ω₀/ln(p)** |
|---:|:--:|:--:|:--:|:--:|:--:|
| 13 | 3.61 | 3 | 0.832 | 2.56 | **1.170** |
| 17 | 4.12 | 3 | 0.728 | 2.83 | 1.059 |
| 29 | 5.39 | 4 | 0.743 | 3.37 | 1.188 |
| 37 | 6.08 | 4 | 0.658 | 3.61 | 1.108 |
| 41 | 6.40 | 5 | 0.781 | 3.71 | 1.346 |

The printed `ω₀` (3,3,4,4,5) match the exact `ω` of this measurement at the five primes.

**Two possible readings of the 1.17, and both live in this table:** the line for `p=13` is worth
literally **1.170**, and the mean of the five is worth **1.1741**. Which of the two was copied into
`RESUMO.md` is not determinable from the artifact — and need not be: both are from **5 primes
`p ≤ 41`**, and `C-081` declares them as 95 primes `p ≤ 1201`.

**The number is reproducible — over the wrong sample.** `C-078` measured 5 primes (`p ≤ 41`);
`C-081` rewrote the same value as if it were a measurement of 95 primes (`p ≤ 1201`) and cited a
third script, which does not compute it.

## 4. The exact value over the sample that `C-081` declares

95 primes, `13 ≤ p ≤ 1201` (the record's sample; `P_5` is trivial and left out):

| quantity | recorded | exact |
|---|:--:|:--:|
| mean of `ω/ln p` | 1.17 | **1.5512** |
| range | — | **[1.0589 (p=17) ; 1.9263 (p=853)]** |
| 1st half (`p ≤ 557`) → 2nd half (`p ≥ 569`) | treated as constant | **1.4123 → 1.6872** (rises) |
| `ω(P_1201)` | ~8.3 (implied by the ratio 1.17) | **13** |

No natural estimator over the declared sample comes near 1.17: median 1.5729;
least squares through the origin 1.6007; ratio of means 1.5794; with an intercept the fit is
`ω ≈ 2.3517·ln p − 4.6378`.

**The cut of the halves falls at `p = 569`** — exactly the boundary up to which `C-076` declares
exact verification against Bron-Kerbosch (49 primes). The drift shows up in the half in which
`LAB-RAMSEY-PALEY-CLIQUE` already recorded that *"the other 46 are heuristic output against
itself"*.

## 5. Fresh range (`p > 1201`), which the record never touched

| p | ω | ω/ln p |
|---:|:--:|:--:|
| 1289 | **15** | **2.0945** |
| 1373 | 14 | 1.9378 |
| 1481 | **15** | **2.0547** |

The ratio **passes 2** twice in the first hundred fresh primes. (`1.9378` corrected
from `1.9380`, `OP-205`: `ω(P_1373)/ln(1373) = 14/ln(1373) = 1.937782…`, matching section 9.)

## 6. The statement `ω = O(log p)` is false by citation

1. `{0, 1, …, n(p)-1}` is a clique of `P_p` ⟹ `ω(P_p) ≥ n(p)` — verified in 116 primes (§2);
2. Graham–Ringrose (1990): `n(p) = Ω(log p · log log log p)` for infinitely many `p`;
3. hence `ω(P_p)/log p` is **unbounded**, and `ω = O(log p)` is false.

**Precedence: the chain above is literature, not a finding of this measurement.** The bound
`ω(P_p) ≥ log p · log log log p` for infinitely many `p`, obtained by Graham–Ringrose via the least
non-residue, is the published state of the art for Paley cliques — it appears as background in
recent works on bounds (e.g. the degree-4 SoS bound for the clique number of the Paley graph, CCC 2023). Citation checked against the
literature on 2026-08-16. What this measurement does
is **verify step 1 numerically** (116 primes, 0 violations) and point out that `C-081`
contradicts an already published fact.

The conjecture that **survives** is `ω(P_p) = O(polylog p)` — untouched by this refutation, and
declared an open problem in `lab.md` itself (proved state of the art: `√(p/2)(1+o(1))`,
Hanson–Petridis 2021).

## 7. What this measurement does NOT decide

- **It does not retract `C-081`.** Retraction is an act on the canonical surface and requires the four
  conditions of `AGENTS.md §2.5` — a merit opinion from a distinct actor and conformance. Here
  there is only one actor. What was done at the source is what `§2.4` orders: flag as suspect and
  clarify with a note, without rewriting the historical record. `R-14` is left for the flow, by
  `OP-105`;
- **it does not decide the state of `LAB-RAMSEY-PALEY-CLIQUE`.** The lab's closing criterion
  speaks of `ω` exceeding *"the assumed `O(log p)` band"* at a prime of the fresh range. §5 delivers
  the primes; whether 2.09 counts as exceeding is the lab director's judgment — `OP-106`;
- **it does not touch `C-076`, `C-078` nor the `O(p^1.88)`.** `C-078` measured what it measured, in 5 primes,
  and is correct within its scope. The defect is the migration of scope between `C-078` and `C-081`;
- **it does not replace review.** I executed, measured and wrote alone.

## 8. Reproduction

    gcc -O2 -o omega_paley research/evidencias/omega-paley-exato.c -lm
    ./omega_paley 1493      # exact table (p,omega,ratio)
    ./omega_paley 200 b     # cross-check without the arc-transitive reduction

`omega-paley-exato.c` prints only `p,omega,ratio` (`grep -i "residuo\|residue\|n(p)\|nqr"`
returns zero) — the `n(p)` column of §9 and the check "0 violations in 116 primes" of §2 come from
another producer. The two original scripts (`checks.js` of the executor of `T-052`, and the independent sieve
of the reviewer) were not frozen in the repository (`OP-206`). The producer now
named and frozen is `research/evidencias/n-menor-nao-residuo.js`, which computes `n(p)` by a
sieve of quadratic residues modulo `p` — it reproduces the 116 lines of §9 without divergence:

    node research/evidencias/n-menor-nao-residuo.js 1493   # prints p,n(p)

## 9. Exact table — 116 primes `p ≡ 1 (mod 4)`, `p ≤ 1493`

`n(p)` = least quadratic non-residue, the lower bound of §6.

| p | ω(P_p) | ω/ln p | n(p) | | p | ω(P_p) | ω/ln p | n(p) |
|---:|:--:|:--:|:--:|:-:|---:|:--:|:--:|:--:|
| 5 | 2 | 1.2427 | 2 | | 677 | 11 | 1.6877 | 2 |
| 13 | 3 | 1.1696 | 2 | | 701 | 10 | 1.5261 | 2 |
| 17 | 3 | 1.0589 | 3 | | 709 | 10 | 1.5235 | 2 |
| 29 | 4 | 1.1879 | 2 | | 733 | 11 | 1.6674 | 2 |
| 37 | 4 | 1.1078 | 2 | | 757 | 11 | 1.6593 | 2 |
| 41 | 5 | 1.3464 | 3 | | 761 | 11 | 1.6580 | 3 |
| 53 | 5 | 1.2594 | 2 | | 769 | 11 | 1.6554 | 7 |
| 61 | 5 | 1.2163 | 2 | | 773 | 11 | 1.6541 | 2 |
| 73 | 5 | 1.1654 | 5 | | 797 | 9 | 1.3471 | 2 |
| 89 | 5 | 1.1139 | 3 | | 809 | 11 | 1.6428 | 3 |
| 97 | 6 | 1.3116 | 5 | | 821 | 12 | 1.7882 | 2 |
| 101 | 5 | 1.0834 | 2 | | 829 | 11 | 1.6369 | 2 |
| 109 | 6 | 1.2790 | 2 | | 853 | 13 | 1.9263 | 2 |
| 113 | 7 | 1.4807 | 3 | | 857 | 13 | 1.9249 | 3 |
| 137 | 7 | 1.4228 | 3 | | 877 | 13 | 1.9184 | 2 |
| 149 | 7 | 1.3989 | 2 | | 881 | 11 | 1.6222 | 3 |
| 157 | 7 | 1.3844 | 2 | | 929 | 13 | 1.9022 | 3 |
| 173 | 8 | 1.5524 | 2 | | 937 | 11 | 1.6076 | 5 |
| 181 | 7 | 1.3465 | 2 | | 941 | 11 | 1.6066 | 2 |
| 193 | 7 | 1.3301 | 5 | | 953 | 11 | 1.6036 | 3 |
| 197 | 8 | 1.5142 | 2 | | 977 | 13 | 1.8883 | 3 |
| 229 | 9 | 1.6563 | 2 | | 997 | 13 | 1.8828 | 2 |
| 233 | 7 | 1.2842 | 3 | | 1009 | 11 | 1.5904 | 11 |
| 241 | 7 | 1.2763 | 7 | | 1013 | 11 | 1.5894 | 2 |
| 257 | 7 | 1.2615 | 3 | | 1021 | 11 | 1.5876 | 2 |
| 269 | 8 | 1.4299 | 2 | | 1033 | 11 | 1.5850 | 5 |
| 277 | 8 | 1.4225 | 2 | | 1049 | 11 | 1.5815 | 3 |
| 281 | 7 | 1.2415 | 3 | | 1061 | 12 | 1.7224 | 2 |
| 293 | 8 | 1.4084 | 2 | | 1069 | 12 | 1.7206 | 2 |
| 313 | 8 | 1.3922 | 5 | | 1093 | 12 | 1.7151 | 2 |
| 317 | 9 | 1.5628 | 2 | | 1097 | 12 | 1.7142 | 3 |
| 337 | 9 | 1.5464 | 5 | | 1109 | 11 | 1.5689 | 2 |
| 349 | 9 | 1.5371 | 2 | | 1117 | 12 | 1.7098 | 2 |
| 353 | 9 | 1.5341 | 3 | | 1129 | 13 | 1.8495 | 11 |
| 373 | 8 | 1.3510 | 2 | | 1153 | 13 | 1.8439 | 5 |
| 389 | 9 | 1.5092 | 2 | | 1181 | 12 | 1.6963 | 2 |
| 397 | 9 | 1.5040 | 2 | | 1193 | 11 | 1.5527 | 3 |
| 401 | 9 | 1.5015 | 3 | | 1201 | 13 | 1.8333 | 11 |
| 409 | 9 | 1.4966 | 7 | | 1213 | 13 | 1.8308 | 2 |
| 421 | 9 | 1.4894 | 2 | | 1217 | 13 | 1.8299 | 3 |
| 433 | 11 | 1.8120 | 5 | | 1229 | 12 | 1.6868 | 2 |
| 449 | 9 | 1.4737 | 3 | | 1237 | 13 | 1.8257 | 2 |
| 457 | 11 | 1.7960 | 5 | | 1249 | 13 | 1.8233 | 7 |
| 461 | 11 | 1.7935 | 2 | | 1277 | 11 | 1.5380 | 2 |
| 509 | 9 | 1.4441 | 2 | | 1289 | 15 | 2.0945 | 3 |
| 521 | 9 | 1.4387 | 3 | | 1297 | 13 | 1.8137 | 5 |
| 541 | 11 | 1.7479 | 2 | | 1301 | 13 | 1.8129 | 2 |
| 557 | 11 | 1.7398 | 2 | | 1321 | 13 | 1.8090 | 7 |
| 569 | 9 | 1.4187 | 3 | | 1361 | 12 | 1.6630 | 3 |
| 577 | 10 | 1.5729 | 5 | | 1373 | 14 | 1.9378 | 2 |
| 593 | 11 | 1.7227 | 3 | | 1381 | 12 | 1.6596 | 2 |
| 601 | 11 | 1.7191 | 7 | | 1409 | 13 | 1.7929 | 3 |
| 613 | 12 | 1.8696 | 2 | | 1429 | 13 | 1.7895 | 2 |
| 617 | 11 | 1.7121 | 3 | | 1433 | 13 | 1.7888 | 3 |
| 641 | 11 | 1.7020 | 3 | | 1453 | 12 | 1.6480 | 2 |
| 653 | 11 | 1.6971 | 2 | | 1481 | 15 | 2.0547 | 3 |
| 661 | 11 | 1.6939 | 2 | | 1489 | 13 | 1.7794 | 7 |
| 673 | 11 | 1.6893 | 5 | | 1493 | 12 | 1.6419 | 2 |

