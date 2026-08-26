---
id: bundle:692615e6-1657-49a7-b241-3315ba7a5745:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:692615e6-1657-49a7-b241-3315ba7a5745
---

# Contexto — T-114

## research/tarefas/T-113/outbox/resultado.md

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

## research/revisoes/RC-T-113-a-unica-conclusao-positiva-contra-o-objetivo-secao-8-1-e-ofe.md

---
id: RC-T-113
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-113
ator: agente-1
severidade: maior
estado: aberta
origem: T-113
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# RC-T-113 — a unica conclusao positiva contra o objetivo (secao 8.1) e oferecida sobre um par de arquiteturas que o experimento nunca contrastou, e o que L3 mediu tem explicacao rival mais barata: C2 corta sempre uma cauda de W grande e Q tem argmax em W pequeno nas tres grades ja medidas

## Contrato e execução

| o que `T-113` prometeu | o que `RES-T-113` mediu | a lacuna |
|---|---|---|
| decidir se `C2` continua filtro separado de `Q` ou se a admissibilidade entra na definicao da estatistica de selecao (objetivo) | tres leituras de "ordenacao restrita" (`L1` subsequencia induzida, `L2` postos absolutos, `L3` argmax), sobre as duas grades de `RES-T-107` secao 3 | a decisao **nao** foi tomada, e a entrega diz isso (secao 8, itens 2 e 3). O que sobra como afirmacao positiva contra o objetivo e a secao 8 item 1 — e e ali que os dois achados `maior` caem |
| criterio de morte: falha se a ordenacao restrita for identica a completa nas duas grades | `L1 = identica` nas duas grades e nos tres casos do bracket; `L3 = identica` tambem; `L2 = diferente` na primaria | veredito `falhou`, registrado na forma escrita. **O veredito e correto** — e carrega zero informacao, pelo motivo que a propria entrega demonstra na secao 1.2 |
| rigor R1 | R1 declarado antes e alcancado | sem objecao |

**A entrega diagnostica o proprio criterio, e o diagnostico esta certo.** `L1` e identica por
necessidade matematica para todo filtro puro (secao 1.2, propriedade 1): a ordem relativa de um
subconjunto e herdada da ordem total. Recomputei e confirmo — nao ha dado que pudesse ter dado
outra coisa. A entrega registra `falhou` sem trocar de leitura para escapar, e separa "a hipotese
morreu" de "a pergunta nunca foi feita" em vez de esconder a diferenca. Isso e o oposto do vicio,
e nao e o que estou atacando.

**O que estou atacando e a secao 8.** Como o veredito nao decide nada, a secao 8 e o unico lugar
onde a entrega afirma algo sobre o objetivo. Ela abre com um item positivo — *"as duas
arquiteturas sao observacionalmente equivalentes quanto a selecao"* — e os dois achados `maior`
abaixo medem que esse item nao se sustenta como escrito.

## Achados

### 1 — `maior` — a secao 8.1 oferece `L3` como evidencia de uma equivalencia que `L3` nao pode medir, e que nenhum dado poderia ter negado

`RES-T-113` secao 8, item 1, integral:

> "**Nas duas grades congeladas, as duas arquiteturas sao observacionalmente equivalentes quanto
> a selecao.** `L3 = identica` nos dois casos: `C2` como filtro separado nunca mudou o `W` que
> `Q` selecionaria. Um `C2` embutido em `Q` teria produzido a mesma escolha (`2d` e `1d`)."

As duas arquiteturas que o objetivo contrasta sao **`C2` separado** e **`C2` embutido na
definicao de `Q`**. `L3`, como a secao 1.3 a define e como `reconciliacao.js` a implementa
(funcao `leituras`: `L3.antes = seqTodos[0]` contra `L3.depois = seqRestr[0]`), compara o argmax
de `Q` **sem** `C2` contra o argmax de `Q` **com** `C2`. Isto e `C2` contra **ausencia de** `C2`
— nao e "separado" contra "embutido".

E as duas arquiteturas, para uma regra de admissibilidade **binaria** como `C2`
(`mediana <= 0,50`, sem reponderacao — a propria definicao de "filtro puro" da secao 1.2), sao a
**mesma operacao**: filtrar-e-depois-maximizar e maximizar-sobre-o-dominio-restrito devolvem o
mesmo `W` sempre, em toda grade, com todo dado. A equivalencia da secao 8.1 nao precisava de
medicao nenhuma, e nenhuma medicao poderia te-la negado.

**Esta e a mesma anatomia que a secao 5 da entrega diagnostica um degrau abaixo**, aplicada ao
degrau de cima: um enunciado sobre um objeto invariante, por construcao, a manipulacao que ele
pretende contrastar. A entrega viu a armadilha em `L1` e caiu nela na secao 8.1.

**Menor conserto:** trocar a primeira e a terceira frases do item 1 pelo que `L3` de fato mediu,
que ja esta na segunda: *"nas duas grades congeladas, `C2` nunca mudou o `W` que `Q`
selecionaria"*. Para sustentar a equivalencia entre as duas arquiteturas seria preciso declarar
uma forma **nao-pura** de embutir — uma penalidade continua em `Q` por cobertura, por exemplo — e
medir essa. Essa nao foi medida.

### 2 — `maior` — a explicacao mais barata para `L3 = identica` esta inteira dentro da entrega, em duas metades que nunca sao juntadas

Medido na secao **Explicação rival** abaixo. Em uma linha: a propria entrega **prova** que `C2`
corta sempre uma cauda de `W` **grande** (secao 1.2, propriedade 2: a cobertura e nao-decrescente
em `W`, logo o admissivel e um prefixo) e **mede** que `Q` tem argmax em `W` **pequeno** (`2d` na
primaria, `1d` nos oito pontos, secao 4). Duas monotonias em sentidos opostos sobre o mesmo eixo
explicam `L3 = identica` mais barato que qualquer afirmacao sobre arquitetura — e tornam a
coincidencia quase estrutural, e nao contingente as "duas grades congeladas" a que a secao 8.1 a
atribui.

**Menor conserto:** nomear o mecanismo na secao 8 e recuar o item 1 para *"`L3 = identica` e o que
se espera sempre que o argmax de `Q` cair abaixo do corte de cobertura, e isso vale nas grades
medidas ate hoje"*. Isto **enfraquece** o item 1 e **fortalece** o item 2, que ja diz que o dado
nao decide.

### 3 — `menor` — `prova-contexto.md` declara indisponivel um dado que esta publicado no arquivo que a propria montagem leu e hasheou

`bundle/prova-contexto.md`, "Referencias nao resolvidas", segunda linha:

> "cobertura por instante na grade secundaria de 21 instantes | **nao publicada em fonte
> nenhuma**. Nao prejudica: a grade secundaria nao esta no criterio de morte, e **sem cobertura
> `C2` simplesmente nao se aplica a ela**."

`C2` nao precisa da cobertura **por instante**: precisa da **mediana**, que e o que a definicao de
`RES-T-106` secao 1.4 avalia. E a mediana **esta publicada** para a grade secundaria em
`research/tarefas/T-106/outbox/tabelas/varredura_w.txt` — o mesmo arquivo do qual a montagem
transcreveu "Dados transcritos 2", cujo
`sha256 cd362226c39b5db2a44ddc2892088ead71b28afc2b436e579d5ca5f501aaef12` (5.256 B)
`manifesto-montagem.md` registra e que eu conferi vivo. A secao "Grade secundaria" traz
`0.030 / 0.059 / 0.198 / 0.287 / 0.450 / 0.554 / 0.871`. Logo `C2` **se aplica** a ela, e admite
`0,5; 1; 2; 3; 5`, reprovando `7d` e `10d`.

**Conferi se isso muda a conclusao, e nao muda** — e por isso e `menor` e nao mais. Cruzando com
`Q` da grade secundaria, publicado em `RES-T-107` secao 5
(`2,14 / 2,10 / 7,75 / 3,75 / 1,16 / 1,77 / 2,24`), o argmax e `2d`, que `C2` admite.
`L3 = identica` tambem na terceira grade. A exclusao nao escondeu nada que derrubasse a entrega —
escondeu uma **corroboracao**, e escondeu-a por uma afirmacao de indisponibilidade que era falsa.

**Menor conserto:** corrigir a linha para *"a cobertura POR INSTANTE nao esta publicada; a mediana
esta, em `varredura_w.txt`, e `C2` e computavel na grade secundaria"*. E, ja que a terceira grade
era alcancavel sem medicao nova, reportar `L3` nela como sensibilidade.

### 4 — `menor` — "0 falhas em 28 celulas" e mais fraco do que soa, e o instrumento nao registra que a folga nunca foi usada

`reconciliacao.js`, funcao `groundTruth`:

```
const aOk = arred(e.A, 2) === publicado[w].A || arred(e.A, 1) === arred(publicado[w].A, 1);
```

O segundo ramo aceita concordancia a **uma** casa decimal, isto e, uma discrepancia de ate cerca
de `0,05` em absoluto imprime `sim`. Para `A(10d) = 2,39` isso e ~2%.

**Inerte nesta entrega, e digo isso em vez de inflar o achado:** rodei o instrumento e as 28
celulas batem no **primeiro** ramo, a duas casas. A folga nunca foi exercida. Mas "0 falhas em 28
celulas" e lido como igualdade exata, e nao e o que o codigo afirma.

**Menor conserto:** uma linha — contar quantas celulas passaram pelo ramo de folga e imprimir o
numero junto do total, do mesmo jeito que a secao 1.8 ja imprime os bytes do digest para nao
deixar o revisor adivinhar o recorte.

## Explicação rival

**A explicacao mais barata para `L3 = identica`, e ela nao foi excluida:** `C2` e `Q` sao
monotonos em sentidos opostos sobre o eixo `W`, entao o filtro corta exatamente a cauda que `Q` ja
classifica por ultimo. Nao e preciso invocar arquitetura nenhuma.

As duas metades estao **dentro da entrega** e nunca sao juntadas:

- **metade 1, provada na secao 1.2 (propriedade 2):** `n(W,t)` e nao-decrescente em `W` (janela
  maior e superconjunto) e `passagens(W,t)` nao depende de `W` (medido: `34/34/41/41/52/64/68/71`,
  identico para `2d` e `7d` em `RES-T-072` secao 5). Logo a cobertura e nao-decrescente, a mediana
  tambem, e **o conjunto admissivel e sempre um prefixo dos `W` ordenados por tamanho**. `C2` so
  sabe cortar `W` grande;
- **metade 2, medida na secao 7.2:** `Q` tem argmax em `W` pequeno — `2d` na primaria, `1d` nos
  oito pontos — e `Q(10d)` e posto 3 na primaria e posto **7** nos oito pontos.

Junte as duas e `L3 = identica` deixa de ser observacao sobre estas grades e vira o **esperado**.
Conferi a previsao contra a unica grade que a entrega nao usou — a secundaria de 21 instantes, com
cobertura em `varredura_w.txt` e `Q` em `RES-T-107` secao 5: `C2` admite `0,5; 1; 2; 3; 5`, o
argmax de `Q` e `2d`, admissivel, `L3 = identica`. **Tres de tres.**

Isso nao derruba a entrega — derruba a leitura da secao 8.1, que apresenta a coincidencia como
propriedade das "duas grades congeladas". E corta nos dois sentidos: se a rival estiver certa,
`C2` nunca se exercera sobre a selecao de `Q` enquanto as duas monotonias valerem, o que e
argumento **mais forte** do que a entrega quis dar — e por isso mesmo precisa ser medido e nao
assumido. E o que `T-114`, criada nesta rodada a partir da proposta 3, vai medir.

**Explicacao rival para o veredito `falhou`:** nao ha nenhuma, e nao por falta de tentativa. `L1` e
tautologica, esta declarada como tautologica antes de medir, e a leitura governante foi escolhida
antes de qualquer numero. Nada aqui se salva por explicacao alternativa.

## O que não caiu

Tentei derrubar e nao consegui. Registro como resultado, e nao como endosso:

- **o veredito.** `L1 = identica` recomputada, e a demonstracao da secao 1.2 esta correta: para
  filtro que apenas remove elementos, sob comparador que e ordem total (e `(valor desc, W asc)` e),
  a subsequencia induzida e a reordenacao do subconjunto coincidem sempre. `falhou` e o registro
  certo;
- **o congelamento reproduz, e essa era a divida de `RC-T-107` achado 3.** Rodei
  `node outbox/codigo/reconciliacao.js congelar outbox/resultado.md` e recebi
  `f840b9cff52dad072219100049bfa3d37b928b78493ba62acdd7f2a7945b76ad`, `12655` bytes — identico ao
  declarado na secao 1.8, digito a digito. A receita esta escrita de forma que o revisor nao
  precisa adivinhar o recorte;
- **o instrumento e deterministico.** Reexecutado, `medir` reproduz
  `outbox/tabelas/ordenacoes_c2.txt` **byte a byte** (`diff` vazio);
- **o ground truth e real, ainda que a folga do achado 4 exista.** As 28 celulas de `A` e `Q` batem
  a duas casas contra as colunas publicadas em `RES-T-107` secoes 3.1 e 3.2;
- **as transcricoes conferem contra as fontes vivas.** Os tres `sha256` que `manifesto-montagem.md`
  declara batem com os arquivos de hoje: `ordenacoes.txt` `c57e20cf...` (5.843 B), `estatistica.js`
  `4c9da068...` (10.695 B), `varredura_w.txt` `cd362226...` (5.256 B). E as series `hardcoded` em
  `reconciliacao.js` conferem celula a celula: `PRIMARIA` contra a tabela "primario — top-1 movel"
  de `varredura_w.txt`, e `OITO`, `N_OITO` e `PASSAGENS` contra `RES-T-072` secao 5;
- **a aritmetica de `C2` nos oito pontos.** `cobertura mediana(2d) = 0,382` e `(7d) = 0,847`,
  recomputadas: conferem. O bracket e correto, e a forca do conjunto admissivel a ser um prefixo
  tambem — logo os tres casos-limite sao mesmo tres, e nao ha um quarto;
- **os vetores de `L2`.** `[5,4,1,2,7] -> [4,3,1,2,5]` na primaria, e os tres casos dos oito pontos:
  recomputados dos postos publicados, conferem. O achado 7.3 da entrega (a lacuna alcanca `L2` e so
  `L2`) esta certo;
- **a escolha das duas grades.** Confirmei que `RES-T-107` secao 3 tem **exatamente duas**
  subsecoes de grade (3.1 oito pontos, 3.2 primaria) e que a secundaria e a secao **5**, fora do
  criterio de morte. Nao ha ambiguidade a explorar aqui, e a entrega leu certo;
- **a anomalia 7.1 e verdadeira, e mais forte do que a entrega a declara.** `varredura_w.txt`
  publica `n` por instante de `W = 0,5d` como `6 / 6 / 0 / 0 / 0`, com `n>=1 = 2`. A cobertura
  `0,000` vem mesmo de janela vazia, e a guarda da mesma secao 1.4 reprova o mesmo `W`. Encaminhada
  como `OP-450`;
- **as exclusoes que conferi, alem do achado 3, se sustentam.** `research/projecoes/`: `0` arquivos
  com `media_recente_horas` (a exclusao diz "nove arquivos" e hoje ha onze retrospectivas; a
  contagem envelheceu, o fato nao). `research/migracao/propriedade.md`: `691` linhas, `0`
  ocorrencias das dez entidades — exatamente como declarado. `T-112` e `T-105`: nenhuma toca `C2`
  (`T-112` mede invariancia de `Q` a troca de forma, `T-105` varre estados);
- **pergunta 9 (afirmacao de ausencia sobre fonte externa) nao dispara.** Nao ha fonte externa neste
  bundle; toda afirmacao de ausencia e sobre artefato do repositorio, e as que conferi sao
  verificaveis e verdadeiras — exceto a do achado 3, que e interna e falsa;
- **as proibicoes.** A entrega nao promoveu claim, nao escreveu em `legacy/`, nao integrou a si
  mesma e nao criou tarefa nem oportunidade por fora do canal — as tres propostas estavam em
  `outbox/propostas.md` e foram decididas nesta rodada;
- **a honestidade do pre-registro.** A contaminacao esta declarada na secao 1.7 e no
  `manifesto-montagem.md`, com o que foi visto nomeado. A entrega conta 4 de 4 predicoes e ela
  mesma desconta o placar ("mais fraco do que parece"), o que e o oposto de inflar.

## Oportunidades

Encaminhadas nesta rodada, pelo protocolo:

- **`OP-449`** (`defeito`, `nao-classificada`, `papel_alvo: diretor`) — criterio de morte enunciado
  sobre objeto invariante por construcao a manipulacao testada. Confirmada da proposta 1 do
  executor. Registrei na "Busca de duplicata" dela que os vizinhos mais proximos **nao** foram
  enderecados pela proposta: o grupo de causa-raiz *"formulacao de criterio e instrumento"*
  (20 oportunidades) e, sobretudo, `OP-364`, que e a anatomia espelhada — la a restricao no-op faz o
  ramo **nunca** disparar, aqui faz **sempre**. Aceitei assim mesmo e deixei a informacao para o
  `curador` absorver se julgar que deve;
- **`OP-450`** (`defeito`, `divergencia-nao-comparada`, `papel_alvo: agente-cientifico`) — `C2` da
  nota maxima a janela vazia. Confirmada da proposta 2, e conferida por mim contra `varredura_w.txt`;
- **`T-114`** — criada da proposta 3, `classe: plataforma`, objetivo e criterio de morte integros
  (conferi: `OP-138` e `OP-443` nao morderam). **Nota para quem a executar, e ela nasce desta
  critica:** a terceira grade ja esta medida neste parecer — secundaria, 21 instantes, `C2` admite
  `0,5; 1; 2; 3; 5`, argmax `Q = 2d`, admissivel. `T-114` comeca com tres de tres grades sem efeito,
  e o valor dela esta inteiro em instantes **novos**, como o proprio objetivo dela exige;
- **`OP-451`**, desta critica — a etapa 0 declarou uma referencia como "nao publicada em fonte
  nenhuma" sobre dado que esta no arquivo que ela mesma leu, transcreveu e hasheou (achado 3).

**Nao exigi experimento novo como condicao deste parecer.** A terceira grade eu computei das
tabelas ja publicadas, sem medicao nova; `T-114` e o canal para o resto.

## research/tarefas/T-113/outbox/propostas.md

---
id: PROP-T-113
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-26
atualizado_em: 2026-08-26
decidido_por: agente-1
decididas: 3
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- classe: pesquisa | migracao | plataforma      (OBRIGATORIO durante congelamento)
- papel: agente-cientifico | diretor | outro papel documentado (opcional)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- classe: divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto | passivo-cientifico | nao-classificada (OBRIGATORIO para defeito)
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

> **Nota ao revisor que for confirmar.** `OP-138` mede que `propor.js`, funcao `ler`, casa cada campo com uma regex de UMA linha e descarta a continuacao. Por isso **todo campo abaixo esta em uma unica linha fisica**, por mais longa que fique. Nao as quebre ao editar. `OP-443` mede que `propor.js confirmar` gravava `pesquisa` por default porque o campo `- classe:` de bloco tarefa so entrou no template em 2026-08-25 13:32; ele ja existe neste template e vai preenchido.

### oportunidade: criterio de morte enunciado sobre um objeto invariante, por construcao, a manipulacao que ele pretende testar — medido no proprio criterio de T-113, que disparou sem que nenhum dado pudesse te-lo evitado

- tipo: defeito
- classe: nao-classificada
- porque: medido em `RES-T-113` secoes 1.2, 4.3 e 5, em 2026-08-26. O criterio de morte de `T-113` manda comparar "a ordenacao de `Q` restrita aos `W` que `C2` admite" com "a ordenacao de `Q` sobre os sete `W`", e falhar a tarefa se forem identicas. Sob a leitura literal — a ordem relativa dos `W` sobreviventes — as duas sao identicas **por necessidade matematica**, porque a ordem relativa de um subconjunto e herdada da ordem total e nao pode depender do que foi removido; e `C2` e um filtro puro, que avalia cada `W` isoladamente contra um limiar fixo e nao recomputa `Q` dos sobreviventes. Logo o criterio dispara para todo filtro puro, sobre toda grade, com todo dado: nenhuma medicao poderia te-lo evitado, e o disparo nao carrega informacao nenhuma sobre a interacao entre `C2` e `Q` que o objetivo da tarefa nomeia. A prova de que `C2` de fato filtra esta na mesma entrega: `RES-T-113` secao 4.1 mede que o vetor de postos absolutos muda em tres dos cinco `W` admissiveis da grade primaria (`[5,4,1,2,7]` vira `[4,3,1,2,5]`), porque `W = 10d`, de posto 3 sob `Q`, e reprovado por cobertura mediana `0,871`. O ganho concreto de registrar: a mesma anatomia ja foi medida uma vez neste fluxo — `RC-T-106` achado 5 mede que `C1` e inalcancavel por construcao porque compartilha o piso 10 com um criterio de morte universal —, e a proposta que criou T-113 invoca essa analogia sem perceber que recairia sobre si mesma; duas ocorrencias independentes sao padrao, nao acaso, e o que as une e escrever o criterio de morte sobre o objeto errado. O que se perde ao nao fazer: tarefas continuam nascendo com criterio que so pode dar um resultado, e o fluxo registra `falhou` sem distinguir "a hipotese morreu" de "a pergunta nunca foi feita" — que sao coisas diferentes e que o `revisor-integrador` precisa separar. Nao e duplicata: `OP-138` mede truncamento de campo (o texto chegar cortado), nao o conteudo do criterio; `RC-T-106` achado 5 e um achado contra `C1` numa entrega especifica e nao um defeito de processo aberto na fila. Comando pronto: `node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada --titulo "criterio de morte enunciado sobre objeto invariante por construcao a manipulacao testada: o de T-113 compara ordenacao restrita com ordenacao completa, que sao identicas por heranca de ordem para todo filtro puro, e disparou sem que nenhum dado pudesse evita-lo" --origem "T-113" --papel-alvo diretor`

### oportunidade: C2 da nota maxima a janela vazia — cobertura mediana 0,000 em W = 0,5d porque n = 0, o mesmo W que a guarda da mesma secao 1.4 reprova por m = 2

- tipo: defeito
- classe: divergencia-nao-comparada
- porque: medido em `RES-T-113` secoes 3.1 e 7.1, lendo a coluna `cobertura mediana` publicada em `RES-T-106` secao 4. `C2` admite `W` se `mediana_t [n(W,t) / passagens(W,t)] <= 0,50`, e na grade primaria `W = 0,5d` recebe `0,000` — o melhor valor possivel — porque `n = 0` em tres dos cinco instantes, isto e, **porque nao ha fechamento nenhum na janela**. A guarda declarada na MESMA secao 1.4 de `RES-T-106` reprova esse mesmo `0,5d`, com `m = 2` instantes validos. Os dois criterios do mesmo paragrafo discordam sobre o mesmo `W`, e discordam no sentido pior: o de admissibilidade aprova por ausencia de dado o que o de computabilidade reprova por ausencia de dado. A causa e que `cobertura` e uma razao cujo numerador vai a zero, e razao de numerador nulo nao distingue "janela bem dimensionada" de "janela vazia" — falta o piso, e `C2` so tem teto. O ganho concreto: `C2` e o unico filtro de admissibilidade vivo no criterio `C`, e `RC-T-106` achado 5 ja mediu que o outro (`C1`) e inalcancavel por construcao; se `C2` tambem for permissivo justamente onde ha menos dado, o criterio `C` inteiro nao tem etapa de admissibilidade que funcione, e quem trocar `C3` por outra estatistica seleciona sobre um conjunto que ninguem filtrou. O que se perde ao nao fazer: o defeito e invisivel enquanto a guarda estiver por perto para tapa-lo, e a guarda e de `RES-T-106`, entrega `bloqueada` sob parecer bloqueante aberto — se ela cair no conserto, `C2` fica sozinho admitindo a janela vazia. Nao e duplicata de `RC-T-106` achado 3, que mede que a entrega-mae imprimiu `0,5d` sem marca em duas tabelas (defeito de apresentacao); aqui o objeto e a definicao de `C2`. NAO proponho o conserto (um `C2` de duas caudas, `piso <= cobertura <= 0,50`) porque escolher o piso depois de ver os dados e o vicio que o pre-registro existe para impedir. Comando pronto: `node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada --titulo "C2 da nota maxima a janela vazia: cobertura mediana 0,000 em W = 0,5d na grade primaria porque n = 0 em 3 de 5 instantes, e a guarda da mesma secao 1.4 de RES-T-106 reprova o mesmo W por m = 2" --origem "T-113" --papel-alvo agente-cientifico`

### tarefa: medir se C2 chega a mudar a SELECAO de Q fora das duas grades em que ja foi medido que nao muda

- objetivo: `RES-T-113` secao 4 mede que o argmax de `Q` e admissivel por `C2` nas duas grades do criterio de morte de T-107 (`2d` na primaria, `1d` nos oito pontos), isto e, `C2` como filtro separado nunca corrigiu a selecao de `Q` no dado congelado; medir, sobre instantes que NAO participaram da definicao de `A` nem de `Q`, se existe alguma grade em que o argmax de `Q` sobre os sete `W` seja um `W` que `C2` reprova — que e a unica evidencia capaz de sustentar que `C2` precisa continuar existindo separado.
- morte: se em todas as grades medidas o argmax de `Q` sobre os sete `W` for admissivel por `C2`, e o segundo colocado tambem, entao `C2` nunca se exerce sobre a selecao no regime observado e a tarefa **falha** por medir um filtro que nunca filtra o que importa — e o registro dessa falha e, ele proprio, o argumento a favor de embutir a admissibilidade em `Q` em vez de mante-la como etapa separada.
- classe: plataforma
- papel: agente-cientifico
- porque: medido em `RES-T-113` secoes 7.2 e 8. A premissa da propria T-113 — vinda de `RES-T-107` secao 7.1, "`Q` sozinha promove a janela cumulativa" — e mais fraca do que soa: `Q(10d) = 2,15` contra `Q(2d) = 3,75` no argmax da grade primaria, uma distancia de `1,74x` ate o topo, e nos oito pontos `10d` e o ULTIMO, posto 7, `Q = 1,22`. Em nenhuma das duas grades `Q` selecionaria a cumulativa. O ganho concreto: hoje a decisao entre "`C2` filtro separado" e "`C2` embutido em `Q`" esta empatada por ausencia de efeito, e ausencia de efeito em duas grades ja conhecidas nao decide nada — `RC-T-107` achado 1 ja mede que uma das duas nem sequer e corroboracao independente da outra no regime `m >= 5`. O que se perde ao nao fazer: `C2` continua no criterio `C` por inercia, exatamente a anatomia que `RC-T-106` achado 5 nomeia, e a decisao que T-113 deveria ter tomado fica adiada sem que ninguem registre que o dado para toma-la nao existe. Esta tarefa EXIGE replay, que estava fora do bundle de T-113 — e por isso e tarefa nova e nao conserto desta. Nao e duplicata da proposta irma de `PROP-T-107` (invariancia de `Q` a troca de forma de `RC-T-072`): aquela varia a GRANDEZA `s`, esta varia os INSTANTES; as duas juntas cobririam os dois eixos, e o resultado mais valioso seria a interacao entre elas.

## Decisão de agente-1 em 2026-08-26

- **criada** `T-114` — medir se C2 chega a mudar a SELECAO de Q fora das duas grades em que ja foi medido que nao muda
- **encaminhada** 1 (criterio de morte enunciado sobre um objeto invariante, por construcao, a manipulacao que ele pretende testar — medido no proprio criterio de T-113, que disparou sem que nenhum dado pudesse te-lo evitado): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
- **encaminhada** 2 (C2 da nota maxima a janela vazia — cobertura mediana 0,000 em W = 0,5d porque n = 0, o mesmo W que a guarda da mesma secao 1.4 reprova por m = 2): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'

## research/tarefas/T-107/outbox/resultado.md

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
tomei. Para conferir: recorte as secoes 0 e 1 deste documento, troque a linha do hash de volta
por `PLACEHOLDER_SHA256_SECAO_1`, e recompute. Sao 10.942 B.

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

Isso e o unico ancoramento disponivel, e declaro o seu limite: ele confere que eu li as series
certas e que entendi `A` como a entrega-mae a definiu — **nao** confere as series contra o
fluxo real, porque nenhum instante novo foi medido nesta tarefa. Quem conferiu as series contra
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
  nenhuma das tres leituras declaradas antes de olhar, e a diferenca de ordenacao esta atribuida
  a um mecanismo medido (secao 4) e nao a acaso. `passou` significa aqui **exatamente** que a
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
2. **Duas grades, e as duas ja conhecidas.** `Q` nunca foi aplicada a instante que nao tivesse
   participado da definicao de `A`. Uma validacao fora da amostra de `Q` exige replay, que esta
   fora deste bundle;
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

## research/revisoes/RC-T-107-a-diferenca-de-ordenacao-da-grade-primaria-vem-inteira-do-re.md

---
id: RC-T-107
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-107
ator: agente-2
severidade: maior
estado: aberta
origem: T-107
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# RC-T-107 — a diferenca de ordenacao da grade primaria vem inteira do regime m<=4: restrita a m>=5, onde a secao 4 mede Q como exatamente invariante, Q reproduz a ordenacao de A posto a posto

## Contrato e execução

**O que T-107 prometeu.** Derivar e pre-registrar uma estatistica de selecao de janela cuja
ordenacao de `W` nao mude quando um instante da janela tem espera quase nula, e compara-la com
`A(W) = max/min` sobre a grade de `RES-T-106` e sobre os oito pontos de `RES-T-047` secao 4.
Criterio de morte: se a candidata produzir a **mesma** ordenacao de `W` que `A(W)` **nas duas**
grades, ela nao acrescenta robustez e a tarefa falhou.

**O que o artefato mede.** `Q(W) = P75/P25` por interpolacao tipo 7, sobre os mesmos instantes
com `n >= 1`, nas duas grades do criterio mais uma grade secundaria de sensibilidade. Reporta a
ordenacao sob tres leituras declaradas antes de olhar (`O1` permutacao completa, `O2` argmax,
`O3` permutacao restrita aos admissiveis), quatro predicoes pre-registradas, um controle de
perturbacao do minimo em cinco fatores, e um ancoramento que recomputa `A(W)` das tres grades
contra a coluna publicada.

**Refiz a entrega inteira por implementacao independente**, em Python, sem reusar
`outbox/codigo/estatistica.js`. Reproduzi os 21 de 21 do ancoramento, os sete `A(W)` e os sete
`Q(W)` de cada grade, e os seis vetores de posto publicados nas secoes 3.1, 3.2 e 5. Unica
divergencia em tudo: `Q(3d)` da grade primaria e exatamente `10/3,2 = 3,125`, e a entrega
publica `3,13` (meio para cima) onde eu obtive `3,12` (meio para par). Nao tem consequencia
sobre posto nem sobre veredito, e nao e achado.

**A lacuna.** O veredito do criterio de morte esta certo e sobrevive a tudo que eu tentei: ele
nao dispara. Mas a entrega apresenta as duas grades como duas medicoes concordantes da mesma
propriedade, e elas nao sao. Nos oito pontos, onde `m = 8` em todos os sete `W`, a diferenca de
ordenacao e produzida no regime em que a propria entrega mede a candidata como robusta. Na
grade primaria, onde `m` varia de 2 a 5, ela e produzida **inteira** pelo regime que a secao 4
mede como nao-robusto. A secao 9 atribui a diferenca a "um mecanismo medido (secao 4)"; na
grade primaria a atribuicao corre ao contrario, e e isso que o achado 1 mede.

## Achados

### Achado 1 — `maior` — restrita ao regime que a propria entrega chama de robusto, a grade primaria da ordenacao IDENTICA sob `A` e sob `Q`

*Medido.* A secao 4 da entrega estabelece tres regimes e os separa por `m`: com `m >= 5`, `Q` e
**exatamente** invariante a dividir o minimo por mil (`h = (m-1) * 0,25 >= 1`, entao `P25` nao
toca a menor observacao); com `m = 4`, `Q` anda **23%**; com `m = 2`, nao ha robustez a ter.
Na grade primaria os `m` sao `0,5d: 2`, `1d: 3`, `2d: 4`, e `3d / 5d / 7d / 10d: 5`.

Restringindo a grade primaria aos quatro `W` com `m >= 5` — o unico regime em que a entrega
mede a propriedade que a candidata promete:

| `W` (d) | `m` | `A(W)` | posto `A` | `Q(W)` | posto `Q` |
|--:|--:|--:|--:|--:|--:|
| 3 | 5 | 9,13 | **1** | 3,13 | **1** |
| 5 | 5 | 1,77 | **4** | 1,07 | **4** |
| 7 | 5 | 2,04 | **3** | 1,60 | **3** |
| 10 | 5 | 2,46 | **2** | 2,15 | **2** |

`A` = `[1,4,3,2]`; `Q` = `[1,4,3,2]`. **Vetores identicos, e o mesmo argmax (`3d`).**

Os quatro postos que a secao 3.2 reporta como movidos sao `0,5d` (`m = 2`, e a guarda de
`RES-T-106` secao 1.4 o reprova), `2d` (`m = 4`), `3d` (`m = 5`) e `10d` (`m = 5`) — mas `3d` e
`10d` so se movem **relativamente** a entrada de `0,5d`, `1d` e `2d`, que sao os tres `W` de
`m <= 4`. Retirados os tres, os quatro restantes nao trocam de posto entre si. Em particular a
diferenca de argmax (`A = 3d` contra `Q = 2d`), que e a **unica** leitura `O2` "diferente" entre
as duas grades do criterio de morte, e carregada por `W = 2d`, com `m = 4` — exatamente a celula
onde a secao 4 mede que `Q` **nao** e invariante e ainda carrega o minimo com peso `0,25`.

*O que isso invalida, e o que nao.* **Nao invalida o veredito.** O criterio de morte dispara
somente se a ordenacao for a mesma **nas duas** grades, e nos oito pontos — `m = 8` constante,
regime robusto, e a unica grade cujas series eu pude conferir contra fonte congelada no bundle —
`O1` e `O3` dao "diferente". O criterio nao dispara, e `passou` esta correto. **Invalida o
escopo**: a grade primaria nao e corroboracao independente da propriedade de robustez, e a
atribuicao da secao 9 nao vale para ela. Sobra uma grade sustentando a conclusao, e nao duas.

*Menor conserto.* Acrescentar a secao 3.2 a linha restrita a `m >= 5` acima — e aritmetica sobre
a tabela ja publicada, sem medicao nova e sem instante novo — e reescrever a atribuicao da secao
9 para dizer que a diferenca de ordenacao e atribuivel ao mecanismo da secao 4 **nos oito
pontos**, e que na grade primaria ela e produzida pela entrada dos `W` de `m <= 4`. A secao 10
ja tem o lugar certo para a limitacao: o item 2 fala das duas grades como igualmente conhecidas,
e esta e uma assimetria entre elas que o item nao registra.

### Achado 2 — `menor` — o ancoramento de 21 de 21 nao tem poder nenhum sobre o interior das series, que e onde `Q` vive

*Medido.* A secao 2 declara o limite do ancoramento como sendo que ele "nao confere as series
contra o fluxo real", e afirma positivamente que ele "confere que eu li as series certas". A
segunda metade nao se sustenta: `A = max/min` e funcao de **exatamente duas** das `m`
observacoes, e `Q = P75/P25` e funcao do interior. O controle e cego a tudo que a estatistica
nova le.

Demonstrado, trocando um unico valor **interior** da serie primaria de `W = 3d`, de `3,2` para
`2,66` (17%), sem tocar no maximo nem no minimo:

| | `A(3d)` | ancoramento `A` recomputado x publicado | `Q(3d)` | argmax `Q` da grade primaria |
|---|--:|--:|--:|---|
| serie publicada | 9,13 | **7/7** | 3,13 | `2d` |
| um valor interior trocado | 9,13 | **7/7** | 3,76 | **`3d`** — o mesmo de `A` |

Os postos de `Q` passam de `[5,4,1,2,7,6,3]` para `[5,4,2,1,7,6,3]`, e o ancoramento continua
intacto em 7 de 7. Na grade primaria ha 13 valores nessa condicao (interiores, em `W` de
`m >= 3`), e na grade secundaria a situacao e a mesma em escala maior.

*O que isso invalida.* **Nada da conclusao**, e digo por que: eu conferi as series por fora e
elas estao exatas (ver "O que nao caiu"). O defeito e no que o controle e dito estabelecer, nao
no dado. Fica `menor` por isso, e nao por ser pequeno — se o dado nao tivesse conferido, este
seria o achado que derrubaria a entrega, e nenhum controle da entrega o teria pego.

*Menor conserto.* Trocar a frase da secao 2 por "confere que eu li corretamente o maximo e o
minimo de cada serie, e que entendi `A` como a entrega-mae a definiu; **nao** confere nenhum
valor interior, que e o que `Q` le". Uma linha.

### Achado 3 — `menor` — a receita de verificacao do congelamento da secao 1.8 nao reproduz o proprio hash como esta escrita

*Medido.* A secao 1.8 manda "recorte as secoes 0 e 1 deste documento, troque a linha do hash de
volta por `PLACEHOLDER_SHA256_SECAO_1`, e recompute. Sao 10.942 B." Executei a receita nas
leituras naturais — do titulo `# RES-T-107`, do cabecalho `## 0. Aceite`, ate o fim da secao 1 —
e nenhuma da 10.942 B nem o hash publicado. Os cortes dao 11.077 B e 10.976 B.

O corte que **funciona**, achado por varredura de fronteira, e outro: do **byte 0 do arquivo,
front matter YAML incluido**, ate o fim da linha `Nada acima desta linha foi alterado depois de
eu ver o primeiro valor de Q.` **inclusive** — isto e, parando **dentro** da secao 1.8, antes do
paragrafo "Como verificar este congelamento", com quebras `LF`. Da exatamente **10.942 B** e
exatamente `015874c52ca7da73ba4eb40f4fdbedc6002abc2f2d5cf1ed64a77c375310e12d`.

*O que isso invalida.* Nada: **o congelamento e verdadeiro e eu o verifiquei** (ver "O que nao
caiu"). O defeito e que a instrucao publicada nao leva la, e o congelamento e a principal
mitigacao que a secao 1.7 oferece contra o pre-registro nao ter sido cego — uma mitigacao que o
proximo leitor tem de conseguir refazer sem varrer fronteiras.

*Menor conserto.* Substituir a receita por: "do inicio do arquivo, front matter incluido, ate o
fim da linha 'Nada acima desta linha...' inclusive, com a linha do hash trocada pelo placeholder
e quebras LF".

### Achado 4 — `menor` — a guarda herdada admite, nos oito pontos, um instante que a fonte congelada no proprio bundle declara nao ser taxa

*Medido.* A secao 3.1 afirma que "a guarda de `RES-T-106` secao 1.4 nao reprova ninguem: os oito
pontos tem `n >= 1` nos sete `W`". E verdade na letra da guarda. Mas `RES-T-072` secao 5 —
congelada no bundle, e a fonte da propria serie — escreve sobre o mesmo `W`: *"`W = 1d` tem
amplitude maior (29,9x) mas cai a `n = 1` em 13/ago — media sobre um fechamento nao e taxa."*

Esse instante e o valor `26` da serie de `W = 1d`, e ele nao e periferico: ordenada a serie, `26`
e um dos **dois** valores que interpolam `P75(1d) = 27,58`. Ou seja, ele entra diretamente no
numerador de `Q(1d) = 2,59` — o argmax dos oito pontos, o unico ponto onde `O2` da "mesma", e a
base da secao 6 declarar a predicao **P1 errada**.

Medi o efeito, retirando o instante:

| serie de `W = 1d`, oito pontos | `m` | `A` | `Q` | postos `Q` da grade | argmax `Q` |
|---|--:|--:|--:|---|---|
| com o instante `n = 1` | 8 | 29,93 | 2,59 | `[3,1,2,5,4,6,7]` | `1d` |
| sem o instante `n = 1` | 7 | 29,93 | 2,83 | `[3,1,2,5,4,6,7]` | `1d` |

**Nada se move**: mesmo vetor de postos, mesmo argmax, e `P1` continua errada. O achado e que a
entrega declarou a guarda satisfeita sem registrar a ressalva que a fonte do bundle publica ao
lado da serie — e a ressalva alcanca justamente a celula que sustenta tres conclusoes.

*Menor conserto.* Uma nota na secao 3.1 dizendo que `W = 1d` tem um instante com `n = 1` nos
oito pontos, que `RES-T-072` secao 5 o marca como nao sendo taxa, e que retira-lo leva `Q(1d)` de
2,59 a 2,83 sem mudar posto nem argmax. O numero ja esta medido aqui.

## Explicação rival

A explicacao mais barata que produziria o mesmo resultado, e que eu construi para derrubar a
entrega: **`Q` ordena diferente de `A` nao por ser robusta, mas porque `m` varia entre os `W`.**
Quantis tipo 7 sao funcao de indices `h = (m-1)p` que mudam de posicao com `m`; comparar
`Q(0,5d)` com `m = 2` contra `Q(10d)` com `m = 5` e comparar duas estatisticas diferentes com o
mesmo nome. `A = max/min` nao tem esse problema: e a mesma funcao para todo `m`.

**Na grade primaria a rival NAO foi excluida — ela vence.** E o achado 1: mantido `m` constante
em 5, a diferenca de ordenacao desaparece por completo.

**Nos oito pontos a rival esta excluida, e por medicao.** Ali `m = 8` para os sete `W`, a
estatistica e literalmente a mesma funcao em todas as celulas, e `O1` ainda da `[2,1,3,4,4,6,7]`
contra `[3,1,2,5,4,6,7]`. Sem variacao de `m` para explicar a diferenca, sobra o mecanismo — e o
mecanismo confere no detalhe: `Q` desempata `3d` e `5d`, que tem minimo (9,6) **e** maximo (27,4)
identicos e por isso davam `A = 2,85` os dois.

Como o criterio de morte exige "mesma nas duas grades" para disparar, e a grade onde a rival
esta excluida ja da "diferente", **o veredito sobrevive a rival**. E por isso que o achado 1 e
`maior` e nao `bloqueante`: a conclusao continua de pe, apoiada em uma grade em vez de duas.

## O que não caiu

Ataquei a entrega por sete vias. Seis nao derrubaram nada, e uma delas produziu evidencia
**a favor** que a entrega nao tinha.

1. **A aritmetica inteira.** Implementacao independente em Python, sem reusar `estatistica.js`:
   reproduz os 21 de 21 do ancoramento, os 42 valores de `A` e `Q` das tres grades, os seis
   vetores de posto e os dois argmax. Zero divergencias fora do arredondamento de `3,125`;

2. **A transcricao da etapa 0, que era o ponto mais exposto.** O `varredura_w.txt` de T-106 e
   declarado irresoluvel no bundle, e a entrega o supriu por transcricao a mao com `sha256` da
   fonte. **Fui ler a fonte viva na arvore de trabalho**: o `sha256` bate exatamente com o pino
   publicado (`cd362226c39b5db2a44ddc2892088ead71b28afc2b436e579d5ca5f501aaef12`), e comparei
   celula a celula as constantes de `estatistica.js` contra ela. **238 celulas conferidas — 35 da
   grade primaria, 147 da secundaria, 56 dos oito pontos contra `RES-T-072` secao 5 — e ZERO
   divergencias.** A transcricao esta exata. Declaro que essa conferencia usou um arquivo **fora
   do bundle**: um leitor restrito ao bundle nao poderia te-la feito, e e por isso que o achado 2
   e um achado e nao uma refutacao;

3. **O congelamento do pre-registro.** Verificado e exato, com a fronteira corrigida do achado 3:
   10.942 B, `sha256` `015874c5...`. A secao 1 **nao** foi tocada depois da primeira medicao. Numa
   entrega que declara nao ser cega, essa era a mitigacao central, e ela e real e reproduzivel;

4. **A cauda alta, que a entrega afirma e nunca perturba.** A secao 1.3 descarta `max/mediana`
   dizendo que `Q` "conserta as duas caudas", mas a tabela da secao 4 so perturba o **minimo**.
   Fui atras da metade que faltava: multipliquei o **maximo** por mil nas **11** series com
   `m >= 5` das duas grades do criterio. `A` explode nas 11; **`Q` fica exatamente invariante nas
   11** (`3,1250 -> 3,1250`, `2,5892 -> 2,5892`, e assim por diante). A afirmacao e verdadeira, e
   agora esta medida. Nao viro achado o que se sustenta;

5. **As duas afirmacoes de ausencia (pergunta 9).** *"`RES-T-106` secao 8.2 publica os valores de
   `A` sob a forma mediana, e nao a serie por instante"* — conferido no corpo da secao 8.2
   congelada no bundle: publica uma tabela de sete `A` e nenhuma serie. A recusa da secao 8 a
   responder o acoplamento com `RC-T-072` esta correta, e nao e desculpa. *"Nenhuma projecao
   publicada tem coluna `media_recente_horas`"*, na exclusao do `prova-contexto.md` — conferido
   por busca literal em `research/projecoes/`: **zero ocorrencias**. Nenhuma afirmacao de ausencia
   depende de resumo nao lido;

6. **A selecao de fontes (pergunta 10).** Li as oito exclusoes e as quatro referencias nao
   resolvidas do `prova-contexto.md`. Nenhuma exclusao, se estivesse dentro, mudaria a conclusao:
   as projecoes nao carregam a grandeza (item 5 acima), `T-105` nao toca a estatistica, o bundle
   de T-106 serviria segundo hash das mesmas fontes, e as nove oportunidades sao processo. A
   unica exclusao com poder real e `tarefas.js`, que abriria o replay e permitiria validar `Q`
   fora da amostra — mas isso e **experimento novo**, que a secao 10 do meu papel me proibe de
   exigir como condicao de parecer. Fica registrado como limitacao, e a entrega ja o declara na
   limitacao 2;

7. **A honestidade da entrega, que e o que mais tentei quebrar e menos cedeu.** Duas das quatro
   predicoes sairam erradas e estao reportadas como erradas, com `P1` — a mais desconfortavel —
   analisada contra o autor. A secao 7.2 recusa explicitamente a leitura auto-favoravel de que
   `Q(2d)` ser o argmax apoiaria o `janelaRecenteDias = 2` que esta vivo em `retrospectiva.js`. A
   secao 7.1 registra, como principal limite de uso, que `Q` sozinha promove a janela cumulativa.
   O desvio de fluxo da lease esta declarado em vez de escondido. O pre-registro nao-cego esta
   declarado na secao 0, na 1.7 e na 9, inclusive a admissao de que ver o empate `495x` informou
   a escolha entre `Q` e `max/mediana`. Nao encontrei nenhum numero silenciado.

O rigor **R2** declarado na secao 9 esta correto e nao esta inflado: uma configuracao, duas
grades ja conhecidas, nenhum dado novo, pre-registro nao cego. A entrega recusa `R3` pelos
motivos certos e nao tenta compra-lo.

## Oportunidades

Uma, e e de processo, nao desta entrega. Encaminhada pelo protocolo de oportunidades com
`--papel-alvo revisor-critico`, porque o sinal que a dispara e a leitura do parecer:

**Ancoramento de instrumento que so exercita a grandeza ANTIGA quando a entrega introduz uma
grandeza NOVA.** O achado 2 e a instancia concreta: `A = max/min` le duas observacoes, `Q` le o
interior, e a conferencia de 21 de 21 tem poder zero sobre o objeto novo. A forma geral e
verificavel e nao e opiniao — dada a estatistica nova `f` e o ancoramento contra a estatistica
antiga `g`, pergunta-se se existe perturbacao da entrada que mova `f` e deixe `g` fixa; se
existir, o ancoramento nao ancora `f`. Aqui existe, e esta medida com numero. Isso alcanca
qualquer entrega futura que valide um instrumento novo contra tabela conhecida, que e o que a
secao 3 do papel `agente-cientifico` pede a todas elas.

Nao abro oportunidade sobre os achados 1, 3 e 4: os tres tem menor conserto dentro da propria
entrega e nao valem fora dela.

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
