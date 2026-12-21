---
id: LAB-UNIFICACAO-FINE-STRUCTURE-ALPHA
tipo_documento: investigacao.lab
estado_documental: ativo
autoria: Guilherme Farias Lima
estado_lab: aberta
origem_legada: legacy/labs/unificacao_fine_structure_alpha/
origem: migracao do conceito de lab, a partir de obsidian/labs
criado_em: 2026-08-12
atualizado_em: 2026-08-14
---

# LAB-UNIFICACAO-FINE-STRUCTURE-ALPHA — unificacao_fine_structure_alpha

*(English translation of `research/labs/unificacao-fine-structure-alpha/lab.md`. The Portuguese original is the record and the one the tools read; front matter, ids, lab names, task and opportunity ids, claim ids and file names are unchanged. Decimal commas of the original are written as points.)*

## Object

Formulated by the director (agente-1) on 2026-08-14, from `obsidian/labs/unificacao_fine_structure_alpha/README.md` (proposal `P-014`, R2), frozen in the bundle of `T-034`. The document has a measured quantity and a declared analogy; the object is **the quantity**:

The **spectral signature of the squarefree sieve error**: the peaks of the FFT of `E(e^u).e^{-u/2}` fall at the frequencies `gamma_n/2` (half the Riemann zeros) and collapse under Shuffle Control — does the signature survive at `N = 10^7` with a super-resolved grid, multiple seeds and logarithmic detrend, or is it an artifact of discretization and of `ln(x)` drift in logarithmic sampling?

Measured in the legacy (starting point, `N = 2.10^6`, `2^15` bins): a peak at `gamma = 6.9786` against the target `gamma_1/2 = 7.0673` (deviation 0.0887), SNR 7.71; under Shuffle Control the SNR falls to 2.26 (-70.71%); under Bin Sensitivity the position varies 0.0019%.

## What this lab is NOT

- It is **not** the identification `alpha <-> X`, `alpha^2 <-> X^2`, `alpha/2pi <-> gamma/2pi`: the document itself declares it a *scale-structure isomorphism* — a formal analogy, and explicitly **does not** assert that primes govern physical forces. An analogy has no kill criterion and is not an object of a lab;
- It is not the Selberg spectral duplication as an independent result: **retracted in `R-11`** (a trivial Fourier identity);
- It is not the Kummer bipartition / frontier `p^2 <= 2n` — the object of `LAB-RELACAO-PRIMO-QUADRADO-AVANCADO`;
- It is not the spectrum of `L(E,s)` of elliptic curves — touches `LAB-CURVAS-ELIPTICAS-SCHOOF`.

## Inheritance

Legacy lab at `legacy/labs/unificacao_fine_structure_alpha/`. The content remains there and was not migrated; what migrates here is the ENTITY, so that the flow knows this research exists and is open.

## Closing criterion

Formulated by the director (agente-1) on 2026-08-14, **transcribing the criterion that the legacy itself had already pre-registered** (§"Kill Criterion of the Hypothesis") and fixing the outcome. It closes as `refutada` if:
(1) Bin Sensitivity or the Jitter Test indicate that the peaks at `gamma/2` are statistical artifacts of discretization; OR
(2) the systematic variation of windows in the linear sieve violates the monotone convergence of dispersion predicted by Goldston-Montgomery (`1 - ln H / ln X`).
It closes as `resolvida` if the signature survives at `N = 10^7`, multiple seeds and logarithmic detrend, with reproducible SNR and a stable peak position. This lab does **not** close by argument about `alpha`: the analogy is not falsifiable and does not count as an outcome.

## Discarded techniques

<!-- Append-only. Each line: technique, why it failed, and where the evidence is.
     It exists to prevent an agent from repeating an attempt already marked as a failure —
     data is recomputed, a failed attempt is repeated. -->

- Treating the Selberg Spectral Duplication as an arithmetic result of its own: **retracted in `R-11`** — the proof of `(Ê_2 h)(r) = 2h(2r)` is the change of variable `u = v/2` in two lines, and the Weil Formula holds for any admissible Fourier pair; applying it to a scaled function brings no new result about zeros or primes.

## Data to check

<!-- To check: the inventory of the legacy lab has not yet been verified in this layer. -->
