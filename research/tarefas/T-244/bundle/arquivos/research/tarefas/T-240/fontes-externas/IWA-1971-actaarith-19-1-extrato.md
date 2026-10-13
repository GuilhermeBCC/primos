---
id: IWA-1971-actaarith-19-1-extrato
tipo_documento: evidencia.fonte_primaria
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-10-12
atualizado_em: 2026-10-12
gerado_por: agente-cientifico
ator: cientifico-T240-s1
tarefa_id: T-240
fonte_url: https://web.archive.org/web/20250625083209id_/http://matwbn.icm.edu.pl/ksiazki/aa/aa19/aa1911.pdf
fonte_referencia: "H. Iwaniec, On the error term in the linear sieve, Acta Arithmetica 19 (1971), 1-30 (Received on 5. 1. 1970), doi 10.4064/aa-19-1-1-30. Copia do PDF da biblioteca digital do ICM (matwbn.icm.edu.pl) via snapshot do Internet Archive de 2025-06-25; digitalizacao sem camada de texto. O PDF da editora (impan.pl) devolve HTTP 403 com desafio de bot a curl e nao foi contornado"
obtido_em: 2026-10-12
fonte_sha256_pdf: 06040f87def68292d403b5f9562a2e116b6d0b3334974ec291368a0799e4a23e
fonte_bytes_pdf: 957400
extracao: nenhuma - pdftotext -layout -enc UTF-8 devolve 0 linhas (digitalizacao); leitura por imagem (pdftoppm -r 250, MiKTeX) e transcricao manual
tipo_enunciado: afirmacao_precedencia
modo_sustentacao:
  - referencia_primaria
---
# IWA-1971-actaarith-19-1-extrato - extrato congelado

**Este documento e FONTE, nao conclusao.** Diferente dos extratos de T-226 e T-236, aqui NAO ha copia mecanica de
texto: o PDF e uma digitalizacao sem camada de texto (`pdftotext` devolveu 0 linhas, em
`pdftotext -layout -enc UTF-8 aa.pdf aa.txt; wc -l aa.txt`). Tudo abaixo e **transcricao feita por quem leu a
imagem da pagina**, com as formulas em LaTeX/ASCII. A transcricao pode ter erro de leitura; o pino que permite
reconferir e o sha256 do PDF e o numero da pagina da revista.

## 1. Procedencia

| campo | valor |
|---|---|
| referencia | H. Iwaniec, *On the error term in the linear sieve*, Acta Arithmetica XIX (1971), pp. 1-30; "Received on 5. 1. 1970" (p. 30); doi 10.4064/aa-19-1-1-30 |
| URL baixada | `https://web.archive.org/web/20250625083209id_/http://matwbn.icm.edu.pl/ksiazki/aa/aa19/aa1911.pdf` |
| download | 2026-10-12 UTC, `curl -sS -L -A "Mozilla/5.0"`, HTTP 200, application/pdf (`tentativas.md`, linha 12) |
| sha256 do PDF | `06040f87def68292d403b5f9562a2e116b6d0b3334974ec291368a0799e4a23e` (957400 bytes, 16 paginas de PDF; cada uma traz duas paginas da revista) |
| conteudo do PDF | sumario do fasciculo (pagina de PDF 1, esquerda), o artigo (revista pp. 1-30) e a primeira pagina do artigo seguinte (Waterman) |
| licenca | copia da biblioteca digital da Academia Polonesa de Ciencias; nao lida como concessao de redistribuicao; so transcricao de enunciados curtos |

## 2. Profundidade de leitura

`[LIDO — imagens das paginas da revista 1-3 e 28-30]`: sumario, §1 com os Teoremas 1 (e Corolario), 2 e 3 enunciados,
a frase sobre Jacobsthal, a prova do Teorema 2 (p. 29), a prova do Teorema 3 (pp. 28-29), as referencias (p. 30).
As paginas 4-27 (§§2-4: principios gerais do crivo, Lemas, Teoremas 4 e 5) **nao foram lidas**. Isto nao afeta o
enunciado nem o fecho da prova do Teorema 2, que sao o objeto da tarefa, mas afeta qualquer afirmacao sobre a
VALIDADE do Corolario do Teorema 1 (de que o Teorema 2 depende): essa fica por conta do artigo, nao conferida.

## 3. O que o artigo diz, transcrito (revista, paginas indicadas)

**p. 1, §1.** "The aim of this paper is to improve certain results of Jurkat and Richert [4] concerning the linear sieve
and obtained by Selberg's method." (introduz o crivo; Teorema 1 e seu Corolario enunciados nas pp. 1-2, com
`A_k(M; y^{1/s})` e termos de erro com `loglog 3k / log y`; nao transcritos aqui).

**p. 2, texto que antecede o Teorema 2:**

- "It is a well known old problem to estimate for a given r the maximal length `C_0(r)` of the sequence of
  consecutive integers each divisible by one of the first r primes."
- "Jacobsthal (cf. [2]) has modified the problem considering the maximal length `C(r)` of a sequence of consecutive
  integers each divisible by one of r suitably chosen primes. He asked whether `C(r) = C_0(r)` and whether
  `C(r) << r^2`."
- "Corollary implies easily THEOREM 2. `C_0(r) << r^2 log^2 r`."
- "The results of [4] imply only `C_0(r) < r^2 exp(log r)^{13/14}`."

**p. 29, fecho da prova do Teorema 2:** (a prova toma `M = {n+1, ..., n+y}`, `k = 1`, `P_r` o r-esimo primo,
`s = 2 + c_1/log P_r`, `y = P_r^s = e^{c_1} P_r^2`) e conclui, para `r >= r_0`,
`A_1(M; P_r) > (y R(P_r)/s) ( 2 e^gamma log(1 + c_1/log P_r) - 3 c_1/log P_r ) > 0`, "thus `C_0(r) << r^2 log^2 r`
which completes the proof."

**Observacoes de leitura (nao sao citacao):**

1. O artigo trata de `C_0(r)`, a funcao para os **r primeiros primos**. Nao ha, nas paginas lidas, resultado para
   primos arbitrarios (`C(r)`); o artigo apenas **cita** a pergunta de Jacobsthal sobre `C(r) << r^2`.
2. O expoente do log no enunciado e na ultima linha da prova e **2** (`log^2 r`). O artigo nao escreve `r^2 log r`
   em nenhuma das paginas lidas.
3. A constante implicita de `<<` nao e dada (constante absoluta nao nomeada; `c_0, c_1, ...` sao "absolute constants").
4. Como `y = e^{c_1} P_r^2`, a passagem de "intervalo de comprimento `y`" a `r^2 log^2 r` usa `P_r` da ordem de
   `r log r`; a ultima linha da prova nao escreve esse passo. E leitura minha, nao texto do artigo.

## 4. Imagens conferidas

Paginas do PDF 1-2 (sumario, revista pp. 1-3) e 15-16 (revista pp. 28-31), renderizadas com
`pdftoppm -r 250` e lidas como imagem. Os trechos transcritos acima foram relidos em recortes ampliados
(revista p. 2 inferior, p. 29 superior).
