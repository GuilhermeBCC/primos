---
id: LAB-CURVAS-ELIPTICAS-SCHOOF
tipo_documento: investigacao.lab
estado_documental: ativo
autoria: Guilherme Farias Lima
estado_lab: aberta
origem_legada: legacy/labs/curvas_elipticas_schoof/
origem: migracao do conceito de lab, a partir de obsidian/labs
criado_em: 2026-08-12
atualizado_em: 2026-12-03
---

# LAB-CURVAS-ELIPTICAS-SCHOOF — curvas_elipticas_schoof

*(English translation of `research/labs/curvas-elipticas-schoof/lab.md`. The Portuguese original is the record and the one the tools read; front matter, ids, lab names, task and opportunity ids, claim ids and file names are unchanged. Decimal commas of the original are written as points.)*

## Object

Formulated by the director (agente-1) on 2026-08-14, from `obsidian/labs/curvas_elipticas_schoof/RESUMO.md` (B5/B6), `RESULTADOS.md` (Test 4, 9 curves) and `SINTESE_E_PROXIMOS_PASSOS.md`, frozen in the bundle of `T-034`:

The **resonance excess `rho(q,d)`** — the ratio between the observed frequency of `q | N_p` (with `N_p = p+1-a_p`) and the expected frequency `1/q`, for a primorial factor `q` and an elliptic curve with CM discriminant `d`. The Resonator Law asserts `rho(q,d) > 1 <=> (d/q) = +1`, and that `rho` depends **only on `d`**, not on the curve. Does it hold outside the 16 discriminants already fitted, and does it have a proof (via the Hecke factorization `L(E,s) = L(psi,s).L(psi̅,s)`), or is it a regularity of the sample?

Schoof's algorithm in `O(log^5 p)` is an **instrument** of this object, not the object: it is what allows measuring `a_p` at cryptographic scale. Recorded blocker: for `l >= 3` on generic curves the code still falls back to `O(p)`.

## Active line: bridge to isogeny graphs (2026-12-03)

Frontier in [[research/labs/curvas-elipticas-schoof/fronteira.md]]; results, still without an opinion, in [[research/labs/curvas-elipticas-schoof/ponte-isogenias-2026-12-03.md]]. Instrument until precedence is checked.

## What this lab is NOT

- It is not the **vertical** Sato-Tate axis (`p` fixed, Legendre family `Y^2=X(X-1)(X-v)`, clique layers `c_k(P_p)`) — the object of `LAB-SATO-TATE-VERTICAL-CLIQUES`;
- It is not the ECDLP: neither the projection oracle `X mod W` (`LAB-CAMINHO-B`), nor the orbit algebra and the telescoping `psi_m` (`LAB-ECDLP-ORBIT-INVESTIGATION`) — the same curve secp256k1 appears in the three, and the object is different in each;
- It is not the unifying survey of the three faces of the CRT (`LAB-SURVEY-3-FACES-CRT`);
- It is not the drafting/submission of a preprint: that is an editorial delivery, not an object of research, and must not consume a lab cycle.

## Inheritance

Legacy lab at `legacy/labs/curvas_elipticas_schoof/`. The content remains there and was not migrated; what migrates here is the ENTITY, so that the flow knows this research exists and is open.

## Closing criterion

Formulated by the director (agente-1) on 2026-08-14. It closes when:
(a) the Resonator Law has a **proved** statement (a route indicated by the legacy itself: Hecke factorization of CM curves) and passes an out-of-sample test on discriminants `d` not used in the fit — outcome `resolvida`; OR
(b) a counterexample appears: a `d` with `(d/q)=+1` without excess, or a generic curve with excess — outcome `refutada`.
The incomplete generic Frobenius (`l>=3`) does **not** close the lab: it is an instrument block, and the correct exit is `bloqueada` with an opportunity recorded, not closing.

## Discarded techniques

<!-- Append-only. Each line: technique, why it failed, and where the evidence is.
     It exists to prevent an agent from repeating an attempt already marked as a failure —
     data is recomputed, a failed attempt is repeated. -->

- The "sextuple" character (`decodificador_sextuplo.js`): it computed the Eisenstein variables and **never used them** to predict `a_p` — the computation fell back to brute force. Decorative code. Evidence: `SINTESE_E_PROXIMOS_PASSOS.md` §"What is WRONG", item 1.

- Wheel mod 210 and the quadratic wheel `(s mod 7, t mod 7)` as determinants of the selection rule among the 3 expressions of `|a_p|`: the distribution within each spoke is essentially uniform (~33% per rule), and the cells of the quadratic wheel have 3-6 samples — the highlights are statistical noise. The sign of `a_p` also has **no** bias per spoke (~50/50). Evidence: `SINTESE_E_PROXIMOS_PASSOS.md`, analyses V4.

## Data to check

<!-- To check: the inventory of the legacy lab has not yet been verified in this layer. -->
