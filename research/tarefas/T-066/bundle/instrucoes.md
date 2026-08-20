---
id: bundle:17ddf123-992e-4b83-b4e0-a30fb214f7ac:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:17ddf123-992e-4b83-b4e0-a30fb214f7ac
---

# Instrucoes

Proposta pelo executor de T-055, confirmada por agente-1. Motivo declarado: T-055 mediu a forma de registro e declarou explicitamente que nao mediu se as linhas sao factualmente erradas nem abriu nenhum artefato, porque nenhum deles estava no bundle; sem essa medicao a pratica (a) chega ao dono com o tamanho do passivo mas nao com o custo de consertar CRITERIO DE MORTE: falha se para 6 ou mais das 8 um consumidor for achado trivialmente nos artefatos, porque entao o defeito e de redacao e nao de dado inerte, e a pratica (a) proposta por T-055 estaria mirando o alvo errado NAO promover claim e nao escrever em obsidian/.

### Montagem — o que foi congelado, e por que passa dos tres arquivos que a tarefa nomeia

O objetivo manda **abrir os artefatos citados** por oito linhas do `REGISTRY`: `C-013`, `C-020`,
`C-021`, `C-040`, `C-043`, `C-045`, `C-050` e `C-078`. A primeira coisa que esta montagem mediu e
que **so tres das oito citam artefato** (Conflito 2). Congelar so esses tres deixaria cinco linhas
sem nada para abrir, e a tarefa morreria por construcao — nao por medicao.

Entao o bundle traz, para **cada** uma das oito, o que existe: o registro autoritativo, a fronteira
que a hospeda, o artefato nomeado quando ha, e os candidatos a **consumidor** que a varredura por
termo tecnico exato alcancou. Cada arquivo tem motivo escrito na coluna `finalidade` da tabela de
Arquivos. Nenhum entrou por conforto.

**O que a tarefa pergunta, escrito sem ambiguidade:** para cada linha, existe artefato que **usa** o
dado registrado — teorema, passo de prova, secao de preprint, ID de claim ou artefato a jusante — e
que a linha simplesmente nao nomeia? Isso e diferente de existir artefato que **produz** o dado, que
e a pergunta que `AUD-REGISTRY-79` ja respondeu para os 79 claims e que esta congelada aqui para
**nao ser remedida**.

Por fronteira:

- **`C-013` (F-02)** — a linha nao cita arquivo. Entram os tres `resultados_m2_ec_*` (14/mai, 16/mai,
  e o `logdetrend` de 17/mai que se declara *"Documento base para o claim C-013"*), os dois `.cpp`
  que produzem e consomem o `0.894` (`m2_ec_fast.cpp`, `m2_ec_logdetrend.cpp`), o `LOG_PESQUISA.md`
  da pesquisa e o `TIMELINE.md`;
- **`C-020` (F-03)** — a linha diz *"3 frentes unificadas"*. Entram `np_cm_transition.cpp` (o
  artefato que `T-009` localizou e que a linha **nao** cita), o resultado datado do mesmo dia, e
  `unificacao_3frentes.cpp`, o unico arquivo do corpus cujo nome afirma a unificacao de tres frentes;
- **`C-021` (F-03)** — a linha diz *"4 pilares (espectral, roda, curvatura, Ihara PNT)"*. Entram
  `C-021_isomorfismo_crivo_clique.md` (o documento que leva o ID no nome), `ISOMORFISMO_PRIMO_CLIQUE.md`
  do lado do lab, `ihara_zeta_pnt.cpp` (o quarto pilar como programa) e a pasta textual inteira de
  `complexidade_np_bacias_crt/`, incluindo o `draft_artigo_fase1.tex` — secao de artigo e uma das
  formas de consumidor que a propria pratica (a) aceita por nome;
- **`C-040`, `C-043`, `C-045` (F-05)** — `C-040` e `C-043` citam `.cpp` e os dois estao aqui;
  `C-045` diz *"Compilacao de testes"* e nao cita nada. Entram sete documentos de `teoria_rh/` e dois
  de `ponte_mat_cs/` — inclusive `compilado_resultados_teoria_rh_2026-05-15.md`, o unico documento do
  corpus que cita as tres juntas;
- **`C-050` (F-06)** — a linha diz *"Artigo 799 linhas"*. A fronteira inteira cabe: os **quatro**
  arquivos textuais de `primos_gaps/` estao congelados, entre eles o artigo (Conflito 3);
- **`C-078` (F-09)** — a linha cita `pattern_search.js`, que esta aqui, e junto vem
  `complexity_analysis.js`, porque `OP-105` mede que o `1,17` de `C-081` sai da tabela P7 do
  **primeiro** e nao do segundo. Essa e a cadeia de consumo mais concreta que o corpus tem para
  qualquer uma das oito, e ela **nao** esta escrita na linha de `C-078`.

Entram ainda tres transversais — `analise_claims_fronteiras.md`, `COMPILADO_RESULTADOS_2026.md` e
`ROADMAP.md` — porque consumidor que cruza fronteira so aparece neles. O `ROADMAP.md` custa
119.992 B e entra por medicao: a linha de `OP-028` declara *"Integra pair correlation S2(d) (C-033)
com as bacias compostas (C-050/C-051)"*, que e consumidor a jusante de `C-050` existindo fora da
linha. Sem ele, a resposta para `C-050` seria "nao achei", e ausencia por corpus recortado e
exatamente o defeito que `OP-074`, `OP-093` e `OP-253` mediram tres vezes.

**Do lado `research/`, seis entregas entram para que voce NAO refaca trabalho feito.** `T-008` ja
abriu `auditoria_r_crivo.cpp` e reprocessou os vetores das linhas 63-64 fora do C++. `T-009` ja
localizou o artefato de `C-020` e declarou o que ficou pendente. `AUD-REGISTRY-79` ja mediu a
pergunta vizinha nos 79 claims, com errata. `T-055` e o `RC-T-055` sao a montante imediata. Isso
esta aqui por `OP-027` e `OP-196`: o executor de `T-032` concluiu que um artefato nao existia
enquanto a entrega que o localizava estava no repositorio ha dois dias.

### Portao de precedencia — `C-013` esta declarado RETRATADO, e a montagem seguiu

Medido nesta montagem por **identificador e termo tecnico exato**, nao por tema, e nao por lista de
grafias — `OP-074`, `OP-093` e `OP-253` mediram tres vezes que lista de grafias produz negativo
falso:

- `legacy/brain/fronteiras/F-02_curvas_elipticas.md`, front matter: `retracted: [C-012, C-013]`, e a
  linha 30 escreve `C-013` riscado com o texto *"theta_EC = 0.894 mede GRH"* — RETRATADO;
- `legacy/brain/REGISTRY.md:22` (bloco da fronteira F-02): *"Claims retratados: C-012, C-013 (R-09,
  R-10)"*;
- `legacy/brain/REGISTRY.md:101`, a linha do claim, traz status de **atencao**, nao de retratado, e o
  texto e outro: *"theta_EC(Soma a_p/sqrt p, detrend linear) = 0.894"*;
- `legacy/brain/.research/RETRACTIONS.md:15` — `R-10` retrata *"theta_S1=0.363 confirma GRH via soma
  convergente"*, com alvo `m2_generic_run.cpp`. **`R-10` nao nomeia `C-013`**: quem faz a ligacao e
  a prosa da fronteira, nao o ledger de retratacoes;
- as outras sete linhas: nenhuma aparece em `RETRACTIONS.md` nem na secao 3 do `REGISTRY`. `C-043`
  tem vizinhanca de retratacao (`R-07` retrata *"Gaps seguem GUE"* citando `C-051`), e isso ja esta
  enfileirado em `OP-177`; a linha de `C-043` em si nao esta retratada.

O papel `montador-contexto` secao 2 manda nao montar tarefa que **afirme novidade** sobre tema que
toca claim retratado. **A montagem seguiu, e a razao esta escrita aqui para ser contestada:** `T-066`
nao afirma novidade nenhuma. Ela decide, por leitura de texto congelado, se existe consumidor
identificavel do dado de cada linha. Nenhum veredito sobre consumidor promove, restaura ou
enfraquece a retratacao de `C-013`.

**O que isso obriga voce a fazer: o `resultado.md` fala de consumidor, de artefato e de forma de
registro — nunca do merito de `C-013` nem da correcao de `R-09`/`R-10`.** Se a medicao sugerir
qualquer coisa sobre a retratacao estar certa ou errada, isso e achado para `oportunidades.js`, nunca
conclusao na entrega.

Busquei tambem pelo termo tecnico da propria tarefa e nao pelo tema: `grep -rlF consumidor` sobre
`legacy/` e `research/`, fora de `bundle/`, devolve **33 documentos**, e **nenhum** deles mede
consumidor de linha de claim — os que existem falam de consumidor de campo de ferramenta (`OP-108`,
`OP-139`) ou de consumidor no sentido da migracao. O precedente mais proximo e `OP-013`
(**encerrada**), que mediu a assinatura espelhada: *23 claims apontam para uma fronteira cujo
documento nao os lista*. Ela esta congelada aqui. Ausencia de precedente **nao** prova
originalidade, e esta declarada em vez de calada.

### Conflito 1 — as oito linhas nao sao um conjunto homogeneo, e ha parecer BLOQUEANTE ABERTO contra a entrega que as produziu

`RC-T-055` esta `aberta` e `bloqueante` contra `T-055`, a entrega que produziu as oito. O achado 2
mede, com um `grep` de uma linha sobre as cinco palavras que a propria secao 4 de `T-055` nomeia,
que o conjunto se parte em dois:

| classe | linhas | como entra |
|---|---|---|
| rotulo **textual**, gate satisfeito como escrito | `C-020` (*governa*), `C-043` (*assinatura*), `C-050` (*seguem*) | grep direto |
| rotulo textual limitrofe | `C-045` (*"validadas sem violacoes"*) | leitura |
| entram so por **inferencia** sobre o que o numero significa | `C-013`, `C-021`, `C-040`, `C-078` | leitura |

O caso agudo e `C-040`: **nenhuma** das palavras de rotulo aparece na linha dela, e ainda assim a
secao 8 de `T-055` a escolhe como a linha que dispensa julgamento.

**Isto nao muda o seu objetivo, e muda o que a sua contagem significa.** O criterio de morte de
`T-066` conta *6 ou mais das 8*. Se as oito nao sao um conjunto homogeneo, um `6/8` agregado esconde
qual metade produziu o numero. **Reporte a contagem partida nas duas classes, alem do agregado que o
criterio pede.** Nao redefina o criterio — ele esta pre-registrado e vale como esta; acrescente a
particao ao lado dele.

**O parecer bloqueante nao bloqueia esta tarefa**, e a distincao importa: ele bloqueia a promocao de
`T-055`, e `T-066` nao promove nada. Mas ele **e** a razao pela qual a lista das oito e insumo, e nao
verdade estabelecida.

### Conflito 2 — "os artefatos citados" nao tem referente para cinco das oito

Medido linha a linha sobre o `REGISTRY.md` congelado:

| ID | linha | coluna Evidencia, verbatim | nomeia artefato? |
|---|---:|---|---|
| `C-013` | 101 | Drift residual e logaritmico | **nao** |
| `C-020` | 116 | 3 frentes unificadas | **nao** |
| `C-021` | 117 | 4 pilares (espectral, roda, curvatura, Ihara PNT), 8 Paley Ramanujan | **nao** |
| `C-040` | 162 | `termometro_m2.cpp` | sim |
| `C-043` | 165 | `auditoria_r_crivo.cpp` | sim |
| `C-045` | 167 | Compilacao de testes | **nao** |
| `C-050` | 174 | Artigo 799 linhas | **nao** (localizador indireto: contagem de linhas) |
| `C-078` | 127 | `pattern_search.js`, 5 primos (P13..P41) | sim |

**Tres de oito.** Isto bate com `AUD-REGISTRY-79`, que mede F-03 e F-06 **inteiras** sem localizador
e 27 dos 79 sem localizador nenhum, e nao e novidade desta montagem — e o estado do registro.

**Consequencia para voce, e ela e o ponto todo da tarefa:** para cinco linhas, *"abrir o artefato
citado"* nao e uma instrucao executavel, porque nao ha artefato citado. O que existe e um **conjunto
de candidatos**, congelado aqui com o motivo de cada um na coluna `finalidade`. Decidir se um
candidato e o consumidor do dado, ou apenas vizinho tematico, **e a medicao**. Se voce nao conseguir
decidir para alguma linha, diga isso e diga por que — indecidivel medido vale mais que consumidor
inferido.

### Conflito 3 — "Artigo 799 linhas" e o artigo tem 798 nesta copia

`C-050:174` registra como evidencia *"Artigo 799 linhas"*. O unico artigo da fronteira F-06 e
`legacy/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md`, congelado aqui com
`sha256 23e2fc7e...` e 35.980 B. `wc -l` devolve **798** nesta copia.

Um por um: `wc -l` conta terminadores de linha, e um arquivo sem quebra final le uma linha a menos
que o numero de linhas visiveis. **Nao decidi**, e nao e escopo desta montagem. Registro porque a
diferenca decide se o localizador indireto de `C-050` resolve exatamente ou nao, e voce vai precisar
tocar nisso: **conte nos bytes congelados e diga o metodo de contagem**, em vez de repetir 799 ou 798
sem dizer como contou.

### Conflito 4 — as OITO fronteiras apontam a pasta de artefatos para um prefixo que nao existe

O front matter de cada documento de fronteira tem `pasta_legado`. Conferido contra o disco nesta
montagem com `test -e`, na raiz e sob `legacy/`, nos 8 documentos de `legacy/brain/fronteiras/`
(F-08 nao tem documento la, e por isso o denominador e 8):

| fronteira | `pasta_legado` declarada | existe? |
|---|---|---|
| F-01 | `legado2/pesquisas/uniformidade_tensorial_vaughan/` | **nao** — `legado2/` nao existe |
| F-02 | `legado2/pesquisas/primos_curva_eliptica/` | **nao** |
| F-03 | `legado2/pesquisas/complexidade_np_bacias_crt/` | **nao** |
| F-04 | `legado2/pesquisas/ponte_mat_cs/` | **nao** |
| F-05 | `legado2/pesquisas/teoria_rh/` | **nao** |
| F-06 | `legado2/pesquisas/primos_gaps/` | **nao** |
| F-07 | `labs/bitcoin_puzzle/` | **nao** |
| F-09 | `labs/ramsey_paley_clique/` | **nao** — o lab esta em `labs_archive/` |

**Zero de oito resolvem**, e as cinco que hospedam as suas oito linhas estao todas aqui dentro. A
secao 1 do `REGISTRY` repete a grafia errada de F-09 ao declarar, para F-03, o artefato
`labs/ramsey_paley_clique/`.

**As pastas reais estao congeladas neste bundle** sob `arquivos/legacy/...`, e a tabela de Arquivos
diz o caminho verdadeiro de cada uma. Isto e limite do registro e nao seu: **nao gaste rodada
procurando `legado2/`**, e nao trate a ausencia dele como evidencia de que o artefato nao existe.

`OP-170` e `OP-233` medem uma metade disto — o rename `obsidian/ -> legacy/` que deixou 20 de 21
tarefas vivas citando prefixo morto. O `legado2/` e uma **terceira** grafia, anterior as duas, e nao
estava enfileirada em lugar nenhum. **Esta montagem a registrou em `OP-299`** com a tabela acima:
nao a reporte como achado novo.

### Conflito 5 — `F-03` nao lista `C-021`, e os dossies de `research/` foram preparados contra outro `REGISTRY`

Dois defeitos de registro que alcancam as oito e que voce vai encontrar:

1. **`F-03_np_bacias_crt.md` tem `claims: [C-020]` no front matter.** `C-021` nao aparece, embora a
   secao 1 do `REGISTRY` liste `C-020, C-021, C-074 a C-081` como confirmados de F-03. Esta e uma das
   23 instancias que `OP-013` mediu e **encerrou**. Nao a reporte como achado novo; use-a como o que
   ela e: a fronteira nao e lugar confiavel para procurar consumidor de `C-021`;
2. **os dossies `research/evidencias/brain/C-0NN/evidencia.md` nao entram neste bundle**, e o motivo
   esta nas Exclusoes. Vale saber o que eles diriam: para `C-021`, `C-040`, `C-045`, `C-050` e
   `C-078` existe dossie preparado, e a secao *"Evidencia registrada no legado"* de cada um
   **copia a mesma celula do `REGISTRY`**, sem acrescentar consumidor. Alem disso os cinco carregam
   `legado_registry_sha256: 036c032f...`, e o `REGISTRY` congelado aqui e `6b62cde3...`: foram
   preparados contra outra versao. `C-013`, `C-020` e `C-043` **nao tem dossie** — sao tres dos nove
   que `AUD-REGISTRY-79` secao 4 lista.

### Proveniencia — o limite conhecido deste congelamento

Os bytes congelados sao os de **hoje**. As oito linhas datam de maio de 2026 (`T-055` secao 7.3
mediu isso: as dez do passivo sao todas de maio, sem excecao) e o baseline versionado do repositorio
e de 2026-07-14, **posterior** as corridas que produziram os numeros. `OP-153` mede exatamente essa
lacuna. Nenhuma afirmacao desta entrega pode ser sobre a versao que existia quando a linha foi
escrita, e nenhum arquivo aqui traz marca temporal de maio.

`OP-113` mede o risco vivo de fonte legada mudar entre o plano e o congelamento. Esta montagem
recalculou os `sha256` no mesmo passo do `build`; se algum divergir, o `build` para com
`HASH_MISMATCH` e nao produz bundle silenciosamente errado.

### Modelo nulo e criterio de morte (papel `montador-contexto` secao 4)

`T-066` **nao propoe estatistica candidata** — ela nao ajusta curva, nao mede correlacao e nao
produz numero cujo sentido dependa de comparacao com sorteio. Mede presenca ou ausencia de
consumidor identificavel em corpus congelado. A exigencia de medir em >= 1 modelo nulo, na secao 4
do papel, **nao se aplica**, e isto esta escrito para ser contestado em vez de ficar implicito.

O que a secao 4 exige e exigivel aqui **esta satisfeito por pre-registro**: o criterio de morte veio
com a tarefa, escrito antes de qualquer artefato ser aberto, e esta no front matter da `tarefa.md`
congelada e nas Instrucoes acima — *falha se para 6 ou mais das 8 um consumidor for achado
trivialmente nos artefatos*.

**Duas palavras dele decidem a entrega e nao estao definidas em lugar nenhum: `trivialmente` e
`consumidor`.** Nao posso defini-las por voce — definir criterio depois de ver o resultado nao e
criterio, e definir por voce seria eu escolhendo o veredito. O que a montagem pode fazer, e faz:
**declare no `resultado.md`, ANTES de abrir o primeiro artefato, o teste operacional que voce vai
usar para as duas** — e depois nao o mude. A pratica (a) de `T-055` secao 6.1 da o vocabulario que o
dono ja viu (*teorema, passo de prova, secao de preprint, ID de claim ou artefato a jusante; vale o
localizador, nao a area tematica*); usa-lo torna a sua contagem comparavel com a dela.

### Saidas — a allowlist deste bundle e maior que o padrao

`T-055` secao 9 registra que os dois scripts dela (`varredura.sh`, `classificar.sh`) **nao foram
gravados** porque a outbox autorizava apenas `resultado.md` e `propostas.md`, e que "quem reproduzir
os recria dos comandos". Isso e reprodutibilidade por reconstrucao, e `RC-T-055` achado 4 mediu o
custo: a tabela de grafias da secao 3 dela **nao e reproduzivel**.

Esta montagem amplia a allowlist para fechar essa porta, usando a faculdade que `OP-251` mede que o
montador tem:

- `resultado.md` — obrigatoria;
- `propostas.md` — opcional;
- `codigo/varredura.js` — opcional. **Se voce escrever qualquer script para varrer os artefatos
  congelados, grave-o aqui.** Nao o descreva em prosa;
- `tabelas/saida_varredura.txt` — opcional. A saida bruta do script acima.

`OP-179` mede que a allowlist vive em `bundle/outbox/MANIFESTO.md` e a entrega e resolvida em
`outbox/`: **escreva em `research/tarefas/T-066/outbox/`**, nao dentro de `bundle/`.

### O seu papel NAO esta em `bundle/papel.md`, e voce precisa saber disso antes de comecar

`OP-143` mede que `bundle/papel.md` e um ponteiro de 312 B em todos os bundles, enquanto o papel do
montador promete o arquivo do papel **integral**. O `agente-cientifico.md` real tem 7.484 B e chega
por `bundle/arquivos/research/governanca/papeis/agente-cientifico.md`. **Leia o de `arquivos/`.**

### Esta montagem foi feita por um ator so, e sem lease na faixa `montando_contexto`

`OP-232`, `OP-267` e `OP-295` medem tres vezes o mesmo defeito: `despertar --reservar` nao tranca a
faixa de montagem, e duas chamadas serviram a mesma ordem a atores diferentes — em `T-084`,
`agente-3` e `agente-1` escreveram o mesmo `manifesto-montagem.md` na mesma rodada e a tabela de
Arquivos saiu com 8 caminhos duplicados, que o `build` recusa com `INVALID_MANIFEST`.

Registro para quem auditar: `research/tarefas/T-066/lease/` esta **vazia**, esta montagem foi feita
inteira por `agente-1` em uma rodada, e a tabela de Arquivos abaixo tem caminhos unicos por
construcao — o `build` recusa duplicata. Se um segundo `manifesto-montagem.md` aparecer com outro
`id: montagem:T-066:...`, ele nao e continuacao deste.

### `propriedade.md` foi excluido de proposito, e a resolucao esta escrita aqui

`research/migracao/propriedade.md` pesa **188.923 B** — 19% do teto de contexto. `OP-175` mediu o
custo em `T-063` (44,5% do bundle, e o executor o leu como ausente) e `OP-103` mediu a contradicao
entre o comentario do conserto e o que os bundles realmente contem. Nesta montagem ele **nao entra
em `arquivos/`**, e o espaco liberado paga o `ROADMAP.md`, que carrega consumidor medido.

Resolver propriedade e trabalho do montador, nao seu, e o resultado dele e este:

| entidade | fase em `propriedade.md` | lado autoritativo |
|---|---|---|
| `C-021`, `C-040`, `C-045`, `C-050`, `C-078` | `preparada` | **legado** (`legacy/`) — o dossie de `research/evidencias/brain/` **nao** e autoritativo e por isso nao entra |
| `C-013`, `C-020`, `C-043` | ausentes do manifesto | **legado**, com certeza: entidade que nunca comecou a migrar |
| `SRC-BRAIN-REGISTRY`, `SRC-BRAIN-STATE`, `SRC-BRAIN-RETRACTIONS`, `SRC-BRAIN-ROADMAP` | `legado` | **legado** |
| as **17** entidades `PSQ-*` congeladas aqui | `validada` | **legado** — a linhagem de `research/linhagens/psq/` **nao** entra |
| as outras **28** fontes de `legacy/` deste bundle (as cinco `F-0N`, os sete `.cpp`/`.js`, `analise_claims_fronteiras.md`, `TIMELINE.md`, `INDEX.md`, `COMPILADO_RESULTADOS_2026.md` e os demais) | **ausentes** do manifesto | **legado** por ausencia, e o caminho pedido esta sob `legacy/` — resolucao, nao falha (`OP-025`) |

Os `sha256` das **21** entidades registradas — 17 `PSQ-*` mais os quatro `SRC-BRAIN-*` — foram
conferidos contra a coluna de hash de `propriedade.md` nesta montagem: **21 de 21 conferem**.
Nenhuma entidade entra pelos dois lados, e por isso nao ha dual-write neste bundle.

### Regra geral

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
