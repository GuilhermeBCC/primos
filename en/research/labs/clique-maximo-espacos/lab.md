---
id: LAB-CLIQUE-MAXIMO-ESPACOS
tipo_documento: investigacao.lab
estado_documental: ativo
autoria: Guilherme Farias Lima
estado_lab: aberta
origem: ordem do dono em chat, 2026-10-29: salvar documentacao do experimento e do que foi descoberto
criado_em: 2026-10-29
atualizado_em: 2026-12-02
---

# LAB-CLIQUE-MAXIMO-ESPACOS — clique-maximo-espacos

*(English translation of `research/labs/clique-maximo-espacos/lab.md`. The Portuguese original is the record and the one the validator and tools read. Front matter, ids, wikilinks, paths, commands and numbers are unchanged; decimal commas are written as points. Section headings are translated; the heading names of the original are: Objeto, O que este lab NÃO é, Herança, Critério de encerramento, Técnicas descartadas, Dados a conferir, Precedência interna, Precedência externa.)*

> **Frontier (AGENTS.md §2.13, read before anything):** [[research/labs/clique-maximo-espacos/fronteira.md]]. The target
> delta is to certify ω(C1000.9) ≤ 114, one below the published ceiling; what does not move a number there is instrument.
>
> **State consolidated on 2026-11-30, with all the conversations and the lessons (read first):**
> [[research/labs/clique-maximo-espacos/estado-do-lab-2026-11-30.md]]. Before it:
> [[research/labs/clique-maximo-espacos/estado-do-lab-2026-11-10.md]] and
> [[research/labs/clique-maximo-espacos/estado-do-lab-2026-11-24.md]].
>
> **Guilherme's algorithm under construction (continue from here):**
> [[research/labs/clique-maximo-espacos/algoritmo-em-construcao.md]]. Part 1 (pass over the
> edges) is polynomial. Part 2 (relating the links that were left over) is open.

## Object

At which level L of the ladder of filters (vertices L=1, edges L=2, triangles L=3, ...) does the L-clique filter, combined with a greedy clique, already prove the maximum clique omega of each family of graphs — and what does each level cost? Guilherme's starting question: vertices, edges and cliques are the same information (the same number N, one bit per pair) seen in different spaces.

## What this lab is NOT

It is not the maximum clique in Paley graphs (LAB-RAMSEY-PALEY-CLIQUE); it is not the clique deficit in the TCG (line H5/delta_k archived); it is not the isomorphism invariant by local descriptor (LAB-RAMSEY-ISOMORFISMO-5V); it is not an attempt to prove P=NP: the clique decision problem is NP-complete and the ladder ends in brute force at level k-1.

## Inheritance

A chat session with the owner on 2026-10-29 (a two-color clique page and eight exploratory experiments). The scripts and the report are in experimentos/ and relatorio-2026-10-29.md, in this folder. Nothing here has passed through a critic nor an integrator.

## Closing criterion

It closes as resolved if, for each family tested (sparse and dense G(n,p), planted clique), there is a minimal level L measured at growing n with a brute-force control, or a proof that no fixed level suffices. It closes as superseded if the ladder coincides entirely with nucleus decomposition (Sariyüce et al., 2015) after a reading of the full text and with nothing to add. It closes as abandoned if the cost of level 4 makes n>=30 dense infeasible and no analytic route replaces it.

## Discarded techniques

<!-- Append-only. Each line: technique, why it failed, and where the evidence is.
     It exists to prevent an agent from repeating an attempt already marked as a failure —
     data is recomputed, a failed attempt is repeated. -->

- Prime-mod as a search accelerator: it checks the same candidates as brute force, at a cost per check hundreds of times larger (report §14; rule X1 in [[research/labs/clique-maximo-espacos/regras-de-exclusao.md]]).
- Bit sieve (one bit per subset) above around 30 vertices: it visits 2^n subsets and, with the order by colors, the sieve at the leaves does not remove measurable nodes (report §13–§19; rules X7 and X9).
- Meet in the middle (table of B per subset) to find only ω: the entire table, lazy, on both sides and hybrid with colors lose to branch-and-bound with bit coloring in the same unit of operation (up to `48.60`× in G(56, 0.9)); the memory of B barely gets reused in a search with pruning. It holds only for the entire list by size ([[research/labs/clique-maximo-espacos/meio-a-meio-2026-11-08.md]], last two sections).
- Blocks of 2 or 3 bits (identity of the eight squares of the ETH article): it gains only 2 or 4 times per rectangle ([[research/labs/clique-maximo-espacos/eth-tensores-2026-11-08.md]] §3b), and joining signed states at a fixed cut does not change the exponent ([[research/labs/clique-maximo-espacos/forma-das-ausentes/forma-das-ausentes-2026-11-10.md]] §5). The article's gain is asymptotic; by the worst-case criterion, it does not serve here.

## Data to check

<!-- artifacts that this lab produced and that have not yet been verified. -->

## Internal precedence (checked on 2026-10-29, after the experiments)

The owner pointed out that part of this research had already been done in another lab. A search in
`research/labs/*/lab.md`, `fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/` and
`fontes-legadas/brain/REGISTRY.md` (`grep -E`, commands in the history of this file) found
three overlaps:

| experiment of this lab | already done in | what was already there |
|---|---|---|
| `primos-vs-bits-2026-10-29.md`: divisibility of primes = set operation | `LAB-INEVITABILIDADE-ESTRUTURAL-PRIMOS-RAMSEY` (`LOG_PESQUISA.md` l. 459-460 and 555) | "the `TCG_n` **is** a disjunction graph (`gcd(i,j)=1` ⟺ disjoint sets of primes)"; `delta_k` "does not discriminate the `TCG_n` from a system of sets with the same incidence" (`N-008`, 2026-08-03) |
| unique number per clique (main report, section 5) | same lab, hypothesis H5 (`hipoteses/H5_indexacao_combinadic_cliques.md`) | a unique integer address per clique, via a combinatorial system (Lehmer 1964); the H5 line was archived by measurement |
| 4×4 tower against Shrikhande, same edge signature (`hipoteses-niveis-2026-10-29.md`) | `LAB-RAMSEY-ISOMORFISMO-5V` and `C-096`/`C-112` in the legacy REGISTRY | the local edge descriptor breaks at M=9, and the FWL with egonets separates Rook L₂(4) from Shrikhande |

Consequence: the negative "primes here are a translation of sets" is **not a new finding** of this
lab. It reproduces, by another path (identical search steps; sums of primes against a
random hash), what `N-008` had already measured in the `TCG_n`. What remains as this lab's own, until a
new sweep: the ladder of filters by level with the K₂,…,₂ trap, the branching on the
absent ones and the corrected binomial. All three are routes known from the literature (`[NÃO LIDO]`), and
their external precedence was not checked.

## External precedence: pequalnp.com (checked on 2026-11-24)

Guilherme's request: *"search whether someone has already tried the same"*. A search in the site's 3930 lemmas, all statuses, with a
positive control: [[research/avaliacoes/pequalnp-lemas-2026-11-23/impacto.md]] §3.6. **Nothing there tries this
lab's route.** Zero lemmas about finding ω, the complement or treewidth; no edge query. The site's P = NP
search program has 6 lemmas, all by SAT and proof systems. This holds only for pequalnp.com; the comparison with the
literature (step 3 of [[research/labs/clique-maximo-espacos/roteiro-2026-11-23.md]]) remains open.

**External precedence of the ladder (2026-11-24).** Krpan and Povh, arXiv:2607.11726, submitted on 2026-07-13, already have the
peeling by neighborhood ceiling (vertex and edge) and the ladder that descends from the ceiling. The lab built the same pieces in
November (`claims-certas` §26–§80). Full reading and what remains as its own:
[[research/labs/clique-maximo-espacos/literatura-krpan-povh-2026-11-24.md]].
