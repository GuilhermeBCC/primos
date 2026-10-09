---
id: COW-1208-5342v2-extrato
tipo_documento: evidencia.fonte_primaria
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-10-09
atualizado_em: 2026-10-09
gerado_por: agente-cientifico
ator: cientifico-T226-s1
tarefa_id: T-226
fonte_url: https://arxiv.org/pdf/1208.5342v2
fonte_referencia: "Fintan Costello e Paul Watts, A computational upper bound on Jacobsthal's function, arXiv:1208.5342v2 [math.NT], 14 Sep 2012 (PRE-PRINT). 021a cita como [2] 'An upper bound on Jacobsthal's function', Math. Comp. 84(293):1389-1399, 2015, doi 10.1090/S0025-5718-2014-02896-2; a versao publicada NAO foi lida (ams.org HTTP 403) e a identidade preprint = artigo publicado NAO foi conferida (titulos diferem)"
obtido_em: 2026-10-09
fonte_sha256_pdf: 8d5a84a71ea9e480574395f1b9e5168f3ccb33bf614e7af5323ccf2be298b28d
fonte_bytes_pdf: 281986
extracao: pdftotext -layout -enc UTF-8 (pdftotext 4.00, /mingw64/bin/pdftotext)
extracao_sha256_texto_integral: bb83045f265b036e5d14f96583079111b2cafdca4b50ee06dc1654a8ddd29504
extracao_bytes_texto_integral: 29031
extracao_linhas_texto_integral: 724
tipo_enunciado: afirmacao_precedencia
modo_sustentacao:
  - referencia_primaria
---
# COW-1208-5342v2-extrato — extrato congelado

**Este documento e FONTE, nao conclusao.** Foi gerado na etapa 0 de `T-226` pelo script
`research/tarefas/T-226/fontes-externas/extrato226.js` (copia mecanica de blocos de linhas do
texto extraido, com o numero da linha a esquerda; sem reflow nem correcao; `<FF>` marca
quebra de pagina). Nao decide nada sobre K_crit(97): isso e da etapa 1.

## 1. Procedencia

| campo | valor |
|---|---|
| referencia | Fintan Costello e Paul Watts, A computational upper bound on Jacobsthal's function, arXiv:1208.5342v2 [math.NT], 14 Sep 2012 (PRE-PRINT). 021a cita como [2] 'An upper bound on Jacobsthal's function', Math. Comp. 84(293):1389-1399, 2015, doi 10.1090/S0025-5718-2014-02896-2; a versao publicada NAO foi lida (ams.org HTTP 403) e a identidade preprint = artigo publicado NAO foi conferida (titulos diferem) |
| URL baixada | `https://arxiv.org/pdf/1208.5342v2` |
| download | 2026-10-09, `curl -sSL -A "Mozilla/5.0"`, HTTP 200 |
| sha256 do PDF | `8d5a84a71ea9e480574395f1b9e5168f3ccb33bf614e7af5323ccf2be298b28d` (281986 bytes) |
| extracao | `pdftotext -layout -enc UTF-8 <pdf> <txt>` (pdftotext 4.00) |
| sha256 do texto integral | `bb83045f265b036e5d14f96583079111b2cafdca4b50ee06dc1654a8ddd29504` (29031 bytes, 724 linhas) |
| licenca | arXiv nonexclusive-distrib/1.0 (http://arxiv.org/licenses/nonexclusive-distrib/1.0/) |

## 2. Por que so blocos

A licenca nao concede redistribuicao a terceiros; o texto integral e o PDF ficam FORA do
repositorio (declarados em `Exclusoes` do manifesto de montagem de `T-226`), com o sha256
acima para quem quiser refazer: baixar a URL, conferir o digest do PDF, extrair com o mesmo
comando, conferir o digest do texto e reencontrar os blocos pelos numeros de linha.

## 3. Profundidade de leitura

Na montagem o texto integral (724 linhas) foi lido e varrido. No bundle so entram os blocos
da secao 4 e a varredura da secao 5. Afirmacao da etapa 1 sobre o que esta fonte NAO contem
so pode apoiar-se na secao 5 (motor, denominador e controle positivo) — nunca nos blocos.

## 4. Blocos, verbatim

### Linhas 1-60 — titulo, resumo e introducao (Hagedorn, Iwaniec, h(49) = 742)

```
  1| arXiv:1208.5342v2 [math.NT] 14 Sep 2012  A computational upper bound on Jacobsthal’s function
  2| 
  3|                                                                         Fintan Costello,Paul Watts
  4| 
  5|                                                                                                    Abstract
  6|                                                      The function h(k) represents the smallest number m such that every sequence of m
  7|                                                  consecutive integers contains an integer coprime to the ﬁrst k primes. We give a new
  8|                                                  computational method for calculating strong upper bounds on h(k).
  9| 
 10|                                          1 Introduction
 11| 
 12|                                          Letting pi be the ith prime and Pk be the product of the all primes up to pk, Jacobsthal’s
 13|                                          function h(k) represents the smallest number m such that every sequence of m consecutive
 14|                                          integers contains an integer coprime to Pk. The function h(k) has been studied by a number
 15|                                          of diﬀerent authors, and is central to results on the maximal gaps between consecutive
 16|                                          primes [6], [7] and on the least prime in arithmetic progressions [8]. Explicit values of h(k)
 17|                                          are known only for k ≤ 49, with the computation of h(49) by Hagedorn taking 3 months on
 18|                                          a cluster of 30 computers [2].
 19| 
 20|                                              Let g(n) represent the smallest number m such that every sequence of m consecutive
 21|                                          integers contains an integer coprime to n. In a letter to Erdos [1], Jacobsthal asked whether
 22| 
 23|                                                                    h(k) ≤ C k2
 24|                                                                    g(n) ≤ h(k) for all n with k distinct prime factors
 25| 
 26|                                          both hold for all positive k and some constant C. Iwaniec’s proof [4] that
 27| 
 28|                                                                                        h(k) ≤ C (k log k)2
 29| 
 30|                                          for an unknown constant C gives our closest approach to the ﬁrst of these conjectures. Hadju
 31|                                          and Saradha [3] recently disproved the second conjecture using the explicit values of h(k)
 32|                                          calculated by Hagedorn.
 33| 
 34|                                              The best known explicit upper bounds on h(k), of
 35| 
 36|                                                                                         h(k) ≤ 2k
 37|                                                                                         h(k) ≤ 2k2+2e log k
 38| 
 39|                                          are due to Kanold [5] and Stevens [9] respectively, with the second bound being stronger for
 40|                                          k ≥ 260 (these bounds in fact apply to g(n) for all n with k distinct prime factors, and so cover
 41| 
 42|                                                                                                    1
 43| <FF>the case where n = Pk). These bounds are quite weak: while from Hagedorn’s calculations
 44| we have h(49) = 742, these bounds give h(49) < 1015 and h(49) < 1040 respectively. We
 45| thus know relatively little about the explicit behavior of h(k) for k greater than 49.
 46| 
 47|     In this paper we address this gap using a new computational method for computing
 48| explicit upper bounds on h(k). This method gives bounds much stronger than those given
 49| by Kanold and Stevens; for example, this method gives a bound on h(49) which is less than
 50| 3 times the true value of h(49). This method is also much faster than that used by Hagedorn
 51| to calculate values of h(k), computing a bound on h(49) in seconds. We used this method
 52| to compute upper bounds on h(k) for k from 50 to 10, 000: for all k in that range we ﬁnd
 53| 
 54|                                        h(k) ≤ 0.27749612254 k2 log k
 55| 
 56| a bound hundreds of orders of magnitude stronger than those given by Kanold and Stevens
 57| in this range.
 58| 
 59|     Our method is based on an expression for the function ϕ(b, m, k), which represents the
 60| smallest number x such that every sequence of m consecutive integers contains at least x
```

### Linhas 510-525 — uso dos valores de Hagedorn para k <= 49

```
510| 
511|     We explicitly computed the value of ϕmin(m, i) for all i less than or equal to 6 and for
512| all m less than Pi; these provide stopping conditions for the recursion in ϕlow(m, k) (line 5).
513| 
514|     From Hagedorn [2] we have explicit values of h(k) for k ≤ 49, and we also have the
515| 
516| general result that 2pk−1 ≤ h(k) for all k. Since ϕmin(m, k) = 0 if m < h(k) we use both
517| the explicit values and the general result as further stopping conditions for the recursion
518| 
519| (lines 6 and 7). Hagedorn’s explicit values for h(k) for k ≤ 49 are used only if the variable
520| 
521| U seKnown is set to true.
522| 
523|      Lines 8 and 9 calculate the ﬁrst three terms in the left hand side of Theorem 4.4, with
524| 
525| lines 9 to 14 calculating the E term in that sum.
```

### Linhas 550-566 — comparacao b(k) x h(k), k <= 49

```
550| in those further cycles will be less than the current value of mnew.
551| 
552|     We implemented the function ϕlow in the computer algebra system PARI [10]. We take
553| b(k) to represent the lowest integer m such that ϕlow(m, k) > 0 and so b(k) is an upper
554| bound on h(k). We ﬁnd b(k) using linear search across increasing values of m (Algorithm
555| 
556| 2).
557| 
558|      To compare values of b(k) with the values of h(k) calculated by Hagedorn for k from 1 to
559| 
560| 49 [2] we ran Algorithm 2 with start = 1, end = 49, initialM = 1 and variable U seKnown
561| 
562| set to F alse. In this range the bound b(k) was less than 3 times the true value of h(k).
563| 
564| Figure 1 graphs h(k), b(k), and Steven’s and Kanold’s bounds on h(k) in this range.
565| 
566|      To calculate values of b(k) up to k = 1000 we ran Algorithm 2 with start = 50, end =
```

### Linhas 640-672 — referencias

```
640|     Figure 2 compares h(k), b(k), Kanold’s bound and Steven’s bound for k up to 49. Figure
641| 
642| 3 compares the logs of b(k), Stevens’ bound, and Kanold’s bounds for k up to 10000. From
643| this graph we see that b(k) is hundreds of orders of magnitude stronger than Stevens’ and
644| Kanold’s bounds in this range.
645| 
646| References
647| 
648|  [1] P. Erdos, On the integers relatively prime to n and on a number-theoretic function
649|       considered by Jacobsthal, Math. Scand. 10 (1962), 163–170.
650| 
651|  [2] T. R. Hagedorn, Computation of Jacobsthal’s function h(n) for n less than 50, Math.
652|       Comp. 78 (2009), 1073–1087.
653| 
654|  [3] L. Hajdu and N. Saradha, Disproof of a conjecture of Jacobsthal, Math. Comp (in press).
655|  [4] H. Iwaniec, On the problem of Jacobsthal, Demonstratio Mathematica 11 (1978), 225–
656| 
657|       231.
658|  [5] H.-J. Kanold, Uber eine zahlentheoretische funktion von Jacobsthal, Math. Annalen
659| 
660|       170(4) (1967), 314–326.
661|  [6] H. Maier and C. Pomerance, Unusually large gaps between consecutive primes, Trans-
662| 
663|       actions of the American Mathematical Society 322(1) (1990), 201–236.
664|  [7] J. Pintz, Very large gaps between consecutive primes, Journal of Number Theory 63
665| 
666|       (1997), 286–301.
667|  [8] C. Pomerance, A note on the least prime in an arithmetic progression, Journal of Num-
668| 
669|       ber Theory 12 (1980), 218–223.
670|  [9] H. Stevens, On Jacobsthal’s g(n)-function, Math. Annalen 226(1) (1977), 95–97.
671| [10] The PARI Group, Bordeaux, PARI/GP, version 2.5.0, 2011, available from http:
672| 
```

## 5. Varredura de presenca no texto integral (montagem)

Motor: `RegExp` do Node v26.7.0, teste por linha, sem flag `i`. Denominador: as
724 linhas do texto integral (sha256 acima; 1 arquivo, decodificado como UTF-8). A ultima
linha da tabela e o controle positivo: termo que sabidamente esta neste texto.

| regex | consulta | linhas com hit | numeros das linhas |
|---|---|--:|---|
| `(^\|[^0-9.])258([^0-9]\|$)` | 258 como numero isolado | 0 | - |
| `(^\|[^0-9.])257([^0-9]\|$)` | 257 como numero isolado | 0 | - |
| `^\s*25\s+97(\s\|$)` | linha de tabela iniciada por 25 seguido de 97 | 0 | - |
| `[hHj]\s*\(\s*(25\|P\s*25\|P25\|p25#\|p_?25)\s*\)` | h(25) / H(25) / j(P25) / j(p25#) | 0 | - |
| `(^\|[^0-9.])742([^0-9]\|$)` | 742 (h(49) citado de Hagedorn) | 2 | 44, 568 |
