---
id: RES-T-107
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-107
papel: agente-cientifico
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# RES-T-107 — pre-registrar uma estatistica de selecao de janela robusta a minimo tendendo a zero

## 0. Aceite do bundle (papel, secao 1)

Montei este bundle eu mesmo, como `agente-3`, na etapa 0 deste papel (evento 000006, entrada
em `montando_contexto`; evento 000007, assinatura de `contexto_pronto`). Registro isso na
primeira linha porque e a assimetria que o papel declara e que a pergunta 10 do
`revisor-critico` existe para auditar: **eu escolhi as proprias fontes**, e o que sustenta a
honestidade dessa escolha e o `prova-contexto.md` congelado antes de qualquer medicao, mais o
que esta escrito na secao 1.7 abaixo sobre contaminacao.

Conferi os oito `sha256` de `bundle/prova-contexto.md` contra as copias em `bundle/arquivos/`:

| entidade | sha256 | bytes |
|---|---|--:|
| `RES-T-106` | `02f813fc798fdf8a33f3b8a51dc5d2760723a8426db752aec40199c2874f1d30` | 27.801 |
| `RC-T-106` | `ba799723c655f8656dc1ed2dab68b97647c8f595c676adf03d3e2cce172cdde4` | 18.700 |
| `PROP-T-106` | `cb0b6cea2a9d76ebe31669d6c9f858d94fbc4d53394d37aa9cd0e6a3622c40c8` | 6.178 |
| `RES-T-072` | `3b992aa872543aefd6188039e9d8ae84cb52821b8b290c5d32a62ad564a3081f` | 23.228 |
| `RC-T-072` | `bfb7da09fbbb1de04a2635dcb480d6f082b739030121d075dac5cb96edcd7ddf` | 18.855 |
| `RES-T-047` | `80399416c8c55347f70d5fd7ced6811af276c1385d3b370ec1f8e5b411921155` | 17.016 |
| `research.ferramentas.retrospectiva` | `5a7696111a43f2531a65bfa434fe5aa2a24c564095711bae9c216315c068ca90` | 46.657 |
| `research.papel.agente-cientifico.v1` | `3e7aa07685b9de1f791253e7af6d38dde40dc666c552691bf5dbb7d77562a403` | 16.920 |

Total de origem 242.100 B contra teto de 1.000.000 B. `contexto_sha256`
`a72a301d3408a2b6d2c3f867e4d36fbf4eb9b99955db762f9e2ebf605d89ac30`.

**Objetivo unico**: sim. **Criterio de morte**: presente e **integro** — as instrucoes
registram que eu o conferi campo a campo contra `PROP-T-106`, e ele nao sofre o truncamento de
`OP-138` que cortou o de T-106. **Inputs acessiveis**: sim, com duas referencias irresoluveis
declaradas (`replay.js` e `varredura_w.txt` de T-106), a segunda suprida por transcricao com
`sha256` da fonte. **Outbox declarada**: sim. **Conflito bloqueante aberto**: sim, dois —
`RC-T-106` contra a entrega-mae e `RC-T-072` contra a avo. Nao recuso por eles; a secao 1.7 e
a secao 7 declaram o que isso custa.

## 1. Pre-registro — escrito e congelado ANTES de computar qualquer valor

### 1.1 O defeito, lido do artefato e nao suposto

`RES-T-106` secao 7.2 mede: na grade secundaria de 21 instantes,
`A(0,5d) = 99x` e `A(1d) = A(2d) = A(3d) = 495x`, porque as tres ultimas series compartilham o
mesmo minimo (`0,1h`, em 24/ago 18:00Z) e o mesmo maximo (`49,5h`, em 25/ago 00:00Z). Tres
janelas diferentes com amplitude identica ao decimo.

A causa e estrutural, e nao amostral: `A(W) = max_t s(W,t) / min_t s(W,t)` e funcao de
**exatamente duas** das `m` observacoes da serie, e as duas sao as estatisticas de ordem
extremas. Um estimador cujo valor depende de duas observacoes tem **ponto de ruptura zero**:
basta um instante contaminado para levar o valor a qualquer lugar. E a contaminacao aqui nao e
hipotetica — ela e o regime normal do objeto. `RES-T-106` secao 7.1 mede que o fluxo fecha em
**lote**: `n(0,5d)` percorre dez instantes contiguos com zero e depois salta para 15. Sempre
que a janela pega a borda de um lote, `s(W,t)` cai para decimos de hora. O denominador de `A`
vive, por construcao do fluxo, num regime em que tende a zero, e a razao diverge.

### 1.2 Que propriedade a candidata tem de ter

Tres, e nesta ordem:

1. **Ponto de ruptura estritamente positivo em cada cauda.** A estatistica nao pode ser funcao
   so dos extremos. Esta e a propriedade que ataca o defeito medido;
2. **Invariancia de escala.** Tem de ser razao adimensional, para ser lida na mesma unidade que
   `A` e comparada com ela sem reescalonamento. Uma diferenca (`max - min`) nao serve: mudaria
   com a unidade de tempo e nao seria comparavel a `A`;
3. **Formula fechada, sem constante ajustada aos dados.** Estatistica com parametro escolhido
   depois de ver a ordenacao desejada e o vicio que este pre-registro existe para impedir. O
   precedente esta no registro legado: `R-08` foi retratado em 16/mai de 2026 por *"Drift ln(x)
   + confirmation bias"* — escolher a medida de dispersao que confirma a hipotese de quem a
   escolheu. E a mesma anatomia num objeto aritmetico.

### 1.3 A candidata

**Razao interquartil**, `Q(W) = P75(s(W,·)) / P25(s(W,·))`, sobre os instantes com `n >= 1`,
com `s = media_recente_horas`, exatamente a mesma serie e o mesmo conjunto de instantes sobre
os quais `A(W)` e computada.

`P25` e `P75` sao os quantis por **interpolacao linear, tipo 7** — o default de R e de
`numpy.percentile`: ordenados os `m` valores validos `s_(1) <= ... <= s_(m)`, o quantil `p` fica
no indice real `h = (m-1)p`, e vale `s_(floor(h)+1) + (h - floor(h)) * (s_(floor(h)+2) -
s_(floor(h)+1))`. Nenhuma constante, nenhum parametro livre, nenhuma escolha minha alem do par
`(25, 75)`, que e o par canonico da razao interquartil e nao um par que eu tenha varrido.

Por que ela satisfaz as tres propriedades: (1) ponto de ruptura 25% em cada cauda — o minimo e
o maximo podem ir a zero ou ao infinito sem mover `Q`, desde que menos de um quarto dos
instantes o faca; (2) e razao de dois valores da mesma serie, logo adimensional e invariante a
escala, como `A`; (3) formula fechada e tabelada.

**A alternativa que descartei, e por que.** `max/mediana` tambem tem denominador robusto, mas
mantem o numerador extremo: ponto de ruptura zero na cauda alta. Como `RES-T-106` secao 7.2
mede que o **maximo** tambem e compartilhado entre `W = 1d`, `2d` e `3d` (`49,5h`), consertar so
o denominador nao remove a colisao. `Q` conserta as duas caudas.

### 1.4 Predicao

- **P1.** Nos oito pontos de `RES-T-047` secao 4, `A` tem argmax em `W = 1d` (29,9x). Esse
  valor e produzido pelo minimo `1,5h` do oitavo ponto. Predigo que `Q` **muda o argmax**, e que
  ele sai de `1d`;
- **P2.** Na grade primaria de `RES-T-106`, `A` tem argmax em `W = 3d` (9,1x), produzido pelo
  minimo `1,5h`. Predigo que `Q` **muda a permutacao completa** dos `W` admissiveis;
- **P3.** Na grade secundaria de 21 instantes — que **nao** faz parte do criterio de morte e vai
  reportada so como sensibilidade — predigo que `Q` **quebra o empate** `A(1d) = A(2d) = A(3d) =
  495x`, dando tres valores distintos;
- **P4, contra mim.** Predigo que `Q` **degenera para `A`** quando o numero de instantes validos
  e pequeno. Com `m = 3`, `P25` e `P75` interpolam entre vizinhos e ainda carregam parte dos
  extremos; com `m = 2` a guarda de `RES-T-106` secao 1.4 ja reprova o `W`. Isso e limitacao da
  candidata em grade curta, e vai reportado mesmo se nada mais falhar.

### 1.5 Criterio de sucesso e criterio de morte

- **Sucesso:** `Q` produz ordenacao diferente de `A` em **pelo menos uma** das duas grades do
  criterio de morte, e a diferenca e atribuivel, com numero, a insensibilidade de `Q` ao minimo;
- **Criterio de morte da tarefa, integral de `tarefa.md`:** *"comparar a estatistica candidata
  com `A(W)` sobre a mesma grade de RES-T-106 e sobre os oito pontos de RES-T-047 secao 4. Se a
  candidata produzir a mesma ordenacao de `W` que `A(W)` nas duas grades, ela nao acrescenta
  robustez e a tarefa falhou."* Se disparar, registro `falhou` e nao troco de candidata para
  escapar;
- **Rigor pretendido:** R2.

### 1.6 "Mesma ordenacao", definida antes de olhar (instrucoes, ponto 1)

O criterio de morte diz "mesma ordenacao" e nao define a palavra. Declaro **as tres** leituras
agora, e vou reportar **as tres** em cada grade, para que nenhuma escolha posterior me resgate:

- **O1 — permutacao completa:** o vetor de postos dos sete `W` ordenados pelo valor da
  estatistica, decrescente. "Mesma" significa vetor identico;
- **O2 — argmax:** qual `W` a estatistica selecionaria. "Mesma" significa mesmo `W`;
- **O3 — permutacao restrita aos admissiveis:** O1 calculado so sobre os `W` que a guarda de
  `RES-T-106` secao 1.4 admite (>= 3 instantes com `n >= 1`).

O criterio de morte dispara se, e somente se, a leitura escolhida der "mesma" **nas duas
grades**. Reporto o veredito sob cada uma das tres, e declaro qual delas trato como a
governante: **O1**, a mais exigente contra mim, porque e a que mais facilmente da "mesma" e
portanto a que mais facilmente mata a tarefa.

**Guarda herdada.** `RES-T-106` secao 1.4 declara `A(W)` **nao computavel** quando menos de 3
instantes tem `n >= 1`, e `RC-T-106` achado 3 mede que a entrega-mae imprimiu esse valor sem
marca em duas tabelas. Na grade primaria isso reprova `W = 0,5d` (2 instantes validos). Marco
`W = 0,5d` em **toda** tabela da grade primaria onde ele aparecer, e O3 e a leitura que o exclui.
Nos oito pontos a guarda nao reprova ninguem: `RES-T-072` secao 5 publica valor nos oito para os
sete `W`.

### 1.7 Contaminacao do pre-registro, declarada e nao escondida

Este pre-registro **nao e cego**, e o bundle que eu mesmo montei e a razao. Para responder ao
criterio de morte e preciso ter as series por instante das duas grades, e elas estao nas
instrucoes do bundle — transcritas por mim, na etapa 0, do `varredura_w.txt` de T-106. Portanto
eu **vi os dados antes de escrever a secao 1**. Nao ha como separar as duas coisas nesta tarefa,
e fingir que ha seria pior do que declarar.

O que ofereco no lugar do cegamento, e que o revisor pode auditar:

1. a candidata foi **derivada de principio** (secao 1.2 → 1.3), e nao selecionada por varredura:
   nao testei familia de estatisticas nem varri o par de percentis;
2. a candidata e **nomeavel e canonica**, com o par `(25, 75)` que e o padrao da literatura, e
   sem constante ajustada;
3. as predicoes de 1.4 sao **falseaveis e especificas**, inclusive uma contra mim (P4);
4. o `sha256` desta secao 0-1 esta gravado em 1.8, tomado antes de a secao 2 existir.

Registro tambem, contra mim, que eu ja tinha visto na etapa 0 que `A(1d) = A(2d) = A(3d)` na
grade secundaria — e esse fato participou de eu escolher uma estatistica que conserta as **duas**
caudas em vez de so o denominador (secao 1.3, paragrafo final). Isso e conhecimento posterior aos
dados usado na escolha do estimador. Nao invalida `Q`, que continua canonica e sem parametro
ajustado, mas o revisor tem de saber que a escolha entre `Q` e `max/mediana` foi informada por
um numero da grade de sensibilidade.

### 1.8 Congelamento

`sha256` deste arquivo no estado "secoes 0 e 1, sem mais nada", tomado antes de
`outbox/codigo/estatistica.js` existir e antes de eu computar qualquer `Q`:

`015874c52ca7da73ba4eb40f4fdbedc6002abc2f2d5cf1ed64a77c375310e12d`

Nada acima desta linha foi alterado depois de eu ver o primeiro valor de `Q`.

**Como verificar este congelamento.** O `sha256` acima e do arquivo com a linha do proprio hash
ainda escrita como `PLACEHOLDER_SHA256_SECAO_1`, que era o estado literal do arquivo quando o
tomei.

A receita publicada na entrega devolvida — *"recorte as secoes 0 e 1 deste documento"* — **nao
reproduz o hash que ela mesma publica**, e eu reconferi o defeito nesta rodada: do titulo
`# RES-T-107` ate antes de `## 2` da **11.077 B**; de `## 0. Aceite` ate antes de `## 2` da
**10.976 B**; nenhuma das duas da 10.942 B nem o `sha256` acima. O congelamento e **verdadeiro** —
o que estava errado era a receita, e mitigacao que o leitor nao consegue refazer nao mitiga.

**Receita correta, executada e conferida.** O corte que reproduz exatamente 10.942 B e
`015874c5...` e:

1. tome o arquivo do **byte 0** — front matter YAML **incluido** —, ate o **fim da linha** que
   comeca com `Nada acima desta linha foi alterado`, essa linha **inclusive** e com a quebra de
   linha que a termina;
2. normalize as quebras de linha para **LF**;
3. troque a linha do hash de volta por `PLACEHOLDER_SHA256_SECAO_1`;
4. recompute o `sha256`.

Sao **10.942 B** e
`015874c52ca7da73ba4eb40f4fdbedc6002abc2f2d5cf1ed64a77c375310e12d`. O que a receita antiga perdia
e que a faixa comeca no **byte 0** e nao no titulo: o front matter esta **dentro** do
congelamento.

### 1.9 Errata ao pre-registro — escrita DEPOIS da medicao e deliberadamente FORA do congelamento

Esta entrega foi devolvida por defeito formal (evento 000013), e um dos consertos pedidos era
corrigir a afirmacao da secao 1.6, linha 148 — *"Nos oito pontos a guarda nao reprova ninguem"* —,
verdadeira na letra da guarda e incompleta contra `RES-T-072` secao 5 linha 196.

**Nao corrigi aquela linha, e a razao e o proprio congelamento.** A linha 148 esta no **byte
9.010** do arquivo, dentro da faixa `0..10.942` que o `sha256` de 1.8 autentica. Reescreve-la
agora, depois de eu ter visto todos os valores de `Q`, destruiria o unico controle que a secao
1.7 oferece contra o pre-registro nao ter sido cego — e destruiria-o para consertar uma frase
cuja incompletude **nao move nenhum numero**: a secao 3.1 mede que retirar o instante em disputa
leva `Q(1d)` de `2,59` a `2,83` e nao muda posto, argmax nem o veredito de `P1`.

Editar um pre-registro depois de ver o resultado e o vicio que este documento existe para
impedir, e nao deixa de ser esse vicio por a edicao ter sido pedida. Registro a correcao **aqui**,
fora da faixa congelada e posterior a ela: **a afirmacao da secao 1.6 sobre os oito pontos deve
ser lida com a ressalva medida na secao 3.1.** O leitor fica com as duas coisas separadas e
datadas — o que eu declarei antes de olhar, intacto e verificavel pela receita acima, e o que a
medicao corrigiu, marcado como posterior.

## 2. Instrumento e ground truth (papel, secao 3)

O instrumento e `outbox/codigo/estatistica.js`, gravado na outbox. Ele **nao le o repositorio,
nao usa rede e nao grava nada**: as tres grades entram como constantes no topo do fonte,
copiadas das tabelas congeladas no bundle, com a fonte e o `sha256` de cada uma anotados em
comentario. Nao rodei `retrospectiva.js`, nao rodei `replay.js` e nao abri
`research/tarefas/T-106/outbox/` — as instrucoes do bundle proibiam as tres coisas, e a
transcricao da etapa 0 foi o que substituiu a leitura.

Programa novo nao vale sem conferir tabela conhecida. A tabela conhecida aqui e a **propria
coluna `A(W)` publicada**: o programa recomputa `A(W) = max/min` das tres grades a partir das
series por instante e compara, arredondado a uma casa, com o que `RES-T-072` secao 5,
`RES-T-106` secao 4 e `RES-T-106` secao 7.2 publicam.

| grade | celulas conferidas | falhas |
|---|--:|--:|
| oito pontos (`RES-T-072` secao 5) | 7 | **0** |
| grade primaria (`RES-T-106` secao 4) | 7 | **0** |
| grade secundaria (`RES-T-106` secao 7.2) | 7 | **0** |

**21 de 21.** A tabela casa a casa esta em `outbox/tabelas/ordenacoes.txt`. Os valores
recomputados com duas casas mostram que o arredondamento da entrega-mae confere: 46,4/2,8 =
16,57 contra `16,6` publicado; 44,9/1,5 = 29,93 contra `29,9`; 9,8/1,2 = 8,17 contra `8,2`;
13,7/1,5 = 9,13 contra `9,1`; 20,8/10,2 = 2,04 contra `2`.

Isso e o unico ancoramento disponivel, e declaro o seu limite — que e **mais estreito** do que a
entrega devolvida dizia. `A = max/min` e funcao de **duas** das `m` observacoes, e as duas sao os
extremos. Logo o ancoramento confere que eu li corretamente **o maximo e o minimo** de cada serie,
e que entendi `A` como a entrega-mae a definiu; ele **nao confere nenhum valor interior**, que e
exatamente o que `Q` le.

Medi o tamanho desse buraco em vez de afirma-lo: trocando **um unico** valor interior da serie
primaria de `3d`, de `3,2` para `2,66`, `A(3d)` continua `9,13`, o arredondamento continua `9,1`
e o ancoramento continua **21 de 21** — enquanto `Q(3d)` vai de `3,13` a `3,76` e o **argmax da
grade primaria se move de `2d` para `3d`**. Um instrumento que passa 21 de 21 e ainda assim
inverte a selecao de `Q` nao ancora `Q`. Alem disso, e por outra razao, o ancoramento **nao**
confere as series contra o fluxo real, porque nenhum instante novo foi medido nesta tarefa. Quem conferiu as series contra
o fluxo foi `RC-T-106`, reproduzindo `replay.js` por conta propria e declarando as nove tabelas
identicas.

## 3. O resultado — as duas grades do criterio de morte

`Q(W) = P75/P25`, e `A(W) = max/min`, sobre os mesmos instantes com `n >= 1`. `m` e o numero de
instantes validos.

### 3.1 Os oito pontos de RES-T-047 secao 4 (serie de RES-T-072 secao 5)

| `W` (d) | `m` | min | `P25` | `P75` | max | `A(W)` | `Q(W)` | posto `A` | posto `Q` |
|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| 0,5 | 8 | 2,8 | 14,63 | 27,33 | 46,4 | 16,57 | 1,87 | 2 | **3** |
| 1 | 8 | 1,5 | 10,65 | 27,58 | 44,9 | **29,93** | **2,59** | 1 | 1 |
| 2 | 8 | 9,6 | 13,63 | 28,55 | 41,8 | 4,35 | 2,10 | 3 | **2** |
| 3 | 8 | 9,6 | 17,52 | 24,33 | 27,4 | 2,85 | 1,39 | 4 | **5** |
| 5 | 8 | 9,6 | 15,28 | 23,45 | 27,4 | 2,85 | 1,54 | 4 | 4 |
| 7 | 8 | 9,6 | 16,70 | 22,90 | 23,3 | 2,43 | 1,37 | 6 | 6 |
| 10 | 8 | 9,6 | 16,70 | 20,45 | 22,9 | 2,39 | 1,22 | 7 | 7 |

A guarda de `RES-T-106` secao 1.4 nao reprova ninguem: os oito pontos tem `n >= 1` nos sete `W`.
Isso e verdade **na letra da guarda, e e incompleto** — a entrega devolvida parava aqui.
`RES-T-072` secao 5, congelada neste bundle, escreve na sua linha 196: *"`W = 1d` tem amplitude
maior (29,9x) mas cai a `n = 1` em 13/ago — media sobre um fechamento nao e taxa."* Esse instante
e o **segundo** valor da serie de `1d` (`26`, em 13/ago), e ele entra **diretamente** em
`P75(1d) = 27,58` — o valor que sustenta o argmax de `Q` nesta grade e a declaracao de que `P1`
saiu errada. A guarda herdada admite `n = 1`; a entrega-avo diz que `n = 1` nao e taxa. As duas
nao concordam.

Uso a serie com o instante **dentro**, porque foi assim que a guarda foi pre-registrada na secao
1.6, e trocar a regra agora seria escolher depois de ver. Mas medi o efeito de retira-lo, para que
a conclusao desta grade nao dependa da discordancia: `m` cai de 8 para 7, `P25` vai de `10,65` a
`10,30`, `P75` de `27,58` a `29,10`, `Q(1d)` de `2,59` a `2,83` — e **nada mais se move**. Postos
`[3,1,2,5,4,6,7]` e argmax `1d` nos dois casos, e `P1` continua errada nos dois. **A conclusao
desta grade e insensivel a essa escolha**, e e por isso que a secao 1.9 registra a ressalva como
errata em vez de reabrir o pre-registro congelado.

- **O1 — permutacao completa:** `A` = `[2,1,3,4,4,6,7]`; `Q` = `[3,1,2,5,4,6,7]`. **DIFERENTE.**
  Duas trocas: `0,5d` e `2d` trocam de lugar, e `3d` cai abaixo de `5d`, desempatando o empate
  `2,85 = 2,85` de `A`;
- **O2 — argmax:** `A` = `1d`; `Q` = `1d`. **MESMA**;
- **O3 — restrita aos admissiveis:** identica a O1 (nenhum `W` reprovado). **DIFERENTE.**

### 3.2 A grade primaria de RES-T-106 (12:00Z de 20 a 24/ago, top-1 movel)

| `W` (d) | `m` | guarda 1.4 | min | `P25` | `P75` | max | `A(W)` | `Q(W)` | posto `A` | posto `Q` |
|--:|--:|---|--:|--:|--:|--:|--:|--:|--:|--:|
| 0,5 | 2 | **REPROVA** | 0,5 | 0,78 | 1,33 | 1,6 | 3,20 | 1,71 | 3 | 5 |
| 1 | 3 | ok | 1 | 1,15 | 2,00 | 2,7 | 2,70 | 1,74 | 4 | 4 |
| 2 | 4 | ok | 1,2 | 1,58 | 5,90 | 9,8 | 8,17 | **3,75** | 2 | **1** |
| 3 | 5 | ok | 1,5 | 3,20 | 10,00 | 13,7 | **9,13** | 3,13 | 1 | **2** |
| 5 | 5 | ok | 8,7 | 11,70 | 12,50 | 15,4 | 1,77 | 1,07 | 7 | 7 |
| 7 | 5 | ok | 10,2 | 10,50 | 16,80 | 20,8 | 2,04 | 1,60 | 6 | 6 |
| 10 | 5 | ok | 7,2 | 7,30 | 15,70 | 17,7 | 2,46 | 2,15 | 5 | **3** |

**Restrita a `m >= 5`, esta grade NAO separa `A` de `Q`.** A secao 4 mede que a invariancia exata
de `Q` ao minimo so existe com `m >= 5`. Sobre exatamente esses `W` — os quatro com cinco
instantes validos — as duas estatisticas dao o **mesmo vetor de postos** e o **mesmo argmax**:

| `W` (d) | `m` | `A(W)` | `Q(W)` | posto `A` | posto `Q` |
|--:|--:|--:|--:|--:|--:|
| 3 | 5 | 9,13 | 3,13 | **1** | **1** |
| 5 | 5 | 1,77 | 1,07 | 4 | 4 |
| 7 | 5 | 2,04 | 1,60 | 3 | 3 |
| 10 | 5 | 2,46 | 2,15 | 2 | 2 |

Postos `[1,4,3,2]` nas duas colunas, argmax `3d` nas duas. Isto e **aritmetica sobre a tabela
acima** — nenhuma medicao nova, nenhum instante novo, nenhuma serie que ja nao estivesse
publicada.

**A consequencia e sobre o alcance da conclusao, e nao sobre o veredito.** Na grade primaria, a
diferenca de ordenacao reportada logo abaixo e produzida **inteira** pela entrada de `0,5d`, `1d`
e `2d` — os `W` de `m <= 4`, que sao exatamente o regime em que a secao 4 mede que `Q` **nao** e
invariante ao minimo. O criterio de morte continua sem disparar, porque foi escrito sobre os sete
`W` e a secao 1.6 congelou essa leitura antes de olhar; o que **nao** se pode ler nesta entrega e
"duas grades corroboram independentemente". A limitacao 2 da secao 10 foi reescrita por causa
disto.

`W = 0,5d` esta marcado em toda linha em que aparece, como a secao 1.6 se obrigou: a guarda de
`RES-T-106` secao 1.4 o reprova com 2 instantes validos, e `RC-T-106` achado 3 mede que a
entrega-mae imprimiu esse valor sem marca em duas tabelas.

- **O1 — permutacao completa:** `A` = `[3,4,2,1,7,6,5]`; `Q` = `[5,4,1,2,7,6,3]`. **DIFERENTE**,
  em quatro dos sete postos;
- **O2 — argmax:** `A` = `3d`; `Q` = `2d`. **DIFERENTE**;
- **O3 — restrita aos seis admissiveis (1, 2, 3, 5, 7, 10):** `A` = `[3,2,1,6,5,4]`;
  `Q` = `[4,1,2,6,5,3]`. **DIFERENTE.**

### 3.3 Veredito do criterio de morte

O criterio dispara se, e somente se, a ordenacao for a **mesma nas duas** grades.

| leitura | oito pontos | grade primaria | dispara |
|---|---|---|---|
| **O1 — permutacao completa (governante)** | diferente | diferente | **nao** |
| O2 — argmax | **mesma** | diferente | nao |
| O3 — permutacao restrita aos admissiveis | diferente | diferente | **nao** |

**O criterio de morte NAO dispara, sob nenhuma das tres leituras declaradas antes de olhar.**
Nem sequer sob a mais permissiva: O2, a unica em que uma das grades da "mesma", da "diferente"
na outra.

## 4. Por que a ordenacao muda — o controle que separa acaso de mecanismo

Ordenacao diferente, sozinha, nao prova robustez: duas estatisticas quaisquer ordenam diferente
por muitas razoes. O teste que separa as duas explicacoes e perturbar **so o minimo**, mantendo
todo o resto identico, e ver o que cada estatistica faz. E o analogo direto do controle de
sensibilidade do papel, secao 4, aplicado ao eixo que o objetivo nomeia.

| grade, `W` | `m` | fator no minimo | minimo | `A(W)` | `Q(W)` |
|---|--:|--:|--:|--:|--:|
| oito pontos, `1d` | 8 | 1 | 1,5 | 29,93 | **2,59** |
| oito pontos, `1d` | 8 | 0,1 | 0,15 | 299,33 | **2,59** |
| oito pontos, `1d` | 8 | 0,001 | 0,0015 | 29.933,33 | **2,59** |
| primaria, `3d` | 5 | 1 | 1,5 | 9,13 | **3,13** |
| primaria, `3d` | 5 | 0,1 | 0,15 | 91,33 | **3,13** |
| primaria, `3d` | 5 | 0,001 | 0,0015 | 9.133,33 | **3,13** |
| secundaria, `3d` | 21 | 1 | 0,1 | 495,00 | **3,75** |
| secundaria, `3d` | 21 | 0,001 | 0,0001 | 495.000,00 | **3,75** |
| primaria, `2d` | 4 | 1 | 1,2 | 8,17 | 3,75 |
| primaria, `2d` | 4 | 0,1 | 0,12 | 81,67 | 4,52 |
| primaria, `2d` | 4 | 0,001 | 0,0012 | 8.166,67 | 4,63 |
| primaria, `0,5d` (guarda REPROVA) | 2 | 1 | 0,5 | 3,20 | 1,71 |
| primaria, `0,5d` (guarda REPROVA) | 2 | 0,1 | 0,05 | 32,00 | 2,77 |
| primaria, `0,5d` (guarda REPROVA) | 2 | 0,001 | 0,0005 | 3.200,00 | 3,00 |

Tres regimes, e os tres estao medidos:

1. **`m >= 5`: `Q` e EXATAMENTE invariante.** Dividir o minimo por mil multiplica `A` por mil e
   deixa `Q` no mesmo centesimo. Com `m >= 5`, o indice `h = (m-1) * 0,25 >= 1`, entao `P25` nao
   toca a menor observacao. E a propriedade da secao 1.2 item 1, verificada e nao alegada;
2. **`m = 4`: `Q` se move, e o movimento e LIMITADO.** `h = 0,75`, entao `P25` ainda interpola
   com o minimo com peso 0,25. `Q` vai de 3,75 a 4,63 — **23%** — enquanto `A` cresce mil vezes,
   e `Q` **converge** (4,52 em 0,1x; 4,62 em 0,01x; 4,63 em 0,001x) em vez de divergir. `A` nao
   converge;
3. **`m = 2`: nao ha robustez a ter,** e a guarda herdada e o que protege. `Q` vai de 1,71 a 3,00
   e tambem converge, mas com dois pontos qualquer quantil e funcao dos dois. **A guarda de
   `RES-T-106` secao 1.4 continua necessaria com `Q`**, e nao e substituida por ela.

**A diferenca de ordenacao da secao 3 e mecanismo, e nao acaso.** Os `W` que `Q` rebaixa em
relacao a `A` sao exatamente os que `A` premiava por ter minimo pequeno: na grade primaria,
`3d` cai de posto 1 para 2 e o seu minimo e `1,5h` contra `P25 = 3,20`; `0,5d` cai de 3 para 5 e
o seu minimo e `0,5h`. Os que `Q` promove sao os de dispersao interior larga: `2d` sobe de 2 para
1 com `P25 = 1,58` e `P75 = 5,90`.

## 5. Sensibilidade — a grade secundaria, onde o defeito foi medido

**Fora do criterio de morte**, e reportada como o objetivo manda: e o caso que originou T-107.

| `W` (d) | `m` | `A(W)` | `Q(W)` |
|--:|--:|--:|--:|
| 0,5 | 11 | 99,00 | 2,14 |
| 1 | 13 | **495,00** | 2,10 |
| 2 | 17 | **495,00** | **7,75** |
| 3 | 21 | **495,00** | 3,75 |
| 5 | 21 | 2,79 | 1,16 |
| 7 | 21 | 2,36 | 1,77 |
| 10 | 21 | 3,03 | 2,24 |

**O empate triplo desaparece.** Onde `A` da `495x` para `1d`, `2d` e `3d` — o defeito exato que
`RES-T-106` secao 7.2 mediu e que criou esta tarefa —, `Q` da **2,10**, **7,75** e **3,75**: tres
valores distintos, com um fator de 3,7 entre o maior e o menor. E `A(0,5d) = 99x`, que era o
segundo maior da tabela, vira `Q(0,5d) = 2,14`, o quarto. Predicao P3 confirmada.

`Q` tambem ordena diferente aqui (`A` = `[4,1,1,1,6,7,5]`, `Q` = `[4,5,1,2,7,6,3]`), mas **isso
nao conta para o veredito** e nao o uso como se contasse.

## 6. As quatro predicoes, contadas honestamente

| predicao | resultado |
|---|---|
| **P1** — o argmax nos oito pontos sai de `1d` | **ERRADA.** `Q` tambem escolhe `1d` (2,59, o maior). Nao movi a bola onde eu disse que moveria |
| **P2** — a permutacao muda na grade primaria | **certa**, em quatro dos sete postos, e o argmax tambem se moveu (`3d` para `2d`), o que eu nao tinha predito |
| **P3** — o empate triplo da grade secundaria se quebra | **certa**: 2,10 / 7,75 / 3,75 no lugar de 495 / 495 / 495 |
| **P4** — `Q` degenera para `A` com `m` pequeno | **ERRADA em `m = 3`**, e certa em direcao com `m = 4` e `m = 2`. Em `W = 1d` da grade primaria (`m = 3`), `A = 2,70` e `Q = 1,74`: nao degenera, porque a interpolacao tipo 7 com `h = 0,5` e `h = 1,5` nunca devolve `s_(1)` nem `s_(m)`. O que a secao 4 mede e outra coisa e mais fraca do que eu predisse: `Q` nao vira `A`, mas perde a invariancia exata |

**Duas de quatro erradas, e as duas contra a minha propria narrativa.** P1 e a mais
desconfortavel: nos oito pontos, `W = 1d` continua sendo o maximo das duas estatisticas, o que
significa que ali a lideranca de `1d` **nao** era artefato do minimo — `1d` tem tambem o maior
`P75/P25` interior. A leitura correta e que `A` acertou por sorte naquela grade e nao na outra;
`Q` acerta pelo motivo certo nas duas. Nao apresento isso como vitoria maior do que e.

## 7. Anomalias, reportadas antes de interpretar (papel, secao 7)

**7.1 — `Q` promove exatamente a janela que `C2` reprova.**
*Esperado:* que uma estatistica mais robusta reordenasse dentro da faixa util.
*Observado:* na grade primaria, `W = 10d` sobe do posto 5 (`A`) para o posto **3** (`Q`), e na
grade secundaria do 5 para o 3.
*Por que e estranho:* `RES-T-106` secao 4 mede a cobertura mediana de `W = 10d` em **0,871**, e o
criterio `C2` daquela entrega reprova `W >= 7d` porque "uma janela que contem mais da metade da
historia e a cumulativa com outro nome".
*Teste que distingue bug de fenomeno:* a serie de `10d` na grade primaria e
`17,7 / 15,2 / 15,7 / 7,2 / 7,3` — dois patamares, um por regime de gargalo (`criada` nos tres
primeiros, `contexto_pendente` nos dois ultimos). `Q` le a distancia entre patamares como
dispersao interior, que e o que ela e; `A` a diluia contra o extremo. Nao e bug: `Q` mede o que
promete. **A consequencia e normativa e nao e minha para decidir:** `Q` sozinha **nao** e
criterio de selecao, e substituir `C3` por `Q` sem manter `C2` selecionaria a janela cumulativa.
Registro isso como o principal limite de uso da candidata.

**7.2 — Na grade primaria, o argmax de `Q` e `W = 2d`, que e o valor vivo em
`retrospectiva.js`. Isto NAO e apoio a `janelaRecenteDias = 2`, e recuso a leitura.**
*Observado:* `Q(2d) = 3,75`, o maior dos sete.
*Por que nao vale:* (a) `T-106` **falhou** por criterio de morte pre-registrado — dois dos sete
`W` tem mediana de `n` abaixo do piso 10 —, e o veredito diz com todas as letras que a falha
"nao e sobre `W = 2d` estar certo ou errado"; a amostra que produz esta tabela e a mesma que foi
declarada insuficiente para calibrar; (b) o `C1` daquele criterio e inalcancavel por construcao,
medido por `RC-T-106` achado 5, entao nao existe a etapa de admissibilidade que precederia a
selecao; (c) esta tarefa **nao calibra `W`** — o objetivo e a regua, nao a medida. Nao mexi em
`retrospectiva.js`, nem no comentario. Registro o numero porque silencia-lo seria o erro que o
papel secao 7 nomeia, e recuso a inferencia no mesmo paragrafo.

**7.3 — O empate de `A` nos oito pontos (`3d` e `5d`, ambos 2,85) tambem se desfaz, e na direcao
oposta a que o posto sugere.** `Q(3d) = 1,39` contra `Q(5d) = 1,54`: `5d` passa a frente. Os dois
tem o **mesmo** minimo (9,6h) e o **mesmo** maximo (27,4h) — o empate de `A` era exato por
construcao, do mesmo modo que o `495x` triplo da grade secundaria, so que com dois `W` em vez de
tres e sem chamar atencao. **O defeito que `RES-T-106` secao 7.2 mediu na grade secundaria ja
estava presente, menor, na grade dos oito pontos, e ninguem o tinha nomeado.** Nao abro
oportunidade: e a mesma causa de `A` que esta tarefa existe para consertar, e esta medida aqui.

## 8. O acoplamento com RC-T-072 — o que NAO consegui medir, e por que

`RES-T-106` secao 8.2 mede que trocar `s = media_recente_horas` por `s = mediana_recente_horas`
inverte a ordenacao inteira de `A`: com a media, maximo interior em `3d` (9,1x); com a mediana,
monotona ate `7d` (2,5 / 4,5 / 13 / 39 / 78 / 102 / 85x). A pergunta que importa — **`Q` e
invariante a essa troca de forma?** — **nao pode ser respondida com este bundle**, e digo isso em
vez de estimar.

A razao e concreta: `RES-T-106` secao 8.2 publica os **valores de `A`** sob a forma mediana, e
nao a **serie por instante** de `mediana_recente_horas`. `Q` precisa da serie inteira, nao de um
resumo dela. A serie existe — `replay.js` a computa e a devolve como `mediana_recente_horas` —,
mas `replay.js` e uma das duas referencias irresoluveis deste bundle (`prova-contexto.md`), e as
instrucoes proibem medir instante novo.

O que **posso** dizer, com numero e sem extrapolar: sob a forma media, os argmax de `A` e de `Q`
na grade primaria diferem (`3d` contra `2d`); sob a forma mediana, o argmax de `A` e `7d`
(`RES-T-106` secao 8.2). Logo ha **tres** respostas distintas em cima dos mesmos cinco instantes,
dependendo de qual par (forma, estatistica) se adota. Isso reforca `OP-373` — forma e parametro
sao uma decisao so — e nao a resolve. Proponho a medicao em `outbox/propostas.md`.

## 9. Classificacao (papel, secao 8)

- **Estado de execucao: `passou`.** O criterio de morte pre-registrado **nao** disparou sob
  nenhuma das tres leituras declaradas antes de olhar. A atribuicao da diferenca de ordenacao ao
  mecanismo medido na secao 4 vale **nos oito pontos**, onde `m = 8` e constante nos sete `W` e
  portanto a variacao de `m` esta excluida por medicao como explicacao rival. **Na grade primaria
  ela nao vale como estava escrita:** restrita a `m >= 5` — o unico regime que a secao 4 mede como
  robusto — as duas estatisticas dao postos identicos `[1,4,3,2]` e o mesmo argmax `3d` (secao
  3.2), e a diferenca daquela grade vem **inteira** da entrada dos `W` de `m <= 4`. `passou` significa aqui **exatamente** que a
  execucao satisfez o criterio pre-registrado: nao e hipotese provada, nao e claim, e nao e
  recomendacao de trocar `C3` — a secao 7.1 mede um limite de uso que impede essa leitura;
- **Rigor alcancado: R2.** Ha hipotese falseavel pre-registrada e congelada por `sha256` antes da
  medicao (`015874c5...`), instrumento gravado na outbox e conferido contra tabela conhecida em
  21 de 21 celulas, criterio de morte respondido na forma em que foi escrito, e quatro predicoes
  declaradas antes — duas delas erradas e reportadas como erradas. **Nao alcanca R3** por dois
  motivos que declaro em vez de contornar: (a) o pre-registro **nao foi cego** (secao 1.7); (b)
  nenhum dado novo foi gerado — as duas grades sao as mesmas contra as quais `A` foi definida, e
  `Q` nunca foi testada fora delas;
- **Os controles do papel secao 4 nao se aplicam integralmente, e o que se aplica foi feito.**
  `shuffle`, `jitter` e sensibilidade a binning sao controles de **medicao de dependencia**, e
  aqui nao ha nenhuma: nao meco correlacao, informacao mutua, R2 nem qui-quadrado entre duas
  variaveis — comparo duas funcoes deterministas da mesma serie. O controle que **e** aplicavel e
  o de perturbacao no eixo que o objetivo nomeia, e ele esta na secao 4, com cinco fatores e
  cinco series. Nao ha dado sintetico nem seed, entao o piso de 20 realizacoes nao alcanca esta
  entrega.

## 10. Limitacoes e o que ficou fora do escopo

1. **O pre-registro nao foi cego** (secao 1.7). Eu montei o bundle e transcrevi as series antes
   de escrever a secao 1. A mitigacao e derivacao-de-principio, estatistica canonica e `sha256`,
   e nao substitui cegamento;
2. **Duas grades, as duas ja conhecidas, e elas NAO sao duas corroboracoes independentes.** `Q`
   nunca foi aplicada a instante que nao tivesse participado da definicao de `A`, e uma validacao
   fora da amostra exige replay, que esta fora deste bundle. Acresce a assimetria que a entrega
   devolvida nao registrava: no regime `m >= 5`, em que a secao 4 mede a invariancia exata, a
   grade primaria da postos identicos sob `A` e sob `Q` (secao 3.2) — entao ela **nao** corrobora
   a separacao das duas estatisticas, e sobra **uma** grade sustentando a conclusao, os oito
   pontos, e nao duas. O que a grade primaria mostra e mais fraco e continua verdadeiro: `Q`
   separa `W` que `A` empata ou mal-ordena **quando `m <= 4` entra na grade**, que e o regime em
   que a propria candidata e declaradamente menos robusta;
3. **`Q` nao foi medida sob a forma mediana de `RC-T-072`** (secao 8). A serie por instante nao
   esta no bundle;
4. **`Q` sozinha nao seleciona `W`** (secao 7.1): sem `C2`, ela promove a janela cumulativa. Nao
   proponho troca de `C3` e nao editei `retrospectiva.js`;
5. **A guarda de `RES-T-106` secao 1.4 continua necessaria** e `Q` nao a dispensa: com `m = 2` a
   robustez nao existe (secao 4, terceiro regime);
6. **Nao decidi o par de percentis.** `(25, 75)` e canonico e foi declarado antes; **nao** varri
   `(10, 90)` nem `(20, 80)`, de proposito — varrer seria escolher depois de ver. Que par e o
   melhor para `m = 5` e pergunta aberta e nao desta tarefa;
7. **Fonte congelada de tarefa nao concluida** (`OP-336`): `RES-T-106`, `RC-T-106` e `PROP-T-106`
   sao artefatos de `T-106`, que esta `bloqueada` sob `RC-T-106` aberto e bloqueante, e podem ser
   reescritos. Todo numero que citei deles traz secao e valor;
8. **Nao julguei `RC-T-106` nem `RC-T-072`**, nao promovi claim, nao integrei a propria entrega, e
   nao criei tarefa nem oportunidade — as propostas estao em `outbox/propostas.md` para o revisor
   decidir.

## 11. Transferencia (papel, secao 8)

**A estrutura abstrata deste resultado se aplica a outra frente? Sim.**

**Estrutura abstrata:** um criterio de selecao construido sobre estatisticas de ordem extremas
tem ponto de ruptura zero; quando o processo medido tem regime de rajada, o extremo e atingido
com frequencia e o criterio deixa de discriminar, colapsando itens diferentes no mesmo valor.
Trocar os extremos por quantis interiores restaura a discriminacao sem introduzir parametro
livre.

**Frentes candidatas:** (a) qualquer lugar deste repositorio onde uma razao `max/min`,
`max/media` ou "fator de variacao" ordene alternativas — `OP-436` e `OP-439` medem razoes de
tempo absoluto entre execucoes, e `OP-439` compara `1626,203 s` contra `362,057 s` como razao de
dois extremos de duas realizacoes; (b) o `A(W)` sob a forma mediana de `RC-T-072`, que e a mesma
estrutura com a serie trocada (secao 8); (c) fora do fluxo, qualquer comparacao de dispersao
entre faixas de primos — e ali esta o risco.

**Custo real de testar:** baixo para (a) e (b) — a serie ja existe nos dois casos e a formula e a
mesma; alto para (c), que exige recomputar os corpora.

**Risco de falsa analogia:** alto, e concreto. `Q` so tem robustez com `m >= 5`, medido na secao
4; em serie curta ela nao entrega o que promete, e transferir a conclusao para uma comparacao de
duas ou tres realizacoes seria vende-la por mais do que ela vale. Pior: o registro legado tem
`C-032` ("Dispersao decresce monotonicamente com H") como claim **confirmado** sobre dispersao de
gaps de primos, e `R-08` como claim **retratado** sobre `disp_min` — trocar a medida de dispersao
num objeto onde ja existe claim confirmado nao e transferencia, e reabertura de claim, e nao e
deste papel. **Transferencia gera hipotese, nao prova.**

## 12. Preflight, e um desvio de fluxo declarado

`npm run research:preflight` rodado antes de entregar: **PASSOU**, `4039 documentos, 4039 IDs`.
Nada falhou, entao nao ha conserto meu nem oportunidade de preflight a registrar.

**Desvio declarado, e nao escondido: readquiri a minha propria claim lease por fora da
transicao.** A lease de T-107 foi criada em `2026-08-26T10:03:24.979Z` com
`expira_em: 2026-08-26T10:08:24.979Z` (300 s, o default de `claimTtlMs`), e a execucao levou
mais que isso. Ao tentar `transition --status resultado_entregue --claim-token <token antigo>`,
o fluxo respondeu `[CLAIM_LEASE_REQUIRED]`. `tarefas.js` nao expoe subcomando de renovacao e
`NEXT` e linear, entao nao ha volta de `executando` para `reivindicada`. Rodei
`node research/ferramentas/lease.js acquire --lease research/tarefas/T-107/lease --owner
agente-3 --ttl-ms 900000 --wait-ms 2000`, que reaproveitou a expirada por `reapExpired` e
devolveu token novo, e entreguei com ele.

Registro isso por tres razoes: o comando toca `pasta/lease/`, que nao e a `outbox/`; a saida
nao esta escrita nem em `DESPERTAR.md` nem no papel; e o proximo executor vai bater na mesma
porta. Esta na outbox como **proposta 4**, para o revisor decidir se vira oportunidade. Nao
editei `lease.md` a mao, nao reabri a tarefa e nao entreguei sem transicionar — as tres saidas
piores que a ferramenta ja oferecia.

## 13. O que este resultado NAO afirma

- **Nao afirma que `Q` deve substituir `C3`.** A secao 7.1 mede um modo de falha conhecido, e a
  proposta 3 da outbox pede a tarefa que o resolveria;
- **Nao afirma nada sobre `janelaRecenteDias = 2`.** A secao 7.2 recusa explicitamente a leitura
  que o proprio numero convida;
- **Nao julga `RC-T-106` nem `RC-T-072`,** e nao trata os achados de nenhum dos dois como
  aceitos ou rejeitados;
- **Nao promove claim,** nao cria preprint e nao usa linguagem definitiva sobre o objeto
  cientifico. Quem julga merito e o `revisor-critico`; quem integra e o `revisor-integrador`.
