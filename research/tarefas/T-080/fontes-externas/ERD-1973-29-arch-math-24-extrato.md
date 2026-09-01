---
id: ERD-1973-29-arch-math-24-extrato
tipo_documento: evidencia.fonte_primaria
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-20
atualizado_em: 2026-09-01
gerado_por: montador-contexto
ator: agente-3
tarefa_id: T-080
fonte_url: https://users.renyi.hu/~p_erdos/1973-29.pdf
fonte_referencia: P. Erdos, Uber die Anzahl der Primfaktoren von (n k) (in German), Arch. Math. (Basel) 24 (1973), 53-56
obtido_em: 2026-08-20
fonte_sha256_pdf: 2e725a8cda6dcfbbaab54f315d50943c214f7fc8054eb7b0fa44be3aa5fd54f0
fonte_bytes_pdf: 353186
fonte_paginas_pdf: 4
extracao: pdftotext -layout -enc UTF-8
extracao_sha256_texto_integral: e17e5210afe61e29321606b8a89aee6471d3d3d230ac03fe84e282aa767c5a41
extracao_bytes_texto_integral: 7292
tipo_enunciado: afirmacao_precedencia
modo_sustentacao:
  - referencia_primaria
---
# ERD-1973-29 — extrato congelado de Erdos, Arch. Math. (Basel) 24 (1973), 53-56

**Este documento e FONTE, nao conclusao.** O montador obteve o PDF, extraiu o texto e
transcreveu. Ele **nao** decidiu se este artigo demonstra o enunciado que `C-093` item 7
usa — isso e o objeto de `T-080` e e do executor.

## 1. Procedencia e cadeia de custodia

| campo | valor |
|---|---|
| artigo | P. Erdos, *Uber die Anzahl der Primfaktoren von (n k)* (em alemao) |
| periodico | Archiv der Mathematik (Basel), Vol. XXIV (1973), pp. 53-56 |
| recebido em (impresso na p. 56) | `Eingegangen am 8. 3. 1972` (o OCR le `B . 3 . 1972`) |
| repositorio | The Erdos Project, Alfred Renyi Institute of Mathematics, `https://users.renyi.hu/~p_erdos/Erdos.html` |
| entrada do indice | `1973-29`, com `MR 47 #8422; Zentralblatt 251.10010` |
| URL do PDF | `https://users.renyi.hu/~p_erdos/1973-29.pdf` |
| obtido em | 2026-08-20, por `curl -sS -m 90 -A "Mozilla/5.0"`; HTTP **200**, `content_type: application/pdf` |
| bytes do PDF | 353.186 |
| paginas fisicas do PDF | 4 (= pp. 53-56) |
| sha256 do PDF | `2e725a8cda6dcfbbaab54f315d50943c214f7fc8054eb7b0fa44be3aa5fd54f0` |
| extracao | `pdftotext -layout -enc UTF-8` |
| bytes do texto integral extraido | 7.292 |
| sha256 do texto integral extraido | `e17e5210afe61e29321606b8a89aee6471d3d3d230ac03fe84e282aa767c5a41` |

Comando exato de reproducao, rodado em 2026-08-20:

    curl -sS -m 90 -A "Mozilla/5.0" "https://users.renyi.hu/~p_erdos/1973-29.pdf" -o 1973-29.pdf
    pdftotext -layout -enc UTF-8 1973-29.pdf 1973-29.txt

O PDF binario esta congelado ao lado deste arquivo, em
`research/tarefas/T-080/fontes-externas/ERD-1973-29-arch-math-24.pdf`, e nao entra no bundle
pelo mesmo motivo do outro extrato: `montar-contexto.js` so aceita fonte textual UTF-8.

## 2. Divergencia de paginacao, medida — leia antes de usar

`arXiv:0709.4676` referencia este artigo como **`Arch. Math. 24, 1973, pp. 53-54`**, e remete a
`[Erd73, p. 53]`.

O indice do Erdos Project e o proprio PDF dizem **53-56**: o PDF tem **4 folhas fisicas**, e os
cabecalhos impressos leem `53`, `54`, `55` e `56` (transcritos nas secoes 3 e 4). A extensao
real do artigo e de **4 paginas, nao 2**.

Isto e medicao, nao juizo. O que ela significa para a atribuicao — se Xylouris citou so o
intervalo onde esta o que ele usa, se e erro de digitacao, ou se e outra coisa — **e do
executor decidir**.

## 3. Verbatim — paginas 53 e 54 integrais (folhas 1-2), com o Satz

Estas sao as paginas que Xylouris nomeia (`[Erd73, p. 53]`) como base da demonstracao.
Transcricao integral e sem edicao de `pdftotext -layout -enc UTF-8 -f 1 -l 2`:

```
Vol . XXIV, 197)                                                                   53

                        Über die Anzahl der Primfaktoren von (k)

                                                          Von
                                                       P . ERDÖS

   V(m) sei die Anzahl der verschiedenen Primfaktoren von m . Scheid [6] (siehe auch
[5] und [8]) zeigte, daß für 2 < 2k < n

                 V «n» > klog2
                    IIk
                                  log 2 k

ist . Zunächst beweisen wir folgenden

     Satz . Zu jedem e > 0 und k > ko (e) ist für n > 2 k

(1)       U                   ( ) klog4

             «n»              1-£          log k

     (1) ist in einem gewissen Sinne . scharf Es gilt nämlich für k > ko (e)

(2)       V(( k))logk

   Bekanntlich gilt für jedes p"~ : I k ), p°C <n ([1 ] ; siehe auch [2], [3], [5], [6], [8]) .
Daher ist offenbar

(3)       VI( k l)>log(( k ))/logn .

Nun sei zunächst n < kI +», q = ii ( e) . Aus (3) folgt dann wegen

          (k)>4k/2k,
                                   (k) ~(k)

(4)                     n               k         ~) log k >  klog4-log2k          klog 4
          V « k ))            log «2 /(1                                        -
                                      k                         (1 -E- 77) log k > (1 e) lo b,o k

   Für n  ki E          gilt  offenbar  wegen     (k )  > nk/kk und (3)
(5)                  1

                              t-log                             J

                                     n
          > V« k»> k
                                                  >-- k t- 1 1           log k

für k > ko(e) . Damit ist (1) bewiesen.
54                                     P . ERDöS                       ARCH . MATH .

      Nun wollen wir (2) beweisen . Es sei t (k, ~) die Anzahl der Primfaktoren p > ki - n

k von     . Offenbar gilt

       /

          k(i-n) t(k, n) < k < 4k,

                            l

also

                           k log 4
          t(k,,~) < (1 -') log k

und endlich für k > ko (e)

          V((k1)Gt(k,17)+ki-11G(1+e)              klog4

                 11                               log k '

womit auch (2) bewiesen ist . Eine ähnliche Schlußweise gibt offenbar

(6)                            nlog2
          V « n »JJ <(1 I E ) log n

   Die hier angewandte Methode zeigt leicht, daß für jedes e > 0 ein ko (e) exi-
stiert, so daß für jedes k, > ko (s) und n > (2 + e) k

                V «n » > V «2 k»
(7)

gilt . Wir überlassen den Beweis von (7) dem Leser .
   Selfridge zeigte durch leichtes Rechnen, daß für jedes k < 21

(8)       minkV

                     n 11   V \\ k 11

aber für k = 21 ist

                V((21)) =10 und V « 48 » 9
Wahrscheinlich gibt es Werte von k mit

(11)          «2k k 1\\ < ~~ k ~~
          V                 V

Es gilt wohl

          lim-f  (V «2 k k 1»     - V ~~ ~~~ _ - O O .

                 \                     k

   Es ist möglich, d aß (8) nur für endlich viele Werte von k gilt, aber dies wird sicher
schwer sein .

Die Folge V I I, 1 < k < n ist sicher nicht monoton für alle n, da V ~~ 6 » <

             \\ \ n // - --

< V 5 . Wahrscheinlich gibt es für alle n > no ein k mit V \ k + 1) < V \ \ kn » .
```

## 4a. Verbatim — pagina 55 integral (folha 3)

Incluida porque e onde aparece a unica mencao a **multiplicidade** em todo o artigo, e a
lacuna `omega` contra `Omega` e a lacuna principal que a montagem de `T-059` declarou aberta.
Transcricao integral de `pdftotext -layout -enc UTF-8 -f 3 -l 3`:

```
V01 . XXI V, 197?           Anzahl von Primfaktoren von (k)  55

 « Scheid hält es für wahrscheinlich, daß V  k » für fixes k nicht gegen Unendlich

strebt . Dies ist in der Tat richtig :

(10)  V            < ckk

         «n»

gilt für unendlich viele n . (10) folgt unschwer aus der Brunschen Methode . Bekannt-
lich gibt es unendlich viele Werte von n, so daß für alle 0 C i 5 k - 1, V(n - i) < ek
ist und daraus folgt (10) sofort mit ck < kck ((10) bleibt sogar richtig wenn man die
Primfaktoren mit Multiplizität zählt) .

   Es ist leicht einzusehen, daß für n > 2 • k!

      V«n')
                  >_k

            k)

gilt . Für n > 2 • k! gilt offenbar

      (n) k-i
        k >n

und daher folgt (11) aus pa ~~ « k I I, pa < n, unmittelbar . (n > 2 • k! läßt sich weit-
                                                /

gehend verschärfen, sicherlich bis n > ck) . Es ist aber sehr wahrscheinlich, daß für

,jedes k und unendlich viele n

      V « "» = k

gilt . Dies würde aus der Hypothese H von Schinzel [7] folgen, ist aber beim heutigen
Stand der Wissenschaft wohl unerreichbar .

   Man kann die folgenden zwei Funktionen von k betrachten : f i ( k) sei die kleinste
Zahl für welche

                 V «11 (k»)
                             Jk > k

und 12 (k) sei die kleinste Zahl für welche für alle l > f 2 (k)

      V            _k

         \\k~~

ist . Wal) rscheinlich ist für genügend großes k, f 2 (k) > f i ( k) .
  Wie schon erwähnt, ist f 2 (k) < 2k! trivial . Ich kann mit etwas mehr Mühe

f 2 (k) < ek zeigen . Ich unterdrücke aber den Beweis, da wahrscheinlich viel mehr

wahr ist . Ich vermute h ((kk)) < ke für eine genügend große absolute Konstante c .
Es gilt

(13)  12 ( 10 ) > 1- 1 ke,

(14)  c 2 k 2 109 k < fi (k) < c3 ke .

  Der Beweis von (13) und (14) ist in etwas anderer Form in meiner kürzlich erschie-
nenen Arbeit mit Selfridge enthalten [4] . Abschließend möchte ich noch eine Ver-
```

## 4b. Verbatim — pagina 56 integral (folha 4), com o Literaturverzeichnis

Transcricao integral de `pdftotext -layout -enc UTF-8 -f 4 -l 4`:

```
56                 P . ERDOS                                                   ARCH . MATH .

mutung angeben : Für fast alle n < kl+« gilt

(15)  7 « n =(1+o(1))klog(1+ot) .

      1 ~~k        =(1-+-a(1))k 2+alog(1-+ -a)

            V

      n=2k     )1

ist sehr leicht zu zeigen . (15) würde sofort mit der Turánschen Methode [9] aus

(16)                            (1 +o(1))k3 +« (log (1 + a)) 2
      nk=:2ak V ((k))y-

folgen, (16) konnte ich aber bis jetzt nicht beweisen .

                                                       Literaturverzeichnis

[1] P. ERDös, Beweis eines Satzes von Tehebischeff . Acta Sei . Math . (Szeged) 5, 194-198 (1932) .
[2] P. ERDös, A theorem of Sylvester and Schur . J . London Math . Soc . 9, 282-288 (1934) .
[3] P. ERDös, On consecutive integers . Nieuw Arch . Wisk . 3, 124-128 (1955) .
[4] P. ERDös and J . SELFRIDGE, Some problems an the prime factors of consecutive integers, Il .

     Pullman conference an number theory 1971 .
[5] F. HERING, Eine Beziehung zwischen Binomialkoeffizienten und Primzahlpotenzen . Arch .

     Math . 19, 411-412 (1968) .
[6] H . SCHEID, Die Anzahl der Primfaktoren in k . Arch . Math . 20, 581-582 (1969) .

[7] A . SCHINZEL et W . SIERPINSKI, Sur certaines hypothéses coneernant ]es nombres premiers .
     Acta Arith . 4, 185-208 (1958) .

[8] W . STAHL, Bemerkung zu einer Arbeit von Hering . Arch . Math . 20, 580 (1969) .
[9] P . TunáN, On a theorem of Hardy and Ramanujan . J . London Math . Soc . 9, 274-276 (1934) .

                                                  Eingegangen am B . 3 . 1972

Anschrift des Autors :
P . Erdős
Mathematisches Institut
Ungarische Akademie der Wissenschaften
Budapest, Ungarn
und Technion Math. Dept.
Haifa, Israel
```

## 5. O que foi medido sobre este artigo, com o comando que produziu cada numero

Regra `AGENTS.md` 2.10. Todos rodados em 2026-08-20 sobre `1973-29.txt` (sha256 na secao 1).

| # | medicao | comando | resultado |
|--:|---|---|---|
| 1 | o artigo define o seu simbolo `V` | leitura da linha 8 do texto extraido | `V(m) sei die Anzahl der verschiedenen Primfaktoren von m` — **"verschiedenen" = distintos**. O `V` deste artigo conta primos **sem** multiplicidade |
| 2 | quantas vezes o artigo diz "verschieden" | `grep -c -i "verschieden" 1973-29.txt` | `1` — so na definicao da linha 8 |
| 3 | quantas vezes o artigo fala em multiplicidade | `grep -c -i -E "Vielfachheit\|Multipliz" 1973-29.txt` | `1`, na linha 127 |
| 4 | onde esta essa unica mencao | `grep -n -i -E "Vielfachheit\|Multipliz" 1973-29.txt` | linha 127, dentro do parenteses `((10) bleibt sogar richtig wenn man die Primfaktoren mit Multiplizitat zahlt)` — transcrito integralmente na secao 4a |
| 5 | ocorrencias da constante `log 4` | `grep -n -o -E "k ?log ?4\|klog ?4\|log ?4" 1973-29.txt` | `5` ocorrencias, nas linhas 19, 37 (duas), 65 e 70 — todas dentro do Satz `(1)`, da sua prova e de `(2)`, transcritos na secao 3 |
| 6 | o artigo cita Scheid | `grep -c -i "scheid" 1973-29.txt` | `3` — o resultado anterior que o Satz melhora, referencia `[6]` do Literaturverzeichnis |

**As medicoes 1 a 4 dizem uma coisa so, e ela e factual:** o `V` deste artigo e definido como
contagem de primos **distintos**, e a unica frase do artigo sobre multiplicidade e um
parenteses que se aplica a `(10)` — uma afirmacao sobre `V` ser pequeno para infinitos `n` —
e **nao** ao Satz `(1)`/`(2)`. Isto e leitura do que a pagina contem.

**O que isso significa para `T-080` e do executor decidir**, e a decisao nao e obvia nos dois
sentidos: `log 4 = 2 log 2` e a constante que `C-093` item 7 usa, e o Satz `(1)`/`(2)` a
entrega — mas a entrega para primos distintos, e o item 7 fala de multiplicidade. A lacuna
`omega` contra `Omega` que a montagem de `T-059` declarou aberta **continua aberta e agora
tem fonte primaria dos dois lados**.

## 6. O que este extrato NAO contem

Todas as 4 paginas (53-56) estao transcritas: secao 3 (53-54), 4a (55) e 4b (56). Nao ha
pagina omitida. O PDF integral esta ao lado, com hash, para conferir OCR contra imagem.

O limite que sobra e o mesmo do outro extrato: **a camada de OCR corrompe a matematica.**
Formulas empilhadas, binomiais e indices se perdem no layout; `Uber` sai `�ber` na extracao
latin-1 e a extracao UTF-8 recupera parte. Toda formula acima e reconstrucao a partir de OCR, e
a leitura conservadora vale. Se a decisao depender de um simbolo que o OCR pode ter trocado,
isso e limite desta montagem e volta para mim, nao para o executor.

## 7. Errata medida (OP-424) — `pdftotext` normaliza `≧`/`≦` para `>`/`<` em duas linhas da secao 3

**Nao reescrevo o verbatim da secao 3 acima** — ele permanece a saida exata, sem edicao, de
`pdftotext -layout -enc UTF-8 -f 1 -l 2` (registro historico datado se clarifica com nota,
nao se reescreve, `AGENTS.md` §2.4). Este bloco documenta uma divergencia medida entre esse
texto e a imagem do PDF congelado nas duas linhas abaixo:

| local | secao 3 (`pdftotext`, verbatim acima) | imagem do PDF, transcrita em `T-081/outbox/resultado.md` §3 (comandos 4 e 5) |
|---|---|---|
| linha 84 | `daß für 2 < 2k < n` | `daß für 2 < 2k ≦ n` |
| linha 92 (linha do *Satz*) | `ist für n > 2 k` | `ist für n ≧ 2k` |

**Medido, nao suposto.** `T-081` renderizou a folha 1 do PDF congelado (mesmo sha256 da
secao 1 deste arquivo) sob o controle de legibilidade pre-registrado em
`T-081/bundle/instrucoes.md` §5 e leu as duas linhas diretamente da imagem — controle 1
(comando 5) e controle 2 (comando 4), ambos LEGIVEL — confirmando o sinal de barra dupla
(`≧`/`≦`) onde este extrato traz `>`/`<` simples. `RC-T-081` ("O que nao caiu", item 4)
reconferiu de forma independente. O achado esta registrado em `OP-424`.

**Por que isso importa para quem le a secao 3:** sob a leitura de `pdftotext` (`n > 2k`), o
Satz `(1)` excluiria `n = 2k`, exatamente onde `(2)` age, e o par `(1)`/`(2)` nao se tocaria.
Sob a imagem (`n ≧ 2k`), os dois se encontram em `n = 2k` e o par fecha — e essa e a leitura
correta do artigo. Quem usar as linhas 84 ou 92 do verbatim acima para decidir se `(1)` e
`(2)` se tocam em `n = 2k` deve usar `≧`/`≦`, nao `>`/`<`.

**Diagnostico do porque a divergencia e do OCR e nao da imagem:** o discriminador esta dentro
da mesma linha da imagem — `ε > 0` e `k > k₀(ε)` trazem `>` simples e `n ≧ 2k` traz barra
dupla, no mesmo tipo e na mesma passada de renderizacao; o controle 1 repete o padrao com
`2 < 2k ≦ n`. Isso e assinatura de normalizacao sistematica `≧`→`>` (e `≦`→`<`) do
`pdftotext`, nao de dano local no scan.

## 8. Registro medido (OP-425) — `(7)` e `(8)` da folha 54 explicam por que `(2)` corta `(1)` no centro, e `(8)` quebra em `k = 21`

A folha 54 (secao 3 acima, linhas 149-172 do verbatim) traz dois enunciados adicionais, ja
transcritos no verbatim mas nao anotados ate aqui:

- **`(7)`**: para `k > k₀(ε)` e `n > (2+ε)k` vale `V((n sobre k)) > V((2k sobre k))` —
  **sem prova no artigo**; o proprio Erdos escreve *"Wir überlassen den Beweis von (7) dem
  Leser"*.
- **`(8)`**, atribuido a **Selfridge** (*durch leichtes Rechnen*, "por calculo facil"): para
  todo `k < 21` vale `min_{n ≧ 2k} V((n sobre k)) = V((2k sobre k))`, mas para `k = 21` a
  propria folha imprime `V((42 sobre 21)) = 10` e `V((48 sobre 21)) = 9` — o minimo **nao**
  esta mais no centro.

**Medido, nao suposto.** Recalculo direto por fatoracao exata confirma os dois valores
impressos: `ω(C(42,21)) = 10` e `ω(C(48,21)) = 9` (Node.js, `BigInt`, fatoracao por divisao
de tentativa; comando registrado em `OP-425`). O executor de `T-081` (§7.2 da entrega) e o
`revisor-critico` em `RC-T-081` ("O que nao caiu", item 3) tambem confirmaram
independentemente, o segundo por recalculo do zero, que `k = 21` e a **primeira** quebra da
coincidencia centro-minimo (varredura `k = 1..21`, `n` ate `2k+400`).

**Por que isso importa:** `(7)`/`(8)` sao a razao estrutural pela qual `(2)` corta `(1)` no
argumento central em vez de numa faixa de `n` — assintoticamente o minimo de
`V((n sobre k))` sobre `n ≧ 2k` esta em `n = 2k`. Isso sustenta, por um caminho independente
do glifo, a leitura da secao 7 acima. Mas `(8)` tambem limita ate onde essa leitura se
estica: e um fato assintotico com contraexemplo explicito ja em `k = 21`. Nenhum enunciado
futuro do tipo "o minimo de `V` esta no binomial central" pode ser escrito sem essa
ressalva.

**Fronteira deliberada:** nem `(7)` nem `(8)` sao resultado proprio de Erdos 1973 — `(7)`
fica sem prova e `(8)` e atribuido a Selfridge. Este registro nao promove nenhum dos dois a
resultado sustentado; documenta o que a folha 54 contem e o que o recalculo confirma sobre
ela.
