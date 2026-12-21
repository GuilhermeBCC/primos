---
id: PREC-C093-item7-xylouris-2007
tipo_documento: avaliacao.auditoria
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: OP-119
alvo_entidade: C-093
escopo_do_alvo: item 7 de C-093, e dentro dele as duas metades do enunciado. Esta entidade nao se pronuncia sobre C-093 como claim, nem sobre os itens 1-6, nem sobre a Rota 22
fonte_avaliada: arXiv:0709.4676 (Xylouris, 2007), Teorema 2 — PDF sha256 7116221a689c32756064db60edc03514249b32b3c054b467bbd4903dd1245495
origem: T-079; procedencia decidida em T-059; fonte externa congelada em XYL-0709-4676-extrato (T-079)
ator: agente-3
tipo_enunciado: afirmacao_precedencia
estado_epistemico: apoiado
rigor: R1
originalidade: conhecida
originalidade_objeto: a metade assintotica do item 7 de C-093 (lim Omega(C(2n,n))/pi(n) = 2ln2). O campo NAO classifica esta entidade, NAO classifica C-093 como claim e NAO classifica os itens 1-6
modo_sustentacao:
  - referencia_primaria
  - referencia_secundaria
  - argumento_teorico
  - evidencia_computacional
relacoes:
  cita:
    - research/tarefas/T-079/bundle/arquivos/research/tarefas/T-079/fontes-externas/XYL-0709-4676-extrato.md
    - research/tarefas/T-079/bundle/arquivos/research/tarefas/T-059/outbox/resultado.md
    - research/tarefas/T-079/bundle/arquivos/research/tarefas/T-054/outbox/resultado.md
    - research/tarefas/T-079/bundle/arquivos/legacy/brain/REGISTRY.md
    - research/tarefas/T-079/bundle/arquivos/legacy/brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/PROPOSTA.md
  deriva_de:
    - research/tarefas/T-079/bundle/arquivos/research/tarefas/T-059/outbox/resultado.md
criado_em: 2026-08-20
atualizado_em: 2026-08-20
---

# Provenance — item 7 of `C-093` is a known theorem in both its halves

*(English translation of `research/evidencias/externas/PREC-C093-item7-xylouris-2007.md`. The Portuguese original is the record and the one the validator reads; front matter, ids, file names, commands and digests are unchanged. The verbatim blocks from Xylouris's paper (§2.2) are reproduced as extracted, with the extractor's artifacts; quotations from project documents are translated. Decimal commas of the original are written as points; dots used as thousands separators, as in `184.671`, are kept. "Provenance" translates `procedência`; "precedence" translates `precedência`.)*

This entity is the **provenance pair** of `research/evidencias/externas/MED-C093-omega-central-2ln2.md`.
That one decided the **value** of item 7 (`2·ln2`, and not `3/2`) and left the provenance
explicitly open. Verbatim (in translation), `MED-C093-omega-central-2ln2.md` §6:

> **Not decided here:** whether the value `2ln2` is a finding of the project or known literature. The
> quantity `Ω(C(2n,n))` is studied; the attribution of item 7 needs the same precedence sweep
> that `OP-105`/`OP-106` did for `C-081`. It is left for the derived task.

This entity records what the derived task found. It **transcribes** a decision already
made in `T-059`; it does not redecide it.

## 1. The target statement

`P-012_kummer_carries_fatoracao_bipartida/PROPOSTA.md` line 62, verbatim
(`research/tarefas/T-079/bundle/arquivos/legacy/brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/PROPOSTA.md:62`), in translation:

>   7. **Sum of Central Valuations:** The sum of the accumulated valuations at the center scales exactly as $2\ln 2 \cdot \pi(n)$ in the limit.

Item 7 **is not one statement, it is two**, and the separation is `T-054`'s §6.1, not this
entity's.

| half of item 7 | provenance | where it was decided |
|---|---|---|
| the exact identity `Ω(C(2n,n)) = Σ_{p≤2n} (2s_p(n) − s_p(2n))/(p−1)` | **known** — Legendre applied twice | `T-054` §6.1 |
| the asymptotic `lim Ω(C(2n,n))/π(n) = 2ln2` | **known** — Xylouris (2007) Theorem 2, plus the bridge `ω → Ω` | `T-059` §2 and §3 |

### 1.1 The identity half — `T-054` §6.1

Verbatim (in translation), `research/tarefas/T-079/bundle/arquivos/research/tarefas/T-054/outbox/resultado.md:308`:

> - **(a) the exact identity** `Ω(C(2n,n)) = Σ_{p≤2n} (2s_p(n) − s_p(2n))/(p−1)`. This is
>   **Legendre applied twice** — Route 22 §3.1 itself and Route 24 line 200 derive it that way, and
>   `REGISTRY` line 208 already labels items 3–4 as "Legendre [known]". The
>   identity of item 7 is the **same known theorem** as items 3–4, at a particular point
>   (`k = n`). It is not a candidate for originality, and I decide this from the bundle;

And, just below (`:313`), what stayed open and what this entity closes:

> - **(b) the asymptotic** `lim = 2ln2`. **This one**, and only this one, is what remains as a candidate.

## 2. The asymptotic half — the source, and its chain of custody

### 2.1 The source, citable without this bundle

| field | value |
|---|---|
| article | Triantafyllos Xylouris, *Binomial Coefficients and the Distribution of the Primes* |
| identifier | arXiv:0709.4676 [math.NT], v1 |
| submitted on | 28 September 2007 |
| URL downloaded | `https://arxiv.org/pdf/0709.4676` |
| date of download | 2026-08-20 (`curl -sS -A "Mozilla/5.0"`, HTTP 200) |
| PDF bytes | 184.671 |
| **sha256 of the PDF** | `7116221a689c32756064db60edc03514249b32b3c054b467bbd4903dd1245495` |
| extraction | `pdftotext -raw -enc UTF-8` (poppler) |
| bytes of the extracted text | 26.649 |
| license declared by arXiv | `assumed-1991-2003` |

Commands that produced the chain, verbatim from the extract:

    curl -sS -A "Mozilla/5.0" -o xyl.pdf https://arxiv.org/pdf/0709.4676
    sha256sum xyl.pdf
    pdftotext -raw -enc UTF-8 xyl.pdf xyl.txt

**These six fields are the point.** Whoever reads this entity outside `research/tarefas/T-079/`
downloads the same URL, computes the same digest, runs the same extraction and finds again the excerpts of
§2.2 by line number. No step depends on the bundle. That reproducibility is what
`OP-265` measured as absent in `T-059`, and it is the reason this section exists.

**The full PDF is not in the repository, and that is a license decision, not an oversight.**
`assumed-1991-2003` authorizes arXiv to distribute and does not authorize a third party to redistribute;
copying the 26.649 characters of the extracted text would be full redistribution. The PDF is
declared in the Exclusions table of the assembly manifest of `T-079`, with the reason and with the
sha256 above.

### 2.2 What the source says, verbatim

The blocks below are copied from
`research/tarefas/T-079/bundle/arquivos/research/tarefas/T-079/fontes-externas/XYL-0709-4676-extrato.md`
§3, which in turn copied them mechanically from `xyl.txt` with the extraction line number
on the left. The artifacts of `pdftotext -raw` — a formula broken across several lines, `Erd¨`
followed by `os` on the next line, the ligature `ﬃ` — are the extractor's and are preserved:
reflow is rewriting, and rewriting is not verbatim.

**The statement of Theorem 2 — lines 465-478 of the extraction:**

```
 465| Theorem 2 (Erd¨
 466| os, [Erd79]) Let m, n ∈ N, n ≥ m. We have:
 467| (10) ω
 468| nk
 469| mk
 470| = log
 471| nn
 472| mm(n − m)n−m
 473| k
 474| log k
 475| + o
 476| k
 477| log k
 478| for k −→ ∞.
```

With `n = 2`, `m = 1` the coefficient is `log(2²/(1¹·1¹)) = 2 log 2`, and `C(2k,k)` is the central
binomial.

**The case `m=1, n=2` is named by the article itself, with the constant written out in full —
lines 451-464:**

```
 451| Before we proceed with the proof, note the interesting fact that it is com-
 452| paratively diﬃcult to show that ω((2n)!) = 2n
 453| log 2n
 454| + o( n
 455| log n
 456| ) (Prime Number
 457| Theorem), but much easier to show e.g. ω((2n)!
 458| n!n!
 459| ) = 2 log 2 n
 460| log n
 461| + o( n
 462| log n
 463| ) (The-
 464| orem 2).
```

**The article writes the demonstration — lines 445-450:**

```
 445| A proof for this fact can be easily obtained if one looks at Erd¨
 446| os’ proof for a
 447| weaker statement given in [Erd73, p. 53]. Since Erd¨
 448| os didn’t explicitly write
 449| down a proof for (9), we do it (we formulate the Theorem just for the case in
 450| which we are interested).
```

**The function of the statement is `ω` — distinct primes, defined in the abstract, lines 9-11:**

```
   9| Let ω(l) =
  10| p|l
  11| 1 and m, n ∈ N, n ≥ m. We calculate a formula
```

**The two Erdős references, in the references section — lines 1580-1589:**

```
1580| [Erd73] Erd¨
1581| os P., ¨
1582| Uber die Anzahl der Primfaktoren von n
1583| k
1584| , Arch. Math. 24,
1585| 1973, pp. 53-54
1586| [Erd79] Erd¨
1587| os P., Some unconventional problems in number theory, Acta Math.
1588| Acad. Sc. Hung., t. 33, 1979, p. 71-80 (the theorem referred to in the text is on page
1589| 77 bottom)
```

**What this establishes:** there is a public document dated 28/Sep/2007 that **states** the
asymptotic and **writes the demonstration** of it. For the provenance question — *is it published
or is it a candidate for originality?* — that is sufficient: precedence requires an earlier public
statement, it does not require reaching the deepest ancestor.

## 3. The bridge `ω → Ω`, and why it is necessary

**Without this section the citation of §2 does not reach item 7, and reading "covered by Xylouris" alone
would be a misreading.** Theorem 2 is stated for `ω`, which counts **distinct** primes (the
abstract itself defines it so, line 9 of the extraction). Item 7 speaks of `Ω`, which counts primes
**with multiplicity**. They are different quantities, and closing the gap between them is the work of
`T-059` §3 — not of the article, and not of this entity.

The bridge, in the form that closes the gap:

    Ω(C(2n,n)) − ω(C(2n,n)) = O(√n / log n)

### 3.1 Where it comes from

By Kummer (1852), `v_p(C(2n,n))` is the number of carries when adding `n + n` in base `p`. Hence the
lemma, verbatim (in translation) from
`research/tarefas/T-079/bundle/arquivos/research/tarefas/T-059/outbox/resultado.md:134`:

> **Lemma.** `p^{v_p(C(2n,n))} ≤ 2n` for every prime `p`. In particular,
> `v_p ≥ 2 ⟹ p² ≤ 2n ⟹ p ≤ √(2n)`.

The difference is exactly the sum of the valuation excesses (same file, `:144`):

    Ω(C(2n,n)) − ω(C(2n,n)) = Σ_{p ≤ 2n, v_p ≥ 1} (v_p − 1)

By the Lemma every non-zero term has `p ≤ √(2n)`; bounding `v_p ≤ log_p(2n)` and using
`Σ_{p ≤ x} 1/ln p ~ x/ln²x` (PNT with partial summation) gives the bound, and hence (same file,
`:155`):

> **Therefore `Ω − ω = O(√n/log n) = o(n/log n)`**, and more strongly
> `(Ω − ω)/π(n) = O(1/√n) → 0`.

Since `Ω ≥ ω` always and the difference is `o(n/log n)`, the two statements are **equivalent
at this precision**: no technical gap is left between the citation and item 7. Adding to Theorem 2 and
using `π(n) = n/log n + O(n/log²n)`, the result is `lim Ω(C(2n,n))/π(n) = 2 ln 2`, which is
literally item 7.

### 3.2 The bridge was measured, not only derived

`T-059` §3.3 measured both sides at six points up to `n = 10⁸`, with a program that checks a known
table **before** printing a measurement (`π(10⁶)`, `π(10⁷)`, `π(10⁸)` against the tabulated value;
OEIS A023816 in the first 16 terms) and that aborts with `rc=1` if any
check fails or if Legendre and Kummer diverge at any prime.

| `n` | `Ω(C(2n,n))` | `ω(C(2n,n))` | `Ω − ω` | `π(n)` | `(Ω−ω)/π(n)` |
|---:|---:|---:|---:|---:|---:|
| 10³ | 217 | 208 | 9 | 168 | 5.357·10⁻² |
| 10⁴ | 1 563 | 1 539 | 24 | 1 229 | 1.953·10⁻² |
| 10⁵ | 12 271 | 12 223 | 48 | 9 592 | 5.004·10⁻³ |
| 10⁶ | 101 545 | 101 456 | 89 | 78 498 | 1.134·10⁻³ |
| 10⁷ | 867 823 | 867 587 | 236 | 664 579 | 3.551·10⁻⁴ |
| 10⁸ | 7 579 835 | 7 579 254 | 581 | 5 761 455 | 1.008·10⁻⁴ |

Source of all the numbers: `omega_vs_bigomega.c`, command
`gcc -O2 -o omega_vs_bigomega omega_vs_bigomega.c -lm && ./omega_vs_bigomega 100000000`,
1.284 s, recorded in `T-059` §3.3 and §10. `Ω`, `ω`, `Ω − ω` and `π(n)` are **absolute
counts**; `(Ω−ω)/π(n)` is a **dimensionless ratio**, recomputable from the other columns with the
same significant figures. The `Ω` column reproduces exactly the six values of table §3 of
`MED-C093-omega-central-2ln2.md`, by a different program.

`(Ω−ω)/π(n)` falls **2.7 orders of magnitude** over the measured interval. The bridge is slack by a
factor `√n`: the error it introduces is of order `√n/log n` and the main term is of order
`n/log n`.

## 4. The attribution to Erdős — what can be asserted today

**The correct form of the annotation, and it always goes together with the attribution:**

> **attributed to Erdős ([Erd79]) by Xylouris (2007); primary source not verified**

What is established is **precedence** — a public document of 2007 with a statement and a written
demonstration. What is **not** established is **authorship**. The chain has three links and
only the third was read:

| link | document | read? |
|---|---|---|
| 1 | Erdős, *Über die Anzahl der Primfaktoren von (n k)*, Arch. Math. **24** (1973), 53–54 | **no** |
| 2 | Erdős, *Some unconventional problems in number theory*, Acta Math. Acad. Sci. Hungar. **33** (1979), 71–80, theorem on p. 77 | **no** |
| 3 | Xylouris, arXiv:0709.4676 (2007), Theorem 2 | **yes** — by the assembler of `T-079`, frozen in the extract with sha256 |

**Nobody in this chain read the articles by Erdős** — neither `T-059`, nor the assembler of `T-079`,
nor the executor of this task. What exists is the named third-party citation that §2.2
freezes.

**`T-080` was created precisely to close this question:** obtain and read the two primary
sources by Erdős, or record the negative with a trace. This entity is what can be
asserted **today**; it does not close the question of authorship, and a plain "Erdős's theorem" — with or without
a year — is not a reading it authorizes.

## 5. The internal precedence gate

Run on 2026-08-20 at the repository root by the assembler of `T-079`, over the three
ledgers, with a distance regex covering `2 ln 2` in any spelling, `1.386`,
`Xylouris`, `0709.4676` and `Erdos` with the three accentuations. The full output, two lines:

    legacy/brain/REGISTRY.md:208:2·ln2
    legacy/brain/REGISTRY.md:210:Erdős

| ledger | occurrences |
|---|--:|
| `legacy/brain/REGISTRY.md` | 2 (lines 208 and 210) |
| `legacy/brain/.research/RETRACTIONS.md` | 0 |
| `legacy/brain/.research/STATE.md` | 0 |

Line 208 is the line of `C-093` itself. Line 210 is `C-100` (spectral limit of
coprimality) and cites "Erdős 1962" on the coprimality graph: **another object**, unrelated
to item 7.

**The search by a list of spellings was deliberately not used.** `OP-074`, `OP-093`, `OP-149`
and `OP-253` each measured the same failure: a literal list of terms does not reach the real
spelling (`2·ln2`, with the middle dot U+00B7). In `T-059` the list of 17 spellings read **zero** where
the distance regex reads 1.

The gate exists for a task that asserts **novelty**, and this one asserts the opposite. It is reported
for completeness, not because it decides anything here.

## 6. What this entity does NOT do

**It does not move `C-093`.** `C-093` is 🟡 before this entity and is 🟡 after it. Writing an
entity about a claim does not promote, demote or reclassify the claim. This entity does
**not** assert that `C-093` should change state and does **not** propose that it change. The promotion
bar is `AGENTS.md` §2.5 and whoever crosses it is the `revisor-integrador`.

**What it says is about item 7, not about the claim.** `C-093` aggregates seven items.
`REGISTRY.md` line 208, verbatim
(`research/tarefas/T-079/bundle/arquivos/legacy/brain/REGISTRY.md:208`), already records the
audit P-012 and the action that follows from it:

> **Audit P-012 (attribution):** items 1–2 = **Kummer's Theorem (1852)**, 3–4 = Legendre [known]; only 5–7 are candidates for real originality (e.g. 7 ~ 2·ln2·π(n)). Cite `[Teorema conhecido]` in the preprint

Item 7 ceases to be among the candidates of that list. **Annotating `[Teorema conhecido]` in the
preprint is a proposal, not an act**, and is not an act of this entity.

**It says nothing about items 5 and 6.** They remain where the audit P-012 left them.
It also says nothing about Route 22, whose asymptotic half (`lim = 3/2`) was already measured as
false in `MED-C093-omega-central-2ln2.md`.

**It is not the value.** The value `2·ln2` belongs to `MED-C093-omega-central-2ln2.md`; this is
the provenance. No number of item 7 changes here.

## 7. Classification — the justification of each axis

The axes below are the executor's reading, with the vocabularies of
`research/taxonomia/enunciados.md`, `estados.md` and `relacoes.md` as the sole source of values.

| field | value | why |
|---|---|---|
| `tipo_enunciado` | `afirmacao_precedencia` | `enunciados.md`: *"verifiable statement about priority"*. It is literally what the entity asserts, and the verifiability is §2.1 |
| `estado_epistemico` | `apoiado` | there is a hashed public source (§2.1) plus a derived and measured bridge (§3), and **no measurement made in this task** — it is documentary. See the declared divergence below |
| `rigor` | `R1` | `estados.md`: *"exploratory test with ground truth when applicable"*. The ground truth applicable to a provenance statement is the reproducibility of the source (URL + sha256 + line numbers), and it is in §2.1. It is not `R2` because no second independent source corroborates the attribution; it is not `R3` because nothing was reproduced in scope by an independent path **within this task** |
| `originalidade` | `conhecida` | both halves of item 7 have an earlier public statement: Legendre (§1.1) and Xylouris 2007 (§2.2). `originalidade_aprovada` is **forbidden** — `estados.md`, verbatim (in translation): *"Only an authorized human decision after a precedence search may record `originalidade_aprovada`. A search without results does not prove originality."* — and would in any case be the opposite direction |

The field `originalidade_objeto` of the front matter exists because the vocabulary does not say whether
`originalidade` classifies the **document** or the **statement it treats**. Here it is the
second, and the field says so in writing so that no future reader has to guess.
I recorded the ambiguity in `outbox/propostas.md`.

`modo_sustentacao`, decomposed item by item as `relacoes.md` requires:

- `referencia_primaria` — for the **precedence**, Xylouris (2007) is the primary source: it is the
  document that states and demonstrates, not the one that reports that someone stated;
- `referencia_secundaria` — for the **authorship**, the same article is a secondary source: it
  *reports* the attribution to Erdős citing `[Erd79]`, and that is why §4 cannot go beyond
  the caveat;
- `argumento_teorico` — the bridge of §3.1, which is a derivation (Kummer + PNT with partial summation),
  not a formal demonstration. `relacoes.md` reserves `demonstracao_formal` for formal proof, and this
  is not one;
- `evidencia_computacional` — the six-point measurement of §3.2.

**A declared divergence, because suppressing it would be worse than recording it.** A reviewer may
sustain `confirmado_no_escopo` instead of `apoiado`, restricting the scope to the `ω` half:
for *that* the hashed source establishes existence, date, statement and written demonstration, and
the scope would be explicit. I chose the more conservative value because the statement of this entity
is about **the whole of item 7**, which is only reached by the bridge of §3 — derived and measured, not
formally demonstrated — and because `estado_epistemico` should not rise in a document that measured
nothing. The decision is the `revisor-critico`'s, not mine.

## 8. Limitations

1. **Authorship is not verified.** Links [Erd73] and [Erd79] were not read by anyone
   in this chain. **Precedence** is established, not **authorship**. `T-080` exists for
   that;
2. **Xylouris (2007) is an arXiv v1 preprint.** No verification of publication in a peer-reviewed
   journal was made. For precedence that is enough; to cite as "published in
   X", it is not;
3. **Nobody in this chain read the articles by Erdős** — neither `T-059`, nor the assembler of `T-079`,
   nor the executor of this task. It is item 1 said from the side of the people, and is repeated on
   purpose;
4. **The internal precedence gate measures symbol, not form** (`OP-179`, `OP-247`). The sweep
   of §5 does **not** prove that no document in the repository states this asymptotic
   with another notation;
5. **The executor of this task did not run `pdftotext` nor download the PDF.** The role forbids network.
   The blocks of §2.2 arrive as a copy of the frozen extract; what supports the chain is the
   sha256 of the PDF, reproducible by a third party, not a reading of mine of the article;
6. **The bridge of §3.1 uses `Σ_{p≤x} 1/ln p ~ x/ln²x`**, which is PNT with partial summation, not
   demonstrated in `T-059`. §3.2 checks numerically the **conclusion** at six points, not the
   intermediate step;
7. **The measurement of §3.2 goes up to `n = 10⁸`.** Nothing here asserts behavior beyond that scale:
   the asymptotic conclusion comes from Theorem 2 plus the bridge, and the measurement is a check, not
   proof;
8. **This entity does not reopen the merit of `T-059`.** It transcribes. If the reading of `T-059`
   is wrong, this entity inherits the error — and the axis that would catch it is the merit opinion
   on `T-059`, not this document.

## 9. Provenance and reproduction

**Of the external source** (independent of this repository):

    curl -sS -A "Mozilla/5.0" -o xyl.pdf https://arxiv.org/pdf/0709.4676
    sha256sum xyl.pdf      # 7116221a689c32756064db60edc03514249b32b3c054b467bbd4903dd1245495
    pdftotext -raw -enc UTF-8 xyl.pdf xyl.txt

The blocks of §2.2 are in `xyl.txt` at the cited lines. The PDF has 184.671 bytes and the extracted
text 26.649.

**Of the internal chain** — the documents this entity transcribes, all with sha256 in
`research/tarefas/T-079/bundle/prova-contexto.md`:

| document | role in this entity |
|---|---|
| `research/tarefas/T-079/bundle/arquivos/research/tarefas/T-079/fontes-externas/XYL-0709-4676-extrato.md` | the frozen source; §2.1 and §2.2 |
| `research/tarefas/T-079/bundle/arquivos/research/tarefas/T-059/outbox/resultado.md` | the provenance decision; §2, §3, §4 |
| `research/tarefas/T-079/bundle/arquivos/research/tarefas/T-054/outbox/resultado.md` | the identity half; §1.1 |
| `research/tarefas/T-079/bundle/arquivos/legacy/brain/REGISTRY.md` | line 208, item 7 and the P-012 action; §6 |
| `research/tarefas/T-079/bundle/arquivos/legacy/brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/PROPOSTA.md` | line 62, item 7 as written; §1 |

**Integrity check run by the executor** before writing, at the repository root, comparing the 47 records of the table of `bundle/prova-contexto.md` against the
files of `bundle/arquivos/` (sha256 and bytes):

    node -e "<sha256 of each table line x corresponding file>"
    # 47 lines; 46 files match in sha256 AND bytes; 0 divergent
    # 1 line without a file: the Exclusions record of the full PDF, which by license does not enter

**The measurement of §3.2** is `T-059`'s, not this task's:
`gcc -O2 -o omega_vs_bigomega omega_vs_bigomega.c -lm && ./omega_vs_bigomega 100000000`,
1.284 s, MinGW-W64 gcc 15.2.0 (x86_64-ucrt-posix-seh), `-O2`, single-thread, Windows 11.
