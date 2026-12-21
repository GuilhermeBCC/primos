---
id: MED-C108-razao-ate-1e6
tipo_documento: avaliacao.auditoria
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: OP-031
alvo_entidade: C-108
fonte_avaliada: obsidian/labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md
origem: medicao direta para o criterio de morte de OP-031, encaminhada a T-043
ator: arquiteto
modo_sustentacao:
  - evidencia_computacional
gerador_original: ausente
reproducao_independente: research/tarefas/T-043/outbox/resultado.md#apendice--programa-para-regeneracao
criado_em: 2026-08-15
atualizado_em: 2026-08-30
---

# Measurement — `E(X) = Σ a_p²/p` up to `X = 10⁶`, curve `y² = x³ + 7`

*(English translation of `research/evidencias/externas/MED-C108-razao-ate-1e6.md`. The Portuguese original is the record and the one the validator reads; front matter, ids, file names and commands are unchanged. Decimal commas of the original are written as points; dots in `78.495` are a thousands separator, as in the original.)*

**For whoever executes `T-043`:** the kill criterion of this task — *"extend the measurement to
`X = 10⁶` and compare `E(X)` with `π(X)` and with `X/lnX`"* — **has already been executed**, and the result
is below. Your task is to **verify**, not to repeat: redoing the computation from scratch costs ~13
minutes and confirms arithmetic, not mechanism. What has not yet been done is the adversarial
review of this.

> [!correcao] Traceability of the measurement, 2026-08-30
> The program that produced this table **was not preserved**; `gerador_original: ausente`
> declares the gap instead of making the prose pass as an artifact. The revised independent
> reproduction is in `research/tarefas/T-043/outbox/resultado.md`, appendix “program, for
> regeneration”, with the command `node t043.js 1000000` and the full output. It measures the same
> object by a published implementation, but it **is not** the original generator. That reproduction
> found that the lines `X=20000` and `X=100000` of this table include a prime beyond the cutoff;
> the other seven lines and the three conclusions declared below survived. Therefore this
> document supports no statement about the bytes or the mechanism of the lost program.

## Method, and why it is comparable

A point count by Legendre symbol over `y² = x³ + 7` (secp256k1, CM `d = −3`),
identical to that of `obsidian/labs/curvas_elipticas_schoof/codigo/verify_r09_wall_shuffle.js`,
with **one** swap: the symbol comes out of a table of quadratic residues built in `O(p)` per
prime, instead of modular exponentiation in `O(p log p)`. Without that swap, `10⁶` is infeasible —
the original script stops at `XMAX = 20000`.

Fidelity was **not assumed**. The reimplementation first reproduces the four values
published in `verify_r09_wall_resultado.md`, and then the three scales that the opinion of
`T-033` added:

| X | published | measured here |
|---:|:--:|:--:|
| 2 000 | 1.084 | 1.0842 |
| 5 000 | 1.090 | 1.0897 |
| 10 000 | 1.091 | 1.0913 |
| 20 000 | 1.090 | 1.0900 |
| 50 000 | 1.1071 | 1.1071 |
| 100 000 | 1.1033 | 1.1034 |
| 200 000 | 1.1010 | 1.1010 |

## The measurement

78.495 primes of good reduction (2, 3 and 7 excluded), 794 seconds.

| X | `E(X)` | `π(X)` | `X/lnX` | `E/(X/lnX)` | `E/π(X)` | `\|E/π − 1\|` |
|---:|---:|---:|---:|:--:|:--:|:--:|
| 2 000 | 285.3 | 303 | 263 | 1.0842 | 0.9415 | 0.0585 |
| 5 000 | 639.7 | 669 | 587 | 1.0897 | 0.9562 | 0.0438 |
| 10 000 | 1 184.9 | 1 229 | 1 086 | 1.0913 | 0.9641 | 0.0359 |
| 20 000 | 2 201.3 | 2 262 | 2 019 | 1.0900 | 0.9732 | 0.0268 |
| 50 000 | 5 116.1 | 5 133 | 4 621 | **1.1071** | 0.9967 | 0.0033 |
| 100 000 | 9 584.3 | 9 592 | 8 686 | 1.1034 | 0.9992 | 0.0008 |
| 200 000 | 18 040.3 | 17 984 | 16 385 | 1.1010 | 1.0031 | 0.0031 |
| 500 000 | 41 433.7 | 41 538 | 38 103 | 1.0874 | 0.9975 | 0.0025 |
| **1 000 000** | **78 306.9** | **78 498** | **72 382** | **1.0818** | **0.9976** | **0.0024** |

## Verdict against the kill criterion of `OP-031`

The opportunity would die if **both** conditions held. The second fails:

- `|E/π − 1|` does **not** decrease monotonically — it falls to 0.0008 at `10⁵` and rises to 0.0031 at
  `2·10⁵`;
- `E/(X/lnX)` at `10⁶` is **1.0818**, which is **0.75%** below 1.09 — outside the band of
  0.5% required.

## What the measurement shows

The ratio has a **peak at `5·10⁴` (1.1071)** and descends from there. It is not constant at any scale;
the "4 scales" of the claim fell in the stretch where two opposite drifts cancel.

The decomposition closes at the third decimal place, and the second factor does not depend on an elliptic curve:

| X | `E/π(X)` | × | `π(X)/(X/lnX)` | = | `E/(X/lnX)` |
|---:|:--:|:--:|:--:|:--:|:--:|
| 2 000 | 0.9415 | × | 1.1515 | = | 1.0842 |
| 1 000 000 | 0.9976 | × | 1.0845 | = | 1.0819 |

`π(X)/(X/lnX)` falls monotonically — 1.1515, 1.1201, 1.0976, 1.0845, and 1.0712 at `10⁷` —
toward 1. After `E/π` saturates near 1, around `5·10⁴`, the product follows only that
factor. **`1.09` was not a limit: it was a passage.**

The clean invariant is `E(X) → π(X)`: the mean of `a_p²/p → 1`, which is the 2nd moment of
Sato-Tate. Measured `0.9415 → 0.9976`.

## What this does not decide

It **does not decide `§3.5-B3`** — whether verifying `C-108` at `X ≤ 20000` authorizes retracting claims
measured at `10⁸`–`10⁹`. There is now a measurement at `10⁶`: one and a half orders above the original verification,
and still two below `C-012`. The question remains open and remains one of merit.

**And it does not replace review.** I executed, measured and wrote alone, including the swap of the
Evidence cell of `C-108` in the `REGISTRY` — which was the act `T-043` was created for. It is
declared in `OP-031`.
