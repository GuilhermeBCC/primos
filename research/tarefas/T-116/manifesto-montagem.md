---
id: montagem:T-116:ede907ea-6f83-4515-8970-b46aaea64718
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-26
atualizado_em: 2026-08-27
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-116
papel: agente-cientifico
tarefa_sha256: 630210f87da21c968aef594ac675fa2f5652360c71093a81f5b89759a1501034
tarefa_contrato_sha256: daa35b8dbdc559b8c282d582591adb285cc7ec01fbd4df301426099b1d9e9420
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano de contexto — T-116

## Instrucoes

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

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| T-114.outbox.cadeia-congelada | research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv | af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919 | A UNICA ENTRADA DO REPLAY. 1.296 linhas, 57.505 B, 114 tarefas; primeira linha `T-001,2026-08-11T20:57:50.063Z,`, ultima `T-114,2026-08-26T14:05:36.457Z,montando_contexto`. Confira o `sha256` antes de medir e aborte se divergir |  |
| T-114.outbox.instrumento | research/tarefas/T-114/outbox/codigo/medir-c2-selecao.js | 1a4f5859c702be0f9cdc1820b263d9e0f9e6cca53f38052e10e70ab33198c452 | O INSTRUMENTO. `vazaoAsOf` verbatim de `replay.js`; `mediana`, `horas`, `GRADE_W`, `quantil7`, `calcularQ`, `ordenar`, `mulberry32`, `embaralhar`, `medirGrade` (que ja calcula `A` com uma casa decimal e a guarda `m >= 3`), `n1`, `verificarGroundTruth`; e as constantes `G1`, `G2`, `G3`, `GRADES` que SAO as 25 grades pre-registradas. NAO roda como esta: `carregarCadeiaCongelada()` le o bloco cercado das Instrucoes de T-114, que nao existe aqui |  |
| RES-T-114 | research/tarefas/T-114/outbox/resultado.md | 85e57edee21c448d0ba4608185f8462cacf06d7c31c8425c3e7c875c68f09bfc | a entrega-mae. Secao 1.3 define a ordenacao e o desempate; 1.4 os casos de borda; 2.1 o ground truth de 68 celulas; 2.2 as 25 grades e a conferencia contra o conjunto definidor; secao 3 a tabela das 25; 4 o N0; 5 o N1 e o poder; 7 as anomalias; 11 e a secao que PROPOS esta tarefa e nomeia o risco alto de falsa analogia entre `C1` e `C2` |  |
| T-114.outbox.medicao | research/tarefas/T-114/outbox/tabelas/medicao.txt | 22d5a540c6bb841bac394e0c6ba22e61628db6faade4a7adcc96a006d08ac964 | saida bruta de T-114, 36.708 B: secao 0 o ground truth celula a celula; secao 1 a conferencia das grades; secao 2 UMA TABELA POR GRADE com os instantes, `n` por instante, `s`, `m`, cobertura mediana, `C2`, guarda, `Q` e **`A`**. A coluna `A` e o cross-check obrigatorio do seu resultado, e os instantes de cada grade estao aqui por extenso |  |
| RES-T-106 | research/tarefas/T-106/outbox/resultado.md | 02f813fc798fdf8a33f3b8a51dc5d2760723a8426db752aec40199c2874f1d30 | a FONTE NORMATIVA de `C1`, `C2`, `C3` e da guarda de 3 instantes (secao 1.4); 1.3.1 a 1.3.3 definem a grade de `W` e as duas grades que compoem o conjunto definidor; 1.6 define a leitura top-1 movel; **secao 3 publica a mediana de `n` por `W` e o veredito de `C1` na grade primaria — o ground truth de `C1`**; secao 4 publica a cobertura mediana e `A(W)`; 7.2 registra a instabilidade de `A` contra o proprio autor. MUTAVEL | bloqueada |
| T-106.outbox.varredura-w | research/tarefas/T-106/outbox/tabelas/varredura_w.txt | cd362226c39b5db2a44ddc2892088ead71b28afc2b436e579d5ca5f501aaef12 | a varredura completa de `W` de T-106, 5.256 B: a tabela por tratamento de onde saem as colunas publicadas da grade primaria e da secundaria, incluindo a cobertura mediana da secundaria que `RC-T-113` achado 3 mede estar publicada aqui. MUTAVEL | bloqueada |
| T-106.outbox.replay | research/tarefas/T-106/outbox/codigo/replay.js | dd7b0433fbea7fac25c724246fc627853cc56dae103c034863ad4c4d38d5497a | o replay original de T-106, de onde `vazaoAsOf` foi copiado verbatim para o instrumento de T-114. Entra como LEITURA e proveniencia. NAO EXECUTAR: `main()` chama `carregarCadeias`, que varre `research/tarefas/` vivo. MUTAVEL | bloqueada |
| RES-T-107 | research/tarefas/T-107/outbox/resultado.md | 18d20c673d84d3e65ccf0f4b448152ab630007c00ef13f95b8b03b668c5d6c19 | secao 1.3 e a FONTE NORMATIVA de `Q = P75/P25` e do quantil tipo 7, com a formula fechada — entra porque `Q` faz parte do ground truth de 68 celulas que voce tem de reproduzir; secao 3.2 publica `Q`, `m` e os postos da grade primaria; a tarefa inteira existe porque `A` foi medida instavel, o que e limitacao declarada de T-116 |  |
| RES-T-113 | research/tarefas/T-113/outbox/resultado.md | 9fbb2388621c3207d8dfb1938646b814982702140b300ce40fcd73bc8539961a | secao 1.2 e a prova de que a cobertura e nao-decrescente em `W` e de que o admissivel por `C2` e um prefixo — a propriedade cuja ANALOGA para `C1` (mediana de `n` nao-decrescente em `W`, admissivel = sufixo) T-116 tem de VERIFICAR e nao supor; secao 1.3 define `L1`, `L2`, `L3`; secao 4 o resultado nas duas grades. MUTAVEL | falhou |
| RES-T-115 | research/tarefas/T-115/outbox/resultado.md | 37acb404721ca6b1e54e5cccf9a3c20a8aca5525d9cf4ff3622748151131bd87 | o registro canonico e pre-registrado da perturbacao de `0,05 h` sobre o argmax de `Q` em `S19`/`S20`. Entra para que o executor NAO refaca esse teste e NAO transfira o resultado dele de `Q` para `A` sem medir |  |
| RES-T-072 | research/tarefas/T-072/outbox/resultado.md | 3b992aa872543aefd6188039e9d8ae84cb52821b8b290c5d32a62ad564a3081f | a entrega de onde vem o piso de 10 que `RES-T-106` secao 1.4 adota para `C1` (*"o mesmo piso do criterio de morte"*); secao 5 e a unica fonte de `n` e de `passagens` nos oito pontos; 9.1 data a troca de gargalo em `2026-08-22T16:00Z`, que atravessa G2 e G3. Entra tambem porque `RC-T-072` esta no bundle e parecer sem o alvo fica nao-avaliavel por construcao (`OP-133`). MUTAVEL | bloqueada |
| RES-T-047 | research/tarefas/T-047/outbox/resultado.md | 80399416c8c55347f70d5fd7ced6811af276c1385d3b370ec1f8e5b411921155 | secao 4 define, com fonte e linha por valor, os oito pontos que compoem a primeira parte do conjunto definidor, e publica a coluna `passagens` (34/34/41/41/52/64/68/71). Entra para que a conferencia contra o conjunto definidor seja verificavel dentro do bundle |  |
| RC-T-114 | research/revisoes/RC-T-114-as-25-grades-reproduzem-byte-a-byte-sob-implementacao-indepe.md | f73a0769fb879875fe54164c9036630ca19532cfa6a2a9ab25858c67dd798159 | parecer `maior` ABERTO contra a entrega-mae, e o insumo mais importante depois de `RC-T-106`. Achado 1 corrige a caracterizacao do regime: parada de `64,04 h`, `3,03x` a segunda, backlog drenando e nao fila inundando — e o mecanismo e sobre `n` e saturacao de janela, que e o que `C1` mede; achado 2 obriga a publicar a probabilidade do criterio de sucesso sob o nulo; achado 3 mede que a rival do arredondamento cai em 1000/1000 sobre `Q` |  |
| RC-T-115 | research/revisoes/RC-T-115-o-resultado-governante-de-0-05-h-e-deterministico-por-aritme.md | f8c502eb2cd823f8b176416fad2f02f5866aac347fcc75360ca26d2294c6a325 | parecer `maior` ABERTO contra `RES-T-115`. Julga que o resultado governante de `0,05 h` e deterministico por aritmetica — limita quanto a robustez de `Q` pode ser lida como robustez em geral, e portanto quanto dela pode ser invocada para `A` |  |
| RC-T-113 | research/revisoes/RC-T-113-a-unica-conclusao-positiva-contra-o-objetivo-secao-8-1-e-ofe.md | 750e787d4081c78466cbb36a0e1014b8fc4fcf6cd323f6a55e3c2510a5f3a2fb | parecer `maior` ABERTO. Achado 1 mede que filtrar-e-maximizar e maximizar-no-restrito sao a MESMA operacao para regra binaria — vale identico para `C1` mais `C3`; achado 2 e a explicacao rival estrutural (duas monotonias em sentidos opostos) que T-116 tem de refazer NA DIRECAO DE `C1`, que e a razao declarada de a transferencia de T-114 ter risco alto |  |
| RC-T-107 | research/revisoes/RC-T-107-a-diferenca-de-ordenacao-da-grade-primaria-vem-inteira-do-re.md | ef6d7d246fc7de16a4260b3c50406e68ec2a4976f8f6c8cac401c9a44b32e50b | parecer `maior` ABERTO. Achado 1 mede que grades que compartilham instantes nao sao corroboracao independente — e a regra que obriga a reportar `S1..S22` como familia e a contar episodios, nao janelas |  |
| RC-T-106 | research/revisoes/RC-T-106-o-veredito-falha-por-falta-de-dado-e-negado-pela-propria-ent.md | ba799723c655f8656dc1ed2dab68b97647c8f595c676adf03d3e2cce172cdde4 | parecer **BLOQUEANTE** e ABERTO contra a fonte normativa de `C1`. **Achado 5 e sobre `C1` e e o insumo central desta tarefa**: mede que em T-106 `C1` era inalcancavel por construcao porque o piso de 10 servia de admissibilidade por `W` e de criterio de morte universal ao mesmo tempo; achado 3 obriga a marca da guarda em `W = 0,5d` em toda tabela; a explicacao rival mede que duas das sete janelas sao mais curtas que a granularidade de lote do fluxo, que e a razao estrutural de `n` pequeno |  |
| RC-T-072 | research/revisoes/RC-T-072-os-14-fechamentos-que-acendem-o-alarme-ao-vivo-tem-mediana-0.md | bfb7da09fbbb1de04a2635dcb480d6f082b739030121d075dac5cb96edcd7ddf | parecer **BLOQUEANTE** e ABERTO contra `RES-T-072`, a entrega de onde vem o piso de 10. Entra porque omitir bloqueante aberto contra fonte usada seria a omissao que `OP-367` mediu |  |
| research.ferramentas.retrospectiva | research/ferramentas/retrospectiva.js | 86fbc6b3e3dd6faa6531f4142fca17a213c0cc95ffe46b880d6a66c8d0767797 | LEITURA, nao alvo e nao programa: `LIMIARES`, `medirVazao`, `janelaRecenteDias` e o gatilho publicado — o que `media_recente_horas`, `passagens` e `vazao.gargalo` significam no codigo vivo que herdaria esta decisao. NAO carregavel: `OP-394`, os cinco `require` relativos estao fora do bundle. NAO executar (grava projecao) |  |
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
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
| PROP-T-114 | research/tarefas/T-114/outbox/propostas.md | 75a5980e800e5cdddd15d413a9e28d6fd277514c896a07a195c5ba6630b60978 | o texto integral da proposta que virou T-116, escrita pelo executor de T-114 e confirmada por agente-2. Serve a duas conferencias: (a) que o titulo, o objetivo e o criterio de morte de tarefa.md sao identicos por igualdade de string ao bloco da proposta, isto e, que nada foi truncado (OP-138); (b) que a contradicao prefixo/sufixo declarada acima ja estava na PROPOSTA e nao foi introduzida pelo fluxo. Linha 45 do arquivo |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/*/eventos/ (cadeia viva) | congelada em `cadeia_congelada.csv` (`af09e376...`), que e a UNICA entrada autorizada do replay. Ler a cadeia viva daria um corpus diferente do que T-114 mediu e destruiria a comparabilidade celula a celula |
| research/ferramentas/tarefas.js e os 5 `require` relativos de retrospectiva.js | `OP-394`: o congelamento nao fecha os `require` relativos, e `retrospectiva.js` entra so como LEITURA, nunca como programa. Carrega-los nao serviria a nenhuma medicao desta tarefa e engordaria o bundle sem objeto |
| research/tarefas/T-107/outbox/codigo/estatistica.js | instrumento de `Q`, nao de `A`. A definicao normativa de `Q` que o ground truth exige esta em `RES-T-107` secao 1.3 e a implementacao esta em `calcularQ`/`quantil7` do instrumento congelado de T-114 |
| research/tarefas/T-113/outbox/codigo/reconciliacao.js | instrumento da reconciliacao `Q` x `C2`, objeto de T-113. T-116 nao mede `C2` |
| research/tarefas/T-115/outbox/codigo/perturbar-argmax.js e tabelas/medicao.txt | instrumento e saida da perturbacao de `0,05 h` sobre `Q`. `RES-T-115` entra e basta: T-116 nao refaz esse teste e esta proibida de transferir o resultado dele de `Q` para `A` |
| research/tarefas/T-107/outbox/tabelas/ordenacoes.txt e T-113/outbox/tabelas/ordenacoes_c2.txt | tabelas de ordenacao por `Q` nas grades definidoras. As ordenacoes que T-116 precisa sao por `A` e nas 25 grades, e nenhuma das duas esta publicada |
| research/oportunidades/OP-*.md | as oportunidades citadas nestas Instrucoes (`OP-118`, `OP-133`, `OP-138`, `OP-179`, `OP-336`, `OP-367`, `OP-394`, `OP-445`, `OP-446`, `OP-448`, `OP-450`, `OP-458`, `OP-074`, `OP-093`) entram por ID e pelo que este manifesto declara delas, nao pelo arquivo. Sao 14 arquivos que nao acrescentam medicao; o que cada uma obriga esta escrito acima em prosa |
| research/tarefas/T-116/eventos/ e tentativas.jsonl | historico operacional da propria tarefa. Nao e insumo cientifico, e le-lo durante a etapa 1 nao muda nenhuma medicao |
| research/tarefas/T-114/bundle/ (contexto.md, instrucoes.md, prova-contexto.md) | o bundle de T-114 contem os mesmos artefatos ja congelados aqui, mais as transcricoes que o portao antigo obrigava. Incluir os dois lados seria duplicar 279 kB de contexto e criar duas copias da mesma fonte no mesmo bundle |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
