---
id: ZIL-1903-11973v2-extrato
tipo_documento: evidencia.fonte_primaria
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-10-09
atualizado_em: 2026-10-09
gerado_por: agente-cientifico
ator: cientifico-T226-s1
tarefa_id: T-226
fonte_url: https://arxiv.org/pdf/1903.11973v2
fonte_referencia: "Mario Ziller, New computational results on a conjecture of Jacobsthal, arXiv:1903.11973v2 [math.NT], 29 Mar 2019 (preprint; e a ref. [29] de openai/math 021a)"
obtido_em: 2026-10-09
fonte_sha256_pdf: 4846a6ecff9faabab92a958f9b74502e83a98fd335b7ecea97a4677267b9b987
fonte_bytes_pdf: 147796
extracao: pdftotext -layout -enc UTF-8 (pdftotext 4.00, /mingw64/bin/pdftotext)
extracao_sha256_texto_integral: 5600c4b2ec19e61d4216cc687a5eb87ebf94e1ca2059c5565d2af26bfbfa9ebe
extracao_bytes_texto_integral: 31972
extracao_linhas_texto_integral: 709
tipo_enunciado: afirmacao_precedencia
modo_sustentacao:
  - referencia_primaria
---
# ZIL-1903-11973v2-extrato — extrato congelado

**Este documento e FONTE, nao conclusao.** Foi gerado na etapa 0 de `T-226` pelo script
`research/tarefas/T-226/fontes-externas/extrato226.js` (copia mecanica de blocos de linhas do
texto extraido, com o numero da linha a esquerda; sem reflow nem correcao; `<FF>` marca
quebra de pagina). Nao decide nada sobre K_crit(97): isso e da etapa 1.

## 1. Procedencia

| campo | valor |
|---|---|
| referencia | Mario Ziller, New computational results on a conjecture of Jacobsthal, arXiv:1903.11973v2 [math.NT], 29 Mar 2019 (preprint; e a ref. [29] de openai/math 021a) |
| URL baixada | `https://arxiv.org/pdf/1903.11973v2` |
| download | 2026-10-09, `curl -sSL -A "Mozilla/5.0"`, HTTP 200 |
| sha256 do PDF | `4846a6ecff9faabab92a958f9b74502e83a98fd335b7ecea97a4677267b9b987` (147796 bytes) |
| extracao | `pdftotext -layout -enc UTF-8 <pdf> <txt>` (pdftotext 4.00) |
| sha256 do texto integral | `5600c4b2ec19e61d4216cc687a5eb87ebf94e1ca2059c5565d2af26bfbfa9ebe` (31972 bytes, 709 linhas) |
| licenca | arXiv nonexclusive-distrib/1.0 (http://arxiv.org/licenses/nonexclusive-distrib/1.0/) |

## 2. Por que so blocos

A licenca nao concede redistribuicao a terceiros; o texto integral e o PDF ficam FORA do
repositorio (declarados em `Exclusoes` do manifesto de montagem de `T-226`), com o sha256
acima para quem quiser refazer: baixar a URL, conferir o digest do PDF, extrair com o mesmo
comando, conferir o digest do texto e reencontrar os blocos pelos numeros de linha.

## 3. Profundidade de leitura

Na montagem o texto integral (709 linhas) foi lido e varrido. No bundle so entram os blocos
da secao 4 e a varredura da secao 5. Afirmacao da etapa 1 sobre o que esta fonte NAO contem
so pode apoiar-se na secao 5 (motor, denominador e controle positivo) — nunca nos blocos.

## 4. Blocos, verbatim

### Linhas 1-16 — titulo e resumo

```
  1| arXiv:1903.11973v2 [math.NT] 29 Mar 2019         New computational results
  2|                                                on a conjecture of Jacobsthal
  3| 
  4|                                                                          Mario Ziller
  5| 
  6|                                                     Jacobsthal’s conjecture has been disproved by counterexample a few
  7|                                                  years ago. We continue to verify this conjecture on a larger scale. For
  8|                                                  this purpose, we implemented an extension of the Greedy Permutation
  9|                                                  Algorithm and computed the maximum Jacobsthal function for the
 10|                                                  product of k primes up to k = 43.
 11| 
 12|                                                     We have found various new counterexamples. Their pattern seems to
 13|                                                  imply that the conjecture of Jacobsthal only applies to several small k.
 14|                                                  Our results raise further questions for discussion.
 15| 
 16|                                                     In addition to this paper, we provide exhaustive information about all
```

### Linhas 36-80 — definicoes 1.1 (j), 1.2 (h(k) = j(pk#)), 1.3 (H(k))

```
 36| 
 37|                                                                                 dP(n) = |{p ∈ P | p/n}|.
 38| 
 39|                                                                                                   1
 40| <FF>Jacobsthal’s conjecture
 41| 
 42| The Jacobsthal function j(n), n ∈ N is deﬁned to be the smallest m ∈ N, such that
 43| every sequence of m consecutive integers contains at least one element coprime to n
 44| [4, 1].
 45| 
 46| Deﬁnition 1.1. Jacobsthal function.
 47| For n ∈ N, the Jacobsthal function j(n) is deﬁned as
 48| 
 49|                  j(n) = min {m ∈ N | ∀ a ∈ Z ∃ x ∈ {1, . . . , m} : a + x ⊥ n}.
 50| 
 51|    The entire Jacobsthal function is therefore determined by its values for products
 52| of distinct primes [4]. In his subsequent elaborations [4, 5, 6, 7, 8], Jacobsthal derived
 53| explicit formulae for the calculation of function values for squarefree n containing
 54| up to seven distinct prime factors, and bounds on the function for up to ten distinct
 55| prime factors.
 56| 
 57|    There are two derived functions related to sqarefree numbers. The particular
 58| 
 59| case of primorial numbers is the ﬁrst step when investigating squarefree numbers.
 60| The Jacobsthal function applied to primorial numbers h(k) is therefore deﬁned as
 61| the smallest m ∈ N, such that every sequence of m consecutive integers contains an
 62| integer coprime to the product of the ﬁrst k primes.
 63| 
 64| Deﬁnition 1.2. Primorial Jacobsthal function.
 65| For k ∈ N, the primorial Jacobsthal function h(k) is deﬁned as
 66| 
 67|                    h(k) = j(pk#).
 68| 
 69|    The more general case considers the product of k arbitrary but different primes.
 70| 
 71| Here, we initially ask for the maximum of the Jacobsthal function applied to any
 72| natural number with k prime factors. The reduction to squarefree numbers is
 73| sufﬁcient again.
 74| 
 75| Deﬁnition 1.3. Maximum Jacobsthal function.
 76| 
 77| Let n, k ∈ N. Then H(k) is the maximum of the Jacobsthal function for products of k
 78| 
 79| different primes.
 80| 
```

### Linhas 492-592 — secao 3: resultados e Tabela 2 (k, pk, qk, h(k), H(k), Omega(k), ncov) para 20 <= k <= 43

```
492| plist=[p2, . . . , pk, . . . , qk]
493| i=1                                                  ⊲ Starting prime array index
494|                                                  ⊲ Frequency table of remainders
495| ftab=empty_table
496|                                                                            ⊲ Recursion
497| extended_greedy_permutation(arr,i,ftab)
498| 
499|                                 10
500| <FF>3 Results
501| 
502| The Extended Greedy Permutation Algorithm 1 was successfully applied to the
503| computation of Ω(k) for 20 ≤ k ≤ 43. The outcome was used to calculate the
504| corresponding H(k)-values as depicted in ﬁgure 1. Ω(44) < 320 was veriﬁed for the
505| assessment of H(43) as well. As an additional result, we received all existing balanced
506| coverings of length Ω(k) in that range and provide this data in ancillary ﬁles.
507| 
508| 3.1 Summarised results
509| 
510| In accord with Hajdu and Saradha [3], we can conﬁrm Jacobsthal’s conjecture 1.4
511| H(k) = h(k) for 20 ≤ k ≤ 23 whereas H(24) > h(24). Thus, we ascertained k = 24 to
512| be the smallest counterexample. In our further calculations we found that H(k) = h(k)
513| holds for k = 25, 26, 28, 29, 31, 32 only. In all other cases, Jacobsthal’s conjecture was
514| violated. Moreover, the difference H(k) − h(k) seems to grow on average.
515| 
516|    Table 2 summarises the ﬁndings including
517|     • the index k for k = 20, . . . , 43,
518|     • the kth prime pk,
519|     • the maximum processed prime qk according to proposition 2.8,
520|     • the primorial Jacobsthal function h(k) according to deﬁnition 1.2,
521|     • the maximum Jacobsthal function H(k) according to deﬁnition 1.3,
522|     • the function Ω(k) according to deﬁnition 2.3, and
523|     • the number ncov of balanced coverings containing at least one prime > pk.
524| Violations of Jacobsthal’s conjecture are highlighted.
525| 
526|    We emphasise that ncov counts only balanced coverings of the sequences of length
527| Ω(k) containing at least one prime πi > pk.
528| 
529|   In case of H(k) = h(k), there are always coverings with πi ≤ pk for i = 2, . . . , k
530| which were completely provided in [12]. Additional coverings counted by ncov could
531| be found for k = 21, 22, 26, 29 only, and none for k = 20, 23, 25, 28, 31, 32.
532| 
533|   In case of H(k) > h(k), other balanced coverings cannot exist. At least one prime
534| πi > pk must be included by deﬁnition.
535| 
536|                                                        11
537| <FF>k  pk  qk h(k) H(k) Ω(k) ncov
538| 
539| 20 71 73 174 174                        86  0
540| 21 73 83 190 190
541| 22 79 89 200 200                        94  48
542| 23 83 97 216 216
543| 24 89 107 234 236                       99 180
544| 25 97 113 258 258
545| 26 101 127 264 264  107                     0
546| 27 103 131 282 284
547| 28 107 139 300 300  117                     12
548| 29 109 149 312 312
549| 30 113 151 330 332  128                     0
550| 31 127 163 354 354
551| 32 131 173 378 378  131 320
552| 33 137 181 388 390
553| 34 139 193 414 420  141 216
554| 35 149 199 432 438
555| 36 151 211 450 462  149                     0
556| 37 157 229 476 482
557| 38 163 241 492 500  155 2074
558| 39 167 241 510 520
559| 40 173 257 538 544  165                     48
560| 41 179 271 550 566
561| 42 181 283 574 588  176                     0
562| 43 191 293 600 610
563|                     188                     0
564| 
565|                     194                     14
566| 
567|                     209                     4
568| 
569|                     218                     8
570| 
571|                     230                     2
572| 
573|                     240                     4
574| 
575|                     249                     2
576| 
577|                     259 116
578| 
579|                     271                     4
580| 
581|                     282                     4
582| 
583|                     293                     4
584| 
585|                     304                     2
586| 
587|        Table 2: Computational results.
588| 
589| 3.2 Ancillary data
590| 
591| In addition to this paper, we provide three ancillary ﬁles each of which presents the
592| exhaustive results of our calculations in a speciﬁc format. These ﬁles include all ncov
```

### Linhas 676-709 — referencias [2], [3], [12]

```
676|       matics of Computation 78 (2009), no. 266, 1073–1087.
677| 
678|  [3] L. Hajdu and N. Saradha, Disproof of a conjecture of Jacobsthal, Mathematics of
679|       Computation 81 (2012), no. 280, 2461–2471.
680| 
681|  [4] Ernst Jacobsthal, Über Sequenzen ganzer Zahlen, von denen keine zu n teilerfremd ist.
682|       I, D.K.N.V.S. Forhandlinger 33 (1960), no. 24, 117–124.
683| 
684|  [5] Ernst Jacobsthal, Über Sequenzen ganzer Zahlen, von denen keine zu n teilerfremd ist.
685|       II, D.K.N.V.S. Forhandlinger 33 (1960), no. 25, 125–131.
686| 
687|  [6] Ernst Jacobsthal, Über Sequenzen ganzer Zahlen, von denen keine zu n teilerfremd ist.
688|       III, D.K.N.V.S. Forhandlinger 33 (1960), no. 26, 132–139.
689| 
690|  [7] Ernst Jacobsthal, Über Sequenzen ganzer Zahlen, von denen keine zu n teilerfremd ist.
691|       IV, D.K.N.V.S. Forhandlinger 34 (1961), no. 1, 1–7.
692| 
693|  [8] Ernst Jacobsthal, Über Sequenzen ganzer Zahlen, von denen keine zu n teilerfremd ist.
694|       V, D.K.N.V.S. Forhandlinger 34 (1961), no. 24, 110–115.
695| 
696|  [9] Hans-Joachim Kanold, Über Primzahlen in arithmetischen Folgen. II, Mathematische
697|       Annalen 157 (1965), no. 5, 358–362.
698| 
699| [10] Hans-Joachim Kanold, Über eine zahlentheoretische Funktion von Jacobsthal, Mathe-
700|       matische Annalen 170 (1967), no. 4, 314–326.
701| 
702| [11] Idris Mercer, Dirichlet’s theorem and Jacobsthal’s function, arXiv:1708.05415
703|       [math.NT] (2017).
704| 
705| [12] Mario Ziller and John F. Morack, Algorithmic concepts for the computation of Jacob-
706|       sthal’s function, arXiv:1611.03310 [math.NT] (2016).
707| 
708|                                                        14
709| <FF>
```

## 5. Varredura de presenca no texto integral (montagem)

Motor: `RegExp` do Node v26.7.0, teste por linha, sem flag `i`. Denominador: as
709 linhas do texto integral (sha256 acima; 1 arquivo, decodificado como UTF-8). A ultima
linha da tabela e o controle positivo: termo que sabidamente esta neste texto.

| regex | consulta | linhas com hit | numeros das linhas |
|---|---|--:|---|
| `(^\|[^0-9.])258([^0-9]\|$)` | 258 como numero isolado | 1 | 544 |
| `(^\|[^0-9.])257([^0-9]\|$)` | 257 como numero isolado | 1 | 559 |
| `^\s*25\s+97(\s\|$)` | linha de tabela iniciada por 25 seguido de 97 | 1 | 544 |
| `[hHj]\s*\(\s*(25\|P\s*25\|P25\|p25#\|p_?25)\s*\)` | h(25) / H(25) / j(P25) / j(p25#) | 0 | - |
| `(^\|[^0-9.])234([^0-9]\|$)` | 234 (h(24) da Tabela 2) | 1 | 543 |
