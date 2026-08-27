---
id: bundle:463ff695-2af4-4591-b0fc-de1f0778f1b9:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:463ff695-2af4-4591-b0fc-de1f0778f1b9
---

# Instrucoes

Proposta pelo executor de T-116 (proposta 1 de `outbox/propostas.md`), confirmada por
`agente-2`, e nomeada por `RC-T-116` achado 2 como *"o que decide entre as duas leituras"*.
Montagem (etapa 0 do papel `agente-cientifico`) por `agente-2` em 2026-08-27.

ESTA TAREFA E UM REPLAY, E O REPLAY E TODO O SEU CUSTO. `RES-T-116` mediu `C1` contra a
selecao nas 25 grades pre-registradas maximizando `A`, e achou 14 grades positivas. `RES-T-116`
secao 7.1 mede, contra o proprio resultado, que em 11 dessas 14 o `A` do argmax e
`max_t s / 0,1`, onde `0,1 h` e o piso de resolucao de `horas()`. O que muda em relacao a T-116
sao **duas coisas e so duas**: **a estatistica maximizada** (`Q = P75/P25` no lugar de `A`) e a
**pergunta derivada** (a intersecao entre os dois conjuntos de grades positivas). O filtro
(`C1`), o piso (`10`), as 25 grades, os instantes, a cadeia e o instrumento sao os MESMOS e
ficam fixos.

### 1. CONTEXTO

Use somente o bundle. Nao pesquise o repositorio, nao abra caminho externo, nao use rede.
**Nao leia a cadeia de eventos viva**: ela esta congelada em
`bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv`, `sha256`
`af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`, 1.296 linhas, 57.505 B,
114 tarefas, e ela e a UNICA entrada autorizada do replay. Se faltar fonte, devolva com
ponto-alvo (papel, secao 9) — a falta e falha desta montagem, nao sua.

### 2. EDICAO AUTORIZADA

NENHUMA fora da `outbox/`. Esta tarefa **mede**. Ela nao troca constante, nao edita
`research/ferramentas/retrospectiva.js`, nao toca `research/governanca/`, nao altera
oportunidade nem parecer preexistente, e **nao corrige `RES-T-116`**: se o resultado desta
medicao alcancar a secao 9 de `RES-T-116`, o caminho e parecer ou oportunidade, nunca edicao.
Trocar `A` por `Q` dentro do criterio `C3`, remover `C1`, ou mexer no piso `10` e
**implementacao**, de outra tarefa e de outro papel. O piso `10` fica como esta: varre-lo e
`T-119`, ja criada.

### 3. EXECUCAO

- **`medir-c1-selecao.js` de T-116 nao roda de dentro de `bundle/arquivos/`**, e isso e do
  caminho e nao do codigo: a linha 20 dele e
  `const BUNDLE = path.resolve(__dirname, "..", "..", "bundle")`, que so resolve se o arquivo
  estiver em `<pasta da tarefa>/outbox/codigo/`. Copie-o para
  `research/tarefas/T-118/outbox/codigo/` e ele resolve para `research/tarefas/T-118/bundle/`,
  que e o seu. Ele **nao escreve arquivo nenhum — so `stdout`** (cabecalho, linhas 5 a 7), e
  confere o `sha256` da cadeia antes de qualquer conta;
- **o que ele ja faz e voce nao precisa reescrever:** `medirGrade` (linha 224) **ja computa
  `Q` por `W`** via `calcularQ`, e o resultado ja entra em `porW` pelo espalhamento `...q`. O
  ground truth dele (`GT`, linha 292) **ja confere `Q`** contra `RES-T-107` secao 3.2. O que
  falta e so **ordenar e imprimir por `Q`** no lugar de `A`: `ordenarPor(porW, "Q")` no lugar
  de `ordenarPor(porW, "A")`, e a coluna `Q` na tabela por grade, que hoje imprime `A cheia` e
  `A arred.` (linha 383). Mantenha `A` impressa ao lado — a comparacao grade a grade entre os
  dois argmax e metade do objeto desta tarefa;
- **`C1` continua sobre o `n` REAL e o piso continua `10`.** `PISO_C1 = 10` (linha 23) nao se
  toca. `C1` admite `W` sse `mediana_t n(W,t) >= 10`, com a mediana sobre **todos** os
  instantes da grade, inclusive os de `n = 0`;
- **nao rode `research/ferramentas/retrospectiva.js`** — ele nao esta neste bundle (ver
  Exclusoes) e grava projecao no fim de `main()`.

### 4. SAIDA

`outbox/resultado.md` (obrigatoria); `outbox/propostas.md`, `outbox/codigo/*.js` e
`outbox/tabelas/*.txt`, `*.csv`, `*.json` (opcionais e autorizadas). O caminho valido da
entrega e `research/tarefas/T-118/outbox/`, e NAO `bundle/outbox/`, que contem apenas o
`MANIFESTO.md` da allowlist — `OP-179` mede que as duas ferramentas do fluxo ensinam caminhos
diferentes, e o executor de T-072 caiu nisso.

### 5. A CONTAMINACAO DO PRE-REGISTRO E ESTRUTURAL, E EU A DECLARO AQUI

**As duas metades da resposta ja estao publicadas, em duas tabelas deste bundle, e cruza-las da
o resultado sem replay nenhum.** Nao posso excluir nenhuma das duas: uma define o objeto e a
outra e o ground truth obrigatorio. Entao declaro o custo em vez de esconde-lo.

- **`RES-T-114` secao 3 publica o argmax de `Q` e o segundo colocado nas 25 grades** — a
  coluna `argmax` daquela tabela e exatamente o lado esquerdo do que voce vai medir. Ela entra
  porque `Q` e a estatistica desta tarefa e porque o ground truth de 82 celulas depende dela;
- **`RES-T-116` secao 3 publica o conjunto admissivel por `C1` nas 25 grades** — a coluna
  `admissiveis` e exatamente o lado direito. Ela entra porque as 14 grades positivas sao o
  objeto declarado do `objetivo`.

**Consequencias, e voce tem de carregar as tres:**

1. **o seu pre-registro nao e cego, e a entrega tem de dizer isso** — na forma da secao 1.9 de
   `RES-T-116`, que declarou contaminacao equivalente. Escreva a hipotese e a predicao mesmo
   assim: uma predicao registrada depois de ver a fonte vale menos, e vale zero se nao for
   registrada;
2. **o cruzamento das duas tabelas e CROSS-CHECK, nunca a medicao.** A medicao e o replay a
   partir da cadeia congelada, com o ground truth no output (papel, secao 3). Se o replay
   divergir do cruzamento, isso e **anomalia** (papel, secao 7) e vem ANTES de qualquer
   resultado — nao e liberdade para escolher a tabela que fecha;
3. **nada disto e achado seu.** Que o argmax de `Q` esta publicado nas 25 grades e fato de
   `RES-T-114`; que `C1` admite tal conjunto e fato de `RES-T-116`. O que e novo e **o
   cruzamento medido, a contagem, e a intersecao** — e so isso.

### 6. O CRITERIO DE MORTE TEM DUAS LEITURAS, E EU PRE-REGISTRO A CONSERVADORA

O criterio de morte, integral de `tarefa.md`, e:

> *se as 14 grades positivas se reproduzirem sob `Q` com intersecao de 12 ou mais, entao a
> interacao entre C1 e a selecao NAO e artefato do minimo de A, a anomalia 7.1 de T-116 nao
> muda o veredito, e a tarefa **falha** por medir um efeito que a estatistica nao decide — e o
> registro da falha e o que fecha a duvida que RES-T-116 secao 7.1 deixou aberta.*

Chame `POS_A` = as 14 grades em que o argmax de `A` e inadmissivel por `C1` (`RES-T-116` secao
3.1: `G3`, `S6`, `S7`, `S8`, `S9`, `S10`, `S11`, `S12`, `S13`, `S14`, `S15`, `S16`, `S17`,
`S22`), e `POS_Q` = as grades em que o argmax de `Q` e inadmissivel por `C1` — que e o que
voce mede. A clausula *"se reproduzirem ... com intersecao de 12 ou mais"* admite duas leituras:

- **(i)** a intersecao de `POS_A` com `POS_Q` tem 12 ou mais grades, e so isso;
- **(ii)** a intersecao tem 12 ou mais **e** `POS_Q` reproduz `POS_A` tambem em tamanho.

**GOVERNA a leitura (i)**, e a razao e a regra do papel secao 0.2 — em divergencia entre
fontes prevalece a leitura que **nao promove**. A leitura (i) e implicada pela (ii), logo
dispara pelo menos tao facilmente; e disparar e o resultado que **nega** a hipotese do
executor. Escolher (ii) seria escolher a leitura que protege o proprio resultado.

**Publique os quatro numeros, sempre, dispare ou nao:** o tamanho de `POS_Q`; o tamanho da
intersecao; as grades de `POS_A` que **nao** estao em `POS_Q` (as que nao sobrevivem, que e a
pergunta literal do `objetivo`); e as grades de `POS_Q` que **nao** estao em `POS_A` (as que
`Q` acha e `A` nao achava — o `objetivo` nao as pede, elas existem ou nao independentemente
disso, e omiti-las seria silenciar).

**Isto nao altera o `criterio_de_morte`**, que fica valendo integral e literal. A leitura so
resolve a ambiguidade da clausula, e resolve na direcao que nao me protege.

### 7. PRE-REGISTRO OBRIGATORIO, E ELE E DE VOCE

O bundle fixa as GRADES, o FILTRO, os CONTROLES e o GROUND TRUTH. O que ainda e seu, e que tem
de estar escrito e congelado por `sha256` ANTES do primeiro numero derivado da cadeia:

- a hipotese na forma do papel secao 2, a predicao, o criterio de sucesso e o rigor pretendido
  — mais a declaracao de contaminacao da secao 5 acima;
- **a definicao operacional de "o argmax de `Q` e admissivel por `C1`" e de "o segundo colocado
  tambem"**, com a regra de desempate. Use a ja publicada e nao invente outra: **empate resolve
  pelo `W` MENOR** (`C3`, `RES-T-106` secao 1.4: *"Empate: `W` menor"*), que e o que
  `ordenarPor` ja implementa;
- **a decisao sobre o ARREDONDAMENTO de `Q`, declarada antes de olhar.** `calcularQ` (linha
  137) devolve `Q` em precisao **cheia**; o ground truth e `medicao.txt` de T-114 publicam `Q`
  a **duas** casas (`1,71 / 1,74 / 3,75 / 3,13 / 1,07 / 1,60 / 2,15` na grade primaria). Isto
  e uma assimetria com `A`, que `medirGrade` ja arredondava a uma casa dentro do instrumento:
  para `Q` o arredondamento e so de impressao. Declare qual das duas formas GOVERNA o argmax e
  reporte a outra ao lado; nao escolha depois de ver a divergencia. `RES-T-116` secao 7.4 mede
  que para `A` as duas nunca divergiram em 25 grades — isso e sobre `A` e **nao transfere**;
- **o que voce fara com `Q` infinito.** `calcularQ` devolve `Infinity` quando `p25` e zero, e
  `ordenarPor` filtra por `Number.isFinite`, isto e, **um `W` com `Q` infinito e silenciosamente
  removido da ordenacao e nunca pode ser argmax**. `RES-T-114` secao 7.4 registra que `Q` nunca
  foi infinito nas 25 grades, e `RES-T-116` secao 7.5 registra que `min_t s = 0` nao ocorreu —
  entao a borda provavelmente nao ocorre de novo. **Declare mesmo assim**, e se ela nao
  ocorrer diga que ficou sem uso, em vez de deixar a convencao parecer que trabalhou;
- **os denominadores de `m` divergem entre as duas estatisticas, e voce declara qual usa.**
  `calcularQ` conta `m` sobre os `s` **nao nulos**, e `calcularA` filtra `s > 0`
  (`nValidos`, `descartadas`). Sao dois denominadores diferentes sobre a mesma serie. A guarda
  de `RES-T-106` secao 1.4 (`m < 3`) e definida sobre o `m` de `calcularQ`, que e o que o
  instrumento ja usa em `guarda`. Reporte as DUAS leituras em cada grade — **(a)** `C1` puro,
  que e o que o criterio de morte enuncia e portanto **GOVERNA**; **(b)** `C1` mais a guarda —,
  e se divergirem, a divergencia vai dita e nao escolhida;
- **o que fara se `C1` reprovar TODOS os sete `W` de alguma grade** (nao ha argmax admissivel;
  o criterio de morte nao dispararia por vacuidade) e **o que fara se `C1` admitir os sete** (o
  filtro nao filtra nada). `RES-T-116` secao 3 mede que a primeira borda **nao ocorreu** e que
  a segunda **ocorreu em 5 grades** — `G1`, `S18`, `S19`, `S20`, `S21`. Como `C1` esta fixo,
  essas mesmas 5 devem reaparecer saturadas: **se nao reaparecerem, isso e anomalia e vem
  antes do resultado.**

### 8. AS GRADES — PRE-REGISTRADAS E FECHADAS

"As MESMAS 25 grades pre-registradas", no `objetivo`, significa exatamente as 25 de
`RES-T-114`, e nenhuma outra. **Voce nao acrescenta grade depois de ver numero, e nao remove
nenhuma.** Elas estao definidas EM CODIGO no instrumento congelado (constantes `G1`, `G2`,
`G3`, `S`, `GRADES`) e por extenso em `RES-T-114` secao 2.2 e em `medicao.txt` de T-114 secao
2, que lista os instantes de cada uma:

- **G1** — extensao temporal, 6 instantes de `2026-08-25T06:00:00Z` a `2026-08-26T12:00:00Z`;
- **G2** — fase deslocada, 5 instantes, `15:00Z` de 20 a 24/ago;
- **G3** — varredura densa, 26 instantes, `03/09/15/21:00Z` de `2026-08-20T03:00Z` a
  `2026-08-26T09:00Z`. **G2 esta contido em G3**;
- **S1..S22** — familia deslizante, `S_k` = os instantes de indice `k` a `k+4` de G3. **As 22
  janelas se sobrepoem e NAO sao independentes** — 4 dos 5 instantes sao comuns a janelas
  vizinhas. Reporte-as como uma FAMILIA, com o numero de janelas DISTINTAS e o numero de
  EPISODIOS distintos, e nunca como 22 medicoes independentes (`RC-T-107` achado 1). Isto vale
  igual para `POS_Q` e para a intersecao: **uma intersecao de 12 janelas pode ser um episodio
  so**, e dize-lo e obrigatorio.

O conjunto DEFINIDOR — os instantes que participaram da definicao de `A` ou de `Q`, e por isso
proibidos aqui — esta em codigo na constante `DEFINIDOR` (linha 186) do instrumento congelado,
e `RES-T-114` secao 2.2 registra que a intersecao com as 25 e VAZIA, conferida em codigo, com
**colisoes: NENHUMA**. O seu programa **repete** essa conferencia — a funcao ja esta no
instrumento e a secao 1 do `main()` ja a imprime. `RES-T-047`, que e a fonte por extenso dos
oito pontos da primeira metade do definidor, **nao esta neste bundle** (ver Exclusoes): a
conferencia e verificavel pelo codigo congelado, e nao pela prosa da origem.

Para cada grade: `s = media_recente_horas` sobre o estado que e `vazao.gargalo` NAQUELE
instante (leitura "top-1 movel" de `RES-T-106` secao 1.6, que e a que o codigo publicado le);
`Q(W) = P75/P25` sobre os instantes com `s` nao nulo, com quantil tipo 7 (`RES-T-107` secao
1.3, e `quantil7` no instrumento); `C1` admite `W` sse `mediana_t n(W,t) >= 10`. Marque
`W = 0,5d` em toda tabela em que ele aparecer (`RC-T-106` achado 3 obriga).

### 9. GROUND TRUTH, OBRIGATORIO E NO OUTPUT (papel, secao 3)

Seu programa **comeca** reproduzindo, a partir da cadeia congelada e de mais nada, a grade
primaria ja publicada (`12:00Z` de 20 a 24/ago), e imprime a comparacao celula a celula. Sao
as **82 celulas** que `verificarGroundTruth` ja confere — as 68 de `RES-T-114` secao 2.1 mais
as 14 de `C1` de `RES-T-106` secao 3 — e dentro delas os valores que mais importam aqui:

- **de `RES-T-107` secao 3.2, e este e o ground truth de `Q`:** `Q(W)` =
  **`1,71 / 1,74 / 3,75 / 3,13 / 1,07 / 1,60 / 2,15`** para `W = 0,5 / 1 / 2 / 3 / 5 / 7 / 10`,
  e `m` = `2 / 3 / 4 / 5 / 5 / 5 / 5`;
- **de `RES-T-106` secao 3, e este e o ground truth de `C1`:** `mediana_t n(W,t)` =
  `0 / 6 / 18 / 28 / 44 / 56 / 77` e o veredito `ABAIXO / ABAIXO / ok / ok / ok / ok / ok`. O
  admissivel por `C1` na grade primaria e `{2, 3, 5, 7, 10}`;
- **de `RES-T-106` secao 4:** `A(W)` = `3,2 / 2,7 / 8,2 / 9,1 / 1,8 / 2,0 / 2,5` e a cobertura
  mediana `0,000 / 0,059 / 0,198 / 0,287 / 0,450 / 0,554 / 0,871`.

**Declaro, para que voce nao leia um sucesso como confirmacao independente:** estas celulas ja
foram reproduzidas tres vezes — pelo executor de T-114 (68 de 68), pelo critico de `RC-T-114`
por implementacao independente (68 de 68), e pelo executor de T-116 (82 de 82, secao 2.1).
Reproduzir de novo **nao e resultado**; falhar em reproduzir e que seria, e nesse caso nenhum
numero do seu programa vale (papel, secao 3).

**Cross-check obrigatorio, e este e novo:** a coluna `argmax` de `RES-T-114` secao 3 (o argmax
de `Q` nas 25 grades) e a coluna `admissiveis` de `RES-T-116` secao 3 (o admissivel por `C1`
nas 25 grades). O seu replay tem de bater com as DUAS, grade a grade, e cada divergencia e
anomalia. `medicao.txt` de T-114 secao 2 traz `Q` por `W` por grade e e onde a divergencia se
localiza.

### 10. OS CONTROLES, PRE-REGISTRADOS

- **N0 — controle de estrutura, dedutivo e sem seed.** Em cada uma das 25 grades reporte, no
  eixo `W` ordenado `0,5 < 1 < 2 < 3 < 5 < 7 < 10`: o indice do argmax de `Q`; o indice do
  argmax de `A`; o indice do CORTE de `C1` (o menor `W` admissivel); e se o corte esta a
  esquerda ou a direita de cada um dos dois argmax. **A forma do conjunto admissivel por `C1`
  ja esta medida** — contiguo 25 de 25, sufixo 25 de 25, `mediana_t n` nao-decrescente 25 de 25
  (`RES-T-116` secao 4) — e `C1` nao mudou: ela e ENTRADA aqui, nao resultado, e reproduzi-la
  serve so de conferencia. **Atencao a `RC-T-116` achado 3**, que mede que a linha *"corte a
  esquerda do argmax"* do instrumento conta `11` onde estritamente a esquerda sao `9`, porque
  o teste e `<=` e nao `<`. Se voce reusar essa linha, conserte-a ou reporte as duas contagens
  separadas; herda-la sem dizer seria repetir um defeito ja medido;
- **N1 — modelo nulo por permutacao de rotulo, com PODER medido (papel, secao 4; `OP-118`).**
  Em cada grade, embaralhe os sete valores `s(W,t)` ENTRE os `W`, dentro de cada instante `t`
  separadamente. **Mantenha `n` — e portanto `C1` — REAL, nao permutado.** Recompute `Q` e o
  argmax de `Q`. `theta` = fracao de seeds em que o argmax de `Q` cai num `W` que `C1`
  reprova. **Essa fracao E O PODER do teste**: se sob o nulo o argmax quase nunca cai num `W`
  reprovado, entao "cair" no dado real diz pouco, e a classificacao tem de dizer isso.
  **20 seeds no minimo** (papel, secao 4), reportando media, desvio, min e max sobre as 25
  grades e o `theta` de cada grade; o instrumento congelado usa `SEEDS = 200` (linha 24) e
  reusar esse valor e legitimo. Declare ANTES de rodar qual `theta` voce considera poder
  suficiente; o piso de 20 seeds resolve no maximo o percentil 95, e se o seu limiar exigir
  p99 voce sobe o numero ANTES de rodar, nao depois;
- **`RC-T-116` achado 2 e VINCULANTE contra a leitura de qualquer `delta`, e ele nomeia esta
  tarefa.** Ele mede que o `delta` de `RES-T-116` nao discrimina entre *"`C1` interage com a
  selecao"* e *"a regua de `A` quebra justamente onde `C1` corta"*, porque N1 destroi a
  associacao entre `W` e `s` que a secao 7.1 identifica como artefato de `horas()` — logo um
  `delta` positivo e **predito** pela explicacao rival, nao excluido por ela. Se voce computar
  um `delta` analogo sobre `Q`, o mesmo recuo vale, e a entrega tem de escreve-lo: **o que
  separa as duas leituras nesta tarefa e a mudanca de estatistica, nao o nulo**;
- **`RC-T-114` achado 2** obriga que, se o seu criterio de sucesso tiver a forma *"existe pelo
  menos uma grade em que ..."*, voce publique ao lado do carimbo a probabilidade de
  satisfaze-lo sob N1 — com a ressalva de que as 25 grades nao sao independentes e que por isso
  o numero e indicativo e nao um teste;
- **os controles de dependencia do papel secao 4** (shuffle, jitter `sigma = 0,1`,
  sensibilidade a binning) **nao se aplicam**: nao ha medicao de dependencia aqui — nem
  correlacao, nem informacao mutua, nem `R2`, nem qui-quadrado. Diga isso na entrega em vez de
  omitir.

### 11. O QUE JA E SABIDO, E QUE VOCE NAO PODE APRESENTAR COMO ACHADO NOVO

- **as 14 grades de `POS_A` estao publicadas e nomeadas** em `RES-T-116` secao 3.1, e as 11 com
  `min_t s = 0,1` estao nomeadas em `RES-T-116` secao 7.1 e reconferidas em `RC-T-116` achado 2
  (`G3`, `S8`, `S9`, `S10`, `S11`, `S12`, `S13`, `S14`, `S15`, `S16`, `S17`). As outras tres —
  `S6`, `S7`, `S22` — tem `min_t s` de `1,0`, `1,0` e `8,0`. **Se as tres sem o piso
  sobreviverem e as 11 com o piso nao, isso e o desenho da tarefa funcionando, e nao um achado
  seu**; se o padrao for outro, ai sim e medicao;
- **o argmax de `Q` nas 25 grades e de `RES-T-114` secao 3**, e la ele foi testado contra `C2`,
  achando `S19` e `S20`. `RES-T-116` secao 7.6 mede que `S19` e `S20` sao **duas das cinco
  grades saturadas de `C1`** — `C1` admite os sete `W` nas duas. Segue que essas duas grades,
  positivas sob `C2`, **nao podem** ser positivas sob `C1` para nenhuma estatistica. Isto e
  **deducao a partir do bundle, nao previsao minha**, e a entrega tem de trata-la como
  conferencia: se o seu replay puser `S19` ou `S20` em `POS_Q`, ha bug;
- **`A` esta declaradamente quebrada como regua** — `RES-T-106` secao 7.2 contra o proprio
  autor, `RC-T-106` achado 3, e a decisao de `RC-T-106` sobre a proposta 2, que registra
  `A(1d) = A(2d) = A(3d) = 495x` na grade secundaria com a frase *"tres janelas diferentes com
  amplitude identica ao decimo nao e medida de janela"*. **Foi por isso que T-107 existiu e `Q`
  foi criada.** Voce nao esta descobrindo a fragilidade de `A`: ela e a premissa desta tarefa
  desde a montagem;
- **`Q` tambem tem limite medido, e ele nao te socorre.** `RES-T-115` e o registro canonico e
  pre-registrado da perturbacao de `0,05 h` sobre o argmax de `Q` em `S19` e `S20` (1000 de
  1000 em `RC-T-114` achado 3), e `RC-T-115` (`maior`, ABERTA) julga que o resultado governante
  de `0,05 h` e **deterministico por aritmetica**. Isso limita quanto a robustez de `Q` pode ser
  lida como robustez em geral. `T-117` (`executando`) esta medindo a amplitude em que a
  inadmissibilidade do argmax de `S19` atravessa `0,50`, e o resultado dela **nao existe** para
  voce;
- **`RC-T-106` achado 5** mede que em T-106 `C1` era *"inalcancavel por construcao"*, porque o
  piso de 10 era ao mesmo tempo admissibilidade por `W` e criterio de morte universal. Em T-116
  e em T-118 esse acoplamento nao existe. Isso e o que torna a medicao possivel; **nao e
  resultado**;
- **o regime esta caracterizado e a caracterizacao esta CORRIGIDA.** `RES-T-114` secao 7.5
  chamou `S17` a `S20` de *"uma inundacao da fila"*; `RC-T-114` achado 1 (`maior`, ABERTO) mede
  sobre a mesma cadeia que **nao houve inundacao**: maior lacuna de `64,04 h` (de
  `2026-08-22T00:27:46,386Z` a `2026-08-24T16:30:10,873Z`), `3,03x` a segunda (`21,15 h`);
  `2026-08-23` com ZERO eventos; 5 chegadas em 24/ago e 5 em 25/ago contra 27 em 12/ago. Os 374
  eventos da janela sao backlog **drenando**. O regime e um **transiente de retomada de uma
  parada**. **Use a caracterizacao do parecer, nao a da entrega.** Se algum resultado seu cair
  nos indices 17 a 24 de G3, ele vive nesse transiente e dizer isso e obrigatorio;
- **`RC-T-113` achado 1** mede que filtrar-e-maximizar e maximizar-no-restrito sao a MESMA
  operacao para regra binaria — vale identico para `C1` mais `C3`, com `Q` ou com `A`. O
  parecer nao esta neste bundle (ver Exclusoes) e o que ele obriga esta escrito aqui.

### 12. O NUMERO 14 E ELE PROPRIO INSTAVEL, E O PARECER QUE MEDE ISSO ESTA ABERTO

`RC-T-116` achado 1 (`maior`, **ABERTO**) mede, sobre a mesma cadeia congelada e o mesmo
`medirGrade`, que a contagem de grades positivas sob `A` varia com o piso de `C1`:

| piso | grades positivas | quais |
|--:|--:|---|
| 9 | **9** | S6, S7, S8, S9, S10, S12, S13, S14, S16 |
| **10** | **14** | G3, S6 a S17, S22 |
| 11 | 15 | G1, G3, S6 a S17, S22 |

**5 das 14 tem `mediana_t n` do argmax exatamente `9`** — `G3`, `S11`, `S15`, `S17`, `S22` —,
e uma delas, `S15`, e a grade que `RES-T-116` secao 3.2 nomeia como testemunha do `passou`.

O que isto obriga, e nao e pouco: **o `14` do seu `objetivo` e do seu criterio de morte e um
numero medido no piso `10`, e ele nao e robusto a um degrau.** Voce **nao varre o piso** —
isso e `T-119`, ja criada, e varrer aqui seria alargar o escopo depois de aceitar (papel,
secao 10). Voce fixa o piso em `10`, mede, e **declara na entrega, antes do veredito, que o
conjunto de referencia `POS_A` herda uma fragilidade medida e aberta**. Se o seu resultado
depender de uma das cinco grades de margem `9`, isso vai dito com o nome da grade.

### 13. FONTES MUTAVEIS, DECLARADAS (`OP-336`)

Cada uma esta congelada por `sha256` neste bundle, com `origem_estado` declarado na linha de
`## Arquivos`. **CITE SECAO E VALOR em todo numero que vier delas.**

| fonte | tarefa produtora | estado na montagem | parecer aberto contra ela |
|---|---|---|---|
| `RES-T-116`, instrumento, `PROP-T-116` | T-116 | `em_conformidade` (MUTAVEL) | `RC-T-116`, `maior`, aberta |
| `RES-T-106` | T-106 | `bloqueada` (MUTAVEL) | `RC-T-106`, **bloqueante**, aberta |
| `RES-T-072` | T-072 | `bloqueada` (MUTAVEL) | `RC-T-072`, **bloqueante**, aberta |
| `RES-T-114`, cadeia, `medicao.txt` | T-114 | `concluida` (imutavel) | `RC-T-114`, `maior`, aberta |
| `RES-T-107` | T-107 | `concluida` (imutavel) | `RC-T-107`, `maior`, aberta |
| `RES-T-115` | T-115 | `concluida` (imutavel) | `RC-T-115`, `maior`, aberta |

**T-116 esta `em_conformidade`, que e estado VIVO**: o `sha256` congelado aqui e uma fotografia
de 2026-08-27, e a tarefa produtora ainda pode transicionar. Declaro que congelei
conscientemente uma fotografia mutavel, que e o que a porta de `montar-contexto.js` exige.

**Nao ha parecer bloqueante aberto contra T-118.** Os dois bloqueantes (`RC-T-106`, `RC-T-072`)
sao contra ancestrais. `C1`, o filtro desta tarefa, e definido em `RES-T-106` secao 1.4, isto
e, numa entrega cujo veredito esta sob parecer bloqueante aberto, e o piso `10` vem de
`RES-T-072`, idem: **se `RC-T-106` ou `RC-T-072` derrubarem as suas origens, o filtro que T-118
aplica muda de definicao e este resultado cai junto.** A secao 1 da entrega tem de dizer o que
isso custa, ANTES de qualquer numero, e nao enterrar o custo nas limitacoes.

### 14. PORTAO DE PRECEDENCIA (papel, secao 0.2) — o que a montagem olhou e o que achou

Busca por **constante e termo tecnico exato**, nao por tema, sobre
`fontes-legadas/brain/REGISTRY.md` (285 linhas), `fontes-legadas/brain/.research/STATE.md` (70)
e `fontes-legadas/brain/.research/RETRACTIONS.md` (21), os tres congelados neste bundle.

Termos buscados um a um com `grep -niF`, **todos com ZERO ocorrencias nos tres arquivos**:
`P75/P25`, `P75`, `P25`, `quantil`, `quantile`, `Q(W)`, `A(W)`, `mediana_t`, `n(W,t)`,
`media_recente_horas`, `vazao.gargalo`, `piso de amostra`, `argmax`, `interquartil`, `IQR`.

Termos buscados com `grep -niE`: `janela` 0, `window` 0, `W *=` 0, `selecao|seleção` **2**,
`criterio|critério` **1**, `filtro` 0, `retrospectiv` 0, `fila` 0, `gargalo` 0,
`razao de quantis|razão de quantis` 0, `amplitude` 0.

**As 3 ocorrencias foram lidas uma a uma e nenhuma toca o tema:** `REGISTRY.md` linha 166 e o
claim `C-043` sobre o resto do crivo e a palavra e *"critério prévio"*; `REGISTRY.md` linha 221
e `RETRACTIONS.md` linha 4 sao a retratacao `R-01`, sobre vies de selecao em `floor()` e `p`
impar. Sao objetos de teoria dos numeros. `C1`, `C3`, `A`, `Q` e `W` sao objetos da plataforma
de pesquisa, criados em `research/` a partir de T-072. **Tema nao aparece: registrado que a
montagem olhou.** Ausencia de precedente **nao** prova originalidade (papel, secao 0.2) — e
esta tarefa nao afirma originalidade nenhuma: ela replica um instrumento publicado sobre um
filtro publicado, trocando a estatistica.

**Limite declarado desta varredura:** ela cobre as grafias diretas dos termos, e `OP-074` e
`OP-093` medem que varredura por lista de grafias ja produziu negativo artefatual quando a
lista nao incluia a forma LaTeX do simbolo. Aqui `Q`, `P75/P25`, `A(W)` e `W` aparecem no
corpus de origem em ASCII e em crase, e nao em ambiente matematico — mas registro o limite em
vez de declarar a varredura exaustiva.

No lado `research/`, a montagem conferiu que T-118 **nao e duplicata**: `T-115` (`concluida`)
mede a robustez do argmax de `Q` ao arredondamento de `s`; `T-117` (`executando`) mede a
amplitude de travessia de `0,50` para `S19` — **ambas sobre `Q` e sobre `C2`**; `T-119`
(`criada`) varre o piso de `C1` com `A` FIXA. **Nenhuma mede `C1` contra o argmax de `Q`.** A
variavel que T-118 move — a estatistica, com o filtro fixo — e ortogonal a que T-119 move — o
piso, com a estatistica fixa.

### 15. NUNCA

Escrever em `legacy/`, `obsidian/` ou `fontes-legadas/` (a raiz legada, chamada `obsidian/` ate
2026-08-18); promover claim; integrar a propria entrega; confirmar as proprias propostas; criar
tarefa ou oportunidade direto — voce **PROPOE**, em `outbox/propostas.md` (papel, secao 9.5), e
quem cria e o revisor.

### 16. LEASE

A claim lease nasce com 5 min e a transicao para `executando` a renova por 4 h no mesmo token.
`OP-446` mede que ela expirava no meio de tarefa longa. Renove antes de escrever a entrega se a
execucao passar da janela; a expiracao nao invalida a medicao (que e determinista sobre a
cadeia congelada), mas invalida a transicao.

### SE O CRITERIO DE MORTE DISPARAR

Se a intersecao de `POS_A` com `POS_Q` tiver 12 ou mais grades (leitura (i), governante —
secao 6): entregue em `resultado_entregue`, declare que a medicao disparou, **nao** acrescente
grade, **nao** troque de leitura para escapar, e **nao** tire a conclusao de arquitetura que o
enunciado oferece — o enunciado diz que o registro FECHA A DUVIDA, e decidir sobre `C1` e de
outro papel. Registre a medicao e pare ali; a transicao terminal com `--por-criterio-de-morte`
e do `revisor-critico`.

SENTINELA-T-118-INSTRUCOES-COMPLETAS

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
