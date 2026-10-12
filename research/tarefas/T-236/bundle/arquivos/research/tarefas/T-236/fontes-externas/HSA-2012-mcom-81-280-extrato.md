---
id: HSA-2012-mcom-81-280-extrato
tipo_documento: evidencia.fonte_primaria
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-10-11
atualizado_em: 2026-10-11
gerado_por: agente-cientifico
ator: cientifico-T236-s1
tarefa_id: T-236
fonte_url: https://web.archive.org/web/20250907155506id_/https://www.ams.org/journals/mcom/2012-81-280/S0025-5718-2012-02581-6/S0025-5718-2012-02581-6.pdf
fonte_referencia: "L. Hajdu e N. Saradha, Disproof of a conjecture of Jacobsthal, Math. Comp. 81 (2012), no. 280, 2461-2471, doi 10.1090/S0025-5718-2012-02581-6, publicado em 2012-03-26. VERSAO PUBLICADA (cabecalho Math. Comp. 81), lida via snapshot do Internet Archive (2025-09-07) do PDF do ams.org; o ams.org direto devolve HTTP 403"
obtido_em: 2026-10-11
fonte_sha256_pdf: 8f5a6321e8baf0accb42c31d01dd4472bedb97398889f7fa1ec3cfcb5aa291db
fonte_bytes_pdf: 190923
extracao: pdftotext -layout -enc UTF-8 (pdftotext 4.00, /mingw64/bin/pdftotext)
extracao_sha256_texto_integral: 5cd079a5bfbf0bbcd340b94340e925d4970c9ea06082fc8300abc98a732bafdc
extracao_bytes_texto_integral: 35317
extracao_linhas_texto_integral: 712
tipo_enunciado: afirmacao_precedencia
modo_sustentacao:
  - referencia_primaria
---
# HSA-2012-mcom-81-280-extrato — extrato congelado

**Este documento e FONTE, nao conclusao.** Gerado na etapa 0 de `T-236` pelo script
`research/tarefas/T-236/fontes-externas/extrato236.js` (copia mecanica de blocos de linhas do
texto extraido, numero da linha a esquerda; sem reflow; `<FF>` marca quebra de pagina).

## 1. Procedencia

| campo | valor |
|---|---|
| referencia | L. Hajdu e N. Saradha, Disproof of a conjecture of Jacobsthal, Math. Comp. 81 (2012), no. 280, 2461-2471, doi 10.1090/S0025-5718-2012-02581-6, publicado em 2012-03-26. VERSAO PUBLICADA (cabecalho Math. Comp. 81), lida via snapshot do Internet Archive (2025-09-07) do PDF do ams.org; o ams.org direto devolve HTTP 403 |
| URL baixada | `https://web.archive.org/web/20250907155506id_/https://www.ams.org/journals/mcom/2012-81-280/S0025-5718-2012-02581-6/S0025-5718-2012-02581-6.pdf` |
| download | 2026-10-11 (UTC 2026-10-12), `curl -sS -L -A "Mozilla/5.0"`, HTTP 200, application/pdf |
| sha256 do PDF | `8f5a6321e8baf0accb42c31d01dd4472bedb97398889f7fa1ec3cfcb5aa291db` (190923 bytes) |
| extracao | `pdftotext -layout -enc UTF-8 <pdf> <txt>` (pdftotext 4.00) |
| sha256 do texto integral | `5cd079a5bfbf0bbcd340b94340e925d4970c9ea06082fc8300abc98a732bafdc` (35317 bytes, 712 linhas) |
| licenca | licenca da editora/arquivo nao lida como concessao de redistribuicao; so blocos curtos citados |

## 2. Por que so blocos

PDF e texto integral ficam FORA do repositorio (scratchpad da sessao), com os sha256 acima: baixar a URL,
conferir o digest do PDF, extrair com o mesmo comando, conferir o digest do texto e reencontrar os
blocos pelos numeros de linha.

## 3. Profundidade de leitura

[LIDO — texto completo, 712 linhas do pdftotext, na montagem]; no bundle entram so os blocos da secao 4 e a
varredura da secao 5. Afirmacao de AUSENCIA so pode apoiar-se na secao 5 (motor, denominador e controle positivo).

## 4. Blocos, verbatim

### Linhas 1-14 — cabecalho da revista, titulo e resumo

```
  1| MATHEMATICS OF COMPUTATION
  2| Volume 81, Number 280, October 2012, Pages 2461–2471
  3| S 0025-5718(2012)02581-6
  4| Article electronically published on March 26, 2012
  5| 
  6|            DISPROOF OF A CONJECTURE OF JACOBSTHAL
  7| 
  8|                                              L. HAJDU AND N. SARADHA
  9| 
 10|              Abstract. For any integer n ≥ 1, let j(n) denote the Jacobsthal function, and
 11|              ω(n) the number of distinct prime divisors of n. In 1962 Jacobsthal conjectured
 12|              that for any integer r ≥ 1, the maximal value of j(n) when n varies over N
 13|              with ω(n) = r is attained when n is the product of the ﬁrst r primes. We show
 14|              that this is true for r ≤ 23 and fails at r = 24, thus disproving Jacobsthal’s
```

### Linhas 94-126 — introducao: Hagedorn [2], Teorema 1.2 (H(r) = h(r) para r <= 23; H(24) = 236 > h(24) = 234)

```
 94| 
 95|                h(r)   ≥  (eγ  +  o(1)) pr  log pr log log log  pr  .
 96|                                              (log log pr)2
 97| 
 98| Here γ denotes Euler’s constant. Recently, Hagedorn [2] has computed the exact
 99| values of h(r) for r < 50. In a letter to Erd˝os (see [1], p. 163, ll. 17-19) Jacobsthal
100| formulated the following.
101| 
102| Conjecture 1.1. H(r) = h(r) for all r ≥ 1.
103| 
104| He showed that the conjecture is true for r ≤ 10. In this paper, we show:
105| 
106| Theorem 1.2. We have
107| 
108|                          H(r) = h(r) for r ≤ 23
109| 
110| and the equal values are given in Table 1. Further,
111| 
112|                       236 = H(24) > h(24) = 234.
113| 
114|    Thus the conjecture of Jacobsthal is true up to r ≤ 23, but fails at r = 24. Thus
115| by Theorem 1.2 and the exact values of h(r) given in [2], we get the exact values of
116| H(r) for r ≤ 23. The function j(n) seems to behave rather irregularly. It is hard to
117| predict the larger of the two values j(p1 . . . pr) and j(p1 . . . pr−1pr+1) when pr and
118| pr+1 are “close”. So we feel that Jacobsthal’s conjecture should fail inﬁnitely often.
119| In the next result, we show some divisibility property of integers n with ω(n) = r
120| for which j(n) is maximal, i.e., j(n) = H(r) holds. We shall refer to such integers
121| n as r-maximal integers.
122| <FF>       DISPROOF OF A CONJECTURE OF JACOBSTHAL     2463
123| 
124| Theorem 1.3. Let r ≤ 24 and Sr be the set appearing in the r-th row of Table 1.
125| If n is an r-maximal integer, then
126| 
```

### Linhas 670-676 — referencia [2] Hagedorn

```
670|  [1] P. Erd˝os, On the integers relatively prime to n and a number-theoretic function considered
671|       by Jacobsthal, Math. Scand. 10 (1962), 163–170. MR0146125 (26:3651)
672| 
673|  [2] T. R. Hagedorn, Computation of Jacobsthal’s function h(n) for n < 50, Math. Comp. 78
674|       (2009), 1073–1087. MR2476571 (2009k:11146)
675| 
676|  [3] L. Hajdu, N. Saradha, On a problem of Pillai and its generalizations, Acta Arith. 144 (2010),
```

## 5. Varredura de presenca no texto integral (montagem)

Motor: `RegExp` do Node v26.7.0, teste por linha, sem flag `i`. Denominador: as
712 linhas do texto integral (sha256 acima; 1 arquivo, decodificado como UTF-8). A ultima linha da
tabela e o controle positivo: termo que sabidamente esta neste texto.

| regex | consulta | linhas com hit | numeros das linhas |
|---|---|--:|---|
| `(^\|[^0-9.])258([^0-9]\|$)` | 258 como numero isolado | 0 | - |
| `(^\|[^0-9.])257([^0-9]\|$)` | 257 como numero isolado | 0 | - |
| `[hHj]\s*\(\s*(25\|P\s*25\|P25\|p25#\|p_?25)\s*\)` | h(25) / H(25) / j(P25) / j(p25#) | 0 | - |
| `(^\|[^0-9.])234([^0-9]\|$)` | 234 (h(24)) | 1 | 112 |
