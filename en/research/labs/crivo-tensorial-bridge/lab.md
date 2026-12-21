---
id: LAB-CRIVO-TENSORIAL-BRIDGE
tipo_documento: investigacao.lab
estado_documental: ativo
autoria: Guilherme Farias Lima
estado_lab: aberta
origem_legada: legacy/labs/crivo_tensorial_bridge/
origem: migracao do conceito de lab, a partir de obsidian/labs
criado_em: 2026-08-12
atualizado_em: 2026-08-14
---

# LAB-CRIVO-TENSORIAL-BRIDGE — crivo_tensorial_bridge

*(English translation of `research/labs/crivo-tensorial-bridge/lab.md`. The Portuguese original is the record and the one the tools read; front matter, ids, lab names, task and opportunity ids, claim ids and file names are unchanged. Decimal commas of the original are written as points.)*

## Object

Formulated by the director (agente-1) on 2026-08-14, from `obsidian/labs/crivo_tensorial_bridge/LOG_PESQUISA.md` (sections "What became KNOWN on 02-03/Aug" and "Current state 2026-08-03") and `README.md`, frozen in the bundle of `T-034`:

**`v̂(k,x) = V_Lambda(x;q)/x`** with `q = P_k#` — is it `O(1)` in `x` (and the measured rise of `R(k)` is an effect of measuring at `x < q^2`), or does it grow like `ln q`? The answer decides whether any form of CUN survives — a bound **on an interval** `x in [q^2, X_0(k)]` — and, with it, the BTT bridge `C-111` (a **conditional** reduction, never a non-circular route to RH).

The statement "CUN for all `x >= q^2`" is **no longer** the object: it is closed by a theorem (Fiorilli-Martin, Thm 1.4, unconditional `Omega(x (log_3 x)^2)` for fixed `q`).

## What this lab is NOT

- It is not the strong statement of CUN nor Strong CUN `V̂ <= (k ln k)^2/phi(q)` — the first fell by a published theorem, the second is `C-110`, **refuted** with a growing gap (24x, 262x, 3892x at `k`=5,6,7);
- It is not the regime of **fixed** `q` with CRT/primorial variance — closed by `C-109` (R4); a briefing in that regime is re-research of a confirmed claim;
- It is not the vertical Sato-Tate axis nor the layers `c_k(P_p)` — the object of `LAB-SATO-TATE-VERTICAL-CLIQUES`;
- It is not the information removed by a signature of primorial hyperplanes (`B_excesso`) — the object of `LAB-INFORMACAO-CRIVO-GAPS`.

## Inheritance

Legacy lab at `legacy/labs/crivo_tensorial_bridge/`. The content remains there and was not migrated; what migrates here is the ENTITY, so that the flow knows this research exists and is open.

## Closing criterion

Formulated by the director (agente-1) on 2026-08-14. It closes when `CTB-P-001` decides, on a fresh band (`x in {10^8, 3.10^8}`) and against the two nulls (shuffling and pseudo-prime replica), between the two rival **zero-parameter** predictors separated by 7.8x at `k=5` — outcome `resolvida` or `refutada` according to the verdict. It also closes by `no_go` if it is measured that no reachable scale separates the predictors (the legacy already showed that pattern: a hundred orders of magnitude in `x` buy less than 2 units of `(log_3 x)^2`). It closes by `superada` if what survives of CUN is exactly the form averaged over `log x` that Hooley already proved under GRH — in that case the lab has no content of its own.

## Discarded techniques

<!-- Append-only. Each line: technique, why it failed, and where the evidence is.
     It exists to prevent an agent from repeating an attempt already marked as a failure —
     data is recomputed, a failed attempt is repeated. -->

- Multiparametric fit `R(k) = L - c/k^d`: 3 parameters for 6 points; leave-one-out moves `L` between **0.799 and 1.147** — it crosses 1.0, which is the threshold that decides whether CUN survives. Verdict **INCONCLUSIVE** (`LT-007`). Evidence: `VERIFICACAO_CUN_ASSINTOTICA_2026-06-01.md`.

- Pre-registering the no-go of CUN as an experiment: it **is not refutable by experiment**. The no-go is a consequence of a published theorem (Fiorilli-Martin Thm 1.4) plus an algebraic identity, and `N-001` §7 measured that no reachable scale would decide it — between `x=10^7` and `x=10^9`, `(log_3 x)^2` rises 0.18 against the 13.6 needed at `k=7`. Evidence: `LOG_PESQUISA.md` "What NOT to do" item 7.

- Citing the points `k=8,9,10` of `analise_asintotica_cun.md` as evidence: the binaries that generated them (`cun_extreme_scale.exe`, `cun_arbitrary_k.exe`, `fit_ratio_final.py`) **do not exist in the repository** (search on 01/Aug). A number without a regenerable script is not evidence (§43). They are exactly the points that support the sentence "CUN asymptotically valid for every k".
- **Reconfirmed on 2026-08-31 (`OP-088`), and broader than the item above records:** a search for
  `cun_extreme_scale`, `cun_arbitrary_k`, `fit_ratio_final`, `cun_regime_ladder`,
  `btt_r3_validation`, `btt_cun_investigation`, `crivo_tensorial_bridge.py` in the whole repository
  (including `fontes-legadas/`, `research/tarefas/*/bundle/`) finds no `.py`,
  `.exe` or `.c` file — only Markdown documentation that mentions them. It is not only the extreme experiment
  (`k=8,9,10`) that is without a generator: the very `codigo/btt_r3_validation.py` that `CTB-P-001 §3.1`
  names as the base to extend (or replace by a segmented sieve) also does not exist in the repo. There
  is no executable version of the generator to run at any scale — the risk named in
  `CTB-P-001` is not "extreme scripts absent", it is "the whole `codigo/` of this lab is absent".
  No point of `CTB-P-001` (block A, B, C or D) is regenerable today without writing `codigo/`
  from scratch. A negative result recorded, not reconstructed in this round.

- Citing `C-035`: the ID **does not exist** in `REGISTRY.md`. The claim of the BTT bridge is `C-111`, and it is **conditional**. Also do not cite `analise_asintotica_cun.md` §3 Obs. 1 ("`V̂` is incredibly stable as `x -> infinity`") — measured as FALSE: `v̂(k=2)` falls by a factor of 14.1 between `x=10^6` and `x=10^7`.

## Data to check

<!-- To check: the inventory of the legacy lab has not yet been verified in this layer. -->
