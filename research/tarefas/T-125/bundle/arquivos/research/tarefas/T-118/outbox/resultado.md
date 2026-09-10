---
id: RES-T-118
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-118
papel: agente-cientifico
ator: agente-2
criado_em: 2026-08-27
atualizado_em: 2026-08-27
---

# RES-T-118 — as 14 grades em que C1 muda a selecao sobrevivem quando C3 maximiza Q em vez de A?

## 0. Aceite do bundle (papel, secao 1)

Aceito. Conferido, item a item da secao 1 do papel:

- **digest do bundle**: `prova-contexto.md` publica `contexto_sha256`
  `93c12b45111b42d9448b0106210aab8e5939a85e64f3b196bdc72588a8e97fb9` sobre 52 arquivos
  congelados, `954.765 B` de um limite de `1.000.000`, **zero referencias nao resolvidas**;
- **um objetivo**: recomputar as 25 grades maximizando `Q` e reportar a intersecao com as 14
  positivas sob `A`. Um objetivo, duas saidas do mesmo replay;
- **criterio de morte**: presente em `tarefa.md`, e as Instrucoes secao 6 pre-registram qual das
  suas duas leituras governa (ver secao 1.7);
- **inputs acessiveis**: a cadeia congelada esta em
  `bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv` e o instrumento
  em `bundle/arquivos/research/tarefas/T-116/outbox/codigo/medir-c1-selecao.js`;
- **outbox declarada**: `bundle/outbox/MANIFESTO.md` lista `resultado.md` como obrigatoria e
  `codigo/*.js`, `tabelas/*.txt`, `tabelas/*.csv`, `propostas.md` como opcionais;
- **conflito bloqueante aberto**: **nao ha nenhum contra T-118**. Ha dois contra ancestrais, e
  o custo deles esta na secao 1 e nao nas limitacoes — ver logo abaixo.

### 0.1 O que este resultado deve a pareceres bloqueantes abertos, dito antes de qualquer numero

`C1` — o filtro que esta tarefa aplica sem alterar — e definido em `RES-T-106` secao 1.4, uma
entrega sob `RC-T-106`, **bloqueante e aberta**. O piso `10` de `C1` vem de `RES-T-072`, uma
entrega sob `RC-T-072`, **bloqueante e aberta**. **Se qualquer um dos dois pareceres derrubar a
sua origem, o filtro que este resultado aplica muda de definicao e este resultado cai junto.**
Nao e ressalva de rodape: e a condicao de validade de tudo o que vem abaixo.

E ha um terceiro custo, este contra o **conjunto de referencia** e nao contra o filtro:
`RC-T-116` achado 1 (`maior`, **aberto**) mede que a contagem de `14` grades positivas sob `A`
e um numero do piso `10` e nao e robusta a um degrau — `9` grades no piso 9, `14` no 10, `15`
no 11 —, e que **5 das 14** (`G3`, `S11`, `S15`, `S17`, `S22`) tem `mediana_t n` do argmax
exatamente `9`. Eu **nao varro o piso** (isso e `T-119`) e fixo `10`. O `14` do meu objetivo e
do meu criterio de morte herda essa fragilidade inteira.

## 1. Pre-registro — escrito e congelado ANTES do primeiro numero

### 1.1 O que eu ja vi, e por que a minha predicao vale pouco

Declaro isto primeiro porque ele desconta tudo o que vem depois, e as Instrucoes secao 5 o
obrigam.

**As duas metades da resposta estao publicadas em duas tabelas deste bundle**, e eu li as duas
durante a montagem, que fui eu quem fez (etapa 0 do papel):

- `RES-T-114` secao 3 publica o **argmax de `Q`** e o segundo colocado nas 25 grades;
- `RES-T-116` secao 3 publica o **conjunto admissivel por `C1`** nas 25 grades.

Cruzar as duas colunas da o resultado desta tarefa sem replay nenhum. **Eu nao as cruzei** — e
nao poderia excluir nenhuma das duas do bundle, porque uma e o ground truth de `Q` e a outra
define o objeto. Registro, entao, o que sobra de honesto e o que nao sobra:

- **nao sobra**: a predicao 1.2 como aposta arriscada. Ela e derivavel por consulta, e um leitor
  faz bem em nao lhe dar peso nenhum. Eu a escrevo porque predicao nao registrada vale zero, e
  nao porque ela me credite;
- **sobra**: o replay a partir da cadeia congelada, o ground truth no output, o modelo nulo, e a
  cacada de anomalia. **O cruzamento das duas tabelas publicadas e CROSS-CHECK, e cada
  divergencia contra ele e anomalia** (papel, secao 7) — nunca a medicao, e nunca a licenca
  para escolher a tabela que fecha.

Esta e a mesma forma de contaminacao que `RES-T-116` secao 1.9 declarou, e declaro pelo mesmo
motivo.

### 1.2 Hipotese (papel, secao 2)

**Hipotese.** Se a interacao entre `C1` e a selecao medida em `RES-T-116` for artefato da regua
— isto e, do minimo de `A` cair no piso de resolucao de `horas()` —, entao ao trocar a
estatistica maximizada de `A` para `Q = P75/P25`, mantendo `C1`, o piso, as grades e a cadeia
fixos, as 14 grades positivas **nao se reproduzem**; **porque** `A` e uma razao de **extremos** e
`0,1 h` e o menor valor nao nulo que `horas()` devolve, de modo que uma janela que apanha um
unico fechamento quase instantaneo tem `A = 10 x max_t s` por construcao do instrumento,
enquanto `Q` e uma razao de **quantis** e o quartil inferior de uma serie de 5 pontos nao e
movido por um unico minimo.

**Predicao (P1).** Ao rodar o replay das 25 grades com a ordenacao por `Q`, a intersecao entre
`POS_A` e `POS_Q` fica em **11 ou menos**.

**Predicao (P2), e esta e mais fina e pode errar contra mim mesmo dado o que eu ja vi.** A
sobrevivencia se separa pelo mecanismo: das 14, as **11 com `min_t s = 0,1`** (`G3`, `S8`, `S9`,
`S10`, `S11`, `S12`, `S13`, `S14`, `S15`, `S16`, `S17` — `RES-T-116` secao 7.1, reconferidas em
`RC-T-116` achado 2) caem em maioria, e as **3 sem o piso** (`S6` e `S7` com `min_t s = 1,0`,
`S22` com `8,0`) sobrevivem em maioria. Registro P2 sabendo que ela e a que tem chance real de
me contradizer: se a separacao nao for por `min_t s`, o mecanismo que eu declarei nao e o
mecanismo.

**Rigor pretendido: R2.** Uma cadeia congelada, uma configuracao, replay determinista mais um
nulo por permutacao. Nao sobe: nao ha segunda fonte de dados nem implementacao independente
nesta tarefa.

### 1.3 A grandeza que decide, declarada agora e nao depois

Sobre o eixo `W` ordenado `0,5 < 1 < 2 < 3 < 5 < 7 < 10`, para cada uma das 25 grades:

- `s(W,t) = media_recente_horas` da janela `W` no estado que e `vazao.gargalo` no instante `t`
  (leitura top-1 movel, `RES-T-106` secao 1.6);
- `Q(W) = P75/P25` sobre os `s(W,t)` nao nulos, quantil tipo 7 (`RES-T-107` secao 1.3);
- `C1` admite `W` sse `mediana_t n(W,t) >= 10`, mediana sobre **todos** os instantes da grade,
  inclusive os de `n = 0`;
- **`argmax_Q`** = o `W` de maior `Q`, empate pelo `W` **menor** (`C3`, `RES-T-106` secao 1.4:
  *"Empate: `W` menor"*);
- **`POS_Q`** = as grades em que `argmax_Q` e **inadmissivel** por `C1`;
- **`POS_A`** = as 14 grades em que `argmax_A` e inadmissivel por `C1`, de `RES-T-116` secao
  3.1, **tomadas como dado de entrada e nao remedidas como resultado**: `G3`, `S6`, `S7`, `S8`,
  `S9`, `S10`, `S11`, `S12`, `S13`, `S14`, `S15`, `S16`, `S17`, `S22`. O programa **recomputa**
  `POS_A` do zero e **confere** contra essa lista; divergencia e anomalia, nao correcao.

### 1.4 O ARREDONDAMENTO de `Q`, decidido antes de olhar

`calcularQ` (linha 137 do instrumento) devolve `Q` em precisao **cheia**; o ground truth e
`medicao.txt` de T-114 publicam `Q` a **duas** casas. A assimetria com `A` e real: `medirGrade`
ja arredondava `A` a uma casa **dentro** do instrumento (`Around`), enquanto para `Q` o
arredondamento e so de impressao.

**GOVERNA a precisao CHEIA.** A razao, escrita antes de ver divergencia: `ordenarPor` — a funcao
publicada, a que `RES-T-114` usou para produzir a coluna `argmax` que e o meu cross-check —
opera sobre o campo cheio. Adotar a forma de duas casas como governante seria trocar o objeto
publicado por um objeto novo no meio de um replay. **Reporto a ordenacao por `Q` a duas casas
ao lado, e a contagem de grades em que os dois argmax divergem.** Se divergirem, a divergencia
vai dita e nao escolhida.

`RES-T-116` secao 7.4 mede que para `A` as duas formas nunca divergiram em 25 grades. Isso e
sobre `A` e **nao transfere**: `A` arredondado a uma casa cria empates que `Q` cheio nao tem, e
`Q` a duas casas cria empates que `A` a uma nao tem. Sao objetos diferentes.

### 1.5 As bordas, declaradas antes de olhar

1. **`Q` infinito** (`p25 = 0`): `calcularQ` devolve `Infinity` e `ordenarPor` filtra por
   `Number.isFinite`, isto e, **o `W` e removido da ordenacao e nao pode ser argmax**.
   **Decisao pre-registrada:** GOVERNA a leitura literal do instrumento (removido), porque e a
   que produziu a coluna publicada que eu confiro. Se ocorrer, reporto como anomalia e publico
   tambem a leitura (β) em que `Infinity` e o maximo, com a lista de grades afetadas.
   `RES-T-114` secao 7.4 registra que `Q` nunca foi infinito nas 25 grades e `RES-T-116` secao
   7.5 que `min_t s = 0` nao ocorreu — **se a borda nao ocorrer, eu digo que ficou sem uso**, em
   vez de deixar a convencao parecer que trabalhou;
2. **`Q` nulo** (`m = 0`, nenhum `s` nao nulo): o `W` fica fora da ordenacao, pela mesma linha de
   `ordenarPor`. Mesma decisao, mesmo relato;
3. **`C1` reprova os sete `W`** (grade degenerada): nao existe argmax admissivel e a grade **nao
   conta em `POS_Q`** — contar seria fazer o criterio de morte deixar de disparar por vacuidade.
   Reporto separadamente. `RES-T-116` secao 3 mede que isso **nao ocorreu** com `C1` fixo;
4. **`C1` admite os sete `W`** (grade saturada): o argmax e sempre admissivel, logo a grade
   **nunca** entra em `POS_Q`. `RES-T-116` secao 3 mede **5** saturadas — `G1`, `S18`, `S19`,
   `S20`, `S21`. Como `C1` nao mudou, **essas mesmas 5 tem de reaparecer**: se nao reaparecerem,
   e anomalia e vem antes do resultado;
5. **a guarda `m < 3`** de `RES-T-106` secao 1.4. Os dois denominadores de `m` divergem no
   instrumento — `calcularQ` conta os `s` **nao nulos**, `calcularA` filtra `s > 0` — e a guarda
   e definida sobre o `m` de `calcularQ`, que e o que `medirGrade` ja usa em `guarda`. Uso esse.
   **Reporto as duas leituras em cada grade: (a) `C1` puro, que e o que o criterio de morte
   enuncia e portanto GOVERNA; (b) `C1` mais a guarda.** Se divergirem, a divergencia vai dita.

### 1.6 O que ja e sabido e que eu nao apresento como achado

- que `A` e fragil como regua: `RES-T-106` secao 7.2 contra o proprio autor, `RC-T-106` achado 3,
  e a decisao de `RC-T-106` sobre a proposta 2. **Foi por isso que `Q` foi criada em T-107.**
  A fragilidade de `A` e a **premissa** desta tarefa, nao o seu resultado;
- que o argmax de `Q` nas 25 grades esta publicado (`RES-T-114` secao 3), e que sob `C2` so
  `S19` e `S20` eram positivas (secao 3.1);
- que `S19` e `S20` sao **saturadas** sob `C1` (`RES-T-116` secao 7.6). Segue por **deducao a
  partir do bundle**, e nao por previsao minha, que nenhuma das duas pode estar em `POS_Q`. Se o
  replay puser qualquer uma delas la, **ha bug** e a medicao nao vale;
- que `Q` tem limite proprio medido: `RES-T-115` mede a robustez do argmax de `Q` a perturbacao
  de `0,05 h` e `RC-T-115` (`maior`, aberta) julga esse resultado governante **deterministico por
  aritmetica**. Eu **nao** refaco nem estendo esse teste, e **nao** invoco a robustez de `Q` alem
  do que aquele parecer deixa de pe;
- que o regime da cadeia e um **transiente de retomada de uma parada** de `64,04 h`, `3,03x` a
  segunda maior lacuna, com backlog **drenando** e nao fila chegando (`RC-T-114` achado 1,
  `maior`, aberto). Uso a caracterizacao do parecer e nao a de `RES-T-114` secao 7.5.

### 1.7 Criterio de sucesso, criterio de morte, e o fato de eles particionarem

O criterio de morte de `tarefa.md` admite duas leituras, e as Instrucoes secao 6 pre-registram
a **conservadora**, que e a que dispara mais facilmente e portanto **nao me protege**:

> **GOVERNA:** a tarefa **falha** se `|POS_A ∩ POS_Q| >= 12`.

- **Criterio de sucesso:** apoiada se `|POS_A ∩ POS_Q| <= 11` — ao menos 3 das 14 deixam de ser
  positivas quando a estatistica muda —, **e** o ground truth reproduzir integralmente.

**Os dois particionam o espaco de resultados**, e digo isso em vez de deixar parecer que ha
folga: `<= 11` e `>= 12` sao complementares, uma medicao decide, e nao ha terceira saida exceto
`erro` (execucao invalida, que nao conta como evidencia — papel, secao 8) ou uma borda de 1.5
que torne `POS_Q` mal definido.

**Nao ha "existe pelo menos uma grade" no meu criterio de sucesso** — ele e um limiar de
contagem —, e por isso a forma exata que `RC-T-114` achado 2 pune nao esta aqui. Mas o espirito
do achado alcanca qualquer limiar, entao **publico assim mesmo, ao lado do carimbo, a
probabilidade de satisfazer o meu criterio de sucesso sob o nulo N1** (secao 1.9), com a
ressalva de que as 25 grades nao sao independentes e o numero e indicativo, nao um teste.

**Publico os quatro numeros, dispare ou nao** (Instrucoes secao 6): `|POS_Q|`;
`|POS_A ∩ POS_Q|`; `POS_A \ POS_Q` (as que **nao** sobrevivem, que e a pergunta literal do
objetivo); e `POS_Q \ POS_A` (as que `Q` acha e `A` nao achava — o objetivo nao as pede, elas
existem independentemente disso, e omiti-las seria silenciar).

### 1.8 As grades e a nao-independencia

As 25 sao as de `RES-T-114`, definidas em codigo no instrumento congelado (`G1`, `G2`, `G3`,
`S`, `GRADES`). **Nao acrescento grade e nao removo nenhuma.** `G2` esta contido em `G3`; `S_k`
sao janelas deslizantes de 5 instantes de `G3` com 4 dos 5 comuns as vizinhas.

**Reporto `POS_Q` e a intersecao como FAMILIA** (`RC-T-107` achado 1): janelas DISTINTAS e
EPISODIOS distintos, nunca como medicoes independentes. **Uma intersecao de 12 janelas pode ser
um episodio so**, e se for, isso vai dito no mesmo paragrafo que o numero.

O programa repete a conferencia contra o conjunto `DEFINIDOR` e imprime o resultado; `RES-T-114`
secao 2.2 registra colisoes: NENHUMA.

### 1.9 N1 — o nulo, o poder, e o que ele NAO decide

**Construcao.** Em cada grade, embaralho os sete `s(W,t)` **entre os `W`, dentro de cada
instante `t` separadamente** — preserva a marginal por instante e destroi so a associacao entre
`W` e a grandeza. **`n`, e portanto `C1`, ficam REAIS.** Recomputo `Q` e o argmax de `Q`.

- **`theta` por grade** = fracao de seeds em que `argmax_Q` cai num `W` que `C1` reprova. **Essa
  fracao E O PODER**: se sob o nulo o argmax quase nunca cai num `W` reprovado, entao cair no
  dado real diz pouco;
- **`delta` por grade** = indicador real (0 ou 1) menos `theta`;
- **`SEEDS = 200`**, o valor ja no instrumento congelado (linha 24). Declarado antes de rodar:
  200 seeds resolvem no maximo o percentil `1 - 1/200 = p99,5`, o que cobre um limiar p99;
- **limiar de poder, declarado antes de rodar:** considero o teste informativo numa grade se
  `theta` estiver em `[0,05; 0,95]`. Fora disso a grade e quase determinada pelo nulo e o
  resultado real nela nao discrimina — e as **5 grades saturadas terao `theta = 0,000` por
  construcao**, nao por medicao, porque `C1` nao reprova nenhum `W` la;
- **nulo do meu criterio de sucesso:** para cada seed, computo `POS_Q^nulo` e a sua intersecao
  com `POS_A`, e publico a distribuicao de `|POS_A ∩ POS_Q^nulo|` sobre os 200 seeds — media,
  desvio, min, max, e a **fracao de seeds em que ela e `<= 11`**, que e a probabilidade de eu
  satisfazer o meu criterio de sucesso por acaso.

**O RECUO OBRIGATORIO, e ele e vinculante.** `RC-T-116` achado 2 (`maior`, aberto) mede que um
`delta` construido assim **nao** discrimina entre *"`C1` interage com a selecao"* e *"a regua
quebra justamente onde `C1` corta"*, porque o nulo destroi exatamente a associacao `W`-`s` que
a explicacao rival identifica como o mecanismo — logo `delta > 0` e **predito** por ela e nao a
exclui. **O mesmo vale integral para o meu `delta` sobre `Q`.** O que separa as duas leituras
nesta tarefa e **a mudanca de estatistica**, nao o nulo, e nenhum numero de N1 pode ser
apresentado como se separasse.

### 1.10 Os controles do papel secao 4 que NAO se aplicam

Nao ha medicao de dependencia nesta tarefa — nem correlacao, nem informacao mutua, nem `R2`,
nem qui-quadrado. Portanto shuffle-como-controle-de-marginal, jitter `sigma = 0,1` e
sensibilidade a binning **nao se aplicam**, e digo isso em vez de omitir. O piso de 20 seeds
para dado sorteado se aplica e esta excedido (200).

### 1.11 Congelamento

Tudo acima e o pre-registro. Ele foi escrito no arquivo e hasheado **antes** de o programa de
medicao existir. Receita exata de verificacao:

```
sed -n '1,/^<!-- FIM-DO-PRE-REGISTRO-T-118 -->$/p' research/tarefas/T-118/outbox/resultado.md | sha256sum
```

O valor esta publicado na secao 1.12, **abaixo** da sentinela e portanto fora da regiao
hasheada — um hash impresso dentro da propria regiao que ele autentica nao pode ser reproduzido
por receita nenhuma, que e a forma exata do defeito de `RC-T-107` achado 3.

<!-- FIM-DO-PRE-REGISTRO-T-118 -->

### 1.12 Valor do congelamento

**`c6c9e25ca21772913b8eb0b4462dfd4f2c2b334a10d2300583a85b57ff06dd63`**, sobre as **269 linhas**
da regiao delimitada, obtido pela receita da secao 1.11 **antes** de o arquivo
`outbox/codigo/medir-c1-q-selecao.js` existir — no instante do congelamento a `outbox/` continha
`resultado.md` e mais nada, e o `ls` esta no ledger desta rodada. A transicao para `executando`
e de `2026-08-27T05:46Z`; o `sha256` do programa esta publicado na secao 2.

## 2. Instrumento e ground truth (papel, secao 3)

**Programa:** `outbox/codigo/medir-c1-q-selecao.js`, `sha256`
`4218c32dba2b18e199553404f55d1313e7a3620fab283ecf5b4be77adc885397`, 33.040 B.
**Saida bruta:** `outbox/tabelas/medicao.txt`, `sha256`
`8d816bf19ffc748705e8315454e05f8c7026347a64bd6d9738605d7a851935aa`, 810 linhas, 60.116 B.
**Ambiente:** Node.js v26.7.0, Windows 11, execucao unica, determinista (o unico sorteio e
`mulberry32` com seeds `1..200` fixos). Reproduzir e rodar
`node research/tarefas/T-118/outbox/codigo/medir-c1-q-selecao.js`.

As linhas 1 a 214 do programa sao copia verbatim de `medir-c1-selecao.js` de T-116
(`4999e06e...`), com a unica excecao do cabecalho de comentario. O que muda esta listado no
proprio cabecalho e em nenhum outro lugar.

### 2.1 ANOMALIA DE PROCESSO — a primeira versao do programa falhou o ground truth, e digo isso antes de qualquer numero

A minha primeira tentativa de programa **reescreveu** `vazaoAsOf` e `carregarCadeiaCongelada`
em vez de copia-los do instrumento congelado. Ela rodou, produziu uma tabela de aparencia
perfeitamente normal, e **falhou o ground truth: 21 celulas iguais de 82**. Os estados de
gargalo sairam `bloqueada` nos cinco instantes onde os publicados sao
`criada / criada / criada / contexto_pendente / contexto_pendente`.

Registro por tres razoes:

1. **a regra do papel secao 3 funcionou exatamente como projetada.** Nenhum numero daquela
   execucao entrou aqui. Se o ground truth nao fosse obrigatorio no output, eu teria publicado
   25 tabelas erradas com uma intersecao inventada;
2. **a causa foi minha e e nomeavel:** a cadeia congelada guarda, por linha,
   `id, timestamp, destino` — o estado em que a tarefa **entrou** naquele instante —, e a
   duracao de um estado e do evento que entra nele ate o proximo. Eu li `destino` como se
   fosse "o estado durante o intervalo" e ordenei o `gargalo` por
   `janela[10].media_recente_horas` em vez de pelo tempo total acumulado. Duas trocas, ambas
   silenciosas, ambas dentro de uma funcao que as Instrucoes mandavam copiar e nao reescrever;
3. **e evidencia a favor do desenho do bundle**, nao contra: a fonte normativa estava no
   bundle, congelada e correta, e o conserto foi voltar a ela.

A correcao foi extrair `head -214` do instrumento congelado e escrever so o que muda por cima.
**Nao ha numero desta entrega que venha da versao defeituosa.**

### 2.2 Ground truth — 82 de 82 celulas identicas

| W (d) | `n` obtido | pub | cob. med. | pub | `A` | pub | **`Q`** | **pub** | `m` | pub | `mediana_t n` | pub | `C1` | pub |
|--:|---|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|:-:|:-:|
| 0,5 * | 6/6/0/0/0 | idem | 0,000 | 0,000 | 3,2 | 3,2 | **1,71** | **1,71** | 2 | 2 | 0 | 0 | ABAIXO | ABAIXO |
| 1 | 9/14/6/0/0 | idem | 0,059 | 0,059 | 2,7 | 2,7 | **1,74** | **1,74** | 3 | 3 | 6 | 6 | ABAIXO | ABAIXO |
| 2 | 18/23/20/6/0 | idem | 0,198 | 0,198 | 8,2 | 8,2 | **3,75** | **3,75** | 4 | 4 | 18 | 18 | ok | ok |
| 3 | 28/32/29/21/6 | idem | 0,287 | 0,287 | 9,1 | 9,1 | **3,13** | **3,13** | 5 | 5 | 28 | 28 | ok | ok |
| 5 | 36/47/48/44/36 | idem | 0,450 | 0,450 | 1,8 | 1,8 | **1,07** | **1,07** | 5 | 5 | 44 | 44 | ok | ok |
| 7 | 56/69/56/54/50 | idem | 0,554 | 0,554 | 2,0 | 2,0 | **1,60** | **1,60** | 5 | 5 | 56 | 56 | ok | ok |
| 10 | 77/91/88/77/76 | idem | 0,871 | 0,871 | 2,5 | 2,5 | **2,15** | **2,15** | 5 | 5 | 77 | 77 | ok | ok |

**82 celulas conferidas, 82 iguais, 0 divergentes.** Os cinco estados de gargalo tambem
conferem. **Isto nao e corroboracao independente**: as 68 celulas de T-114 ja foram
reproduzidas tres vezes antes desta e as 14 de `C1` uma vez, e o meu programa herda o
instrumento delas por copia. Reproduzir era obrigacao; falhar seria que era resultado — e
falhou uma vez, secao 2.1.

Nota de leitura, e ela ja aponta para a secao 7: na grade primaria o **argmax de `Q` e
`W = 2d`** enquanto o **argmax de `A` e `W = 3d`**. Os dois sao admissiveis por `C1`, entao a
grade primaria continua sendo o ponto de partida e nao um resultado (`RES-T-106` secao 4) — mas
os dois argmax **ja discordam** no unico ponto onde os dois estao publicados.

### 2.3 As grades, conferidas em codigo contra o conjunto definidor

25 grades, 21 instantes definidores testados, **colisoes: NENHUMA** — reproduz `RES-T-114`
secao 2.2.

### 2.4 Cross-check contra as duas colunas publicadas

O pre-registro 1.1 obriga: cruzar as tabelas publicadas e conferencia, e divergencia e anomalia.

- **`POS_A` recomputado do zero pelo meu programa**, a partir da cadeia congelada:
  `G3, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S22` — **14 grades, identicas as
  publicadas em `RES-T-116` secao 3.1**, sem sobra nem falta;
- **grades saturadas** medidas: `G1, S18, S19, S20, S21` — **as mesmas 5** de `RES-T-116`
  secao 3;
- **N0**: contiguo 25 de 25, sufixo 25 de 25, prefixo 5 de 25, `mediana_t n` nao-decrescente
  25 de 25 — **identico a `RES-T-116` secao 4**;
- **`OP-450`**: `C1` admite um `W` com `n = 0` em algum instante em **11 pares (grade, W), em 7
  grades** — reproduz `RES-T-116` secao 7.2 exatamente;
- **conferencia dedutiva** das Instrucoes secao 11: `S19` e `S20` sao saturadas, logo nao podem
  estar em `POS_Q`. **Nao estao.** Se estivessem, haveria bug.

**Zero divergencias em todas as conferencias acima.** O filtro `C1` esta reproduzido; o que
muda daqui para a frente e so a estatistica.

## 3. O resultado — o criterio de morte DISPARA

| quantidade | valor | quais |
|---|--:|---|
| `POS_A` (entrada, `RES-T-116` secao 3.1, recomputado e conferido) | 14 | `G3, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S22` |
| **`POS_Q`, leitura (a) `C1` puro — GOVERNANTE** | **14** | `G3, S1, S5, S6, S7, S8, S11, S12, S13, S14, S15, S16, S17, S22` |
| `POS_Q`, leitura (b) `C1` mais a guarda | 14 | as mesmas 14 |
| **INTERSECAO** | **12** | `G3, S6, S7, S8, S11, S12, S13, S14, S15, S16, S17, S22` |
| `POS_A` menos `POS_Q` — **as que NAO sobrevivem** | **2** | `S9`, `S10` |
| `POS_Q` menos `POS_A` — as que `Q` acha e `A` nao achava | 2 | `S1`, `S5` |

> **VEREDITO: a intersecao e 12. O criterio de morte exige `>= 12`. ELE DISPARA, e a tarefa
> FALHA.**

As leituras (a) e (b) **coincidem grade a grade** — a guarda `m < 3` nao acrescentou nem tirou
nenhuma grade, e digo isso em vez de deixar a coincidencia implicita.

### 3.1 As minhas duas predicoes foram FALSEADAS, e as duas contra mim

- **P1 predizia intersecao `<= 11`. Medido: 12.** Falseada por uma unidade;
- **P2 predizia que as 11 grades com `min_t s = 0,1` cairiam em maioria (`<= 5` sobrevivendo).
  Medido: sobrevivem 9 de 11** — `G3, S8, S11, S12, S13, S14, S15, S16, S17`. Falseada, e por
  larga margem. A segunda metade de P2 acertou (`S6`, `S7`, `S22`, as tres sem o piso,
  sobrevivem 3 de 3), mas ela era a metade facil;
- **o meu criterio de sucesso (`intersecao <= 11`) NAO foi satisfeito.**

Nao ha releitura que me salve e nao vou procurar uma: a leitura governante foi pre-registrada
nas Instrucoes secao 6 **antes** de eu medir, e foi escolhida justamente por ser a que dispara
mais facilmente. Ela disparou.

### 3.2 O que sai por que — o mecanismo das duas que caem

Somente `S9` e `S10` deixam de ser positivas, e as duas caem **pela razao exata que
`RES-T-116` secao 7.1 previa**:

| grade | `argmax_A` | `A` | `min_t s` de `A` | `argmax_Q` | `Q` | `C1` admite `argmax_Q`? |
|---|--:|--:|--:|--:|--:|:-:|
| `S9` | 1 | 32,0000 | **0,1** | 3 | 7,8667 | **SIM** — sai de `POS_Q` |
| `S10` | 1 | 32,0000 | **0,1** | 3 | 7,8667 | **SIM** — sai de `POS_Q` |

Em `S9` a serie de `s` em `W = 1d` e `2 / 2,7 / 3,2 / 0,1 / —`: um unico valor no piso de
resolucao leva `A` a `32,0000` e faz de `W = 1d` o argmax, e `C1` reprova `1d`
(`mediana_t n = 4`). Sob `Q`, aquele unico `0,1` nao move o quartil inferior (`p25 = 1,4`), o
argmax migra para `W = 3d`, que `C1` **admite**, e a grade sai. Identico em `S10`.

**Este e o efeito que a tarefa foi criada para procurar, e ele existe — em 2 grades das 14.**

### 3.3 As duas que entram, e a margem delas e fina

`S1` e `S5` nao eram positivas sob `A` e sao sob `Q`, as duas com `argmax_Q = 0,5d`, que `C1`
reprova:

| grade | `argmax_Q` | `Q(argmax)` | melhor `W` admissivel | `Q` dele | razao |
|---|--:|--:|--:|--:|--:|
| `S1` | 0,5 * | 1,5556 | 2 | 1,4412 | **1,0794** |
| `S5` | 0,5 * | 1,2308 | 3 | 1,2143 | **1,0136** |

**`S5` decide-se por 1,4% na quarta casa de `Q`**, e `S1` por 7,9%. Registro contra o meu
proprio resultado: se o objetivo tivesse pedido o tamanho de `POS_Q` em vez da intersecao,
duas das 14 seriam praticamente empates. **Elas nao afetam a intersecao** — nenhuma das duas
esta em `POS_A` —, mas afetam o `14` de `POS_Q`, e por isso vao ditas.

### 3.4 A intersecao de 12 e ela mesma de margem fina, e a grade critica tem nome

O veredito e `12 >= 12`: **uma unica grade a menos e o criterio nao dispararia.** Entao mecho
a distancia de cada uma das 12 ate deixar de ser positiva — a razao entre `Q` do argmax e o
melhor `Q` entre os `W` que `C1` admite. Razao proxima de 1 quer dizer que a grade quase troca
de lado. **Isto e POST-HOC** (nao estava pre-registrado) e nao muda o veredito:

| grade | `argmax_Q` | `Q(argmax)` | melhor admissivel | `Q` dele | razao |
|---|--:|--:|--:|--:|--:|
| **`S8`** | 1 | 1,9286 | 3 | 1,8667 | **1,0332** |
| `G3` | 1 | 34,0417 | 2 | 30,2222 | 1,1264 |
| `S15` | 3 | 1,1892 | 5 | 1,0394 | 1,1441 |
| `S6` | 0,5 * | 2,4615 | 3 | 1,9333 | 1,2732 |
| `S7` | 0,5 * | 2,7755 | 3 | 1,8667 | 1,4868 |
| `S16` | 2 | 2,9835 | 5 | 1,0551 | 2,8277 |
| `S17` | 3 | 5,2973 | 10 | 1,8767 | 2,8227 |
| `S22` | 0,5 * | 4,3089 | 1 | 1,2107 | 3,5590 |
| `S11` | 2 | 4,8889 | 3 | 1,3409 | 3,6460 |
| `S14` | 2 | 48,0000 | 3 | 1,0795 | 44,4650 |
| `S12` | 2 | 88,0000 | 3 | 1,3409 | 65,6276 |
| `S13` | 2 | 79,2500 | 3 | 1,1364 | 69,7378 |

**`S8` e a grade critica: 3,3% de margem em `Q`.** Se `S8` tivesse trocado de lado, a
intersecao seria 11 e o criterio de morte **nao** dispararia. Digo isto porque `RC-T-116`
achado 1 mediu exatamente esse tipo de fragilidade contra a entrega-mae, e seria incoerente
aplicar a licao so aos outros.

### 3.5 O que essas 12 NAO sao

- **Nao sao 12 achados.** `S6..S17` sao janelas deslizantes de `G3` com 4 dos 5 instantes
  comuns as vizinhas, e `G3` contem todas. Janelas DISTINTAS na intersecao: **12**;
  **EPISODIOS distintos: 2** — o bloco contiguo `S6..S17` menos os dois buracos `S9` e `S10`
  (que sao vizinhos e formam um so corte), mais `S22`. `G3` nao e um terceiro episodio: e a
  grade que contem o primeiro. Reportado como familia, como `RC-T-107` achado 1 obriga;
- **nao sao uma taxa.** `12/14` nao e uma frequencia sobre unidades independentes;
- **o transiente esta dentro.** `S15`, `S16` e `S17` caem nos indices 15 a 21 de `G3`, dentro
  da janela que `RC-T-114` achado 1 caracteriza como **transiente de retomada** de uma parada
  de `64,04 h` — backlog drenando, nao fila chegando. Uso a caracterizacao do parecer e nao a
  de `RES-T-114` secao 7.5.

## 4. N0 — controle de estrutura, dedutivo

| medida | resultado | comparacao |
|---|---|---|
| admissivel por `C1` contiguo | 25 de 25 | identico a `RES-T-116` secao 4 |
| admissivel por `C1` sufixo | 25 de 25 | identico |
| admissivel por `C1` prefixo | 5 de 25 | identico (as 5 saturadas) |
| `mediana_t n` nao-decrescente em `W` | 25 de 25 | identico |
| grades degeneradas | 0 | identico |
| grades saturadas | 5 (`G1, S18, S19, S20, S21`) | identico |
| **`argmax_Q` igual a `argmax_A`** | **20 de 25** | novo |
| divergencia `Q` cheia contra `Q` a duas casas no argmax | **0 de 25** | novo |
| corte ESTRITAMENTE a esquerda do `argmax_Q` | 9 de 25 | novo |
| corte a esquerda OU IGUAL ao `argmax_Q` | 11 de 25 | novo |

Como `C1` nao mudou, as seis primeiras linhas sao **conferencia** e nao resultado, e e ai que a
reproducao se mostra: batem todas.

**`RC-T-116` achado 3, atendido.** Aquele parecer mede que a linha *"corte a esquerda do
argmax"* do instrumento de T-116 contava `11` onde estritamente a esquerda eram `9`, porque o
teste era `<=` e nao `<`. Publico **as duas contagens separadas** — 9 estritamente, 11
inclusive — em vez de herdar o defeito ou de corrigi-lo em silencio.

**A decisao de arredondamento de `Q` (pre-registro 1.4) ficou SEM USO.** A precisao cheia e a
de duas casas dao o mesmo argmax em 25 de 25 grades e o mesmo segundo colocado em 25 de 25.
Dediquei um paragrafo do pre-registro a escolher qual governa, e a escolha nao chegou a ser
exercida. Digo isso para que ninguem leia a secao 1.4 como se tivesse trabalhado.

**`argmax_Q` difere de `argmax_A` em 5 das 25 grades.** Quatro delas trocam o LADO do veredito
— `S1` e `S5` entram em positivo, `S9` e `S10` saem. Trocar a estatistica muda o argmax em
poucas grades, e muda o veredito em ainda menos.

## 5. N1 — o modelo nulo, o poder, e o que ele NAO decide

`theta` por grade = fracao de 200 seeds em que o `argmax_Q` sob permutacao de rotulo cai num
`W` que `C1` reprova, com `n` e `C1` reais.

- **`theta` sobre as 25 grades: media `0,2544` mais ou menos `0,1830`; min `0,000`; max
  `0,585`;**
- **`delta` medio (real menos `theta`): `+0,3056`;**
- **grades NAO informativas** (`theta` fora de `[0,05; 0,95]`, o limiar do pre-registro 1.9):
  **5** — `G1`, `S18`, `S19`, `S20`, `S21`, com `theta = 0,000`.

### 5.1 O `theta = 0,000` das cinco e por construcao, nao por medicao

Sao exatamente as 5 grades saturadas. Onde `C1` admite os sete `W`, o conjunto dos reprovados
e vazio e o argmax permutado **nao pode** cair num `W` reprovado: `theta = 0` sai da
aritmetica, nao do dado. Elas entram na media e a puxam para baixo. **A media de `theta` sobre
as 20 grades informativas e `0,3180`**, e reporto as duas em vez de escolher a que me convem.

### 5.2 O RECUO — `delta` nao decide o que esta em jogo, e o parecer que diz isso nomeia esta tarefa

`RC-T-116` achado 2 (`maior`, **aberto**) mede que um `delta` construido assim nao discrimina
entre *"`C1` interage com a selecao"* e *"a regua quebra justamente onde `C1` corta"*, porque
o nulo destroi exatamente a associacao entre `W` e `s` que a explicacao rival identifica como
o mecanismo — um `delta` positivo e **predito** pela rival, nao excluido por ela.

**Isso vale integral para o meu `delta = +0,3056`, e eu o repito porque a tentacao aqui e
maior:** o meu `delta` e sobre `Q`, e seria comodo apresentar *"o efeito sobrevive sob uma
estatistica insensivel ao minimo, e ainda por cima bate o nulo"*. A secao 7.1 abaixo mostra que
a premissa dessa frase e falsa em parte das grades. **O que separa as duas leituras nesta
tarefa e a troca de estatistica, nao o nulo**, e nenhum numero de N1 deve ser lido como se
separasse.

### 5.3 A distribuicao da intersecao sob o nulo

Pre-registrada em 1.9, e e o que `RC-T-114` achado 2 obriga para qualquer limiar:

- intersecao sob o nulo, 200 seeds: **media `5,290` mais ou menos `1,930`; min `1`; max `11`**;
- **fracao de seeds em que o meu criterio de sucesso (`<= 11`) seria satisfeito POR ACASO:
  `1,0000`** — isto e, **em 200 de 200 seeds**. O meu criterio de sucesso era satisfeito pelo
  nulo em toda realizacao, e portanto **nao valia quase nada como criterio**. Publico o numero
  ao lado do carimbo, como o achado obriga, e ele e contra mim: o criterio que eu nao satisfiz
  era um criterio que o acaso satisfaria sempre;
- fracao de seeds em que o criterio de MORTE (`>= 12`) dispararia sob o nulo: **`0,0000`** —
  0 de 200. O valor observado, 12, esta **fora** da faixa inteira do nulo (max 11).

**Ressalva obrigatoria:** as 25 grades nao sao independentes (`G2` contido em `G3`; `S_k`
deslizantes com 4 de 5 instantes comuns), entao os dois numeros sao indicativos e **nao sao um
teste** (`RC-T-107` achado 1).

## 6. Os controles do papel secao 4 que NAO se aplicam

Nao ha medicao de dependencia nesta tarefa — nem correlacao, nem informacao mutua, nem `R2`,
nem qui-quadrado. Shuffle-como-controle-de-marginal, jitter `sigma = 0,1` e sensibilidade a
binning **nao se aplicam**, e digo isso em vez de omitir. O piso de 20 seeds para dado sorteado
se aplica e esta excedido: 200.

## 7. Anomalias, reportadas antes de interpretar (papel, secao 7)

### 7.1 `Q` TAMBEM e uma divisao pelo piso de resolucao — em 3 das 12 grades da intersecao

**Este e o achado mais importante desta rodada, e ele corre contra a premissa da propria
tarefa.**

`T-118` existe porque `RES-T-116` secao 7.1 propos `Q` como a estatistica *"insensivel ao
minimo"*. Medido aqui: **`Q` e insensivel a UM valor no piso de resolucao, e nao e insensivel
a DOIS.**

Para cada grade, a serie de `s` do `argmax_Q`, onde cai o quartil inferior, e quantos dos
valores validos estao em `0,1 h`:

| grade | `argmax_Q` | serie `s` do argmax | `p25` | `p75` | `Q` | valores em `0,1` | na intersecao |
|---|--:|---|--:|--:|--:|--:|:-:|
| **`S12`** | 2 | `8,8 / 7,4 / 9,5 / 0,1 / 0,1` | **`0,1000`** | 8,8000 | **88,0000** | **2 de 5** | **sim** |
| **`S13`** | 2 | `7,4 / 9,5 / 0,1 / 0,1` | **`0,1000`** | 7,9250 | **79,2500** | **2 de 4** | **sim** |
| **`S14`** | 2 | `9,5 / 0,1 / 0,1` | **`0,1000`** | 4,8000 | **48,0000** | **2 de 3** | **sim** |
| `S8` | 1 | `1,4 / 2 / 2,7 / 3,2 / 0,1` | 1,4000 | 2,7000 | 1,9286 | 1 de 5 | sim |
| `S11` | 2 | `1,8 / 8,8 / 7,4 / 9,5 / 0,1` | 1,8000 | 8,8000 | 4,8889 | 1 de 5 | sim |
| `S15` | 3 | `8,8 / 8,8 / 7,4 / 9,5 / 0,1` | 7,4000 | 8,8000 | 1,1892 | 1 de 5 | sim |
| `S17` | 3 | `7,4 / 9,5 / 0,1 / 39,2 / 50,5` | 7,4000 | 39,2000 | 5,2973 | 1 de 5 | sim |
| `S16` | 2 | `0,1 / 48,2` (m = 2) | 12,1250 | 36,1750 | 2,9835 | 1 de 2 | sim |
| `G3` | 1 | 19 valores validos | 1,2000 | 40,8500 | 34,0417 | 1 de 19 | sim |
| `S6` | 0,5 * | `1,5 / 1 / 1,3 / 3,2 / 4` | 1,3000 | 3,2000 | 2,4615 | **0 de 5** | sim |
| `S7` | 0,5 * | `1 / 1,3 / 3,2 / 4` | 1,2250 | 3,4000 | 2,7755 | **0 de 4** | sim |
| `S22` | 0,5 * | `44,2 / 42 / 8 / 10,5` | 9,8750 | 42,5500 | 4,3089 | **0 de 4** | sim |

**O que era esperado:** que `Q`, sendo razao de quantis, nao fosse movida por um valor no piso.
**O que foi observado:** que em `S12`, `S13` e `S14` o proprio `p25` **vale `0,1000`**, e `Q` e
literalmente `P75` dividido por `0,1` — a mesma divisao pelo piso que `A` fazia, deslocada do
minimo para o quartil. **Por que e estranho:** porque a tarefa inteira supoe que `Q` nao faz
isso, e a suposicao esta escrita no `objetivo` (*"`Q = P75/P25` ... insensivel ao minimo"*).

**O teste que distingue bug de fenomeno, e ele e aritmetico e eu o fiz:** com quantil tipo 7
sobre `m` pontos, `p25` cai na posicao `h = (m-1)/4` do vetor ordenado. Para `m <= 5` isso da
`h <= 1`, entao **`p25` pousa no piso sempre que ao menos DOIS dos `m` valores validos estao em
`0,1`**, e nunca quando so um esta. Confere com a tabela em 12 de 12 casos: as tres com dois
valores no piso tem `p25 = 0,1000`; as cinco com um valor no piso tem `p25` entre `1,4` e
`7,4`; as tres com zero tem `p25` entre `1,225` e `9,875`. **Nao e bug: e a aritmetica do
estimador com amostra de tamanho 3 a 5.**

`S16` e a excecao aparente e nao e excecao: tem **1 de 2** valores no piso, mas com `m = 2` o
quantil interpola (`p25 = 0,1 + 0,25 x (48,2 - 0,1) = 12,125`), e por isso escapa. Uma amostra
de dois pontos nao tem quartil no sentido usual, e `RES-T-116` secao 7.1 ja registrava `S16`
com `m = 2`.

**Isto corta nos dois sentidos, e os dois vao ditos:**

- **contra o resultado:** das 12 grades da intersecao, **3 sobrevivem sob um `Q` que e ele
  proprio uma divisao pelo piso de resolucao**. Se a pergunta for *"o efeito sobrevive a uma
  regua que nao quebra no piso?"*, a resposta honesta e **9 de 14**, e `9 < 12`;
- **a favor do resultado, e este e o lado que sustenta o veredito:** **9 das 14 sobrevivem com
  `p25` limpo**, entre elas `S6`, `S7` e `S22`, que nao tem valor nenhum no piso, e `G3`, que
  tem 1 em 19. O efeito **nao** e inteiramente artefato da regua;
- **e nao me autoriza a escapar do criterio de morte.** A quantidade pre-registrada e a
  intersecao, ela vale 12, o limiar e 12. O `9 de 14` e **post-hoc**: eu o construi depois de
  ver o numero. Vai como anomalia e como proposta de tarefa, **nunca** como veredito
  alternativo. Trocar de metrica depois de ver o resultado e exatamente o vicio que o
  pre-registro existe para impedir, e o fato de a troca me favorecer e a razao de eu nao a
  fazer.

### 7.2 A borda 2 do pre-registro OCORREU — `Q` indefinido em 5 grades

`Q` indefinido (`m = 0`, nenhum instante com `s` nao nulo) ocorreu em **5 grades e 8 pares
(grade, `W`)**: `S11`:{0,5}, `S12`:{0,5}, `S13`:{0,5 e 1}, `S14`:{0,5 e 1}, `S15`:{0,5 e 1}.
Pela convencao pre-registrada em 1.5, esses `W` ficam fora da ordenacao e nao podem ser argmax.
**A convencao trabalhou**, ao contrario da de 1.4.

**A borda 1 (`Q` infinito, `p25 = 0`) NAO ocorreu** em nenhuma das 25 grades, e digo isso em
vez de deixar a convencao parecer que trabalhou. Note a proximidade desconfortavel com a secao
7.1: `p25 = 0` daria `Infinity` e o `W` seria **silenciosamente descartado** da ordenacao;
`p25 = 0,1` da `88` e o `W` vira **argmax**. **A distancia entre ser descartado e ser escolhido
e um decimo de hora**, e qual dos dois acontece depende de `horas()` arredondar para `0,0` ou
para `0,1`.

### 7.3 A borda 3 nao ocorreu e a borda 4 ocorreu

Nenhuma grade degenerada (`C1` reprova os sete `W`): 0 de 25, como em T-116. Saturadas: 5, as
mesmas 5. Nenhuma das duas e resultado — `C1` esta fixo — e ambas sao conferencia.

### 7.4 As duas grades que saem sao grades em que o gargalo troca

`RC-T-116` achado 4 mede que o gargalo troca de estado dentro de 5 das 14 grades positivas e
que `RES-T-116` nunca reportou isso por grade. Nesta entrega a linha `gargalo por instante`
esta impressa em **todas as 25 grades** da saida bruta. E as duas grades que saem de `POS_Q`
sao das que trocam: `S9` vai `criada / criada / criada / contexto_pendente / contexto_pendente`
e `S10` vai `criada / criada / contexto_pendente / contexto_pendente / contexto_pendente`.

**Nao afirmo que uma coisa causa a outra.** Afirmo que estao juntas nas duas unicas grades que
mudam de lado nessa direcao, que ninguem mediu se a coincidencia e sistematica, e que com duas
grades nao ha como medir.

### 7.5 A grade primaria ja discordava, e ninguem tinha olhado

No unico ponto em que `A` e `Q` estao os dois publicados — a grade primaria, do conjunto
definidor — o argmax de `Q` e `W = 2d` e o de `A` e `W = 3d`. Os dois sao admissiveis por `C1`,
entao a discordancia nao tinha consequencia e passou em branco. Os dois valores estao em
`RES-T-106` secao 4 e em `RES-T-107` secao 3.2 desde que as duas entregas existem; a **soma**
deles — que os argmax discordam — nao aparece em nenhuma das duas.

### 7.6 O resultado positivo de `RES-T-114` fica LIMPO do artefato da secao 7.1, e isso nao era pergunta minha

`RES-T-114` secao 3.1 mede que o argmax de `Q` e inadmissivel por `C2` em `S19` e `S20`, e esse
e o unico resultado positivo daquela entrega. A secao 7.1 acima poe sob suspeita qualquer
argmax de `Q` cujo `p25` esteja no piso de resolucao, entao o mesmo teste alcanca `S19` e `S20`.
Medido aqui, na mesma passagem:

| grade | `argmax_Q` | serie `s` do argmax | `p25` | `p75` | `Q` | valores em `0,1` |
|---|--:|---|--:|--:|--:|--:|
| `S19` | 10 | `7,4 / 13,7 / 17,8 / 25 / 25` | 13,7000 | 25,0000 | 1,8248 | **0 de 5** |
| `S20` | 10 | `13,7 / 17,8 / 25 / 25 / 25` | 17,8000 | 25,0000 | 1,4045 | **0 de 5** |

**Zero valores no piso nas duas.** O positivo de `RES-T-114` nao e do tipo que a secao 7.1
derruba. Registro porque o achado 7.1 alcanca aquela entrega por construcao e seria omissao
levantar a suspeita e nao dizer que, medida, ela nao pega — e porque `S19` e `S20` sao janelas
de `10d`, com `m = 5` cheio, que e o regime oposto ao das tres grades contaminadas
(`m` de 3 a 5 e `W = 2d`).

## 8. O que a medicao NAO autoriza a concluir

- **nao autoriza dizer que `C1` deva permanecer no criterio `C`.** Mede que a interacao entre
  `C1` e a selecao sobrevive a troca de `A` por `Q` em 12 das 14 grades; nao mede se a selecao
  que `C1` produz e melhor. *"Qual `W` e o certo"* nao esta nesta tarefa e nao tem criterio
  publicado que o decida;
- **nao autoriza dizer que `C1` deva sair.** Nenhum numero aqui e sobre a qualidade da selecao;
- **nao autoriza dizer que a anomalia 7.1 de `RES-T-116` estava errada.** Ela estava certa
  sobre `A` — `S9` e `S10` caem exatamente pelo mecanismo que ela nomeou — e errada so sobre a
  **suficiencia** do remedio que propos. Sao coisas diferentes e a diferenca vai dita;
- **nao autoriza ler `12/14` como taxa.** As 25 grades nao sao independentes e as 12 sao **2
  episodios** (secao 3.5);
- **nao autoriza tratar `9 de 14` como o resultado.** E quantidade post-hoc (secao 7.1);
- **nao autoriza conclusao sobre instantes posteriores a `2026-08-26T14:05:36,457Z`**, que nao
  existem no dado congelado;
- **nao autoriza nada sobre o piso `10`.** Ele ficou fixo aqui. `RC-T-116` achado 1 mede que a
  contagem de referencia varia de 9 a 15 entre os pisos 9 e 11, e `T-119` e quem varre;
- **nao autoriza nada sobre `C2`.** T-118 nao mediu `C2` e `RES-T-113` e `RC-T-113` foram
  deliberadamente excluidos do bundle (manifesto, Exclusoes).

## 9. Classificacao (papel, secao 8)

**Estado de execucao: `falhou`.** E `falhou` **por criterio de morte pre-registrado**, nao por
erro: a execucao foi valida, o ground truth reproduziu 82 de 82, todas as conferencias
cruzadas bateram, e a quantidade que o criterio nomeia foi medida e vale **12**, contra um
limiar de **12**.

**Rigor alcancado: R2.** Uma cadeia congelada, uma configuracao, replay determinista mais um
nulo de 200 seeds. Nao sobe a R3 porque nao ha segunda fonte de dados nem implementacao
independente: o meu programa herda o instrumento de T-116 por copia verbatim, e uma reproducao
que compartilha o codigo nao e reproducao independente.

**O que vale desta entrega, e e pouco e especifico:**

1. **a medicao da intersecao: `12` de `14`**, com `POS_Q` de tamanho 14 e composicao diferente,
   e as quatro grades que trocam de lado nomeadas (`S9`, `S10` saem; `S1`, `S5` entram). Isto
   e o que a tarefa pediu e e o que fecha a duvida de `RES-T-116` secao 7.1;
2. **a secao 7.1: `Q` nao e imune ao piso de resolucao quando dois de `m <= 5` valores caem
   nele**, com a regra aritmetica que diz exatamente quando (`h = (m-1)/4`). Isto **nao** foi
   pedido, corre contra a premissa da tarefa, e e o que eu levaria adiante;
3. **a anomalia de processo da secao 2.1**: o ground truth obrigatorio no output pegou uma
   implementacao errada que produzia tabelas de aparencia normal.

**O que NAO vale, e digo antes que alguem me credite:**

- **o meu criterio de sucesso nao valia nada**: o nulo o satisfazia em 200 de 200 seeds (secao
  5.3). Que eu nao o tenha satisfeito diz alguma coisa; que eu o tivesse satisfeito nao diria;
- **as minhas duas predicoes foram falseadas** (secao 3.1), e nem sequer eram apostas
  arriscadas: a secao 1.1 registra que as duas metades da resposta ja estavam publicadas neste
  bundle;
- **`delta = +0,3056` nao decide** entre as duas leituras (secao 5.2), por `RC-T-116` achado 2.

## 10. Limitacoes e o que ficou fora do escopo

- **o filtro esta sob dois pareceres bloqueantes abertos** (secao 0.1). Se `RC-T-106` ou
  `RC-T-072` derrubarem as suas origens, `C1` muda de definicao e este resultado cai junto;
- **o conjunto de referencia `POS_A` e instavel a um degrau do piso** (`RC-T-116` achado 1,
  aberto): 9 grades no piso 9, 14 no 10, 15 no 11. Todo numero desta entrega e do piso 10;
- **a intersecao de 12 esta a uma grade do limiar**, e a grade critica e `S8`, com 3,3% de
  margem em `Q` (secao 3.4). Uma grade a menos e o criterio nao dispararia;
- **3 das 12 tem `p25` no piso de resolucao** (secao 7.1). A leitura limpa e 9 de 14, e e
  post-hoc;
- **`S1` e `S5`, as duas novas positivas, decidem-se por 7,9% e 1,4%** (secao 3.3);
- **o regime e um transiente de retomada de uma parada de `64,04 h`** (`RC-T-114` achado 1), e
  `S15`, `S16`, `S17` vivem dentro dele;
- **nao ha reproducao independente.** O instrumento e copia verbatim; ver secao 9;
- **fora do escopo, por decisao de montagem e nao por esquecimento:** varrer o piso de `C1`
  (`T-119`); medir `C2`; refazer ou estender a perturbacao de `0,05 h` de `RES-T-115`; decidir
  se `C1` fica ou sai; comparar `A` e `Q` fora das 25 grades pre-registradas;
- **exclusoes do bundle que um critico deve olhar** (manifesto, secao Exclusoes): `medicao.txt`
  de T-116, `retrospectiva.js`, `RES-T-113` mais `RC-T-113`, `medir-c2-selecao.js`, `replay.js`,
  `varredura_w.txt`, `RES-T-047`. Nenhuma delas fornece numero usado aqui, e a montagem
  declarou o porque de cada uma. A que eu proprio olharia com mais cuidado e `medicao.txt` de
  T-116: ela traria a mediana de `n` por `W` por grade, e o meu cross-check do lado `C1` foi
  contra a tabela ja agregada de `RES-T-116` secao 3, nao contra os valores brutos.

## 11. Transferencia (papel, secao 8)

**A estrutura abstrata deste resultado se aplica a outra frente? SIM.**

**Estrutura abstrata:** *quando um instrumento discretiza a sua saida com um piso `p`, toda
estatistica que divide por um estimador de posicao baixa herda o piso — e o que muda de
estatistica para estatistica nao e SE ela herda, e QUANTAS observacoes no piso sao precisas
para que herde.* Para `A = max/min` basta **uma**; para `Q = P75/P25` com quantil tipo 7 e
`m <= 5` bastam **duas**; para um `P90/P10` bastariam mais. Trocar de estatistica move o
limiar, nao remove a doenca; o que a removeria e mudar a resolucao do instrumento ou exigir
`m` grande.

**Frentes candidatas:**

1. **qualquer outra razao de posicao sobre `media_recente_horas`** — a mesma `horas()`, o
   mesmo piso de `0,1 h`, e as mesmas amostras de 3 a 5 pontos. Custo real: baixo, e o mesmo
   replay. Risco de falsa analogia: **baixo**, porque e literalmente o mesmo instrumento e o
   mesmo dado;
2. **`C2` e a cobertura**, que e uma razao `n/total` e nao tem piso de arredondamento — a
   estrutura **nao** transfere para la, e dizer isso e parte do achado;
3. **o legado de teoria dos numeros**, onde constantes sao medidas como razoes sobre
   contagens discretizadas. Custo real: alto (corpus fora deste bundle, `C-043` esta sob
   `RC-C-043` com achado aberto). Risco de falsa analogia: **ALTO** — la o piso vem de
   truncamento de ponto flutuante e nao de arredondamento deliberado a uma casa, e as amostras
   sao de dezenas de pontos, nao de tres. **Nao proponho essa transferencia**; registro-a para
   que quem a quiser saiba que ela foi considerada e por que foi recusada.

**Transferencia gera hipotese, nao prova.** Nada aqui mede nenhuma das tres frentes.

## 12. Preflight

`npm run research:preflight` rodado ao final desta rodada; resultado registrado na transicao.

## 13. O que este resultado NAO afirma

Nao afirma que `C1` deva ficar ou sair. Nao afirma que `Q` seja melhor ou pior que `A`. Nao
afirma que a anomalia 7.1 de `RES-T-116` estivesse errada — afirma que o remedio que ela propos
e parcial. Nao afirma nada sobre o piso `10`, sobre `C2`, ou sobre instantes fora da cadeia
congelada. Nao promove claim, e nao pede promocao de nenhum.

**O registro desta falha e o que fecha a duvida que `RES-T-116` secao 7.1 deixou aberta**, que
e literalmente o que o `criterio_de_morte` diz que ela fecharia: a interacao entre `C1` e a
selecao **nao** e artefato do minimo de `A`. Sobrevive a troca de estatistica em 12 das 14
grades, e em 9 das 14 sob uma `Q` cujo quartil inferior nao toca o piso de resolucao.
