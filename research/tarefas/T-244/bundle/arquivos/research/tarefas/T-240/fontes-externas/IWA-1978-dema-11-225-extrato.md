---
id: IWA-1978-dema-11-225-extrato
tipo_documento: evidencia.fonte_primaria
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-10-12
atualizado_em: 2026-10-12
gerado_por: agente-cientifico
ator: cientifico-T240-s1
tarefa_id: T-240
fonte_url: https://web.archive.org/web/20241110235450id_/https://www.degruyter.com/document/doi/10.1515/dema-1978-0121/pdf?licenseType=open-access
fonte_referencia: "Henryk Iwaniec, On the problem of Jacobsthal, Demonstratio Mathematica 11 (1978), no. 1, 225-231, doi 10.1515/dema-1978-0121 (Received October 1st, 1977). Copia do PDF da editora (De Gruyter, licenca cc-by-nc-nd segundo o Unpaywall) via snapshot do Internet Archive de 2024-11-10. O endereco direto da editora devolve desafio de bot da AWS WAF a curl e nao foi contornado"
obtido_em: 2026-10-12
fonte_sha256_pdf: 1878afbe3470a4d7503e9dbc3b32b67b982257c3b037e702a8ea2a3c64c0a0d4
fonte_bytes_pdf: 396957
extracao: pdftotext -layout -enc UTF-8 (pdftotext 4.00, /mingw64/bin/pdftotext); camada OCR do proprio PDF
extracao_sha256_texto_integral: 0507d4b92cbb8dd775cade565c4c160ac6ea915ca6dc5e7e6c12fb25d989bce2
extracao_bytes_texto_integral: 9209
extracao_linhas_texto_integral: 290
tipo_enunciado: afirmacao_precedencia
modo_sustentacao:
  - referencia_primaria
---
# IWA-1978-dema-11-225-extrato - extrato congelado

**Este documento e FONTE, nao conclusao.** Os blocos da secao 4 sao copia mecanica de linhas do texto extraido, pelo
script `research/tarefas/T-240/fontes-externas/extrato240.js` (numero da linha a esquerda; sem reflow). O texto e a
camada OCR do PDF e **perde simbolos matematicos** (o sinal `<<` some; `r2` e `log2` sao `r^2` e `log^2` com o
sobrescrito achatado; o produto do Teorema vira ruido). A leitura das formulas foi feita na **imagem** das paginas
225, 226, 230 e 231 e vem na secao 5, separada dos blocos.

## 1. Procedencia

| campo | valor |
|---|---|
| referencia | Henryk Iwaniec, *On the problem of Jacobsthal*, Demonstratio Math. 11 (1978), no. 1, 225-231 (o Crossref grafa 225-232; o PDF numera 225 a 231); doi 10.1515/dema-1978-0121; "Dedicated to Professor Stefan Straszewicz"; "Received October 1st, 1977" |
| URL baixada | `https://web.archive.org/web/20241110235450id_/https://www.degruyter.com/document/doi/10.1515/dema-1978-0121/pdf?licenseType=open-access` |
| download | 2026-10-12 UTC, `curl -sS -L -A "Mozilla/5.0"`, HTTP 200, application/pdf (`tentativas.md`, linha 10) |
| sha256 do PDF | `1878afbe3470a4d7503e9dbc3b32b67b982257c3b037e702a8ea2a3c64c0a0d4` (396957 bytes, 8 paginas) |
| extracao | `pdftotext -layout -enc UTF-8 <pdf> <txt>` (pdftotext 4.00); 290 linhas pela convencao `wc -l` (numero de LF; o arquivo termina em quebra de pagina sem LF) |
| sha256 do texto integral | `0507d4b92cbb8dd775cade565c4c160ac6ea915ca6dc5e7e6c12fb25d989bce2` (9209 bytes) |
| licenca | cc-by-nc-nd (Unpaywall, `tentativas.md` linha 2); mesmo assim, so blocos curtos citados |

## 2. Por que so blocos

PDF e texto integral ficam FORA do repositorio (pasta temporaria do sistema), com os sha256 acima: baixar a URL,
conferir o digest do PDF, extrair com o mesmo comando, conferir o digest do texto e reencontrar os blocos pelos
numeros de linha (o script confere o digest e o numero de linhas antes de imprimir).

## 3. Profundidade de leitura

`[LIDO — texto completo, 290 linhas da camada OCR, 7 paginas de texto]`; as paginas 225, 226, 230 e 231 foram conferidas
tambem como **imagem** (as formulas do enunciado, do Corolario, de (7) e da nota "Added in the proofs" na pagina 230).
As paginas 227-229 (Lema 1, Lema 2, a mudanca de variaveis) foram lidas so pela camada OCR, que perde simbolos:
**nao sustentam afirmacao sobre a forma exata dos Lemas**, apenas sobre o que o texto em prosa diz deles.

## 4. Blocos, verbatim (camada OCR)

### dema.txt linhas 7-12 - IWA-1978: titulo e abertura
```
   7|                                  Henryk Iwaniec
   8|                ON THE PROBLEM OF JACOBSTHAL
   9| 
  10|        1. Introduction
  11|       Jacobsthal's problem i s to estimate f o r a given r the
  12| maximal length C(r) of a sequence of consecutive i n t e g e r s
```
### dema.txt linhas 31-39 - IWA-1978: cota por Jurkat-Richert e comentario sobre o expoente 2
```
  31| I t i s w e l l known due t o J u r k a t and R i c h e r t [4] t h a t the s i e -
  32| ving l i m i t of the l i n e a r sieve (being occured here) equals 2,
  33| eo i t e a s i l y follows
  34| 
  35|                                       C(r) < c(t)r2+£
  36| 
  37| f o r a l l e > 0 . Of course by the s i e v e method the exponent 2
  38| cannot be r e d u c e d , however some small improvements a r e s t i l l
  39| possible if the error term in the sieve problem is allowed.
```
### dema.txt linhas 44-58 - IWA-1978: C_0(r), resultado (1) de 1971, pergunta de Jacobsthal, objetivo
```
  44|       For a given r > 1 l e t C 0 ( r ) be the maximal length of
  45| the sequence of consecutive integers each d i v i s i b l e by one
  46| of the f i r s t r primes. Then the results of [4] imply
  47| 
  48|                 CQ(r)<g r 2 expflog r ) 1 3 / U
  49| 
  50| while in [ 3 ] i t i s proved
  51| 
  52| (1 )            C0(r) r2 log2 r.
  53| 
  54|                                                                     p
  55| 
  56| Jacobsthal asked whether C ( r ) = c 0 ( r ) an<^ whether C ( r ) r .
  57| 
  58|       The aim of this paper i s to prove (1) f o r C ( r ) . Modify-
```
### dema.txt linhas 64-75 - IWA-1978: Teorema e Corolario
```
  64|       T h e o r e m . There exists an absolute constant c > 0
  65| 
  66| such that f o r a r b i t r a r i l y chosen primes q 1 , . . . q p , r > 1 each
  67| 
  68| interval of the length
  69| 
  70|                                   2              q-j...qr.
  71| contains at least r integer numbers coprime to
  72| 
  73|       C o r o l l a r y . We have
  74| 
  75|                         C(r) r2 log2 r.
```
### dema.txt linhas 245-258 - IWA-1978: fecho da prova e nota 'Added in the proofs' (Vaughan)
```
 245| I f C i s a s u f f i c i e n t l y large absolute constant and
 246| 
 247|                                                 ,-1
 248|      y = C z 2 , X = p | (l - J ) y/log z
 249| 
 250|                                q|Q            o  p
 251| 
 252| then the r i g h t hand side of (7) i s > y/log z > r . This com-
 253| 
 254| pletes the proof of the theorem.
 255| 
 256|      Added in the proofs. Recently R.C. Vaughan [6J derived
 257| 
 258| from [3] the estimate C(r)          r2log4r.
```

## 5. Leitura da imagem das paginas (formulas), separada do verbatim

Esta secao e a transcricao de quem leu a imagem; o que a camada OCR perdeu ou deformou entra aqui.

- **Introducao (p. 225).** `C(r)` e o comprimento maximo de uma sequencia de inteiros consecutivos, cada um divisivel
  por um de `r` primos **arbitrariamente escolhidos**. A introducao diz que, pelo limite de crivagem 2 do crivo linear
  (Jurkat-Richert [4]), "it easily follows `C(r) < c(epsilon) r^{2+epsilon}` for all `epsilon > 0`", e que "by the sieve
  method the exponent 2 cannot be reduced, however some small improvements are still possible if the error term in the
  sieve problem is allowed".
- **p. 226.** `C_0(r)`: maximo para os **primeiros** `r` primos. De [4]: `C_0(r) << r^2 exp(log r)^{13/14}`; "while in [3] it is
  proved (1) `C_0(r) << r^2 log^2 r`" ([3] = Iwaniec 1971, Acta Arith. 19). "Jacobsthal asked whether `C(r) = C_0(r)` and
  whether `C(r) << r^2`." "The aim of this paper is to prove (1) for `C(r)`."
- **Teorema (p. 226).** "There exists an absolute constant `c > 0` such that for arbitrarily chosen primes
  `q_1, ..., q_r`, `r > 1` each interval of the length
  `c (1 - 1/q_1)^{-1} ... (1 - 1/q_r)^{-1} r^2 log r`
  contains at least `r^2` integer numbers coprime to `q_1 ... q_r`."
- **Corolario (p. 226).** "We have `C(r) << r^2 log^2 r`." (para primos arbitrarios).
- **Fecho da prova (p. 230).** "If `C` is a sufficiently large absolute constant and `y = C z^2`,
  `X = prod_{q|Q} (1 - 1/q)^{-1} y / log z` then the right hand side of (7) is `> y/log^2 z > r^2`" (a imagem mostra
  `y/log^2 z`; no bloco OCR a linha 252 perdeu o expoente). A prova usa `z = P_r` (o r-esimo primo) e a correspondencia
  `l(q_i) = p_i`; o termo de erro vem do Lema 2 (citado de [3]: "The proof is very complicated and utilizes some
  differential equations with shifted arguments").
- **Nota "Added in the proofs" (p. 230).** "Recently R.C. Vaughan [6] derived from [3] the estimate
  `C(r) << r^2 log^4 r`" ([6] = Vaughan, Proc. Edinburgh Math. Soc. 20 (1976-77), 329-331).

**Observacoes de leitura (nao sao citacao):**

1. A cota provada e **quadratica vezes log ao quadrado**; o artigo nao prova `C(r) << r^2`, e a introducao diz que o
   expoente 2 de `r` nao se reduz pelo crivo.
2. A forma "fina" do artigo e o Teorema: comprimento `c * prod (1 - 1/q_i)^{-1} * r^2 log r`. O Corolario `r^2 log^2 r`
   vem de limitar o produto por `<< log r`. Para os `r` primeiros primos, o produto e da ordem de `log r` (Mertens);
   isto e derivacao minha, nao esta escrita no artigo.
3. O artigo tambem registra, no texto, que `r^2 log^2 r` para os primeiros `r` primos (`C_0`) ja era o resultado de 1971
   (linha 52 do bloco): a contribuicao nova de 1978 e a extensao a primos arbitrarios.
4. A constante `c` e "absolute", sem valor numerico.
