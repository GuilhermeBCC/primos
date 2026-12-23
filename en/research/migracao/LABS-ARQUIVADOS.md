---
id: research.migracao.labs-arquivados.v1
tipo_documento: governanca.decisao
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

# Decision — archived labs enter by pointer, not by inventory

*(English translation of `research/migracao/LABS-ARQUIVADOS.md`. The Portuguese original is the record and the one the validator reads; front matter, ids, paths and lab names are unchanged.)*

**Decided by the owner on 2026-08-10.** The 5 labs in `obsidian/labs_archive/` are **not**
inventoried file by file. Each is referenced from the corresponding document of interest, and
the folder stays where it is.

**Reason:** they are closed lines. Inventorying 84 files to decide that almost nothing migrates
spends judgment in the wrong place — what matters is that the knowledge they produced remains
**reachable** from the canonical spine.

## 1. What the decision preserves, and what it does not

Preserves: traceability. Whoever reaches a claim can reach the lab that produced it.

Does not preserve: classification per document. No file in `labs_archive/` receives
`tipo_documento`, and therefore none of them can be cited as canonical evidence without going
through a migration of its own later.

The folder remains in the `legado` phase and **authoritative for itself** — this document moves
no one from phase (see [[research/migracao/propriedade.md]]).

## 2. Pointers

| archived lab | md / total | document of interest | what it produced |
|---|--:|---|---|
| `ramsey_paley_clique` | 48 / 242 | `brain/fronteiras/F-09_algebra_aritmetica_cliques.md`, `brain/pesquisas/complexidade_np_bacias_crt/C-021_isomorfismo_crivo_clique.md` | claims of the arithmetic algebra of cliques in Paley graphs (`C-074`–`C-081` and following) |
| `relacao_primo_quadrado_avancado` | 25 / 147 | `brain/REGISTRY.md` §F-08, `brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/` | material of the Kummer-spectral extension; `P-012` |
| `ramsey_isomorfismo_5v` | 5 / 14 | `brain/fronteiras/F-09_algebra_aritmetica_cliques.md`, `brain/propostas_arquivadas/P-011_isomorfismo_fractal_wl_hash_perfeito/`, `.../P-013_hierarquia_algebrica_completude_Pk/` | Fractal WL for graph isomorphism; `P-011`, `P-013` |
| `caminho_B` | 2 / 12 | **orphan** — see §3 | ECDLP projection oracle; declares itself *"Encerrado (hipótese refutada)"* |
| `ecdlp_orbit_investigation` | 4 / 4 | **orphan** — see §3 | 5 alternative directions for the PROD→SUM barrier in ECDLP |

## 3. Two orphan labs

`caminho_B` and `ecdlp_orbit_investigation` are **referenced by no document in `brain/`**.
Verified by searching the folder name in all `.md` files of `brain/`: zero occurrences for both.

Both are ECDLP and both are closed. The natural destination is frontier `F-07` (ECDLP/Bitcoin,
declared mature, with 25 closed experiments) and objective `O-04` (ECDLP and elliptic curves).
But **attaching them requires writing to `brain/`**, which depends on the owner's approval — so
it is recorded here and was not done.

The case of `caminho_B` deserves a note: it declares **hypothesis refuted**. A pre-registered
negative result is a result, and it is precisely the kind of material lost when a lab is
archived without a pointer. If `F-07` does not mention the refutation, someone may reopen the
same line without knowing that it has already died.

## 4. Limit of this decision

It applies to `labs_archive/`. It does **not** extend to the active labs of `obsidian/labs/`,
which remain inventoried file by file — in them there is a line in progress, and a pointer does
not replace knowing what is open.
