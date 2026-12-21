---
id: research.avaliacoes.estudo-prova-rh-2026-11-22.nota-de-leitura
tipo_documento: sintese.nota_tecnica
estado_documental: rascunho
autoria: Guilherme Farias Lima
fonte_autoria: Levent Alpöge, com Claude (modelo da Anthropic)
fonte_data: 2026-11-20
fonte_url: https://alpo.ge/lean.tar.gz.part01
criado_em: 2026-11-22
atualizado_em: 2026-11-22
---

# Study of the announced proof of the Riemann Hypothesis (Alpöge + Claude, 2026-11)

*(English translation of `research/avaliacoes/estudo-prova-rh-2026-11-22/nota-de-leitura.md`. The Portuguese original is the record and the one the validator reads; front matter, ids, Lean names, file names, commands and digests are unchanged. The reading markers keep the project's Portuguese form: `[LIDO — ...]`, `[leitura]`, `[juízo]`, `[hipótese]`, `[teste de brinquedo]`.)*

> [!aviso] **The result studied is not this project's and does not belong to Guilherme Farias Lima.**
> `autoria` identifies the record and the direction of the study, requested and conducted by Guilherme. The proof
> belongs to the source in `fonte_autoria`. The reading was executed by the agent Claude, which has the name of the
> declared co-author and is from the same company as the author: **it is not an independent reading**.
>
> This is **not verification, claim, merit opinion nor integration**. It receives no `C-ID`, is not an
> accepted source in `research/evidencias/externas/` and supports neither promotion nor retraction. Every
> consequence here is conditional on the correctness of the source.

## Why it exists

Guilherme's request on 2026-11-22: record what was established about the proof and study it to generate
something more useful for the project. The readings and tests lived in a temporary folder.

The markers used below:

- `[LIDO — ...]`: external source, with the depth;
- `[leitura]`: reading of Lean text, which was not compiled and may have a near-identical variant off the route;
- `[juízo]` and `[hipótese]`: the agent's inference;
- `[teste de brinquedo]`: runs on invented data and tests a mechanism, not the proof.

## Source and state of verification

| item | value | how it is known |
|---|---|---|
| note | `remark.pdf`, four pages, sha256 `3fc97784b71ddd44ff8aa0a177e99622a1c61b13cfa843a0989ee4a7a0cfeb8d` | `sha256sum remark.pdf`; [LIDO — texto completo, fórmulas conferidas na imagem] |
| package | `https://alpo.ge/lean.tar.gz.part01` to `part14`, sha256 of the concatenation `9631b4f020199e580ba86178cb56c6e9b09f690c2369a80dc4334aa93f49c7fc` | `cat lean.tar.gz.part* \| sha256sum` |
| declared environment | Lean v4.33.1, Mathlib `0df444a360eaa60ab8c11dca51a86af692955474` | [leitura] of the package files |
| final statement | `theorem riemannHypothesis : RiemannHypothesis := rhOfAll` | `cat src/Main.lean` |
| third parties | the Lean/Mathlib community declares statement and proof correct, checked with comparator, con-leche and con-ron | [LIDO — texto completo] <https://leanprover-community.github.io/blog/posts/riemann-hypothesis/> |
| this project | **did not compile and did not run `#print axioms`** | session limit |
| source text | sweep with baits, denominator and controls in the corpus | `varredura-fonte.js`, output in `varredura-fonte.saida.txt` |

The text sweep does not replace the kernel's listing of axioms. The package was not copied into
the repository. It is recovered by the URL, and the sha256 above says whether the bytes are the same.

## The line of reasoning, in one sentence

If G(x) were large, a non-zero integer period would be too divisible for the size it has;
hence G(x) is at most of order x^(1/2+ε), and that excludes a zero with real part greater than 1/2.

## The chain

The step number is that of the note's timeline. Everything is [leitura], unless marked otherwise.

### Exit (step 20)

`riemannHypothesis` ⇐ `rhOfAll := Formalism.VW.rh_of_every allChi` ⇐ `UpperTheory.EveryCharacter`
(no Dirichlet L(χ,s) vanishes in Re s > 1/2) ⇐ `ZeroFreeAll` ⇐ a one-sided bound on windows
(`ChebyshevInequalityOnWindows`, in `TopWin.lean`). The functional equation takes one from "no zero
on the right" to "on the line".

The bound on windows is not the only input. The path read in `MainConclusion.lean` and `TopPlug` also asks
for `GLq.Green`, `VWin`, `Hyps … DRS`, `recTExists` and the Galois representations
(`galoisLocalGlobalStrong_recParameter`), all built inside the package. The link
`ZeroFreeAll` ⇐ windows was read by signature, not traced end to end.

### Inequality (step 5)

`Formalism.Gz`, in `Formalism/StatementOC.lean`:

```text
G(x) = soma_{n<=x} Lambda(n)(x/n - 1) - x log x + (1+gamma)x
janelas: Gm(x) <= x^(1/2 + (eD+eL+7) eps)
```

The code uses `Level.Gm = Gz + soma_{ψ em KEPT menos 1} wt(ψ) · Re gChi(ψ)`, with weight 1 on the
marked character and 1/(3o+1) on the others, over the characters of the level (`Level.cyc ψ` in the output). Only with
KEPT reduced to the character 1 is this Gz. The inequality is conditional (family `EFamC` and `Tied`) and
holds for large x inside the windows
[leitura: `ExplicitFormulaErrorOfHostConditions.lean`, `TopWin.lean`].

### Central idea (steps 1, 8 and 14)

Stepanov uses multiplicity. The note says that, over the integers, it is imitated by a chain of theta
lifts and that the length suggested by Claude, for a sum of length X, was √X
[LIDO — remark.pdf, p. 1 and step 8, in the image; the text extraction loses the root sign].

Budget read in `errorBracketSizeWindows` and recomputed by `brinquedos/orcamento.js` from
the transcribed formula, which is not independent verification (exponents without the ε; the code asks
k = x^(9/2+10ε)):

```text
erro ~ x/m + m + k/n^2,   n = x^2, k = x^(9/2), m ~ x^(1/2)
```

The three terms stay at order x^(1/2).

### Object (steps 7, 12 and 15)

The number is the period at the top of m lifts. `perCol = zeC · Bu`, with zeC a root of unity: the Bessel period
does not depend on the Hecke character. The gluing uses, at each prime, the lattice of the best
character, and the divisibilities all fall on the same Bu. Definitions and statements were read. The
existence (`hEx`), the theta kernel and the proof of the identity were not.

### Gain (steps 2 and 10)

On a CM curve, at an inert prime, the derivative is highly divisible. A toy version, which is **not**
Lean's `ASK`: `ASK0 = soma_{p,i} log p · max(a/p^i − w, 0)`, which with x = a/w is
`w · soma_{n<=x} Lambda(n)(x/n − 1)`. This is how the primes enter G. Lean's `ASK` sums only
over inert primes, with 2 log p, weights w per class and a term for the ramified prime; the passage to
the complete sum brings the character terms (`Dejt`, `Gc`)
[leitura: `LocalQuadraticParts.lean`, `ZetaZeroFreeRegion.lean`]. The Hecke operator
commutes with the chain and one is spent per lift (the "coupon"). The price is paid by averaging, Markov and losses.

### Size (steps 9 and 14)

Read in `Formalism/LocalToGlobal/Divisibility/{Inputs,Numbers,NumbersLink,RecBridge}.lean`:

```text
por degrau:  soma ph(linhas) - logHook = ph(a) + erro
             soma linhas = a + k w + erro
             o covolume remove k w logOm; kappa e 2Fo saem
sobra:       MAIN = soma_topo [m(a log a - a - a logOm) - a log T] + perdas
             logOm = gamma + log(pi/v) - L'/L(1,chi)
```

MAIN has the size of the main term. It is not small. The three inputs (norm of the kernel by
Chowla–Selberg, Rallis, covolume) were not read.

### Tightening (steps 13 and 16)

Bost slopes give `ASK − MAIN <= perdas`, which becomes the bound on G. The non-vanishing comes from a
frames theorem (near-isometry and near-orthogonality give nearly full rank). The hypotheses
of that theorem, which are step 16, were not read.

### Losses

Averaging and Markov choose the weights; a p-adic window lemma bounds the bad weights; boxes become
segments and Pieri families with few bad families; the final sum uses elementary Chebyshev,
θ(X) ≤ X log 4. No circularity with RH appeared in what was read. That is not verification that
none exists.

### Helpers (steps 11, 17 and 19)

- **Tower:** n = 2^e of order x^(2+8ε); `OrdLargeJ` says that the order of l ≤ J forces
  J(l+1) ≥ 2^(s+2), so a small prime gives a long loop.
- **Behrend:** the marked set is large (fraction ≥ x^-ε) and has at most two points in
  any window of up to log²x steps. The lemmas are parametrized; this instantiation was not
  rechecked in the review.
- **Weak Vandiver (`VWin`):** with the finite lengths, and for every finite set of primes
  l, the sum of log l times the lengths of the Sha groups, also summed over e from 1 to just before
  t = floor(x^401), is at most sqrt(exp(x^ε)). In the case read, for each l the length is at most 2·v_l(NN), with NN
  a single non-zero integer made of Frobenius trace minus Eisenstein in U(3); a second prime
  p' covers l = p. It was not checked that the final theorem uses exactly this route.

## A baby version with demonstration

An elementary reconstruction made in the study. It is classical (Legendre, Chebyshev) and is not a step of the source.
For x ≥ 1 and N = floor(x):

1. x/n − 1 ≤ floor(x/n), because floor(t) > t − 1;
2. soma_{n≤x} Lambda(n) floor(x/n) = log N!, by Legendre's formula;
3. log N! ≤ N log N − N + 1 + log N, comparing the sum of log n with the integral of log t;
4. t log t − t grows for t ≥ 1 and log N ≤ log x, so log N! ≤ x log x − x + 1 + log x;
5. substituting in G, one gets **G(x) ≤ γx + log x + 1**.

It is the scheme "divisible against size" with an error of order x. The leap up to x^(1/2+ε) is the proof
studied. Numerical check: `brinquedos/htop-bebe.js`.

## Map of what was read

`[juízo]`, with the note's twenty-step timeline as a ruler:

| state | steps | what it means |
|---|---|---|
| idea read | 2, 5, 10, 12, 13, 15, 19, 20 | main idea read; it is **not** a checked proof |
| in part | 1, 7, 8, 9, 11, 14, 16, 17 | pieces missing |
| not read | 3, 4, 6, 18 | 3, 4 and 6 may be just the history of the discovery [hipótese] |

## Holes

- existence and construction of the object; theta kernel;
- proof of the period identity;
- origin of the three size inputs;
- congruences and index of the theta series (step 18);
- hypotheses of the relative trace formula (step 16);
- the deep part of weak Vandiver (`OneChar`, R=T, Kato) and the other cases;
- how "two per window" becomes a small loss;
- branch p < p0 and several leaves of the losses;
- which of the near-identical variants the final theorem uses at several levels;
- the large re-formalized theorems (Galois representations, local Langlands).

## Traps for whoever continues

- The package has many near-identical variants. Finding a name does not prove it is used: trace from
  `Main.lean` downward to the field used.
- `LocalToGlobal/Divisibility/PlaceRankTwoOne.lean` looks like the size line and is not the one that was
  followed here.
- The search of the import closure from `Main` did not finish in the session. An empty result of an
  interrupted search is not absence.
- `pdftotext` loses roots and Greek letters from the note. A formula is checked in the image.
- The package is untrusted data. Reading is safe; compiling executes code from the source and asks for an
  isolated environment. The sweep shows `mexe_ambiente=7`: five `run_cmd` in `BuildAid/D1..D5` (a list of
  names denied in the suggestions, inside `defaultTargets`) and two `addDecl` calls in
  `CutCptCopy.lean` (copying of declarations, which goes through the kernel [leitura]). It also shows
  `define_tatica_ou_macro=91`, not audited one by one.
- The sweep only reads `.lean` under `src`. The `lakefile.toml` stays outside and was read separately. A bait
  proves the pattern matches, not that every equivalent form would be caught.

## What the toy tests show and what they do not show

```bash
node research/avaliacoes/estudo-prova-rh-2026-11-22/rodar-brinquedos.js
```

The preserved output is in `brinquedos.saida.txt`. Each script says at the top what is left out of the model.

- They test bookkeeping and logic of isolated mechanisms, on invented data.
- They do not test the existence of the object, the deep theorems nor the composition of the pieces.
- There are weak mutants, visible in the output: in `hserv-bebe.js` the mutant does not break at some
  inert primes, the last line of `div-bebe.js` has a mutant with zero breaks, and the mutants "k nine"
  (`bracket-bebe.js`) and "C0 one less" (`contagem-bebe.js`) break only once.
- `janela-sinal.js` uses floating point, without interval arithmetic, and is nearly blind to a high zero
  off the line. It is not evidence for RH.

## What seems new

- The note describes itself as a descendant of Stepanov and presents the chain of lifts of length √X
  as the central finding [LIDO — remark.pdf, p. 1].
- Stepanov, theta lifts, Bost slopes, CM divisibility and Behrend are earlier
  [juízo: conhecimento geral, fontes não lidas].
- That the novelty is the combination and the repetition is `[juízo]`. Precedence was not established:
  there was a quick web search, read only by abstract, and that does not support absence.

## Where it may serve the project

Everything is `[juízo]` conditional on the source and awaits a task with an opinion.

| target | possible use | limit |
|---|---|---|
| `C-081`, Paley | GRH with Montgomery (1971), n(q) = Ω(log q · log log q), would give another leg against ω = O(log p), via ω(P_p) ≥ n(p) | [LIDO — só resumo de busca]; p ≡ 1 (mod 4) still has to be checked; it does not bound ω from above |
| `C-109` | the condition RH ∧ GRH(mod q) would become true | the equivalence does not change; the primorial route does not become a proof of RH |
| `C-111` | the x^(2/3) corollary, for q ≤ x^(1/3), would be implied by GRH for large x | the main statement has no log and, for fixed q, is stronger than the standard GRH bound; the CUN condition does not change; not checked statement by statement |
| Objective 6 and `OP-692` | RH would cease to be an open target | a third party's proof does not satisfy `DEC-011` §2.b, which asks for a project claim; the text of the objective is the owner's |
| primality | the Miller test would become unconditional | [juízo: conhecimento geral, fonte não lida]; impractical for very large integers |
| method | "very divisible against small" and the budget repetition against cost may serve the valuation sums of the Kummer labs and P-007 | [hipótese], untested |
| maximum clique, ECDLP, factoring | no use identified | judgment of what was read, not proof of absence |
| elliptic curves | none direct | the statements of `Main.lean` are of zeta and of Dirichlet |
