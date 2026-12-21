---
id: EVD-A-BRAIN-C-081
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-10-11
alvo: "[[research/evidencias/brain/C-081/evidencia.md#^A-BRAIN-C-081]]"
tipo_enunciado: estimativa
estado_epistemico: confirmado_no_escopo
rigor: R2
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-081
legado_status: CONFIRMED
legado_claim_sha256: 7ae33aa388ec703dd6b8a65235f3c41560ca2b1e5dec6bafd3b033c77c3e8db4
legado_evidencia_sha256: 29ee5a2727dec1a51c00f1bed290701e20f246bff38cd01846bf125a91ee64aa
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Prepared dossier — C-081

*(English translation of `research/evidencias/brain/C-081/evidencia.md`. The Portuguese original is the dossier of record and the one the validator reads; front matter, ids, file names and digests are unchanged.)*

> [!afirmacao] A-BRAIN-C-081 — estimativa
> Empirical polylogarithmic conjecture: ω₀/ln(p) ≈ 1.17 for 95 primes (p≤1201)
> Evidence: [[research/evidencias/brain/C-081/evidencia.md]]
^A-BRAIN-C-081

## Legacy state

- Status: CONFIRMED
- Scope: F-09
- Date: 24/May

## Evidence recorded in the legacy

`complexity_analysis.js`, consistent with ω=O(log p). ⚠️ **NUMBER DOES NOT REGENERATE — retraction pending the rite by `OP-105`.** The cited script uses 8 primes and measures swap time, not the ratio. The 1.17 comes from table P7 of `pattern_search.js` (evidence of C-078), which, **executed**, prints ω₀/ln(p) for **5** primes (13,17,29,37,41): the line for p=13 is worth **1.170** and the mean of the 5 is worth **1.1741** — both readings fall on the same table of 5 primes, rewritten here as if it were of 95. Exact measurement over the declared sample: mean **1.5512**, range [1.0589; 1.9263], drift **1.4123 → 1.6872** between the halves (cut at p=569, the boundary of the exact verification of C-076), and **ω(P₁₂₀₁)=13** (not ~8.3). The label *consistent with ω=O(log p)* is **false by citation**: ω(P_p) ≥ n(p) (the initial segment is a clique, 0 violations in 116 primes) and Graham–Ringrose (1990) gives n(p)=Ω(log p·log log log p) for infinitely many p ⟹ ω/log p unbounded. That bound is the **published state of the art** for Paley cliques, not a finding of the project. The conjecture ω = O(polylog p) survives intact. Source: `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md`; regenerable in 2.2s by `research/evidencias/omega-paley-exato.c`

## Limitations

Equivalent in phase `preparada`: it is not authoritative and does not alter the legacy claim. Classification and equivalence require review by the revisor-integrador.

⚠️ **The transcribed number does not regenerate.** `complexity_analysis.js` uses 8 primes and measures swap time, not the ratio `ω₀/ln p`; the 1.17 is the exact mean of the **5** primes of `pattern_search.js` (evidence of C-078), value 1.1741. Over the declared sample (95 primes, p≤1201) the exact measurement gives **1.5512**, with drift 1.4123 → 1.6872 and ω(P₁₂₀₁)=13. The label `ω = O(log p)` is false by citation (Graham–Ringrose, via ω ≥ n(p)). Source: [[research/evidencias/externas/MED-C081-omega-exato-ate-1493.md]]. **Retraction not executed** — pending the rite of `AGENTS.md §2.5` by [[research/oportunidades/OP-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem.md]].

## Dated note 2026-10-11 — the upper bound of n(p) and the route ω ≥ n(p) (T-233)

`T-233`, origin `OP-895`, basis `RES-T-229` and `RC-T-229`. It does not touch claim C-081, nor
`estado_epistemico`, `rigor` or `legado_status`, nor the pending retraction of `OP-105`: it only
records what the chain `ω(P_p) ≥ n(p)` cited in the cell (`REGISTRY.md:130`) can and cannot
yield, after `openai/math` 003a.

- **What 003a declares, conditional on its correctness.** *"Corollary 1.2. There are absolute
  constants A, C > 0 such that, for every odd prime p, the least positive quadratic nonresidue
  n(p) satisfies n(p) ≤ C(log p)A."* [LIDO — excerto de 003a, §1, l.285-288; a prova do
  corolário, l.295-300, também lida; os resultados de Bhargava–Ivanyos–Mittal–Saxena que ela
  invoca NÃO foram lidos] (`(log p)A` is the exponent `A` flattened by the text extraction; the proof
  gives "for example with A = 32", l.299).
- **Consequence for the route.** If the corollary holds, the lower bound `ω(P_p) ≥ n(p)` never
  exceeds `C(log p)^A`. Hence the initial-segment route **never refutes** `ω = O(polylog p)`, the
  live target that the cell and `F-03` declare untouched. Before this note, the cell said the conjecture
  "survives intact"; for that route there is now a reason (conditional on 003a)
  beyond the absence of refutation.
- **What the note does NOT do.** (a) It does not change that `ω = O(log p)` is recorded as false
  by citation: the upper bound of 003a and Graham–Ringrose (`n(p) = Ω(log p·log log log p)` for
  infinitely many `p`) coexist, since with `A ≥ 2` `log log log p ≤ (log p)^(A-1)` holds from
  some `p` on (`RES-T-229` §2.1). The Graham–Ringrose leg remains contested, never read
  (`OP-209`, `OP-333`). (b) It does not bound `ω(P_p)` from above: an upper bound of a lower
  bound does not bound `ω`; `MED-C081` §9 has `ω(P_853) = 13` with `n(853) = 2`
  (`RES-T-229` §2.2).
- **Under GRH, the same conclusion already held.** `RC-T-229` A2: the bound of Ankeny under GRH,
  `n(p) = O(log² p)`, gives the same consequence for the route `ω ≥ n(p)` [NÃO LIDO — conhecimento
  geral do revisor; nem Ankeny nem Bach estão no bundle de T-229]. What 003a adds, if
  correct, is to make it **unconditional**, not to create it. 003a itself calls these
  consequences classical (*"the following classical consequences unconditional"*, l.282) and
  the companion 003b attributes the passage from the zero-free half-plane to polylogarithmic `n(p)`
  to the *"method originating with Rodosskiĭ [42], in the form recorded in [33, Theorem 13.12]"*
  (l.81-82), with [33] = Montgomery–Vaughan [LIDO — excerto de 003b, §1, l.80-84]. The release attributes the passage to Rodosskiĭ; what it presents
  as new is the zero-free half-plane (Theorem 1.1). That only this is new is the project's reading, not a sentence of 003b.
- **Verification state on 2026-10-11.** `lean-docs/003.md` l.12: *"The paper's later
  applications are not included."* The catalog declares `review: status: unchecked`
  (l.26), and `README-openai-math.md` l.7 and l.9 say the collection has results "at different
  stages of verification" and that some non-formalized ones "could have issues". Corollary 1.2
  is not formalized in Lean. This note does not judge whether 003a is correct, and no Lean was
  compiled by this project.
- **If the corollary is withdrawn or contested by the authors, this note falls.** `main` of
  `openai/math` = `fd4aeeb2` on 2026-10-11.

## Provenance and reproduction

Source: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 of the file: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.
