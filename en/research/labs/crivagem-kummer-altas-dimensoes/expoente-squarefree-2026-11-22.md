---
id: research.labs.crivagem-kummer-altas-dimensoes.expoente-squarefree-2026-11-22
tipo_documento: sintese.nota_tecnica
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-22
atualizado_em: 2026-11-22
---

# The window lemma against this lab, and the squarefree exponent

*(English translation of `research/labs/crivagem-kummer-altas-dimensoes/expoente-squarefree-2026-11-22.md`. The Portuguese original is the record. Ids, commands, paths, formulas, digests, reading markers and numbers are unchanged; decimal commas are written as points.)*

Origin: `OP-974`, at Guilherme's request in chat on 2026-11-22. An exploratory note: it **does not promote,
does not retract and does not close the lab**. It has not passed the bar of `AGENTS.md` §2.5.

## Short answer

- The window lemma, used alone, **does not serve this lab**.
- **If** Theorems 2, 6 and 7 of Granville–Ramaré 1996 hold as transcribed, for K = 2 the
  density is of the exact order N^-(D-1). The theorems are theirs; the short deduction was made in this
  record, at Guilherme's request (`OP-974`).
- Under the same condition:
  - `C-073` (D = 3): the statement O(N^-1.44) (`fontes-legadas/brain/REGISTRY.md`, line 205) remains
    true as a bound. The reading of `P-008` that the exponent "converges" to 1.44 falls, which its Red
    Team already called a numerical conjecture: the exponent is 2.
  - `C-094` (D = 2): the REGISTRY (line 210) already treats it as an R2 fit. The asymptotic exponent is 1, and
    that comes from Corollary 1 of the article without a deduction of ours. Its status does not change by this note.
- For K ≥ 3 only the easy half is proved here.

## Definitions

A(D,K,N) counts x in integers ≥ 0, with D parts and sum ≤ N, such that (sum x)!/product x_i! is not
divisible by p^K for any prime. The density divides by C(N+D,D). D ≥ 2 and K are fixed.

## Source

A. Granville, O. Ramaré, *Explicit bounds on exponential sums and the scarcity of squarefree
binomial coefficients*, Mathematika 43 (1996) 73–107, author's copy at
http://www.dms.umontreal.ca/~andrew/PDF/ramare.pdf
[LIDO — páginas 1–5 (enunciados) e 43–45 (referências); provas não lidas pelo autor da nota].
SHA-256 of the PDF read: 2fc57e71c90e5246a661464b82a3bd7e33514660e3cf1bb0d6bdadb2ff3fad63.
The adversarial reviewer declared he also read pages 15–21 and 23–25, finding no error [relato dele].

- **Theorem 2** [LIDO — enunciado, p. 2]: for large n, C(n,k) squarefree forces min(k,n-k) < L(n), with
  L(n) = exp(t1 (log n)^(2/3) (log log n)^(1/3)).
- **Theorem 6** [LIDO — enunciado, pp. 3–4]: for fixed k ≥ 1, the n with C(n,k) squarefree have density
  c_k = exp(-(a+o(1)) sqrt(k)/log k) > 0; if N > exp(500 a sqrt(k)), they are c_k N (1+O(1/(k log N)))
  up to N, uniformly.
- **Theorem 7** [LIDO — enunciado, p. 4]: for t5 > 0 there exists t6 > 0 such that, for large N, there are at most O(N^(1-t6/log log N)) pairs (n,k),
  N/2 ≤ n ≤ N, t5 log²N < k ≤ n - t5 log²N, with C(n,k) squarefree.
- **Corollary 1** [LIDO — enunciado, p. 4]: there are ~ t7 N squarefree binomials up to N, with
  t7 = 2 sum c_k ≈ 10.66. It is the case D = 2, counting k = n. The article prints k < n, which does not match
  the factor 2 at k = 0 and seems a printing slip; it does not change the order of magnitude.

## Corollary for squarefree multinomials

**Statement.** For fixed D, A(D,2,N) = Theta(N). Hence the density is Theta(N^-(D-1)).

**Lower.** A vector with only one non-zero part has coefficient 1, so A(D,K,N) ≥ DN+1, for
any K.

**Upper.** Write r = D-1 and n = sum x.

Reduction: take away a maximal part and let k be the largest of the others. Then k ≤ n/2. Since C(n,k) divides the
multinomial, it is squarefree. With n and k fixed, there are at most D·r·(k+1)^(r-1) vectors. Hence

    A(D,2,N) ≤ D r · sum (k+1)^(r-1), over n ≤ N, k ≤ n/2, C(n,k) squarefree.

Split n into blocks M/2 < n ≤ M, with M doubling up to less than 2N. Fix 0 < t5 < 1/(500 a)^2.

- k ≤ t5 log²M: then M > exp(500 a sqrt(k)), and Theorem 6 gives O(c_k M) values of n (k = 0 gives
  O(M)). The series sum c_k (k+1)^(r-1) converges, so the block gives O(M).
- k > t5 log²M: Theorem 7 gives O(M^(1-t6/log log M)) pairs, and Theorem 2 gives k < L(M).
  Since log L(M) · log log M / log M tends to zero, L(M)^(r-1) does not cancel the gain: the block gives o(M).

The sum of the blocks is O(N). End.

## Exact check

Command: `node experimentos/contagem-k-free.js > experimentos/contagem-k-free.saida.txt`.
The counter matches brute force in 12/12 cases and reproduces the four legacy values of D = 3.

| D | K | largest N | local beta at the last doubling | D-1 |
|---|---|---|---|---|
| 2 | 2 | 16000 | 1.025 | 1 |
| 3 | 2 | 8000 | 2.014 | 2 |
| 4 | 2 | 4000 | 2.956 | 3 |
| 5 | 2 | 1000 | 4.069 | 4 |
| 2 | 3 | 8000 | 0.769 | 1 |
| 2 | 4 | 4000 | 0.589 | 1 |
| 3 | 3 | 2000 | 1.791 | 2 |
| 4 | 3 | 1000 | 2.806 | 3 |

Local beta is log2 of the ratio of densities between N/2 and N. The cases K ≥ 3 **did not stabilize** and, alone, do not support beta = D-1: it is criterion (b) of the
lab appearing at these scales.

`node experimentos/lema-e-constante.js` redoes the source's constant by the local product:
10.6647 with sum up to k = 1500, against 10.66 in the article.

## The window lemma alone

A scalar version of the `windowFullAP` of the announced proof of RH [LIDO — enunciados e `WindowMeanAP.lean`;
não compilado]. For P(t) = C(t,m), p prime, E > 0, a window of W integers and p^h ≥ max(W,m):

E is real; P(t) = 0 counts as infinite valuation.

    #{t in the window: v_p P(t) ≥ E} ≤ m + [W s_p(m)/(p-1) + m h]/E     (s_p = digit sum)

Proof: with lambda = -v_p(m!), for each root z of P take min(h, v_p(t-z)). Among m consecutive
integers there are ≥ floor(m/p^j) multiples of p^j, and p^h ≥ m; by Legendre the sum of the truncated valuations is
≥ v_p(m!), so lambda + that sum ≥ 0. If none reaches h, that
count is v_p P(t); per root there is at most one t in the window that reaches h. Sum over t and use
sum min(h,v_p(t-z)) ≤ W/(p-1)+h and lambda + m/(p-1) = s_p(m)/(p-1).

`lema-e-constante.js`: testes=12600 falhas=0 mutante_sem_raizes=116.

Why it does not serve:

- it bounds the valuation **from above**; proving decay asks for a prime that divides, a bound **from below**;
- for the other side (many K-free), the axes already give the optimal exponent without the lemma;
- the loss is linear in 1/p and, summed over the primes, diverges. Already with m = 1 and W = 100000000 the sum of
  the ceilings exceeds one at p = 11 (total 1.628): it does not certify even a positive fraction of squarefree n,
  which the measurement gives as 0.6079. For p > m and every K the classical count m(W/p^K+1) dominates the main term of the lemma, since
  p^K ≥ K(p-1); for p ≤ m the local density is computed exactly.

It is kill criterion (a) of `OP-974` for this candidate–lab pair. The others remain open.

## Where the 1.44 of `C-073` comes from

The source script exists: `research/tarefas/T-144/outbox/codigo/25_densidade_nula_3d.py` (the log of
`C-073`, entry of 2026-08-15, cites "alpha ~ 1.4359"). Reading the code, the alpha is **not** a fit over
the twelve scales: it is the log–log slope between **two** points, d(40) and d(120). The object is the same as this
note's (x+y+z ≤ N, Legendre test). That is why the delivery of `T-286` measured something else (a fit at
N = 10..120) and did not find 1.44.

`node research/labs/crivagem-kummer-altas-dimensoes/experimentos/alfa-dois-pontos.js 1800` redoes the same estimator, d(N) against d(3N):

| pair | alpha |
|---|---|
| (40, 120), the script's | 1.4359 |
| (10, 30) | 1.0933 |
| (100, 300) | 1.8017 |
| (200, 600) | 1.8151 |
| (300, 900) | 2.0391 |
| (400, 1200) | 2.0005 |
| (600, 1800) | 2.0568 |

Reading: the 1.44 is **right** as a computation and reproduces to the fourth decimal place. It is the value, at N = 40..120,
of an estimator that rises with N and touches 2 from N ≈ 300, as the Theorem predicts for D = 3. The
number is not discarded: it is explained. What falls is only the reading of `P-008` that it would be the
limit exponent. The oscillations (for example from 1.7839 to 1.7007) come from the count depending on the digits
of N in base p [hipótese]. This answers major finding 1 of `RC-T-286`: the phrase "may be
pre-asymptotic" can become "is pre-asymptotic, measured". That change still depends on a task of its own.

## Holes

- The proofs of Granville–Ramaré were not read in full; the corollary depends on theorems 2, 6
  and 7. That of Theorem 2 is the least checked.
- K ≥ 3: hypothesis beta = D-1, by analogy with K = 2. An analogue of Theorem 2 is missing. Leads not read: Sander, *Prime power
  divisors of binomial coefficients* (1992); Wirsing, *Multiple prime divisors of binomial
  coefficients*. It is a literature gap, not an absence of result.
- Precedence of the multinomial statement: not researched in depth beyond the article. It is a literature
  gap. No originality is asserted.

## Review

Adversarial subagent, 2026-11-22: PASSES WITH CORRECTIONS, no counterexample, with its own counter
matching. The corrections are already in this text. It is **not** an opinion of the flow's `revisor-critico`.
