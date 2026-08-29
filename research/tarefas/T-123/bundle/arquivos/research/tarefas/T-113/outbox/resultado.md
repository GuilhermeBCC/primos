---
id: RES-T-113
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-113
papel: agente-cientifico
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# RES-T-113 — reconciliar Q(W) com o criterio C2 de cobertura

## 0. Aceite do bundle (papel, secao 1)

Montei este bundle eu mesmo, como `agente-2`, na etapa 0 deste papel (evento 000003, entrada em
`montando_contexto`; evento 000004, assinatura de `contexto_pronto`). Registro na primeira linha
porque e a assimetria que o papel declara e que a pergunta 10 do `revisor-critico` existe para
auditar: **eu escolhi as proprias fontes**, e o que sustenta a honestidade dessa escolha e o
`prova-contexto.md` congelado antes de qualquer medicao, mais a secao "Contaminacao desta
montagem" do `manifesto-montagem.md` e a secao 1.7 abaixo.

Conferi os dez `sha256` de `bundle/prova-contexto.md` contra as copias em `bundle/arquivos/`:

| entidade | sha256 | bytes |
|---|---|--:|
| `RES-T-107` | `07a541baa778c26c5b17b2530344b72442d6a710fe509bc2c92021c8b7c1f4c0` | 32.650 |
| `RC-T-107` | `ef6d7d246fc7de16a4260b3c50406e68ec2a4976f8f6c8cac401c9a44b32e50b` | 17.283 |
| `PROP-T-107` | `76acc6cc8d572f108624fe5682f89c240591dd3f7d4ec98b0271332e7f228cc1` | 12.403 |
| `RES-T-106` | `02f813fc798fdf8a33f3b8a51dc5d2760723a8426db752aec40199c2874f1d30` | 27.801 |
| `RC-T-106` | `ba799723c655f8656dc1ed2dab68b97647c8f595c676adf03d3e2cce172cdde4` | 18.700 |
| `RES-T-072` | `3b992aa872543aefd6188039e9d8ae84cb52821b8b290c5d32a62ad564a3081f` | 23.228 |
| `RC-T-072` | `bfb7da09fbbb1de04a2635dcb480d6f082b739030121d075dac5cb96edcd7ddf` | 18.855 |
| `RES-T-047` | `80399416c8c55347f70d5fd7ced6811af276c1385d3b370ec1f8e5b411921155` | 17.016 |
| `research.ferramentas.retrospectiva` | `5a7696111a43f2531a65bfa434fe5aa2a24c564095711bae9c216315c068ca90` | 46.657 |
| `research.papel.agente-cientifico.v1` | `3e7aa07685b9de1f791253e7af6d38dde40dc666c552691bf5dbb7d77562a403` | 16.920 |

Total de origem 231.513 B contra teto de 1.000.000 B. `contexto_sha256`
`0ff0a788b9820b1bd3ebb89a0e1cdb10615747d4dc6bc039be43171ae290a191`.

**Objetivo unico**: sim. **Criterio de morte**: presente e **integro** — conferido na montagem
por igualdade de string contra `PROP-T-107`, 300 caracteres nos dois, e o objetivo com 463 nos
dois; o truncamento de `OP-138` **nao** ocorreu. **Inputs acessiveis**: sim, com cinco
referencias nao resolvidas declaradas, das quais **uma alcanca o veredito** e esta tratada na
secao 1.6. **Outbox declarada**: sim. **Conflito bloqueante aberto contra T-113**: nenhum. Contra
as ancestrais, tres: `RC-T-106` e `RC-T-072` (bloqueantes, abertos) e `RC-T-107` (`maior`,
aberto). Nao recuso por eles; a secao 1.7 e a secao 8 declaram o que isso custa.

## 1. Pre-registro — escrito e congelado ANTES de computar qualquer ordenacao restrita

### 1.1 A pergunta, lida do criterio e nao suposta

`tarefa.md` manda comparar, **em cada uma das duas grades de `RES-T-107` secao 3**, duas coisas:

- a ordenacao de `Q` **restrita** aos `W` que `C2` admite;
- a ordenacao de `Q` sobre os **sete** `W`.

E dispara a morte se as duas forem **identicas nas duas grades** — a mesma forma logica do
criterio de T-107, que `RES-T-107` secao 3.3 leu como "dispara se, e somente se, a ordenacao for
a mesma nas **duas** grades".

Isto **nao** e a comparacao que T-107 fez. La, a leitura `O3` comparava `Q` restrita contra `A`
restrita — duas estatisticas diferentes sobre o mesmo recorte. Aqui e `Q` restrita contra `Q`
completa — a **mesma** estatistica sobre dois recortes. Nenhum resultado de uma transporta para
a outra, e digo isso agora para que ninguem leia o `DIFERENTE` de `RES-T-107` secao 3.2 como se
ja respondesse T-113.

### 1.2 O mecanismo, derivado antes de qualquer numero

`C2` e definido em `RES-T-106` secao 1.4 como *"`W` e admissivel se
`mediana_t [n(W,t) / passagens(W,t)] <= 0,50`"*. Duas propriedades dessa definicao decidem o que
o criterio de morte pode e nao pode medir, e as duas sao lidas do texto, nao dos dados:

1. **`C2` e um filtro puro.** Ele avalia cada `W` isoladamente, contra um limiar fixo, usando uma
   grandeza (`cobertura`) que **nao depende de `Q`**. Ele nao reponderar, nao reescala e nao
   recomputa `Q(W)` dos sobreviventes: `Q(3d)` vale o mesmo antes e depois de `10d` ser retirado;
2. **`C2` e monotono em `W` por construcao do numerador.** `n(W,t)` conta fechamentos em
   `(t - W, t]`, logo e nao-decrescente em `W`; e `passagens(W,t)` e o total de passagens do
   estado ate `t`, que **nao** depende de `W` (medido: em `RES-T-072` secao 5 a linha
   `total de passagens` e a MESMA para `W = 2d` e `W = 7d`, `34/34/41/41/52/64/68/71`, e confere
   com a coluna `passagens` de `RES-T-047` secao 4). Logo a cobertura e nao-decrescente em `W`, a
   mediana dela tambem, e o conjunto admissivel e sempre um **prefixo** dos `W` ordenados por
   tamanho: `C2` corta uma cauda, nunca um meio.

Da propriedade 1 sai o fato que governa esta tarefa, e ele e **matematico e nao empirico**: se
uma comparacao de ordenacoes so olha a **ordem relativa** entre os elementos sobreviventes, ela
e identica por necessidade, porque a ordem relativa de um subconjunto e herdada da ordem total e
nao pode depender do que foi retirado. Nenhuma medicao pode falsear isso, em nenhuma grade, para
nenhum filtro que apenas remova elementos.

Da propriedade 2 sai o que **pode** variar: os `W` retirados sao sempre os maiores, e nada
garante que eles ocupem os piores postos de `Q`. Se um `W` retirado tinha posto melhor que algum
sobrevivente, os postos **absolutos** dos sobreviventes mudam, e o `W` que `C3` selecionaria pode
mudar junto.

### 1.3 As tres leituras de "ordenacao restrita", declaradas agora

O criterio manda comparar uma ordenacao sobre 5 ou 6 elementos com uma sobre 7. As duas nao sao
do mesmo tipo, e ha mais de uma forma honesta de compara-las. Declaro as tres, reporto as tres, e
declaro **qual governa** — para que nenhuma escolha posterior possa me resgatar:

- **L1 — subsequencia induzida (GOVERNANTE).** A sequencia dos `W` admissiveis em ordem
  decrescente de `Q`, comparada com essa mesma sequencia lida de dentro da ordenacao dos sete.
  `identica` sse as duas sequencias forem iguais como sequencias;
- **L2 — vetor de postos absolutos.** O posto numerico de cada `W` admissivel, antes (dentro dos
  sete) e depois (dentro dos admissiveis). `identica` sse os dois vetores forem iguais;
- **L3 — argmax.** O `W` que maximiza `Q`, antes e depois. `identica` sse for o mesmo `W`. E a
  leitura que corresponde ao uso real, porque `C3` seleciona **um** `W` e nao uma permutacao.

**Por que L1 governa, e por que essa escolha e a que me prejudica.** L1 e a leitura mais literal
de "a ordenacao de `Q` restrita aos `W` que `C2` admite": uma ordenacao dos admissiveis, lida
contra a ordenacao dos sete. Pela secao 1.2 ela e identica **por necessidade** para qualquer
filtro puro, logo escolhe-la como governante e escolher a leitura sob a qual o meu criterio de
morte quase certamente dispara e a tarefa **falha**. Escolho-a assim mesmo, e por regra: o papel
secao 0.2 manda que em divergencia prevaleca a leitura conservadora, a que nao promove. Uma
leitura escolhida porque salva a tarefa e exatamente o vicio de `R-08`, retratado em 16/mai por
*"Drift ln(x) + confirmation bias"*, e nao vou repeti-lo em outro objeto.

### 1.4 Hipotese, predicao, e uma predicao contra mim

**Hipotese.** Se `C2` e um filtro puro sobre um conjunto ordenado por `Q` (secao 1.2), entao
`L1` da `identica` nas duas grades — porque a ordem relativa de um subconjunto e herdada —,
enquanto `L2` e `L3` podem dar `diferente`, porque dependem da posicao absoluta e do elemento
selecionado, que sim mudam quando um `W` retirado tinha posto melhor que um sobrevivente.

**Predicoes, escritas antes de computar:**

- **P1.** `L1` = `identica` na grade primaria **e** nos oito pontos. O criterio de morte, sob a
  leitura governante, **dispara**, e a tarefa **falha**;
- **P2.** `L2` = `diferente` na grade primaria, porque `RES-T-107` secao 3.2 publica
  `posto Q(10d) = 3` e a coluna `cobertura mediana` de `RES-T-106` secao 4 da `0,871` para `10d`,
  acima de `0,50`: um `W` de posto 3 sai, logo os postos de quem estava atras dele sobem;
- **P3.** `L3` = `identica` na grade primaria, porque `RES-T-107` secao 3.2 publica
  `argmax Q = 2d` e `2d` tem cobertura `0,198`, que `C2` admite. Nos oito pontos predigo
  `identica` tambem, porque o argmax e `1d` e cobertura e monotona em `W` (secao 1.2, propriedade
  2), logo `1d` nao pode ser reprovado enquanto `2d` nao for;
- **P4, contra mim.** Predigo que o veredito da tarefa sera **`falhou`**, e que a razao **nao**
  sera "C2 nao filtra nada em cima de Q" — que e a razao que o proprio criterio de morte
  enuncia —, mas que a leitura escolhida pelo criterio e insensivel a filtro por construcao. Se
  isso se confirmar, registro `falhou` na forma escrita **e** registro que a forma escrita mede
  outra coisa. Nao troco o criterio para escapar, e nao promovo a distincao a conserto: quem
  decide se `tarefa.md` fica como esta e o revisor, e o canal e `outbox/propostas.md`.

### 1.5 Criterio de sucesso, criterio de morte, rigor

- **Sucesso:** sob a leitura governante `L1`, ao menos uma das duas grades da `diferente` — isto
  e, `C2` reordena `Q` de fato;
- **Criterio de morte da tarefa, integral de `tarefa.md`:** *"se sobre as duas grades de
  `RES-T-107` secao 3 a ordenacao de `Q` restrita aos `W` que `C2` admite (cobertura mediana <=
  0,50) for identica a ordenacao de `Q` sobre os sete `W`, entao `C2` nao filtra nada em cima de
  `Q` e a pergunta nao existe — a tarefa **falha** por medir uma interacao que nao ha."* Se
  disparar, registro `falhou` e nao troco de leitura para escapar;
- **Rigor pretendido:** R1. Declaro R1 e nao R2 antes de medir, e digo por que: a parte que
  decide o veredito e **dedutiva** (secao 1.2), nao amostral, e as duas grades sao as mesmas
  contra as quais `A` e `Q` ja foram definidas. Nao ha dado novo, nao ha seed, e o pre-registro
  nao e cego (secao 1.7).

### 1.6 A lacuna de dado que alcanca o veredito, declarada antes de olhar

`C2` precisa de `n(W,t) / passagens(W,t)`. Na **grade primaria** a coluna `cobertura mediana`
esta publicada em `RES-T-106` secao 4 para os sete `W`, e o conjunto admissivel e determinado.
Nos **oito pontos** nao: `RES-T-072` secao 5 publica `n` so para `W = 2d` e `W = 7d`. Para
`0,5d`, `1d`, `3d`, `5d` e `10d` o numerador **nao existe** em fonte nenhuma deste bundle, e
produzi-lo exigiria replay, que nao esta autorizado.

Declaro agora, antes de computar, como trato isso — e nao depois de ver se me convem:

1. computo a cobertura mediana dos oito pontos para `2d` e `7d`, que sao os dois publicados;
2. uso a monotonia da secao 1.2 (propriedade 2) para **bracketar** os outros cinco: os `W`
   menores que `2d` tem cobertura `<=` a de `2d`; os maiores que `7d` tem `>=` a de `7d`; os que
   ficam entre `2d` e `7d` ficam entre os dois valores, e podem ou nao passar;
3. reporto o veredito nos **dois casos-limite** do bracket — o conjunto admissivel minimo e o
   maximo compativeis com o dado publicado —, e **nao** escolho um. Se os dois casos-limite
   derem o mesmo veredito, a lacuna nao decide nada e digo isso; se derem vereditos diferentes,
   a tarefa e **inconclusiva nessa grade** e digo isso, sem escolher o caso que me convem.

### 1.7 Contaminacao do pre-registro, declarada e nao escondida

O pre-registro **nao foi cego**, e a causa e estrutural: a etapa 0 e do mesmo ator que executa
(`PAPEIS.md` §8), e montar exige ler. Declaro o que eu ja tinha visto quando escrevi tudo acima:
o conteudo integral de `ordenacoes.txt` de T-107 (`Q`, `A` e os postos nas tres grades) e a
coluna `cobertura mediana` da grade primaria. Logo eu ja sabia que `C2` reprova `7d` e `10d` na
primaria e que `posto Q(10d) = 3` — e as predicoes P2 e P3 citam esses numeros abertamente, em
vez de fingir que os deduzi.

O que eu **nao** tinha computado quando congelei esta secao: nenhuma ordenacao restrita, nenhuma
cobertura dos oito pontos, e nenhuma comparacao `L1`/`L2`/`L3`. A mitigacao possivel e a mesma
que `RES-T-107` secao 1.7 usou e que `RC-T-107` nao contestou: derivacao de principio (secao
1.2), leituras declaradas antes com a governante nomeada (secao 1.3), tratamento da lacuna
declarado antes (secao 1.6) e `sha256` desta secao tomado antes de computar. Isso **nao**
substitui cegamento, e nao afirmo que substitua.

### 1.8 Congelamento

`sha256` deste arquivo, do inicio ate o fim desta secao 1.8, tomado antes de a secao 2 existir:
`f840b9cff52dad072219100049bfa3d37b928b78493ba62acdd7f2a7945b76ad` (12.655 bytes no digest)

Receita para reproduzir, exata: o arquivo neste estado terminava na linha da chave acima, e o
`sha256` foi tomado do arquivo **sem** a linha da chave e **sem** a linha em branco que a segue,
isto e, do texto que vai do primeiro `---` ate a linha `` `sha256` deste arquivo... `` inclusive,
mais uma quebra de linha final. `RC-T-107` achado 3 mede que a receita de T-107 nao reproduzia o
proprio hash como estava escrita; escrevo a minha nesta forma e o instrumento que a computa
(`outbox/codigo/reconciliacao.js`, funcao `congelamento`) grava, junto, o numero de bytes que
entraram no digest, para que o revisor possa conferir sem adivinhar o recorte.

## 2. Instrumento e ground truth (papel, secao 3)

`outbox/codigo/reconciliacao.js`, gravado na outbox. Entradas **hardcoded**, transcritas do
bundle congelado; nenhuma leitura de repositorio, nenhuma medicao nova, nenhuma rede. A unica
leitura de arquivo e a do proprio `resultado.md`, e so para computar o digest da secao 1.8.

Reimplementei `Q` da definicao de `RES-T-107` secao 1.3 (quantis por interpolacao linear tipo 7)
em vez de reusar `estatistica.js`, que e irresoluvel pela ferramenta (`OP-448`). Isso e controle
e nao contorno: se a implementacao independente reproduz as colunas publicadas, as duas se
confirmam; se nao reproduz, uma das duas esta errada e o desacordo aparece.

**Ground truth: 0 falhas em 28 celulas** — `A(W)` e `Q(W)` recomputados para os sete `W` nas duas
grades e conferidos contra `RES-T-107` secao 3.1 e 3.2. Tabela integral em
`outbox/tabelas/ordenacoes_c2.txt`.

**O que este ancoramento NAO estabelece.** `RC-T-107` achado 2 mede que conferir `A` e cego ao
interior das series, porque `A` e funcao de duas observacoes so. Aqui o ancoramento cobre `A` **e**
`Q` nas 14 celulas de cada grade, e `Q` le `P25` e `P75` — logo o interior entra. Mas ele continua
sendo comparacao contra a **mesma** cadeia de transcricao: se a serie que a montagem de T-107
transcreveu de `varredura_w.txt` estivesse errada, eu reproduziria o mesmo erro. O ancoramento
confere que eu li e implementei corretamente o que a fonte congelada diz; **nao** confere a fonte
contra o fluxo real.

## 3. C2 — o que ele admite, e onde o dado nao existe

### 3.1 Grade primaria — conjunto admissivel DETERMINADO

Cobertura mediana publicada em `RES-T-106` secao 4, limiar `<= 0,50`:

| `W` (d) | 0,5 | 1 | 2 | 3 | 5 | 7 | 10 |
|---|--:|--:|--:|--:|--:|--:|--:|
| cobertura mediana | 0,000 | 0,059 | 0,198 | 0,287 | 0,450 | 0,554 | 0,871 |
| `C2` | ok | ok | ok | ok | ok | **reprova** | **reprova** |

Admissiveis: `0,5d, 1d, 2d, 3d, 5d`. `W = 0,5d` aparece marcado em toda tabela em que entra, como
`RC-T-106` achado 3 obriga: a guarda de `RES-T-106` secao 1.4 o reprova com `m = 2`.

### 3.2 Oito pontos — dois numeradores publicados, cinco ausentes, e o bracket

`RES-T-072` secao 5 publica `n` so para `2d` e `7d`. Computei a cobertura como `C2` a define —
mediana das razoes por instante, e nao razao das medianas:

| `W` (d) | `n` por instante | cobertura por instante | cobertura mediana | `C2` |
|--:|---|---|--:|---|
| 2 | 20/22/14/19/22/16/18/18 | 0,588/0,647/0,341/0,463/0,423/0,250/0,265/0,254 | **0,382** | ok |
| 7 | 20/22/34/40/45/61/59/50 | 0,588/0,647/0,829/0,976/0,865/0,953/0,868/0,704 | **0,847** | **reprova** |
| 0,5, 1, 3, 5, 10 | NAO PUBLICADO | NAO PUBLICADO | — | bracket |

Denominador `34/34/41/41/52/64/68/71`, o mesmo para os dois `W` em `RES-T-072` secao 5 e igual a
coluna `passagens` de `RES-T-047` secao 4 — e a medicao que sustenta a propriedade 2 da secao 1.2.

Bracket, pela monotonia declarada antes (secao 1.6):

- `cov(0,5d) <= cov(1d) <= cov(2d) = 0,382` implica **`0,5d` e `1d` admissiveis com certeza**;
- `cov(3d)` e `cov(5d)` em `[0,382 ; 0,847]` implica **indeterminados**;
- `cov(10d) >= cov(7d) = 0,847` implica **`10d` reprovado com certeza**, junto com `7d`.

E a monotonia forca o conjunto admissivel a ser um **prefixo**, entao ha exatamente tres
conjuntos compativeis com o dado publicado: `{0,5; 1; 2}`, `{0,5; 1; 2; 3}` e `{0,5; 1; 2; 3; 5}`.
Reporto os **tres**, como a secao 1.6 se obrigou, e nao escolho nenhum.

## 4. O resultado — as tres leituras, nas duas grades

Ordenacao de `Q` sobre os sete `W`, decrescente (empate: `W` menor primeiro, `C3` de
`RES-T-106` secao 1.4):

- grade primaria: `2 > 3 > 10 > 1 > 0,5 > 7 > 5`;
- oito pontos: `1 > 2 > 0,5 > 5 > 3 > 7 > 10`.

### 4.1 Grade primaria (admissiveis `0,5; 1; 2; 3; 5`)

| leitura | antes (dentro dos sete) | depois (dentro dos admissiveis) | identica |
|---|---|---|---|
| **L1** subsequencia induzida | `2 > 3 > 1 > 0,5 > 5` | `2 > 3 > 1 > 0,5 > 5` | **sim** |
| **L2** vetor de postos | `[5, 4, 1, 2, 7]` | `[4, 3, 1, 2, 5]` | **nao** |
| **L3** argmax | `2d` | `2d` | **sim** |

O vetor de `L2` esta na ordem `0,5; 1; 2; 3; 5`. Tres dos cinco postos mudam, e mudam porque
`10d`, de posto 3, saiu de cima deles.

### 4.2 Oito pontos, nos tres casos do bracket

| caso | admissiveis | `L1` | `L2` | `L3` |
|---|---|---|---|---|
| minimo | `0,5; 1; 2` | **identica** | identica `[3,1,2]` | identica (`1d`) |
| intermediario | `0,5; 1; 2; 3` | **identica** | **diferente** `[3,1,2,5]` para `[3,1,2,4]` | identica (`1d`) |
| maximo | `0,5; 1; 2; 3; 5` | **identica** | identica `[3,1,2,5,4]` | identica (`1d`) |

`L1` e `L3` dao o mesmo veredito nos tres casos, logo **o dado que falta nao alcanca nenhuma das
duas**. `L2` e o unico que o bracket nao decide, e digo isso em vez de escolher o caso que me
convem.

### 4.3 Veredito do criterio de morte

Dispara se, e somente se, a ordenacao restrita for identica a completa **nas duas** grades.

| leitura | grade primaria | oito pontos (min / inter / max) | dispara |
|---|---|---|---|
| **L1 — GOVERNANTE** | identica | identica / identica / identica | **SIM** |
| L2 | diferente | identica / diferente / identica | nao |
| L3 | identica | identica / identica / identica | **SIM** |

**O criterio de morte DISPARA sob a leitura governante `L1`, e tambem sob `L3`. A tarefa
FALHOU.** Registro na forma escrita, sem trocar de leitura para escapar — `L1` foi declarada
governante na secao 1.3, antes de qualquer numero, e declarada la mesmo sabendo que era a leitura
sob a qual a tarefa quase certamente morreria.

## 5. Por que ela falhou — e a razao NAO e a que o criterio enuncia

O criterio de morte conclui, do disparo, que *"`C2` nao filtra nada em cima de `Q` e a pergunta
nao existe"*. **A primeira metade e falsa e a segunda nao se segue**, e a demonstracao e a secao
1.2, escrita antes de medir:

1. **`C2` filtra.** Ele retira dois dos sete `W` na grade primaria (`7d` e `10d`), e um deles,
   `10d`, ocupa o **posto 3 de `Q`** — nao a cauda. A prova de que filtra esta na propria tabela
   4.1: `L2` muda em tres dos cinco postos, exatamente porque um `W` de posto 3 saiu;
2. **`L1` nao pode detectar isso, para filtro nenhum.** A ordem relativa de um subconjunto e
   herdada da ordem total. Nenhum filtro que apenas remova elementos pode altera-la, em nenhuma
   grade, com nenhum dado. `L1 = identica` e uma **necessidade matematica**, nao uma medicao: o
   experimento nao tinha como dar outra coisa;
3. logo o criterio de morte, na forma em que esta escrito, mede uma propriedade do **tipo de
   comparacao**, e nao a interacao entre `C2` e `Q` que a tarefa nomeia no objetivo.

Isto e a mesma anatomia que `RC-T-106` achado 5 mediu contra `C1` — um criterio apresentado como
teste cujo efeito medido e outro — e a proposta que criou T-113 invoca essa analogia
explicitamente. Que ela recaia sobre o proprio criterio de T-113 e o achado mais util desta
entrega, e nao um detalhe processual.

**O que eu NAO fiz, e por que.** Nao troquei o criterio, nao o reinterpretei depois de olhar, e
nao registrei `passou` sob `L2`. O papel secao 10 proibe alterar criterio depois de aceitar, e
`tarefa.md` e o contrato. `falhou` e o registro correto. Se `tarefa.md` deve ser reescrita, quem
decide e o revisor, e a proposta esta em `outbox/propostas.md`.

## 6. As quatro predicoes, contadas honestamente

| # | predicao | resultado | acertou |
|--:|---|---|---|
| P1 | `L1 = identica` nas duas grades; criterio dispara; tarefa falha | exatamente isso, nos tres casos do bracket | **sim** |
| P2 | `L2 = diferente` na primaria porque `10d` (posto 3) sai | `[5,4,1,2,7]` para `[4,3,1,2,5]`, tres postos movidos | **sim** |
| P3 | `L3 = identica` nas duas grades (`2d` e `1d`, ambos admissiveis) | `2d` para `2d`; `1d` para `1d` nos tres casos | **sim** |
| P4 | veredito `falhou`, e a razao **nao** e "C2 nao filtra nada" | veredito `falhou`; secao 5 mede que `C2` filtra | **sim** |

Quatro de quatro. Isso e mais fraco do que parece e digo por que: as quatro sao consequencias da
derivacao da secao 1.2, que e dedutiva, e o pre-registro **nao foi cego** (secao 1.7) — eu ja
conhecia os postos de `Q` e a coluna de cobertura da primaria quando escrevi P2 e P3, e as citei
abertamente em vez de fingir deducao. O unico conteudo empirico novo desta entrega esta na secao
3.2 (a cobertura dos oito pontos, computada aqui pela primeira vez) e nos vetores de `L2`.

## 7. Anomalias, reportadas antes de interpretar (papel, secao 7)

**7.1 — `C2` e MAIS permissivo exatamente onde ha MENOS dado, e admite a janela que a guarda
reprova.**
*Esperado:* que um criterio de nao-redundancia fosse neutro em relacao ao tamanho da amostra.
*Observado:* na grade primaria, `C2` da a `W = 0,5d` a **melhor** nota possivel, `cobertura
mediana = 0,000` — e o valor e `0,000` porque `n = 0` em tres dos cinco instantes, isto e, porque
**nao ha fechamento nenhum na janela**. A guarda de `RES-T-106` secao 1.4 reprova esse mesmo
`0,5d` com `m = 2`.
*Por que e estranho:* os dois criterios da mesma secao 1.4 discordam sobre o mesmo `W`, e
discordam no sentido pior: o de admissibilidade aprova por ausencia de dado o que o de
computabilidade reprova por ausencia de dado. `cobertura` e uma razao cujo numerador vai a zero, e
razao com numerador nulo nao distingue "janela bem dimensionada" de "janela vazia".
*Teste que distingue bug de fenomeno:* nao e bug de implementacao — a coluna `0,000` e publicada
em `RES-T-106` secao 4 e eu a li de la, nao a computei. E propriedade da definicao de `C2`. O
teste que separaria seria um `C2` de duas caudas (`piso <= cobertura <= 0,50`), que nao existe e
que **nao** proponho aqui como conserto — a decisao e de outra tarefa.
*Sensibilidade, pos-hoc e declarada como tal:* aplicando `C2` **mais** a guarda na primaria, os
admissiveis viram `1; 2; 3; 5` e as tres leituras dao `L1 = identica`, `L2 = diferente`
(`[4,1,2,7]` para `[3,1,2,4]`), `L3 = identica` (`2d`). O veredito nao muda. Isto **nao** faz
parte do criterio pre-registrado e nao entra em 4.3.

**7.2 — `Q` promove `10d` ao posto 3, mas `C3` nunca o selecionaria em nenhuma das duas grades, e
isso enfraquece a premissa da propria tarefa.**
*Esperado:* pelo enunciado de `RES-T-107` secao 7.1, que `Q` sozinha "promove a janela cumulativa"
e que sem `C2` a selecao cairia nela.
*Observado:* `Q(10d) = 2,15` na primaria, contra `Q(2d) = 3,75` no argmax — posto 3, e uma
distancia de `3,75 / 2,15 = 1,74x` ate o topo. Nos oito pontos, `10d` e o **ultimo**, posto 7,
`Q = 1,22`. Em nenhuma das duas grades `Q` sozinha selecionaria uma janela que `C2` reprova.
*Por que e estranho:* a proposta que criou T-113 descreve o risco como se a selecao ja estivesse
comprometida, e a medicao diz que, nestas duas grades, **nao esta**. `L3 = identica` nas duas e
exatamente isso: `C2`, como filtro separado, nunca corrigiu a selecao de `Q` aqui.
*Teste que distingue bug de fenomeno:* nao e bug. E o que os numeros publicados dizem, e o
ancoramento os reproduz em 28 de 28 celulas. **Mas ausencia de efeito em duas grades nao e
ausencia de interacao**, e a secao 8 mede por que a margem de `1,74x` nao e conforto.

**7.3 — o dado que falta alcanca uma das tres leituras, e so uma.** `L2` nos oito pontos e
`identica` no minimo e no maximo do bracket e `diferente` no caso intermediario — a unica celula
das doze de 4.2 que a lacuna de `n` nao decide. Registro porque e o unico lugar em que a
referencia nao resolvida da secao 1.6 tem consequencia, e porque a coincidencia de os dois
extremos concordarem **nao** e argumento: o intermediario e tao compativel com o dado publicado
quanto eles.

## 8. O que a medicao NAO autoriza a concluir sobre o objetivo

O objetivo pede decidir *"se `C2` continua sendo um filtro separado de `Q` ou se a
admissibilidade por cobertura deve entrar na propria definicao da estatistica de selecao"*. O que
a medicao sustenta, e so isso:

1. **Nas duas grades congeladas, as duas arquiteturas sao observacionalmente equivalentes quanto
   a selecao.** `L3 = identica` nos dois casos: `C2` como filtro separado nunca mudou o `W` que
   `Q` selecionaria. Um `C2` embutido em `Q` teria produzido a mesma escolha (`2d` e `1d`);
2. **Isso nao decide a pergunta**, e por tres razoes que meco e nao suponho: (a) sao duas grades,
   as mesmas contra as quais `A` e `Q` foram definidas, e `RC-T-107` achado 1 ja mede que uma
   delas nao e corroboracao independente da outra; (b) a margem que separa `10d` do topo na
   primaria e `1,74x`, e `RES-T-106` secao 8.2 mede que trocar `s = media_recente_horas` por
   `s = mediana_recente_horas` **inverte a ordenacao inteira** de `A(W)` — se `Q` se comportar de
   forma parecida sob a troca de forma, um `W` que `C2` reprova pode ir ao topo, e ai a
   equivalencia de hoje some; (c) `RC-T-072`, bloqueante e aberto, e quem propoe essa troca de
   forma, e ela e o objeto da tarefa **irma** e nao desta;
3. **Portanto: nao proponho remover `C2`, e nao proponho embuti-lo em `Q`.** O que meco e que a
   pergunta continua aberta e que o dado destas duas grades nao a fecha em nenhuma direcao. Quem
   trocar `C3` por `Q` deve manter `C2`, pelo mesmo motivo que `RES-T-107` secao 10 item 4 ja
   dizia em prosa — e T-113 nao conseguiu codificar essa limitacao, porque o criterio que deveria
   testa-la e insensivel por construcao (secao 5).

Nao julguei `RC-T-106`, `RC-T-072` nem `RC-T-107`; nao promovi claim; nao integrei a propria
entrega; nao criei tarefa nem oportunidade — as propostas estao em `outbox/propostas.md`.

## 9. Classificacao (papel, secao 8)

- **Estado de execucao: `falhou`.** O criterio de morte pre-registrado **disparou** sob a leitura
  declarada governante antes de olhar, e tambem sob `L3`. `falhou` significa aqui exatamente que
  a execucao encontrou o resultado que a tarefa declarou como condicao de abandono: **nao** e
  erro de execucao, e a secao 8 do papel diz que `erro` seria outra coisa. A tarefa mediu o que
  prometia medir, e o efeito, na forma em que o criterio o define, nao estava la;
- **Rigor alcancado: R1**, o que foi pretendido na secao 1.5. Ha hipotese falseavel pre-registrada
  e congelada por `sha256` antes da medicao (`f840b9cf...`, 12.655 bytes), instrumento gravado na
  outbox e conferido contra tabela conhecida em 28 de 28 celulas, criterio de morte respondido na
  forma escrita, quatro predicoes declaradas antes e as quatro reportadas. **Nao alcanca R2** por
  tres motivos declarados e nao contornados: (a) o pre-registro nao foi cego (secao 1.7); (b) o
  fato que decide o veredito e dedutivo, nao amostral — nenhuma medicao poderia te-lo falseado;
  (c) nenhum dado novo foi gerado, e uma das duas grades tem cinco de sete coberturas ausentes;
- **Os controles do papel secao 4 nao se aplicam integralmente.** `shuffle`, `jitter` e
  sensibilidade a binning sao controles de medicao de dependencia, e aqui nao ha nenhuma: nao
  meco correlacao, informacao mutua, R2 nem qui-quadrado. O controle aplicavel e a variacao do
  conjunto admissivel, e ele esta feito na secao 4.2 com os tres casos do bracket e na 7.1 com a
  guarda. Nao ha dado sintetico nem seed, entao o piso de 20 realizacoes nao alcanca esta entrega.

## 10. Limitacoes e o que ficou fora do escopo

1. **O pre-registro nao foi cego** (secao 1.7). Eu montei o bundle e li `ordenacoes.txt` inteiro e
   a coluna de cobertura da primaria antes de escrever a secao 1;
2. **Cinco das sete coberturas dos oito pontos nao existem** (secao 3.2). O bracket cobre `L1` e
   `L3` mas deixa `L2` indeterminado nessa grade (secao 7.3);
3. **Duas grades, e as duas ja conhecidas.** Nenhuma cobertura ou ordenacao foi computada em
   instante que nao tivesse participado da definicao de `A`. Validacao fora da amostra exige
   replay, fora deste bundle;
4. **Nao medi `Q` nem `C2` sob a forma mediana de `RC-T-072`** (secao 8, item 2b). A serie por
   instante sob aquela forma nao esta no bundle, e a pergunta e da tarefa irma;
5. **Nao varri o limiar de `C2`.** `0,50` e o valor que `RES-T-106` secao 1.4 justifica a partir
   de `RES-T-072` secao 5, e varre-lo depois de ver a ordenacao seria escolher depois de ver. Que
   limiar seria o certo e pergunta aberta e nao desta tarefa;
6. **Nao propus conserto para a anomalia 7.1** (`C2` de duas caudas). Meco a discordancia entre
   `C2` e a guarda e paro ali;
7. **`RC-T-107` achado 1 nao foi respondido, e nao e meu para responder.** Ele mede que a grade
   primaria nao e corroboracao independente no regime `m >= 5`; eu uso as duas grades como o
   criterio de morte as nomeia, e registro a limitacao em vez de a resolver;
8. **Fontes mutaveis** (`OP-336`): `RES-T-107` e `PROP-T-107` sao de `T-107`, `em_conformidade` e
   nao concluida, sob `RC-T-107` aberto; `RES-T-106` e `RES-T-072` sao de tarefas `bloqueada`s sob
   pareceres bloqueantes abertos. Todo numero que citei deles traz secao e valor, e os dez
   `sha256` estao na secao 0.

## 11. Transferencia (papel, secao 8)

**Sim.** A estrutura abstrata e: *um portao de aprovacao/reprovacao enunciado sobre um objeto que
e invariante, por construcao, a manipulacao que o portao pretende testar.* Aqui, "a ordenacao
restrita e identica a completa" e verdade para todo filtro que apenas remova elementos, entao o
portao nunca reprova por causa do filtro — ele reprova sempre.

**Frentes candidatas**, nomeadas do que o bundle ja contem e sem sair dele: (a) `C1` de
`RES-T-106` secao 1.4, que `RC-T-106` achado 5 ja mede como inalcancavel por compartilhar o piso
10 com um criterio de morte universal — mesma familia, ja diagnosticada; (b) o proprio criterio de
morte de T-107, cuja leitura `O3` ("permutacao restrita aos admissiveis") comparava `A` restrita
contra `Q` restrita e por isso **escapa** desta armadilha — e o contraste que mostra que a
diferenca esta em o que se compara, nao em restringir.

**Custo real de testar:** baixo para (a) e (b), porque as duas definicoes estao em documento
congelado e a verificacao e leitura mais aritmetica, sem medicao nova. **Risco de falsa
analogia:** real e nomeavel — nem todo criterio restritivo e invariante, e `L2` nesta mesma
entrega prova o contraponto: sob a leitura de postos absolutos, restringir muda, e muda em tres
de cinco. A transferencia gera hipotese, nao prova, e nao a promovo.

## 12. Preflight

`npm run research:preflight` rodado antes de entregar: **PASSOU**, `4065 documentos, 4065 IDs`.
Nada falhou, entao nao ha conserto meu nem oportunidade de preflight a registrar.

**Desvio declarado, e nao escondido: readquiri a minha propria claim lease por fora da
transicao.** A lease de T-113 foi criada na entrada de `reivindicada` com 300 s de vida (o
default de `claimTtlMs`), e a execucao levou mais que isso. Ao tentar
`transition --status resultado_entregue --claim-token <token antigo>`, o fluxo respondeu
`[CLAIM_LEASE_REQUIRED]`. Rodei `node research/ferramentas/lease.js acquire --lease
research/tarefas/T-113/lease --owner agente-2 --ttl-ms 900000 --wait-ms 2000`, que devolveu token
novo (`b62e85d2...`, `expira_em 2026-08-26T12:07:43.124Z`), e entreguei com ele. Isto e
exatamente `OP-446`, aberta, `papel_alvo: agente-cientifico`, registrada pelo executor de T-107
depois de bater na mesma porta — **nao abro duplicata**, e registro a segunda ocorrencia aqui
porque duas execucoes independentes caindo no mesmo lugar em dois dias e frequencia, e a
oportunidade so tinha uma. Nao editei `lease.md` a mao, nao reabri a tarefa e nao entreguei sem
transicionar.

## 13. O que este resultado NAO afirma

- **Nao afirma que `C2` deva ser removido.** A secao 8 mede equivalencia observacional em duas
  grades e nomeia tres razoes para nao generalizar;
- **Nao afirma que `C2` deva entrar na definicao de `Q`.** Mesma medicao, mesma razao;
- **Nao afirma que `2d` ou `1d` sejam o `W` certo.** Esta tarefa nao calibra `W`, e `RES-T-106`
  falhou por falta de dado exatamente sobre essa pergunta;
- **Nao afirma que o criterio de morte de `tarefa.md` esteja errado.** Mede que, na forma escrita,
  ele e insensivel a filtro por construcao. Se isso e defeito a consertar ou contrato a manter e
  decisao do revisor;
- **Nao promove claim nenhum**, nao muda estado epistemico de nada, e nao tocou
  `research/ferramentas/retrospectiva.js`, `janelaRecenteDias` nem qualquer arquivo fora de
  `research/tarefas/T-113/outbox/`.
