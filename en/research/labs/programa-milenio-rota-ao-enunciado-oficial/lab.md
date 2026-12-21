---
id: LAB-PROGRAMA-MILENIO-ROTA-AO-ENUNCIADO-OFICIAL
tipo_documento: investigacao.lab
estado_documental: ativo
autoria: Guilherme Farias Lima
estado_lab: aberta
origem: OP-692 (DEC-011, licao 4), curadoria de 2026-10-02 por curador-g1
criado_em: 2026-10-02
atualizado_em: 2026-10-02
---

# LAB-PROGRAMA-MILENIO-ROTA-AO-ENUNCIADO-OFICIAL — programa milenio rota ao enunciado oficial

*(English translation of `research/labs/programa-milenio-rota-ao-enunciado-oficial/lab.md`. The Portuguese original is the record and the one the tools read; front matter, ids, lab names, task and opportunity ids, claim ids and file names are unchanged. Decimal commas of the original are written as points.)*

## Object

Formulated by the curator (`curador-g1`) on 2026-10-02, from `OP-692` and `DEC-011` (lesson 4, §2.b and §6):

Is there, from any of the open labs, a **declarable route** to the **official statement** of one of the seven Millennium Prize Problems, as published by the Clay Mathematics Institute — or to a case that the official statement itself names as sufficient — and, if there is, **what is the first lab object** of that route?

A *declarable route* is a finite chain of statements in which each link is one of three things, and says which: a result of the corpus (a claim `C-NNN` with the rigor it has), a published theorem (cited with the depth of reading that `AGENTS.md` §2.11 requires) or a hypothesis, named as a hypothesis. A link without one of the three labels is not a link.

The question is binary and admits **no** as an answer: the working hypothesis of `OP-692` is that no living document declares a target nor a route, and this lab does not start from a chosen target. `DEC-011` §6 is explicit that choosing by deduction — *"the project is about primes, therefore Riemann"* — is a target without a route.

## What this lab is NOT

- **It is not the proof of anything** about zeta, L-functions, elliptic curves or any other mathematical object. Every quantity the route touches remains that of the lab that already has it: `v̂(k,x)` and the BTT bridge `C-111` are `LAB-CRIVO-TENSORIAL-BRIDGE`'s; `C_spec^{Z[i]}` is `LAB-GENERALIZACAO-ESPECTRAL-ALGEBRICA`'s; the spectral signature of the squarefree sieve error is `LAB-UNIFICACAO-FINE-STRUCTURE-ALPHA`'s; `rho(q,d)` is `LAB-CURVAS-ELIPTICAS-SCHOOF`'s. **The frontier:** there the object is each quantity; here it is only whether the quantities, as they stand, compose a chain to an official statement. A mathematical task that this lab reveals becomes an opportunity for the lab that owns the quantity, or `destino: lab` for the curator — never a task from here;
- **It is not a map, survey nor Rosetta Stone.** `LAB-LANGLANDS-GEOMETRIC-BRIDGE` and `LAB-SURVEY-3-FACES-CRT` have recorded in their own `## Objeto` that a map and a synthesis are not a quantity with a kill criterion. What separates this lab from them is the binary question above and the closing criterion below; if the production from here turns into an inventory without a verdict, the lab has lost its object and closes;
- **It does not reopen a route already closed.** Reading `OP-692` and the `lab.md` of `LAB-CRIVO-TENSORIAL-BRIDGE`: the regime of fixed `q` is closed by `C-109`, CUN for all `x >= q^2` is closed by a published theorem, and `C-111` is described there as a conditional reduction, *"never a non-circular route to RH"*. Here that is input data, not a question;
- **It does not downgrade a niche lab.** Saying in writing that `LAB-SATO-TATE-VERTICAL-CLIQUES`, `LAB-MERTENS-OSCILACAO-SEGUNDA-ORDEM`, `LAB-CRIVAGEM-KUMMER-ALTAS-DIMENSOES`, `LAB-INFORMACAO-CRIVO-GAPS` or `LAB-P007-LEI-PARABOLICA-R3` do not point at the target changes neither state, priority nor object of any of them (`DEC-011` lesson 4);
- **It is none of the other three carriers of `DEC-011`:** machine-verified formal proof is `OP-691`; comparing a proved theorem with the aimed statement in the review rite is `OP-693`; proof of existence outside this disk is `OP-694`;
- **It is not drafting nor submission.** `DEC-011` §2.a withholds publication, and the program's document is an internal artifact.

## Inheritance

Origin: `OP-692` (carrier of lesson 4 of `DEC-011`, the owner's decision of 2026-09-09), `destino: lab`, forwarded to the curator by the triage of 2026-09-09.

What is already known, with the command — run by the curator on 2026-10-02, from the repository root:

- `grep -rli "mil[eê]nio\|millennium\|clay mathematics\|clay institute" research/labs research/governanca research/MANIFESTO.md AGENTS.md | grep -v DEC-011 | wc -l` returns `0`: no living document, apart from the decision itself, cites the millennium or the Clay;
- `grep -m1 "^estado_lab:"` in each `research/labs/*/lab.md`: nine labs `aberta`, eight `encerrada`, one `suspensa` (before this one);
- `grep -rli "riemann\|GRH\|zeros de zeta" research/labs/*/lab.md` returns three: `crivo-tensorial-bridge`, `generalizacao-espectral-algebrica`, `unificacao-fine-structure-alpha`;
- `sed -n 19p artigos/INDEX.md`: article 10 is marked *NÃO SUBMETER*, with the reason *"anchor theorem already known"*.

Read, and not measured: the classification of `OP-692` (three labs cite Riemann/GRH, `curvas-elipticas-schoof` is a neighborhood of Birch–Swinnerton-Dyer, the others are niche) is labeled `[juízo]` in the opportunity itself, and the director may disagree with it.

The four tests of the `curador` role, as they were applied: (1) own object — passes: the negative scope of the eighteen labs was read and none has the route as its object; (2) does not fit in one cycle — passes with a caveat: `OP-692` estimated one round, but reading the official statements, checking precedence link by link and only then deciding are steps that inform each other, and each is a task with frozen context; (3) closing criterion formulable now — passes, below; (4) there is data to check — passes, below.

## Closing criterion

The lab closes by one of four doors, and the four are written before any task:

1. **`refutada` — there is no route.** For each lab open on the date of the check it is written, with the official statement beside it, why no declarable chain exists from it to any case of an official statement. Outcome: record that the condition of `DEC-011` §2 is not reachable from the current corpus. The withholding of publication continues, because it is the owner's decision; what changes is that the flow comes to know and to say so;
2. **`resolvida` — there is a route, and it is written.** There is a program document, passed through a merit opinion, that (a) cites verbatim, with source and depth of reading, the official statement of the problem and the cases that it itself admits as sufficient; (b) declares the target with a negative scope — what the project does not aim at, and why; (c) classifies each open lab as route or niche; (d) labels each link of the route as a claim of the corpus, published theorem or hypothesis, with precedence checked; (e) names the first lab object, recorded as an opportunity `destino: lab`;
3. **`abandonada` — dies by paraphrase.** The official statement could not be read in the body (a non-extractable source) and the program would only exist over a third-party summary. `AGENTS.md` §2.11: an unopened source is a literature gap, not a licence;
4. **`abandonada` — dies by slogan.** The target was chosen without the negative scope or without the first lab object (criterion 3 of `OP-692`).

Guard against a dump: if the director's first pass cannot formulate a task whose result distinguishes door 1 from door 2, the lab closes as `abandonada` and the error is that of whoever opened it (`curador.md` §6).

## Discarded techniques

<!-- Append-only. Each line: technique, why it failed, and where the evidence is.
     It exists to prevent an agent from repeating an attempt already marked as a failure —
     data is recomputed, a failed attempt is repeated. -->

## Data to check

- the `## Objeto` and the `## O que este lab NÃO é` of the nine open labs in `research/labs/*/lab.md` — they exist, and it is from them that the route comes out or does not;
- `research/evidencias/brain/C-109/evidencia.md` and `research/evidencias/brain/C-111/evidencia.md` — they exist (`ls`, 2026-10-02); what each closes and leaves conditional needs to be read in the evidence, not in `OP-692`;
- `artigos/INDEX.md` line 19 and the `literatura_17.md` that it points to;
- `research/evidencias/externas/ZETA23-anthropic-dois-tercos-linha-critica.md` — a note on third-party work, cited in `DEC-011` lesson 1;
- **the official statements of the Clay Mathematics Institute: not read by this lab, and it is the first datum to produce.** Reading `DEC-011` §3 line 8, the only official statement opened by anyone in the corpus was Navier–Stokes, pages 1 to 3; those of Riemann and of Birch–Swinnerton-Dyer, which are the ones the open labs touch, are not recorded as read anywhere. No statement about what they admit as a sufficient case holds before that reading.
- **P vs NP as a candidate, added on 2026-11-23 (`OP-990`; basis [[research/avaliacoes/pequalnp-lemas-2026-11-23/impacto.md]] §3.2).** The list of labs that touch the millennium, in `## Herança`, was made on 2026-10-02. It does not have `Objective 7` of `research/objetivos/OBJETIVOS.md`, recorded on 2026-10-27 (a polynomial algorithm for maximum clique). Note 2 of that objective says that algorithm is equivalent to P = NP. That equivalence is the note's own judgment, and Karp 1972 is `[NÃO LIDO]`. Hence `LAB-CLIQUE-MAXIMO-ESPACOS`, created on 2026-10-29, after this `## Herança`, touches another of the seven Clay problems, besides Riemann and Birch–Swinnerton-Dyer `[juízo]`. **The owner did not declare P vs NP as a target.** His words in the record of the objective are: *"the objective is not directly P vs NP but a polynomial algorithm for the maximum clique problem"*, and the status of the objective is "not declared by the owner". If P vs NP enters as a candidate, there are two external data to weigh, neither decisive:
  - **the barriers are already formalized outside here.** The snapshot `checados.json` (pequalnp.com, version `1b4701072c8906a1`) brings with status `checked` by the **site's** Lean verifier (nothing compiled here), [LIDO — título; enunciado inteiro não lido]:
    - Baker-Gill-Solovay in `L-lib-061` and `L-lib-062`;
    - Razborov-Rudich in `L-lib-035`, `L-lib-074`, `L-lib-075`, `L-lib-086` and `L-lib-087`;
    - Aaronson-Wigderson in `L-lib-063`, `L-lib-065`, `L-lib-070`, `L-lib-076`, `L-lib-077` and `L-lib-079`.
    The list is **partial**. There are other pieces in the snapshot, for example `L-lib-058` to `L-lib-060` and `L-lib-072` (BGS), and `L-lib-064` and `L-lib-073`. **Strong caveat:** the snapshot itself declares `L-lib-035`, `L-lib-074` and `L-lib-075` **vacuous**. According to `L-lib-093` [LIDO — plain], their pseudorandomness hypothesis does not hold for any function, and the corrected lemma is `L-lib-086`. Of the Razborov-Rudich pieces, only `L-lib-086` and `L-lib-087` stand.
    They say which proof techniques do **not** separate P from NP. For the direction P = NP, they only say that the proof of correctness of the algorithm cannot relativize `[juízo]`;
  - **there is public competition.** A fleet of agents attacks P vs NP live at pequalnp.com. The site's `head.json` counted 30 active agents (`counters.agents_active`, export `98321e964e8e9c7e`, downloaded on 2026-11-24T00:23Z UTC, minutes before the snapshot; that copy stayed only in the session's scratchpad, so the number is a **report**, not regenerable). Lesson 4 of `DEC-011` says that this project does not compete in computation, and that what it can have is the program. `OP-692` glosses this as "the niche is where this project has the least competition from swarms" (the phrase is the OP's, not the DEC's; `grep -c -i nicho` on DEC-011 gives 0). That weighs against choosing P vs NP `[juízo]`.
  
  None of this chooses the target (`DEC-011` §6). The official P vs NP statement of the Clay Institute also was **not** read.
