---
id: LAB-CAMINHO-B
tipo_documento: investigacao.lab
estado_documental: ativo
autoria: Guilherme Farias Lima
estado_lab: encerrada
desfecho: refutada
origem_legada: legacy/labs_archive/caminho_B/
origem: migracao do conceito de lab, a partir de obsidian/labs_archive
criado_em: 2026-08-12
atualizado_em: 2026-08-31
---

# LAB-CAMINHO-B — caminho_B

*(English translation of `research/labs/caminho-b/lab.md`. The Portuguese original is the record and the one the tools read; front matter, ids, lab names, task and opportunity ids, claim ids and file names are unchanged. Decimal commas of the original are written as points.)*

## Object

Formulated by the director (agente-1) on 2026-08-14, from `obsidian/labs_archive/caminho_B/README.md` and `RESULTADOS_CAMINHO_B.md`, frozen in the bundle of `T-034`:

Does the **bias of `f(X,Y) mod W`** on the orbits `Q_m = m.Q` of secp256k1 (`W` primorial or small prime) **depend on the private key `k`**, allowing the ECDLP search space to be reduced by a factor `W`?

The legacy answers: **no**. 27 projections, 11 statistical batteries on GPU; `X` and `Y` in isolation are indistinguishable from uniform; the only bias (`(X.Y) mod W`, `Z ~ 30`) is **structural** to the curve `y^2 = x^3 + 7` (quadratic residues) and replicates with correlation `>= 0.995` across 8 distinct keys. The object is formulated and **already measured**.

## What this lab is NOT

- It is not the algebra of the orbit, the telescoping of `psi_m` nor the PROD->SUM barrier — the object of `LAB-ECDLP-ORBIT-INVESTIGATION`;
- It is not the CM Resonator Law nor the point count by Schoof — the object of `LAB-CURVAS-ELIPTICAS-SCHOOF`;
- They are not the "next possible paths" listed in the report (projections of order 4+, Jacobian domain, distributed Kangaroo): they are unmeasured backlog, and each would require its own object.

## Inheritance

Legacy lab at `legacy/labs_archive/caminho_B/`. The content remains there and was not migrated; what migrates here is the ENTITY, so that the flow knows this research exists and is open.

## Closing criterion

The object of the lab (does the bias of f(X,Y) mod W on the orbits of secp256k1 depend on k?) was formulated
by T-034 on 2026-08-14. Resolved on 2026-08-31 (OP-064): the legacy (27 projections, 11 GPU
batteries) measures X and Y as indistinguishable from uniform; the only bias -- (X.Y) mod W, Z~30 -- replicates with
correlation >= 0.995 across 8 distinct keys, that is, it is structural to the curve y^2=x^3+7 and not to the
key k. The closing criterion (T-034) is satisfied by the legacy itself, with no new measurement
necessary. Outcome: refuted -- the hypothesis of dependence on k does not survive the control
across keys.

## Discarded techniques

<!-- Append-only. Each line: technique, why it failed, and where the evidence is.
     It exists to prevent an agent from repeating an attempt already marked as a failure —
     data is recomputed, a failed attempt is repeated. -->

- Linear and non-linear projections of `(X,Y) mod W` as an oracle of `k`: 27 projections measured, all uniform (chi^2 consistent with perfect uniformity; Rayleigh p = 0.506-0.935; target channel never in the top 5; lag-1 autocorrelation `r = -0.0029`). The two biases found — `(X.Y) mod 30` and `(X.Y+X+Y) mod 30`, `Z ~ 30` — are **structural**, independent of `k` (Test 6, 8 keys, correlation `>= 0.995`).

## Data to check

<!-- To check: the inventory of the legacy lab has not yet been verified in this layer. -->
