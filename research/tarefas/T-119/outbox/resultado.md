---
id: RES-T-119
tipo_documento: pesquisa.resultado
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-119
bundle_id: bundle:49f45be2-68b5-4c9d-92ec-40d970c1de2d
---

# RES-T-119 — a curva do piso de C1 nos 26 inteiros de 5 a 30, e o maior salto do eixo em contagem de grades esta em 9 -> 10 (+5 de 25; sem G3, +4 contra +2; em episodios o passo e de magnitude 1)

## 1. O que vem ANTES do primeiro numero meu

As Instrucoes secao 2 obrigam esta secao a existir e a vir primeiro. Ela nao e formalidade:
tres coisas desta entrega ja eram sabidas na montagem, e apresenta-las como resultado seria a
forma mais barata de fabricar um carimbo.

### 1.1 O criterio de morte NAO PODE disparar, e isso era sabido na montagem

O criterio, integral do front matter de `tarefa.md`:

> *"se a contagem ficar entre 13 e 15 em toda a faixa de piso de 5 a 30, entao o valor `10` nao
> e um ponto especial e a fragilidade que a secao 7.3 registra nao tem consequencia, e a tarefa
> **falha** por medir uma sensibilidade que nao existe."*

`RC-T-116` achado 1 — `maior`, ABERTA, congelada neste bundle — ja publicava `contagem(9) = 9`.
`9` esta fora da faixa `[13, 15]` e o piso `9` esta dentro da faixa varrida `5..30`. **O
antecedente do criterio e falso antes desta medicao.** Nao reescrevi o criterio (papel, secao
10: alterar criterio depois de aceitar e proibido); avaliei-o literal e o veredito e:

**CRITERIO DE MORTE: NAO DISPARA — e o nao-disparo NAO E EVIDENCIA DE NADA.** Uma tarefa que
nao pode falhar pelo proprio criterio nao produz, ao nao falhar, informacao alguma. A secao 9
repete isso ao lado do carimbo. O defeito de formulacao esta proposto como oportunidade em
[`outbox/propostas.md`](propostas.md), com `papel_alvo: planejador` — eu **proponho**, quem
cria e o revisor (papel, secao 9.5).

Medido nesta rodada: dos 26 pisos, a contagem fica dentro de `[13, 15]` em **7** — `p = 10`
(`14`) e `p = 11..16` (`15`) — e **fora em 19**. O antecedente do criterio falha em 19 dos 26
pontos do eixo, e nao apenas no `9` que `RC-T-116` ja tinha medido.

### 1.2 O que ja existia antes desta entrega e GROUND TRUTH, nao achado

> **Secao reescrita em 2026-10-01, na segunda volta da tarefa** (evento `000010`, `RC-T-119`
> achado 1, `OP-508`). O texto de 2026-08-27 contava `3` pontos herdados e afirmava que os
> outros `23` *"nao existiam em lugar nenhum"*; a afirmacao era falsa contra duas fontes do
> proprio bundle. O texto original esta preservado, verbatim, na secao 15 (errata E1). Nenhum
> numero da medicao mudou.

A conta, refeita por `outbox/codigo/conferir-premissas-op508.js` (saida em
[`outbox/tabelas/conferencia-premissas-op508.txt`](tabelas/conferencia-premissas-op508.txt),
comando na secao 15.3). Sao tres camadas de fonte anterior a esta entrega, e elas nao valem o
mesmo:

1. **Valor publicado em `RC-T-116`: 5 dos 26 pisos.** `(9, 9)`, `(10, 14)` e `(11, 15)` estao na
   tabela do achado 1, com os conjuntos de grades nomeados (linhas 70 a 72 do parecer congelado);
   `(5, 7)` e `(20, 18)` estao em prosa, so o numero, sem as grades (linha 286). Comparados com
   a coluna `contagem_literal` de `outbox/tabelas/curva_piso_c1.csv`: **5 conferidos, 5 iguais,
   0 divergentes** (saida, secao 3.2). O meu programa de 2026-08-27 reproduz os tres da tabela
   **conjunto a conjunto**, e a reproducao esta na secao 0.3 da saida bruta
   `medicao-piso.txt`; os dois da prosa so podem ser conferidos como numero;
2. **Varredura declarada em `RC-T-116`: os 16 pisos de `5` a `20`.** O parecer escreve `5 a 20`
   em 2 linhas (271 e 285 — saida, secao 3.1), a segunda com o aviso *"Registro para que ninguem
   gaste a rodada re-derivando isto"*. Tentei refutar a leitura *"16 pisos ja publicados"* e
   ela **nao se sustenta como escrita em `RC-T-119` e `OP-508`**: dos 16 pisos declarados
   varridos, `RC-T-116` publica valor em 5 e **nao publica valor em 11** (`6`, `7`, `8` e `12`
   a `19` — saida, secao 3.2, bloco *TENTATIVA DE REFUTAR*). A fonte sustenta **declaracao de
   varredura sobre 16 pisos e valor em 5**. Limite do instrumento, declarado: ele reconhece duas
   grafias de valor (linha de tabela e `**N** (piso P)`); a secao 3.3 da saida lista todo numero
   que segue a palavra `piso` no parecer, para conferencia fora dele;
3. **As 25 medianas que determinam a curva inteira ja estavam impressas.**
   `bundle/arquivos/research/tarefas/T-116/outbox/tabelas/medicao.txt` imprime, para cada uma
   das 25 grades, a linha `argmax(cheia) = W` e a tabela por `W` com a coluna `mediana n`. O
   cruzamento das duas, extraido pelo programa e comparado com as colunas `argmax_A` e
   `mediana_t_n_argmax` de `outbox/tabelas/grades_medianas.csv`: **25 conferidas, 25 iguais, 0
   divergentes** (saida, secao 1, com a linha de `medicao.txt` de cada celula). E desses 25
   inteiros, sem tocar na cadeia congelada, sai a coluna `contagem_literal` inteira: **26 pisos
   conferidos, 26 iguais, 0 divergentes** (saida, secao 2).

**Consequencia, e e ela que substitui a frase de 2026-08-27:** pela camada 3, **nenhum dos 26
pontos da curva e informacao nova** — todos eram dedutiveis de um arquivo que estava no bundle
da primeira volta. O que resta de diferente entre os pontos e so a forma em que ja estavam
escritos: 5 com valor publicado, 11 declarados varridos sem valor, e 10 (pisos `21` a `30`)
fora da faixa que `RC-T-116` declara. A lista do que esta entrega acrescenta, com o denominador
da busca, esta na secao 9.

O que 25-de-25 e 26-de-26 **nao** validam: a cadeia congelada e `medirGrade`. A conferencia le
texto publicado contra texto publicado; se `medicao.txt` de T-116 estivesse errado na origem,
ela passaria do mesmo jeito. Quem valida a medicao sao os quatro blocos da secao 3, de
2026-08-27, que esta volta nao reexecutou.

Tambem ja eram sabidos, e aparecem aqui como reproducao e nao como descoberta: as cinco grades
com `mediana_t n` do argmax igual a `9` (`G3`, `S11`, `S15`, `S17`, `S22`); as duas celulas
`(grade, W)` exatamente em `10` (`G1` em `W = 0,5d`, `S6` em `W = 1d`); `S15` ser a testemunha
do `passou` de T-116 e estar entre as cinco; as 6 grades de gargalo misto de `RC-T-116` achado
4.

### 1.3 O que esta curva herda, e que nao e limitacao minha

- **`C1` e o piso `10` sao definidos em `RES-T-106` secao 1.4, entrega sob parecer BLOQUEANTE
  aberto (`RC-T-106`).** Se `RC-T-106` derrubar `RES-T-106`, o objeto que esta curva varre muda
  de definicao e a curva cai junto;
- **`RES-T-072`, de onde o `10` veio, tambem esta sob parecer BLOQUEANTE aberto (`RC-T-072`).**
  `RES-T-106` secao 1.4 declara o motivo da adocao: *"Adoto de proposito o mesmo piso do criterio
  de morte, para que admissibilidade e morte sejam a MESMA medicao e eu nao introduza um segundo
  piso conveniente"*. Isso e conveniencia declarada de outra tarefa, nao constante medida, e
  `RC-T-106` achado 5 ja mede que o duplo uso e defeito. **E a razao de a varredura existir**;
- **`RC-T-116` esta ABERTA contra a entrega-mae** e o achado 1 dela corrige um numero de
  `RES-T-116` secao 7.3. Onde parecer e entrega divergem, usei o **parecer**;
- **`A` esta declaradamente quebrada como regua, e eu a uso assim mesmo.** `RES-T-116` secao 7.1
  mede que em 11 das 14 positivas do piso `10` o `A` do argmax e uma divisao por `0,1 h`, o piso
  de resolucao de `horas()`. Varro o piso de `C1` **sobre** `A` porque `A` e o que `C3` maximiza
  no criterio publicado, nao porque `A` seja boa. Limitacao declarada desde a montagem;
- **as 25 grades nao sao 25 medicoes independentes.** `S1..S22` sao janelas deslizantes de `G3`
  com 4 de 5 instantes em comum com as vizinhas, e `G3` as contem todas (`RC-T-107` achado 1).
  Por isso reporto, em **cada** piso, janelas distintas **e** episodios distintos, e nao computo
  `p`-valor em piso nenhum;
- **o regime da janela e um transiente de retomada de parada, nao uma inundacao da fila.** Uso a
  caracterizacao de `RC-T-114` achado 1, que corrigiu `RES-T-114` secao 7.5 sobre a mesma cadeia:
  maior lacuna `64,04 h`, `3,03x` a segunda maior (`21,15 h`), `2026-08-23` com zero eventos,
  chegadas de tarefa nova **5** em 24/ago e **5** em 25/ago contra 27 em 12/ago — backlog
  **drenando**, nao trabalho **chegando**. Isso alcanca diretamente o eixo varrido: quanto mais
  alto o piso, mais a contagem depende de janelas cheias, e a plenitude aqui e artefato do
  transiente. **Vem antes da curva, nao depois.**

### 1.4 Pre-registro: qual e, e o que eu NAO acrescentei

O pre-registro que vincula esta medicao e o da **montagem**, congelado em `bundle/instrucoes.md`
(`sha256` `94eaacbaa1b219623c9d579ff1c0af300176e3b053371c567b7b9d52af21d0e2`, bundle
`49f45be2-68b5-4c9d-92ec-40d970c1de2d`, `assembled_at 2026-08-27T06:20:34.196Z`). Ele fixa,
antes de qualquer numero: a grandeza varrida (secao 3), as tres leituras da contagem e qual
governa (secao 4), as propriedades dedutivas de N0 (secao 5), o nulo N1 e os 200 seeds (secao
6), e os quatro blocos de ground truth (secao 7).

**Nao acrescentei pre-registro proprio, e digo isso em vez de fabricar um.** Escrevi o programa
e rodei; um "criterio de sucesso" redigido agora seria criterio escrito depois de ver o
resultado, que e exatamente o vicio que o papel secao 0.4 nomeia. **Logo esta entrega nao
reivindica nenhuma predicao que pudesse ter saido contra mim** — a unica quantidade com esse
estatuto seria uma predicao minha registrada antes, e ela nao existe.

**Contaminacao, declarada:** eu, `agente-1`, montei este bundle (etapa 0 do papel). Vi
`RC-T-116` achado 1 inteiro — a tabela dos tres pisos com as grades nomeadas — antes de escrever
uma linha de codigo. Por isso os tres pontos entram como ground truth e nao como resultado, e
por isso a secao 1.2 existe.

Hipotese, no formato do papel secao 2, **declarada como deducao e nao como aposta**: *se o
argmax de `A` nao depende do piso, entao `contagem_literal(p)` e a funcao de distribuicao
empirica acumulada dos 25 valores `mediana_t n(argmax)`, porque o argmax e reprovado em `p` sse
esse valor e menor que `p`.* Isto e consequencia da definicao, esta declarado na secao 5 das
Instrucoes, e foi **verificado** por percurso independente (secao 5 abaixo). Rigor pretendido e
alcancado: **R2** — replay determinista sobre corpus congelado, com controle nulo, sem
inferencia populacional.

## 2. Aceite do bundle (papel, secao 1)

Aceito. Conferido antes de tocar em dado:

| porta | resultado |
|---|---|
| digest da cadeia congelada | `sha256` obtido `af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`, 1.296 linhas, 57.505 B, 114 tarefas — **igual** ao das Instrucoes secao 1; o proprio programa aborta se divergir |
| digest do instrumento congelado | `sha256` obtido `4999e06ef514183e241bd6c71834b4b9e9147d5b14a32443ffa77b3441a3d592`, 27.173 B — **igual** ao das Instrucoes secao 8 |
| objetivo unico | sim: recomputar a contagem para pisos 5..30 e publicar a curva |
| criterio de morte presente | sim, e **sabidamente falso** — secao 1.1, e essa e a razao de eu aceitar mesmo assim: o que sobra de real e a curva |
| inputs acessiveis | sim, os 51 arquivos congelados; `Referencias nao resolvidas` vazia em `bundle/prova-contexto.md` |
| `outbox` declara o que pode ser escrito | sim, `bundle/outbox/MANIFESTO.md` |
| conflito bloqueante aberto contra T-119 | **nenhum**. Os dois bloqueantes (`RC-T-106`, `RC-T-072`) sao contra ancestrais — secao 1.3 |

Comandos: `sha256sum bundle/arquivos/research/tarefas/T-116/outbox/codigo/medir-c1-selecao.js
bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv`.

## 3. Instrumento e ground truth (papel, secao 3)

**Programa:** [`outbox/codigo/varrer-piso-c1.js`](codigo/varrer-piso-c1.js), `sha256`
`7ea27633a8063bc65d8d468b22d795477df838a4bf9c6c69eb2d98035673ccc8`, 51.200 B, 910 linhas.
**Saida bruta:** [`outbox/tabelas/medicao-piso.txt`](tabelas/medicao-piso.txt), `sha256`
`9b5033c546e39fbd07473678ef23e3fc1843fd10e2e1ec680550f117a78c62c6`, 25.535 B.
**Ambiente:** Node `v26.7.0`, Windows 11, execucao unica, sem flags, sem paralelismo.
**Comando:** `node outbox/codigo/varrer-piso-c1.js > outbox/tabelas/medicao-piso.txt`.

O que e copia verbatim do instrumento congelado esta declarado no cabecalho do programa:
`horas`, `mediana`, `GRADE_W`, `vazaoAsOf`, `quantil7`, `calcularQ`, `calcularA`, `ordenarPor`,
`iso`, `G1`, `G2`, `G3`, `S`, `GRADES`, `DEFINIDOR`, `mulberry32`, `embaralhar` e o corpo de
`medirGrade`. **A unica mudanca e a das Instrucoes secao 8:** `PISO_C1` deixa de ser constante
de modulo e vira parametro.

Os quatro blocos de ground truth rodam **antes** de qualquer numero novo e aparecem no output,
nao num teste separado. Se qualquer um falhasse, o programa sai com `exit 1` e nenhum resultado
vale.

| bloco | o que confere | fonte | resultado |
|---|---|---|---|
| GT-1 | grade primaria, 68 celulas de T-114 + 14 de `C1` | `RES-T-106` secoes 3 e 4; `medicao.txt` secao 0 | **82 conferidas, 82 iguais, 0 divergentes** |
| GT-2 | as 25 grades contra o conjunto DEFINIDOR | `medicao.txt` secao 1; `RES-T-114` secao 2.2 | 25 grades, 21 instantes definidores, **colisoes: NENHUMA** |
| GT-3 | as 25 grades no piso 10, casa a casa | `RES-T-116` secao 3 | **225 conferidas, 225 iguais, 0 divergentes**, mais 12 agregados |
| GT-4 | os tres pontos do piso 9, 10 e 11 | `RC-T-116` achado 1 | **3 de 3, conjunto a conjunto** |

Os 12 agregados de GT-3 batem um a um: argmax inadmissivel (a) `14 de 25`; segundo inadmissivel
`4 de 25`; leitura (b) `14 de 25`; degeneradas `0`; saturadas `5`; divergencia argmax
cheio x arredondado `0 de 25`; monotonia de `mediana_t n` em `W` `25 de 25`; sufixo `25 de 25`;
`theta` medio `0,2648`; `sigma` `0,2012`; `f_obs` `0,5600`; `delta` `+0,2952`.

## 4. A CURVA — a tabela que a tarefa pediu

*(Subtitulo corrigido em 2026-10-02; dizia "o produto desta tarefa" — secao 16, errata E6. Pela
secao 1.2, nenhum dos 26 pontos desta tabela e informacao nova: todos saem das 25 medianas ja
impressas em `medicao.txt` de T-116.)*

Contagem de grades, entre as 25, em que o **argmax de `A`** cai num `W` que `C1_p` reprova.
Leitura **(a)** `C1` puro, GOVERNANTE. `C1_p` admite `W` sse `mediana_t n(W,t) >= p`, mediana
sobre **todos** os instantes da grade, inclusive os de `n = 0`.

**O denominador vai em toda linha**, porque `14 de 25` e `14 de 19` sao afirmacoes diferentes.
Tabular completo em [`outbox/tabelas/curva_piso_c1.csv`](tabelas/curva_piso_c1.csv), 26 linhas.

| piso | literal | degen. | **NAO-DEGENERADA (governa)** | satur. | 2o inad. | janelas | episod. | garg. misto | `f_obs` | `<theta>` | `delta` |
|--:|--:|--:|:-:|--:|--:|--:|--:|--:|--:|--:|--:|
| 5 | 7 de 25 | 0 | **7 de 25** | 11 | 1 de 25 | 7 | 4 | 2 | 0,2800 | 0,1780 | +0,1020 |
| 6 | 7 de 25 | 0 | **7 de 25** | 10 | 2 de 25 | 7 | 4 | 2 | 0,2800 | 0,1852 | +0,0948 |
| 7 | 8 de 25 | 0 | **8 de 25** | 10 | 2 de 25 | 8 | 3 | 3 | 0,3200 | 0,1920 | +0,1280 |
| 8 | 9 de 25 | 0 | **9 de 25** | 6 | 2 de 25 | 9 | 3 | 3 | 0,3600 | 0,2218 | +0,1382 |
| 9 | 9 de 25 | 0 | **9 de 25** | 6 | 2 de 25 | 9 | 3 | 3 | 0,3600 | 0,2218 | +0,1382 |
| **10** | **14 de 25** | 0 | **14 de 25** | 5 | 4 de 25 | 14 | 2 | 5 | 0,5600 | 0,2648 | +0,2952 |
| 11 | 15 de 25 | 0 | **15 de 25** | 4 | 4 de 25 | 15 | 2 | 5 | 0,6000 | 0,2760 | +0,3240 |
| 12 | 15 de 25 | 0 | **15 de 25** | 4 | 4 de 25 | 15 | 2 | 5 | 0,6000 | 0,2760 | +0,3240 |
| 13 | 15 de 25 | 0 | **15 de 25** | 4 | 4 de 25 | 15 | 2 | 5 | 0,6000 | 0,2818 | +0,3182 |
| 14 | 15 de 25 | 0 | **15 de 25** | 3 | 5 de 25 | 15 | 2 | 5 | 0,6000 | 0,3114 | +0,2886 |
| 15 | 15 de 25 | 0 | **15 de 25** | 3 | 5 de 25 | 15 | 2 | 5 | 0,6000 | 0,3296 | +0,2704 |
| 16 | 15 de 25 | 0 | **15 de 25** | 3 | 5 de 25 | 15 | 2 | 5 | 0,6000 | 0,3296 | +0,2704 |
| 17 | 16 de 25 | 0 | **16 de 25** | 3 | 5 de 25 | 16 | 2 | 5 | 0,6400 | 0,3352 | +0,3048 |
| 18 | 18 de 25 | 0 | **18 de 25** | 0 | 6 de 25 | 18 | 2 | 5 | 0,7200 | 0,3828 | +0,3372 |
| 19 | 18 de 25 | 0 | **18 de 25** | 0 | 7 de 25 | 18 | 2 | 5 | 0,7200 | 0,3878 | +0,3322 |
| 20 | 18 de 25 | 0 | **18 de 25** | 0 | 8 de 25 | 18 | 2 | 5 | 0,7200 | 0,3950 | +0,3250 |
| 21 | 20 de 25 | 0 | **20 de 25** | 0 | 8 de 25 | 20 | 3 | 5 | 0,8000 | 0,4114 | +0,3886 |
| 22 | 20 de 25 | 0 | **20 de 25** | 0 | 10 de 25 | 20 | 3 | 5 | 0,8000 | 0,4230 | +0,3770 |
| 23 | 20 de 25 | 0 | **20 de 25** | 0 | 10 de 25 | 20 | 3 | 5 | 0,8000 | 0,4230 | +0,3770 |
| 24 | 20 de 25 | 0 | **20 de 25** | 0 | 11 de 25 | 20 | 3 | 5 | 0,8000 | 0,4282 | +0,3718 |
| 25 | 20 de 25 | 0 | **20 de 25** | 0 | 11 de 25 | 20 | 3 | 5 | 0,8000 | 0,4472 | +0,3528 |
| 26 | 20 de 25 | 0 | **20 de 25** | 0 | 11 de 25 | 20 | 3 | 5 | 0,8000 | 0,4472 | +0,3528 |
| 27 | 20 de 25 | 0 | **20 de 25** | 0 | 11 de 25 | 20 | 3 | 5 | 0,8000 | 0,4472 | +0,3528 |
| 28 | 20 de 25 | 0 | **20 de 25** | 0 | 11 de 25 | 20 | 3 | 5 | 0,8000 | 0,4472 | +0,3528 |
| 29 | 20 de 25 | 0 | **20 de 25** | 0 | 11 de 25 | 20 | 3 | 5 | 0,8000 | 0,4520 | +0,3480 |
| 30 | 21 de 25 | 0 | **21 de 25** | 0 | 13 de 25 | 21 | 3 | 6 | 0,8400 | 0,4734 | +0,3666 |

`W = 0,5d` nao aparece como coluna nesta tabela; onde ele aparece, na secao 5, vai marcado com
`*` (`RC-T-106` achado 3).

### 4.1 A terceira leitura nunca se separou da primeira, e digo por que

**`degeneradas(p) = 0` nos 26 pisos.** A leitura literal e a nao-degenerada sao **identicas em
todo o eixo varrido**, e a distincao que as Instrucoes secao 4 exigem — e que existe por boa
razao — nao teve objeto aqui. O motivo e aritmetico e verificavel: uma grade e degenerada em
`p` sse `max_W mediana_t n < p`, e o **menor** desses 25 maximos e `76` (`S15`, `S17`),
enquanto o teto do eixo e `30`. Para a primeira grade degenerar, o piso teria de passar de
`76`.

Isso nao torna a exigencia errada — torna-a **nao exercida**, e digo em vez de deixar parecer
que a leitura governante trabalhou. Consequencia direta: `f_obs(p)` tem denominador `25` nos 26
pisos, e a nao-monotonia que a montagem previu para a fracao nao-degenerada **nao ocorreu** —
nao porque a previsao fosse errada, mas porque nenhuma grade saiu do denominador.

### 4.2 Onde a curva se move — e o maior salto do eixo inteiro esta em `9 -> 10`

Dos 25 passos do eixo, **17 nao movem a contagem**. Os 8 que movem:

| passo | antes | depois | salto | grades que entram |
|---|--:|--:|--:|---|
| 6 → 7 | 7 | 8 | +1 | `S8` |
| 7 → 8 | 8 | 9 | +1 | `S12` |
| **9 → 10** | **9** | **14** | **+5** | **`G3`, `S11`, `S15`, `S17`, `S22`** |
| 10 → 11 | 14 | 15 | +1 | `G1` |
| 16 → 17 | 15 | 16 | +1 | `S18` |
| 17 → 18 | 16 | 18 | +2 | `S19`, `S21` |
| 20 → 21 | 18 | 20 | +2 | `S1`, `S2` |
| 29 → 30 | 20 | 21 | +1 | `G2` |

**O maior salto de toda a varredura e `9 -> 10`, de `+5`. O segundo maior e `+2`, e ocorre
duas vezes.** Nenhum outro passo dos 25 move mais de duas grades.

**Isto responde a pergunta do enunciado — `10` ocupa na curva uma posicao distinguivel? Em
contagem de grades, sim: `10` esta imediatamente acima do maior degrau do eixo nessa unidade
(`+5` de 25; sem `G3`, `+4` contra `+2`). Em episodios, nao: o passo `9 -> 10` e de magnitude
1 (`3 -> 2`), como os outros dois movimentos do eixo.** *(Resposta corrigida em 2026-10-02; a de
2026-08-27 era "Sim, e ela e a posicao mais fragil do eixo", sem unidade — secao 16, errata E5,
com os comandos.)* `10` e o menor piso em que a contagem alcanca `14`, e
esta imediatamente **acima** da unica descontinuidade grande da curva em contagem de grades. A
assimetria, nessa unidade, e medida:

- **um degrau para baixo** (`10 → 9`) custa **5 grades**, de `14` para `9` — a maior perda
  possivel em um unico passo em qualquer ponto do eixo;
- **um degrau para cima** (`10 → 11`) ganha **1 grade**, e depois a curva fica **plana por
  seis pisos** (`11` a `16`, todos `15`);
- para perder 5 grades subindo, seria preciso ir de `10` ate `30` inteiro — e ai a contagem
  **sobe** 7, nao cai.

As cinco grades que entram em `9 → 10` sao exatamente as cinco com `mediana_t n(argmax) = 9`
que `RC-T-116` achado 1 nomeia (`G3`, `S11`, `S15`, `S17`, `S22`), `S15` inclusa — a testemunha
do `passou` de `RES-T-116` secao 3.2. Isso e **reproducao** do achado 1, nao achado meu. Que
esse degrau e o **maior dos 25 passos** tambem **nao e informacao nova**: pela secao 1.2, sai
das mesmas 25 medianas ja impressas em `medicao.txt` de T-116, cinco das quais empatam em `9`.
O que a entrega acrescenta e a comparacao escrita com os outros passos, com o denominador da
secao 9, item 3 (duas fontes). *(Corrigido em 2026-10-02; o texto de 2026-08-27 dizia "o que e
novo e que agora se sabe que esse degrau e o maior de 25, e nao apenas 'um degrau'" — secao 16,
errata E6.)*

O maior plato do eixo tem **8 passos**, pisos `21` a `29`, na contagem `20 de 25`.

### 4.3 As duas leituras nunca divergiram

`(b)` = `C1_p` mais a guarda `m >= 3` de `RES-T-106` secao 1.4. Medido nos 26 pisos: **(a) e
(b) coincidem grade a grade em TODOS os 26**, literal e nao-degenerada. `pisos em que (a) e (b)
divergem: NENHUM dos 26`. A guarda nao acrescentou nem tirou grade em piso nenhum — a mesma
coincidencia que `RES-T-116` secao 3.1 registrou no piso `10`, agora medida em todo o eixo.

### 4.4 Janelas, episodios e gargalo misto — porque `20 de 25` nao sao 20 achados

As 25 grades nao sao independentes (secao 1.3). Por isso, em cada piso:

- **janelas distintas** = a propria contagem (cada grade positiva e uma janela);
- **episodios distintos** = corridas maximais de indices **consecutivos** de `S` positivas.
  A operacionalizacao esta declarada no codigo antes de rodar, e reproduz o `2` publicado em
  `RES-T-116` secao 3.3 no piso `10` (bloco `S6..S17` mais a isolada `S22`); `G1`, `G2` e `G3`
  ficam de fora da conta porque `G3` **contem** todas as `S`;
- **a contagem de episodios NAO e monotona**, e essa e a informacao barata que a montagem
  mandou colher: `4` nos pisos `5` e `6` → `3` em `7` a `9` → **`2` em `10` a `20`** → `3` em
  `21` a `30`. Em pisos baixos o bloco esta partido (`{S6,S7}`, `{S9,S10}`, `{S13,S14}`,
  `{S16}`); em `10` ele se solda num bloco unico; acima de `21` reabre um segundo bloco quando
  `S1` e `S2` entram;
- **gargalo misto entre as positivas** (`RC-T-116` achado 4): `2` no piso `5`, `5` do piso `10`
  ao `29`, `6` no piso `30`. Nessas grades `A` do argmax e distancia entre dois estados, nao
  faixa dinamica de uma janela. As 6 mistas do corpus sao `G2`, `G3`, `S8`, `S9`, `S10`, `S11`
  — reproducao do achado 4.

### 4.5 A forma do conjunto admissivel ao longo do eixo

**Contiguo em 25 de 25 e sufixo em 25 de 25, nos 26 pisos.** Isso e consequencia da monotonia
de `mediana_t n` em `W`, que verifiquei — nao supus — em `25 de 25` nesta rodada. A clausula
**prefixo** cai monotonicamente com o piso: `11 de 25` em `p=5`, `5 de 25` em `p=10`, `0 de 25`
a partir de `p=18` — e ela e satisfeita **apenas por vacuidade**, pelas grades saturadas, como
`RES-T-116` secao 4.1 ja media no piso `10`. Saturadas por piso: `11` em `5`, `5` em `10`, `0`
a partir de `18`.

## 5. Os 25 numeros que determinam a curva inteira

N0 dedutivo, declarado pela montagem (Instrucoes secao 5) e **verificado** aqui: o argmax de `A`
nao depende do piso, logo ele e reprovado em `p` sse `mediana_t n(argmax) < p`, e a curva
literal e a **funcao de distribuicao empirica acumulada** destes 25 numeros. Este e o artefato
mais reutilizavel da tarefa. **As 25 medianas ja estavam impressas** em `medicao.txt` de T-116,
uma por bloco de grade (25 conferidas, 25 iguais, 0 divergentes — secao 1.2, camada 3); o que
esta secao faz e **reuni-las em uma coluna**. Lendo o cabecalho da tabela de sintese daquele
arquivo (linha 661), ela nao traz coluna de mediana — isto e leitura de uma linha, nao busca.
As outras colunas da tabela abaixo (`max_W mediana_t n`, `A(argmax)`, `min_t s`, `m`):
`RC-T-119` achado 1 afirma que saem das mesmas tabelas por grade e confere a linha `G1`; esta
volta **nao** as conferiu. *(Frase corrigida em 2026-10-01; original na secao 15, errata E2.)*

Tabular em [`outbox/tabelas/grades_medianas.csv`](tabelas/grades_medianas.csv).

| grade | argmax `A` | `mediana_t n(argmax)` | `max_W mediana_t n` | gargalo misto | `A(argmax)` | `min_t s` | `m` |
|---|--:|--:|--:|:-:|--:|--:|--:|
| G1 | 0,5 * | **10** | 100,5 | nao | 7,6949 | 5,9 | 5 |
| G2 | 3 | 29 | 80 | SIM | 124,0000 | 0,1 | 5 |
| G3 | 1 | **9** | 87 | SIM | 505,0000 | 0,1 | 19 |
| S1 | 2 | 20 | 80 | nao | 8,5833 | 1,2 | 5 |
| S2 | 2 | 20 | 84 | nao | 4,0833 | 1,2 | 5 |
| S3 | 3 | 33 | 88 | nao | 4,2759 | 2,9 | 5 |
| S4 | 3 | 33 | 91 | nao | 4,0000 | 2,8 | 5 |
| S5 | 3 | 32 | 93 | nao | 4,3571 | 1,4 | 5 |
| S6 | 0,5 * | 4 | 93 | nao | 4,0000 | 1 | 5 |
| S7 | 0,5 * | 3 | 93 | nao | 4,0000 | 1 | 4 |
| S8 | 1 | 6 | 88 | SIM | 32,0000 | 0,1 | 5 |
| S9 | 1 | 4 | 88 | SIM | 32,0000 | 0,1 | 4 |
| S10 | 1 | 3 | 88 | SIM | 32,0000 | 0,1 | 3 |
| S11 | 2 | **9** | 77 | SIM | 95,0000 | 0,1 | 5 |
| S12 | 2 | 7 | 77 | nao | 95,0000 | 0,1 | 5 |
| S13 | 2 | 4 | 77 | nao | 95,0000 | 0,1 | 4 |
| S14 | 2 | 3 | 77 | nao | 95,0000 | 0,1 | 3 |
| S15 | 3 | **9** | 76 | nao | 95,0000 | 0,1 | 5 |
| S16 | 2 | **0** | 76 | nao | 482,0000 | 0,1 | 2 |
| S17 | 3 | **9** | 76 | nao | 505,0000 | 0,1 | 5 |
| S18 | 3 | 16 | 79 | nao | 505,0000 | 0,1 | 5 |
| S19 | 3 | 17 | 86 | nao | 505,0000 | 0,1 | 5 |
| S20 | 10 | 100 | 100 | nao | 1,8248 | 13,7 | 5 |
| S21 | 0,5 * | 17 | 100 | nao | 6,3125 | 8 | 4 |
| S22 | 0,5 * | **9** | 100 | nao | 5,5250 | 8 | 4 |

Os 14 valores distintos de `mediana_t n(argmax)`, em ordem: `0, 3, 4, 6, 7, 9, 10, 16, 17, 20,
29, 32, 33, 100`. **O valor `9` aparece 5 vezes — a maior multiplicidade da lista — e o valor
imediatamente seguinte e `10`.** Essa e a forma fechada do salto de `+5` da secao 4.2: a curva
salta de 5 exatamente ao cruzar de `9` para `10` porque cinco das 25 medianas empatam em `9`.

**Verificacoes de N0, por percurso independente sobre esta tabela** (o teste que as Instrucoes
secao 5 mandam usar para distinguir bug de fenomeno):

| propriedade | resultado |
|---|---|
| curva literal nao-decrescente em `p` | **SIM**, nos 25 passos |
| curva literal = EDF dos 25 numeros acima | **26 de 26 pisos identicos** |
| `degeneradas(p)` = EDF dos 25 valores `max_W mediana_t n` | **26 de 26 pisos identicos** (todos zero) |
| `mediana_t n` nao-decrescente em `W` | **25 de 25**, recomputada nesta rodada |
| `n` nao-decrescente em `W` instante a instante | **25 de 25** |
| divergencia argmax cheio × arredondado | **0 de 25**, independente de `p` |

**Nenhuma propriedade dedutiva falhou.** Se alguma tivesse falhado, seria anomalia valendo mais
que o resto da tarefa (Instrucoes secao 5); nao foi o caso, e digo isso em vez de deixar o
silencio parecer verificacao.

## 6. Cross-check de percurso — e ele era exigido

Instrucoes secao 8: *"se voce em vez disso rodar `medirGrade` 26 vezes, os numeros tem de ser
IDENTICOS; se nao forem, ha estado compartilhado e isso e anomalia"*. **Rodei os dois.**

- **PERCURSO A (governante, o usado no resultado):** as 25 grades medidas **uma** vez, os 26
  pisos derivados sobre o resultado. `87 ms`;
- **PERCURSO B (cross-check):** `medirGrade` rodado **26 x 25 = 650** vezes, com o piso fechado
  por closure. `1.044 ms`;
- **campos comparados: 26 x 25 x 9 = 5.850. Divergentes: 0.**

Nenhum estado compartilhado. O ganho de `12,0x` no tempo (`1044 / 87`) e efeito colateral, nao
objetivo: correcao antes de tempo (papel, secao 5), e a correcao aqui e a igualdade dos dois
percursos.

*(Tempos corrigidos em 2026-10-02: sao os que a saida pinada imprime, linha 335 de
`outbox/tabelas/medicao-piso.txt`. O texto de 2026-08-27 dizia `106 ms`, `1.069 ms` e `10,1x`,
que nao aparecem nessa saida — secao 16, errata E4. Sao tempos de parede de uma execucao so, sem
estado da maquina declarado: nao servem de base de custo para outra tarefa.)*

## 7. N1 — o modelo nulo, medido em cada um dos 26 pisos

Permutacao identica a `RES-T-116` pre-registro 1.8: dentro de cada instante `t`, os sete
`s(W,t)` sao embaralhados **entre** os `W`; **`n` — e portanto `C1` — permanece REAL**, porque
e a estrutura de `C1` que esta sob teste. `mulberry32`, seeds `1..200`, Fisher-Yates,
`SEEDS = 200`.

**A permutacao rodou UMA vez, nao 26** (Instrucoes secao 6): um passe de `25 x 200` da, por
seed, um argmax permutado, e a admissibilidade dele em cada piso e so uma comparacao.
`theta(grade, 10)` reproduz a coluna `theta` de `RES-T-116` secao 3 **grade a grade, nas 25**
— parte do ground truth (GT-3), e o programa aborta se falhar. Eixo completo em
[`outbox/tabelas/theta_por_grade.csv`](tabelas/theta_por_grade.csv).

`delta(p) = f_obs(p) - <theta(p)>`, com `<theta>`, `sigma`, min e max sobre as 25 grades:

- **`delta > 0` nos 26 pisos**, de `+0,0948` (`p=6`) a `+0,3886` (`p=21`);
- **`|delta| >= 0,10`, o limiar de legibilidade de `RES-T-116`, em 25 dos 26.** A unica
  excecao e **`p = 6`, com `delta = +0,0948` — INDISTINGUIVEL DE ZERO** pelo criterio herdado.
  Registro isso porque e o unico ponto do eixo em que o nulo alcanca o observado, e ele fica
  logo abaixo da regiao onde a curva comeca a se mover;
- `<theta>` cresce monotonicamente com o piso, de `0,1780` a `0,4734`: quanto mais alto o piso,
  mais `W` reprovados existem, e mais facil e o argmax permutado cair num deles. **`delta` nao
  cresce junto** — ele sobe ate `p=11`, oscila, e o maximo esta em `p=21`;
- **`theta = 0` por SATURACAO contra `theta = 0` por MEDICAO, contado em cada piso:** `11` por
  saturacao em `p=5`, `5` em `p=10`, **`0` a partir de `p=18`**; e **`zeros por medicao = 0` em
  TODOS os 26 pisos**. Nenhum zero deste corpus e medicao — todos sao vacuidade, e desaparecem
  quando a saturacao desaparece. `RES-T-116` secao 5.1 registrou isso para as cinco do piso
  `10`; aqui esta em todo o eixo.

**O recuo de `RC-T-116` achado 2 e vinculante e vale em todos os 26 pisos, nao so no `10`:**
`delta` discrimina contra o nulo de rotulo permutado, e **nao** contra a explicacao rival de
`RES-T-116` secao 7.1. Em 11 das 14 positivas do piso `10` o `A` do argmax e uma divisao pelo
minimo `0,1 h`, o piso de resolucao de `horas()`, e a ocupacao baixa da janela produz **os dois
lados** da coincidencia — `mediana_t n` baixa (logo `C1` reprova) e `s` no piso de resolucao
(logo `A` explode). Um `delta > 0` e **predito** por essa explicacao e nao a exclui. **A minha
curva de `delta` e positiva nos 26 pisos, e isso NAO decide entre as duas leituras.** `T-118` e
a tarefa que decide entre elas, e nao e esta.

**Os controles do papel secao 4 — shuffle, jitter `sigma = 0,1`, sensibilidade a binning — NAO
se aplicam**, e digo em vez de omitir: nao ha medicao de dependencia nesta tarefa, nem
correlacao, nem informacao mutua, nem `R2`, nem qui-quadrado. O unico controle estocastico e
N1, de permutacao de rotulo.

**Sobre o piso de 20 seeds do papel:** `SEEDS = 200` e o valor de `RES-T-116`, e usa-lo e o que
torna `theta(grade, 10)` comparavel celula a celula. Com `M = 200`, o percentil extremo
resolvivel e `1 - 1/200 = p99,5`; nao afirmo nada acima disso.

## 8. Anomalias, reportadas antes de interpretar (papel, secao 7)

### 8.1 `RES-T-116` secao 7.4 afirma `0 de 25` no segundo colocado, e a saida bruta do proprio instrumento diz `1 de 25`

**Esperado:** `RES-T-116` secao 7.4 se chama *"O argmax cheio e o arredondado NUNCA divergiram"*
e afirma *"divergencia em **0 de 25** grades, **no argmax e no segundo**"*.

**Observado:** medi `0 de 25` no argmax — confere — e **`1 de 25` no segundo**: `S21`, com
segundo em precisao cheia `W = 10d` e segundo pela `A` arredondada `W = 5d`.

**Por que e estranho:** o numero que contradiz a prosa esta dentro do artefato que a prosa
acompanha. `bundle/arquivos/research/tarefas/T-116/outbox/tabelas/medicao.txt`, **linha 626**,
no bloco de `S21`, imprime literalmente `DIVERGENCIA cheia x arredondada no argmax: nao | no
segundo: **SIM**`. Comando: `grep -n "DIVERGENCIA.*SIM"
bundle/arquivos/research/tarefas/T-116/outbox/tabelas/medicao.txt` — **uma** linha, a 626.

**O teste que distingue bug de fenomeno, e ja o rodei:** o agregado da secao 4 daquele arquivo
conta `res.filter(r => r.m.argmax !== r.m.argmaxRound)` — **so o argmax** —, e por isso o
`0 de 25` da tabela esta **certo**. O defeito e de prosa: a secao 7.4 estende ao segundo um zero
que a conta nao mede. Nao e bug de instrumento, e nao e fenomeno novo: e afirmacao sem lastro no
proprio output. `RC-T-116` reproduziu a saida byte a byte e nao apanhou este ponto.

**O que isso alcanca nesta curva: nada.** A contagem usa o **argmax**, e o segundo que reporto
em toda a tabela e o de precisao cheia, GOVERNANTE por `RES-T-116` pre-registro 1.5. A coluna
`2o inadmissivel` da secao 4 e imune. Registro porque anomalia nao se silencia, e proponho como
oportunidade em [`outbox/propostas.md`](propostas.md) — nao a corrijo, porque `RES-T-116` nao e
artefato desta tarefa e as Instrucoes secao 9 proibem toca-lo.

### 8.2 A leitura governante nunca se separou da literal — a exigencia das tres contagens ficou sem objeto

Ver secao 4.1. `degeneradas(p) = 0` nos 26 pisos, porque o menor `max_W mediana_t n` das 25
grades e `76` e o teto do eixo e `30`. Nao e defeito da exigencia; e o registro de que ela nao
trabalhou neste corpus, para que ninguem leia `contagem_nao_degenerada` como se tivesse sido
exercida.

### 8.3 Uma das 25 grades tem argmax com `mediana_t n = 0` e por isso e positiva em todo o eixo

`S16`: argmax `W = 2d`, `A = 482,0000`, `mediana_t n(2d) = 0`, `m = 2`. Como `0 < 5`, `S16` e
positiva no **primeiro** piso do eixo e continua positiva em todos os 26. Ela nunca pode sair da
contagem, em nenhum piso `>= 1`.

**Por que e estranho:** `C1` existe para rejeitar `W` sub-amostrado, e aqui ele rejeita um `W`
cuja janela esta literalmente vazia na maioria dos instantes — o comportamento **correto**. Mas
a consequencia e que uma das 25 contribui para a contagem por um motivo que nao tem nada a ver
com a escolha do piso: ela seria positiva com qualquer piso positivo. **O teste que distingue:**
`S16` e a **unica** com `mediana_t n(argmax) = 0` (secao 5); as outras 24 tem valor `>= 3` e
respondem ao eixo. Registro para que `21 de 25` no piso `30` nao seja lido como 21 grades
sensiveis ao piso.

### 8.4 O unico `delta` abaixo do limiar esta em `p = 6`

Ver secao 7. `delta(6) = +0,0948`, contra o limiar `|delta| >= 0,10` herdado de `RES-T-116`.
E o unico dos 26. Nao interpreto: registro que a legibilidade do nulo nao e uniforme no eixo, e
que ela falha do lado baixo, onde a saturacao e maxima (`10 de 25` saturadas em `p=6`).

## 9. Classificacao (papel, secao 8)

**Estado de execucao: `passou`. Rigor alcancado: R2.**

E aqui vem, ao lado do carimbo, o que ele nao vale:

- **`passou` significa apenas que a execucao satisfez o criterio pre-registrado** — os quatro
  blocos de ground truth conferiram (82 + 25 grades × definidor + 225 celulas + 3 pontos, com
  `0` divergentes em todos) e a varredura produziu os 26 pontos que o objetivo pede. **Nao e
  hipotese provada nem claim confirmado**, e nao promovo nada;
- **o criterio de morte NAO DISPARA, e esse nao-disparo nao e resultado.** Ele era sabido na
  montagem por `RC-T-116` achado 1 (secao 1.1). Uma tarefa que nao pode falhar pelo proprio
  criterio nao produz, ao nao falhar, informacao alguma. **Se esta entrega fosse lida como
  "passou, logo o piso 10 esta bem", a leitura seria falsa duas vezes:** o carimbo nao mede o
  piso, e a curva mede o oposto;
- **nao entrego nenhuma predicao que pudesse ter saido contra mim** (secao 1.4). Nao
  pre-registrei aposta propria, e nao vou inventar uma agora;
- **o `delta > 0` nos 26 pisos nao decide** entre `C1` interagir com a selecao e a explicacao
  rival de `RES-T-116` secao 7.1 (secao 7);
- **a transicao terminal nao e minha.** Entrego em `resultado_entregue`; quem pratica
  `--por-criterio-de-morte`, se for o caso, e o `revisor-critico`.

**O que esta entrega autoriza a dizer, e so isso:** sobre esta cadeia congelada, com este
instrumento, a contagem vai de `7 de 25` a `21 de 25` quando o piso vai de `5` a `30`; **em
contagem de grades**, o maior salto do eixo esta em `9 → 10` e vale `+5` de 25, contra `+2` do
segundo maior; sem `G3`, a grade que contem as 22 `S`, ele vale `+4` contra `+2` — exatamente o
dobro, nao mais que o dobro; **em episodios**, o passo `9 → 10` e de magnitude 1 e para baixo
(`3 → 2`), igual em magnitude aos outros dois movimentos do eixo; e `10` e o menor piso que
alcanca `14`, imediatamente acima dessa descontinuidade em contagem de grades. *(Frase corrigida
em 2026-10-02; a de 2026-08-27 dizia "mais que o dobro de qualquer outro", so em grades — secao
16, errata E5, com os comandos.)*

**O que, disso, e produto desta entrega — e o que ja estava nas fontes** *(paragrafo
acrescentado em 2026-10-01; errata E3 na secao 15)*. A frase acima descreve a curva; ela **nao**
diz que a curva e nova, e a versao de 2026-08-27 deixava essa leitura aberta ao declarar, na
secao 1.2, `23` pontos ineditos. Pela secao 1.2 reescrita, **nenhum dos 26 pontos e informacao
nova**: saem todos das 25 medianas ja impressas em `medicao.txt` de T-116.

O que a entrega acrescenta, com o denominador de cada afirmacao. **Denominador unico: as duas
fontes deste bundle anteriores a 2026-08-27 — `medicao.txt` de T-116 e `RC-T-116` — pela regra
e pelos controles da secao 4 de `conferencia-premissas-op508.txt`.** Nao procurei em nenhuma
outra fonte; *"em lugar nenhum"* nao e afirmacao que esta volta sustente (secao 10, item 10):

1. **os valores escritos para os pisos `21` a `30`** — 10 pisos. Novos como **valores
   publicados**, nao como informacao (dedutiveis das mesmas 25 medianas). Ocorrencias de
   `piso N` com `N` de `21` a `30` nas duas fontes: **0**; controle positivo: a mesma regra
   reencontra `piso 9` e `piso 20` em `RC-T-116` (saida, secao 4.1). Pelo mesmo criterio, os 11
   pisos `6`, `7`, `8` e `12` a `19` tambem nao tinham valor escrito, mas estavam declarados
   varridos;
2. **a verificacao da identidade EDF por percurso independente** (secao 5: 26 de 26 pisos).
   Linhas com `EDF` ou `distribuicao empirica` nas duas fontes: **0 e 0** (saida, secao 4.2);
3. **a posicao do `9` entre as multiplicidades — e nao a multiplicidade em si.** `OP-508` e
   `RC-T-119` listam como novo *"a leitura de que `9` tem multiplicidade `5`"*; a medicao desta
   volta **contraria** essa redacao e eu sigo a medicao (papel, secao 9.1): as cinco grades com
   mediana `9` ja estao nomeadas em `RC-T-116` achado 1 (linha 74 do parecer, leitura), e a
   propria secao 1.2 desta entrega ja as listava como reproducao. O que a entrega acrescenta e
   a comparacao com os outros 13 valores: `5` e a **maior** multiplicidade da lista, contra `3`
   da segunda maior (valores `3` e `4`) — saida, secao 1, bloco de multiplicidades. Linhas com a
   palavra `multiplicidade` nas duas fontes: **0 e 0**;
4. **as colunas derivadas por piso, fora do piso `10`** (`theta`, `delta`, saturadas,
   episodios, gargalo misto). Aqui o que tenho e **leitura, nao busca**: `medicao.txt` de T-116
   cita `piso` seguido de numero em 1 linha, e o numero e `10` (saida, secao 4.1), entao leio
   as 30 linhas com `theta` e as 28 com `saturada` daquele arquivo como sendo do piso `10`;
   `RC-T-116` publica `f_obs = 0,3600` no piso `9` (linha 87, leitura) e nao publica `theta`
   (0 linhas). `episodios` tem 0 linhas nas duas fontes, e o `2` do piso `10` que a secao 4.4
   reproduz vem de `RES-T-116` secao 3.3, que **nao** esta neste bundle.

**Datado:** tudo acima vale para o que existia em 2026-08-27 nas duas fontes nomeadas. `T-117`,
`T-118`, `T-120`, `T-122`, `T-123` e `T-125`, da mesma linhagem, estao fora do bundle desta
volta e **nao foram lidas**; o que publicaram depois nao entra nesta conta.

**Contra este mesmo paragrafo continua aberto o achado 2 de `RC-T-119`** (`maior`): o *"mais
que o dobro de qualquer outro"* da frase de cima, e o titulo deste documento, estao na unidade
`grades`, que a secao 1.3 declara nao ser contagem de evidencia independente. O diretor
escreveu *"e nada alem"* e esta volta **nao o conserta** — secao 10, item 9. *(Nota de
2026-10-02: o conserto veio na terceira volta — secao 16, errata E5. Este paragrafo fica como
registro de 2026-10-01.)*

**O que NAO autoriza:** que `10` deva mudar, que deva permanecer, que `9` ou `11` sejam
melhores, que `14/25` seja uma taxa, ou que a curva se estenda a qualquer corpus que nao seja
esta cadeia. O enunciado da tarefa e explicito: a curva **autoriza discutir** se `10` deve
mudar; nao decide. Trocar o piso, remover `C1`, fundir `C1` com `C2` ou mexer em
`janelaRecenteDias` e implementacao, de outra tarefa e de outro papel.

## 10. Limitacoes e o que ficou fora do escopo

1. **Corpus unico e congelado.** Uma cadeia, 1.296 linhas, 114 tarefas, 25 grades. Nao ha
   segunda realizacao, e nao pode haver: o replay e determinista de proposito, para ser
   comparavel celula a celula com T-114 e T-116;
2. **as 25 grades nao sao 25 medicoes independentes** (secao 1.3 e 4.4). Nao computei
   `p`-valor em piso nenhum, pela mesma razao que `RES-T-116` secao 5 e `RES-T-114` secao 5:
   nao existe denominador honesto;
3. **`A` esta declaradamente quebrada como regua** (secao 1.3). A curva e sobre `A` porque `C3`
   maximiza `A`;
4. **o regime da janela e um transiente de retomada de parada** (`RC-T-114` achado 1). Quanto
   mais alto o piso, mais a contagem depende de janelas cheias, e a plenitude aqui e artefato
   desse transiente. **Isso alcanca a metade alta do eixo mais do que a baixa**, e e a
   limitacao que eu mais gostaria de ver testada em outro corpus;
5. **o eixo para em `30`.** Nao sei onde a curva satura; sei que a primeira grade so degeneraria
   acima de `76` (secao 4.1). Escolher `5..30` foi decisao do enunciado, nao medicao;
6. **a operacionalizacao de `episodios`** e minha, declarada no codigo antes de rodar, e
   calibrada para reproduzir o `2` publicado no piso `10`. Outra regra razoavel (por exemplo,
   contar `G1`/`G2` como episodios proprios) daria outros numeros. Publico a regra junto com o
   numero;
7. **nao rodei `research/ferramentas/retrospectiva.js`**, como as Instrucoes secao 10 exigem —
   ele grava `research/projecoes/retrospectiva-<data>.md` no fim de `main()`, e uma projecao nova
   seria efeito colateral fora da outbox. Ele entrou como **leitura**. Registro o que li nele,
   porque e o codigo vivo que herdaria qualquer decisao sobre o piso: o bloco `LIMIARES` carrega
   `passagensRecentesMin: 5` (**linha 84**), com o comentario da **linha 83**: *"Piso de amostra:
   media sobre menos de 5 fechamentos nao e taxa, e ruido de uma tarefa so"*; e
   `janelaRecenteDias: 2` na **linha 78**. Comando: `grep -n
   "passagensRecentesMin\|Piso de amostra\|janelaRecenteDias"
   bundle/arquivos/research/ferramentas/retrospectiva.js`. Esse `5` e um piso **independente**
   do de `C1` e coincide com o extremo inferior do eixo varrido. **Nao afirmo relacao entre os
   dois** — registro a coincidencia, que e leitura e nao medicao;
8. **nao medi nada sobre `Q`, `C2` ou `C3` fora do que o replay ja calcula.** `T-117` e `T-118`
   sao as tarefas vivas sobre essas frentes, e ler entrega em curso importaria numero sem
   parecer para dentro desta medicao;
9. **(acrescentado em 2026-10-01) os achados 2 e 3 de `RC-T-119` continuam SEM conserto.** A
   segunda volta foi reaberta pelo diretor com escopo literal *"e nada alem"* das secoes 1.2, 5
   e 9 (evento `000010`). Ficam como estavam: **achado 2 (`maior`)** — o `+5` de `9 -> 10` esta
   em contagem de grades; na unidade `episodios` da propria secao 4.4 o passo `9 -> 10` e de
   magnitude 1 e para baixo (`3 -> 2`), e sem `G3` o salto e `+4` contra `+2`. Ele alcanca o
   **titulo**, a secao 4.2 (*"a posicao mais fragil do eixo"*) e a frase *"mais que o dobro de
   qualquer outro"* da secao 9; **achado 3 (`menor`)** — os tempos `106 ms`, `1.069 ms` e
   `10,1x` das secoes 6 e 11 nao sao os da linha 335 de `medicao-piso.txt`. Os numeros dos dois
   achados sao do parecer; **nao os remedi**. Lendo a copia congelada de `RC-T-119`, o parecer
   esta `estado: resolvida` (linha 9): hoje nenhum parecer aberto carrega os dois. Proposto como
   oportunidade em [`outbox/propostas.md`](propostas.md). *(Nota de 2026-10-02: os dois
   achados foram consertados na terceira volta, com os numeros reproduzidos por comando — secao 16,
   erratas E4 e E5. O texto deste item fica como registro de 2026-10-01.)*;
10. **(acrescentado em 2026-10-01) o denominador das afirmacoes de novidade sao duas fontes.**
    A lista da secao 9 foi procurada em `medicao.txt` de T-116 e em `RC-T-116`, e so nelas.
    Ficaram fora: `RES-T-116`, `RES-T-106`, `RES-T-114`, `RES-T-072` e os pareceres deles
    (excluidos na montagem desta volta), e as seis tarefas posteriores da linhagem. Tambem a
    frase da secao 4.2 *"o que e novo e que agora se sabe que esse degrau e o maior de 25"* e
    afirmacao de novidade, esta **fora** dos tres trechos do escopo e ficou como estava: pela
    secao 1.2, ela e dedutivel das 25 medianas ja impressas. O mesmo vale para o subtitulo da
    secao 4, *"o produto desta tarefa"*: leia-se "a tabela que a tarefa pediu", nao "informacao
    que nao existia". *(Nota de 2026-10-02: as duas frases foram corrigidas no lugar na terceira
    volta — secao 16, errata E6. O texto deste item fica como registro de 2026-10-01.)*

## 11. Transferencia (papel, secao 8)

**A estrutura abstrata deste resultado se aplica a outra frente? SIM.**

**A estrutura abstrata:** *quando um criterio de aceitacao e um limiar sobre uma estatistica
discreta, a sensibilidade do veredito ao limiar nao e uma propriedade do limiar — e a funcao de
distribuicao empirica acumulada dos valores da estatistica nos pontos avaliados. Varrer o
limiar e gratuito depois de medir uma vez (aqui, `12,0x` mais barato que remedir, pelos tempos
da linha 335 de `medicao-piso.txt`; dizia `10,1x` ate 2026-10-02, errata E4), e o que a
varredura revela e onde estao os EMPATES: um limiar pousado imediatamente acima de uma
multiplicidade alta e maximamente fragil para baixo e maximamente estavel para cima.*

**Frentes candidatas neste repositorio, com o custo real:**

| frente | limiar | custo de varrer |
|---|---|---|
| `C2` sobre a cobertura (`RES-T-114`) | `cobertura mediana <= 0,5` | baixo — `medir-c2-selecao.js` ja calcula a cobertura por `(grade, W)`; a varredura e derivacao, como aqui. **Diferenca**: a cobertura e continua, nao discreta, entao a EDF nao tem empates exatos e a estrutura pode nao morder |
| a guarda `m >= 3` (`RES-T-106` secao 1.4) | `3` | muito baixo — `m` ja esta em toda tabela deste bundle, e assume 7 valores em `0..5`. Empates altos sao garantidos |
| `LIMIARES.passagensRecentesMin: 5` de `retrospectiva.js` | `5` | medio — exige rodar o codigo vivo, o que **esta proibido nesta tarefa** e teria de ser tarefa propria com bundle proprio |
| o limiar de legibilidade `|delta| >= 0,10` | `0,10` | baixo — os `delta` dos 26 pisos ja estao em `curva_piso_c1.csv`, e a secao 8.4 ja mostra que `p=6` e o unico ponto que o cruza |

**Risco de falsa analogia, declarado:** a estrutura so morde quando a estatistica e **discreta e
com empates**. `mediana_t n` e contagem inteira, e por isso cinco grades empatam exatamente em
`9`. Cobertura mediana e `delta` sao continuos: a EDF deles nao tem degraus altos, e a
varredura provavelmente devolveria curva suave sem ponto distinguivel — o que seria resultado
util, mas nao **este** resultado. Aplicar a leitura *"o limiar esta ao lado de um precipicio"* a
um limiar continuo seria transferir a conclusao junto com a estrutura, e a conclusao nao
transfere. **Transferencia gera hipotese, nao prova.**

## 12. Propostas

Tres, em [`outbox/propostas.md`](propostas.md). Eu **proponho**; quem cria e o revisor (papel,
secao 9.5), e nao julgo o que propus.

1. **oportunidade, `defeito`/`divergencia-nao-comparada`, `papel-alvo: planejador`** — o
   criterio de morte de `T-119` foi escrito contra um numero que a MESMA revisao que criou a
   tarefa (`RC-T-116`) ja tinha medido como falso. E a proposta que as Instrucoes secao 2
   obrigam;
2. **oportunidade, `defeito`/`divergencia-nao-comparada`, `papel-alvo: revisor-critico`** — a
   anomalia da secao 8.1: `RES-T-116` secao 7.4 afirma `0 de 25` no segundo e a linha 626 do
   proprio output imprime `SIM`;
3. **tarefa, `plataforma`** — varrer a guarda `m >= K` como esta tarefa varreu o piso, com
   criterio de morte declarado. Vem da secao 4.3: as leituras (a) e (b) nunca divergiram em
   nenhum dos 26 pisos, e o eixo da guarda e o que ninguem varreu.

O `--papel-alvo` nao entra sozinho no comando que `propor.js confirmar` sugere (ele monta so
`--tipo` e `--classe`): o revisor precisa acrescenta-lo a mao, e por isso cada bloco o declara
em campo proprio e o repete no `porque`.

**Acrescentado em 2026-10-01 (segunda volta):** as tres propostas acima foram decididas em
`RC-T-119` (duas encaminhadas, a terceira recusada com motivo). A segunda volta propoe **uma**,
a de numero 4 em `node research/ferramentas/propor.js listar --task-dir research/tarefas/T-119`:
oportunidade, `defeito`/`residuo-de-conserto`, `papel-alvo: revisor-critico` — os achados 2 e 3
de `RC-T-119` continuam sem conserto com o parecer ja fechado. Eu proponho; nao confirmo.

## 13. Preflight

`npm run research:preflight` (que roda `research:validate` → `node research/ferramentas/validar.js`):
**PASSOU: 4382 documentos, 4382 IDs**, rodado depois de gravar os seis artefatos da secao 14 e as
propostas. Nada falhou, e portanto nada foi consertado nem registrado como oportunidade de
preflight.

## 14. Artefatos

| arquivo | `sha256` | bytes |
|---|---|--:|
| `outbox/codigo/varrer-piso-c1.js` | `7ea27633a8063bc65d8d468b22d795477df838a4bf9c6c69eb2d98035673ccc8` | 51.200 |
| `outbox/tabelas/medicao-piso.txt` | `9b5033c546e39fbd07473678ef23e3fc1843fd10e2e1ec680550f117a78c62c6` | 25.535 |
| `outbox/tabelas/curva_piso_c1.csv` | `123e0860f19c3728995a94687a94ac4e50700e7a2fef6a85f5d516d789a257fd` | 4.541 |
| `outbox/tabelas/grades_medianas.csv` | `1cacc0725977294830b7582511a543959fbe75eb8515bf9082e5e43b309d9de3` | 3.016 |
| `outbox/tabelas/theta_por_grade.csv` | `4541fe79280fb553549be4f951c31a10e00e86747f73bb20d24d7fe6b4fc09c4` | 6.043 |
| `outbox/tabelas/grade_x_piso.csv` | `6fec16b344f82f90c5d014df117e1e6f927dca4b3611ffa86854593d0835a89a` | 30.715 |

Comando: `sha256sum outbox/codigo/varrer-piso-c1.js outbox/tabelas/*`.

## 15. Errata e segunda volta — 2026-10-01

Esta secao e de `agente-4`, executor da **segunda volta**. As secoes 1 a 14 sao de `agente-1`,
de 2026-08-27, e a primeira pessoa nelas e dele; so os trechos marcados com a data de
2026-10-01 (secoes 1.2, 5, 9, e itens 9 e 10 da secao 10) e esta secao sao desta volta.

### 15.1 Por que o documento voltou, e o que esta volta NAO e

`RC-T-119` (achado 1, `bloqueante`) e `OP-508` mediram que a contabilidade do que e novo estava
errada em dois trechos; a tarefa foi bloqueada e depois reaberta pelo diretor no evento de
sequencia 10 (`grep -n "^sequencia\|^estado_destino\|^ator" eventos/000010-tarefa-transicao.md`,
da pasta da tarefa: `sequencia: 10`, `estado_destino: contexto_pendente`, `ator: agente-1`; o
texto do escopo chegou a mim verbatim pela secao 2 das Instrucoes do bundle). Escopo: *"sem
remedir, reescrever a secao 1.2 ... corrigir a frase da secao 5; trocar na secao 9 o produto
declarado ... e nada alem"*.

**Esta volta nao mede nada.** Nao rodei `varrer-piso-c1.js`, nao li a cadeia congelada, nao
toquei em nenhum dos seis artefatos da secao 14. O estado de execucao (`passou`) e o rigor
(`R2`) da secao 9 sao os da medicao de 2026-08-27 e **nao mudam** por esta volta. O que esta
volta fez, classificado a parte: **conferencia de duas premissas (as duas se sustentam, com uma
ressalva na segunda) e correcao de prosa em tres trechos**. Isso nao e resultado cientifico, nao
promove nada e nao torna a entrega mais forte — torna menor o que ela declara ter produzido.

**Dois bundles, declarados.** O `bundle_id` do front matter,
`bundle:49f45be2-68b5-4c9d-92ec-40d970c1de2d`, e o da medicao de 2026-08-27 e fica onde esta. A
segunda volta foi executada sob `bundle:20351c51-8f8b-4a57-8b12-c10518f9e1fb` (8 fontes
congeladas; `contexto_sha256 f866fb12caf08de42b6d81e154b3242618e1667f8b006f0aba5dd2b14ebbbfc5`,
conferido no aceite por `sha256sum bundle/contexto.md`). **Contaminacao, declarada:** eu montei
o bundle desta volta (etapa 0) e depois o executei; a montagem leu `RC-T-119` e `OP-508`, com
o conserto ja redigido, antes de eu conferir qualquer premissa.

**O criterio de morte de `tarefa.md`** segue como na secao 1.1: nao pode disparar (`OP-506`) e o
nao-disparo nao e evidencia. Esta volta nao o reavaliou.

### 15.2 O criterio de morte DESTA volta — o de `OP-508` — e o veredito

| gatilho de `OP-508` | medido | veredito |
|---|---|---|
| 1. qualquer uma das 25 medianas extraidas de `medicao.txt` de T-116 divergir de `grades_medianas.csv` | **25 conferidas, 25 iguais, 0 divergentes** | **NAO DISPARA** |
| 2. a leitura literal de `RC-T-116` nao dizer `5 a 20` com `contagem(5) = 7` e `contagem(20) = 18` | `5 a 20` em 2 linhas (271, 285); `**7** (piso 5)` e `**18** (piso 20)` na linha 286; `curva_piso_c1.csv` tem `7` e `18` | **NAO DISPARA** |

Fonte das duas linhas: `outbox/tabelas/conferencia-premissas-op508.txt`, secoes 1 e 3. Os dois
gatilhos foram pre-registrados em `OP-508` (2026-08-27) e repetidos na secao 3 das Instrucoes
antes de eu rodar; nao acrescentei criterio proprio.

**A ressalva, que e achado contra a redacao do conserto e nao contra a premissa.** `RC-T-119` e
`OP-508` escrevem *"sao 16 dos 26 pisos"*. O gatilho 2 pergunta so por `5 a 20`, `7` e `18`, e
esses estao la. Mas `RC-T-116` publica **valor** em 5 pisos (`5`, `9`, `10`, `11`, `20`) e
declara ter varrido 16; nos outros 11 nao ha numero escrito (saida, secao 3.2). Por isso a
secao 1.2 reescrita diz *"declaracao sobre 16, valor em 5"*, e nao *"16 publicados"*. A segunda
divergencia entre a redacao sugerida e a medicao e a da multiplicidade, na secao 9, item 3.
Nos dois casos corrigi o defeito que a evidencia sustenta, nao a frase sugerida (papel, secao
9.1).

**Um erro meu, reportado antes de interpretar.** A primeira versao do extrator leu 145 das 175
celulas `(grade, W)`: a expressao regular da coluna `C1 (>=10)` conhecia tres grafias e o
arquivo tem quatro (`**reprova** [vacuo]`, 30 linhas — `awk -F'|' '{print $5}'` sobre as linhas
de dados dos blocos de grade, seguido de `sort | uniq -c`, devolve 13, 30, 121 e 11). O ground
truth do proprio programa (itens 0.3 e 0.4) falhou, ele abortou com `exit 1` antes de comparar
qualquer mediana, e nenhuma comparacao parcial foi usada. Corrigida a expressao, os itens do
bloco 0 passam com 175 de 175.

### 15.3 Instrumento desta volta

| arquivo | `sha256` (bytes em LF) | bytes | linhas |
|---|---|--:|--:|
| `outbox/codigo/conferir-premissas-op508.js` | `e17315c44e3eb773c2a2b3e9f5c43f345f71d6f92800595e1191d9660bc3463b` | 18.319 | 335 |
| `outbox/tabelas/conferencia-premissas-op508.txt` | `36499d5f3abb0ce25e03fa4ce8411234fe233d8e698d8f792e07211558ced66b` | 8.408 | 163 |

Convencao do digest: os dois arquivos estao em LF no disco (`grep -c` de retorno de carro
devolve `0` nos dois), e o digest e o dos bytes do disco; coincide com o que um checkout sob
`eol=lf` entrega. Comandos, da pasta `research/tarefas/T-119/`:

    node outbox/codigo/conferir-premissas-op508.js > outbox/tabelas/conferencia-premissas-op508.txt
    sha256sum outbox/codigo/conferir-premissas-op508.js outbox/tabelas/conferencia-premissas-op508.txt
    wc -c -l outbox/codigo/conferir-premissas-op508.js outbox/tabelas/conferencia-premissas-op508.txt

Ambiente: Node `v26.7.0`, Windows 11, execucao unica, sem flags. A saida e deterministica (nao
imprime relogio nem caminho absoluto): rodei duas vezes e `cmp` das duas saidas devolve
identico. Tempo nao medido — nao ha afirmacao de desempenho nesta volta.

O programa exporta `mediana`, `lerGrades`, `lerCsv`, `pisosCitados`, `valoresPublicados`,
`deduzirContagem` e `executar` por `module.exports`. A primeira tentativa de entrega foi
recusada pelo portao com `[CODIGO_SEM_INTERFACE] conferir-premissas-op508.js: artefato
outbox/codigo precisa exportar a interface reutilizavel`; reorganizei o mesmo codigo em funcoes
exportadas, rodei de novo e `cmp` da nova saida contra `conferencia-premissas-op508.txt` ja
gravado devolve identico — o digest da saida nao mudou, o do programa sim, e o da tabela acima
e o final.

**Ground truth do instrumento (bloco 0 da saida), e o que ele exercita.** Antes de comparar: os
4 arquivos de entrada conferem com os pinos (`medicao.txt` e `RC-T-116` contra
`bundle/prova-contexto.md`; os 2 CSVs contra a secao 14); 25 blocos de grade, na ordem `G1`,
`G2`, `G3`, `S1..S22`; 175 celulas; a coluna `mediana n` igual a mediana **recalculada** da
coluna `n por instante` em 175 de 175; a coluna `C1` coerente com `mediana n >= 10` em 175 de
175. Isso valida que o parser leu a coluna certa. **Nao valida `medicao.txt` de T-116 contra a
cadeia** — existe perturbacao da entrada que moveria a medicao e deixaria este ground truth
intacto (qualquer erro a montante de `n por instante`). O ancoramento cobre a leitura do texto,
nao a medicao (papel, secao 3, `OP-447`).

**Os 6 artefatos da secao 14, reconferidos depois das edicoes desta volta:** `sha256sum
outbox/codigo/varrer-piso-c1.js outbox/tabelas/medicao-piso.txt outbox/tabelas/curva_piso_c1.csv
outbox/tabelas/grades_medianas.csv outbox/tabelas/theta_por_grade.csv
outbox/tabelas/grade_x_piso.csv` — **6 de 6 iguais** aos valores da tabela da secao 14.

### 15.4 Errata: o que cada trecho dizia e o que passou a dizer

Fotografia de antes: `resultado.md` com `sha256
d73ec9da1f654d97198cf003fba573aee0765a71bc7f73bf0dc0f429041b7951`, 38.479 B. E o valor que
`sha256sum outbox/resultado.md` devolveu no aceite, antes de qualquer edicao; e o da copia
congelada em `bundle/arquivos/research/tarefas/T-119/outbox/resultado.md`; e o que `git show
HEAD:research/tarefas/T-119/outbox/resultado.md | sha256sum` devolveu depois das edicoes — o
blob de `HEAD` e a fotografia de antes. Origem das tres erratas: `RC-T-119` achado 1, `OP-508`,
e o motivo do evento de sequencia 10.

**E1 — secao 1.2.** Titulo de 2026-08-27: *"Os tres pontos da curva que ja existiam sao GROUND
TRUTH, nao achado"*. Primeiro paragrafo de 2026-08-27, verbatim:

> `(9, 9)`, `(10, 14)` e `(11, 15)`, com os conjuntos de grades nomeados, sao de `RC-T-116`
> achado 1. O meu programa reproduz os tres **conjunto a conjunto**, e a reproducao esta na secao
> 0.3 da saida bruta. Sao 3 dos 26 pontos; **23 nao existiam em lugar nenhum**, e sao o produto
> desta tarefa.

Passou a dizer: tres camadas de fonte anterior — valor publicado em 5 pisos, varredura declarada
em 16, e as 25 medianas ja impressas, das quais saem os 26 pisos — e que nenhum dos 26 pontos e
informacao nova. O segundo paragrafo da secao (*"Tambem ja eram sabidos..."*) nao foi tocado.

**E2 — secao 5.** Frase de 2026-08-27, verbatim: *"Este e o artefato mais reutilizavel da
tarefa, e as 25 linhas nunca tinham sido publicadas."* Passou a dizer que as 25 medianas ja
estavam impressas em `medicao.txt` de T-116 e que a secao as reune em uma coluna; e declara que
as outras quatro colunas da tabela nao foram conferidas nesta volta.

**E3 — secao 9.** O paragrafo *"O que esta entrega autoriza a dizer, e so isso"* de 2026-08-27
**ficou como estava**, de proposito: ele descreve a curva, e a sua frase *"mais que o dobro de
qualquer outro"* e objeto do achado 2 de `RC-T-119`, fora do escopo. O que mudou foi o que vem
logo depois: acrescentei o paragrafo *"O que, disso, e produto desta entrega"*, com a lista de
`OP-508` corrigida pela medicao e o denominador de cada item. Li a ordem do diretor — *"trocar
na secao 9 o produto declarado"* — assim: o produto declarado em 2026-08-27 estava na secao 1.2
(*"23 ... sao o produto desta tarefa"*) e era herdado em silencio pela secao 9; a troca e
torna-lo explicito e menor. **Se o revisor entender que a ordem pedia reescrever o paragrafo
original, isto e desvio meu de leitura, declarado aqui.**

### 15.5 Anomalia de origem, registrada e nao corrigida

As Instrucoes desta volta (secao 4) registram que a frase *"23 nao existiam em lugar nenhum"*
repete a secao 2 das Instrucoes da **primeira** montagem (manifesto de 2026-08-27, linhas 90 e
91: *"tres estao publicados e **23 nao estao** ... nada disso existe em lugar nenhum"*). **Isto
e relato da montagem, nao medicao minha na etapa 1**: aquele manifesto nao esta no bundle
`20351c51` e eu nao o abri depois do congelamento. Se o relato confere, a afirmacao de ausencia
nasceu na montagem e a entrega a herdou — o defeito mora um degrau antes de onde foi
consertado. Nao muda nenhum dos tres trechos.

### 15.6 O que ficou fora, e por que

- achados 2 e 3 de `RC-T-119`: secao 10, item 9, e proposta 4 em `outbox/propostas.md`;
- as afirmacoes de novidade fora dos tres trechos (secao 4.2, e o subtitulo *"o produto desta
  tarefa"* da secao 4): secao 10, item 10;
- a anomalia 8.1: fora do bundle desta volta;
- a secao 13 (preflight de 2026-08-27) fica como registro datado; o desta volta esta em 15.7.

### 15.7 Preflight desta volta

`npm run research:preflight` (que roda `research:validate` → `node
research/ferramentas/validar.js`), rodado em 2026-10-01 depois de gravar os dois artefatos da
secao 15.3, a proposta 4 e as edicoes deste documento: **`[RESEARCH] PASSOU: 6865 documentos,
6865 IDs`**. Nada falhou, e portanto nada foi consertado nem registrado como oportunidade de
preflight. A ultima linha desta secao foi escrita depois dessa execucao; o preflight foi rodado
de novo em seguida, antes da transicao, e o resultado esta no motivo do evento de entrega.

### 15.8 Transferencia (papel, secao 8) — desta volta

**A estrutura abstrata do que esta volta fez se aplica a outra frente? NAO**, no sentido de
gerar hipotese nova: a volta e conferencia de texto e correcao de prosa, e a regra que ela
exercita — afirmacao de novidade e afirmacao de ausencia, e precisa de denominador — ja e norma
do papel (secao 0.3). A resposta da secao 11, sobre a medicao, e de 2026-08-27 e fica como esta.

## 16. Errata e terceira volta — 2026-10-02

Esta secao e de `agente-4`, executor da **terceira volta**. So os trechos marcados com a data
de 2026-10-02 e esta secao sao desta volta; as secoes 1 a 14 seguem sendo de `agente-1`
(2026-08-27) e a secao 15 e os trechos datados de 2026-10-01 seguem como registro da segunda.

### 16.1 Por que o documento voltou, e o que esta volta NAO e

A entrega foi devolvida de `em_conformidade` por defeito formal no evento de sequencia 18
(`grep -n "^sequencia\|^estado_anterior\|^estado_destino\|^ator" eventos/000018-tarefa-transicao.md`,
da pasta da tarefa: `sequencia: 18`, `estado_anterior: em_conformidade`, `estado_destino:
devolvida`, `ator: agente-3`). O motivo nomeia tres defeitos e as linhas de cada um, nas
coordenadas `resultado.md@67092bfbdd5b...`, e escreve *"nenhuma medicao e pedida"* e *"esta
devolucao abre os trechos nomeados acima e so eles"*.

**Esta volta nao mede nada.** Nao rodei `varrer-piso-c1.js` nem `conferir-premissas-op508.js`,
nao li a cadeia congelada e nao toquei em nenhum artefato pinado: depois das edicoes, o digest
de cada arquivo de `outbox/codigo/*.js` e `outbox/tabelas/*` continua escrito neste documento —
**8 de 8** (laco `sha256sum` + `grep -q` sobre `resultado.md`, da pasta da tarefa). O estado de
execucao (`passou`) e o rigor (`R2`) da secao 9 sao os da medicao de 2026-08-27 e **nao mudam**.
O que esta volta faz e correcao de prosa em tres defeitos; ela **diminui** o que o titulo e as
secoes 4.2 e 9 afirmam, e nao acrescenta resultado.

**Fotografia de antes.** `sha256sum outbox/resultado.md`, rodado antes de qualquer edicao,
devolveu `67092bfbdd5b1520b46efe149eae0ac68df968bfef58a5353ef3acf465653b21` — a coordenada que o
evento 18 usa; `git show HEAD:research/tarefas/T-119/outbox/resultado.md | sha256sum`, rodado
depois das edicoes, devolve o mesmo valor. Os numeros de linha desta secao sao os dessa
fotografia.

**Contaminacao, declarada.** Li o motivo da devolucao, `RC-T-119-r2` e `OP-803` — com os
consertos ja redigidos — antes de reproduzir qualquer numero. Os dois ultimos sao posteriores
ao congelamento do bundle `20351c51` e estao fora dele; abri-os porque a devolucao e a ordem do
despertar os nomeiam, e nenhuma outra fonte fora do bundle foi aberta. Cada numero abaixo foi
reproduzido por comando antes da edicao (papel, secao 9.1), e a redacao e minha, nao a
sugerida.

**Forma.** `resultado.md` tem `estado_documental: final`; a devolucao deixa a forma ao
executor. Usei a da secao 15: edicao no lugar, marca datada ao lado, e o texto anterior
preservado verbatim aqui.

### 16.2 Os comandos, e o que cada um devolveu

Todos da pasta `research/tarefas/T-119/`, em 2026-10-02, sobre os arquivos pinados da secao 14.

| o que | comando | saida |
|---|---|---|
| tempos da saida pinada | `sed -n 335p outbox/tabelas/medicao-piso.txt` | `Tempo A = 87 ms` e `tempo B = 1044 ms (650 medicoes)` |
| os tempos antigos nao estao na saida pinada | `grep -c "106 ms\|1069 ms\|1\.069 ms\|10,1x" outbox/tabelas/medicao-piso.txt` | `0`; controle positivo da mesma receita: `grep -n -o "Tempo A = [0-9]* ms"` devolve a linha 335 |
| razao dos tempos | `awk 'BEGIN{printf "%.4f\n", 1044/87}'` | `12.0000` |
| saltos em contagem de grades (coluna 2, `contagem_literal`) | `awk -F, 'NR>2 && $2!=a {print p"->"$1": "a" -> "$2} NR>1{a=$2;p=$1}' outbox/tabelas/curva_piso_c1.csv` | 8 movimentos: `6->7: 7 -> 8`, `7->8: 8 -> 9`, `9->10: 9 -> 14`, `10->11: 14 -> 15`, `16->17: 15 -> 16`, `17->18: 16 -> 18`, `20->21: 18 -> 20`, `29->30: 20 -> 21` |
| movimentos em episodios (coluna 12, `episodios`) | o mesmo `awk`, com `$12` no lugar de `$2` | 3 movimentos: `6->7: 4 -> 3`, `9->10: 3 -> 2`, `20->21: 2 -> 3` |
| mediana de `G3` (coluna 4, `mediana_t_n_argmax`) | `awk -F, '$1=="G3"{print $1, $4}' outbox/tabelas/grades_medianas.csv` | `G3 9` |
| multiplicidades das medianas sem `G3` | `awk -F, 'NR>1 && $1!="G3"{print $4}' outbox/tabelas/grades_medianas.csv \| sort -n \| uniq -c` | valor `9`: 4 vezes (com `G3`, sem o filtro: 5); valores `17` e `20`: 2 vezes cada; valores `3` e `4`: 3 vezes cada |

**Como a ultima linha vira salto.** Pela identidade da secao 5 (curva literal = EDF das 25
medianas, 26 de 26 pisos), o salto do passo `v -> v+1` e a multiplicidade do valor `v`. Tirar
`G3`, cuja mediana e `9`, so muda o passo `9 -> 10`: de `+5` para `+4`. O segundo maior salto
entre os 25 passos do eixo continua `+2` (`17 -> 18` e `20 -> 21`). `4` contra `2` e
**exatamente o dobro**; com as 25 grades, `5` contra `2`.

**Segundo percurso, fora da outbox.** Um script de conferencia meu
(`<scratchpad>/agente-4-T-119/saltos.js`, que le so os dois CSVs e recalcula a EDF sem `G3`
grade a grade) devolve os mesmos numeros: `9->10:+5` e segundo maior `2` com 25 grades;
`9->10:+4` e segundo maior `2` com 24; episodios com 3 movimentos de magnitude 1,
`episodios(9) = 3` e `episodios(10) = 2`. Ele nao e artefato da entrega; a fonte regeneravel
sao os comandos da tabela acima.

**Limite que os mesmos comandos mostram, e que digo em vez de omitir.** *"Contra `+2`"* vale
para os 25 passos do eixo varrido, `5` a `30`. Os valores `3` e `4` tem multiplicidade 3 cada:
pela mesma identidade, os passos `3 -> 4` e `4 -> 5`, que ficam **abaixo** do eixo e que a
varredura nao mediu, valeriam `+3` cada. Isto e deducao das multiplicidades, nao medicao; a
comparacao `+4` contra `+2` e sobre o eixo que a tarefa pediu, e nao sobre todos os pisos
possiveis.

### 16.3 Errata: o que cada trecho dizia e o que passou a dizer

**E4 — tempos (DEFEITO 1 do evento 18; achado 3 de `RC-T-119-r2`). Linhas 398, 400, 403 e 647.**
Verbatim de 2026-08-27: secao 6, *"pisos derivados sobre o resultado. `106 ms`;"*, *"por
closure. `1.069 ms`;"* e *"O ganho de `10,1x` no tempo e efeito colateral, nao objetivo"*;
secao 11, *"(aqui, `10,1x` mais barato que remedir)"*. Passaram a dizer `87 ms`, `1.044 ms` e
`12,0x` (`1044 / 87`), os da linha 335 da saida pinada. **De onde vieram os numeros antigos eu
nao sei**: nao estao na saida pinada (`grep -c`, `0`) e nao procurei em outro lugar. Os tempos
novos sao parede de uma execucao so, sem estado da maquina declarado; a secao 6 agora diz isso.
Nenhuma conclusao da entrega dependia deles.

**E5 — a unidade do `+5` (DEFEITO 2; achado 1 de `RC-T-119-r2`, `maior`). Linhas 11, 276 e 532.**

- **titulo (linha 11)**, verbatim: *"RES-T-119 — a curva do piso de C1 nos 26 inteiros de 5 a
  30, e o maior salto do eixo inteiro esta exatamente em 9 -> 10"*. Passou a trazer a unidade
  (*"em contagem de grades"*) e as outras duas leituras ao lado;
- **secao 4.2 (linha 276 e a anterior)**, verbatim: *"Isto responde a pergunta do enunciado —
  `10` ocupa na curva uma posicao distinguivel? Sim, e ela e a posicao mais fragil do eixo:"*.
  Passou a responder por unidade: em contagem de grades, sim; em episodios, nao. *"A posicao
  mais fragil do eixo"* saiu;
- **secao 9 (linha 532 e a anterior)**, verbatim: *"o maior salto do eixo esta em `9 → 10` e
  vale `+5`, mais que o dobro de qualquer outro; e `10` e o menor piso que alcanca `14`,
  imediatamente acima dessa descontinuidade."* Passou a dizer `+5` contra `+2` em contagem de
  grades, `+4` contra `+2` sem `G3` (exatamente o dobro), e magnitude 1 em episodios.

O que **sobrevive**, e continua escrito: em contagem de grades, `9 -> 10` e o maior dos 25
passos do eixo, com ou sem `G3`, e `10` e o menor piso que alcanca `14`. O que **cai**: a
leitura de `10` como ponto distinguivel em toda unidade. Na unidade que a secao 4.4 constroi
para descontar a sobreposicao das janelas, o passo `9 -> 10` tem a mesma magnitude dos outros
dois movimentos do eixo.

**E6 — novidade afirmada no lugar (DEFEITO 3; achado 2 de `RC-T-119-r2`). Linhas 202, 288 e
289.** Subtitulo, verbatim: *"## 4. A CURVA — o produto desta tarefa"*; passou a *"a tabela que
a tarefa pediu"*, com a remissao a secao 1.2 logo abaixo. Secao 4.2, verbatim: *"Isso e
**reproducao** do achado 1, nao achado meu; o que e novo e que agora se sabe que esse degrau e o
**maior de 25**, e nao apenas "um degrau"."* Passou a dizer que o degrau ser o maior dos 25
passos tambem nao e informacao nova (sai das mesmas 25 medianas), e que o que a entrega
acrescenta e a comparacao escrita, com o denominador da secao 9, item 3.

### 16.4 O que ficou como estava, declarado

- **o cabecalho da secao 4.2 e a frase em negrito logo abaixo da tabela de saltos** dizem *"o
  maior salto do eixo inteiro"* e *"de toda a varredura"* sem a palavra `grades`. A devolucao
  nao os nomeia e eu nao os editei. [juizo] A segunda unidade agora esta na mesma secao, logo
  depois; se o revisor entender que o cabecalho carrega o mesmo defeito do titulo, isto e
  residuo desta volta, declarado aqui;
- **a frase da secao 11** *"maximamente fragil para baixo e maximamente estavel para cima"* e
  enunciado da estrutura abstrata para transferencia, que a propria secao classifica como
  hipotese; nao foi aberta e ficou como estava;
- **tres notas datadas de 2026-10-02 foram acrescentadas fora das linhas nomeadas**: no ultimo
  paragrafo datado da secao 9 e nos itens 9 e 10 da secao 10, que diziam *"sem conserto"* e
  *"ficou como estava"*. Sao ponteiros para esta secao e nao mudam o texto de 2026-10-01.
  [juizo] Sem eles o documento afirmaria a ausencia do conserto ao lado do conserto; declaro o
  alcance porque passa das linhas que a devolucao abre;
- **a secao 15** (segunda volta) nao foi tocada, inclusive 15.4 E3 e 15.6, que descrevem o
  estado de 2026-10-01.

### 16.5 O que esta volta NAO resolve

- **a explicacao rival do `+5`** registrada em `RC-T-119-r2` — o degrau como multiplicidade de
  empates de uma estatistica inteira, amostrada em janelas sobrepostas, mais um container
  contado ao lado do conteudo — **continua nao excluida**. Excluir pede medicao nova, que nao e
  desta tarefa. A errata E5 poe as unidades lado a lado; nao decide entre elas;
- **fechar `RC-T-119-r2` e `OP-803` nao e ato meu.** Este conserto e o que os dois descrevem
  como faltando; quem julga se ele basta e o `revisor-critico`;
- **nenhuma proposta nova.** `outbox/propostas.md` nao foi editado nesta volta (`sha256sum
  outbox/propostas.md` devolve `acd9b796448e...`, o valor de `outbox_markdown_sha256` do
  evento 18).

### 16.6 Transferencia (papel, secao 8) — desta volta

**A estrutura abstrata do que esta volta fez se aplica a outra frente? NAO**, como geradora de
hipotese: e correcao de prosa. A regra exercitada — um salto numa contagem diz a unidade em que
foi contado — ja esta na secao 1.3 desta entrega, e o defeito era a secao 4.2 nao a aplicar.

### 16.7 Preflight desta volta

`npm run research:preflight` (que roda `research:validate`), rodado em 2026-10-02 depois de
gravar as edicoes desta volta e as secoes 16.1 a 16.6: **`[RESEARCH] PASSOU: 6893 documentos,
6893 IDs`**. Nada falhou. Esta subsecao foi escrita depois dessa execucao; o preflight foi
rodado de novo em seguida, antes da transicao, e o resultado esta no motivo do evento de
entrega.
