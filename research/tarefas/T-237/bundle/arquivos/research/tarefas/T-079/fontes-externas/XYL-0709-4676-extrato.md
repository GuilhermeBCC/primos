---
id: XYL-0709-4676-extrato
tipo_documento: evidencia.fonte_primaria
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-20
atualizado_em: 2026-08-20
gerado_por: montador-contexto
ator: agente-2
tarefa_id: T-079
fonte_url: https://arxiv.org/pdf/0709.4676
fonte_versao: v1, submetido em 28/set/2007
fonte_sha256_pdf: 7116221a689c32756064db60edc03514249b32b3c054b467bbd4903dd1245495
fonte_bytes_pdf: 184671
fonte_paginas_pdf: 6 fisicas; paginacao interna do artigo vai a 15
obtido_em: 2026-08-20
extracao: pdftotext -raw -enc UTF-8
licenca_arxiv: assumed-1991-2003
tipo_enunciado: afirmacao_precedencia
modo_sustentacao:
  - referencia_primaria
---
# XYL-0709-4676 — extrato congelado de arXiv:0709.4676 (Xylouris, 2007)

**Este documento e FONTE, nao conclusao.** Ele existe porque `OP-265` mediu que, em
`T-059`, a unica fonte externa que sustentava a decisao de procedencia chegou ao executor
como prosa digitada a mao no `instrucoes.md`, fora das 42 linhas de sha256 e fora da tabela
de Exclusoes. Aqui a fonte tem hash e o hash entra no bundle.

## 1. Procedencia e cadeia de custodia

| campo | valor |
|---|---|
| artigo | Triantafyllos Xylouris, *Binomial Coefficients and the Distribution of the Primes* |
| identificador | arXiv:0709.4676 [math.NT], v1 |
| submetido em | 28 de setembro de 2007 |
| paginas declaradas pelo arXiv | 15 |
| paginas fisicas do PDF | 6 (o PDF diagrama mais de uma pagina do artigo por folha; os marcadores internos vao a 15) |
| URL baixada | `https://arxiv.org/pdf/0709.4676` |
| data e hora do download | 2026-08-20, por `curl` com `-A "Mozilla/5.0"`; HTTP 200 |
| bytes do PDF | 184.671 |
| sha256 do PDF | `7116221a689c32756064db60edc03514249b32b3c054b467bbd4903dd1245495` |
| extracao | `pdftotext -raw -enc UTF-8` (poppler, no PATH do MinGW-W64) |
| bytes do texto extraido | 26.649 |
| licenca declarada pelo arXiv | `assumed-1991-2003` |

Comandos, verbatim:

    curl -sS -A "Mozilla/5.0" -o xyl.pdf https://arxiv.org/pdf/0709.4676
    sha256sum xyl.pdf
    pdftotext -raw -enc UTF-8 xyl.pdf xyl.txt

## 2. Por que so trechos, e nao o texto integral

A licenca `assumed-1991-2003` e a licenca que o arXiv assume para submissoes antigas: ela
concede ao arXiv o direito perpetuo de distribuir o artigo, e **nao** concede a terceiros o
direito de redistribui-lo. Copiar as 26.649 caracteres do texto extraido para dentro deste
repositorio seria redistribuicao integral.

O que este arquivo congela e **citacao**: os quatro blocos que sustentam carga na decisao de
procedencia do item 7 de `C-093`. O PDF integral **nao** entra no repositorio e esta
declarado na tabela de Exclusoes do manifesto de montagem de `T-079`, com o motivo licenca e
com o sha256 acima — de modo que quem quiser auditar baixa a mesma URL, computa o mesmo
digest e reproduz os mesmos trechos pelos numeros de linha abaixo.

## 3. Os blocos, verbatim

Os blocos abaixo sao copia mecanica de `xyl.txt`, com o numero da linha da extracao a
esquerda. **Nao houve reescrita, reflow nem correcao de nada.** Os artefatos do
`pdftotext -raw` — formula quebrada em varias linhas, `Erd¨` seguido de `os` na linha
seguinte, ligadura `ﬃ` — sao do extrator e estao preservados de proposito: reflow e
reescrita, e reescrita nao e verbatim.

### 3.1 Titulo, autoria e resumo — linhas 1-29

```
   1| BINOMIAL COEFFICIENTS AND THE DISTRIBUTION OF THE PRIMES 1
   2| Binomial Coeﬃcients and the Distribution
   3| of the Primes
   4| By Triantafyllos Xylouris
   5| Student, University of Bonn/Hannover, September 2007, +49 - (0) 174 -
   6| 93 74 007
   7| E-mail address: xtriant@yahoo.com
   8| Abstract
   9| Let ω(l) =
  10| p|l
  11| 1 and m, n ∈ N, n ≥ m. We calculate a formula
  12| {p ∈ P; p| l
  13| k
  14| } = P∩
  15| i
  16| (a(i), b(i)] from which we get an identity ω( nk
  17| mk
  18| ) =
  19| i
  20| (π( k
  21| b(i)
  22| ) − π( k
  23| a(i)
  24| )) + O(
  25| √
  26| k). Erd¨
  27| os [Erd79] mentioned that ω( nk
  28| mk
  29| ) =
```

### 3.2 O enunciado (9), a procedencia da demonstracao, a observacao sobre `2 log 2` e o Teorema 2 — linhas 436-478

```
 436| os mentioned in [Erd79] that
 437| (9) ω
 438| n
 439| k
 440| = (1 + o(1))
 441| log n
 442| k
 443| log n
 444| for k > n1−o(1).
 445| A proof for this fact can be easily obtained if one looks at Erd¨
 446| os’ proof for a
 447| weaker statement given in [Erd73, p. 53]. Since Erd¨
 448| os didn’t explicitly write
 449| down a proof for (9), we do it (we formulate the Theorem just for the case in
 450| which we are interested).
 451| Before we proceed with the proof, note the interesting fact that it is com-
 452| paratively diﬃcult to show that ω((2n)!) = 2n
 453| log 2n
 454| + o( n
 455| log n
 456| ) (Prime Number
 457| Theorem), but much easier to show e.g. ω((2n)!
 458| n!n!
 459| ) = 2 log 2 n
 460| log n
 461| + o( n
 462| log n
 463| ) (The-
 464| orem 2).
 465| Theorem 2 (Erd¨
 466| os, [Erd79]) Let m, n ∈ N, n ≥ m. We have:
 467| (10) ω
 468| nk
 469| mk
 470| = log
 471| nn
 472| mm(n − m)n−m
 473| k
 474| log k
 475| + o
 476| k
 477| log k
 478| for k −→ ∞.
```

### 3.3 Os valores numericos que o proprio artigo tabela — linhas 657-673

```
 657| Examples Some concrete values which one yields from Theorem 2 are
 658| (note that lim ω k
 659| 2
 660| 5
 661| k
 662| / k
 663| log k
 664| = lim ω 5k
 665| 2k
 666| / 5k
 667| log k
 668| )
 669| ω k
 670| k/2
 671| / k
 672| log k
 673| → 0.69 . . . ; ω k
```

### 3.4 As duas referencias de Erdos, na secao de referencias — linhas 1580-1589

```
1580| [Erd73] Erd¨
1581| os P., ¨
1582| Uber die Anzahl der Primfaktoren von n
1583| k
1584| , Arch. Math. 24,
1585| 1973, pp. 53-54
1586| [Erd79] Erd¨
1587| os P., Some unconventional problems in number theory, Acta Math.
1588| Acad. Sc. Hung., t. 33, 1979, p. 71-80 (the theorem referred to in the text is on page
1589| 77 bottom)
```

## 4. O que este extrato estabelece, e o que ele nao estabelece

**Estabelece**, por leitura direta dos blocos da secao 3:

- que existe documento publico datado de 28/set/2007 que **enuncia** a assintotica
  (bloco 3.2, linhas 465-478, "Theorem 2") e que **escreve a demonstracao** dela
  (linhas 447-450, "Since Erd¨/os didn't explicitly write down a proof for (9), we do it");
- que o caso `m = 1, n = 2` do Teorema 2 e nomeado pelo proprio artigo, com a constante
  `2 log 2` escrita por extenso (linhas 457-464);
- que a funcao do enunciado e `omega`, primos **distintos** — o resumo a define na
  linha 9, `Let ω(l) = Σ_{p|l} 1`;
- que o artigo atribui o Teorema 2 a Erdos, citando `[Erd79]` (linha 465-466), e que
  `[Erd79]` e `[Erd73]` sao os dois itens transcritos no bloco 3.4.

**Nao estabelece**, e nenhuma leitura deste arquivo pode suprir:

- que a atribuicao a Erdos seja verificavel na fonte primaria. Os dois artigos de Erdos
  **nao foram lidos** — nem por este extrato, nem por `T-059`. O que existe e a citacao
  de terceiro nomeada que o bloco 3.4 congela. `T-080` foi criada exatamente para isso;
- que `Theorem 2` alcance `Omega` (primos com multiplicidade), que e a grandeza do item 7
  de `C-093`. O enunciado congelado e sobre `omega`. A ponte entre as duas funcoes e
  trabalho de `T-059`, secao 3, e nao deste arquivo;
- que o artigo tenha sido publicado em periodico revisado por pares. E preprint arXiv v1;
  nenhuma verificacao de publicacao posterior foi feita.
