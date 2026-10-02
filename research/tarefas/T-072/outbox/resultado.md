---
id: RES-T-072
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-072
papel_executor: agente-cientifico
ator: agente-1
criado_em: 2026-08-24
atualizado_em: 2026-10-02
estado_execucao: passou
rigor_alcancado: R2
---

# RES-T-072 — o gargalo ganha limiar proprio, e a grandeza nao e `media_horas`

> **Nota de reescopo, 2026-10-02.** Esta entrega foi reescopada pela saida 2 do menor conserto
> de `RC-T-072` (transportada por `OP-371`): a alegacao de complementaridade com `fila-parada`
> foi retirada da secao 4, a secao 8 passou a descrever o unico disparo fora da amostra como
> lote de destravamento e nao como taxa, e `gargalo-espera-recente` desce a severidade `baixa`,
> fora de `EMITEM` — **por enquanto so na copia** `outbox/codigo/retrospectiva.js`; o fonte
> vivo continua com `media`. O titulo acima e o de 2026-08-24 e fica como registro: depois do
> reescopo o limiar existe, mas o achado e registro impresso e nao gatilho acionavel. O
> antes/depois, os comandos e o que nao foi feito estao na secao 14. **Nenhuma medicao foi
> refeita nesta volta.**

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
`(T - W, T]`. Uma propriedade, por construcao:

1. o denominador conta so fechamentos da janela, entao **nao cresce com a historia** — que e
   exatamente o defeito de `media_horas` (`total_ms / passagens`, `retrospectiva.js:115`).

> **Propriedade 2 retirada em 2026-10-02** (reescopo de T-072; saida 2 do menor conserto de
> `RC-T-072`, transportada por `OP-371`). A redacao de 2026-08-24 listava aqui uma segunda
> propriedade: a exclusao do intervalo aberto de tarefa viva tornaria esta medida
> *complementar*, e nao sobreposta, ao achado `fila-parada`. **Essa alegacao esta retirada.**
> O achado 1 de `RC-T-072`, de `agente-3`, mostra por que ela nao vale: o intervalo aberto de
> uma tarefa represada vira intervalo fechado no instante em que ela e destravada, e entra
> inteiro na janela recente ali. `fila-parada` ve a tarefa enquanto ela esta presa;
> `gargalo-espera-recente` a ve quando ela e solta — nas palavras do parecer, a segunda e eco
> atrasado e concentrado da primeira. O que permanece e so a descricao do calculo (o numerador
> conta passagens fechadas), sem leitura de complementaridade e com a assimetria que a secao
> 12 item 7 declara. O texto retirado esta em `outbox/tabelas/resultado-diff.txt` e na copia
> congelada `bundle/arquivos/research/tarefas/T-072/outbox/resultado.md`, linhas 126 a 130
> (`sed -n '126,130p'`).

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

## 8. Fora da amostra — um disparo, cuja janela e um lote de destravamento e nao uma taxa

> **Secao reescrita em 2026-10-02** pelo reescopo de T-072 (saida 2 do menor conserto de
> `RC-T-072`, transportada por `OP-371`). A tabela e a saida citada abaixo sao as de
> 2026-08-24 e **nao foram recomputadas**; o que mudou e a leitura do disparo. Todo numero
> acrescentado nesta secao vem de `RC-T-072` achado 1, medido por `agente-3` em 2026-08-24 com
> replay proprio, e esta atribuido a ele: esta volta nao mediu nada. A redacao anterior esta
> em `outbox/tabelas/resultado-diff.txt`.

O alarme ja calibrado foi avaliado, em 2026-08-24, em cinco instantes que **nao** sao pontos
pre-registrados, as 12:00Z de 20 a 24/ago, sempre sobre o estado que era o gargalo naquele
instante:

| instante | gargalo | cumulativa | recente 2d | `n` | `r` | dispara |
|---|---|--:|--:|--:|--:|---|
| 20/ago 12:00Z | `criada` | 17h | 4,6h | 18 | 0,27 | nao |
| 21/ago 12:00Z | `criada` | 15h | 1,2h | 23 | 0,08 | nao |
| 22/ago 12:00Z | `criada` | 14,4h | 1,7h | 20 | 0,12 | nao |
| 23/ago 12:00Z | `contexto_pendente` | 15,7h | 9,8h | 6 | 0,62 | nao |
| 24/ago 12:00Z | `contexto_pendente` | 19,4h | — | 0 | — | nao |

**Cinco amostras diarias seguidas em silencio.** E a medicao viva de 2026-08-24, por
`node research/ferramentas/retrospectiva.js --json true`, **disparou**:

    A espera recente em 'contexto_pendente' esta 2.72x acima da propria media historica:
    53h por passagem fechada nos ultimos 2 dia(s) (14 fechamentos) contra 19.5h de media
    cumulativa em 125 passagens.

Este e um **ponto NOVO** (instrucoes da rodada 1, item 4): nao substitui nenhum dos oito, e o
criterio de morte foi respondido na secao 6 sobre os oito. E o **unico disparo fora da
amostra** que esta entrega tem.

**Esse disparo e um lote de destravamento, e nao uma taxa.** `RC-T-072` achado 1 (`agente-3`)
listou as 14 passagens que compoem os 53h, com o mesmo criterio de janela do codigo, e mediu a
forma da distribuicao, que a rodada 1 desta entrega nao tinha medido:

- **media 53,0h, mediana 0,05h**;
- oito das 14 passagens esperaram `<= 0,1h` e seis esperaram `>= 115,7h`; nenhuma ficou entre
  0,1h e 115,7h;
- quatro das seis longas entraram no estado no mesmo segundo, `2026-08-19T12:10:00`
  (milissegundos `.155`, `.299`, `.335`, `.379`) — carimbo de lote, nas palavras do parecer;
- as seis longas saem em 3h24 de 24/ago, entre 18:24 e 21:48;
- a razao sobre a mediana e `r_mediana = 0,003` (0,05h contra 19,6h), contra o limiar de 1,5;
- a passagem #14 da lista e a propria `T-072` (115,7h). O parecer registra que sem ela a media
  cai a 48,2h e `r = 2,46`, isto e, o disparo sobrevive, e nao usa a autoinclusao como
  fundamento do achado.

A leitura que o parecer sustenta, e que esta entrega passa a adotar: a media de 53h nao mede
que quem passou por `contexto_pendente` naquela janela esperou mais do que a historia — a
mediana diz que quem passou esperou 0,05h. Ela mede o **tamanho do represamento que acabou de
ser liberado**: seis tarefas presas desde 19 e 20/ago foram soltas numa tarde, e o alarme
acendeu **depois** que o represamento foi resolvido, nao enquanto ele existia. A mesma
explicacao da conta, segundo o parecer, do silencio nos instantes diarios anteriores: nao houve
destravamento em lote neles.

Duas frases da redacao de 2026-08-24 ficam retiradas como apoio. *"A grandeza cumulativa nao
teria acendido"*: o fato registrado na saida acima (media cumulativa de 19.5h) permanece, mas
ele nao mostra que o alarme mede espera recente, porque o que acendeu foi um lote. E a
apresentacao do ponto vivo como evidencia fora da amostra a favor do gatilho: dos seis
instantes desta secao, cinco sao silencio e um e lote. **Esta entrega nao tem nenhum disparo
fora da amostra que seja taxa.**

O que **nao** esta afirmado aqui: que as janelas dos oito pontos de calibracao sejam lote. O
mesmo parecer mediu a mediana de cada uma das oito e ela acompanha a media
[relato: `RC-T-072`, secao "Contrato e execucao", linhas 53 e 54 da copia congelada, por
`grep -n '48,4'`]: medianas 8,5 / 8,5 / 48,4 / 43,3 / 30,9 / 28,9 / 16,5 / 6,9 [relato: RC-T-072]
contra as medias 9,6 / 10,1 / 41,8 / 32 / 26,9 / 27,4 / 20,7 / 14,8 da secao 6 [relato: RC-T-072].
Entao ali a serie e taxa e a contagem de 3 em 8 da secao 6 nao e alcancada. O defeito e que o
gatilho, como esta, nao distingue os dois regimes — e por isso o reescopo o tira de `EMITEM`
ate que a condicao de forma exista (secao 14).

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

> **Ressalva de 2026-10-02 (reescopo de T-072).** O item 4 e o paragrafo acima registram a
> escolha de 2026-08-24 e ficam como historico. O reescopo desfaz essa escolha: o achado desce
> a `severidade: baixa`, fora de `EMITEM`, e fica como registro impresso, como
> `gargalo-por-estado` — deixa de ser "o que acusa". **Isso esta feito so na copia**
> `outbox/codigo/retrospectiva.js`. O fonte vivo continua com `severidade: "media"` (comando
> na secao 14.4), entao, ate a copia ser aplicada por quem o fluxo autoriza, a consequencia
> descrita acima **continua valendo no vivo**: uma execucao com `--emitir true` em que o achado
> dispare abre oportunidade. O sha256, o tamanho e a contagem de insercoes citados no inicio
> desta secao sao do fonte de 2026-08-24; o fonte de hoje e outro (secao 14.3).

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

**Ressalvas e limitacoes acrescentadas em 2026-10-02 (reescopo de T-072).** Os itens 1 a 6
acima sao o registro de 2026-08-24 e nao foram reescritos. Nenhum numero abaixo foi medido
nesta volta: todos vem de `RC-T-072`, de `agente-3`.

- **Sobre o item 1.** "A unica evidencia fora da amostra sao os seis instantes da secao 8":
  desses seis, cinco sao silencio e o unico disparo e um lote de destravamento (secao 8). A
  entrega nao tem evidencia fora da amostra de que o gatilho acende sobre taxa.
- **Sobre o item 2.** "Quem acusa nivel absoluto e `fila-parada`" nao deve ser lido como
  complementaridade entre os dois achados: essa alegacao foi retirada da secao 4.
- **Sobre o item 3.** "Uma tarefa parada indefinidamente [...] jamais entra na grandeza" vale
  so enquanto ela esta parada. No instante em que e destravada, a passagem fecha e entra
  inteira na janela recente — e o mecanismo do lote da secao 8. "A cobertura depende de
  `fila-parada`" descreve um vao, nao uma divisao de trabalho que funcione.

7. **O numerador exclui intervalo aberto e o denominador o inclui** (`RC-T-072` achado 2,
   `maior`). `media_recente_horas` conta so passagens fechadas; `media_horas` e
   `total_ms / passagens`, e o bloco de `medirVazao` que trata tarefa viva soma o intervalo
   aberto ao numerador e ao denominador da cumulativa. A razao `r` compara, portanto, duas
   populacoes diferentes, e a secao 4 so declarava a exclusao do lado do numerador. O parecer
   mediu, em 2026-08-24, que no gargalo `contexto_pendente` 47,1% da soma cumulativa era [relato: RC-T-072 achado 2, linha 134 da copia congelada]
   intervalo aberto e que a razao publicada (2,71) era menor que a simetrica (4,63) [relato: RC-T-072 achado 2, linha 134]; que
   `reivindicada` ficava muda com a publicada (1,42) e dispararia com a simetrica (2,73) [relato: RC-T-072 achado 2, linha 138]; e
   que nos oito pontos de calibracao o gargalo e `criada`, com 0,0% de intervalo aberto, de
   modo que as duas razoes coincidem ali e o 3 em 8 nao muda. O vies torna o alarme menos
   sensivel quanto mais tarefa viva presa houver no estado. **Tratado so como limitacao
   declarada**: o conserto de uma linha no denominador que o parecer oferece muda a medicao, e
   o reescopo proibe mudar medicao.
8. **O texto que o achado emite afirma sobre "quem passou pelo estado" o que a media nao
   sustenta** (`RC-T-072` achado 4, `menor`). Na janela de 24/ago, oito dos 14 que passaram
   esperaram `<= 0,1h`. O texto **nao foi alterado** — o reescopo proibe tocar o texto do
   achado — e continua sendo impresso, agora sob severidade `baixa` na copia. Nao tratado no
   codigo; fica como limitacao.
9. **O replay que produziu as secoes 4 a 9 nao esta no repositorio nem na entrega**
   (`RC-T-072` achado 3, `menor`). **Nao tratado.** O conserto que o parecer oferece e colar o
   fonte num apendice; o programa foi escrito em diretorio temporario em 2026-08-24 e nao esta
   no bundle desta volta, e reescreve-lo seria codigo novo de medicao, que o reescopo proibe.
   O parecer registra que reimplementou o metodo em cerca de 40 linhas a partir da prosa da
   secao 4 e reproduziu os 16 valores da secao 6.

## 13. Preflight

`npm run research:preflight` → `[RESEARCH] PASSOU: 3509 documentos, 3509 IDs`. Nao falhou por
nada que eu escrevi, e nao falhou por outra coisa.

Registro de 2026-08-24. O preflight da volta de 2026-10-02 esta na secao 14.9.

## 14. Reescopo de 2026-10-02 — antes/depois, comandos, e o que NAO foi feito

Volta de execucao de `agente-1` sobre `bundle:5540a563-bf6f-4305-b958-6969fa5c720f`. Objetivo
de `tarefa.md`: aplicar a saida 2 do menor conserto de `RC-T-072`. Os caminhos abaixo sao
relativos a `research/tarefas/T-072/`, salvo quando comecam por `research/`.

**Nenhuma medicao foi refeita.** `retrospectiva.js` nao foi executado, nenhum replay foi
rodado, e janela, limiar, estatistica, valores e codigo de medicao nao foram alterados. Todo
numero de fluxo acrescentado nesta volta as secoes 4, 8 e 12 e transcricao de `RC-T-072`,
medido por `agente-3`. Os unicos comandos rodados sao de conferencia de arquivo: `sha256sum`,
`wc`, `grep`, `diff`, `node --check`, `git apply --check` e `patch` em arvore descartavel.

### 14.1 Aceite e criterio de morte, conferidos antes de editar

Aceite: `sha256sum` sobre os 9 arquivos de `bundle/arquivos/` devolveu os mesmos valores da
coluna `frozen_sha256` de `bundle/prova-contexto.md`; `bundle/contexto.md` e `bundle/tarefa.md`
devolveram os digests do cabecalho da prova.

O criterio de morte de `tarefa.md` manda nao alterar nada se as tres condicoes ja estiverem
satisfeitas. As tres foram medidas no bundle e **nenhuma estava satisfeita**:

| condicao | comando | saida |
|---|---|---|
| propriedade 2 ja retirada | `grep -n 'complementar' bundle/arquivos/research/tarefas/T-072/outbox/resultado.md` | linha 130, ainda afirmando que as duas medidas ficam complementares |
| secao 8 ja classifica o disparo como lote de destravamento | `grep -n 'destravamento\|represa\|mediana'` no mesmo arquivo | zero linhas; `grep -n 'lote'` devolve so a linha 278, da secao 9.1, sobre outra coisa |
| achado ja em `baixa`, fora de `EMITEM` | `grep -n 'chave: "gargalo-espera-recente"\|const EMITEM' bundle/arquivos/research/ferramentas/retrospectiva.js` | linha 718 com `severidade: "media"`; linha 788 com `new Set(["alta", "media"])` |

Tentativa de refutar a propria leitura: `grep -c 'chave: "gargalo-espera-recente"'` no fonte
congelado devolve 1, entao nao ha segunda definicao do achado em outro ponto; e os `grep` da
tabela cobrem o arquivo inteiro da entrega, nao so as secoes 4 e 8, entao nao havia ressalva
da propriedade 2 em secao posterior. Denominador: zero para estes literais, e nao "nenhuma
frase equivalente em outra redacao". **O criterio de morte nao disparou**; o conserto era
devido.

### 14.2 Alvo 1 — `outbox/resultado.md`

Antes: `sha256sum outbox/resultado.md` devolveu
`3b992aa872543aefd6188039e9d8ae84cb52821b8b290c5d32a62ad564a3081f`, igual ao da copia
congelada e ao valor do item A das instrucoes. Editado no lugar. O antes/depois completo,
por `diff -u` contra a copia congelada, esta em `outbox/tabelas/resultado-diff.txt`. O que
mudou:

- front matter: `atualizado_em`;
- nota de reescopo abaixo do titulo;
- **secao 4**: a propriedade 2 saiu da lista, e no lugar ha a nota datada dizendo o que foi
  retirado e por que;
- **secao 8**: titulo e leitura reescritos; a tabela dos cinco instantes e a saida citada do
  disparo nao mudaram;
- **secao 10**: ressalva datada sob "Consequencia declarada da severidade";
- **secao 12**: ressalvas datadas aos itens 1, 2 e 3, e os itens novos 7, 8 e 9;
- **secao 13**: uma linha de remissao; **secao 14**: nova.

A secao 1 e os valores medidos das secoes 2 a 7 e 11 nao foram tocados. O sha256 final deste
arquivo e o de `resultado-diff.txt` nao podem estar escritos aqui dentro (um depende do outro
e os dois dependem deste texto); vao no motivo da transicao de entrega.

### 14.3 Alvo 2 — `outbox/codigo/retrospectiva.js`, copia corrigida, e o diff

Base: `bundle/arquivos/research/ferramentas/retrospectiva.js`, sha256
`aa59305547cf940f7ec0a87effcb3713178c477e19802cdbd6682323a759e45e`, 1300 linhas e 83241 bytes
(`sha256sum`, `wc -lc`). A copia foi gerada por programa a partir desses bytes, com cada troca
exigindo exatamente uma ocorrencia do trecho de origem.

Depois: sha256 `193cf91a163b7f206cd374e2af4761ca90ade24edc702f8e4c1af94f058acfba`, 1305 linhas
e 83671 bytes (`sha256sum`, `wc -lc`).

Diff: `outbox/tabelas/retrospectiva-diff.txt`, gerado por `diff -u --label
a/research/ferramentas/retrospectiva.js --label b/research/ferramentas/retrospectiva.js
<base> <copia>`. Contagens sobre ele: `grep -c '^@@'` devolve 2 hunks, `grep -c '^-[^-]'`
devolve 2 linhas removidas, `grep -c '^+[^+]'` devolve 7 acrescentadas; `diff <base> <copia> |
grep -c '^[<>]'` devolve 9. Sao tres alteracoes, e nenhuma fora do que o item C das
instrucoes autoriza:

1. **a troca pedida** — na linha da definicao do achado (718 na base, 723 na copia),
   `severidade: "media"` virou `severidade: "baixa"`. Nada mais muda nessa linha: `chave`,
   `tipo`, `papel_alvo` e `dono` sao os mesmos;
2. **comentario vizinho** — cinco linhas de comentario acrescentadas imediatamente antes de
   `const gr = m.vazao?.gargalo;`, dizendo que a severidade e `baixa`, fora de `EMITEM`, pelo
   reescopo (`OP-371`, saida 2 de `RC-T-072`), e que janela, limiar, condicao e texto nao
   mudaram;
3. **`atualizado_em`** do bloco `research-meta`, de `2026-09-07` para `2026-10-02` — declarado
   aqui e visivel no primeiro hunk do diff.

`EMITEM` nao foi editado: `grep -n 'const EMITEM'` devolve a linha 788 na base e a 793 na
copia, ambas `const EMITEM = new Set(["alta", "media"]);`, e o uso (`EMITEM.has(achado.severidade)`,
812 na base e 817 na copia) tambem nao aparece no diff. E a troca da severidade que tira o
achado de `EMITEM`, porque `EMITEM` e conjunto de severidades.

Conferencias:

- `node --check outbox/codigo/retrospectiva.js` saiu com 0;
- o diff aplica: numa arvore descartavel contendo so a base, `git apply --check -p1` saiu com
  0 e `patch -p1` saiu com 0, e o `sha256sum` do arquivo resultante devolveu `193cf91a...`, o
  mesmo da copia;
- regenerar o diff pelo comando acima e passar por `sha256sum` devolve
  `95776ac226fa3980844f2e7f5b4ca8e4ac2530839cb214195c0d833c5c9415a5`, igual ao do arquivo
  gravado;
- interface: `grep -c 'module\.exports ='` e `grep -c 'require\.main === module'` devolvem 1
  cada na copia. Sao as mesmas linhas do original; **nenhum ajuste de interface foi
  necessario** e nenhum foi feito.

### 14.4 O fonte vivo continua como estava, e a aplicacao esta pendente

**`research/ferramentas/retrospectiva.js` NAO foi escrito nesta execucao.** Em
`2026-10-02T17:33Z`, `sha256sum research/ferramentas/retrospectiva.js` devolveu
`aa59305547cf940f7ec0a87effcb3713178c477e19802cdbd6682323a759e45e` — igual a base — e
`grep -n 'chave: "gargalo-espera-recente"\|const EMITEM'` nele devolveu a linha 718 com
`severidade: "media"` e a 788 com `new Set(["alta", "media"])`.

Portanto, sem atenuar: **o alarme no ar e o mesmo de antes desta volta.** O achado continua em
`media`, dentro de `EMITEM`, e a consequencia que `OP-371` mede — um destravamento em lote que
acenda o achado abre oportunidade numa execucao com `--emitir true` — continua valendo ate a
copia ser aplicada.

Aplicar e ato de quem o fluxo autoriza a escrever ferramenta, e **nao foi feito**: `tarefa.md`
pede a edicao "em `research/ferramentas/retrospectiva.js`", o papel `agente-cientifico`
(secao 10) proibe escrever fora da `outbox/`, e o item B das instrucoes resolve o conflito
pela leitura conservadora. Esta entrega cumpre a parte do objetivo que o papel alcanca (o
conserto escrito, verificavel e aplicavel) e deixa declarada a parte que nao alcanca. A
pendencia vai como proposta em `outbox/propostas.md`, para nao morrer dentro desta pasta.

Para quem aplicar: (1) conferir o sha256 do vivo contra `aa593055...a759e45e`; (2) se bater,
aplicar o diff com `patch -p1` a partir da raiz, ou copiar o arquivo — os dois dao o mesmo
resultado, medido em 14.3; (3) **se o vivo tiver divergido de novo, aplicar o diff e nao a
copia inteira**, para nao sobrescrever edicao alheia — a familia que `OP-408` mede; (4) rodar
a suite `research/testes/operacao.test.js`.

### 14.5 Limitacoes desta volta

1. **Nenhum teste de comportamento foi possivel.** A copia nao e executavel a partir da
   outbox: `grep -c 'require("\./'` devolve 5 nela, e esses caminhos resolvem para a pasta de
   ferramentas. A suite `research/testes/operacao.test.js` nao esta no bundle e so pode ser
   rodada por quem aplicar a copia ao vivo. A montagem mediu zero linhas para os literais
   `gargalo-espera-recente` e `EMITEM` nesse arquivo de testes (instrucoes, item A); isso nao
   e "nenhum teste depende da severidade", e esta volta nao tem como dizer se algum depende.
2. **"Registro impresso" e leitura, nao teste.** Lendo as linhas 1198 e 1289 da copia (1193 e
   1284 da base), a projecao e o console imprimem todo achado da lista com
   `${x.severidade}`, sem filtro por severidade na propria linha; lendo a 817, o filtro por
   `EMITEM` esta so em `emitir`. Parece, por leitura, que o achado em `baixa` continua
   impresso e deixa de abrir oportunidade. Nao foi executado.
3. **Ambiguidade nao decidida: o campo `tipo`.** `tarefa.md` diz "manter
   `gargalo-espera-recente` apenas como registro de severidade baixa". O campo `tipo` do
   achado continua `"defeito"`; o vizinho `gargalo-por-estado` usa `tipo: "registro"`. Se
   "registro" pede tambem `tipo: "registro"`, isso **nao foi feito**: `tarefa.md` nomeia a
   severidade e `EMITEM`, nao o `tipo`, e as instrucoes mandam declarar em vez de editar.
4. **Comentario e texto que ficaram como estavam.** O comentario anterior a definicao ainda
   diz que este achado "decide se ele e defeito", e o texto emitido ainda afirma sobre "quem
   passou" (secao 12 item 8). O primeiro nao afirma severidade `media` e nao foi tocado; o
   segundo e proibido pelo reescopo.
5. **Achados nao bloqueantes de `RC-T-072`**: o 2 recebeu limitacao textual (secao 12 item 7);
   o 4 recebeu limitacao textual e nao foi tratado no codigo (item 8); o 3 **nao foi tratado**
   (item 9).
6. **O reescopo desiste do alarme como gatilho.** A saida 1 do parecer (condicao de forma no
   gatilho) continua nao feita; `OP-371` a descreve.

### 14.6 `OP-408`

O fato que toca o criterio de morte de `OP-408` — o congelado novo difere do antigo em uma
linha da definicao do achado, o campo `papel_alvo`, e nao em `EMITEM` — foi levado a
`outbox/propostas.md` como oportunidade. Esta entrega nao conclui se o criterio disparou e nao
edita `OP-408`; quem decide e o curador.

### 14.7 Estado de execucao

`estado_execucao: passou` no front matter passa a significar, para esta volta, **apenas** que
a execucao do reescopo satisfez o que o papel autoriza e que o criterio de morte de `tarefa.md`
nao disparou. Nao significa que o conserto esta no ar (14.4), nao e hipotese provada e nao e
claim. `rigor_alcancado: R2` e o da rodada de 2026-08-24 e nao foi reavaliado: esta volta nao
mediu nada, e a secao 8 reescrita retira o apoio fora da amostra que a rodada 1 apresentava —
se isso muda o rigor e julgamento do `revisor-critico`, nao desta entrega.

### 14.8 A estrutura abstrata deste resultado se aplica a outra frente?

**Sim**, como hipotese. *Estrutura:* uma media de janela sobre intervalos **fechados** recebe
de uma so vez, no instante do fechamento, todo intervalo que estava aberto; uma liberacao em
lote aparece como pico de media depois que a causa acabou, e a media sozinha nao separa taxa
de lote — a forma (mediana, maximo) separa. *Frentes candidatas:* as duas tarefas que nasceram
desta entrega, `T-105` (varrer todos os estados) e `T-106` (calibrar a janela fora da amostra),
que usam a mesma grandeza; e, por leitura do fonte congelado, qualquer outra media por janela
ou por passagem em `retrospectiva.js`. *Custo real de testar:* baixo segundo o parecer — os
`dt` ja passam pelo laco que acumula a soma, e a mediana sai de guardar o vetor. *Risco de
falsa analogia:* nos oito pontos de calibracao o parecer mediu mediana acompanhando a media,
entao o regime de lote pode ser raro e especifico do destravamento de 24/ago; e as duas
tarefas nao estao neste bundle, de modo que nao se sabe aqui se ja tratam a forma.
Transferencia gera hipotese, nao prova.

### 14.9 Digests dos artefatos e preflight

Convencao LF (papel, secao 6): `grep -c $'\r'` devolve 0 nos quatro arquivos textuais da
outbox, entao os bytes em disco ja sao LF e os digests abaixo sao sobre eles.

| artefato | sha256 | fonte |
|---|---|---|
| `outbox/codigo/retrospectiva.js` | `193cf91a163b7f206cd374e2af4761ca90ade24edc702f8e4c1af94f058acfba` | `sha256sum` |
| `outbox/tabelas/retrospectiva-diff.txt` | `95776ac226fa3980844f2e7f5b4ca8e4ac2530839cb214195c0d833c5c9415a5` | `sha256sum` |
| `outbox/resultado.md`, `outbox/tabelas/resultado-diff.txt`, `outbox/propostas.md` | no motivo da transicao para `resultado_entregue` | `sha256sum`, rodado depois de fechar este texto |

Preflight desta volta: resultado no motivo da transicao de entrega, pela mesma razao — ele
roda sobre este arquivo ja fechado.
