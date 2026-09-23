---
id: RES-T-116
tipo_documento: pesquisa.resultado
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-116
bundle_id: bundle:4c862fb1-bf2a-4b02-a81e-ccf4b58cc604
---

# RES-T-116 — medir se C1 muda a selecao de C3, com a mesma forma com que T-114 mediu C2

## 0. Aceite do bundle (papel, secao 1)

Conferido antes de tocar em dado, por comando, e cada linha nomeia o comando que a produziu.

- **digest das 56 fontes congeladas.** Um percurso da tabela "Fontes incorporadas" de
  `bundle/prova-contexto.md`, recomputando `sha256` e tamanho de cada arquivo sob
  `bundle/arquivos/`: **56 conferidas, 0 divergentes, 0 ausentes**;
- `sha256sum bundle/contexto.md` devolve
  `4fa6ae3dc1032b9a203f993070cf95e1b74bd0570db1f51a567afaa6df9ad8c0`, igual ao
  `contexto_sha256` do front matter de `prova-contexto.md`; `sha256sum bundle/tarefa.md`
  devolve `630210f87da21c968aef594ac675fa2f5652360c71093a81f5b89759a1501034`, igual ao
  `tarefa_sha256`;
- **cadeia congelada, a unica entrada do replay.**
  `bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv`, `sha256`
  `af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919` — identico ao declarado
  nas Instrucoes e em `RES-T-114` secao 2;
- **nao-truncamento.** `grep -c SENTINELA-T-116-INSTRUCOES-COMPLETAS bundle/instrucoes.md` = 1,
  em `bundle/instrucoes.md` de 26.609 B;
- **objetivo unico, criterio de morte presente, outbox declarada.** `bundle/tarefa.md` tem um
  objetivo; o criterio de morte esta no front matter e no corpo; `bundle/outbox/MANIFESTO.md`
  declara `resultado.md`, `propostas.md`, `codigo/*.js`, `tabelas/*.txt`, `*.csv`, `*.json`;
- **conflito bloqueante aberto contra T-116:** nenhum. Os dois bloqueantes que as Instrucoes
  ponto 5 declaram (`RC-T-106` e `RC-T-072`) sao contra ancestrais. O custo disso esta na
  secao 1.7, antes de qualquer numero.

**Aceito.** Nenhum motivo de recusa do papel secao 1 se aplica.

## 1. Pre-registro — escrito e congelado ANTES do primeiro numero

O bundle ja fixou as **grades** (25), os **controles** (N0, N1) e o **ground truth** (68 + 14
celulas). O que esta abaixo e o que sobrou para mim, e nada abaixo desta linha foi escrito
depois de eu ver qualquer valor que nao esteja declarado na secao 1.7.

### 1.1 Hipotese (papel, secao 2)

**Se** existir alguma das 25 grades em que o argmax de `A` sobre os sete `W` caia num `W` cuja
`mediana_t n(W,t)` fique abaixo de 10, **entao** `C1` exerce selecao sobre `C3`, **porque**
`C1` corta sempre um **prefixo** dos `W` — `n(W,t)` e nao-decrescente em `W` por construcao, ja
que a janela `(t - W, t]` so cresce — e `A = max_t s / min_t s` tende a ser maximizada
justamente nos `W` pequenos, onde poucos fechamentos entram na janela e a razao de extremos
fica volatil.

**A direcao e o objeto desta tarefa, e ela e OPOSTA a de T-114.** La, `C2` cortava um sufixo de
`W` grande e o argmax de `Q` vivia em `W` pequeno: as duas monotonias apontavam para lados
contrarios e por isso quase nunca se encontravam (`RC-T-113` achado 2, medido em `RES-T-114`
secao 4: corte a direita do argmax em 23 de 25). Aqui o corte e o argmax vivem na **mesma
ponta** do eixo. Se a hipotese estiver certa, `C1` deve morder muito mais do que `C2` mordeu, e
`RES-T-114` secao 11 estava certa ao classificar o risco de falsa analogia como **alto**.

### 1.2 Predicao

- **P1.** Em pelo menos uma das 25 grades o argmax de `A` cai num `W` reprovado por `C1`.
  Predigo que o criterio de morte **NAO** dispara. Predicao informada, nao cega — ver 1.7;
- **P2.** A contagem de grades com argmax inadmissivel sera **substancialmente maior** que a de
  T-114 (`2/25` para `C2`), por causa da direcao da secao 1.1. Fixo o limiar agora, para que a
  predicao possa errar: predigo **10 ou mais** das 25;
- **P3.** O conjunto admissivel por `C1` e **contiguo e sufixo em 25 de 25**, e
  `mediana_t n(W,t)` e nao-decrescente em `W` em **25 de 25**. Isto e a clausula que o
  `objetivo` da tarefa enuncia ao contrario (Instrucoes, "DEFEITO DECLARADO"); predigo a
  direcao que a definicao produz, e reporto a contagem nas duas direcoes de qualquer forma;
- **P4, contra mim.** Sob N1 o `theta` sera **alto** — predigo `theta` medio **acima de 0,25**,
  isto e, acima do `0,247` que T-114 mediu para `C2` —, e por isso predigo que a **contagem
  observada sozinha nao decide nada**. Se `C1` reprova `k` dos sete `W`, um argmax colocado ao
  acaso cai num reprovado com probabilidade da ordem de `k/7`, e uma contagem observada igual a
  essa taxa mede o TAMANHO do conjunto reprovado, nao interacao alguma. Reporto isso mesmo se
  P1 e P2 se confirmarem, e a secao 9 tem de dizer.

### 1.3 A grandeza que decide, declarada agora e nao depois

A pergunta que discrimina **nao** e "o argmax cai num `W` reprovado?" — essa e barata, e
`RC-T-114` achado 2 mede o preco de carimbar `passou` com um criterio que o acaso satisfaz. A
pergunta que discrimina e:

> **`C1` reprova o argmax de `A` MAIS do que um filtro qualquer do mesmo tamanho reprovaria?**

Operacionalmente: `delta = f_obs - <theta>`, onde `f_obs` e a fracao das 25 grades
nao-degeneradas com argmax inadmissivel e `<theta>` e a media dos `theta` de N1 sobre as mesmas
grades. `delta > 0` diz que a associacao real entre `W` e `s` empurra o argmax PARA a regiao que
`C1` corta; `delta ~ 0` diz que `C1` corta o argmax na taxa do proprio tamanho do corte e nada
mais; `delta < 0` diz o contrario da hipotese. **`delta` e indicativo e nao um teste**: as 25
grades nao sao independentes (22 sao janelas deslizantes com 4 de 5 instantes em comum, e G2
esta contido em G3), entao `f_obs` nao e uma proporcao amostral e eu **nao** computo `p`-valor.
Declaro isso agora para nao o computar depois.

### 1.4 Definicao operacional de "o argmax de `A` e admissivel por `C1`", e do segundo colocado

1. **Ordenacao de `A`.** Sobre os **sete** `W` da grade `0,5 < 1 < 2 < 3 < 5 < 7 < 10`,
   decrescente em `A`. **Empate resolve pelo `W` MENOR** (`C3`, `RES-T-106` secao 1.4:
   *"Empate: `W` menor"*);
2. **argmax** = o primeiro dessa ordenacao; **segundo colocado** = o segundo. Os dois sao
   tomados sobre os **sete**, e nao sobre os sobreviventes: e a ordem completa que `C1`
   filtraria;
3. **`A(W)`** = `max_t s(W,t) / min_t s(W,t)` (`RES-T-106` secao 1.4, criterio `C3`), com
   `s = media_recente_horas` do estado que e `vazao.gargalo` naquele instante (leitura top-1
   movel, `RES-T-106` secao 1.6), tomado sobre as celulas com `s` **nao nulo e estritamente
   positivo** — que e a convencao do instrumento congelado (`medirGrade`:
   `validos = s.filter(x => x !== null && x > 0)`) e a que reproduz o ground truth publicado.
   **Reporto quantas celulas essa convencao descarta em cada grade**, em vez de deixar o
   descarte implicito;
4. **`C1` admite `W`** sse `mediana_t n(W,t) >= 10` (`RES-T-106` secao 1.4), com a mediana
   tomada sobre **todos** os instantes da grade, inclusive os de `n = 0` — e assim que sai `0`
   para `W = 0,5d` na grade primaria publicada (`RES-T-106` secao 3), e adotar outro
   denominador quebraria o ground truth obrigatorio;
5. **corte de `C1`** = o **menor** `W` admissivel. Pela monotonia de `n` em `W` o conjunto
   admissivel deve ser um sufixo, mas **isso e verificado em cada grade e nao suposto** — e o
   que N0 mede, e e a segunda metade do objetivo da tarefa.

### 1.5 O ARREDONDAMENTO de `A`, e escolho a regra que NAO me protege

O instrumento congelado grava `A` com `Math.round(A * 10) / 10` — uma casa decimal —, e e nessa
forma que `A` aparece no ground truth (`3,2 / 2,7 / 8,2 / 9,1 / 1,8 / 2,0 / 2,5`) e na coluna
`A` de `medicao.txt`. Arredondar cria empates entre `W` vizinhos, e empate resolve pelo `W`
**menor**, que e justamente onde `C1` reprova: **o arredondamento empurra o veredito PARA o meu
sucesso**.

- **GOVERNANTE: `A` em precisao cheia, sem arredondamento.** E a definicao de `RES-T-106` secao
  1.4, e e a leitura que nao me salva;
- **reportada ao lado: `A` arredondada a uma casa**, que e a forma publicada e a unica contra a
  qual o cross-check com `medicao.txt` e possivel;
- **se as duas divergirem em alguma grade, a divergencia vai dita e nomeada**, com a grade, os
  dois argmax e os dois `A`. Nao escolho depois de ver.

O cross-check contra `medicao.txt` e feito na forma arredondada, casa a casa, e um `A` meu que
nao reproduza aquela coluna e **anomalia** do papel secao 7 — nao liberdade.

### 1.6 Os casos de borda, declarados antes de olhar

- **`m = 0`** (nenhum instante com `n >= 1`, ou nenhum `s` positivo): `A(W)` nao existe. O `W`
  fica **fora** da ordenacao e nao pode ser argmax nem segundo. Reportado como `—`;
- **`C1` reprova TODOS os sete `W` de alguma grade.** Literalmente o argmax seria inadmissivel,
  mas e o caso degenerado em que `C1` nao deixa nada para `C3` selecionar. Declaro agora que
  **nao conta** como evidencia de que `C1` exerce selecao. Reporto o veredito **literal** e o
  **nao-degenerado** (grades sem admissivel algum excluidas da contagem), e o **nao-degenerado
  GOVERNA** — a leitura que nao salva a tarefa, pela regra conservadora do papel secao 0.2;
- **`C1` admite TODOS os sete `W`.** O filtro nao filtra nada naquela grade; o argmax e
  trivialmente admissivel e a grade conta normalmente contra o criterio de morte. Reporto
  quantas grades sao assim, porque uma contagem alta aqui e o resultado mais interessante do
  lado negativo;
- **guarda de `RES-T-106` secao 1.4 (`m < 3` implica `W` inadmissivel).** E parte do criterio
  `C` publicado, mas o criterio de morte de T-116 nomeia **`C1`** e so ele. Reporto as **duas**
  leituras em cada grade: **(a)** `C1` puro — **GOVERNANTE**, porque e o que o criterio de morte
  enuncia; **(b)** `C1` mais a guarda. Divergencia entre as duas vai dita, nao escolhida;
- **`W = 0,5d`** fica marcado com `*` em toda tabela em que aparecer (`RC-T-106` achado 3).

### 1.7 Criterio de sucesso, criterio de morte, rigor

- **Sucesso:** existe **pelo menos uma** das 25 grades, nao-degenerada, em que o argmax de `A`
  sobre os sete `W` e um `W` que `C1` reprova, nomeada com a grade, o `W`, o `A` e a
  `mediana_t n` que o reprovou. **`RC-T-114` achado 2 e vinculante contra este criterio**, e por
  isso pre-registro a obrigacao: ao lado do carimbo eu publico
  `P(pelo menos uma inadmissivel | N1)`, calculada dos `theta` por grade sob a hipotese de
  independencia que as grades **nao** tem, declarada como indicativa. Se essa probabilidade for
  alta, **satisfazer o criterio nao e evidencia**, e a secao 9 diz isso ao lado do carimbo;
- **Criterio de morte, integral de `tarefa.md`:** *"se em todas as 25 grades o argmax de `A` for
  admissivel por `C1`, e o segundo tambem, entao `C1` nunca se exerce sobre a selecao no regime
  observado e a tarefa **falha** — pela mesma forma do criterio de T-114, e com o mesmo efeito:
  o registro da falha e o que autoriza discutir se `C1` sobrevive como etapa separada."* "Todas
  as 25 grades" = as pre-registradas no bundle e nenhuma outra. Se disparar, registro `falhou`,
  **nao** acrescento grade, **nao** troco de leitura para escapar, e **nao** tiro a conclusao de
  arquitetura que o enunciado oferece — ele diz que o registro AUTORIZA DISCUTIR, e discutir e
  de outro papel;
- **Rigor pretendido: R2.** Nao pode passar de R2: e replay determinista sobre uma unica
  realizacao da fila, sem replica independente do processo gerador. Identico a T-114 pela mesma
  razao.

### 1.8 N1 — o poder, declarado antes de rodar

- **Permutacao:** dentro de cada instante `t`, os **sete** valores `s(W,t)` sao embaralhados
  ENTRE os `W`, inclusive os ausentes, o que preserva exatamente a marginal por instante e
  destroi so a associacao entre `W` e a grandeza. **`n(W,t)` e portanto `C1` NAO sao
  permutados**: e a estrutura de `C1` que esta sob teste (Instrucoes, N1);
- **`theta`** = fracao de seeds em que o argmax de `A` cai num `W` que `C1` reprova, com `A`
  recomputada em precisao cheia sobre os `s` permutados e o mesmo desempate;
- **Seeds: 200 por grade**, acima do piso de 20 do papel secao 4. O limiar de leitura e central
  e nao exige p99, entao o piso ja bastaria; uso 200 para que o erro binomial de `theta` por
  grade fique perto de `0,03` e nao domine `delta`. Gerador determinista `mulberry32`, seeds
  `1..200`, embaralhamento Fisher-Yates — os mesmos de T-114, para que os dois `theta` sejam
  comparaveis;
- **Poder, e ele e diferente do de T-114.** Em T-114 o interesse era "sob o nulo o argmax cai
  acima do corte com frequencia suficiente para que nao cair seja informativo", e o limiar era
  `theta >= 0,10`. Aqui eu **espero** `theta` alto (P4), e o que precisa de poder e o SINAL de
  `delta`. Declaro o limiar agora: considero `delta` **legivel** se
  `|delta| >= 0,10`; abaixo disso registro `delta` **indistinguivel de zero na resolucao desta
  medicao** e digo que a contagem observada mede o tamanho do corte e nao interacao;
- **Reporte:** `theta` medio `+/- sigma`, min e max sobre as 25 grades, o `theta` de cada grade,
  `f_obs`, `delta`, e `P(pelo menos uma | N1)`.

### 1.9 Contaminacao do pre-registro, declarada e nao escondida

Sou o mesmo ator que montou o bundle (papel, secao 0, etapa 0), e **por isso esta secao e mais
longa do que seria**: quem escolheu as fontes foi eu, e o que sustenta a honestidade da escolha
e o registro, nao um segundo ator.

- **as grades, os controles e o ground truth nao sao meus:** vieram de `RES-T-114` e de
  `RES-T-106`, montados por outros atores em outras tarefas. Eu os copiei; nao os escolhi;
- **o que eu JA VI antes de escrever este pre-registro, durante a etapa 0**, e que torna P1 e P2
  **informadas e nao cegas**:
  - o ground truth da grade primaria integral (`n`, cobertura, `A`, `Q`, `m` e as medianas de
    `n`), porque ele e insumo obrigatorio;
  - a tabela das 25 grades de `RES-T-114` secao 3 — argmax de `Q`, segundo, corte de `C2` e
    `theta` de `C2` — integral;
  - **as primeiras 60 linhas de `medicao.txt`**, lidas para conferir que o arquivo servia: elas
    contem a tabela completa de **G1** (incluindo a coluna `A`: `7,7 / 4,5 / 1,2 / 1,2 / 1,1 /
    1,1 / 1,0` e a linha `n` de `W = 0,5d`) e as **tres primeiras linhas de G2**. Isto e, eu vi
    o argmax de `A` de G1 e parte do de G2 antes de escrever P1 e P2. Declaro os valores em vez
    de dizer vagamente que "vi alguma coisa";
  - `RC-T-114` achado 1, integral, que me deu o mecanismo do episodio `S17`-`S20` antes de eu
    medir qualquer coisa;
  - **nao vi** nenhuma mediana de `n` de nenhuma das 25 grades, nem qualquer `A` de `G3` ou de
    `S1..S22` alem do que esta acima. As 25 medianas de `n` por `W` nao estao publicadas em
    lugar nenhum do bundle — e por isso a medicao existe;
- **P2 e uma predicao com numero (`>= 10 de 25`) exatamente porque P1 estava contaminada.** Uma
  predicao que so diz "pelo menos uma" e satisfeita por G1 sozinha, que eu ja vi. `>= 10` pode
  errar;
- **`RC-T-106` achado 5 me deu, antes de medir, a razao estrutural de `C1` nunca ter sido visto
  filtrar** (o piso de 10 servia de admissibilidade por `W` e de criterio de morte universal ao
  mesmo tempo em T-106). Se eu achar `C1` filtrando, isso **nao** e surpresa e nao pode ser
  apresentado como tal;
- **duas fontes deste bundle estao sob parecer `bloqueante` aberto** (`RC-T-106` contra
  `RES-T-106`, `RC-T-072` contra `RES-T-072`) e quatro sob `maior` aberto (`RC-T-114`,
  `RC-T-115`, `RC-T-113`, `RC-T-107`). **`C1` e o piso de 10 vem de `RES-T-106` secao 1.4**,
  isto e, de uma entrega cujo veredito esta sob bloqueante. O custo: se `RC-T-106` derrubar
  `RES-T-106`, o objeto que T-116 mede muda de definicao e este resultado inteiro cai junto.
  Declaro a dependencia; nao a resolvo, porque resolver parecer alheio nao e desta tarefa;
- **defeito no proprio enunciado, herdado da proposta.** O `objetivo` diz, na primeira clausula,
  que `C1` *"corta um prefixo de `W` pequeno"* (correto) e, na ultima, que se meca *"em quantas
  o conjunto admissivel por `C1` e de fato um prefixo"* (incompativel com a primeira: o
  admissivel e o complemento do cortado, logo um sufixo). A contradicao ja estava em
  `PROP-T-114` linha 45, congelada neste bundle, e nao foi introduzida pelo fluxo. Meco a FORMA
  do conjunto e reporto nas duas direcoes (1.4 item 5, P3); registro o defeito em
  `outbox/propostas.md` para o `planejador`.

### 1.10 Congelamento

Tudo acima e o pre-registro. Ele foi escrito no arquivo e hasheado **antes** de o programa de
medicao existir. Receita exata de verificacao, conferida por mim depois de escreve-la:

```
sed -n '1,/^<!-- FIM-DO-PRE-REGISTRO-T-116 -->$/p' research/tarefas/T-116/outbox/resultado.md | sha256sum
```

O valor esta publicado na secao 1.11, **abaixo** da sentinela e portanto fora da regiao
hasheada — um hash impresso dentro da propria regiao que ele autentica nao pode ser reproduzido
por receita nenhuma, que e a forma exata do defeito de `RC-T-107` achado 3.

<!-- FIM-DO-PRE-REGISTRO-T-116 -->

### 1.11 Valor do congelamento

**`dbd2c1f9cbc92a327f03f9312708793a926d7fdd56672f763e3ee829d7fb4f60`**, sobre as 258 linhas da
regiao delimitada, obtido pela receita da secao 1.10 **antes** de o arquivo
`outbox/codigo/medir-c1-selecao.js` existir. A ordem esta no ledger: a transicao para
`executando` e de `2026-08-27T04:07Z`, o congelamento e anterior a criacao do programa, e o
`sha256` do programa esta publicado na secao 2.

## 2. Instrumento e ground truth (papel, secao 3)

Programa: `outbox/codigo/medir-c1-selecao.js`, `sha256`
`4999e06ef514183e241bd6c71834b4b9e9147d5b14a32443ffa77b3441a3d592`, 27.173 B. Saida bruta
integral: `outbox/tabelas/medicao.txt`, `sha256`
`94ecab1f3428f64db54a8d85f7ce8b228c9fe1782fd6607c5f79036124be2524`, 50.921 B. Entrada:
`bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv`, `sha256`
`af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`, conferido dentro do
programa antes de qualquer conta — nao abortou. Comando unico, rodado da pasta da tarefa:

```
node outbox/codigo/medir-c1-selecao.js > outbox/tabelas/medicao.txt
```

`horas`, `mediana`, `GRADE_W`, `vazaoAsOf`, `quantil7`, `calcularQ`, `mulberry32`,
`embaralhar`, `G1`, `G2`, `G3`, `S`, `GRADES` e `DEFINIDOR` sao **copia verbatim** de
`medir-c2-selecao.js` de T-114, congelado neste bundle. `carregarCadeiaCongelada` foi
**reescrita**: a de T-114 extraia a cadeia de um bloco cercado dentro das Instrucoes, e as
Instrucoes de T-116 nao tem bloco nenhum — a minha le o `.csv` congelado e confere o mesmo
`sha256`. O que e **novo** e so isto: `calcularA` (a razao de extremos, em forma cheia e
arredondada), `medianaN` e `c1`, a analise de forma do conjunto admissivel, o `n1` sobre `A`, e
a secao post-hoc 6. `retrospectiva.js` **nao** foi executado; entrou so como leitura. O programa
nao grava arquivo nenhum: escreve em `stdout`, e o redirecionamento e meu.

### 2.1 Ground truth — 82 de 82 celulas identicas

Reproduzido a partir da cadeia congelada e de mais nada, contra a grade primaria publicada:

| W (d) | `n` por instante | cob. mediana | `A(W)` | `Q(W)` | `m` | **`mediana_t n`** | **`C1`** |
|--:|---|--:|--:|--:|--:|--:|:-:|
| 0,5 * | 6/6/0/0/0 | 0,000 | 3,2 | 1,71 | 2 | **0** | **ABAIXO** |
| 1 | 9/14/6/0/0 | 0,059 | 2,7 | 1,74 | 3 | **6** | **ABAIXO** |
| 2 | 18/23/20/6/0 | 0,198 | 8,2 | 3,75 | 4 | **18** | ok |
| 3 | 28/32/29/21/6 | 0,287 | 9,1 | 3,13 | 5 | **28** | ok |
| 5 | 36/47/48/44/36 | 0,450 | 1,8 | 1,07 | 5 | **44** | ok |
| 7 | 56/69/56/54/50 | 0,554 | 2,0 | 1,60 | 5 | **56** | ok |
| 10 | 77/91/88/77/76 | 0,871 | 2,5 | 2,15 | 5 | **77** | ok |

Sequencia de estados obtida `criada / criada / criada / contexto_pendente / contexto_pendente`,
igual a publicada. **Celulas conferidas: 82. Iguais: 82. Divergentes: 0.** As 82 sao as 68 de
`RES-T-114` secao 2.1 (5 estados, 35 valores de `n`, 7 coberturas medianas, 7 `A`, 7 `Q`, 7 `m`)
mais **14 novas**: as 7 medianas de `n` e os 7 vereditos de `C1` publicados em `RES-T-106`
secao 3. A contagem sai do programa, secao 0 da saida bruta.

**As 68 nao sao corroboracao independente** — ja foram reproduzidas por T-114 e, por
implementacao independente, por `RC-T-114`, e as Instrucoes mandam dizer isso. **As 14 sao a
primeira reproducao das medianas de `C1` a partir da cadeia congelada**: `RES-T-106` as publicou
a partir do repositorio vivo, e ate agora ninguem as tinha regenerado. Elas batem casa a casa,
inclusive nos dois `ABAIXO`.

Na grade primaria o admissivel por `C1` e `{2, 3, 5, 7, 10}` — **contiguo, sufixo, nao
prefixo** —, o argmax de `A` e `3d` e o segundo e `2d`, e os dois sao admissiveis. Isto e o
ponto de partida declarado nas Instrucoes, nao um resultado.

### 2.2 Cross-check do instrumento contra a coluna `A` ja publicada

As Instrucoes obrigam: *"o seu resultado sobre `A` tem de bater com essa coluna, e divergencia
e anomalia"*. Comparei a minha coluna `A` arredondada, celula a celula, contra a coluna `A` de
`bundle/arquivos/research/tarefas/T-114/outbox/tabelas/medicao.txt`, por um percurso que abre as
25 tabelas dos dois arquivos e casa por `(grade, W)`:

**175 celulas comparadas (25 grades x 7 `W`). Iguais: 175. Divergentes: 0. Ausentes: 0.**

Isto confere que o meu `A` e o `A` de T-114 sao a mesma grandeza calculada do mesmo jeito sobre
a mesma cadeia. **Nao e corroboracao independente de `A`** — e a mesma implementacao, copiada.
O que ele exclui e a hipotese de eu ter medido outra coisa e chamado de `A`.

### 2.3 As grades, conferidas em codigo contra o conjunto definidor

25 grades: `G1` (6 instantes), `G2` (5), `G3` (26), `S1..S22` (5 cada). O programa testa cada
instante das 25 contra o conjunto definidor reconstruido em codigo — 21 instantes distintos:
**colisoes: NENHUMA**. `G2` esta contido em `G3`, conferido em codigo e declarado, e nao
apresentado como duas grades independentes.

## 3. O resultado — as 25 grades

Colunas: argmax de `A` em precisao cheia (GOVERNANTE, pre-registro 1.5); segundo colocado;
corte de `C1` (o **menor** `W` admissivel); o conjunto admissivel e a sua forma;
admissibilidade do argmax pela leitura **(a)** `C1` puro (GOVERNANTE) e **(b)** `C1` mais a
guarda; `theta` do modelo nulo N1.

| grade | argmax `A` | 2o | corte `C1` | admissiveis | forma | argmax adm. (a) | 2o adm. (a) | argmax adm. (b) | `theta` N1 |
|---|--:|--:|--:|---|---|:-:|:-:|:-:|--:|
| G1 | 0,5 * | 1 | 0,5 | todos os 7 | todos | SIM | SIM | SIM | 0,000 |
| G2 | 3 | 2 | 2 | {2,3,5,7,10} | sufixo | SIM | SIM | SIM | 0,270 |
| **G3** | **1** | 2 | 2 | {2,3,5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0,500 |
| S1 | 2 | 3 | 1 | {1,2,3,5,7,10} | sufixo | SIM | SIM | SIM | 0,155 |
| S2 | 2 | 3 | 1 | {1,2,3,5,7,10} | sufixo | SIM | SIM | SIM | 0,100 |
| S3 | 3 | 2 | 1 | {1,2,3,5,7,10} | sufixo | SIM | SIM | SIM | 0,170 |
| S4 | 3 | 2 | 1 | {1,2,3,5,7,10} | sufixo | SIM | SIM | SIM | 0,145 |
| S5 | 3 | 0,5 * | 1 | {1,2,3,5,7,10} | sufixo | SIM | **NAO** | SIM | 0,180 |
| **S6** | **0,5 \*** | 3 | 1 | {1,2,3,5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0,145 |
| **S7** | **0,5 \*** | 1 | 2 | {2,3,5,7,10} | sufixo | **NAO** | **NAO** | **NAO** | 0,315 |
| **S8** | **1** | 3 | 2 | {2,3,5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0,310 |
| **S9** | **1** | 3 | 2 | {2,3,5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0,280 |
| **S10** | **1** | 3 | 2 | {2,3,5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0,260 |
| **S11** | **2** | 1 | 3 | {3,5,7,10} | sufixo | **NAO** | **NAO** | **NAO** | 0,470 |
| **S12** | **2** | 3 | 3 | {3,5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0,465 |
| **S13** | **2** | 3 | 3 | {3,5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0,450 |
| **S14** | **2** | 3 | 3 | {3,5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0,440 |
| **S15** | **3** | 5 | 5 | {5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0,620 |
| **S16** | **2** | 3 | 5 | {5,7,10} | sufixo | **NAO** | **NAO** | **NAO** | 0,620 |
| **S17** | **3** | 10 | 5 | {5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0,585 |
| S18 | 3 | 10 | 0,5 | todos os 7 | todos | SIM | SIM | SIM | 0,000 |
| S19 | 3 | 10 | 0,5 | todos os 7 | todos | SIM | SIM | SIM | 0,000 |
| S20 | 10 | 5 | 0,5 | todos os 7 | todos | SIM | SIM | SIM | 0,000 |
| S21 | 0,5 * | 10 | 0,5 | todos os 7 | todos | SIM | SIM | SIM | 0,000 |
| **S22** | **0,5 \*** | 1 | 1 | {1,2,3,5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0,140 |

`*` marca `W = 0,5d` em toda tabela em que ele aparece (`RC-T-106` achado 3).

**Grades degeneradas (`C1` nao admite nenhum `W`): 0.** O caso de borda do pre-registro 1.6 nao
ocorreu, e por isso o veredito literal e o nao-degenerado coincidem. **Grades saturadas (`C1`
admite os sete `W`): 5** — `G1`, `S18`, `S19`, `S20`, `S21`. A outra borda **ocorreu**, e ela
governa a leitura de `theta` (secao 5).

### 3.1 O criterio de morte NAO dispara

Ele exige que **em todas** as 25 grades o argmax **e** o segundo sejam admissiveis por `C1`.

- argmax inadmissivel por `C1` (a): **14 das 25** — `G3`, `S6`, `S7`, `S8`, `S9`, `S10`, `S11`,
  `S12`, `S13`, `S14`, `S15`, `S16`, `S17`, `S22`;
- segundo inadmissivel por `C1` (a): **4 das 25** — `S5`, `S7`, `S11`, `S16`;
- argmax inadmissivel sob a leitura (b), `C1` mais a guarda: **as mesmas 14**. As duas leituras
  **coincidem grade a grade**, e digo isso em vez de deixar a coincidencia implicita: a guarda
  nao acrescentou nem tirou nenhuma grade.

**Veredito literal (25 grades): NAO DISPARA. Veredito nao-degenerado (GOVERNANTE): NAO
DISPARA.**

Minha predicao **P1 se confirmou**, mas ela estava contaminada (secao 1.9) e nao vale como
acerto. **P2 arriscava um numero — `>= 10` das 25 — e acertou: 14.** Essa e a unica das minhas
predicoes que podia errar contra mim e nao errou.

### 3.2 A grade que sustenta o criterio de sucesso, nomeada com numero

**`S15`** — instantes `2026-08-23T15:00Z`, `2026-08-23T21:00Z`, `2026-08-24T03:00Z`,
`2026-08-24T09:00Z`, `2026-08-24T15:00Z`; gargalo `contexto_pendente` nos cinco:

| W (d) | `n` por instante | `mediana_t n` | `C1` | `s = media_recente_horas` | `m` | `A` |
|--:|---|--:|:-:|---|--:|--:|
| 0,5 * | 0/0/0/0/0 | 0 | **reprova** [vacuo] | —/—/—/—/— | 0 | — |
| 1 | 0/0/0/0/0 | 0 | **reprova** [vacuo] | —/—/—/—/— | 0 | — |
| 2 | 4/3/0/0/0 | 0 | **reprova** [vacuo] | 0,1/0,1/—/—/— | 2 | 1,0000 |
| **3** | 18/13/9/7/4 | **9** | **reprova** | 8,8/8,8/7,4/9,5/0,1 | 5 | **95,0000** |
| 5 | 43/41/38/37/35 | 38 | ok | 12,8/13,4/13,2/12,7/12,4 | 5 | 1,0806 |
| 7 | 53/52/51/50/50 | 51 | ok | 10,4/10,6/10,8/11/11 | 5 | 1,0577 |
| 10 | 77/77/76/76/75 | 76 | ok | 7,2/7,2/7,3/7,3/7,4 | 5 | 1,0278 |

Ordem de `A`: `3 > 5 > 7 > 10 > 2` (os dois `W` com `m = 0` ficam fora da ordenacao, pelo
pre-registro 1.6). **argmax = `3d`, `A(3d) = 95,0000`, `mediana_t n = 9`, UM abaixo do piso 10:
`C1` reprova.** Corte de `C1` = `5d`, **a direita** do argmax (indice 5 contra indice 4). Sem
`C1`, `C3` selecionaria `3d` com `A = 95,0000`; com `C1`, o selecionado passa a ser `5d` com
`A = 1,0806`. **`C1` mudou a selecao**, e mudou por um fator de `87,91` na propria grandeza que
`C3` diz maximizar.

### 3.3 O que essas 14 grades NAO sao

- **Nao sao 14 achados.** `S6..S17` sao janelas deslizantes de `G3` com 4 dos 5 instantes em
  comum com as vizinhas, e `G3` as contem todas. Reporto como as Instrucoes exigem: janelas
  DISTINTAS com argmax inadmissivel = **14**; **episodios distintos = 2** — o bloco contiguo
  `S6..S17` (indices 6 a 21 de `G3`, isto e, de `2026-08-21T09:00Z` a `2026-08-25T03:00Z`) mais
  `S22` (`2026-08-25T09:00Z` a `2026-08-26T09:00Z`), separados pelas quatro grades saturadas
  `S18..S21`. `G3` nao e um terceiro episodio: e a grade que contem o primeiro;
- **Sobrevivem a mudanca de escala, e isso e o inverso de T-114.** La o efeito existia em
  `S19`/`S20` (5 instantes) e desaparecia em `G3` (26), e a entrega registrou isso como
  limitacao real. Aqui `G3` **tambem** tem argmax inadmissivel — argmax `1d` com
  `mediana_t n = 9`, corte em `2d`. O efeito de `C1` nao e da cardinalidade 5;
- **Nao sao todas de margem larga, e uma e de margem literalmente nula.** Comparando
  `A(argmax)` com `A(corte)`, isto e, o que `C3` escolheria sem `C1` contra o que escolhe com
  `C1`:

  | grade | argmax | `A(argmax)` | corte | `A(corte)` | razao |
  |---|--:|--:|--:|--:|--:|
  | **G3** | 1 | **505,0000** | 2 | **505,0000** | **1,00** |
  | S22 | 0,5 * | 5,5250 | 1 | 4,3238 | 1,28 |
  | S6 | 0,5 * | 4,0000 | 1 | 2,0769 | 1,93 |
  | S7 | 0,5 * | 4,0000 | 2 | 1,5000 | 2,67 |
  | S8 | 1 | 32,0000 | 2 | 7,3333 | 4,36 |
  | S9 | 1 | 32,0000 | 2 | 5,8667 | 5,45 |
  | S10 | 1 | 32,0000 | 2 | 5,5882 | 5,73 |
  | S11 | 2 | 95,0000 | 3 | 8,2667 | 11,49 |
  | S13 | 2 | 95,0000 | 3 | 1,5946 | 59,58 |
  | S12 | 2 | 95,0000 | 3 | 1,4091 | 67,42 |
  | S14 | 2 | 95,0000 | 3 | 1,3514 | 70,30 |
  | S15 | 3 | 95,0000 | 5 | 1,0806 | 87,91 |
  | S17 | 3 | 505,0000 | 5 | 2,1290 | 237,20 |
  | S16 | 2 | 482,0000 | 5 | 1,8145 | 265,64 |

  **`G3` e o caso em que `C1` troca a selecao sem trocar o valor:** `A(1d)` e `A(2d)` valem
  `505,0000` os dois, identicos ate a quarta casa, e o argmax e `1d` **so pelo desempate por
  `W` menor**. Nessa grade `C1` muda **qual** `W` e escolhido e nao muda **nada** do que `C3`
  diz maximizar. Registro contra o meu proprio resultado: das 14, uma e vacua nesse sentido
  preciso, e as duas seguintes (`S22`, `S6`) tem razao abaixo de 2.

## 4. N0 — o controle de estrutura, e ele responde a segunda metade do objetivo

| medida | resultado |
|---|---|
| conjunto admissivel por `C1` e **contiguo** | **25 de 25** |
| conjunto admissivel por `C1` e **sufixo** | **25 de 25** |
| conjunto admissivel por `C1` e **prefixo** | **5 de 25** |
| `mediana_t n(W,t)` nao-decrescente em `W` | **25 de 25** |
| `n(W,t)` nao-decrescente em `W`, instante a instante | **25 de 25**, em todas as celulas |
| corte de `C1` a **esquerda** do argmax (por indice) | **11 de 25** |
| grades degeneradas (`C1` nao admite nenhum `W`) | **0** |
| grades saturadas (`C1` admite os sete `W`) | **5** |
| divergencia entre argmax de `A` cheia e arredondada | **0 de 25** |

**A monotonia foi verificada e nao suposta**, como as Instrucoes exigem: vale em todas as
celulas de todas as grades, na contagem `n` e na mediana. Minha predicao **P3 se confirmou nas
tres contagens**.

### 4.1 A clausula "prefixo" do objetivo e satisfeita apenas por vacuidade

O `objetivo` da tarefa pede *"em quantas o conjunto admissivel por `C1` e de fato um prefixo"*,
o que contradiz a sua propria primeira clausula (Instrucoes, "DEFEITO DECLARADO"; a contradicao
ja estava em `PROP-T-114` linha 45, congelada neste bundle). Medido:

- **sufixo em 25 de 25**, que e a direcao que a definicao produz;
- **prefixo em 5 de 25** — e as cinco sao **exatamente as cinco grades saturadas** (`G1`, `S18`,
  `S19`, `S20`, `S21`), onde o admissivel e o conjunto inteiro dos sete `W` e portanto e
  trivialmente prefixo E sufixo ao mesmo tempo. **Em nenhuma grade o admissivel foi um prefixo
  proprio.** A leitura literal da ultima clausula do objetivo responde "5"; a leitura que a
  primeira clausula e a definicao sustentam responde "0". Reporto as duas, como o pre-registro
  1.4 item 5 e P3 mandam, e nao escolho por conta propria qual delas o `planejador` quis.

### 4.2 O corte a direita do argmax e o espelho exato de T-114

`RES-T-114` secao 4 mede, para `C2`: *"corte de `C2` a direita do argmax: **23 de 25** — falha
exatamente em `S19` e `S20`"*. Aqui, para `C1`: **corte a esquerda do argmax em 11 de 25**, isto
e, **a direita em 14 de 25** — e as 14 sao exatamente as 14 grades da secao 3.1. O que em T-114
era a coincidencia quase-dedutiva de duas monotonias opostas aqui **nao existe**: `C1` corta a
mesma ponta em que `A` tende a ser maximizada, e por isso os dois se encontram em mais da metade
das grades.

## 5. N1 — o modelo nulo, o poder, e o que ele TIRA do resultado

Permutacao dos sete `s(W,t)` entre os `W` dentro de cada instante, com `n` e portanto `C1`
mantidos reais; 200 seeds por grade, `mulberry32`, seeds `1..200`, Fisher-Yates — os mesmos
parametros de T-114, para que os dois `theta` sejam comparaveis.

- **`theta` medio = `0,2648`; `sigma` = `0,2012`; min = `0,000`; max = `0,620` (`S15` e
  `S16`)**, sobre as 25 grades;
- minha predicao **P4 se confirmou**: predisse `theta` medio acima de `0,25`, medi `0,2648`,
  contra `0,2470` de T-114;
- **`f_obs` = `14/25` = `0,5600`**;
- **`delta` = `f_obs - <theta>` = `+0,2952`**. O limiar de legibilidade pre-registrado era
  `|delta| >= 0,10`: **LEGIVEL**, e positivo.

**O que `delta > 0` diz, e so isso:** a associacao real entre `W` e `s` poe o argmax de `A`
dentro da regiao que `C1` corta **cerca de duas vezes mais** do que a permutacao de rotulo o
poria. Isto e, `C1` nao esta apenas cortando 2 ou 3 dos 7 `W` e apanhando o argmax por acaso —
o argmax **prefere** a ponta que `C1` corta.

**O que `delta` NAO e, e ja estava declarado em 1.3:** nao e um teste. As 25 grades nao sao
independentes — 22 sao janelas deslizantes com 4 de 5 instantes comuns, `G2` esta contido em
`G3` —, entao `f_obs` nao e proporcao amostral e **nao computo `p`-valor**, porque nao existe
denominador honesto aqui. E a mesma advertencia que `RES-T-114` secao 5 fez sobre `2/25`.

### 5.1 O `theta = 0,000` de cinco grades e por construcao, e nao por medicao

Nas cinco grades saturadas `C1` nao reprova `W` nenhum. Entao **nao existe `W` reprovado onde o
argmax permutado pudesse cair**, e `theta = 0` sai da definicao, nao do dado. Digo isso porque
essas cinco puxam `<theta>` para baixo e portanto **inflam `delta`**.

### 5.2 O mesmo `delta` sem as cinco saturadas — POST-HOC, e nao me enfraquece

Esta re-agregacao **nao estava pre-registrada**; escrevi-a depois de ver a secao 5, e a marco
como post-hoc na saida bruta (secao 6.a) e aqui. Ela nao remede nada: reusa as mesmas celulas.

- grades = **20** | `<theta>` = **`0,3310`** | `f_obs` = **`14/20` = `0,7000`** |
  **`delta` = `+0,3690`**.

O `delta` **sobe** em vez de cair, porque as cinco saturadas nao podiam contribuir para `f_obs`
tampouco. Registro o resultado como ele saiu; se tivesse caido abaixo do limiar, a secao 9 teria
de dizer isso, e digo agora que teria.

## 6. Os controles do papel secao 4 que NAO se aplicam

Shuffle, jitter `sigma = 0,1` e sensibilidade a binning **nao se aplicam**: nao ha medicao de
dependencia nesta tarefa — nem correlacao, nem informacao mutua, nem `R2`, nem qui-quadrado.
Digo isso em vez de omitir, como as Instrucoes exigem. O unico controle estocastico e N1, e ele
e de permutacao de rotulo, nao de dependencia.

## 7. Anomalias, reportadas antes de interpretar (papel, secao 7)

### 7.1 Em 11 das 14 grades positivas, o `A` do argmax e uma divisao por `0,1 h`

Este e o achado mais importante contra o meu proprio resultado, e por isso vem primeiro.

| grade | argmax | `A` | `min_t s` | `max_t s` | `m` |
|---|--:|--:|--:|--:|--:|
| G3 | 1 | 505,0000 | **0,1** | 50,5 | 19 |
| S8 | 1 | 32,0000 | **0,1** | 3,2 | 5 |
| S9 | 1 | 32,0000 | **0,1** | 3,2 | 4 |
| S10 | 1 | 32,0000 | **0,1** | 3,2 | 3 |
| S11 | 2 | 95,0000 | **0,1** | 9,5 | 5 |
| S12 | 2 | 95,0000 | **0,1** | 9,5 | 5 |
| S13 | 2 | 95,0000 | **0,1** | 9,5 | 4 |
| S14 | 2 | 95,0000 | **0,1** | 9,5 | 3 |
| S15 | 3 | 95,0000 | **0,1** | 9,5 | 5 |
| S16 | 2 | 482,0000 | **0,1** | 48,2 | **2** |
| S17 | 3 | 505,0000 | **0,1** | 50,5 | 5 |
| S6 | 0,5 * | 4,0000 | 1,0 | 4,0 | 5 |
| S7 | 0,5 * | 4,0000 | 1,0 | 4,0 | 4 |
| S22 | 0,5 * | 5,5250 | 8,0 | 44,2 | 4 |

**`0,1 h` e o menor valor nao nulo que `horas()` pode devolver**: ela arredonda a uma casa
(`Math.round(ms/HORA * 10) / 10`). Entao, sempre que uma janela apanha um unico fechamento
quase instantaneo, `A` daquele `W` vira `10 x max_t s`, e o `W` vira argmax por construcao do
instrumento, nao por propriedade da janela.

**O que era esperado:** que o argmax de `A` marcasse a janela de maior faixa dinamica. **O que
foi observado:** que em 11 de 14 casos ele marca a janela que apanhou um minimo no piso de
resolucao. **Por que e estranho:** porque `A` deixa de ordenar janelas e passa a ordenar
acidentes de amostragem. **O teste que distingue bug de fenomeno:** recomputar as 25 grades com
uma estatistica insensivel ao minimo — que e exatamente `Q = P75/P25`, ja definida em
`RES-T-107` secao 1.3 e ja disponivel no instrumento — e ver se as 14 sobrevivem. **NAO fiz esse
teste**: ele nao esta pre-registrado, `C3` maximiza `A` e nao `Q` no criterio publicado, e
acrescenta-lo agora seria escolher instrumento depois de ver resultado. Registro como o teste
que falta e proponho como tarefa (`outbox/propostas.md`, proposta 1).

**Isto NAO e descoberta minha.** `RES-T-106` secao 7.2 ja registrou, contra o proprio autor, que
`A(W)` e instavel; `RC-T-106` achado 3 mediu que `A(0,5d)` foi impresso sem a marca da guarda; e
a decisao de `RC-T-106` sobre a proposta 2 registrou `A(1d) = A(2d) = A(3d) = 495x` na grade
secundaria, com a frase *"tres janelas diferentes com amplitude identica ao decimo nao e medida
de janela"* — que foi a razao de `T-107` existir. As Instrucoes deste bundle declararam a
fragilidade de `A` **antes** da medicao. O que e novo e a **quantificacao no regime das 25
grades**: 11 de 14.

**E isto corta nos dois sentidos, e o segundo sentido e a favor de `C1`.** Um `W` cujo `A` e
inflado por um unico minimo no piso e, por definicao, um `W` sub-amostrado; e rejeitar `W`
sub-amostrado e literalmente o que `C1` existe para fazer (`RES-T-106` secao 1.4, *"piso de
amostra"*). As 11 grades sao, ao mesmo tempo, a evidencia mais forte de que `C1` muda a selecao
e a evidencia mais forte de que a selecao que ele muda estava errada. **Nao decido entre as
duas leituras** — decidir e emitir decisao de arquitetura, e isso e de outro papel.

### 7.2 `C1` admite janela literalmente vazia — `OP-450` reproduzida FORA do seu objeto

`OP-450` mede que `C2` da nota maxima a janela vazia, porque `C2` so tem teto. Medido aqui, o
mesmo defeito aparece em `C1`, que so tem **piso** — e por isso nao deveria admitir vazio:

**Em 11 pares `(grade, W)`, distribuidos por 7 das 25 grades, `C1` ADMITE um `W` que tem
`n = 0` em pelo menos um instante.** Os casos extremos:

- `S20`, `W = 0,5d`: `n = 13/17/30/26/0`, `mediana_t n = 17`, `C1` **admite** uma janela de 12 h
  que esta literalmente vazia em um dos cinco instantes;
- `S18`, `W = 0,5d`, `W = 1d` e `W = 2d`: os tres comecam com **dois zeros** —
  `0/0/13/17/30` em `0,5d` (mediana 13) e `0/0/13/17/43` em `1d` e em `2d` (mediana 13) —, e
  `C1` admite os tres;
- `G2`, `W = 2d`: `n = 19/25/17/4/0`, mediana 17, admitido.

A causa e a **mediana**: ela ignora ate dois zeros em cinco instantes sem se mover. Um piso
sobre a mediana nao e um piso sobre a amostra — e um piso sobre o instante tipico. **Nao proponho
o conserto** (um `C1` sobre o minimo, ou sobre a fracao de instantes com `n >= 1`), porque a
decisao e de outra tarefa; registro a medicao e proponho a tarefa.

### 7.3 Dois vereditos inteiros dependem de UMA unidade na contagem

Ha exatamente **2** pares `(grade, W)` em que `mediana_t n` cai **exatamente no piso 10**:

- **`G1`, `W = 0,5d`**: `n = 43/28/0/2/8/12`, `mediana_t n = 10` — admitido por igualdade
  exata. `G1` e uma das cinco grades saturadas, e o seu argmax e justamente `W = 0,5d`. **Se o
  piso fosse 11, `G1` deixaria de ser saturada, o seu argmax seria inadmissivel, e a contagem
  da secao 3.1 iria de 14 para 15**;
- **`S6`, `W = 1d`**: `mediana_t n = 10` — admitido por igualdade exata, e e o **corte** de
  `S6`. Se o piso fosse 11, o corte de `S6` iria para `2d`.

E `S15` (secao 3.2), a grade que sustenta o criterio de sucesso, tem `mediana_t n(3d) = 9` — **um
abaixo** do piso. **O que distingue bug de fenomeno:** varrer o piso de `C1` em vez de fixa-lo em
10 e ver como a contagem de 14 se move. **NAO fiz** — o piso `10` e parte do criterio publicado
(`RES-T-106` secao 1.4, herdado do criterio de morte de `PROP-T-072`) e varre-lo nao esta
pre-registrado. Proponho como tarefa (proposta 2).

### 7.4 O argmax cheio e o arredondado NUNCA divergiram

A secao 1.5 do pre-registro dedicou paragrafo a decidir qual das duas formas de `A` governa,
porque o arredondamento a uma casa cria empates e empate resolve pelo `W` menor, que e onde `C1`
reprova. Medido: **divergencia em 0 de 25 grades**, no argmax e no segundo. O caso de borda que
me preocupava ficou sem uso, e digo isso para que ninguem leia a escolha da secao 1.5 como se
tivesse sido exercida.

`G3` e a excecao aparente e nao e excecao: la `A(1d)` e `A(2d)` sao iguais **em precisao
cheia** (`505,0000` os dois), nao por arredondamento. Ver secao 3.3.

### 7.5 Nenhum `A` foi infinito e nenhuma celula foi descartada

`min_t s = 0` nao ocorreu em nenhuma das 25 grades: a convencao `s > 0` do instrumento
(pre-registro 1.4 item 3) **descartou 0 celulas em 25 de 25 grades**. O caso de borda de `A`
infinito ficou sem uso, e digo isso em vez de deixar a convencao parecer que trabalhou.

### 7.6 Onde `C2` mordeu, `C1` nao morde — e a intersecao e VAZIA

`RES-T-114` secao 3.1 mede que o argmax de `Q` e inadmissivel por `C2` em **`S19` e `S20`**.
Aqui, o argmax de `A` e inadmissivel por `C1` em **`G3`, `S6`..`S17`, `S22`**.

> **Intersecao: VAZIA.** E, mais que isso: **`S19` e `S20` sao duas das cinco grades onde `C1`
> admite os SETE `W`** — nao apenas nao filtram o argmax, nao filtram nada.

O mecanismo esta em `RC-T-114` achado 1, que caracteriza `S17`-`S20` como o transiente de
retomada de uma parada de `64,04 h` (`3,03x` a segunda maior lacuna da cadeia; `2026-08-23` com
zero eventos; 374 eventos de backlog **drenando**). Medido nesta tarefa, essa mesma drenagem e o
que **satura `C1`**: com o backlog fechando em massa, ate a janela de 12 h passa a ter
`mediana_t n` de 13 a 17 (secoes 7.2 e o detalhe de `S18`..`S21` na saida bruta), e o piso de
amostra deixa de morder. **A parada que fez `C2` exercer selecao e a mesma que fez `C1` parar de
exerce-la.**

Uso a caracterizacao do parecer e nao a da entrega, como as Instrucoes obrigam: o regime e
**transiente de retomada**, nao *"inundacao da fila"*.

## 8. O que a medicao NAO autoriza a concluir

- **nao autoriza dizer que `C1` deva permanecer no criterio `C`.** Mede que ele muda a selecao
  em 14 de 25 grades; nao mede se a selecao que ele produz e melhor. A comparacao "qual `W` e o
  certo" nao esta nesta tarefa e nao tem criterio publicado que a decida;
- **nao autoriza dizer que `C1` deva sair.** A secao 7.1 mostra que 11 das 14 mudancas retiram
  um `W` cujo `A` e uma divisao por `0,1 h`, o que e o comportamento que um piso de amostra
  existe para produzir;
- **nao autoriza transferir nada de T-114.** A conclusao de `RES-T-114` — filtro monotono mais
  maximizador raramente interagem — **nao vale para `C1`**, e este resultado e a medicao que
  mostra que nao vale. O risco de falsa analogia que `RES-T-114` secao 11 classificou como
  **alto** estava certo, e a direcao era mesmo o que decidia;
- **nao autoriza ler `14/25` como taxa.** As 25 grades nao sao independentes (secao 5), e os 14
  sao **2 episodios**, nao 14 medicoes (secao 3.3);
- **nao autoriza conclusao sobre instantes posteriores a `2026-08-26T14:05:36,457Z`**, que nao
  existem no dado congelado;
- **nao autoriza nada sobre `Q`.** `RES-T-115` e `RC-T-114` achado 3 medem a robustez do argmax
  de `Q` ao arredondamento de `s`; `A` e uma razao de **extremos** e a secao 7.1 mede que ela e
  dominada pelo minimo. A robustez de uma nao e a da outra, e as Instrucoes proibiam a
  transferencia explicitamente.

## 9. Classificacao (papel, secao 8)

- **Estado de execucao: `passou`.** A execucao satisfez o criterio pre-registrado da secao 1.7:
  existe grade nao-degenerada com argmax de `A` reprovado por `C1`, nomeada com grade, `W`, `A`
  e `mediana_t n` (`S15`, secao 3.2);
- **e o carimbo `passou` NAO e a evidencia, exatamente como `RC-T-114` achado 2 obriga a
  dizer.** Sob N1, `P(pelo menos uma das 25 inadmissivel)` = **`0,999843`**, calculada dos 25
  `theta` sob independencia que as grades **nao** tem. O criterio de sucesso e satisfeito por
  acaso em 99,98% das realizacoes: **satisfaze-lo nao prova nada.** O que vale desta entrega e
  (i) a afirmacao determinista da secao 3.2, (ii) a contagem `14/25` da secao 3.1 contra a
  contagem `2/25` de `C2`, e (iii) o `delta = +0,2952` da secao 5, que e a unica quantidade aqui
  construida para poder sair contra a hipotese;
- **Rigor alcancado: R2**, o pretendido. Nao sobe: replay determinista sobre uma unica
  realizacao da fila, sem replica independente do processo gerador. Nao desce: ground truth de
  82 celulas reproduzido, 175 celulas de `A` cruzadas contra a coluna publicada, pre-registro
  congelado por `sha256` antes do programa existir, e modelo nulo com poder medido;
- `passou` significa **apenas** que a execucao satisfez o criterio pre-registrado. **Nao e
  hipotese provada nem claim confirmado**, e nao promovo nenhum.

## 10. Limitacoes e o que ficou fora do escopo

1. **`A` e uma regua declaradamente quebrada, e eu a usei porque `C3` a usa.** Secao 7.1: 11 de
   14 resultados positivos tem `A` dominada por um minimo no piso de resolucao de `horas()`. Se
   `C3` fosse redefinida sobre `Q` — que e o que `T-107` existiu para propor —, esta medicao
   inteira teria de ser refeita, e o seu resultado nao transfere;
2. **dependencia de fonte sob parecer bloqueante.** `C1`, o piso `10` e a guarda vem de
   `RES-T-106` secao 1.4, e `RC-T-106` e **bloqueante e aberto** contra `RES-T-106`. Se o
   parecer derrubar a entrega, o objeto muda de definicao e este resultado cai junto;
3. **2 episodios, nao 14 medicoes**, e o primeiro deles (`S6`..`S17`) cobre uma janela contigua
   de `2026-08-21T09:00Z` a `2026-08-25T03:00Z` que **contem** a parada de `64,04 h` de
   `RC-T-114` achado 1. Nao ha na cadeia congelada uma segunda parada comparavel — a segunda
   maior lacuna e `21,15 h` —, entao nao existe replica do regime;
4. **o piso `10` nao foi variado** (secao 7.3), e dois vereditos dependem de uma unidade;
5. **nao ha comparacao entre a selecao com e sem `C1` quanto a qualidade**, so quanto a
   identidade do `W` escolhido e ao valor de `A`;
6. **a contaminacao da secao 1.9 e real**: eu montei o proprio bundle e vi `G1` e parte de `G2`
   antes de pre-registrar. P1 nao vale como acerto; so P2, P3 e P4 podiam errar;
7. **o bundle ficou a 999.249 B de um teto de 1.000.000**, isto e, com 751 B de folga. Nada foi
   truncado e a montagem nao falhou, mas a margem e de 0,08% e um `refresh` de qualquer fonte
   quebraria a reconstrucao. Registro como limite da montagem e proponho oportunidade.

## 11. Transferencia (papel, secao 8)

**A estrutura abstrata deste resultado se aplica a outra frente? SIM.**

- **Estrutura abstrata:** quando um criterio composto e "filtro monotono `F` seguido de
  maximizador `S` sobre o sobrevivente", o que decide se `F` chega a mudar a escolha de `S` **nao
  e a monotonia de `F`, e a COINCIDENCIA DE PONTA**: se `F` corta a mesma extremidade do eixo em
  que `S` tende a ser maximizado, os dois interagem em grande parte dos regimes; se cortam
  pontas opostas, a nao-interacao e quase dedutiva e nenhum dado a fasea. `RES-T-114` mediu o
  caso oposto (`2/25`); T-116 mede o caso alinhado (`14/25`) com o mesmo instrumento, as mesmas
  grades e o mesmo nulo. **O par das duas medicoes e o que estabelece que a variavel de controle
  e a direcao — nenhuma das duas sozinha estabelece isso;**
- **Frentes candidatas neste projeto:** a terceira etapa nunca testada e `C2` seguido de `C3`
  sobre `A` — T-114 mediu `C2` contra `Q`, e `Q` nao e o que `C3` maximiza. Custo: o replay e
  nada mais, exatamente como este. Fora do criterio `C`, o portao `artefatoOutboxConcluida`
  seguido da escolha de fonte na montagem tem a mesma forma, mas custo alto: exigiria a serie
  temporal do estado das tarefas produtoras, dado que nao existe;
- **Custo real de testar `C2` mais `C3` sobre `A`:** baixo. Os `A` das 25 grades ja estao
  publicados em `medicao.txt` de T-114 e reproduzidos aqui; a admissibilidade por `C2` ja esta
  publicada em `RES-T-114` secao 3. A medicao e um cruzamento de duas colunas ja existentes;
- **Risco de falsa analogia: MEDIO, e menor do que era o desta tarefa.** `C2` corta o sufixo de
  `W` grande e `A`, pela secao 7.1, tende a ser maximizada em `W` **pequeno**: as pontas sao
  opostas, entao a estrutura preve **pouca** interacao, e a predicao e barata. O risco esta em
  que `A` nao e monotona em `W` de forma nenhuma — a secao 7.1 mostra que o seu argmax e
  decidido por um acidente de amostragem —, e "tende a `W` pequeno" e regularidade empirica, que
  e justamente o que este par de tarefas mostrou que quebra. **Transferencia gera hipotese, nao
  prova.**

## 12. Preflight

`npm run research:preflight` rodado antes de encerrar a rodada. Saida:
`[RESEARCH] PASSOU: 4267 documentos, 4267 IDs`. **Passou**, e nada nesta entrega precisou de
conserto por causa dele.

**Desvio de montagem declarado, contra mim.** A primeira montagem deste bundle produziu um
`instrucoes.md` de 8.159 B em que **faltava tudo a partir da secao "DEFEITO DECLARADO"** — o
extrator de `montar-contexto.js` para a secao `## Instrucoes` no proximo cabecalho de nivel
`##`, e eu havia escrito as secoes seguintes nesse nivel. O bundle foi apagado e reconstruido
com os cabecalhos rebaixados a `###`, e a sentinela `SENTINELA-T-116-INSTRUCOES-COMPLETAS` —
que so existe para detectar exatamente isso — passou a aparecer. O bundle congelado e o segundo
(`bundle:4c862fb1-...`, `instrucoes.md` de 26.609 B, 14 secoes `###`); o primeiro
(`bundle:2d979b94-...`) nunca foi assinado como `contexto_pronto` e nao existe mais. Registro
porque um bundle truncado que passasse despercebido teria produzido execucao que parece
completa e nao e — o defeito que a sentinela e o papel secao 0.5 existem para impedir, e que
so foi apanhado porque a sentinela estava la.

## 13. O que este resultado NAO afirma

- nao afirma que `C1` deva permanecer no criterio `C`, nem que deva sair;
- nao afirma que `W = 3d` seja a janela certa em `S15`, nem que `5d` seja: mede que `C1` troca
  um pelo outro e que `A` cai de `95,0000` para `1,0806` na troca;
- nao afirma que `A` esteja errada — mede que em 11 de 14 casos positivos o seu argmax e
  decidido por um minimo de `0,1 h`, que e o piso de resolucao de `horas()`;
- nao afirma que `RC-T-113` achado 2 esteja errado: aquele achado e sobre `C2` e `Q`, e este
  resultado mede que a sua **forma** — duas monotonias opostas — nao se reproduz quando as
  pontas coincidem;
- nao afirma nada sobre instantes posteriores a `2026-08-26T14:05:36,457Z`;
- nao promove claim, nao integra a propria entrega e nao emite decisao de arquitetura.

## 14. Errata pos-revisao — segundo colocado cheio contra arredondado

Acrescentada em 2026-08-29 depois da medicao registrada em `OP-507`. A secao 7.4 esta correta
para o **argmax** (`0 de 25` divergencias), mas estendeu essa contagem ao segundo colocado sem
agrega-lo. No segundo colocado houve **1 divergencia em 25**, na grade `S21`: precisao cheia
seleciona `W = 10d` e a forma arredondada seleciona `W = 5d`, conforme
`outbox/tabelas/medicao.txt:624-626`.

Leia-se, portanto: "divergencia em `0 de 25` grades no argmax; no segundo, `1 de 25`
(`S21`)". Nenhum numero do artefato bruto, veredito ou conclusao sobre o argmax foi alterado.
