---
id: LAB-CRIVAGEM-KUMMER-ALTAS-DIMENSOES
tipo_documento: investigacao.lab
estado_documental: ativo
autoria: Guilherme Farias Lima
estado_lab: aberta
origem_legada: legacy/labs/crivagem_kummer_altas_dimensoes/
origem: migracao do conceito de lab, a partir de obsidian/labs
criado_em: 2026-08-12
atualizado_em: 2026-11-22
---

# LAB-CRIVAGEM-KUMMER-ALTAS-DIMENSOES — crivagem_kummer_altas_dimensoes

*(English translation of `research/labs/crivagem-kummer-altas-dimensoes/lab.md`. The Portuguese original is the record and the one the tools read; front matter, ids, lab names, task and opportunity ids, claim ids and file names are unchanged. Decimal commas of the original are written as points.)*

## Object

Formulated by the director (agente-1) on 2026-08-14, from `obsidian/labs/crivagem_kummer_altas_dimensoes/README.md`, `01_topologia_p_adica_kummer.md` and `LOG_PESQUISA.md` (frozen in the bundle of `T-034`):

The density **`D_{K-free}^{(D)}(N)`** of `K`-free multinomial coefficients (p-adic valuation `< K` for every prime `p`) on the discrete simplex `Delta_N^D = { x : sum x_i <= N }` — is there a decay exponent `beta(D,K)` with `D_{K-free}^{(D)}(N) = O(N^{-beta(D,K)})` in closed form in both indices, extending the binomial case `D=2`?

Measured in the legacy, and it is the starting point (not the object): `D=3`, squarefree falls from 41.61% (`N=10`) to 3.10% (`N=80`); cubefree from 75.52% to 14.80%.

## What this lab is NOT

- It is not the binomial case `D=2` — the exponent `O(N^{-0.415})` is `C-094`, already measured and **yellow** with an audit caveat (`P-012`);
- It is not the noise constant `C_k` of the k-central multinomial `M_k(n)=(kn)!/(n!)^k` — the object of `LAB-GENERALIZACAO-RUIDO-CENTRAL`;
- It is not the parabolic law `C(theta)` of the general binomial — the object of `LAB-P007-LEI-PARABOLICA-R3`;
- It is not the Chebyshev bipartition / frontier `p^2 <= 2n` — origin in `LAB-RELACAO-PRIMO-QUADRADO-AVANCADO`, from which this line left as direction 3 of `PROXIMOS_PASSOS.md`.

## Inheritance

Legacy lab at `legacy/labs/crivagem_kummer_altas_dimensoes/`. The content remains there and was not migrated; what migrates here is the ENTITY, so that the flow knows this research exists and is open.

## Closing criterion

Formulated by the director (agente-1) on 2026-08-14. It closes when:
(a) there is a closed form or proved bound for `beta(D,K)`, validated **outside the fitting domain** (`D>=4` or `K>=4`), with the case `D=2` reproduced as a control by the same code — outcome `resolvida`; OR
(b) it is measured that the accessible scales do not distinguish candidates for `beta` (the same failure that left `C-094` at R2: an empirical fit without a closed form) — outcome `abandonada`, with the scale ceiling recorded.
Both are a result; (b) is the cheapest and should be tested before scaling `N`.

## Discarded techniques

<!-- Append-only. Each line: technique, why it failed, and where the evidence is.
     It exists to prevent an agent from repeating an attempt already marked as a failure —
     data is recomputed, a failed attempt is repeated. -->

- Inheriting the strong language of `C-094` (exponent `-0.415` as if it were a theorem): it is an **empirical fit without a closed form**, treatable only as an empirical power law R2. Evidence: `LOG_PESQUISA.md` "What NOT to do" item 1, audit caveat `P-012`. Nearby literature identified and not exhausted: Sarkozy; Granville-Ramare.

- The p-adic window lemma of the announced proof of RH, used alone: it bounds the valuation from above (the decay asks for a bound from below) and, summed over the primes, diverges, without certifying even a positive fraction of squarefree n. Evidence: [[research/labs/crivagem-kummer-altas-dimensoes/expoente-squarefree-2026-11-22.md]].
- Reading an asymptotic exponent from a fit at small N (1.44 of `C-073` at N=120): the exact count up to N=8000 gives a local exponent 2.014, compatible with D-1. Evidence: [[research/labs/crivagem-kummer-altas-dimensoes/expoente-squarefree-2026-11-22.md]].

## Lab references

- Odds ratio of squarefree integers, `(1 - 1/ζ(2))/(1/ζ(2)) = ζ(2) - 1 ≈ 0.644934` (base case over the integers, constant density; [relato: output of `experimentos/razao-chances-squarefree.js`]): [[research/labs/crivagem-kummer-altas-dimensoes/razao-chances-squarefree-2026-11-27.md]].

## Data to check

<!-- To check: the inventory of the legacy lab has not yet been verified in this layer. -->
