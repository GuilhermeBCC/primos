---
id: HAG-2009-mcom-78-266-extrato
tipo_documento: evidencia.fonte_primaria
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-10-11
atualizado_em: 2026-10-11
gerado_por: agente-cientifico
ator: cientifico-T236-s1
tarefa_id: T-236
fonte_url: https://web.archive.org/web/20260612023851id_/https://hagedorn.pages.tcnj.edu/files/2022/08/Jacobsthal.pdf
fonte_referencia: "Thomas R. Hagedorn, Computation of Jacobsthal's function h(n) for n < 50, Math. Comp. 78 (2009), no. 266, 1073-1087, doi 10.1090/S0025-5718-08-02166-2, publicado em 2008-11-20. Copia do PDF da pagina do autor (hagedorn.pages.tcnj.edu) via snapshot do Internet Archive de 2026-06-12; cabecalho do PDF e o da Math. Comp. (volume 78, numero 266). O original no ams.org e na pagina do autor devolve HTTP 403 (desafio Cloudflare) a curl"
obtido_em: 2026-10-11
fonte_sha256_pdf: b6b4b4681da2f6654de7e3dff9ab4ba3f0f91842af6db5c30f1499cc440688c0
fonte_bytes_pdf: 265025
extracao: pdftotext -layout -enc UTF-8 (pdftotext 4.00, /mingw64/bin/pdftotext)
extracao_sha256_texto_integral: f35be09cebf7342bd90f4bc5b24cb84cc1bda52a4785521e90f99e312b26c0a3
extracao_bytes_texto_integral: 47822
extracao_linhas_texto_integral: 1044
tipo_enunciado: afirmacao_precedencia
modo_sustentacao:
  - referencia_primaria
---
# HAG-2009-mcom-78-266-extrato — extrato congelado

**Este documento e FONTE, nao conclusao.** Gerado na etapa 0 de `T-236` pelo script
`research/tarefas/T-236/fontes-externas/extrato236.js` (copia mecanica de blocos de linhas do
texto extraido, numero da linha a esquerda; sem reflow; `<FF>` marca quebra de pagina).

## 1. Procedencia

| campo | valor |
|---|---|
| referencia | Thomas R. Hagedorn, Computation of Jacobsthal's function h(n) for n < 50, Math. Comp. 78 (2009), no. 266, 1073-1087, doi 10.1090/S0025-5718-08-02166-2, publicado em 2008-11-20. Copia do PDF da pagina do autor (hagedorn.pages.tcnj.edu) via snapshot do Internet Archive de 2026-06-12; cabecalho do PDF e o da Math. Comp. (volume 78, numero 266). O original no ams.org e na pagina do autor devolve HTTP 403 (desafio Cloudflare) a curl |
| URL baixada | `https://web.archive.org/web/20260612023851id_/https://hagedorn.pages.tcnj.edu/files/2022/08/Jacobsthal.pdf` |
| download | 2026-10-11 (UTC 2026-10-12), `curl -sS -L -A "Mozilla/5.0"`, HTTP 200, application/pdf |
| sha256 do PDF | `b6b4b4681da2f6654de7e3dff9ab4ba3f0f91842af6db5c30f1499cc440688c0` (265025 bytes) |
| extracao | `pdftotext -layout -enc UTF-8 <pdf> <txt>` (pdftotext 4.00) |
| sha256 do texto integral | `f35be09cebf7342bd90f4bc5b24cb84cc1bda52a4785521e90f99e312b26c0a3` (47822 bytes, 1044 linhas) |
| licenca | licenca da editora/arquivo nao lida como concessao de redistribuicao; so blocos curtos citados |

## 2. Por que so blocos

PDF e texto integral ficam FORA do repositorio (scratchpad da sessao), com os sha256 acima: baixar a URL,
conferir o digest do PDF, extrair com o mesmo comando, conferir o digest do texto e reencontrar os
blocos pelos numeros de linha.

## 3. Profundidade de leitura

[LIDO — texto completo, 1044 linhas do pdftotext, na montagem]; no bundle entram so os blocos da secao 4 e a
varredura da secao 5. Afirmacao de AUSENCIA so pode apoiar-se na secao 5 (motor, denominador e controle positivo).

## 4. Blocos, verbatim

### Linhas 1-12 — cabecalho da revista, titulo e resumo

```
   1| MATHEMATICS OF COMPUTATION
   2| Volume 78, Number 266, April 2009, Pages 1073–1087
   3| S 0025-5718(08)02166-2
   4| Article electronically published on November 20, 2008
   5| 
   6|          COMPUTATION OF JACOBSTHAL’S FUNCTION h(n)
   7|                                              FOR n < 50.
   8| 
   9|                                                 THOMAS R. HAGEDORN
  10| 
  11|              Abstract. Let j(n) denote the smallest positive integer m such that every
  12|              sequence of m consecutive integers contains an integer prime to n. Let Pn be
```

### Linhas 66-90 — Tabela 1: h(n) para n <= 49 e texto que a segue (25 <= k <= 49 calculados neste artigo)

```
  66| 
  67| License or copyright restrictions may apply to redistribution; see https://www.ams.org/journal-terms-of-use
  68| <FF>1074            THOMAS R. HAGEDORN
  69| 
  70|                 Table 1. Values of h(n) for n ≤ 49
  71| 
  72|         n h(n)   n h(n)   n h(n)           n h(n)                                                             n h(n)
  73|         12      11 58    21 190           31 354                                                             41 550
  74|         24      12 66    22 200           32 378                                                             42 574
  75|         36      13 74    23 216           33 388                                                             43 600
  76|         4 10    14 90    24 234           34 414                                                             44 616
  77|         5 14    15 100   25 258           35 432                                                             45 642
  78|         6 22    16 106   26 264           36 450                                                             46 660
  79|         7 26    17 118   27 282           37 476                                                             47 686
  80|         8 34    18 132   28 300           38 492                                                             48 718
  81|         9 40    19 152   29 312           39 510                                                             49 742
  82|        10 46    20 174   30 330           40 538
  83| 
  84| unshaded entries in Table 1. In this paper, we present an algorithm that enabled
  85| us to calculate h(n) for 25 ≤ k ≤ 49. These values appear as the shaded entries in
  86| Table 1. In Figure 1, we graph the exact values for h(n) versus A(n) (see (1.4)),
  87| the main term of the best known asymptotic lower bound for h(n). In Figure 2, we
  88| graph the ratio h(n)/A(n).
  89| 
  90|    In Section 1, we review the upper and lower bounds that have been established
```

### Linhas 795-803 — dados de Tabela 3/4: linha h(n+1) para n = 19..33

```
 795|    sequence of h(n + 1) − 1 integers that are each divisible by one of the ﬁrst n + 1
 796| 
 797|    primes.
 798| 
 799|    n 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33
 800| 
 801|    h(n + 1) 174 190 200 216 234 258 264 282 300 312 330 354 378 388 414
 802| 
 803|    w(n) 86 94 99 107 116 128 131 140 149 155 164 176 188 193 206
```

### Linhas 985-1000 — inicio das referencias

```
 985| work on h(n), to M. Pulimood and her students for their work in grid computing
 986| that enabled the calculation of the larger values of h(n), and to M. Kobayashi and
 987| the referee for their helpful comments and careful reading of this manuscript. The
 988| author also wishes to thank The College of New Jersey for a SOSA award that
 989| supported this work.
 990| 
 991|                                              References
 992| 
 993|  [1] H. Cram´er, On the order of magnitude of the diﬀerence between consecutive prime numbers,
 994|       Acta. Arith. 2, 396–403, (1936).
 995| 
 996|  [2] P. Erd¨os, On the integers relatively prime to n and on a number theoretic function considered
 997|       by Jacobsthal, Math. Scand., 10, 163–170, (1962). MR0146125 (26:3651)
 998| 
 999|  [3] D. Gordon, G. Rodemich, Dense Admissible Sets, In: Algorithmic Number Theory, Lecture
1000|       Notes in Computer Science 1423, Springer-Verlag, Berlin, 1998. MR1726073 (2000k:11104)
```

## 5. Varredura de presenca no texto integral (montagem)

Motor: `RegExp` do Node v26.7.0, teste por linha, sem flag `i`. Denominador: as
1044 linhas do texto integral (sha256 acima; 1 arquivo, decodificado como UTF-8). A ultima linha da
tabela e o controle positivo: termo que sabidamente esta neste texto.

| regex | consulta | linhas com hit | numeros das linhas |
|---|---|--:|---|
| `(^\|[^0-9.])258([^0-9]\|$)` | 258 como numero isolado | 2 | 77, 801 |
| `(^\|[^0-9.])257([^0-9]\|$)` | 257 como numero isolado | 0 | - |
| `[hHj]\s*\(\s*(25\|P\s*25\|P25\|p25#\|p_?25)\s*\)` | h(25) / H(25) / j(P25) / j(p25#) | 0 | - |
| `(^\|\s)25\s+258(\s\|$)` | linha de Tabela 1 com 25 seguido de 258 | 1 | 77 |
| `(^\|[^0-9.])742([^0-9]\|$)` | 742 (h(49)) | 2 | 81, 877 |
