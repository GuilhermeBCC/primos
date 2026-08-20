---
id: ERD-1979-23-acta-hungar-33-extrato
tipo_documento: evidencia.fonte_primaria
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-20
atualizado_em: 2026-08-20
gerado_por: montador-contexto
ator: agente-3
tarefa_id: T-080
fonte_url: https://users.renyi.hu/~p_erdos/1979-23.pdf
fonte_referencia: P. Erdos, Some unconventional problems in number theory, Acta Math. Acad. Sci. Hungar. 33 (1979) no. 1-2, 71-80
fonte_sha256_pdf: a4703a104adcbbde0ed605c9ff81379adee8b7ceda3714ea455b5b68ae720dfd
fonte_bytes_pdf: 1486185
fonte_paginas_pdf: 10
obtido_em: 2026-08-20
extracao: pdftotext -layout -enc UTF-8
extracao_sha256_texto_integral: 02efc31dfddc00165d01d1e87026f8acf77860397277749fe21152008a28810f
extracao_bytes_texto_integral: 30117
tipo_enunciado: afirmacao_precedencia
modo_sustentacao:
  - referencia_primaria
---
# ERD-1979-23 — extrato congelado de Erdos, Acta Math. Acad. Sci. Hungar. 33 (1979), 71-80

**Este documento e FONTE, nao conclusao.** O montador obteve o PDF, extraiu o texto e
transcreveu. Ele **nao** decidiu se a atribuicao do Teorema 2 de Xylouris a este artigo se
sustenta — isso e o objeto de `T-080` e e do executor.

Ele existe porque `OP-265` mediu que, em `T-059`, a fonte externa que sustentava a decisao de
precedencia chegou ao executor como prosa digitada a mao no `instrucoes.md`, fora das linhas de
sha256 e fora das Exclusoes. Aqui a fonte tem hash, e o hash entra no bundle.

## 1. Procedencia e cadeia de custodia

| campo | valor |
|---|---|
| artigo | P. Erdos, *Some unconventional problems in number theory* |
| periodico | Acta Mathematica Academiae Scientiarum Hungaricae, Tomus 33 (1-2), (1979), pp. 71-80 |
| dedicatoria impressa | "Dedicated to the 80th birthday of my friend George Alexits" |
| recebido em (impresso na p. 80) | April 6, 1978 |
| repositorio | The Erdos Project, Alfred Renyi Institute of Mathematics, `https://users.renyi.hu/~p_erdos/Erdos.html` |
| entrada do indice | `1979-23` |
| URL do PDF | `https://users.renyi.hu/~p_erdos/1979-23.pdf` |
| obtido em | 2026-08-20, por `curl -sS -m 90 -A "Mozilla/5.0"`; HTTP **200**, `content_type: application/pdf` |
| bytes do PDF | 1.486.185 |
| paginas fisicas do PDF | 10 (= pp. 71-80; pagina impressa `70+i` na folha `i`) |
| sha256 do PDF | `a4703a104adcbbde0ed605c9ff81379adee8b7ceda3714ea455b5b68ae720dfd` |
| extracao | `pdftotext -layout -enc UTF-8` (poppler, no PATH do MinGW-W64) |
| bytes do texto integral extraido | 30.117 |
| sha256 do texto integral extraido | `02efc31dfddc00165d01d1e87026f8acf77860397277749fe21152008a28810f` |

Comando exato de reproducao, rodado em 2026-08-20:

    curl -sS -m 90 -A "Mozilla/5.0" "https://users.renyi.hu/~p_erdos/1979-23.pdf" -o 1979-23.pdf
    pdftotext -layout -enc UTF-8 1979-23.pdf 1979-23.txt

O PDF binario esta congelado ao lado deste arquivo, em
`research/tarefas/T-080/fontes-externas/ERD-1979-23-acta-hungar-33.pdf`. Ele **nao** entra no
bundle: `montar-contexto.js` so aceita fonte textual UTF-8 (`textFile`, `INVALID_TEXT`). O que
entra no bundle e este extrato.

## 2. Limite da extracao, medido e nao contornado

O PDF e **digitalizacao com camada de OCR**, nao texto nativo. A camada existe (o
`pdftotext` devolve 30.117 B, nao zero), mas a matematica sai corrompida: fracoes empilhadas,
binomiais e indices se perdem no layout, `ν` sai como `v` ou `V`, `Erdos` sai `ERDS`.
**A prosa e legivel; as formulas nao sao confiaveis carater a carater.**

Consequencia para quem for usar: toda formula abaixo tem de ser lida como *reconstrucao a
partir de OCR*, e a leitura conservadora vale. Se a decisao de `T-080` depender de um simbolo
que o OCR pode ter trocado, isso e limite desta montagem e volta para mim, nao para o executor.

Uma primeira extracao sem `-enc UTF-8` produziu bytes latin-1 invalidos em UTF-8 (`0xb7`,
`0xc1`), que `montar-contexto.js` recusaria com `INVALID_TEXT` — a mesma classe de `OP-098`.
A flag e obrigatoria e esta no comando acima.

## 3. Verbatim — pagina 77 integral (folha 7 do PDF)

Esta e a pagina que `T-059` congelou como alvo: Xylouris cita "the theorem referred to in the
text is on page 77 bottom". Transcricao integral e sem edicao da saida de
`pdftotext -layout -enc UTF-8 -f 7 -l 7`:

```
        SOME UNCONVENTIONAL PROBLEMS IN NUMBER THEORY                                         77

Baker's results will yield a crude estimate for A(n) . Denote by B(n, k) the smallest

integer for which

                                        11        a  >  nn"  .

                                                p

                         p' 1 Kk), p S B(n, k)

Estimate B(n, k) as well as possible .

     I investigated if there is a prime p > k so that p2 ( . Ordinarily, this does not
                                                                      n)

happen. A simple averaging process shows that, for every s > 0, there is a k o(s)

so that when k > k o(e) the density of integers n for which p2 (k) for some p > k
is less than e . Also, for every k, there are infinitely many n for which (k) is square-

free, but the density of these n tends to 0 as k -), oo . The questions connected with

p2 nk l , p > k, lead to the following problem which is of independent interest. Is it
true that for every n > n o there is a prime p for which

(8)                n=up2 +v, u>_ 1, 0<=v<p?

It easily follows from the sieve of Eratosthenes that (8) is satisfied for almost all n,

but it seems likely that (8) has no solution for infinitely many n . More generally, for

                                                                                              a
every p <_ n, write n = up' + v with 0 <_ v < p2 and define en = min . Almost

                                                                                                                                                     PS In p

certainly lim sup sn = oo (but En -> 0 as n -• oo for almost all n) . Probably en < nE

                        n -w

for n > n0 (e) and every e > 0 .

                                                                                                                                    n

     In a previous paper, I studied the number of prime factors of ( ) . Trivially,

(9)                   v                 > log   (k) I   log n .

                         l(k)l

It is easy to see that if k > nl-a(1) , then (9) becomes an asymptotic equality and we
have

                   (k) ((kn)j _                      logn           (k > ni- ° (1))
     v             (1 + 0(1)) log

                                                ~

I conjecture that, for "large" k,

                                   =    (I  +  o(l))k Y,            1

                   v  ((n))                                  k<p<n  p

I obtained this conjecture by a simple averaging process . I cannot even prove it if
k > n`, but perhaps it is true for every k >_ (log n)" .

                                   Acta Mathematics Academiae &ientiarum Hungaricae 33, 1979
```

## 4. Verbatim — pagina 80 integral (folha 10), com a secao References

A secao de referencias deste artigo e **prosa, nao lista numerada**, e e curta. Transcricao
integral da saida de `pdftotext -layout -enc UTF-8 -f 10 -l 10`:

```
80            P . ERDŐS : SOME UNCONVENTIONAL PROBLEMS IN NUMBER THEORY

Hence, for k > ko(a), the density -of integers t for which (11) holds for some i > k

is less than

                                   C         e

                                   y_ 3/2    2

                                   i>k I

Thus the density of integers t for which tA k is not a barrier for d o is less than a . This

proves Theorem 1 .

     With a little more trouble, I can prove that the density of integers n for which n

is a barrier for Qn) exists . More generally let ai be the density of integers n for which

max (m + do(m)) = n + i. Then ai exists for every i and E ai = 1 . To end the paper,
m<n                                                             i_ o

I state a somewhat special problem . Denote by Si the set of integers m for which the

number of solutions of n + do (n) = m is i. I believe that it can be proved that the

set Si has a density fli >_ 0 and          1 . (1 have not carried out the details and

                                                     i>o

perhaps it is more difficult than I think it is) . I am not sure that /3i > 0 always holds,

but fl, > 0 seems to hold . I certainly cannot settle the analogous questions for

n + v(n), n + d(n), n + 0(n), or n + 6(n) .

                                               References

       For a collection of some older problems of this and related type, see P . Erdős, "Some recent
advances and current problems in number theory", Lectures in modern mathematics (ed . Saaty),
vol . 3 (Wiley, New York, 1965), 196-244 . This contains an extensive bibliography .

      Some more recent problems on consecutive integers are discussed in P . Erdős, "Problems
and results on number theoretic properties of consecutive integers and related problems", Pro-
ceedings of the 5th Manitoba conference on numerical mathematics (1975) . See also P . Erdős,
"Problems and results on combinatorial number theory III ." Number theory day Proc ., New
York, 1976, Lecture Notes in Math . 26, Springer Verlag, 43-72, finally P . Erdős, "Some un-
conventional problems in number theory", will soon appear in Math . Magazine.

                                                  (Received April 6, 1978)

MATHEMATICAL INSTITUTE
OF THE HUNGARIAN ACADEMY OF SCIENCES

1053 BUDAPEST, REÁLTANODA U . 13-15 .

    Acta Mathematics Academiae Scientiarum Hungarieae 33, 1979
```

## 5. O que foi medido sobre este artigo, com o comando que produziu cada numero

Regra `AGENTS.md` 2.10. Todos rodados em 2026-08-20 sobre `1979-23.txt` (sha256 na secao 1).

| # | medicao | comando | resultado |
|--:|---|---|---|
| 1 | o artigo e o citado por Xylouris | `pdftotext -layout -enc UTF-8 -f 1 -l 1` | cabecalho impresso le `Tomus 33 (1-2), (1979), pp. 71-80`, titulo `SOME UNCONVENTIONAL PROBLEMS IN NUMBER THEORY`, autor `P. ERDOS (Budapest)`. Confere com a referencia `[Erd79]` de arXiv:0709.4676 |
| 2 | o assunto aparece na p. 77 | `pdftotext ... -f 7 -l 7` e leitura integral | o paragrafo transcrito na secao 3 comeca em `In a previous paper, I studied the number of prime factors of` e vai ate o fim da pagina |
| 3 | forma da secao References | `pdftotext ... -f 10 -l 10` e leitura integral | **prosa com 4 referencias, todas a trabalhos do proprio Erdos, e nenhuma delas e `Arch. Math. 24 (1973)`.** Nenhuma lista numerada existe no artigo |
| 4 | busca por `Arch` no texto integral | `grep -c -i -E 'Arch\.? *Math' 1979-23.txt` | `0` |
| 5 | busca pelas grafias do titulo de 1973 | `grep -c -i -E 'Primfaktoren\|Anzahl der Prim' 1979-23.txt` | `0` |
| 6 | o simbolo grego do numero de fatores primos sobreviveu ao OCR? | `grep -o -E '<nu-grego>' 1979-23.txt` com a letra grega literal no lugar do rotulo, contado por `wc -l` | `0`. O OCR nao produz a letra grega em lugar nenhum: na p. 77 o mesmo simbolo sai ora como `v`, ora como `V`. Contagem por grafia deste simbolo e nao confiavel aqui, que e a classe de `OP-253` |

**Medicoes 3, 4 e 5 juntas dizem uma coisa so, e ela e factual:** neste artigo, a frase
`In a previous paper` **nao** e resolvida por entrada bibliografica nenhuma. Quem identifica
esse "previous paper" como `Arch. Math. 24 (1973), 53-56` e Xylouris, de fora, e nao Erdos,
de dentro. **Isso e leitura do que a pagina contem; nao e conclusao sobre se a atribuicao se
sustenta.** A conclusao e do executor.

## 6. O que este extrato NAO contem

As paginas 71-76, 78 e 79 foram lidas na extracao integral (sha256 na secao 1) e **nao** estao
transcritas aqui. Motivo: sao secoes sobre barreiras de funcoes aritmeticas, `q(n,k)`,
inteiros consecutivos e densidades, sem relacao com o numero de fatores primos de binomial —
e transcrever 10 paginas de artigo de periodico com direito autoral vivo (Akademiai Kiado)
seria redistribuicao, nao citacao.

O PDF integral esta ao lado, com hash. Quem precisar de outra pagina roda o comando da secao 1.
Se o executor concluir que uma pagina nao transcrita decide a questao, **isso e falha desta
montagem e volta para mim**.
