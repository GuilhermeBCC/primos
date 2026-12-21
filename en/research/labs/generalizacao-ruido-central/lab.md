---
id: LAB-GENERALIZACAO-RUIDO-CENTRAL
tipo_documento: investigacao.lab
estado_documental: ativo
autoria: Guilherme Farias Lima
estado_lab: encerrada
desfecho: absorvida
origem_legada: legacy/labs/generalizacao_ruido_central/
origem: migracao do conceito de lab, a partir de obsidian/labs
criado_em: 2026-08-12
atualizado_em: 2026-11-23
---

# LAB-GENERALIZACAO-RUIDO-CENTRAL — generalizacao_ruido_central

*(English translation of `research/labs/generalizacao-ruido-central/lab.md`. The Portuguese original is the record and the one the tools read; front matter, ids, lab names, task and opportunity ids, claim ids and file names are unchanged. Decimal commas of the original are written as points.)*

## Object

Formulated by the director (agente-1) on 2026-08-14, from `obsidian/labs/generalizacao_ruido_central/01_modelo_ruido_k_central.md` and `LOG_PESQUISA.md`, frozen in the bundle of `T-034`:

The noise constant **`C_k`** of the k-central multinomial `M_k(n) = (kn)!/(n!)^k`, defined by `ln A_n^{(k)} ~ C_k sqrt(kn)` over the noisy block `p <= sqrt(kn)` — what is the closed form of `C_k`, knowing that `C_2 = 1/2 + eta(1/2) = 1.1048986` is **exact** (`C-091`) and that the linear law `C_k = (k-1)C` is **RETRACTED** (`R-04`: red team `beta = 1.38`, the correct one is `k log k`)?

The empirical values at `N=10.000` (`C_2 ~ 1.21`, `C_3 ~ 2.19`, `C_4 ~ 3.26`, `C_5 ~ 3.96`, `C_6 ~ 4.92`) are a starting point, **not** evidence of the linear form: the measured `C_2` misses the exact anchor by ~9%.

## What this lab is NOT

- It is not the closed form of `C_infinito(theta)` of the general binomial `binom(mn, rn)` — the object of `LAB-P007-LEI-PARABOLICA-R3`, which is **upstream** of this lab by the telescoping decomposition `M_k(n) = prod_{i=1}^{k-1} binom((i+1)n, n)`. **Overlap recorded**, not resolved by this director: the conjecture `P-007` was absorbed by that lab, which declares itself "sole seat of the line". See the opportunity proposal in `research/tarefas/T-034/outbox/propostas.md`;
- It is not the multidimensional `K`-free density (`LAB-CRIVAGEM-KUMMER-ALTAS-DIMENSOES`);
- It is not the smooth block `B_n` nor the Chebyshev estimator (`LAB-RELACAO-PRIMO-QUADRADO-AVANCADO`).

## Inheritance

Legacy lab at `legacy/labs/generalizacao_ruido_central/`. The content remains there and was not migrated; what migrates here is the ENTITY, so that the flow knows this research exists and is open.

## Closing criterion

Formulated by the director (agente-1) on 2026-08-14: it closes as 'absorbed' if the answer comes
whole from the closed form of C_infinito(theta) of the lab LAB-P007-LEI-PARABOLICA-R3. Resolved on
2026-08-31 (verification of OP-058): C_k IS a strict particular case, proved by the telescoping
decomposition already cited in this lab, M_k(n) = prod_{i=1}^{k-1} binom((i+1)n, n) -- an exact
combinatorial identity (it checks by direct cancellation of factorials, and does not depend on any
numerical constant). Taking ln of both sides, the noise of M_k is the SUM of the noises of the k-1
terms binom((i+1)n, n), each with theta = 1/(i+1) in the convention of LAB-P007-LEI-PARABOLICA-R3.
Equating the two asymptotics: C_k * sqrt(kn) ~ sum_{i=1}^{k-1} C(1/(i+1)) * sqrt((i+1)n), that is
C_k = sum_{i=1}^{k-1} C(1/(i+1)) * sqrt((i+1)/k) -- exactly the formula already written in the
'## Oportunidade' of OP-058. C_k is not an independent object: it is a closed linear combination of
values of C(theta) at theta = 1/2, 1/3, ..., 1/k. Since C(1/2) already has an exact anchor (C-091) but
the general C(theta) does not yet have a derived closed form (LAB-P007-LEI-PARABOLICA-R3 remains open,
the numerical route and the parabolic law already refuted there), C_k inherits the same pending item -- there is no
work of its own to do here that LAB-P007-LEI-PARABOLICA-R3 does not already need to do. This lab closes;
generalizacao_ruido_central/01_modelo_ruido_k_central.md stays as legacy history, not as a
living object.

**Dated note 2026-11-23 (T-288): the telescoping sum is not `C_k`.** Applied by the `revisor-integrador`
as delivered in `RES-T-288` (section 7, finding 3; opinion `RC-T-288`, no blocking). The text above
was not rewritten; the outcome `absorvida` was not altered by this note, and the defect is in `OP-983`.

The formula `C_k = Σ_{j=2..k} C(1/j) √(j/k)` of this criterion **does not hold**. Command:
`node research/tarefas/T-288/outbox/codigo/telescopagem.js research/tarefas/T-288/outbox/tabelas/ruido-kummer-componentes.saida.txt`
(re-executed by the integrator, output identical to the one stored in `tabelas/telescopagem.saida.txt`). At
`N ≈ 7.9e15`, with `C(θ)` by the candidate form: `k = 3`, form `2.06905`, telescoping sum `1.97730`
(`−4.43 %`), measured `2.07148`; `k = 4`: `−7.21 %`, measured `2.96383`; `k = 6`: `−10.68 %`, measured
`4.62132`; `k = 7`: `−11.88 %`, measured `5.40697`. The identity `M_k(n) = ∏ binom((i+1)n, n)` is
exact, but the `C(θ)` of `LAB-P007-LEI-PARABOLICA-R3` sums the noise of `binom(jn, n)` only up to
`p ≤ √(jn)`, whereas the multinomial uses `p ≤ √(kn)`; that the primes in `(√(jn), √(kn)]` explain
the difference is the executor's **reading**, not measured in a separate command. The candidate form gives
`C_k = (k−1)/2 − ζ(1/2)(√k − 1)` directly and agrees with the measurement to `≤ 0.12 %` at `N ≈ 7.9e15`
(`telescopagem.js`, column `(c)/(a)−1`; conditional on H1 of `LAB-P007-LEI-PARABOLICA-R3`).
The empirical values at `N = 10.000` listed in `## Object` stay **above** the value of the form at
each `k` (arithmetic comparison by `node -e` with the form: `k = 2..6` gives `1.10490; 2.06905; 2.96035;
3.80510; 4.61677`, against `1.21; 2.19; 3.26; 3.96; 4.92`), in the same direction as the positive `relLim` at
small `N` in table A of `T-288`.

## Discarded techniques

<!-- Append-only. Each line: technique, why it failed, and where the evidence is.
     It exists to prevent an agent from repeating an attempt already marked as a failure —
     data is recomputed, a failed attempt is repeated. -->

- Homogeneous linear law `C_k = (k-1)C` (additivity of the telescoping decomposition): **RETRACTED in `R-04`** — the red team measured `beta = 1.38`, then `k log k`; deviations of up to 11.3% at `k=5,6`. A retracted claim is not reused. The conclusion of `01_modelo_ruido_k_central.md` itself ("the noise multiplies in a linear-additive way") is **on the retracted side** and cannot be cited as a result.

## Data to check

<!-- To check: the inventory of the legacy lab has not yet been verified in this layer. -->
