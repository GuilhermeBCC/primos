---
id: EVD-A-BRAIN-C-076
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
alvo: "[[research/evidencias/brain/C-076/evidencia.md#^A-BRAIN-C-076]]"
tipo_enunciado: afirmacao_condicional
estado_epistemico: confirmado_no_escopo
rigor: R2
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-076
legado_status: CONFIRMED
legado_claim_sha256: 6f4a28057beef92f01bbde43f8998b539ae0e716aa60450299c3f52ab9d9d51f
legado_evidencia_sha256: 385c07c718b701380ae484622a1545368638f702ef90ed23f4a22cf0613e9948
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Prepared dossier — C-076

*(English translation of `research/evidencias/brain/C-076/evidencia.md`. The Portuguese original is the dossier of record and the one the validator reads; front matter, ids, file names and digests are unchanged.)*

> [!afirmacao] A-BRAIN-C-076 — afirmacao_condicional
> O(p^1.88) polynomial algorithm (conditional) for ω(P_p): BacktrackGreedy with budget B=⌈log₂p⌉
> Evidence: [[research/evidencias/brain/C-076/evidencia.md]]
^A-BRAIN-C-076

## Legacy state

- Status: CONFIRMED
- Scope: F-09
- Date: 24/May

## Evidence recorded in the legacy

95 primes (p≤1201), verified exact vs BK for 49 primes (p≤569)

## Limitations

Equivalent in phase `preparada`: it is not authoritative and does not alter the legacy claim. Classification and equivalence require review by the revisor-integrador.

## Provenance and reproduction

Source: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 of the file: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## Investigation note — the unnamed condition (OP-178, 2026-08-31)

**Finding, by reading a primary source, not executed.** The `REGISTRY` line marks the
algorithm as *"(conditional)"* without naming the condition. The preprint that describes
`BacktrackGreedy` —
`artigos/_outros-do-legado/labs_archive/ramsey_paley_clique/docs/PREPRINT_DRAFT.md` — names the
condition explicitly, in two layers that the REGISTRY line fuses into a single word:

1. **§4.2–4.3 (lines 139–153):** the conditional result depends on the conjecture **GAPS-S**
   (`σ*(p) ≤ β·ω(P_p)`), "empirically verified" for 362 primes `p ≤ 6000`. Up to here, the
   condition is the one that the estimated cost of this OP foresaw as the cheap case.
2. **But the proof of Theorem 4.3 (line 153) does not stop at GAPS-S.** It writes *"With
   `σ* ≤ βω = O(log p)`"* — substituting `ω(P_p)` by `O(log p)` **inside the proof itself**,
   without justifying the substitution. That substitution is exactly the **Paley Clique Conjecture**
   (`ω(P_p) = O(log p)`), which §6.1 of the same preprint classifies, in the very hierarchy the
   authors drew, as **Level 1 — "the hardest", "Open (50+ years)"** — distinct from and stronger
   than GAPS-S (Level 5, "the easiest", empirically verified). §6 even proves a
   "Barrier Theorem" showing that the standard routes to prove Level 5 directly **reduce
   to Level 2**, "essentially equivalent" to Level 1.

**Consequence.** The real condition of C-076's "(conditional)" is not only GAPS-S: it is GAPS-S **and**
`ω(P_p) = O(log p)`, and the second is exactly the Paley conjecture that `OP-106` measured false
by citation (Graham–Ringrose 1990: `n(p) = Ω(log p · log log log p)` for infinitely many `p`, hence
`ω(P_p)/log p` unbounded — the preprint's own §1.2, line 39, calls that conjecture
"Paley Clique Conjecture" and leaves it open, unresolved, so the preprint does **not** claim
to have proved it; the substitution of line 153 is an unjustified leap inside the proof of
Theorem 4.3, not a conscious claim to resolve it).

**What this note does not do — and why.** This note does not alter the ✅ cell nor the text of the
`REGISTRY` (`fontes-legadas/brain/REGISTRY.md`): a change to C-076's line is an addition to the
canonical surface of claims (`AGENTS.md` §2.5) and requires a merit opinion by the
`revisor-critico` and conformance by the `revisor-integrador`, two actors distinct from whoever
writes this note. The finding is recorded here, citable and verifiable by anyone who
reads lines 139–153 and 236–246 of the preprint, for when that formal review happens.
