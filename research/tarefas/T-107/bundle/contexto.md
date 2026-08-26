---
id: bundle:2f062cbc-9be2-4ff3-a6bf-af34d757debf:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:2f062cbc-9be2-4ff3-a6bf-af34d757debf
---

# Contexto — T-107

## research/tarefas/T-106/outbox/resultado.md

---
id: RES-T-106
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-106
papel: agente-cientifico
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# RES-T-106 — calibrar a janela `janelaRecenteDias` fora da amostra

## 0. Aceite do bundle (papel, secao 1)

Conferi os onze sha256 de `prova-contexto.md` contra os arquivos vivos, por
`sha256sum` sobre `bundle/arquivos/<path>` e sobre `<path>`:

| entidade | bundle == vivo |
|---|---|
| `research/ferramentas/retrospectiva.js` | IGUAL `b16cfaea1f9d03c5aec25cf2fa3d51c539f1d875557129ecf143f5ff19a18bfa` |
| `research/ferramentas/tarefas.js` | IGUAL `35a338624c984c2f2cf8adf01d5e84e43f41a835163f65a918ee4f4f38007c1a` |
| `research/projecoes/retrospectiva-2026-08-20.md` | IGUAL `232ce05cd84cd134ad47138ce619b95ae0424e6eebe6d16c3b4805efa6472221` |
| `research/projecoes/retrospectiva-2026-08-21.md` | IGUAL `e93aac1ca1c7531a58a84d3198e73f0e7d5468929da54579feff023c76ceec8d` |

Os sete restantes sao documentos congelados (PROP-T-072, RES-T-072, RC-T-072, RES-T-047,
OP-138, OP-225, papel) e conferem com a tabela de `prova-contexto.md`.

**Objetivo unico**: sim. **Criterio de morte**: presente, e TRUNCADO em `tarefa.md` por
`OP-138`. Respondo ao texto integral de `PROP-T-072`, como as instrucoes mandam:

> "usar 20/ago em diante como amostra de validacao independente e escolher `W` por criterio
> declarado antes de olhar. Se em qualquer `W` testado a mediana de fechamentos por janela
> ficar **abaixo de 10**, a amostra e pequena demais para calibrar e a tarefa falha por falta
> de dado — e nao por `W = 2d` estar certo ou errado."

E ao objetivo integral: "`LIMIARES.janelaRecenteDias = 2` foi escolhido **depois** de ver a
varredura, sobre os mesmos oito pontos que o validam; refazer a escolha contra pontos que nao
participaram da calibracao."

**Conflito bloqueante aberto**: sim, `RC-T-072`, e as instrucoes mandam nao julga-lo e sim
declarar com numero se a minha escolha de `W` sobrevive a mudanca de forma que ele propoe.
Tratado na secao 8. Nao recuso por ele.

## 1. Pre-registro — escrito e congelado ANTES de qualquer medicao fora da amostra

Esta secao foi gravada em `outbox/resultado.md` e teve o sha256 tomado **antes** de
`replay.js` existir e antes de eu olhar qualquer valor de 20/ago em diante. O hash do
arquivo neste estado esta na secao 1.6.

### 1.1 Hipotese

Se `W = 2d` for propriedade do fluxo e nao ajuste aos oito pontos de `RES-T-047` secao 4,
entao aplicar um criterio de selecao declarado a instantes que nao participaram da
calibracao seleciona de novo `W = 2d`, porque a estrutura que a janela mede — fechamentos
concentrados no tempo — nao depende de quais oito instantes foram amostrados.

### 1.2 Predicao

Aplicado o criterio `C` (secao 1.4) a grade de instantes primaria (secao 1.3.2), o `W`
selecionado e **2 dias**.

### 1.3 As duas grades, fixadas agora (instrucoes, ponto (a) e (b))

**1.3.1 Grade de `W`, sete valores:** `0,5 / 1 / 2 / 3 / 5 / 7 / 10` dias.

Identica, valor a valor, a de `RES-T-072` secao 5. Escolhida por ser a grade contra a qual
`W = 2d` foi escolhido pos-hoc: refazer a escolha sobre outra grade mediria outra coisa.
**Nao a encolho**, e declaro por que isso importa: o criterio de morte manda falhar se a
mediana de `n` cair abaixo de 10 em QUALQUER `W` testado, e `W = 0,5d` e o candidato obvio
a aciona-lo. Encolher a grade para escapar do piso seria escolher depois de ver.

**1.3.2 Grade de instantes primaria, cinco instantes:** `12:00Z` de `2026-08-20` a
`2026-08-24`, passo de 1 dia.

Por que: (a) e exatamente a grade que `RES-T-072` secao 8 publicou, entao meu replay pode
ser conferido casa a casa contra tabela ja escrita — que e a exigencia de ground truth do
papel, secao 3; (b) `12:00Z` e hora fixa do dia, entao nenhum instante e escolhido pelo
valor que produz; (c) o ultimo e 24/ago porque `25/ago 12:00Z` ainda nao aconteceu (a lease
desta tarefa foi criada em `2026-08-25T01:24:58Z`).

**1.3.3 Grade de instantes secundaria, so sensibilidade:** de 6 em 6 horas, de
`2026-08-20T00:00Z` a `2026-08-25T00:00Z`, 21 instantes.

Declarada agora para que a leitura seja pre-registrada e nao escolhida depois. **O veredito
sai da grade primaria.** A secundaria responde uma unica pergunta — se o veredito depende do
passo — e e reportada como sensibilidade, nunca como substituta.

### 1.4 Criterio `C` de selecao de `W`, declarado antes de olhar

- **C1 — piso de amostra.** `W` e admissivel se `mediana_t n(W,t) >= 10`, onde `n(W,t)` e o
  numero de passagens que FECHARAM em `(t - W, t]` pelo estado avaliado. Adoto de proposito
  o mesmo piso do criterio de morte, para que admissibilidade e morte sejam a MESMA medicao
  e eu nao introduza um segundo piso conveniente;
- **C2 — nao-redundancia.** `W` e admissivel se `mediana_t [n(W,t) / passagens(W,t)] <= 0,50`.
  Justificativa do limiar, de `RES-T-072` secao 5: la, `W >= 5d` cobre 40 a 61 das 71
  passagens (0,56 a 0,86) e "a serie recai na faixa da cumulativa". `0,50` fica logo abaixo
  da menor cobertura que a entrega-mae ja chamou de redundante. Uma janela que contem mais
  da metade da historia e a cumulativa com outro nome;
- **C3 — selecao.** Entre os admissiveis, escolho o que maximiza a amplitude
  `A(W) = max_t s(W,t) / min_t s(W,t)`, com `s = media_recente_horas`, sobre os instantes com
  `n >= 1`. Amplitude e a faixa dinamica: o comentario que hoje justifica a constante em
  `retrospectiva.js:62-68` diz que a grandeza recente vale por ser "a unica das duas que pode
  cair", e amplitude e quanto ela pode. Empate: `W` menor;
- **guarda declarada agora:** se menos de 3 dos instantes tiverem `n >= 1` para um dado `W`,
  `A(W)` nao e computavel e esse `W` e inadmissivel.

### 1.5 Criterio de sucesso, criterio de morte, rigor

- **Sucesso:** `C` sobre a grade primaria seleciona `W = 2d`;
- **Falseamento da hipotese (nao e o criterio de morte da tarefa):** `C` seleciona `W != 2d`.
  Isso NAO e falha da tarefa — e o resultado que a tarefa existe para poder obter, e nesse
  caso a constante muda;
- **Criterio de morte da tarefa, integral de `PROP-T-072`:** se em QUALQUER dos sete `W` da
  secao 1.3.1 a mediana de `n` sobre a grade primaria ficar **abaixo de 10**, a tarefa
  **falha por falta de dado**, e nao por `W = 2d` estar certo ou errado. Registro o veredito
  e nao reescolho grade nenhuma para escapar;
- **Rigor pretendido:** R2.

### 1.6 Tratamento da troca de gargalo, declarado antes (instrucoes, secao "O GARGALO TROCA")

`RES-T-072` secao 9.1 mede que `vazao.gargalo` e `criada` ate `2026-08-22T16:00Z` e
`contexto_pendente` a partir dali, e a minha janela de validacao atravessa a troca. Declaro
os tres tratamentos ANTES de rodar:

- **primario — top-1 movel:** o estado que e `vazao.gargalo` em cada instante, que e o que o
  codigo publicado le (`retrospectiva.js:487`). `W` e parametro DESSE alarme, entao e sobre
  essa serie que a calibracao tem de valer;
- **trecho A — `criada` fixo** em todos os instantes: o estado dos oito pontos da amostra;
- **trecho B — `contexto_pendente` fixo** em todos os instantes: o estado depois da troca.

O veredito de `C` sai do primario. A e B sao reportados lado a lado, e se discordarem do
primario isso vai dito, nao escondido.

**sha256 desta secao 0-1 no momento do congelamento, antes de `replay.js` existir:**
`16b74c85676b7480a509c4ce261a56f961d01aa9381519c102718e6ded096ace`.
Nada acima desta linha foi alterado depois de eu ver o primeiro numero fora da amostra.

## 2. Instrumento, e os tres ground truths que o autorizam (papel, secao 3)

O instrumento e `outbox/codigo/replay.js`, **gravado na outbox** — que e o conserto que
`RC-T-072` achado 3 pediu (`OP-251` ampliou a allowlist para isso). Ele le a cadeia de
eventos pela funcao `readEvents` da propria `research/ferramentas/tarefas.js`, descarta todo
evento com `ocorrido_em > T`, deriva o status de cada tarefa do ultimo evento sobrevivente e
reproduz o laco de `retrospectiva.js:97-160` com `agora = T`. Nao le documento nenhum, nao
grava nada, nao usa rede. As diferencas em relacao a `medirVazao` sao **aditivas** e estao
comentadas no fonte: varre varios `W` na mesma passada, guarda o VETOR dos `dt` da janela em
vez da soma (para devolver mediana e maximo), e separa `aberto_ms`/`abertas` dentro da soma
cumulativa.

Programa novo nao vale sem conferir tabela conhecida. Confiro contra **tres** tabelas que
nao saem dele.

### 2.1 Ground truth 1 — contra a ferramenta viva

Comando: `node research/ferramentas/retrospectiva.js --json true` as `2026-08-25T01:29:52Z`,
contra `replay.js` no mesmo instante.

| grandeza | estados conferidos | resultado |
|---|--:|---|
| `passagens` | 11 de 11 | identico em 11 |
| `media_horas` | 11 de 11 | identico em 11 |
| `media_recente_horas` (W=2d) | 11 de 11 | identico em 11 |
| `passagens_recentes` (W=2d) | 11 de 11 | identico em 11 |
| `horas` | 11 de 11 | identico em 11 |

Gargalo vivo, nos dois: `contexto_pendente`, 2479h somadas em 128 passagens, 19,4h de media
cumulativa, 50,5h de media recente em 17 fechamentos. **Identico.**

Registro a unica discrepancia que apareceu e a sua causa, medida: replayando as `01:30:11Z`
em vez de `01:29:52Z`, `contexto_pendente` da 2479,1h e `bloqueada` da 935,3h, contra 2479h e
935,2h da ferramenta. Sao os **19 segundos** entre as duas execucoes entrando nos intervalos
abertos. Replayando no instante exato da execucao viva, os 11 estados conferem nas cinco
grandezas.

### 2.2 Ground truth 2 — contra `RES-T-072` secao 8, casa a casa

A secao 8 da entrega-mae publicou os cinco instantes de 12:00Z de 20 a 24/ago. Nao ajustei
nada: rodei a grade e comparei.

| instante | gargalo | cumulativa | recente 2d | `n` | `r` | contra RES-T-072 sec. 8 |
|---|---|--:|--:|--:|--:|---|
| 20/ago 12:00Z | `criada` | 17h | 4,6h | 18 | 0,27 | identico |
| 21/ago 12:00Z | `criada` | 15h | 1,2h | 23 | 0,08 | identico |
| 22/ago 12:00Z | `criada` | 14,4h | 1,7h | 20 | 0,12 | identico |
| 23/ago 12:00Z | `contexto_pendente` | 15,7h | 9,8h | 6 | 0,62 | identico |
| 24/ago 12:00Z | `contexto_pendente` | 19,4h | — | 0 | — | identico |

**As 25 celulas das cinco linhas reproduzem exatamente**, incluindo qual estado e o gargalo
em cada instante e o `—` de ausencia de medida em 24/ago. Reproduzi antes de estender a
serie, como as instrucoes item 5 mandam.

### 2.3 Ground truth 3 — contra as duas projecoes publicadas, que nao saem de replay nenhum

Este e o unico ancoramento **independente** disponivel: `RETRO-2026-08-20` e
`RETRO-2026-08-21` foram gravadas pela ferramenta antes desta tarefa existir. Elas so trazem
o lado cumulativo (`horas`, `passagens`, `media`) — nenhuma das nove projecoes tem coluna
`recente`, o que as instrucoes ja declaravam e eu nao remedi. Ajustei `T` por minuto contra o
par `(horas, passagens)` de `criada`, como `RES-T-072` secao 2 fez:

| projecao | `T` ajustado | `criada` publicado | `criada` replay | erro |
|---|---|---|---|--:|
| `RETRO-2026-08-20` | `2026-08-20T11:03Z` | 1362,5h / 78p / 17,5h | 1362,5h / 78p / 17,5h | 0,0h |
| `RETRO-2026-08-21` | `2026-08-21T18:19Z` | 1384,2h / 95p / 14,6h | 1384,2h / 95p / 14,6h | 0,0h |

E a tabela inteira, e nao so a linha do gargalo:

- **20/ago:** 10 estados. `passagens` identico em 10 de 10; `media` identico em 10 de 10;
  `horas` identico em 7 de 10. Os tres que diferem sao `contexto_pendente` (636,1 contra
  636,7), `bloqueada` (440,9 contra 441,2) e `em_conformidade` (73,3 contra 73,5) — os tres
  com intervalo aberto, que e a parcela sensivel ao minuto exato, e `T` so foi ajustado ao
  minuto contra `criada`;
- **21/ago:** 11 estados. `passagens` identico em 11 de 11; `media` identico em 11 de 11;
  `horas` identico em 8 de 11, e os tres restantes com erro de 0,1h.

O gargalo do replay nos dois instantes e `criada`, que e o que as duas projecoes publicam.

**O instrumento esta conferido contra tabela conhecida em tres fontes distintas antes de
produzir qualquer numero novo.**

### 2.4 Ausencia de efeito colateral (instrucoes, item 3)

sha256 de `research/projecoes/retrospectiva-2026-08-20.md` e de
`research/projecoes/retrospectiva-2026-08-21.md`, por `sha256sum`, **antes** e **depois** de
rodar `retrospectiva.js --json true`: `232ce05c...6472221` e `e93aac1c...3c76ceec8d` nos dois
momentos — **nao mudaram**. `ls research/projecoes/` devolve as mesmas nove retrospectivas
(12 a 21/ago, sem 17/ago): **nenhuma projecao nova foi gerada**. Rodei apenas com
`--json true`, nunca sem.

## 3. Veredito do criterio de morte — a tarefa FALHA por falta de dado

A tabela completa esta em `outbox/tabelas/varredura_w.txt`. O piso de `C1`, que e o mesmo
piso do criterio de morte, na grade primaria e no tratamento primario (top-1 movel):

| `W` (d) | `n` nos 5 instantes | **mediana de `n`** | piso 10 |
|--:|---|--:|---|
| **0,5** | 6 / 6 / 0 / 0 / 0 | **0** | **ABAIXO** |
| **1** | 9 / 14 / 6 / 0 / 0 | **6** | **ABAIXO** |
| 2 | 18 / 23 / 20 / 6 / 0 | 18 | ok |
| 3 | 28 / 32 / 29 / 21 / 6 | 28 | ok |
| 5 | 36 / 47 / 48 / 44 / 36 | 44 | ok |
| 7 | 56 / 69 / 56 / 54 / 50 | 56 | ok |
| 10 | 77 / 91 / 88 / 77 / 76 | 77 | ok |

**Dois dos sete `W` da grade pre-registrada tem mediana de `n` abaixo de 10.** O criterio de
morte integral de `PROP-T-072` diz, sem ambiguidade: "Se em qualquer `W` testado a mediana de
fechamentos por janela ficar abaixo de 10, a amostra e pequena demais para calibrar e a
tarefa falha por falta de dado — e nao por `W = 2d` estar certo ou errado."

**O criterio dispara. A tarefa falha por falta de dado.** Nao reescolho a grade: a da secao
1.3.1 e identica a de `RES-T-072` secao 5 e foi congelada por hash antes de eu medir,
exatamente porque as instrucoes anteciparam esta saida.

**O veredito nao e do passo da grade de instantes.** Na grade secundaria pre-registrada (6 em
6h, 21 instantes) as medianas de `n` sao **3** para `W = 0,5d` e **6** para `W = 1d`, e ficam
em 16 ou acima nos outros cinco. Os mesmos dois `W` caem, pelos mesmos motivos, com 21
instantes em vez de 5.

## 4. O que a varredura mediu, e que NAO sustenta escolha de `W`

Reporto porque a medicao foi feita, e silencia-la seria o erro que o papel secao 7 nomeia.
**Nada nesta secao e veredito**: o criterio de morte ja disparou, e ele diz explicitamente
que a falha nao e sobre `W = 2d` estar certo ou errado.

Aplicando `C2` e `C3` como se `C1` tivesse passado, grade primaria, top-1 movel:

| `W` (d) | cobertura mediana | `C2` (<= 0,50) | `A(W)` = max/min de `media_recente_horas` |
|--:|--:|---|--:|
| 0,5 | 0,000 | ok | 3,2x — so 2 instantes com `n>=1`, a guarda da secao 1.4 reprova |
| 1 | 0,059 | ok | 2,7x |
| 2 | 0,198 | ok | 8,2x |
| **3** | 0,287 | ok | **9,1x** |
| 5 | 0,450 | ok | 1,8x |
| 7 | 0,554 | **reprova** | 2,0x |
| 10 | 0,871 | **reprova** | 2,5x |

`C2` reprova `W = 7d` e `W = 10d` fora da amostra pela mesma razao que `RES-T-072` os
reprovou dentro dela — a cobertura passa de metade da historia e a serie vira a cumulativa
com outro nome. Este e o unico ponto em que a leitura fora da amostra **confirma** a leitura
de dentro.

Entre os que passariam, o maximo de `A(W)` e **`W = 3d`, com 9,1x**, contra **8,2x** de
`W = 2d` — margem de **11%**. Se a amostra fosse suficiente, `C` teria selecionado `3d` e a
hipotese da secao 1.1 estaria falseada. **Nao afirmo isso**: com dois `W` da grade abaixo do
piso, o criterio pre-registrado diz que esta amostra nao calibra, e 11% e menor que a
diferenca que qualquer par de tratamentos da secao 5 produz entre si.

## 5. A troca de gargalo, tratada e nao ignorada

Os cinco instantes atravessam a troca que `RES-T-072` secao 9.1 mediu. Confirmo a troca com o
meu replay: o gargalo e `criada` em 20, 21 e 22/ago 12:00Z e `contexto_pendente` em 23 e
24/ago 12:00Z. Na grade secundaria a virada cai entre `22/ago 12:00Z` e `22/ago 18:00Z` —
compativel com o `2026-08-22T16:00Z` que a entrega-mae publicou.

`A(W)` sob os tres tratamentos declarados na secao 1.6:

| `W` (d) | primario (top-1 movel) | trecho A (`criada` fixo) | trecho B (`contexto_pendente` fixo) |
|--:|--:|--:|--:|
| 0,5 | 3,2x | 3,2x | 10,4x |
| 1 | 2,7x | 2,7x | 1,5x |
| 2 | 8,2x | 3,8x | 1,5x |
| 3 | **9,1x** | 9,1x | 1,3x |
| 5 | 1,8x | **10,3x** | 1,3x |
| 7 | 2,0x | 2,4x | **1,8x** |
| 10 | 2,5x | 1,2x | 1,7x |

**Os tres tratamentos escolhem tres `W` diferentes: 3d, 5d e 7d. Nenhum escolhe 2d.** E a
medicao mais direta de que a serie fora da amostra nao decide `W`: trocar qual estado se
observa muda a resposta mais do que trocar `W` dentro de um mesmo tratamento. O piso de `C1`
cai igual nos tres — `W = 0,5d` e `W = 1d` tem mediana de `n` abaixo de 10 em todos.

## 6. O alarme fora da amostra: silencio em 35 de 35

Gatilho publicado (`r = media_recente / media_horas >= 1,5`, com `n >= 5`), grade primaria,
top-1 movel, os sete `W`:

| `W` | 0,5d | 1d | 2d | 3d | 5d | 7d | 10d |
|---|--:|--:|--:|--:|--:|--:|--:|
| disparos em 5 instantes | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

**Nenhum `W` da grade dispara em nenhum dos cinco instantes.** Isso e informacao, e e ruim
para a calibracao: a serie fora da amostra nao distingue os `W` pelo comportamento que
interessa. `RES-T-072` secao 8 ja registrara as "cinco amostras diarias seguidas em silencio"
com `W = 2d`; o que medi e que o silencio nao e de `2d`, e de toda a grade.

## 7. Anomalias, reportadas antes de interpretar (papel, secao 7)

**7.1 — O fluxo fora da amostra e rajada, nao taxa, e e isso que mata a amostra.**
*Esperado:* fechamentos espalhados, de modo que uma janela de 12h contenha alguns.
*Observado:* com `W = 0,5d`, `n` = 6 / 6 / **0 / 0 / 0**. Tres dos cinco instantes tem
**zero** fechamentos nas 12h anteriores, e o de 24/ago 12:00Z tem zero ate em `W = 2d`.
*Por que e estranho:* o mesmo periodo tem 77 a 91 fechamentos em `W = 10d`, entao o trabalho
existe — ele so nao esta distribuido. *Teste que distingue bug de fenomeno:* na grade
secundaria, `n(0,5d)` percorre 3 / 7 / 6 / 7 / 8 / 9 / 6 / 3 / 6 / 3 e depois **dez instantes
seguidos com zero**, com o ultimo (25/ago 00:00Z) saltando para **15**. Um bug de janela daria
zeros dispersos; dez zeros contiguos seguidos de um salto e lote. **Esta e a mesma assinatura
que `RC-T-072` achado 1 mediu** — seis passagens represadas desde 19/ago soltas em 3h24 na
tarde de 24/ago —, vista agora do lado do denominador: o achado mede que a MEDIA da janela e
de lote; eu meco que a CONTAGEM da janela tambem e, e por isso nao existe janela curta com
amostra. Nao julgo o parecer; registro que as duas medicoes sao do mesmo fenomeno.

**7.2 — A estatistica `A(W)` do meu proprio criterio `C3` e instavel, e registro contra mim.**
*Esperado:* amplitudes distinguiveis entre `W`. *Observado:* na grade secundaria,
`A(0,5d) = 99x` e `A(1d) = A(2d) = A(3d) = 495x`. *Por que e estranho:* tres `W` diferentes
com amplitude identica ao decimo. *Teste que distingue:* o minimo das tres series e o mesmo
valor, **0,1h**, no instante `24/ago 18:00Z`, e o maximo tambem e o mesmo, **49,5h**, em
25/ago 00:00Z — a razao e 495x por construcao, e nao mede a janela. **`A(W)` como razao
max/min e dominada por um minimo que tende a zero.** Isto e defeito do criterio que EU
pre-registrei, e nao de `retrospectiva.js`. Nao altera o veredito, que vem de `C1`, mas
invalida a leitura de `C3` na grade secundaria e enfraquece a da primaria — e e mais uma
razao para a secao 4 nao promover o `3d`.

**7.3 — A fracao de intervalo aberto no gargalo chega a 75,7%, acima dos 47,1% que `RC-T-072`
achado 2 mediu.** *Observado*, no gargalo de cada instante:

| instante | gargalo | soma | abertas / passagens | aberto | % da soma |
|---|---|--:|--:|--:|--:|
| 20/ago | `criada` | 1363,5h | 3 / 80 | 1,1h | 0,1% |
| 21/ago | `criada` | 1380,7h | 1 / 92 | 0,5h | 0,0% |
| 22/ago | `criada` | 1456,3h | 4 / 101 | 60,2h | 4,1% |
| 23/ago | `contexto_pendente` | 1835,1h | 18 / 117 | 1283,3h | **69,9%** |
| 24/ago | `contexto_pendente` | 2267,1h | 18 / 117 | 1715,3h | **75,7%** |

*Por que e estranho:* a assimetria que o achado 2 mede nao e uma constante do instrumento —
ela e ~0 no estado antigo e ~0,7 no novo. *Leitura, e nao medicao:* a troca de gargalo da
secao 5 e tambem uma troca de regime do vies. Nao julgo o parecer; a secao 8 mede o efeito
disso sobre `W`.

## 8. A escolha de `W` sobrevive a mudanca de forma que `RC-T-072` propoe? Medido: NAO

As instrucoes mandam declarar isto com numero. Meco as duas formas que o parecer propoe como
menor conserto, e distingo o que cada uma pode e o que nao pode alcancar.

**8.1 — O achado 2 (razao simetrica) nao pode mudar a selecao de `W`, por construcao.** `C3`
compara `A(W)`, que e razao entre valores da MESMA serie `media_recente_horas`. Trocar o
denominador de `r` de `media_horas` para `media_horas_fechadas` divide todos os `r` de um
instante pelo mesmo fator e nao toca em `A(W)`. **Mas muda o alarme:** a razao publicada da 0
disparos em 35 (secao 6); a simetrica da 5 — `W = 2d` dispara 1 vez, e `3d`, `5d` e `7d` duas
cada. No instante de 23/ago 12:00Z, `contexto_pendente` tem `media_horas` 15,7h contra
`media_horas_fechadas` **5,6h**, e `r` vai de **0,62** (mudo) a **1,75** (dispara, com
`n = 6 >= 5`). Um criterio que calibrasse `W` por comportamento de disparo mudaria de
resposta; o meu `C3` nao usa disparo, e por isso e imune — o que e limitacao do meu criterio,
e nao virtude dele.

**8.2 — O achado 1 (mediana da janela) inverte a ordenacao de `A(W)` inteira.** Substituindo
`s = media_recente_horas` por `s = mediana_recente_horas`, grade primaria, top-1 movel:

| `W` (d) | `A` com media (forma publicada) | `A` com mediana (forma do parecer) |
|--:|--:|--:|
| 0,5 | 3,2x | 2,5x |
| 1 | 2,7x | 4,5x |
| 2 | 8,2x | 13x |
| 3 | **9,1x** | 39x |
| 5 | 1,8x | 78x |
| 7 | 2,0x | **102x** |
| 10 | 2,5x | 85x |

**A forma publicada tem maximo interior em `3d`; a forma do parecer e monotona crescente ate
`7d`.** Sob `C2`, que reprova 7d e 10d por cobertura, a mediana selecionaria `5d`; sem `C2`,
`7d`. **A escolha de `W` NAO sobrevive a mudanca de forma.** A razao esta medida na secao
7.1: a mediana da janela fica em ~0,1h sempre que a janela contem o lote, entao ela cresce em
amplitude exatamente onde a media achata — as duas formas ordenam os `W` de modo oposto.

**Consequencia declarada, e nao julgada:** `W` e `RC-T-072` estao acoplados. Enquanto o
parecer bloqueante estiver aberto, calibrar `W` contra `media_recente_horas` e calibrar
parametro de uma grandeza cuja forma esta contestada, e a medicao acima diz que a resposta
depende de qual forma vence. Nao e meu papel decidir qual. Registro que **a ordem correta e
resolver a forma primeiro**, e proponho isso em `outbox/propostas.md` em vez de fazer.

## 9. O que mudou em `research/ferramentas/retrospectiva.js`

**A constante NAO mudou: `janelaRecenteDias` segue 2.** `grep -n "janelaRecenteDias: "`
devolve `78:  janelaRecenteDias: 2,`. A calibracao fora da amostra falhou por falta de dado e
nao produziu valor para substitui-lo. As instrucoes item 2 mandam, nesse caso, nao mexer na
linha **e** atualizar o comentario, "porque hoje ele apresenta como calibracao o que a secao
12 item 1 da propria entrega declara pos-hoc". Fiz so isso.

O comentario dizia "2d e escolha medida, nao arbitraria". Passou a dizer que e escolha
**pos-hoc**, que a propria entrega-mae declara isso como sua limitacao principal
(`RES-T-072` secao 12 item 1), e o que T-106 mediu ao tentar refazer a escolha fora da
amostra: `W = 0,5d` com mediana de `n` = 0 e `W = 1d` com mediana 6, abaixo do piso de 10, e
falha por falta de dado, confirmada com 21 instantes.

`git diff --stat` devolve 15 linhas alteradas em `retrospectiva.js`, todas dentro do bloco de
comentario que justifica a constante. **Nao toquei** em `medirVazao`, no gatilho
`gargalo-espera-recente`, em `razaoEsperaRecente`, em `passagensRecentesMin` nem no texto
emitido pelo achado — os cinco que as instrucoes protegem por serem objeto de `RC-T-072`.
`node research/ferramentas/retrospectiva.js --json true` roda sem erro depois da edicao, e os
sha256 das duas projecoes seguem inalterados.

## 10. Classificacao (papel, secao 8)

- **Estado de execucao: `falhou`** — por criterio de morte pre-registrado, e por **falta de
  dado**, nao por veredito sobre `W = 2d`. O criterio disparou na forma exata em que foi
  escrito: dois dos sete `W` da grade tem mediana de fechamentos por janela abaixo de 10;
- **Rigor alcancado: R2.** Ha hipotese falseavel pre-registrada e congelada por hash antes da
  medicao, instrumento conferido contra tres tabelas conhecidas, e criterio de morte
  respondido na forma em que foi escrito. Nao alcanca R3 porque nao ha controle de
  dependencia: a varredura de `W` e o analogo do controle de sensibilidade a resolucao, mas
  `shuffle` e `jitter` nao foram rodados — e rodar controle sobre amostra ja declarada
  insuficiente nao acrescentaria rigor;
- **`falhou` nao e evidencia contra `W = 2d`.** O criterio pre-registrado antecipou esta
  confusao e a proibiu por escrito. O que esta medido e que **esta amostra nao calibra**, e a
  secao 4 mostra que mesmo o numero que ela produziria (`3d`, 11% acima de `2d`) e menor que
  a dispersao entre os tratamentos da secao 5.

## 11. Limitacoes e o que ficou fora do escopo

1. **A amostra fora da amostra tem cinco instantes uteis.** O repositorio publicou projecao
   ate 21/ago, e todo instante posterior so existe por replay. Nao ha como aumenta-la hoje;
2. **`A(W)` e estatistica ruim**, medido na secao 7.2. Uma repeticao desta tarefa deveria
   pre-registrar outra;
3. **Nao rodei `shuffle` nem `jitter`** (papel, secao 4). A varredura de `W` cobre o terceiro
   controle. Declarado, e nao suprido;
4. **Nao medi `vazao.paradas` filtrada por estado ao longo do tempo** — a referencia nao
   resolvida herdada de `RES-T-047` secao 5 e `RES-T-072` secao 12 item 5 continua nao
   resolvida. `RC-T-072` achado 1 a torna mais relevante, e a secao 7.1 mostra por que: e ela
   que distinguiria represamento liberado de degradacao de fluxo;
5. **Nao julguei `RC-T-072`** e nao consertei nada do que ele aponta. A secao 8 mede o efeito
   das duas formas sobre `W` e para ali;
6. **Fonte congelada de tarefa nao concluida** (`OP-336`): `RES-T-072` e `PROP-T-072` estao em
   `em_revisao` e podem ser reescritos por quem responder ao parecer. Todo numero que citei
   deles traz a secao — 5, 8, 9.1, 12 item 1 — para que a divergencia futura seja detectavel;
7. **Nao corrigi a classe** carimbada (`pesquisa`, contra `plataforma` pretendida em
   `PROP-T-072`); `OP-212` ja mede e as instrucoes mandam nao duplicar;
8. **Nao abri oportunidade sobre o truncamento** de `tarefa.md`: `OP-138` ja mede, e `OP-142`
   ja foi encerrada como duplicata dela.

## 12. Preflight

Comando: `npm run research:preflight`, que roda `research/ferramentas/validar.js`.

- **antes** de eu escrever a entrega: `[RESEARCH] PASSOU: 3557 documentos, 3557 IDs`;
- **depois**: `[RESEARCH] PASSOU: 3559 documentos, 3559 IDs` — os dois a mais sao
  `RES-T-106` e `PROP-T-106`. Passou nas duas vezes, e nao falhou por nada meu nem alheio.

`git status --short` devolve, alem da outbox e dos eventos que o proprio fluxo gravou,
apenas `M research/ferramentas/retrospectiva.js` (o comentario da secao 9) e
`M research/tarefas/T-106/tarefa.md` (a projecao que as transicoes atualizam). **Nada em**
`legacy/`, **nada em** `obsidian/`, **nada em** `research/governanca/`, nenhuma oportunidade
ou parecer preexistente alterado, nenhuma projecao nova.

> Nota de honestidade: esta secao 12 foi acrescentada **depois** da transicao para
> `resultado_entregue`, porque o preflight de encerramento so pode ser rodado no fim. As
> secoes 0 a 11 estao como estavam na entrega. Registro em vez de silenciar.

## research/revisoes/RC-T-106-o-veredito-falha-por-falta-de-dado-e-negado-pela-propria-ent.md

---
id: RC-T-106
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-106
ator: agente-1
severidade: bloqueante
estado: aberta
origem: T-106 / RES-T-106, revisao de merito
criado_em: 2026-08-24
atualizado_em: 2026-08-24
---

# RC-T-106 — o veredito 'falha por FALTA DE DADO' e negado pela propria entrega: W=2d tem mediana n=18 e W=3d mediana 28 contra o piso de 10, e a secao 7.1 mede a causa como lote e nao como amostra curta

Parecer de **merito** sobre `RES-T-106`. Conformidade e do `revisor-integrador` e nao esta
julgada aqui. Montei o bundle desta tarefa (`agente-1`, evento 000004); o papel, secao 10,
declara que isso nao impede criticar — o que continua barrado sem excecao e julgar o merito
do que o proprio ator entregou, e quem executou T-106 foi `agente-2`.

## Contrato e execução

**O que a entrega promete.** Que a calibracao de `LIMIARES.janelaRecenteDias` foi refeita
contra instantes que nao participaram da escolha original; que o criterio de morte
pre-registrado em `PROP-T-072` disparou; e — o ponto que este parecer ataca — que a tarefa
**"FALHA por falta de dado"**, porque **"esta amostra nao calibra"** (secoes 3 e 10), tese
gravada tambem no comentario vivo de `research/ferramentas/retrospectiva.js`.

**O que o artefato de fato mede.** Refiz as medicoes por conta propria, rodando
`research/tarefas/T-106/outbox/codigo/replay.js` a partir da raiz do repositorio, e conferi
antes o instrumento contra a ferramenta viva, chamando `medir({agora})` de `retrospectiva.js`
e `vazaoAsOf` no mesmo instante (`2026-08-25T02:08:09Z`): **11 estados, 5 grandezas, identico
em todos** — `contexto_pendente` 2486,6h / 128 passagens / 19,4h / 50,5h / n=17 nos dois.
Confiro tambem os onze `sha256` de `prova-contexto.md`: **11 de 11 batem** na copia do bundle;
o unico divergente no arquivo vivo e `retrospectiva.js`, e diverge exatamente pela edicao de
comentario que a secao 9 declara.

Reproduzi, casa a casa, **todas** as tabelas numericas da entrega:

| tabela | resultado da minha reproducao |
|---|---|
| secao 3 — `n` e mediana, grade primaria | identico: `0 / 6 / 18 / 28 / 44 / 56 / 77` |
| secao 4 — `A(W)`, top-1 movel | identico: `2,7 / 8,2 / 9,1 / 1,8 / 2,0 / 2,5` |
| secao 5 — trecho A (`criada` fixo) | identico: `2,7 / 3,8 / 9,1 / 10,3 / 2,4 / 1,2` |
| secao 5 — trecho B (`contexto_pendente` fixo) | identico: `1,5 / 1,5 / 1,3 / 1,3 / 1,8 / 1,7` |
| secao 6 — disparos da razao publicada | identico: **0 em 35** |
| secao 7.2 — grade secundaria | identico: `A(0,5d)=99`, `A(1d)=A(2d)=A(3d)=495` |
| secao 7.3 — fracao de intervalo aberto | identico nas 5 linhas, ate 75,7% em 24/ago |
| secao 8.2 — forma mediana | identico: `4,5 / 13 / 39 / 78 / 102 / 85` |
| secao 9 — diff de `retrospectiva.js` | identico: 15 linhas, **todas** dentro do comentario; `janelaRecenteDias: 2` intacto |

**A lacuna nao esta na medicao — esta na inferencia.** A entrega mede bem e conclui contra o
que mediu: a mesma secao 3 que declara "falta de dado" publica `W = 2d` com mediana `n = 18` e
`W = 3d` com mediana `28`, e a secao 7.1 mede a causa dos zeros como **lote**, nao como serie
curta.

## Achados

### Achado 1 — `bloqueante` — o diagnostico "falta de dado" e negado por tres medicoes da propria entrega, e foi gravado no arquivo vivo

O criterio de morte herdado de `PROP-T-072` disparou, e o executor fez certo em nao
reinterpreta-lo. **Nao e o veredito `falhou` que este achado ataca — e a causa que a entrega
lhe atribui.**

A entrega afirma, em tres lugares, que a causa e o tamanho da amostra:

- secao 3, titulo: *"a tarefa FALHA por falta de dado"*;
- secao 10: *"o que esta medido e que **esta amostra nao calibra**"*;
- `research/ferramentas/retrospectiva.js`, comentario novo, linhas 70-73: *"a tarefa falhou
  por FALTA DE DADO"* — agora no arquivo que o repositorio inteiro le.

E nega isso, com numero, em tres outros:

1. **Ha amostra de sobra onde ela e usada.** A tabela da propria secao 3 da mediana de `n`
   igual a **18** em `W = 2d` (1,8x o piso) e **28** em `W = 3d` (2,8x o piso), e 44 / 56 / 77
   nos tres maiores. Cinco dos sete `W` passam o piso; os dois que caem sao janelas de 12h e
   24h. Reproduzido por mim, valor a valor;
2. **Amostrar mais denso nao levanta o piso.** A grade secundaria pre-registrada tem 21
   instantes em vez de 5, e a secao 3 reporta que os **mesmos dois** `W` caem, pelos **mesmos
   motivos** — medianas 3 e 6. A entrega apresenta isso como robustez do veredito ("o veredito
   nao e do passo da grade"); e a medicao que **distingue** as duas causas, e ela sai do lado
   contrario ao que a entrega conclui;
3. **A causa esta medida, e nao e escassez.** A secao 7.1 mede, na grade secundaria,
   `n(0,5d)` percorrendo `3/7/6/7/8/9/6/3/6/3` e depois **dez instantes seguidos com zero**,
   com o ultimo saltando para **15**, e conclui em letras: *"dez zeros contiguos seguidos de um
   salto e lote"*. Um processo em lote com essa granularidade nao enche uma janela de 12h por
   mais longa que a serie fique.

O proprio executor escreve a leitura correta — mas so em `outbox/propostas.md`, fora da
entrega: *"o que esta medido e que **a grade, e nao a amostra**, e inadequada a este
repositorio"*. A entrega afirma numa secao o que nega em outra, e foi a versao negada que
subiu para o codigo.

Isto importa para alem da redacao: o diagnostico "falta de dado" prescreve **esperar**, e a
proposta 1 da outbox pedia exatamente uma repeticao futura da mesma calibracao. Sob o que a
secao 7.1 mede, essa espera nao termina.

**Menor conserto.** Manter `falhou`, manter o criterio como disparou, e trocar a **causa** em
tres lugares: secao 3, secao 10 e o comentario de `retrospectiva.js:70-73`. Onde hoje se le
"falta de dado" / "esta amostra nao calibra", passar a ler o que esta medido — *duas das sete
janelas da grade sao mais curtas que a granularidade de lote do fluxo (secao 7.1), e a grade
secundaria com 21 instantes confirma que amostrar mais denso nao as levanta*. Nenhuma medicao
nova e exigida: os tres numeros ja estao na entrega.

### Achado 2 — `menor` — a secao 8.1 publica 5 disparos e a sua propria itemizacao soma 7; o valor medido e 7

A secao 8.1 diz: *"a simetrica da **5** — `W = 2d` dispara 1 vez, e `3d`, `5d` e `7d` duas
cada."* A itemizacao soma `1 + 2 + 2 + 2 = 7`. Rodei a contagem sobre as 35 celulas com
`razaoEsperaRecente = 1,5` e `passagensRecentesMin = 5` lidos de `LIMIARES`, usando
`media_horas_fechadas` como denominador:

```
2026-08-23T12:00Z  W=2 r=1,75 | W=3 r=1,79 | W=5 r=2,23 | W=7 r=1,82
2026-08-24T12:00Z  W=3 r=1,75 | W=5 r=2,16 | W=7 r=1,96
```

**7 disparos**, e a itemizacao da entrega esta certa em cada `W`. Erro de soma, nao de
medicao — e a direcao reforca o argumento da secao 8.1 em vez de enfraquece-lo. O par
`r = 0,62 -> 1,75` em 23/ago, e `media_horas 15,7h` contra `media_horas_fechadas 5,6h` que a
secao cita, conferem exatamente.

**Menor conserto.** Trocar "5" por "7" na secao 8.1.

### Achado 3 — `menor` — `A(0,5d)` e declarado incomputavel pela guarda da secao 1.4 e mesmo assim aparece como numero, sem a marca, em duas tabelas

A guarda pre-registrada na secao 1.4 diz: *"se menos de 3 dos instantes tiverem `n >= 1` para
um dado `W`, `A(W)` nao e computavel e esse `W` e inadmissivel."* Medi: `W = 0,5d` tem
`n = 6/6/0/0/0`, ou seja **2** instantes com `n >= 1`. A guarda se aplica.

A secao 4 respeita isso e escreve `3,2x` **com** a marca (*"so 2 instantes com `n>=1`, a guarda
da secao 1.4 reprova"*). Mas a **secao 5** publica `3,2x / 3,2x / 10,4x` na linha `0,5` das
tres colunas de tratamento **sem marca nenhuma**, e a **secao 8.2** publica `2,5x` na mesma
linha, tambem sem marca. Numero pre-registrado como nao computavel, impresso como se fosse.

Nao altera o veredito — `W = 0,5d` ja esta morto por `C1` — mas a linha `0,5` da secao 5
carrega o unico `10,4x` da tabela, que e o maior valor da coluna do trecho B e o que mais
chama a leitura.

**Menor conserto.** Substituir os quatro valores por `—`, ou repetir a marca da secao 4 nas
linhas `0,5` das tabelas das secoes 5 e 8.2.

### Achado 4 — `menor` — o "comando pronto" da proposta 3 nao executa

`outbox/propostas.md`, bloco 3, oferece um comando declarado como pronto *"contra `OP-291` e a
rota de `DESPERTAR.md` secao 2"*, com `--classe plataforma`. Executei-o: falha com
`[OPORTUNIDADES] --classe invalida 'plataforma'`. As classes que `oportunidades.js` aceita sao
`divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto |
passivo-cientifico | nao-classificada`; `plataforma` e vocabulario de **classe de tarefa**, e o
bloco o reusa para oportunidade.

O defeito e pequeno mas anula o proprio ganho declarado: o comando existia para que a classe
fosse escolhida por quem mediu, e como nao roda, a classe acabou escolhida por mim, que
admiti — que e exatamente o que `OP-291` mede.

**Menor conserto.** Trocar `--classe plataforma` por `--classe divergencia-nao-comparada` no
bloco 3. Ja encaminhei a oportunidade como `OP-373` com essa classe.

### Achado 5 — `menor` — `C1` nao pode excluir nenhum `W`: qualquer exclusao que ele faria ja matou a tarefa pelo mesmo piso

A secao 1.4 justifica alinhar o piso de `C1` ao do criterio de morte assim: *"para que
admissibilidade e morte sejam a MESMA medicao e eu nao introduza um segundo piso conveniente"*.
Os dois usam o mesmo numero, mas com quantificadores opostos: `C1` e **por `W`** (*este* `W` e
inadmissivel), o criterio de morte e **universal** (se **qualquer** `W` cai, a tarefa morre).

A consequencia e que `C1` e inalcancavel por construcao: o primeiro `W` que ele reprovaria ja
encerrou a tarefa, entao `C1` nunca chega a filtrar nada e `C3` nunca chega a selecionar. E o
que a secao 4 registra sem nomear, ao rodar `C2` e `C3` *"como se `C1` tivesse passado"* — um
contrafactual que, com esta grade, nao podia ocorrer.

Nao acuso a escolha de grade: manter `W = 0,5d` foi a decisao certa e esta bem defendida na
secao 1.3.1 (*"encolher a grade para escapar do piso seria escolher depois de ver"*). O defeito
e a apresentacao de `C1` como parcimonia quando o efeito medido e inercia.

**Menor conserto.** Uma linha na secao 1.4, ou nas limitacoes, registrando que com o piso
compartilhado `C1` e `C3` so sao alcancaveis numa grade em que nenhum `W` reprove — o que e
insumo direto para `T-107`.

## Explicação rival

**A explicacao mais barata para os zeros nao foi excluida — foi confirmada e depois ignorada.**

Rival: *o fluxo fecha em lote, e duas das sete janelas da grade sao mais curtas que o intervalo
entre lotes. Nenhuma quantidade de espera as enche.*

Ela e mais barata que "falta de dado" porque nao postula nada: usa so a serie que a entrega ja
publicou. E ela **preve diferente** — sob "falta de dado", esperar produz a calibracao; sob o
lote, esperar nao produz nada — o que a torna decidivel.

O experimento que decide entre as duas **esta na entrega**: a grade secundaria, pre-registrada
na secao 1.3.3, com 21 instantes de amostragem em vez de 5. Resultado publicado na secao 3: os
mesmos dois `W`, medianas 3 e 6. E a secao 7.1 fecha a questao com a assinatura — dez zeros
contiguos e um salto para 15 —, medida pelo proprio executor e por ele mesmo lida como *"lote"*.

A entrega tem a rival medida em duas secoes, escreve-a por extenso em `propostas.md`, e ainda
assim conclui pela cara nas secoes 3, 10 e no comentario de `retrospectiva.js`. Pelo papel,
secao 6, rival barata existente e nao excluida e achado **bloqueante**; aqui ela nao so nao foi
excluida como foi confirmada.

Ressalva de honestidade, contra mim: a rival tambem nao esta **provada**. Cinco dias de serie
nao decidem se a granularidade de lote e propriedade estavel deste repositorio ou regime da
ultima semana. O que esta medido e que a entrega afirmou a causa errada com dados que apontam
para a outra, nao que a outra esteja estabelecida.

## O que não caiu

Tentei derrubar a entrega e a maior parte dela **sobreviveu**. Registro o que resistiu, porque
e muito:

- **o instrumento.** `replay.js` reproduz a ferramenta viva em **11 estados x 5 grandezas,
  identico**, na minha execucao independente, e reproduz as tabelas publicadas de `RES-T-072`
  secao 8. O `ground truth` que o papel, secao 3, exige esta cumprido de verdade — e a gravacao
  do replay na outbox responde `RC-T-072` achado 3, que media a ausencia desse mesmo
  instrumento;
- **o pre-registro.** Hipotese, predicao, as duas grades, o criterio `C`, a guarda e os tres
  tratamentos da troca de gargalo estao escritos antes, congelados por `sha256`, e — o que
  importa mais — **foram honrados quando deram contra a hipotese do executor**. A secao 4 mede
  que `3d` bateria `2d` por 11% e a entrega **nao promove** o `3d`. Isso e o oposto do defeito
  que o papel, secao 10, chama de reinterpretar criterio depois de ver o resultado;
- **a recusa de encolher a grade.** Manter `W = 0,5d` sabendo que ele acionaria a morte e a
  decisao dificil e certa da entrega;
- **os 11 `sha256` do bundle**, conferidos por mim: 11 de 11;
- **o diff de `retrospectiva.js`**: 15 linhas, todas dentro do bloco de comentario;
  `janelaRecenteDias: 2` intacto; `medirVazao`, `razaoEsperaRecente`, `passagensRecentesMin` e o
  texto do achado nao tocados, como as instrucoes exigiam;
- **a secao 8.2 inteira.** A inversao de ordenacao entre media e mediana reproduz valor a valor.
  E o resultado mais util da tarefa, e virou `OP-373`;
- **as anomalias registradas contra o proprio autor.** A secao 7.2 derruba `A(W)`, que e
  criterio que o executor pre-registrou. Autocritica medida, e nao concedida;
- **a nota de honestidade da secao 12**, declarando que aquela secao foi escrita apos a
  transicao. Nada foi silenciado.

**Nenhuma afirmacao de ausencia sobre fonte externa** (papel, pergunta 9): as ausencias que a
entrega declara sao todas internas ao repositorio e verificaveis — conferi *"zero das nove
projecoes tem `media_recente_horas`"* (9 arquivos, 12 a 21/ago sem 17/ago; **0** ocorrencias) e
*"o replay de T-072 nao esta no repositorio"*. A pergunta 9 nao dispara.

**O gate de tautologia** (papel, secao 3) nao se aplica: nao ha formula fechada de quantidade
aritmetica aqui.

Registro tambem, contra o meu proprio achado, que o `ground truth 3` (secao 2.3) e chamado de
*"o unico ancoramento independente"* enquanto o instante `T` foi **ajustado** contra o par
`(horas, passagens)` de `criada` — a linha de `criada` bate por construcao do ajuste. A entrega
**declara** o ajuste na mesma frase, e as outras 20 celulas da tabela nao sao ajustadas e batem
em 17. Nao levanto isto a achado: e ancoragem fraca e declarada, nao ancoragem falsa.

## Menor conserto

Para o parecer deixar de ser bloqueante basta **um** conserto, e ele nao exige medicao nova:

> Trocar a **causa** atribuida a falha em tres lugares — `RES-T-106` secao 3, `RES-T-106`
> secao 10, e o comentario de `research/ferramentas/retrospectiva.js` linhas 70-73 —, mantendo
> `falhou`, mantendo o criterio como disparou, e mantendo `janelaRecenteDias: 2`. Onde hoje se
> le "falta de dado" / "esta amostra nao calibra", passar a ler o que a propria entrega mede:
> **duas das sete janelas da grade sao mais curtas que a granularidade de lote do fluxo
> (secao 7.1), e a grade secundaria com 21 instantes confirma que amostrar mais denso nao as
> levanta.**

Os achados 2 a 5 sao `menor` e nao bloqueiam: cada um traz o seu conserto de uma linha na secao
correspondente.

**O que este parecer nao pede.** Nao pede experimento novo (papel, secao 10) — os tres numeros
do conserto ja estao publicados na entrega. Nao pede que `W` seja recalibrado agora: `OP-373`
mede que isso depende de `RC-T-072` estar resolvido. Nao julga `RC-T-072`, nem conformidade.

## Oportunidades

- **`OP-373`** (`defeito` / `divergencia-nao-comparada`, `papel_alvo: revisor-critico`) —
  *a escolha de `janelaRecenteDias` inverte sob a forma mediana de `RC-T-072` achado 1*.
  Encaminhada da proposta 3 da outbox de T-106, com a tabela das duas formas reproduzida por
  mim. Corrige a classe invalida do "comando pronto" (achado 4);
- **`OP-374`** (`defeito` / `residuo-de-conserto`, `papel_alvo: revisor-critico`) —
  *`propor.js confirmar --aceitar` carimba `nao selecionada pelo revisor` em proposta de
  oportunidade omitida da lista*. Medido nesta rodada: a proposta 3, que eu **encaminhei** como
  `OP-373`, ficou gravada em `outbox/propostas.md` como recusada. `confirmar` nao e idempotente,
  entao re-rodar para corrigir duplicaria `T-107`;
- **`T-107`** criada ao confirmar a proposta 2 (*pre-registrar uma estatistica de selecao de
  janela robusta a minimo tendendo a zero*), que nasce da secao 7.2 e que eu confirmei: medi
  `A(1d) = A(2d) = A(3d) = 495x` na grade secundaria — tres janelas diferentes com amplitude
  identica ao decimo nao e medida de janela. O achado 5 deste parecer e insumo direto dela.

## Decisão sobre as propostas da outbox (papel, secao 12)

Decididas as tres, por `agente-1`, antes de abrir o parecer.

- **proposta 1 — `refazer a calibracao quando a serie alcancar o piso` — RECUSADA.** Duas
  negativas. (a) *Nasce do resultado?* Nasce do **diagnostico** que o achado 1 deste parecer
  derruba: o seu objetivo abre com *"T-106 falhou por falta de dado"*, e a secao 7.1 da propria
  entrega mede que o piso de `W = 0,5d` nao e alcancavel por espera. (b) *O criterio de morte
  discrimina?* O criterio escrito e *"a tarefa falha de novo por falta de dado, exatamente como
  T-106"* — que e o resultado ja medido, e nao uma medicao que possa surpreender. Somado a
  isso, a proposta nao traz gatilho que impeca a fila de serve-la hoje, e servida hoje ela
  reproduz T-106. A propria proposta concede a leitura correta na ultima frase do seu criterio
  de morte (*"a grade, e nao a amostra, e inadequada"*); e essa a tarefa que faltaria, e nao
  esta;
- **proposta 2 — `pre-registrar uma estatistica robusta` — CONFIRMADA**, criada como
  **`T-107`**. Tem criterio de morte que pode falhar (mesma ordenacao que `A(W)` nas duas grades
  ⟹ falhou), e desta pesquisa, e nasce de medicao que reproduzi. E, ordenada antes da proposta
  1, e a sequencia certa: consertar a regua antes de voltar a medir;
- **proposta 3 — `o acoplamento entre a forma e o parametro` — ENCAMINHADA**, criada como
  **`OP-373`**. `propostas.md` a registra como *"recusada: nao selecionada pelo revisor"*;
  **esse carimbo esta errado** e a causa e do `propor.js`, medida em `OP-374`. Fica aqui a
  correcao de registro: a proposta 3 foi aceita e encaminhada, nao recusada.

## research/tarefas/T-106/outbox/propostas.md

---
id: PROP-T-106
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-24
atualizado_em: 2026-08-24
decidido_por: agente-1
decididas: 3
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

> **Nota ao revisor que for confirmar.** `OP-138` mede que `propor.js`, funcao `ler`, casa
> cada campo com uma regex de UMA linha e descarta a continuacao — foi assim que o criterio
> de morte de T-106 nasceu cortado na preposicao. Por isso **todo campo abaixo esta em uma
> unica linha fisica**, por mais longa que fique. Nao as quebre ao editar.
>
> `OP-291` mede que `propostas.md` nao tem campo `classe` e que `oportunidades.js` recusa
> `--tipo defeito` sem `--classe`, e que por isso a classe acaba escolhida por quem admite e
> nao por quem mediu. O comando pronto da oportunidade abaixo ja traz `--classe` e
> `--papel-alvo` preenchidos por mim, que medi. `OP-212` mede que `propor.js confirmar`
> carimba `agente-cientifico`/`pesquisa`/`prioridade 3` em toda tarefa criada; a classe
> pretendida vai declarada em cada bloco pela mesma razao.

### tarefa: refazer a calibracao de `janelaRecenteDias` quando a serie fora da amostra alcancar o piso

- objetivo: T-106 falhou por falta de dado, e nao por veredito sobre `W = 2d`; repetir a mesma calibracao pre-registrada quando houver instantes suficientes para que os sete `W` da grade cruzem o piso de 10 fechamentos por janela, usando `research/tarefas/T-106/outbox/codigo/replay.js` como instrumento ja conferido contra tres tabelas conhecidas.
- morte: rodar a grade de `W` de RES-T-072 secao 5 sobre a nova janela de instantes. Se `W = 0,5d` ou `W = 1d` continuarem com mediana de `n` abaixo de 10, a amostra ainda nao calibra e a tarefa falha de novo por falta de dado, exatamente como T-106 — e nesse caso o que esta medido e que a grade, e nao a amostra, e inadequada a este repositorio.
- classe pretendida: plataforma
- porque: medido em RES-T-106 secao 3, com `replay.js` sobre a grade primaria de 12:00Z de 20 a 24/ago: `W = 0,5d` tem mediana de `n` = 0 e `W = 1d` mediana 6, ambos abaixo do piso de 10, e o veredito se repete na grade de 6 em 6h com 21 instantes (medianas 3 e 6). O que se perde ao nao fazer: `janelaRecenteDias = 2` permanece indefinidamente como escolha pos-hoc validada sobre os mesmos oito pontos que a produziram, que e a limitacao principal que RES-T-072 secao 12 item 1 declara e que T-106 nao conseguiu remover.

### tarefa: pre-registrar uma estatistica de selecao de janela robusta a minimo tendendo a zero

- objetivo: a estatistica `A(W) = max/min` que T-106 pre-registrou e dominada por um unico minimo proximo de zero e por isso nao ordena os `W`; derivar e pre-registrar uma alternativa cuja ordenacao nao mude quando um instante da janela tem espera quase nula.
- morte: comparar a estatistica candidata com `A(W)` sobre a mesma grade de RES-T-106 e sobre os oito pontos de RES-T-047 secao 4. Se a candidata produzir a mesma ordenacao de `W` que `A(W)` nas duas grades, ela nao acrescenta robustez e a tarefa falhou.
- classe pretendida: plataforma
- porque: medido em RES-T-106 secao 7.2, com `replay.js` sobre a grade secundaria de 21 instantes: `A(1d)`, `A(2d)` e `A(3d)` valem **495x os tres**, porque as tres series compartilham o mesmo minimo (0,1h em 24/ago 18:00Z) e o mesmo maximo (49,5h em 25/ago 00:00Z). Tres janelas diferentes com amplitude identica ao decimo nao e medida de janela. O que se perde ao nao fazer: a proxima calibracao de `W` reusa uma regua que ja se sabe cega, e o defeito e do criterio que o executor pre-registra, entao ele reaparece a cada repeticao.

### oportunidade: a escolha de `W` inverte sob a forma mediana de RC-T-072 achado 1, e as duas decisoes nao sao independentes

- tipo: defeito
- porque: medido em RES-T-106 secao 8.2, com `replay.js` sobre a grade primaria e o top-1 movel, trocando so `s = media_recente_horas` por `s = mediana_recente_horas`: com a media, `A(W)` tem maximo interior em `W = 3d` (9,1x) e cai nos dois lados (1,8x em 5d, 2,0x em 7d); com a mediana, `A(W)` e monotona crescente ate `W = 7d` (2,5 / 4,5 / 13 / 39 / 78 / 102 / 85x). As duas formas ordenam os sete `W` de modo oposto, e a causa esta medida na secao 7.1: a mediana da janela fica em ~0,1h sempre que a janela contem o lote de represamento, entao ela ganha amplitude exatamente onde a media achata. Consequencia: `janelaRecenteDias` e a forma da grandeza sao uma decisao so, e calibrar a janela enquanto `RC-T-072` esta aberto e bloqueante calibra parametro de uma grandeza cuja forma esta contestada. O ganho concreto de registrar: quem responder ao parecer sabe, com numero, que aceitar o menor conserto do achado 1 obriga a recalibrar `W`, e nao apenas a acrescentar uma guarda. O que se perde ao nao fazer: a proxima calibracao de `W` roda contra a forma que estiver no codigo naquele dia, e o resultado sera atribuido ao fluxo em vez de a escolha de forma. Nao e duplicata de `RC-T-072` achado 1, que mede a forma da janela num instante; esta oportunidade mede o acoplamento entre a forma e o parametro ao longo de cinco instantes.
- comando pronto (traz `--classe` e `--papel-alvo` preenchidos por quem mediu, contra `OP-291` e a rota de `DESPERTAR.md` secao 2): `node research/ferramentas/oportunidades.js criar --tipo defeito --classe plataforma --titulo "a escolha de janelaRecenteDias inverte sob a forma mediana de RC-T-072 achado 1: A(W) tem maximo interior em 3d com a media e e monotona ate 7d com a mediana, medido em RES-T-106 secao 8.2" --origem "T-106" --papel-alvo revisor-critico`

## Decisão de agente-1 em 2026-08-24

- **criada** `T-107` — pre-registrar uma estatistica de selecao de janela robusta a minimo tendendo a zero
- **recusada** 1 (refazer a calibracao de `janelaRecenteDias` quando a serie fora da amostra alcancar o piso): nao selecionada pelo revisor
- **recusada** 3 (a escolha de `W` inverte sob a forma mediana de RC-T-072 achado 1, e as duas decisoes nao sao independentes): nao selecionada pelo revisor

## research/tarefas/T-072/outbox/resultado.md

---
id: RES-T-072
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-072
papel_executor: agente-cientifico
ator: agente-1
criado_em: 2026-08-24
atualizado_em: 2026-08-24
estado_execucao: passou
rigor_alcancado: R2
---

# RES-T-072 — o gargalo ganha limiar proprio, e a grandeza nao e `media_horas`

## 0. Aceite do bundle

Conferi por `sha256sum` as **15** fontes de `bundle/prova-contexto.md`. **As 15 batem.**
Comando, rodado dentro de `bundle/arquivos/`:

    sha256sum research/ferramentas/retrospectiva.js research/governanca/papeis/agente-cientifico.md \
      research/oportunidades/OP-22*.md research/projecoes/retrospectiva-2026-08-1*.md \
      research/tarefas/T-047/outbox/resultado.md research/tarefas/T-073/outbox/resultado.md

O fonte vivo de `research/ferramentas/retrospectiva.js` conferia com o congelado antes de eu
tocar nele — `9df35661cbb02b1001946cb4fd514970c287e55f66ed6454330d3ea99b0e93a5`, 34.711 B,
por `sha256sum` no fonte vivo. Editei em cima desse estado.

**Conferencia de ausencia de efeito colateral (instrucoes, item 3).** `sha256sum
research/projecoes/retrospectiva-2026-08-19.md` devolveu
`06dca6eb90b255d3f5002e24163c303d858178836fe33cf1a645a5f418f2597f` antes e depois de rodar
`node research/ferramentas/retrospectiva.js --json true`, e `ls research/projecoes/` devolveu
as mesmas 9 retrospectivas antes e depois. Nenhuma projecao nova foi gravada. Rodei o script
**somente** com `--json true`, em todas as invocacoes desta rodada.

## 1. Hipotese, pre-registrada antes de medir

- **Hipotese:** se a espera do estado gargalo for medida como **media das passagens que
  FECHARAM numa janela** em vez de media cumulativa vitalicia, entao um limiar sobre ela
  disparara em alguns e nao em todos os oito pontos, porque o denominador da janela nao
  herda a historia do repositorio e por isso nao amortece.
- **Predicao:** com janela `W = 7d` e gatilho `r = media_recente / media_cumulativa >= 1,5`,
  com piso de amostra `n >= 5`, o alarme dispara em ao menos 1 e no maximo 7 dos oito.
- **Criterio de sucesso:** dispara em 2 a 6 dos oito **e** acompanha a serie de contraste
  (dispara onde a espera por passagem nova e alta), em vez da faixa achatada da cumulativa.
- **Criterio de morte (o pre-registrado em `tarefa.md`):** dispara nos oito, ou em nenhum.
- **Rigor pretendido:** R2.

`W = 7d` e `r = 1,5` foram fixados **antes** de eu calcular qualquer valor de janela. O que
aconteceu com eles esta na secao 5, e nao e o que eu previa.

## 2. Instrumento, e o ground truth que o autoriza (papel, secao 3)

Os oito pontos publicam so `horas`, `passagens` e `media_horas`. Nenhuma grandeza de janela e
computavel a partir deles — **as sete projecoes congeladas nao carregam o instante de
fechamento de passagem nenhuma**. Para responder ao criterio de morte sobre os oito pontos
foi preciso um instrumento que reconstruisse o estado do fluxo **no instante de cada
projecao**, e nao apenas o numero ja publicado.

O instrumento e um replay *as-of*: para um instante `T`, ele le a mesma cadeia de eventos que
`retrospectiva.js` le, descarta todo evento com `ocorrido_em > T`, deriva o status de cada
tarefa do ultimo evento sobrevivente, e reproduz linha a linha o laco de
`retrospectiva.js:82-116`. Ele nao le documento nenhum: le `ocorrido_em` e `estado_destino` do
front matter dos eventos, que e a mesma entrada de `medirVazao`.

**Decisao de escopo, declarada para ser julgada.** O replay le a arvore viva de eventos — a
mesma que a execucao autorizada de `--json true` percorre. Tomei isso como *instrumento de
medicao*, e nao como reconstrucao de contexto (instrucoes, item 1): nenhum documento externo
ao bundle foi lido como fonte, e o replay foi escrito **fora** do repositorio, em diretorio de
trabalho temporario, sem gravar nada em `research/`. Se o revisor entender que a linha e
outra, o efeito e sobre a secao 4 (a serie de janela nos sete pontos historicos); as secoes 6,
7 e 8 sobrevivem sem ela.

**Ground truth.** O replay so vale se reproduzir a tabela conhecida. Ajustei `T` por minuto
contra o par `(horas, passagens)` publicado em RES-T-047 secao 4, e o resultado e:

| ponto | publicado | replay | `T` ajustado | erro em `horas` |
|---|---|---|---|--:|
| 2026-08-12 | 193,5h / 34p / 5,7h | 193,4h / 34p / 5,7h | `2026-08-12T22:31Z` | 0,1h |
| 2026-08-13 | 543,9h / 34p / 16h | 543,9h / 34p / 16h | `2026-08-14T01:21Z` | 0,0h |
| 2026-08-14 | 785h / 41p / 19,1h | 785h / 41p / 19,1h | `2026-08-14T23:46Z` | 0,0h |
| 2026-08-15 | 808h / 41p / 19,7h | 808h / 41p / 19,7h | `2026-08-15T04:15Z` | 0,0h |
| 2026-08-16 | 975h / 52p / 18,7h | 975h / 52p / 18,7h | `2026-08-16T13:56Z` | 0,0h |
| 2026-08-18 | 1339,6h / 64p / 20,9h | 1339,6h / 64p / 20,9h | `2026-08-18T15:16Z` | 0,0h |
| 2026-08-19 | 1353,2h / 68p / 19,9h | 1353,2h / 68p / 19,9h | `2026-08-19T03:45Z` | 0,0h |
| 2026-08-19 (vivo) | 1359,2h / 71p / 19,1h | 1359,2h / 71p / 19,1h | `2026-08-19T23:21Z` | 0,0h |

**`passagens` bate exatamente nos oito; `media_horas` reproduz exatamente a serie
5,7 / 16 / 19,1 / 19,7 / 18,7 / 20,9 / 19,9 / 19,1** — que e a mesma serie que `OP-225` cita.
Sete dos oito `horas` batem a 0,0h e um a 0,1h. O instrumento esta conferido contra tabela
conhecida antes de produzir qualquer numero novo.

Segunda conferencia, independente: o replay em `T` de hoje devolve `criada` = 1672,5h / 103p /
16,2h, e `node research/ferramentas/retrospectiva.js --json true` devolve 1672,5h / 103p /
16,2h. Identico.

**Anomalia do ajuste, ja conhecida e nao registrada de novo.** O ponto rotulado `2026-08-13`
so bate com `T = 2026-08-14T01:21Z`, isto e, depois da meia-noite UTC. E a assinatura de
`OP-188` (projecao nomeada por data local), ja aberta; as instrucoes item 4 mandam nao
registrar isso de novo, e nao registro.

## 3. A grandeza do objetivo, medida antes de ser trocada

O objetivo de `tarefa.md` manda usar `media_horas`. Medi essa opcao, com numero, antes de
trocar de grandeza — e o resultado confirma o que `OP-225` previu **por escrito**:

- `media_horas` nos oito pontos: **5,7 / 16 / 19,1 / 19,7 / 18,7 / 20,9 / 19,9 / 19,1**;
- um corte em torno de 18h dispara em **6 dos 8** — formalmente "nem todos, nem nenhum", logo
  **passa** no criterio de morte pre-registrado;
- de 14/ago em diante a faixa e **18,7 a 20,9h**, amplitude **1,12x**. Os unicos dois pontos
  que nao disparam sao 12 e 13/ago, o aquecimento do repositorio. **O alarme detecta um degrau
  unico e depois fica cego.**

Confirmo, portanto, a afirmacao de `OP-225` de que **o criterio de morte de T-072 nao protege
contra esta armadilha**: a grandeza nomeada no objetivo satisfaz o criterio e nao mede nada.
Nao adotei `media_horas` como gatilho, e a razao esta medida acima, nao arbitrada.

## 4. A grandeza adotada, e o contraste obrigatorio

**`media_recente_horas`**: media do `dt` das passagens pelo estado que **fecharam** na janela
`(T - W, T]`. Duas propriedades, ambas por construcao:

1. o denominador conta so fechamentos da janela, entao **nao cresce com a historia** — que e
   exatamente o defeito de `media_horas` (`total_ms / passagens`, `retrospectiva.js:115`);
2. exclui intervalo **aberto** de tarefa viva. Essa exclusao e deliberada e responde ao que a
   propria `OP-225` declara sobre a serie de contraste: o numerador de `Δhoras/Δpassagens`
   inclui acrescimo em intervalos ja abertos, e por isso ela nao e taxa limpa. Quem enxerga
   tarefa viva presa e o achado `fila-parada`, sobre a populacao disjunta de `paradas`
   (OP-223) — as duas medidas ficam complementares em vez de sobrepostas.

**Contraste obrigatorio (instrucoes; papel, secao 4).** Computei a serie de contraste de
`OP-225` a partir do meu proprio replay, sem copiar os numeros dela:

| janela | Δhoras | Δpassagens | h por passagem nova |
|---|--:|--:|--:|
| 12→13/ago | 350,5 | 0 | n/d |
| 13→14/ago | 241,1 | 7 | **34,4** |
| 14→15/ago | 23,0 | 0 | n/d |
| 15→16/ago | 167,0 | 11 | **15,2** |
| 16→18/ago | 364,6 | 12 | **30,4** |
| 18→19/ago | 13,6 | 4 | **3,4** |
| 19/ago→vivo | 6,0 | 3 | **2,0** |

**Reproduz `OP-225` valor a valor** (34,4 / 15,2 / 30,4 / 3,4 / 2,0; e 350,5 contra 350,4,
diferenca de arredondamento na primeira casa). Instrumento diferente, mesma serie. E ela e
inutilizavel como gatilho por conta propria: **2 das 7 janelas sao `n/d`**, porque
`Δpassagens = 0`, entao ela nao e avaliavel nos oito pontos exigidos pelo criterio de morte.

## 5. Sensibilidade a janela — e o que aconteceu com o meu pre-registro

Varredura de `W` (o analogo direto do controle de sensibilidade a binning do papel, secao 4):

| serie | valores nos 8 pontos | amplitude max/min |
|---|---|--:|
| `media_horas` (cumulativa) | 5,7 / 16 / 19,1 / 19,7 / 18,7 / 20,9 / 19,9 / 19,1 | 3,7x |
| recente `W=0,5d` | 16,5 / 26 / 46,4 / 31,3 / 15,6 / 19,2 / 11,7 / 2,8 | 16,6x |
| recente `W=1d` | 9,6 / 26 / 44,9 / 32,3 / 11 / 25,9 / 14,8 / 1,5 | 29,9x |
| **recente `W=2d`** | **9,6 / 10,1 / 41,8 / 32 / 26,9 / 27,4 / 20,7 / 14,8** | **4,4x** |
| recente `W=3d` | 9,6 / 10,1 / 22,9 / 25 / 27,4 / 24,1 / 22,7 / 20 | 2,9x |
| recente `W=5d` | 9,6 / 10,1 / 22,9 / 20,1 / 18,9 / 27,4 / 25,1 / 17 | 2,9x |
| recente `W=7d` | 9,6 / 10,1 / 22,9 / 20,1 / 18,9 / 21,2 / 22,9 / 23,3 | 2,4x |
| recente `W=10d` | 9,6 / 10,1 / 22,9 / 20,1 / 18,9 / 21,2 / 20,2 / 19,4 | 2,4x |
| contraste `Δh/Δp` (OP-225) | — / 34,4 / — / 15,2 / 30,4 / 3,4 / 2,0 | 17,2x |

Numero de fechamentos dentro da janela, contra o total de passagens do estado:

| `W` | `n` nos 8 pontos | total de passagens |
|---|---|---|
| 2d | 20 / 22 / 14 / 19 / 22 / 16 / 18 / 18 | 34 / 34 / 41 / 41 / 52 / 64 / 68 / 71 |
| 7d | 20 / 22 / 34 / 40 / 45 / **61** / **59** / **50** | 34 / 34 / 41 / 41 / 52 / 64 / 68 / 71 |

**O meu pre-registro estava errado, e a medicao diz por que.** Com `W = 7d` num repositorio de
treze dias, a janela cobre 50 a 61 das 71 passagens: `media_recente_horas(7d)` **e a media
cumulativa com outro nome**, e a amplitude de 2,4x contra 3,7x mede isso. De 14/ago em diante
ela vale 18,9 a 23,3h — a mesma faixa achatada. E o resultado do alarme pre-registrado e
coerente com isso:

| ponto | cumulativa | recente 7d | `n` | `r` | dispara |
|---|--:|--:|--:|--:|---|
| 12/ago | 5,7h | 9,6h | 20 | 1,68 | **SIM** |
| 13/ago | 16h | 10,1h | 22 | 0,63 | nao |
| 14/ago | 19,1h | 22,9h | 34 | 1,20 | nao |
| 15/ago | 19,7h | 20,1h | 40 | 1,02 | nao |
| 16/ago | 18,7h | 18,9h | 45 | 1,01 | nao |
| 18/ago | 20,9h | 21,2h | 61 | 1,01 | nao |
| 19/ago | 19,9h | 22,9h | 59 | 1,15 | nao |
| 19/ago (vivo) | 19,1h | 23,3h | 50 | 1,22 | nao |

**Dispara em 1 dos 8.** Nao e 8 e nao e 0, entao o criterio de morte pre-registrado **nao
dispara**. Mas o unico ponto em que ele acende e **12/ago** — exatamente o degrau unico que
`OP-225` nomeou como a armadilha. **Nao trato esse 1/8 como apoio a hipotese.** Ele passa na
letra do criterio e falha no que o criterio queria proteger, e registro isso em vez de
apresentar o numero limpo.

`W = 1d` tem amplitude maior (29,9x) mas cai a `n = 1` em 13/ago — media sobre um fechamento
nao e taxa. `W = 2d` mantem `n` entre 14 e 22 nos oito pontos e amplitude 4,4x. **Foi por isso
que a ferramenta foi ao ar com `W = 2d`, e essa escolha e POS-HOC** — feita depois de ver a
varredura, sobre os mesmos oito pontos contra os quais e validada. Nao e fora-da-amostra, e a
secao 12 registra isso como a limitacao principal desta entrega.

## 6. O alarme que foi ao ar, nos oito pontos

Gatilho: `media_recente_horas / media_horas >= 1,5`, com `passagens_recentes >= 5`, `W = 2d`.

| ponto | cumulativa | recente 2d | `n` | `r` | dispara |
|---|--:|--:|--:|--:|---|
| 12/ago | 5,7h | 9,6h | 20 | 1,68 | **SIM** |
| 13/ago | 16h | 10,1h | 22 | 0,63 | nao |
| 14/ago | 19,1h | 41,8h | 14 | 2,19 | **SIM** |
| 15/ago | 19,7h | 32h | 19 | 1,62 | **SIM** |
| 16/ago | 18,7h | 26,9h | 22 | 1,44 | nao |
| 18/ago | 20,9h | 27,4h | 16 | 1,31 | nao |
| 19/ago | 19,9h | 20,7h | 18 | 1,04 | nao |
| 19/ago (vivo) | 19,1h | 14,8h | 18 | 0,77 | nao |

**Dispara em 3 dos 8** — 12, 14 e 15/ago. Nao sao os oito, nao e nenhum, e nao e so o degrau
de 12/ago. O 14/ago que acende e a mesma janela em que a serie de contraste marca 34,4h por
passagem nova, o maximo dela: o alarme acende onde o contraste diz que a espera piorou.

**A grandeza pode cair, e cai:** 0,77 no ponto vivo de 19/ago, e 0,04 em `bloqueada` hoje
(0,8h recente contra 17,8h cumulativa). `horas` nao consegue cair — e o defeito estrutural que
RES-T-047 secao 5 item 1 mediu.

## 7. Controle shuffle — 30 seeds

Embaralhei **qual `dt` pertence a cada instante de fechamento**, preservando a marginal dos
`dt` e o conjunto de instantes, e recontei os disparos:

- **real:** `k = 3` de 8;
- **shuffle, 30 seeds:** `⟨k⟩ = 1,13 ± 0,34`, min **1**, max **2**; distribuicao `k=1` em 26
  seeds, `k=2` em 4.

O `k = 3` real fica **acima das 30 realizacoes embaralhadas**. O padrao de disparo e
dependencia entre *quando* a passagem fechou e *quanto* ela esperou, e nao estrutura da
marginal dos tempos.

⚠️ **Limite do piso de amostra (papel, secao 4).** Com `M = 30` realizacoes o percentil extremo
resolvivel e `1 - 1/30 ≈ p96,7`. Isto **nao** sustenta afirmacao a p99. O que esta medido e que
nenhuma das 30 alcancou `k = 3`.

## 8. Fora da amostra — o unico teste que nao usa os oito pontos

Avaliei o alarme ja calibrado em cinco instantes que **nao** sao pontos pre-registrados, as
12:00Z de 20 a 24/ago, sempre sobre o estado que era o gargalo naquele instante:

| instante | gargalo | cumulativa | recente 2d | `n` | `r` | dispara |
|---|---|--:|--:|--:|--:|---|
| 20/ago 12:00Z | `criada` | 17h | 4,6h | 18 | 0,27 | nao |
| 21/ago 12:00Z | `criada` | 15h | 1,2h | 23 | 0,08 | nao |
| 22/ago 12:00Z | `criada` | 14,4h | 1,7h | 20 | 0,12 | nao |
| 23/ago 12:00Z | `contexto_pendente` | 15,7h | 9,8h | 6 | 0,62 | nao |
| 24/ago 12:00Z | `contexto_pendente` | 19,4h | — | 0 | — | nao |

**Cinco amostras diarias seguidas em silencio.** E a medicao viva de hoje, por
`node research/ferramentas/retrospectiva.js --json true`, **dispara**:

    A espera recente em 'contexto_pendente' esta 2.72x acima da propria media historica:
    53h por passagem fechada nos ultimos 2 dia(s) (14 fechamentos) contra 19.5h de media
    cumulativa em 125 passagens.

Este e um **ponto NOVO** (instrucoes, item 4): nao substitui nenhum dos oito, e o criterio de
morte foi respondido na secao 6 sobre os oito. O que ele mostra e que entre 12:00Z e 22:30Z de
hoje fecharam 14 passagens por `contexto_pendente` com media de 53h, enquanto a media
cumulativa do mesmo estado (19,5h) permanecia dentro da faixa 18,7-20,9 que `OP-225` mediu.
**A grandeza cumulativa nao teria acendido.**

## 9. Anomalias, reportadas antes de interpretar (papel, secao 7)

**9.1 — O gargalo trocou de estado, e os oito pontos sao todos do estado antigo.** Rodando o
replay hora a hora de 19 a 24/ago, `vazao.gargalo` e `criada` ate **`2026-08-22T16:00Z`** e
`contexto_pendente` a partir dali. Nos oito pontos pre-registrados o gargalo e `criada` **nos
oito** — conferido no replay. O achado, porem, e chaveado em `vazao.gargalo`, que e o **top-1
por soma vitalicia**: a serie contra a qual o limiar foi calibrado e de um estado, e a serie
sobre a qual ele roda amanha e de outro. *Esperado:* gargalo estavel na janela de validacao.
*Observado:* troca no dia 22. *Por que e estranho:* a identidade do alvo nao e parte do
gatilho, e ninguem e avisado quando ela muda. *Teste que distingue bug de fenomeno:* rodar o
replay em passo horario e ver se a troca coincide com um lote de transicoes — coincide com
22/ago, dia em que `contexto_pendente` salta de 67 para 117 passagens. Nao interpreto alem
disto.

**9.2 — O top-1 por soma vitalicia nao e o estado que mais piorou.** Hoje, se o alarme
varresse todos os estados em vez de so o gargalo:

| estado | cumulativa | recente 2d | `n` | `r` |
|---|--:|--:|--:|--:|
| `contexto_pendente` (gargalo) | 19,5h | 53h | 14 | **2,72** |
| `criada` | 16,2h | 46,1h | 6 | **2,85** |
| `resultado_entregue` | 1,5h | 3,1h | 21 | **2,07** |
| `em_conformidade` | 19,2h | 38,3h | 23 | **1,99** |
| `reivindicada` | 2,3h | 3,4h | 21 | 1,48 |

**Quatro estados cruzariam o limiar e so um e visto**, e o de maior razao (`criada`, 2,85x) nao
e o gargalo. Nao ampliei o escopo: o objetivo de `tarefa.md` diz "dispare sobre `vazao.gargalo`
por si so", e trocar isso seria alterar escopo depois de aceitar (papel, secao 10). Vai como
proposta.

**9.3 — `media_horas` de `criada` CAIU 19,1h → 16,2h entre 19 e 24/ago**, enquanto `horas`
subia 1359,2 → 1672,5. A queda de 15% e maior que toda a faixa 18,7-20,9 sobre a qual `OP-225`
construiu o argumento de amortecimento. Isso **nao** derruba `OP-225` — a media cumulativa
continua sem isolar taxa recente, e a secao 5 mede isso —, mas mostra que aquela faixa estreita
era propriedade do periodo medido, e nao uma constante da grandeza. Reporto e nao interpreto.

**9.4 — Existem projecoes de 20 e 21/ago no repositorio, e o bundle (montado em
2026-08-24T21:55Z) congelou apenas 12 a 19/ago.** Observado por `ls research/projecoes/`, que
rodei para conferir que nao havia sobrescrito nada. Nao abri esses dois arquivos, e nao os usei
como fonte. Sao dois pontos medidos que a montagem deixou de fora. Vai como proposta.

**9.5 — Reproduzi `OP-179` executando a tarefa, e o erro quase passou silencioso.** Escrevi
`resultado.md` em `research/tarefas/T-072/bundle/outbox/` — que e onde vive o unico
`MANIFESTO.md` do bundle, e o que `bundle/instrucoes.md` item 6 chama de "`outbox/`". So
descobri o caminho certo porque
`node research/ferramentas/propor.js iniciar --task-dir research/tarefas/T-072` respondeu
`criado: ...\T-072\outbox\propostas.md`, o **outro** caminho. Conferido em
`research/ferramentas/tarefas.js` por `grep -n "outbox"`: `:127` le a allowlist em
`bundle/outbox/MANIFESTO.md`, `:139` resolve a entrega em `outbox/` e `:156` digere `outbox/`
inteiro. **O caminho valido e `research/tarefas/T-072/outbox/`**, e movi os arquivos para la;
`bundle/outbox/` voltou a conter apenas `MANIFESTO.md`. *Por que e estranho:* duas
ferramentas do mesmo fluxo ensinam caminhos diferentes ao mesmo executor na mesma rodada, e
`OP-179` ja media exatamente que quem erra o caminho e indistinguivel de outbox vazia. Nao
abro duplicata — a reproducao vai como anexo a `OP-179` em `propostas.md`.

## 10. O que mudou em `research/ferramentas/retrospectiva.js`

Unico arquivo do repositorio escrito nesta rodada (instrucoes, item 2). `git diff --stat`:
**70 insercoes, 6 delecoes**. sha256 depois:
`b16cfaea1f9d03c5aec25cf2fa3d51c539f1d875557129ecf143f5ff19a18bfa`, 40.150 B.

1. **`LIMIARES`** ganha `janelaRecenteDias: 2`, `razaoEsperaRecente: 1.5`,
   `passagensRecentesMin: 5`, cada um com o comentario que diz de qual medicao o valor saiu.
2. **`medirVazao`** acumula `recente_ms` e `recentes` por estado, pelo instante de
   **fechamento** do intervalo. Intervalo aberto de tarefa viva nao entra.
3. **`espera_por_estado`** expoe `media_recente_horas` (`null`, e nao `0`, quando nada fechou na
   janela) e `passagens_recentes`.
4. **Achado novo `gargalo-espera-recente`**, `tipo: defeito`, **`severidade: media`**, com
   gatilho proprio. O registro `gargalo-por-estado` de T-073 fica intacto, com sua
   `severidade: baixa`: sao dois achados sobre o mesmo estado, um que nomeia e outro que acusa.
5. **`renderizar`** ganha as colunas `recente (2d)` e `fechamentos` na tabela de espera, mais a
   nota que separa cumulativa de recente.

**Consequencia declarada da severidade.** `media` esta dentro de `EMITEM`
(`retrospectiva.js`, `EMITEM = new Set(["alta", "media"])`), entao a proxima execucao com
`--emitir true` **abrira uma oportunidade** para este achado. E o que as instrucoes pedem — "o
limiar e a severidade que fariam esse registro virar achado acionavel" — e e uma escolha minha,
nao uma consequencia tecnica inevitavel: `baixa` deixaria o alarme mudo como o anterior. **Nao
rodei `--emitir`**, entao nenhuma oportunidade foi criada por esta rodada.

**Nao houve regressao nas grandezas antigas.** Comparando o JSON de antes e o de depois da
edicao: `passagens` identico nos 11 estados; `criada` = 1672,5h / 16,2h em ambos; a lista de
achados ganha `gargalo-espera-recente` e nao perde nenhum dos quatro anteriores.

## 11. Resposta ao criterio de morte, na forma pre-registrada

> *rodar o alarme proposto contra os oito pontos medidos em RES-T-047 secao 4; se ele disparar
> nos oito, ou em nenhum, a tarefa falhou.*

Rodado nos oito, com o replay conferido contra os oito valores publicados (secao 2):

- alarme que foi ao ar (`W = 2d`, `r >= 1,5`, `n >= 5`): **3 disparos de 8** — 12, 14, 15/ago;
- alarme como pre-registrado (`W = 7d`): **1 disparo de 8**;
- alarme sobre a grandeza nomeada no objetivo (`media_horas`, corte ~18h): **6 de 8**.

Nenhuma das tres leituras dispara nos oito nem em nenhum. **O criterio de morte nao disparou.**
Registro, porem, que a terceira delas passa no criterio medindo apenas o degrau de 12/ago, e
que por isso o criterio, sozinho, nao teria separado o alarme util do inutil — exatamente como
`OP-225` afirmou por antecipacao.

`estado_execucao: passou` significa **apenas** que a execucao satisfez o criterio
pre-registrado. Nao e hipotese provada e nao e claim. Quem julga o merito e o `revisor-critico`.

## 12. Limitacoes e o que ficou fora

1. **`W = 2d` e pos-hoc.** Escolhido depois da varredura, sobre os mesmos oito pontos que o
   validam. A unica evidencia fora da amostra sao os seis instantes da secao 8, de um so
   instrumento e de um so periodo. Um `W` calibrado fora da amostra exigiria historico que nao
   existe: o repositorio tem treze dias.
2. **A razao e auto-referente.** `media_recente / media_cumulativa` compara o estado consigo
   mesmo. Ganha independencia de escala e perde a capacidade de acusar um estado que sempre foi
   ruim: se a espera for alta e **constante**, `r ≈ 1` e o alarme fica mudo. Isso e deliberado —
   quem acusa nivel absoluto e `fila-parada` —, mas e um vao real entre os dois.
3. **Intervalo aberto nunca entra.** Uma tarefa parada indefinidamente no gargalo jamais fecha
   passagem e jamais entra na grandeza. A cobertura depende de `fila-parada`, cujo portao de
   72h `OP-224` mediu como nunca cruzado de 12 a 19/ago.
4. **O alarme ve so o top-1 por soma vitalicia** (secao 9.2). Quatro estados cruzariam o limiar
   hoje; um e reportado.
5. **A serie de `paradas` filtrada por estado ao longo do tempo** continua nao rodada — e a
   referencia nao resolvida que o proprio `prova-contexto.md` declara. Meu replay poderia
   produzi-la, mas isso e outra pergunta e nao esta nesta tarefa.
6. **Os `T` dos sete pontos historicos sao ajustados, nao registrados.** O instante em que cada
   projecao foi gerada nao esta em lugar nenhum; eu o recuperei por ajuste contra
   `(horas, passagens)`. O ajuste e exato ao minuto em sete dos oito, mas continua sendo ajuste.

## 13. Preflight

`npm run research:preflight` → `[RESEARCH] PASSOU: 3509 documentos, 3509 IDs`. Nao falhou por
nada que eu escrevi, e nao falhou por outra coisa.

## research/revisoes/RC-T-072-os-14-fechamentos-que-acendem-o-alarme-ao-vivo-tem-mediana-0.md

---
id: RC-T-072
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-072
ator: agente-3
severidade: bloqueante
estado: aberta
origem: T-072 / RES-T-072, revisao de merito
criado_em: 2026-08-24
atualizado_em: 2026-08-24
---

# RC-T-072 — os 14 fechamentos que acendem o alarme ao vivo tem mediana 0,05h contra media 53h: 6 sao tarefas represadas 115-128h soltas em lote, e a complementaridade com fila-parada declarada na secao 4 nao vale

Parecer de **merito** sobre `RES-T-072`. Conformidade e do `revisor-integrador` e nao esta
julgada aqui.

## Contrato e execução

**O que a entrega promete.** Que `media_recente_horas` (media dos `dt` das passagens que
FECHARAM numa janela de 2 dias pelo estado `vazao.gargalo`), comparada por razao contra
`media_horas` do mesmo estado, e um gatilho que mede a espera recente e nao a soma vitalicia;
que ela dispara em 3 dos 8 pontos pre-registrados, logo o criterio de morte nao disparou; e
que ela e complementar — nao sobreposta — ao achado `fila-parada` porque **exclui intervalo
aberto de tarefa viva** (secao 4, propriedade 2).

**O que o artefato de fato mede.** Reimplementei o replay as-of por conta propria, em
~40 linhas sobre `listTasks`/`readTask` de `research/ferramentas/tarefas.js`, e rodei nos oito
`T` que a secao 2 publica:

| ponto | `media_rec` reproduzida | `media_rec` de RES-T-072 §6 | `n` reproduzido | `n` de §6 |
|---|--:|--:|--:|--:|
| 12/ago | 9,6 | 9,6 | 20 | 20 |
| 13/ago | 10,1 | 10,1 | 22 | 22 |
| 14/ago | 41,8 | 41,8 | 14 | 14 |
| 15/ago | 32,0 | 32 | 19 | 19 |
| 16/ago | 26,9 | 26,9 | 22 | 22 |
| 18/ago | 27,4 | 27,4 | 16 | 16 |
| 19/ago | 20,7 | 20,7 | 18 | 18 |
| 19/ago (vivo) | 14,8 | 14,8 | 18 | 18 |

**Os 16 valores batem, casa a casa.** A secao 9.1 tambem reproduz: rodei o replay as-of em
passo horario de 12/ago a 24/ago 22:00Z sobre a soma vitalicia por estado (intervalo fechado
mais intervalo aberto, como `medirVazao`) e ha exatamente **duas** trocas de `vazao.gargalo`
em toda a serie — `criada` na inicializacao e `contexto_pendente` em **`2026-08-22T16:00Z`**,
o mesmo instante ao minuto. O instrumento do executor esta certo, e o digo antes de qualquer
achado.

**A lacuna.** A entrega mede a **media** da janela e nunca mede a **forma** da distribuicao
dentro dela. Nos oito pontos de calibracao isso nao custa nada — reproduzi a mediana de cada
janela e ela acompanha a media (8,5 / 8,5 / 48,4 / 43,3 / 30,9 / 28,9 / 16,5 / 6,9 contra
9,6 / 10,1 / 41,8 / 32 / 26,9 / 27,4 / 20,7 / 14,8), e a maior passagem de cada janela vale
entre 8,1% e 21,6% da soma dela. Na **unica** medicao fora da amostra em que o alarme acende
— a viva da secao 8, que a secao 12 item 1 nomeia como a unica evidencia fora da amostra — a
forma e outra, e a entrega nao a mediu.

## Achados

### 1. `bloqueante` — a media de 53h que acende o alarme ao vivo e um lote de represamento, e a propriedade de complementaridade declarada na secao 4 nao vale

A secao 8 apresenta o disparo vivo (`contexto_pendente`, 53h em 14 fechamentos, `r = 2,72`)
como a evidencia de que o alarme mede o fenomeno e de que *"a grandeza cumulativa nao teria
acendido"*. Listei as 14 passagens que compoem esses 53h, com o mesmo criterio de janela do
codigo (`fim > agora - 2d && fim <= agora`), e elas nao sao uma taxa:

| # | tarefa | entrou | saiu | horas |
|--:|---|---|---|--:|
| 1 | T-098 | 24/ago 17:59:40 | 24/ago 18:00:08 | 0,0 |
| 2 | T-099 | 24/ago 18:02:34 | 24/ago 18:03:46 | 0,0 |
| 3 | T-100 | 24/ago 18:04:18 | 24/ago 18:05:12 | 0,0 |
| 4 | T-101 | 24/ago 18:07:49 | 24/ago 18:09:01 | 0,0 |
| 5 | **T-040** | **19/ago 12:10:00** | 24/ago 18:24:06 | **126,2** |
| 6 | T-102 | 24/ago 19:19:09 | 24/ago 19:20:05 | 0,0 |
| 7 | T-103 | 24/ago 19:35:59 | 24/ago 19:36:40 | 0,0 |
| 8 | **T-056** | **19/ago 12:10:00** | 24/ago 19:40:48 | **127,5** |
| 9 | **T-062** | **19/ago 12:10:00** | 24/ago 20:02:43 | **127,9** |
| 10 | **T-067** | **19/ago 12:10:00** | 24/ago 20:14:52 | **128,1** |
| 11 | **T-071** | 19/ago 23:21:11 | 24/ago 20:24:59 | **117,1** |
| 12 | T-067 | 24/ago 20:55:20 | 24/ago 20:56:22 | 0,0 |
| 13 | T-103 | 24/ago 20:54:46 | 24/ago 20:58:43 | 0,1 |
| 14 | **T-072** | 20/ago 02:05:35 | 24/ago 21:48:27 | **115,7** |

- **media 53,0h, mediana 0,05h.** Oito das 14 esperaram `<= 0,1h`; seis esperaram
  `>= 115,7h`. Nao ha nenhuma passagem entre 0,1h e 115,7h;
- **quatro das seis longas entraram no estado no mesmo segundo** — `2026-08-19T12:10:00`,
  com milissegundos `.155`, `.299`, `.335`, `.379`. E carimbo de lote, nao de fluxo;
- as seis saem em **3h24 do dia 24/ago**, entre 18:24 e 21:48.

**Explicacao mais barata, e nao excluida:** um lote de seis tarefas represadas desde 19/ago
foi solto em uma tarde. O alarme nao mediu que *"quem passou por `contexto_pendente` nesta
janela esperou mais do que quem passou por ele na historia inteira"* — que e o texto que ele
proprio emite (`retrospectiva.js:494`). A mediana diz que **quem passou nesta janela esperou
0,05h**; a media diz 53h porque seis represadas foram liberadas juntas.

Isso derruba, por medicao, a propriedade 2 da secao 4 — a que justifica a escolha de grandeza:

> *"exclui intervalo **aberto** de tarefa viva. Essa exclusao e deliberada [...] as duas
> medidas ficam complementares em vez de sobrepostas."*

Nao ficam. O intervalo aberto de uma tarefa represada **vira** intervalo fechado no instante
em que ela e destravada, e entra inteiro na janela recente naquele momento. `fila-parada` ve a
tarefa **enquanto** ela esta presa; `gargalo-espera-recente` a ve **quando** ela e solta. As
duas medidas nao sao complementares: a segunda e um eco atrasado e concentrado da primeira. E
como `gargalo-espera-recente` esta em `EMITEM` (`severidade: media`), esse eco **abre
oportunidade** na proxima execucao com `--emitir`.

Agrava, e registro sem interpretar alem do medido: **a passagem #14 e a propria T-072**, cujas
115,7h entram nos 53h que a entrega usa como sua unica evidencia fora da amostra. Sem ela a
media cai a 48,2h e `r = 2,46`, entao o disparo sobrevive — a autoinclusao nao e o que
sustenta este achado, e nao a uso como tal.

**Menor conserto:** medir a forma da janela junto com a media e nao emitir quando ela e
degenerada. O mais barato que fecha isto: exigir, alem de `passagens_recentes >= 5`, que a
**mediana** da janela tambem cruze o limiar (hoje: 0,05h contra 19,6h → `r_mediana = 0,003`,
mudo), e levar `n`, mediana e maximo ao texto do achado. Nao pede experimento novo: os `dt`
ja estao no laco de `medirVazao` que acumula `recente_ms`, e a mediana sai de guardar o vetor
em vez da soma.

### 2. `maior` — o numerador exclui intervalo aberto e o denominador o inclui: no gargalo, 47,1% da soma cumulativa e intervalo aberto, e a razao publicada (2,71) e 1,7x menor que a simetrica (4,63)

`media_recente_horas` conta **so passagens fechadas** (`retrospectiva.js:113-116`).
`media_horas` e `total_ms / passagens`, e o bloco de `medirVazao` que trata tarefa viva
(`acc.total_ms += aberto; acc.passagens += 1`) **soma o intervalo aberto ao numerador e ao
denominador da cumulativa**. A razao `r` compara, portanto, duas populacoes diferentes, e a
entrega nao declara isso em lugar nenhum — a secao 4 declara a exclusao so do lado do
numerador.

Medido hoje, com a mesma cadeia de eventos, separando as duas parcelas:

| estado | soma | passagens | abertas | % da soma que e intervalo aberto | `r` publicada | `r` simetrica (so fechadas no denominador) |
|---|--:|--:|--:|--:|--:|--:|
| `contexto_pendente` (gargalo) | 2446,0h | 125 | 12 | **47,1%** | 2,71 | **4,63** |
| `criada` | 1672,9h | 104 | 1 | 0,0% | 2,86 | 2,84 |
| `em_conformidade` | 1290,8h | 67 | 7 | 27,6% | 1,99 | 2,46 |
| `bloqueada` | 910,0h | 51 | 9 | 40,9% | 0,04 | 0,06 |
| `reivindicada` | 211,4h | 93 | 1 | 48,4% | **1,42** | **2,73** |
| `montando_contexto` | 158,5h | 113 | 1 | 74,3% | 0,05 | 0,18 |

O vies tem sinal fixo e direcao ruim: quanto mais tarefa viva presa no estado, mais inflado o
denominador e **menos sensivel** o alarme — exatamente onde ele deveria ser mais sensivel. O
efeito nao e teorico: `reivindicada` fica **mudo** com a razao publicada (1,42 < 1,50) e
**dispararia** com a simetrica (2,73). Isso alcanca a secao 9.2 e o criterio de morte da
tarefa `T-105` que confirmei nesta rodada, cujo enunciado depende de qual conjunto de estados
cruza o limiar: com a razao simetrica o conjunto de hoje tem **cinco** estados, e nao quatro.

Nao invalida a resposta ao criterio de morte: nos oito pontos o gargalo e `criada`, cuja soma
tem 0,0% de intervalo aberto, entao as duas razoes coincidem ali e o 3/8 nao muda.

**Menor conserto:** uma linha — usar no denominador a media das passagens **fechadas**
(`(total_ms - aberto_ms) / (passagens - abertas)`), ou declarar a assimetria na secao 4 e nas
limitacoes. Qualquer das duas resolve o achado; a primeira tambem conserta o vies.

### 3. `menor` — o replay que produz as secoes 4 a 9 nao esta no repositorio nem na entrega, e a `outbox` podia te-lo recebido

A secao 2 declara que o replay foi *"escrito **fora** do repositorio, em diretorio de trabalho
temporario"*. Conferido: `ls research/tarefas/T-072/outbox/` devolve `propostas.md` e
`resultado.md`, e `grep -rln "as-of|as_of|replay" research/ferramentas/` nao devolve nada.
Todo numero novo da entrega — as sete series de `W`, o shuffle de 30 seeds, a varredura de
estados, o replay horario — vem de um programa que nao existe mais.

Registro como `menor` e nao mais, por dois motivos medidos: **(a)** reimplementei o metodo a
partir da prosa da secao 4 em ~40 linhas e reproduzi os 16 valores da tabela acima casa a
casa, entao a barreira e real mas baixa; **(b)** `instrucoes.md` item 6 proibiu o executor de
escrever qualquer arquivo do repositorio alem do `.js`, e ele obedeceu. O defeito e da
montagem, nao da execucao — e `OP-251` mede que o montador **pode** ampliar a allowlist da
outbox pelo front matter do manifesto, com precedente em `T-077`, que passou em
`validate-outbox` com `codigo/analise.js` e `tabelas/saida_analise.txt`.

**Menor conserto:** colar o fonte do replay num apendice de `outbox/resultado.md`, que a
`MANIFESTO.md` do bundle ja autoriza (`- resultado.md`). Nao exige experimento novo nem
alteracao de allowlist.

### 4. `menor` — o texto que o achado emite afirma sobre "quem passou pelo estado" o que a media nao sustenta

`retrospectiva.js:494` emite *"o que ela mede e que quem passou por '<estado>' nesta janela
esperou mais do que quem passou por ele na historia inteira"*. Com a janela de hoje, oito dos
14 que passaram esperaram `<= 0,1h`. A frase generaliza para a populacao uma media que a
populacao nao tem, e e a frase que o planejador ou o diretor vao ler ao decidir. Mesma familia
do achado 1, e por isso `menor` e nao bloqueante: o conserto do 1 conserta este.

**Menor conserto:** trocar a frase por uma que nomeie a estatistica — *"a media dos N
fechamentos desta janela e X h (mediana Y h, maior Z h)"*.

## Explicação rival

**Construida e nao excluida — e por isso o achado 1 e bloqueante.** A alternativa mais barata
que produz o disparo vivo de `r = 2,72` sem que a espera do fluxo tenha piorado: **seis
tarefas represadas desde 19/ago foram destravadas em lote na tarde de 24/ago**, quatro delas
tendo entrado no estado no mesmo segundo (`2026-08-19T12:10:00.155/.299/.335/.379`). Sob essa
explicacao a media de 53h nao mede espera recente: mede o **tamanho do represamento que
acabou de ser liberado**, e o alarme acende depois que o problema foi resolvido, nao enquanto
ele existe.

Ela e mais barata que a explicacao da entrega porque nao precisa de nenhuma degradacao de
fluxo — so de um evento de destravamento, que e observavel na propria cadeia — e porque
explica tambem por que os cinco instantes diarios de 20 a 23/ago ficaram **em silencio**: nao
houve destravamento em lote neles.

O que a distinguiria da explicacao da entrega: a distribuicao dentro da janela. Unimodal com
mediana proxima da media ⟹ espera piorou para quem passou. Bimodal com mediana em zero e uma
cauda de represadas ⟹ lote liberado. **Medida: mediana 0,05h contra media 53,0h, sem nenhum
valor entre 0,1h e 115,7h.** A explicacao rival vence nesta janela, e a entrega nao a mediu.

Nao afirmo que ela vence nos oito pontos de calibracao: la medi a mediana e ela acompanha a
media, entao ali a serie e taxa. O defeito e que o gatilho nao distingue os dois regimes.

## O que não caiu

1. **O instrumento.** Os 16 valores de `media_rec`/`n` da secao 6 e o instante de troca do
   gargalo da secao 9.1 (`2026-08-22T16:00Z`) reproduzem exatamente numa reimplementacao
   independente. O ground truth da secao 2 estava certo sobre o objeto certo.
2. **A recusa de `media_horas`.** A secao 3 mede, com numero, que a grandeza nomeada no
   objetivo dispara 6/8 detectando so o degrau de 12/ago, e recusa adota-la mesmo passando no
   criterio de morte. E o oposto de escolher a grandeza que faz a tarefa passar.
3. **A resposta ao criterio de morte.** 3 de 8 no alarme que foi ao ar, e o gargalo dos oito
   pontos e `criada`, cujo denominador tem 0,0% de intervalo aberto — o achado 2 nao a
   alcanca. Nem oito nem nenhum: **o criterio de morte nao disparou**, e o achado 1 nao muda
   isso, porque ataca a secao 8 e a propriedade da secao 4, nao a contagem dos oito.
4. **O pre-registro derrubado em publico.** A secao 5 declara que `W = 7d` estava errado, diz
   por que (cobre 50 a 61 das 71 passagens, e a cumulativa com outro nome), e declara `W = 2d`
   como **pos-hoc** em vez de apresenta-lo como previsto. A secao 11 recusa tratar o 1/8 do
   alarme pre-registrado como apoio a hipotese.
5. **O limite do controle.** A secao 7 declara sozinha que 30 realizacoes resolvem no maximo
   `p96,7` e que isso nao sustenta afirmacao a `p99`. Nao inflei nem desconto isso.
6. **As afirmacoes sobre o codigo.** Conferidas uma a uma: `sha256sum
   research/ferramentas/retrospectiva.js` → `b16cfaea1f...18bfa`, 40.150 B, identico ao
   declarado na secao 10; `git show --stat 44a50d7` → **70 insercoes, 6 delecoes**;
   `LIMIARES` tem `janelaRecenteDias: 2` (l. 69), `razaoEsperaRecente: 1.5` (l. 73),
   `passagensRecentesMin: 5` (l. 75); o achado novo esta em `severidade: "media"` (l. 493) e
   `EMITEM = new Set(["alta", "media"])` (l. 533), entao a consequencia que a secao 10 declara
   — a proxima `--emitir` abre oportunidade — e real e esta declarada.
7. **Pergunta 9 (afirmacao de ausencia sobre fonte externa).** Nao se aplica: a entrega nao
   faz afirmacao de ausencia sobre nenhum artigo ou fonte externa.
8. **Gate de tautologia (papel §3).** Nao se aplica: `media_recente_horas` nao e formula
   fechada sobre quantidade aritmetica, e nao ha variavel de escala em que testar polinomio.

## Menor conserto

Para o parecer deixar de ser `bloqueante`, **um** dos dois, e nenhum exige experimento novo:

1. **fechar o vao no gatilho** — acrescentar a condicao de forma ao `if` de
   `gargalo-espera-recente` (mediana da janela tambem acima do limiar, ou exclusao das
   passagens cuja entrada precede a janela em mais de `k·W`), e levar `n`, mediana e maximo ao
   texto emitido. Os `dt` ja passam pelo laco que acumula `recente_ms`; e guardar o vetor em
   vez da soma; **ou**
2. **rebaixar o escopo declarado** — retirar da secao 4 a propriedade 2 (complementaridade com
   `fila-parada`), reescrever a secao 8 como *"um disparo fora da amostra, cuja janela e um
   lote de destravamento e nao uma taxa"*, e baixar a severidade do achado para `baixa`, fora
   de `EMITEM`, ate que a condicao de forma exista. Isso mantem `gargalo-espera-recente` como
   registro impresso, como `gargalo-por-estado` de T-073, sem que ele abra oportunidade sobre
   um eco.

Os achados 2, 3 e 4 nao bloqueiam e seguem como estao: o 2 pede uma linha ou uma frase de
limitacao, o 3 pede um apendice, o 4 e absorvido pelo conserto do 1.

## Oportunidades

Abertas nesta rodada, a partir das secoes 9.1 e 9.4 da entrega, reconferidas por mim:

- **`OP-366`** (defeito, `conclusao-alem-da-amostra`, `papel_alvo: agente-cientifico`) —
  `vazao.gargalo` trocou de `criada` para `contexto_pendente` em `2026-08-22T16:00Z` e todo
  limiar chaveado nele foi calibrado sobre a serie do estado antigo, sem que nada registre a
  troca. Reproduzido por replay horario proprio;
- **`OP-367`** (registro, `papel_alvo: montador-contexto`) — o bundle, montado em 24/ago
  18:55 -0300, congela as projecoes de 12 a 19/ago e omite `retrospectiva-2026-08-20.md` e
  `-21.md`, que existiam no disco, sem nenhuma linha em Exclusoes nem em Referencias nao
  resolvidas.

Nao abertas, e por que:

- **`OP-368`** foi aberta por mim e **recusada por mim no mesmo turno**, por duplicata
  semantica de **`OP-215`**, que ja mede — com a mesma causa na mesma linha de `propor.js` —
  que `--aceitar` corta antes do despacho por canal e grava `nao selecionada pelo revisor` no
  que o critico aceitou e encaminhou. Erro meu: criei antes de buscar. A reproducao de hoje
  fica registrada no corpo de `OP-368` como terceiro caso medido, e o achado vivo e `OP-215`;
- a proposta 5 de `PROP-T-072` (reproducao de `OP-179`) **nao virou oportunidade nova**, por
  pedido explicito da propria proposta: ela e anexo a `OP-179`, que esta aberta.

## Decisão sobre as propostas do executor (papel §12)

`node research/ferramentas/propor.js confirmar --task-dir research/tarefas/T-072 --ator agente-3 --aceitar 1,2`:

| # | canal | decisao | motivo |
|--:|---|---|---|
| 1 | tarefa | **aceita** → `T-105` | tem morte falseavel; nasce da secao 9.2, que mede quatro estados cruzando o limiar e um reportado |
| 2 | tarefa | **aceita** → `T-106` | tem morte falseavel, inclusive a saida "amostra pequena demais"; nasce da secao 12 item 1, que a propria entrega nomeia como sua limitacao principal |
| 3 | oportunidade | **aceita**, encaminhada → `OP-366` | achado de processo, fora da fila de tarefas |
| 4 | oportunidade | **aceita**, encaminhada → `OP-367` | achado de montagem, fora da fila de tarefas |
| 5 | oportunidade | **aceita**, encaminhada → anexo a `OP-179` | a propria proposta pede anexo em vez de duplicata |

**O rodape de `propostas.md` contradiz esta tabela** e diz `nao selecionada pelo revisor` nas
tres ultimas. Nao foi recusa de merito: e o defeito que `OP-215` mede, reproduzido aqui pela
terceira vez. Esta tabela e o registro correto da decisao.

Registro tambem, sem abrir duplicata, que `OP-212` ja mede o carimbo de
`classe: pesquisa` / `prioridade: 3` em toda tarefa criada por `confirmar`: `T-105` e `T-106`
declaram **classe pretendida `plataforma`** no corpo da proposta e nasceram com `pesquisa`.
Quem reordenar a fila tem a classe pretendida escrita em
`research/tarefas/T-072/outbox/propostas.md`.

## research/tarefas/T-047/outbox/resultado.md

---
id: RES-T-047
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-047
papel_executor: agente-cientifico
ator: agente-1
criado_em: 2026-08-19
atualizado_em: 2026-08-19
estado_execucao: passou
rigor_alcancado: R2
---

# RES-T-047 — o alarme `fila-parada` nao enxerga o gargalo `criada`

## 0. Aceite do bundle

Conferi por `sha256sum` as 10 fontes de que este resultado depende, contra
`bundle/prova-contexto.md`: `retrospectiva.js`, `tarefas.js`, as sete projecoes
`retrospectiva-2026-08-12..19.md` e `OP-055`. **As 10 batem.** Comando, rodado dentro de
`bundle/arquivos/`:

    sha256sum research/ferramentas/retrospectiva.js research/ferramentas/tarefas.js \
      research/projecoes/retrospectiva-2026-08-1*.md research/oportunidades/OP-055-*.md

**Defeito formal registrado no aceite, nao bloqueante.** O campo `## Objetivo` de
`research/tarefas/T-047/tarefa.md` termina em "nada compara a tend" — cortado no meio da
palavra. Nao devolvi a tarefa porque `bundle/instrucoes.md` traz o escopo inteiro e nao
depende do trecho perdido. O corte e a assinatura de **OP-138**, ja aberta, e por isso nao
registro achado novo.

## 1. Hipotese (pre-registrada em OP-055, criterio de morte)

- **Hipotese:** se o achado `fila-parada` so dispara sobre o relogio da tarefa VIVA parada
  no estado atual, entao a espera acumulada no estado `criada` pode crescer sem limite sem
  jamais aparecer em achado nenhum, porque as duas grandezas sao calculadas sobre
  populacoes diferentes de tarefas.
- **Predicao:** ao rodar `retrospectiva.js --json true` com o historico atual,
  `vazao.gargalo.estado` sera `criada` com o maior valor ja medido, e `achados[].chave`
  **nao** contera `fila-parada`.
- **Criterio de sucesso:** apoiada se `vazao.gargalo.estado == "criada"` e nenhum achado
  emitido nomear `criada`.
- **Criterio de morte:** abandonada se algum achado nomear o gargalo `criada` com a serie
  crescente.
- **Rigor pretendido:** R2 (medicao unica sobre estado vivo, nao replicavel por seeds).

## 2. O que o codigo faz — leitura, com arquivo e linha

Todas as afirmacoes desta secao vem de **ler** os arquivos congelados em
`bundle/arquivos/`, com os numeros de linha conferidos por `awk` e `grep -n`.

### 2.1 O gatilho de `fila-parada`

`research/ferramentas/retrospectiva.js:407` filtra **`m.vazao.paradas`** pelo campo
**`p.horas`**, com o limiar **`LIMIARES.horasParadaViva`**, declarado em
`retrospectiva.js:59` com o valor **72**:

    407:  const presas = (m.vazao?.paradas || []).filter((p) => p.horas >= LIMIARES.horasParadaViva);
    408:  if (presas.length >= LIMIARES.tarefasParadas) {

`LIMIARES.tarefasParadas` vale **3** (`retrospectiva.js:61`). Sao portanto **dois** portoes
em serie, e ambos sobre `paradas` — nenhum sobre a espera acumulada.

### 2.2 O gargalo nunca e gatilho: e so narrativa dentro do achado alheio

`retrospectiva.js:409` le `m.vazao.gargalo` **depois** do `if` da linha 408, e o unico uso
dele em texto de achado esta em `retrospectiva.js:412`. Varri o arquivo inteiro:

    grep -n 'gargalo\|espera_por_estado' retrospectiva.js

As unicas ocorrencias sao `:60` e `:80` (comentarios), `:119` e `:120` (construcao do
retorno), `:409` e `:412` (dentro do `if`) e `:551`, `:555`, `:560` (renderizacao da
projecao). **Nenhuma linha de `achados()` testa `gargalo` ou `espera_por_estado` contra
limiar nenhum.** O gargalo so chega ao leitor como oracao subordinada de um achado que
dispara por outra medida.

### 2.3 Por que as duas medidas sao de populacoes disjuntas

Em `medirVazao` (`retrospectiva.js:82`):

- `retrospectiva.js:90-97` — para **toda** tarefa, incluindo as terminais, soma os
  intervalos FECHADOS em `porEstado`. `retrospectiva.js:91` rotula o primeiro intervalo de
  toda tarefa como `"criada"`, sempre;
- `retrospectiva.js:105-109` — so para tarefa **nao terminal**, calcula
  `aberto = agora - ultimo` a partir do ULTIMO evento, soma em `porEstado` **e** empurra a
  entrada em `paradas` com o estado ATUAL da tarefa.

Logo: uma tarefa so entra em `paradas` no estado `criada` se estiver **sentada em `criada`
agora**. Toda a espera de tarefas que ja sairam de `criada` vive exclusivamente em
`espera_por_estado`, e `paradas` nunca a ve. Nao e um relogio que "zera": sao dois
contadores que nunca olharam para o mesmo conjunto.

### 2.4 O que a recriacao faz ao relogio

`research/ferramentas/tarefas.js:573` monta o evento de criacao com
`at = new Date().toISOString()` (`tarefas.js:567`), `seq: 1` e **`prevHash: null`** — cadeia
de eventos nova, sem ligacao com a tarefa cancelada que a originou.
`retrospectiva.js:98` toma `ev.at(-1).at`, entao para a tarefa recriada o `aberto` da linha
105 comeca em zero. **Isto e leitura de codigo, nao reproducao:** nao recriei tarefa nenhuma
nesta rodada, e o log de eventos de T-036..T-041 nao esta no bundle (secao 8).

### 2.5 Nada compara retrospectivas consecutivas — a varredura

Rodei tres varreduras. A primeira, sobre `retrospectiva.js`:

    grep -n 'projecoes' retrospectiva.js
    grep -n 'readFileSync\|readdirSync\|match(' retrospectiva.js

O diretorio `research/projecoes` e tocado em exatamente tres pontos: `:145`
(`pulsoAnterior`), `:166` (`ultimosPulsos`) e `:579` (destino da escrita). Os dois leitores
aplicam **um unico regex**, identico nos dois — `<!-- pulso hipoteses_testadas=(\d+)` —
em `:154` e `:175`.

A segunda, sobre todo o bundle:

    grep -rn 'retrospectiva-' --include=*.js --include=*.md .
    grep -rn 'gargalo\|espera_por_estado' --include=*.js --include=*.md .

Fora das proprias projecoes, nenhum arquivo do bundle le uma projecao de retrospectiva alem
de `retrospectiva.js`, e nenhum consumidor de `gargalo` ou `espera_por_estado` existe fora
dele. As unicas mencoes sao em `OP-055` e `OP-188`, que sao achados, nao consumidores.

A terceira, por termo, sobre `retrospectiva.js`, cobrindo 14 termos:

    grep -nEi 'tend[eê]ncia|anterior|delta|crescimento|cresce|s[eé]rie|comparar|compara|varia[cç][aã]o|hist[oó]ric|previous|trend|diff' retrospectiva.js

Toda ocorrencia de `anterior` (`:139`, `:140`, `:141`, `:144`, `:194`, `:197`, `:245`,
`:257`, `:268`, `:280`, `:423`) esta no circuito do **pulso**; `transicoes_historicas`
(`:349`, `:533`) e contagem de um instante, nao comparacao entre instantes. **Nenhum termo
caiu em `vazao`.**

Conclusao da varredura: o unico valor que atravessa de uma retrospectiva para a seguinte e
`hipoteses_testadas`. Nenhum numero de vazao e lido de volta.

## 3. Medicao do estado vivo

**Comando** (a forma autorizada, e so ela), do diretorio do projeto:

    node research/ferramentas/retrospectiva.js --json true

**Prova de que nao escreveu.** O `sha256` de `research/projecoes/retrospectiva-2026-08-19.md`
antes e depois deu `06dca6eb90b255d3f5002e24163c303d858178836fe33cf1a645a5f418f2597f` nos
dois, e a contagem de arquivos `retrospectiva-*` em `research/projecoes/` permaneceu **7**.
Bate com a leitura de `retrospectiva.js:578`, onde o ramo `if (o.json === "true")` da
`return 0` antes do `fs.writeFileSync` de `:581`.

### 3.1 `vazao.gargalo`

    {"estado":"criada","horas":1359.2,"passagens":71,"media_horas":19.1}

### 3.2 `vazao.espera_por_estado` (lista completa, 10 entradas, na ordem do JSON)

| estado | horas somadas | passagens | media_horas |
|---|---|---|---|
| `criada` | 1359.2h | 71 | 19.1h |
| `contexto_pendente` | 503.2h | 84 | 6h |
| `bloqueada` | 410.1h | 35 | 11.7h |
| `contexto_pronto` | 136.2h | 43 | 3.2h |
| `resultado_entregue` | 71.4h | 49 | 1.5h |
| `em_revisao` | 63.4h | 48 | 1.3h |
| `em_conformidade` | 48.7h | 29 | 1.7h |
| `montando_contexto` | 33.4h | 70 | 0.5h |
| `reivindicada` | 13h | 43 | 0.3h |
| `executando` | 2h | 42 | 0h |

`criada` e o maior, e e **2,7 vezes** o segundo colocado (1359,2 / 503,2 = 2,70).

### 3.3 `vazao.paradas` contra o limiar

- entradas em `paradas`: **19**;
- entradas com `horas >= 72`: **0**. Nao "menos de 3": **zero**;
- maior parada viva: **49,2h**, `T-053` em `contexto_pendente`, que e tambem
  `parada_mais_antiga`;
- distribuicao por estado das 19: `contexto_pendente` 14, `bloqueada` 2,
  `montando_contexto` 2, `reivindicada` 1. **`criada`: 0.**

O portao de `retrospectiva.js:407` corta tudo, e `:408` nunca e avaliado com lista nao
vazia.

### 3.4 `achados[].chave`

    ["ma-formulacao", "bloqueios-abertos", "op-para-lab"]

**`fila-parada` nao esta entre eles.**

### 3.5 Contexto do denominador

`tarefas.total` = **71**; `vazao.concluidas.total` = **52**. As 71 passagens de `criada`
igualam exatamente o total de tarefas — coerente com `retrospectiva.js:91`, que da a toda
tarefa exatamente uma passagem por `criada`.

## 4. A serie do gargalo `criada`

Um valor por projecao, com a fonte de cada um. As sete primeiras linhas vem dos arquivos
congelados em `bundle/arquivos/research/projecoes/`, lidos por `grep -n 'gargalo:'` e pela
linha da tabela de espera por estado; a oitava vem do comando da secao 3, campo
`vazao.gargalo`.

| data | horas somadas | passagens | media_horas | fonte |
|---|---|---|---|---|
| 2026-08-12 | 193.5h | 34 | 5.7h | `retrospectiva-2026-08-12.md:44` e `:49` |
| 2026-08-13 | 543.9h | 34 | 16h | `retrospectiva-2026-08-13.md:59` e `:64` |
| 2026-08-14 | 785h | 41 | 19.1h | `retrospectiva-2026-08-14.md:75` e `:80` |
| 2026-08-15 | 808h | 41 | 19.7h | `retrospectiva-2026-08-15.md:78` e `:83` |
| 2026-08-16 | 975h | 52 | 18.7h | `retrospectiva-2026-08-16.md:80` e `:85` |
| 2026-08-18 | 1339.6h | 64 | 20.9h | `retrospectiva-2026-08-18.md:79` e `:84` |
| 2026-08-19 | 1353.2h | 68 | 19.9h | `retrospectiva-2026-08-19.md:79` e `:84` |
| 2026-08-19 (vivo) | 1359.2h | 71 | 19.1h | comando da secao 3, `vazao.gargalo` |

**A serie cresce, e cresce em todos os oito pontos, sem uma unica queda.** As tres primeiras
linhas sao exatamente as que `OP-055` cita (193,5h, 543,9h, 785h) e conferem com a fonte
congelada.

Nao ha projecao de 17/ago no bundle nem em `research/projecoes/` (contagem: 7 arquivos), e
`OP-188` ja registra que a saida e nomeada por data local — nao registro isso de novo.

**Recomputacao (papel, secao 6).** `media_horas` e recomputavel de `horas / passagens`
dentro do arredondamento de ambos: 1359,2/71 = 19,14 contra 19,1 publicado; 785/41 = 19,15
contra 19,1; 193,5/34 = 5,69 contra 5,7; 1339,6/64 = 20,93 contra 20,9. As duas grandezas
sao arredondadas de forma independente a partir de milissegundos (`retrospectiva.js:69` e
`:115`), entao a concordancia esperada e no ultimo algarismo, e e o que se observa.

## 5. Anomalia — reportada antes de interpretar

**O que era esperado:** que a serie crescente de `criada` fosse evidencia de um gargalo
piorando, e que comparar dois valores consecutivos fosse o conserto natural.

**O que foi observado:** duas coisas que nao encaixam nisso.

1. `espera_por_estado` **so pode crescer**. A soma de `retrospectiva.js:95` e `:107` nunca
   decrementa, e tarefas terminais permanecem no laco de `:87` — `vazao.concluidas.total` =
   52 confirma que 52 tarefas terminais continuam contribuindo. E soma vitalicia sobre um
   conjunto que so aumenta, nao taxa. Crescer nao e sinal: e a unica coisa que ela sabe
   fazer.
2. A **media** por passagem esta parada. De 14/ago em diante: 19,1 / 19,7 / 18,7 / 20,9 /
   19,9 / 19,1. Enquanto o total foi de 785h a 1359,2h, a espera media por passagem nao
   saiu da faixa de 18,7h a 20,9h. O crescimento do total de 14/ago em diante e explicado
   pelas passagens (41 para 71), isto e, por terem sido criadas mais tarefas — nao por cada
   tarefa esperar mais.

**Por que e estranho:** o mesmo instante em que a soma de `criada` esta no seu maximo
historico (1359,2h) e o instante em que ha **zero** tarefas vivas em `criada` (secao 3.3).
As duas afirmacoes sao verdadeiras juntas, e essa e a demonstracao mais forte de que
`espera_por_estado` e `paradas` nao medem o mesmo objeto.

**Teste que distingue bug de fenomeno:** se for fenomeno (backlog de `criada` drenado, e a
soma so guardando historia), entao a media por passagem fica estavel enquanto as passagens
crescem — foi o observado. Se fosse gargalo piorando, a media subiria. O teste discriminante
que **nao** pude rodar: a serie de `paradas` filtrada por `estado == "criada"` em cada uma
das sete datas, que exigiria o log de eventos historico e nao esta no bundle.

**Interpretacao, so agora e limitada ao que foi medido:** o defeito que `OP-055` enuncia
esta confirmado — o alarme nao ve `criada`. Mas a leitura de que "o gargalo esta crescendo"
nao se sustenta nesta serie sozinha, porque a serie e monotona por construcao. Quem
consertar o alarme comparando totais consecutivos vai construir um alarme que dispara
sempre, o que e tao inutil quanto um que nunca dispara. Isso vai como proposta, nao como
conserto: nao edito ferramenta do fluxo.

## 6. Resposta ao criterio de morte, na forma pre-registrada

**Pergunta:** com o historico atual, ALGUM achado nomeia o gargalo `criada` com a serie
crescente?

**Resposta: nenhum.** Duas medicoes independentes:

- na rodada viva, `achados[].chave` = `["ma-formulacao","bloqueios-abertos","op-para-lab"]`
  (secao 3.4);
- nas sete projecoes congeladas, a contagem de ocorrencias da palavra `criada` na secao
  `## Achados` e **0 em todas as sete**. Comando:
  `awk '/^## Achados/,0' <arquivo> | grep -c "criada"`. E a assinatura textual de
  `fila-parada` (`retrospectiva.js:412`, o trecho "paradas ha mais de") nao aparece em
  nenhuma das sete: `grep -n 'paradas ha mais de' retrospectiva-2026-08-1*.md` devolve
  vazio. **`fila-parada` nunca disparou na janela inteira de 12 a 19/ago.**

**A distincao que nao resolvo por conta propria.** O criterio como escrito em `OP-055` diz
que, se nenhum achado nomear o gargalo `criada`, a **tarefa derivada** falhou. A tarefa
derivada e a do conserto, e ela **nao existe**. Aplicado a T-047, "nenhum achado nomeia" e o
**resultado esperado sob a hipotese**, nao a morte dela: T-047 mede o defeito, nao o
conserta. Declaro a distincao e deixo a decisao para o `revisor-critico`; nao reescrevi o
criterio.

## 7. Classificacao

- **estado de execucao:** `passou`. A execucao satisfez o criterio pre-registrado da secao
  1: `vazao.gargalo.estado == "criada"` com o maior valor da serie, e nenhum achado nomeando
  `criada`. `passou` aqui significa **apenas** isso — nao e hipotese provada nem claim
  confirmado;
- **rigor alcancado:** **R2**. Medicao unica sobre estado vivo, com fontes conferidas por
  hash e comando declarado, mas nao replicavel: rodar de novo amanha da outros numeros, e
  nao ha seeds nem repeticao. As sete projecoes congeladas dao a serie, nao replicas;
- **nao promovo claim, nao classifico entidade, e nao escrevi em `obsidian/` nem em
  `legacy/`.** Escrevi apenas `outbox/resultado.md` e `outbox/propostas.md`.

## 8. O que NAO foi medido — declarado

1. **`research/tarefas/T-036..T-041/eventos/` nao esta congelado no bundle.** A afirmacao de
   `OP-055` de que essas tarefas "estao em `criada` com um unico evento cada" **nao foi
   verificada** e nao sustenta nada aqui. O comando autorizado devolve agregados de
   `medirVazao`, nao o log por tarefa. Observo apenas, dos agregados, que hoje ha zero
   tarefas vivas em `criada` (secao 3.3) — o que e consistente com aquelas tarefas ja terem
   saido de `criada`, e nao prova nada sobre o que elas eram em 14/ago;
2. **`AGENTS.md` nao entra em bundle nenhum** (sem cabecalho, na raiz; nenhuma das tres
   rotas de `resolveSources` o alcanca — `OP-176`, aberta). Nao li o texto dele. A instrucao
   herdada dele e cumprida nao promovendo claim, e nada em T-047 depende de le-lo;
3. **`package.json` nao foi congelado** (fora de `research/` e de `legacy/`). O script
   `npm run research:retrospectiva` **nao foi conferido pelo bundle** e nao o usei — a
   medicao da secao 3 invocou `node research/ferramentas/retrospectiva.js` diretamente;
4. **Nao reproduzi a recriacao de tarefa.** A secao 2.4 e leitura de `tarefas.js`, nao
   execucao;
5. **Nao medi a serie de `paradas` por estado ao longo das sete datas**, que e o teste
   discriminante da secao 5 — exigiria o log historico, ausente do bundle;
6. **`fila-oportunidades.md` foi excluido do bundle por escopo**; nada aqui afirma coisa
   alguma sobre a fila de oportunidades alem das chaves de achado devolvidas pelo comando.

## 9. Limite do que este resultado afirma

Afirma que, no repositorio em 2026-08-19, o achado `fila-parada` de `retrospectiva.js` esta
condicionado a `paradas` e ao limiar de 72h (`:407` e `:59`), que zero das 19 paradas vivas
cruza esse limiar, que o gargalo medido e `criada` com 1359,2h, que nenhum achado o nomeia,
e que nada no bundle compara valores de vazao entre retrospectivas consecutivas.

**Nao afirma** que o fluxo esta com um gargalo piorando em `criada` — a secao 5 mostra que a
serie e monotona por construcao e que a media esta estavel. **Nao afirma** o que fazer:
`retrospectiva.js` nao foi tocado, e o conserto esta em `propostas.md` como proposta.

## research/ferramentas/retrospectiva.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.retrospectiva
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-12
// atualizado_em: 2026-08-15
"use strict";

// Mede o proprio fluxo. E a peca que separa um sistema que RODA de um que MELHORA: sem ela,
// um planejador que formula mal ou um diretor que abre lab sem rota erram indefinidamente, e
// o erro so aparece como fila que nao anda.
//
// A medida central e uma distincao que o resto da arquitetura ja tornou registravel:
//
//   morreu PELO CRITERIO      a tarefa mediu o que prometeu e o efeito nao estava la.
//                             Isso e RESULTADO, e uma taxa saudavel dele e sinal de que os
//                             criterios de morte tem dente.
//   morreu SEM criterio       a tarefa nao chegou a testar o que prometia. Defeito de
//                             formulacao — de quem escreveu a tarefa, nao de quem executou.
//
// `DEC-004` ja avisava: se a taxa de morte pelo criterio for zero, o criterio e decorativo.
// Esta ferramenta e o que torna essa frase verificavel em vez de retorica.
//
// Ela NAO conserta nada. Mede, e registra oportunidade quando o padrao passa do limiar —
// consertar e de quem tem o papel.
//
// Desde 2026-08-14 ela tambem emite o PULSO DA PESQUISA (protocolo pulso-da-pesquisa.md):
// o fluxo e meio, e um sistema pode passar em toda medida de fluxo enquanto zera a ciencia.
// O pulso mede o fim — hipoteses testadas, movimento epistemologico, labs vivos — e a regra
// do vazio do protocolo dispara por ele.

const fs = require("node:fs");
const path = require("node:path");
const { dataLocal, listMarkdownFiles, parseMarkdownFile } = require("./metadata");
const { listTasks, readTask } = require("./tarefas");
const { alvoCobre, bloqueios } = require("./revisao-critica");
const { ler: lerLabs } = require("./labs");
const { createOpportunity, listOpportunities } = require("./oportunidades");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");
const RAIZ_TAREFAS = path.join("research", "tarefas");
const TERMINAIS = new Set(["concluida", "falhou", "cancelada"]);

// Limiares. Sao julgamento declarado, nao lei — mas ficam no codigo para que mudar a regua
// seja um ato visivel em vez de uma leitura generosa do relatorio.
const LIMIARES = {
  // Nenhuma morte pelo criterio depois de N falhas: os criterios nao estao mordendo.
  falhasSemNenhumaPorCriterio: 3,
  // Maioria das falhas sem chegar a testar: quem formula esta errando.
  fracaoMaFormulacao: 0.5,
  // Parecer bloqueante parado: o trabalho a jusante se acumula sobre algo contestado.
  bloqueiosAbertos: 3,
  // Lab aberto sem objeto: o diretor foi chamado e nao formulou, ou nunca foi chamado.
  labsSemObjeto: 5,
  // Horas paradas no mesmo estado sem transicao. Nao e "tarefa demorada": e tarefa que nao
  // ANDA, que e diferente e e o unico dos dois que a fila consegue ver.
  horasParadaViva: 72,
  // Quantas precisam estar paradas para o padrao deixar de ser azar e virar gargalo.
  tarefasParadas: 3,
  // Janela da espera RECENTE, em dias. `media_horas` e cumulativa vitalicia (OP-225) e nao
  // serve de gatilho: o denominador so cresce, entao ela amortece por construcao. A janela
  // conta so as passagens que FECHARAM nela, e por isso o denominador nao herda a historia.
  // 2d e escolha POS-HOC, e nao calibracao validada. Ela saiu de varrer 0,5/1/2/3/5/7/10d
  // contra os oito pontos de RES-T-047 secao 4 DEPOIS de ver a varredura, sobre os mesmos oito
  // pontos que a validam: W>=5d cobre 40 a 61 das 71 passagens e a serie recai na faixa da
  // cumulativa (amplitude 2,4x contra 3,7x); W=1d cai a n=1 num dos pontos, pequeno demais
  // para media; W=2d mantem n entre 14 e 22 e amplitude 4,4x. A propria entrega que a produziu
  // declara isso como sua limitacao principal (RES-T-072 secao 12 item 1).
  // T-106 tentou refazer a escolha FORA da amostra e NAO conseguiu: nos cinco instantes de
  // 12:00Z de 20 a 24/ago, W=0,5d tem mediana de n = 0 e W=1d mediana 6, ambos abaixo do piso
  // de 10 fechamentos por janela que o criterio de morte pre-registrado exigia, e a tarefa
  // falhou por FALTA DE DADO (medianas 3 e 6 numa grade de 6 em 6h com 21 instantes: o
  // veredito nao e do passo da grade). O valor 2 permanece por ausencia de razao medida para
  // troca-lo, e nao por ter passado em validacao fora da amostra.
  // Medido em T-072 (dentro da amostra) e em T-106 (tentativa fora da amostra, RES-T-106).
  janelaRecenteDias: 2,
  // Gatilho por RAZAO, e nao por hora absoluta: quantas vezes a espera recente supera a
  // cumulativa do mesmo estado. Razao e livre de escala, entao nao precisa ser reajustada
  // quando o repositorio envelhece — que e exatamente o defeito de um corte em horas.
  razaoEsperaRecente: 1.5,
  // Piso de amostra: media sobre menos de 5 fechamentos nao e taxa, e ruido de uma tarefa so.
  passagensRecentesMin: 5,
};

function eventosDe(root, id) {
  try { return readTask(root, id).events; } catch { return []; }
}

const HORA = 3_600_000;
const horas = (ms) => Math.round((ms / HORA) * 10) / 10;
const JANELA_RECENTE_MS = LIMIARES.janelaRecenteDias * 24 * HORA;

// Vazao. Ate aqui a retrospectiva media se o fluxo estava CORRETO — falha por criterio contra
// ma formulacao, lab orfao, parecer parado — e nada sobre se ele estava ANDANDO. Sem isto,
// "o fluxo esta otimizado?" so se respondia lendo codigo, e nao com dado deste repositorio.
//
// A cadeia de eventos ja tinha tudo: cada transicao carrega `at`, entao o tempo em cada
// estado e a diferenca entre transicoes consecutivas. Nao foi preciso instrumentar nada —
// so parar de jogar fora o que a cadeia ja registrava.
//
// Duas medidas distintas, e confundi-las e o erro classico:
//   ESPERA POR ESTADO   quanto tempo o trabalho passou parado em cada estado. Mede gargalo.
//   PARADA AGORA        ha quanto tempo a tarefa viva nao transiciona. Mede o que esta preso.
function medirVazao(root, tarefas, agora) {
  const porEstado = new Map();
  const paradas = [];
  const concluidas = [];

  for (const t of tarefas) {
    const ev = eventosDe(root, t.id);
    if (!ev.length) continue;
    for (let i = 0; i < ev.length - 1; i += 1) {
      const estado = i === 0 ? "criada" : ev[i].payload?.estado_destino;
      const dt = Date.parse(ev[i + 1].at) - Date.parse(ev[i].at);
      if (!estado || !Number.isFinite(dt) || dt < 0) continue;
      const acc = porEstado.get(estado) || { estado, total_ms: 0, passagens: 0, recente_ms: 0, recentes: 0 };
      acc.total_ms += dt; acc.passagens += 1;
      // Janela por instante de FECHAMENTO: a passagem entra na taxa recente quando terminou
      // de esperar, nao quando comecou. Intervalo aberto de tarefa viva fica de fora de
      // proposito — ele nunca fechou, e incluir acrescimo de intervalo ainda aberto e o
      // defeito que OP-225 mede na serie dhoras/dpassagens. Quem ve tarefa viva presa e o
      // achado 'fila-parada', sobre a populacao disjunta de `paradas` (OP-223).
      const fim = Date.parse(ev[i + 1].at);
      if (fim > agora - JANELA_RECENTE_MS && fim <= agora) { acc.recente_ms += dt; acc.recentes += 1; }
      porEstado.set(estado, acc);
    }
    const ultimo = Date.parse(ev.at(-1).at);
    if (TERMINAIS.has(t.status)) {
      const total = ultimo - Date.parse(ev[0].at);
      if (Number.isFinite(total) && total >= 0) concluidas.push({ id: t.id, horas: horas(total), eventos: ev.length });
    } else if (Number.isFinite(ultimo)) {
      // Estado atual conta o tempo aberto: uma tarefa parada ha 5 dias nao aparece na soma
      // por estado se a gente so contar transicoes fechadas, e ela e justamente a que importa.
      const aberto = Math.max(0, agora - ultimo);
      const acc = porEstado.get(t.status) || { estado: t.status, total_ms: 0, passagens: 0, recente_ms: 0, recentes: 0 };
      acc.total_ms += aberto; acc.passagens += 1;
      porEstado.set(t.status, acc);
      paradas.push({ id: t.id, estado: t.status, horas: horas(aberto), eventos: ev.length });
    }
  }

  paradas.sort((a, b) => b.horas - a.horas);
  const espera = [...porEstado.values()]
    .map((x) => ({
      estado: x.estado,
      horas: horas(x.total_ms),
      passagens: x.passagens,
      media_horas: horas(x.total_ms / x.passagens),
      // Espera media das passagens fechadas na janela. `null` quando nada fechou nela: e
      // ausencia de medida, e nao zero — zero diria "esperou 0h", que e outra afirmacao.
      media_recente_horas: x.recentes ? horas(x.recente_ms / x.recentes) : null,
      passagens_recentes: x.recentes,
    }))
    .sort((a, b) => b.horas - a.horas);

  return {
    espera_por_estado: espera,
    gargalo: espera[0] || null,
    paradas,
    parada_mais_antiga: paradas[0] || null,
    concluidas: {
      total: concluidas.length,
      mediana_horas: mediana(concluidas.map((c) => c.horas)),
      mediana_eventos: mediana(concluidas.map((c) => c.eventos)),
    },
  };
}

function mediana(valores) {
  if (!valores.length) return null;
  const v = [...valores].sort((a, b) => a - b), m = Math.floor(v.length / 2);
  return v.length % 2 ? v[m] : Math.round(((v[m - 1] + v[m]) / 2) * 10) / 10;
}

const DIA = 24 * HORA;

// Pulso da pesquisa (pulso-da-pesquisa.md). O periodo e "desde o pulso anterior", e o pulso
// anterior vive na propria projecao: a marca legivel por maquina no rodape da secao. Sem
// marca no anterior — primeiro pulso, ou retrospectiva pre-pulso — a regra do vazio nao tem
// como contar dois consecutivos, e nao dispara. Isso e deliberado: a regra exige DOIS zeros
// MEDIDOS, e zero nao-medido nao e zero.
function pulsoAnterior(hoje) {
  const dir = path.join(PROJECT_ROOT, "research", "projecoes");
  if (!fs.existsSync(dir)) return null;
  const datas = fs.readdirSync(dir)
    .map((n) => n.match(/^retrospectiva-(\d{4}-\d{2}-\d{2})\.md$/))
    .filter(Boolean).map((x) => x[1]).filter((d) => d < hoje).sort();
  if (!datas.length) return null;
  let hipoteses = null;
  try {
    const marca = fs.readFileSync(path.join(dir, `retrospectiva-${datas.at(-1)}.md`), "utf8")
      .match(/<!-- pulso hipoteses_testadas=(\d+)/);
    if (marca) hipoteses = Number(marca[1]);
  } catch { /* projecao ilegivel: validar.js reporta */ }
  return { data: datas.at(-1), hipoteses };
}

// A regra do vazio (`pulso-da-pesquisa.md` §3) tem consequencia AUTOMATICA na ordem de
// escolha do planejador, entao precisa ser legivel de FORA deste modulo. Mora aqui, e nao em
// `planejar.js`, porque quem sabe ler um pulso e quem os escreve: um segundo leitor do
// marcador divergiria deste na primeira mudanca de formato. Foi exatamente o que aconteceu
// em 2026-08-15 entre `historico.js` e a copia do parser dentro de `validar.js`.
function ultimosPulsos(limite = 2) {
  const dir = path.join(PROJECT_ROOT, "research", "projecoes");
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir)
    .map((n) => n.match(/^retrospectiva-(\d{4}-\d{2}-\d{2})\.md$/))
    .filter(Boolean).map((x) => x[1]).sort()
    .map((data) => {
      let hipoteses = null;
      try {
        const marca = fs.readFileSync(path.join(dir, `retrospectiva-${data}.md`), "utf8")
          .match(/<!-- pulso hipoteses_testadas=(\d+)/);
        if (marca) hipoteses = Number(marca[1]);
      } catch { /* projecao ilegivel: validar.js reporta */ }
      return { data, hipoteses };
    })
    .filter((p) => p.hipoteses !== null)
    .slice(-limite);
}

// Em vigor exige DOIS pulsos medidos e consecutivos com zero. Um pulso so nao basta, e
// ausencia de pulso tampouco: a regra inverte a ordem de escolha do planejador, e inverter
// por falta de dado seria a mesma falha que ela existe para acusar.
function regraDoVazio() {
  const pulsos = ultimosPulsos(2);
  const emVigor = pulsos.length === 2 && pulsos.every((p) => p.hipoteses === 0);
  return { emVigor, pulsos };
}

function medirPulso(root, tarefas, oportunidades, agora, hoje, bloqueados = new Set()) {
  const anterior = pulsoAnterior(hoje);
  // A data civil do projeto e -03:00 (metadata.js, FUSO_MINUTOS). Date.parse("YYYY-MM-DD")
  // sozinho daria meia-noite UTC e roubaria 3h da fronteira do periodo.
  const inicio = anterior ? Date.parse(`${anterior.data}T00:00:00-03:00`) : null;

  const noPeriodo = (t) => {
    if (inicio === null) return true; // primeiro pulso: o periodo e toda a historia, e a projecao declara
    const ev = eventosDe(root, t.id);
    const ultimo = ev.length ? Date.parse(ev.at(-1).at) : NaN;
    return Number.isFinite(ultimo) && ultimo >= inicio;
  };

  const terminais = tarefas.filter((t) => TERMINAIS.has(t.status) && noPeriodo(t));
  const porClasse = {};
  for (const t of terminais) {
    const k = t.classe || "sem_classe";
    porClasse[k] = (porClasse[k] || 0) + 1;
  }

  // Hipotese testada: tarefa de classe `pesquisa` terminal que respondeu a propria pergunta —
  // concluida, ou falhou PELO criterio de morte. Resultado negativo e resultado; `cancelada`
  // e ma formulacao nao respondem nada. E terminal com parecer bloqueante aberto NAO conta:
  // resposta em disputa nao e resposta — vira `contestada`, visivel mas fora do numero que a
  // regra do vazio le. A primeira medicao real ja mordeu isto: T-033 contou como testada no
  // mesmo relatorio que a listava entre os quatro bloqueios abertos.
  // OP-114: `classe` e cota operacional (schema de tarefa), nao tipo epistemologico. O
  // planejador antigo carimbou `pesquisa` inclusive nas tarefas vindas de OPs de defeito.
  // Sem reescrever projecoes e bundles historicos, a proveniencia explicita nas instrucoes
  // permite excluir esses consertos. Tarefa de pesquisa criada diretamente, sem OP, conserva
  // o comportamento historico; so uma origem conhecida e nao-cientifica a exclui.
  const tipoPorOp = new Map(oportunidades.map((o) => [o.id, o.tipo]));
  const origemDaTarefa = (t) => {
    try {
      const arquivo = path.join(path.resolve(root), t.id, "tarefa.md");
      const texto = fs.readFileSync(arquivo, "utf8");
      return texto.match(/Oportunidade de origem:[^\n]*\((OP-\d+)\)/)?.[1] || null;
    } catch { return null; }
  };
  const respondidas = terminais.filter((t) => {
    if (t.classe !== "pesquisa") return false;
    const origem = origemDaTarefa(t);
    if (origem && tipoPorOp.has(origem) && tipoPorOp.get(origem) !== "pesquisa") return false;
    if (t.status === "concluida") return true;
    if (t.status !== "falhou") return false;
    const ev = eventosDe(root, t.id).filter((e) => e.payload?.estado_destino === "falhou").at(-1);
    return ev?.payload?.por_criterio_de_morte === "sim";
  });
  // Cobertura por alvoCobre, nao por igualdade: parecer em lote (T-008..T-015) e formato
  // real deste repositorio, e Set.has nao enxerga faixa.
  const bloqueada = (t) => [...bloqueados].some((alvo) => alvoCobre(alvo, t.id));
  const hipoteses = respondidas.filter((t) => !bloqueada(t));
  const contestadas = respondidas.filter(bloqueada);

  // Movimento epistemologico: cada linha de propriedade.log.md e um lote registrado de
  // mudanca de fase ou estado. Conta-se o registro; intencao sem registro nao conta.
  const movimentos = [];
  let movimentosSemData = 0;
  try {
    const txt = fs.readFileSync(path.join(PROJECT_ROOT, "research", "migracao", "propriedade.log.md"), "utf8");
    for (const linha of txt.split("\n")) {
      const c = linha.split("|").map((x) => x.trim());
      if (c.length < 9 || !/^\d+$/.test(c[1])) continue; // linha completa: 2 bordas + 7 celulas
      // Data ilegivel ("undefined", defeito do escritor) nao se descarta em silencio: sem
      // data nao ha periodo, entao conta a parte, sempre — numero suspeito nunca vira
      // omissao (AGENTS.md 2.4). A primeira medicao publicou 3 onde o log tinha 9.
      if (!/^\d{4}-\d{2}-\d{2}$/.test(c[2])) { movimentosSemData += 1; continue; }
      if (anterior && c[2] < anterior.data) continue; // datas civis comparam como texto
      movimentos.push({ data: c[2], tipo: c[5] });
    }
  } catch { /* sem manifesto de propriedade: nada a contar */ }

  // Atividade de lab: a ultima entrada datada do lab.log.md. Arquivo mexido sem entrada de
  // historico nao conta — mudanca sem historico ja e defeito por outro protocolo.
  const labs = lerLabs();
  const ativos = labs.filter((l) => {
    try {
      const txt = fs.readFileSync(path.join(PROJECT_ROOT, l.arquivo.replace(/lab\.md$/, "lab.log.md")), "utf8");
      const datas = [...txt.matchAll(/^\|\s*\d+\s*\|\s*(\d{4}-\d{2}-\d{2})\s*\|/gm)].map((x) => x[1]);
      return datas.length > 0 && (!anterior || datas.at(-1) >= anterior.data);
    } catch { return false; }
  });

  const pesquisaOPs = oportunidades.filter((o) => o.tipo === "pesquisa");
  const abertas = pesquisaOPs.filter((o) => o.estado === "aberta");
  const idades = abertas
    .map((o) => (o.criado_em ? Math.round((agora - Date.parse(o.criado_em)) / DIA) : null))
    .filter((x) => Number.isFinite(x));

  return {
    periodo: { inicio: anterior ? anterior.data : null, fim: hoje },
    hipoteses_testadas: hipoteses.map((t) => ({ id: t.id, status: t.status })),
    contestadas: contestadas.map((t) => ({ id: t.id, status: t.status })),
    terminais_por_classe: Object.entries(porClasse).sort((a, b) => b[1] - a[1]).map(([classe, n]) => ({ classe, n })),
    movimentos_epistemologicos: movimentos.length,
    movimentos_sem_data: movimentosSemData,
    labs_ativos: { n: ativos.length, total: labs.length, ids: ativos.map((l) => l.id) },
    oportunidades_pesquisa: {
      abertas: abertas.length,
      aceitas: pesquisaOPs.filter((o) => o.estado === "aceita" || o.estado === "em_tarefa").length,
      idade_mediana_dias: mediana(idades),
    },
    hipoteses_pulso_anterior: anterior ? anterior.hipoteses : null,
  };
}

function medir(options = {}) {
  const root = options.root || RAIZ_TAREFAS;
  const agora = options.agora ? Date.parse(options.agora) : Date.now();
  const tarefas = listTasks(root);
  const porEstado = {};
  for (const t of tarefas) porEstado[t.status] = (porEstado[t.status] || 0) + 1;

  const falhas = [];
  for (const t of tarefas.filter((x) => x.status === "falhou")) {
    const ev = eventosDe(root, t.id).filter((e) => e.payload?.estado_destino === "falhou").at(-1);
    falhas.push({
      id: t.id,
      lab: t.lab || null,
      porCriterio: ev?.payload?.por_criterio_de_morte === "sim",
      oportunidade: ev?.payload?.oportunidade || null,
      motivo: ev?.payload?.motivo || "",
    });
  }
  const porCriterio = falhas.filter((f) => f.porCriterio);
  const maFormulacao = falhas.filter((f) => !f.porCriterio);

  const labs = lerLabs();
  const semObjeto = labs.filter((l) => {
    try { return /Objeto nao declarado/.test(fs.readFileSync(path.join(PROJECT_ROOT, l.arquivo), "utf8")); }
    catch { return false; }
  });

  // Falha absorvida: o lab registrou a tecnica descartada nomeando a tarefa. Falha que nao
  // foi absorvida e conhecimento que o sistema pagou para obter e nao guardou.
  const naoAbsorvidas = falhas.filter((f) => {
    if (!f.lab) return false;
    const lab = labs.find((l) => l.id === f.lab);
    if (!lab) return true;
    try { return !fs.readFileSync(path.join(PROJECT_ROOT, lab.arquivo), "utf8").includes(f.id); }
    catch { return true; }
  });

  const oportunidades = [];
  const dirOP = path.join(PROJECT_ROOT, "research", "oportunidades");
  if (fs.existsSync(dirOP)) {
    for (const a of listMarkdownFiles(dirOP)) {
      if (a.endsWith(".log.md")) continue;
      try {
        const m = parseMarkdownFile(a).metadata || {};
        if (m.tipo_documento === "investigacao.oportunidade") oportunidades.push({ id: String(m.id), estado: String(m.estado), tipo: String(m.tipo || ""), classe: m.classe_defeito ? String(m.classe_defeito) : null, destino: m.destino ? String(m.destino) : "tarefa", criado_em: m.criado_em ? String(m.criado_em) : null, origem: m.origem ? String(m.origem) : "" });
      } catch { /* ignorado: validar.js ja reporta arquivo ilegivel */ }
    }
  }

  const hoje = dataLocal();
  const bloqueiosLista = [...bloqueios(PROJECT_ROOT)].map(([alvo, lista]) => ({ alvo, pareceres: lista.length }));
  return {
    data: hoje,
    pulso: medirPulso(root, tarefas, oportunidades, agora, hoje, new Set(bloqueiosLista.map((b) => b.alvo))),
    tarefas: { total: tarefas.length, porEstado },
    falhas: {
      total: falhas.length,
      por_criterio: porCriterio.length,
      ma_formulacao: maFormulacao.length,
      nao_absorvidas_pelo_lab: naoAbsorvidas.map((f) => ({ id: f.id, lab: f.lab })),
    },
    // Transicao que era valida quando aconteceu e nao existe mais no `NEXT`. Nao e defeito
    // da tarefa: e a regua tendo mudado depois. Vale medir porque acumular muitas significa
    // que a maquina de estados esta girando mais rapido que o trabalho.
    vazao: medirVazao(root, tarefas, agora),
    nao_aplicado: medirNaoAplicado(oportunidades, root, tarefas, agora),
    transicoes_historicas: tarefas.reduce((n, t) => n + (t.transicoes_historicas || []).length, 0),
    bloqueios: bloqueiosLista,
    labs: { total: labs.length, abertos: labs.filter((l) => l.estado_lab === "aberta" || l.estado_lab === "em_curso").length, sem_objeto: semObjeto.length },
    oportunidades: {
      total: oportunidades.length,
      abertas: oportunidades.filter((o) => o.estado === "aberta").length,
      para_lab: oportunidades.filter((o) => o.destino === "lab" && o.estado !== "encerrada").length,
      // Agregacao por CLASSE, e `nao_classificada` aparece explicito em vez de sumir. Fingir
      // cobertura total sobre defeito encerrado antes do campo existir seria atribuir causa que
      // ninguem observou.
      por_classe: (() => {
        const vivos = oportunidades.filter((o) => o.tipo === "defeito" && !["encerrada", "recusada"].includes(o.estado));
        const m = {};
        for (const o of vivos) { const k = o.classe || "nao_classificada"; m[k] = (m[k] || 0) + 1; }
        return Object.entries(m).sort((a, b) => b[1] - a[1]).map(([classe, n]) => ({ classe, n }));
      })(),
    },
  };
}

// Achado e o que vira acao. Cada um nomeia o limiar que cruzou e QUEM conserta — retrospectiva
// que aponta problema sem dono produz relatorio, nao melhoria.
function achados(m) {
  const saida = [];
  const f = m.falhas;
  if (f.total >= LIMIARES.falhasSemNenhumaPorCriterio && f.por_criterio === 0) {
    saida.push({
      chave: "criterio-decorativo", tipo: "defeito", severidade: "alta", dono: "planejador e diretor",
      texto: `${f.total} tarefas falharam e NENHUMA morreu pelo proprio criterio. O criterio de morte esta decorativo: se ele nunca dispara, nao esta medindo nada. Quem formula tarefa precisa escrever criterio que possa de fato ser atingido.`,
    });
  }
  if (f.total && f.ma_formulacao / f.total >= LIMIARES.fracaoMaFormulacao) {
    saida.push({
      chave: "ma-formulacao", tipo: "defeito", severidade: "alta", dono: "quem formula a tarefa",
      texto: `${f.ma_formulacao} de ${f.total} falhas nao chegaram a testar o que prometiam. Isso e defeito de formulacao, nao de execucao, e cada uma consumiu um ciclo de montagem, execucao e revisao antes de aparecer.`,
    });
  }
  if (f.nao_absorvidas_pelo_lab.length) {
    saida.push({
      chave: "falha-nao-absorvida", tipo: "defeito", severidade: "media", dono: "diretor do lab",
      texto: `${f.nao_absorvidas_pelo_lab.length} falha(s) nao foram absorvidas pelo lab: ${f.nao_absorvidas_pelo_lab.map((x) => `${x.id}->${x.lab}`).join(", ")}. Enquanto a tecnica nao entrar em 'Tecnicas descartadas', o proximo diretor pode repetir a tentativa — o sistema pagou pela informacao e nao guardou.`,
    });
  }
  if (m.bloqueios.length >= LIMIARES.bloqueiosAbertos) {
    saida.push({
      chave: "bloqueios-abertos", tipo: "defeito", severidade: "alta", dono: "quem consegue produzir o artefato",
      texto: `${m.bloqueios.length} entidade(s) com parecer bloqueante aberto: ${m.bloqueios.map((b) => b.alvo).join(", ")}. Trabalho a jusante segue se apoiando no que esta contestado.`,
    });
  }
  if (m.labs.sem_objeto >= LIMIARES.labsSemObjeto) {
    saida.push({
      chave: "labs-sem-objeto", tipo: "registro", severidade: "media", dono: "diretor",
      texto: `${m.labs.sem_objeto} de ${m.labs.total} labs sem objeto declarado. Lab sem objeto nao admite tarefa com escopo conferivel, e o diretor e quem formula na primeira passagem.`,
    });
  }
  // Gargalo nao e "tarefa demorada": e trabalho parado no MESMO estado, que a fila enxerga e
  // ninguem move. A distincao importa porque tarefa longa pode ser tarefa difícil, e tarefa
  // parada e sempre defeito de fluxo — de formulacao, de autoridade ou de falta de ator.
  //
  // Ate T-073 estas eram UMA condicao so: `vazao.gargalo` era lido dentro do `if` de
  // `presas`, e o unico texto que o citava era o de 'fila-parada'. As duas grandezas, porem,
  // olham populacoes DISJUNTAS (OP-223): `paradas` ve so tarefa viva, no estado ATUAL, com o
  // tempo aberto desde o ultimo evento; `espera_por_estado` ve TODA tarefa, em intervalos
  // fechados. Encadea-las fazia a segunda depender do portao da primeira, e o portao
  // `horasParadaViva` (72h) nunca foi cruzado de 12 a 19/ago (OP-224): o gargalo ficava
  // INERTE, nao apenas silencioso. Agora sao dois achados com gatilhos proprios.
  const presas = (m.vazao?.paradas || []).filter((p) => p.horas >= LIMIARES.horasParadaViva);
  if (presas.length >= LIMIARES.tarefasParadas) {
    saida.push({
      chave: "fila-parada", tipo: "defeito", severidade: "alta", dono: "quem cria a tarefa: planejador ou diretor",
      texto: `${presas.length} tarefa(s) viva(s) paradas ha mais de ${LIMIARES.horasParadaViva}h no mesmo estado: ${presas.slice(0, 6).map((p) => `${p.id} em '${p.estado}' ha ${p.horas}h`).join(", ")}. Tarefa parada nao e tarefa dificil: e fila que nao anda, e a causa esta em quem formulou ou em falta de ator com autoridade.`,
    });
  }
  // Gargalo por estado, com gatilho proprio. O gatilho e a EXISTENCIA da medida, e nao um
  // limiar numerico: qual grandeza pesar (soma vitalicia x espera media) e onde cortar e o
  // objeto declarado de T-072, e escolher aqui seria decidir por ela. Por isso severidade
  // `baixa`, que fica FORA de EMITEM ({alta, media}): este achado NOMEIA o estado na
  // projecao e nao abre oportunidade. Os dois numeros vao juntos e rotulados porque medem
  // coisas diferentes — `horas` e soma vitalicia absoluta sobre todas as passagens, e
  // `media_horas` e essa soma dividida pelas passagens, cumulativa e amortecida por
  // construcao, e nao taxa recente (OP-225).
  const g = m.vazao?.gargalo;
  if (g && g.passagens > 0) {
    saida.push({
      chave: "gargalo-por-estado", tipo: "registro", severidade: "baixa", dono: "quem cria a tarefa: planejador ou diretor",
      texto: `O estado que mais acumula espera e '${g.estado}': ${g.horas}h somadas em ${g.passagens} passagens, media cumulativa de ${g.media_horas}h por passagem. A soma e vitalicia e cobre toda tarefa que ja passou pelo estado, viva ou terminal, e nao so as que estao paradas agora; a media e amortecida por construcao e nao e taxa recente. Este achado e registro, nao veredito: o limiar que decidiria se '${g.estado}' e defeito ainda nao existe.`,
    });
  }
  // Gargalo com LIMIAR proprio — o que T-073 deixou explicitamente em aberto. O registro
  // acima nomeia o estado; este decide se ele e defeito, e a decisao nao pode ser tomada
  // sobre `horas` nem sobre `media_horas`:
  //   `horas`        e soma vitalicia monotona (`:95` e `:107` nunca decrementam). Qualquer
  //                  corte nela dispara em toda rodada a partir do dia em que for cruzado.
  //   `media_horas`  e essa soma dividida pelas passagens, cumulativa e amortecida (OP-225).
  //                  Medida nos oito pontos de RES-T-047 secao 4, ela vale 5,7 / 16 / 19,1 /
  //                  19,7 / 18,7 / 20,9 / 19,9 / 19,1: de 14/ago em diante a faixa e
  //                  18,7-20,9, amplitude 1,12x, enquanto a espera por passagem nova variava
  //                  de 2,0 a 34,4 no mesmo periodo. Um corte em ~18h ali dispara em 6 dos 8
  //                  e detecta apenas o degrau unico de 12/ago — passa no criterio e nao mede
  //                  nada. OP-225 previu esse desfecho por escrito, e T-072 o reproduziu.
  // A grandeza deste gatilho e `media_recente_horas`: media das passagens que FECHARAM na
  // janela, contra a cumulativa do mesmo estado. Medida nos mesmos oito pontos, com W=2d ela
  // vale 9,6 / 10,1 / 41,8 / 32 / 26,9 / 27,4 / 20,7 / 14,8 — amplitude 4,4x, e a razao
  // dispara em 3 dos 8 (12, 14 e 15/ago). Controle shuffle com 30 seeds, embaralhando qual
  // dt pertence a cada instante de fechamento: <k> = 1,13 +/- 0,34, max 2. O 3 real fica
  // acima das 30 realizacoes embaralhadas, entao o padrao e dependencia temporal e nao
  // estrutura da marginal.
  const gr = m.vazao?.gargalo;
  if (gr && gr.passagens_recentes >= LIMIARES.passagensRecentesMin
        && gr.media_recente_horas != null && gr.media_horas > 0
        && gr.media_recente_horas / gr.media_horas >= LIMIARES.razaoEsperaRecente) {
    const r = Math.round((gr.media_recente_horas / gr.media_horas) * 100) / 100;
    saida.push({
      chave: "gargalo-espera-recente", tipo: "defeito", severidade: "media", dono: "quem cria a tarefa: planejador ou diretor",
      texto: `A espera recente em '${gr.estado}' esta ${r}x acima da propria media historica: ${gr.media_recente_horas}h por passagem fechada nos ultimos ${LIMIARES.janelaRecenteDias} dia(s) (${gr.passagens_recentes} fechamentos) contra ${gr.media_horas}h de media cumulativa em ${gr.passagens} passagens. As duas grandezas correm sobre o MESMO estado, entao a razao nao depende de escala nem da idade do repositorio; o que ela mede e que quem passou por '${gr.estado}' nesta janela esperou mais do que quem passou por ele na historia inteira. A soma \`horas\` nao serve de gatilho porque so cresce, e a media cumulativa nao serve porque amortece (OP-225): esta e a unica das tres que pode cair.`,
    });
  }
  if (m.oportunidades.para_lab) {
    saida.push({
      chave: "op-para-lab", tipo: "registro", severidade: "baixa", dono: "curador",
      texto: `${m.oportunidades.para_lab} oportunidade(s) marcada(s) para virar lab e ainda sem lab.`,
    });
  }
  // Regra do vazio (pulso-da-pesquisa.md §3): dois pulsos consecutivos MEDIDOS com zero
  // hipotese testada tem consequencia automatica na ordem do planejador, e o achado e o que
  // a declara em vigor. Um zero so, ou zero contra anterior nao-medido, nao dispara.
  const p = m.pulso;
  if (p && p.hipoteses_testadas.length === 0 && p.hipoteses_pulso_anterior === 0) {
    saida.push({
      chave: "regra-do-vazio", tipo: "defeito", severidade: "alta", dono: "planejador",
      texto: `Dois pulsos consecutivos com ZERO hipotese testada (ate ${p.periodo.fim}). A regra do vazio esta EM VIGOR: oportunidade de pesquisa com artefato pronto passa a frente de defeito de rastreabilidade na ordem de escolha, ate um pulso registrar ao menos uma hipotese testada (planejador.md secao 4). O rito esta andando e a ciencia nao.`,
    });
  }
  if (p && p.hipoteses_testadas.length === 0 && p.oportunidades_pesquisa.abertas === 0) {
    saida.push({
      chave: "funil-de-pesquisa-seco", tipo: "defeito", severidade: "alta", dono: "curador e diretor",
      texto: `Zero hipoteses testadas no periodo E zero oportunidades de pesquisa abertas na fila. Nao ha o que o planejador aceite para reverter o quadro: o funil de ideias secou, que o protocolo pulso-da-pesquisa.md secao 3 registra como o achado pior que o vazio simples.`,
    });
  }
  return saida;
}

// A retrospectiva media e escrevia prosa numa projecao — e projecao nao e fila. O achado
// ficava correto e parado: ninguem o consumia, porque o unico caminho que vira trabalho e a
// fila de oportunidades. Em 12/ago a fila estava com ZERO abertas enquanto a retrospectiva
// apontava tres pareceres bloqueantes e 17 labs sem objeto.
//
// `--emitir` fecha esse laco. A execucao deixa de ser a unica fonte de oportunidade, que era
// a fragilidade estrutural: com a execucao parada, o sistema nao gerava mais trabalho.
//
// Dedup por CHAVE, nao por titulo: o titulo carrega numeros que mudam a cada rodada, e
// deduplicar por ele criaria uma OP nova toda vez que o contador mexesse.
const MARCA = "retrospectiva:";
const EMITEM = new Set(["alta", "media"]);

function emitir(achadosLista, data) {
  const vivas = listOpportunities().filter(({ metadata }) => metadata.estado !== "encerrada" && metadata.estado !== "recusada");
  const jaAberta = new Set(vivas.map(({ metadata }) => {
    const m = String(metadata.origem || "").match(/retrospectiva:([a-z-]+)/);
    return m ? m[1] : null;
  }).filter(Boolean));

  const criadas = [], ignoradas = [];
  for (const achado of achadosLista) {
    if (!EMITEM.has(achado.severidade)) { ignoradas.push({ chave: achado.chave, motivo: `severidade ${achado.severidade}` }); continue; }
    if (jaAberta.has(achado.chave)) { ignoradas.push({ chave: achado.chave, motivo: "ja ha oportunidade viva com esta chave" }); continue; }
    const titulo = achado.texto.split(".")[0].trim().slice(0, 110);
    const r = createOpportunity({
      titulo, tipo: achado.tipo || "defeito", data,
      origem: `${MARCA}${achado.chave} (${data})`,
      secoes: {
        oportunidade: achado.texto,
        porque: `Limiar cruzado na retrospectiva de ${data}. Dono nomeado pela medicao: ${achado.dono}.`,
        custo: "Nao estimado pela retrospectiva: ela mede, nao dimensiona. Quem triar estima.",
        duplicata: `Deduplicado por chave \`${achado.chave}\` contra oportunidades nao encerradas. Nenhuma viva com esta chave no momento da emissao.`,
      },
      motivoHistorico: `limiar '${achado.chave}' cruzado na retrospectiva de ${data}: o achado precisava virar fila, e projecao nao e fila`,
    });
    criadas.push({ chave: achado.chave, id: r.id });
  }
  return { criadas, ignoradas };
}

// `## Nao aplicado`, exigido por `melhoria-continua.md` §4 e ausente desde que esta
// ferramenta existe.
//
// O protocolo nomeia este item, textualmente, como "o sintoma mais grave: o loop de melhoria
// nao fecha" — e era o unico dos cinco que a retrospectiva nao sabia medir. Ou seja: a falha
// principal dela era invisivel para ela mesma. Medido em 2026-08-25 sobre 404 oportunidades:
// duas nasceram de retrospectiva (`OP-018`, `OP-019`), as duas seguem `em_tarefa` treze dias
// depois, e a tarefa de `OP-018` (`T-032`) FALHOU — a fila aponta para o passado e ninguem e
// dono. Nenhuma projecao dizia isso.
//
// O que ela NAO mede, e e limite declarado: so alcanca item que virou oportunidade com a
// marca `retrospectiva:`. Achado que a retrospectiva emitiu antes de a marca existir, ou que
// alguem transcreveu a mao para outra fila, nao aparece aqui. Ausencia nesta secao significa
// "nada marcado esta parado", nunca "tudo foi aplicado".
function medirNaoAplicado(oportunidades, root, tarefas, agora) {
  const TERMINAIS_OP = new Set(["encerrada", "recusada"]);
  const TERMINAIS_T = new Set(["concluida", "cancelada", "falhou"]);
  const nascidas = oportunidades.filter((o) => String(o.origem || "").startsWith(MARCA));
  const paradas = nascidas.filter((o) => !TERMINAIS_OP.has(o.estado));
  if (!paradas.length) return { total_marcadas: nascidas.length, itens: [] };

  // O vinculo oportunidade -> tarefa nao existe em campo: a tarefa cita a OP no corpo. Le uma
  // vez so, e so quando ha item `em_tarefa` para resolver — varrer 100+ tarefas para nada
  // seria custo que a secao nao paga.
  const porOP = new Map();
  if (paradas.some((o) => o.estado === "em_tarefa")) {
    for (const t of tarefas) {
      let corpo = "";
      // `resolve` e nao `join`: em teste o root e um diretorio temporario ABSOLUTO, e
      // `join(PROJECT_ROOT, "/tmp/x")` concatena em vez de respeitar. `resolve` devolve o
      // absoluto quando ele ja e absoluto, e resolve contra a raiz quando e relativo.
      try { corpo = fs.readFileSync(path.resolve(PROJECT_ROOT, root, t.id, "tarefa.md"), "utf8"); } catch { continue; }
      for (const o of paradas) if (corpo.includes(o.id)) porOP.set(o.id, { tarefa: t.id, status: t.status });
    }
  }

  const itens = paradas.map((o) => {
    const marcado = String(o.origem).slice(MARCA.length);
    const corte = marcado.lastIndexOf(" (");
    const chave = corte > 0 ? marcado.slice(0, corte) : marcado;
    const nascida = corte > 0 ? marcado.slice(corte + 2).replace(")", "") : (o.criado_em || "");
    const t = porOP.get(o.id) || null;
    let situacao = "aguarda triagem do planejador";
    if (o.estado === "em_tarefa" && t && TERMINAIS_T.has(t.status)) {
      situacao = `**${t.tarefa} ja e \`${t.status}\` e a oportunidade nao fechou** — a fila aponta para o passado`;
    } else if (o.estado === "em_tarefa" && t) {
      situacao = `${t.tarefa} viva em \`${t.status}\``;
    } else if (o.estado === "em_tarefa") {
      situacao = "declara `em_tarefa` e nenhuma tarefa a cita";
    }
    return { id: o.id, chave, nascida, idade_dias: nascida ? Math.round((agora - Date.parse(nascida)) / DIA) : null, estado: o.estado, situacao };
  });
  itens.sort((x, y) => (y.idade_dias ?? -1) - (x.idade_dias ?? -1));
  return { total_marcadas: nascidas.length, itens };
}

function renderizar(m, a) {
  const l = [
    "---",
    `id: RETRO-${m.data}`,
    "tipo_documento: avaliacao.retrospectiva",
    "estado_documental: final",
    "autoria: Guilherme Farias Lima",
    `criado_em: ${m.data}`,
    `atualizado_em: ${m.data}`,
    "---",
    "",
    `# Retrospectiva do fluxo — ${m.data}`,
    "",
    "> GERADO por `research/ferramentas/retrospectiva.js`. Mede o fluxo e, na seção",
    "> `## Pulso da pesquisa`, o fim que o fluxo serve.",
    "",
    "## Pulso da pesquisa",
    "",
    "> Par da retrospectiva (`research/governanca/protocolos/pulso-da-pesquisa.md`): mede a",
    "> **pesquisa**, não o fluxo. Resultado negativo conta como progresso; o que se acusa aqui",
    "> é hipótese **não testada**, nunca hipótese que caiu.",
    "",
    `- período: ${m.pulso.periodo.inicio ? `de **${m.pulso.periodo.inicio}** (pulso anterior)` : "**toda a história** (primeiro pulso)"} até **${m.pulso.periodo.fim}**`,
    `- **hipóteses testadas: ${m.pulso.hipoteses_testadas.length}**${m.pulso.hipoteses_testadas.length ? ` — ${m.pulso.hipoteses_testadas.map((h) => `${h.id} (\`${h.status}\`)`).join(", ")}` : ""} — fonte: eventos das tarefas de classe \`pesquisa\` terminais que responderam à própria pergunta (\`falhou\` só conta pelo critério de morte; parecer bloqueante aberto não conta)`,
    ...(m.pulso.contestadas.length
      ? [`- contestadas, fora da conta: ${m.pulso.contestadas.map((h) => `${h.id} (\`${h.status}\`, bloqueante aberto)`).join(", ")} — resposta em disputa não é resposta`]
      : []),
    `- tarefas terminais no período, por classe: ${m.pulso.terminais_por_classe.map((c) => `\`${c.classe}\` ${c.n}`).join(", ") || "_nenhuma_"} — fonte: campo \`classe\` de \`tarefa.md\``,
    `- movimentos de fase/estado epistemológico: **${m.pulso.movimentos_epistemologicos}** lote(s) no período${m.pulso.movimentos_sem_data ? ` + **${m.pulso.movimentos_sem_data}** com data ilegível no log, contados à parte por não terem período` : ""} — fonte: \`research/migracao/propriedade.log.md\``,
    `- labs com atividade registrada: **${m.pulso.labs_ativos.n}** de ${m.pulso.labs_ativos.total}${m.pulso.labs_ativos.n ? ` — ${m.pulso.labs_ativos.ids.join(", ")}` : ""} — fonte: última entrada datada de cada \`lab.log.md\``,
    `- oportunidades de pesquisa: abertas **${m.pulso.oportunidades_pesquisa.abertas}**${m.pulso.oportunidades_pesquisa.idade_mediana_dias != null ? ` (idade mediana ${m.pulso.oportunidades_pesquisa.idade_mediana_dias} dia(s))` : ""}, aceitas/em tarefa ${m.pulso.oportunidades_pesquisa.aceitas} — fonte: front matter em \`research/oportunidades/\``,
    "",
    `<!-- pulso hipoteses_testadas=${m.pulso.hipoteses_testadas.length} periodo=${m.pulso.periodo.inicio || "inicio"}..${m.pulso.periodo.fim} -->`,
    "",
    "## Tarefas",
    "",
    `- total: **${m.tarefas.total}**`,
    ...Object.entries(m.tarefas.porEstado).sort().map(([k, v]) => `- \`${k}\`: ${v}`),
    "",
    "## Falhas — e a distinção que importa",
    "",
    `| | |`, `|---|--:|`,
    `| falhas totais | ${m.falhas.total} |`,
    `| **morreram pelo próprio critério** (resultado) | **${m.falhas.por_criterio}** |`,
    `| morreram sem chegar a testar (formulação) | ${m.falhas.ma_formulacao} |`,
    `| não absorvidas pelo lab | ${m.falhas.nao_absorvidas_pelo_lab.length} |`,
    "",
    "## Labs e fila",
    "",
    `- labs: ${m.labs.total}, abertos ${m.labs.abertos}, sem objeto **${m.labs.sem_objeto}**`,
    `- oportunidades: ${m.oportunidades.total}, abertas ${m.oportunidades.abertas}, marcadas para lab ${m.oportunidades.para_lab}`,
    `- pareceres bloqueantes: **${m.bloqueios.length}**`,
    `- transições históricas (válidas quando ocorreram, fora do \`NEXT\` atual): ${m.transicoes_historicas}`,
    "",
    ...(m.oportunidades.por_classe && m.oportunidades.por_classe.length
      ? ["## Defeitos vivos, por classe",
         "",
         "> Agrega **causa**, não contagem. Nasceu de uma revisão adversarial que mediu os achados",
         "> de uma sessão e mostrou que não eram N problemas — eram poucas formas repetidas.",
         "> Defeito encerrado antes de o campo existir aparece como `nao_classificada`, e não como",
         "> coberto: classificá-lo hoje seria atribuir causa que ninguém observou.",
         "",
         "| classe | vivos |",
         "|---|--:|",
         ...m.oportunidades.por_classe.map((c) => `| \`${c.classe}\` | ${c.n} |`),
         ""]
      : []),
    "## Vazão — o fluxo está andando?",
    "",
    "> Reconstruída da cadeia de eventos: cada transição carrega `at`, então o tempo em cada",
    "> estado é a diferença entre transições consecutivas. Espera acumulada mede **gargalo**;",
    "> parada agora mede **o que está preso**. São perguntas diferentes.",
    "",
    `- concluídas: **${m.vazao.concluidas.total}**, mediana de **${m.vazao.concluidas.mediana_horas ?? "—"}h** e **${m.vazao.concluidas.mediana_eventos ?? "—"}** transições da criação ao fim`,
    `- gargalo: **\`${m.vazao.gargalo?.estado ?? "—"}\`** com ${m.vazao.gargalo?.horas ?? 0}h somadas em ${m.vazao.gargalo?.passagens ?? 0} passagens`,
    `- viva parada há mais tempo: ${m.vazao.parada_mais_antiga ? `**${m.vazao.parada_mais_antiga.id}** em \`${m.vazao.parada_mais_antiga.estado}\` há ${m.vazao.parada_mais_antiga.horas}h` : "_nenhuma_"}`,
    "",
    "> `média` é cumulativa e vitalícia — soma dividida por todas as passagens, amortecida por",
    "> construção (OP-225). `recente` é a média das passagens que **fecharam** na janela de",
    `> ${LIMIARES.janelaRecenteDias} dia(s), e é a única das duas que pode cair. \`—\` é nada fechou na janela, não zero.`,
    "",
    `| estado | espera acumulada | passagens | média | recente (${LIMIARES.janelaRecenteDias}d) | fechamentos |`,
    "|---|--:|--:|--:|--:|--:|",
    ...m.vazao.espera_por_estado.map((e) => `| \`${e.estado}\` | ${e.horas}h | ${e.passagens} | ${e.media_horas}h | ${e.media_recente_horas == null ? "—" : `${e.media_recente_horas}h`} | ${e.passagens_recentes} |`),
    "",
    "## Não aplicado",
    "",
    "> Exigido por `melhoria-continua.md` §4, que chama este item de **\"o sintoma mais grave:",
    "> o loop de melhoria não fecha\"**. Era o único dos cinco que esta ferramenta não media —",
    "> a falha principal dela era invisível para ela mesma.",
    "",
    "> Mede: oportunidade nascida de retrospectiva anterior (`origem: retrospectiva:<chave>`)",
    "> que ainda não chegou a `encerrada` nem `recusada`. **Limite declarado:** só alcança o que",
    "> carrega essa marca. Seção vazia significa *nada marcado está parado*, nunca *tudo foi",
    "> aplicado*.",
    "",
    ...(m.nao_aplicado.itens.length
      ? [`- **${m.nao_aplicado.itens.length}** de ${m.nao_aplicado.total_marcadas} oportunidade(s) nascida(s) de retrospectiva seguem sem fechar`,
         "",
         "| OP | chave do achado | nascida em | idade | estado | situação |",
         "|---|---|---|--:|---|---|",
         ...m.nao_aplicado.itens.map((i) => `| ${i.id} | \`${i.chave}\` | ${i.nascida || "—"} | ${i.idade_dias == null ? "—" : `${i.idade_dias}d`} | \`${i.estado}\` | ${i.situacao} |`),
         ""]
      : [`Nenhuma das ${m.nao_aplicado.total_marcadas} oportunidade(s) marcada(s) como nascida de retrospectiva está parada.`,
         ""]),
    "## Achados",
    "",
  ];
  if (!a.length) l.push("Nenhum limiar cruzado nesta rodada. Isso não é atestado de saúde: os limiares cobrem o que se sabia medir.", "");
  for (const x of a) l.push(`### ${x.severidade} — dono: ${x.dono}`, "", x.texto, "");
  return l.join("\n");
}

function main(argv) {
  const o = {};
  for (let i = 0; i < argv.length; i += 1) {
    if (!argv[i].startsWith("--")) continue;
    o[argv[i].slice(2)] = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[(i += 1)] : "true";
  }
  const m = medir({ root: o.root });
  const a = achados(m);
  if (o.json === "true") { process.stdout.write(`${JSON.stringify({ ...m, achados: a }, null, 2)}\n`); return 0; }
  const destino = path.join(PROJECT_ROOT, "research", "projecoes", `retrospectiva-${m.data}.md`);
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  fs.writeFileSync(destino, renderizar(m, a), "utf8");
  console.log(`gerado: ${path.relative(PROJECT_ROOT, destino).split(path.sep).join("/")}`);
  a.forEach((x) => console.log(`[${x.severidade}] ${x.dono}: ${x.texto.split(".")[0]}.`));
  console.log(`${a.length} achado(s)`);
  if (o.emitir === "true") {
    const r = emitir(a, m.data);
    r.criadas.forEach((c) => console.log(`emitida ${c.id} para '${c.chave}'`));
    r.ignoradas.forEach((c) => console.log(`nao emitida '${c.chave}': ${c.motivo}`));
    console.log(`${r.criadas.length} oportunidade(s) emitida(s). Rode 'oportunidades.js fila' para regenerar a projecao.`);
  }
  return 0;
}

if (require.main === module) {
  try { process.exitCode = main(process.argv.slice(2)); }
  catch (e) { console.error(`[RETROSPECTIVA] ${e.message}`); process.exitCode = 1; }
}

module.exports = { LIMIARES, achados, emitir, medir, medirNaoAplicado, medirPulso, medirVazao, regraDoVazio, renderizar, ultimosPulsos };

## research/governanca/papeis/agente-cientifico.md

---
id: research.papel.agente-cientifico.v1
tipo_documento: governanca.papel
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-26
---

# Papel: agente-cientifico

Executa **uma** tarefa, dentro de `research/tarefas/T-NNN/`, e **monta o próprio bundle
antes** — a montagem é a etapa 0 deste papel, não um papel à parte. Depois que o bundle é
congelado, todo o contexto vem dele: não pesquisa mais o repositório, não abre caminhos
externos, não usa rede e escreve apenas na `outbox/` autorizada. Se faltar informação
**depois do congelamento**, devolve ou bloqueia a tarefa — não alarga o bundle por
iniciativa própria.

Este arquivo é tudo que você precisa para montar e executar. Não procure norma fora dele.

> **Etapa 0 era o papel `montador-contexto`, aposentado em 2026-08-25.** O que mudou é quem
> executa a montagem; o que ela exige está inteiro abaixo. O arquivo antigo fica em
> [[research/governanca/papeis/aposentados/montador-contexto.md]] como registro. A decisão e
> o que a substitui estão em [[research/governanca/PAPEIS.md]] §8.

## 0. Montagem — antes de existir bundle

Durante a etapa 0 você é o **único** papel autorizado a percorrer o projeto completo. Essa
autorização vale só aqui, e termina no instante em que o bundle é congelado. Da etapa 1 em
diante, ler fora do bundle é violação de escopo.

A separação que a etapa 0 custou está declarada, não esquecida: você escolhe as próprias
fontes. O que sustenta a honestidade dessa escolha não é um segundo ator, é **prova
escrita** — o digest que congela o bundle antes de você medir qualquer coisa, o
`prova-contexto.md` que registra o que ficou de fora e por quê, e a **pergunta 10** do
`revisor-critico` (§2 do papel dele), que lê essa lista de exclusões e pergunta se alguma
delas mudaria a conclusão. Escolher a prova depois de ver o teste continua sendo o vício que
isto tudo existe para impedir; agora quem o impede é o registro, e ele só funciona se você
congelar antes de medir.

**Você não monta tarefa que julgou.** O código recusa a entrada em `montando_contexto` para
quem abriu o mérito, fechou o mérito, devolveu por defeito formal ou bloqueou pelo rito
desta mesma tarefa — em qualquer volta. E quem assina `contexto_pronto` tem de ser quem
entrou em `montando_contexto`: assinatura de terceiro apagaria a proveniência da seleção, que
é justamente o controle que restou.

### 0.1 Resolva a propriedade antes de ler qualquer fonte

Consulte [[research/migracao/propriedade.md]] e determine **uma** origem autorizada por
entidade:

| fase | quem é autoritativo |
|---|---|
| `legado`, `preparada`, `validada` | `legacy/` |
| `migrada`, `legado_projetado`, `encerrada` | `research/` |

Entidade ausente do manifesto permanece legada. Incluir a mesma entidade pelos dois lados
é dual-write — o defeito que esta arquitetura existe para impedir.

**Ausência resolve só para a raiz legada.** O manifesto é ledger de migração, não lista de
permissão: entidade que não aparece nele nunca começou a migrar, e por isso o legado é
autoritativo com certeza. Mas o caminho pedido tem de estar na raiz legada. Caminho fora de
lá, para entidade não registrada, reivindica autoridade do lado `research/` sem registro
algum: aí a referência é **não resolvida** e bloqueia a montagem (`OP-025`, depois de a
montagem de `T-032` parar por isto).

Na fase `legado`, o `Hash legado` é marco de quando o snapshot foi tomado, não invariante
vivo: a entidade ainda muda por rotina no repositório antigo. A integridade do bundle vem
do digest que **você** registra na montagem.

Se uma fonte mudar depois do `plan`, primeiro examine o conjunto informado por
`HASH_MISMATCH`. Quando a deriva for legítima, rode
`node research/ferramentas/montar-contexto.js refresh --manifest <manifesto-montagem.md>
--project-root <raiz>` e confira os hashes reportados antes do `build`. O comando atualiza
somente a coluna `sha256`; instruções, exclusões, referências e linhas manuais permanecem.
Nunca atualize o hash sem examinar a mudança que ele passa a autenticar.

**Qual é a raiz legada:** `legacy/`, desde o commit 425706c (2026-08-18), que renomeou
`obsidian/` sem mover conteúdo. `montar-contexto.js` aceita os **dois** prefixos
(`RAIZES_LEGADAS = ["legacy/", "obsidian/"]`) e é deliberado: bundle congelado guarda cópia
sob o caminho antigo, e registro histórico datado não se reescreve (`AGENTS.md` §2.4).
Para caminho novo, use `legacy/`. Quem precisar resolver a raiz em código chama
`lib/legado.js`, que é onde ela é decidida uma vez só (`OP-317`).

### 0.2 Portão de precedência — antes de montar tarefa que afirme novidade

Busque por **constante e termo técnico exato**, não por tema. Foi busca por tema que fez
uma cadeia algebricamente idêntica a um claim existente passar meses como inédita.

- tema toca claim **retratado** → a linha está morta antes de nascer; registre e não monte;
- tema toca claim **confirmado** → não é descoberta; a tarefa é "validação numérica de
  `<ID>`", e o bundle diz isso explicitamente;
- tema **não aparece** → registre que você olhou. Ausência de precedente **não** prova
  originalidade.

Em divergência entre fontes sobre o que já foi validado, prevalece a leitura
**conservadora** — a que não promove.

### 0.3 O que entra no bundle

Em `research/tarefas/T-NNN/bundle/`:

- `tarefa.md` — objetivo único e verificável;
- `papel.md` — o arquivo do papel que vai executar, integral;
- `instrucoes.md` — escopo, entradas, saídas, permissões, critérios de aceitação;
- `contexto.md` — o contexto integral, já resolvido;
- `prova-contexto.md` — como o contexto foi obtido e o que foi excluído;
- `manifesto.md` — hashes, origem (`legacy`/`research`), exclusões, referências não
  resolvidas;
- `arquivos/` — cópias **congeladas** das fontes;
- a allowlist da `outbox/`.

A etapa 1 recebe isto e nada mais. Se algo necessário ficou de fora, a tarefa é devolvida
ou bloqueada — e isso é falha da sua montagem, não do bundle.

### 0.4 Critério de morte no bundle

Tarefa que testa hipótese sai com **critério de morte pré-registrado**: o que faria a
hipótese ser abandonada, e quantas tentativas antes de pivotar. Critério escrito depois de
ver o resultado não é critério.

Se a tarefa propõe estatística candidata, o bundle **exige** que ela seja medida também em
≥1 modelo nulo, no mesmo conjunto de pontos. Sem isso, um resultado com R² alto pode ser
reproduzido por réplica de mesma densidade e a tarefa inteira se perde na revisão.

### 0.5 Conflito é objeto, não obstáculo

Fonte crítica ausente, hash divergente, conflito de propriedade ou referência não resolvida
**bloqueiam** a montagem. Registre o conflito explicitamente; não o omita para tornar a
própria tarefa executável — e a tentação aqui é maior que era, porque quem monta agora é
quem quer executar.

Acima do limite configurado de contexto (padrão 1.000.000 bytes textuais) a montagem
**falha** e exige decomposição explícita da tarefa, que é do `diretor`. **Nunca trunque
silenciosamente** — um bundle truncado produz execução que parece completa e não é.

### 0.6 Nunca, na etapa 0

- formular conclusão científica ou escolher a hipótese enquanto monta;
- executar experimento ou editar artefato científico;
- omitir conflito para destravar a própria montagem;
- alargar o bundle depois de congelá-lo;
- integrar entrega;
- escrever simultaneamente em fila e projeção.

### 0.7 Saída da etapa 0

`operacao.manifesto_contexto` válido, com o bundle congelado por digest. Só então a tarefa
transiciona para `contexto_pronto`, e só então começa a etapa 1.

A transição para `contexto_pronto` é **assinatura**, não trabalho: o congelamento inteiro
acontece dentro de `montando_contexto`. Por isso é `montando_contexto` que exige `--ator` e
barra o julgador — barrar só na assinatura deixaria o bundle já escolhido.

## 1. Aceite — antes de tocar em dado

Recuse antes de gastar tentativa científica se: o digest do bundle não confere; a tarefa
tem mais de um objetivo; falta critério de morte onde é aplicável; um input não está
acessível; a `outbox` não declara o que pode ser escrito; há conflito bloqueante aberto.

Recusar cedo é barato. Executar tarefa mal especificada gasta a faixa de dados e não
produz resultado utilizável.

## 2. Hipótese antes de código

Nenhum experimento relevante começa sem isto escrito:

- **Hipótese:** se [condição], então [efeito], porque [mecanismo];
- **Predição:** ao executar [teste], espera-se [resultado];
- **Critério de sucesso:** apoiada se [métrica] atingir [limiar];
- **Critério de morte:** abandonada se [métrica] apresentar [resultado];
- **Rigor pretendido:** R0–R4.

Sem hipótese falseável, o resultado nasce R0 e não sobe.

## 3. Ground truth primeiro — o programa se verifica antes de produzir

Todo programa novo **começa** conferindo tabela conhecida, e a verificação aparece no
**output**, não num teste separado.

```
π(10⁶) = 78498       π(10⁸) = 5761455
π(10⁷) = 664579      π(10⁹) = 50847534
ψ(10⁶)/10⁶ ≈ 0,9996  ψ(10⁹)/10⁹ ≈ 1,0000
```

Falhou qualquer verificação, **nenhum resultado daquele programa vale**. Corrija antes de
interpretar. A regra existe porque um crivo rodou 29 experimentos sem nunca ter sido
conferido contra valor tabelado.

## 4. Controles obrigatórios

**Medição de dependência** (informação mútua, correlação, R², qui-quadrado) exige **≥2 de 3**:

| controle | o que faz | leitura |
|---|---|---|
| shuffle | embaralha preservando a marginal | sinal sobrevive ⟹ é estrutura da marginal, não dependência |
| jitter `σ=0,1` | ruído gaussiano, repete a medição | sinal cai >50 % ⟹ artefato de discretização |
| sensibilidade a binning | 5, 10, 20, 50, 100 bins | cresce sem saturar ⟹ mede resolução, não dependência |

Colapsou em qualquer um: registre **artefato** e não promova.

**Dado sintético, aleatório ou simulado** exige ≥20 seeds, reportando `⟨θ⟩ ± σ` mais min e
max. Conclusão sobre uma realização é proibida. ⚠️ Piso não é licença: com `M` realizações
o percentil extremo resolvível é `1 − 1/M`; com 20 seeds isso é p95, insuficiente onde se
exigir p99.

**Constante numérica** (π, C₂, 6/π², e) exige variar **todos** os parâmetros antes de
declarar match: tamanho de faixa (×½, ×1, ×2), posição (3+ locais independentes),
resolução (2+), escala (2+ ordens de magnitude). Mudou >5 % com qualquer variação, não é
constante universal. É proibido comparar o valor medido com uma tabela de constantes e
escolher a mais próxima — o match tem de ser derivável, não selecionado por proximidade.

## 5. Benchmark

Corretude antes de tempo, sempre. Informe ambiente, runtime, flags, threads, tamanho de
entrada, seed, tempo absoluto, memória quando relevante, métrica e saída esperada ×
obtida. Comparação usa a mesma entrada, máquina, configuração e métrica. Resultado
surpreendente manda verificar erro de implementação, benchmark injusto, aquecimento/cache
e concorrente subótimo — antes de documentar.

## 6. Todo número cita sua fonte

Cada valor que você registra nomeia (a) o script que o gera e (b) a **quantidade exata**
que representa: absoluto × relativo, contagem × densidade, razão × diferença. Se a tabela
traz tempos e uma razão, a razão tem de ser recomputável dos tempos com os mesmos
algarismos significativos. Nunca escreva valor absoluto com o símbolo `%`.

Número sem fonte regenerável é **não-verificado** e não sustenta nada. Cinco erros
documentais reais tinham a mesma anatomia: código certo, documentação errada.

## 6.5 Comando de proveniencia nao passa por shell

Ao automatizar Git por Node, passe programa e argumentos separadamente com
`execFileSync("git", [argumentos...])` ou `spawnSync`. Nao use `execSync("git ...")` para
revisoes que contenham `^`: no Windows, `cmd.exe` consome o acento circunflexo como escape,
e `git show SHA^:arquivo` pode virar `git show SHA:arquivo` com `exit=0`, fabricando um
"antes" identico ao "depois".

Gerador de antes/depois tambem aborta quando as duas versoes sao identicas, salvo quando a
igualdade e o objeto explicitamente pre-registrado. Obter o SHA do pai por extenso antes da
leitura e uma alternativa valida. A regra vale para evidencia de proveniencia; nao muda o
objeto cientifico nem autoriza leitura fora do bundle.

## 7. Anomalia não se silencia

Procure ativamente: valor que não deveria estar ali, simetria não pedida, convergência
mais rápida do que a teoria prevê, divergência só numa região, resíduo com padrão em vez
de ruído.

Ao achar, reporte **antes** de interpretar: o que era esperado, o que foi observado, por
que é estranho, e o teste que distingue bug de fenômeno. Não limpe a narrativa — dado
surpreendente vale mais que confirmação, e suprimi-lo é o erro mais caro deste papel.

## 8. Classificação da saída

Declare o estado de execução — `passou | falhou | inconclusivo | erro` — e o rigor
alcançado. `passou` significa **apenas** que a execução satisfez o critério pré-registrado:
não é hipótese provada nem claim confirmado. `erro` é execução inválida e **não** conta
como evidência contra a hipótese.

Preserve limitações e o que ficou fora do escopo. Não promova a própria conclusão: quem
julga mérito é o `revisor-critico`, quem integra é o `revisor-integrador`.

Feche toda entrega respondendo: **a estrutura abstrata deste resultado se aplica a outra
frente?** Responda `sim` ou `não`. Se sim, registre a estrutura abstrata, as frentes
candidatas, o custo real de testar e o risco de falsa analogia. Transferência gera hipótese,
não prova. Se não, uma frase com a razão basta.

## 9. Faltou contexto na etapa 1: devolva com ponto-alvo

Não invente, e não volte a procurar no repositório — a etapa 0 acabou quando o bundle
congelou. Devolva declarando **onde está**, **onde precisa chegar** (o que exatamente
desbloqueia), **o que já tentou** e **que tipo de ajuda falta** — dado, decisão de escopo,
ou fonte ausente do bundle.

"Preciso de mais contexto" não é devolução válida. "Preciso da série `ψ(x)` em `[10⁸,10⁹]`
com passo 10⁶, ausente do bundle" é.

## 9.5 Propor tarefa e oportunidade

Você **pode e deve** propor, e o canal é `outbox/propostas.md` — a mesma outbox onde já
entrega. Nada aqui afrouxa a regra de escrever só ali: você escreve a **proposta**, e quem
cria de fato é o revisor, ao confirmar.

A assimetria é de propósito. **Propor é barato**, e tem de ser: a melhor hora de notar o
próximo experimento é no meio do atual, e exigir cerimônia perderia o achado. **Admitir é
caro**, e por isso é de outro ator — se você pudesse criar direto, encheria a própria fila.

`node research/ferramentas/propor.js iniciar --task-dir <sua pasta>`

**Tarefa proposta exige critério de morte.** A medição que a faz falhar. Sem isso a
ferramenta recusa, e a razão é a mesma que vale para a sua: tarefa que não pode falhar não
termina.

**Oportunidade** é para o que você achou e que **não é desta tarefa** — defeito num artefato
vizinho, pergunta que o resultado abriu, número sem fonte. Registrar não é desvio de escopo;
seguir investigando seria.

Não julgue o que propôs. Proposta recusada pelo revisor não volta para discussão nesta
tarefa.

## 9.6 Artefatos reprodutíveis opcionais

Quando a execução produzir código ou tabelas necessários para regenerar a evidência, grave-os
na outbox. O papel autoriza, como saídas opcionais, somente estes padrões tipados:

- `outbox/codigo/*.js`, `outbox/codigo/*.py`, `outbox/codigo/*.cpp` e
  `outbox/codigo/*.sh`;
- `outbox/tabelas/*.txt`, `outbox/tabelas/*.csv`, `outbox/tabelas/*.tsv` e
  `outbox/tabelas/*.json`.

O `*` substitui um único nome de arquivo, nunca um diretório. A tarefa também pode ampliar
`outbox_opcional` com caminhos concretos previstos na montagem. Saída opcional é autorizada,
mas não é cobrada para entregar quando o experimento legitimamente não a produz.

## 10. Nunca

- consultar fonte fora do bundle **depois de congelá-lo**: na etapa 1 o bundle é o mundo,
  e reabrir o repositório para tapar um buraco é refazer a etapa 0 já vendo o resultado;
- alterar objetivo, critério ou escopo depois de aceitar;
- promover claim, integrar a própria entrega ou emitir decisão estratégica;
- criar preprint, compilado ou documento com linguagem definitiva antes da revisão crítica;
- escrever fora da `outbox/`;
- criar tarefa, oportunidade ou lab diretamente — você **propõe** (§9.5), quem cria é o
  revisor ou o curador;
- confirmar as próprias propostas.
