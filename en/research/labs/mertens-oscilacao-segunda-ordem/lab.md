---
id: LAB-MERTENS-OSCILACAO-SEGUNDA-ORDEM
tipo_documento: investigacao.lab
estado_documental: ativo
autoria: Guilherme Farias Lima
estado_lab: aberta
origem_legada: legacy/labs/mertens_oscilacao_segunda_ordem/
origem: migracao do conceito de lab, a partir de obsidian/labs
criado_em: 2026-08-12
atualizado_em: 2026-08-14
---

# LAB-MERTENS-OSCILACAO-SEGUNDA-ORDEM — mertens_oscilacao_segunda_ordem

*(English translation of `research/labs/mertens-oscilacao-segunda-ordem/lab.md`. The Portuguese original is the record and the one the tools read; front matter, ids, lab names, task and opportunity ids, claim ids and file names are unchanged. Decimal commas of the original are written as points.)*

## Object

Formulated by the director (agente-1) on 2026-08-14. **Conflict resolved in this pass:** the migration comment asserted that the legacy does not declare an object; the `README.md` frozen in `obsidian/labs/mertens_oscilacao_segunda_ordem/` literally declares an `**Objeto:**` field (the sequence `total_inf(p)`, its complement `restante(p)`, and the structure of the residual). The legacy wins, and the object below is the `README` field sharpened into ONE question with a kill criterion, using `LOG_PESQUISA.md`:

The **oscillation `O(p) = restante(p).ln(p) - e^{-gamma}`**, with `restante(p) = prod_{q<=p}(1 - 1/q) = 1 - total_inf(p)` — is there any statistic of `O(p)` with discriminating power **by construction** against nulls of the same density (Cramér and parity), that is, that separates primes from pseudo-prime sequences?

This is the mandatory formulation because the lab itself measured the larger lesson: **no statistic tested so far here distinguishes primes from random sequences of the same density.**

## What this lab is NOT

- It is not the exponent of the absolute residual (3 vs 2): a line **archived for good**, 2/2 attempts, and the result is already literature (Rosser-Schoenfeld, Dusart — `L-001`);
- It is not `H2` (`inf(p).p.ln(p) -> e^{-gamma}`): an algebraic corollary of `H1`, not an empirical hypothesis;
- It is not the information removed by a signature of primorial hyperplanes over classes of gaps (`B_excesso`) — the object of `LAB-INFORMACAO-CRIVO-GAPS`;
- It is not the Chebyshev race / distribution of `pi(x) - li(x)` as an object of its own: it is the mechanism **documented in the literature** (Lamzouri 2016; Rubinstein-Sarnak) and serves as context, not as discovery.

## Inheritance

Legacy lab at `legacy/labs/mertens_oscilacao_segunda_ordem/`. The content remains there and was not migrated; what migrates here is the ENTITY, so that the flow knows this research exists and is open.

## Closing criterion

Formulated by the director (agente-1) on 2026-08-14. It closes when:
(a) a statistic of `O(p)` exceeds the 99th percentile of **at least two** null models on a clean band, with a mechanical verdict issued — outcome `resolvida`; OR
(b) the **2nd and last** attempt of `D-005` (Article 6.3) fails — outcome `abandonada`, recording the finding that is already worth in itself: the oscillation follows from an analytic quasi-identity (`ln prod(1-1/q) = -sum 1/q - ...`, tied by partial summation to the counting function) valid for **any** sequence of the same density.
Hard resource restriction: the band `10^6-10^7` was consumed in `MER-P-004`; any future confirmation needs a new band, and `> 10^7` requires the owner's approval. Without a band there is no closing by (a).

## Discarded techniques

<!-- Append-only. Each line: technique, why it failed, and where the evidence is.
     It exists to prevent an agent from repeating an attempt already marked as a failure —
     data is recomputed, a failed attempt is repeated. -->

- Counting error `E* = (pi(p) - li(p)).ln(p)/sqrt(p)` as the carrier of the oscillation: **REFUTED** by mechanical verdict (26/Jul, 10 of 13 rules). On a clean, out-of-sample band `R^2 = 0.965/0.967` against `0.00044/0.00015` of the gaps — three orders of magnitude of separation — **and still refuted**, because the predictive advantage (0.381) stayed at the 65.3rd percentile against Cramér nulls and 45.9 against parity nulls, below the median. The numerical guard was met with ~7 orders of slack: it is not an artifact.

- Confusing a good fit with evidence: `R^2 = 0.96` out of sample on a clean band did **not** distinguish law from identity. The only test that distinguished was that of the nulls — hence a design without nested nulls is not eligible in this lab.

- Recycling the raw gap/oscillation correlation: measured three times, always ~0 (`avancos.md`, `N-001`, `N-002`). And not citing "excess of short and long gaps" as a mechanism of the literature: **without a primary source** (`L-004`, retraction) — neither Diamond-Pintz nor Carella mention gaps; the phrase only appears in automatic search summaries.

- Using `research:nulos` as evidence of a proposal without recomputing the proposal's statistic: it measures the self-calibrated 2nd-order coefficient `c`, not the predictive advantage of an arbitrary candidate. It killed `MER-P-002` (defect B2).

- Launching a long computation without incremental checkpoint and without a budget per scale: `T-008` exceeded six hours and ended without a note, log or artifact — the real cost of **one** of the two attempts of `D-005` for zero evidence (`LT-009`/`LT-020`).

## Data to check

<!-- To check: the inventory of the legacy lab has not yet been verified in this layer. -->
