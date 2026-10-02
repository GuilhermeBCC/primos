---
id: bundle:20351c51-8f8b-4a57-8b12-c10518f9e1fb:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:20351c51-8f8b-4a57-8b12-c10518f9e1fb
---

# Contexto — T-119

## research/tarefas/T-119/outbox/resultado.md

---
id: RES-T-119
tipo_documento: pesquisa.resultado
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-119
bundle_id: bundle:49f45be2-68b5-4c9d-92ec-40d970c1de2d
---

# RES-T-119 — a curva do piso de C1 nos 26 inteiros de 5 a 30, e o maior salto do eixo inteiro esta exatamente em 9 -> 10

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

### 1.2 Os tres pontos da curva que ja existiam sao GROUND TRUTH, nao achado

`(9, 9)`, `(10, 14)` e `(11, 15)`, com os conjuntos de grades nomeados, sao de `RC-T-116`
achado 1. O meu programa reproduz os tres **conjunto a conjunto**, e a reproducao esta na secao
0.3 da saida bruta. Sao 3 dos 26 pontos; **23 nao existiam em lugar nenhum**, e sao o produto
desta tarefa.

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

## 4. A CURVA — o produto desta tarefa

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

**Isto responde a pergunta do enunciado — `10` ocupa na curva uma posicao distinguivel? Sim,
e ela e a posicao mais fragil do eixo:** `10` e o menor piso em que a contagem alcanca `14`, e
esta imediatamente **acima** da unica descontinuidade grande da curva. A assimetria e medida:

- **um degrau para baixo** (`10 → 9`) custa **5 grades**, de `14` para `9` — a maior perda
  possivel em um unico passo em qualquer ponto do eixo;
- **um degrau para cima** (`10 → 11`) ganha **1 grade**, e depois a curva fica **plana por
  seis pisos** (`11` a `16`, todos `15`);
- para perder 5 grades subindo, seria preciso ir de `10` ate `30` inteiro — e ai a contagem
  **sobe** 7, nao cai.

As cinco grades que entram em `9 → 10` sao exatamente as cinco com `mediana_t n(argmax) = 9`
que `RC-T-116` achado 1 nomeia (`G3`, `S11`, `S15`, `S17`, `S22`), `S15` inclusa — a testemunha
do `passou` de `RES-T-116` secao 3.2. Isso e **reproducao** do achado 1, nao achado meu; o que
e novo e que agora se sabe que esse degrau e o **maior de 25**, e nao apenas "um degrau".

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
mais reutilizavel da tarefa, e as 25 linhas nunca tinham sido publicadas.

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
  pisos derivados sobre o resultado. `106 ms`;
- **PERCURSO B (cross-check):** `medirGrade` rodado **26 x 25 = 650** vezes, com o piso fechado
  por closure. `1.069 ms`;
- **campos comparados: 26 x 25 x 9 = 5.850. Divergentes: 0.**

Nenhum estado compartilhado. O ganho de `10,1x` no tempo e efeito colateral, nao objetivo:
correcao antes de tempo (papel, secao 5), e a correcao aqui e a igualdade dos dois percursos.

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
instrumento, a contagem vai de `7 de 25` a `21 de 25` quando o piso vai de `5` a `30`; o maior
salto do eixo esta em `9 → 10` e vale `+5`, mais que o dobro de qualquer outro; e `10` e o menor
piso que alcanca `14`, imediatamente acima dessa descontinuidade.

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
   parecer para dentro desta medicao.

## 11. Transferencia (papel, secao 8)

**A estrutura abstrata deste resultado se aplica a outra frente? SIM.**

**A estrutura abstrata:** *quando um criterio de aceitacao e um limiar sobre uma estatistica
discreta, a sensibilidade do veredito ao limiar nao e uma propriedade do limiar — e a funcao de
distribuicao empirica acumulada dos valores da estatistica nos pontos avaliados. Varrer o
limiar e gratuito depois de medir uma vez (aqui, `10,1x` mais barato que remedir), e o que a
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

## research/tarefas/T-119/outbox/tabelas/grades_medianas.csv

grade,n_instantes,argmax_A,mediana_t_n_argmax,medN_10d_max_sobre_W,A_argmax,min_t_s_argmax,m_argmax,segundo,gargalo_misto,gargalos
G1,6,0.5,10,100.5,7.694915,5.9,5,1,0,"contexto_pendente contexto_pendente contexto_pendente contexto_pendente contexto_pendente contexto_pendente"
G2,5,3,29,80,124.000000,0.1,5,2,1,"criada criada criada contexto_pendente contexto_pendente"
G3,26,1,9,87,505.000000,0.1,19,2,1,"criada criada criada criada criada criada criada criada criada criada criada contexto_pendente contexto_pendente contexto_pendente contexto_pendente contexto_pendente contexto_pendente contexto_pendente contexto_pendente contexto_pendente contexto_pendente contexto_pendente contexto_pendente contexto_pendente contexto_pendente contexto_pendente"
S1,5,2,20,80,8.583333,1.2,5,3,0,"criada criada criada criada criada"
S2,5,2,20,84,4.083333,1.2,5,3,0,"criada criada criada criada criada"
S3,5,3,33,88,4.275862,2.9,5,2,0,"criada criada criada criada criada"
S4,5,3,33,91,4.000000,2.8,5,2,0,"criada criada criada criada criada"
S5,5,3,32,93,4.357143,1.4,5,0.5,0,"criada criada criada criada criada"
S6,5,0.5,4,93,4.000000,1,5,3,0,"criada criada criada criada criada"
S7,5,0.5,3,93,4.000000,1,4,1,0,"criada criada criada criada criada"
S8,5,1,6,88,32.000000,0.1,5,3,1,"criada criada criada criada contexto_pendente"
S9,5,1,4,88,32.000000,0.1,4,3,1,"criada criada criada contexto_pendente contexto_pendente"
S10,5,1,3,88,32.000000,0.1,3,3,1,"criada criada contexto_pendente contexto_pendente contexto_pendente"
S11,5,2,9,77,95.000000,0.1,5,1,1,"criada contexto_pendente contexto_pendente contexto_pendente contexto_pendente"
S12,5,2,7,77,95.000000,0.1,5,3,0,"contexto_pendente contexto_pendente contexto_pendente contexto_pendente contexto_pendente"
S13,5,2,4,77,95.000000,0.1,4,3,0,"contexto_pendente contexto_pendente contexto_pendente contexto_pendente contexto_pendente"
S14,5,2,3,77,95.000000,0.1,3,3,0,"contexto_pendente contexto_pendente contexto_pendente contexto_pendente contexto_pendente"
S15,5,3,9,76,95.000000,0.1,5,5,0,"contexto_pendente contexto_pendente contexto_pendente contexto_pendente contexto_pendente"
S16,5,2,0,76,482.000000,0.1,2,3,0,"contexto_pendente contexto_pendente contexto_pendente contexto_pendente contexto_pendente"
S17,5,3,9,76,505.000000,0.1,5,10,0,"contexto_pendente contexto_pendente contexto_pendente contexto_pendente contexto_pendente"
S18,5,3,16,79,505.000000,0.1,5,10,0,"contexto_pendente contexto_pendente contexto_pendente contexto_pendente contexto_pendente"
S19,5,3,17,86,505.000000,0.1,5,10,0,"contexto_pendente contexto_pendente contexto_pendente contexto_pendente contexto_pendente"
S20,5,10,100,100,1.824818,13.7,5,5,0,"contexto_pendente contexto_pendente contexto_pendente contexto_pendente contexto_pendente"
S21,5,0.5,17,100,6.312500,8,4,10,0,"contexto_pendente contexto_pendente contexto_pendente contexto_pendente contexto_pendente"
S22,5,0.5,9,100,5.525000,8,4,1,0,"contexto_pendente contexto_pendente contexto_pendente contexto_pendente contexto_pendente"

## research/tarefas/T-119/outbox/tabelas/curva_piso_c1.csv

piso,contagem_literal,denominador_literal,degeneradas,contagem_nao_degenerada,denominador_nao_degenerado,saturadas,segundo_inadmissivel,contagem_b_literal,contagem_b_nao_degenerada,janelas_distintas,episodios,positivas_com_gargalo_misto,theta_media,theta_sigma,theta_min,theta_max,f_obs,delta,zeros_por_saturacao,zeros_por_medicao,admissivel_contiguo,admissivel_sufixo,admissivel_prefixo,grades_positivas
5,7,25,0,7,25,11,1,7,7,7,4,2,0.178000,0.181439,0.000000,0.510000,0.280000,0.102000,11,0,25,25,11,"S6 S7 S9 S10 S13 S14 S16"
6,7,25,0,7,25,10,2,7,7,7,4,2,0.185200,0.177767,0.000000,0.510000,0.280000,0.094800,10,0,25,25,10,"S6 S7 S9 S10 S13 S14 S16"
7,8,25,0,8,25,10,2,8,8,8,3,3,0.192000,0.179154,0.000000,0.510000,0.320000,0.128000,10,0,25,25,10,"S6 S7 S8 S9 S10 S13 S14 S16"
8,9,25,0,9,25,6,2,9,9,9,3,3,0.221800,0.168546,0.000000,0.510000,0.360000,0.138200,6,0,25,25,6,"S6 S7 S8 S9 S10 S12 S13 S14 S16"
9,9,25,0,9,25,6,2,9,9,9,3,3,0.221800,0.168546,0.000000,0.510000,0.360000,0.138200,6,0,25,25,6,"S6 S7 S8 S9 S10 S12 S13 S14 S16"
10,14,25,0,14,25,5,4,14,14,14,2,5,0.264800,0.201244,0.000000,0.620000,0.560000,0.295200,5,0,25,25,5,"G3 S6 S7 S8 S9 S10 S11 S12 S13 S14 S15 S16 S17 S22"
11,15,25,0,15,25,4,4,15,15,15,2,5,0.276000,0.194149,0.000000,0.620000,0.600000,0.324000,4,0,25,25,4,"G1 G3 S6 S7 S8 S9 S10 S11 S12 S13 S14 S15 S16 S17 S22"
12,15,25,0,15,25,4,4,15,15,15,2,5,0.276000,0.194149,0.000000,0.620000,0.600000,0.324000,4,0,25,25,4,"G1 G3 S6 S7 S8 S9 S10 S11 S12 S13 S14 S15 S16 S17 S22"
13,15,25,0,15,25,4,4,15,15,15,2,5,0.281800,0.192608,0.000000,0.620000,0.600000,0.318200,4,0,25,25,4,"G1 G3 S6 S7 S8 S9 S10 S11 S12 S13 S14 S15 S16 S17 S22"
14,15,25,0,15,25,3,5,15,15,15,2,5,0.311400,0.187630,0.000000,0.620000,0.600000,0.288600,3,0,25,25,3,"G1 G3 S6 S7 S8 S9 S10 S11 S12 S13 S14 S15 S16 S17 S22"
15,15,25,0,15,25,3,5,15,15,15,2,5,0.329600,0.177002,0.000000,0.620000,0.600000,0.270400,3,0,25,25,3,"G1 G3 S6 S7 S8 S9 S10 S11 S12 S13 S14 S15 S16 S17 S22"
16,15,25,0,15,25,3,5,15,15,15,2,5,0.329600,0.177002,0.000000,0.620000,0.600000,0.270400,3,0,25,25,3,"G1 G3 S6 S7 S8 S9 S10 S11 S12 S13 S14 S15 S16 S17 S22"
17,16,25,0,16,25,3,5,16,16,16,2,5,0.335200,0.180530,0.000000,0.620000,0.640000,0.304800,3,0,25,25,3,"G1 G3 S6 S7 S8 S9 S10 S11 S12 S13 S14 S15 S16 S17 S18 S22"
18,18,25,0,18,25,0,6,18,18,18,2,5,0.382800,0.146997,0.135000,0.620000,0.720000,0.337200,0,0,25,25,0,"G1 G3 S6 S7 S8 S9 S10 S11 S12 S13 S14 S15 S16 S17 S18 S19 S21 S22"
19,18,25,0,18,25,0,7,18,18,18,2,5,0.387800,0.151262,0.135000,0.620000,0.720000,0.332200,0,0,25,25,0,"G1 G3 S6 S7 S8 S9 S10 S11 S12 S13 S14 S15 S16 S17 S18 S19 S21 S22"
20,18,25,0,18,25,0,8,18,18,18,2,5,0.395000,0.160437,0.135000,0.680000,0.720000,0.325000,0,0,25,25,0,"G1 G3 S6 S7 S8 S9 S10 S11 S12 S13 S14 S15 S16 S17 S18 S19 S21 S22"
21,20,25,0,20,25,0,8,20,20,20,3,5,0.411400,0.155528,0.135000,0.680000,0.800000,0.388600,0,0,25,25,0,"G1 G3 S1 S2 S6 S7 S8 S9 S10 S11 S12 S13 S14 S15 S16 S17 S18 S19 S21 S22"
22,20,25,0,20,25,0,10,20,20,20,3,5,0.423000,0.158158,0.135000,0.680000,0.800000,0.377000,0,0,25,25,0,"G1 G3 S1 S2 S6 S7 S8 S9 S10 S11 S12 S13 S14 S15 S16 S17 S18 S19 S21 S22"
23,20,25,0,20,25,0,10,20,20,20,3,5,0.423000,0.158158,0.135000,0.680000,0.800000,0.377000,0,0,25,25,0,"G1 G3 S1 S2 S6 S7 S8 S9 S10 S11 S12 S13 S14 S15 S16 S17 S18 S19 S21 S22"
24,20,25,0,20,25,0,11,20,20,20,3,5,0.428200,0.156486,0.135000,0.680000,0.800000,0.371800,0,0,25,25,0,"G1 G3 S1 S2 S6 S7 S8 S9 S10 S11 S12 S13 S14 S15 S16 S17 S18 S19 S21 S22"
25,20,25,0,20,25,0,11,20,20,20,3,5,0.447200,0.150759,0.135000,0.680000,0.800000,0.352800,0,0,25,25,0,"G1 G3 S1 S2 S6 S7 S8 S9 S10 S11 S12 S13 S14 S15 S16 S17 S18 S19 S21 S22"
26,20,25,0,20,25,0,11,20,20,20,3,5,0.447200,0.150759,0.135000,0.680000,0.800000,0.352800,0,0,25,25,0,"G1 G3 S1 S2 S6 S7 S8 S9 S10 S11 S12 S13 S14 S15 S16 S17 S18 S19 S21 S22"
27,20,25,0,20,25,0,11,20,20,20,3,5,0.447200,0.150759,0.135000,0.680000,0.800000,0.352800,0,0,25,25,0,"G1 G3 S1 S2 S6 S7 S8 S9 S10 S11 S12 S13 S14 S15 S16 S17 S18 S19 S21 S22"
28,20,25,0,20,25,0,11,20,20,20,3,5,0.447200,0.150759,0.135000,0.680000,0.800000,0.352800,0,0,25,25,0,"G1 G3 S1 S2 S6 S7 S8 S9 S10 S11 S12 S13 S14 S15 S16 S17 S18 S19 S21 S22"
29,20,25,0,20,25,0,11,20,20,20,3,5,0.452000,0.153297,0.135000,0.680000,0.800000,0.348000,0,0,25,25,0,"G1 G3 S1 S2 S6 S7 S8 S9 S10 S11 S12 S13 S14 S15 S16 S17 S18 S19 S21 S22"
30,21,25,0,21,25,0,13,21,21,21,3,6,0.473400,0.163381,0.135000,0.795000,0.840000,0.366600,0,0,25,25,0,"G1 G2 G3 S1 S2 S6 S7 S8 S9 S10 S11 S12 S13 S14 S15 S16 S17 S18 S19 S21 S22"

## research/tarefas/T-116/outbox/tabelas/medicao.txt

# T-116 — saida bruta de medir-c1-selecao.js

cadeia congelada: 1296 linhas, 57505 B, 114 tarefas, sha256 af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919 (CONFERIDO contra o valor das Instrucoes)

## 0. GROUND TRUTH — grade primaria, 68 celulas de T-114 + 14 celulas de C1

estados obtidos:    criada / criada / criada / contexto_pendente / contexto_pendente
estados publicados: criada / criada / criada / contexto_pendente / contexto_pendente

| W (d) | n obtido | n publicado | cob.med. | pub | A obtido | pub | Q obtido | pub | m | pub | **medN** | **pub** | **C1** | **pub** |
|--:|---|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|:-:|:-:|
| 0.5 * | 6/6/0/0/0 | 6/6/0/0/0 | 0.000 | 0.000 | 3.2 | 3.2 | 1.71 | 1.71 | 2 | 2 | **0** | **0** | ABAIXO | ABAIXO |
| 1 | 9/14/6/0/0 | 9/14/6/0/0 | 0.059 | 0.059 | 2.7 | 2.7 | 1.74 | 1.74 | 3 | 3 | **6** | **6** | ABAIXO | ABAIXO |
| 2 | 18/23/20/6/0 | 18/23/20/6/0 | 0.198 | 0.198 | 8.2 | 8.2 | 3.75 | 3.75 | 4 | 4 | **18** | **18** | ok | ok |
| 3 | 28/32/29/21/6 | 28/32/29/21/6 | 0.287 | 0.287 | 9.1 | 9.1 | 3.13 | 3.13 | 5 | 5 | **28** | **28** | ok | ok |
| 5 | 36/47/48/44/36 | 36/47/48/44/36 | 0.450 | 0.450 | 1.8 | 1.8 | 1.07 | 1.07 | 5 | 5 | **44** | **44** | ok | ok |
| 7 | 56/69/56/54/50 | 56/69/56/54/50 | 0.554 | 0.554 | 2 | 2 | 1.60 | 1.60 | 5 | 5 | **56** | **56** | ok | ok |
| 10 | 77/91/88/77/76 | 77/91/88/77/76 | 0.871 | 0.871 | 2.5 | 2.5 | 2.15 | 2.15 | 5 | 5 | **77** | **77** | ok | ok |

**celulas conferidas: 82 | iguais: 82 | divergentes: 0**

admissivel por C1 na grade primaria: {2, 3, 5, 7, 10} | contiguo: SIM | sufixo: SIM | prefixo: NAO
argmax de A (cheia) = 3 | segundo = 2 | os dois admissiveis por C1: SIM

## 1. Conferencia das grades contra o conjunto definidor

grades: 25 | G1 6 | G2 5 | G3 26 | S1..S22 de 5 cada
instantes definidores testados: 21
colisoes: NENHUMA
G2 contido em G3: SIM (declarado nas Instrucoes)

## 2. Por grade

### G1 — 6 instantes: 2026-08-25T06:00:00Z .. 2026-08-26T12:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 43/28/0/2/8/12 | 10 | ok [vacuo] | 45.4/43.2/—/5.9/10.1/11.2 | 5 | ok | 7.6949 | 7.7 | 0 |
| 1 | 43/43/43/30/8/14 | 36.5 | ok | 45.4/45.4/45.4/40.7/10.1/10.4 | 6 | ok | 4.4950 | 4.5 | 0 |
| 2 | 43/43/43/45/51/57 | 44 | ok | 45.4/45.4/45.4/43.6/39.9/36.8 | 6 | ok | 1.2337 | 1.2 | 0 |
| 3 | 43/43/43/45/51/57 | 44 | ok | 45.4/45.4/45.4/43.6/39.9/36.8 | 6 | ok | 1.2337 | 1.2 | 0 |
| 5 | 67/64/58/56/58/63 | 60.5 | ok | 33/33.8/35.6/36.3/36.2/34.2 | 6 | ok | 1.1000 | 1.1 | 0 |
| 7 | 90/87/85/84/88/93 | 87.5 | ok | 27.8/28.8/29.4/29.9/28.5/27.2 | 6 | ok | 1.0993 | 1.1 | 0 |
| 10 | 100/100/100/101/105/111 | 100.5 | ok | 25/25/25/24.9/24.6/23.9 | 6 | ok | 1.0460 | 1 | 0 |

ordem de A cheia (desc, empate: W menor): 0.5 > 1 > 2 > 3 > 5 > 7 > 10
ordem de A arredondada:                  0.5 > 1 > 2 > 3 > 5 > 7 > 10
argmax(cheia) = 0.5 (indice 1/7) | segundo = 1 | argmax(arred.) = 0.5 | segundo(arred.) = 1
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {0.5, 1, 2, 3, 5, 7, 10} | corte (menor admissivel) = 0.5 | contiguo: SIM | sufixo: SIM | prefixo: SIM
argmax admissivel por C1 (a) PURO: SIM | segundo admissivel: SIM
argmax admissivel por C1+guarda (b): SIM
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: SIM
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): SIM
N1 — theta (200 seeds) = 0.000

### G2 — 5 instantes: 2026-08-20T15:00:00Z .. 2026-08-24T15:00:00Z

gargalo por instante: criada / criada / criada / contexto_pendente / contexto_pendente

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 7/5/0/0/0 | 0 | **reprova** [vacuo] | 0.7/1/—/—/— | 2 | reprova | 1.4286 | 1.4 | 0 |
| 1 | 12/13/4/0/0 | 4 | **reprova** [vacuo] | 1/1.4/3.2/—/— | 3 | ok | 3.2000 | 3.2 | 0 |
| 2 | 19/25/17/4/0 | 17 | ok [vacuo] | 3.9/1.2/1.8/0.1/— | 4 | ok | 39.0000 | 39 | 0 |
| 3 | 31/32/29/18/4 | 29 | ok | 12.4/2.9/1.5/8.8/0.1 | 5 | ok | 124.0000 | 124 | 0 |
| 5 | 39/48/48/43/35 | 43 | ok | 14.3/11.1/8.7/12.8/12.4 | 5 | ok | 1.6437 | 1.6 | 0 |
| 7 | 59/70/56/53/50 | 56 | ok | 19.8/16/10.5/10.4/11 | 5 | ok | 1.9038 | 1.9 | 0 |
| 10 | 80/93/88/77/75 | 80 | ok | 17.1/14.9/15.7/7.2/7.4 | 5 | ok | 2.3750 | 2.4 | 0 |

ordem de A cheia (desc, empate: W menor): 3 > 2 > 1 > 10 > 7 > 5 > 0.5
ordem de A arredondada:                  3 > 2 > 1 > 10 > 7 > 5 > 0.5
argmax(cheia) = 3 (indice 4/7) | segundo = 2 | argmax(arred.) = 3 | segundo(arred.) = 2
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {2, 3, 5, 7, 10} | corte (menor admissivel) = 2 | contiguo: SIM | sufixo: SIM | prefixo: NAO
argmax admissivel por C1 (a) PURO: SIM | segundo admissivel: SIM
argmax admissivel por C1+guarda (b): SIM
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: SIM
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): nao
N1 — theta (200 seeds) = 0.270

### G3 — 26 instantes: 2026-08-20T03:00:00Z .. 2026-08-26T09:00:00Z

gargalo por instante: criada / criada / criada / criada / criada / criada / criada / criada / criada / criada / criada / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 5/8/7/7/8/7/5/3/4/3/0/0/0/0/0/0/0/0/0/13/17/30/26/0/4/9 | 4 | **reprova** [vacuo] | 1.4/0.9/0.7/1.1/1.6/1.5/1/1.3/3.2/4/—/—/—/—/—/—/—/—/—/48.2/50.5/44.2/42/—/8/10.5 | 16 | ok | 72.1429 | 72.1 | 0 |
| 1 | 6/9/12/15/15/14/13/10/9/6/4/3/0/0/0/0/0/0/0/13/17/43/43/30/30/9 | 9 | **reprova** [vacuo] | 1.2/1/1/1/1.2/1.3/1.4/1.4/2/2.7/3.2/0.1/—/—/—/—/—/—/—/48.2/50.5/45.4/45.4/44.2/37.5/10.5 | 19 | ok | 505.0000 | 505 | 0 |
| 2 | 18/20/19/20/21/23/25/25/24/20/17/13/9/7/4/3/0/0/0/13/17/43/43/43/47/52 | 19.5 | ok [vacuo] | 10.3/4.9/3.9/3.4/1.2/1.2/1.2/1.2/1.5/1.7/1.8/8.8/7.4/9.5/0.1/0.1/—/—/—/48.2/50.5/45.4/45.4/45.4/42.2/39.4 | 23 | ok | 505.0000 | 505 | 0 |
| 3 | 25/28/31/35/33/34/32/30/30/29/29/33/28/21/18/13/9/7/4/16/17/43/43/43/47/52 | 29.5 | ok | 16.6/13.7/12.4/11.2/6.1/3.4/2.9/2.8/1.4/1.5/1.5/12.4/11.8/10/8.8/8.8/7.4/9.5/0.1/39.2/50.5/45.4/45.4/45.4/42.2/39.4 | 26 | ok | 505.0000 | 505 | 0 |
| 5 | 37/36/39/43/45/47/48/48/49/48/48/50/47/45/43/41/38/37/35/46/45/64/61/56/56/59 | 46.5 | ok | 15.6/15.4/14.3/13.1/12.4/11.7/11.1/10.5/9.2/8.7/8.7/11/11.7/12.2/12.8/13.4/13.2/12.7/12.4/22.5/26.4/33.8/34.6/36.9/36.6/35.8 | 26 | ok | 4.2414 | 4.2 | 0 |
| 7 | 52/56/59/63/66/69/70/69/61/56/56/57/55/54/53/52/51/50/50/63/64/88/86/84/85/89 | 60 | ok | 22.4/20.8/19.8/18.6/17.5/16.8/16/15.1/10.1/10.5/10.5/9.7/10/10.2/10.4/10.6/10.8/11/11/18.7/22/28.4/29.1/29.8/29.2/28.3 | 26 | ok | 3.0722 | 3.1 | 0 |
| 10 | 73/77/80/84/88/91/93/94/97/88/88/88/77/77/77/77/76/76/75/86/79/100/100/100/102/106 | 87 | ok | 18.6/17.7/17.1/16.3/15.7/15.2/14.9/14.7/14.4/15.7/15.7/6.3/7.2/7.2/7.2/7.2/7.3/7.3/7.4/13.7/17.8/25/25/25/24.8/24.5 | 26 | ok | 3.9683 | 4 | 0 |

ordem de A cheia (desc, empate: W menor): 1 > 2 > 3 > 0.5 > 5 > 10 > 7
ordem de A arredondada:                  1 > 2 > 3 > 0.5 > 5 > 10 > 7
argmax(cheia) = 1 (indice 2/7) | segundo = 2 | argmax(arred.) = 1 | segundo(arred.) = 2
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {2, 3, 5, 7, 10} | corte (menor admissivel) = 2 | contiguo: SIM | sufixo: SIM | prefixo: NAO
argmax admissivel por C1 (a) PURO: **NAO** | segundo admissivel: SIM
argmax admissivel por C1+guarda (b): **NAO**
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: NAO
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): nao
N1 — theta (200 seeds) = 0.500

### S1 — 5 instantes: 2026-08-20T03:00:00Z .. 2026-08-21T03:00:00Z

gargalo por instante: criada / criada / criada / criada / criada

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 5/8/7/7/8 | 7 | **reprova** | 1.4/0.9/0.7/1.1/1.6 | 5 | ok | 2.2857 | 2.3 | 0 |
| 1 | 6/9/12/15/15 | 12 | ok | 1.2/1/1/1/1.2 | 5 | ok | 1.2000 | 1.2 | 0 |
| 2 | 18/20/19/20/21 | 20 | ok | 10.3/4.9/3.9/3.4/1.2 | 5 | ok | 8.5833 | 8.6 | 0 |
| 3 | 25/28/31/35/33 | 31 | ok | 16.6/13.7/12.4/11.2/6.1 | 5 | ok | 2.7213 | 2.7 | 0 |
| 5 | 37/36/39/43/45 | 39 | ok | 15.6/15.4/14.3/13.1/12.4 | 5 | ok | 1.2581 | 1.3 | 0 |
| 7 | 52/56/59/63/66 | 59 | ok | 22.4/20.8/19.8/18.6/17.5 | 5 | ok | 1.2800 | 1.3 | 0 |
| 10 | 73/77/80/84/88 | 80 | ok | 18.6/17.7/17.1/16.3/15.7 | 5 | ok | 1.1847 | 1.2 | 0 |

ordem de A cheia (desc, empate: W menor): 2 > 3 > 0.5 > 7 > 5 > 1 > 10
ordem de A arredondada:                  2 > 3 > 0.5 > 5 > 7 > 1 > 10
argmax(cheia) = 2 (indice 3/7) | segundo = 3 | argmax(arred.) = 2 | segundo(arred.) = 3
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {1, 2, 3, 5, 7, 10} | corte (menor admissivel) = 1 | contiguo: SIM | sufixo: SIM | prefixo: NAO
argmax admissivel por C1 (a) PURO: SIM | segundo admissivel: SIM
argmax admissivel por C1+guarda (b): SIM
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: SIM
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): nao
N1 — theta (200 seeds) = 0.155

### S2 — 5 instantes: 2026-08-20T09:00:00Z .. 2026-08-21T09:00:00Z

gargalo por instante: criada / criada / criada / criada / criada

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 8/7/7/8/7 | 7 | **reprova** | 0.9/0.7/1.1/1.6/1.5 | 5 | ok | 2.2857 | 2.3 | 0 |
| 1 | 9/12/15/15/14 | 14 | ok | 1/1/1/1.2/1.3 | 5 | ok | 1.3000 | 1.3 | 0 |
| 2 | 20/19/20/21/23 | 20 | ok | 4.9/3.9/3.4/1.2/1.2 | 5 | ok | 4.0833 | 4.1 | 0 |
| 3 | 28/31/35/33/34 | 33 | ok | 13.7/12.4/11.2/6.1/3.4 | 5 | ok | 4.0294 | 4 | 0 |
| 5 | 36/39/43/45/47 | 43 | ok | 15.4/14.3/13.1/12.4/11.7 | 5 | ok | 1.3162 | 1.3 | 0 |
| 7 | 56/59/63/66/69 | 63 | ok | 20.8/19.8/18.6/17.5/16.8 | 5 | ok | 1.2381 | 1.2 | 0 |
| 10 | 77/80/84/88/91 | 84 | ok | 17.7/17.1/16.3/15.7/15.2 | 5 | ok | 1.1645 | 1.2 | 0 |

ordem de A cheia (desc, empate: W menor): 2 > 3 > 0.5 > 5 > 1 > 7 > 10
ordem de A arredondada:                  2 > 3 > 0.5 > 1 > 5 > 7 > 10
argmax(cheia) = 2 (indice 3/7) | segundo = 3 | argmax(arred.) = 2 | segundo(arred.) = 3
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {1, 2, 3, 5, 7, 10} | corte (menor admissivel) = 1 | contiguo: SIM | sufixo: SIM | prefixo: NAO
argmax admissivel por C1 (a) PURO: SIM | segundo admissivel: SIM
argmax admissivel por C1+guarda (b): SIM
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: SIM
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): nao
N1 — theta (200 seeds) = 0.100

### S3 — 5 instantes: 2026-08-20T15:00:00Z .. 2026-08-21T15:00:00Z

gargalo por instante: criada / criada / criada / criada / criada

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 7/7/8/7/5 | 7 | **reprova** | 0.7/1.1/1.6/1.5/1 | 5 | ok | 2.2857 | 2.3 | 0 |
| 1 | 12/15/15/14/13 | 14 | ok | 1/1/1.2/1.3/1.4 | 5 | ok | 1.4000 | 1.4 | 0 |
| 2 | 19/20/21/23/25 | 21 | ok | 3.9/3.4/1.2/1.2/1.2 | 5 | ok | 3.2500 | 3.3 | 0 |
| 3 | 31/35/33/34/32 | 33 | ok | 12.4/11.2/6.1/3.4/2.9 | 5 | ok | 4.2759 | 4.3 | 0 |
| 5 | 39/43/45/47/48 | 45 | ok | 14.3/13.1/12.4/11.7/11.1 | 5 | ok | 1.2883 | 1.3 | 0 |
| 7 | 59/63/66/69/70 | 66 | ok | 19.8/18.6/17.5/16.8/16 | 5 | ok | 1.2375 | 1.2 | 0 |
| 10 | 80/84/88/91/93 | 88 | ok | 17.1/16.3/15.7/15.2/14.9 | 5 | ok | 1.1477 | 1.1 | 0 |

ordem de A cheia (desc, empate: W menor): 3 > 2 > 0.5 > 1 > 5 > 7 > 10
ordem de A arredondada:                  3 > 2 > 0.5 > 1 > 5 > 7 > 10
argmax(cheia) = 3 (indice 4/7) | segundo = 2 | argmax(arred.) = 3 | segundo(arred.) = 2
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {1, 2, 3, 5, 7, 10} | corte (menor admissivel) = 1 | contiguo: SIM | sufixo: SIM | prefixo: NAO
argmax admissivel por C1 (a) PURO: SIM | segundo admissivel: SIM
argmax admissivel por C1+guarda (b): SIM
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: SIM
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): nao
N1 — theta (200 seeds) = 0.170

### S4 — 5 instantes: 2026-08-20T21:00:00Z .. 2026-08-21T21:00:00Z

gargalo por instante: criada / criada / criada / criada / criada

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 7/8/7/5/3 | 7 | **reprova** | 1.1/1.6/1.5/1/1.3 | 5 | ok | 1.6000 | 1.6 | 0 |
| 1 | 15/15/14/13/10 | 14 | ok | 1/1.2/1.3/1.4/1.4 | 5 | ok | 1.4000 | 1.4 | 0 |
| 2 | 20/21/23/25/25 | 23 | ok | 3.4/1.2/1.2/1.2/1.2 | 5 | ok | 2.8333 | 2.8 | 0 |
| 3 | 35/33/34/32/30 | 33 | ok | 11.2/6.1/3.4/2.9/2.8 | 5 | ok | 4.0000 | 4 | 0 |
| 5 | 43/45/47/48/48 | 47 | ok | 13.1/12.4/11.7/11.1/10.5 | 5 | ok | 1.2476 | 1.2 | 0 |
| 7 | 63/66/69/70/69 | 69 | ok | 18.6/17.5/16.8/16/15.1 | 5 | ok | 1.2318 | 1.2 | 0 |
| 10 | 84/88/91/93/94 | 91 | ok | 16.3/15.7/15.2/14.9/14.7 | 5 | ok | 1.1088 | 1.1 | 0 |

ordem de A cheia (desc, empate: W menor): 3 > 2 > 0.5 > 1 > 5 > 7 > 10
ordem de A arredondada:                  3 > 2 > 0.5 > 1 > 5 > 7 > 10
argmax(cheia) = 3 (indice 4/7) | segundo = 2 | argmax(arred.) = 3 | segundo(arred.) = 2
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {1, 2, 3, 5, 7, 10} | corte (menor admissivel) = 1 | contiguo: SIM | sufixo: SIM | prefixo: NAO
argmax admissivel por C1 (a) PURO: SIM | segundo admissivel: SIM
argmax admissivel por C1+guarda (b): SIM
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: SIM
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): nao
N1 — theta (200 seeds) = 0.145

### S5 — 5 instantes: 2026-08-21T03:00:00Z .. 2026-08-22T03:00:00Z

gargalo por instante: criada / criada / criada / criada / criada

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 8/7/5/3/4 | 5 | **reprova** | 1.6/1.5/1/1.3/3.2 | 5 | ok | 3.2000 | 3.2 | 0 |
| 1 | 15/14/13/10/9 | 13 | ok | 1.2/1.3/1.4/1.4/2 | 5 | ok | 1.6667 | 1.7 | 0 |
| 2 | 21/23/25/25/24 | 24 | ok | 1.2/1.2/1.2/1.2/1.5 | 5 | ok | 1.2500 | 1.3 | 0 |
| 3 | 33/34/32/30/30 | 32 | ok | 6.1/3.4/2.9/2.8/1.4 | 5 | ok | 4.3571 | 4.4 | 0 |
| 5 | 45/47/48/48/49 | 48 | ok | 12.4/11.7/11.1/10.5/9.2 | 5 | ok | 1.3478 | 1.3 | 0 |
| 7 | 66/69/70/69/61 | 69 | ok | 17.5/16.8/16/15.1/10.1 | 5 | ok | 1.7327 | 1.7 | 0 |
| 10 | 88/91/93/94/97 | 93 | ok | 15.7/15.2/14.9/14.7/14.4 | 5 | ok | 1.0903 | 1.1 | 0 |

ordem de A cheia (desc, empate: W menor): 3 > 0.5 > 7 > 1 > 5 > 2 > 10
ordem de A arredondada:                  3 > 0.5 > 1 > 7 > 2 > 5 > 10
argmax(cheia) = 3 (indice 4/7) | segundo = 0.5 | argmax(arred.) = 3 | segundo(arred.) = 0.5
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {1, 2, 3, 5, 7, 10} | corte (menor admissivel) = 1 | contiguo: SIM | sufixo: SIM | prefixo: NAO
argmax admissivel por C1 (a) PURO: SIM | segundo admissivel: **NAO**
argmax admissivel por C1+guarda (b): SIM
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: SIM
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): nao
N1 — theta (200 seeds) = 0.180

### S6 — 5 instantes: 2026-08-21T09:00:00Z .. 2026-08-22T09:00:00Z

gargalo por instante: criada / criada / criada / criada / criada

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 7/5/3/4/3 | 4 | **reprova** | 1.5/1/1.3/3.2/4 | 5 | ok | 4.0000 | 4 | 0 |
| 1 | 14/13/10/9/6 | 10 | ok | 1.3/1.4/1.4/2/2.7 | 5 | ok | 2.0769 | 2.1 | 0 |
| 2 | 23/25/25/24/20 | 24 | ok | 1.2/1.2/1.2/1.5/1.7 | 5 | ok | 1.4167 | 1.4 | 0 |
| 3 | 34/32/30/30/29 | 30 | ok | 3.4/2.9/2.8/1.4/1.5 | 5 | ok | 2.4286 | 2.4 | 0 |
| 5 | 47/48/48/49/48 | 48 | ok | 11.7/11.1/10.5/9.2/8.7 | 5 | ok | 1.3448 | 1.3 | 0 |
| 7 | 69/70/69/61/56 | 69 | ok | 16.8/16/15.1/10.1/10.5 | 5 | ok | 1.6634 | 1.7 | 0 |
| 10 | 91/93/94/97/88 | 93 | ok | 15.2/14.9/14.7/14.4/15.7 | 5 | ok | 1.0903 | 1.1 | 0 |

ordem de A cheia (desc, empate: W menor): 0.5 > 3 > 1 > 7 > 2 > 5 > 10
ordem de A arredondada:                  0.5 > 3 > 1 > 7 > 2 > 5 > 10
argmax(cheia) = 0.5 (indice 1/7) | segundo = 3 | argmax(arred.) = 0.5 | segundo(arred.) = 3
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {1, 2, 3, 5, 7, 10} | corte (menor admissivel) = 1 | contiguo: SIM | sufixo: SIM | prefixo: NAO
argmax admissivel por C1 (a) PURO: **NAO** | segundo admissivel: SIM
argmax admissivel por C1+guarda (b): **NAO**
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: NAO
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): nao
N1 — theta (200 seeds) = 0.145

### S7 — 5 instantes: 2026-08-21T15:00:00Z .. 2026-08-22T15:00:00Z

gargalo por instante: criada / criada / criada / criada / criada

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 5/3/4/3/0 | 3 | **reprova** [vacuo] | 1/1.3/3.2/4/— | 4 | ok | 4.0000 | 4 | 0 |
| 1 | 13/10/9/6/4 | 9 | **reprova** | 1.4/1.4/2/2.7/3.2 | 5 | ok | 2.2857 | 2.3 | 0 |
| 2 | 25/25/24/20/17 | 24 | ok | 1.2/1.2/1.5/1.7/1.8 | 5 | ok | 1.5000 | 1.5 | 0 |
| 3 | 32/30/30/29/29 | 30 | ok | 2.9/2.8/1.4/1.5/1.5 | 5 | ok | 2.0714 | 2.1 | 0 |
| 5 | 48/48/49/48/48 | 48 | ok | 11.1/10.5/9.2/8.7/8.7 | 5 | ok | 1.2759 | 1.3 | 0 |
| 7 | 70/69/61/56/56 | 61 | ok | 16/15.1/10.1/10.5/10.5 | 5 | ok | 1.5842 | 1.6 | 0 |
| 10 | 93/94/97/88/88 | 93 | ok | 14.9/14.7/14.4/15.7/15.7 | 5 | ok | 1.0903 | 1.1 | 0 |

ordem de A cheia (desc, empate: W menor): 0.5 > 1 > 3 > 7 > 2 > 5 > 10
ordem de A arredondada:                  0.5 > 1 > 3 > 7 > 2 > 5 > 10
argmax(cheia) = 0.5 (indice 1/7) | segundo = 1 | argmax(arred.) = 0.5 | segundo(arred.) = 1
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {2, 3, 5, 7, 10} | corte (menor admissivel) = 2 | contiguo: SIM | sufixo: SIM | prefixo: NAO
argmax admissivel por C1 (a) PURO: **NAO** | segundo admissivel: **NAO**
argmax admissivel por C1+guarda (b): **NAO**
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: NAO
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): nao
N1 — theta (200 seeds) = 0.315

### S8 — 5 instantes: 2026-08-21T21:00:00Z .. 2026-08-22T21:00:00Z

gargalo por instante: criada / criada / criada / criada / contexto_pendente

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 3/4/3/0/0 | 3 | **reprova** [vacuo] | 1.3/3.2/4/—/— | 3 | ok | 3.0769 | 3.1 | 0 |
| 1 | 10/9/6/4/3 | 6 | **reprova** | 1.4/2/2.7/3.2/0.1 | 5 | ok | 32.0000 | 32 | 0 |
| 2 | 25/24/20/17/13 | 20 | ok | 1.2/1.5/1.7/1.8/8.8 | 5 | ok | 7.3333 | 7.3 | 0 |
| 3 | 30/30/29/29/33 | 30 | ok | 2.8/1.4/1.5/1.5/12.4 | 5 | ok | 8.8571 | 8.9 | 0 |
| 5 | 48/49/48/48/50 | 48 | ok | 10.5/9.2/8.7/8.7/11 | 5 | ok | 1.2644 | 1.3 | 0 |
| 7 | 69/61/56/56/57 | 57 | ok | 15.1/10.1/10.5/10.5/9.7 | 5 | ok | 1.5567 | 1.6 | 0 |
| 10 | 94/97/88/88/88 | 88 | ok | 14.7/14.4/15.7/15.7/6.3 | 5 | ok | 2.4921 | 2.5 | 0 |

ordem de A cheia (desc, empate: W menor): 1 > 3 > 2 > 0.5 > 10 > 7 > 5
ordem de A arredondada:                  1 > 3 > 2 > 0.5 > 10 > 7 > 5
argmax(cheia) = 1 (indice 2/7) | segundo = 3 | argmax(arred.) = 1 | segundo(arred.) = 3
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {2, 3, 5, 7, 10} | corte (menor admissivel) = 2 | contiguo: SIM | sufixo: SIM | prefixo: NAO
argmax admissivel por C1 (a) PURO: **NAO** | segundo admissivel: SIM
argmax admissivel por C1+guarda (b): **NAO**
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: NAO
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): nao
N1 — theta (200 seeds) = 0.310

### S9 — 5 instantes: 2026-08-22T03:00:00Z .. 2026-08-23T03:00:00Z

gargalo por instante: criada / criada / criada / contexto_pendente / contexto_pendente

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 4/3/0/0/0 | 0 | **reprova** [vacuo] | 3.2/4/—/—/— | 2 | reprova | 1.2500 | 1.3 | 0 |
| 1 | 9/6/4/3/0 | 4 | **reprova** [vacuo] | 2/2.7/3.2/0.1/— | 4 | ok | 32.0000 | 32 | 0 |
| 2 | 24/20/17/13/9 | 17 | ok | 1.5/1.7/1.8/8.8/7.4 | 5 | ok | 5.8667 | 5.9 | 0 |
| 3 | 30/29/29/33/28 | 29 | ok | 1.4/1.5/1.5/12.4/11.8 | 5 | ok | 8.8571 | 8.9 | 0 |
| 5 | 49/48/48/50/47 | 48 | ok | 9.2/8.7/8.7/11/11.7 | 5 | ok | 1.3448 | 1.3 | 0 |
| 7 | 61/56/56/57/55 | 56 | ok | 10.1/10.5/10.5/9.7/10 | 5 | ok | 1.0825 | 1.1 | 0 |
| 10 | 97/88/88/88/77 | 88 | ok | 14.4/15.7/15.7/6.3/7.2 | 5 | ok | 2.4921 | 2.5 | 0 |

ordem de A cheia (desc, empate: W menor): 1 > 3 > 2 > 10 > 5 > 0.5 > 7
ordem de A arredondada:                  1 > 3 > 2 > 10 > 0.5 > 5 > 7
argmax(cheia) = 1 (indice 2/7) | segundo = 3 | argmax(arred.) = 1 | segundo(arred.) = 3
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {2, 3, 5, 7, 10} | corte (menor admissivel) = 2 | contiguo: SIM | sufixo: SIM | prefixo: NAO
argmax admissivel por C1 (a) PURO: **NAO** | segundo admissivel: SIM
argmax admissivel por C1+guarda (b): **NAO**
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: NAO
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): nao
N1 — theta (200 seeds) = 0.280

### S10 — 5 instantes: 2026-08-22T09:00:00Z .. 2026-08-23T09:00:00Z

gargalo por instante: criada / criada / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 3/0/0/0/0 | 0 | **reprova** [vacuo] | 4/—/—/—/— | 1 | reprova | 1.0000 | 1 | 0 |
| 1 | 6/4/3/0/0 | 3 | **reprova** [vacuo] | 2.7/3.2/0.1/—/— | 3 | ok | 32.0000 | 32 | 0 |
| 2 | 20/17/13/9/7 | 13 | ok | 1.7/1.8/8.8/7.4/9.5 | 5 | ok | 5.5882 | 5.6 | 0 |
| 3 | 29/29/33/28/21 | 29 | ok | 1.5/1.5/12.4/11.8/10 | 5 | ok | 8.2667 | 8.3 | 0 |
| 5 | 48/48/50/47/45 | 48 | ok | 8.7/8.7/11/11.7/12.2 | 5 | ok | 1.4023 | 1.4 | 0 |
| 7 | 56/56/57/55/54 | 56 | ok | 10.5/10.5/9.7/10/10.2 | 5 | ok | 1.0825 | 1.1 | 0 |
| 10 | 88/88/88/77/77 | 88 | ok | 15.7/15.7/6.3/7.2/7.2 | 5 | ok | 2.4921 | 2.5 | 0 |

ordem de A cheia (desc, empate: W menor): 1 > 3 > 2 > 10 > 5 > 7 > 0.5
ordem de A arredondada:                  1 > 3 > 2 > 10 > 5 > 7 > 0.5
argmax(cheia) = 1 (indice 2/7) | segundo = 3 | argmax(arred.) = 1 | segundo(arred.) = 3
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {2, 3, 5, 7, 10} | corte (menor admissivel) = 2 | contiguo: SIM | sufixo: SIM | prefixo: NAO
argmax admissivel por C1 (a) PURO: **NAO** | segundo admissivel: SIM
argmax admissivel por C1+guarda (b): **NAO**
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: NAO
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): nao
N1 — theta (200 seeds) = 0.260

### S11 — 5 instantes: 2026-08-22T15:00:00Z .. 2026-08-23T15:00:00Z

gargalo por instante: criada / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 0/0/0/0/0 | 0 | **reprova** [vacuo] | —/—/—/—/— | 0 | reprova | — | — | 0 |
| 1 | 4/3/0/0/0 | 0 | **reprova** [vacuo] | 3.2/0.1/—/—/— | 2 | reprova | 32.0000 | 32 | 0 |
| 2 | 17/13/9/7/4 | 9 | **reprova** | 1.8/8.8/7.4/9.5/0.1 | 5 | ok | 95.0000 | 95 | 0 |
| 3 | 29/33/28/21/18 | 28 | ok | 1.5/12.4/11.8/10/8.8 | 5 | ok | 8.2667 | 8.3 | 0 |
| 5 | 48/50/47/45/43 | 47 | ok | 8.7/11/11.7/12.2/12.8 | 5 | ok | 1.4713 | 1.5 | 0 |
| 7 | 56/57/55/54/53 | 55 | ok | 10.5/9.7/10/10.2/10.4 | 5 | ok | 1.0825 | 1.1 | 0 |
| 10 | 88/88/77/77/77 | 77 | ok | 15.7/6.3/7.2/7.2/7.2 | 5 | ok | 2.4921 | 2.5 | 0 |

ordem de A cheia (desc, empate: W menor): 2 > 1 > 3 > 10 > 5 > 7
ordem de A arredondada:                  2 > 1 > 3 > 10 > 5 > 7
argmax(cheia) = 2 (indice 3/7) | segundo = 1 | argmax(arred.) = 2 | segundo(arred.) = 1
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {3, 5, 7, 10} | corte (menor admissivel) = 3 | contiguo: SIM | sufixo: SIM | prefixo: NAO
argmax admissivel por C1 (a) PURO: **NAO** | segundo admissivel: **NAO**
argmax admissivel por C1+guarda (b): **NAO**
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: NAO
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): nao
N1 — theta (200 seeds) = 0.470

### S12 — 5 instantes: 2026-08-22T21:00:00Z .. 2026-08-23T21:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 0/0/0/0/0 | 0 | **reprova** [vacuo] | —/—/—/—/— | 0 | reprova | — | — | 0 |
| 1 | 3/0/0/0/0 | 0 | **reprova** [vacuo] | 0.1/—/—/—/— | 1 | reprova | 1.0000 | 1 | 0 |
| 2 | 13/9/7/4/3 | 7 | **reprova** | 8.8/7.4/9.5/0.1/0.1 | 5 | ok | 95.0000 | 95 | 0 |
| 3 | 33/28/21/18/13 | 21 | ok | 12.4/11.8/10/8.8/8.8 | 5 | ok | 1.4091 | 1.4 | 0 |
| 5 | 50/47/45/43/41 | 45 | ok | 11/11.7/12.2/12.8/13.4 | 5 | ok | 1.2182 | 1.2 | 0 |
| 7 | 57/55/54/53/52 | 54 | ok | 9.7/10/10.2/10.4/10.6 | 5 | ok | 1.0928 | 1.1 | 0 |
| 10 | 88/77/77/77/77 | 77 | ok | 6.3/7.2/7.2/7.2/7.2 | 5 | ok | 1.1429 | 1.1 | 0 |

ordem de A cheia (desc, empate: W menor): 2 > 3 > 5 > 10 > 7 > 1
ordem de A arredondada:                  2 > 3 > 5 > 7 > 10 > 1
argmax(cheia) = 2 (indice 3/7) | segundo = 3 | argmax(arred.) = 2 | segundo(arred.) = 3
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {3, 5, 7, 10} | corte (menor admissivel) = 3 | contiguo: SIM | sufixo: SIM | prefixo: NAO
argmax admissivel por C1 (a) PURO: **NAO** | segundo admissivel: SIM
argmax admissivel por C1+guarda (b): **NAO**
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: NAO
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): nao
N1 — theta (200 seeds) = 0.465

### S13 — 5 instantes: 2026-08-23T03:00:00Z .. 2026-08-24T03:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 0/0/0/0/0 | 0 | **reprova** [vacuo] | —/—/—/—/— | 0 | reprova | — | — | 0 |
| 1 | 0/0/0/0/0 | 0 | **reprova** [vacuo] | —/—/—/—/— | 0 | reprova | — | — | 0 |
| 2 | 9/7/4/3/0 | 4 | **reprova** [vacuo] | 7.4/9.5/0.1/0.1/— | 4 | ok | 95.0000 | 95 | 0 |
| 3 | 28/21/18/13/9 | 18 | ok | 11.8/10/8.8/8.8/7.4 | 5 | ok | 1.5946 | 1.6 | 0 |
| 5 | 47/45/43/41/38 | 43 | ok | 11.7/12.2/12.8/13.4/13.2 | 5 | ok | 1.1453 | 1.1 | 0 |
| 7 | 55/54/53/52/51 | 53 | ok | 10/10.2/10.4/10.6/10.8 | 5 | ok | 1.0800 | 1.1 | 0 |
| 10 | 77/77/77/77/76 | 77 | ok | 7.2/7.2/7.2/7.2/7.3 | 5 | ok | 1.0139 | 1 | 0 |

ordem de A cheia (desc, empate: W menor): 2 > 3 > 5 > 7 > 10
ordem de A arredondada:                  2 > 3 > 5 > 7 > 10
argmax(cheia) = 2 (indice 3/7) | segundo = 3 | argmax(arred.) = 2 | segundo(arred.) = 3
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {3, 5, 7, 10} | corte (menor admissivel) = 3 | contiguo: SIM | sufixo: SIM | prefixo: NAO
argmax admissivel por C1 (a) PURO: **NAO** | segundo admissivel: SIM
argmax admissivel por C1+guarda (b): **NAO**
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: NAO
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): nao
N1 — theta (200 seeds) = 0.450

### S14 — 5 instantes: 2026-08-23T09:00:00Z .. 2026-08-24T09:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 0/0/0/0/0 | 0 | **reprova** [vacuo] | —/—/—/—/— | 0 | reprova | — | — | 0 |
| 1 | 0/0/0/0/0 | 0 | **reprova** [vacuo] | —/—/—/—/— | 0 | reprova | — | — | 0 |
| 2 | 7/4/3/0/0 | 3 | **reprova** [vacuo] | 9.5/0.1/0.1/—/— | 3 | ok | 95.0000 | 95 | 0 |
| 3 | 21/18/13/9/7 | 13 | ok | 10/8.8/8.8/7.4/9.5 | 5 | ok | 1.3514 | 1.4 | 0 |
| 5 | 45/43/41/38/37 | 41 | ok | 12.2/12.8/13.4/13.2/12.7 | 5 | ok | 1.0984 | 1.1 | 0 |
| 7 | 54/53/52/51/50 | 52 | ok | 10.2/10.4/10.6/10.8/11 | 5 | ok | 1.0784 | 1.1 | 0 |
| 10 | 77/77/77/76/76 | 77 | ok | 7.2/7.2/7.2/7.3/7.3 | 5 | ok | 1.0139 | 1 | 0 |

ordem de A cheia (desc, empate: W menor): 2 > 3 > 5 > 7 > 10
ordem de A arredondada:                  2 > 3 > 5 > 7 > 10
argmax(cheia) = 2 (indice 3/7) | segundo = 3 | argmax(arred.) = 2 | segundo(arred.) = 3
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {3, 5, 7, 10} | corte (menor admissivel) = 3 | contiguo: SIM | sufixo: SIM | prefixo: NAO
argmax admissivel por C1 (a) PURO: **NAO** | segundo admissivel: SIM
argmax admissivel por C1+guarda (b): **NAO**
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: NAO
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): nao
N1 — theta (200 seeds) = 0.440

### S15 — 5 instantes: 2026-08-23T15:00:00Z .. 2026-08-24T15:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 0/0/0/0/0 | 0 | **reprova** [vacuo] | —/—/—/—/— | 0 | reprova | — | — | 0 |
| 1 | 0/0/0/0/0 | 0 | **reprova** [vacuo] | —/—/—/—/— | 0 | reprova | — | — | 0 |
| 2 | 4/3/0/0/0 | 0 | **reprova** [vacuo] | 0.1/0.1/—/—/— | 2 | reprova | 1.0000 | 1 | 0 |
| 3 | 18/13/9/7/4 | 9 | **reprova** | 8.8/8.8/7.4/9.5/0.1 | 5 | ok | 95.0000 | 95 | 0 |
| 5 | 43/41/38/37/35 | 38 | ok | 12.8/13.4/13.2/12.7/12.4 | 5 | ok | 1.0806 | 1.1 | 0 |
| 7 | 53/52/51/50/50 | 51 | ok | 10.4/10.6/10.8/11/11 | 5 | ok | 1.0577 | 1.1 | 0 |
| 10 | 77/77/76/76/75 | 76 | ok | 7.2/7.2/7.3/7.3/7.4 | 5 | ok | 1.0278 | 1 | 0 |

ordem de A cheia (desc, empate: W menor): 3 > 5 > 7 > 10 > 2
ordem de A arredondada:                  3 > 5 > 7 > 2 > 10
argmax(cheia) = 3 (indice 4/7) | segundo = 5 | argmax(arred.) = 3 | segundo(arred.) = 5
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {5, 7, 10} | corte (menor admissivel) = 5 | contiguo: SIM | sufixo: SIM | prefixo: NAO
argmax admissivel por C1 (a) PURO: **NAO** | segundo admissivel: SIM
argmax admissivel por C1+guarda (b): **NAO**
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: NAO
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): nao
N1 — theta (200 seeds) = 0.620

### S16 — 5 instantes: 2026-08-23T21:00:00Z .. 2026-08-24T21:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 0/0/0/0/13 | 0 | **reprova** [vacuo] | —/—/—/—/48.2 | 1 | reprova | 1.0000 | 1 | 0 |
| 1 | 0/0/0/0/13 | 0 | **reprova** [vacuo] | —/—/—/—/48.2 | 1 | reprova | 1.0000 | 1 | 0 |
| 2 | 3/0/0/0/13 | 0 | **reprova** [vacuo] | 0.1/—/—/—/48.2 | 2 | reprova | 482.0000 | 482 | 0 |
| 3 | 13/9/7/4/16 | 9 | **reprova** | 8.8/7.4/9.5/0.1/39.2 | 5 | ok | 392.0000 | 392 | 0 |
| 5 | 41/38/37/35/46 | 38 | ok | 13.4/13.2/12.7/12.4/22.5 | 5 | ok | 1.8145 | 1.8 | 0 |
| 7 | 52/51/50/50/63 | 51 | ok | 10.6/10.8/11/11/18.7 | 5 | ok | 1.7642 | 1.8 | 0 |
| 10 | 77/76/76/75/86 | 76 | ok | 7.2/7.3/7.3/7.4/13.7 | 5 | ok | 1.9028 | 1.9 | 0 |

ordem de A cheia (desc, empate: W menor): 2 > 3 > 10 > 5 > 7 > 0.5 > 1
ordem de A arredondada:                  2 > 3 > 10 > 5 > 7 > 0.5 > 1
argmax(cheia) = 2 (indice 3/7) | segundo = 3 | argmax(arred.) = 2 | segundo(arred.) = 3
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {5, 7, 10} | corte (menor admissivel) = 5 | contiguo: SIM | sufixo: SIM | prefixo: NAO
argmax admissivel por C1 (a) PURO: **NAO** | segundo admissivel: **NAO**
argmax admissivel por C1+guarda (b): **NAO**
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: NAO
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): nao
N1 — theta (200 seeds) = 0.620

### S17 — 5 instantes: 2026-08-24T03:00:00Z .. 2026-08-25T03:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 0/0/0/13/17 | 0 | **reprova** [vacuo] | —/—/—/48.2/50.5 | 2 | reprova | 1.0477 | 1 | 0 |
| 1 | 0/0/0/13/17 | 0 | **reprova** [vacuo] | —/—/—/48.2/50.5 | 2 | reprova | 1.0477 | 1 | 0 |
| 2 | 0/0/0/13/17 | 0 | **reprova** [vacuo] | —/—/—/48.2/50.5 | 2 | reprova | 1.0477 | 1 | 0 |
| 3 | 9/7/4/16/17 | 9 | **reprova** | 7.4/9.5/0.1/39.2/50.5 | 5 | ok | 505.0000 | 505 | 0 |
| 5 | 38/37/35/46/45 | 38 | ok | 13.2/12.7/12.4/22.5/26.4 | 5 | ok | 2.1290 | 2.1 | 0 |
| 7 | 51/50/50/63/64 | 51 | ok | 10.8/11/11/18.7/22 | 5 | ok | 2.0370 | 2 | 0 |
| 10 | 76/76/75/86/79 | 76 | ok | 7.3/7.3/7.4/13.7/17.8 | 5 | ok | 2.4384 | 2.4 | 0 |

ordem de A cheia (desc, empate: W menor): 3 > 10 > 5 > 7 > 0.5 > 1 > 2
ordem de A arredondada:                  3 > 10 > 5 > 7 > 0.5 > 1 > 2
argmax(cheia) = 3 (indice 4/7) | segundo = 10 | argmax(arred.) = 3 | segundo(arred.) = 10
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {5, 7, 10} | corte (menor admissivel) = 5 | contiguo: SIM | sufixo: SIM | prefixo: NAO
argmax admissivel por C1 (a) PURO: **NAO** | segundo admissivel: SIM
argmax admissivel por C1+guarda (b): **NAO**
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: NAO
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): nao
N1 — theta (200 seeds) = 0.585

### S18 — 5 instantes: 2026-08-24T09:00:00Z .. 2026-08-25T09:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 0/0/13/17/30 | 13 | ok [vacuo] | —/—/48.2/50.5/44.2 | 3 | ok | 1.1425 | 1.1 | 0 |
| 1 | 0/0/13/17/43 | 13 | ok [vacuo] | —/—/48.2/50.5/45.4 | 3 | ok | 1.1123 | 1.1 | 0 |
| 2 | 0/0/13/17/43 | 13 | ok [vacuo] | —/—/48.2/50.5/45.4 | 3 | ok | 1.1123 | 1.1 | 0 |
| 3 | 7/4/16/17/43 | 16 | ok | 9.5/0.1/39.2/50.5/45.4 | 5 | ok | 505.0000 | 505 | 0 |
| 5 | 37/35/46/45/64 | 45 | ok | 12.7/12.4/22.5/26.4/33.8 | 5 | ok | 2.7258 | 2.7 | 0 |
| 7 | 50/50/63/64/88 | 63 | ok | 11/11/18.7/22/28.4 | 5 | ok | 2.5818 | 2.6 | 0 |
| 10 | 76/75/86/79/100 | 79 | ok | 7.3/7.4/13.7/17.8/25 | 5 | ok | 3.4247 | 3.4 | 0 |

ordem de A cheia (desc, empate: W menor): 3 > 10 > 5 > 7 > 0.5 > 1 > 2
ordem de A arredondada:                  3 > 10 > 5 > 7 > 0.5 > 1 > 2
argmax(cheia) = 3 (indice 4/7) | segundo = 10 | argmax(arred.) = 3 | segundo(arred.) = 10
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {0.5, 1, 2, 3, 5, 7, 10} | corte (menor admissivel) = 0.5 | contiguo: SIM | sufixo: SIM | prefixo: SIM
argmax admissivel por C1 (a) PURO: SIM | segundo admissivel: SIM
argmax admissivel por C1+guarda (b): SIM
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: SIM
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): SIM
N1 — theta (200 seeds) = 0.000

### S19 — 5 instantes: 2026-08-24T15:00:00Z .. 2026-08-25T15:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 0/13/17/30/26 | 17 | ok [vacuo] | —/48.2/50.5/44.2/42 | 4 | ok | 1.2024 | 1.2 | 0 |
| 1 | 0/13/17/43/43 | 17 | ok [vacuo] | —/48.2/50.5/45.4/45.4 | 4 | ok | 1.1123 | 1.1 | 0 |
| 2 | 0/13/17/43/43 | 17 | ok [vacuo] | —/48.2/50.5/45.4/45.4 | 4 | ok | 1.1123 | 1.1 | 0 |
| 3 | 4/16/17/43/43 | 17 | ok | 0.1/39.2/50.5/45.4/45.4 | 5 | ok | 505.0000 | 505 | 0 |
| 5 | 35/46/45/64/61 | 46 | ok | 12.4/22.5/26.4/33.8/34.6 | 5 | ok | 2.7903 | 2.8 | 0 |
| 7 | 50/63/64/88/86 | 64 | ok | 11/18.7/22/28.4/29.1 | 5 | ok | 2.6455 | 2.6 | 0 |
| 10 | 75/86/79/100/100 | 86 | ok | 7.4/13.7/17.8/25/25 | 5 | ok | 3.3784 | 3.4 | 0 |

ordem de A cheia (desc, empate: W menor): 3 > 10 > 5 > 7 > 0.5 > 1 > 2
ordem de A arredondada:                  3 > 10 > 5 > 7 > 0.5 > 1 > 2
argmax(cheia) = 3 (indice 4/7) | segundo = 10 | argmax(arred.) = 3 | segundo(arred.) = 10
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {0.5, 1, 2, 3, 5, 7, 10} | corte (menor admissivel) = 0.5 | contiguo: SIM | sufixo: SIM | prefixo: SIM
argmax admissivel por C1 (a) PURO: SIM | segundo admissivel: SIM
argmax admissivel por C1+guarda (b): SIM
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: SIM
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): SIM
N1 — theta (200 seeds) = 0.000

### S20 — 5 instantes: 2026-08-24T21:00:00Z .. 2026-08-25T21:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 13/17/30/26/0 | 17 | ok [vacuo] | 48.2/50.5/44.2/42/— | 4 | ok | 1.2024 | 1.2 | 0 |
| 1 | 13/17/43/43/30 | 30 | ok | 48.2/50.5/45.4/45.4/44.2 | 5 | ok | 1.1425 | 1.1 | 0 |
| 2 | 13/17/43/43/43 | 43 | ok | 48.2/50.5/45.4/45.4/45.4 | 5 | ok | 1.1123 | 1.1 | 0 |
| 3 | 16/17/43/43/43 | 43 | ok | 39.2/50.5/45.4/45.4/45.4 | 5 | ok | 1.2883 | 1.3 | 0 |
| 5 | 46/45/64/61/56 | 56 | ok | 22.5/26.4/33.8/34.6/36.9 | 5 | ok | 1.6400 | 1.6 | 0 |
| 7 | 63/64/88/86/84 | 84 | ok | 18.7/22/28.4/29.1/29.8 | 5 | ok | 1.5936 | 1.6 | 0 |
| 10 | 86/79/100/100/100 | 100 | ok | 13.7/17.8/25/25/25 | 5 | ok | 1.8248 | 1.8 | 0 |

ordem de A cheia (desc, empate: W menor): 10 > 5 > 7 > 3 > 0.5 > 1 > 2
ordem de A arredondada:                  10 > 5 > 7 > 3 > 0.5 > 1 > 2
argmax(cheia) = 10 (indice 7/7) | segundo = 5 | argmax(arred.) = 10 | segundo(arred.) = 5
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {0.5, 1, 2, 3, 5, 7, 10} | corte (menor admissivel) = 0.5 | contiguo: SIM | sufixo: SIM | prefixo: SIM
argmax admissivel por C1 (a) PURO: SIM | segundo admissivel: SIM
argmax admissivel por C1+guarda (b): SIM
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: SIM
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): SIM
N1 — theta (200 seeds) = 0.000

### S21 — 5 instantes: 2026-08-25T03:00:00Z .. 2026-08-26T03:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 17/30/26/0/4 | 17 | ok [vacuo] | 50.5/44.2/42/—/8 | 4 | ok | 6.3125 | 6.3 | 0 |
| 1 | 17/43/43/30/30 | 30 | ok | 50.5/45.4/45.4/44.2/37.5 | 5 | ok | 1.3467 | 1.3 | 0 |
| 2 | 17/43/43/43/47 | 43 | ok | 50.5/45.4/45.4/45.4/42.2 | 5 | ok | 1.1967 | 1.2 | 0 |
| 3 | 17/43/43/43/47 | 43 | ok | 50.5/45.4/45.4/45.4/42.2 | 5 | ok | 1.1967 | 1.2 | 0 |
| 5 | 45/64/61/56/56 | 56 | ok | 26.4/33.8/34.6/36.9/36.6 | 5 | ok | 1.3977 | 1.4 | 0 |
| 7 | 64/88/86/84/85 | 85 | ok | 22/28.4/29.1/29.8/29.2 | 5 | ok | 1.3545 | 1.4 | 0 |
| 10 | 79/100/100/100/102 | 100 | ok | 17.8/25/25/25/24.8 | 5 | ok | 1.4045 | 1.4 | 0 |

ordem de A cheia (desc, empate: W menor): 0.5 > 10 > 5 > 7 > 1 > 2 > 3
ordem de A arredondada:                  0.5 > 5 > 7 > 10 > 1 > 2 > 3
argmax(cheia) = 0.5 (indice 1/7) | segundo = 10 | argmax(arred.) = 0.5 | segundo(arred.) = 5
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: **SIM**
admissiveis por C1: {0.5, 1, 2, 3, 5, 7, 10} | corte (menor admissivel) = 0.5 | contiguo: SIM | sufixo: SIM | prefixo: SIM
argmax admissivel por C1 (a) PURO: SIM | segundo admissivel: SIM
argmax admissivel por C1+guarda (b): SIM
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: SIM
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): SIM
N1 — theta (200 seeds) = 0.000

### S22 — 5 instantes: 2026-08-25T09:00:00Z .. 2026-08-26T09:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 30/26/0/4/9 | 9 | **reprova** [vacuo] | 44.2/42/—/8/10.5 | 4 | ok | 5.5250 | 5.5 | 0 |
| 1 | 43/43/30/30/9 | 30 | ok | 45.4/45.4/44.2/37.5/10.5 | 5 | ok | 4.3238 | 4.3 | 0 |
| 2 | 43/43/43/47/52 | 43 | ok | 45.4/45.4/45.4/42.2/39.4 | 5 | ok | 1.1523 | 1.2 | 0 |
| 3 | 43/43/43/47/52 | 43 | ok | 45.4/45.4/45.4/42.2/39.4 | 5 | ok | 1.1523 | 1.2 | 0 |
| 5 | 64/61/56/56/59 | 59 | ok | 33.8/34.6/36.9/36.6/35.8 | 5 | ok | 1.0917 | 1.1 | 0 |
| 7 | 88/86/84/85/89 | 86 | ok | 28.4/29.1/29.8/29.2/28.3 | 5 | ok | 1.0530 | 1.1 | 0 |
| 10 | 100/100/100/102/106 | 100 | ok | 25/25/25/24.8/24.5 | 5 | ok | 1.0204 | 1 | 0 |

ordem de A cheia (desc, empate: W menor): 0.5 > 1 > 2 > 3 > 5 > 7 > 10
ordem de A arredondada:                  0.5 > 1 > 2 > 3 > 5 > 7 > 10
argmax(cheia) = 0.5 (indice 1/7) | segundo = 1 | argmax(arred.) = 0.5 | segundo(arred.) = 1
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {1, 2, 3, 5, 7, 10} | corte (menor admissivel) = 1 | contiguo: SIM | sufixo: SIM | prefixo: NAO
argmax admissivel por C1 (a) PURO: **NAO** | segundo admissivel: SIM
argmax admissivel por C1+guarda (b): **NAO**
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: NAO
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): nao
N1 — theta (200 seeds) = 0.140

## 3. Sintese das 25 grades

| grade | argmax A | 2o | corte C1 | admiss. | forma | argmax adm.(a) | 2o adm.(a) | argmax adm.(b) | theta |
|---|--:|--:|--:|---|---|:-:|:-:|:-:|--:|
| G1 | 0.5 * | 1 | 0.5 | {0.5,1,2,3,5,7,10} | todos | SIM | SIM | SIM | 0.000 |
| G2 | 3 | 2 | 2 | {2,3,5,7,10} | sufixo | SIM | SIM | SIM | 0.270 |
| G3 | 1 | 2 | 2 | {2,3,5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0.500 |
| S1 | 2 | 3 | 1 | {1,2,3,5,7,10} | sufixo | SIM | SIM | SIM | 0.155 |
| S2 | 2 | 3 | 1 | {1,2,3,5,7,10} | sufixo | SIM | SIM | SIM | 0.100 |
| S3 | 3 | 2 | 1 | {1,2,3,5,7,10} | sufixo | SIM | SIM | SIM | 0.170 |
| S4 | 3 | 2 | 1 | {1,2,3,5,7,10} | sufixo | SIM | SIM | SIM | 0.145 |
| S5 | 3 | 0.5 * | 1 | {1,2,3,5,7,10} | sufixo | SIM | **NAO** | SIM | 0.180 |
| S6 | 0.5 * | 3 | 1 | {1,2,3,5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0.145 |
| S7 | 0.5 * | 1 | 2 | {2,3,5,7,10} | sufixo | **NAO** | **NAO** | **NAO** | 0.315 |
| S8 | 1 | 3 | 2 | {2,3,5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0.310 |
| S9 | 1 | 3 | 2 | {2,3,5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0.280 |
| S10 | 1 | 3 | 2 | {2,3,5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0.260 |
| S11 | 2 | 1 | 3 | {3,5,7,10} | sufixo | **NAO** | **NAO** | **NAO** | 0.470 |
| S12 | 2 | 3 | 3 | {3,5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0.465 |
| S13 | 2 | 3 | 3 | {3,5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0.450 |
| S14 | 2 | 3 | 3 | {3,5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0.440 |
| S15 | 3 | 5 | 5 | {5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0.620 |
| S16 | 2 | 3 | 5 | {5,7,10} | sufixo | **NAO** | **NAO** | **NAO** | 0.620 |
| S17 | 3 | 10 | 5 | {5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0.585 |
| S18 | 3 | 10 | 0.5 | {0.5,1,2,3,5,7,10} | todos | SIM | SIM | SIM | 0.000 |
| S19 | 3 | 10 | 0.5 | {0.5,1,2,3,5,7,10} | todos | SIM | SIM | SIM | 0.000 |
| S20 | 10 | 5 | 0.5 | {0.5,1,2,3,5,7,10} | todos | SIM | SIM | SIM | 0.000 |
| S21 | 0.5 * | 10 | 0.5 | {0.5,1,2,3,5,7,10} | todos | SIM | SIM | SIM | 0.000 |
| S22 | 0.5 * | 1 | 1 | {1,2,3,5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0.140 |

## 4. N0 — controle de estrutura, dedutivo

| medida | resultado |
|---|---|
| conjunto admissivel por C1 e CONTIGUO | **25 de 25** |
| conjunto admissivel por C1 e SUFIXO | **25 de 25** |
| conjunto admissivel por C1 e PREFIXO | **5 de 25** |
| mediana de n nao-decrescente em W | **25 de 25** |
| n nao-decrescente em W, instante a instante | **25 de 25** |
| corte de C1 a ESQUERDA do argmax (por indice) | **11 de 25** |
| grades degeneradas (C1 nao admite nenhum W) | **0** |
| grades saturadas (C1 admite os sete W) | **5** |
| divergencia argmax cheia x arredondada | **0 de 25** |

## 5. Veredito do criterio de morte, e o delta que discrimina

argmax inadmissivel por C1 (a), nao-degeneradas: **14 de 25** — G3, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S22
segundo inadmissivel por C1 (a), nao-degeneradas: **4 de 25** — S5, S7, S11, S16
argmax inadmissivel sob (b) C1+guarda: **14 de 25** — G3, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S22
veredito LITERAL (25 grades, argmax inadmissivel em 14): NAO DISPARA
veredito NAO-DEGENERADO (GOVERNANTE): NAO DISPARA

N1 — theta medio = 0.2648 | sigma = 0.2012 | min = 0.000 (G1) | max = 0.620 (S15)
f_obs = 14/25 = 0.5600
**delta = f_obs - <theta> = 0.2952** | limiar de legibilidade pre-registrado: |delta| >= 0,10 -> LEGIVEL
P(nenhuma grade inadmissivel | N1, independencia SUPOSTA e falsa) = 1.5654e-4
P(pelo menos uma | N1, idem) = 0.999843 — o criterio de sucesso e satisfeito por acaso nessa fracao das realizacoes

## 6. POST-HOC — re-agregacoes escritas DEPOIS de ver a secao 5

6.a — sem as 5 grades SATURADAS (theta = 0 por construcao: nao ha W reprovado onde o argmax pudesse cair):
      grades = 20 | <theta> = 0.3310 | f_obs = 0.7000 | delta = 0.3690

6.b — pares (grade, W) em que C1 ADMITE um W com n = 0 em algum instante: **11**
      grades afetadas: 7 de 25
      lista: G1:W=0.5(n=43/28/0/2/8/12) | G2:W=2(n=19/25/17/4/0) | G3:W=2(n=18/20/19/20/21/23/25/25/24/20/17/13/9/7/4/3/0/0/0/13/17/43/43/43/47/52) | S18:W=0.5(n=0/0/13/17/30) | S18:W=1(n=0/0/13/17/43) | S18:W=2(n=0/0/13/17/43) | S19:W=0.5(n=0/13/17/30/26) | S19:W=1(n=0/13/17/43/43) | S19:W=2(n=0/13/17/43/43) | S20:W=0.5(n=13/17/30/26/0) | S21:W=0.5(n=17/30/26/0/4)

6.c — pares (grade, W) com mediana de n EXATAMENTE no piso 10: **2** — G1:W=0.5, S6:W=1

6.d — grades em que o argmax e inadmissivel por C2 (RES-T-114 sec. 3.1): S19, S20
      grades em que o argmax e inadmissivel por C1 (aqui): G3, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S22
      **intersecao: VAZIA**
      estado de S19/S20 sob C1: S19=SATURADA, S20=SATURADA

## research/revisoes/RC-T-116-a-fragilidade-do-piso-10-foi-instrumentada-so-no-sentido-que.md

---
id: RC-T-116
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-116
ator: agente-2
severidade: maior
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-08-27
atualizado_em: 2026-08-27
---

# RC-T-116 — a fragilidade do piso 10 foi instrumentada so no sentido que aumenta a contagem: 5 das 14 grades positivas, inclusive a S15 que a secao 3.2 nomeia como testemunha do passou, tem mediana_t n do argmax exatamente 9, e no piso 9 a contagem cai de 14 para 9

## Contrato e execução

**O que a tarefa prometia.** Medir, sobre as 25 grades pre-registradas de T-114 e com o mesmo
instrumento, em quantas o argmax de `A` e reprovado por `C1`, e em quantas o conjunto
admissivel por `C1` e um prefixo. Criterio de morte: dispara se em **todas** as 25 o argmax
**e** o segundo forem admissiveis.

**O que a entrega mede.** Argmax inadmissivel por `C1` em **14 de 25**; segundo inadmissivel em
**4 de 25**; conjunto admissivel sufixo em 25 de 25 e prefixo proprio em 0 de 25. Criterio de
morte **nao dispara**. Classificacao `passou`, rigor R2.

**Reproduzi tudo antes de criticar, e reproduziu.** Nao aceitei nenhum numero da prosa:

- `node outbox/codigo/medir-c1-selecao.js` re-rodado por mim devolve `sha256`
  `94ecab1f3428f64db54a8d85f7ce8b228c9fe1782fd6607c5f79036124be2524` — **identico byte a byte**
  a `outbox/tabelas/medicao.txt`, `diff` vazio;
- os tres `sha256` publicados na secao 2 (programa `4999e06e...` 27.173 B, saida `94ecab1f...`
  50.921 B, cadeia congelada `af09e376...`) conferem os tres;
- a receita de congelamento da secao 1.10, rodada por mim, devolve
  `dbd2c1f9cbc92a327f03f9312708793a926d7fdd56672f763e3ee829d7fb4f60` sobre **258 linhas** —
  exatamente o valor e a contagem publicados na secao 1.11, e o hash esta fora da regiao que
  autentica, como a propria secao 1.10 exige contra o defeito de `RC-T-107` achado 3;
- o cross-check de `A` contra a coluna publicada em `medicao.txt` de T-114 foi **refeito por
  mim com percurso proprio**: **175 pares `(grade, W)` casados, 0 divergentes, 0 ausentes**.

**A lacuna.** Nao esta na medicao, que e determinista e reproduz. Esta no que a entrega
**instrumentou** sobre a propria fragilidade, e no que a secao 9 lista como evidencia
sobrevivente. Os quatro achados abaixo.

## Achados

### Achado 1 — `maior`. A sonda de fragilidade do piso e de um lado so, e o lado que ela nao olha e o que derruba a testemunha

A secao 7.3 se chama *"Dois vereditos inteiros dependem de UMA unidade na contagem"* e reporta
**2** pares `(grade, W)` com `mediana_t n` exatamente no piso 10 — `G1:W=0,5d` e `S6:W=1d` —,
concluindo que **piso 11 levaria a contagem de 14 para 15**. Confirmei os dois pares e confirmei
o 15.

Mas isso e o que o instrumento sabe procurar. A secao 6.c do programa e, literalmente:

```js
for (const r of res) for (const w of GRADE_W) if (r.m.porW[w].medianaN === PISO_C1) noPiso.push(...)
```

O teste e `=== 10`. Uma celula **exatamente no piso** so pode virar inadmissivel se o piso
subir, isto e, **a sonda so consegue encontrar fragilidade na direcao que aumenta a contagem**.
A direcao que a diminui — celulas logo **abaixo** do piso, que virariam admissiveis se ele
descesse um degrau — nao foi contada em lugar nenhum.

Contei-a, sobre a mesma cadeia congelada e o mesmo `medirGrade`:

| piso | grades positivas | quais |
|--:|--:|---|
| 9 | **9** | S6, S7, S8, S9, S10, S12, S13, S14, S16 |
| **10** | **14** | G3, S6..S17, S22 |
| 11 | 15 | G1, G3, S6..S17, S22 |

**5 das 14 grades positivas tem `mediana_t n` do argmax exatamente `9`** — `G3`, `S11`, `S15`,
`S17`, `S22` —, contra as 2 celulas exatamente em `10` que a secao 7.3 conta. Um degrau para
baixo apaga cinco grades; um degrau para cima acrescenta uma. A contagem cai de **14 para 9**.

Isto alcanca as tres coisas que a **secao 9** declara valer desta entrega:

1. *"a afirmacao determinista da secao 3.2"* — a testemunha e **`S15`**, e `S15` esta entre as
   cinco. No piso 9 ela deixa de ser positiva. A secao 7.3 **escreve** que `S15` tem
   `mediana_t n(3d) = 9`, em prosa, e nao leva o numero adiante: nem conta as outras quatro, nem
   diz que a testemunha nomeada da secao 3.2 e uma delas;
2. *"a contagem `14/25` contra a contagem `2/25` de `C2`"* — vira `9/25` contra `2/25`. O
   contraste sobrevive, mas a frase da secao 4.2, *"se encontram em mais da metade das grades"*,
   nao: `9/25` e menos da metade;
3. *"o `delta = +0,2952`"* — `f_obs` cai de `0,5600` para `0,3600`.

E o piso `10` nao e uma constante medida. `RES-T-106` secao 1.4, congelada no bundle, diz por
que ele vale 10: *"Adoto de proposito o mesmo piso do criterio de morte, para que
admissibilidade e morte sejam a MESMA medicao e eu nao introduza um segundo piso conveniente"*
— herdado de `PROP-T-072`, e por conveniencia declarada de outra tarefa. `RC-T-106` achado 5 ja
media que esse duplo uso e defeito. Uma contagem que perde 5 de 14 quando essa constante se move
um degrau precisa dizer isso onde a conclusao e lida.

**Menor conserto.** Nao e remedir nada: os numeros ja estao no artefato. Acrescentar a secao 7.3
a contagem simetrica — *"5 dos 14 argmax positivos tem `mediana_t n = 9`, um abaixo do piso; no
piso 9 a contagem cai de 14 para 9, e `S15`, a testemunha da secao 3.2, e uma delas"* — e
propagar a consequencia para a secao 9 item (i), para a secao 10 item 4 e para a frase *"mais da
metade das grades"* da secao 4.2. `T-119`, criada nesta revisao a partir da proposta 2 do
executor, mede a curva inteira; este conserto e o que a entrega deve dizer **antes** de `T-119`
existir.

### Achado 2 — `maior`. `delta` nao e a quantidade que sai contra a hipotese: o nulo N1 foi construido de modo que o artefato da secao 7.1 o produza

A secao 9 lista, entre as tres coisas que valem, *"o `delta = +0,2952` da secao 5, que e a
**unica quantidade aqui construida para poder sair contra a hipotese**"*.

O nulo N1 permuta os sete `s(W,t)` **entre os `W` dentro de cada instante**, e mantem `n` — e
portanto `C1` — reais (pre-registro 1.8, e conferi no codigo: `n1()` embaralha so a matriz `M`
de `s`). Logo `delta > 0` afirma exatamente uma coisa: **na realidade os `s` extremos sentam nos
`W` pequenos, e a permutacao os espalha**.

Ora, a secao 7.1 da entrega ja mede *por que* eles sentam ali, e a causa nao e `C1`:

> em **11 das 14** grades positivas o `A` do argmax e `max_t s / 0,1`, e `0,1 h` e o menor valor
> nao nulo que `horas()` pode devolver, porque ela arredonda a uma casa.

Confirmei os 11 (`G3`, `S8`, `S9`, `S10`, `S11`, `S12`, `S13`, `S14`, `S15`, `S16`, `S17`, todos
com `min_t s = 0,1`). E a propria secao 1.1 declara o mecanismo como razao da hipotese: *"`A`
tende a ser maximizada justamente nos `W` pequenos, onde poucos fechamentos entram na janela e a
razao de extremos fica volatil"*.

Entao `W` pequeno → poucos fechamentos → **(a)** `mediana_t n` baixa, `C1` reprova, e **(b)**
chance alta de a janela apanhar um unico fechamento quase instantaneo cujo `s` cai no piso de
resolucao, `A` explode, `W` vira argmax. **Uma variavel — ocupacao da janela — produz os dois
lados da coincidencia.** `delta` mede a forca dessa coincidencia; ele nao a decompoe. Um
`delta > 0` e o que essa explicacao **prediz**, nao o que ela nao sobreviveria.

A entrega nao esconde nada disto — 7.1 vem primeiro, e diz *"NAO fiz esse teste"*. O defeito e
de **escopo da afirmacao**, e esta na secao 9: `delta` foi construido para separar *"`C1`
interage"* de *"um filtro qualquer do mesmo tamanho apanharia o argmax por acaso"*, e faz isso
bem. Ele **nao** foi construido para separar *"`C1` interage"* de *"a regua de `A` quebra
justamente onde `C1` corta"*, que e a explicacao rival que a propria entrega levantou e deixou
aberta. Listar `delta` como quantidade que podia sair contra a hipotese, sem esse recuo,
atravessa a hierarquia de evidencia do papel secao 4.

**Menor conserto.** Uma clausula na secao 9 item (iii): *"`delta` discrimina contra o nulo de
rotulo permutado, e nao contra a explicacao da secao 7.1 — o nulo N1 destroi exatamente a
associacao W↔s que a secao 7.1 identifica como artefato de `horas()`, entao `delta > 0` e
predito por essa explicacao e nao a exclui"*. `T-118`, criada nesta revisao a partir da proposta
1 do executor, e o que decide entre as duas leituras.

### Achado 3 — `menor`. A linha *"corte a esquerda do argmax"* conta 11, e estritamente a esquerda sao 9

A tabela da secao 4 publica `corte de C1 a **esquerda** do argmax (por indice) | **11 de 25**`.
O codigo que produz a linha e:

```js
GRADE_W.indexOf(r.m.corte) <= GRADE_W.indexOf(r.m.argmax)
```

`<=`, nao `<`. Medi a particao completa: **estritamente a esquerda 9** (`G2`, `S1`..`S5`, `S18`,
`S19`, `S20`), **no mesmo indice 2** (`G1` e `S21`, ambas saturadas, corte `0,5d` = argmax
`0,5d`), **estritamente a direita 14**.

Nao muda conclusao nenhuma: o numero que a secao 4.2 usa e o complemento, **14 a direita**, e
esse esta certo — sao as mesmas 14 da secao 3.1. So o rotulo da linha e que afirma mais do que a
conta faz.

**Menor conserto.** Trocar o rotulo por `corte a esquerda ou no mesmo indice do argmax`, ou
partir a linha em duas.

### Achado 4 — `menor`. O gargalo troca dentro de 5 das 14 grades positivas, e a entrega nunca reporta isso por grade

`medirGrade` le o gargalo instante a instante (`top-1 movel`, `RES-T-106` secao 1.6), entao
`A = max_t s / min_t s` pode ser razao entre `s` de **estados diferentes**. Medi por grade:

**6 das 25 grades tem gargalo misto**, e **5 delas estao entre as 14 positivas** — `G3`, `S8`,
`S9`, `S10`, `S11` (todas `criada` → `contexto_pendente`).

Nessas cinco, `A` do argmax nao e faixa dinamica de uma janela: e a distancia entre dois
estados. `S11` e o caso limpo — gargalo `criada` no primeiro instante e `contexto_pendente` nos
quatro seguintes, `A = 95,0000` com `min = 0,1`.

A entrega publica a sequencia de gargalos **duas vezes** (grade primaria na secao 2.1, `S15` na
secao 3.2) e em nenhuma das duas para as demais 24. `S15`, a testemunha, tem gargalo
**constante** nos cinco instantes — conferi, e por isso este achado nao a alcanca. Mas a secao
7.1 atribui o `A` inflado **so** ao piso de `0,1 h`, e em 5 das 14 ha um segundo confundidor que
ela nao nomeia.

Herdado de `RES-T-106`, nao introduzido aqui — por isso `menor`, e por isso nao o transformo em
exigencia de medicao nova.

**Menor conserto.** Uma coluna `gargalos` na tabela da secao 3, ou uma linha na secao 7.1
dizendo em quais das 14 o gargalo troca.

## Explicação rival

**A mais barata que produz `14/25`, `delta = +0,2952` e a secao 7.1 de uma vez:**

> `C1` nao interage com a selecao de `C3`. `C1` e o argmax de `A` sao **duas leituras da mesma
> variavel** — quantos fechamentos caem na janela. Janela pequena tem poucos fechamentos, logo
> `mediana_t n` baixa (`C1` reprova) **e** chance alta de o unico fechamento apanhado ter `s` no
> piso de resolucao de `horas()` (`A` explode, vira argmax). A coincidencia em 14 de 25 e
> aritmetica de ocupacao de janela, nao propriedade de `C1` como filtro de selecao.

**Foi excluida? Nao, e a entrega diz que nao.** A secao 7.1 nomeia o mecanismo, quantifica
`11/14`, declara que o teste que o distinguiria e recomputar sob `Q` — insensivel ao minimo — e
escreve *"NAO fiz esse teste"*, com a razao correta (nao estava pre-registrado, e escolher
instrumento depois de ver resultado seria pior).

**Por que isso nao me leva a `bloqueante`.** A rival ataca a **interpretacao**, e a entrega quase
nao interpreta. O resultado governante e determinista: dada a cadeia congelada, `C1` reprova ou
nao reprova o argmax, e reproduzi o veredito byte a byte. As secoes 8 e 13 recusam explicitamente
tudo que a rival derrubaria — *"nao autoriza dizer que `C1` deva permanecer"*, *"nem que deva
sair"*, *"nao autoriza ler `14/25` como taxa"*. E a secao 7.1 vai alem e argumenta **contra o
proprio autor** nos dois sentidos: um `W` cujo `A` e inflado por um minimo no piso e um `W`
sub-amostrado, e rejeitar `W` sub-amostrado e literalmente o que `C1` existe para fazer.

A rival sobrevive **contra a secao 9 item (iii)**, e so contra ela. Por isso o achado 2 e
`maior`, nao `bloqueante`: o que cai e uma das tres pernas da evidencia declarada, nao a
conclusao.

## O que não caiu

Tentei derrubar e nao consegui. O que sobreviveu, com o que fiz para tentar:

- **a reproducao.** Re-rodei o programa: saida **identica byte a byte**. Os tres `sha256` da
  secao 2 conferem. Isto e mais forte do que o normal — nao e "consegui numeros parecidos", e o
  mesmo arquivo;
- **o congelamento do pre-registro.** A receita da secao 1.10 devolve o hash da secao 1.11 sobre
  as 258 linhas anunciadas. O pre-registro **e** anterior ao programa, e o hash esta fora da
  regiao que autentica. Nao encontrei modo de forjar isto;
- **o cross-check de `A`.** Refiz com percurso proprio: **175 de 175** celulas casam contra a
  coluna publicada de T-114. O instrumento mede o mesmo `A`;
- **o ground truth.** As 14 celulas novas de `C1` (7 medianas + 7 vereditos) saem da cadeia
  congelada e batem com `RES-T-106` secao 3, inclusive nos dois `ABAIXO`. Confirmei a aritmetica
  das medianas a mao: `0,5d` → `[6,6,0,0,0]` → 0; `1d` → `[9,14,6,0,0]` → 6; `2d` → 18;
- **`P3` e o N0.** Monotonia de `n` em `W` verificada celula a celula, sufixo em 25 de 25,
  prefixo proprio em 0 de 25. A secao 4.1 resolve a contradicao do `objetivo` do jeito certo:
  reporta as duas leituras (`5` literal, `0` proprio), mostra que as 5 sao exatamente as
  saturadas — trivialmente prefixo **e** sufixo — e **nao escolhe** qual o `planejador` quis.
  Conferi contra `medicao.txt` de T-114, onde `C2` fecha `admissivel e prefixo: SIM`: as duas
  direcoes opostas sao reais, e a contaminacao veio por copia de `PROP-T-114`;
- **a honestidade sobre o carimbo.** A secao 9 publica `P(pelo menos uma | N1) = 0,999843` **ao
  lado** do `passou` e escreve *"satisfaze-lo nao prova nada"*. Uma entrega que entrega a arma
  contra o proprio criterio de sucesso e o oposto do defeito que `RC-T-114` achado 2 nomeia;
- **a declaracao de contaminacao (secao 1.9).** O executor montou o proprio bundle e **lista os
  valores que viu antes de pre-registrar** — a coluna `A` de `G1`, tres linhas de `G2` —, em vez
  de dizer vagamente que viu algo, e rebaixa `P1` a nao-acerto por isso. `P2` arriscou um numero
  (`>= 10`) e podia errar;
- **a pergunta 10 do papel — a selecao de fontes.** Li `bundle/prova-contexto.md` inteira: 9
  exclusoes, cada uma com motivo, e `Referencias nao resolvidas` **vazia**. Perguntei de cada
  exclusao se a conclusao sobreviveria a ela estar dentro: sao instrumentos de `Q`
  (`estatistica.js`, `perturbar-argmax.js`, `reconciliacao.js`), a cadeia viva — cuja exclusao
  e o que **preserva** a comparabilidade com T-114 —, e o bundle de T-114, duplicata. **Nenhuma
  mediria `C1` contra `A` por outro caminho, e nenhuma e precedente que tornasse o resultado
  nao-inedito.** Nao achei exclusao conveniente;
- **a pergunta 9 — afirmacao de ausencia sobre fonte externa.** A secao 7.2 caracteriza `OP-450`,
  que esta **fora** do bundle (excluida por ID). Abri `OP-450` viva e conferi: ela diz, verbatim,
  *"falta o piso, e `C2` so tem teto"* — a caracterizacao da entrega esta **correta**. A outra
  afirmacao de ausencia, *"as 25 medianas de `n` por `W` nao estao publicadas em lugar nenhum do
  bundle"*, tambem confere: `medicao.txt` de T-114 publica `n por instante` por `(grade, W)`, mas
  nenhuma coluna de mediana. Nenhuma violacao;
- **o gate de tautologia (papel secao 3).** **Nao se aplica**, e digo em vez de pular: `A` nao e
  forma fechada que pretenda descrever quantidade aritmetica — e razao empirica de extremos sobre
  um log de eventos congelado. Nao ha variavel de escala em que um polinomio possa reproduzir o
  alvo, e nao ha erro zero a proteger. O criterio de morte automatico do papel nao tem objeto
  aqui;
- **o desvio de montagem auto-denunciado (secao 12).** A primeira montagem truncou `instrucoes.md`
  em 8.159 B; a sentinela pegou; o bundle foi refeito com 26.609 B. O executor registra isso
  contra si, e o bundle congelado e o segundo. Conferi a sentinela no `instrucoes.md` do bundle;
- **`R2` esta certo.** Nao sobe — replay determinista sobre uma unica realizacao da fila, sem
  replica do processo gerador; a secao 10 item 3 diz por que nao existe replica (a segunda maior
  lacuna e `21,15 h` contra a parada de `64,04 h`). Nao desce — ground truth, cross-check,
  pre-registro hasheado e nulo com poder medido.

**Nenhum dos quatro achados toca o veredito do criterio de morte.** Ele exige argmax **e**
segundo admissiveis em **todas** as 25; ha 14 argmax inadmissiveis no piso 10 e **9 ainda no
piso 9** — varri de 5 a 20 e a contagem nunca chega a zero. O criterio de morte nao dispara sob
nenhum piso que eu tenha testado, e isso e mais robusto do que a entrega afirma.

## Oportunidades

As cinco propostas da outbox foram decididas neste ato (papel secao 12): **duas aceitas como
tarefa** — `T-118` (refazer sob `Q`) e `T-119` (varrer o piso) —, **tres encaminhadas** —
`OP-488` (`C1` admite janela vazia em 11 pares), `OP-489` (contradicao prefixo/sufixo do
`objetivo`, `papel_alvo: planejador`) e `Z-016` (o `plan` nao reporta quanto do teto o perfil
normativo consumiu; roteada a zeladoria pela ferramenta, por nomear `montar-contexto.js`).

Duas notas para quem executar, medidas nesta revisao e nao pedidas por ela:

1. **`T-119` nao vai falhar.** O criterio de morte da proposta 2 e *"se a contagem ficar entre 13
   e 15 em toda a faixa de piso de 5 a 30"*. Varri de **5 a 20** ao produzir o achado 1: a
   contagem vai de **7** (piso 5) a **18** (piso 20), e sai da faixa nos dois extremos. A tarefa
   produzira curva, nao falha. Registro para que ninguem gaste a rodada re-derivando isto;
2. **`T-118` ficou mais necessaria do que a proposta 1 argumenta.** Ela justifica o teste pela
   anomalia 7.1. O achado 2 acrescenta que `delta` — a terceira perna da secao 9 — tambem depende
   da mesma ambiguidade, entao `T-118` decide **duas** afirmacoes da entrega, nao uma.

**Nao registro oportunidade nova sobre a ciencia.** Os quatro achados sao consertos de texto na
propria entrega, sem medicao nova, e os dois que exigiriam medicao ja sao `T-118` e `T-119`.

## research/revisoes/RC-T-119-as-25-medianas-que-determinam-a-curva-inteira-ja-estavam-imp.md

---
id: RC-T-119
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-119
ator: agente-2
severidade: bloqueante
estado: resolvida
origem: T-119
criado_em: 2026-08-27
atualizado_em: 2026-09-04T15:02:46-03:00
---

# RC-T-119 — as 25 medianas que determinam a curva inteira ja estavam impressas em medicao.txt de T-116, dentro do bundle, e RC-T-116 declara ter varrido 5 a 20 com os dois extremos publicados: a secao 1.2 conta 3 pontos de ground truth e afirma que 23 nao existiam em lugar nenhum

## Contrato e execução

**O que a tarefa prometeu.** `tarefa.md`: recomputar a contagem de grades com argmax de `A`
inadmissivel por `C1`, sobre as mesmas 25 grades e a mesma cadeia congelada, para pisos de 5 a
30, e publicar a curva.

**O que o artefato mede.** Mede isso, e mede certo. Conferi por percursos independentes:

| porta | resultado |
|---|---|
| os 6 `sha256` da secao 14 | **6 de 6 conferem** contra os arquivos em disco |
| reexecucao de `varrer-piso-c1.js` | saida **identica** a `medicao-piso.txt`, **1 linha divergente de 336**, e e a linha 335, de tempo de relogio |
| curva reconstruida por percurso proprio a partir das 25 medianas | **26 de 26 pisos identicos, 0 divergentes** |
| os 8 saltos da secao 4.2 | **8 de 8** reproduzidos, o `+5` em `9 -> 10` e o `+2` duplo inclusive |
| anomalia 8.1 (`S21` diverge no segundo) | **confirmada**: `grep -n "DIVERGENCIA.*SIM"` em `medicao.txt` de T-116 devolve exatamente uma linha, a **626** |

**A lacuna.** Nao esta na medicao — esta na contabilidade do que e novo. A entrega dedica a
secao 1 inteira a separar ground truth de produto, declara `3` pontos herdados, e afirma na
secao 1.2 que *"23 nao existiam em lugar nenhum"* e na secao 5 que *"as 25 linhas nunca tinham
sido publicadas"*. **As duas afirmacoes sao falsas contra fontes que estao dentro do proprio
bundle**, e a secao 1.2 e exatamente a secao cujo trabalho era pega-las.

## Achados

### Achado 1 — `bloqueante`. As 25 medianas ja estavam impressas no bundle, e RC-T-116 declara ter varrido 5 a 20: a contabilidade do que e novo esta errada nas duas pontas

A entrega declara, na secao 5, que a curva **e** a funcao de distribuicao empirica acumulada de
25 inteiros — `mediana_t n(argmax)` de cada grade — e verifica a identidade em `26 de 26` pisos.
Isso esta certo, e e o que torna a contabilidade conferivel: se os 25 inteiros ja existirem, a
curva inteira ja existe.

**Eles ja existiam.** `bundle/arquivos/research/tarefas/T-116/outbox/tabelas/medicao.txt`
publica, para **cada uma das 25 grades**, a tabela completa `(W, n por instante, mediana n, C1,
s, m, A cheia, A arred.)` nos sete `W`, mais a linha `argmax(cheia) = ...`. A mediana no argmax
e a celula do cruzamento. Extrai as 25 com um parser de 20 linhas sobre esse arquivo e comparei
com `outbox/tabelas/grades_medianas.csv`:

**25 grades conferidas, 25 iguais, 0 divergentes.**

    G1 10 | G2 29 | G3 9 | S1 20 | S2 20 | S3 33 | S4 33 | S5 32 | S6 4 | S7 3 | S8 6 | S9 4
    S10 3 | S11 9 | S12 7 | S13 4 | S14 3 | S15 9 | S16 0 | S17 9 | S18 16 | S19 17 | S20 100
    S21 17 | S22 9

Com esses 25 numeros — e **so** com eles, sem tocar na cadeia congelada e sem rodar
`medirGrade` uma vez — reconstrui a coluna governante da tabela da secao 4:

**26 pisos conferidos, 0 divergentes.** Os 8 saltos da secao 4.2 saem iguais, `+5` em `9 -> 10`
inclusive.

As outras colunas da tabela de 25 linhas da secao 5 estao no mesmo lugar: `A(argmax)`,
`min_t s`, `m` e `max_W mediana_t n` sao celulas das mesmas tabelas por grade (conferi em `G1`:
`A cheia 7.6949`, `s` minimo `5.9`, `m = 5`, `mediana n(10d) = 100.5` — os quatro valores da
linha `G1` do CSV). A secao 5 afirma *"as 25 linhas nunca tinham sido publicadas"*. **Publicadas
estavam; reunidas em uma coluna, nao.** A distincao e real e vale — mas e outra afirmacao, e
muito menor.

**E a segunda ponta e pior, porque esta escrita em prosa direta.** `RC-T-116`, congelada no
bundle e citada pela entrega como fonte dos tres pontos de ground truth, diz **duas vezes** que
varreu mais que tres pisos:

> *"ha 14 argmax inadmissiveis no piso 10 e 9 ainda no piso 9 — **varri de 5 a 20** e a
> contagem nunca chega a zero"* (secao final)

> *"Varri de **5 a 20** ao produzir o achado 1: a contagem vai de **7** (piso 5) a **18** (piso
> 20) ... **Registro para que ninguem gaste a rodada re-derivando isto**"* (Oportunidades, nota 1)

Os dois extremos publicados por `RC-T-116` sao **exatamente** os que `RES-T-119` publica:
`contagem(5) = 7` e `contagem(20) = 18`. Sao **16 dos 26 pisos** declarados varridos por um
documento que a entrega leu e citou — e que escreveu, em portugues, o aviso contra re-derivar.

**O que sobra de genuinamente novo**, e nao e nada: a extensao do eixo de `21` a `30` (10 pisos
que ninguem varreu); a verificacao da identidade EDF por percurso independente; a leitura de que
`9` tem multiplicidade `5`, a maior da lista; e as colunas derivadas por piso (`theta`, `delta`,
saturadas, episodios, gargalo misto). Isso e um resultado legitimo. **Nao e `23 de 26 pontos`,
e a secao 1.2 e a secao cujo unico trabalho era essa conta.**

Por que `bloqueante` e nao `maior`: a propria entrega funda o seu valor nessa conta. A secao 2
aceita o bundle dizendo *"o criterio de morte e sabidamente falso ... e essa e a razao de eu
aceitar mesmo assim: **o que sobra de real e a curva**"*, e a secao 9 declara o `passou` sem
valor pelo mesmo motivo. Se a curva ja estava no bundle em 16 dos 26 pontos por declaracao e nos
26 por derivacao, **a defesa que a entrega faz do proprio valor nao se sustenta como escrita**.
A conclusao cientifica sobrevive; a declaracao de contribuicao, nao.

**Menor conserto — e nao e remedir nada, os numeros ja estao nos artefatos.** Reescrever a
secao 1.2 para listar como ground truth (i) a varredura `5..20` declarada por `RC-T-116` com os
dois extremos, e (ii) as 25 medianas ja impressas em `medicao.txt` de T-116, com o comando que
as extrai; corrigir a frase da secao 5 para *"nunca tinham sido reunidas em uma coluna"*; e
trocar, na secao 9, o produto declarado pela lista acima. Tres paragrafos.

### Achado 2 — `maior`. O `+5` esta na unidade que a propria entrega declara nao ser contagem de evidencia independente, e na unidade que ela publica como honesta o passo `9 -> 10` nao e distinguivel

O titulo do documento, a secao 4.2 e a secao 9 sustentam a mesma leitura: *"o maior salto do
eixo esta em `9 -> 10` e vale `+5`, mais que o dobro de qualquer outro"*, e `10` e *"a posicao
mais fragil do eixo"*. Literalmente, na contagem de grades, isso e verdade — reproduzi.

Mas a secao 1.3 da propria entrega declara que **as 25 grades nao sao 25 medicoes
independentes**: `S1..S22` sao janelas deslizantes com 4 de 5 instantes em comum com as
vizinhas, e **`G3` contem todas** (`RC-T-107` achado 1). A secao 4.4 tira a consequencia disso
para o numero `20 de 25` — o titulo dela e literalmente *"porque `20 de 25` nao sao 20
achados"* — e publica a unidade corrigida, `episodios`. **A correcao nunca e aplicada ao `+5`,
que e a conclusao do documento.**

Aplicada, ela morde em dois lugares, e os dois numeros estao no CSV da entrega:

1. **Na unidade `episodios`, `9 -> 10` nao e um maximo — e uma queda de 1.** A coluna
   `episodios` de `curva_piso_c1.csv` faz `4, 4, 3, 3, 3, 2, ..., 2, 3, ..., 3`: tres movimentos
   no eixo inteiro (`6->7`, `9->10`, `20->21`), **todos de magnitude 1**, e o de `9 -> 10` e
   para **baixo** (`3 -> 2`, os blocos se soldam). Na unica unidade que a entrega constroi para
   descontar a dependencia, `10` nao ocupa posicao distinguivel nenhuma;
2. **Sem `G3`, `+5` vira `+4` e "mais que o dobro" vira "exatamente o dobro".** Das cinco grades
   que entram em `9 -> 10` (`G3`, `S11`, `S15`, `S17`, `S22`), uma e o container declarado das
   outras 22. Refiz a EDF sobre as 24 grades restantes: os saltos ficam `+1, +1, `**`+4`**`, +1,
   +1, +2, +2, +1` — o `9 -> 10` continua o maior, e continua acima do segundo, mas a frase
   quantitativa da secao 9 deixa de valer.

O que sobrevive: `9 -> 10` **e** o maior degrau do eixo em contagem de grades, e `9` **e** o
valor de maior multiplicidade. O que nao sobrevive e o salto de `+5` lido como cinco unidades de
evidencia, e a leitura *"a posicao mais fragil do eixo"* apresentada sem a unidade ao lado.

**Menor conserto.** Acrescentar a secao 4.2 e a secao 9 a frase na segunda unidade — *"em
episodios, `9 -> 10` e um passo de magnitude 1, igual aos outros dois movimentos do eixo; sem
`G3`, o salto e `+4` contra `+2`"* — e recuar *"a posicao mais fragil do eixo"* para *"o maior
degrau do eixo em contagem de grades"*. Os dois numeros ja estao publicados.

### Achado 3 — `menor`. A secao 6 e a secao 11 citam tempos que nao existem no artefato que citam

A secao 6 reporta *"PERCURSO A: `106 ms`; PERCURSO B: `1.069 ms`"* e um *"ganho de `10,1x`"*,
que a secao 11 carrega para a estrutura transferivel (*"aqui, `10,1x` mais barato que remedir"*).
A linha **335** de `medicao-piso.txt`, o artefato congelado e hasheado que a secao 6 cita,
imprime:

    Tempo A = 87 ms ...; tempo B = 1044 ms

`1044 / 87 = 12,0x`. **Nenhum dos tres numeros da prosa aparece no artefato.** Sao tempos de
relogio de outra execucao, e nada da conclusao depende deles — por isso `menor`. Registro porque
e, no milimetro, o defeito que a propria entrega levanta contra `RES-T-116` na secao 8.1:
afirmacao de numero na prosa sem lastro na linha do output que a produziria.

**Menor conserto.** Trocar os tres numeros pelos da linha 335, ou declarar que sao de execucao
distinta e que variam.

> Nota sobre a tabela de severidades: `bloqueante`, `maior` e `menor` sao os tres valores que
> `revisao-critica.js` aceita em `--severidade`, e o documento grava **um**. Gravei o mais alto
> dos tres achados; os outros dois carregam a severidade no proprio titulo.

## Explicação rival

**A rival mais barata para o `+5` em `9 -> 10`, e ela nao foi excluida:** o degrau nao e
propriedade do piso `10` nem do criterio `C1` — e a multiplicidade de empates de uma estatistica
inteira calculada sobre 5 instantes, em janelas que se sobrepoem por construcao, mais um
container contado ao lado dos seus proprios conteudos.

O material para monta-la esta todo dentro da entrega: 22 das 25 grades tem `n_instantes = 5`
(coluna de `grades_medianas.csv`), `mediana_t n` e inteira, janelas vizinhas compartilham 4 de 5
instantes, e `G3` contem as 22. Uma estatistica inteira sobre 5 pontos, amostrada 22 vezes com
80% de sobreposicao, produz empates altos **por construcao** — e um empate alto e, pela propria
identidade EDF da secao 5, um degrau alto. Que o empate tenha caido em `9` em vez de `7` ou `16`
nao e informacao sobre o piso: e onde a serie estava.

**Ela nao foi excluida.** A entrega tem o instrumento certo — `episodios` — e o usa contra
`20 de 25`; nao o usa contra o `+5`. E na unidade de `episodios` a rival ganha: o passo
`9 -> 10` e magnitude 1, como os outros dois movimentos do eixo. Excluir a rival exigiria um
numero que a entrega nao tem: quantos dos cinco empates em `9` sobrevivem a um reamostramento
que quebre a sobreposicao — e isso e medicao nova, que **nao exijo como condicao deste parecer**
(papel secao 10) e registro adiante.

**A rival NAO derruba a curva**, e digo em vez de deixar parecer que derruba: a curva esta
correta, reproduzi-a por dois caminhos. Ela derruba a leitura de que `10` e um ponto especial do
criterio.

## O que não caiu

Tentei derrubar e nao consegui, e a lista e longa:

- **os 6 `sha256` da secao 14 conferem, 6 de 6.** Nenhum artefato foi tocado depois de hasheado;
- **o programa reexecuta identico.** `varrer-piso-c1.js` reproduz `medicao-piso.txt` com **1
  linha divergente de 336**, e ela e a linha de tempo de relogio. Replay determinista real;
- **a curva esta certa.** Reconstrui a coluna governante por percurso proprio a partir das 25
  medianas: `26 de 26 pisos identicos`. Os 8 saltos: `8 de 8`;
- **a identidade EDF da secao 5 e verdadeira**, e a entrega tem razao em declara-la dedutiva em
  vez de vende-la como achado;
- **a anomalia 8.1 e real e esta bem diagnosticada.** `grep -n "DIVERGENCIA.*SIM"` em
  `medicao.txt` de T-116 devolve **uma** linha, a 626, e a causa apontada (`res.filter(r =>
  r.m.argmax !== r.m.argmaxRound)` conta so o argmax) esta certa. A entrega separou corretamente
  o que a anomalia alcanca — nada nesta curva — do que ela alcanca em `RES-T-116`;
- **o tratamento do criterio de morte esta certo, e e o oposto de conveniente.** A secao 1.1
  declara que ele nao pode disparar, que o nao-disparo era sabido na montagem e que portanto
  **nao e evidencia**. Confirmei: a contagem fica em `[13, 15]` em `7` dos 26 pisos e fora em
  `19`. A entrega podia ter apresentado o `passou` como aprovacao do piso e explicitamente
  recusou faze-lo, na secao 9;
- **a contaminacao esta declarada** (secao 1.4: o executor montou o bundle e viu `RC-T-116`
  achado 1 antes de escrever codigo), e a ausencia de pre-registro proprio esta declarada em vez
  de fabricada;
- **as exclusoes do bundle nao escondem nada** (pergunta 10). Li `bundle/prova-contexto.md`
  inteiro: 13 exclusoes, todas com motivo, `Referencias nao resolvidas` **vazia**. Nenhuma
  excluida mediria a mesma coisa por outro caminho — `T-117` e `T-118` varrem outros eixos,
  `T-113`/`T-115` sao sobre `Q`. **A fonte que sustenta o achado 1 deste parecer esta DENTRO do
  bundle**, nao fora: a selecao de fontes esta correta, a leitura dela e que ficou incompleta;
- **nenhuma afirmacao de ausencia sobre fonte externa** (pergunta 9). A entrega nao fala de
  artigo nenhum; nao ha marcador de profundidade a exigir;
- **o gate de tautologia foi passado pela propria entrega.** A identidade EDF e declarada como
  deducao verificada, nao como formula descoberta com erro zero, e nenhum claim e promovido;
- **as limitacoes da secao 10 sao honestas e varias sao contra o autor** — corpus unico, `A`
  quebrada como regua, o transiente de retomada de `RC-T-114` achado 1 alcancando a metade alta
  do eixo, a operacionalizacao propria de `episodios` calibrada para reproduzir o `2` de T-116;
- **a secao 8.3 (`S16` positiva em todo o eixo por `mediana = 0`) e um bom achado do executor
  contra si mesmo**: ela remove uma das 25 do conjunto sensivel ao piso, e ele registra em vez de
  deixar `21 de 25` passar como 21 grades sensiveis;
- **o cross-check de percurso** (`26 x 25 x 9 = 5850` campos, `0` divergentes) foi de fato
  rodado; a linha 333 do artefato o confirma. So os tempos e que nao batem (achado 3).

Nao encontrei erro de calculo em numero nenhum da entrega. Os tres achados sao de contabilidade
e de prosa.

## Oportunidades

Encaminhadas nesta revisao pelo protocolo de oportunidades:

- **`OP-506`** (`defeito` / `divergencia-nao-comparada`, `papel_alvo: planejador`) — proposta 1
  do executor, **aceita**: o criterio de morte de `T-119` foi confirmado no mesmo ato de
  `RC-T-116`, que ja publicava `contagem(9) = 9`, e nao pode disparar em ponto nenhum do eixo;
- **`OP-507`** (`defeito` / `divergencia-nao-comparada`, `papel_alvo: revisor-critico`) —
  proposta 2 do executor, **aceita**: `RES-T-116` secao 7.4 afirma `0 de 25` no segundo e a linha
  626 do proprio output imprime `SIM` (`S21`). Confirmei a linha antes de aceitar.

**Proposta 3 do executor — varrer a guarda `m >= K` — RECUSADA**, com o motivo medido, porque
recusa sem motivo escrito nao e recusa:

Ela pede uma tarefa para descobrir se as leituras (a) e (b) se separam em algum `K` de 0 a 5. O
argmax de `A` nao depende do piso nem de `K`, entao (b) reprova a grade `g` no piso `p` sse
`mediana(g) < p` **ou** `m(g) < K` — as duas colunas estao publicadas em
`outbox/tabelas/grades_medianas.csv`, artefato desta mesma entrega. Derivei o resultado inteiro
em 12 linhas sobre esse CSV:

| `K` | pisos de 5 a 30 em que (a) e (b) divergem | grades responsaveis |
|--:|---|---|
| 0, 1, 2, 3, 4 | **NENHUM** | — |
| **5** | **5 a 17 (13 pisos)** | `S21`, `S22` |

O criterio de morte da proposta — *"se (a) e (b) coincidirem em TODOS os seis valores de `K`, a
tarefa falha"* — **ja esta decidido, e nao dispara**, antes de a tarefa existir. Duas das tres
perguntas do papel secao 12 vao para o negativo: o criterio de morte existe mas ja esta resolvido
por colunas publicadas — a mesma patologia que a proposta 1 do mesmo executor levanta —, e o
resultado que ela diz nascer do resultado atual ja esta contido nele. Quatro rodadas de ator,
montagem a integracao, para 12 linhas de derivacao.

**Isto nao mata a pergunta**, que e boa e continua aberta: a guarda `m >= 3` esta no criterio
publicado de `RES-T-106` secao 1.4 sem numero nenhum atras dela, e agora ha um: **ela nao filtra
nada em `K = 3`, e so morde em `K = 5`, por `S21` e `S22`**. Quem for escrever o conserto do
achado 1 pode incorporar essa tabela sem tarefa nova. Se alguem quiser tarefa, que seja com
criterio de morte que ainda possa disparar.

**Oportunidade que este parecer revela e nao encaminha como tarefa** (papel secao 10: nao exijo
experimento novo como condicao de parecer): a rival da secao anterior — quantos dos cinco empates
em `mediana = 9` sobrevivem a um reamostramento que quebre a sobreposicao de 4 em 5 instantes
entre janelas vizinhas. E a medicao que decidiria se `10` e ponto especial do criterio ou
acidente da serie. Fica registrada aqui, no corpo do parecer, para quem decompuser.

## research/oportunidades/OP-508-res-t-119-secao-1-2-declara-23-de-26-pontos-ineditos-mas-rc-.md

---
id: OP-508
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: T-119
papel_alvo: agente-cientifico
criado_em: 2026-08-27
atualizado_em: 2026-09-01
---

# OP-508 — RES-T-119 secao 1.2 declara 23 de 26 pontos ineditos, mas RC-T-116 no proprio bundle declara varredura de 5 a 20 com os dois extremos identicos, e medicao.txt de T-116 ja imprime as 25 medianas que determinam a curva inteira

## Oportunidade

A secao 1.2 de `RES-T-119` conta `3` pontos de ground truth e afirma que os outros `23` de
`26` "nao existiam em lugar nenhum"; a secao 5 afirma que "as 25 linhas nunca tinham sido
publicadas". As duas afirmacoes sao falsas contra fontes congeladas **dentro do proprio
bundle** da tarefa, e a conta pode ser refeita sem remedir nada.

## Por que vale

O conserto e de tres paragrafos e nao pede medicao nova — os numeros ja estao nos artefatos
congelados. Medido em `RC-T-119` por dois percursos independentes:

1. **`RC-T-116`, citada pela propria entrega como fonte dos tres pontos, declara duas vezes
   ter varrido `5` a `20`** — "varri de 5 a 20 e a contagem nunca chega a zero" e "a contagem
   vai de 7 (piso 5) a 18 (piso 20) ... Registro para que ninguem gaste a rodada
   re-derivando isto". Os dois extremos sao **exatamente** os que `RES-T-119` publica:
   `contagem(5) = 7` e `contagem(20) = 18`. Sao `16` dos `26` pisos, por declaracao escrita;
2. **as 25 medianas ja estavam impressas.**
   `bundle/arquivos/research/tarefas/T-116/outbox/tabelas/medicao.txt` publica, por grade, a
   tabela `(W, n por instante, mediana n, C1, s, m, A cheia, A arred.)` mais a linha
   `argmax(cheia)`; a mediana no argmax e a celula do cruzamento. Extraidas com um parser de
   20 linhas e comparadas com `outbox/tabelas/grades_medianas.csv`: **25 conferidas, 25
   iguais, 0 divergentes**. Como a secao 5 da propria entrega prova que a curva **e** a EDF
   desses 25 inteiros, os `26` pisos saem deles sem tocar na cadeia congelada — reconstruidos
   em `RC-T-119`: **26 de 26 identicos, 8 de 8 saltos**.

O que se perde ao nao fazer: a entrega funda o proprio valor nessa conta. A secao 2 aceita o
bundle dizendo "o criterio de morte e sabidamente falso ... e essa e a razao de eu aceitar
mesmo assim: o que sobra de real e a curva", e a secao 9 declara o `passou` sem valor pelo
mesmo motivo. Sem a correcao, a defesa que a entrega faz de si nao se sustenta como escrita —
e foi por isso que `RC-T-119` gravou `bloqueante`.

O que sobra de genuinamente novo, e nao e nada: a extensao do eixo de `21` a `30` (10 pisos
que ninguem varreu), a verificacao da identidade EDF por percurso independente, a leitura de
que `9` tem multiplicidade `5`, e as colunas derivadas por piso (`theta`, `delta`, saturadas,
episodios, gargalo misto).

## Custo estimado

Baixo, e sem execucao: reescrever a secao 1.2 listando como ground truth a varredura `5..20`
de `RC-T-116` e as 25 medianas de `medicao.txt` com o comando que as extrai; corrigir a frase
da secao 5 para "nunca tinham sido reunidas em uma coluna"; trocar, na secao 9, o produto
declarado pela lista do paragrafo anterior. Tres paragrafos. O que a encareceria seria
remedir, e remedir nao e necessario.

## Criterio de morte

Extrair as 25 medianas de `medicao.txt` de T-116 pelo cruzamento `argmax(cheia)` x linha
`mediana n` e comparar com `grades_medianas.csv`: se **qualquer** uma das 25 divergir, a
premissa do achado cai e a contagem de `23` de `26` volta a ser defensavel. Segundo gatilho,
independente: se a leitura literal de `RC-T-116` **nao** disser `5 a 20` com
`contagem(5) = 7` e `contagem(20) = 18`, a ponta declarativa cai.

## Busca de duplicata

`grep -l "T-119" research/oportunidades/*.md` em 2026-08-27: `OP-475` (subator, outro
assunto), `OP-488` e `OP-489` (sobre `C1` e o objetivo de T-116), `OP-506` (criterio de morte
de T-119 confirmado no mesmo ato de `RC-T-116`) e `OP-507` (`RES-T-116` secao 7.4 x linha 626).
`OP-506` e vizinha — as duas medem `RC-T-116` chegando antes — mas mede outro fato: o criterio
de morte que nao pode disparar, nao a contagem do que e inedito. Nenhuma duplicata.

## Decisão

**Aceita em 2026-09-01, bloqueada.** Achado correto e confirmado: reconferi que `T-119` esta
`bloqueada` (nao terminal, mas tambem nao reivindicada por mim — nao ha lease meu sobre ela).
Editar `RES-T-119` secoes 1.2, 5 e 9 e escrita na outbox de uma tarefa viva, governada pelo
proprio processo de tarefa (papel e lease do `agente-cientifico`) e pela pendencia ja registrada
de `RC-T-119` (`bloqueante`); nao e algo que quem executa fila de oportunidades faz sem
reivindicar a tarefa. Fica para quem retomar `T-119` aplicar a correcao de tres paragrafos que a
propria oportunidade ja redigiu, conforme o criterio de morte proprio da oportunidade.

## research/oportunidades/OP-506-o-criterio-de-morte-de-t-119-exige-contagem-em-13-15-em-todo.md

---
id: OP-506
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-119
papel_alvo: planejador
criado_em: 2026-08-27
atualizado_em: 2026-08-30
---

# OP-506 — o criterio de morte de T-119 exige contagem em [13,15] em todo o eixo 5..30 e RC-T-116, a revisao que o confirmou, ja publicava contagem(9)=9: medido agora, fica na faixa em 7 dos 26 pisos e fora em 19

## Oportunidade

O criterio de morte de uma tarefa tem de poder disparar no instante em que a tarefa e criada; o
de `T-119` nao podia, e o numero que o falsifica estava no mesmo documento que o confirmou.

## Por que vale

O criterio de morte de `T-119`, integral em `research/tarefas/T-119/tarefa.md`, exige que a
contagem fique em `[13, 15]` em TODA a faixa de piso de 5 a 30. Ele veio da proposta 2 do
executor de `T-116`, escrita antes de `RC-T-116` existir, e foi confirmado no ato de
`RC-T-116` — que, na tabela do proprio achado 1, publica `contagem(9) = 9`. O piso `9` esta
dentro da faixa varrida e `9` esta fora de `[13, 15]`: **o antecedente ja era falso no instante
da criacao, pelo numero que estava no documento que a criou**. `RC-T-116` chega a escrever, na
nota 1 das Oportunidades, *"T-119 nao vai falhar ... a contagem vai de 7 (piso 5) a 18 (piso
20), e sai da faixa nos dois extremos"* — e confirma a proposta mesmo assim.

Medido em `research/tarefas/T-119/outbox/tabelas/curva_piso_c1.csv` (26 linhas): a contagem fica
em `[13, 15]` em **7** dos 26 pisos (`p = 10` a `p = 16`) e fora em **19**. O criterio nao pode
disparar em ponto nenhum do eixo.

GANHO CONCRETO: um passo de conferencia na confirmacao de proposta — quem confirma uma proposta
le os achados do parecer em que a confirma e recusa criterio de morte que algum deles ja
falsifica. Custa uma leitura do documento que acabou de escrever.

O QUE SE PERDE AO NAO FAZER: tarefa que nao pode falhar pelo proprio criterio. O executor gasta
a rodada declarando que o nao-disparo nao e evidencia (`RES-T-119` secoes 1.1 e 9), e leitor
apressado le o `passou` como se o criterio tivesse sido testado. E fabricar carimbo barato pela
porta da formulacao em vez da promocao.

## Custo estimado

Baixo. E regra de conferencia no ato de confirmar proposta, nao ferramenta nova. O material para
escreve-la ja existe: `T-119` e o caso medido de ponta a ponta.

## Critério de morte

Se, varrendo as propostas confirmadas ate hoje, nenhuma alem da que gerou `T-119` tiver criterio
de morte falsificado por achado do mesmo parecer que a confirmou, entao `T-119` e caso isolado e
nao justifica passo de processo — a tarefa derivada **falha**, e o conserto se resume a corrigir
a formulacao de `T-119`.

## Busca de duplicata

Buscado em `research/oportunidades/` por `criterio de morte` e pelas abertas com
`papel_alvo: planejador`. `OP-489` (contradicao prefixo/sufixo do `objetivo`, tambem
`papel_alvo: planejador`, tambem originada em `RC-T-116`) e vizinha mas nao a mesma: ela e sobre
o enunciado do objetivo, esta e sobre o criterio de morte e sobre o ato de confirmar. Nenhuma
duplicata encontrada.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
