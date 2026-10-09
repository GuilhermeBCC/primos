---
id: HSA-2012-jacobsrev-preprint-extrato
tipo_documento: evidencia.fonte_primaria
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-10-09
atualizado_em: 2026-10-09
gerado_por: agente-cientifico
ator: cientifico-T226-s1
tarefa_id: T-226
fonte_url: https://dea.lib.unideb.hu/server/api/core/bitstreams/47cc1a12-eea7-4f8e-b6cc-e40a9d7b105e/content
fonte_referencia: "L. Hajdu e N. Saradha, Disproof of a conjecture of Jacobsthal — PRE-PRINT (arquivo file_up_jacobsrev.pdf, repositorio DEA da Universidade de Debrecen, item d036e69e-3e35-4543-89be-7e1a592eae86, marcado open access pre-print). A versao publicada (Math. Comp. 81 (2012), no. 280, 2461-2471, doi 10.1090/S0025-5718-2012-02581-6; ref. [11] de 021a) NAO foi lida: ams.org devolveu HTTP 403 na montagem"
obtido_em: 2026-10-09
fonte_sha256_pdf: b0c07b77e1022cfb151ab687c4c58923dbf005b2fa9fcec82744a77f7f0a1038
fonte_bytes_pdf: 124629
extracao: pdftotext -layout -enc UTF-8 (pdftotext 4.00, /mingw64/bin/pdftotext)
extracao_sha256_texto_integral: 9f92a2dd87d0ea77dcf7ee2da996690ed2d078454bb613890279987fe157150d
extracao_bytes_texto_integral: 34357
extracao_linhas_texto_integral: 775
tipo_enunciado: afirmacao_precedencia
modo_sustentacao:
  - referencia_primaria
---
# HSA-2012-jacobsrev-preprint-extrato — extrato congelado

**Este documento e FONTE, nao conclusao.** Foi gerado na etapa 0 de `T-226` pelo script
`research/tarefas/T-226/fontes-externas/extrato226.js` (copia mecanica de blocos de linhas do
texto extraido, com o numero da linha a esquerda; sem reflow nem correcao; `<FF>` marca
quebra de pagina). Nao decide nada sobre K_crit(97): isso e da etapa 1.

## 1. Procedencia

| campo | valor |
|---|---|
| referencia | L. Hajdu e N. Saradha, Disproof of a conjecture of Jacobsthal — PRE-PRINT (arquivo file_up_jacobsrev.pdf, repositorio DEA da Universidade de Debrecen, item d036e69e-3e35-4543-89be-7e1a592eae86, marcado open access pre-print). A versao publicada (Math. Comp. 81 (2012), no. 280, 2461-2471, doi 10.1090/S0025-5718-2012-02581-6; ref. [11] de 021a) NAO foi lida: ams.org devolveu HTTP 403 na montagem |
| URL baixada | `https://dea.lib.unideb.hu/server/api/core/bitstreams/47cc1a12-eea7-4f8e-b6cc-e40a9d7b105e/content` |
| download | 2026-10-09, `curl -sSL -A "Mozilla/5.0"`, HTTP 200 |
| sha256 do PDF | `b0c07b77e1022cfb151ab687c4c58923dbf005b2fa9fcec82744a77f7f0a1038` (124629 bytes) |
| extracao | `pdftotext -layout -enc UTF-8 <pdf> <txt>` (pdftotext 4.00) |
| sha256 do texto integral | `9f92a2dd87d0ea77dcf7ee2da996690ed2d078454bb613890279987fe157150d` (34357 bytes, 775 linhas) |
| licenca | pre-print em repositorio institucional; nenhuma licenca de redistribuicao declarada lida — so blocos citados |

## 2. Por que so blocos

A licenca nao concede redistribuicao a terceiros; o texto integral e o PDF ficam FORA do
repositorio (declarados em `Exclusoes` do manifesto de montagem de `T-226`), com o sha256
acima para quem quiser refazer: baixar a URL, conferir o digest do PDF, extrair com o mesmo
comando, conferir o digest do texto e reencontrar os blocos pelos numeros de linha.

## 3. Profundidade de leitura

Na montagem o texto integral (775 linhas) foi lido e varrido. No bundle so entram os blocos
da secao 4 e a varredura da secao 5. Afirmacao da etapa 1 sobre o que esta fonte NAO contem
so pode apoiar-se na secao 5 (motor, denominador e controle positivo) — nunca nos blocos.

## 4. Blocos, verbatim

### Linhas 1-12 — titulo e resumo

```
  1|    DISPROOF OF A CONJECTURE OF JACOBSTHAL
  2| 
  3|                                  L. HAJDU AND N. SARADHA
  4| 
  5|           Abstract. For any integer n ≥ 1, let j(n) denote the Jacobsthal
  6|           function, and ω(n) the number of distinct prime divisors of n.
  7|           In 1962 Jacobsthal conjectured that for any integer r ≥ 1, the
  8|           maximal value of j(n) when n varies over N with ω(n) = r is
  9|           attained when n is the product of the ﬁrst r primes. We show
 10|           that this is true for r ≤ 23 and fails at r = 24, thus disproving
 11|           Jacobsthal’s conjecture.
 12| 
```

### Linhas 13-95 — introducao: definicoes de j, h(r), H(r); cotas; Hagedorn [2]; Teorema 1.2

```
 13|                    1. Introduction and main results
 14| 
 15|    For n ≥ 1, the Jacobsthal function j(n) is deﬁned as the smallest
 16| integer such that any sequence of j(n) consecutive integers contains
 17| an element which is coprime to n. This function was introduced by
 18| Jacobsthal in 1960 [6] and was studied by many authors, see e.g. [1],
 19| [5] and the references given there. Further, this function was used
 20| by Pomerance [9] in connection with the problem of least primes in
 21| arithmetic progressions. He applied his result to show the ﬁniteness of
 22| integers k having the property that the ﬁrst φ(k) primes coprime to
 23| k form a reduced residue system modulo k. In [4] we made the result
 24| of Pomerance explicit under some special cases and solved completely
 25| a problem of Recaman. In this paper, we consider a conjecture raised
 26| by Jacobsthal in 1962 in a letter to Erd˝os [1]. For any integer n ≥ 1,
 27| let pn denote the n-th prime and ω(n) denote the number of distinct
 28| prime divisors of n. Note that while dealing with j(n), we may always
 29| suppose without loss of generality that n is square-free. Deﬁne the
 30| functions h(r) and H(r) by
 31| 
 32|                                 h(r) = j(p1p2 . . . pr)
 33| 
 34|    2010 Mathematics Subject Classiﬁcation. Primary 11N64, 11Y55.
 35|    Key words and phrases. Jacobsthal function, coverings by primes.
 36|    Research supported in part by the OTKA grants K67580 and K75566, and by
 37| the TA´ MOP 4.2.1./B-09/1/KONV-2010-0007 project. The project is implemented
 38| through the New Hungary Development Plan, coﬁnanced by the European Social
 39| Fund and the European Regional Development Fund.
 40| 
 41|                                                            1
 42| <FF>2               L. HAJDU AND N. SARADHA
 43| 
 44| and
 45| 
 46|                                  H(r) = max j(n).
 47| 
 48|                                                                  ω(n)=r
 49| 
 50| It is clear that H(r) ≥ h(r) for all r ≥ 1. Concerning H(r) we have
 51| 
 52|        c1r(log r)2 log log log r   <  H (r)                              <  c2rc3
 53|               (log log r)2
 54| 
 55| where c1, c2, c3 denote positive absolute constants. Here the left hand
 56| side inequality is due to Rankin [10], while the right hand side inequal-
 57| ity follows easily from Brun’s method (see [1]). By elementary tools
 58| Stevens [11] derived the completely explicit estimate
 59| 
 60| (1.1)                 H(r) ≤ 2r2+2e log r.
 61| 
 62| Further, Jacobsthal himself made a study on the function H(r) in [6].
 63|    For h(r) also upper and lower bounds are known. Iwaniec [5] showed
 64| 
 65| that
 66|                                    h(r) ≪ r2 log r.
 67| 
 68| The best known lower bound for h(r) is due to Pintz [8], given by
 69| 
 70|        h(r)  ≥  (eγ   +  o(1)) pr  log pr log log log                       pr     .
 71|                                      (log log pr)2
 72| 
 73| Here γ denotes Euler’s constant. Recently, Hagedorn [2] has computed
 74| 
 75| the exact values of h(r) for r < 50. In a letter to Erd˝os (see [1], p. 163,
 76| 
 77| ll. 17-19) Jacobsthal formulated the following
 78| 
 79| Conjecture 1.1. H(r) = h(r) for all r ≥ 1.
 80| 
 81|    He showed that the conjecture is true for r ≤ 10. In this paper, we
 82| show
 83| 
 84| Theorem 1.2. We have
 85| 
 86|                              H(r) = h(r) for r ≤ 23
 87| and the equal values are given in Table 1. Further,
 88| 
 89|              236 = H(24) > h(24) = 234.
 90| 
 91|    Thus the conjecture of Jacobsthal is true upto r ≤ 23, but fails at
 92| r = 24. Thus by Theorem 1.2 and the exact values of h(r) given in [2],
 93| we get the exact values of H(r) for r ≤ 23. The function j(n) seems
 94| to behave rather irregularly. It is hard to predict the larger of the two
 95| values j(p1 . . . pr) and j(p1 . . . pr−1pr+1) when pr and pr+1 are ”close”.
```

### Linhas 96-135 — Tabela 1: H(r) e Sr para 1 <= r <= 24

```
 96| So we feel that Jacobsthal’s conjecture should fail inﬁnitely often. In
 97| the next result, we show some divisibility property of integers n with
 98| ω(n) = r for which j(n) is maximal, i.e., j(n) = H(r) holds. We shall
 99| refer to such integers n as r-maximal integers.
100| <FF>           DISPROOF OF A CONJECTURE OF JACOBSTHAL                3
101| 
102|        Table 1. The values of H(r) and ﬁxed prime divisors
103|        of r-maximal integers for 1 ≤ r ≤ 24
104| 
105|        r H(r)  Sr        r H(r)                 Sr
106| 
107|        12      ∅   13 74                        {2, . . . , 31}
108| 
109|        24      {2} 14 90            {2, . . . , 23} ∪ {31}
110| 
111|        36      {2} 15 100                       {2, . . . , 37}
112| 
113|        4 10 {2, 3} 16 106                       {2, . . . , 29}
114| 
115|        5 14 {2, 3, 5} 17 118                    {2, . . . , 43}
116| 
117|        6 22 {2, . . . , 7} 18 132               {2, . . . , 47}
118| 
119|        7 26 {2, . . . , 11} 19 152  {2, . . . , 37} ∪ {43}
120| 
121|        8 34 {2, . . . , 13} 20 174              {2, . . . , 53}
122| 
123|        9 40 {2, . . . , 13} 21 190 {2, . . . , 47} ∪ {59, 61}
124| 
125| 10 46 {2, . . . , 19} 22 200 {2, . . . , 43} ∪ {53, 61}
126| 
127| 11 58 {2, . . . , 23} 23 216 {2, . . . , 61} ∪ {79, 83}
128| 
129| 12 66 {2, . . . , 23} 24 236 {2, . . . , 61} ∪ {73, 89, 101}
130| 
131| Theorem 1.3. Let r ≤ 24 and Sr be the set appearing in the r-th row
132| 
133| of Table 1. If n is an r-maximal integer, then
134|                                  ∏
135| 
```

### Linhas 732-775 — referencias

```
732|                                     References
733| 
734|  [1] P. Erd˝os, On the integers relatively prime to n and a number-theoretic function
735|       considered by Jacobsthal, Math. Scand. 10 (1962), 163–170.
736| 
737|  [2] T. R. Hagedorn, Computation of Jacobsthal’s function h(n) for n < 50, Math.
738|       Comp. 78 (2009), 1073–1087.
739| 
740|  [3] L. Hajdu, N. Saradha, On a problem of Pillai and its generalizations, Acta
741|       Arith. 144 (2010), 323–344.
742| 
743|  [4] L. Hajdu, N. Saradha, On a problem of Recaman and its generalization, J.
744|       Number Theory 131 (2011), 18–24.
745| 
746|  [5] H. Iwaniec, On the error term in the linear sieve, Acta. Arith. 19 (1971), 1–30.
747|  [6] E. Jacobsthal, U¨ber Sequenzen ganzer Zahlen von denen keine zu n teilerfremd
748| 
749|       ist, I-III, Norske Vidensk. Selsk. Forh. Trondheim 33 (1960), 117–139.
750|  [7] H. J. Kanold, U¨ber eine zahlenteoretische Function von Jacobsthal, Math. An-
751| 
752|       nalen 170 (1967), 314–326.
753|  [8] J. Pintz, Very large gaps between consecutive primes, J. Number Theory 63
754| 
755|       (1997), 286–301.
756|  [9] C. Pomerance, A note on the least prime in an arithmetic progression, J.
757| 
758|       Number Theory 12 (1980), 218–223.
759| [10] R. A. Rankin, The diﬀerence between consecutive prime numbers, J. London
760| 
761|       Math. Soc. 13 (1938), 242–244.
762| [11] H. Stevens, On Jacobsthal’s g(n) function, Math. Ann. 226 (1977), 95–97.
763| <FF>DISPROOF OF A CONJECTURE OF JACOBSTHAL  15
764| 
765|    University of Debrecen, Institute of Mathematics, and the Number
766| Theory Research Group of the Hungarian Academy of Sciences, P.O.
767| Box 12., H-4010 Debrecen, Hungary
768| 
769|    E-mail address: hajdul@math.unideb.hu
770| 
771|    School of Mathematics, Tata Institute of Fundamental Research,
772| Dr. Homibhabha Road, Colaba, Mumbai, India
773| 
774|    E-mail address: saradha@math.tifr.res.in
775| <FF>
```

## 5. Varredura de presenca no texto integral (montagem)

Motor: `RegExp` do Node v26.7.0, teste por linha, sem flag `i`. Denominador: as
775 linhas do texto integral (sha256 acima; 1 arquivo, decodificado como UTF-8). A ultima
linha da tabela e o controle positivo: termo que sabidamente esta neste texto.

| regex | consulta | linhas com hit | numeros das linhas |
|---|---|--:|---|
| `(^\|[^0-9.])258([^0-9]\|$)` | 258 como numero isolado | 0 | - |
| `(^\|[^0-9.])257([^0-9]\|$)` | 257 como numero isolado | 0 | - |
| `^\s*25\s+97(\s\|$)` | linha de tabela iniciada por 25 seguido de 97 | 0 | - |
| `[hHj]\s*\(\s*(25\|P\s*25\|P25\|p25#\|p_?25)\s*\)` | h(25) / H(25) / j(P25) / j(p25#) | 0 | - |
| `(^\|[^0-9.])234([^0-9]\|$)` | 234 (h(24) do Teorema 1.2) | 1 | 89 |
