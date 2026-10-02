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

## 3. Veredito do criterio de morte — o criterio dispara; a causa medida e a grade, e nao falta de dado

> **Corrigido em 2026-10-02** (`RC-T-106` achado 1, `OP-375`, evento `000011`). O titulo dizia
> *"a tarefa FALHA por falta de dado"*. O veredito `falhou` e o criterio ficam como estavam; o
> que mudou e a CAUSA que a entrega afirma na propria voz. Texto original e motivo na secao 13.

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

**O criterio dispara, e a tarefa falha por ele.** Nao reescolho a grade: a da secao
1.3.1 e identica a de `RES-T-072` secao 5 e foi congelada por hash antes de eu medir,
exatamente porque as instrucoes anteciparam esta saida.

**"Falta de dado" e o ROTULO que o criterio traz escrito, e nao a causa medida.** O rotulo
fica onde esta, dentro das aspas da citacao acima. A causa que a tabela sustenta e outra:
**duas das sete janelas da grade (`0,5d` e `1d`) ficam abaixo do piso, e as outras cinco
passam** — mediana de `n` igual a 18 em `W = 2d` e 28 em `W = 3d`, contra o piso de 10. Ha
fechamentos de sobra nas janelas de 2 dias em diante; o que nao ha e fechamento dentro de
janelas de 12h e de 24h (secao 7.1).

**O veredito nao e do passo da grade de instantes.** Na grade secundaria pre-registrada (6 em
6h, 21 instantes) as medianas de `n` sao **3** para `W = 0,5d` e **6** para `W = 1d`, e ficam
em 16 ou acima nos outros cinco. Os mesmos dois `W` caem, pelos mesmos motivos, com 21
instantes em vez de 5.

E esta a medicao que separa as duas causas, e ela sai contra "falta de dado": amostrar mais
denso (21 instantes em vez de 5) **nao levanta** as duas janelas curtas. Somada a serie da
secao 7.1 — dez zeros contiguos e um salto para 15 —, o que esta medido NESTA serie de 20 a
25/ago e que `W = 0,5d` e `W = 1d` sao mais curtas que o intervalo entre os lotes de
fechamento observados. Que fechar em lote seja propriedade estavel do fluxo deste
repositorio, e nao regime destes cinco dias, e **hipotese**: cinco dias de serie nao decidem
(ressalva do proprio `RC-T-106`, secao "Explicacao rival"). A consequencia que muda e a
prescricao: sob "falta de dado", esperar produziria a calibracao; sob o que a tabela mostra,
nao ha medicao aqui que sustente que esperar encheria as duas janelas.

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
`W = 2d` — margem de **11%**. Se `C1` tivesse passado, `C` teria selecionado `3d` e a
hipotese da secao 1.1 estaria falseada. **Nao afirmo isso**: com dois `W` da grade abaixo do
piso, o criterio de morte pre-registrado disparou e nao ha selecao, e 11% e menor que a
diferenca que qualquer par de tratamentos da secao 5 produz entre si. (Frase de causa
corrigida em 2026-10-02; original na secao 13.)

## 5. A troca de gargalo, tratada e nao ignorada

Os cinco instantes atravessam a troca que `RES-T-072` secao 9.1 mediu. Confirmo a troca com o
meu replay: o gargalo e `criada` em 20, 21 e 22/ago 12:00Z e `contexto_pendente` em 23 e
24/ago 12:00Z. Na grade secundaria a virada cai entre `22/ago 12:00Z` e `22/ago 18:00Z` —
compativel com o `2026-08-22T16:00Z` que a entrega-mae publicou.

`A(W)` sob os tres tratamentos declarados na secao 1.6:

| `W` (d) | primario (top-1 movel) | trecho A (`criada` fixo) | trecho B (`contexto_pendente` fixo) |
|--:|--:|--:|--:|
| 0,5 | 3,2x [guarda] | 3,2x [guarda] | 10,4x [guarda] |
| 1 | 2,7x | 2,7x | 1,5x |
| 2 | 8,2x | 3,8x | 1,5x |
| 3 | **9,1x** | 9,1x | 1,3x |
| 5 | 1,8x | **10,3x** | 1,3x |
| 7 | 2,0x | 2,4x | **1,8x** |
| 10 | 2,5x | 1,2x | 1,7x |

`[guarda]` (marca acrescentada em 2026-10-02, `RC-T-106` achado 3): em `W = 0,5d` so **2** dos
5 instantes tem `n >= 1`, nos tres tratamentos (`outbox/tabelas/varredura_w.txt`, coluna
`n>=1` das linhas 13, 27 e 41). A guarda da secao 1.4 exige 3: `A(0,5d)` **nao e computavel**
e esse `W` e inadmissivel. Os tres valores ficam impressos como registro do que `replay.js`
devolveu e nao entram em comparacao nenhuma — inclusive o `10,4x`, que e o maior numero da
coluna do trecho B e nao e o maximo dela.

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
disparos em 35 (secao 6); a simetrica da 7 — `W = 2d` dispara 1 vez, e `3d`, `5d` e `7d` duas
cada (`1 + 2 + 2 + 2 = 7`; o texto de 2026-08-25 dizia "5", erro de soma corrigido em
2026-10-02, `RC-T-106` achado 2, ver secao 13). No instante de 23/ago 12:00Z, `contexto_pendente` tem `media_horas` 15,7h contra
`media_horas_fechadas` **5,6h**, e `r` vai de **0,62** (mudo) a **1,75** (dispara, com
`n = 6 >= 5`). Um criterio que calibrasse `W` por comportamento de disparo mudaria de
resposta; o meu `C3` nao usa disparo, e por isso e imune — o que e limitacao do meu criterio,
e nao virtude dele.

**8.2 — O achado 1 (mediana da janela) inverte a ordenacao de `A(W)` inteira.** Substituindo
`s = media_recente_horas` por `s = mediana_recente_horas`, grade primaria, top-1 movel:

| `W` (d) | `A` com media (forma publicada) | `A` com mediana (forma do parecer) |
|--:|--:|--:|
| 0,5 | 3,2x [guarda] | 2,5x [guarda] |
| 1 | 2,7x | 4,5x |
| 2 | 8,2x | 13x |
| 3 | **9,1x** | 39x |
| 5 | 1,8x | 78x |
| 7 | 2,0x | **102x** |
| 10 | 2,5x | 85x |

`[guarda]` (marca acrescentada em 2026-10-02, `RC-T-106` achado 3): a mesma da secao 5. Esta
tabela e da grade primaria com top-1 movel, cuja linha `W = 0,5d` tem `n = 6 / 6 / 0 / 0 / 0`
(`outbox/tabelas/varredura_w.txt`, linha 13, coluna `n>=1` igual a 2). Trocar media por
mediana nao muda `n`, entao a guarda reprova as duas formas: nenhum dos dois valores da
linha `0,5` e computavel pelo criterio pre-registrado.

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
devolve `78:  janelaRecenteDias: 2,`. A calibracao fora da amostra falhou pelo criterio de
morte (causa medida na secao 3; a redacao de 2026-08-25 dizia "por falta de dado", ver secao
13) e nao produziu valor para substitui-lo. As instrucoes item 2 mandam, nesse caso, nao mexer na
linha **e** atualizar o comentario, "porque hoje ele apresenta como calibracao o que a secao
12 item 1 da propria entrega declara pos-hoc". Fiz so isso.

O comentario dizia "2d e escolha medida, nao arbitraria". Passou a dizer que e escolha
**pos-hoc**, que a propria entrega-mae declara isso como sua limitacao principal
(`RES-T-072` secao 12 item 1), e o que T-106 mediu ao tentar refazer a escolha fora da
amostra: `W = 0,5d` com mediana de `n` = 0 e `W = 1d` com mediana 6, abaixo do piso de 10, e
falha por falta de dado, confirmada com 21 instantes.

> **Nota de 2026-10-02.** O paragrafo acima e as linhas `78` e `git diff --stat` desta secao
> descrevem o comentario e o arquivo como ficaram em **2026-08-25**, e continuam valendo como
> registro daquela data. O comentario que esta tarefa gravou afirmava a causa que `RC-T-106`
> achado 1 derrubou, e **foi reescrito depois, por outro ator, em 2026-09-01** (`OP-375`,
> secao "Decisao"). O texto atual nao saiu desta tarefa. Detalhe e fonte na secao 13.4.

`git diff --stat` devolve 15 linhas alteradas em `retrospectiva.js`, todas dentro do bloco de
comentario que justifica a constante. **Nao toquei** em `medirVazao`, no gatilho
`gargalo-espera-recente`, em `razaoEsperaRecente`, em `passagensRecentesMin` nem no texto
emitido pelo achado — os cinco que as instrucoes protegem por serem objeto de `RC-T-072`.
`node research/ferramentas/retrospectiva.js --json true` roda sem erro depois da edicao, e os
sha256 das duas projecoes seguem inalterados.

## 10. Classificacao (papel, secao 8)

- **Estado de execucao: `falhou`** — por criterio de morte pre-registrado, e nao por veredito
  sobre `W = 2d`. O criterio disparou na forma exata em que foi escrito: dois dos sete `W` da
  grade tem mediana de fechamentos por janela abaixo de 10. **A causa medida nao e falta de
  dado** (esse e o rotulo que o criterio traz; a redacao de 2026-08-25 o repetia como causa,
  ver secao 13): duas das sete janelas da grade, `0,5d` e `1d`, sao mais curtas que a
  granularidade de lote dos fechamentos observada nesta serie (secao 7.1), e a grade
  secundaria com 21 instantes confirma que amostrar mais denso nao as levanta (secao 3);
- **Rigor alcancado: R2.** Ha hipotese falseavel pre-registrada e congelada por hash antes da
  medicao, instrumento conferido contra tres tabelas conhecidas, e criterio de morte
  respondido na forma em que foi escrito. Nao alcanca R3 porque nao ha controle de
  dependencia: a varredura de `W` e o analogo do controle de sensibilidade a resolucao, mas
  `shuffle` e `jitter` nao foram rodados — e rodar controle sobre uma grade em que o criterio
  de morte ja disparou nao acrescentaria rigor (a redacao de 2026-08-25 dizia "amostra ja
  declarada insuficiente"; ver secao 13);
- **`falhou` nao e evidencia contra `W = 2d`.** O criterio pre-registrado antecipou esta
  confusao e a proibiu por escrito. O que esta medido e que **esta grade nao calibra nesta
  serie** — duas das suas sete janelas ficam abaixo do piso com 5 e com 21 instantes —, e a
  secao 4 mostra que mesmo o numero que a varredura produziria (`3d`, 11% acima de `2d`) e
  menor que a dispersao entre os tratamentos da secao 5. `falhou` tambem **nao e evidencia de
  que esperar mais dados calibraria**: nada aqui mede isso, e a secao 3 mede o contrario para
  as duas janelas curtas.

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
   ja foi encerrada como duplicata dela;
9. **`C1` nao filtra nada com esta grade** (item acrescentado em 2026-10-02, `RC-T-106`
   achado 5; a secao 1.4 esta na faixa autenticada e nao se reescreve). A secao 1.4 adota
   para `C1` o mesmo piso do criterio de morte e apresenta isso como parcimonia. Os
   quantificadores sao opostos: `C1` reprova UM `W`; o criterio de morte encerra a tarefa se
   QUALQUER `W` cair. O primeiro `W` que `C1` reprovaria ja encerrou a tarefa, entao **com o
   piso compartilhado `C1` e `C3` so sao alcancaveis numa grade em que nenhum `W` reprove**.
   A secao 4 roda `C2` e `C3` "como se `C1` tivesse passado", contrafactual que com esta
   grade nao podia ocorrer. O efeito do piso compartilhado e inercia, e nao parcimonia.
   `RC-T-106` chama isto de insumo para `T-107`; esta volta nao leu `T-107` e nao afirma o
   que ela fez com ele.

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

> Nota de 2026-10-02: a frase "as secoes 0 a 11 estao como estavam na entrega" vale para
> 2026-08-25. A segunda volta editou trechos das secoes 3, 4, 5, 8, 9, 10 e 11; cada um esta
> listado, com o texto original, na secao 13. As secoes 0 e 1 (linhas 1 a 134) nao mudaram.

## 13. Errata da segunda volta — 2026-10-02

Esta secao foi escrita na segunda volta de `T-106`, por `agente-2`, sob o escopo do evento
`000011` (diretor `agente-1`): *"aplicar o menor conserto de RC-T-106 (causa em RES secoes 3 e
10; achados 2-5), sem medicao nova, mantendo o criterio de morte como disparou e
janelaRecenteDias: 2; NAO recalibrar W"*. **Esta volta nao mediu nada.** Ela conferiu tres
numeros numa tabela ja publicada e corrigiu prosa.

Dois bundles, porque o front matter esta na faixa autenticada e nao traz `bundle_id`
(`grep -c bundle_id outbox/resultado.md` devolvia `0` antes desta secao existir): a MEDICAO
de 2026-08-25 foi feita sob `bundle:12a3b0cc-100b-4919-ae44-1844323a8082` [relato: secao 9 das
Instrucoes da segunda volta; nao conferido por comando meu]; esta volta rodou sob
`bundle:5fa1f6ba-1e10-47d5-935b-ae434ad3088a` (`grep -n bundle_id bundle/manifesto.md`, linha 7).

A fotografia de antes de `outbox/resultado.md`, `outbox/propostas.md` e
`outbox/tabelas/varredura_w.txt` esta congelada em `bundle/arquivos/research/tarefas/T-106/outbox/`.
Todo numero de linha citado abaixo como "antes" e da fotografia, e se regenera por `grep -n`
sobre ela.

### 13.1 Conferencia feita ANTES de editar (Instrucoes, secao 3; criterio de morte de `OP-375`)

Comando: `node research/tarefas/T-106/outbox/codigo/confere_varredura.js`, saida gravada em
`outbox/tabelas/conferencia_volta2.txt`. O conferidor le SO o texto de
`outbox/tabelas/varredura_w.txt`, recalcula a mediana da coluna `n por instante` e a contagem
de instantes com `n >= 1` em cada linha, e compara com as colunas impressas. Antes disso
confere a propria funcao de mediana contra cinco vetores de resposta conhecida (5 de 5 `OK`
na saida). Resultado: 4 blocos, 28 linhas de `W`, **0 divergencias** entre recalculado e
impresso, `exit=0`.

| numero pedido | o que a tabela traz, recalculado | onde |
|---|---|---|
| 1. grade primaria, top-1 movel | mediana de `n` = 18 em `W = 2d` e 28 em `W = 3d`; abaixo de 10 so em `0,5d` (0) e `1d` (6): 2 de 7 | `varredura_w.txt` linhas 13 a 19 |
| 2. grade secundaria, 21 instantes | mediana de `n` = 3 em `W = 0,5d` e 6 em `W = 1d`; os outros cinco em 16 / 28 / 44 / 56 / 78: 2 de 7 abaixo de 10 | `varredura_w.txt` linhas 57 a 63 |
| 3. serie `n(0,5d)` da secundaria | `3 / 7 / 6 / 7 / 8 / 9 / 6 / 3 / 6 / 3`, depois 10 zeros contiguos (posicoes 11 a 20 de 21), depois `15`; zeros fora da corrida: 0 | `varredura_w.txt` linha 57 |

**Os tres numeros estao na tabela como descritos. O criterio de morte de `OP-375` NAO
disparou**, e por isso o conserto da causa foi aplicado.

O que esta conferencia vale, e o que nao vale: ela mostra que a tabela publicada em
2026-08-25 e coerente consigo mesma e traz os tres numeros. Ela **nao** refaz a contagem de
fechamentos — `replay.js` nao foi rodado, por ordem do escopo. Que `replay.js` contou certo
continua apoiado na secao 2 desta entrega e na reproducao de `RC-T-106`, e nao em medicao
desta volta.

### 13.2 O que mudou, trecho a trecho

| secao (linha antes) | dizia | passou a dizer | origem |
|---|---|---|---|
| 3, titulo (230) | *"a tarefa FALHA por falta de dado"* | *"o criterio dispara; a causa medida e a grade, e nao falta de dado"*, mais nota datada | `RC-T-106` achado 1 |
| 3 (250) | *"**O criterio dispara. A tarefa falha por falta de dado.**"* | *"**O criterio dispara, e a tarefa falha por ele.**"*, mais um paragrafo que separa o ROTULO do criterio da CAUSA medida | `RC-T-106` achado 1 |
| 3 (depois de 257) | nada | paragrafo novo: a grade secundaria como a medicao que separa as duas causas, com a ressalva de que "lote como propriedade do fluxo" e hipotese | `RC-T-106` achado 1 e secao "Explicacao rival" |
| 4 (283) | *"Se a amostra fosse suficiente, `C` teria selecionado `3d`"* | *"Se `C1` tivesse passado, `C` teria selecionado `3d`"* | `RC-T-106` achado 1 (mesma causa fora das secoes 3 e 10) |
| 4 (285) | *"o criterio pre-registrado diz que esta amostra nao calibra"* | *"o criterio de morte pre-registrado disparou e nao ha selecao"* | idem |
| 5, linha `0,5` (299) | `3,2x`, `3,2x`, `10,4x` sem marca | os mesmos tres valores com `[guarda]`, e nota abaixo da tabela | `RC-T-106` achado 3 |
| 8.1 (378) | *"a simetrica da 5"* | *"a simetrica da 7"*, com a soma `1 + 2 + 2 + 2 = 7` | `RC-T-106` achado 2 |
| 8.2, linha `0,5` (390) | `3,2x`, `2,5x` sem marca | os mesmos dois valores com `[guarda]`, e nota abaixo da tabela | `RC-T-106` achado 3 |
| 9 (413) | *"A calibracao fora da amostra falhou por falta de dado"* | *"falhou pelo criterio de morte (causa medida na secao 3...)"* | evento `000011`, que nomeia a linha 413 como residuo |
| 9 (depois de 422) | nada | nota datada: o comentario de 2026-08-25 foi reescrito por outro ator em 2026-09-01 | `OP-375`, secao "Decisao" |
| 10 (433-434) | *"por criterio de morte pre-registrado, e por **falta de dado**"* | *"por criterio de morte pre-registrado"*; e, em frase propria, a causa medida | `RC-T-106` achado 1 |
| 10 (440-441) | *"rodar controle sobre amostra ja declarada insuficiente"* | *"rodar controle sobre uma grade em que o criterio de morte ja disparou"* | idem; e a justificativa de `R2`, que nao muda de valor |
| 10 (443) | *"O que esta medido e que **esta amostra nao calibra**"* | *"O que esta medido e que **esta grade nao calibra nesta serie**"*, mais a frase de que `falhou` tambem nao e evidencia de que esperar calibraria | `RC-T-106` achado 1 |
| 11 (item novo, 9) | nada | `C1` e `C3` so sao alcancaveis numa grade em que nenhum `W` reprove | `RC-T-106` achado 5, consertado fora da faixa autenticada |
| 12 (fim) | nada | nota datada sobre a frase "as secoes 0 a 11 estao como estavam" | consequencia desta errata |

**Achado 2, de quem e o `7`.** E do parecer (`RC-T-106` achado 2, que publica os sete
disparos com `r` por instante e por `W`) e da itemizacao da propria entrega, que ja somava 7.
Nao e medicao desta volta: `grep -c "fechadas" outbox/tabelas/varredura_w.txt` devolve `0`,
ou seja, a tabela publicada nao traz `media_horas_fechadas` e nao permite recontar disparo da
razao simetrica sem rodar `replay.js`. O que esta volta conferiu e a aritmetica: a contagem
por `W` que a entrega escreve (1, 2, 2, 2) e a do parecer (`W=2` uma vez; `W=3`, `W=5` e
`W=7` duas vezes cada) coincidem, lendo as duas.

**Achado 3, por que marca e nao travessao.** O parecer oferece substituir os quatro valores
por `—` ou repetir a marca da secao 4. Escolhi a marca: o valor e o que `replay.js` devolveu
e esta em `varredura_w.txt`, e troca-lo por `—` faria a prosa divergir da tabela publicada.
A contagem que sustenta a marca (2 instantes com `n >= 1` em `W = 0,5d`, nos tres
tratamentos da grade primaria) foi recalculada pelo conferidor: linhas 13, 27 e 41 de
`varredura_w.txt`, coluna `n>=1`, em `conferencia_volta2.txt`. Para a coluna da mediana na
secao 8.2 nao ha linha propria na tabela publicada; a marca ali se apoia em que a secao 8.2
declara usar a grade primaria com top-1 movel, a mesma serie `n` da linha 13 — leitura do
texto da secao, e nao contagem nova.

### 13.3 As 14 ocorrencias da causa, uma decisao por linha

`grep -n -i "falta de dado\|falta de$\|amostra nao calibra\|mata a amostra\|amostra e
pequena\|amostra fosse suficiente\|amostra ja declarada"` sobre a fotografia de antes devolve
14 linhas. Cada uma:

| linha antes | secao | natureza | decisao |
|--:|---|---|---|
| 34 | 0 | citacao verbatim do criterio de `PROP-T-072` | **fica**: faixa autenticada, e citacao nao se reescreve |
| 116 | 1.5 | parafrase do criterio, no pre-registro | **fica**: faixa autenticada; e o texto que foi congelado antes de medir |
| 230 | 3, titulo | voz da entrega, afirma a causa | **mudou** |
| 247, 248 | 3 | citacao verbatim do criterio, entre aspas | **fica**: o rotulo e do criterio. A frase nova logo abaixo diz que rotulo nao e causa |
| 250 | 3 | voz da entrega, afirma a causa | **mudou** |
| 283 | 4 | voz da entrega; contrafactual que pressupoe amostra insuficiente | **mudou** para o contrafactual que a secao 4 ja declara na abertura (`C1` passar) |
| 285 | 4 | atribui ao criterio a frase "esta amostra nao calibra" | **mudou**: e parafrase do rotulo, mas e uma das duas frases que o parecer cita como a causa errada; passou a dizer so o que aconteceu (o criterio disparou) |
| 328 | 7.1, titulo | voz da entrega: *"e rajada, nao taxa, e e isso que mata a amostra"* | **fica**: a secao 7 e de medicao e esta fora do que esta volta pode tocar; e a frase afirma a causa que `RC-T-106` sustenta (rajada), nao a derrubada. Leia-se "mata a amostra" como "deixa as janelas curtas sem fechamentos", que e o que a secao mede |
| 413 | 9 | voz da entrega, afirma a causa | **mudou** |
| 422 | 9 | descreve o que o comentario de `retrospectiva.js` PASSOU A DIZER em 2026-08-25 | **fica**, com nota datada: e registro verdadeiro do que foi gravado naquela data; reescreve-lo fingiria que o comentario nunca disse isso |
| 433 | 10 | voz da entrega, afirma a causa | **mudou** |
| 440 | 10 | voz da entrega; justificativa de `R2` pressupondo amostra insuficiente | **mudou**; o rigor declarado nao muda |
| 443 | 10 | voz da entrega, afirma a causa | **mudou** |

Ocorrencias da mesma causa FORA do padrao do `grep`, achadas lendo a entrega nesta volta:
a secao 11 item 1 (*"A amostra fora da amostra tem cinco instantes uteis... Nao ha como
aumenta-la hoje"*) **fica**: descreve o tamanho da serie, que e fato, e nao atribui a falha a
ele; mas o leitor deve le-la junto da secao 3, que mede que 21 instantes nao mudam o
resultado. E `outbox/propostas.md`, blocos 1 e 2, repete *"T-106 falhou por falta de dado"*
no objetivo da proposta 1: **fica**, porque as tres propostas ja foram decididas por
`agente-1` e a proposta 1 foi recusada exatamente por nascer desse diagnostico (`RC-T-106`,
secao "Decisao sobre as propostas da outbox").

### 13.4 O comentario de `research/ferramentas/retrospectiva.js`

A secao 9 descreve o comentario como esta tarefa o deixou em 2026-08-25, e nessa data ele
afirmava "falta de dado" — o terceiro dos tres lugares que `RC-T-106` achado 1 nomeia. Esse
lugar **ja foi consertado, e nao por esta tarefa**: `OP-375`, secao "Decisao", registra que o
comentario de `LIMIARES.janelaRecenteDias` foi reescrito em 2026-09-01 para declarar a causa
medida.

O arquivo nao esta no bundle desta volta e eu nao o abri. Lendo a transcricao que a montagem
publicou na secao 4 das Instrucoes [relato: `sed -n 89,98p research/ferramentas/retrospectiva.js`
rodado na montagem de 2026-10-02, nao por mim], o comentario atual abre com *"CORRIGIDO
2026-09-01 (OP-375, RC-T-106 achado 1, bloqueante): a causa NAO e 'falta de dado'"* e diz que
o valor 2 *"permanece por ausencia de razao medida para troca-lo, e nao por ter passado em
validacao fora da amostra"*. Segundo a mesma secao das Instrucoes [relato], a constante hoje
esta na linha 115 do arquivo, e nao mais na 78 que a secao 9 cita. `janelaRecenteDias`
continua `2`, e esta volta nao tocou em nenhum arquivo fora de `research/tarefas/T-106/outbox/`.

### 13.5 Achado 4 e `outbox/propostas.md`

Defeito demonstrado por `RC-T-106` achado 4: o "comando pronto" do bloco 3 nao executa, porque
`--classe plataforma` e vocabulario de classe de TAREFA e `oportunidades.js` o recusa para
oportunidade [relato: execucao do parecerista, `RC-T-106` achado 4; nao reexecutado].

Das duas saidas que as Instrucoes oferecem — trocar a classe na linha 47, ou anexar nota
datada —, **escolhi a nota**, por tres razoes: (a) o bloco 3 e documento ja decidido em
2026-08-24, e registro datado se clarifica com nota; (b) eu nao posso executar a versao
corrigida para conferir que roda, e publicar um segundo "comando pronto" nao executado
repetiria o defeito do primeiro; (c) a oportunidade ja existe como `OP-373`, criada pelo
parecerista com `--classe divergencia-nao-comparada`, e um comando que passasse a rodar
criaria duplicata se alguem o executasse. A nota foi acrescentada no bloco de avisos do topo
de `propostas.md`, antes do primeiro `### `; **nenhum bloco `### tarefa:` ou
`### oportunidade:` foi criado, alterado ou removido**, e `decidido_por` e `decididas`
ficaram como estavam (comandos e contagens na secao 13.8).

### 13.6 O que esta volta NAO fez

- nao remediu nada e **nao rodou `replay.js`**;
- **nao recalibrou `W`** e nao tocou em `janelaRecenteDias` [relato: Instrucoes secao 4,
  `OP-371` em estado `aceita` em 2026-10-02 pela montagem];
- nao tocou na faixa autenticada (linhas 1 a 134), o que inclui nao atualizar `atualizado_em`
  no front matter: a data desta volta esta aqui, e nao la;
- nao leu nem tratou outros achados registrados contra o criterio `C` da secao 1.4 depois da
  entrega. As Instrucoes (secao 7) nomeiam dois, pelo titulo [relato: leitura da montagem]:
  `OP-450` (origem `T-113`: `C2` da nota maxima a janela vazia, cobertura mediana `0,000` em
  `W = 0,5d` — alcanca a linha `0,5` da tabela da secao 4) e `OP-488` (origem `T-116`: `C1`
  admite janela com `n = 0` em algum instante). **Existem, nao estao no bundle, e nao foram
  tratados aqui**;
- nao atualizou a secao 8 quanto a `RC-T-072`: a frase *"Enquanto o parecer bloqueante
  estiver aberto"* e de 2026-08-25. Segundo as Instrucoes (secao 5) [relato], `RC-T-072` esta
  `resolvida` em 2026-10-02. Fica como frase datada; a medicao da secao 8 nao foi reaberta;
- nao afirma nada sobre o que `T-107` fez com o achado 5;
- nao propos nada novo em `outbox/propostas.md`. A resposta de transferencia abaixo fica
  registrada aqui e nao como bloco de proposta, porque um bloco a mais num `propostas.md` ja
  decidido reabriria a porta de propostas pendentes, e `RC-T-106` registra (em `OP-374`) que
  `propor.js confirmar` nao e idempotente e que re-roda-lo duplicaria `T-107`. Se o revisor
  julgar que vale a fila, o texto esta na secao 13.7.

### 13.7 Classificacao desta volta, e a pergunta de transferencia

O estado de execucao (`falhou`, por criterio de morte pre-registrado) e o rigor da MEDICAO
(`R2`) sao os de 2026-08-25 e **nao mudam por esta volta**. O que esta volta fez: conferencia
de tres numeros numa tabela publicada, por programa que so le a tabela, e correcao de prosa.
O criterio de morte desta volta (o de `OP-375`) nao disparou. Isso nao e hipotese provada nem
claim confirmado: a causa "lote" e a que a tabela sustenta contra "falta de dado" nesta serie
de 20 a 25/ago, e sua estabilidade fora desses dias e hipotese.

**A estrutura abstrata deste resultado se aplica a outra frente? Sim** [juizo], como hipotese.

- *Estrutura:* um criterio de morte que traz, alem do gatilho mensuravel ("mediana abaixo de
  10"), um ROTULO causal ("falha por falta de dado"). Quando o gatilho dispara, o rotulo e
  herdado como diagnostico sem ter sido medido. O gatilho valida o disparo; a causa pede uma
  medicao que separe as rivais — aqui, adensar a amostragem de 5 para 21 instantes, que estava
  pre-registrada e saiu contra o rotulo;
- *Frentes candidatas:* qualquer tarefa cujo `criterio_de_morte` contenha "falha por X" ou
  "porque X" junto do limiar. Nao nomeio nenhuma: o bundle desta volta nao traz outras
  tarefas e eu nao pesquisei o repositorio;
- *Custo real de testar:* uma busca literal no campo `criterio_de_morte` das tarefas vivas,
  seguida de leitura caso a caso. Nao medido;
- *Risco de falsa analogia:* alto onde o rotulo causal e de fato a unica causa possivel do
  gatilho; a analogia so vale quando existe rival barata que preve diferente, como aqui.

### 13.8 Digests e portoes ao fim desta volta

Convencao: `sha256sum` sobre os bytes do arquivo; os quatro arquivos textuais abaixo tem
terminacao LF (`grep -c $'\r'` devolve `0` em cada um).

| artefato | comando | resultado |
|---|---|---|
| faixa autenticada, linhas 1 a 134 | `head -n 134 outbox/resultado.md \| head -c -1 \| sha256sum` | `16b74c85676b7480a509c4ce261a56f961d01aa9381519c102718e6ded096ace` — igual ao pino da linha 136 |
| `outbox/codigo/replay.js` (nao rodado, nao tocado) | `sha256sum` | `dd7b0433fbea7fac25c724246fc627853cc56dae103c034863ad4c4d38d5497a` |
| `outbox/tabelas/varredura_w.txt` (nao tocado) | `sha256sum` | `cd362226c39b5db2a44ddc2892088ead71b28afc2b436e579d5ca5f501aaef12` — igual ao da fotografia no bundle |
| `outbox/codigo/confere_varredura.js` (novo) | `sha256sum` | `4101028377b3cdf96380f67fac80d84ecf0410e729771321f438f6e21f5a0979` — segunda forma do arquivo: a primeira (`04f0d93f...931b8555`) foi recusada na entrega pela porta `CODIGO_SEM_INTERFACE` e reorganizada em funcoes exportadas; a saida da segunda forma e identica byte a byte a `conferencia_volta2.txt` (`node codigo/confere_varredura.js \| diff - tabelas/conferencia_volta2.txt` nao devolve nada) |
| `outbox/tabelas/conferencia_volta2.txt` (novo) | `sha256sum` | `67e392d0085894c57c750a6d654a70b044f4b0a8c16c983903929f4bf3c4c140` |

`outbox/propostas.md`, contra a fotografia do bundle: `grep -c '^### '` devolve `3` antes e
`3` depois; `diff` das linhas 1 a 10 (front matter) nao devolve nada; `diff` do arquivo
inteiro devolve `0` linhas removidas e `10` acrescentadas (a nota datada do topo).

Preflight: `npm run research:preflight`, rodado depois de todas as edicoes acima e antes da
transicao para `resultado_entregue`, devolve `[RESEARCH] PASSOU: 6915 documentos, 6915 IDs`.
Diferente da secao 12, esta linha foi escrita ANTES da transicao; se o preflight de
encerramento divergir, a divergencia vai no motivo da transicao e no relato da rodada, e nao
em edicao posterior desta entrega.
