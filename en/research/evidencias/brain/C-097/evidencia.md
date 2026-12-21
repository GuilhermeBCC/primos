---
id: EVD-A-BRAIN-C-097
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-21
alvo: "[[research/evidencias/brain/C-097/evidencia.md#^A-BRAIN-C-097]]"
tipo_enunciado: equivalencia
estado_epistemico: confirmado_no_escopo
rigor: R2
originalidade: nao_avaliada
modo_sustentacao:
  - argumento_teorico
  - evidencia_computacional
legado_id: C-097
legado_status: CONFIRMED
legado_claim_sha256: 07a47bf5397a9b0907e3ba6745a956aa667c9caf23454591fdf538c2c42e2aa4
legado_evidencia_sha256: fb4e42560506bae5213887bfbbd22c856bd48fafb24c3463251c5b6f2565a6c4
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY.md]]'
---

# Prepared dossier — C-097

*(English translation of `research/evidencias/brain/C-097/evidencia.md`. The Portuguese original is the dossier of record and the one the validator reads; front matter, ids, file names and digests are unchanged.)*

> [!afirmacao] A-BRAIN-C-097 — tese_argumentativa
> Algebraic equivalence 𝒫_k ≡ f(A, A²,…, Aᵏ)
> Evidence: [[research/evidencias/brain/C-097/evidencia.md]]
^A-BRAIN-C-097

## Legacy state

- Status: CONFIRMED
- Scope: F-09
- Date: 30/May

## Evidence recorded in the legacy

`TEOREMA_COMPLETUDE.md` §6 (Theorem 2, Equivalence with A²) and §7 (Theorem 3, Completeness Hierarchy)

## Limitations

Equivalent in phase `preparada`: it is not authoritative and does not alter the legacy claim. Classification and equivalence require review by the revisor-integrador.

## Provenance and reproduction

Source: [[research/linhagens/src/SRC-BRAIN-REGISTRY.md]]. SHA-256 of the file: `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`.

## Split of 2026-08-21 — the spectral barrier moved to C-112

The legacy statement packed two statements under a `+`: this equivalence and the spectral
barrier for cospectral SRGs. `RC-C-097` finding 1 (`bloqueante`) measured that a single status
does not decide two statements. Step 1 of the smallest fix was executed — check in §6/§8 whether
the barrier is a corollary or an own result — and gave **own result**, by three measurements
in `TEOREMA_COMPLETUDE.md`:

1. it is labeled **Theorem 4**, in a document that reserves "Corollary" for §5 (Corollaries 1,
   2 and 3): the author distinguishes the two and chose theorem;
2. the proof adds an ingredient the equivalence does not contain — the closure in dimension
   3 of the algebra `span{I, A, J−I−A}` of the SRG;
3. it carries its own, narrower hypothesis (cospectral SRGs with the same parameters).

So step 2 applied: `C-097` keeps the equivalence (`equivalencia`), and the barrier
received a new ID, **`C-112`** (`no_go`), with `depende_de: C-097`.

**Declared consequences, and what was not done:**

- `tipo_enunciado` stopped being `tese_argumentativa`. Finding 3 (`menor`) of the opinion
  records that this classification was a palliative — the only type that accommodated two statements;
- `rigor` was **not** touched and remains `R2`. Finding 2 (`maior`) asks that each half receive
  the rigor its own evidence supports, and assigning rigor is the revisor-integrador's at
  migration, not of this act;
- **`C-112` does not have a prepared dossier yet.** `migrar.js prepare-claim` aborts with `ENOENT`
  since the renaming of `obsidian/` to `legacy/` — recorded in `OP-317`. Preparing the dossier
  by hand would be fabricating a migration artifact, and was not done;
- `algebraic_hierarchy.py`, cited by the legacy evidence since May, **does not exist in this
  repository** (`AUD-REGISTRY-79` §3; rechecked on 21/Aug). It left the cell for that reason, and
  what supports the equivalence are the sections of `TEOREMA_COMPLETUDE.md`.
