---
id: research.labs.curvas-elipticas-schoof.xp-volta-b-prova-2026-12-07
tipo_documento: sintese.nota_tecnica
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-07
atualizado_em: 2026-12-07
---

# Return B: the characteristic polynomial of `X_p` returns `p` (conditional proof and explicit decoder)

*(English translation of `research/labs/curvas-elipticas-schoof/xp-volta-b-prova-2026-12-07.md`. The Portuguese original is the record; ids, commands, paths, formulas, reading markers and numbers are unchanged; decimal commas are written as points. The thousands separator of the original ("78 494") is kept.)*

Draft, without an opinion (`AGENTS.md` §2.5). Continues [[research/labs/curvas-elipticas-schoof/xp-ida-e-volta-2026-12-07.md]]
§3. Idea and request of Guilherme (chat, 2026-12-07: *"Sim, provar"* — "Yes, prove it").

**Epistemic state:** the proof depends on three published facts (§1). They now have a secondary source read; the primary
source, Gross 1987, remains **not read**. The consequences the proof uses were **checked numerically** against
the graphs (§3). Until Gross is read, this is a proposition with a secondary source, without an integrator opinion.

## 1. Facts used

Primary source: Gross 1987, *Heights and special values of L-series*, §1. `[NÃO LIDO]`. Secondary sources that
reproduce it: Goren–Love, *Supersingular elliptic curves, quaternion algebras and applications to cryptography*, §3.2.2
(math.mcgill.ca/goren/PAPERSpublic/RISAT.pdf), and Hatcher, *Heights and L-series*, Can. J. Math. 42 (1990), §§1–2.
- **F1.** `M` (multiplicities of the roots of `Φ_2`) is the Brandt matrix `B(2)`: `B(m)_ik` counts the subgroups `C` of
  order `m` of `E_i` with `E_i/C ≅ E_k`. `[LIDO — Goren–Love §3.2.2, eq. (3.2) e a frase "B(ℓ) is the adjacency matrix
  of the directed graph", conferido nesta sessão por sed no texto extraído]`. The row is the output: `M = B(2)`, not the
  transpose.
- **F2.** Hecke relation: `B(2)² = B(4) + 2·B(1)`, with `B(1) = I` (since `p ∤ 2`). `[LIDO — Goren–Love §3.2.2,
  B(ℓ^{a+1}) = B(ℓ)B(ℓ^a) − ℓ·B(ℓ^{a−1}); relato: revisor crítico, que leu a imagem da p. 16 porque a extração de texto
  perde o ℓ]`.
- **F3.** Trace formula: `tr B(m) = Σ_{s ∈ Z, s² ≤ 4m} H_p(4m − s²)`, where `H_p(0) = (p−1)/24` and, for `N > 0`,
  `H_p(N) = Σ_O (h(O)/w(O))·c_p(O)`. The sum runs over the imaginary quadratic orders `O` whose discriminant divides
  `−N` with square quotient, `w(O) = |O^×|/2`, and `c_p(O) = (1 − (d_O/p))/2` when `p ∤ d_O`.
  - The form `Tr B(n) = Σ_{s²≤4n} H_p(4n−s²)` is in `[LIDO — Goren–Love (3.3), que cita Gross Prop. 1.9; conferido
    nesta sessão]`.
  - The normalization of `H_p` (`u(−4)=2`, `u(−3)=3`, `H_p(0)=(p−1)/24`; 0 if `p` splits, full weight if inert) is in
    `[LIDO — Hatcher 1990 §§1–2, Prop. 2.2; relato: revisor crítico; a extração tem ruído, o caso usado é legível]`.

## 2. Proposition and proof

Notation: `c_D = (1 − (D/p))/2 ∈ {0, 1}` for `p ∤ D`. The **Proposition** holds for every prime `p ≥ 11` (so
`p ∤ 2·3·5·7` and every `c_D` used is 0 or 1). Let `n` be the number of vertices of `X_p`, `t_1 = tr M` and
`t_2 = tr M²`. Define `u = t_2 − 3n`. Then `u` is an integer and:

```
c_4 = u mod 2
c_8 = (t_1 − c_4) mod 2
c_7 = (t_1 − c_4 − c_8) / 2
c_3 = ((u − c_4)/2 − c_7) mod 2
p   = 12n + 1 − 8·c_3 − 6·c_4
```

**Corollary.** `p ↦` characteristic polynomial of `X_p` is injective on the primes `p ≥ 5`, except for the class `{5, 7, 13}`.
Those three have `n = 1` and the same `X_p` (one vertex, three loops).

**Proof.**
1. **`n`** (F3 with `m = 1`, `s ∈ {0, ±1, ±2}`): `n = tr B(1) = H_p(4) + 2H_p(3) + 2H_p(0)`.
   - `H_p(4) = c_4·h(−4)/w(−4) = c_4/2`.
   - `H_p(3) = c_3·h(−3)/w(−3) = c_3/3`.
   - Hence `n = (p−1)/12 + (2/3)c_3 + (1/2)c_4`. This coincides with `n = ⌊p/12⌋ + {0,1,1,2}`, checked on the 667 graphs of
     `experimentos/saidas/xp-ida-e-volta-p5000.txt` (lines 1–2), which serves as a control of F3.
2. **`t_1`** (F1, F3 with `m = 2`, `s ∈ {0, ±1, ±2}`): `t_1 = H_p(8) + 2H_p(7) + 2H_p(4) = c_8 + 2c_7 + c_4`.
   The orders are those of discriminant −8, −7 and −4, all with `h = 1`.
3. **`t_2`** (F1, F2: `t_2 = tr B(4) + 2n`; F3 with `m = 4`, `s ∈ {0, ±1, ±2, ±3, ±4}`):
   - `s = 0`: `H_p(16) = c_4·(h(−16)/w(−16) + h(−4)/w(−4)) = c_4·(1 + 1/2)`. For `p ∤ 2`, the symbol of −16 is that of −4.
   - `s = ±1`: `H_p(15) = c_15·h(−15) = 2c_15`, each.
   - `s = ±2`: `H_p(12) = c_3·(h(−12)/w(−12) + h(−3)/w(−3)) = c_3·(1 + 1/3)`, each.
   - `s = ±3`: `H_p(7) = c_7`, each.
   - `s = ±4`: `H_p(0) = (p−1)/24`, each.
   - Total: `t_2 = 2n + (p−1)/12 + (3/2)c_4 + 4c_15 + (8/3)c_3 + 2c_7`.
4. **Algebra.** By step 1, `(p−1)/12 − n = −(2/3)c_3 − (1/2)c_4`. Substituting into step 3:
   `u = t_2 − 3n = c_4 + 2c_3 + 2c_7 + 4c_15`, an integer.
   - Since `c_D ∈ {0,1}`, `u ≡ c_4 (mod 2)` holds.
   - From step 2, `t_1 − c_4 = 2c_7 + c_8`, so `c_8 ≡ t_1 − c_4 (mod 2)` and `c_7 = (t_1 − c_4 − c_8)/2`.
   - Then `(u − c_4)/2 − c_7 = c_3 + 2c_15`, and `c_3` is the parity of that.
   - With `c_3` and `c_4`, step 1 gives `p = 12n + 1 − 8c_3 − 6c_4`. ∎
5. **Corollary.** The characteristic polynomial fixes `n` and the traces `t_k` (Newton identities), hence fixes `p` for
   `p ≥ 11`.
   - For `p ∈ {5, 7}`: by the formula for `n` (checked on 667 graphs), `n = 1`, and the only primes with `n = 1` are 5, 7
     and 13.
   - Every prime `p ≥ 11` other than 13 has `n ≥ 2`. For `p ≥ 17`, `n ≥ (p−1)/12 ≥ 4/3`, and `n` is an integer; for
     `p = 11`, `n = 2`. For `n = 1` the polynomial is `x − 3`, the same for the three.

## 3. Numerical check of the consequences of F1–F3

`node research/labs/curvas-elipticas-schoof/experimentos/xp-volta-b-decodificador.js 3000 1000000`, output in
`experimentos/saidas/xp-volta-b-p3000.txt`:
- on 426 graphs measured (`11 ≤ p ≤ 3000`), the formulas for `n`, `t_1` and `t_2` of steps 1–3 have **0 failures**;
- the decoder applied to the **measured** `(n, t_1, t_2)` returns `p` with **0 failures**;
- applied to the values of the formulas, on 78 494 primes `11 ≤ p ≤ 10⁶`, **0 failures** (it checks the code, not the mathematics);
- `p = 5` and `p = 7` have `n = 1, t_1 = 3, t_2 = 9` and decode as 13, as the corollary predicts.

The numerical check supports F1–F3 **in the cases `m = 1, 2, 4` used**. [relato: revisor crítico] The 426 measured
primes realize the 32 possible patterns of `(c_3, c_4, c_7, c_8, c_15)`, so all the branches of the decoder were
exercised. He also tested the 32 vectors and found 0 collisions in `(u, t_1)`. His scripts are in the scratchpad, not
in the repository.

## 3b. Critical opinion (2026-12-07, reviewer subagent, `model: sonnet`)

[relato: revisor crítico] Verdict **non-blocking**: failed to refute the proposition. He redid by hand the sums for `m = 1, 2,
4`, the orders by discriminant and the class numbers, without finding an error. The rite findings were applied in this version:
reading markers of F1–F3, pointer of the 667 and the justification of `n ≥ 2`.

## 3c. Integrator reviewer (2026-12-07, subagent `model: sonnet`, actor `revisor-integrador-2026-12-07`)

[relato: revisor-integrador] **It is not at a decision point.** None of the five decisions was issued and nothing was written
to the repository. The role's tool (`tarefas.js transition`) requires a task, and this line has no task, bundle nor
formal critical opinion. The classification is **exploration, R1/R2**: it does not go to the canonical surface (role §4–§5).

- **Checked by him with a command:** the `sha256` of the three outputs match the sidecars; the decoder reproduces the
  archived output (`… 600 100000`); the numbers of the note appear literally in the outputs cited.
- **Formal failures pointed out:** there is no `T-NNN` task nor bundle; the critical opinions exist only as a report (§3b),
  without `avaliacao.revisao_critica` in `research/revisoes/`; the scripts for the 32 patterns and the 0 collisions are only in the
  scratchpad.
- **Red gate, unrelated to this delivery:** `research/labs/clique-maximo-espacos/triagem-gerador-op1063-2026-12-07.md`
  (3 wikilinks and a missing `.log.md`), checked in this session by `npm run research:preflight`.

**Path to `accept_delivery`:** a task with a bundle, scientist → critic with a formal RC via `revisao-critica.js` →
integrator; the critic's scripts versioned or the two findings downgraded to unverified; the preflight green.

## 3d. Formal rite closed: T-323 (2026-12-08)

The delivery was redone as a task: [[research/tarefas/T-323/outbox/resultado.md]]. Scientist `sub-cient-ac`, critic
`sub-crit-ad` (opinion [[research/revisoes/RC-T-323-resultado-sustenta-a-proposicao-condicional-defeitos-so-de-r.md]],
severity `menor`) and integrator `sub-integ-ae`, three distinct actors. State `concluida`, checked in this session
by `grep estado_operacional` and `tarefas.js verify` (9 events). The proposition remains **conditional on F1–F3** and at R2;
Gross 1987 remains unread (OP-1073). The two findings that existed only in the scratchpad are now regenerable in
`research/tarefas/T-323/outbox/codigo/enumerar-32-vetores.js`. This note remains a lab draft: the delivery with rite is that of T-323.

## 4. Pending items

- Read Gross 1987 §1 in the original. Today F1–F3 have only a secondary source read.
- Opinion of the `revisor-integrador` (§2.5, condition 4): missing.
- Precedence checked on 2026-12-07: [[research/labs/curvas-elipticas-schoof/fronteira.md]] §7.
  - Published: the trace formula (Gross, via Ghantous Theorem 2.4) and the loop criterion (Ghantous Theorem 3.1 and
    Example 3, which is the case `t_1 = 0`).
  - Not found in the parts read of Ghantous, Arpin et al. and Codogni–Lido: the decoder and the injectivity corollary.
  - Originality is the owner's decision (§2.12), and this text does not assert it.
