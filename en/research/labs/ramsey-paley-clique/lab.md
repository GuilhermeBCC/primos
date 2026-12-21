---
id: LAB-RAMSEY-PALEY-CLIQUE
tipo_documento: investigacao.lab
estado_documental: ativo
autoria: Guilherme Farias Lima
estado_lab: encerrada
desfecho: refutada
origem_legada: legacy/labs_archive/ramsey_paley_clique/
origem: migracao do conceito de lab, a partir de obsidian/labs_archive
criado_em: 2026-08-12
atualizado_em: 2026-08-31
---

# LAB-RAMSEY-PALEY-CLIQUE — ramsey_paley_clique

*(English translation of `research/labs/ramsey-paley-clique/lab.md`. The Portuguese original is the record and the one the tools read; front matter, ids, lab names, task and opportunity ids, claim ids and file names are unchanged. Decimal commas of the original are written as points.)*

## Object

Formulated by the director (agente-1) on 2026-08-14, from `obsidian/labs_archive/ramsey_paley_clique/RESUMO.md`, frozen in the bundle of `T-034`:

The **clique number `omega(P_p)`** of the Paley graph (`p = 1 mod 4`, adjacency given by the Legendre symbol) — does BacktrackGreedy with budget `B = ceil(log_2 p)` and pruning by Turán/Pascal decay compute `omega(P_p)` in `O(p^{1.88})`, and do the two conditions on which this depends (`omega = O(log p)` and `sigma*/omega <= 0.7`) continue to hold beyond the 95 primes measured (`p <= 1201`)?

## What this lab is NOT

- It is not the decomposition of the clique layers `c_k(P_p)` as vertical moments of Frobenius traces — the object of `LAB-SATO-TATE-VERTICAL-CLIQUES`, **on the same graph**. The boundary: there the object is the closed formula of each layer `c_k`; here it is the **largest `k` with `c_k > 0`** and the cost of finding it. **Overlap recorded** and not resolved by this director (see `research/tarefas/T-034/outbox/propostas.md`);
- It is not the deficit `delta_k` of the arithmetic disjunction graph — the object of `LAB-INEVITABILIDADE-ESTRUTURAL-PRIMOS-RAMSEY`, whose Paley branch was closed there as numerical validation of literature;
- It is not graph isomorphism/hash — the object of `LAB-RAMSEY-ISOMORFISMO-5V`;
- It is **not** proving the conjecture `omega(P_p) = O(polylog p)`: it is an open problem of the literature (the proved state of the art is `sqrt(p/2)(1+o(1))`, Hanson-Petridis 2021), and this lab does not close by solving it.

## Inheritance

Legacy lab at `legacy/labs_archive/ramsey_paley_clique/`. The content remains there and was not migrated; what migrates here is the ENTITY, so that the flow knows this research exists and is open.

## Closing criterion

Formulated by the director (agente-1) on 2026-08-14: it closes as 'refuted' at the first prime on a
fresh band (outside p<=1201) at which omega exceeds the assumed O(log p) band -- the algorithm
loses the conditional guarantee and the O(p^1.88) falls with it. Resolved on 2026-08-31 (OP-106): the
hypothesis omega(P_p) = O(log p) is FALSE BY CITATION, not only by measurement. {0,...,n(p)-1} is a clique
of P_p (n(p) = least non-residue), hence omega(P_p) >= n(p); Graham-Ringrose (1990) proves
n(p) = Omega(log p . log log log p) for infinitely many p, hence omega/log p is unbounded. The measured
fresh band (MED-C081-omega-exato-ate-1493.md) confirms the pattern: the ratio omega/ln p rises from
1.4123 in the first half of the fresh sample to 1.6872 in the second, passing 2 twice
(p=1289 and p=1481, omega=15 in both). The closing criterion is satisfied by the formal
citation, independent of any debate about a numerical threshold. What is left standing: the
weaker conjecture omega(P_p) = O(polylog p) remains UNTOUCHED (proved state of the art is
sqrt(p/2)(1+o(1)), Hanson-Petridis 2021) -- this lab never intended to prove it. F-03 lists
"prove formal bound omega(P_p) = O(log p)" as the next step; that is invalidated and needs
a separate correction (outside the scope of this opportunity). Reopening the O(p^1.88) under the surviving
hypothesis (polylog) is a new task, not a closing of this lab.

## Discarded techniques

<!-- Append-only. Each line: technique, why it failed, and where the evidence is.
     It exists to prevent an agent from repeating an attempt already marked as a failure —
     data is recomputed, a failed attempt is repeated. -->

- Stating `O(p^{1.88})` as the complexity of the algorithm without the two conditionals: `RESUMO.md` itself marks the bar as **conditional on `omega = O(log p)` and `sigma* <= 0.7 omega`**, and neither is proved. Exact verification (Bron-Kerbosch) only exists for 49 primes (`p <= 569`); the other 46 are the heuristic's output against itself.

## Data to check

<!-- To check: the inventory of the legacy lab has not yet been verified in this layer. -->
