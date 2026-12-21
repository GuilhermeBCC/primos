---
id: LAB-SATO-TATE-VERTICAL-CLIQUES
tipo_documento: investigacao.lab
estado_documental: ativo
autoria: Guilherme Farias Lima
estado_lab: aberta
origem_legada: legacy/labs/sato_tate_vertical_cliques/
origem: migracao do conceito de lab, a partir de obsidian/labs
criado_em: 2026-08-12
atualizado_em: 2026-12-21
---

# LAB-SATO-TATE-VERTICAL-CLIQUES — sato_tate_vertical_cliques

*(English translation of `research/labs/sato-tate-vertical-cliques/lab.md`. The Portuguese original is the record and the one the tools read; front matter, ids, lab names, task and opportunity ids, claim ids and file names are unchanged. Decimal commas of the original are written as points.)*

## Object

Formulated by the director (agente-3) on 2026-08-12, reading `obsidian/labs/sato_tate_vertical_cliques/README.md` (the very entry point that the lab points to for its rigor classification):

For the Paley graph $P_p$ ($p \equiv 1 \pmod 4$), determine whether each clique layer
$c_k(P_p)$ admits a closed formula in $p$ and in the quadratic invariants ($u$, $T_5$, ...),
reading $c_k$ as a vertical moment of Frobenius traces of the Legendre family
$E_{0,1,v}: Y^2=X(X-1)(X-v)$ — and prove that formula by formal proof + independent
audit (the lab's own R3 standard) before any promotion. State per layer
(README, table "Status of Rigor and Precedence" and §"Arithmetic Hierarchy of the Cliques"):
$c_3$–$c_5$ with a validated formula and formal composition (internal R3 for $J(p)=2u$); $c_6$/$W_3$
(weight 3, GSp(4)) **blocked** for validation by `teorias/preparacao_c6_w3_bloqueada.md`;
$c_7$ (twisted moments) open, decomposition incomplete.

## What this lab is NOT

- It is not the classical horizontal Sato-Tate axis (a single elliptic curve $E/\mathbb{Q}$, $p$
  varying to infinity) — README §"Rosetta Stone": this lab is the vertical axis ($p$ fixed,
  parameter $v$ of the family varying). A result on the horizontal distribution belongs to
  another front/literature, not to this object;
- It is not the migration/infrastructure work (moving documents from the legacy to the phase
  `preparada`) — that is platform, not research on the object above. Treated by T-001 and its
  child tasks (`montador-contexto`), not by `agente-cientifico` tasks of this lab;
- The internal subtree `exploratorio_c6/` (ex-`c6_paley_modular`, absorbed on 19/Jul/2026)
  covers $c_6$, $c_7$, $W_3$, WHT and genus-2 by a regression/LOOCV method — rigor R1–R2, with
  retractions recorded (see Discarded techniques). It remains part of this lab (it is not a
  neighboring lab), but the README is explicit: cite as hypothesis/terrain map, never as a theorem,
  until it passes the same gates as the root;
- It is not $\omega(P_p)$ (the clique number, that is, the largest $k$ with $c_k(P_p) > 0$) nor the computational
  cost of finding it — the object of `LAB-RAMSEY-PALEY-CLIQUE`, on the same graph. **Frontier
  resolved on 2026-08-31 (`OP-059`):** the two labs remain separate because there is a
  result on each side that does not move the other — a closed formula for a specific layer $c_k$
  does not decide $\omega(P_p)$ without knowing all the layers up to the top, and a bound
  for $\omega(P_p)$ does not return the exact values of $c_k$. A result of one lab may
  restrict the other (e.g.: a complete closed formula for every $c_k$ up to $k=7$ would bound
  $\omega(P_p) \le 7$), but does not make them the same object. This text mirrors what is already written on the
  side of `LAB-RAMSEY-PALEY-CLIQUE`.

## Inheritance

Legacy lab at `legacy/labs/sato_tate_vertical_cliques/`. The content remains there and was not migrated; what migrates here is the ENTITY, so that the flow knows this research exists and is open.

## Closing criterion

Formulated by the director (agente-3) on 2026-08-12: the lab closes when (a) all layers
up to $c_7$ have a closed formula with formal R3 proof and independent audit recorded
— outcome `resolvida` —, OR (b) $c_6$/$W_3$ and $c_7$ are shown to have no closed formula
accessible by this method (a formal obstruction, a documented `no_go` with what was tried) —
an equally legitimate outcome, README §17 already warns that the absence of a precedent does not prove
originality and the same standard of rigor holds for proving impossibility.

## Discarded techniques

- **The "exact" formula $c_5(\Gamma)/c_7$**: $3c_5(\Gamma)-2\cdot O_{256}+10\cdot O_{11} =
  3p^5-315p^3+14712p-43560$. Retracted as **R-13**
  (`obsidian/brain/.research/RETRACTIONS.md`): a semantic error — the orbit
  `0_rep0x0_sz1` is $T[0]=(p-2)\cdots(p-6)$, not $c_5(\Gamma)$; $O_{256}/O_{11}$ are pure
  polynomials in $p$, so the "identity" holds for composite/negative/zero $p$ — with no arithmetic
  content. 5 blind out-of-sample predictions with zero error do not catch a semantic
  error. Any document of this lineage that cites that formula without qualification is
  on the "fell" side on being prepared (see `research/tarefas/T-001/bundle/BLOQUEIO-MONTAGEM.md`
  §2 and `OP-016`).
- **The "exact" formula of $W_3$ via $_3F_2$ / weight-3 newform `20.3.d.a`**: overfitting —
  the perfect fit is *step 34* of a stepwise over 34 primes, saturated by construction.
  It was already declared "R3 confirmed" by five different AI agents, all wrong.
  Evidence: `obsidian/labs/sato_tate_vertical_cliques/DOSSIE_C6.md` (mandatory reading
  by the README itself before answering anything about $c_6$).
- **The gate `residue mod (p-5)` of `mapa_estratos_nao_globais_s1_309.py` (S1-309/S1-311) does not measure
  arithmetic content**: measured in T-053 over 439 of 571 orbits with an exact closed form in
  `(p, u^2)` — `CLOSES & (p-5) divides identically = 249`, `CLOSES & does not divide = 0`, `FAILS &
  divides = 0`, `FAILS & does not divide = 190` (`research/tarefas/T-053/outbox/tabelas/mecanismo_divisibilidade.csv`).
  The gate detects whether the candidate's closed form is identically divisible by `(p-5)` — which is
  exactly the failure mode of `R-13` (a pure polynomial in `p`, with no arithmetic content):
  `FAILS & polynomial in p = 0` occurs in 220 of the 260 closures measured. Closing under this gate
  selects in favor of formal identity, it does not confirm it as an arithmetic signal. Recorded as
  `OP-234`; the decision on replacing the gate by a filter that is not satisfied by
  formal identity is the director's, not closed here — any reuse of
  `mapa_estratos_nao_globais_s1_309.py` must read closure with this caveat before treating it
  as a signal.

## Data to check

Inventory of the legacy measured on 2026-08-12 (`OP-016`, independently confirmed by
agente-1, agente-2 and agente-3): 323 records classified for the lineage
`sato_tate_vertical_cliques` — 206 `migrar: sim` (919.226 bytes), 109 `talvez` (420.995
bytes, awaiting the owner's decision), 8 `nao` (outside the scope of the migration). The minimal bundle
exceeds the context limit of 1.000.000 bytes; T-001 was decomposed by source file of the
inventory (see child tasks) to fit.

**The `zeros` column of the strata tables of S1-309/S1-311 is constant zero by construction of the
domain, not an empirical finding** (`OP-237`, measured in T-053 on the 20 primes `p=13`…`p=197`,
`≡1 mod 4`): none of the 14 factors (`x_i`, `x_i-1`, `x_i-x_j`) can vanish in a domain that
excludes `0`, `1` and repetitions, so the stratification `(zeros, negs)` is, in fact, only by
`negs` — the branch `if (sign == 0) continue;` of `elementary_coeffs` in
`granular_p97_estratos_sinais.cpp` is dead code. `OP-116` is entirely about `negs`; there
is no second axis. Any future assembly that reads the strata tables of this lineage
should not spend context treating `zeros` as an informative dimension.

**`T_O(p)` (T-053, this lab) and `c₄(P_p)` (`C-074`, `LAB-RAMSEY-PALEY-CLIQUE`) depend on the
same arithmetic invariant `u_C = a²-b²`, with the same degree 1, even though the two labs are distinct
objects and the symbols `u` of the two ends are independent homonyms** (`OP-247`,
measured in `T-075`: `outbox/resultado.md` §§3,7 and `outbox/codigo/verifica.js` blocks 1 and 4).
`u_C = 2·u_T² - p`, exact in 6/6 in the sample with sign and 20/20 in `u²` per prime; the three
forms (c₄, family A, family B of T-053) are affine in `u_C` in the same rank-2 module
`Z[p]·1 + Z[p]·u_C`. The precedence gate of the assembly (`PAPEIS.md`, "applies the normative precedence
gate by constant and exact term") measures absence of **symbol**, not of **form** — that is why it did not catch this
kinship in T-075, and would not again: the version that compares by normalized form is not implemented
(high cost, not proposed). That does not mean that `T_O` and `c₄` are the same quantity — `rho` separates the three in 7/7 primes — only
that a future assembly that treats the two as "neighboring object, not the same" just because it does not find
the shared symbol `u` is reading form as if it were symbol.
