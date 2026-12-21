---
id: LAB-ECDLP-ORBIT-INVESTIGATION
tipo_documento: investigacao.lab
estado_documental: ativo
autoria: Guilherme Farias Lima
estado_lab: encerrada
desfecho: abandonada
origem_legada: legacy/labs_archive/ecdlp_orbit_investigation/
origem: migracao do conceito de lab, a partir de obsidian/labs_archive
criado_em: 2026-08-12
atualizado_em: 2026-08-31
---

# LAB-ECDLP-ORBIT-INVESTIGATION — ecdlp_orbit_investigation

*(English translation of `research/labs/ecdlp-orbit-investigation/lab.md`. The Portuguese original is the record and the one the tools read; front matter, ids, lab names, task and opportunity ids, claim ids and file names are unchanged. Decimal commas of the original are written as points.)*

## Object

Formulated by the director (agente-1) on 2026-08-14, from `obsidian/labs_archive/ecdlp_orbit_investigation/README.md`, `status_2026_05_22.md` and `exp19_alternative_paths_report.md`, frozen in the bundle of `T-034`:

Does the **telescoping sum `S(M) = sum_k c_k = 2G_y . sum_j 1/(G_x - x(jG))`** on secp256k1 admit evaluation in `O(polylog M)` — that is, does there exist for the SUM the closed form that the PRODUCT already has (`prod c_k = (2G_y)^M . psi_3 . psi_{M+2} / (psi_2 . psi_{M+3})`, computable in `O(log M)`)?

That is the quantity on which the ECDLP depends, and the legacy measures it as a barrier: 5 candidates rejected in Exp 18, 5 alternative directions tested in Exp 19, and Barrier 7 records that `PROD -> SUM` requires a `log` in `F_p`, which is the DLP itself.

## What this lab is NOT

- It is not the projection oracle `X mod W` — the object of `LAB-CAMINHO-B`, refuted there;
- It is not the CM Resonator Law nor Schoof's algorithm — the object of `LAB-CURVAS-ELIPTICAS-SCHOOF`;
- It is not the chaotic dynamics of slopes as a Langlands dual (Front E of the Langlands lab): a narrative hypothesis, with no kill criterion in the legacy;
- It is not a practical cryptographic attack on real keys: the lab is about the **algebraic structure**, and the 8 recorded barriers say why the practical does not follow from it.

## Inheritance

Legacy lab at `legacy/labs_archive/ecdlp_orbit_investigation/`. The content remains there and was not migrated; what migrates here is the ENTITY, so that the flow knows this research exists and is open.

## Closing criterion

Object: does S(M) = sum c_k admit evaluation in O(polylog M), as the product already does? Resolved on
2026-08-31 (OP-065), checking status_2026_05_22.md frozen in the bundle of T-034: the table of
barriers labels Barrier 7 (PROD->SUM requires log in F_p = DLP) as "Structural", not as
"Demonstrated" -- and neither of the two legacy documents (status_2026_05_22.md,
exp19_alternative_paths_report.md) contains a formal proof of the barrier, only the
self-referential argument (crossing the barrier would solve the DLP itself) and the empirical rejection of 5
candidates in Exp 18/19. By the hierarchy of evidence of revisor-critico.md §4 (endorsed by the
reviewer on 2026-08-15), a declared barrier is not a formal demonstration, and 'refuted' would assert
more than 'structural' supports. Outcome: abandoned -- the object answered negatively at the
level of evidence available (none of the 5 alternative routes produced a closed form), without
claiming a proved no-go.

## Discarded techniques

<!-- Append-only. Each line: technique, why it failed, and where the evidence is.
     It exists to prevent an agent from repeating an attempt already marked as a failure —
     data is recomputed, a failed attempt is repeated. -->

- Five alternative directions to get around `PROD -> SUM` (Exp 19): (A) doubling `S(2M) = f(S(M), psi windows)` — no pattern, the chunk involves `psi_j` for `j = M+1..2M`, which the ladder skips; (B) chunk sum `F(psi_{a-1}, psi_a, psi_b, psi_{b+1})` — exists in principle, but each boundary tuple is unique (zero redundancy to infer `F`) and the degree grows with `b-a`; (C) alternating sums that telescope — only the trivial ones telescope.

- Looking for a trace of the EC orbit in the primorial wheel: the distribution over the spokes is **UNIFORM** (`chi^2 = 3.14` against critical 14.07 in 5.000 points, `W=30`). Fermat inversion is a perfect mixer (Barrier 1). The contrast with the primes is the point: primes have tautological structure in the spokes because they are defined by the sieve; the orbit has none.

## Data to check

<!-- To check: the inventory of the legacy lab has not yet been verified in this layer. -->
