---
id: COW-2015-mcom-84-293-extrato
tipo_documento: evidencia.fonte_primaria
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-10-11
atualizado_em: 2026-10-11
gerado_por: agente-cientifico
ator: cientifico-T236-s1
tarefa_id: T-236
fonte_url: https://web.archive.org/web/20250915073233id_/https://www.ams.org/journals/mcom/2015-84-293/S0025-5718-2014-02896-2/S0025-5718-2014-02896-2.pdf
fonte_referencia: "Fintan Costello e Paul Watts, An upper bound on Jacobsthal's function, Math. Comp. 84 (2015), no. 293, 1389-1399, doi 10.1090/S0025-5718-2014-02896-2, publicado em 2014-11-06. VERSAO PUBLICADA (cabecalho Math. Comp. 84), lida via snapshot do Internet Archive (2025-09-15) do PDF do ams.org; o ams.org direto devolve HTTP 403"
obtido_em: 2026-10-11
fonte_sha256_pdf: fff6d0fb4d66d1f7a048650f86434f9a6bd32d3ff1e97cdd60ba0c677df3e7cf
fonte_bytes_pdf: 207923
extracao: pdftotext -layout -enc UTF-8 (pdftotext 4.00, /mingw64/bin/pdftotext)
extracao_sha256_texto_integral: e070f9e7bcbce3282691ca13e1a45eb64560b22fcb21a96f9670323a52f9b676
extracao_bytes_texto_integral: 28398
extracao_linhas_texto_integral: 716
tipo_enunciado: afirmacao_precedencia
modo_sustentacao:
  - referencia_primaria
---
# COW-2015-mcom-84-293-extrato — extrato congelado

**Este documento e FONTE, nao conclusao.** Gerado na etapa 0 de `T-236` pelo script
`research/tarefas/T-236/fontes-externas/extrato236.js` (copia mecanica de blocos de linhas do
texto extraido, numero da linha a esquerda; sem reflow; `<FF>` marca quebra de pagina).

## 1. Procedencia

| campo | valor |
|---|---|
| referencia | Fintan Costello e Paul Watts, An upper bound on Jacobsthal's function, Math. Comp. 84 (2015), no. 293, 1389-1399, doi 10.1090/S0025-5718-2014-02896-2, publicado em 2014-11-06. VERSAO PUBLICADA (cabecalho Math. Comp. 84), lida via snapshot do Internet Archive (2025-09-15) do PDF do ams.org; o ams.org direto devolve HTTP 403 |
| URL baixada | `https://web.archive.org/web/20250915073233id_/https://www.ams.org/journals/mcom/2015-84-293/S0025-5718-2014-02896-2/S0025-5718-2014-02896-2.pdf` |
| download | 2026-10-11 (UTC 2026-10-12), `curl -sS -L -A "Mozilla/5.0"`, HTTP 200, application/pdf |
| sha256 do PDF | `fff6d0fb4d66d1f7a048650f86434f9a6bd32d3ff1e97cdd60ba0c677df3e7cf` (207923 bytes) |
| extracao | `pdftotext -layout -enc UTF-8 <pdf> <txt>` (pdftotext 4.00) |
| sha256 do texto integral | `e070f9e7bcbce3282691ca13e1a45eb64560b22fcb21a96f9670323a52f9b676` (28398 bytes, 716 linhas) |
| licenca | licenca da editora/arquivo nao lida como concessao de redistribuicao; so blocos curtos citados |

## 2. Por que so blocos

PDF e texto integral ficam FORA do repositorio (scratchpad da sessao), com os sha256 acima: baixar a URL,
conferir o digest do PDF, extrair com o mesmo comando, conferir o digest do texto e reencontrar os
blocos pelos numeros de linha.

## 3. Profundidade de leitura

[LIDO — texto completo, 716 linhas do pdftotext, na montagem]; no bundle entram so os blocos da secao 4 e a
varredura da secao 5. Afirmacao de AUSENCIA so pode apoiar-se na secao 5 (motor, denominador e controle positivo).

## 4. Blocos, verbatim

### Linhas 1-14 — cabecalho da revista, titulo e resumo

```
  1| MATHEMATICS OF COMPUTATION
  2| Volume 84, Number 293, May 2015, Pages 1389–1399
  3| S 0025-5718(2014)02896-2
  4| Article electronically published on November 6, 2014
  5| 
  6|          AN UPPER BOUND ON JACOBSTHAL’S FUNCTION
  7| 
  8|                                      FINTAN COSTELLO AND PAUL WATTS
  9| 
 10|              Abstract. The function h(k) represents the smallest number m such that
 11|              every sequence of m consecutive integers contains an integer coprime to the
 12|              ﬁrst k primes. We give a new computational method for calculating strong
 13|              upper bounds on h(k).
 14| 
```

### Linhas 40-55 — uso dos valores de Hagedorn (h(49) = 742)

```
 40| explicit values of h(k) calculated by Hagedorn.
 41| 
 42|    The best known explicit upper bounds on h(k), of
 43| 
 44|                                          h(k) ≤ 2k,
 45| 
 46|                                          h(k) ≤ 2k2+2e log k,
 47| 
 48| are due to Kanold [6] and Stevens [10] respectively (with the second bound being
 49| stronger for k ≥ 260). These bounds are quite weak: while from Hagedorn’s cal-
 50| culations we have h(49) = 742, these bounds give h(49) < 1015 and h(49) < 1040
 51| respectively. We thus know relatively little about the explicit behaviour of h(k) for
 52| k greater than 49.
 53| 
 54|     Received by the editor May 24, 2012 and, in revised form, September 16, 2013 and September
 55| 26, 2013.
```

### Linhas 550-557 — valores explicitos de h(k), k <= 49, vindos de Hagedorn [2]

```
550| 28: end function
551| 
552|    From Hagedorn [2] we have explicit values of h(k) for k ≤ 49, and we also have
553| the general result that 2pk−1 ≤ h(k) for all k. Since πmin(m, k) = 0 if m < h(k) we
554| use both the explicit values and the general result as further stopping conditions
555| for the recursion (Lines 6 and 7). Hagedorn’s explicit values for h(k) for k ≤ 49 are
556| used only if the variable UseKnown is set to true.
557| 
```

### Linhas 674-680 — referencia [2] Hagedorn

```
674|       by Jacobsthal, Math. Scand. 10 (1962), 163–170. MR0146125 (26 #3651)
675| 
676|  [2] Thomas R. Hagedorn, Computation of Jacobsthal’s function h(n) for n < 50, Math.
677|       Comp. 78 (2009), no. 266, 1073–1087, DOI 10.1090/S0025-5718-08-02166-2. MR2476571
678|       (2009k:11146)
679| 
680|  [3] Lajos Hajdu and Natarajan Saradha, On a problem of Pillai and its generalizations, Acta
```

## 5. Varredura de presenca no texto integral (montagem)

Motor: `RegExp` do Node v26.7.0, teste por linha, sem flag `i`. Denominador: as
716 linhas do texto integral (sha256 acima; 1 arquivo, decodificado como UTF-8). A ultima linha da
tabela e o controle positivo: termo que sabidamente esta neste texto.

| regex | consulta | linhas com hit | numeros das linhas |
|---|---|--:|---|
| `(^\|[^0-9.])258([^0-9]\|$)` | 258 como numero isolado | 0 | - |
| `(^\|[^0-9.])257([^0-9]\|$)` | 257 como numero isolado | 0 | - |
| `[hHj]\s*\(\s*(25\|P\s*25\|P25\|p25#\|p_?25)\s*\)` | h(25) / H(25) / j(P25) / j(p25#) | 0 | - |
| `(^\|[^0-9.])742([^0-9]\|$)` | 742 (h(49)) | 2 | 50, 633 |
