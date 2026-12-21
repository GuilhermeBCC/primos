---
id: research.labs.curvas-elipticas-schoof.ponte-inversivel-2026-12-03
tipo_documento: sintese.nota_tecnica
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-03
atualizado_em: 2026-12-03
---

# Bridge with an inverse: curve `E/Q` of prime conductor ↔ `p` ↔ supersingular graph

*(English translation of `research/labs/curvas-elipticas-schoof/ponte-inversivel-2026-12-03.md`. The Portuguese original is the record; ids, commands, paths and numbers are unchanged; decimal commas are written as points.)*

Draft, without an opinion (`AGENTS.md` §2.5). **Instrument**: the bridge is Mestre's *method of graphs* and Pizer's
graph (Brandt), already in the literature `[NÃO LIDO — só trecho de busca: Wikipedia, Supersingular isogeny graph; Pizer 1990
não aberto]`. It is not progress. The volcano of [[research/labs/curvas-elipticas-schoof/ponte-isogenias-2026-12-03.md]]
**has no inverse** (the graph of `p` is the same for every `E`); this one does.

## 1. The bridge

- `E/Q` of prime conductor `p` → `p` (the conductor) → `X_p`: vertices = supersingular `j` in `F_{p²}`, edge `j → j'` with
  the multiplicity of the roots of `Φ_2(j,Y)`.
- `X_p → E`: the eigenvalues of `X_p` are `3` and the `a_2` of the newforms of level `p`; `a_2(E)` is one of them.
- `X_p → p`: by the characteristic polynomial (T2 below).

## 2. Measurements

`node research/labs/curvas-elipticas-schoof/experimentos/grafo-supersingular-inverso.js 200`, output in
`experimentos/saidas/grafo-supersingular-p200.txt`. Primes `5 ≤ p ≤ 200` (44 graphs).

- **T1.** In 11 of 11 curves tested (conductors 11, 17, 19, 37 ×2, 43, 53, 61, 79, 83, 89), `a_2(E)` is a root of the
  characteristic polynomial of `X_p`. Cross control: the same curve against `X_p` with a different `p` gives a root in 53 of 451
  pairs (≈11.8 %). The test uses only `ℓ=2`: 11 hits in 11 against ≈11.8 % by chance is strong, but it **does not identify**
  `E`; for that several `ℓ` would be needed (strong multiplicity one). The models of the curves came from memory: the hit
  is the verification of the model, not the other way around.
- **T2.** Characteristic polynomial of `X_p` equal for distinct primes: `p ∈ {5, 7, 13}` (one vertex, only `x−3`). For
  `17 ≤ p ≤ 200`, the characteristic polynomial is **injective** on the primes tested. Empirical, without proof, and `200` is the ceiling.

## 3. What the inverse is and is not

- `p → X_p → p`: an empirical inverse for `17 ≤ p ≤ 200`. For small `p` it collides.
- `E → p`: the conductor, exact.
- `X_p → E`: only the class of `a_2`. Recovering `E` asks for `Φ_ℓ` for `ℓ > 2`, not implemented.
- Covers `E/Q` of **prime conductor**. A prime `p` may have zero or several curves of conductor `p`.

## 4. Reproduce

```bash
node research/labs/curvas-elipticas-schoof/experimentos/grafo-supersingular-inverso.js 200
```
