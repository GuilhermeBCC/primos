---
id: research.labs.crivagem-kummer-altas-dimensoes.razao-chances-squarefree-2026-11-27
tipo_documento: sintese.nota_tecnica
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-27
atualizado_em: 2026-11-27
---

# Odds ratio of the squarefree integers

*(English translation of `research/labs/crivagem-kummer-altas-dimensoes/razao-chances-squarefree-2026-11-27.md`. The Portuguese original is the record. Ids, commands, paths, formulas and numbers are unchanged; decimal commas are written as points.)*

A record requested by Guilherme in chat on 2026-11-27. A reference note: it **does not promote, does not
retract and does not close the lab**. It has not passed the bar of `AGENTS.md` §2.5.

## The relation

Let `p = 1/ζ(2) = 6/π²` be the natural density of the squarefree integers (a classical result).
The ratio between the chance of an integer **not** being squarefree and the chance of **being** is

$$\frac{1 - 1/\zeta(2)}{1/\zeta(2)} = \zeta(2) - 1 \approx 0.644934$$

and the inverse ratio is `p/(1-p) = 1/(ζ(2)-1) ≈ 1.550546`. [relato: saída de `razao-chances-squarefree.js`, tabela abaixo]

**Deduction (one line).** Multiply numerator and denominator by `ζ(2)`: `(ζ(2) - 1)/1`.

**Reading.** `ζ(2) - 1 = Σ_{n≥2} 1/n²`: the odds ratio is the Basel sum without the term `n = 1`.
`ζ(2)` alone is not a probability (it exceeds 1); it is the factor that takes the density `p` back to 1.

## Numbers and source

All from `node research/labs/crivagem-kummer-altas-dimensoes/experimentos/razao-chances-squarefree.js 10000000`,
output in [[research/labs/crivagem-kummer-altas-dimensoes/experimentos/razao-chances-squarefree.saida.txt]]:

| quantity | value |
|---|---|
| `ζ(2) = π²/6` | 1.644934 |
| `p = 1/ζ(2)` (density) | 0.607927 |
| `1 - p` | 0.392073 |
| `(1-p)/p` and `ζ(2)-1` (floating-point difference: 0) | 0.644934 |
| `p/(1-p)` | 1.550546 |
| count of squarefree in `1..10^7` | 6079291 (fraction 0.607929) |
| `(1-p)/p` empirical, `n ≤ 10^7` | 0.644929 |

**Correction to the source text.** The text pasted in the chat gave the inverse ratio as `≈ 1.5503` [relato: texto colado pelo Guilherme no chat, 2026-11-27]. The
script gives `1.550546`, that is `≈ 1.5505`.

## Link with this lab

It is the base case over the integers (**constant** density `1/ζ(2)`) of the lab's object, where the `K`-free
density of multinomials **decays** as a power of `N`. For general `K`, the analogue over the integers is
`1/ζ(K)` and the ratio becomes `ζ(K) - 1`. Nothing here measures `beta(D,K)`.
