---
id: IWA-terceiros-mcom-extrato
tipo_documento: evidencia.fonte_primaria
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-10-12
atualizado_em: 2026-10-12
gerado_por: agente-cientifico
ator: cientifico-T240-s1
tarefa_id: T-240
fonte_url: https://web.archive.org/web/20250907155506id_/https://www.ams.org/journals/mcom/2012-81-280/S0025-5718-2012-02581-6/S0025-5718-2012-02581-6.pdf
fonte_referencia: "Dois PDFs publicados da Math. Comp. ja obtidos por T-236 (mesmos sha256, conferidos): L. Hajdu e N. Saradha, Disproof of a conjecture of Jacobsthal, Math. Comp. 81 (2012), 2461-2471 (sha256 8f5a6321e8baf0accb42c31d01dd4472bedb97398889f7fa1ec3cfcb5aa291db), e F. Costello e P. Watts, An upper bound on Jacobsthal's function, Math. Comp. 84 (2015), 1389-1399 (sha256 fff6d0fb4d66d1f7a048650f86434f9a6bd32d3ff1e97cdd60ba0c677df3e7cf). Aqui so as linhas que atribuem uma cota a Iwaniec"
obtido_em: 2026-10-12
fonte_sha256_pdf: 8f5a6321e8baf0accb42c31d01dd4472bedb97398889f7fa1ec3cfcb5aa291db
fonte_bytes_pdf: 190923
extracao: pdftotext -layout -enc UTF-8 (pdftotext 4.00, /mingw64/bin/pdftotext)
extracao_sha256_texto_integral: 5cd079a5bfbf0bbcd340b94340e925d4970c9ea06082fc8300abc98a732bafdc
extracao_bytes_texto_integral: 35317
extracao_linhas_texto_integral: 711
tipo_enunciado: afirmacao_precedencia
modo_sustentacao:
  - referencia_primaria
---
# IWA-terceiros-mcom-extrato - o que dois artigos publicados atribuem a Iwaniec

**Este documento e FONTE, nao conclusao.** O front matter fixa o PDF de Hajdu-Saradha; o de Costello-Watts tem sha256
`fff6d0fb4d66d1f7a048650f86434f9a6bd32d3ff1e97cdd60ba0c677df3e7cf` (207923 bytes, texto integral sha256
`e070f9e7bcbce3282691ca13e1a45eb64560b22fcb21a96f9670323a52f9b676`, 28398 bytes, 715 linhas pela convencao `wc -l`).
Blocos gerados por `research/tarefas/T-240/fontes-externas/extrato240.js` (confere os digests antes de imprimir).

## 1. Profundidade de leitura

`[LIDO — extrato, linhas indicadas]` nos dois; os artigos inteiros foram lidos por T-236 so nos blocos de
`HSA-2012-mcom-81-280-extrato.md` e `COW-2015-mcom-84-293-extrato.md`. Esta tarefa leu **apenas** as linhas abaixo e a
varredura `grep -n -E "Iwaniec"` (GNU grep 3.0, sem `-i` nem `-F`) nos dois textos integrais: Hajdu-Saradha, linhas
89 e 682 (2 linhas de 711); Costello-Watts, linhas 34 e 686 (2 linhas de 715). Isto e presenca, nao ausencia: nao ha
afirmacao aqui sobre outras mencoes a Iwaniec com grafia diferente.

A imagem da p. 2462 de Hajdu-Saradha (renderizada com `pdftoppm -r 150 -f 2 -l 2`) mostra
`h(r) << r^2 log r` com o `<<` e o expoente do `r` como sobrescrito 2 e `log r` **sem** sobrescrito: o `r2 log r` do
texto extraido nao perdeu expoente do log.

## 2. Blocos, verbatim

### hs.txt linhas 89-91 - Hajdu-Saradha 2012: atribuicao a Iwaniec [5]
```
  89|    For h(r), upper and lower bounds are also known. Iwaniec [5] showed that
  90| 
  91|                                             h(r) r2 log r.
```
### hs.txt linhas 682-683 - Hajdu-Saradha 2012: referencia [5]
```
 682|  [5] H. Iwaniec, On the error term in the linear sieve, Acta. Arith. 19 (1971), 1–30. MR0296043
 683|       (45:5104)
```
### cw.txt linhas 34-38 - Costello-Watts 2015: atribuicao a Iwaniec [5]
```
  34| both hold for all positive k and some constant C. Iwaniec’s proof [5] that
  35| 
  36|                                          h(k) ≤ C (k log k)2
  37| 
  38| for an unknown constant C gives our closest approach to the ﬁrst of these conjec-
```
### cw.txt linhas 686-687 - Costello-Watts 2015: referencia [5]
```
 686|  [5] Henryk Iwaniec, On the problem of Jacobsthal, Demonstratio Math. 11 (1978), no. 1, 225–231.
 687|       MR499895 (80h:10053)
```

## 3. Leitura (nao e citacao)

| artigo | forma atribuida a Iwaniec | trabalho a que atribui |
|---|---|---|
| Hajdu-Saradha 2012, Math. Comp. 81, p. 2462 | `h(r) << r^2 log r` | [5] = Acta Arith. 19 (1971), 1-30 |
| Costello-Watts 2015, Math. Comp. 84 | `h(k) <= C (k log k)^2`, "for an unknown constant C" | [5] = Demonstratio Math. 11 (1978), 225-231 |
