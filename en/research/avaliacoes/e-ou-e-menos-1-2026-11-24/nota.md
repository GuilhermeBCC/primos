---
id: research.avaliacoes.e-ou-e-menos-1-2026-11-24.nota
tipo_documento: sintese.nota_tecnica
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-24
atualizado_em: 2026-11-24
---

# Is the right one e or e − 1?

*(English translation of `research/avaliacoes/e-ou-e-menos-1-2026-11-24/nota.md`. The Portuguese original is the record and the one the validator reads; front matter, ids, commands, file names and numbers are unchanged. Decimal commas of the original are written as points. The reading markers keep the project's Portuguese form, such as `[LIDO — ...]`, `[relato]`, `[juízo]`, `[hipótese]`, `[saída §X]`.)*

**Intellectual author:** Guilherme Farias Lima. The question and the hypothesis are his. The agent
organized, computed and wrote.

> [!aviso] This is an **exploratory note**, not a claim, opinion nor result. It receives no `C-ID` and
> does not support promotion. Most of the content is classical mathematics, marked `[relato]`.

Markers: `[saída §X]` is the section of `calcular.saida.txt` that gives the number; `[relato]` is a known
fact that was not checked here; `[juízo]` and `[hipótese]` are inferences of the agent.

Regenerate the numbers:

```bash
node research/avaliacoes/e-ou-e-menos-1-2026-11-24/calcular.js > research/avaliacoes/e-ou-e-menos-1-2026-11-24/calcular.saida.txt
```

## 1. The question

Guilherme's hypothesis: the fundamental constant perhaps should be
`e − 1 = 1.718281828459045` and not `e = 2.718281828459045` `[saída §A]`.

It arose after a conversation about ζ(2), ζ(1) and the Euler product, in which the pattern
"remove the first term" (the term of n = 1, or the 1/0!) appeared several times
`[relato: conversa em chat com o Guilherme, 2026-11-24]`.

## 2. Choosing a constant is choosing a convention

There is no proof that one number is "the right one": swapping `e` for `c = e − 1` rewrites the formulas
and changes no fact `[juízo]`. What can be proved is **which of the two leaves the formulas
simpler**. The test goes like this: take a list of formulas, rewrite each with `c`
and count whether it became shorter or longer. That test was **not done** here.

## 3. Where e − 1 is natural

| reading | e | e − 1 | source |
|---|---|---|---|
| sum of 1/k! | starting at k = 0: `2.718281828458995` | starting at k = 1: `1.7182818284589947` | `[saída §A]` |
| continuous interest, n = 10⁶ | balance: `2.7182804690957534` | profit: `1.7182804690957534` | `[saída §A]` |
| starting rule | f(0) = 1, f′ = f → `2.71828046931947` | g(0) = 0, g′ = g + 1 → `1.71828046931936` | `[saída §B]` |

Reading proposed by the agent in defending the hypothesis, put as an axiom: **e starts from "already having
1"; e − 1 starts from nothing**. The empty set, zero profit and zero distance are common
starting points `[hipótese]`.

It also counts in favor that eˣ − 1 has its own function in the libraries, such as `Math.expm1`
`[juízo, a partir da existência dessa função]`. For x = 10⁻¹²:
`Math.exp(x)-1 = 1.000088900582341e-12`, which already errs at the fifth decimal place of the mantissa, and
`Math.expm1(x) = 1.0000000000005e-12` `[saída §D]`.

## 4. ζ(s) − 1: the same gesture in zeta

ζ(s) − 1 removes the term n = 1, which is worth 1 for every s: `1/1^2 = 1`, `1/1^3 = 1`,
`1/1^10 = 1` `[saída §E]`.

| s | ζ(s) − 1 `[saída §E]` |
|---|---|
| 2 | `0.644934` |
| 3 | `0.202057` |
| 4 | `0.082323` |
| 5 | `0.036928` |
| 10 | `0.000995` |

**Identity:** Σ_{s≥2} (ζ(s) − 1) = 1 `[relato: identidade conhecida]`. The proof fits in three
steps:

1. Sum the double table 1/nˢ (n ≥ 2, s ≥ 2) **by row**. The terms are positive, so the
   order does not change the total `[relato: Tonelli]`.
2. Each row is a geometric series: Σ_{s≥2} n⁻ˢ = 1/(n(n−1)). Checked for n = 2..5:
   `0.500000`, `0.166667`, `0.083333`, `0.050000` `[saída §F]`.
3. 1/(n(n−1)) = 1/(n−1) − 1/n. The sum up to M is worth 1 − 1/M, and at M = 200000 it gives `0.999995`
   `[saída §G]`. With M → ∞, the total tends to 1.

**Without removing the 1, the sum diverges.** In the chat it was considered that it would give 2. It does not: each ζ(s) ≥ 1,
so the sum of the terms from s = 2 to K is at least K − 1, which grows without limit. For
K = 40, the sum of ζ gives `39.999999` and that of ζ − 1 gives `0.999999` `[saída §H]`.

The 1 that is removed (term of n = 1) and the 1 of the result (top of the telescoping ladder) are
different objects. The coincidence of value does not indicate a derivation of one from the other
`[juízo]`.

## 5. Where e − 1 loses

- **As a base of growth.** The slope of Bˣ at x = 0 is ln B: it is `1.000000` for e and
  `0.541325` for e − 1 `[saída §C]`. With `c` as the base, every derivative carries a factor ln c.
- **The e returns even where "− 1" is natural.** The generating function of set partitions
  is exp(eˣ − 1) `[relato]`, but Dobinski's formula puts 1/e in front. Bell(9) gives `21147`
  by the recurrence and by the formula `[saída §I]`.

## 6. State

- e − 1 is the natural piece for **increments**: what starts from zero, such as profit, eˣ − 1 and
  ζ(s) − 1 `[juízo]`.
- e is the natural piece for **growth rate**, which dominates analysis `[juízo]`.
- This note brings neither proof nor counterexample in favor of swapping the convention. The test of §2
  was done afterwards, in §8, and the literature search is in §9.

## 7. Open questions (state on 2026-11-24, first draft)

- Do the test of §2 with a fixed list of formulas, chosen before counting. → §8.
- See whether the pattern "remove the term of 1" (ζ − 1, eˣ − 1, Σ_{k≥1}) has a name and theory in the
  literature. → §9.

## 8. Test of §2: counting symbols in the two conventions

Regenerate:

```bash
node research/avaliacoes/e-ou-e-menos-1-2026-11-24/contar-formulas.js > research/avaliacoes/e-ou-e-menos-1-2026-11-24/contar-formulas.saida.txt
```

**Design.** In world A the primitives are `e` and `exp(x)`. In world B they are `c = e − 1` and
`E(x) = exp(x) − 1`. The translation is `e = 1 + c` and `exp(y) = 1 + E(y)`. The metric is the tokens
of the linear form, and a multi-letter name counts as 1. Each A/B pair was checked
numerically at four points: `traducoes_que_nao_conferem=0` `[saída contar-formulas]`.

**Two groups, to separate the selection bias:**

- group 1: the 10 formulas that were already in this note or in the conversation **before** the test
  `[relato: conversa em chat de 2026-11-24; o repositório não registra a conversa]`;
- group 2: 15 famous formulas chosen by the agent **while writing** the script, which may
  carry bias.

**Result** `[saída contar-formulas]`:

| group | formulas | tokens A | tokens B | shorter in A | shorter in B | tie |
|---|---|---|---|---|---|---|
| 1 (inherited) | 10 | 134 | 154 | 7 | 1 | 2 |
| 2 (chosen) | 15 | 202 | 220 | 7 | 3 | 5 |
| total | 25 | 336 | 374 | | | |

The first round gave 377 in the total of B. The reviewer found a shorter B form of Mertens,
`(1+E(-g))/ln(x)`, which was adopted and lowered the total to 374. The script and the output are those of the
second round.

**Where B wins** `[saída contar-formulas]`: in four formulas that contain `exp(x) − 1`.
They are Bose-Einstein (10 → 6), the Bernoulli generating function (10 → 6), tanh (21 → 17) and
g′ = g + 1 (11 → 9). Having `exp(x) − 1` is not enough: Bell, `exp(exp(x)-1)`, ties (9 → 9).

**Where B loses most**: in the sum in the exponent, `exp(a+b) = exp(a)·exp(b)` (16 → 26), and with 4
more tokens in Stirling, derangements, Dobinski, Mertens, the normal density, Poisson,
decay and Gamma. Sigmoid, sinh and Fermi-Dirac tie, even having `exp(−x)` or `+1`.

**Reading** `[juízo]`, valid only for this sample of 25 formulas and for the token metric:

- A is shorter in the aggregate.
- B wins in the four formulas in which `exp(x) − 1` appears alone as a piece. The class
  "increment" was named after seeing the data, so it is a description and not a prediction.
- B's biggest loss seems structural: `exp` turns sum into product and `E` does not.

**Limits of the test:**

- tokens do not measure clarity;
- the B form of each formula was written by hand, and a shorter B form may exist that
  was not tried;
- in the constant pairs (interest, derangements, Dobinski, ln) the numerical check
  is tautological;
- some checks are partial:
  - Dobinski compares only the factor 1/e and does not compute the sum;
  - Gamma compares only the integrand;
  - Poisson uses k = 3 fixed;
  - in Euler's formula only the real part was checked.

## 9. Literature: the pattern "remove the 1" has a name

A search done on 2026-11-24 with the WebSearch tool of Claude Code, mode `standard`, which does not
expose a version. There were four queries, with 10 to 18 links returned in each. The links were
read only through the excerpts that the tool summarized.

Positive control: the query on "e − 1" returned the standard definition of e (Britannica,
MathWorld), which demonstrably exists. That shows the tool was reading, not that the
rest is absent.

The depth of each reading goes with each item.

- **Σ_{s≥2}(ζ(s) − 1) = 1 is equivalent to the variant with repetitions of the
  Goldbach–Euler theorem.**
  - The classical statement: the sum of 1/(p − 1) over perfect powers p > 1, without
    repetition, is worth 1. Euler published it in 1737 and attributed it to Goldbach.
  - The source also says that the sum is worth 1 counting the repeated powers. That is the
    double table 1/nˢ of §4.
  - The source does **not** write the identity in the form ζ(s) − 1. The equivalence is a derivation
    by the agent `[juízo]`.
  - `[LIDO — verbete "Goldbach–Euler theorem" da Wikipedia, aberto pelo revisor com WebFetch;
    prova de Zeilberger em sites.math.rutgers.edu/~zeilberg/goldbach.pdf não lida]`.
  - This completes §4, which marked the identity only as `[relato: identidade conhecida]`.
- **eˣ − 1 is a combinatorial species with a name: E₊, the species of nonempty sets.**
  - Set partitions = E(E₊), with generating function exp(eˣ − 1) `[LIDO — verbete
    "Combinatorial species" da Wikipedia, aberto pelo revisor com WebFetch]`.
  - Lists of blocks (ballots) = L ∘ E₊, with 1/(2 − eˣ). That is **not** in the entry: it came from
    the excerpt of another search result, which was not opened `[LIDO — só o trecho da busca]`.
    It also follows by composition, since L(x) = 1/(1 − x) `[juízo]`.
  - Both appear in the count of §8 (Bell and surjections).
- **expm1 exists for numerical precision.** For small x, exp(x) − 1 loses digits by
  cancellation. The function is standard in C99 and POSIX.1-2001 `[LIDO — trechos devolvidos pela
  busca: man7.org expm1(3) e relatório de Beebe em math.utah.edu; texto completo não lido]`.
- **A proposal of e − 1 as a natural base: the search found none.**
  - One query alone does not support a statement of absence (AGENTS.md §2.10 and §2.11): this
    records what the search returned, not what exists.
  - The closest item defends e itself: Po-Shen Loh, "A cute proof that makes e
    natural", arXiv:2504.10664, which characterizes e by the slope 1 of the tangent at x = 0. It is
    the same criterion as §5 `[LIDO — trecho devolvido pela busca; artigo não lido]`.

## 10. State after §8 and §9

- In this sample of 25 formulas and with the token metric, the convention e is shorter in the
  aggregate (336 against 374). The convention e − 1 wins in 4 formulas, all with eˣ − 1 as an
  isolated piece `[saída contar-formulas]`.
- The "e − 1 side" appears in the literature as a **piece**, not as a base. All the items below
  come from entries or excerpts, not from full text:
  - E₊ (nonempty sets) in combinatorics;
  - expm1 in numerical computation;
  - in number theory, the variant with repetitions of Goldbach–Euler, which is equivalent to
    Σ(ζ(s) − 1) = 1 by derivation of the agent.
- Guilherme's hypothesis is reformulated thus `[hipótese]`: e and e − 1 do not compete. One
  gives the base and the other gives the "nonempty" atom, and the relation between them is exp = 1 + E.
- Open, if worthwhile:
  - read the full text of Zeilberger and of the species entry;
  - look for whether a theory exists that uses E₊ and ζ − 1 together, such as the "nonempty" ones of
    multiplication;
  - measure clarity, and not only tokens.

## 11. The "new ln" with c = e − 1

Guilherme's request on 2026-11-24: explore the difference between ln and the logarithm that would come
with c. Regenerate:

```bash
node research/avaliacoes/e-ou-e-menos-1-2026-11-24/explorar-ln.js > research/avaliacoes/e-ou-e-menos-1-2026-11-24/explorar-ln.saida.txt
```

There are **two** candidates, and they answer different questions `[juízo]`:

- **(a) logarithm in base c**, L(x) = ln x / ln c: the inverse of cˣ;
- **(b) P(y) = ln(1 + y)**, the `log1p`: the inverse of E(x) = eˣ − 1, which is the primitive of world
  B in §8.

### 11a. Base c: it is just ln stretched

- ln c = `0.541325`, and L(x)/ln(x) = `1.847320` for every x tested `[saída explorar-ln §A]`.
  That is, L = 1.847… × ln: the same curve, another scale.
- It still turns product into sum: L(21) − L(3) − L(7) = `8.88e-16`, which is rounding
  error `[saída §A]`.
- The derivative gets ugly: at x = 2, the derivative of L gives `0.923660`, which is 1/(x ln c), and not
  1/x = `0.500000` `[saída §A]`.
- **At the primes**, π(x) · L(x)/x gives `2.143820`, `2.040032` and `1.978802` at x = 10³, 10⁵ and 10⁷
  `[saída §C]`. The values descend toward 1/ln c, and not to 1. Three points do not show the limit:
  it comes from the Prime Number Theorem, because L = ln / ln c. It is the same theorem written with
  one more constant: π(x) ~ x / (ln c · L(x)) `[juízo]`.

### 11b. log1p: the natural ln of the world "starts from zero"

- P(c) = `1.000000` and P(0) = `0` `[saída §B]`. The c has in that world the role that e has in the
  world of ln.
- P and E undo each other: E(P(y)) = y and P(E(y)) = y for y = 0.5, 1 and 3 `[saída §B]`.
- The derivative is clean: 1/(1 + y), which gives `1.000000` at y = 0 `[saída §B]`.
- The series is Mercator's, y − y²/2 + y³/3 − …, and gives `0.262364` at y = 0.3, equal to P(0.3)
  `[saída §B]` `[relato: série de Mercator]`.
- **The key rule.** P does not turn product into sum. It turns **u ⊕ v = u + v + uv**
  into sum. For u = 0.5 and v = 2, P(u + v + uv) = `1.504077` = P(u) + P(v) `[saída §B]`.
  - The operation ⊕ is multiplication "seen from zero": u ⊕ v = (1 + u)(1 + v) − 1
    `[juízo]`.
  - That is the log version of the ugly rule of §8, E(a+b) = E(a) + E(b) + E(a)E(b).
- For large y, P(y) − ln(y) = `1.000e-6` at y = 10⁶ `[saída §B]`. The difference vanishes like 1/y.
- **At the primes**, π(x) · P(x)/x gives `1.071175` at x = 10⁷, equal to the value with ln up to the sixth
  decimal place. At x = 10³ it still differs: `1.160671` against `1.160503` `[saída §C]`. The general reason is
  P(x) − ln x = ln(1 + 1/x) ≈ 1/x. That is why the Prime Number Theorem does not change in that world
  `[juízo]`.

### 11c. Zeta in world B: each prime contributes its "nonempty" powers

With u_p = 1/(pˢ − 1) = p⁻ˢ + p⁻²ˢ + p⁻³ˢ + …, the Euler product becomes

ζ(s) = ∏_p (1 + u_p),   so   ζ(s) − 1 = ⊕_p u_p   and   ln ζ(s) = Σ_p P(u_p).

The identity is exact, because 1 + u_p = 1/(1 − p⁻ˢ). The computation below is only a numerical control,
done with the 664579 primes up to 10⁷, for s = 2 and s = 3, with six places `[saída §D]`:

| s | ζ(s) − 1 | ∏(1 + u_p) − 1 | ln ζ(s) | Σ P(u_p) |
|---|---|---|---|---|
| 2 | `0.644934` | `0.644934` | `0.497700` | `0.497700` |
| 3 | `0.202057` | `0.202057` | `0.184034` | `0.184034` |

**Reading** `[juízo]`:

- u_p is the sum of the **nonempty** powers of p, that is k ≥ 1. It is the same gesture as E₊ of §9,
  done at each prime.
- The ζ − 1 of §4 is the "⊕ sum" of those atoms.
- The log1p is the tool that sums those pieces, just as ln sums the Euler factors.
- The 1/(pˢ − 1) has the same form as the 1/(m − 1) of Goldbach–Euler, but here m is a prime
  power, and there it is a perfect power. The similarity was **not** explored `[hipótese]`.

It is an elementary rewriting of the Euler product. No novelty is claimed: the literature was not
searched for this form.

### 11d. State

- The good "ln of e − 1" is **not** the logarithm in base c. That is just ln multiplied by
  1.847… and it dirties the derivative and the Prime Number Theorem.
- The good one is the **log1p**. It has a clean derivative, is worth 1 at c, coincides with ln at the scale of the
  primes and sums the nonempty powers of zeta `[juízo]`.
- Open: investigate the bridge between 1/(pˢ − 1) and the 1/(m − 1) of Goldbach–Euler. → §12.

## 12. The bridge between 1/(pˢ − 1) and Goldbach–Euler

Guilherme's request on 2026-11-24: resolve what was left open in §11d. Regenerate:

```bash
node research/avaliacoes/e-ou-e-menos-1-2026-11-24/ponte-goldbach.js > research/avaliacoes/e-ou-e-menos-1-2026-11-24/ponte-goldbach.saida.txt
```

### 12a. The same atom, two factorizations

Call **atom** u_b(s) = 1/(bˢ − 1) = b⁻ˢ + b⁻²ˢ + b⁻³ˢ + …, the nonempty powers of b.
There are two ways of breaking every integer n ≥ 2 into unique pieces:

| factorization | pieces (the "bases") | unique writing | what it gives for ζ(s) − 1 |
|---|---|---|---|
| multiplicative | primes p | n = ∏ p^(a_p) | **⊕** of the atoms: ζ(s) − 1 = ⊕_p u_p(s) |
| exponential | r that is **not** a perfect power | n = r^k, k ≥ 1 | **ordinary sum** of the atoms: ζ(s) − 1 = Σ_r u_r(s) |

- The first line is §11c.
- The second comes from grouping the terms n⁻ˢ by the base r: each n is r^k in only one way, and
  Σ_{k≥1} r⁻ᵏˢ = u_r(s).
- The uniqueness of n = r^k was checked for n = 2..20000, with
  `escritas fora de 1 = 0` `[saída ponte-goldbach §0]`.

**Goldbach–Euler comes out of the second line.**

1. Sum the second line over s ≥ 2. The left side is worth 1 by the three-step proof of §4,
   which does not depend on an external source.
2. On the right side, each pair (r, s ≥ 2) gives the perfect power m = rˢ, and each perfect
   power appears only once.
3. Then Σ_{m perfect power} 1/(m − 1) = 1, which is the theorem.

The computation is one line more: swapping the order of the sum is allowed because the terms are positive
`[juízo]`.

### 12b. Numerical check `[saída ponte-goldbach]`

| s | ζ(s) − 1, with n ≤ 5·10⁶ | ⊕ over primes ≤ 2·10⁶ | Σ over r non-PP ≤ 2·10⁶ |
|---|---|---|---|
| 3 | `0.202056903` | `0.202056903` | `0.202056903` |
| 4 | `0.082323234` | `0.082323234` | `0.082323234` |
| 2 | `0.644933867` | `0.644934014` | `0.644933567` |

- At s = 2, the three columns differ at the seventh decimal place because of the cutoff of each sum.
- The exact value is π²/6 − 1 = `0.6449340668482264`, from
  `node -e "console.log(Math.PI**2/6-1)"`.
- All three stay below it, as they should: two are truncated sums of positive terms, and the
  other is a truncated product of factors greater than 1 `[juízo]`.
- The ζ column truncates at n = 5·10⁶ (see the function `zeta` in the script), and the other two at 2·10⁶.
  The shortfall of the ζ column, 1.998·10⁻⁷, is near 1/(5·10⁶) `[juízo]`.

**Goldbach–Euler, counting directly** (sum of 1/(m − 1) over perfect powers m ≤ M, without
repetition):

| M | powers | sum | 1 − sum | 1/√M |
|---|---|---|---|---|
| 10⁴ | 124 | `0.988948026` | `1.105e-2` | `1.000e-2` |
| 10⁸ | 10490 | `0.999897595` | `1.024e-4` | `1.000e-4` |
| 10¹² | 1010195 | `0.999998995` | `1.005e-6` | `1.000e-6` |

- The shortfall follows 1/√M, because the squares dominate the tail `[juízo]`.
- By the bridge, the double sum with r ≤ 2·10⁶ gives `0.999999500`, with a shortfall of `4.999e-7`. The shortfall
  is near 1/R = 5·10⁻⁷, which is the tail of the terms with s = 2 and r > R, Σ 1/r² ≈ 1/R
  `[juízo]`.

### 12c. Precedence: the second line is Zeilberger's

`[LIDO — texto completo da prova, extraído com pdftotext do PDF baixado de
sites.math.rutgers.edu/~zeilberg/goldbach.pdf, sha256 c3cd463c1b65…]`

- Zeilberger's proof, "A Proof of the Celebrated Goldbach's Theorem", uses exactly the
  set R of integers > 1 that are not perfect powers.
  - It uses the two unique writings: perfect power = rˢ with s ≥ 2, and integer ≥ 2 = rˢ with
    s ≥ 1.
  - It expands 1/(rˢ − 1) in the series of powers, which is the atom of §12a.
- The proof does **not** write ζ. For each r, it first sums in s, as a geometric series, and
  then telescopes. It is the same double sum as in §4, in another order, and ζ(s) − 1 does not appear as a
  step.
- Wikipedia says that the sieve of Goldbach's original proof resembles Euler's product
  method `[LIDO — verbete "Goldbach–Euler theorem", texto completo, lido por subagente com
  WebFetch]`. The similarity is one of method, and the entry gives no formula.

**What is left for this note** `[juízo]`: no new theorem. What is left is the **arrangement** of the table
of §12a, which puts side by side the two factorizations with the same atom u_b(s) and shows that they
differ only in the operation (⊕ or +). It is not claimed that this arrangement is unpublished: the search
for it was not done.

### 12d. State

- The question of §11d is answered. 1/(pˢ − 1) and 1/(m − 1) are the **same atom**
  1/(bˢ − 1), applied to two sets of bases:
  - primes, in the factorization by product;
  - non-perfect-powers, in the factorization by power.
- Goldbach–Euler is the second line summed in s, and the mechanism is already in Zeilberger.
- A question that arises from here, unanswered `[hipótese]`: the log1p turns ⊕ into + in the first
  line. Is there an analogous operation that relates the first line to the second? → §13.

## 13. The tool that links the two ways: weights in the exponent

Guilherme's request on 2026-11-25: answer the question of §12d. Regenerate:

```bash
node research/avaliacoes/e-ou-e-menos-1-2026-11-24/ponte-pesos.js > research/avaliacoes/e-ou-e-menos-1-2026-11-24/ponte-pesos.saida.txt
```

### 13a. The log1p only swaps the weights of the atom

The atom is written u_b(s) = Σ_{k≥1} b⁻ᵏˢ, with **weight 1** at each k. Its log1p is
log1p(u_b(s)) = −ln(1 − b⁻ˢ) = Σ_{k≥1} b⁻ᵏˢ / k, with **weight 1/k** `[relato: série de
Mercator]`.

Checked for b = 2, 3 and 10. At b = 2 and s = 2: u_b = `0.3333333333` and log1p(u_b) =
`0.2876820725`, equal to the series with weights 1 and 1/k `[saída ponte-pesos §4]`.

### 13b. The two ways end up with the same form

Call P(s) = Σ_p p⁻ˢ (primes) and R(s) = Σ_r r⁻ˢ (r not a perfect power). Grouping by k:

| way | after linearizing | weights | set of bases |
|---|---|---|---|
| 1, multiplying | ln ζ(s) = Σ_k P(ks) / k | 1/k | primes |
| 2, raising | ζ(s) − 1 = Σ_k R(ks) | 1 | non-perfect-powers |

**The answer to the question.** The two lines of the table and the inverses below are identities,
proved by grouping the terms by k and by Σ_{k|m} μ(k) = [m = 1]. The reading of them is
`[juízo]`:

- The common tool is the **dilation in the exponent**: replace s by ks and sum over k with a weight.
- The log1p is what puts the first way into that form. **At each atom**, it is exactly the swap
  of weight 1 → 1/k, by §13a.
- After that, the two ways differ in only two things: the **weight** (1/k or 1) and the **set
  of bases** (primes or non-perfect-powers).
- The dilation is undone with the Möbius function μ(k), which is worth 0 when k has a repeated factor and
  ±1 otherwise. That gives the inverse of each line:
  - P(s) = Σ_k μ(k)/k · ln ζ(ks);
  - R(s) = Σ_k μ(k) · (ζ(ks) − 1).

**In total**, the log1p takes one way into the other: ln ζ = log1p(ζ − 1) = log1p(Σ_k R(ks)).
**Term by term, by base**, it does not. Σ_r log1p(u_r) does not give ln ζ, because the log1p is not
additive and the bases are other ones. The two ways come out of ζ by the same machine, with weights **and**
bases different `[juízo]`.

### 13c. Check `[saída ponte-pesos]`

Cutoffs: primes and r up to 5·10⁶, ζ with n up to 5·10⁶, and k·s ≤ 70.

| s | ln ζ(s) | Σ P(ks)/k | ζ(s) − 1 | Σ R(ks) |
|---|---|---|---|---|
| 3 | `0.1840341754` | `0.1840341754` | `0.2020569032` | `0.2020569032` |
| 4 | `0.0791098731` | `0.0791098731` | `0.0823232337` | `0.0823232337` |

| s | P(s) direct | Möbius | R(s) direct | Möbius |
|---|---|---|---|---|
| 3 | `0.1747626393` | `0.1747626393` | `0.1826782013` | `0.1826782013` |
| 4 | `0.0769931398` | `0.0769931398` | `0.0779988929` | `0.0779988929` |

- At s = 3 and s = 4, everything matches to ten places.
- At s = 2, the differences appear at the seventh decimal place, in both comparisons:
  - ln ζ(2) gives `0.4977001809` and Σ P(2k)/k gives `0.4977002903`;
  - P(2) direct gives `0.4522474078` and by Möbius gives `0.4522472985`.
- The cause is the cutoffs. The reviewer's computation was redone by the script `caudas.js` in the scratchpad
  of the session:
  - the tail lost in ln ζ(2) is worth `1.2159e-7`;
  - the tail lost in P(2) is worth about 1/(N ln N) = `1.2966e-8`;
  - the predicted difference is `1.0862e-7`;
  - the observed one is `1.0930e-7` in P(2) and `1.0940e-7` in ln ζ(2).
- The cutoff k·s ≤ 70 is the `k * s > 70` of the script.
- At s = 2, the agreement of ζ − 1 with Σ R(2k) is not independent evidence: both sides
  lose the same tail.

### 13d. Precedence

A search on 2026-11-25 with the WebSearch tool of Claude Code, mode `standard`, in two
queries with 10 links each. The links were read only through the excerpts summarized by the tool.

- **P(s) = Σ μ(k)/k · ln ζ(ks) is classical.**
  - MathWorld attributes the notation P(s) and the name "prime zeta function" to Fröberg (1968).
  - `[relato: MathWorld, aberto pelo revisor]` MathWorld credits the Möbius formula to Glaisher (1891),
    Fröberg (1968) and Cohen (2000). The reviewer (subagent) opened the page with WebFetch and read the
    full text.
  - It is used to compute P(s) to high precision.
  - `[LIDO — trechos devolvidos pela busca: mathworld.wolfram.com/PrimeZetaFunction.html e
    arXiv:0811.4739; texto completo não lido]`.
- **R(s) = Σ μ(k) (ζ(ks) − 1) appears in the OEIS for s = 2.**
  - The sequence A335590 is the sum of the reciprocals of the squares of the perfect powers, with the
    formula Σ_{k≥2} μ(k)(1 − ζ(2k)).
  - Calling that sum A, R(2) = ζ(2) − 1 − A.
    - The script `a335590.js` in the session's scratchpad gave A = `0.1004753272` and
      ζ(2) − 1 − A = `0.5444587396`. R(2) direct gives `0.5444585397` `[saída ponte-pesos]`.
    - The difference, about 2·10⁻⁷, is the tail of the cutoff of R `[juízo]`.
    - The first draft of this note said "add", which gives `0.7454093940`. The reviewer caught the
      sign error.
  - `[LIDO — oeis.org/A335590, aberto pelo revisor (subagente) com WebFetch: o nome e a
    fórmula conferem]`.
  - The general form in s, as in §13b, did not appear in the excerpts `[juízo: derivação do
    agente]`.

**What is left for this note** `[juízo]`: no new theorem. The two inverses are
known. What is left is the reading that **the log1p is the swap of weight 1 → 1/k** and that, for that reason,
the two ways of §12 are the same dilation machine with different weights and bases. The
novelty of that reading was not searched.

### 13e. State

- The question of §12d is answered in the sense of §13b `[juízo]`.
- A question that arises from here `[hipótese]`: what if the weight is another one? For example, μ(k), or 1/k²,
  over the primes or over the non-perfect-powers. That would give a family of functions
  between P and R, and perhaps one of them has a closed form.
