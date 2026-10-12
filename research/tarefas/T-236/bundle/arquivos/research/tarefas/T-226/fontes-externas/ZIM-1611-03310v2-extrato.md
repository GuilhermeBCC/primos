---
id: ZIM-1611-03310v2-extrato
tipo_documento: evidencia.fonte_primaria
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-10-09
atualizado_em: 2026-10-09
gerado_por: agente-cientifico
ator: cientifico-T226-s1
tarefa_id: T-226
fonte_url: https://arxiv.org/pdf/1611.03310
fonte_referencia: "Mario Ziller e John F. Morack, Algorithmic concepts for the computation of Jacobsthal's function, arXiv:1611.03310v2 [math.NT], 31 May 2017 (citado como [12] por Ziller 1903.11973; NAO e uma das tres fontes nomeadas pela tarefa)"
obtido_em: 2026-10-09
fonte_sha256_pdf: 6f8d6511d8cb153549e521a6004c0c99ad2adec62416eaf80cacbade498d827b
fonte_bytes_pdf: 261800
extracao: pdftotext -layout -enc UTF-8 (pdftotext 4.00, /mingw64/bin/pdftotext)
extracao_sha256_texto_integral: 085432c62f540044c3044939befda68954f1878872fe637c243cb8ce20d34cc9
extracao_bytes_texto_integral: 76214
extracao_linhas_texto_integral: 1546
tipo_enunciado: afirmacao_precedencia
modo_sustentacao:
  - referencia_primaria
---
# ZIM-1611-03310v2-extrato — extrato congelado

**Este documento e FONTE, nao conclusao.** Foi gerado na etapa 0 de `T-226` pelo script
`research/tarefas/T-226/fontes-externas/extrato226.js` (copia mecanica de blocos de linhas do
texto extraido, com o numero da linha a esquerda; sem reflow nem correcao; `<FF>` marca
quebra de pagina). Nao decide nada sobre K_crit(97): isso e da etapa 1.

## 1. Procedencia

| campo | valor |
|---|---|
| referencia | Mario Ziller e John F. Morack, Algorithmic concepts for the computation of Jacobsthal's function, arXiv:1611.03310v2 [math.NT], 31 May 2017 (citado como [12] por Ziller 1903.11973; NAO e uma das tres fontes nomeadas pela tarefa) |
| URL baixada | `https://arxiv.org/pdf/1611.03310` |
| download | 2026-10-09, `curl -sSL -A "Mozilla/5.0"`, HTTP 200 |
| sha256 do PDF | `6f8d6511d8cb153549e521a6004c0c99ad2adec62416eaf80cacbade498d827b` (261800 bytes) |
| extracao | `pdftotext -layout -enc UTF-8 <pdf> <txt>` (pdftotext 4.00) |
| sha256 do texto integral | `085432c62f540044c3044939befda68954f1878872fe637c243cb8ce20d34cc9` (76214 bytes, 1546 linhas) |
| licenca | arXiv nonexclusive-distrib/1.0 (http://arxiv.org/licenses/nonexclusive-distrib/1.0/) |

## 2. Por que so blocos

A licenca nao concede redistribuicao a terceiros; o texto integral e o PDF ficam FORA do
repositorio (declarados em `Exclusoes` do manifesto de montagem de `T-226`), com o sha256
acima para quem quiser refazer: baixar a URL, conferir o digest do PDF, extrair com o mesmo
comando, conferir o digest do texto e reencontrar os blocos pelos numeros de linha.

## 3. Profundidade de leitura

Na montagem o texto integral (1546 linhas) foi lido e varrido. No bundle so entram os blocos
da secao 4 e a varredura da secao 5. Afirmacao da etapa 1 sobre o que esta fonte NAO contem
so pode apoiar-se na secao 5 (motor, denominador e controle positivo) — nunca nos blocos.

## 4. Blocos, verbatim

### Linhas 1-15 — titulo e resumo

```
   1| arXiv:1611.03310v2 [math.NT] 31 May 2017     Algorithmic concepts for the computation of
   2|                                                              Jacobsthal’s function
   3| 
   4|                                                                     Mario Ziller and John F. Morack
   5| 
   6|                                                                                                   Abstract
   7|                                                       The Jacobsthal function has aroused interest in various contexts in the past
   8|                                                   decades. We review several algorithmic ideas for the computation of Jacobsthal’s
   9|                                                   function for primorial numbers and discuss their practicability regarding compu-
  10|                                                   tational effort. The respective function values were computed for primes up to
  11|                                                   251. In addition to the results including previously unknown data, we provide
  12|                                                   exhaustive lists of all sequences of the appropriate maximum lengths in ancillary
  13|                                                   ﬁles.
  14| 
  15|                                           1 Introduction
```

### Linhas 16-50 — notacao e definicao de j(n), j*(n) = j(n) - 1

```
  16| 
  17|                                           Henceforth, we denote the set of integral numbers by Z and the set of natural num-
  18|                                           bers, i.e. positive integers, by N. P = {pi | i ∈ N} is the set of prime numbers with
  19|                                           p1 = 2. As usual, we deﬁne the nth primorial number as the product of the ﬁrst n
  20|                                           primes: pn# = ∏in=1 pi , n ∈ N. We essentially follow the notation of Hagedorn 2009
  21|                                           [5].
  22| 
  23|                                               The ordinary Jacobsthal function j(n) is deﬁned to be the smallest positive integer
  24|                                           m, such that every sequence of m consecutive integers contains at least one integer
  25|                                           coprime to n [8, 3, 5, 2].
  26| 
  27|                                           Deﬁnition 1.1. Jacobsthal function. [6]
  28|                                           For n ∈ N, the Jacobsthal function j(n) is deﬁned as
  29| 
  30|                                                            j(n) = min {m ∈ N | ∀ a ∈ Z ∃ q ∈ {1, . . . , m} : a + q ⊥ n}.
  31| 
  32|                                               This deﬁnition is equivalent to the formulation that j(n) is the greatest difference
  33|                                           m between two terms in the sequence of integers which are coprime to n.
  34| 
  35|                                                              j(n) = max {m ∈ N | ∃ a ∈ Z : a ⊥ n ∧ a + m ⊥ n ∧
  36|                                                                                           ∀ q ∈ {1, . . . , m − 1} : a + q ⊥ n}.
  37| 
  38|                                               In other words, (j(n) − 1) is the greatest length m∗ = m − 1 of a sequence of consec-
  39|                                           utive integers which are not coprime to n. For this reason, we deﬁne a reduced variant
  40|                                           of the Jacobsthal function [8]. This will make a simpliﬁed representation possible.
  41| 
  42|                                                                                                   1
  43| <FF>Deﬁnition 1.2. Reduced Jacobsthal function. [13]
  44| For n ∈ N, the reduced Jacobsthal function j∗(n) is deﬁned as
  45| 
  46|        j∗(n) = j(n) − 1 = max {m∗ ∈ N | ∃ a ∈ Z ∀ q ∈ {1, . . . , m∗} : a + q ⊥ n}.
  47| 
  48| Remark 1.1. The following statements are elementary consequences of the deﬁnition
  49| of Jacobsthal’s function and describe some interesting properties of it [8].
  50| 
```

### Linhas 76-84 — definicao h(n) = j(pn#)

```
  76| integers contains an integer coprime to the product of the ﬁrst n primes.
  77| 
  78| Deﬁnition 1.3. Primorial Jacobsthal function. [7]
  79| For n ∈ N, the primorial Jacobsthal function h(n) is deﬁned as
  80| 
  81|                                              h(n) = j(pn#).
  82| 
  83|     By analogy with deﬁnition 1.2, we also deﬁne a reduced variant of the latter func-
  84| tion which represents the greatest length of a sequence of consecutive integers which
```

### Linhas 140-156 — h(n) = 2 omega(n) + 2

```
 140|                          ∃ a∗ ∈ Z ∀ q ∈ {1, . . . , 2·m − 1} : a∗ + q ⊥ 2·n}
 141| 
 142| holds, and j(2·n) ≥ 2·m = 2· j(n) follows. The maximality remains retained in both
 143| directions.
 144| 
 145| Corollary 1.2. Let n ∈ N > 1.
 146| 
 147|                                           h(n) = 2·ω(n) + 2.
 148| 
 149| Proof.
 150|     ω(n) = j∗(pn#/2) = j(pn#/2) − 1 = j(pn#)/2 − 1.
 151|     h(n) = j(pn#) = 2·ω(n) + 2.
 152| 
 153|                             3
 154| <FF>    The function ω(n) is only deﬁned for n > 1. For n = 1, we remark h(1) = j(2) = 2.
 155| 
 156|     The counting of ω(n) remains the central computational problem. By deﬁnition,
```

### Linhas 1264-1330 — Tabela 1: n, pn, h(n), omega(n), nseq para n <= 54

```
1264|                                                                                                    Maximum prime
1265| 
1266| Figure 1: Values of the function h(n) and the number of respective sequences
1267| of maximum length.
1268| 
1269|                                                                                                                                22
1270| <FF>    The complete data are provided in table 1 including the maximum processed prime
1271| pn, the values of h(n) and ω(n), and the number of sequences nseq for every n ≤ 54.
1272| 
1273| n pn h(n) ω(n) nseq      n pn h(n) ω(n) nseq
1274| 
1275| 1 2 2 −−                 28 107 300     149 24
1276|                          29 109 312     155 204
1277| 23 4     11              30 113 330     164 48
1278|                          31 127 354     176 2
1279| 35 6     22              32 131 378     188 2
1280|                          33 137 388     193 8
1281| 4 7 10   42              34 139 414     206 22
1282|                          35 149 432     215 4
1283| 5 11 14  62              36 151 450     224 18
1284|                          37 157 476     237 4
1285| 6 13 22 10 2             38 163 492     245 28
1286|                          39 167 510     254 4
1287| 7 17 26 12 2             40 173 538     268 4
1288|                          41 179 550     274 2
1289| 8 19 34 16 2             42 181 574     286 4
1290|                          43 191 600     299 4
1291| 9 23 40 19 12            44 193 616     307 4
1292|                          45 197 642     320 10
1293| 10 29 46 22 2            46 199 660     329 10
1294|                          47 211 686     342 2
1295| 11 31 58 28 2            48 223 718     358 4
1296|                          49 227 742     370 2
1297| 12 37 66 32 24           50 229 762     380 4
1298|                          51 233 798     398 2
1299| 13 41 74 36 2            52 239 810     404 2
1300|                          53 241 834     416 2
1301| 14 43 90 44 48           54 251 858     428 4
1302| 
1303| 15 47 100 49 24
1304| 
1305| 16 53 106 52 240
1306| 
1307| 17 59 118 58 60
1308| 
1309| 18 61 132 65 12
1310| 
1311| 19 67 152 75 144
1312| 
1313| 20 71 174 86 52
1314| 
1315| 21 73 190 94 24
1316| 
1317| 22 79 200 99 144
1318| 
1319| 23 83 216 107 16
1320| 
1321| 24 89 234 116 16
1322| 
1323| 25 97 258 128 4
1324| 
1325| 26 101 264 131 40
1326| 
1327| 27 103 282 140 4
1328| 
1329|          Table 1: Computation results.
1330| 
```

## 5. Varredura de presenca no texto integral (montagem)

Motor: `RegExp` do Node v26.7.0, teste por linha, sem flag `i`. Denominador: as
1546 linhas do texto integral (sha256 acima; 1 arquivo, decodificado como UTF-8). A ultima
linha da tabela e o controle positivo: termo que sabidamente esta neste texto.

| regex | consulta | linhas com hit | numeros das linhas |
|---|---|--:|---|
| `(^\|[^0-9.])258([^0-9]\|$)` | 258 como numero isolado | 1 | 1323 |
| `(^\|[^0-9.])257([^0-9]\|$)` | 257 como numero isolado | 0 | - |
| `^\s*25\s+97(\s\|$)` | linha de tabela iniciada por 25 seguido de 97 | 1 | 1323 |
| `[hHj]\s*\(\s*(25\|P\s*25\|P25\|p25#\|p_?25)\s*\)` | h(25) / H(25) / j(P25) / j(p25#) | 0 | - |
| `(^\|[^0-9.])234([^0-9]\|$)` | 234 (h(24) da Tabela 1) | 1 | 1321 |
