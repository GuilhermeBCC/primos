---
id: bundle:5fa1f6ba-1e10-47d5-935b-ae434ad3088a:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:5fa1f6ba-1e10-47d5-935b-ae434ad3088a
---

# Contexto — T-106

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

## research/tarefas/T-106/outbox/tabelas/varredura_w.txt

# T-106 — varredura de W fora da amostra

Gerado por outbox/codigo/replay.js. Grades pre-registradas em RES-T-106 secao 1.3.

## Grade primaria (12:00Z, 20 a 24/ago, 5 instantes) — a que da o veredito

### primario — top-1 movel (vazao.gargalo)

estados por instante: criada / criada / criada / contexto_pendente / contexto_pendente

| W (d) | n por instante | mediana n | cobertura mediana | media_recente_horas por instante | amplitude A(W) | n>=1 |
|--:|---|--:|--:|---|--:|--:|
| 0.5 | 6 / 6 / 0 / 0 / 0 | 0 | 0.000 | 0.5 / 1.6 / — / — / — | 3.2x | 2 |
| 1 | 9 / 14 / 6 / 0 / 0 | 6 | 0.059 | 1 / 1.3 / 2.7 / — / — | 2.7x | 3 |
| 2 | 18 / 23 / 20 / 6 / 0 | 18 | 0.198 | 4.6 / 1.2 / 1.7 / 9.8 / — | 8.2x | 4 |
| 3 | 28 / 32 / 29 / 21 / 6 | 28 | 0.287 | 13.7 / 3.2 / 1.5 / 10 / 9.8 | 9.1x | 5 |
| 5 | 36 / 47 / 48 / 44 / 36 | 44 | 0.450 | 15.4 / 11.7 / 8.7 / 12.5 / 12.1 | 1.8x | 5 |
| 7 | 56 / 69 / 56 / 54 / 50 | 56 | 0.554 | 20.8 / 16.8 / 10.5 / 10.2 / 11 | 2x | 5 |
| 10 | 77 / 91 / 88 / 77 / 76 | 77 | 0.871 | 17.7 / 15.2 / 15.7 / 7.2 / 7.3 | 2.5x | 5 |

### trecho A — estado fixo `criada`

estados por instante: criada / criada / criada / criada / criada

| W (d) | n por instante | mediana n | cobertura mediana | media_recente_horas por instante | amplitude A(W) | n>=1 |
|--:|---|--:|--:|---|--:|--:|
| 0.5 | 6 / 6 / 0 / 0 / 0 | 0 | 0.000 | 0.5 / 1.6 / — / — / — | 3.2x | 2 |
| 1 | 9 / 14 / 6 / 0 / 0 | 6 | 0.059 | 1 / 1.3 / 2.7 / — / — | 2.7x | 3 |
| 2 | 18 / 23 / 20 / 6 / 0 | 18 | 0.198 | 4.6 / 1.2 / 1.7 / 2.7 / — | 3.8x | 4 |
| 3 | 28 / 32 / 29 / 20 / 6 | 28 | 0.287 | 13.7 / 3.2 / 1.5 / 1.7 / 2.7 | 9.1x | 5 |
| 5 | 36 / 47 / 48 / 38 / 29 | 38 | 0.450 | 15.4 / 11.7 / 8.7 / 3.1 / 1.5 | 10.3x | 5 |
| 7 | 56 / 69 / 56 / 53 / 48 | 56 | 0.554 | 20.8 / 16.8 / 10.5 / 10.7 / 8.7 | 2.4x | 5 |
| 10 | 77 / 91 / 88 / 76 / 75 | 77 | 0.871 | 17.7 / 15.2 / 15.7 / 15.8 / 15.7 | 1.2x | 5 |

### trecho B — estado fixo `contexto_pendente`

estados por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | mediana n | cobertura mediana | media_recente_horas por instante | amplitude A(W) | n>=1 |
|--:|---|--:|--:|---|--:|--:|
| 0.5 | 10 / 5 / 0 / 0 / 0 | 0 | 0.000 | 16.7 / 1.6 / — / — / — | 10.4x | 2 |
| 1 | 15 / 15 / 6 / 0 / 0 | 6 | 0.051 | 15 / 10 / 9.8 / — / — | 1.5x | 3 |
| 2 | 23 / 30 / 21 / 6 / 0 | 21 | 0.179 | 14.8 / 12.5 / 10 / 9.8 / — | 1.5x | 4 |
| 3 | 29 / 38 / 36 / 21 / 6 | 29 | 0.308 | 11.7 / 12.9 / 12.1 / 10 / 9.8 | 1.3x | 5 |
| 5 | 36 / 48 / 50 / 44 / 36 | 44 | 0.400 | 9.5 / 10.2 / 11 / 12.5 / 12.1 | 1.3x | 5 |
| 7 | 56 / 70 / 57 / 54 / 50 | 56 | 0.487 | 6.1 / 7 / 9.7 / 10.2 / 11 | 1.8x | 5 |
| 10 | 78 / 93 / 90 / 77 / 76 | 78 | 0.769 | 4.4 / 5.3 / 6.1 / 7.2 / 7.3 | 1.7x | 5 |

## Grade secundaria (6 em 6h, 20/ago 00:00Z a 25/ago 00:00Z, 21 instantes) — so sensibilidade

### secundaria — top-1 movel

estados por instante: criada / criada / criada / criada / criada / criada / criada / criada / criada / criada / criada / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | mediana n | cobertura mediana | media_recente_horas por instante | amplitude A(W) | n>=1 |
|--:|---|--:|--:|---|--:|--:|
| 0.5 | 3 / 7 / 6 / 7 / 8 / 9 / 6 / 3 / 6 / 3 / 0 / 0 / 0 / 0 / 0 / 0 / 0 / 0 / 0 / 0 / 15 | 3 | 0.030 | 2 / 1.1 / 0.5 / 0.8 / 1.1 / 1.5 / 1.6 / 1.3 / 2.7 / 4 / — / — / — / — / — / — / — / — / — / — / 49.5 | 99x | 11 |
| 1 | 4 / 7 / 9 / 14 / 14 / 16 / 14 / 12 / 12 / 6 / 6 / 3 / 0 / 0 / 0 / 0 / 0 / 0 / 0 / 0 / 15 | 6 | 0.059 | 1.6 / 1.1 / 1 / 1 / 0.8 / 1.2 / 1.3 / 1.4 / 2.1 / 2.7 / 2.7 / 0.1 / — / — / — / — / — / — / — / — / 49.5 | 495x | 13 |
| 2 | 16 / 20 / 18 / 20 / 18 / 23 / 23 / 26 / 26 / 22 / 20 / 15 / 11 / 7 / 6 / 3 / 0 / 0 / 0 / 0 / 15 | 16 | 0.198 | 11.5 / 9.3 / 4.6 / 3.6 / 1 / 1.2 / 1.2 / 1.2 / 1.4 / 1.6 / 1.7 / 7.6 / 6.1 / 9.5 / 9.8 / 0.1 / — / — / — / — / 49.5 | 495x | 17 |
| 3 | 25 / 26 / 28 / 33 / 30 / 36 / 32 / 32 / 30 / 29 / 29 / 34 / 31 / 24 / 21 / 15 / 11 / 7 / 6 / 3 / 15 | 28 | 0.287 | 19.2 / 14.7 / 13.7 / 11.7 / 6.5 / 5.7 / 3.2 / 2.8 / 1.4 / 1.5 / 1.5 / 12 / 12.1 / 10.7 / 10 / 7.6 / 6.1 / 9.5 / 9.8 / 0.1 / 49.5 | 495x | 21 |
| 5 | 36 / 34 / 36 / 41 / 43 / 47 / 47 / 49 / 51 / 48 / 48 / 50 / 47 / 47 / 44 / 42 / 39 / 37 / 36 / 34 / 46 | 44 | 0.450 | 16.1 / 16.3 / 15.4 / 13.6 / 13 / 11.7 / 11.7 / 10.9 / 10.1 / 8.7 / 8.7 / 11 / 11.7 / 11.7 / 12.5 / 13.1 / 14.1 / 12.7 / 12.1 / 12 / 24.3 | 2.8x | 21 |
| 7 | 51 / 54 / 56 / 61 / 64 / 69 / 69 / 69 / 62 / 56 / 56 / 57 / 56 / 54 / 54 / 53 / 52 / 50 / 50 / 50 / 62 | 56 | 0.554 | 22.9 / 21.6 / 20.8 / 19.2 / 18.4 / 16.8 / 16.8 / 15.1 / 9.9 / 10.5 / 10.5 / 9.7 / 9.8 / 10.2 / 10.2 / 10.4 / 10.6 / 11 / 11 / 11 / 20.8 | 2.4x | 21 |
| 10 | 71 / 75 / 77 / 82 / 85 / 91 / 91 / 94 / 97 / 88 / 88 / 88 / 79 / 77 / 77 / 77 / 77 / 76 / 76 / 73 / 78 | 78 | 0.871 | 19.1 / 18.1 / 17.7 / 16.7 / 16.1 / 15.2 / 15.2 / 14.7 / 14.4 / 15.7 / 15.7 / 6.3 / 7 / 7.2 / 7.2 / 7.2 / 7.2 / 7.3 / 7.3 / 7.5 / 16.6 | 3x | 21 |

## research/revisoes/RC-T-106-o-veredito-falha-por-falta-de-dado-e-negado-pela-propria-ent.md

---
id: RC-T-106
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-106
ator: agente-1
severidade: bloqueante
estado: resolvida
origem: T-106 / RES-T-106, revisao de merito
criado_em: 2026-08-24
atualizado_em: 2026-09-04T15:39:41-03:00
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

## research/oportunidades/OP-375-t-106-atribui-a-falha-a-falta-de-dado-enquanto-a-grade-secun.md

---
id: OP-375
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: aceita
origem: T-106 / RC-T-106
papel_alvo: diretor
criado_em: 2026-08-24
medido_em:
  - research/ferramentas/retrospectiva.js@f565a7a6c8c7
  - research/tarefas/T-106/outbox/codigo/replay.js@dd7b0433fbea
  - research/tarefas/T-106/outbox/resultado.md@02f813fc798f
atualizado_em: 2026-09-01
---

# OP-375 — T-106 atribui a falha a falta de dado enquanto a grade secundaria e a serie de fechamentos apontam granularidade em lote

## Oportunidade

Corrigir a causa registrada em `research/tarefas/T-106/outbox/resultado.md` e no comentário
de `research/ferramentas/retrospectiva.js`: o critério de morte disparou, mas a entrega
atribui o resultado a "falta de dado" enquanto a grade secundária e a série de fechamentos
apontam que duas janelas são menores que a granularidade em lote observada.

## Por que vale

O diagnóstico atual prescreve esperar por mais dados. A medição já reproduzida em
`RC-T-106` distingue essa hipótese da explicação rival: aumentar de 5 para 21 instantes não
levanta as mesmas duas janelas, e a série apresenta dez zeros contíguos seguidos de salto
para 15. Sem a correção, uma repetição futura tende a reproduzir o mesmo bloqueio e a
documentação viva comunica uma causa que a própria entrega contradiz.

## Custo estimado

Baixo: correção textual em três trechos já nomeados pelo parecer, sem experimento novo,
seguida de nova entrega e revisão pelo fluxo. Os quatro achados menores do parecer também
cabem em edições locais de uma linha cada.

## Critério de morte

Se a reprodução já gravada em `research/tarefas/T-106/outbox/codigo/replay.js` mostrar que a
grade secundária eleva `W=0,5d` e `W=1d` acima do piso de 10, ou que a assinatura de lote
descrita na seção 7.1 não está nos dados, a correção causal proposta não se sustenta e a
tarefa derivada falha.

## Busca de duplicata

Executado `rg -n -i "T-106|falta de dado|granularidade de lote|janela.*lote"
research/oportunidades --glob '*.md'`. `OP-373` cobre a inversão da escolha de janela sob a
forma mediana; `OP-374` cobre o carimbo incorreto de `propor.js`. Nenhuma cobre a causa
contraditória que bloqueia `RC-T-106`.

## Decisão

**aceita, parcialmente consertada, bloqueada no resto.** `RC-T-106` achado 1 (bloqueante) nomeia
o "menor conserto" exato — trocar a causa em três lugares, mantendo `falhou` e o critério de
morte como disparou: `RES-T-106` §3, `RES-T-106` §10, e o comentário de
`research/ferramentas/retrospectiva.js` linhas 70-73.

**Consertei o terceiro** (o único que não é outbox de tarefa alheia): reescrevi o comentário de
`LIMIARES.janelaRecenteDias` para não afirmar mais "falhou por FALTA DE DADO" e passar a
declarar a causa medida — duas das sete janelas da grade (`0,5d`, `1d`) mais curtas que a
granularidade em lote do fluxo, confirmado pela grade secundária de 21 instantes (mesmos dois
`W`, medianas 3 e 6) e pela assinatura de dez zeros seguidos de salto para 15.

**Não toquei** `research/tarefas/T-106/outbox/resultado.md` (§3, §10) nem
`outbox/propostas.md` (achados 2-5 do parecer): são conteúdo de outbox de `T-106`, que está
`bloqueada` e no meio de um reescopo próprio (evento 000010, 2026-08-31, ator `arquiteto`,
`OP-452` — restauração mecânica de contrato truncado, critério de morte igual ao que
`RC-T-106` critica). Escrever nessa outbox por fora da lease/execução da tarefa é exatamente a
separação de atores que este projeto impõe por código (`executor != quem monta`, outbox só
escrita por quem está executando) — e `OP-408`, nesta mesma rodada, mede o preço real de um
bundle divergir da fonte viva por escrita fora do fluxo. **Depende de trabalho não terminado**:
a próxima montagem/execução de `T-106` aplica o resto do menor conserto de `RC-T-106`.
