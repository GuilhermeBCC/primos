---
id: montagem:T-118:faffa807-9135-4a8e-8c71-d3cd0542fa43
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-27
atualizado_em: 2026-08-27
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-118
papel: agente-cientifico
tarefa_sha256: 66d7e6f25c11ab084ce660690126be3a7208c5a657a6f7225f82d1007dfbe220
tarefa_contrato_sha256: e35a8d043d81c6b3a993cf0887f541dfe1b38851875c3bdc0e0fbef126c3f6f5
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano de contexto — T-118

## Instrucoes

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

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| T-114.outbox.cadeia-congelada | research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv | af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919 | A UNICA ENTRADA DO REPLAY. 1.296 linhas, 57.505 B, 114 tarefas; primeira linha `T-001,2026-08-11T20:57:50.063Z,`, ultima `T-114,2026-08-26T14:05:36.457Z,montando_contexto`. Confira o `sha256` antes de medir e aborte se divergir |  |
| T-116.outbox.instrumento | research/tarefas/T-116/outbox/codigo/medir-c1-selecao.js | 4999e06ef514183e241bd6c71834b4b9e9147d5b14a32443ffa77b3441a3d592 | O INSTRUMENTO, e ele ja contem tudo: `vazaoAsOf`, `mediana`, `horas`, `GRADE_W`, `quantil7`, `calcularQ` (linha 137, com `Q` infinito quando `p25` e zero), `calcularA`, `ordenarPor` (desempate por `W` menor), `mulberry32`, `embaralhar`, `medirGrade` (linha 224: JA computa `Q` por `W`), `n1`, `verificarGroundTruth` (linha 292: JA confere `Q`), e as constantes `G1`, `G2`, `G3`, `S`, `GRADES`, `DEFINIDOR` que SAO as 25 grades e o conjunto definidor. `PISO_C1 = 10` na linha 23, `SEEDS = 200` na linha 24. Escreve so em `stdout`. NAO roda de dentro de `bundle/arquivos/`: a linha 20 resolve `BUNDLE` a partir de `__dirname/../../bundle` — copie para `outbox/codigo/` de T-118. MUTAVEL | em_conformidade |
| RES-T-116 | research/tarefas/T-116/outbox/resultado.md | 6b24110ac6f29773b5c38e61f662ab35cc9e11e2480203e55a3aa99d953d8037 | a entrega-mae e a fonte do objeto. Secao 1.5 a decisao de arredondamento de `A`; 1.6 os casos de borda; 2.1 o ground truth de 82 celulas; secao 3 A TABELA DAS 25 GRADES com a coluna `admissiveis` de `C1` — cross-check obrigatorio; 3.1 nomeia as 14 grades de `POS_A`; 3.2 a `S15`; 3.3 os 2 episodios e as razoes entre `A` do argmax e `A` do corte; 4 o N0 ja medido (contiguo e sufixo 25 de 25); 5 o N1 e o `delta`; **7.1 e a razao de esta tarefa existir** — as 11 de 14 com `min_t s = 0,1`; 7.4 o argmax cheio contra o arredondado de `A`; 7.5 que `min_t s = 0` nao ocorreu; 7.6 que `S19` e `S20` sao saturadas sob `C1`. MUTAVEL | em_conformidade |
| RC-T-116 | research/revisoes/RC-T-116-a-fragilidade-do-piso-10-foi-instrumentada-so-no-sentido-que.md | c643e0ed638caf7aaa722bc3db5605958f26efe12cfe32b8d6c8ad73d5b163a9 | parecer `maior` ABERTO contra a entrega-mae, e o insumo mais importante deste bundle depois dela. **Achado 1** mede a curva do piso — 9 grades no piso 9, 14 no 10, 15 no 11 — e nomeia as 5 de margem `9` (`G3`, `S11`, `S15`, `S17`, `S22`), o que torna o proprio numero `14` instavel (secao 12 das Instrucoes); **achado 2 nomeia T-118 como a tarefa que decide entre as duas leituras** e e vinculante contra a leitura de qualquer `delta` analogo; achado 3 mede o `<=` da linha *"corte a esquerda"*; achado 4 mede que o gargalo troca dentro de 5 das 14 |  |
| T-114.outbox.medicao | research/tarefas/T-114/outbox/tabelas/medicao.txt | 22d5a540c6bb841bac394e0c6ba22e61628db6faade4a7adcc96a006d08ac964 | saida bruta de T-114, 36.708 B: secao 0 o ground truth celula a celula; secao 1 a conferencia contra o definidor; secao 2 UMA TABELA POR GRADE com os instantes, `n` por instante, `s`, `m`, cobertura mediana, `C2`, guarda, **`Q`** e `A`. **A coluna `Q` e o cross-check obrigatorio do lado esquerdo do seu resultado**, e os instantes de cada grade estao aqui por extenso |  |
| RES-T-114 | research/tarefas/T-114/outbox/resultado.md | 85e57edee21c448d0ba4608185f8462cacf06d7c31c8425c3e7c875c68f09bfc | a avo. **Secao 3 publica o argmax de `Q` e o segundo nas 25 grades — o lado esquerdo do que voce mede** (secao 5 das Instrucoes: contaminacao declarada); 1.3 a ordenacao e o desempate; 1.4 os casos de borda; 2.1 o ground truth de 68 celulas; 2.2 as 25 grades por extenso e a conferencia contra o definidor (colisoes: NENHUMA); 3.1 que `S19` e `S20` sao as positivas sob `C2`; 7.3 que `A` explode onde `Q` nao se move; 7.4 que `Q` nunca foi infinito |  |
| RC-T-114 | research/revisoes/RC-T-114-as-25-grades-reproduzem-byte-a-byte-sob-implementacao-indepe.md | f73a0769fb879875fe54164c9036630ca19532cfa6a2a9ab25858c67dd798159 | parecer `maior` ABERTO contra a avo. Achado 1 corrige a caracterizacao do regime — parada de `64,04 h`, `3,03x` a segunda, backlog drenando e nao fila inundando —, e e a caracterizacao que voce tem de usar; achado 2 obriga a publicar a probabilidade do criterio de sucesso sob o nulo quando ele tem a forma *"existe pelo menos uma grade"*; achado 3 mede a rival do arredondamento caindo 1000 de 1000 sobre `Q` |  |
| RES-T-106 | research/tarefas/T-106/outbox/resultado.md | 02f813fc798fdf8a33f3b8a51dc5d2760723a8426db752aec40199c2874f1d30 | a FONTE NORMATIVA de `C1`, `C2`, `C3`, do desempate por `W` menor e da guarda de 3 instantes (secao 1.4); 1.3.1 a 1.3.3 a grade de `W` e as duas grades definidoras; 1.6 a leitura top-1 movel; **secao 3 publica a mediana de `n` por `W` e o veredito de `C1` na grade primaria — o ground truth de `C1`**; secao 4 a cobertura mediana e `A(W)`; 7.2 registra a instabilidade de `A` contra o proprio autor. MUTAVEL | bloqueada |
| RC-T-106 | research/revisoes/RC-T-106-o-veredito-falha-por-falta-de-dado-e-negado-pela-propria-ent.md | ba799723c655f8656dc1ed2dab68b97647c8f595c676adf03d3e2cce172cdde4 | parecer **BLOQUEANTE** e ABERTO contra a fonte normativa de `C1`. Achado 5 mede que em T-106 `C1` era inalcancavel por construcao; achado 3 obriga a marca da guarda em `W = 0,5d` em toda tabela; a decisao sobre a proposta 2 registra tres janelas com amplitude identica ao decimo na grade secundaria, que e a razao de `Q` ter sido criada |  |
| RES-T-107 | research/tarefas/T-107/outbox/resultado.md | 18d20c673d84d3e65ccf0f4b448152ab630007c00ef13f95b8b03b668c5d6c19 | **a FONTE NORMATIVA de `Q`, e portanto da estatistica desta tarefa.** Secao 1.3 define `Q = P75/P25` e o quantil tipo 7 com a formula fechada; secao 3.2 publica `Q(W)` e `m` da grade primaria — as celulas de `Q` do ground truth obrigatorio; a tarefa inteira existiu porque `A` foi medida instavel |  |
| RC-T-107 | research/revisoes/RC-T-107-a-diferenca-de-ordenacao-da-grade-primaria-vem-inteira-do-re.md | ef6d7d246fc7de16a4260b3c50406e68ec2a4976f8f6c8cac401c9a44b32e50b | parecer `maior` ABERTO contra a fonte normativa de `Q`. Achado 1 mede que grades que compartilham instantes nao sao corroboracao independente — e a regra que obriga a reportar `S1` a `S22` como familia e a contar episodios, e que alcanca tambem a contagem da INTERSECAO |  |
| RES-T-115 | research/tarefas/T-115/outbox/resultado.md | 37acb404721ca6b1e54e5cccf9a3c20a8aca5525d9cf4ff3622748151131bd87 | o registro canonico e pre-registrado da perturbacao de `0,05 h` sobre **o argmax de `Q`** em `S19` e `S20`. Entra porque `Q` passou a ser a estatistica governante: e o unico teste de robustez ja feito sobre o objeto desta tarefa. Voce NAO o refaz e NAO o estende |  |
| RC-T-115 | research/revisoes/RC-T-115-o-resultado-governante-de-0-05-h-e-deterministico-por-aritme.md | f8c502eb2cd823f8b176416fad2f02f5866aac347fcc75360ca26d2294c6a325 | parecer `maior` ABERTO contra `RES-T-115`. Julga que o resultado governante de `0,05 h` e deterministico por aritmetica — limita quanto a robustez medida de `Q` pode ser lida como robustez de `Q` em geral, e portanto quanto dela voce pode invocar |  |
| RES-T-072 | research/tarefas/T-072/outbox/resultado.md | 3b992aa872543aefd6188039e9d8ae84cb52821b8b290c5d32a62ad564a3081f | a entrega de onde vem o piso de 10 que `RES-T-106` secao 1.4 adota para `C1`, e o piso fica fixo nesta tarefa; secao 5 e a unica fonte de `n` e de `passagens` nos oito pontos; 9.1 data a troca de gargalo em `2026-08-22T16:00Z`, que atravessa G2 e G3 e alcanca `RC-T-116` achado 4. Entra tambem porque `RC-T-072` esta no bundle e parecer sem o alvo fica nao-avaliavel por construcao (`OP-133`). MUTAVEL | bloqueada |
| RC-T-072 | research/revisoes/RC-T-072-os-14-fechamentos-que-acendem-o-alarme-ao-vivo-tem-mediana-0.md | bfb7da09fbbb1de04a2635dcb480d6f082b739030121d075dac5cb96edcd7ddf | parecer **BLOQUEANTE** e ABERTO contra `RES-T-072`, a entrega de onde vem o piso de 10 que esta tarefa aplica sem varrer. Entra porque omitir bloqueante aberto contra fonte usada seria a omissao que `OP-367` mediu |  |
| PROP-T-116 | research/tarefas/T-116/outbox/propostas.md | b9c6cd7be882c34173e4b64a12d6938d5375324a784e49f7ab9285f191679037 | o texto integral da proposta 1 que virou T-118, escrita pelo executor de T-116 e confirmada por `agente-2` em 2026-08-27. Serve a duas conferencias: (a) que o titulo, o objetivo e o criterio de morte de `tarefa.md` sao identicos por igualdade de string ao bloco da proposta, isto e, que nada foi truncado (`OP-138`) — linhas 33, 36, 37 e 40 do arquivo; (b) que a ambiguidade da clausula sobre a intersecao (secao 6 das Instrucoes) ja estava na PROPOSTA e nao foi introduzida pelo fluxo. Traz tambem as propostas 2 a 5, entre elas a que virou `T-119`. MUTAVEL | em_conformidade |
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa; corpus do portao de precedencia (secao 14) |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa; corpus do portao de precedencia (secao 14) |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa; corpus do portao de precedencia (secao 14) |  |
| research.manifesto | research/MANIFESTO.md | 4dabc19036e25dd9a1642ea0e80d9a88577c61b8850e1729c4777e4a551b8d33 | perfil normativo e papel |  |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |  |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |  |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | c0eae04d9ac7282f204d5297631b5d9852fe181d8d4326cd82420301aa053ae1 | perfil normativo e papel |  |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |  |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |  |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |  |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |  |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |  |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 4ebcee17dc83f3446babc44bb23a8d2cf368997779e077b897c8eda85250b437 | perfil normativo e papel |  |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | e25943cc318d37432232b54c1267618fba901361c8872294c8dded4ce8d95732 | perfil normativo e papel |  |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |  |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | 1880b834c16dd5e5a304c9cbaae614aade0cf47beed9b0eed39a833f7873c739 | perfil normativo e papel |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 91eb30e9a11b39a1191fb231a07c2f8c266dc4edfd6b53dc13fe213656d3bbfa | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | e453065be7f816f1f63116059e76e1647b14c6aa81d86a4d69e77bd94c7d5309 | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 4e13b60ae68558cfb33ed00454b57d32c3043a1b0bdebc4009afebc5e756d752 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | cb3b4fc9c5a5dd1465aa53712e209b99f72bc20efa561ee3eb6ef45dbe49f27d | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | e6b7c219f8fe63518706e3c2a08d814f11d41e3f36edf808346758da50e260c0 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | f5085811192b5bda4d2e40514c531c13740c44cb913ebb417f9e08527f4205ce | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | 61e461af0d8269320e974579fa79b14c6ea0f4f4fd70541bf321f98abf5d111e | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | ca9aac3ac3e2ec06afa5bf17e96f9ca579c27dcbdc3ea029a7579d41ef6a6c52 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | 1c4640832a488206936677416ae0c1f382d6094d5a50e5d7b36576cbeb314864 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | b558037fe0f217a127ddd88168cafdfe7465f99c4d35347f34429936028d5aac | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/*/eventos/ (cadeia viva) | congelada em `cadeia_congelada.csv` (`af09e376...`), que e a UNICA entrada autorizada do replay. Ler a cadeia viva daria um corpus diferente do que T-114 e T-116 mediram e destruiria a comparabilidade celula a celula |
| research/tarefas/T-116/outbox/tabelas/medicao.txt | 50.921 B, a saida bruta de T-116. O que ela traz e o lado `C1` por `W` por grade (`mediana_t n`, veredito) e as colunas de `A`. O lado `C1` esta REPUBLICADO por grade em `RES-T-116` secao 3 (colunas `corte`, `admissiveis`, `forma`), as medianas que decidem estao em 7.1, 7.2 e 7.3, e a curva do piso esta em `RC-T-116` achado 1 — os tres neste bundle. O lado `A` nao e a estatistica desta tarefa. **Nao muda nenhuma conclusao:** o cross-check de `C1` grade a grade continua possivel contra `RES-T-116` secao 3, e o de `Q` — que e o que T-118 mede — vem de `medicao.txt` de T-114, que ESTA no bundle. Excluida por orcamento: mante-la custaria 5,1% do teto para duplicar informacao ja publicada |
| research/ferramentas/retrospectiva.js | 51.523 B. Entrou em T-116 como LEITURA para dizer o que `media_recente_horas`, `passagens` e `vazao.gargalo` significam no codigo vivo. Aqui `s = media_recente_horas` **nao muda** — muda so a estatistica calculada sobre ele —, e a semantica de `s` esta congelada em `vazaoAsOf` dentro do instrumento e definida em `RES-T-106` secao 1.6, ambos no bundle. Alem disso `OP-394` mede que o congelamento nao fecha os cinco `require` relativos dele, e ele grava projecao no fim de `main()`, entao nunca poderia ser executado. **Nao muda nenhuma conclusao:** nenhum numero desta tarefa vem dele |
| research/tarefas/T-113/outbox/resultado.md e research/revisoes/RC-T-113-a-unica-conclusao-positiva-contra-o-objetivo-secao-8-1-e-ofe.md | 49.647 B somados. `RES-T-113` mede a monotonia da COBERTURA em `W` e a forma do admissivel por `C2`; T-118 nao mede `C2` e nao mede a forma do admissivel por `C1` — ela **ja esta medida** (contiguo e sufixo 25 de 25, `RES-T-116` secao 4) e entra como ENTRADA fixa, nao como pergunta. O que `RC-T-113` achado 1 obriga (filtrar-e-maximizar e maximizar-no-restrito sao a mesma operacao para regra binaria) esta escrito por extenso na secao 11 das Instrucoes. Os dois saem JUNTOS, para que nao fique parecer sem alvo (`OP-133`). **Nao muda nenhuma conclusao:** nenhuma medicao de T-118 depende de `C2` |
| research/tarefas/T-114/outbox/codigo/medir-c2-selecao.js | 21.352 B. E o ancestral do instrumento congelado: o cabecalho de `medir-c1-selecao.js` (linhas 9 a 14) declara que `horas`, `mediana`, `GRADE_W`, `vazaoAsOf`, `quantil7`, `calcularQ`, `mulberry32`, `embaralhar`, `G1`, `G2`, `G3`, `S`, `GRADES` e `DEFINIDOR` sao COPIA VERBATIM dele (`sha256` `1a4f5859...`). Manter os dois seria duas copias da mesma funcao no mesmo bundle. **Nao muda nenhuma conclusao:** o descendente e o superconjunto, e a proveniencia esta declarada no proprio codigo congelado |
| research/tarefas/T-106/outbox/codigo/replay.js e research/tarefas/T-106/outbox/tabelas/varredura_w.txt | 12.516 B somados. `replay.js` entrava por proveniencia de `vazaoAsOf`, que o cabecalho do instrumento ja declara (`sha256` `dd7b0433...`), e nao podia ser executado (`main()` varre `research/tarefas/` vivo). `varredura_w.txt` e a saida bruta de onde saem as colunas que `RES-T-106` secoes 3 e 4 publicam, e sao essas colunas — nao a saida bruta — que compoem o ground truth. **Nao muda nenhuma conclusao:** nenhum numero de T-118 vem de qualquer um dos dois |
| research/tarefas/T-047/outbox/resultado.md | 17.016 B. E a fonte por extenso dos oito pontos da primeira metade do conjunto DEFINIDOR. O conjunto esta em codigo na constante `DEFINIDOR` (linha 186) do instrumento congelado, a conferencia contra as 25 grades e feita e impressa pelo proprio programa (`main()`, secao 1), e `RES-T-114` secao 2.2 registra o resultado (colisoes: NENHUMA). **Nao muda nenhuma conclusao:** a conferencia e verificavel dentro do bundle pelo codigo, e o que se perde e a rastreabilidade dos oito pontos ate a prosa da origem — que nenhuma medicao de T-118 usa |
| research/tarefas/T-107/outbox/codigo/estatistica.js | o instrumento original de `Q`. A definicao normativa esta em `RES-T-107` secao 1.3 e a implementacao esta em `quantil7` e `calcularQ` dentro do instrumento congelado, ja conferida contra o ground truth de `Q` |
| research/tarefas/T-115/outbox/codigo/perturbar-argmax.js e research/tarefas/T-115/outbox/tabelas/medicao.txt | instrumento e saida da perturbacao de `0,05 h`. `RES-T-115` entra e basta: T-118 nao refaz nem estende esse teste |
| research/tarefas/T-117/ (bundle e outbox) | `T-117` esta `executando` e mede a amplitude de travessia de `0,50` para o argmax de `S19` sob `C2`. Nao ha resultado, e resultado parcial de tarefa viva nao e fonte |
| research/oportunidades/OP-*.md | as oportunidades citadas nestas Instrucoes (`OP-074`, `OP-093`, `OP-118`, `OP-133`, `OP-138`, `OP-179`, `OP-336`, `OP-367`, `OP-394`, `OP-446`, `OP-450`, `OP-488`) entram por ID e pelo que este manifesto declara delas, nao pelo arquivo. Sao 12 arquivos que nao acrescentam medicao; o que cada uma obriga esta escrito acima em prosa |
| research/tarefas/T-118/eventos/ e research/tarefas/T-118/lease/ | historico operacional da propria tarefa. Nao e insumo cientifico, e le-lo durante a etapa 1 nao muda nenhuma medicao |
| research/tarefas/T-116/bundle/ e research/tarefas/T-114/bundle/ | os bundles das duas ancestrais contem copias dos mesmos artefatos ja congelados aqui. Incluir os dois lados duplicaria centenas de kB e criaria duas copias da mesma fonte no mesmo bundle |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
