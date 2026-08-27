---
id: bundle:4c862fb1-bf2a-4b02-a81e-ccf4b58cc604:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:4c862fb1-bf2a-4b02-a81e-ccf4b58cc604
---

# Instrucoes

Proposta pelo executor de T-114, confirmada por `agente-2`. Montagem (etapa 0 do papel
`agente-cientifico`) por `agente-3` em 2026-08-27, retomando a montagem que entrou em
`montando_contexto` em 2026-08-27T01:49:02Z e parou antes de acrescentar qualquer fonte
cientifica ao plano automatico.

ESTA TAREFA E UM REPLAY, E O REPLAY E TODO O SEU CUSTO. `RES-T-114` mediu `C2` contra a
selecao em 25 grades pre-registradas e publicou, grade a grade, `n(W,t)`, `s(W,t)`, a
cobertura mediana, `Q(W)` e `A(W)`. `C1` — a PRIMEIRA etapa do criterio `C` — nunca foi
medido contra a selecao em grade nenhuma. As 25 grades, o instrumento, a cadeia congelada e o
ground truth ja existem e estao congelados neste bundle; o que muda em relacao a T-114 sao
duas coisas e so duas: **o filtro** (`C1` no lugar de `C2`) e **a estatistica selecionada**
(`A`, que e o que `C3` maximiza, no lugar de `Q`).

### 1. CONTEXTO

Use somente o bundle. Nao pesquise o repositorio, nao abra caminho externo, nao use rede.
**Nao leia a cadeia de eventos viva**: ela esta congelada em
`bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv`, `sha256`
`af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`, 1.296 linhas, 57.505 B,
114 tarefas, e ela e a UNICA entrada autorizada do replay. Se faltar fonte, devolva com
ponto-alvo (papel, secao 9) — a falta e falha desta montagem, nao sua.

**O que mudou em relacao a montagem de T-114, e por que este bundle nao transcreve nada.**
T-114 precisou TRANSCREVER `replay.js` e `varredura_w.txt` para dentro das Instrucoes porque o
portao `artefatoOutboxConcluida` de `montar-contexto.js` so aceitava outbox de tarefa
`concluida` (`OP-445`, `OP-448`, `OP-458`). Esse portao mudou: hoje ele aceita outbox de tarefa
viva desde que a linha de `## Arquivos` declare `origem_estado` igual ao estado atual da tarefa
produtora, o que registra que a montagem congelou conscientemente uma fotografia mutavel. Por
isso **nada foi transcrito aqui**: todas as fontes entram como copia congelada por `sha256` em
`bundle/arquivos/`, e as mutaveis estao nomeadas no ponto 5 abaixo.

### 2. EDICAO AUTORIZADA

NENHUMA fora da `outbox/`. Esta tarefa **mede**. Ela nao troca constante, nao edita
`research/ferramentas/retrospectiva.js` (nem comentario), nao toca `research/governanca/`, nao
altera oportunidade nem parecer preexistente. `janelaRecenteDias` fica como esta. Remover `C1`
do criterio `C`, embutir `C1` em `A`, fundir `C1` com `C2` ou trocar `C3` e **implementacao**,
de outra tarefa e de outro papel — e o enunciado desta tarefa diz explicitamente que o registro
do resultado e o que AUTORIZA DISCUTIR a questao, nao o que a decide.

### 3. EXECUCAO

- **Nao rode `research/ferramentas/retrospectiva.js`**, com ou sem `--json`: ele grava
  `research/projecoes/retrospectiva-<data>.md` no fim de `main()`, e uma projecao nova seria
  efeito colateral fora da outbox. Alem disso `OP-394` mede que o congelamento nao fecha os
  `require` relativos dele, e os cinco nao estao neste bundle. Ele entra como LEITURA, para
  dizer o que `media_recente_horas`, `passagens` e `vazao.gargalo` significam no codigo vivo
  que herdaria esta decisao;
- **Nao rode `research/tarefas/T-106/outbox/codigo/replay.js` como programa**: o `main()` dele
  chama `carregarCadeias`, que faz `require` de `research/ferramentas/tarefas.js` e varre
  `research/tarefas/` VIVO — leitura fora do bundle;
- **`medir-c2-selecao.js` de T-114 nao roda como esta, e isso e deliberado.** A funcao
  `carregarCadeiaCongelada()` dele le `BUNDLE/instrucoes.md` e extrai um bloco cercado com o
  rotulo `csv`; nas Instrucoes de T-116 **nao existe bloco cercado nenhum**, porque a cadeia
  entra como arquivo congelado. Ele entra como FONTE NORMATIVA DO INSTRUMENTO — dele saem
  `vazaoAsOf` (bloco verbatim de `replay.js`), `mediana`, `horas`, `GRADE_W`, `quantil7`,
  `calcularQ`, `ordenar`, `mulberry32`, `embaralhar`, `medirGrade`, `n1`, e — o que mais
  importa — **as definicoes em codigo de `G1`, `G2`, `G3` e `S1..S22`**, que sao as 25 grades
  pre-registradas. Copie verbatim o que precisar e troque a entrada para o `.csv` congelado. Se
  voce reimplementar, reimplemente; o ground truth abaixo e que decide se a sua implementacao
  vale.

### 4. SAIDA

`outbox/resultado.md` (obrigatoria); `outbox/propostas.md`, `outbox/codigo/*.js` e
`outbox/tabelas/*.txt`, `*.csv`, `*.json` (opcionais e autorizadas). O caminho valido da
entrega e `research/tarefas/T-116/outbox/`, e NAO `bundle/outbox/`, que contem apenas o
`MANIFESTO.md` da allowlist — `OP-179` mede que as duas ferramentas do fluxo ensinam caminhos
diferentes, e o executor de T-072 caiu nisso.

### 5. FONTES MUTAVEIS, DECLARADAS (`OP-336`)

Cada uma esta congelada por `sha256` neste bundle, com `origem_estado` declarado na linha de
`## Arquivos`. **CITE SECAO E VALOR em todo numero que vier delas.**

| fonte | tarefa produtora | estado na montagem | parecer aberto contra ela |
|---|---|---|---|
| `RES-T-106`, `varredura_w.txt`, `replay.js` | T-106 | `bloqueada` (MUTAVEL) | `RC-T-106`, **bloqueante**, aberta |
| `RES-T-113` | T-113 | `falhou` (MUTAVEL) | `RC-T-113`, `maior`, aberta |
| `RES-T-072` | T-072 | `bloqueada` (MUTAVEL) | `RC-T-072`, **bloqueante**, aberta |
| `RES-T-107` | T-107 | `concluida` (imutavel) | `RC-T-107`, `maior`, aberta |
| `RES-T-114`, instrumento, cadeia, `medicao.txt` | T-114 | `concluida` (imutavel) | `RC-T-114`, `maior`, aberta |
| `RES-T-115` | T-115 | `concluida` (imutavel) | `RC-T-115`, `maior`, aberta |

**Nao ha parecer bloqueante aberto contra T-116.** Os dois bloqueantes (`RC-T-106`, `RC-T-072`)
sao contra ancestrais. `C1`, o objeto desta tarefa, e definido em `RES-T-106` secao 1.4, isto
e, numa entrega cujo veredito esta sob parecer bloqueante aberto: **se `RC-T-106` derrubar
`RES-T-106`, o objeto que T-116 mede muda de definicao e este resultado cai junto.** A secao 1
da entrega tem de dizer o que isso custa, ANTES de qualquer numero, e nao enterrar o custo nas
limitacoes.

### 6. NUNCA

Escrever em `legacy/`, `obsidian/` ou `fontes-legadas/` (a raiz legada, chamada `obsidian/` ate
2026-08-18); promover claim; integrar a propria entrega; confirmar as proprias propostas; criar
tarefa ou oportunidade direto — voce **PROPOE**, em `outbox/propostas.md` (papel, secao 9.5), e
quem cria e o revisor.

### 7. LEASE

A claim lease nasce com 5 min e a transicao para `executando` a renova por 4 h no mesmo token.
`OP-446` mede que ela expirava no meio de tarefa longa e que a expiracao so aparecia na
transicao. Renove antes de escrever a entrega se a execucao passar da janela; a expiracao nao
invalida a medicao (que e determinista sobre a cadeia congelada), mas invalida a transicao.

### DEFEITO DECLARADO NO ENUNCIADO DA TAREFA — leia antes de pre-registrar

O `objetivo` de `tarefa.md` e internamente contraditorio sobre a DIRECAO de `C1`, e a montagem
nao pode consertar o enunciado nem escolher a leitura que lhe convem. Registro a contradicao, a
leitura conservadora, e o que fica medido de qualquer forma.

- **primeira clausula, correta:** *"`C1` ... corta um **prefixo** de `W` pequeno em vez de um
  sufixo de `W` grande"*. Isso e o que a definicao produz: `n(W,t)` e nao-decrescente em `W`
  por construcao (a janela `(t - W, t]` so cresce), logo `mediana_t n(W,t)` e nao-decrescente
  em `W`, logo `C1` (`>= 10`) reprova os `W` pequenos e o **conjunto admissivel e um SUFIXO**;
- **ultima clausula, incompativel com a primeira:** *"e em quantas o conjunto admissivel por
  `C1` e de fato um **prefixo**"*. Um conjunto que e prefixo e o complemento do que a primeira
  clausula descreve;
- **evidencia publicada, do proprio bundle:** `RES-T-106` secao 3 publica, para a grade
  primaria, as medianas de `n` `0 / 6 / 18 / 28 / 44 / 56 / 77` e marca **ABAIXO** exatamente
  em `W = 0,5d` e `W = 1d` — os dois MENORES. O admissivel ali e `{2, 3, 5, 7, 10}`, um sufixo;
- **leitura pre-registrada por esta montagem, e ela e a conservadora** (papel, secao 0.2: em
  divergencia entre fontes prevalece a leitura que nao promove): o que se mede em cada grade e
  **a FORMA do conjunto admissivel por `C1`**, reportada em tres valores independentes e nenhum
  deles suposto — (a) o conjunto e **contiguo** no eixo `W` ordenado? (b) se contiguo, e
  **sufixo** ou **prefixo**? (c) `mediana_t n(W,t)` e de fato nao-decrescente em `W` nesta
  grade? A pergunta que o enunciado quis fazer — *o filtro tem a forma que a definicao promete*
  — fica respondida sob as duas leituras, e a contagem sai reportada nas duas direcoes;
- **isto NAO altera o `criterio_de_morte`**, que nao menciona prefixo nem sufixo e continua
  valendo integral e literal. A contradicao esta so na clausula descritiva do `objetivo`;
- **o executor registra isto como oportunidade** em `outbox/propostas.md` (papel, secao 9.5),
  com `papel_alvo: planejador`, porque e defeito de formulacao de tarefa e nao desta medicao. A
  montagem nao pode cria-la: quem cria e o revisor.

### PRE-REGISTRO OBRIGATORIO, E ELE E DE VOCE

O bundle fixa as GRADES, os CONTROLES e o GROUND TRUTH abaixo. O que ainda e seu, e que tem de
estar escrito e congelado por `sha256` ANTES do primeiro numero derivado da cadeia:

- a hipotese na forma do papel secao 2, a predicao, o criterio de sucesso e o rigor pretendido;
- **a definicao operacional de "o argmax de `A` e admissivel por `C1`" e de "o segundo colocado
  tambem"**, incluindo a regra de desempate. Use a ja publicada e nao invente outra: **empate
  resolve pelo `W` MENOR** (`C3`, `RES-T-106` secao 1.4: *"Empate: `W` menor"*);
- **a decisao sobre o ARREDONDAMENTO de `A`, declarada antes de olhar.** `medirGrade` de
  `medir-c2-selecao.js` grava `A` com `Math.round(x * 10) / 10`, isto e, **uma casa decimal**, e
  e nessa forma que `A` aparece no ground truth publicado (`3,2 / 2,7 / 8,2 / 9,1 / 1,8 / 2,0 /
  2,5`) e em `medicao.txt`. Um argmax de `A` sobre valores arredondados NAO e o mesmo objeto que
  sobre valores cheios quando dois `W` empatam na primeira casa — e `medicao.txt` ja contem
  casos de `A` igual entre `W` vizinhos (em `G1`, `A(2d) = A(3d) = 1,2`). Declare qual das duas
  e GOVERNANTE e reporte a outra ao lado; nao escolha depois de ver a divergencia;
- **o que voce fara se `C1` reprovar TODOS os sete `W` de alguma grade** (nenhum admissivel:
  literalmente nao ha argmax admissivel, e o criterio de morte nao dispararia por vacuidade) e
  **o que fara se `C1` admitir todos os sete** (o filtro nao filtra nada naquela grade). As duas
  bordas sao mais provaveis aqui do que eram em T-114, porque `C1` e um piso absoluto de
  contagem e nao uma razao: `medicao.txt` ja mostra grades com `n = 0` em varios instantes e
  grades com `n >= 43` em todos;
- **o que fara se a guarda de `RES-T-106` secao 1.4 (`m < 3`, isto e, menos de 3 instantes com
  `n >= 1`) reprovar o argmax**, e o que fara com um `W` cujo `A` nao e computavel (`m = 0`, ou
  `min_t s = 0`). Reporte as DUAS leituras em cada grade — **(a)** `C1` puro, que e o que o
  criterio de morte enuncia e portanto **GOVERNA**; **(b)** `C1` mais a guarda —, e se
  divergirem, a divergencia vai dita e nao escolhida.

### AS GRADES — PRE-REGISTRADAS E FECHADAS

"Todas as 25 grades", no criterio de morte, significa exatamente as 25 de `RES-T-114`, e nenhuma
outra. **Voce nao acrescenta grade depois de ver numero, e nao remove nenhuma.** Elas estao
definidas EM CODIGO em
`bundle/arquivos/research/tarefas/T-114/outbox/codigo/medir-c2-selecao.js` (constantes `G1`,
`G2`, `G3`, `GRADES`) e por extenso em `RES-T-114` secao 2.2 e em `medicao.txt` secao 2, que
lista os instantes de cada uma:

- **G1** — extensao temporal, 6 instantes de `2026-08-25T06:00:00Z` a `2026-08-26T12:00:00Z`;
- **G2** — fase deslocada, 5 instantes, `15:00Z` de 20 a 24/ago;
- **G3** — varredura densa, 26 instantes, `03/09/15/21:00Z` de `2026-08-20T03:00Z` a
  `2026-08-26T09:00Z`. **G2 esta contido em G3**;
- **S1..S22** — familia deslizante, `S_k` = os instantes de indice `k` a `k+4` de G3. **As 22
  janelas se sobrepoem e NAO sao independentes** — 4 dos 5 instantes sao comuns a janelas
  vizinhas. Reporte-as como uma FAMILIA, com o numero de janelas DISTINTAS e o numero de
  EPISODIOS distintos, e nunca como 22 medicoes independentes (`RC-T-107` achado 1).

O conjunto DEFINIDOR — os instantes que participaram da definicao de `A` ou de `Q`, e por isso
proibidos aqui — e a uniao dos oito pontos de `RES-T-047` secao 4, da grade primaria de
`RES-T-106` secao 1.3.2 e da grade secundaria de `RES-T-106` secao 1.3.3. `RES-T-114` secao 2.2
registra que a intersecao com as 25 e VAZIA, conferida em codigo, com **colisoes: NENHUMA**. O
seu programa deve repetir essa conferencia — ela e barata e a funcao ja esta no instrumento
congelado.

Para cada grade: `s = media_recente_horas` sobre o estado que e `vazao.gargalo` NAQUELE instante
(leitura "top-1 movel" de `RES-T-106` secao 1.6, que e a que o codigo publicado le);
`A(W) = max_t s(W,t) / min_t s(W,t)` sobre os instantes com `n >= 1` (`RES-T-106` secao 1.4,
criterio `C3`); **`C1` admite `W` sse `mediana_t n(W,t) >= 10`**, com a mediana tomada sobre
**todos** os instantes da grade, inclusive os de `n = 0` — e assim que sai `0` para `W = 0,5d` na
grade primaria publicada, e adotar outro denominador quebraria o ground truth obrigatorio. Marque
`W = 0,5d` em toda tabela em que ele aparecer (`RC-T-106` achado 3 obriga).

### GROUND TRUTH, OBRIGATORIO E NO OUTPUT (papel, secao 3)

Seu programa **comeca** reproduzindo, a partir da cadeia congelada e de mais nada, a grade
primaria ja publicada (`12:00Z` de 20 a 24/ago), e imprime a comparacao celula a celula. Sao
**as 68 celulas de `RES-T-114` secao 2.1 MAIS as 14 celulas proprias de `C1`**, e as 14 sao a
razao de esta tarefa existir:

- **de `RES-T-106` secao 4 e de `varredura_w.txt`:** a sequencia de estados
  `criada / criada / criada / contexto_pendente / contexto_pendente`; `n` por instante nos sete
  `W`; a cobertura mediana `0,000 / 0,059 / 0,198 / 0,287 / 0,450 / 0,554 / 0,871`; e `A(W)`
  `3,2 / 2,7 / 8,2 / 9,1 / 1,8 / 2,0 / 2,5`;
- **de `RES-T-107` secao 3.2:** `Q(W)` `1,71 / 1,74 / 3,75 / 3,13 / 1,07 / 1,60 / 2,15` e `m`
  `2 / 3 / 4 / 5 / 5 / 5 / 5`;
- **de `RES-T-106` secao 3, e este e o ground truth de `C1`:** `mediana_t n(W,t)` =
  **`0 / 6 / 18 / 28 / 44 / 56 / 77`** para `W = 0,5 / 1 / 2 / 3 / 5 / 7 / 10`, e o veredito de
  `C1` **ABAIXO / ABAIXO / ok / ok / ok / ok / ok** — 7 medianas mais 7 vereditos, as 14 celulas
  novas. O admissivel por `C1` na grade primaria e `{2, 3, 5, 7, 10}`.

**Declaro, para que voce nao interprete um sucesso como confirmacao independente:** as 68
celulas ja foram reproduzidas duas vezes — pelo executor de T-114 (secao 2.1, 68/68) e, por
implementacao independente que nao copiou `medir-c2-selecao.js`, pelo critico em `RC-T-114`
(secao "Contrato e execução": *reproduz o ground truth 68/68*). As 14 celulas de `C1` estao
publicadas em `RES-T-106` secao 3 mas **nunca foram reproduzidas a partir da cadeia congelada**
— essa parte da sua verificacao e nova, e se ela falhar isso e anomalia do papel secao 7 e vem
ANTES de qualquer resultado. Falhou qualquer verificacao, nenhum resultado do programa vale.

### OS CONTROLES, PRE-REGISTRADOS

- **N0 — controle de estrutura, dedutivo e sem seed.** Em cada uma das 25 grades reporte, no
  eixo `W` ordenado `0,5 < 1 < 2 < 3 < 5 < 7 < 10`: o indice do argmax de `A`; o indice do CORTE
  de `C1` (o menor `W` admissivel, se o admissivel for sufixo); se o conjunto admissivel e
  **contiguo**; se e **sufixo** ou **prefixo**; e se `mediana_t n(W,t)` e de fato nao-decrescente
  em `W` — **verificada, nunca suposta**. Se a monotonia falhar em alguma grade, isso e anomalia
  e vale mais que o resto da tarefa. Se em toda grade o corte estiver a ESQUERDA do argmax, a
  nao-interacao entre `C1` e `C3` e **consequencia deduzida** e nao achado empirico, e a entrega
  tem de dizer isso;
- **N1 — modelo nulo por permutacao de rotulo, com PODER medido (papel, secao 4; `OP-118`).** Em
  cada grade, embaralhe os sete valores `s(W,t)` ENTRE os `W`, dentro de cada instante `t`
  separadamente — preserva a marginal por instante e destroi so a associacao entre `W` e a
  grandeza. **Mantenha `C1` calculado sobre o `n` REAL, nao permutado**: e a estrutura de `C1`
  que esta sob teste. Recompute `A` e o argmax. `theta` = fracao de seeds em que o argmax de `A`
  cai num `W` que `C1` reprova. Essa fracao E O PODER do teste: se sob o nulo o argmax quase
  nunca cai num `W` reprovado, entao "nunca cair" no dado real NAO e evidencia de nada, e a
  classificacao tem de dizer isso. **20 seeds no minimo** (papel, secao 4), reportando
  `<theta> +/- sigma`, min e max sobre as 25 grades e o `theta` de cada grade. Declare ANTES de
  rodar qual valor de `theta` voce considera poder suficiente; o piso de 20 seeds resolve no
  maximo o percentil 95, e se o seu limiar exigir p99 voce sobe o numero ANTES de rodar, nao
  depois;
- **`RC-T-114` achado 2 e vinculante contra o SEU criterio de sucesso.** Ele mede que o criterio
  de sucesso de T-114 (*"existe pelo menos uma das 25 grades em que ..."*) era satisfeito por
  acaso em cerca de 99,93% das realizacoes sob o proprio nulo da entrega, e que a entrega
  carimbou `passou` sem publicar esse numero. Se o seu criterio de sucesso tiver a forma "existe
  pelo menos uma grade", voce **tem de publicar, ao lado do carimbo, a probabilidade de
  satisfaze-lo sob N1** — com a ressalva de que as 25 grades nao sao independentes e que por
  isso o numero e indicativo e nao um teste;
- **os controles de dependencia do papel secao 4** (shuffle, jitter `sigma = 0,1`, sensibilidade
  a binning) **nao se aplicam**: nao ha medicao de dependencia aqui — nem correlacao, nem
  informacao mutua, nem `R2`, nem qui-quadrado. Diga isso na entrega em vez de omitir.

### O QUE JA E SABIDO, E QUE VOCE NAO PODE APRESENTAR COMO ACHADO NOVO

- **na grade primaria, `C1` NAO muda a selecao.** `RES-T-106` secao 3 e secao 4: `C1` admite
  `{2, 3, 5, 7, 10}`; o argmax de `A` e `W = 3d` com `9,1` e o segundo e `W = 2d` com `8,2`; os
  dois sao admissiveis. Essa grade e do conjunto definidor, **nao conta entre as 25**, e e o
  ponto de partida — nao um resultado;
- **`A` esta declaradamente quebrada como regua, e voce a mede assim mesmo.** `RES-T-106` secao
  7.2 registra, contra o proprio autor, que `A(W)` e instavel; `RC-T-106` achado 3 mede que
  `A(0,5d)` foi declarado incomputavel pela guarda e mesmo assim apareceu como numero, sem a
  marca, em duas tabelas; e a decisao de `RC-T-106` sobre a proposta 2 registra
  `A(1d) = A(2d) = A(3d) = 495x` na grade secundaria — *"tres janelas diferentes com amplitude
  identica ao decimo nao e medida de janela"*. **Foi por isso que T-107 existiu e `Q` foi
  criada.** Voce mede `A` porque e `A` que `C3` maximiza no criterio publicado, nao porque `A`
  seja boa: a fragilidade de `A` e limitacao declarada desta tarefa desde a montagem, e a entrega
  tem de carrega-la em vez de descobri-la;
- **`RES-T-114` secao 3 e `medicao.txt` secao 2 ja publicam `A(W)` nas 25 grades** (coluna `A` de
  cada tabela). O seu resultado sobre `A` **tem de bater com essa coluna**, e divergencia e
  anomalia do papel secao 7, nao liberdade. O que nao esta publicado em lugar nenhum e a mediana
  de `n` por `W` nas 25 grades, e portanto `C1` nelas: e isso que voce mede;
- **`RC-T-106` achado 5 e o insumo mais importante deste bundle, e corta nos dois sentidos.** Ele
  mede que em T-106 `C1` era *"inalcancavel por construcao"*, porque o piso de 10 era ao mesmo
  tempo o teste de admissibilidade de `C1` (**por `W`**) e o criterio de morte daquela tarefa
  (**universal**): o primeiro `W` que `C1` reprovaria ja encerrava a tarefa, entao `C1` nunca
  chegava a filtrar e `C3` nunca chegava a selecionar — e a secao 4 de `RES-T-106` roda `C2` e
  `C3` *"como se `C1` tivesse passado"*, um contrafactual que naquela grade nao podia ocorrer.
  **Em T-116 esse acoplamento nao existe**: o criterio de morte de T-116 e sobre a SELECAO, nao
  sobre o piso, e por isso `C1` pode filtrar aqui. Isso e o que torna a medicao possivel; **nao
  e resultado**. Se voce achar `C1` exercendo selecao, `RC-T-106` achado 5 e a razao de isso
  nunca ter sido visto antes, e a entrega tem de dizer isso em vez de apresentar o achado como
  surpresa;
- **o episodio positivo de T-114 ja esta caracterizado, e a caracterizacao esta CORRIGIDA.**
  `RES-T-114` secao 7.5 chamou `S17`-`S20` de *"uma inundacao da fila"*; `RC-T-114` achado 1
  (`maior`, ABERTO) mede sobre a mesma cadeia congelada que **nao houve inundacao**: a maior
  lacuna da cadeia inteira tem `64,04 h` (de `2026-08-22T00:27:46,386Z` a
  `2026-08-24T16:30:10,873Z`), `3,03x` a segunda maior (`21,15 h`); `2026-08-23` tem ZERO
  eventos; chegadas de tarefa nova sao **5** em 24/ago e **5** em 25/ago, contra 27 em 12/ago. Os
  374 eventos da janela sao backlog **drenando**, nao trabalho **chegando**. O regime e um
  **transiente de retomada de uma parada**, e `W = 10d` e a janela cujo `media_recente_horas`
  ainda estava em transito. **Use a caracterizacao do parecer, nao a da entrega.** Se algum
  resultado seu cair nos indices 17 a 24 de G3, ele vive nesse mesmo transiente e nao em
  operacao, e dizer isso e obrigatorio. Note que o mecanismo do parecer e sobre `n` e sobre a
  saturacao das janelas — isto e, sobre exatamente a grandeza que `C1` mede —, e por isso ele e
  mais relevante para T-116 do que era para T-114;
- **a rival do arredondamento ja caiu, mas caiu sobre `Q`.** `RC-T-114` achado 3 rodou
  `s + U(-0,05; +0,05)` por celula, 1.000 seeds, e o argmax de `S19` e `S20` permanece em
  1000/1000; `RES-T-115` e o registro canonico e pre-registrado do mesmo teste, e `RC-T-115`
  (`maior`, aberta) julga que o resultado governante de `0,05 h` e deterministico por aritmetica.
  Isso e sobre `Q`, **nao transfira para `A`**: `A` e uma razao de extremos e `Q` uma razao de
  quantis, e a sensibilidade de uma nao e a da outra. Se voce quiser a mesma robustez para `A`,
  ela nao esta feita — e propor e mais barato que fazer fora do pre-registro.

### PORTAO DE PRECEDENCIA (papel, secao 0.2) — o que a montagem olhou e o que achou

Busca por **constante e termo tecnico exato**, nao por tema, sobre
`fontes-legadas/brain/REGISTRY.md`, `fontes-legadas/brain/.research/STATE.md` e
`fontes-legadas/brain/.research/RETRACTIONS.md` (285 + 70 + 21 linhas), os tres congelados neste
bundle. Termos buscados, um a um, com `grep -niF`: `piso de amostra`, `mediana_t`, `n(W,t)`,
`A(W)`, `media_recente_horas`, `vazao.gargalo`, `amplitude`; e com `grep -niE`: `janela`,
`window`, `W *=`, `selecao`, `criterio`, `filtro`, `retrospectiv`, `fila`, `gargalo`. **Zero
ocorrencias em todos os termos e nos tres arquivos.** O registro legado e de teoria dos numeros;
`C1`, `C2`, `C3`, `A`, `Q` e `W` sao objetos da plataforma de pesquisa, criados em `research/` a
partir de T-072. **Tema nao aparece: registrado que a montagem olhou.** Ausencia de precedente
**nao** prova originalidade (papel, secao 0.2) — e esta tarefa nao afirma originalidade nenhuma:
ela replica um instrumento publicado sobre um filtro publicado.

**Limite declarado desta varredura:** ela cobre as tres grafias diretas dos termos, e `OP-074` e
`OP-093` medem que varredura por lista de grafias ja produziu negativo artefatual quando a lista
nao incluia a forma LaTeX do simbolo. Aqui nao ha simbolo em LaTeX a cobrir — `C1`, `A(W)` e
`W` aparecem no corpus de origem em ASCII e em crase, e nao em ambiente matematico —, mas
registro o limite em vez de declarar a varredura exaustiva.

No lado `research/`, a montagem conferiu que T-116 **nao e duplicata**: `T-115` (`concluida`)
mede a robustez do argmax de `Q` de `S19`/`S20` a perturbacao do arredondamento, e `T-117`
(`executando`) mede a amplitude em que a inadmissibilidade do argmax de `S19` atravessa `0,50` —
**ambas sobre `Q` e sobre `C2`**. Nenhuma tarefa mediu `C1` contra a selecao.

### SE O CRITERIO DE MORTE DISPARAR

O criterio de morte, integral de `tarefa.md`, e:

> *se em todas as 25 grades o argmax de `A` for admissivel por `C1`, e o segundo tambem, entao
> `C1` nunca se exerce sobre a selecao no regime observado e a tarefa **falha** — pela mesma
> forma do criterio de T-114, e com o mesmo efeito: o registro da falha e o que autoriza discutir
> se `C1` sobrevive como etapa separada.*

Se disparar: entregue em `resultado_entregue`, declare que a medicao disparou, **nao**
acrescente grade, **nao** troque de leitura para escapar, e **nao** tire a conclusao de
arquitetura que o proprio enunciado oferece — o enunciado diz que o registro AUTORIZA DISCUTIR,
e discutir e de outro papel. Registre a medicao e pare ali; a transicao terminal com
`--por-criterio-de-morte` e do `revisor-critico`.

SENTINELA-T-116-INSTRUCOES-COMPLETAS

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
