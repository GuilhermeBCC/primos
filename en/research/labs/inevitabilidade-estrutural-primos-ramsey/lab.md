---
id: LAB-INEVITABILIDADE-ESTRUTURAL-PRIMOS-RAMSEY
tipo_documento: investigacao.lab
estado_documental: ativo
autoria: Guilherme Farias Lima
estado_lab: encerrada
desfecho: abandonada
origem_legada: legacy/labs/inevitabilidade_estrutural_primos_ramsey/
origem: migracao do conceito de lab, a partir de obsidian/labs
criado_em: 2026-08-12
atualizado_em: 2026-08-31
---

# LAB-INEVITABILIDADE-ESTRUTURAL-PRIMOS-RAMSEY — inevitabilidade_estrutural_primos_ramsey

*(English translation of `research/labs/inevitabilidade-estrutural-primos-ramsey/lab.md`. The Portuguese original is the record and the one the tools read; front matter, ids, lab names, task and opportunity ids, claim ids and file names are unchanged. Decimal commas of the original are written as points.)*

## Object

Formulated by the director (agente-1) on 2026-08-14, from `obsidian/labs/inevitabilidade_estrutural_primos_ramsey/LOG_HISTORICO.md` (states of 29/Jul to 02/Aug) and `README.md`, frozen in the bundle of `T-034`:

The **clique deficit `delta_k(n) = N_k(TCG_n) / <N_k(null with preserved degrees)>`** of the arithmetic disjunction graph `TCG_n` — is there an **arithmetic** residue left in `delta_k` after matching, by construction, product viability, `nUniversais`, density and `cvGraus`? The live reading is **binary**: `tcgDentroDaFaixa_k(F) = true` and `tcgDentroDaFaixa_k(R) = false`, 6/6 cells in the two mixing targets already measured.

State of the denominator (`OP-037`): `<N_k(null)>` **has no known published asymptotic** for dense graphs with `Theta(n)`-heterogeneous degrees; there is a strong unverified candidate (Isaev-McKay, `arXiv:2508.18731`). The numerator is already literature (Tóth 2002).

## What this lab is NOT

- It is not the Paley branch: **closed** in this lab as numerical validation of literature (Article 5.3);
- It is not the maximum clique `omega(P_p)` — the object of `LAB-RAMSEY-PALEY-CLIQUE`;
- It is not the isomorphism/hash of small graphs — the object of `LAB-RAMSEY-ISOMORFISMO-5V`;
- It is not the spectrum of the coprimality graph over `Z` or `Z[i]` — the object of `LAB-GENERALIZACAO-ESPECTRAL-ALGEBRICA`;
- It is not the narrative exposition "primes and Ramsey as inevitable structures" (Green-Tao, Szemerédi, Schur): it is R0 motivation of the `README`, and admits no kill criterion.

## Inheritance

Legacy lab at `legacy/labs/inevitabilidade_estrutural_primos_ramsey/`. The content remains there and was not migrated; what migrates here is the ENTITY, so that the flow knows this research exists and is open.

## Closing criterion

Formulated by the director (agente-1) on 2026-08-14: it closes by B-009, whose five outcomes are already
terminal by design -- either IPR-P-002 is written, or the delta_k line is archived, outcome
abandoned. Resolved on 2026-08-31 (OP-090+OP-168, absorbed). The Object of this lab.md,
formulated by T-034 reading LOG_HISTORICO.md (a file of SUPERSEDED states that the lab itself orders
not to read in the normal cycle), treated delta_k as a live question -- a divergence with the current source
of the legacy lab itself. Checked directly in
fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/LOG_PESQUISA.md (lines 21-25,
"Current state" at 546-565): the H5/delta_k line was ARCHIVED BY MEASUREMENT on 2026-08-03 (N-008,
pre-registered outcome C) -- on the converged mixing target, delta_k does not separate TCG_n from a
set system with the same incidence. A clean negative is a gain, without promotion. IPR-P-002
was never opened. The gate of B-009 itself is satisfied on the 'archived' side: outcome
abandoned. The only fronts that remain (H1, H2, H4) are R0, never tested, and were NEVER
a formulated object of this lab -- LOG_PESQUISA.md is explicit that formalizing them is an "agenda decision"
still pending, not a continuation of the current object. Resuming requires the director to formulate a new object from
H1/H2/H4 (or open a new lab), a decision that is left for when someone makes that
formulation -- not invented here. The finding of OP-168 about arXiv:2508.18731 (does not cover the
denominator of delta_k) is left without an object: the denominator only mattered while delta_k was
pursued.

## Discarded techniques

<!-- Append-only. Each line: technique, why it failed, and where the evidence is.
     It exists to prevent an agent from repeating an attempt already marked as a failure —
     data is recomputed, a failed attempt is repeated. -->

- Reading `delta_k` as a discriminant of arithmetic degree heterogeneity: **measured and false** — `K(P,2)`, exactly regular (`cvGraus = 0`), has `delta_k < 1` at 15.4-51.9 sigma. Hard exclusion alone produces a deficit, and in the density-matched pair the **regular** one has the larger deficit. Evidence: `N-004`, cell of `D-001`.

- Stating the contrast `delta_TCG < 1 = delta_Paley` without an order qualifier: it is specific to `k=3` — it falls ~95x at `k=4` (`N-001`) and **inverts** at `k=5` (0.79x at `q=101`, `N-002`).

- Pre-registering any **value** of the ladder `zTriagem_k`: it was measured entirely on a mixing target of `20.` incidences that the lab itself measures as **not converged** (monotonic drift in `k`, negative in 6/6 cells). Changing the target by a factor of 5 shifts `z(F)` by +0.342/+0.386/+0.435, comparable to the entire value claimed (0.826/0.960/1.115). Only the binary reading survives. Evidence: `N-006` §4.2, `PP-001`.

- Citing `grauMin(TCG_n)` in a pre-registered criterion before reconciling: `N-005` §3.1 gives 8/10/14/16 and `N-006` §5.1 gives 7/9/11/13 for `n=30/40/50/60` — two **accepted** notes, the same quantity, divergent in 4/4, with all the other columns of the gate coinciding (§43, family `LT-006`/`LT-014`).

## Data to check

<!-- To check: the inventory of the legacy lab has not yet been verified in this layer. -->
