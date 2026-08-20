---
id: montagem:T-066:bdfa1c9d-7cb9-4b21-88a3-b83cf352b1b4
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-20
atualizado_em: 2026-08-20
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-066
papel: agente-cientifico
tarefa_sha256: 6f718dd88bfef783c76750269d092e6f3d5c42e403a875c9170cec21809df775
outbox: [resultado.md]
outbox_opcional: [propostas.md, codigo/varredura.js, tabelas/saida_varredura.txt]
---

# Plano automático de contexto — T-066

## Instrucoes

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

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| SRC-BRAIN-REGISTRY | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | fonte cientifica autoritativa |
| SRC-BRAIN-STATE | legacy/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |
| SRC-BRAIN-RETRACTIONS | legacy/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |
| research.manifesto | research/MANIFESTO.md | bd653976788a6836a9930af55b3a951609d752e89f1e9ecb7dca0391d1c6b653 | perfil normativo e papel |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | c0eae04d9ac7282f204d5297631b5d9852fe181d8d4326cd82420301aa053ae1 | perfil normativo e papel |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 66a2fc0d49eca0ff1044cb763f7f240fbc4e929ec5138ff223935dcad9562864 | perfil normativo e papel |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | e25943cc318d37432232b54c1267618fba901361c8872294c8dded4ce8d95732 | perfil normativo e papel |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | 7d48ba5dcc613a7e44342ae89e4d8f56b92d2254e5de90b935cf7866b6f3d4ff | perfil normativo e papel |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 9307acc851c8af6a953d9ee21d039e852db83277c9794731b9420b713bbc3566 | perfil normativo e papel |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | efe2bff40086d9312a1d738f4ad499511d849bc53113ee449210d07e53a26aea | Wikilink normativo de research/MANIFESTO.md |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 4e13b60ae68558cfb33ed00454b57d32c3043a1b0bdebc4009afebc5e756d752 | Wikilink normativo de research/taxonomia/aliases-legado.md |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | 7e364f1de1d13adbb8a73a57644fdd9df9e02a319635e943443ddb3b2813f68b | Wikilink normativo de research/schemas/documento.schema.md |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | bda68d6995a32d8af2aef074bed80ca0511d4bb70dbaf75500b43624fa8f1f46 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 8300a069361cbc58cafab342abb04694231f0500090b232aa61a5e51b26cf293 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 590023eadeed99f379fc7a74f02ebf7fe3fece9dcdc6c9fb8f92c1ffce2c48e4 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | 6107f18ff7e9f251bfda77aab1bdd6710c756fa4625070c65fc77d3ae940ab92 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | 8a8ef817dc9a4a82af63a6b80cda92f944c39e5eba02f8236f4673393e5f2043 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |
| SRC-BRAIN-INDEX | legacy/brain/.research/INDEX.md | 8dcabef294108ecc6f6ac4ff05ef25c2b3c99b7ca84d2255b45649ed4506a001 | indice do acervo .research; cita C-020, C-040, C-045 e C-050. Candidato a consumidor de indice, nao de uso |
| F-02 | legacy/brain/fronteiras/F-02_curvas_elipticas.md | 9dc44baf573f0e3f93f9629ced987ba9234aee10eedcf5d12e99744df9d67ae7 | a linha 30 escreve C-013 riscado com o texto theta_EC = 0.894 mede GRH - RETRATADO, enquanto a linha 101 do REGISTRY traz status de atencao. Fronteira que hospeda C-013 |
| F-03 | legacy/brain/fronteiras/F-03_np_bacias_crt.md | a690d0312767916abaedfaf6114801ee198ecc56035545a37d12fd19ba043dec | fronteira que hospeda C-020 e C-021. 718 B, a menor das cinco: o documento de fronteira mais curto e o que hospeda as duas linhas que AUD-REGISTRY-79 mede como 2 de 2 sem localizador |
| F-05 | legacy/brain/fronteiras/F-05_teoria_rh.md | 36878dfb566bef5ce682170e82e6e9b08b2ff6f2e9dfcf5cfbd7ac41061362b7 | fronteira que hospeda C-040, C-043 e C-045; declara 6 equivalencias validadas, a mesma frase que e a evidencia de C-045 |
| F-06 | legacy/brain/fronteiras/F-06_primos_gaps.md | 817200d471bf21ca71b6dcfe1c6e6353beb4ae2c26e856b36828f69dcc5c405a | fronteira que hospeda C-050; o campo Proximos passos diz integrar com pair correlation S2(d), candidato a consumidor |
| F-09 | legacy/brain/fronteiras/F-09_algebra_aritmetica_cliques.md | b51df8395aa9611a1aab5c4be40ff79f977e842f5227105e4f9b5732aac1200b | fronteira que hospeda C-078 |
| LEG-PMC-TERMOMETRO-M2-CPP | legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/termometro_m2.cpp | fc680ec88eef161199024c680f3f829e587742cbeb220328050b02b55856e552 | ARTEFATO NOMEADO na coluna Evidencia de C-040. Um dos tres, de oito, que a tarefa manda abrir e que existe com o nome citado |
| LEG-PMC-AUDITORIA-R-CRIVO-CPP | legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/auditoria_r_crivo.cpp | 2bfe78f80c03327b0b581b77940c50e8a4573e1c0bb302d027ff214252ac9782 | ARTEFATO NOMEADO na coluna Evidencia de C-043. Os vetores Rc e xp das linhas 63-64 sao a fonte que T-008 reprocessou fora do C++ |
| LEG-RPC-PATTERN-SEARCH-JS | legacy/labs_archive/ramsey_paley_clique/src/pattern_search.js | ee3ee0916f4c7a1a9018f0c3b9ea415339458bc20b322b7f2eafc3bf6f1e3a11 | ARTEFATO NOMEADO na coluna Evidencia de C-078. OP-105 mede que a tabela P7 dele e a origem real do 1,17 registrado em C-081: consumidor identificado do dado de C-078, e ele nao esta escrito na linha |
| PSQ-RESULTADOS-M2-EC-LOGDETREND-2026-05-17 | legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_2026-05-17.md | d0eaecbc0d3ef217b76c504c9edc4b7449298f9b0f2440013981a95a9eb2e3d3 | o cabecalho declara Documento base para o claim C-013; a tabela de 4 metodos parte do LINEAR 0.893 para chegar ao LOG 0.547. Candidato forte a consumidor de C-013 |
| PSQ-RESULTADOS-M2-EC-2026-05-16 | legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md | 26ed0e49ac92aa1729288bbd3170e08abdc93c188f5ec87a511ca18715a4d2ae | as linhas 47 e 50 atribuem theta_detrended 0.894 a m2_ec_fast.cpp e o chamam de melhor resultado; a 61 usa 0.894 para prever theta_log |
| PSQ-RESULTADOS-M2-EC-2026-05-14 | legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-14.md | 3bcd27e773f61a61513d76a78b0ad639e151c5a6ae16daa219c0739edc8fd9c8 | as linhas 9 e 56 registram theta_EC 0.894 com detrend exato, na data que a linha de C-013 carrega (14/mai) |
| LEG-PCE-M2-EC-FAST-CPP | legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp | 4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e | o produtor do 0.894 segundo resultados_m2_ec_2026-05-16 linha 47. C-013 nao o nomeia: a linha nomeia so a prosa Drift residual e logaritmico |
| LEG-PCE-M2-EC-LOGDETREND-CPP | legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend.cpp | bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a | o programa que o documento base de C-013 nomeia na secao Arquivos; entra para que o consumidor candidato seja decidido por leitura de fonte e nao por qual documento se acredita |
| LEG-PCE-LOG-PESQUISA | legacy/brain/pesquisas/primos_curva_eliptica/LOG_PESQUISA.md | f65578820a015a75f5fdba9f9ae80ecea0630929b538ab2d914f0ef4e3372821 | a linha 36 registra a queda de 1.10 para 0.894 como Resultado Final; e tambem uma das dez ocorrencias de Lei do Ressonador (C-020) fora do REGISTRY |
| LEG-PCE-NP-CM-TRANSITION-CPP | legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp | 4b31ed530ad638c9f44a8ff67a5b4a9a21da529d0dbd6fb5fc37ccec6dfe1400 | o artefato que T-009 localizou para C-020 e que a linha de C-020 NAO cita. O cabecalho nomeia Frente B e Frente C, duas das tres que 3 frentes unificadas implica |
| PSQ-RESULTADOS-NP-CM-TRANSITION-2026-05-15 | legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md | 39a031f72f649c7a8d992218ab21f67f3b10d08b077c78e4b2bb58a78f553390 | o resultado datado do mesmo dia da linha de C-020 (15/mai) |
| LEG-RPC-UNIFICACAO-3FRENTES-CPP | legacy/labs_archive/ramsey_paley_clique/src/unificacao_3frentes.cpp | 487f6c9050c0d7b13aa390052b1de8af89b8edde7ba489ce4cd7ad8cb6eba535 | o unico arquivo do corpus cujo NOME afirma a unificacao de tres frentes, que e a evidencia literal de C-020. Cita C-021. Entra para que a frase 3 frentes unificadas tenha os dois candidatos e nao um so |
| PSQ-C-021-ISOMORFISMO-CRIVO-CLIQUE | legacy/brain/pesquisas/complexidade_np_bacias_crt/C-021_isomorfismo_crivo_clique.md | db298e8951ea1927490a696db362ae51ba6a8d3b576e8135952c1ad69f58d7cf | o documento que leva o ID de C-021 no proprio nome de arquivo: o candidato mais direto a consumidor existente porem nao escrito |
| LEG-RPC-ISOMORFISMO-PRIMO-CLIQUE | legacy/labs_archive/ramsey_paley_clique/ISOMORFISMO_PRIMO_CLIQUE.md | abd9312d55bc2b1316643c88d4cd5d7eff4923b73e745c6e605b2b4a620ce6c4 | a segunda exposicao do isomorfismo de C-021, do lado do lab; cita C-021 e Ihara |
| LEG-CNB-IHARA-ZETA-PNT-CPP | legacy/brain/codigo/pesquisas/complexidade_np_bacias_crt/codigo/ihara_zeta_pnt.cpp | f4e086628e5889beac035a1dc08ee7a3c723c47e14838490d6920637a9e996bf | o quarto dos 4 pilares que a evidencia de C-021 enumera (espectral, roda, curvatura, Ihara PNT), como programa |
| PSQ-COMPLEXIDADE-NP-BACIAS-CRT-RESUMO | legacy/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md | fe498dd27f33be3caf4e1e4a2efd6d5576e0209423a290dfeef9bd894f20d789 | resumo da pesquisa que a fronteira F-03 declara como artefato das duas linhas |
| LEG-CNB-LOG-PESQUISA | legacy/brain/pesquisas/complexidade_np_bacias_crt/LOG_PESQUISA.md | 5948495c2bdb9d95d6970d7b85d79726bc8316835567042419f5f7e8a85642d2 | log da mesma pesquisa |
| LEG-CNB-ROADMAP-PROXIMOS-PASSOS | legacy/brain/pesquisas/complexidade_np_bacias_crt/ROADMAP_PROXIMOS_PASSOS.md | a4d98e011f4f9713bf58aa233e1207f9219d9d8e51d21a5eeb8255cba5c26560 | proximos passos da pesquisa de F-03: onde um consumidor a jusante de C-020 ou C-021 apareceria se existisse |
| LEG-CNB-README | legacy/brain/pesquisas/complexidade_np_bacias_crt/README.md | 5ae95f5abd86536331ac9766ea29f9a654c3b3f7fe8488c132ca052efc737bc1 | porta de entrada da pesquisa de F-03 |
| LEG-CNB-DRAFT-ARTIGO-FASE1 | legacy/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex | 3f2acbd1f1677a3f487c75f4ab1714875a027cd25b51659ebcd130d8447f06a8 | o rascunho de artigo de F-03. Secao de preprint e uma das formas de consumidor que a pratica (a) de T-055 aceita por nome |
| PSQ-COMPILADO-RESULTADOS-TEORIA-RH-2026-05-15 | legacy/brain/pesquisas/teoria_rh/compilado_resultados_teoria_rh_2026-05-15.md | c13bf897bd0dacb0c77fc7b7ba13489cc64cdb9bbb50554a39263ce46ed2f5ca | o unico documento do corpus que cita C-040, C-043 e C-045 juntos |
| PSQ-TEORIA-RH-RESUMO | legacy/brain/pesquisas/teoria_rh/RESUMO.md | 4254576d7225857d0f4533ef8e403c8680cf88cf91632bfd76dc89a842cbb7f5 | resumo da pesquisa que F-05 declara como artefato das tres linhas |
| PSQ-RH-TERMOMETRO-ESPECTRAL | legacy/brain/pesquisas/teoria_rh/rh_termometro_espectral.md | 09fc51ac24d54c458622c67b5379a637d38fa45a3d43f90462575ffa428ee823 | o documento do termometro, o objeto que termometro_m2.cpp implementa e que C-040 mede |
| LEG-TRH-COMPILADO-DESCOBERTAS | legacy/brain/pesquisas/teoria_rh/compilado_descobertas_rh.md | bcfc8e5c2e9db253de1321e530462cf83fc473824b3c1d9d3fe20a75435510a3 | compilado de descobertas de F-05 |
| LEG-TRH-DOCUMENTO-FINAL-UNIFICADO | legacy/brain/pesquisas/teoria_rh/rh_documento_final_unificado.md | b78bc901ebf807eff0722251b52268e113ddfbfb8cc677305a3a558cf220ba15 | o documento final unificado de F-05: onde as 6 equivalencias de C-045 seriam enumeradas se estivessem escritas em algum lugar |
| PSQ-SPRINT1-RESULTADOS-VERIFICACAO | legacy/brain/pesquisas/teoria_rh/sprint1_resultados_verificacao.md | 657f54fde6dc91e7a6e4391b8999accf5add239e44bf191d4b001d8e921d8585 | resultados de verificacao de F-05, candidato ao Compilacao de testes que a evidencia de C-045 nomeia sem localizar |
| PSQ-LOG-PESQUISA | legacy/brain/pesquisas/teoria_rh/LOG_PESQUISA.md | f762d212eb0ad8cb1f6f069b15504d364b52a4736e28f530af2ffee48fc30e37 | log de pesquisa de F-05, o maior documento da fronteira que hospeda tres das oito linhas |
| PSQ-17-FATOS | legacy/brain/pesquisas/ponte_mat_cs/17_fatos.md | 3cc43c39321e417d3d94fb01d348676ec84fcc81dfd5b57b8be636c481eca3c1 | documento de F-04, a fronteira onde os DOIS scripts nomeados por C-040 e C-043 fisicamente moram. Cita 6 equivalencias |
| PSQ-REVISAO-COMPLETA | legacy/brain/pesquisas/ponte_mat_cs/revisao_completa.md | bb822e0a540fce3283736cff7e21424b62407e3c50ca1378aefb7b4ebdf3f834 | revisao da pesquisa de F-04; cita 6 equivalencias |
| PSQ-BACIAS-COMPOSTAS-INDUZIDAS-POR-CRT | legacy/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md | 23e2fc7e02fe2197d5d0a0109b5dbdb03339aa484dee23129947206b666b2336 | o artigo cuja contagem de linhas E a evidencia de C-050 (Artigo 799 linhas). wc -l devolve 798 nesta copia: ver Conflito 3 |
| PSQ-PRIMOS-GAPS-RESUMO | legacy/brain/pesquisas/primos_gaps/RESUMO.md | 587bb66fe93ba780fc6ebce3ac48f44487867f49763a99bd43c983136a1bf53e | resumo de F-06 |
| PSQ-PRIMOS-GAPS-CONEXAO-CRAMER-CRT | legacy/brain/pesquisas/primos_gaps/conexao_cramer_crt.md | bf77b9593619e4d02683a5f8087c19b088bd7c5ec867b668b008cbc916d48afd | segundo documento de F-06 |
| PSQ-18-COBERTURA-MODULAR | legacy/brain/pesquisas/primos_gaps/18_cobertura_modular.md | 80ee209d50a9df540e050a7b7db25ce1cd109ca07521571a2d19a9c75d5bc6fb | terceiro documento de F-06. Com o artigo e o RESUMO sao os 4 arquivos textuais inteiros da fronteira: F-06 cabe integralmente no bundle |
| LEG-RPC-COMPLEXITY-ANALYSIS-JS | legacy/labs_archive/ramsey_paley_clique/src/complexity_analysis.js | c67c2d725db656044f2f58e9104d20ddf466e7726e5ea81f851e4cd79b37abae | o script que C-081 cita e que OP-105 mede como NAO sendo a origem do 1,17. Entra porque decide, por leitura de fonte, se o consumidor do dado de C-078 e este ou a tabela P7 |
| LEG-RPC-RESUMO | legacy/labs_archive/ramsey_paley_clique/RESUMO.md | dabbde2e058d463ad8e92087e175699c5081a4084272c79d9cd6889ac0832451 | cita 7 padroes universais, a formulacao de C-078, fora do REGISTRY |
| LEG-RPC-LOG-DE-PESQUISA | legacy/labs_archive/ramsey_paley_clique/LOG_DE_PESQUISA.md | aebd328c19826cc97672f4365c1903183b3f41fe7ee359a82c5255e69ae7e421 | log do lab de F-09; cita C-021 e Ihara |
| LEG-BRAIN-ANALISE-CLAIMS-FRONTEIRAS | legacy/brain/analise_claims_fronteiras.md | 2ed8cc730707e1567c7cc19c1261e25ec0665d8dc019ff121259db0319a81355 | o unico documento do corpus que casa com TODOS os termos tecnicos das oito linhas (C-013, C-021, C-050, C-078, R_crivo, 0.503, 6 equivalencias, Ihara, padroes universais, 799). Se ha consumidor transversal, ele esta aqui |
| LEG-BRAIN-TIMELINE | legacy/brain/descobertas/TIMELINE.md | aafce9a40d2510a7860abe8e40e48d1e8f40d5c81b1488cf5e46b28afb35d813 | a linha 38 registra theta_EC = 0.894, drift e logaritmico e faz wikilink para C-013 |
| SRC-BRAIN-COMPILADO-RESULTADOS-2026 | legacy/brain/.research/COMPILADO_RESULTADOS_2026.md | e7f6d1d5f14a1d1e3769dc18fc910b6b05fa1751e6008dc6d78a65a1a17eed94 | a linha 78 registra B10 com theta_EC 0.894 e a 353 registra P5; tambem cita 6 equivalencias, Ressonador e Poisson. Compilado transversal |
| SRC-BRAIN-ROADMAP | legacy/brain/ROADMAP.md | bd7f1a0a6b8a38e0fd5e0fa797930a054febcb3cfee695a7c3edd0987cb8aa52 | 119.992 B, o maior arquivo do bundle. Entra por medicao e nao por conforto: a linha de OP-028 declara Integra pair correlation S2(d) (C-033) com as bacias compostas (C-050/C-051), consumidor a jusante de C-050 que existe e nao esta escrito na linha. A linha de OP-038 cita C-021 entre os claims de clique de Paley |
| AUD-REGISTRY-79 | research/evidencias/externas/AUD-REGISTRY-79-artefatos.md | 50ffa8bf35dfab72758022ca1eb7b72ee28e322877a02da5f24d166b9890a9c3 | a varredura que ja mediu a pergunta VIZINHA - a coluna Evidencia aponta para artefato? - nos 79 claims, com errata na secao 7. NAO remeca isto: 27 sem localizador, F-03 e F-06 inteiras sem localizador, e a secao 5 declara o limite (mede o registro, nao a pesquisa) |
| ENT-T-008 | research/entregas/T-008-c-043.md | eb5527803b8e6410b9f4e6ffdf057b199f1517d402ef97d8d3d8b2ca43ddca1f | a entrega que JA ABRIU auditoria_r_crivo.cpp e reprocessou os vetores das linhas 63-64 fora do C++. Nao remeca o ajuste; o que T-066 pergunta e outra coisa |
| ENT-T-009 | research/entregas/T-009-c-020.md | 9f6f82441e6fbdb18fce6d903e2a9f6515fc40cd97e6d3bfeb5819d20315b017 | a entrega que JA LOCALIZOU o artefato de C-020 (np_cm_transition.cpp) e declarou o que ficou pendente: nao foi executado, e so duas das tres frentes aparecem no cabecalho. Nao refaca a busca |
| T-055.resultado | research/tarefas/T-055/outbox/resultado.md | 097e873c0af812c44a7a596ca39b381ea2252c20338eb24543bdfe2980ae75f4 | a entrega que produziu as oito linhas. A secao 4.2 traz o texto verbatim de cada uma com a coluna consumidor nomeado, e a secao 8 declara o que ela NAO mediu - inclusive os artefatos, que e o que T-066 mede |
| PROP-T-055 | research/tarefas/T-055/outbox/propostas.md | 47558e36d6a6c9dd4eff84da50ccd026bb2cbd049e01624bd7321ce562147c9c | as propostas de T-055, entre elas a que originou T-066 |
| RC-T-055 | research/revisoes/RC-T-055-o-unico-exemplo-concreto-de-falsificador-executado-de-t-055-.md | d1ce2759ed8eb7504620464e5d719d4d541510d0cb48e18c31feb4e2519b3608 | PARECER BLOQUEANTE ABERTO contra a entrega que produziu as oito linhas. O achado 2 parte as oito em 3 de rotulo textual (C-020, C-043, C-050) e 5 por inferencia (C-013, C-021, C-040, C-078). Ver Conflito 1 |
| OP-007 | research/oportunidades/OP-007-c-020-confirmado-no-registro-sem-evidencia-que-sustente-qual.md | 2095da913a6c7ef6882a5ed5fc74aca69c460c75c55365bf35eff6151a73d5a9 | achado ja enfileirado sobre C-020. Nao o reporte como novo |
| OP-010 | research/oportunidades/OP-010-c-043-cita-como-evidencia-um-script-que-refuta-o-proprio-cla.md | 768b431aeacd68deee9c067ac4d8ce3c5fa8c060fb5a7c5a08c77cf16e49c810 | achado ja enfileirado sobre C-043: o script citado refuta o proprio claim. Nao o reporte como novo |
| OP-013 | research/oportunidades/OP-013-23-claims-apontam-para-uma-fronteira-cujo-documento-nao-os-l.md | 02b586a5eaff83c53cc2414c00240ac591e47216276d57f33e22501d32a954ef | ENCERRADA. 23 claims apontam para uma fronteira cujo documento nao os lista - a assinatura mais proxima da pergunta de T-066, medida do lado da fronteira. Entra como precedente, nao como fila |
| OP-018 | research/oportunidades/OP-018-3-entidade-s-com-parecer-bloqueante-aberto-c-020-c-043-c-097.md | 4961f4e5bc194d4713c902e80369ad89148823e820aa6dc41b17c172fcd15ea5 | registra que C-020 e C-043, duas das oito, tem parecer bloqueante aberto |
| OP-105 | research/oportunidades/OP-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem.md | f0dc865d567173164a6659c5ed64fa144356882258272df2b077aecb382014ab | mede que o 1,17 de C-081 vem da tabela P7 de pattern_search.js, que e a evidencia de C-078. E a cadeia de consumo mais concreta que o corpus tem para uma das oito |
| OP-106 | research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md | 22193bcdaafd93041454065035d32684a9c4ade95231db01e4af4591b361f74e | mede que omega = O(log p) e falso por citacao; o P7 de C-078 sustenta esse mesmo enunciado. Achado ja enfileirado |
| OP-121 | research/oportunidades/OP-121-registry-aceita-rotulo-consistente-com-x-sem-nomear-qual-teo.md | eb90184d04b5b9b1db41d0a2d80b08cd3a0a08156f8f749bee181cf49dd77bae | a oportunidade que originou T-055 e, por ela, T-066. Traz a tabela Busca de duplicata que T-055 usou no lugar de ler AGENTS.md |
| OP-177 | research/oportunidades/OP-177-c-043-registra-assinatura-gue-confirmada-enquanto-c-051-e-r-.md | ebceeda8c16bdab29cff738696c1ee9e3101d585c93cb1a5a11b7208cbcad7e7 | a anomalia A7.1 de T-055 (C-043 contra C-051/R-07) JA ESTA ENFILEIRADA aqui. Nao a reporte como achado novo |
| OP-178 | research/oportunidades/OP-178-c-076-registra-algoritmo-o-p-1-88-marcado-condicional-sem-no.md | b45dc612c8c8a82de5852dd073e0218e351d74c9c10452984f1416953b4d3332 | a anomalia A7.2 de T-055 (C-076 condicional sem condicao) JA ESTA ENFILEIRADA aqui. Nao a reporte como achado novo |

## Exclusoes

| caminho | motivo |
|---|---|
| research/migracao/propriedade.md | 188.923 B, 19% do teto de contexto. Excluido de proposito: a resolucao de propriedade e trabalho do montador e esta escrita por extenso na secao 'propriedade.md foi excluido de proposito' das Instrucoes, com as 21 entidades registradas conferidas hash a hash. OP-175 mediu o custo de congela-lo (44,5% do bundle de T-063, lido como ausente pelo executor) e OP-103 mediu a contradicao entre o comentario do conserto e o que os bundles contem. O espaco liberado paga ROADMAP.md, que carrega consumidor medido |
| research/evidencias/brain/C-021/evidencia.md, C-040, C-045, C-050 e C-078 | DUAL-WRITE. As cinco entidades estao em fase 'preparada' em propriedade.md, e nessa fase o lado autoritativo e o legado: incluir o dossie de research/ ao lado de legacy/brain/REGISTRY.md seria a mesma entidade pelos dois lados. Conteudo declarado no Conflito 5 para que a ausencia nao seja lida como inexistencia: a secao 'Evidencia registrada no legado' de cada um COPIA a celula do REGISTRY sem acrescentar consumidor, e os cinco carregam legado_registry_sha256 036c032f, que nao e o 6b62cde3 congelado aqui |
| research/linhagens/psq/PSQ-*.md | DUAL-WRITE. As 17 entidades PSQ congeladas aqui estao em fase 'validada', em que o lado autoritativo e o legado. A linhagem de research/ e o equivalente registrado, nao a fonte |
| legacy/brain/pesquisas/teoria_rh/ — os 17 documentos nao congelados | a fronteira F-05 tem 24 arquivos textuais (219.595 B) e 7 estao aqui. Os 17 de fora sao documentos de sub-linha de RH (elevacao fraccional, de Bruijn-Newman, Selberg, quantum circuit, large sieve) que nao citam C-040, C-043 nem C-045 e nao mencionam termometro_m2.cpp, R_crivo, 0.503 nem '6 equivalencias'. Excluidos por medicao de conteudo, e a lista existe para que voce saiba que eles existem e nao foram abertos |
| legacy/brain/pesquisas/ponte_mat_cs/ — os 31 documentos nao congelados | a fronteira F-04 tem 33 arquivos textuais (223.752 B) e 2 estao aqui (17_fatos.md e revisao_completa.md, os dois que citam '6 equivalencias'). F-04 nao hospeda nenhuma das oito linhas: ela entra so porque os DOIS .cpp nomeados por C-040 e C-043 moram no diretorio de codigo dela |
| legacy/labs_archive/ramsey_paley_clique/ — 237 dos 242 arquivos | 378.702.916 B no total, 378 vezes o teto de contexto inteiro. Congelar a pasta e impossivel e truncar em silencio e proibido. Entram os 5 que a medicao alcanca: pattern_search.js (evidencia de C-078), complexity_analysis.js (o script de C-081, contra OP-105), ISOMORFISMO_PRIMO_CLIQUE.md e LOG_DE_PESQUISA.md (C-021) e RESUMO.md ('7 padroes universais'). O grosso do peso sao quatro .cnf de 93 MB cada |
| legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/conexao_teorica.cpp | T-055 secao 7.1 propoe rodar auditoria_r_crivo.cpp e conexao_teorica.cpp para distinguir os objetos de C-043 e C-051. Esse e o teste da anomalia A7.1, ja enfileirada em OP-177, e NAO e o objeto de T-066 — que pergunta por consumidor, nao por contradicao. Excluido para nao convidar o executor a decidir a anomalia dentro desta entrega. Declarado, e nao omitido |
| legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend_v2.cpp e _v3.cpp | duas variantes do programa de C-013 que o documento base nao nomeia. So m2_ec_logdetrend.cpp aparece na secao Arquivos daquele documento, e e ele que esta congelado |
| legacy/labs/curvas_elipticas_schoof/ — as copias de m2_ec_logdetrend*.cpp | copias byte-identicas (mesmos sha256) das fontes congeladas em legacy/brain/. Congelar as duas seria caminho duplo sem ganho |
| AGENTS.md | OP-176: o resolvedor so aceita fonte sob research/ ou raiz legada, e AGENTS.md nao esta em nenhuma das duas. Zero dos bundles ja montados o contem. A norma que voce precisa chega por instrucoes.md e pelo papel congelado em arquivos/. A secao 2.5 dele NAO e barra desta tarefa: T-066 nao promove claim |
| research/ferramentas/*.js | OP-141: montar-contexto.js nao congela nenhuma das 21 ferramentas, porque o metadado delas vive em // research-meta e parseMarkdownFile devolve null. T-066 nao roda ferramenta de fluxo, entao a ausencia nao a bloqueia; declarada por ser limite conhecido do congelador e nao escolha desta montagem |
| Graham-Ringrose (1990), Hardy-Littlewood S2(d), Evans (1981) e a literatura de matrizes aleatorias GUE | referencias externas citadas pelas linhas ou pelos artefatos delas; nenhuma copia esta no repositorio e portanto nenhuma tem hash. A decisao de consumidor desta tarefa e por fonte interna, e o limite disso e o que OP-265 e OP-266 medem — declarado, nao omitido |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
| o que 'trivialmente' significa no criterio de morte de T-066 | o criterio conta '6 ou mais das 8' com consumidor 'achado trivialmente nos artefatos', e nenhuma fonte do repositorio define trivialmente. Nao posso defini-lo por voce sem escolher o veredito, e defini-lo depois de ver o resultado nao seria criterio. As Instrucoes obrigam voce a declarar o teste operacional no resultado.md ANTES de abrir o primeiro artefato e a nao muda-lo. Se voce achar que o criterio e insatisfazivel como escrito, isso e bloqueio com oportunidade, nao interpretacao livre |
| a versao dos artefatos em maio de 2026 | OP-153: o baseline versionado do repositorio e de 2026-07-14, posterior as datas das oito linhas (todas de maio). Nao ha copia datada de maio de nenhum dos artefatos congelados, e portanto nenhuma afirmacao desta entrega pode ser sobre a versao que existia quando a linha foi escrita |
| a intencao de quem escreveu cada uma das oito celulas de Evidencia | nao existe artefato no repositorio que declare por que a celula foi escrita como foi. A tarefa decide se existe consumidor por evidencia textual; ela nao pode decidir se o autor pretendia apontar para ele. Se a sua medicao depender da intencao, pare e registre oportunidade em vez de inferi-la |
| legado2/pesquisas/, legacy/labs/ramsey_paley_clique/ e legacy/labs/bitcoin_puzzle/ | os caminhos que os 8 documentos de fronteira declaram em pasta_legado, mais o que a secao 1 do REGISTRY declara para F-03. Zero de 8 existem em disco (Conflito 4), e o achado esta registrado em OP-299. As pastas reais estao congeladas neste bundle sob arquivos/legacy/; nao procure os prefixos mortos e nao trate a ausencia deles como ausencia de artefato |
| os scripts varredura.sh e classificar.sh de T-055 | T-055 secao 9 declara que os dois nao foram gravados no repositorio porque a outbox dela nao os autorizava, e que quem reproduzir os recria dos comandos. Eles nao existem e nao podem ser congelados. A contagem de 10/6/63 daquela entrega depende deles, e RC-T-055 achado 4 mede que a tabela de grafias da secao 3 nao e reproduzivel. Esta montagem ampliou a allowlist da sua outbox para que o mesmo nao se repita aqui |
