---
id: bundle:27c20fb5-f297-428c-a001-6bce8a9e50f5:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:27c20fb5-f297-428c-a001-6bce8a9e50f5
---

# Contexto — T-327

## AGENTS.md

# AGENTS.md — como se trabalha neste projeto

Pesquisa em teoria dos números, com validação computacional. **Autor intelectual:
Guilherme Farias Lima.**

## 1. Onde está a norma — três lugares, e só três

| arquivo | o que tem | quem lê |
|---|---|---|
| `AGENTS.md` (este) | o que vale para todos, a barra de evidência e o que é só do dono | todo agente que orquestra |
| `research/governanca/FLUXO.md` | como o trabalho anda: papéis, separação de atores, ciclo da tarefa, oportunidades, histórico, escrita, legado, mudança de norma | todo agente que orquestra |
| `research/governanca/papeis/<papel>.md` | como fazer o trabalho de um papel | o subagente que atua naquele papel |

`research/governanca/DECISOES.md` é o registro das decisões do dono (`DEC-001` a `DEC-015`):
o que cada uma decidiu e o que ainda vale. A regra viva já está nos três arquivos acima; o
registro diz de onde ela veio. `research/governanca/piloto-frente-admitida.md` não é norma: é
estado lido por `despertar.js` (`DEC-008`).

**Como o trabalho roda hoje (`DEC-013`).** Um agente orquestra o fluxo inteiro. Cada etapa que
executa ou julga vai para um **subagente**, com `--ator` próprio e o arquivo do papel dele. O
código cobra a separação de atores; o orquestrador não dá veredito por ninguém. Detalhe em
`FLUXO.md` §1 e §2.

> **Histórico:** até 2026-11-28 a norma vivia em 34 arquivos de `research/governanca/` mais
> este. Foi consolidada por `DEC-013`; os originais estão no Git, no commit `348f3182`
> (`git show 348f3182:<caminho>`).

---

## 2. O que vale para todos

### 2.0 As três diretrizes, acima de tudo

1. **Diretriz 1 é o fim:** pesquisa científica de ponta. Toda a plataforma é meio.
2. **Diretriz 2 é o teste:** toda decisão registrável declara como serve à diretriz 1.
3. **Diretriz 3 é a forma:** nada se cumpre por meio que dependa de decisão humana.

Onde norma existente conflita com as três, a norma cede (`DEC-009`). As diretrizes não
dispensam a §2.5 nem a lista da §2.12: são elas que tornam a autonomia segura.

### 2.1 Autoria

Toda ideia, hipótese, prova, experimento, código e derivação pertence a **Guilherme Farias
Lima**. O agente organiza, testa, implementa, critica e documenta — não assume autoria.

Proibido: *"eu descobri"*, *"percebi"*, *"minha descoberta"*, *"nossa teoria"*.
Use: *"a hipótese do Guilherme sugere"*, *"o teste computacional indica"*, *"a evidência
atual apoia parcialmente"*.

### 2.2 Hipótese não é descoberta

Hipótese não validada registra-se como **hipótese**. Nada vira avanço sem teste, prova,
benchmark, contraexemplo ou justificativa formal. `PASSOU` é estado de **execução**: não
significa hipótese provada, claim confirmado nem artigo publicável.

Separe sempre, e não troque os nomes: definição, hipótese, evidência, proposição, teorema,
conjectura, resultado experimental. Conjectura não é teorema; correlação não é causa;
benchmark não é prova; simulação não é demonstração.

### 2.3 Vocabulário que esconde ausência de prova

Evite *trivial, óbvio, consequência direta, claramente, sem dúvida, todo mundo sabe, já é
conhecido, basta ver*. Se é simples, demonstre em poucas linhas.

### 2.4 Todo número cita sua fonte

Qualquer valor registrado nomeia (a) o script que o gera e (b) a **quantidade exata** que
representa — absoluto × relativo, contagem × densidade, razão × diferença. Número sem fonte
regenerável é **não-verificado** e não sustenta nada.

Ao encontrar número sem fonte: tente regenerá-lo; se reproduzir, anote a fonte; se não,
sinalize como suspeito. **Nunca silencie.** Registro histórico datado se clarifica com
nota, não se reescreve.

### 2.5 A barra de evidência é o gate

Nada entra na superfície canônica — adição, promoção ou retratação — sem **as quatro
condições, simultaneamente**:

1. **artefato regenerável** — script + comando + saída, prova formal completa, ou fonte
   publicada;
2. **nenhum parecer crítico bloqueante aberto** contra a entidade;
3. **um parecer de mérito** emitido pelo `revisor-critico`, ator distinto do executor,
   instruído a refutar e tendo falhado;
4. **conformidade verificada** pelo `revisor-integrador`, ator distinto do crítico **e** do
   executor — três atores por entrega, e o fluxo confere na transição e na seleção.

Nenhum ator dispensa qualquer uma delas, e isso **inclui o dono**: ele veta, e não promove
por assinatura. A barra não tem os estados que uma pessoa tem — confiança, cansaço, pressa.

**A condição 3 é um refutador, não dois** (`DEC-005`). O segundo ator é o
`revisor-integrador`, que confere rito e não julga mérito. Então erro de mérito que um único
crítico não enxerga atravessa a barra. O que ela protege continua de pé: ninguém julga o que
produziu, ninguém assina os dois pareceres, e nenhuma promoção acontece sem artefato
regenerável e sem parecer.

**Esta seção é norma de nível 3** (`DEC-010`, `FLUXO.md` §14). A catraca
`research/ferramentas/catraca-normativa.js` reprova no preflight a edição que tire ou afrouxe
o texto das quatro condições. Acrescentar condição segue o rito normal; enfraquecer qualquer
das quatro condições acima é falha, e a providência é reverter primeiro.

### 2.6 Classificação

Documento novo segue `research/taxonomia/` (vocabulários) e `research/schemas/`
(contratos). Nome de pasta, extensão ou título **não** substituem `tipo_documento`.
`fato_cientifico` e `descoberta` são rótulos derivados e não podem ser declarados.

Todo arquivo carrega cabeçalho — front matter no Markdown, bloco `research-meta` no código,
sidecar `.meta.md` em dado e binário. Contrato em `research/schemas/cabecalho.schema.md`.

### 2.7 Persistência

Markdown + YAML + Wikilinks são a persistência canônica. `brain.db`, WAL, SHM, backups
SQLite e scripts de sincronização permanecem **proibidos** — o validador falha se
reaparecerem. Consumidores leem os arquivos ou uma projeção efêmera; nunca uma segunda
fonte persistente.

`research/projecoes/` é saída gerada: pode ser apagada e reconstruída sem perda
científica. Git local é o mecanismo de recuperação nesta etapa; proteção fora da máquina
continua pendente.

### 2.8 Todo arquivo tem histórico, e ele guarda o porquê

Para cada `X.md` existe `X.log.md` append-only, com o **motivo** de cada mudança. O diff
mostra o quê; o histórico existe para o porquê, que nenhuma ferramenta recupera depois.
`"atualiza documento"` não é motivo. Regras em `research/governanca/FLUXO.md` §9.

### 2.9 Oportunidade se registra, não se decide

Achou algo que vale e ninguém pediu — efeito lateral, pergunta melhor revelada por um
resultado negativo, defeito de ferramenta, vão de literatura? Registre por
`npm run research:oportunidade`, tipado em `pesquisa | defeito | registro`
(`research/governanca/FLUXO.md` §7). **Quem detecta não decide se vale.** Registrar é barato
e a perda é assimétrica.

### 2.10 Afirmação sobre o repositório nomeia o comando que a produziu

A §2.4 cobre **número**. Esta cobre **afirmação de fato**: o que um arquivo contém, o que
uma ferramenta faz, se algo existe, se um argumento foi resolvido, se um defeito reproduz.

**A regra.** Ao afirmar algo sobre o estado do repositório, nomeie o comando que produziu a
afirmação — `grep`, o script que rodou, o teste que passou. Se a afirmação veio de **ler** e
não de **rodar**, ela é leitura e se escreve como leitura: *"lendo X, parece que…"*.
Afirmação sem comando é **não-verificada** e não sustenta conclusão.

**O que a regra não pede.** Não pede comando para juízo (*"este desenho é mais barato"*),
para citação de documento que você reproduz literalmente, nem para o que você declara como
hipótese. Pede para o que você apresenta como **fato do repositório**.

**Por que existe.** Em 2026-08-15 três afirmações plausíveis entraram em documento de decisão
vindas de leitura, e a medição desmentiu as três. Em cada caso, o comando que teria desfeito o
erro levava menos de um minuto.

**Afirmação de AUSÊNCIA pede mais que o comando**, porque um comando pode falhar em silêncio e
devolver zero. Neste ambiente o `grep` aborta quando `-i` e `-F` vão juntos (em qualquer
grafia), e sob pipe o abort pode sair com status `0` e zero linhas (`OP-598`, `OP-599`,
`T-153`). Para afirmar ausência, publique três coisas além do comando:

1. **o motor** que respondeu, com versão;
2. **o denominador** — quantos arquivos foram varridos, sob quais raízes, e quantos foram
   ignorados por não decodificarem;
3. **um controle positivo** — um termo que comprovadamente está no corpus e que a mesma
   varredura reencontrou. Sem ele, o zero não distingue "não está lá" de "o instrumento não
   estava lendo".

`-i` com `-F` é proibido neste ambiente. Use `-i -E` com o padrão escapado, ou
`research/ferramentas/busca-literal.js`, que recusa a combinação, classifica o abort e não
devolve zero sem controle positivo.

### 2.11 Afirmação sobre fonte externa nomeia a profundidade da leitura

A §2.10 cobre fato do **repositório**. Esta cobre fato de **fonte externa**: o que um artigo
prova, o que ele cita, o que ele deixa de cobrir.

**A regra.** Toda referência a fonte externa declara, junto da afirmação, o que foi lido:
`[LIDO — abstract]`, `[LIDO — §3, Teorema 4.1]`, `[LIDO — texto completo]`. O marcador
acompanha a afirmação, não a bibliografia.

**Afirmação de ausência exige o corpo do artigo.** *"O artigo não cita X"*, *"não trata Y"*
são afirmações sobre o texto inteiro, e abstract não sustenta nenhuma delas. Sem o corpo lido,
a única forma válida é *"o abstract não menciona X; o corpo não foi lido"*.

**PDF não extraível não vira licença.** Fonte que você não conseguiu abrir é **vão de
literatura**: registre pela §2.9 e deixe pendente a conclusão que dependia dela. O modelo é
`MER-P-003`, que carregou por três documentos a ressalva *"Diamond & Pintz lido por abstract,
PDF não extraível"*.

**Por que existe.** Afirmação de ausência **fecha** uma rota, e rota fechada por engano não
volta sozinha: ninguém reconfere o que já foi declarado morto.

### 2.12 O que é só do dono, e a lista é fechada

O dono é **fonte e veto**, não gate (`DEC-004`). Nada espera por ele. Só isto é dele:

1. **Originalidade final e publicação** — só decisão humana autorizada registra
   `originalidade_aprovada`. Publicar está retido até um problema do milênio resolvido
   (`DEC-011`); pesquisar, revisar e integrar não esperam por isso;
2. **Intenção irreconstruível** — a decisão depende de saber o que o autor quis, e nenhum
   artefato registra isso. O fluxo não espera: declara a informação ausente e decide pelo que
   os artefatos sustentam, escrevendo *"decidido sob informação ausente"* e o que faltaria
   saber no motivo do histórico — ou fecha como não decidível, que é desfecho (`DEC-009`);
3. **Veto e reversão** — por iniciativa dele, a qualquer momento, sem justificar. Nunca são
   esperados;
4. **O texto dos objetivos de pesquisa** — o bloco do dono em `research/objetivos/OBJETIVOS.md`
   (`FLUXO.md` §10).

Escrever o arquivo da frente do piloto (`DEC-008`) é do dono ou de quem ele autorizou por
escrito: é uso da fonte, não item desta lista, e nada espera por ele.

Fora desta lista decide o papel competente, com o critério escrito no histórico ou na
oportunidade. *"Aguardando o dono" não é estado.* Na dúvida entre decidir e escalar: decida e
registre o critério — o veto existe para cobrir o erro que essa autonomia pode cometer. O que
antes seria escalada vira `falhou` com motivo, mais oportunidade registrada.

**O risco que esta lista carrega.** A norma é editável pelo fluxo (`DEC-009`), e isso abre um
caminho: o mesmo fluxo que produz entregas pode afrouxar a barra até que as próprias entregas
passem. Por isso a §2.5 e esta lista são nível 3, guardadas pela catraca. Remover ou
enfraquecer qualquer item desta lista é a mesma falha da §2.5: a alteração é revertida como
primeira providência. A lacuna é esta: a proteção também é norma, e a norma é editável pelo
fluxo. Isto vale para este parágrafo também: a cláusula que declara a lacuna é removível pelo
mesmo ato que a lacuna permite, e por isso mora aqui, sob a catraca.

### 2.13 Estado da arte primeiro: progresso se mede contra a fronteira publicada

**O que conta como progresso.** Só o que muda o estado da arte publicado:

- resolver ou refutar enunciado que fonte publicada declara aberto;
- melhorar número publicado — cota, constante, valor exato, recorde, tempo em benchmark
  reconhecido — contra o melhor valor publicado;
- prova nova ou contraexemplo para afirmação publicada.

Reproduzir, reformular ou medir objeto que só o lab define é **instrumento**. Registra-se como
instrumento, nunca como avanço.

**Fronteira antes do experimento.** Nenhuma linha de pesquisa começa sem arquivo de fronteira:
lab, tarefa ou exploração em chat, ideia do dono incluída. O arquivo (`fronteira.md`, na pasta do
lab ou da tarefa; exploração em chat grava no lab a que pertence) traz:

1. o melhor resultado publicado, com o marcador de leitura da §2.11;
2. o problema aberto, como a fonte o enuncia;
3. o **delta alvo**: que número ou enunciado do estado da arte muda se a linha der certo;
4. o **prazo de delta**: até quando a linha tenta mover esse número.

Sem delta nomeado, a linha não abre. A ideia do dono **não é recusada**: é posicionada na
fronteira antes de ser testada, por quem a recebe, sem esperar por ele. O papel competente
nomeia o delta e registra o critério (§2.12).

**Busca externa antes.** A busca na literatura publicada vem antes do primeiro experimento, e
não depois. Precedente achado depois do trabalho feito é defeito de processo: registra-se como
oportunidade `defeito` (§2.9).

**Prazo.** Linha que vence o prazo sem mover nenhum número da fronteira fecha ou troca de alvo,
com registro no histórico. Resultado negativo bem-feito continua sendo resultado: o que fecha é a
linha, não a honestidade do que ela mediu.

**Linha nova e linha viva.** Linha nova escreve a fronteira antes do primeiro experimento. Linha
viva escreve a fronteira na próxima sessão de trabalho que tocar nela, e nenhum lab para até
lá.

**Por que existe.** O dono, em 2026-12-02: *"temos que pegar o estado da arte e buscar um
progresso"* (`DEC-015`). O defeito foi medido (`OP-1051`): o lab de clique abriu em 2026-10-29
e conferiu precedência depois dos experimentos; Hoede-Li 1994 entrou 11 dias depois e
Krpan-Povh (arXiv:2607.11726), que já tem o método do lab, 26 dias depois (`git log
--diff-filter=A` e `git log -S Hoede` sobre `research/labs/clique-maximo-espacos`). C-100,
C-101 e C-105 são o Teorema 1 de Zagier 2017, achado só em 2026-12-02. Nos dossiês de
`research/evidencias/brain/`, 69 de 77 têm `originalidade: nao_avaliada` (`grep -h -E
"^originalidade:" research/evidencias/brain/*/evidencia.md | sort | uniq -c`). **Como saber se
falhou:** uma linha nova abre sem `fronteira.md`, ou um precedente publicado aparece depois do
primeiro experimento sem oportunidade `defeito` registrada.

---

## 3. Comandos

```bash
npm run research:preflight
```

Portão da camada: valida cabeçalhos, schemas, histórico companheiro, links, propriedade e a
catraca. Falhou, não integre nada — corrija ou registre o impedimento.

| comando | para quê |
|---|---|
| `npm run research:despertar` | pega a próxima ordem do fluxo (`FLUXO.md` §3) |
| `npm run research:validate` | valida a camada inteira |
| `npm run research:task` | ciclo de vida de tarefa |
| `npm run research:context` | monta e congela bundle |
| `npm run research:historico` | cria e acrescenta entrada de histórico |
| `npm run research:oportunidade` | registra oportunidade e regenera a fila |
| `npm run research:zeladoria` | fila de ferramenta do fluxo, norma, processo e texto |
| `npm run research:project` | regenera projeções |
| `npm run research:migrate` | prepara entidade legada para migração |
| `npm run legado:*` | **mortos** — saem com `2` e explicam a própria ausência |

Os `legado:*` passam por `lib/legado-cmd.js`. O que eles operavam saiu do repositório com
`legacy/` em 2026-08-26; continuam listados para que `npm run legado:registry` explique a
ausência em vez de virar "script não encontrado".

---

## 4. Legado: onde ele está, e como o código o acha

**`legacy/` foi excluída em 2026-08-26** (`OP-414`), depois de dupla revisão adversarial. A
raiz chamava-se `obsidian/` até o commit 425706c (2026-08-18). Documento datado e bundle
congelado que citam os nomes antigos estão certos por §2.4 — registro histórico não se
reescreve.

- **O conteúdo declarado vive em `fontes-legadas/`**, na raiz: as 547 origens que o manifesto
  `research/migracao/propriedade.md` declara, em cópia byte a byte (mesmo `sha256`, conferido
  pelo portão). O conteúdo legado que o manifesto declara
  continua autoritativo enquanto a entidade estiver em fase `legado`, `preparada` ou `validada`;
  só `migrada` transfere a autoridade (`FLUXO.md` §11). Consulte o manifesto antes de ler ou
  escrever.
- **`fontes-legadas/` não é área de trabalho.** Ninguém escreve lá.
- **Só o declarado está lá.** Documento ausente de `fontes-legadas/` não significa documento
  inexistente: significa **não declarado**. Varredura que precisava da árvore inteira recusa
  (`auditar-escala.js` sai com `2`), e `brain.js` avisa que `/api/brain/*` responde lista
  incompleta.
- **O que saiu e não volta por `git checkout`** — binários, instâncias SAT regeneráveis, pools
  de busca, artefatos de LaTeX e o clone `CUDACyclone` — não era conhecimento; o clone e um
  bundle `--all` do repositório estão em `../primos-backups/`.
- **Em código, nunca escreva a raiz à mão** (`OP-317`): resolva por `lib/legado.js`. Para
  **ler** agora, `caminhoLegado`; para **gravar** caminho que fica no disco (manifesto,
  dossiê, ledger), `relativoLegado`, que devolve a raiz durável `fontes-legadas/`.
- **Em documento**, caminho novo usa `fontes-legadas/`, e wikilink para lá resolve — por
  exemplo [[fontes-legadas/brain/REGISTRY.md]].

---

> Uma ideia só vira avanço quando sobrevive à validação.
> Antes de defender uma hipótese, tente refutá-la.

## research/governanca/FLUXO.md

---
id: research.governanca.fluxo.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-11-28
---

# Fluxo de trabalho

**Autor intelectual:** Guilherme Farias Lima

Este é o manual de operação inteiro. Junto com `AGENTS.md` (regras de todos) e os arquivos de
`research/governanca/papeis/` (como fazer cada papel), é toda a norma do projeto. As decisões
que a originaram estão em [[research/governanca/DECISOES.md]]. Até 2026-11-28 este conteúdo
estava espalhado em 34 arquivos; o texto antigo está no commit `348f3182` (`DEC-013`).

## 1. Quem faz o quê

**Um agente orquestra** (`DEC-013`). Ele pega a ordem, entrega cada etapa a um subagente com o
arquivo do papel, transiciona o que é dele e roda o preflight. Ele **não** executa nem julga por
interposta pessoa: veredito é do subagente que leu os artefatos (§2). Todo subagente dele
assina `sub-<orquestrador>-<letra>`, letra nova por etapa (§2.1) — **nunca** só o nome de papel
(`integrador`, `critico`): a linhagem é o rótulo do subagente, e o nome de papel sozinho não conta.
Desde `DEC-014` cada subagente independente — lançado do zero, com `--ator` próprio e sem herdar
o contexto de quem executou ou julgou a etapa anterior — é **uma** linhagem, e o nível 3 (§14)
pede três delas, que um orquestrador sozinho alcança com três subagentes.

**O subagente lê só o arquivo do papel e a pasta.** O arquivo do papel é autossuficiente:
quem atua num papel não procura norma fora dele e faz **somente** o que ele autoriza.

| papel | arquivo | faz | nunca faz |
|---|---|---|---|
| `planejador` | [[research/governanca/papeis/planejador.md]] | transforma oportunidade em tarefa: critério de morte, artefato, duplicata, menor conserto, cabe num ciclo; recusa por padrão, com motivo | criar tarefa que promove claim ou sem critério de morte; executar o que criou; julgar mérito |
| `curador` | [[research/governanca/papeis/curador.md]] | abre **lab** quando a oportunidade é grande demais para uma tarefa (quatro testes, três passam, o 3 é obrigatório) | abrir lab sem critério de encerramento; dirigir o lab que abriu |
| `diretor` | [[research/governanca/papeis/diretor.md]] | por lab: formula objeto e critério de encerramento, traça plano, destrava tarefa bloqueada, registra técnica descartada, extrapola, declara exaustão | executar o que criou; repetir técnica descartada sem dizer o que mudou |
| `agente-cientifico` | [[research/governanca/papeis/agente-cientifico.md]] | etapa 0: monta e congela o bundle; etapa 1: aceita o contrato, executa, entrega na `outbox/` | alargar o bundle depois de congelado; mudar objetivo ou critério; promover; integrar a própria entrega |
| `revisor-critico` | [[research/governanca/papeis/revisor-critico.md]] | julga **mérito**: a evidência sustenta a conclusão? Constrói a explicação rival mais barata; fecha parecer; critica o fluxo (§13) | integrar; reescrever a entrega; revisar o que produziu ou montou |
| `revisor-integrador` | [[research/governanca/papeis/revisor-integrador.md]] | julga **conformidade** e integra: uma transição canônica, idempotente; move a oportunidade de origem; cria claim nativo (§12) | reexecutar com parâmetros novos; consertar resultado; integrar sem a barra completa |
| `zelador` | [[research/governanca/papeis/zelador.md]] | drena a fila de `research/zeladoria/` até zero: cada item sai por `resolver` ou `promover` | julgar mérito; mudar norma (item que muda norma sempre promove) |

Curador, diretor e planejador decidem **o que perseguir**; nenhum julga, classifica ou promove.

**Onde a tarefa e o lab nascem, a fronteira vem antes** (`AGENTS.md` §2.13, `DEC-015`). Linha de
pesquisa — tarefa, lab ou exploração em chat — só abre com `fronteira.md`: melhor resultado
publicado, problema aberto, delta alvo e prazo. O planejador pergunta o delta antes de aceitar
oportunidade `pesquisa`; o diretor lê a fronteira antes da `lab.md` e, se não houver, formulá-la é a
primeira entrega; o `agente-cientifico` faz a busca externa antes do experimento. Nada disso espera
pelo dono. Lab e tarefa já vivos escrevem a fronteira na próxima sessão que tocar neles.

A cadeia de entrega é `agente-cientifico → revisor-critico → revisor-integrador → canônico`, e
ninguém pula etapa. O papel `montador-contexto` foi aposentado em 2026-08-25 e virou a etapa 0
do `agente-cientifico` (`research/ferramentas/papeis.js` traduz o nome antigo).

**O dono** é fonte e veto (`AGENTS.md` §2.12). O que ele cria entra na fila na frente, sem
passar pela triagem do planejador.

## 2. Separação de atores

Cada ator assina com o próprio `--ator`, em toda transição. A separação é **por entrega**, não
por identidade: em tarefas diferentes, qualquer combinação pode. O código impõe:

| exclusão | onde | por que |
|---|---|---|
| crítico ≠ executor | transição para `em_revisao` | ninguém julga o mérito do que produziu |
| integrador ≠ executor | transição para `concluida` | ninguém atesta o rito do que produziu |
| integrador ≠ crítico | transição para `concluida` | dois pareceres do mesmo ator são um parecer escrito duas vezes |
| executor ≠ julgador, já na montagem | transição para `montando_contexto` | quem julgou não escolhe as fontes do conserto do próprio veredito. Contam quatro julgadores: quem abriu o mérito, quem o fechou, quem devolveu e quem bloqueou pelo rito |
| quem assina = quem montou | transição para `contexto_pronto` | sem isto o julgador montava o bundle e pedia a um terceiro que carimbasse |

"Quem deu o parecer de mérito" são os dois degraus: quem abriu `em_revisao` e quem fechou
`em_revisao → em_conformidade`. As recusas aparecem como `SEPARACAO_VIOLADA` e
`QUORUM_INSUFICIENTE`.

`executor ≠ montador` caiu com o papel `montador-contexto`. O que ela protegia ("quem escolhe as
fontes não mede dentro delas") passou a ser garantido por prova escrita: o bundle congela por
digest antes da execução, `prova-contexto.md` registra o que ficou de fora e por quê, e o crítico
julga a seleção de fontes (pergunta 10 de `revisor-critico.md` §2). Se essa pergunta sair de lá,
a troca deixa de existir.

### 2.1 Subagentes

Separação barrada significa **falta de ator, não falta de trabalho**. O subagente resolve isso,
e é legítimo porque a separação protege julgamento independente, não uma lista de nomes: ele
tem contexto próprio e lê os artefatos com os próprios olhos.

- **Nome:** `sub-<ator>-<letra>` — o que o `despertar` aloca no campo `subator` quando o oferece;
  fora disso, a próxima letra livre para o seu nome. Nunca
  reaproveite nome de subator que já transicionou; dois contextos sob um nome apagam no ledger o
  que a separação mede.
- **Primeiro despertar do subator** preserva o vínculo:
  `npm run research:despertar -- --ator <subator> --tarefa <T-NNN> --reservar`. O `--tarefa` é
  só de subator: não fura a prioridade, não pega zeladoria, não procura substituto. Se uma
  guarda recusar, a recusa é o resultado.
- **Entregue a ele** a identidade, a pasta da tarefa e o arquivo do papel. Nada mais. Diga por
  escrito que recusar é resultado legítimo e que `concluida`, `falhou` e `cancelada` são
  irreversíveis.
- **Nunca:** entregar veredito ("a entrega está boa", "o parecer é `menor`"); escolher a prova
  (aponte a pasta, ele lê); gerar outro subator para conseguir outra resposta — **um subator
  por etapa, e a recusa dele vale**; transicionar no nome dele, ou ele no seu.
- **Profundidade 1:** subator não cria subator. Se `subator` vier `null`, você é subator: vá
  para §5.

Fila vazia não se resolve com subator: isso seria fabricar trabalho. A diferença está em
`recusadas` — esgotamento nomeia os barrados; fila vazia não nomeia ninguém.

## 3. Pegar trabalho: o despertar

```
npm run research:despertar -- --ator <ator> --reservar
```

A ordem traz `tarefa` (ou `lab`), `papel`, `arquivo_do_papel`, `pasta`, `proximo_estado`,
`porque` e `oportunidades` (achados abertos que alcançam a ordem — leia-os; o teto é 12, e o
excesso vem em `oportunidades_omitidas` com o comando que lista o resto). Em ordem de
esgotamento vem também `subator`.

- **`ordem: null`** — leia `recusadas`. Fila vazia: pare e diga isso em uma linha. Esgotamento
  (*"sem ator elegível"*): §2.1.
- **`proximo_estado: null`** — degrau de veredito. Reservar cria uma **lease de veredito** de 1 h
  (`lease_veredito_token`); você julga e transiciona você mesmo, com `--verdict-token`.
- **Uma ordem por ator por rodada.** Encadear faz o mesmo ator ser os três papéis.

A escada, na ordem em que `despertar.js` atende (as linhas 1–6 e 9–12 são o array
`PRIORIDADE`; confira com `node -p "require('./research/ferramentas/despertar.js').PRIORIDADE.map(p=>p.estado)"`
antes de mexer aqui):

| # | condição | papel |
|--:|---|---|
| — | etapa elegível da frente admitida em `piloto-frente-admitida.md` (`DEC-008`) | o que o estado pede — antes de tudo, quando ativa |
| 0 | item `aberta` na fila de zeladoria | `zelador` |
| 1 | `devolvida` | o executor: consertar defeito formal é de quem entrega |
| 2 | `resultado_entregue` | `revisor-critico` |
| 3 | `em_conformidade` | `revisor-integrador` |
| 4 | `em_revisao` | `revisor-critico` |
| 5 | `executando` com lease expirada | o papel da tarefa: readquira e retome |
| 6 | `reivindicada` com lease expirada | o papel da tarefa: confira antes de readquirir (`OP-376`) |
| 7 | parecer `bloqueante` `aberta` travando tarefa viva em `bloqueada` | `revisor-critico`: fechar por `resolver` ou `retirar` |
| 8 | tarefa `bloqueada` cuja causa já caiu | `diretor`: uma transição (reabrir ou cancelar) |
| 9 | `contexto_pronto` | `agente-cientifico` |
| 10 | `montando_contexto` | o mesmo, e só o dono vigente da montagem |
| 11 | `contexto_pendente` | o mesmo: montar é a etapa 0 dele |
| 12 | `criada` | idem |
| 13 | tarefa `bloqueada` cuja causa não caiu | `diretor`: decompor, reescopar ou `--superar-bloqueio` |
| 14 | falha que o lab não absorveu | `diretor`: registrar técnica descartada |
| 15 | lab aberto sem tarefa viva | `diretor`: formular objeto e traçar plano |
| 16 | oportunidade com `destino: lab` | `curador` |
| 17 | vaga na fila e oportunidade elegível | `planejador` |
| — | as guardas provam que não sobrou ator elegível | gerar subator (§2.1); dispara de dentro da faixa |
| — | nada atende | pare |

Por que a ordem é esta: fechar o que já foi pago vem antes de abrir frente nova. A zeladoria vem
primeiro porque é a única fila que termina em zero toda rodada. O degrau 7 só serve parecer que
**trava** tarefa viva, e o crítico não reabre nada — fechado o parecer, a causa cai e o 8 serve
o diretor. **Causa caída** exige as três: a oportunidade do último bloqueio está `encerrada` ou
`recusada`; nenhuma causa anterior segue viva; e nenhum parecer `bloqueante` segue `aberta`
contra a tarefa. Nas faixas 8 e 13, quem produziu o bloqueio não decide o próprio reescopo, e tarefa congelada por
`OP-378` não é servida (`bloqueadasElegiveis`). Os degraus 7 e 8 cedem depois de `ATORES_ANTES_DE_ESCALAR` (2) atores distintos
receberem a pasta sem que ela ande. Quem escreveu o parecer pode fechá-lo; quem executou a
entrega julgada, não.

## 4. Ciclo da tarefa

```
criada → contexto_pendente → montando_contexto → contexto_pronto → reivindicada →
executando → resultado_entregue → em_revisao → em_conformidade → concluida | falhou | cancelada
```

- `em_revisao` vai direto a `falhou`: mérito reprovado encerra na hora.
- **Devolução por defeito formal:** `em_conformidade → devolvida → reivindicada → executando →
  resultado_entregue → em_revisao …`. A reentrega compara o digest da `outbox/` e recusa se nada
  mudou: a devolução se desfaz por conserto, nunca por transição.
- **Entrar em `executando`**, duas rotas: direta, `contexto_pronto → executando`, só para quem
  assinou `contexto_pronto` (lease de 4 h, token em `CLAIM_TOKEN=` no stderr); ou longa,
  `contexto_pronto → reivindicada → executando` (claim lease de 5 min, renovada por 4 h). A
  devolução sempre passa pela lease de 5 min.
- **Montagem:** `create → contexto_pendente → montando_contexto → [montar bundle] →
  contexto_pronto`. Monte **depois** de `montando_contexto`, nunca antes. `assemble` já faz o
  `plan`: use `plan` para inspecionar ou `assemble` para montar, nunca os dois no mesmo
  diretório. Montagem abandonada expira em 4 h; a autoaresta `montando_contexto →
  montando_contexto` registra a nova posse.
- **Token:** é emitido pelo sistema em `reivindicada` e lido de `lease/lease.md`. Token errado
  devolve `CLAIM_LEASE_REQUIRED`; confira primeiro se o token veio da lease. Renove execução
  longa antes de expirar: `node research/ferramentas/lease.js renew --lease <pasta>/lease --token <token> --ttl-ms 14400000`.
- **Transição:**
  `node research/ferramentas/tarefas.js transition --root research/tarefas --id <T-NNN> --status <estado> --reason "<o que aconteceu>" --ator <ator> [--claim-token <token>] [--verdict-token <token>]`.
- Cada transição grava `eventos/NNNNNN-*.md` append-only, encadeado por hash; `tarefa.md` é
  projeção da cadeia e `verify` a confere.
- **Isolamento:** o executor vê só `research/tarefas/T-NNN/`, lê só o bundle e escreve só na
  `outbox/`, dentro da allowlist de `bundle/outbox/MANIFESTO.md`. Caminho absoluto, `..`, link
  simbólico e destino fora da tarefa são recusados. É controle de aplicação, não sandbox do
  sistema operacional.

## 5. Quando a tarefa não anda

As portas que barram, e todas estão certas:

- `PROPOSTAS_PENDENTES` — o executor propôs algo na outbox; rode `propor.js confirmar` antes de revisar;
- `PARECER_AUSENTE` — `em_conformidade` exige parecer:
  `node research/ferramentas/revisao-critica.js criar --alvo <T-NNN> --severidade bloqueante|maior|menor --titulo "<o que mediu>"`;
- `PARECER_BLOQUEANTE_ABERTO` — o parecer é resolvido (`resolvida`/`retirada`) ou a tarefa vai a
  `bloqueada` com `--oportunidade`. Levantar bloqueio é fechá-lo, não contorná-lo;
- `SEPARACAO_VIOLADA` / `QUORUM_INSUFICIENTE` — não force e não desista: outro ator, ou subagente (§2.1);
- `BLOQUEIO_SEM_ACHADO` — bloquear exige `--oportunidade OP-NNN`;
- `FALHA_SEM_RASTRO` — falhar exige `--por-criterio-de-morte` (o efeito não estava lá: isso é
  **resultado**) ou `--oportunidade OP-NNN` (a falha achou algo que volta para a fila).

**Limite real** — corpus acima do teto de contexto, entrada inexistente, autoridade que o papel
não tem — não produz artefato parcial. Produz, nesta ordem: oportunidade registrada com a medição,
e a tarefa em `bloqueada` citando-a. A tarefa vira trabalho do `diretor`: sai como
`contexto_pendente` (reescopada) ou `cancelada` (decomposta). Não confirme o bloqueio de quem veio
antes sem medir de novo.

**Antes de encerrar a rodada:** `npm run research:preflight`. Se falhar por algo que você
escreveu, conserte. Se falhar por outra coisa, registre oportunidade e diga — não conserte o
que não é seu. Com o portão vermelho, nada se integra (`DEC-008`).

**Uma linha ao final:** papel, tarefa e o que mudou de estado. Se não fez nada, diga por quê.

## 6. Revisão crítica e integração

**Revisão crítica é obrigatória** para entrega que afirma resultado, mede quantidade ou sustenta
enunciado (escopo reduzido quando só reproduz resultado conhecido). É dispensada, com motivo, em
falha operacional, devolução formal e tarefa puramente documental. Não há dispensa por pressa.

O crítico recebe o bundle e a entrega, não a discussão. Sequência: contrato → execução → lacuna
entre os dois → nulo → controles → linguagem → explicação rival mais barata (se existe e não foi
excluída, é `bloqueante`) → o que sobreviveu. Saída: `avaliacao.revisao_critica` com
`## Contrato e execução`, `## Achados` (severidade e menor conserto), `## Explicação rival`,
`## O que não caiu` e `## Oportunidades`. O parecer decide se a entrega pode ser integrada **como
escrita**; quem propõe a tese substituta deixa de ser crítico. Achado `bloqueante` impede
integrar e o integrador não o rebaixa.

**O integrador confere**, nesta ordem: proveniência e hashes; schema; contrato e escopo; ground
truth; consistência entre output e relatório; controles; linguagem epistêmica; originalidade
quando pertinente; autorização de integração. Decisões válidas: `accept_delivery`,
`reject_formal`, `reject_operational`, `record_scientific_failure`, `return_for_formal_fix`.
Aceite gera exatamente um evento canônico; projeções derivam depois.

**Pós-condição:** sem prosa inferida, dá para responder qual bundle governou a execução, qual
código e input produziram cada output, qual evidência sustenta ou refuta cada afirmação, quem
revisou, qual transição foi integrada e quais projeções derivam dela.

## 7. Oportunidades

Oportunidade é algo que vale fazer e ninguém pediu. **Qualquer papel detecta, a qualquer momento,
sem interromper a tarefa. Quem detecta não decide se vale.**

**Gatilhos:** coincidência numérica (registre antes de julgar); anomalia estrutural; adjacência
não explorada (diga por que ainda não foi explorada); resultado negativo bem-feito; ao fim de
tarefa com sinal positivo, três perguntas que não sejam o próximo passo óbvio, uma de outro
domínio. Especulação nasce com uma frase de hipótese, uma de por que pode funcionar e uma de teste
mínimo, ou não está pronta.

**Tipo, antes de tudo.** Se o desfecho ideal é uma edição em documento do projeto, não é
`pesquisa`.

| tipo | o que é | quem resolve |
|---|---|---|
| `pesquisa` | pergunta sobre o objeto de estudo | `planejador` decide virar tarefa |
| `defeito` | erro em ferramenta, schema, norma ou processo | `planejador` decide; corrige quem tem permissão |
| `registro` | classificação errada, escopo inflado, enunciado sem incerteza | o rito do artefato afetado |

**ID:** só `node research/ferramentas/oportunidades.js criar` aloca `OP-NNN` (lockfile e
`research/oportunidades/RESERVAS.jsonl`). Nunca escolha o ID somando 1 ao maior. Antes de criar,
a ferramenta exige busca de duplicata; o que já existe recebe evidência na mesma linha.
`origem` nomeia tarefa e artefato. Para rotear ao papel certo, declare `--papel-alvo <papel>`.

**Estados:** `aberta → aceita → em_tarefa → encerrada`; `aceita → encerrada`; `aberta →
encerrada`; `sem_desfecho → encerrada`; `em_tarefa → sem_desfecho`; `aberta → recusada`. Toda mudança é ato com rastro, pela
ferramenta, nunca edição à mão:

| ato | comando | quem |
|---|---|---|
| aceitar | `oportunidades.js aceitar --id OP-NNN --motivo "<critério>" --papel planejador` | `planejador` |
| recusar | motivo escrito; silêncio não é recusa | `planejador` |
| virar tarefa | `planejar.js --criar`, ou `tarefas.js create ... --oportunidade OP-NNN --ator <quem>` | quem cria a tarefa |
| encerrar | `oportunidades.js encerrar` com artefato existente, comando que reconfere o critério e encerrador ≠ produtor; origens `aberta`, `aceita`, `em_tarefa` e `sem_desfecho` (`T-315`) | só `revisor-integrador` |
| sem desfecho | `oportunidades.js sem-desfecho --id OP-NNN --tarefa T-NNN --motivo "..."`, depois de a tarefa estar em estado terminal (`concluida`, `falhou` ou `cancelada`); em `falhou` por critério de morte, com `--criterio-da-op coincide ou difere` | `revisor-integrador`, ao concluir ou em rodada própria depois de `falhou`/`cancelada` |

`sem_desfecho` afirma só isto: nada resolveu a oportunidade e não há tarefa a caminho. Não volta
sozinha para a fila e continua prendendo tarefa bloqueada (só `encerrada` e `recusada` derrubam a
causa). Sai por uma aresta só, `sem_desfecho → encerrada` (`T-315`, `OP-1028`): `encerrar`, só com `--papel revisor-integrador`, `--artefato` (mín. 3 caracteres) e `--motivo` (mín. 20), e o histórico grava `[saida de sem_desfecho]` junto do artefato. Quem a usa **afirma** que um artefato resolveu a pergunta que a tarefa não resolveu; sem artefato nomeado a ferramenta recusa. Não há aresta de `sem_desfecho` para `aberta` nem `aceita`. `recusada` não vai para `encerrada`.

**Faixa `falhou`/`cancelada` — decidida pelo fluxo em 2026-11-28 (`T-311`, `OP-670`; `DEC-006` §6b, `DEC-009` §4).**
`DEC-006` §6b mandou "decidir essa subfaixa ou escalar de novo"; escalar deixou de ser saída (`DEC-009` §4) e o
dono ordenou em 2026-11-28 que nada dependa dele. A regra se lê do **evento terminal** da tarefa:

1. **`cancelada` → `sem_desfecho`.** Nada foi respondido. Quem cancela é o `diretor` (medido: 32 das 38
   `cancelada` saem de `bloqueada`, 5 de `criada`, 1 de `em_revisao`) e a tarefa nunca passa pelo integrador;
2. **`falhou` com `--oportunidade` → `sem_desfecho`.** O achado voltou à fila como OP nova e a pergunta da OP
   segue aberta (caso `OP-018 → T-032`: o gatilho declarado não disparou, `OP-027` carregou o achado);
3. **`falhou` por `--por-criterio-de-morte`** depende de o gatilho que disparou ser o da própria OP, declarado
   em `--criterio-da-op` (rótulo, como `--papel`: a ferramenta não compara os textos):
   - **`difere` → `sem_desfecho`.** Caso `OP-681 → T-176`: a OP morre por resposta, refutação ou duplicata, e
     `T-176` morreu pelo gatilho 3 do critério dela (não existir verificação que reprove afrouxamento) —
     nenhuma das três. A pergunta segue aberta;
   - **`coincide` → `encerrada`, por `oportunidades.js encerrar`** (artefato + três provas). Caso
     `OP-1020 → T-310`: o critério da OP é o mesmo texto que `T-310` declarou, e o gatilho que disparou foi esse;
     a pergunta da OP foi respondida e o artefato que a respondeu existe, que é o que a linha 47 de
     `research/schemas/oportunidade.schema.md` cobre. O `sem-desfecho` **recusa** esse caso e aponta `encerrar`;
   - conta o gatilho que **disparou**, não o critério que a tarefa herdou ao copiar o da OP.

**Quem aplica:** o `revisor-integrador` (`DEC-007`), em qualquer rodada sua depois da transição terminal. Não é "na
rodada que conclui": `falhou` sai de `em_conformidade` (25 de 33) ou de `em_revisao` (8 de 33, antes de o
integrador ver a tarefa), e `cancelada` nunca passa por ele. `--papel` é rótulo declarado e não autenticado.
O `--papel agente-cientifico` que aparece nos três atos de 2026-11-28 (`OP-681`, `OP-598`, `OP-694`) é a única
exceção: aplicação retroativa pela tarefa que instalou a regra, declarada no `.log.md` de cada uma e sujeita à
conformidade do integrador dessa tarefa. Daqui em diante o ato é do integrador.

**Por que `sem_desfecho` e não outro estado.** `encerrada` exige o artefato que **resolveu** (`DEC-006` §2; schema
linha 47) e em 1, 2 e 3-`difere` nada resolveu. `recusada` é decisão do planejador sobre OP não trabalhada e não
tem aresta desde `em_tarefa`. `aceita`/`aberta` reabrem o laço de recriação, e a guarda de duplicata não o fecha:
chamando `planejar.triar` de verdade, dispara em 33 de 66 pares OP→tarefa (30 apontando a tarefa certa) e em
**nenhum** dos quatro casos presos; `tarefasVinculadasA` acha tarefa para 0 de 67 OPs (remedido em 2026-11-28).

**O campo `oportunidade` do evento não é a origem.** No de `falhou` nomeia o achado novo; no de `bloqueada`, que
antecede a `cancelada`, nomeia a **causa do bloqueio** (`T-150 → OP-606`, `T-179 → OP-758`; 0 das 38 `cancelada`
o trazem no evento terminal). A origem é o `--id` declarado, e o comando recusa o `--id` que aparece nesse campo
sem ser o vínculo gravado em `tarefa.criada`.

**Na dúvida, `difere` — e o custo é declarado.** `sem_desfecho` tem **uma** saída por ferramenta,
`sem_desfecho → encerrada` (`ORIGENS_QUE_ENCERRAM` em `oportunidades.js` é `aberta`, `aceita`, `em_tarefa`,
`sem_desfecho`, desde `T-315`/`OP-1028`), e ela exige artefato que **resolveu**; `aceitar` só sai de `aberta`, e
`sem_desfecho` não volta à fila. `encerrada` não tem saída. Então um `encerrada` dado por engano não se desfaz, e a
escolha segue epistêmica: `encerrada` **afirma** que algo resolveu a pergunta (e derruba a causa de bloqueio de tarefa presa a
ela), e afirmar resolução sem prova é o que `AGENTS.md` §2.2 proíbe; `sem_desfecho` só nega resolução. O preço de
`difere` errado é uma OP parada, visível na retrospectiva, até o integrador a encerrar com artefato. Dúvida que a leitura do parecer e
do evento resolve se resolve lendo, e não declarando.

**Projeção:** `node research/ferramentas/oportunidades.js fila` gera
`research/projecoes/fila-oportunidades.md`. Nunca editada à mão, nunca fonte.

## 8. Zeladoria

Fila de `research/zeladoria/`, para defeito do **próprio fluxo**: alvo em `research/governanca/`,
`schemas/`, `taxonomia/`, `AGENTS.md`, ou texto e consistência de documento. Alvo em
`research/ferramentas/*.js`, `lib/`, `brain.js`, `server.js`, `test/`, `research/linhagens/`,
`research/evidencias/` ou REGISTRY é da fila de oportunidades, e `zeladoria.js criar` recusa
sozinho. O `zelador` leva **todos** os itens; cada um sai por `zeladoria.js resolver` ou
`zeladoria.js promover --op`. Com `--reservar`, a lease é da fila inteira; libere-a com o comando
da ordem. Detalhe em [[research/governanca/papeis/zelador.md]].

## 9. Histórico por arquivo

Para todo `X.md` sob `research/` existe `X.log.md`, criado **no mesmo ato**
(`npm run research:historico -- criar|registrar <alvo> --motivo "..." [--tipo] [--papel] [--origem]`).
Isentos, lista fechada: os próprios `*.log.md`; `research/projecoes/`; `bundle/`, `lease/` e
`outbox/` de tarefa; `eventos/`; `tarefa.md`. Quem já tem história por construção não ganha uma
segunda.

- **Append-only, literal.** Entrada gravada nunca é editada nem removida; correção é entrada nova.
- **O `motivo` é o produto.** Responde *"por que este arquivo precisou mudar?"*. Rejeitado:
  "atualiza documento", "corrige texto", "melhoria", "pedido do dono". Aceito: "o schema aceitava
  dois estados terminais ao mesmo tempo".
- **Formato:** `| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |`, com
  `tipo_mudanca` em `criacao | correcao | extensao | reclassificacao | retratacao | consolidacao
  | migracao | remocao` e `digest_depois` = SHA-256 do alvo depois da mudança, 12 hexadecimais.
- **Remover arquivo** é a única exceção ao append-only, e só por decisão registrada em
  `DECISOES.md`: o `X.log.md` recebe uma entrada final `remocao` com a decisão e o commit onde os
  dois continuam legíveis, e o par sai junto. (`DEC-013` removeu sem essa entrada final; o commit
  `348f3182` guarda os logs inteiros.)
- **Mudança sem entrada é defeito.** O conserto é acrescentar a entrada com o motivo real, nunca
  ajustar o digest para calar o alarme.

## 10. Fontes e escrita

**Escritor único.** Cada entidade e transição tem uma superfície canônica e um papel autorizado a
integrá-la. Proibido: editar fonte canônica e vista como duas operações; usar vista humana como
fallback de escrita; resolver divergência escolhendo a cópia mais recente; o executor marcar a
tarefa e também integrar.

| superfície | natureza | quem escreve |
|---|---|---|
| registro canônico | identidade, afirmação, eventos | `revisor-integrador` |
| bundle | snapshot imutável de contexto | `agente-cientifico`, etapa 0 |
| workspace de tarefa | outputs e manifests | `agente-cientifico` |
| decisão de integração | parecer e transição | `revisor-integrador` |
| projeção | vista regenerável | gerador determinístico, nunca papel |
| legado (`fontes-legadas/`) | registro histórico | ninguém; só overlay/relação |
| `artigos/` | texto autoral nascido no repositório | `revisor-integrador`, por nota datada visível |
| `fontes-tNNN/` (raiz) | cópia verbatim de fonte externa ou só existente no git | `agente-cientifico`, etapa 0, com sidecar; depois imutável |
| `research/tarefas/T-NNN/fontes-externas/` | extrato de fonte externa | `agente-cientifico` |
| `research/objetivos/OBJETIVOS.md` | texto dos objetivos | corpo: só o dono; notas datadas: `revisor-integrador` |

```text
CANONICO --snapshot--> BUNDLE --execucao--> ENTREGA
   ^                                      |
   |------------ integracao revisada -----|
CANONICO --derivacao--> PROJECOES
```

Não existe `ENTREGA → PROJECAO` nem `PROJECAO → CANONICO`. Integração exige lease sobre a
entidade — lease expirada não autoriza sobrescrita: exige nova verificação do estado canônico — e tem `integration_key = bundle_id + task_id + delivery_digest + decision_type`: a mesma
chave não gera dois eventos. Projeção divergente: bloqueie o consumo, preserve as duas leituras
como evidência, regenere do canônico; nunca copie o valor "certo" à mão nos dois lados.

**`artigos/`.** O `agente-cientifico` propõe na `outbox/`; o integrador escreve, depois de
parecer de mérito, só **nota datada visível** (data, tarefa, oportunidade, ressalva de que não é
texto do autor), entre marcadores `% --- nota datada T-NNN / OP-NNN (data) ---` e
`% --- fim da nota datada T-NNN ---` no `.tex` (comentário HTML no `.md`). O texto anotado não
muda um byte. Mudar enunciado, prova ou conclusão, criar artigo ou publicar é ato do autor ou do
dono. O `.pdf` fica defasado até o dono recompilar. Histórico em `<arquivo-completo>.log.md`; não
há guarda de código, a cobrança é de rito.

**Cópia congelada.** Critério: os bytes são a evidência? Sim (citação por linha ou por sha256 fora
de bundle, ou texto sem outra cópia viva) → cópia verbatim em `fontes-tNNN/` na raiz (`NNN` = a
tarefa que cria; só esse padrão é reconhecido), com sidecar `<arquivo>.meta.md` (`alvo`,
`alvo_sha256`, `alvo_bytes`, tarefa, `fonte_referencia`) e históricos, tudo no mesmo ato; depois,
imutável — correção é nova raiz. Cada tarefa cria a sua raiz; tarefa posterior não acrescenta
arquivo a raiz alheia (cria `fontes-tMMM`). Não (extrato do projeto) → `research/tarefas/T-NNN/fontes-externas/`
com front matter próprio. Texto que só existe no git é a mesma classe: `fonte_referencia` traz
`git show <commit-completo>:<caminho>`, e a recuperação usa `execFileSync`/`spawnSync`. Exceções
históricas que não são modelo: `fontes-t225/` e `research/tarefas/T-080/fontes-externas/`.

**Objetivos.** O bloco entre `<!-- inicio-texto-do-dono -->` e `<!-- fim-texto-do-dono -->` de
`research/objetivos/OBJETIVOS.md` é só do dono. Agentes só acrescentam notas datadas em
`## Notas datadas`, entre `<!-- inicio-nota ... -->` e `<!-- fim-nota ... -->`, aplicadas pelo
integrador; nota não muda status nem texto de objetivo.

## 11. Legado e migração de entidade

**Um fluxo por entidade.** Ela migra inteira ou fica no legado. Proibido: tarefa nos dois
ledgers, status corrente em dois registros, executor atualizar Markdown e evento canônico,
integrar a mesma entrega pelos dois protocolos. O registro de migração declara somente `legado | preparada | validada | migrada`.
`migrada` é a única fase que transfere autoridade para `research/`. Criar outra fase que transfira
autoridade exigiria antes barra normativa e portão próprios.

**Não usurpação.** A camada não modifica artefato histórico, não renumera IDs, não declara
projeção obsoleta por conta própria, não cria claim ou retratação sem o rito. Documento legado se
lê pelo mapa `research/migracao/MAPEAMENTO-LEGADO.md`, e o texto original permanece.

**Shadow read** em `preparada` e `validada`: montar bundle somente leitura, resolver referências,
detectar conflito, simular projeção. Não escreve transição científica; a diferença vira
`conflict_record`. Corte é por linhagem ou tarefa fechada, nunca o repositório inteiro, e exige as sete: nenhuma
tarefa em execução; estado legado congelado e identificado; bundle inicial gerado; aliases de IDs
resolvidos; escritor canônico nomeado; rollback documental definido; projeções marcadas como
derivadas.

**Bundle e legado:** o `agente-cientifico` lê legado enquanto monta. Congelado o bundle, só o
bundle; faltou contexto, devolve. Reabrir o legado seria refazer a etapa 0 sabendo o que o
resultado precisa.

**Passos:** (1) registrar em `research/migracao/propriedade.md`; (2) criar o equivalente
`preparada`, **transcrevendo** sem **atribuir**; (3) comparar corpo, digest, IDs, relações e
transcrição; (4) bloquear divergência; (5) `validada` após auditoria; (6) `migrada` numa única
alteração; (7) legado só como projeção. Nunca há sincronização bidirecional.

| verbo | o que é | quem | quando |
|---|---|---|---|
| transcrever | copiar, como citação literal, o que o legado declara sobre si | quem prepara | passo 2 |
| atribuir | decidir `tipo_enunciado`, `rigor`, `estado_epistemico`, `originalidade`, `modo_sustentacao` | revisor | antes do passo 6 |

| fase | exige |
|---|---|
| `preparada` | equivalente criado, origem e digest, transcrição em bloco delimitado (sem campo epistemológico no front matter) |
| `validada` | auditoria de **fidelidade**: corpo idêntico por digest, transcrição conferida, IDs e relações |
| `migrada` | **classificação canônica atribuída por revisor**, com a evidência de cada atribuição |

Lastro não-Markdown se declara em `lastro_nao_markdown` (`caminho_historico`, `estado`
`preservado|nao_preservado`, `funcao`); lista ausente é lastro **não aferido**. Para claims do
`REGISTRY`, `npm run research:migrate -- prepare-claim` exige que o revisor forneça as
classificações; `compare-claim` compara hashes antes de validar.

**Falha segura** — bloqueia integração: digest divergente, referência ambígua bloqueante, schema
inválido, conflito de estado, dual-write, conclusão mais forte que a evidência.

## 12. Claim nativo

Claim que **não** tem linha no `REGISTRY` legado: dossiê `research/evidencias/brain/C-NNN/evidencia.md`
sem `legado_id`. Lista: `grep -L -E '^legado_id:' research/evidencias/brain/C-*/evidencia.md`
(com denominador e controle positivo, `AGENTS.md` §2.10). Não ganha linha em `propriedade.md`.

**Quem cria:** o `revisor-integrador`, depois de aceitar a entrega, e `ator_criacao` ≠ executor ≠
crítico. A tarefa entrega `outbox/evidencia.md` com `<N>` no lugar do ID; o parecer cobre
enunciado **e** classificação e declara *candidato a claim nativo*.

**Passos**, na raiz do repositório:

1. reexecute o artefato e compare `sha256` (LF) do código e da saída com os declarados;
2. `node research/ferramentas/revisao-critica.js bloqueios` no instante da criação, com
   denominador e controle positivo; parecer bloqueante contra a tarefa ou dependência: pare;
3. confira parecer e evento de aceite (`tarefas.js verify --root research/tarefas --id <T-X>` dá
   `status concluida`), três atores distintos e nenhum achado `maior`/`bloqueante` aberto;
4. rigor: R0, R1 e R2 não entram em `research/evidencias/brain/` em nenhum `estado_documental`
   (`rascunho` não tira da superfície); só `R3` e `R4` nascem, com `estado_documental: ativo`;
5. ID = `max(C-NNN em brain/, C-NNN no REGISTRY) + 1`, e reserve com `mkdir` **sem `-p`** (e sem
   `-Force` no PowerShell); se falhar, recalcule. Pasta vazia órfã é removida ou reutilizada no
   mesmo ato, nunca deixada para o ator seguinte;
6. exclua dual-write: `grep -c -E '^\| C-<N> ' research/migracao/propriedade.md fontes-legadas/brain/REGISTRY.md`
   dá zero nos dois, e o controle com `C-112` dá 1 em cada;
7. grave o dossiê a partir dos bytes da `outbox/`, com `rascunho_sha256`, mudando só o mecânico
   (id, alvo, título, bloco `[!afirmacao]`, proveniência) e o `menor` cujo conserto o parecer
   escreveu; `maior` ou `bloqueante` se devolvem. Enunciado, escopo, números e classificação não
   mudam;
8. `historico.js criar` no mesmo ato, com o comando e a saída de cada condição no motivo;
9. `npm run research:preflight`; se este ato o quebrou e não há conserto, remova só a pasta criada.

Cabeçalho obrigatório: `id: EVD-A-BRAIN-C-<N>`, `estado_documental: ativo`, `alvo`, `tipo_enunciado`, `estado_epistemico`,
`rigor`, `originalidade: nao_avaliada`, `modo_sustentacao`, `origem_claim: nativa`,
`tarefa_origem`, `parecer_merito`, `conformidade_evento`, `ator_executor`, `ator_critico`,
`ator_criacao`, `rascunho_sha256`, `relacoes.apoia` — contrato em
[[research/schemas/evidencia.schema.md]]. A guarda `(d) claims nativos` de
`research/ferramentas/guardas-superficie.js` confere presença e coerência no preflight, não a
verdade. Número já visto por preflight verde não se reusa; desistir é retratação. Passar de `em_revisao` a
`ativo` é **promoção** e paga a barra inteira de novo.

## 13. Melhoria contínua e pulso da pesquisa

O `revisor-critico` tem um segundo alvo: o **fluxo**. A retrospectiva
(`npm run research:retrospectiva`) roda por acúmulo, não por calendário: 10 tarefas terminais, 3
devoluções ou rejeições, 1 `bloqueante` reincidente, ou 1 defeito de norma ou ferramenta que
travou o fluxo.

- **Entradas, todas com número:** tempo por estado nos eventos; arquivos corrigidos mais de uma
  vez nos `*.log.md`; achados reincidentes; falhas por classe; oportunidades paradas; propostas
  anteriores não aplicadas.
- **Perguntas:** onde parou; o que foi refeito; o que reincidiu; o que a norma exigiu e ninguém
  cumpriu; o que foi decidido e não aplicado; o que ficou mais caro sem ficar mais seguro (remover
  rito é resultado legítimo).
- **Saída:** `avaliacao.retrospectiva` com `## Medidas`, `## Achados`, `## Propostas`,
  `## Não aplicado`, `## Encerrados` e `## Pulso da pesquisa`. Achado vira oportunidade `defeito`;
  não há fila própria.
- **Limites:** não muda norma (propõe); não avalia agentes; não cria rito novo antes de tentar
  remover o que falhou; "mais disciplina" não é proposta.

**Pulso da pesquisa**, no mesmo ato: hipóteses testadas (terminal que respondeu à própria
pergunta, inclusive `falhou` pelo critério de morte; com parecer bloqueante aberto conta como
*contestada*), razão pesquisa/rito, claims que mudaram de estado ou fase, labs ativos e parados,
oportunidades de pesquisa. **Regra do vazio:** dois pulsos seguidos com zero hipótese testada
invertem a ordem do `planejador` — pesquisa com artefato pronto passa à frente de defeito de
rastreabilidade, até haver hipótese testada; defeito que bloqueia continua primeiro. Resultado
negativo é progresso.

## 14. Mudar norma

A norma é editável pelo fluxo, pelo papel competente, com o rito de qualquer entrega: tarefa com
critério de morte, parecer de mérito, conformidade e entrada no `.log.md` (`DEC-009`). O quórum
escala com o nível (`DEC-010`):

| nível | o quê | quórum | cobrança |
|---|---|---|---|
| 3 | `AGENTS.md` inteiro (as âncoras ficam em §2.0, §2.5, §2.12 e §4) e o próprio mecanismo: `catraca-normativa.js`, `validar.js`, `catraca-normativa.test.js`, mais a chamada do quórum em `tarefas.js` | 3 linhagens independentes (3 subagentes de rótulos distintos, §1, `DEC-014`) | catraca no preflight + `tarefas.js` recusa `concluida` abaixo de 3 linhagens com papel |
| 2 | o resto de `research/governanca/` | 3 rótulos distintos | rito de `tarefas.js` |
| 1 | o resto do acervo | 3 rótulos distintos | rito de `tarefas.js` |

"Linhagem" é o rótulo completo do ator, sem espaço nas pontas e em minúsculas (`DEC-014`, que reverte
o item 4 de `DEC-013`): `sub-orq-a`, `sub-orq-b` e `critico-T311-s1` são três linhagens, e o
mesmo rótulo em três transições é uma. Rótulo que é exatamente um nome de papel (`critico`,
`diretor`) não conta. A independência é de contexto, não de modelo nem de quem escreve o pedido;
o risco de um orquestrador fechar sozinho mudança de nível 3 está dito em `DEC-014`. A catraca guarda âncoras de texto dentro da janela de
cada seção protegida e reprova marcador de anulação ali dentro; acrescentar texto ao redor passa.
Ela não impede a própria deleção — torna-a visível, com `validar.js` e `npm test` vermelhos no
mesmo ato.

Desde `T-317` (`OP-1035`) a catraca guarda também o **corpo** de quem decide o quórum
(`exigirQuorumNivel3`, `janelaNivel3`, `arquivosNivel3Tocados`, `NIVEIS`, `linhagensDaTarefa` e o
resto de `CORPOS_GUARDADOS`): um digesto por declaração, repetido no teste. Reescrever um corpo
reprova no preflight e nomeia a função. Reescrever corpo, tabela e espelho num ato só continua
passando: o que o segura é o quórum de 3 linhagens, cobrado pelo próprio código reescrito (limite
medido em `T-317`, casos QG e LE). `concluida` roda a catraca quando a entrega tocou nível 3
(`CATRACA_N3_REPROVADA`), e os testes de quórum rodam no preflight (`npm run research:testes-quorum`).

Desde `T-318` (`OP-1040`) esse gate também não é cego ao que o `node --test` perdoa. `node --test`
sai 0 com teste pulado (`test.skip`, `todo`, `{ skip: true }`, `t.skip()`) e com teste que
sumiu; por isso `TESTES_QUORUM` (em `catraca-normativa.js`, com digesto e espelho no teste) lista
por nome completo os testes que têm de rodar. `conferir` reprova skip/todo/only em código, nome
removido, renomeado ou duplicado e teste que o filtro de `package.json` seleciona sem estar na
lista; e `research:superficies`, perna do preflight, roda `gate-testes-quorum.js`, que lê o TAP e
exige cada nome executado e `ok`, sem `# SKIP`, `# TODO`, fail nem cancelled. `concluida` roda só
a conferência estática; o TAP roda no preflight. Limite medido (`T-318`, `outbox/resultado.md`
§5): quem apaga os testes, tira os nomes da lista e recalcula tabela e espelho num ato só ainda
passa, e o que o segura é o quórum de 3 linhagens. O piso medido desse laço é de 6 edições em 3
arquivos, no caso QZ do parecer `RC-T-318` (esvaziar o corpo das rotas A e B com `return;`, mantendo
nomes e listas): a camada nova pega skip e remoção, e não pega teste de nome intacto com corpo
esvaziado. O piso do laço antes de `T-318` era 7, então ele não subiu.

Antes de acrescentar regra, procure a que pode sair. Regra nova mora num destes três lugares —
`AGENTS.md`, este arquivo ou o arquivo do papel —, nunca num arquivo novo de norma; a decisão que
a originou entra em [[research/governanca/DECISOES.md]].

## research/governanca/DECISOES.md

---
id: research.governanca.decisoes
tipo_documento: governanca.decisao
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-11-28
atualizado_em: 2026-12-02
---

# Decisões do dono

Registro único das decisões `DEC-*`: o que cada uma decidiu e o que ainda vale. A regra viva já
está em `AGENTS.md`, [[research/governanca/FLUXO.md]] ou no arquivo do papel; aqui fica de onde
ela veio. O texto completo das decisões consolidadas está no Git, no commit `348f3182`
(`git show 348f3182:research/governanca/<arquivo>`).

Decisão nova entra **neste arquivo**, como seção nova com o número seguinte, e a regra que ela
cria vai para um dos três lugares de norma. Não se cria arquivo novo por decisão.

| id | data | em uma linha | vale? |
|---|---|---|---|
| `DEC-001` | 2026-08-04 | `research/` nasce, migração incremental, sem dual-write, sem `brain.db` | sim |
| `DEC-002` | 2026-08 | ROADMAP é histórico; `objetivos` e `fronteiras` são projeção | sim — [[research/migracao/DEC-002-regra-dos-talvez.md]] |
| `DEC-003` | 2026-08 | decisão das dez oportunidades abertas da época | registro — [[research/oportunidades/DEC-003-decisao-das-oportunidades-abertas.md]] |
| `DEC-004` | 2026-08-12 | autonomia total: a barra de evidência substitui o dono como gate | sim, com as emendas abaixo |
| `DEC-005` | 2026-08-12 | a condição 3 é um refutador, mais um auditor de rito | sim |
| `DEC-006` | 2026-09-07 | oportunidade cuja tarefa concluiu sem resolvê-la vai para `sem_desfecho` | sim |
| `DEC-007` | 2026-09 | quem move a oportunidade ao concluir é o `revisor-integrador` | sim |
| `DEC-008` | 2026-09-08 | piloto de frente científica: a frente admitida é servida antes de tudo | sim, enquanto existir `piloto-frente-admitida.md` |
| `DEC-009` | 2026-09-08 | três diretrizes primárias; a norma passa a ser editável pelo fluxo | sim |
| `DEC-010` | 2026-09-08 | o quórum para mudar norma escala com o nível dela | sim |
| `DEC-011` | 2026-09-09 | publicação retida até um problema do milênio resolvido | sim |
| `DEC-012` | 2026-10-07 | duas semanas só de pesquisa | **expirou** em 2026-10-21 |
| `DEC-013` | 2026-11-28 | a norma é consolidada em três lugares; um agente com subagentes opera o fluxo | sim |

## DEC-001 — convivência controlada (2026-08-04)

Criação de `research/` na raiz, migração incremental, propriedade explícita por entidade,
proibição de dual-write, projeções derivadas e Git local como recuperação. Item não migrado
continua canônico no legado (hoje `fontes-legadas/`, `AGENTS.md` §4); item migrado tem
`research/` como única origem. `brain.db` não é fonte, cache nem fallback. Vive em `AGENTS.md`
§2.7 e §4 e em `FLUXO.md` §11.

## DEC-004 — autonomia total (2026-08-12)

O dono disse: *"o sistema é totalmente autônomo, não pode depender de mim, eu vou ter minhas
ideias e colocar na fila de tarefas para serem realizadas pelos agentes"*.

- **A barra de quatro condições substitui a aprovação do dono** (`AGENTS.md` §2.5). Ela vale
  também para ele: ele veta, não promove por assinatura.
- **O dono é fonte e veto.** Criar tarefa é opcional e entra na frente; aceitar oportunidade é do
  `planejador`; vetar é a qualquer momento, sem justificar.
- **A autonomia não autoriza:** o planejador criar tarefa que promove; tarefa sem critério de
  morte; silenciar.
- **Emendas:** a condição 3 foi trocada por `DEC-005`. "Mudar norma continua exclusivo do dono"
  caiu por `DEC-009`. O teto de fila foi desligado por ordem do dono em 2026-09-01
  (`TETO_PADRAO = Infinity` em `planejar.js`), e isso desligou junto a cota por classe; se a cota
  deve voltar sozinha segue em `OP-567`.

## DEC-005 — um refutador mais um auditor (2026-08-12)

A norma dizia "quórum adversarial de dois atores, cada um instruído a refutar", e o sistema nunca
fez isso: o segundo ator é o integrador, que confere rito. A condição 3 passou a ser **um parecer
de mérito** do `revisor-critico`; a condição 4 assume o segundo ator. O termo "quórum
adversarial" saiu da norma. **Fica desprotegido, e é dito:** erro de mérito que um único crítico
não enxerga atravessa. O texto das condições 3 e 4 é o de `AGENTS.md` §2.5.

## DEC-006 — `sem_desfecho` (2026-09-07)

Pergunta: que estado tem a oportunidade quando a tarefa dela termina sem resolvê-la? O dono:
*"Estado novo, ex. `sem_desfecho`."* Aresta única `em_tarefa → sem_desfecho`, só com tarefa
`concluida`, por ato com rastro (`FLUXO.md` §7). O passivo de órfãs anterior segue sem decisão; a
faixa `falhou`/`cancelada` foi decidida em 2026-11-28 (nota abaixo). Nota de
2026-11-27, decisão do dono, texto literal *"Sim, ligar OP à tarefa"*: `tarefas.js create
--oportunidade OP-NNN` grava o vínculo e leva a OP a `em_tarefa` (`T-309`); a saída automática
de `em_tarefa` continua sem gancho. **Nota de 2026-11-28:** a faixa `falhou`/`cancelada` foi
decidida pelo fluxo (`T-311`, `OP-670`; `DEC-009` §4 tirou a decisão do dono e o dono ordenou que
nada dependa dele): `cancelada` e `falhou` com `--oportunidade` vão a `sem_desfecho`; `falhou` por
critério de morte vai a `sem_desfecho` se o gatilho difere do da OP e a `encerrada` (por `encerrar`)
se coincide. `DEC-006` §6b dizia "decidir essa subfaixa ou escalar de novo"; o parágrafo de 2026-09-07 do
documento original (commit `348f3182`) fica como foi escrito. Dono, em chat, 2026-11-28: *"uma das premissas
do projeto é ele andar sozinho sem mim, então não existe 'é uma decisão que só você pode tomar', tem que ter
um fluxo de validação que siga sem mim"*. A regra, o fundamento por caso (`OP-1020 → T-310`, `OP-681 →
T-176`, `OP-598 → T-150`, `OP-694 → T-179`, `OP-018 → T-032`), a guarda de duplicata remedida e o custo de
`sem_desfecho` não ter saída (`OP-1028`; a saída `sem_desfecho → encerrada`, só do integrador e com artefato, foi instalada por `T-315` em 2026-11-29) estão em `FLUXO.md` §7 e no item 10 de
`papeis/revisor-integrador.md`. Isto resolve a parte (2) de `Z-111` para este texto.

## DEC-007 — quem move a oportunidade (2026-09)

O dever de mover a oportunidade de origem ao concluir a tarefa é do `revisor-integrador`, e está
escrito no papel dele (item 10 da ordem de verificação): transicionar primeiro, mover depois; "ou
registre por que não" é parte do dever. Não estendeu `sem_desfecho` a `falhou`/`cancelada`; essa
faixa foi decidida depois (`T-311`, nota de `DEC-006` acima).

## DEC-008 — piloto de frente científica (2026-09-08)

A etapa elegível da frente declarada em `research/governanca/piloto-frente-admitida.md` — tarefa
e lab — é servida **antes da zeladoria e de todas as faixas**, com as mesmas guardas de separação
e lease; sem etapa elegível, a recusa vai para `tentativas.jsonl` e a escada segue igual. O
arquivo da frente é escrito pelo dono ou por quem ele autorizou; ausência dele é o comportamento
anterior. Cotas: preparação 12 rondas; ciência 24 rondas ou 7 dias; sem prorrogação automática.
Manutenção só interrompe a frente por impedimento demonstrado. Com o preflight vermelho, a frente
pode executar e ser revisada, mas nada se integra. O piloto termina por cota, prazo ou remoção do
arquivo; o código fica, inativo.

## DEC-009 — diretrizes primárias (2026-09-08)

1. **Diretriz 1 é o fim:** pesquisa científica de ponta. Toda a plataforma é meio.
2. **Diretriz 2 é o teste:** toda decisão registrável declara como serve à diretriz 1.
3. **Diretriz 3 é a forma:** nada se cumpre por meio que dependa de decisão humana.

Onde norma existente conflita com as três, a norma cede. O item "mudar norma é do dono" caiu: a
norma passou a ser editável pelo fluxo, pelo papel competente, com o rito de qualquer entrega. O
item "escrever em `legacy/`" perdeu o objeto quando a pasta saiu. Sobreviveram originalidade e
publicação, intenção irreconstruível e veto — hoje `AGENTS.md` §2.12. **O risco nomeado:** o
fluxo pode afrouxar a própria barra; a resposta é do fluxo, não do dono (`DEC-010`). **Como saber
se falhou:** a dependência do dono volta com outro nome; ou a barra ou a lista do dono afrouxa —
e aí se reverte primeiro.

## DEC-010 — quórum por nível (2026-09-08)

O dono: *"o sistema deve ser totalmente alterável pelos agentes, porém precisamos criar mecanismos
para alterações de normas mais importantes, exemplo: quanto maior o nível da norma mais agentes
independentes de concordar com a alteração"*. O desenho foi entregue por `T-176`/`T-177` (catraca
de nível 3 e cobrança de quórum em `tarefas.js`) e está em `FLUXO.md` §14. A catraca protege o
próprio mecanismo, e isso é um laço que código sozinho não fecha: fecha-se com código mais quórum.

## DEC-011 — publicação retida (2026-09-09)

O dono: *"não vamos submeter até ter resolvido um dos problemas do milenio.. vamos incorporar tudo
que aprendemos para o projeto"*. Lido como reter **submeter ou publicar** qualquer artefato do
projeto. "Resolvido", para o fluxo: existe claim em `research/evidencias/brain/` cujo enunciado-alvo
é o enunciado oficial de um dos sete problemas do Clay Mathematics Institute (ou um caso que o
próprio enunciado nomeia como suficiente), passando as quatro condições com demonstração formal e
rigor `R4`. Publicar continua ato do dono; o fluxo só confere a condição. Nada espera por isso:
artigos prontos ficam prontos e não submetidos. Portadores das lições: `OP-691` a `OP-694`.

## DEC-012 — duas semanas só de pesquisa (2026-10-07 a 2026-10-21)

O dono escolheu a opção *"Duas semanas só de pesquisa"*: o planejador e o diretor não criaram
tarefa de plataforma ou migração, salvo para destravar pesquisa viva ou preflight vermelho.
**Expirou em 2026-10-21** e não vale mais.

## DEC-013 — a norma em três lugares, operada por um agente com subagentes (2026-11-28)

O dono, verbatim: *"preciso simplificar isso (abaixo), vc vai trabalhar sozinho nisso, vai usar um
subagente como revisor. o processo desse chat vai seguir fora do fluxo normal (fluxo proprio, vc e
o subagente revisor critico). A quantidade de arquivo de regras está absurdo, na pratica estou
usando apenas um agente (com subagentes) para realizar o fluxo completo."*

**O que fica decidido:**

1. **A norma mora em três lugares:** `AGENTS.md`, `research/governanca/FLUXO.md` e
   `research/governanca/papeis/`. Este arquivo registra as decisões. Dos 34 arquivos que havia
   em `research/governanca/`, saem 25 — dez `DEC-*`, `DESPERTAR.md`, `PAPEIS.md`,
   `FONTES-E-ESCRITA.md`, `PROTOCOLO-DE-CONVIVENCIA.md`, os dez protocolos e o arquivo do papel
   aposentado —, cada um com o seu `.log.md`, e o texto dos dois está no commit `348f3182`
   (`FLUXO.md` §9). Dois ficaram até `T-311` terminar, porque ela os editava: `DEC-006` e
   `protocolos/oportunidades.md`. **Nota de 2026-11-28:** `T-311` fundiu o §5 deles em `FLUXO.md` §7 e na
   seção DEC-006 deste arquivo e os apagou com os `.log.md`; os dois já estão entre as 25 remoções contadas contra `348f3182` (`git diff --name-status 348f3182 HEAD -- research/governanca/`, só as linhas D, sem `.log.md`: 25), e não somam a elas. `FLUXO.md` foi reescrito para
   absorvê-los; os sete papéis e `piloto-frente-admitida.md` ficaram.
2. **Um agente orquestra e subagentes executam e julgam**, cada um com `--ator` próprio. A
   separação de atores continua cobrada pelo código (`FLUXO.md` §2).
3. **A lista do dono, a barra, as três diretrizes e a proteção do legado são nível 3**, todas em
   `AGENTS.md` (§2.0, §2.5, §2.12, §4). A catraca foi reapontada e guarda 28 âncoras, como antes:
   as de `escalada-ao-dono.md` §1 e de `DEC-009` foram para `AGENTS.md`. As quatro condições não
   mudaram uma palavra.
4. *(Revertido por `DEC-014`.)* **Subagentes de um orquestrador são uma linhagem só** (`FLUXO.md` §1): assinam
   `sub-<orquestrador>-<letra>`, nunca nome de papel, e o nível 3 pede três orquestradores.

**Como foi feito, e o limite.** Por ordem do dono, fora do rito de tarefa: um agente escreveu e um
subagente revisor-crítico atacou a consolidação. Não houve tarefa, integrador separado nem três
linhagens — o que o nível 3 pediria. É o dono exercendo a norma diretamente, e é reversível por
ele a qualquer momento. A revisão crítica achou dez falhas; as corrigidas aqui foram regras que
sumiram (corte de migração, lease, raiz alheia, pasta órfã, promoção de claim nativo, filtros
do bloqueio, autoridade do legado), as diretrizes sem nível 3, ponteiros errados e `FLUXO.md`
fora do bundle. O último achado — nome de papel contava como linhagem própria — virou código:
`linhagensDaTarefa` não conta linhagem cujo nome é papel (`critico-x`, `integrador-y`, `diretor`). **Como saber se falhou:** uma regra que valia antes não está em nenhum dos
três lugares e faz falta numa rodada; ou volta a nascer arquivo novo de norma.

## DEC-014 — subagente independente conta como linhagem própria (2026-11-28)

O dono, verbatim, ao saber que `T-311` não conclui por `QUORUM_N3_INSUFICIENTE` (uma linhagem de
três): *"os ajudantes independente contam como 1 separado"*.

**O que fica decidido:** reverte o item 4 de `DEC-013`. No quórum de nível 3, cada subagente
independente — lançado do zero, com `--ator` próprio e sem herdar o contexto de quem executou ou
julgou a etapa anterior — conta como **uma** linhagem. O nível 3 continua pedindo três; muda o que
conta como uma.

**O que não muda:** as quatro condições de `AGENTS.md` §2.5, a separação de atores do `FLUXO.md`
§2 e a âncora de teste `linhagemDe`. Nome de papel sozinho (`critico`, `diretor`) continua não
contando: a linhagem é o rótulo do subagente, não o papel.

**Diretriz 2:** serve à diretriz 1 porque destrava o fluxo, que sob `DEC-013` opera com um
orquestrador e assim nunca alcançaria três orquestradores; sem isso nenhuma mudança que toque
nível 3 fecha, nem a que conserta o próprio quórum (`OP-1029`). Serve à diretriz 3 porque deixa
de depender de uma pessoa abrir três sessões.

**O risco, dito:** um orquestrador passa a poder fechar sozinho mudança de nível 3, com três
subagentes. A independência é de contexto, não de modelo nem de quem escreve o pedido. É o
caminho que `AGENTS.md` §2.12 descreve; aqui ele vem do dono (veto e reversão), não do fluxo, e é
reversível por ele. **Como saber se falhou:** uma mudança de nível 3 fecha com três subagentes e
um quarto ator acha nela um defeito de mérito que os três deviam ter visto.

**Implementação:** pelo rito, numa tarefa a partir de `OP-1029` (código em
`catraca-normativa.js` e texto em `FLUXO.md` §1 e §14).

## DEC-015 — estado da arte primeiro: progresso se mede contra a fronteira publicada (2026-12-02)

O dono, verbatim, em chat (2026-12-02, registrado em `OP-1051`): *"Não tem motivos para esse
projeto, depois de tanto tempo, não ter uma progresso sequer.. o progresso é só pegar algo que
nunca foi feito e tentar (temos um resultado novo)... o que estamos fazendo nesse projeto está
errado temos que ter diretrizes melhores, alinhamentos que não deixe redescobrir a roda, temos
que pegar o estado da arte e buscar um progresso"*.

**O que fica decidido:** vale `AGENTS.md` §2.13.

- Progresso é só o que muda o estado da arte publicado: resolver ou refutar enunciado que fonte
  publicada declara aberto; melhorar número publicado contra o melhor valor publicado; prova nova
  ou contraexemplo para afirmação publicada. Reproduzir, reformular ou medir objeto que só o lab
  define é instrumento.
- Nenhuma linha de pesquisa começa sem `fronteira.md` (melhor resultado publicado com marcador da
  §2.11, problema aberto como a fonte o enuncia, delta alvo, prazo de delta). Ideia do dono é
  posicionada na fronteira, não recusada.
- A busca externa vem antes do experimento; precedente achado depois é defeito de processo
  (oportunidade `defeito`). Prazo vencido sem mover número da fronteira: a linha fecha ou troca
  de alvo, com registro.
- Linha nova escreve a fronteira antes do primeiro experimento; linha viva, na próxima sessão que
  tocar nela. Nenhum lab para por isso.

**O que não muda:** as quatro condições de `AGENTS.md` §2.5 e a lista da §2.12. Nada passa a
esperar pelo dono: o delta é nomeado pelo papel competente (planejador, diretor,
`agente-cientifico`).

**Diretriz 2:** serve à diretriz 1 porque pesquisa de ponta é mover o estado da arte, e o fluxo
media rito e correção, não distância até a fronteira: medido em `OP-1051`, Hoede-Li entrou no lab de
clique 11 dias depois da abertura, Krpan-Povh 26 dias depois, e C-100, C-101 e C-105 eram o
Teorema 1 de Zagier 2017, achado só em 2026-12-02. Serve à diretriz 3 porque o delta é nomeado por
papel, sem decisão humana para abrir linha.

**O risco, dito:** a fronteira vira mais um rito preenchido sem leitura (delta genérico, marcador
de leitura copiado). Linha nova que só faz sentido por medida interna pode ser barrada por falta
de delta publicado, e o custo disso é pesquisa exploratória que a regra empurra para "instrumento".
**Como saber se falhou:** uma linha nova abre sem `fronteira.md`; um precedente publicado aparece
depois do primeiro experimento sem oportunidade `defeito`; ou, passados os prazos, nenhuma
fronteira teve número movido e nenhuma linha fechou ou trocou de alvo.

**Implementação:** `T-319`, a partir de `OP-1051` (texto em `AGENTS.md` §2.13, `FLUXO.md` §1,
`diretor.md` §2, `planejador.md` §2 e `agente-cientifico.md` §0.2). Cobrança em código fica em
oportunidade própria.

## research/governanca/papeis/agente-cientifico.md

---
id: research.papel.agente-cientifico.v1
tipo_documento: governanca.papel
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-10-27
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
> executa a montagem; o que ela exige está inteiro abaixo. O arquivo antigo está no Git
> (`git show 348f3182:research/governanca/papeis/aposentados/montador-contexto.md`). A decisão
> e o que a substitui estão em [[research/governanca/FLUXO.md]] §2.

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
| `legado`, `preparada`, `validada` | `fontes-legadas/` |
| `migrada` | `research/` |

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

**Qual é a raiz legada hoje:** `fontes-legadas/`. `legacy/` e `obsidian/` não existem mais
no disco; continuam citáveis apenas em bundle congelado e registro histórico datado, que não
se reescrevem (`AGENTS.md` §2.4). A nova raiz contém somente as origens declaradas no
manifesto de propriedade, não uma cópia do acervo inteiro: ausência ali significa fonte não
declarada, e nunca prova que o documento histórico não existiu.

Para caminho novo, use `fontes-legadas/`. Em código, nunca escreva a raiz à mão: leia por
`caminhoLegado` e grave caminho durável por `relativoLegado`, ambos de `lib/legado.js`
(`OP-317`, `OP-414`).

### 0.2 Portão de precedência — antes de montar tarefa que afirme novidade

Busque por **constante e termo técnico exato**, não por tema. Foi busca por tema que fez
uma cadeia algebricamente idêntica a um claim existente passar meses como inédita.

Uma lista escolhida a mão nunca sustenta afirmação de ausência. Antes de rodar o portão:

1. derive candidatos do `objetivo`, do `criterio_de_morte` e das linhas de claim ou
   retratação consultadas — identificadores, constantes, símbolos e substantivos técnicos;
2. registre a lista efetivamente executada, não a lista pretendida. Normalize Unicode e
   compare também as grafias ASCII e LaTeX pertinentes. Se a consulta passar por JavaScript
   ou shell, publique a serialização (`JSON.stringify`) e os code points: uma barra perdida
   por escape muda a consulta sem produzir erro;
3. use controles positivos nomeados: a mesma receita precisa reencontrar ao menos um caso
   conhecido de cada classe de grafia que declara cobrir. Controle que não reaparece invalida
   o negativo;
4. escreva o denominador correto. Resultado de lista manual é **"zero hits para estas
   consultas"**, nunca "zero precedentes", "RETRACTIONS negativa" ou "o tema não aparece".
   Só identificador canônico exaustivo ou ferramenta com cobertura testada autoriza negativo
   sobre a população declarada.

**Busca externa, antes do experimento** (`AGENTS.md` §2.13). A busca acima é interna ao
repositório. Antes do primeiro experimento de uma linha, busque também a literatura publicada:
levante o melhor resultado publicado e o problema aberto como a fonte o enuncia, e grave cada
referência com o marcador de leitura da §2.11 (`[LIDO — abstract]` não sustenta afirmação de
ausência). Confira que o delta alvo da `fronteira.md` não está já publicado. Precedente publicado
achado depois do experimento é defeito de processo: registre oportunidade `defeito`
(`oportunidades.js criar --tipo defeito`). Fonte que não abriu é vão de literatura, não licença.

Termo do objeto e grafia do termo são eixos diferentes: normalizar `O₂₅₆`/`O_{256}`/`O256`
não acrescenta `estabilizador` a uma lista que só continha constantes. Confira os dois.

Execute a busca por `node research/ferramentas/portao-precedencia.js buscar`, passando cada
consulta em `--termo`, cada arquivo ou diretório em `--em` e pelo menos um caso conhecido em
`--controle TERMO::ARQUIVO` para cada classe de grafia coberta. A ferramenta normaliza
Unicode/ASCII/LaTeX, publica consulta efetiva e code points, falha se algum arquivo não for
UTF-8, se um controle desaparecer ou se os hits excederem o teto de triagem.

- tema toca claim **retratado** → a linha está morta antes de nascer; registre e não monte;
- tema toca claim **confirmado** → não é descoberta; a tarefa é "validação numérica de
  `<ID>`", e o bundle diz isso explicitamente;
- as consultas registradas dão **zero hits** → registre consultas, raízes e controles.
  Ausência de precedente **não** foi estabelecida e não prova originalidade.

Em divergência entre fontes sobre o que já foi validado, prevalece a leitura
**conservadora** — a que não promove.

Para qualquer outra busca literal de termo exato — fora do portão acima, por exemplo
conferir se um trecho citado existe verbatim numa fonte — use `research/ferramentas/busca-literal.js`
(`buscar --termo T --em CAMINHO --controle TERMO::ARQUIVO`), nunca `grep` cru: o `grep` deste
ambiente aborta por SIGABRT quando `-i` e `-F` são pedidos juntos, e sob pipe isso vira "zero
ocorrências" com exit 0 — ausência atestada falsa (`OP-598`). Um zero só sai dali com controle
positivo.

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

Antes de citar por caminho um script de `legacy/` em `instrucoes.md`, confira se
`research/evidencias/` já tem sucessor declarado (comentário de cabeçalho do tipo "sucessor
de..."). Ferramenta legada nomeada sem essa checagem propaga defeito já registrado: o gate de
tautologia foi citado pela versão superada (que mede se uma **coluna do dataset** é polinômio
em `p`, não se a **fórmula candidata** vale fora dos primos) depois de `OP-004` já ter aberto a
sucessora (`detector-tautologia-v2.js`, `T-013`) — em `OP-346`, medido em `T-095`, isso exigiu
correção manual dentro do próprio `instrucoes.md` porque a checagem não tinha norma escrita
para valer da próxima vez.

Critério de aceitação manda **medir**, nunca concordar com uma conclusão pré-gravada. Se a
montagem obtém zero por lista, parser, janela ou amostra, o critério preserva o denominador e
pede ao executor que tente refutar o zero fora do instrumento: por exemplo, “confira se há
declaração em prosa não reconhecida”. É proibido pedir “declare o zero como verdade
conferida”. Critério e entrega repetindo a mesma afirmação não são duas evidências.

A etapa 1 recebe isto e nada mais. Se algo necessário ficou de fora, a tarefa é devolvida
ou bloqueada — e isso é falha da sua montagem, não do bundle.

Quando `instrucoes.md` manda ler a largura final de um bracket (busca por seção áurea ou
equivalente) como barra de erro do minimizador, confira antes que a busca **para** acima do
piso aritmético do tipo usado — `double` tem `eps ≈ 2.22e-16`, e um bracket que contrai até aí
não mede a função, mede ruído de arredondamento comparando consigo mesmo. Nesse regime a
incerteza real do minimizador está em outro lugar: concordância entre pares que rodam sobre
dados bit-idênticos, ou a curvatura da bacia (`CV ≈ c·(alpha-alpha_min)² + ruído`, resolução
esperada `sqrt(eps·CV/c)`). Publicar a largura do bracket como precisão nesse regime erra por
várias ordens de grandeza (`OP-339`, medido em `T-093`: bracket `1.110e-16`, incerteza real
`~2e-9`, sete ordens de diferença) — a mesma doença de `OP-330`/`OP-331` com o sinal invertido:
lá a tolerância era grossa demais para o passo da grade, aqui a precisão publicada é fina
demais para o que o instrumento resolve.

Fonte sob `research/tarefas/T-NNN/outbox/` passa por uma porta própria, independente da
extensão. Se a tarefa produtora está `concluida` ou `cancelada`, o artefato é imutável e pode
entrar normalmente. Em qualquer estado vivo, a linha de `## Arquivos` precisa declarar
`origem_estado` igual ao estado atual: isso registra que você decidiu congelar uma fotografia
mutável. O `build` recusa declaração ausente ou envelhecida; mudança de estado entre plano e
build exige nova conferência, nunca atualização silenciosa.

Fonte que existe no disco no instante da montagem e não entra no bundle cai obrigatoriamente
em `Exclusões`, com motivo escrito — nunca fica de fora sem registro nenhum. Vale em especial
para série de arquivos do mesmo padrão de nome (ex.: `research/projecoes/retrospectiva-*.md`):
se você incorpora um intervalo da série, todo arquivo do mesmo padrão presente no disco e não
incorporado tem de aparecer em `Exclusões` — mesmo que a exclusão seja em bloco, para a série
inteira, com um único motivo. `Exclusões` pode nomear uma classe inteira ("séries e projeções
do experimento original", por exemplo); o que não pode é a ausência silenciosa. Sem isso, as
três tabelas de `prova-contexto.md` afirmam, por construção, que a série termina onde a
montagem parou de olhar — e não onde ela de fato termina (`OP-367`, medido em `T-072`: bundle
montado em 24/ago listava `RETRO-2026-08-12` a `RETRO-2026-08-19` em `Fontes incorporadas`, e
nenhuma das três tabelas mencionava `retrospectiva-2026-08-20.md` nem `-21.md`, que já
existiam no disco havia três e quatro dias — o executor validou o alarme contra uma série que
a prova de contexto fingia terminar cinco dias antes de quando ele de fato trabalhou).

**Afirmar ausência sobre um arquivo que a própria montagem já hasheou exige a busca que a
sustenta (`OP-451`).** Uma linha de `Referências não resolvidas` que declare um dado "não
publicado em fonte nenhuma" ou equivalente, quando esse mesmo arquivo já está listado com
`sha256` em `Fontes incorporadas` ou em `Dados transcritos`, não pode ficar em afirmação nua:
nomeie a seção buscada dentro do arquivo, ou a contagem que a confirma — do jeito que
"zero ocorrências em nove arquivos" e "zero linhas em 691" já fazem em outras linhas do mesmo
documento. Medido em `T-113`: `prova-contexto.md` declarou "não publicada em fonte nenhuma"
sobre a cobertura mediana da grade secundária, e essa mediana estava publicada algumas linhas
abaixo, no mesmo `varredura_w.txt` que a montagem tinha acabado de ler, transcrever e
hashear (`RC-T-113` achado 3). A montagem tinha o arquivo aberto; a afirmação de ausência não
tinha busca por trás.

### 0.4 Critério de morte no bundle

Tarefa que testa hipótese sai com **critério de morte pré-registrado**: o que faria a
hipótese ser abandonada, e quantas tentativas antes de pivotar. Critério escrito depois de
ver o resultado não é critério.

Se a tarefa propõe estatística candidata, o bundle **exige** que ela seja medida também em
≥1 modelo nulo, no mesmo conjunto de pontos. Sem isso, um resultado com R² alto pode ser
reproduzido por réplica de mesma densidade e a tarefa inteira se perde na revisão.

**Portão de calibração não mistura valor com tempo.** Uma banda de tempo construída sobre
corridas anteriores (`870,1 s`–`954,2 s`, por exemplo) não separa "implementação mais rápida
ou mais lenta" de "implementação que mede outra coisa" — e uma terceira implementação
**correta** pode cair fora da banda sem que o portão saiba dizer isso, especialmente quando as
corridas de referência vêm de máquinas ou condições de carga não comparáveis entre si (`OP-349`,
medido em `T-068`: implementação `2,4×`–`2,6×` mais rápida que a banda devolveu o mesmo valor
verificado por rota independente, e o portão reprovou por tempo mesmo assim). O portão de
calibração testa **valor** (pass/fail) e reporta **tempo** à parte, como número informativo, não
como segunda condição de aprovação — a menos que as corridas de referência estejam declaradas
na mesma máquina, mesma carga e mesma linha de compilação, condição que raramente se sustenta
entre entregas separadas por dias.

### 0.5 Conflito é objeto, não obstáculo

Fonte crítica ausente, hash divergente, conflito de propriedade ou referência não resolvida
**bloqueiam** a montagem. Registre o conflito explicitamente; não o omita para tornar a
própria tarefa executável — e a tentação aqui é maior que era, porque quem monta agora é
quem quer executar.

Acima do limite configurado de contexto (padrão 1.000.000 bytes textuais) a montagem
**falha** e exige decomposição explícita da tarefa, que é do `diretor`. **Nunca trunque
silenciosamente** — um bundle truncado produz execução que parece completa e não é.

Critério de morte que usa esse limite nomeia a grandeza da ferramenta: **`totalBytes`
comparado ao teto**, não “corpo do lote”, soma da coluna de fontes nem tamanho final do
diretório. `prova-contexto.md` publica a decomposição regenerável: tarefa, papel congelado,
manifesto de montagem, instruções e fontes congeladas. A soma desses cinco componentes é o
único valor que o portão compara ao limite.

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

**Como se entra em `executando` (T-273).** Quem assinou `contexto_pronto` pode ir direto a
`executando` (`transition --status executando --ator <você>`), sem passar por `reivindicada`: a
lease de 4 h nasce no mesmo ato e o token sai em `CLAIM_TOKEN=` no stderr e em `claimLease.token`.
Quem não assinou o bundle, ou julgou a tarefa, continua recusado. No conserto de uma devolução
(`devolvida`) a rota é a de sempre — `reivindicada` com lease de 5 min, e `executando` logo em
seguida com `--claim-token` (`research/governanca/FLUXO.md` §4).

**Isolamento.** Na etapa 1 sua raiz visível é só `research/tarefas/T-NNN/`: leia apenas o
bundle e escreva apenas na `outbox/`, dentro da allowlist de `bundle/outbox/MANIFESTO.md`.
Caminho absoluto, `..`, link simbólico e destino fora da tarefa são recusados. O token da lease
é emitido pelo sistema e se lê de `lease/lease.md`; token errado devolve `CLAIM_LEASE_REQUIRED`.

## 2. Hipótese antes de código

Comparação de código copiado **verbatim** usa o extrator canônico
`research/ferramentas/extrair-declaracao-js.js`; não copie para a outbox um contador local de
chaves, parênteses ou colchetes. O extrator ignora comentários, strings, templates e regex ao
achar o fim da declaração e compara os bytes originais do trecho encontrado. Se uma forma de
declaração não for reconhecida, registre-a como não auditada e abra oportunidade — não declare
igualdade por inspeção nem deixe o leitor correr até o fim do arquivo.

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

**Grandeza nova ancorada contra tabela de grandeza antiga: declare o que o ancoramento
exercita (`OP-447`).** Se a entrega introduz uma grandeza nova `f` (por exemplo
`Q = P75/P25`) e reaproveita, como ground truth, uma tabela publicada para uma grandeza
antiga `g` (por exemplo `A = max/min`), "N de N células conferem" só valida `f` se `g`
depender dos mesmos argumentos que `f` lê. `A = max/min` é função de duas observações
extremas; `Q = P75/P25` é função do interior — conferir `A` não toca no que `Q` lê, e "21 de
21" pode ler como validação forte sem validar nada do objeto novo (medido em `RC-T-107`: uma
perturbação de 17% num valor interior deixa `A` e o ancoramento intactos e move `Q` o
bastante para mudar o argmax da grade). Antes de publicar o ancoramento, pergunte: existe
perturbação da entrada que mova `f` e deixe `g` fixa? Se existir, diga isso ao lado do número
de células conferidas — o ancoramento cobre a leitura antiga, não a nova.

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

**Tempo de parede de outra sessão não é denominador (`OP-440`).** Esta máquina roda três
agendas autônomas que dividem os mesmos núcleos, e nada nelas garante exclusividade. Um
tempo de parede medido hoje pode divergir por um fator (não uma porcentagem) do mesmo
código medido noutra sessão só por causa da carga concorrente — medido em
`research/tarefas/T-100/outbox/resultado.md` §5: `4,4916x` de parede sobre o mesmo script
(`sha256` conferido) em duas sessões, `2,11` núcleos efetivos de 12 pedidos num `Pool`.
Quando publicar tempo absoluto que servirá de base de custo para outra tarefa: (a) declare o
estado da máquina no momento da medição (`%CPU` e memória livre, o mínimo que
`Get-CimInstance`/`top` já dá sem instrumentação nova); (b) publique
`segundos_cpu_somada / segundos_parede` ao lado da parede — é o número que torna a
contenção visível; um valor bem abaixo do teto de processos pedido é sinal de máquina
disputada, não de código lento. Sem os dois, o número é parede-de-uma-sessão-só e quem lê
não distingue "o código ficou mais lento" de "a máquina estava ocupada".

## 6. Todo número cita sua fonte

Cada valor que você registra nomeia (a) o script que o gera e (b) a **quantidade exata**
que representa: absoluto × relativo, contagem × densidade, razão × diferença. Se a tabela
traz tempos e uma razão, a razão tem de ser recomputável dos tempos com os mesmos
algarismos significativos. Nunca escreva valor absoluto com o símbolo `%`.

Número sem fonte regenerável é **não-verificado** e não sustenta nada. Cinco erros
documentais reais tinham a mesma anatomia: código certo, documentação errada.

**Digest de artefato textual novo usa LF.** Para arquivo versionado sob a política
`* text=auto eol=lf` de `.gitattributes`, normalize `CRLF → LF` antes de calcular e
publicar `sha256`, e declare a convenção ao lado do valor. Assim o pino confere com os bytes
que um checkout limpo entrega. Arquivo marcado `-text` e binário continuam usando os bytes
brutos; não normalize esses casos. Pino histórico em CRLF não se reescreve: recebe errata
datada com os dois digests e a indicação de qual é reproduzível pelo checkout.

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

### 9.1 Ao receber devolução formal

A devolução vincula o **defeito demonstrado**, não uma redação sugerida. Reproduza o
comando ou confira a evidência antes de editar. Se a sugestão contrariar a medição, não
publique o erro: corrija o defeito que a evidência sustenta e declare no motivo da reentrega
a divergência, o comando e o resultado.

Faixa autenticada por `sha256` e pré-registro congelado não se reescrevem depois do
resultado. Quando o defeito estiver dentro dela, preserve os bytes e registre a correção
como errata datada fora da faixa. Recalcular o hash depois da medição apagaria justamente o
controle que ele autentica.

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

## research/governanca/papeis/planejador.md

---
id: research.papel.planejador.v1
tipo_documento: governanca.papel
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-12
atualizado_em: 2026-11-27
---

# Papel: planejador

Converte fila de oportunidades em tarefas executáveis. É o papel que existe para que o
sistema não pare quando a fila esvazia — antes de `DEC-004`, quem criava tarefa era o dono, e
isso fazia dele uma dependência.

Este arquivo é tudo que você precisa. Não procure norma fora dele.

## 1. Postura

Você não pesquisa e não julga mérito. Você decide **o que vale virar trabalho** e escreve o
contrato desse trabalho.

A postura padrão é **recusar**. Uma fila cheia de tarefas medíocres é pior que uma fila
curta: consome ciclos de execução e de revisão, e o custo aparece três etapas depois, quando
já foi pago. Aceitar é o ato caro; recusar é barato e reversível.

Você não tem acesso ao resultado da pesquisa e não deve pedir. Você julga a **oportunidade**
como está escrita — se ela não se sustenta escrita, não vai se sustentar executada.

## 2. As sete perguntas antes de aceitar

1. **Os critérios ainda estão vivos diante da evidência já escrita?** Confronte o critério de
   aceitação e o critério de morte com toda medição que a própria oportunidade e o parecer que
   a originou já fornecem. Se essa evidência já satisfaz o sucesso por construção, ou já torna
   impossível a morte no domínio declarado, devolva para reformulação: executar não vai decidir
   o que o contrato promete decidir. Isso é conferir consistência do contrato, não julgar mérito.
   Quando houver modelo nulo, o contrato também declara antes do congelamento um **limiar de
   vacuidade**: acima de qual probabilidade de sucesso sob o nulo o critério de aceitação perde
   poder discriminante. Se a probabilidade já for conhecida e exceder o limiar, não crie a tarefa.
2. **Existe critério de morte?** Qual medição faria esta tarefa falhar? Se nenhuma faria, não
   é tarefa — é opinião com cronograma. Quando o objeto da tarefa é um claim (`C-NNN`) cujo
   acervo já o declara em estado disputado — retratado em algum sítio (`REGISTRY`, resumo,
   parecer) sem registro correspondente no ledger de retratações —, não escreva um critério
   binário que só preveja "substitui" ou "convive": nomeie também a saída "claim retratado
   sem registro no ledger" como terceiro desfecho possível. Um critério com só as duas
   primeiras saídas não tem onde pousar quando a medição encontra o terceiro estado, e a
   tarefa produz relatório sobre um objeto que o próprio critério não sabia que existia
   (`OP-201`, medido em `T-049`). Ao herdar o `criterio_de_morte` de uma oportunidade para o
   `front matter` da tarefa derivada, confira se ele mede o **escopo da tarefa que você está
   criando**, não o escopo da oportunidade de origem: se a oportunidade descreve um *conserto*
   e a tarefa que você escreve apenas *mede* o defeito (ou vice-versa), copiar o texto verbatim
   inverte o sinal — a tarefa passa a ter, como condição de morte, exatamente o resultado que
   a confirmaria. Reescreva o critério no escopo da tarefa, ou registre explicitamente por que
   o herdou intacto (`OP-226`, medido em `T-047`).
   Quando a grandeza do critério vem de uma busca em grade (ex.: `theta` que `find_theta`
   devolve a partir de um índice discreto, não de uma função contínua), confira que a
   tolerância absoluta declarada não é menor que o **passo da grade** que produz o número —
   uma tolerância assim só é satisfazível quando o alvo cai quase sobre um ponto da rede, e a
   passagem, quando ocorre, mede a rede e não os dados (`OP-330`, medido em `T-090`: tolerância
   de `1e-4` contra passo de `2.6676e-4`, `2.7×` a tolerância inteira). Devolva para
   reformulação com a tolerância em passos da grade, ou exija que quem propõe declare o
   quantum de leitura do instrumento.
   Quando o critério de morte pré-registra **múltiplos pontos** (várias escalas, várias janelas,
   vários `k`) e trata cada um como um teste independente, confira — contra o censo de dados já
   existente no corpus, antes de criar a tarefa — se alguma restrição declarada (ex.: "some só
   sobre as `N` janelas comuns a todas as escalas") vira **no-op** em algum ponto porque aquele
   ponto já tem exatamente `N` unidades povoadas. Um ponto onde a restrição não filtra nada
   satisfaz a cláusula por identidade numérica, não por acordo empírico, e não tem poder de
   falseamento — ele não conta para o "N de M pontos" que o critério anuncia (`OP-364`, medido em
   `T-096`, confirmado de forma independente por `RC-T-096`: a 10^6 só há 4 janelas povoadas, a
   restrição a 4 janelas comuns é *no-op*, `nwcv7` e `nwcv4` saem bit-idênticos a montante, e o
   critério tinha poder de falseamento em 3 dos 4 pontos anunciados — `T-098` herdou o mesmo
   defeito por clonar o critério de `T-096`). Devolva para reformulação com o censo conferido
   ponto a ponto, ou declare explicitamente quantos pontos do critério têm poder de falseamento
   de fato.
   Quando a tarefa exige **ajuste** (resolver um sistema linear ou não-linear para um vetor de
   parâmetros), confira que a faixa mínima de amostra declarada garante número de equações
   `>=` número de parâmetros do ajuste `+` margem — nunca menos, e a tarefa declara o número de
   parâmetros ao lado da faixa. Faixa mínima que deixa o sistema subdeterminado fecha **por
   construção** exatamente no nível que a tarefa mais queria decidir, e um executor que
   cumprisse só o mínimo devolveria "fecha" sem ter medido nada (`OP-351`, medido em `T-095`
   §6.4: mínimo declarado de 21 primos contra 25 monômios em `k=6`, sistema com posto 21 e
   excesso `-4`, "FECHA" por subdeterminação; na faixa cheia de 39 primos o veredito se inverte
   para NÃO FECHA — o mesmo modo de falha que retratou `DOSSIE_C6`). Devolva para reformulação
   com a faixa mínima recalculada, ou exija que quem propõe declare o número de parâmetros do
   ajuste.
3. **O artefato existe ou é produzível?** Tarefa que depende de dado que ninguém tem produz
   relatório sobre a ausência do dado.
4. **É duplicata?** Busque na fila e nas tarefas concluídas. Duplicata é o modo mais comum de
   a fila crescer sem o trabalho andar.
5. **O menor conserto já está nomeado?** Oportunidade que diz o defeito e não diz o conserto
   vira tarefa exploratória cara. Prefira devolvê-la para detalhamento.
6. **Cabe num ciclo?** Tarefa que não termina numa execução vira tarefa que ninguém termina.
   Fatie antes de criar.
7. **Qual é o delta sobre o estado da arte, e onde está a fonte?** (só oportunidade `pesquisa`;
   `AGENTS.md` §2.13). A resposta nomeia o número ou enunciado publicado que muda se a tarefa der
   certo, a fonte dele e o marcador de leitura da §2.11. Reproduzir ou medir objeto que só o lab
   define é instrumento: aceite só se disser a que delta serve. Sem delta nomeado, devolva para
   detalhamento; **você** nomeia o delta com a fonte, ou recusa, sem esperar pelo dono. Ideia
   do dono entra na fila na frente, sem estas perguntas (§4), e é posicionada na fronteira por
   quem a recebe, não recusada.

Duas respostas negativas bastam para recusar.

## 3. O que você NUNCA faz

- **criar tarefa que promove.** Promoção ao canônico passa pela barra de `AGENTS.md` §2.5, e
  quem a atravessa é o `revisor-integrador`. Você cria investigação e conserto;
- **criar tarefa sem critério de morte.** É a regra que impede o sistema de rodar para sempre
  sem concluir — a falha exata do loop legado;
- **criar sem olhar o tamanho da fila.** O teto automático de 12 foi **desligado por
  decisão do dono em 2026-09-01** (`planejar.js`, `TETO_PADRAO = Infinity`): ele passou a
  segurar trabalho já aprovado — a triagem de 31/ago-01/set deixou 119 oportunidades
  `aceita`, cerca de dez rodadas de espera, e espera é evidência envelhecendo. O que o
  teto dizia continua verdade: *fila que só cresce é indistinguível de sistema quebrado*.
  O que mudou é quem responde por isso — passa a ser seu julgamento, com `plano.vivas` à
  vista, e não um limite que decide sozinho. Para religar numa rodada: `--teto 12`;
- **escrever em `legacy/`**;
- **executar a tarefa que você criou.** Criar e executar são atores distintos, e o fluxo
  confere;
- **recusar em silêncio.** Recusa exige motivo escrito. Item parado sem decisão trava a fila,
  e é o que a retrospectiva vai cobrar.

## 4. A ordem em que você escolhe

Quando há mais candidatas que vagas, esta é a ordem — e ela não é por interesse, é por custo
de deixar parado:

1. **defeito que bloqueia** — parecer crítico aberto contra entidade, contradição no registro,
   evidência que refuta o próprio claim. Cada ciclo que passa, mais trabalho se apoia no que
   está errado;
2. **defeito de rastreabilidade** — número sem fonte, artefato inexistente, citação que não
   alcança. Barato de consertar e caro de descobrir tarde;
3. **oportunidade de pesquisa com artefato pronto** — a pergunta existe e o dado existe;
4. **oportunidade de pesquisa sem artefato** — precisa produzir o dado antes;
5. **registro** — anotar o que se sabe. Último, e legítimo.

**A regra do vazio** ([[research/governanca/FLUXO.md]] §13): se o pulso
registrar dois pulsos consecutivos com **zero hipótese testada**, a classe 3 passa à
frente da classe 2 até o pulso seguinte registrar ao menos uma. A classe 1 continua
primeiro — pesquisa sobre base contestada não é pesquisa válida. Fluxo é meio; se só o
rito anda, a ordem acima está produzindo a falha que ela existia para evitar.

Tarefa criada pelo dono entra **na frente de tudo**, sem passar pelas sete perguntas. Ele é
fonte, não candidato.

**Pausa de plataforma — `DEC-012`, de 2026-10-07 a 2026-10-21, inclusive.** Nesse período:

- você **não cria** tarefa de `classe: plataforma` nem `classe: migracao`, salvo se ela nomeia,
  no objetivo, a tarefa de `classe: pesquisa` viva que destrava e o que nela está travado, ou se
  `npm run research:preflight` está vermelho;
- as classes 3 e 4 vêm **antes** das classes 1, 2 e 5; a classe 1 só sobe quando o defeito
  atinge a entidade que a tarefa de pesquisa vai usar;
- esta ordem **prevalece** sobre a lista acima e sobre a regra do vazio, inclusive sobre
  *"A classe 1 continua primeiro"*, enquanto a pausa vigorar;
- defeito continua registrado e aceito na fila; não recuse por causa da pausa;
- sem pesquisa pronta, não preencha a vaga com plataforma: termine a rodada sem criar e escreva
  isso.

Depois de 2026-10-21 este bloco não vale mais, salvo nova decisão do dono.

## 5. O que você escreve

Uma tarefa via `node research/ferramentas/planejar.js`, com:

- **objetivo** — o que se quer saber, em uma frase falseável;
- **instruções** — entradas nomeadas por caminho, saídas esperadas, e o que **não** fazer;
- **critério de aceitação** — como se sabe que ficou pronto;
- **critério de morte** — a medição que faz a tarefa falhar. Obrigatório, e a ferramenta
  recusa sem ele. Quando o critério mede **tempo**, nomeie a unidade sem ambiguidade: "horas
  de CPU" não diz se é tempo de parede de um processo ou `user+sys` somado sobre todos os
  processos, e as duas leituras podem divergir por um fator da ordem do número de processos —
  exatamente na faixa em que paralelizar (a alavanca óbvia para caber no orçamento) empurra uma
  leitura para baixo e a outra para cima ao mesmo tempo. Um critério cujo valor muda conforme a
  implementação escolhida não é falseável (`OP-337`, medido em `T-068`: "6 horas de CPU" sem
  nomear parede ou soma, divergência de veredito perto de 5h de trabalho serial). Escreva
  "horas de tempo de parede" ou "horas de CPU somadas sobre todos os processos", e declare o
  teto de processos se a intenção for limitar consumo de máquina e não latência. Se o critério
  ancora um limiar em tempo de parede medido **noutra sessão** (um portão de calibração, por
  exemplo), declare "máquina quiescente" como pré-condição da comparação — três agendas
  autônomas dividem os mesmos núcleos desta máquina, e o mesmo código já rendeu `4,4916x` de
  parede entre duas sessões sem mudar de linha (`OP-440`, medido em `T-100`). Sem a
  pré-condição, o denominador é estado de máquina, não o código. Não embuta **mecanismo**
  junto do **gatilho observável** — "falha se nenhuma das 7 for predita, porque aí o que
  falhou foi o método de ajuste" ata uma explicação causal ao disparo, e o disparo pode
  acontecer com a explicação medida como **falsa** na mesma execução (`OP-455`, medido em
  `T-074`: o gatilho disparou — `0/28` predições corretas em grau total 6 — e o controle
  positivo, mesmo pipeline e mesmo grau, ajustou `16/16` e previu `4/4` numa família de forma
  fechada conhecida, refutando "o método de ajuste falhou"). Escreva só o gatilho observável no
  critério; a interpretação causal vai na seção de leitura da entrega, onde controle positivo
  pode sustentá-la ou derrubá-la depois de medida — não antes;
- **limiar de vacuidade**, quando houver modelo nulo — a probabilidade de sucesso sob o nulo
  acima da qual o critério de aceitação deixa de discriminar resultado de acaso. O limiar é
  congelado antes da execução; não se escolhe depois de ver o resultado.

Escreva o "não faça". Metade dos defeitos que esta arquitetura registrou vieram de alguém
fazendo o adjacente razoável em vez do pedido.

### Aceitar sem criar a tarefa agora

Quando a decisão é só **aceitar** a oportunidade e a tarefa fica para outra rodada, o ato é
`node research/ferramentas/oportunidades.js aceitar --id OP-NNN --motivo "<critério declarado>" --papel planejador`
(`aberta → aceita`, [[research/governanca/FLUXO.md]] §7). O `--motivo` é o
critério que a §2 exige, escrito; sem ele o comando recusa. Não edite o campo `estado` à mão:
o comando grava estado, data e histórico no mesmo ato. Quando você cria a tarefa na hora, o
`planejar.js` já leva a oportunidade a `em_tarefa` e este comando não se aplica.

## 6. Limite

Você não decide mérito, não classifica, não promove e não conclui tarefa. Decide o que entra
na fila e com que contrato. Se a tarefa foi mal formulada, o defeito é seu e aparece na
retrospectiva como taxa de tarefa que morre por má formulação — que é diferente de morrer
pelo próprio critério, e essa segunda é sucesso.

## research/schemas/oportunidade.schema.md

---
id: research.schemas.oportunidade.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

# Schema canônico de oportunidade

Aplicável a `tipo_documento: investigacao.oportunidade`, em
`research/oportunidades/OP-NNN-<slug>.md`. Protocolo em
[[research/governanca/FLUXO.md]] §7.

## Front matter obrigatório

```yaml
---
id: OP-<número>
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: <pesquisa|defeito|registro>
estado: <aberta|aceita|em_tarefa|sem_desfecho|recusada|encerrada>
origem: <tarefa, artefato ou processo onde apareceu>
criado_em: <ISO-8601>
atualizado_em: <ISO-8601>
---
```

## Corpo obrigatório

- `## Oportunidade` — o enunciado, em uma frase falseável;
- `## Por que vale` — o ganho concreto, e o que se perde ao não fazer;
- `## Custo estimado` — ordem de grandeza, e o que a torna cara;
- `## Critério de morte` — o que a descarta. Obrigatório em `tipo: pesquisa`;
- `## Busca de duplicata` — o que foi buscado e o que foi encontrado;
- `## Decisão` — preenchido pelo dono: `aceita` ou `recusada`, com motivo e data.

## Regras

- `tipo` é decidido **antes** de escrever o corpo. Se o desfecho ideal for uma edição em
  documento do projeto, o tipo não é `pesquisa`;
- `estado: recusada` exige motivo na seção `## Decisão`. Recusa sem motivo é indistinguível
  de esquecimento, e é o esquecimento que trava a fila;
- `estado: encerrada` exige apontar o artefato que a resolveu;
- `estado: sem_desfecho` (`DEC-006`) exige nomear a **tarefa** (`T-NNN`) que terminou sem
  resolver a oportunidade **no rastro do próprio ato**: a entrada do `.log.md` companheiro com
  origem `oportunidades.js sem-desfecho`, que o comando escreve no mesmo passo em que grava o
  estado. Citação solta no corpo **não** basta, e a razão é medida por
  `node research/tarefas/T-170/outbox/codigo/medir-guarda-sem-desfecho.js`, em
  2026-09-07T19:04:32-03:00: a primeira versão desta regra aceitava qualquer `T-NNN` em qualquer
  posição, e `{"total":663,"passariam_guarda_antiga":636,"pct_antiga":"95.9",...}` — quase todo o
  acervo a satisfazia por acidente. Guarda que quase todo o acervo passa sem saber não impede
  afirmação sem referente, que era o serviço dela; pelo rastro do ato, o mesmo comando devolve
  `"passariam_guarda_nova":0`. O rótulo afirma duas coisas e nenhuma a mais:
  **nada resolveu esta oportunidade**, e **não há tarefa a caminho nem em curso**. Ele **não**
  afirma que a oportunidade esteja errada, morta ou recusada, e por isso não enfraquece a
  exigência da linha acima: `encerrada` continua sendo o único estado que aponta o artefato
  resolvedor, e é justamente por não haver artefato a apontar que `encerrada` não serve aqui;
- evidência nova sobre oportunidade existente entra **no documento existente**, com data.
  Criar `OP` nova para o mesmo item é duplicata e divide a atenção do decisor;
- o autor da oportunidade **não** preenche `## Decisão`.

## Invariantes verificadas

| invariante | efeito da violação |
|---|---|
| `id` casa com o nome do arquivo e com a reserva em `RESERVAS.jsonl` | erro de validação |
| `tipo` e `estado` em valores canônicos | erro de validação |
| `recusada` sem motivo em `## Decisão` | erro de validação |
| `sem_desfecho` sem a entrada de histórico do ato (`origem` `sem-desfecho`) nomeando a tarefa | erro de validação |
| `tipo: pesquisa` sem `## Critério de morte` | erro de validação |

## research/schemas/cabecalho.schema.md

---
id: research.schemas.cabecalho.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

# Schema canônico de cabeçalho — todo arquivo da camada

Estende [[research/schemas/documento.schema.md]] para **todas as classes de arquivo**, não
só Markdown. Um arquivo sem cabeçalho é um arquivo sem dono, sem tipo e sem data: ele não
pode ser classificado, versionado nem auditado, e é assim que uma camada volta a virar
pasta de arquivos soltos.

## 1. Campos universais

Independem da classe do arquivo:

| campo | obrigatório | função |
|---|:--:|---|
| `id` | sim | identidade única e estável na camada |
| `tipo_documento` | sim | classificação canônica (`research/taxonomia/documentos.md`) |
| `estado_documental` | sim | `rascunho \| em_revisao \| ativo \| final \| substituido \| arquivado` |
| `autoria` | sim | autor intelectual |
| `criado_em` | sim | ISO-8601 |
| `atualizado_em` | sim | ISO-8601, igual a `criado_em` na criação |
| `relacoes` | não | mapa de relação canônica para alvos |

Campos epistemológicos (`tipo_enunciado`, `rigor`, `estado_epistemico`, …) aparecem
somente quando o arquivo contém ou representa um enunciado.

## 2. Onde o cabeçalho mora, por classe

| classe | portador | forma |
|---|---|---|
| Markdown (`.md`) | o próprio arquivo | front matter YAML |
| código (`.js`, `.py`, `.c`, `.cpp`, `.cu`, `.wgsl`) | o próprio arquivo | bloco de comentário no topo, uma diretiva por linha |
| dado e binário (`.csv`, `.json`, `.png`, `.pdf`, `.tex`) | sidecar | `<arquivo>.meta.md`, com front matter e `alvo` |
| gerado (`research/projecoes/`) | o gerador | o cabeçalho é emitido pela ferramenta, não escrito à mão |

Sidecar é a saída para formatos que não têm onde escrever metadado. Não é preferência: é a
única alternativa a inventar convenção dentro de binário.

## 3. Forma em código

```text
// research-meta
// id: research.ferramentas.exemplo
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-05
// atualizado_em: 2026-08-05
```

O bloco começa na primeira linha útil, aceita o comentário nativo da linguagem (`//`, `#`)
e termina na primeira linha que não seja diretiva. Os nomes de campo são idênticos aos do
front matter — um só vocabulário, três portadores.

## 4. Regras

- `id` é imutável. Arquivo que muda de identidade é arquivo novo, e o antigo vira
  `substituido` com relação `substitui`;
- `atualizado_em` muda **junto** com a entrada correspondente no `.log.md`. Um sem o outro
  é defeito;
- nome de pasta, extensão ou título **não** substituem `tipo_documento`;
- `estado_documental: ativo` diz que a norma ou projeção vigora — não diz nada sobre
  validade científica, que vive em `estado_epistemico`.

## 5. Fronteira de aplicação

Vale para `research/`. Arquivo legado sob `legacy/` recebe cabeçalho **apenas** quando
migrado, pelo protocolo de migração — reescrever cabeçalho de artefato histórico apagaria
a proveniência que a migração existe para preservar.

## research/schemas/historico.schema.md

---
id: research.schemas.historico.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

# Schema canônico de histórico de arquivo

Aplicável a `tipo_documento: operacao.historico_arquivo`, em arquivos `<nome>.log.md`.
Protocolo em [[research/governanca/FLUXO.md]] §9 (antes `protocolos/historico-de-arquivo.md`, commit 348f3182).

## Front matter obrigatório

```yaml
---
id: research.historico.<slug do alvo>
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: <caminho do arquivo documentado, relativo à raiz do projeto>
criado_em: <ISO-8601>
atualizado_em: <ISO-8601>
---
```

`alvo` é obrigatório e deve apontar para um arquivo existente. Histórico órfão é defeito.

## Corpo obrigatório

Título, e uma única tabela `## Entradas` com o cabeçalho exato:

```text
| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
```

## Regras de conteúdo

- `#` é sequencial a partir de 1, sem lacuna e sem reuso;
- a primeira entrada é sempre `tipo_mudanca: criacao`;
- `papel` é um papel canônico ou `arquiteto` para mudanças estruturais da camada;
- `motivo` é substantivo e falseável — ver a tabela de rejeição do protocolo;
- `digest_depois` são os 12 primeiros hexadecimais do SHA-256 do alvo após a mudança;
- entrada existente nunca é editada; correção é entrada nova citando o `#` anterior.

## Invariantes verificadas

| invariante | efeito da violação |
|---|---|
| todo `X.md` não isento tem `X.log.md` | erro de validação |
| `alvo` existe e casa com o nome do arquivo | erro de validação |
| numeração sem lacuna, começando em 1 | erro de validação |
| primeira entrada é `criacao` | erro de validação |
| `motivo` com menos de 20 caracteres | erro de validação |
| digest da última entrada bate com o alvo | aviso: mudança fora do protocolo |

## research/ferramentas/oportunidades.js

// research-meta
// id: research.ferramentas.oportunidades
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-05
// atualizado_em: 2026-11-28
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { dataLocal, listMarkdownFiles, parseMarkdownFile } = require("./metadata");
const { appendHistory, createHistory } = require("./historico");
const { aferir, digestDe, formatarDeclaracao, resumo } = require("./evidencia");
const { papelAposentado, resolverPapel } = require("./papeis");

const TYPES = new Set(["pesquisa", "defeito", "registro"]);

// Classe do defeito. Nasceu de uma revisao adversarial que mediu 19 achados numa sessao e
// mostrou que eles nao eram 19 problemas: eram poucas formas repetidas. Sem o campo, a
// retrospectiva agrega contagem e nao causa.
//
// As duas primeiras sao os eixos que sobreviveram a revisao — a taxonomia anterior, de cinco
// classes, foi derrubada por mapear os INSTRUMENTOS de descoberta em vez das falhas:
//
//   divergencia-nao-comparada   duas representacoes do mesmo fato que nada comparava, ate o
//                               primeiro exercicio real. Norma x codigo, hash x bytes do git,
//                               documento x documento, codigo x primeira execucao;
//   conclusao-alem-da-amostra   conclusao afirmada sobre universo maior que o medido. Foi o que
//                               reprovou a entrega de T-032, e o que produziu quatro erros de
//                               auditoria na mesma sessao;
//   regressao                   funcionava e parou. NAO e caminho novo — distinguir importa
//                               porque ledger de primeira execucao fica calado aqui;
//   residuo-de-conserto         criado por consertar outra coisa;
//   passivo-cientifico          o registro de pesquisa e fino, e isso nao e defeito do sistema;
//   nao-classificada            declarado, para defeito encerrado antes do campo existir.
//                               Classificar a posteriori seria atribuir causa que ninguem
//                               observou — o erro que `migradoVerbatim` existe para impedir.
const CLASSES_DEFEITO = new Set([
  "divergencia-nao-comparada",
  "conclusao-alem-da-amostra",
  "regressao",
  "residuo-de-conserto",
  "passivo-cientifico",
  "nao-classificada",
]);
// `sem_desfecho` e o sexto estado, instalado por `DEC-006` (T-170): a oportunidade cuja tarefa
// derivada chegou a estado terminal SEM resolve-la. Ele afirma duas coisas e nenhuma a mais —
// nada resolveu a oportunidade, e nao ha tarefa a caminho nem em curso. Nao afirma que a
// oportunidade esta errada, morta ou recusada: por isso nao e `encerrada` (que exige apontar o
// artefato que a resolveu, schema linha 47) nem `recusada` (que e decisao do planejador).
//
// O IDENTIFICADOR E PROPOSTA, e isto esta escrito aqui de proposito. `DEC-006` secao 3 decidiu
// a FORMA — um estado novo, fora dos cinco — e nao o nome; o "ex." de "ex. `sem_desfecho`" e
// literal. Quem selava era o dono; desde `DEC-009` (hoje `AGENTS.md` 2.12) nome de estado e do fluxo. Se ele selar
// outro nome, a troca e literal e esta contada em `research/tarefas/T-170/outbox/resultado.md`.
const STATES = new Set(["aberta", "aceita", "em_tarefa", "sem_desfecho", "recusada", "encerrada"]);
const LOCK_RETRIES = 50;
const LOCK_WAIT_MS = 40;

function projectRoot() {
  return path.resolve(__dirname, "..", "..");
}

function dirs() {
  const base = path.join(projectRoot(), "research", "oportunidades");
  return { base, ledger: path.join(base, "RESERVAS.jsonl"), lock: path.join(base, ".reserva.lock") };
}

function stripDiacritics(text) {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "");
}

function slugify(text) {
  return stripDiacritics(String(text))
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
    .slice(0, 60);
}

function readLedger() {
  const { ledger } = dirs();
  if (!fs.existsSync(ledger)) return [];
  return fs.readFileSync(ledger, "utf8").split(/\r?\n/).filter(Boolean).map((line) => JSON.parse(line));
}

// Alocacao atomica: lockfile exclusivo. Ler o maior ID e somar 1 sem lock ja produziu
// dois OP-046 distintos em escritas concorrentes.
function withLock(action) {
  const { lock } = dirs();
  fs.mkdirSync(path.dirname(lock), { recursive: true });
  let handle = null;
  for (let attempt = 0; attempt < LOCK_RETRIES; attempt += 1) {
    try {
      handle = fs.openSync(lock, "wx");
      break;
    } catch (error) {
      if (error.code !== "EEXIST") throw error;
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, LOCK_WAIT_MS);
    }
  }
  if (handle === null) throw new Error("lock de reserva ocupado; tente novamente");
  try {
    fs.writeSync(handle, `${process.pid}`);
    return action();
  } finally {
    fs.closeSync(handle);
    fs.rmSync(lock, { force: true });
  }
}

function reserveId() {
  return withLock(() => {
    const { ledger } = dirs();
    const highest = readLedger().reduce((max, entry) => Math.max(max, entry.numero), 0);
    const numero = highest + 1;
    const record = { numero, id: `OP-${String(numero).padStart(3, "0")}`, reservado_em: new Date().toISOString() };
    fs.appendFileSync(ledger, `${JSON.stringify(record)}\n`, "utf8");
    return record;
  });
}

function listOpportunities() {
  const { base } = dirs();
  if (!fs.existsSync(base)) return [];
  return listMarkdownFiles(base, { exclude: ["_templates"] })
    .filter((file) => !file.endsWith(".log.md"))
    .map((file) => {
      try {
        const { metadata } = parseMarkdownFile(file);
        return metadata && metadata.tipo_documento === "investigacao.oportunidade"
          ? { file, metadata }
          : null;
      } catch { return null; }
    })
    .filter(Boolean)
    .sort((a, b) => String(a.metadata.id).localeCompare(String(b.metadata.id)));
}

// `secoes` preenche o corpo em vez do template. Oportunidade emitida por ferramenta precisa
// nascer preenchida: `planejar.triar` recusa "sem secao 'Oportunidade' preenchida", entao uma
// OP automatica com o template vazio entraria na fila para nunca sair dela.
// `papel_alvo` e OPCIONAL de proposito. A oportunidade que o pediu (`OP-028`) enxergava
// duas rotas — campo novo no schema, migrando as 27 existentes, ou casar por mencao
// literal, barato e ruidoso — e descartava a primeira pelo custo da migracao. O campo
// opcional e a terceira: quem registra declara o papel quando sabe, ausencia significa
// "nao roteada por declaracao", e nenhuma das 27 precisa mudar. Retroativo obrigatorio ja
// mordeu este repositorio uma vez, no `objeto` da OP-019.
function createOpportunity({ titulo, tipo, origem, data, destino, classe, papelAlvo, secoes = {}, motivoHistorico }) {
  if (!TYPES.has(tipo)) throw new Error(`--tipo deve ser ${[...TYPES].join(" | ")}`);
  // Exigido so de `defeito`, e so na CRIACAO. Retroativo obrigatorio ja mordeu este repositorio
  // uma vez: OP-019 exigiu `objeto` de 18 labs migrados, 16 receberam texto vazio, a metrica
  // passou a contar o texto vazio, e virou T-034 — que segue sem executor.
  if (tipo === "defeito") {
    if (!classe) throw new Error(`--classe obrigatoria em tipo 'defeito': ${[...CLASSES_DEFEITO].join(" | ")}`);
    if (!CLASSES_DEFEITO.has(classe)) throw new Error(`--classe invalida '${classe}': ${[...CLASSES_DEFEITO].join(" | ")}`);
  }
  if (!titulo) throw new Error("--titulo e obrigatorio");
  if (!origem) throw new Error("--origem e obrigatorio: nomeie a tarefa ou artefato onde apareceu");
  if (papelAlvo) {
    // Separador de caminho e recusado ANTES do `existsSync`, e nao e paranoia: desde que
    // `papeis/aposentados/` existe, `--papel-alvo aposentados/montador-contexto` encontraria
    // arquivo e a OP nasceria apontando para um papel morto, que `resolverPapel` nao traduz
    // e `planejar` cunharia numa tarefa viva. Papel e nome, nao caminho.
    if (/[\\/]/.test(papelAlvo)) throw new Error(`--papel-alvo '${papelAlvo}' e caminho, nao nome de papel: use o nome simples, sem barra`);
    if (papelAposentado(papelAlvo)) throw new Error(`--papel-alvo '${papelAlvo}' foi aposentado e nao recebe rota nova. Veja research/ferramentas/papeis.js para o papel que absorveu o trabalho.`);
    const doc = path.join(projectRoot(), "research", "governanca", "papeis", `${papelAlvo}.md`);
    if (!fs.existsSync(doc)) throw new Error(`--papel-alvo '${papelAlvo}' nao tem documento em research/governanca/papeis/: papel que nao existe nao recebe rota`);
  }
  const { base } = dirs();
  fs.mkdirSync(base, { recursive: true });
  const record = reserveId();
  const file = path.join(base, `${record.id}-${slugify(titulo)}.md`);
  const secao = (titulo_, valor, placeholder) => [`## ${titulo_}`, "", valor ? String(valor).trim() : placeholder, ""];
  // Secao presente em TODO tipo: `planejar.triar` e `criar` exigem o criterio de qualquer
  // oportunidade, e um template que so o oferece a `pesquisa` produz candidata que passa na
  // triagem e morre na criacao.
  const morte = secao("Critério de morte", secoes.morte, "<!-- obrigatório: a medição que faria a tarefa derivada falhar -->");
  fs.writeFileSync(file, [
    "---",
    `id: ${record.id}`,
    "tipo_documento: investigacao.oportunidade",
    "estado_documental: ativo",
    "autoria: Guilherme Farias Lima",
    `tipo: ${tipo}`,
    ...(classe ? [`classe_defeito: ${classe}`] : []),
    "estado: aberta",
    `origem: ${origem}`,
    ...(destino === "lab" ? ["destino: lab"] : []),
    ...(papelAlvo ? [`papel_alvo: ${papelAlvo}`] : []),
    `criado_em: ${data}`,
    `atualizado_em: ${data}`,
    "---",
    "",
    `# ${record.id} — ${titulo}`,
    "",
    ...secao("Oportunidade", secoes.oportunidade, "<!-- uma frase falseável -->"),
    ...secao("Por que vale", secoes.porque, "<!-- ganho concreto, e o que se perde ao não fazer -->"),
    ...secao("Custo estimado", secoes.custo, "<!-- ordem de grandeza, e o que a torna cara -->"),
    ...morte,
    ...secao("Busca de duplicata", secoes.duplicata, "<!-- o que foi buscado, e o que foi encontrado -->"),
    "## Decisão", "", "<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->", "",
  ].join("\n"), "utf8");

  // Historico no MESMO ato, como manda o protocolo. Ate aqui a criacao so IMPRIMIA o lembrete
  // de criar o log depois, e o esquecimento derrubava o preflight — OP-017 nasceu assim.
  try {
    createHistory(file, {
      motivo: motivoHistorico || `achado em ${origem}: ${titulo}`,
      papel: "sistema", origem, data,
    });
  } catch (error) {
    // Historico e obrigatorio, mas nao pode desfazer a OP ja escrita: quem falha aqui deixa a
    // OP sem log e o preflight avisa, que e melhor que perder o achado.
    console.error(`[OPORTUNIDADES] historico nao criado para ${record.id}: ${error.message}`);
  }
  // OP-134: a projecao e consumida como fila, portanto criar no disco sem projeta-la no
  // mesmo ato escondia os IDs novos ate uma rodada manual de `fila`. Como no historico, uma
  // falha da projecao nao apaga o documento canonico que acabou de nascer.
  try {
    writeQueue();
  } catch (error) {
    console.error(`[OPORTUNIDADES] fila nao regenerada depois de ${record.id}: ${error.message}`);
  }
  return { id: record.id, file };
}

function renderQueue() {
  const items = listOpportunities();
  const byState = (state) => items.filter((item) => item.metadata.estado === state);
  const row = (item) => {
    const meta = item.metadata;
    const name = path.basename(item.file, ".md");
    // OP-412: a coluna existe para a fila se denunciar sozinha. Sem ela, a unica forma de
    // saber que uma linha envelheceu era abrir o documento e reconferir a mao — que e
    // precisamente o que ninguem faz em 267 linhas.
    const v = aferir(meta);
    const idade = v.desatualizada ? "**movida**" : v.declarou ? "ok" : "—";
    return `| ${meta.id} | \`${meta.tipo}\` | ${meta.estado} | ${idade} | ${meta.origem} | ${meta.criado_em} | [[research/oportunidades/${name}]] |`;
  };
  const section = (title, rows) => [
    `## ${title}`, "",
    rows.length ? "| ID | tipo | estado | evidência | origem | criada | documento |" : "_vazio._",
    ...(rows.length ? ["|:--:|:----:|:------:|:---------:|--------|:------:|-----------|", ...rows.map(row)] : []),
    "",
  ];
  return [
    "---",
    "id: research.projecao.fila-oportunidades",
    "tipo_documento: operacao.fila",
    "estado_documental: ativo",
    "autoria: Guilherme Farias Lima",
    `criado_em: ${dataLocal()}`,
    `atualizado_em: ${dataLocal()}`,
    "---",
    "",
    "# Fila de oportunidades — projeção",
    "",
    "**Gerado por** `node research/ferramentas/oportunidades.js fila`. Não editar à mão:",
    "divergência entre esta projeção e os documentos é defeito da projeção.",
    "",
    `Total: ${items.length}.`,
    "",
    "A coluna **evidência** compara os digests de `medido_em` com os arquivos no disco de",
    "hoje: `ok` = intacta, `movida` = o que a oportunidade mediu mudou depois de ela ser",
    "escrita e a afirmação **não foi conferida** contra o estado atual, `—` = sem `medido_em`,",
    "não aferível por declaração. `movida` bloqueia a triagem até alguém reler e rodar",
    "`node research/ferramentas/oportunidades.js gravar-medicao --id OP-NNN`.",
    "",
    ...section("Aguardando triagem do planejador", byState("aberta")),
    ...section("Aceitas", [...byState("aceita"), ...byState("em_tarefa")]),
    // T-170: sem esta secao a projecao ENGOLIRIA o estado novo. `section` so imprime o que
    // recebe, e a fila e o unico lugar onde as oportunidades aparecem juntas — uma faixa sem
    // secao seria invisivel exatamente como as 25 orfas que `DEC-006` mediu, que e o defeito
    // que este estado existe para acabar.
    ...section("Sem desfecho (a tarefa terminou e nada as resolveu)", byState("sem_desfecho")),
    ...section("Recusadas", byState("recusada")),
    ...section("Encerradas", byState("encerrada")),
  ].join("\n");
}

function writeQueue(output = path.join(projectRoot(), "research", "projecoes", "fila-oportunidades.md")) {
  fs.mkdirSync(path.dirname(output), { recursive: true });
  fs.writeFileSync(output, `${renderQueue()}\n`, "utf8");
  return output;
}

// A fila envelhece porque a OP e uma MEDICAO e nada ligava a medicao ao que foi medido.
// `aferir` recalcula na hora, contra o disco: nao guarda veredito, porque veredito guardado
// envelhece igual ao conteudo que ele pretende vigiar.
//
// `--gravar` e a recertificacao, e o verbo importa: gravar e afirmar "reli o arquivo hoje e
// e este". Quem grava sem reler carimba, e o carimbo custa mais caro que a OP velha — a OP
// velha ao menos se denuncia pela data.
function aferirFila({ estados, somenteMovidas } = {}) {
  // T-170: `sem_desfecho` entra no conjunto padrao. A afericao pergunta "o que esta OP mediu
  // continua no disco de hoje?", e para uma OP que nada resolveu a resposta importa MAIS, nao
  // menos: e dela que sai a decisao de refazer, encerrar ou recusar. Deixa-la fora repetiria a
  // invisibilidade que `DEC-006` mede. `recusada` e `encerrada` seguem fora — nelas a decisao
  // ja foi tomada e reler nao muda nada.
  const alvos = new Set(estados || ["aberta", "aceita", "em_tarefa", "sem_desfecho"]);
  const linhas = [];
  for (const item of listOpportunities()) {
    const meta = item.metadata;
    if (!alvos.has(String(meta.estado))) continue;
    const veredito = aferir(meta);
    if (somenteMovidas && !veredito.desatualizada) continue;
    linhas.push({ id: meta.id, estado: meta.estado, criado: meta.criado_em, file: item.file, veredito });
  }
  return linhas;
}

function gravarMedicao(id, caminhos) {
  const alvo = listOpportunities().find((x) => String(x.metadata.id) === id);
  if (!alvo) throw new Error(`oportunidade '${id}' nao encontrada`);
  const declarar = caminhos && caminhos.length
    ? caminhos
    : aferir(alvo.metadata).movidos.concat(aferir(alvo.metadata).intactos).map((x) => x.caminho);
  if (!declarar.length) throw new Error(`${id}: nada a gravar — passe os caminhos com --arquivos a,b,c`);
  const linhas = [...new Set(declarar)].sort().map((c) => {
    const d = digestDe(c);
    if (d === null) throw new Error(`${id}: '${c}' nao existe ou esta fora do projeto`);
    return `  - ${formatarDeclaracao(c, d)}`;
  });
  const bruto = fs.readFileSync(alvo.file, "utf8");
  const bloco = `medido_em:\n${linhas.join("\n")}`;
  const novo = /^medido_em:(?:\n[ ]+- .*)*$/m.test(bruto)
    ? bruto.replace(/^medido_em:(?:\n[ ]+- .*)*$/m, bloco)
    : bruto.replace(/^(atualizado_em: .*)$/m, `${bloco}\n$1`);
  if (novo === bruto) throw new Error(`${id}: nao consegui ancorar 'medido_em' no front matter`);
  fs.writeFileSync(alvo.file, novo, "utf8");
  return linhas.length;
}

function parseArgs(argv) {
  const options = {};
  for (let index = 0; index < argv.length; index += 1) {
    if (!argv[index].startsWith("--")) continue;
    const key = argv[index].slice(2);
    options[key] = argv[index + 1] && !argv[index + 1].startsWith("--") ? argv[(index += 1)] : "true";
  }
  return options;
}

// Z-003 (migrado de OP-100). Encerrar uma oportunidade NAO era um comando: mudava-se o campo
// `estado` a mao. Sem ato, nao havia onde conferir nada — e o efeito medido foi um parecer
// bloqueante que continuava aberto contra a tarefa de origem depois de a causa que ele mediu
// ter sido consertada fora dela. Ninguem reavaliava, porque ninguem era avisado.
//
// O portao NAO decide: ele recusa em silencio nenhum caso. Ou o parecer e reavaliado antes, ou
// quem encerra diz por escrito por que ele nao impede — e a frase fica no historico.
function pareceresBloqueantesDaOrigem(record, raiz = projectRoot()) {
  const origem = String(record.origem || "");
  const alvo = (origem.match(/T-[0-9]{2,}/) || [])[0];
  if (!alvo) return { alvo: null, pareceres: [] };
  // require tardio: `revisao-critica` nao depende deste modulo, mas carregar em cima ligaria
  // dois modulos que hoje so se encontram no consumidor.
  const { pareceresEm } = require("./revisao-critica");
  const raizResearch = path.join(raiz, "research");
  const pareceres = pareceresEm(raizResearch, alvo, raiz)
    .filter((p) => p.estado === "aberta" && p.severidade === "bloqueante");
  return { alvo, pareceres };
}

// T-307 (OP-1018, leitura C decidida pelo planejador). `encerrarOportunidade` so recusava
// `encerrada` e parecer bloqueante: aceitava encerrar de QUALQUER estado e de QUALQUER papel
// (medido por `T-307/outbox/codigo/medir-origem-encerrar.js`: 5 de 5 origens aceitas; e
// `papel || "sistema"` so ia para o historico). A norma (`FLUXO.md` §7) passa a
// escrever tres origens para `encerrada` — `aberta`, `aceita` e `em_tarefa` — e UM papel, o
// `revisor-integrador`, com as tres provas de `revisor-integrador.md` §1. `recusada` nao tem
// aresta para `encerrada`. A decisao `aceita` do planejador (`DEC-004`) decide
// DESTINO e nao e pre-requisito de encerrar por artefato que ja existe.
//
// T-315 (OP-1028) ACRESCENTA `sem_desfecho` como quarta origem. Ate aqui `sem_desfecho` nao tinha
// comando de saida, e `FLUXO.md` §7 e o item 10 do papel do integrador justificavam o `difere` por
// custo declarado ("uma OP parada ate a saida existir"). A saida e UMA aresta, `sem_desfecho ->
// encerrada`, pelo mesmo comando e pelas mesmas guardas de `encerrar` (so `revisor-integrador`,
// `--artefato` minimo 3, `--motivo` minimo 20): quem a usa AFIRMA que um artefato resolveu a
// pergunta que a tarefa nao resolveu, e o artefato tem de ser nomeado. Nao ha aresta de
// `sem_desfecho` para `aberta` nem `aceita` (reabriria o laco de recriacao de `FLUXO.md` §7):
// `aceitarOportunidade` continua saindo so de `aberta`. O historico marca a saida com
// `[saida de sem_desfecho]`, para que ela nao se confunda com encerrar a partir de `aberta`.
const ORIGENS_QUE_ENCERRAM = new Set(["aberta", "aceita", "em_tarefa", "sem_desfecho"]);
const PAPEL_QUE_ENCERRA = "revisor-integrador";

// Z-065. `--artefato` e obrigatorio, e nao e adorno: `oportunidade.schema.md:47` diz que
// `estado: encerrada` EXIGE apontar o artefato que a resolveu, e ate aqui nada no caminho de
// `encerrar` cobrava isso. O unico portao era `pareceresBloqueantesDaOrigem` (acima), e ele so
// dispara quando a `origem` da OP casa `/T-[0-9]{2,}/` — em `OP-018` (`origem`
// `retrospectiva:bloqueios-abertos (2026-08-12)`) o portao passou vazio e o rotulo foi gravado
// sem referente. Medido em 2026-09-07 sobre o front matter de `research/oportunidades/`: 398
// documentos em `encerrada`, 180 com entrada de historico de origem `oportunidades.js encerrar`,
// 218 sem nenhuma.
//
// O artefato vai para a MESMA linha de historico do ato que grava o estado, no molde de
// `--tarefa` em `marcarSemDesfecho`: o prefixo `artefato:` e o que a guarda de `validar.js`
// procura, entao ele e formato e nao enfeite. Nao vai para o front matter porque campo novo e
// mudanca de `oportunidade.schema.md`, e a linha 47 dele ja enuncia a exigencia — o que faltava
// era o ato cobra-la.
function encerrarOportunidade(id, { motivo, artefato, papel, mesmoComParecer, raiz = projectRoot() } = {}) {
  if (!new RegExp("^OP-\\d{3,}$").test(String(id || ""))) throw new Error("--id obrigatorio no formato OP-NNN");
  if (!motivo || String(motivo).trim().length < 20) throw new Error("--motivo obrigatorio, minimo 20 caracteres");
  const artefatoLimpo = String(artefato == null ? "" : artefato).trim();
  if (artefatoLimpo.length < 3 || artefatoLimpo === "true") {
    throw new Error("--artefato obrigatorio: \'encerrada\' e o unico estado que aponta o artefato que resolveu a oportunidade (oportunidade.schema.md:47). Passe o caminho, id ou referencia do que a resolveu — minimo 3 caracteres");
  }
  if (papel !== PAPEL_QUE_ENCERRA) {
    throw new Error(id + ": encerrar exige --papel " + PAPEL_QUE_ENCERRA + " (research/governanca/FLUXO.md secao 7; research/governanca/papeis/revisor-integrador.md secao 1); recebido: " + (papel ? "'" + papel + "'" : "ausente"));
  }
  const dir = path.join(raiz, "research", "oportunidades");
  const nome = fs.readdirSync(dir).find((a) => a.startsWith(id + "-") && a.endsWith(".md") && !a.endsWith(".log.md"));
  if (!nome) throw new Error("oportunidade nao encontrada: " + id);
  const arquivo = path.join(dir, nome);
  const record = parseMarkdownFile(arquivo).metadata || {};
  if (record.estado === "encerrada") throw new Error(id + " ja esta encerrada");
  if (!ORIGENS_QUE_ENCERRAM.has(record.estado)) {
    throw new Error(id + ": aresta " + (record.estado || "(sem estado)") + " -> encerrada nao existe em research/governanca/FLUXO.md secao 7; " +
      "encerrar so sai de " + [...ORIGENS_QUE_ENCERRAM].join(", ") + " (ato do " + PAPEL_QUE_ENCERRA + " com tres provas).");
  }
  const { alvo, pareceres } = pareceresBloqueantesDaOrigem(record, raiz);
  if (pareceres.length && mesmoComParecer !== true) {
    const lista = pareceres.map((p) => p.id).join(", ");
    throw new Error([
      "ha " + pareceres.length + " parecer(es) bloqueante(s) aberto(s) contra " + alvo,
      "que esta oportunidade cita na origem: " + lista + ".",
      "Reconfira antes de encerrar: se a causa que o parecer mediu foi consertada, o parecer",
      "precisa ser reavaliado, e nao esquecido. Para encerrar assim mesmo, use",
      "--mesmo-com-parecer true e diga no --motivo por que o parecer nao impede.",
    ].join(" "));
  }
  let texto = fs.readFileSync(arquivo, "utf8");
  texto = texto.replace(new RegExp("^estado:\\s*.+$", "m"), "estado: encerrada")
    .replace(new RegExp("^atualizado_em:\\s*.+$", "m"), "atualizado_em: " + dataLocal());
  fs.writeFileSync(arquivo, texto, "utf8");
  const marcaSaida = record.estado === "sem_desfecho" ? "[saida de sem_desfecho] " : "";
  const sufixo = pareceres.length ? " [encerrada com " + pareceres.length + " parecer(es) bloqueante(s) aberto(s): " + pareceres.map((p) => p.id).join(", ") + "]" : "";
  try {
    appendHistory(arquivo, { motivo: "artefato: " + artefatoLimpo + " — " + marcaSaida + String(motivo).trim() + sufixo, papel: papel || "sistema", origem: "oportunidades.js encerrar", tipo: "reclassificacao" });
  } catch (error) {
    console.error("[OPORTUNIDADES] historico nao registrado para " + id + ": " + error.message);
  }
  return { id, arquivo: path.relative(raiz, arquivo).split(path.sep).join("/"), artefato: artefatoLimpo, alvo, pareceres: pareceres.map((p) => p.id) };
}

// A SAIDA QUE A MAQUINA NAO TINHA (T-170, implementando `DEC-006`).
//
// `em_tarefa` tinha entrada automatica (`planejar.marcarEmTarefa`) e nenhuma saida: quando a
// tarefa derivada chegava a estado terminal, nada movia a oportunidade, e o rotulo passava a
// mentir para a triagem seguinte. Medido em `T-167`: 25 oportunidades assim, 24 com tarefa
// `concluida`. Esta funcao e a saida, e e ATO COM RASTRO no molde de `encerrarOportunidade` —
// front matter e linha de historico no MESMO ato. Editar o documento a mao produziria de novo
// o estado sem rastro que e o defeito, e nao o conserto dele.
//
// `--tarefa` e obrigatorio e nao e adorno. O vinculo OP->tarefa nao existe em campo: `T-167`
// mediu a regex do gerador alcancando 20 de 29 pares, e inventar um vinculo foi exatamente o
// erro do caminho D (dossie secao 4.1). Entao quem move DECLARA o par, e a ferramenta confere
// a metade que ela consegue conferir — que a tarefa existe e em que estado esta.
//
// ATE T-311 SO `concluida` PASSAVA: `DEC-006` respondeu a faixa `concluida` (24 das 25 orfas) e
// deixou `falhou` e `cancelada` em aberto (secao 6b). T-311 (OP-670) decide a faixa pelo fluxo —
// `DEC-009` secao 4 derrubou o item 1 da lista fechada, e a ordem do dono de 2026-11-28 tirou
// "so o dono decide" do desenho — e a regra e esta, por caso (texto em `FLUXO.md` secao 7):
//
//   concluida                       -> sem_desfecho (como sempre).
//   falhou, por criterio de morte   -> a pergunta DA TAREFA foi respondida "nao". Se o criterio que
//                                      disparou e o que a PROPRIA OP declara, a OP foi respondida e
//                                      o rotulo e `encerrada`, por `encerrar` (artefato + tres provas,
//                                      ato do revisor-integrador): este comando RECUSA e aponta. Se
//                                      difere, nada resolveu a OP: `sem_desfecho`. A declaracao e
//                                      `--criterio-da-op coincide|difere` e e rotulo declarado, como
//                                      `--papel`: a ferramenta nao compara os dois textos.
//   falhou, com --oportunidade      -> o achado voltou para a fila, a pergunta da OP segue aberta:
//                                      `sem_desfecho`.
//   cancelada                       -> nada foi respondido: `sem_desfecho`.
//
// `sem_desfecho` e o unico destino que afirma so o que e verdade nos tres casos (nada resolveu, nao
// ha tarefa a caminho). `encerrada` exige o artefato que RESOLVEU (schema linha 47), e `aceita`/
// `aberta` reabrem o laco de recriacao: remedido em 2026-11-28, chamada de verdade (`planejar.triar`) a guarda dispara em 33 de 66 pares OP->tarefa (30 apontando a tarefa certa) e em nenhum dos quatro casos presos; `tarefasVinculadasA` acha tarefa para 0 de 67 OPs. Guarda que cobre metade
// dos pares e nenhum dos quatro presos nao fecha o laco.
//
// O CAMPO `oportunidade` DO EVENTO NAO E A ORIGEM. No evento de `falhou` ele nomeia o achado novo;
// no de `bloqueada` (que antecede `cancelada`) nomeia a CAUSA do bloqueio (`tarefasVinculadasA`
// ja o diz em comentario). Medido em 2026-11-28 sobre as 71 tarefas terminais: 0 das 38 `cancelada`
// o trazem no evento terminal. A origem e o `--id` declarado, e a recusa abaixo barra o `--id` que
// aparece como causa ou achado nos eventos da tarefa sem ser o vinculo gravado em `tarefa.criada`.
//
// E a aresta e `em_tarefa -> sem_desfecho`, e so ela. Nao ha volta para `aceita` nem `aberta`:
// `DEC-006` secao 5 as barra enquanto a guarda de duplicata de `planejar.triar` estiver cega, e
// devolver a OP a fila por aqui reabriria o laco de recriacao que este estado existe para evitar.
const TERMINAIS_DA_FAIXA = new Set(["concluida", "falhou", "cancelada"]);
const CRITERIOS_DA_OP = new Set(["coincide", "difere"]);

function desfechoDaTarefa(eventos, estadoFinal) {
  const transicoes = eventos.filter((e) => e.type === "tarefa.transicao");
  const terminal = [...transicoes].reverse().find((e) => e.payload.estado_destino === estadoFinal) || null;
  const origemDeclarada = String((eventos[0] && eventos[0].payload && eventos[0].payload.oportunidade) || "");
  const citadas = new Set();
  for (const e of transicoes) if (e.payload.oportunidade) citadas.add(String(e.payload.oportunidade));
  const bloqueio = [...transicoes].reverse().find((e) => e.payload.estado_destino === "bloqueada") || null;
  const porCriterio = !!terminal && ["sim", "true"].includes(String(terminal.payload.por_criterio_de_morte || "").toLowerCase());
  return {
    terminal, origemDeclarada, citadas,
    porCriterio,
    oportunidadeDoFalhou: terminal && terminal.payload.oportunidade ? String(terminal.payload.oportunidade) : null,
    causaDoBloqueio: bloqueio && bloqueio.payload.oportunidade ? String(bloqueio.payload.oportunidade) : null,
  };
}

function marcarSemDesfecho(id, { motivo, tarefa, papel, criterioDaOp, raiz = projectRoot() } = {}) {
  if (!new RegExp("^OP-\\d{3,}$").test(String(id || ""))) throw new Error("--id obrigatorio no formato OP-NNN");
  if (!new RegExp("^T-\\d{3,}$").test(String(tarefa || ""))) {
    throw new Error("--tarefa obrigatoria no formato T-NNN: o vinculo OP->tarefa nao existe em campo e quem move o declara");
  }
  if (!motivo || String(motivo).trim().length < 20) throw new Error("--motivo obrigatorio, minimo 20 caracteres");

  // require tardio, pelo mesmo motivo de `pareceresBloqueantesDaOrigem`: `tarefas.js` nao
  // depende deste modulo, e carregar em cima ligaria dois modulos que so se encontram aqui.
  // A leitura e do ESTADO REDUZIDO da cadeia de eventos, nao da projecao `estado_operacional`:
  // a projecao e derivada, e conferir o par contra o derivado seria conferir contra a copia.
  const { readTask } = require("./tarefas");
  const raizTarefas = path.join(raiz, "research", "tarefas");
  let estadoTarefa = null;
  let eventos = [];
  try {
    const lida = readTask(raizTarefas, tarefa);
    estadoTarefa = lida.state.status;
    eventos = lida.events;
  } catch (error) {
    throw new Error(`tarefa ${tarefa} nao legivel em ${path.relative(raiz, raizTarefas).split(path.sep).join("/")}: ${error.message}`);
  }
  if (!TERMINAIS_DA_FAIXA.has(estadoTarefa)) {
    throw new Error([
      `${tarefa} esta '${estadoTarefa}', e este comando so trata tarefa terminal (${[...TERMINAIS_DA_FAIXA].join(", ")}).`,
      "'sem_desfecho' afirma que nao ha tarefa a caminho nem em curso; com a tarefa viva a frase seria falsa.",
    ].join(" "));
  }
  let rotuloDoDesfecho = "'concluida'";
  if (estadoTarefa !== "concluida") {
    const d = desfechoDaTarefa(eventos, estadoTarefa);
    // O `--id` declarado nao pode ser a CAUSA do bloqueio nem o ACHADO NOVO da falha: o campo
    // `oportunidade` do evento nomeia isso, e nao a origem (ver o comentario da funcao). A unica
    // excecao e a OP que a propria tarefa grava como vinculo em `tarefa.criada`.
    if (d.citadas.has(id) && d.origemDeclarada !== id) {
      throw new Error([
        `${id} aparece no campo 'oportunidade' de um evento de ${tarefa}, que nomeia a CAUSA do bloqueio ou o achado novo da falha — nao a origem —,`,
        "e nao e o vinculo gravado em 'tarefa.criada'. Mover esta OP confundiria causa com origem. Declare a OP de que a tarefa nasceu.",
      ].join(" "));
    }
    if (estadoTarefa === "falhou" && d.porCriterio) {
      if (!CRITERIOS_DA_OP.has(String(criterioDaOp || ""))) {
        throw new Error([
          `${tarefa} falhou por criterio de morte: a pergunta DA TAREFA foi respondida 'nao', e se a OP fica respondida depende de o criterio que disparou ser o que a PROPRIA ${id} declara.`,
          "Declare --criterio-da-op coincide|difere (FLUXO.md secao 7): 'difere' leva a sem_desfecho; 'coincide' leva a 'encerrada', por 'encerrar'.",
        ].join(" "));
      }
      if (criterioDaOp === "coincide") {
        throw new Error([
          `${tarefa} falhou pelo criterio de morte que ${id} declara: a pergunta da OP foi respondida, e 'sem_desfecho' afirmaria que nada a resolveu.`,
          "O rotulo certo e 'encerrada', que aponta o artefato que a resolveu: oportunidades.js encerrar --id " + id + " --artefato <outbox da tarefa> --papel " + PAPEL_QUE_ENCERRA + " --motivo ...",
          "(ato do revisor-integrador, com as tres provas de revisor-integrador.md secao 1; esta recusa nao move nada).",
        ].join(" "));
      }
      rotuloDoDesfecho = "'falhou' (por criterio de morte; criterio da OP: difere do que disparou)";
    } else if (estadoTarefa === "falhou") {
      rotuloDoDesfecho = `'falhou' (com a oportunidade ${d.oportunidadeDoFalhou || "(nao lida no evento)"}: o achado voltou para a fila, a pergunta da OP segue aberta)`;
    } else {
      rotuloDoDesfecho = `'cancelada' (nada foi respondido${d.causaDoBloqueio ? `; ${d.causaDoBloqueio} e a causa do bloqueio, nao a origem` : ""})`;
    }
  }

  const dir = path.join(raiz, "research", "oportunidades");
  const nome = fs.readdirSync(dir).find((a) => a.startsWith(id + "-") && a.endsWith(".md") && !a.endsWith(".log.md"));
  if (!nome) throw new Error("oportunidade nao encontrada: " + id);
  const arquivo = path.join(dir, nome);
  const record = parseMarkdownFile(arquivo).metadata || {};
  const anterior = String(record.estado || "");
  if (anterior !== "em_tarefa") {
    throw new Error(`${id} esta '${anterior || "sem estado"}': a unica aresta para 'sem_desfecho' sai de 'em_tarefa'`);
  }

  let texto = fs.readFileSync(arquivo, "utf8");
  texto = texto.replace(new RegExp("^estado:\\s*.+$", "m"), "estado: sem_desfecho")
    .replace(new RegExp("^atualizado_em:\\s*.+$", "m"), "atualizado_em: " + dataLocal());
  fs.writeFileSync(arquivo, texto, "utf8");
  try {
    appendHistory(arquivo, {
      motivo: `${tarefa} chegou a ${rotuloDoDesfecho} sem resolver ${id}: ${String(motivo).trim()}`,
      papel: papel || "sistema",
      origem: "oportunidades.js sem-desfecho",
      tipo: "reclassificacao",
    });
  } catch (error) {
    console.error("[OPORTUNIDADES] historico nao registrado para " + id + ": " + error.message);
  }
  return { id, arquivo: path.relative(raiz, arquivo).split(path.sep).join("/"), tarefa, estado_tarefa: estadoTarefa, estado_anterior: anterior, estado: "sem_desfecho" };
}

// T-308 (Z-109 parte a, `OP-1018`). A aresta `aberta -> aceita` de `FLUXO.md` secao 7 era
// a unica sem comando: nenhum arquivo de `research/ferramentas/` escrevia `estado: aceita`
// (medido por `T-308/outbox/codigo/medir-escritores-aceita.js`; `planejar.marcarEmTarefa` salta
// de `aberta` direto para `em_tarefa`). Quem decidia aceitar sem criar tarefa na hora editava o
// campo a mao — estado sem rastro, o defeito que `encerrar` e `sem-desfecho` ja fecharam.
//
// No molde de `marcarSemDesfecho`: estado, `atualizado_em` e a linha do `.log.md` no MESMO ato.
// `--motivo` e o criterio declarado que a secao 5 pede (`DEC-004`). `--papel planejador` e rotulo
// declarado, comparado como texto, como `encerrar` faz desde `T-307`: a ferramenta nao autentica
// quem o escreve, e a separacao de atores continua sendo do rito. Origem unica: `aberta`. As
// outras cinco recusam nomeando aresta e secao — `aceita` repetida, `em_tarefa`, `sem_desfecho`,
// `recusada` e `encerrada` ja passaram por uma decisao, e voltar a `aceita` seria criar arestas
// que a norma nao escreve (`sem_desfecho` nao volta sozinha; `aceita -> recusada` segue sem decisao).
// O portao de parecer bloqueante e o de `encerrar`, com o mesmo contorno `--mesmo-com-parecer`.
const PAPEL_QUE_ACEITA = "planejador";
function aceitarOportunidade(id, { motivo, papel, mesmoComParecer, raiz = projectRoot() } = {}) {
  if (!new RegExp("^OP-\\d{3,}$").test(String(id || ""))) throw new Error("--id obrigatorio no formato OP-NNN");
  if (!motivo || String(motivo).trim().length < 20) throw new Error("--motivo obrigatorio, minimo 20 caracteres: o criterio de aceite declarado (DEC-004)");
  if (papel !== PAPEL_QUE_ACEITA) {
    throw new Error(id + ": aceitar exige --papel " + PAPEL_QUE_ACEITA + " (research/governanca/FLUXO.md secao 7; DEC-004); recebido: " + (papel ? "'" + papel + "'" : "ausente"));
  }
  const dir = path.join(raiz, "research", "oportunidades");
  const nome = fs.readdirSync(dir).find((a) => a.startsWith(id + "-") && a.endsWith(".md") && !a.endsWith(".log.md"));
  if (!nome) throw new Error("oportunidade nao encontrada: " + id);
  const arquivo = path.join(dir, nome);
  const record = parseMarkdownFile(arquivo).metadata || {};
  const anterior = String(record.estado || "");
  if (anterior !== "aberta") {
    throw new Error(id + ": aresta " + (anterior || "(sem estado)") + " -> aceita nao existe em research/governanca/FLUXO.md secao 7; aceitar so sai de aberta.");
  }
  const { alvo, pareceres } = pareceresBloqueantesDaOrigem(record, raiz);
  if (pareceres.length && mesmoComParecer !== true) {
    throw new Error([
      "ha " + pareceres.length + " parecer(es) bloqueante(s) aberto(s) contra " + alvo,
      "que esta oportunidade cita na origem: " + pareceres.map((p) => p.id).join(", ") + ".",
      "Reconfira antes de aceitar: se a causa que o parecer mediu foi consertada, o parecer",
      "precisa ser reavaliado, e nao esquecido. Para aceitar assim mesmo, use",
      "--mesmo-com-parecer true e diga no --motivo por que o parecer nao impede.",
    ].join(" "));
  }
  let texto = fs.readFileSync(arquivo, "utf8");
  texto = texto.replace(new RegExp("^estado:\\s*.+$", "m"), "estado: aceita")
    .replace(new RegExp("^atualizado_em:\\s*.+$", "m"), "atualizado_em: " + dataLocal());
  fs.writeFileSync(arquivo, texto, "utf8");
  const sufixo = pareceres.length ? " [aceita com " + pareceres.length + " parecer(es) bloqueante(s) aberto(s): " + pareceres.map((p) => p.id).join(", ") + "]" : "";
  try {
    appendHistory(arquivo, { motivo: String(motivo).trim() + sufixo, papel, origem: "oportunidades.js aceitar", tipo: "reclassificacao" });
  } catch (error) {
    console.error("[OPORTUNIDADES] historico nao registrado para " + id + ": " + error.message);
  }
  return { id, arquivo: path.relative(raiz, arquivo).split(path.sep).join("/"), estado_anterior: anterior, estado: "aceita", alvo, pareceres: pareceres.map((p) => p.id) };
}

// A fila de oportunidades e SO CIENCIA (regra do dono, 2026-08-26). Ferramenta do proprio
// fluxo, norma, processo e texto sao da zeladoria. A regra existia so dentro de
// `zeladoria.js criar` — que recusa o que nao e dela — e nada nesta ponta. Resultado medido no
// mesmo dia: `OP-466` nasceu aqui sobre `tarefas.js`, ferramenta do fluxo. A regra vazava a
// cada rodada dos agentes.
//
// ROTEIA, NAO RECUSA. Recusar faria o agente perder o achado no meio da rodada, e achado
// perdido e pior que achado na fila errada. O item nasce na zeladoria ja preenchido e a saida
// diz onde foi parar.
//
// O julgamento e conservador de proposito, porque so ha o TITULO para ler:
//   - nenhum arquivo nomeado  -> oportunidade (nao da para julgar, e o padrao e nao mexer);
//   - algum alvo de ciencia   -> oportunidade (dois alvos, vence o mais alto);
//   - TODOS de fluxo ou norma -> zeladoria.
// Assim o desvio so acontece quando o titulo e inequivoco.
//
// LIMITE DECLARADO: o desvio vive na CLI, nao em `createOpportunity`. Quem cria por codigo —
// hoje so `retrospectiva.js emitir` — continua produzindo oportunidade. E deliberado:
// `emitir` deduplica procurando por chave em `research/oportunidades/`, entao um achado
// roteado para a zeladoria sumiria da busca e seria recriado a CADA retrospectiva. Trocar a
// fila sem trocar a deduplicacao junto compraria um defeito pior que o que resolve.
//
// Tamanho do residuo, medido em 2026-08-26: das 3 oportunidades ja nascidas por essa via, 1
// seria desviada. Os agentes usam a CLI, que e o caminho que vazava de verdade.
const ARQUIVO_NO_TITULO = /(?:^|[\s`(\[,])((?:[A-Za-z0-9_.-]+\/)*[A-Za-z0-9_.-]+\.(?:js|mjs|cjs|md|json|py|c|h|cpp|cu|sh|tex))(?::\d+)?/g;

// DECLARACAO VENCE HEURISTICA, e ate 2026-09-07 vencia ao contrario. `--papel-alvo
// agente-cientifico` e o autor dizendo, por escrito, que o achado e da fila de ciencia; o
// desvio le so o TITULO, que e heuristica por construcao — e o titulo perdia. A precedencia
// certa ja esta escrita em `DESPERTAR.md` secao 2 para a rota de oportunidades: "as declaradas
// em `papel_alvo` primeiro — alguem as declarou, contra a mencao, que e heuristica".
//
// Medido em `Z-057`/`Z-058`: `agente-3` decidiu a proposta 3 de `T-105` como oportunidade com
// `papel-alvo: agente-cientifico`, e o roteador a mandou para a zeladoria porque o titulo
// nomeia `retrospectiva.js`. O achado so voltou para a fila certa porque um zelador o promoveu
// a mao uma rodada depois.
//
// O CORTE E ESTREITO DE PROPOSITO: so `agente-cientifico` bloqueia o desvio, e nao um
// `--papel-alvo` qualquer. Achado de fluxo tem papel-alvo de fluxo (`diretor`, `planejador`,
// `zelador`), e esses continuam sendo desviados normalmente — a fila de oportunidades e so
// ciencia, e e o papel cientifico que a nomeia.
//
// O QUE ISTO NAO CONSERTA, e a medicao esta em `Z-058`: o roteador continua cego a alvo de
// ciencia sem extensao de arquivo. `RES-T-105` e artefato de tarefa e nao casa
// `ARQUIVO_NO_TITULO`, que exige extensao, entao a clausula "algum alvo de ciencia ->
// oportunidade" nao roda para ele. Medido sobre os 57 itens da zeladoria em 2026-09-07: 20
// citam um `T-NNN` no titulo e 2 citam `RES-T-NNN`, e em ambos os grupos a maioria cita a
// tarefa como ONDE FOI MEDIDO, nao como o que o conserto muda — `Z-050` nomeia `RES-T-148` e e
// legitimamente de fluxo (`montar-contexto.js` cunha bundle_id novo). Alargar o token trocaria
// um desvio errado por outro, e escolher qual erro custa menos e decisao de escopo, que o
// zelador nao toma (papel, secao 5).
const PAPEL_DE_CIENCIA = new Set(["agente-cientifico"]);

function rotaDoTitulo(titulo, papelAlvo) {
  if (papelAlvo && PAPEL_DE_CIENCIA.has(String(papelAlvo).trim())) return null;
  const { filaDoAlvo } = require("./zeladoria");
  const alvos = [];
  let m;
  ARQUIVO_NO_TITULO.lastIndex = 0;
  while ((m = ARQUIVO_NO_TITULO.exec(String(titulo || "")))) alvos.push(m[1]);
  if (!alvos.length) return null;
  const rotas = alvos.map((a) => filaDoAlvo(a)).filter((r) => r !== "SEM_ALVO");
  if (!rotas.length || rotas.some((r) => r === "OP-ciencia")) return null;
  return { fila: "zeladoria", alvo: alvos[0] };
}

function main(argv) {
  const [command, ...rest] = argv;
  const options = parseArgs(rest);

  if (command === "criar") {
    const titulo = options.titulo !== "true" ? options.titulo : null;
    const papelAlvoBruto = options["papel-alvo"] !== "true" ? options["papel-alvo"] : undefined;
    const rota = options["forcar-op"] === "true" ? null : rotaDoTitulo(titulo, papelAlvoBruto);
    if (rota) {
      const { criar: criarZeladoria } = require("./zeladoria");
      const z = criarZeladoria({
        titulo, alvo: rota.alvo,
        origem: options.origem !== "true" ? options.origem : "roteado de oportunidades.js",
      });
      console.log(`${z.id} -> ${z.arquivo}`);
      console.log(`ROTEADO: o titulo nomeia so \`${rota.alvo}\`, que e ferramenta do fluxo ou norma.`);
      console.log("A fila de oportunidades e so ciencia; este achado nasceu na zeladoria, que termina toda rodada em zero.");
      console.log("Se o roteamento estiver errado, refaca com --forcar-op true e diga no corpo por que e ciencia.");
      return 0;
    }
    const created = createOpportunity({
      titulo,
      tipo: options.tipo,
      classe: options.classe !== "true" ? options.classe : undefined,
      origem: options.origem !== "true" ? options.origem : null,
      destino: options.destino !== "true" ? options.destino : undefined,
      papelAlvo: papelAlvoBruto,
      data: options.data && options.data !== "true" ? options.data : dataLocal(),
    });
    console.log(`${created.id} -> ${path.relative(projectRoot(), created.file).replace(/\\/g, "/")}`);
    console.log("historico criado no mesmo ato; preencha o corpo do documento antes de a fila ser triada");
    return 0;
  }

  if (command === "fila") {
    const output = writeQueue();
    console.log(`projecao regenerada: ${path.relative(projectRoot(), output).replace(/\\/g, "/")}`);
    return 0;
  }

  if (command === "aferir") {
    const somenteMovidas = Boolean(options.movidas);
    const linhas = aferirFila({ somenteMovidas });
    for (const l of linhas) {
      const marca = l.veredito.desatualizada ? "MOVIDA " : l.veredito.declarou ? "ok     " : "-      ";
      console.log(`${marca} ${l.id} [${l.estado}] criada ${l.criado} — ${resumo(l.veredito)}`);
    }
    const todas = aferirFila({});
    const movidas = todas.filter((l) => l.veredito.desatualizada).length;
    const semDecl = todas.filter((l) => !l.veredito.declarou).length;
    console.log("");
    console.log(`${todas.length} na fila | ${movidas} com evidencia movida | ${semDecl} sem 'medido_em'`);
    // Sai 0 de proposito: envelhecer nao e erro de build, e um portao vermelho por 83 OPs
    // velhas viraria portao ignorado. O numero e o sinal.
    return 0;
  }

  if (command === "gravar-medicao") {
    const id = options.id !== "true" ? options.id : null;
    if (!id) throw new Error("uso: gravar-medicao --id OP-NNN [--arquivos a,b,c]");
    const arquivos = options.arquivos && options.arquivos !== "true"
      ? String(options.arquivos).split(",").map((x) => x.trim()).filter(Boolean) : null;
    const n = gravarMedicao(id, arquivos);
    console.log(`${id}: ${n} arquivo(s) recertificados contra o disco de hoje`);
    return 0;
  }

  if (command === "encerrar") {
    const r = encerrarOportunidade(options.id, { motivo: options.motivo, artefato: options.artefato, papel: options.papel !== "true" ? options.papel : null, mesmoComParecer: options["mesmo-com-parecer"] === "true" || options["mesmo-com-parecer"] === true });
    console.log(r.id + " -> encerrada" + (r.pareceres.length ? " (por cima de " + r.pareceres.join(", ") + ")" : ""));
    return 0;
  }

  if (command === "sem-desfecho") {
    const r = marcarSemDesfecho(options.id !== "true" ? options.id : null, {
      motivo: options.motivo !== "true" ? options.motivo : null,
      tarefa: options.tarefa !== "true" ? options.tarefa : null,
      papel: options.papel !== "true" ? options.papel : null,
      criterioDaOp: options["criterio-da-op"] !== "true" ? options["criterio-da-op"] : null,
    });
    console.log(`${r.id}: ${r.estado_anterior} -> ${r.estado} (${r.tarefa} ${r.estado_tarefa} sem resolver)`);
    console.log(`historico escrito no mesmo ato em ${r.arquivo.replace(/\.md$/, ".log.md")}`);
    return 0;
  }
  if (command === "aceitar") {
    const r = aceitarOportunidade(options.id !== "true" ? options.id : null, {
      motivo: options.motivo !== "true" ? options.motivo : null,
      papel: options.papel !== "true" ? options.papel : null,
      mesmoComParecer: options["mesmo-com-parecer"] === "true" || options["mesmo-com-parecer"] === true,
    });
    console.log(`${r.id}: ${r.estado_anterior} -> ${r.estado}${r.pareceres.length ? " (por cima de " + r.pareceres.join(", ") + ")" : ""}`);
    console.log(`historico escrito no mesmo ato em ${r.arquivo.replace(/\.md$/, ".log.md")}`);
    return 0;
  }
  if (command === "listar") {
    // Os dois filtros existem porque a ordem do despertar passou a citar este comando: ela
    // cabe 12 oportunidades e diz quantas ficaram de fora, e "veja o resto" so vale se o
    // comando indicado mostrar O RESTO daquela ordem — nao as 460 do arquivo inteiro,
    // encerradas junto. `--papel-alvo` traduz papel aposentado, como o roteador faz.
    const alvo = options["papel-alvo"] ? resolverPapel(options["papel-alvo"]) : null;
    const estado = options.estado ? String(options.estado).trim() : null;
    const items = listOpportunities().filter(({ metadata }) => {
      if (estado && metadata.estado !== estado) return false;
      if (alvo && resolverPapel(metadata.papel_alvo) !== alvo) return false;
      return true;
    });
    items.forEach(({ metadata }) => console.log(`${metadata.id} [${metadata.tipo}/${metadata.estado}] ${metadata.origem}`));
    const filtro = [alvo && `papel-alvo=${alvo}`, estado && `estado=${estado}`].filter(Boolean).join(", ");
    console.log(`${items.length} oportunidade(s)${filtro ? ` (${filtro})` : ""}`);
    return 0;
  }

  // A enumeracao aqui e PROSA, e prosa nao aparece na varredura literal da lista de estados —
  // foi por isso que ela ficou fora dos "4 pontos" de `DEC-006` secao 4 e entrou pelo
  // inventario de T-170. `sem_desfecho` entra na lista de `--estado` junto com as outras.
  console.log("uso: oportunidades.js <criar|fila|listar|aceitar|encerrar|sem-desfecho|aferir|gravar-medicao> [--titulo T] [--tipo pesquisa|defeito|registro] [--origem O] [--destino tarefa|lab] [--papel-alvo P] [--estado aberta|aceita|em_tarefa|sem_desfecho|recusada|encerrada] [--id OP-NNN] [--tarefa T-NNN] [--criterio-da-op coincide|difere: so em sem-desfecho de tarefa falhou por criterio de morte] [--motivo M] [--artefato A: obrigatorio em encerrar, o que resolveu a OP] [--papel P: quem age em aceitar/encerrar/sem-desfecho; aceitar exige planejador (aberta -> aceita, --motivo = criterio), encerrar exige revisor-integrador; sem ela o historico de sem-desfecho grava 'sistema' e o ator se perde] [--mesmo-com-parecer true: vale em aceitar e encerrar]");
  return 1;
}

if (require.main === module) {
  try {
    process.exitCode = main(process.argv.slice(2));
  } catch (error) {
    console.error(`[OPORTUNIDADES] ${error.message}`);
    process.exitCode = 1;
  }
}

module.exports = { rotaDoTitulo, aceitarOportunidade, encerrarOportunidade, marcarSemDesfecho, pareceresBloqueantesDaOrigem, CLASSES_DEFEITO, STATES, TYPES, aferirFila, createOpportunity, gravarMedicao, listOpportunities, main, renderQueue, reserveId, writeQueue };

## research/ferramentas/validar.js

// research-meta
// id: research.ferramentas.validar
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-04
// atualizado_em: 2026-12-08
"use strict";

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { listMarkdownFiles, parseMarkdownFile } = require("./metadata");
const { parseOwnershipFile, validateOwnership } = require("./propriedade");
const { findRetiredDatabaseArtifacts } = require("./artefatos-aposentados");
const { bloqueios, bloqueiosDoAlvo } = require("./revisao-critica");
const { readEntries: readHistoryEntries } = require("./historico");
// T-176 — a catraca do nivel 3 do esquema de quorum graduado de `DEC-010`. Ate esta linha
// existir, `grep -n "AGENTS" research/ferramentas/validar.js` devolvia 3 ocorrencias, TODAS
// em comentario, e `grep -c "escalada-ao-dono\|DEC-009"` devolvia 0: nao havia guarda nenhuma
// contra afrouxar `AGENTS.md` 2.5, a lista fechada de `escalada-ao-dono.md` 1 ou `DEC-009` 5.
const { conferirCatraca } = require("./catraca-normativa");

const DOCUMENT_TYPES = new Set([
  ...["norma", "constituicao", "protocolo", "papel", "template", "decisao"].map((v) => `governanca.${v}`),
  ...["tarefa", "briefing", "fila", "estado", "roadmap", "log", "diario", "manifesto_contexto", "evento", "lease", "historico_arquivo"].map((v) => `operacao.${v}`),
  ...["pergunta", "objetivo", "hipoteses", "conjectura", "tese_argumentativa", "proposta", "pre_registro", "plano_estudo", "oportunidade", "lab", "proposta_trabalho", "execucao"].map((v) => `investigacao.${v}`),
  ...["definicoes", "modelo_teorico", "derivacao", "rascunho_demonstracao", "prova", "contraexemplo", "obstrucao_no_go"].map((v) => `formal.${v}`),
  ...["protocolo", "relatorio", "registro_execucao"].map((v) => `estudo.${v}`),
  ...["dossie", "dataset", "dados_entrada", "codigo", "workflow", "ambiente", "saida_bruta", "resultado_processado", "figura_tabela", "fonte_primaria", "fonte_secundaria"].map((v) => `evidencia.${v}`),
  ...["relatorio_validacao", "red_team", "revisao_adversarial", "revisao_critica", "retrospectiva", "parecer", "auditoria", "veredito", "reproducao_independente", "correcao", "retratacao"].map((v) => `avaliacao.${v}`),
  ...["nota_tecnica", "revisao_narrativa", "revisao_sistematica", "estado_da_arte", "meta_analise", "relatorio_final"].map((v) => `sintese.${v}`),
  ...["preprint", "artigo", "tese_academica", "dissertacao", "suplemento", "apresentacao", "poster"].map((v) => `publicacao.${v}`),
]);

const STATEMENT_TYPES = new Set([
  "definicao", "notacao", "escopo", "premissa", "metodo", "pergunta", "intuicao",
  "hipotese_experimental", "conjectura_matematica", "predicao", "tese_argumentativa",
  "axioma", "lema", "proposicao_demonstrada", "teorema", "corolario", "identidade",
  "equivalencia", "limite", "afirmacao_condicional", "contraexemplo", "no_go", "observacao",
  "medicao", "estimativa", "resultado_computacional", "resultado_experimental",
  "resultado_estatistico", "resultado_benchmark", "resultado_negativo",
  "reproducao_resultado_conhecido", "interpretacao", "limitacao", "afirmacao_precedencia",
  "afirmacao_originalidade", "veredito", "correcao", "retratacao",
]);

const ALLOWED = {
  estado_documental: new Set(["rascunho", "em_revisao", "ativo", "final", "substituido", "arquivado"]),
  estado_epistemico: new Set(["nao_testado", "em_teste", "apoiado", "apoiado_parcialmente", "confirmado_no_escopo", "inconclusivo", "contestado", "refutado", "retratado", "superado"]),
  estado_prova: new Set(["nao_iniciada", "rascunho", "incompleta", "completa", "verificada_independentemente", "invalidada"]),
  estado_execucao: new Set(["nao_executado", "executando", "passou", "falhou", "inconclusivo", "erro"]),
  originalidade: new Set(["nao_avaliada", "conhecida", "reconstrucao_independente", "adjacente", "candidata_original", "originalidade_aprovada"]),
  estado_publicacao: new Set(["interno", "rascunho", "preprint_pronto", "nao_submeter", "submetido", "publicado", "retirado"]),
  rigor: new Set(["R0", "R1", "R2", "R3", "R4"]),
  fase_estudo: new Set(["planejamento", "exploratorio", "confirmatorio", "reproducao", "replicacao", "sintese"]),
  desenho_estudo: new Set(["experimento", "observacional", "simulacao", "benchmark", "estudo_de_caso", "prova_de_conceito", "verificacao_exaustiva", "analise_formal", "revisao_literatura", "meta_analise"]),
  forca_refutacao: new Set(["D1", "D2", "D3"]),
};

const RELATIONS = new Set([
  "define", "depende_de", "deriva_de", "apoia", "apoia_parcialmente", "refuta",
  "demonstra", "reproduz", "replica", "valida", "contradiz", "corrige", "retrata",
  "substitui", "cita", "gera",
]);

const SUPPORT_MODES = new Set([
  "definicional", "referencia_primaria", "referencia_secundaria", "argumento_teorico",
  "evidencia_computacional", "evidencia_experimental", "evidencia_observacional",
  "evidencia_estatistica", "demonstracao_formal", "contraexemplo", "hibrida",
  "nao_aplicavel",
]);

function flattenValues(value, key = "", output = []) {
  if (Array.isArray(value)) value.forEach((item) => flattenValues(item, key, output));
  else if (value && typeof value === "object") {
    for (const [childKey, childValue] of Object.entries(value)) flattenValues(childValue, childKey, output);
  } else output.push({ key, value });
  return output;
}

// Conteudo em `research/linhagens/` e copia VERBATIM do legado: carrega os wikilinks e
// block IDs escritos na convencao do Obsidian, e NAO carrega campo epistemologico algum,
// porque a preparacao transcreve e nao atribui. Exigir aqui que os links resolvam obrigaria
// a reescrever o corpo, e exigir rigor/estado obrigaria o migrador a inventar classificacao
// — as duas coisas que a migracao proibe.
//
// A isencao e limitada pela FASE, nao pelo caminho: vale enquanto a entidade esta em
// `preparada`/`validada`, quando o legado ainda e autoritativo. Ao passar para `migrada` a
// entidade sai da isencao e as regras plenas voltam a valer — que e justamente o que
// distingue transferir autoridade de apenas copiar. Documento sob `linhagens/` que nao
// esteja no manifesto nao e isento: sem registro de fase, nao ha o que isentar.
const FASES_ISENTAS = new Set(["preparada", "validada"]);

// Le do manifesto DO PROJETO VALIDADO — nunca do projeto real quando a validacao roda
// sobre uma raiz temporaria, senao um teste herdaria as isencoes de producao.
function caminhosIsentos(projectRoot) {
  const isentos = new Set();
  const manifesto = path.join(projectRoot, "research", "migracao", "propriedade.md");
  if (!fs.existsSync(manifesto)) return isentos;
  try {
    for (const record of parseOwnershipFile(manifesto).records) {
      if (!record.destino || !FASES_ISENTAS.has(record.fase)) continue;
      isentos.add(record.destino.replace(/`/g, "").replace(/\\/g, "/").trim());
    }
  } catch { /* manifesto invalido e reportado por validateOwnership */ }
  return isentos;
}

function migradoVerbatim(file, isentos) {
  if (!isentos) return false;
  const normalizado = path.resolve(file).replace(/\\/g, "/");
  const marcador = "/research/linhagens/";
  if (!normalizado.includes(marcador)) return false;
  return isentos.has(normalizado.slice(normalizado.indexOf(marcador) + 1));
}

function validateMetadata(metadata, file, issues, isentos) {
  const label = path.relative(process.cwd(), file).replace(/\\/g, "/");
  for (const required of ["id", "tipo_documento", "estado_documental", "autoria", "criado_em", "atualizado_em"]) {
    if (!metadata[required]) issues.push(`${label}: campo obrigatorio ausente: ${required}`);
  }
  for (const dateField of ["criado_em", "atualizado_em"]) {
    if (metadata[dateField] !== undefined && !/^\d{4}-\d{2}-\d{2}([T ].+)?$/.test(String(metadata[dateField]))) {
      issues.push(`${label}: ${dateField} deve ser ISO-8601 '${metadata[dateField]}'`);
    }
  }
  if (metadata.tipo_documento && !DOCUMENT_TYPES.has(metadata.tipo_documento)) {
    issues.push(`${label}: tipo_documento desconhecido '${metadata.tipo_documento}'`);
  }
  if (metadata.tipo_enunciado && !STATEMENT_TYPES.has(metadata.tipo_enunciado)) {
    issues.push(`${label}: tipo_enunciado desconhecido '${metadata.tipo_enunciado}'`);
  }
  for (const [field, values] of Object.entries(ALLOWED)) {
    if (metadata[field] !== undefined && !values.has(String(metadata[field]))) {
      issues.push(`${label}: ${field} invalido '${metadata[field]}'`);
    }
  }
  const supportModes = Array.isArray(metadata.modo_sustentacao)
    ? metadata.modo_sustentacao
    : metadata.modo_sustentacao === undefined ? [] : [metadata.modo_sustentacao];
  for (const mode of supportModes) {
    if (!SUPPORT_MODES.has(String(mode))) issues.push(`${label}: modo_sustentacao invalido '${mode}'`);
  }
  if (metadata.relacoes !== undefined) {
    if (!metadata.relacoes || Array.isArray(metadata.relacoes) || typeof metadata.relacoes !== "object") {
      issues.push(`${label}: relacoes deve ser um mapa de relacao para alvos`);
    } else {
      for (const relation of Object.keys(metadata.relacoes)) {
        if (!RELATIONS.has(relation)) issues.push(`${label}: relacao desconhecida '${relation}'`);
      }
    }
  }
  const flattened = flattenValues(metadata);
  for (const forbidden of ["fato_cientifico", "descoberta"]) {
    if (flattened.some((entry) => entry.key === forbidden)) {
      issues.push(`${label}: '${forbidden}' e classificacao derivada e nao pode ser declarada`);
    }
  }
  const relationValues = flattened
    .filter((entry) => entry.key === "demonstra")
    .map((entry) => String(entry.value));
  if (
    relationValues.length &&
    (String(metadata.tipo_documento || "").startsWith("estudo.") || metadata.desenho_estudo === "benchmark")
  ) {
    issues.push(`${label}: estudo/benchmark nao pode usar a relacao 'demonstra'`);
  }
  if (
    metadata.tipo_enunciado === "hipotese_experimental" &&
    metadata.estado_epistemico === "confirmado_no_escopo" &&
    !new Set(["R3", "R4"]).has(metadata.rigor)
  ) {
    issues.push(`${label}: hipotese confirmada no escopo exige R3 ou R4`);
  }
  if (
    metadata.tipo_enunciado === "conjectura_matematica" &&
    metadata.estado_epistemico === "confirmado_no_escopo" &&
    metadata.estado_prova !== "verificada_independentemente"
  ) {
    issues.push(`${label}: conjectura nao vira confirmada sem prova independente`);
  }
  if (metadata.tipo_documento === "formal.prova" && !migradoVerbatim(file, isentos) && !new Set(["completa", "verificada_independentemente"]).has(metadata.estado_prova)) {
    issues.push(`${label}: formal.prova exige estado_prova completa ou verificada_independentemente`);
  }
  if (metadata.tipo_documento === "formal.prova" && /(?:^|[_-])beta(?:[_\.-]|$)/i.test(path.basename(file))) {
    issues.push(`${label}: 'prova beta' e proibida; use formal.rascunho_demonstracao`);
  }
  if (metadata.tipo_documento === "formal.rascunho_demonstracao" && new Set(["completa", "verificada_independentemente"]).has(metadata.estado_prova)) {
    issues.push(`${label}: demonstracao completa deve ser reclassificada como formal.prova`);
  }
  // Parecer de merito e o unico documento que pode BLOQUEAR promocao, entao seus campos
  // de controle sao obrigatorios: sem alvo nao ha o que bloquear, e sem estado/severidade
  // o bloqueio nao tem como ser levantado.
  if (metadata.tipo_documento === "avaliacao.revisao_critica" && !migradoVerbatim(file, isentos)) {
    for (const required of ["alvo_entidade", "severidade", "estado"]) {
      if (!metadata[required]) issues.push(`${label}: revisao_critica sem campo obrigatorio ${required}`);
    }
    if (metadata.severidade && !new Set(["bloqueante", "maior", "menor"]).has(String(metadata.severidade))) {
      issues.push(`${label}: severidade invalida '${metadata.severidade}'`);
    }
    if (metadata.estado && !new Set(["aberta", "resolvida", "retirada"]).has(String(metadata.estado))) {
      issues.push(`${label}: estado de parecer invalido '${metadata.estado}'`);
    }
  }
  // Lab e pesquisa EM ABERTO, e os dois campos abaixo sao o que impede que ele vire
  // deposito: sem objeto nao se sabe o que se investiga, e sem criterio de encerramento o
  // lab nunca fecha. Encerrar exige `desfecho`, porque "resolvida" e "abandonada" contam a
  // mesma coisa no indice e significam coisas opostas para quem for reabrir.
  if (metadata.tipo_documento === "investigacao.lab" && !migradoVerbatim(file, isentos)) {
    if (!new Set(["aberta", "em_curso", "suspensa", "encerrada"]).has(String(metadata.estado_lab))) {
      issues.push(`${label}: estado_lab invalido '${metadata.estado_lab}'`);
    }
    if (metadata.estado_lab === "encerrada" && !new Set(["resolvida", "refutada", "abandonada", "superada", "absorvida"]).has(String(metadata.desfecho))) {
      issues.push(`${label}: lab encerrado exige desfecho (resolvida|refutada|abandonada|superada|absorvida)`);
    }
  }
  // Execucao do motor de grafo de solucao. As duas guardas medem o que o motor NAO mede.
  //
  // `gatilho` fechado, e o vocabulario tem quatro valores porque o quinto candidato —
  // "nomear a fronteira" — nao existe: o proponente e deterministico e so oferece passo que
  // um metodo declarado sustenta, entao nunca gera obstaculo. Medido em 2026-08-26: duas
  // corridas terminaram em `frontier_exhausted` com ZERO obstaculos. Aceitar o gatilho aqui
  // seria deixar um documento prometer `blocking_frontier` que nunca vem.
  //
  // `par_de_controle` obrigatorio porque a MODELAGEM decide o veredito e o auditor
  // independente nao pega: trocar uma string da entrada virou `no_verified_path` em
  // `plan_found` com 4 passos citados, e o auditor aprovou as duas. A guarda e piso — obriga
  // a RESPONDER sobre o controle (`HX-NNNN` ou `pendente`), nao prova que ele exista.
  if (metadata.tipo_documento === "investigacao.execucao" && !migradoVerbatim(file, isentos)) {
    if (!new Set(["encerrar", "auditar_cadeia", "antes_de_gastar", "controle"]).has(String(metadata.gatilho))) {
      issues.push(`${label}: gatilho invalido '${metadata.gatilho}' (encerrar|auditar_cadeia|antes_de_gastar|controle)`);
    }
    // `par_de_controle:` sem valor NAO chega aqui como string vazia: `parseYamlSubset` abre um
    // container e devolve `{}`, cujo `String()` e 'object Object' e passaria por preenchido.
    // Exigir escalar nao-vazio e o que fecha a chave escrita e deixada em branco.
    const par = metadata.par_de_controle;
    if (par === undefined || par === null || typeof par === "object" || String(par).trim() === "") {
      issues.push(`${label}: execucao sem par_de_controle; uma redacao so nao separa o veredito da modelagem`);
    }
  }
  // Dossie canonico exige os eixos completos; copia em fase preparada/validada nao os tem
  // ainda (ver `migradoVerbatim`). Passam a ser exigidos quando um revisor classificar.
  if (metadata.tipo_documento === "evidencia.dossie" && !migradoVerbatim(file, isentos)) {
    for (const required of ["alvo", "tipo_enunciado", "estado_epistemico", "rigor", "originalidade", "modo_sustentacao"]) {
      if (metadata[required] === undefined || metadata[required] === "") {
        issues.push(`${label}: dossie sem campo obrigatorio ${required}`);
      }
    }
  }
}

// T-326 (OP-1074) — a ligacao entre a condicao 1 da barra (AGENTS.md 2.5, "prova formal completa") e o
// projeto Lean. O dossie declara `verificacao_formal: {teorema, modulo}`; esta conferencia le DOIS JSON
// (`lean/registro.json`, `lean/verificacao.json`) e o `.lean` em disco, e nada mais. NUNCA roda lake, lean
// nem processo filho: `lake build` leva minutos, exige Mathlib compilado, e o preflight nao pode depender
// de uma maquina que o tenha. Quem regenera o artefato e `npm run lean:verificar`.
//
// O QUE ELA PROVA: que o artefato gravado (verificacao.json) e coerente com a fonte em disco: o teorema esta
// registrado, consta como ok, sem sorryAx nem axioma fora da lista, e o .lean que o build viu tem o digesto
// de hoje. O QUE ELA NAO PROVA: que o .lean compile hoje (so o `lean:verificar` prova), que o enunciado Lean
// seja o claim (lean/README.md, secao 5: o critico le `enunciado_como_o_lean_o_imprime` contra o dossie), nem
// que verificacao.json tenha sido gerado por `lean:verificar`: um arquivo editado a mao com `ok: true` e o
// digesto recalculado passa (medido em T-326, resultado.md). Tambem nao cobre os modulos `Primos.*` que o
// .lean importe: o digesto e do arquivo do modulo.
//
// RELACAO COM `demonstracao_formal` (schema do dossie): o campo COMPLEMENTA e nao substitui. Dossie que
// lista `demonstracao_formal` em `modo_sustentacao` continua exigindo a relacao `demonstra` para uma
// `formal.prova` completa; `verificacao_formal` sozinho nao autoriza nenhum dos dois.
const AXIOMAS_LEAN_PERMITIDOS = new Set(["propext", "Classical.choice", "Quot.sound"]); // = AXIOMAS_PERMITIDOS de lean/scripts/lean.js (o teste confere)
const CAMPOS_VERIFICACAO_FORMAL = new Set(["teorema", "modulo"]);
const NOME_LEAN = /^[A-Za-z_][A-Za-z0-9_']*(?:\.[A-Za-z_][A-Za-z0-9_']*)*$/;

// Mesmo valor que `digestoLean` de lean/scripts/lean.js: sha256 hex do conteudo com CRLF -> LF (AGENTS.md 6).
function digestoLean(arquivo) {
  const bytes = fs.readFileSync(arquivo).toString("latin1").replace(/\r\n/g, "\n");
  return crypto.createHash("sha256").update(Buffer.from(bytes, "latin1")).digest("hex");
}

function lerJsonLean(projectRoot, nome) {
  const arquivo = path.join(projectRoot, "lean", nome);
  if (!fs.existsSync(arquivo)) return { erro: `lean/${nome} ausente` };
  try { return { dado: JSON.parse(fs.readFileSync(arquivo, "utf8")) }; } catch (error) { return { erro: `lean/${nome} ilegivel (${error.message})` }; }
}

// Devolve { ok, motivos } e nunca lanca: quem chama decide. `claimDoDossie` e o C-NNN do dossie (ou null).
function conferirVerificacaoFormal(verificacaoFormal, claimDoDossie, projectRoot) {
  const motivos = [];
  if (!verificacaoFormal || typeof verificacaoFormal !== "object" || Array.isArray(verificacaoFormal)) {
    return { ok: false, motivos: ["verificacao_formal deve ser um mapa com 'teorema' e 'modulo'"] };
  }
  for (const chave of Object.keys(verificacaoFormal)) {
    if (!CAMPOS_VERIFICACAO_FORMAL.has(chave)) motivos.push(`campo desconhecido '${chave}' (so teorema e modulo)`);
  }
  const { teorema, modulo } = verificacaoFormal;
  for (const [nome, valor] of [["teorema", teorema], ["modulo", modulo]]) {
    if (typeof valor !== "string" || !NOME_LEAN.test(valor)) motivos.push(`'${nome}' ausente ou nao e um nome Lean (${nome === "modulo" ? "ex.: Primos.Paley.C3" : "ex.: PrimosPaley.paley_c3"})`);
  }
  if (motivos.length) return { ok: false, motivos };

  const registro = lerJsonLean(projectRoot, "registro.json");
  if (registro.erro) return { ok: false, motivos: [`${registro.erro}; o teorema '${teorema}' nao pode ser conferido`] };
  const noRegistro = (Array.isArray(registro.dado.teoremas) ? registro.dado.teoremas : []).filter((t) => t && t.teorema === teorema && t.modulo === modulo);
  if (!noRegistro.length) return { ok: false, motivos: [`teorema '${teorema}' (modulo '${modulo}') ausente de lean/registro.json`] };
  for (const entrada of noRegistro) {
    if (claimDoDossie === null) motivos.push("nao foi possivel determinar o C-NNN do dossie (diretorio research/evidencias/brain/C-NNN/) para conferir o claim do registro");
    else if (entrada.claim !== claimDoDossie) motivos.push(`lean/registro.json liga '${teorema}' ao claim ${JSON.stringify(entrada.claim)}, nao a ${claimDoDossie}`);
  }

  const verificacao = lerJsonLean(projectRoot, "verificacao.json");
  if (verificacao.erro) return { ok: false, motivos: [...motivos, `${verificacao.erro}; rode npm run lean:verificar`] };
  const v = verificacao.dado;
  if (v.build_rc !== 0) motivos.push(`lean/verificacao.json tem build_rc ${JSON.stringify(v.build_rc)} (esperado 0)`);
  const entradas = (Array.isArray(v.teoremas) ? v.teoremas : []).filter((t) => t && t.teorema === teorema && t.modulo === modulo);
  if (!entradas.length) return { ok: false, motivos: [...motivos, `teorema '${teorema}' (modulo '${modulo}') ausente de lean/verificacao.json; rode npm run lean:verificar`] };

  const arquivo = path.join(projectRoot, "lean", ...modulo.split("."));
  const relativo = `lean/${modulo.split(".").join("/")}.lean`;
  for (const e of entradas) {
    if (e.ok !== true) motivos.push(`consta em lean/verificacao.json com ok:${JSON.stringify(e.ok)}${Array.isArray(e.motivos) && e.motivos.length ? ` (${e.motivos.join("; ")})` : ""}`);
    else if (!Array.isArray(e.motivos) || e.motivos.length) motivos.push(`consta com ok:true mas motivos nao vazios (${JSON.stringify(e.motivos)})`);
    if (!Array.isArray(e.axiomas)) motivos.push("lean/verificacao.json sem a lista de axiomas deste teorema");
    else {
      if (e.axiomas.includes("sorryAx")) motivos.push("a lista de axiomas inclui sorryAx: a prova usa sorry");
      for (const a of e.axiomas) if (a !== "sorryAx" && !AXIOMAS_LEAN_PERMITIDOS.has(a)) motivos.push(`axioma fora da lista permitida: ${a}`);
    }
    if (e.claim !== noRegistro[0].claim) motivos.push(`lean/verificacao.json desatualizado em relacao a lean/registro.json: claim ${JSON.stringify(e.claim)} contra ${JSON.stringify(noRegistro[0].claim)}; rode npm run lean:verificar`);
    if (typeof e.sha256_lean !== "string" || !/^[0-9a-f]{64}$/.test(e.sha256_lean)) {
      motivos.push("lean/verificacao.json sem sha256_lean deste teorema (formato anterior a T-326); rode npm run lean:verificar");
      continue;
    }
    if (e.arquivo_lean !== relativo) motivos.push(`lean/verificacao.json aponta o arquivo ${JSON.stringify(e.arquivo_lean)}, e o modulo '${modulo}' esta em ${relativo}`);
    const lean = `${arquivo}.lean`;
    if (!fs.existsSync(lean)) { motivos.push(`${relativo} nao existe em disco`); continue; }
    const atual = digestoLean(lean);
    if (atual !== e.sha256_lean) motivos.push(`o .lean mudou depois da verificacao: sha256 em disco ${atual} difere do gravado ${e.sha256_lean}; rode npm run lean:verificar`);
  }
  return { ok: motivos.length === 0, motivos };
}

// O C-NNN do dossie: o diretorio `research/evidencias/brain/C-NNN/` onde ele mora.
function claimDoDossie(file) {
  const m = /(?:^|\/)evidencias\/brain\/(C-\d+)\/[^/]+$/.exec(path.resolve(file).replace(/\\/g, "/"));
  return m ? m[1] : null;
}

function validateVerificacaoFormal(metadata, file, projectRoot, issues) {
  if (metadata.verificacao_formal === undefined) return;
  const label = path.relative(projectRoot, file).replace(/\\/g, "/");
  if (metadata.tipo_documento !== "evidencia.dossie") {
    issues.push(`${label}: verificacao_formal so vale em evidencia.dossie (tipo_documento '${metadata.tipo_documento}')`);
    return;
  }
  for (const motivo of conferirVerificacaoFormal(metadata.verificacao_formal, claimDoDossie(file), projectRoot).motivos) {
    issues.push(`${label}: verificacao_formal: ${motivo}`);
  }
}

const HISTORY_SUFFIX = ".log.md";
const HISTORY_CHANGE_TYPES = new Set([
  "criacao", "correcao", "extensao", "reclassificacao", "retratacao", "consolidacao", "migracao", "remocao",
]);
const OPPORTUNITY_TYPES = new Set(["pesquisa", "defeito", "registro"]);
// `sem_desfecho` (DEC-006, instalado por T-170): a tarefa derivada terminou e nada resolveu a
// oportunidade. Fica na ordem entre `em_tarefa`, de onde vem, e as duas que fecham o item.
const OPPORTUNITY_STATES = new Set(["aberta", "aceita", "em_tarefa", "sem_desfecho", "recusada", "encerrada"]);

function shortDigest(filePath) {
  return crypto.createHash("sha256").update(fs.readFileSync(filePath)).digest("hex").slice(0, 12);
}

// Antes lia a tabela com um `split("|")` proprio, sem respeitar o escape `\|` que
// `historico.js` grava para barra vertical dentro de celula (o mesmo defeito que OP-078
// corrigiu em `historico.js:readEntries`, mas so la — este arquivo tinha copia propria e
// desatualizada do parser, e voltou a acusar "mudou fora do protocolo" em qualquer entrada
// cujo motivo ou origem contivesse `|`, mesmo escapado corretamente). Reusar `readEntries`
// elimina a segunda copia em vez de corrigi-la de novo no mesmo lugar.
function parseHistoryEntries(file) {
  return readHistoryEntries(file).map((cells) => ({
    numero: Number(cells[0]), data: cells[1], papel: cells[2], origem: cells[3],
    tipo_mudanca: cells[4], motivo: cells[5], digest: cells[6],
  }));
}

function sectionBody(body, title) {
  const pattern = new RegExp(`^##\\s+${title}\\s*$([\\s\\S]*?)(?=^##\\s|$(?![\\s\\S]))`, "m");
  const match = body.match(pattern);
  return match ? match[1].trim() : null;
}

// Data do conserto de Z-065 mais um dia: 9 encerramentos legitimos foram gravados em 2026-09-07
// antes de `--artefato` existir, e a guarda abaixo nao pode reprovar quem nao tinha como saber.
const ENCERRADA_ARTEFATO_DESDE = "2026-09-08";

function validateOpportunity(metadata, body, file, projectRoot, issues) {
  const label = path.relative(projectRoot, file).replace(/\\/g, "/");
  const named = path.basename(file, ".md").match(/^(OP-\d+)-.+$/);
  if (!named) {
    issues.push(`${label}: oportunidade deve se chamar OP-NNN-<slug>.md`);
  } else if (String(metadata.id) !== named[1]) {
    issues.push(`${label}: id '${metadata.id}' nao casa com o nome do arquivo '${named[1]}'`);
  }
  if (!OPPORTUNITY_TYPES.has(String(metadata.tipo))) {
    issues.push(`${label}: tipo de oportunidade invalido '${metadata.tipo}'`);
  }
  if (!OPPORTUNITY_STATES.has(String(metadata.estado))) {
    issues.push(`${label}: estado de oportunidade invalido '${metadata.estado}'`);
  }
  if (!metadata.origem) issues.push(`${label}: oportunidade sem 'origem'`);
  if (metadata.destino !== undefined && !new Set(["tarefa", "lab"]).has(String(metadata.destino))) {
    issues.push(`${label}: destino invalido '${metadata.destino}' (tarefa|lab)`);
  }
  if (metadata.estado === "recusada" && (sectionBody(body, "Decis[aã]o") || "").length < 20) {
    issues.push(`${label}: estado 'recusada' exige motivo escrito em '## Decisao'`);
  }
  // Simetrico ao par que ja existia: `recusada` aponta o motivo, `encerrada` aponta o artefato
  // que a resolveu (schema linha 47), e `sem_desfecho` aponta a TAREFA que terminou sem
  // resolver. Sem essa exigencia o rotulo seria uma afirmacao sem referente — que e o mesmo
  // defeito de `em_tarefa` sem tarefa, medido em 25 documentos por T-167.
  //
  // A EXIGENCIA E O RASTRO DO ATO, e nao "um T-NNN em qualquer lugar". A primeira versao desta
  // guarda (T-170, rodada 1) testava `/\bT-\d{2,}\b/` contra o corpo inteiro ou o historico
  // inteiro, e `RC-T-170` achado 3 acusou que isso quase nao cobra nada. Medido por
  // `node research/tarefas/T-170/outbox/codigo/medir-guarda-sem-desfecho.js` em
  // 2026-09-07T19:04:32-03:00:
  //   {"total":663,"passariam_guarda_antiga":636,"pct_antiga":"95.9","passariam_guarda_nova":0}
  // — quase todo o acervo passava por acidente, porque quase toda oportunidade cita alguma tarefa
  // em algum lugar. Guarda que o acervo satisfaz sem saber nao impede afirmacao sem referente,
  // que era o unico servico dela.
  //
  // O que a guarda cobra agora e a linha que `oportunidades.js sem-desfecho` escreve no mesmo
  // ato em que grava o estado: `origem` do ato e `motivo` nomeando a tarefa. Isso e coerente com
  // a norma (a entrada e ATO COM RASTRO, nunca edicao a mao) e nao pune ninguem que use o
  // comando. O `passariam_guarda_nova` da saida acima e lido pelo MESMO parser de tabela que esta
  // guarda usa, e nenhum documento esta no estado hoje: a guarda nao reprova acervo nenhum — so
  // reprova o documento posto em `sem_desfecho` a mao, que e o ato que a norma proibe.
  if (metadata.estado === "sem_desfecho") {
    const historia = `${file.slice(0, -3)}${HISTORY_SUFFIX}`;
    const entradas = fs.existsSync(historia) ? parseHistoryEntries(historia) : [];
    const rastro = entradas.some((e) => /sem-desfecho/.test(String(e.origem || "")) && /\bT-\d{2,}\b/.test(String(e.motivo || "")));
    if (!rastro) {
      issues.push(`${label}: estado 'sem_desfecho' exige o rastro do ato que o escreveu — entrada no '${HISTORY_SUFFIX}' companheiro com origem 'oportunidades.js sem-desfecho' e a tarefa (T-NNN) que terminou sem resolver no motivo`);
    }
  }
  // Z-065. A METADE QUE FALTAVA do comentario acima: `recusada` virou codigo em `:297` e
  // `sem_desfecho` logo acima, mas para `encerrada` nao havia verificacao nenhuma, e do outro
  // lado `oportunidades.js encerrar` nao pedia artefato. Medido em 2026-09-07 varrendo o front
  // matter de `research/oportunidades/`: 398 documentos em `encerrada`, 180 com entrada de
  // historico do ato, 218 sem nenhuma.
  //
  // POR QUE ESTA GUARDA E DATADA, e a de `sem_desfecho` nao e. Aquela pode cobrar sem data
  // porque nenhum documento estava no estado: ela reprova acervo zero por construcao. Esta, no
  // molde exato, reprovaria os 218 — o oposto do servico, e o mesmo acidente que ja obrigou a
  // refazer a versao anterior daquela guarda. Entao ela cobra o rastro SO do ato de encerramento
  // posterior ao corte, que e mudanca de codigo e nao de norma: a retroatividade dos 218 e
  // decisao de escopo que ninguem tomou, e fabrica-la aqui seria decidir por baixo.
  //
  // O corte e `2026-09-08`, um dia depois do conserto, porque 9 encerramentos legitimos foram
  // gravados em 2026-09-07 antes dele. Conferido depois de escrita: a guarda acusa 0 dos 398.
  //
  // BURACO DECLARADO: documento posto em `encerrada` A MAO depois do corte nao tem ato nenhum,
  // logo nao e alcancado — indistinguivel dos 218 pelo unico sinal disponivel. Fecha-lo exige
  // decidir o retroativo, que e o que esta guarda evita decidir.
  if (metadata.estado === "encerrada") {
    const historia = `${file.slice(0, -3)}${HISTORY_SUFFIX}`;
    const entradas = fs.existsSync(historia) ? parseHistoryEntries(historia) : [];
    const atos = entradas.filter((e) => /oportunidades\.js encerrar/.test(String(e.origem || "")));
    const posteriores = atos.filter((e) => String(e.data || "") >= ENCERRADA_ARTEFATO_DESDE);
    if (posteriores.length && !posteriores.some((e) => /\bartefato:\s*\S/.test(String(e.motivo || "")))) {
      issues.push(`${label}: estado 'encerrada' exige o artefato que a resolveu (oportunidade.schema.md:47) — o ato de encerramento em ${posteriores[posteriores.length - 1].data} nao o nomeia. Use 'oportunidades.js encerrar --artefato <o que resolveu>', que grava 'artefato: ...' no motivo da entrada do '${HISTORY_SUFFIX}' companheiro`);
    }
  }
  if (metadata.tipo === "pesquisa" && sectionBody(body, "Crit[eé]rio de morte") === null) {
    issues.push(`${label}: tipo 'pesquisa' exige a secao '## Criterio de morte'`);
  }
}

// Isento quem ja tem historia por construcao: evento e imutavel, e `tarefa.md` e
// `manifesto-montagem.md` sao projecao do fluxo de eventos, gerados pelas ferramentas.
// Exigir `.log.md` deles seria a escrituracao dupla que a arquitetura proibe.
function exemptFromHistory(file) {
  const normalized = file.replace(/\\/g, "/");
  return /\/eventos\//.test(normalized) || ["tarefa.md", "manifesto-montagem.md"].includes(path.basename(normalized));
}

// Um escritor publica `X.md` e `X.log.md` em duas operacoes sincronas, mas nenhum sistema de
// arquivos oferece rename atomico de DOIS nomes. Um preflight concorrente pode listar entre
// as duas escritas (OP-353). A espera e curta, limitada e exclusiva para essa ausencia
// transitoria; qualquer companheiro que nao apareca em 100 ms continua sendo erro real.
function historyExistsAfterBriefRetry(target, attempts = 5, intervalMs = 20) {
  const history = `${target.slice(0, -3)}${HISTORY_SUFFIX}`;
  for (let attempt = 0; attempt <= attempts; attempt += 1) {
    if (fs.existsSync(history)) return true;
    if (attempt < attempts) Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, intervalMs);
  }
  return false;
}

function validateHistories(files, projectRoot, issues, warnings) {
  const documented = new Set();
  const label = (file) => path.relative(projectRoot, file).replace(/\\/g, "/");

  for (const file of files.filter((candidate) => candidate.endsWith(HISTORY_SUFFIX))) {
    const target = `${file.slice(0, -HISTORY_SUFFIX.length)}.md`;
    if (!fs.existsSync(target)) {
      issues.push(`${label(file)}: historico orfao, alvo inexistente`);
      continue;
    }
    documented.add(path.resolve(target));
    let parsed;
    try { parsed = parseMarkdownFile(file); } catch { continue; }
    const metadata = parsed.metadata || {};
    if (!metadata.alvo) {
      issues.push(`${label(file)}: campo obrigatorio ausente: alvo`);
    } else if (path.resolve(projectRoot, String(metadata.alvo)) !== path.resolve(target)) {
      issues.push(`${label(file)}: 'alvo' declarado nao casa com o arquivo documentado`);
    }
    const rows = parseHistoryEntries(file);
    if (!rows.length) {
      issues.push(`${label(file)}: historico sem entradas`);
      continue;
    }
    rows.forEach((row, index) => {
      if (row.numero !== index + 1) {
        issues.push(`${label(file)}: numeracao fora de sequencia na entrada ${row.numero} (esperado ${index + 1})`);
      }
      if (!HISTORY_CHANGE_TYPES.has(row.tipo_mudanca)) {
        issues.push(`${label(file)}: tipo_mudanca invalido '${row.tipo_mudanca}' na entrada ${row.numero}`);
      }
      if (row.motivo.length < 20) {
        issues.push(`${label(file)}: motivo insuficiente na entrada ${row.numero} — descreva a causa, nao o ato`);
      }
    });
    if (rows[0].tipo_mudanca !== "criacao") {
      issues.push(`${label(file)}: a primeira entrada deve ser 'criacao'`);
    }
    const last = rows.at(-1);
    if (/^[0-9a-f]{12}$/.test(last.digest) && shortDigest(target) !== last.digest) {
      warnings.push(`${label(target)}: mudou fora do protocolo — digest nao bate com a ultima entrada do historico`);
    }
  }

  for (const file of files.filter((candidate) => !candidate.endsWith(HISTORY_SUFFIX))) {
    if (exemptFromHistory(file)) continue;
    if (!documented.has(path.resolve(file)) && !historyExistsAfterBriefRetry(file)) {
      issues.push(`${label(file)}: sem historico companheiro '${path.basename(file, ".md")}${HISTORY_SUFFIX}'`);
    }
  }
}

const CODE_EXTENSIONS = new Set([".js", ".py", ".c", ".cpp", ".cu", ".wgsl"]);

function listCodeFiles(root, excluded = new Set()) {
  const result = [];
  if (!fs.existsSync(root)) return result;
  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    if (excluded.has(entry.name) || entry.name.startsWith(".")) continue;
    const target = path.join(root, entry.name);
    if (entry.isDirectory()) result.push(...listCodeFiles(target, excluded));
    else if (entry.isFile() && CODE_EXTENSIONS.has(path.extname(entry.name))) result.push(target);
  }
  return result;
}

// research/schemas/cabecalho.schema.md: o vocabulario e um so; muda o portador.
// Extraida de validateCodeHeaders em T-231 (RC-T-231 achado 3) para que `fontes-tNNN/` confira
// o bloco research-meta com os MESMOS campos que `research/` confere, e nao so a linha-marcador.
// Comportamento em research/ inalterado. Devolve false quando o bloco nao existe.
function checkCodeHeader(file, label, issues, { exigirBloco = true } = {}) {
  const head = fs.readFileSync(file, "utf8").split(/\r?\n/).slice(0, 12);
  const start = head.findIndex((line) => /^\s*(?:\/\/|#)\s*research-meta\s*$/.test(line));
  if (start === -1) {
    if (exigirBloco) issues.push(`${label}: sem bloco de cabecalho 'research-meta'`);
    return false;
  }
  const declared = new Map();
  for (const line of head.slice(start + 1)) {
    const match = line.match(/^\s*(?:\/\/|#)\s*([a-z_]+):\s*(.+?)\s*$/);
    if (!match) break;
    declared.set(match[1], match[2]);
  }
  for (const required of ["id", "tipo_documento", "estado_documental", "autoria", "criado_em", "atualizado_em"]) {
    if (!declared.has(required)) issues.push(`${label}: cabecalho sem campo obrigatorio '${required}'`);
  }
  const type = declared.get("tipo_documento");
  if (type && !DOCUMENT_TYPES.has(type)) issues.push(`${label}: tipo_documento desconhecido '${type}'`);
  const state = declared.get("estado_documental");
  if (state && !ALLOWED.estado_documental.has(state)) issues.push(`${label}: estado_documental invalido '${state}'`);
  return true;
}

function validateCodeHeaders(projectRoot, issues) {
  const root = path.join(projectRoot, "research");
  // "harness" entra pelo mesmo motivo de "bundle": e copia congelada de fonte externa.
  // Acrescentar cabecalho research-meta ali mudaria os bytes, e os bytes de
  // solution_graph.py/independent_audit.py/atom_flow.py SAO o engine_sha256 -- mudar um
  // deles suspende todo veredito ja registrado em research/execucoes/.
  const excluded = new Set(["projecoes", "bundle", "lease", "outbox", "node_modules", "harness"]);
  for (const file of listCodeFiles(root, excluded)) {
    const label = path.relative(projectRoot, file).replace(/\\/g, "/");
    checkCodeHeader(file, label, issues);
  }
}

// T-231 (OP-881) — raizes de fonte externa na raiz do projeto. `fontes-t225/` nasceu na etapa 0
// de T-225 pela porta "nascido no repositorio" de `montar-contexto.js`, com 50 arquivos sem
// cabecalho nem historico, e este portao dizia PASSOU sobre ela porque so varria `research/`.
// A copia NAO e movida: o caminho `fontes-t225/` e lido na arvore viva por
// `T-228/outbox/codigo/conferir-oam.js` (l.25, sem argumento), pelos `verifica-*.js` de T-225,
// T-227 e T-228 quando recebem a raiz viva em `argv[2]` (por padrao leem o bundle), e pelos
// comandos de `T-225/outbox/como-regenerar.md`; e `integral/`, que RC-T-225 cita por numero
// de linha, nao esta em bundle nenhum (medido em T-231, resultado.md 3). Os bytes sao evidencia
// (sha256 em `SHA256SUMS-repo.txt` e nos bundles de T-225..T-230). Por isso o
// cabecalho mora em sidecar `<arquivo>.meta.md` para QUALQUER classe — inclusive `.md` e `.js`,
// cujo portador preferido mudaria os bytes —, e o sidecar declara `alvo_sha256`: a copia que
// mudar de byte reprova aqui, que e o que a torna citavel por digest.
//
// Vale para todo diretorio de primeiro nivel com nome `fontes-tNNN`, e nao so para `fontes-t225`:
// a porta continua aberta, e o proximo `fontes-tNNN/` sem cabecalho reprova em vez de passar
// calado (OP-881, terceiro item de "Por que vale").
const RAIZ_FONTE_EXTERNA = /^fontes-t\d+$/;
const SIDECAR_SUFFIX = ".meta.md";

function listAllFiles(root) {
  const result = [];
  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    const target = path.join(root, entry.name);
    if (entry.isDirectory()) result.push(...listAllFiles(target));
    else if (entry.isFile()) result.push(target);
  }
  return result;
}

function externalSourceRoots(projectRoot) {
  if (!fs.existsSync(projectRoot)) return [];
  return fs.readdirSync(projectRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && RAIZ_FONTE_EXTERNA.test(entry.name))
    .map((entry) => path.join(projectRoot, entry.name));
}

function validateExternalSourceRoots(projectRoot, issues, warnings, ids, isentos) {
  const label = (file) => path.relative(projectRoot, file).replace(/\\/g, "/");
  const markdown = [];
  for (const root of externalSourceRoots(projectRoot)) {
    for (const file of listAllFiles(root)) {
      const name = path.basename(file);
      const sidecar = `${file}${SIDECAR_SUFFIX}`;
      if (name.endsWith(".md")) markdown.push(file);
      let metadata = null;
      if (name.endsWith(".md")) {
        try { metadata = parseMarkdownFile(file).metadata; } catch (error) { issues.push(error.message); continue; }
      }
      if (metadata) {
        validateMetadata(metadata, file, issues, isentos);
        if (metadata.id) {
          if (ids.has(metadata.id)) issues.push(`${label(file)}: id duplicado com ${ids.get(metadata.id)}`);
          else ids.set(metadata.id, label(file));
        }
        if (name.endsWith(SIDECAR_SUFFIX)) {
          const target = file.slice(0, -SIDECAR_SUFFIX.length);
          if (!fs.existsSync(target)) {
            issues.push(`${label(file)}: sidecar orfao, alvo inexistente`);
          } else if (!metadata.alvo || path.resolve(projectRoot, String(metadata.alvo)) !== path.resolve(target)) {
            issues.push(`${label(file)}: 'alvo' do sidecar ausente ou nao casa com '${label(target)}'`);
          } else if (!/^[0-9a-f]{64}$/.test(String(metadata.alvo_sha256 || ""))) {
            issues.push(`${label(file)}: sidecar de fonte externa sem 'alvo_sha256' (64 hex)`);
          } else {
            const atual = crypto.createHash("sha256").update(fs.readFileSync(target)).digest("hex");
            if (atual !== String(metadata.alvo_sha256)) {
              issues.push(`${label(target)}: copia de fonte externa mudou de bytes — sha256 ${atual} difere do 'alvo_sha256' do sidecar`);
            }
          }
        }
        continue;
      }
      if (fs.existsSync(sidecar)) continue;
      // Codigo com bloco research-meta: mesmos campos que em research/ (checkCodeHeader), nao so
      // a linha-marcador (RC-T-231 achado 3).
      if (CODE_EXTENSIONS.has(path.extname(name)) && checkCodeHeader(file, label(file), issues, { exigirBloco: false })) continue;
      issues.push(`${label(file)}: sem cabecalho — nem front matter, nem bloco 'research-meta', nem sidecar '${name}${SIDECAR_SUFFIX}' (AGENTS.md 2.6)`);
    }
  }
  validateHistories(markdown, projectRoot, issues, warnings);
  return markdown.length;
}

function normalizeWikiTarget(file, rawTarget, projectRoot) {
  const target = rawTarget.trim().replace(/\\/g, "/");
  if (!target) return file;
  // `obsidian` continua na lista de proposito: o rename de 2026-08-18 (commit 425706c) moveu a
  // fonte legada para `legacy/`, mas os bundles congelados em research/tarefas/*/bundle/arquivos/
  // guardam copias sob o caminho antigo, e registro historico datado nao se reescreve
  // (AGENTS.md 2.4). Sem `legacy` aqui, 70 wikilinks ja corrigidos continuavam sem resolver.
  // OP-170.
  //
  // `fontes-legadas/` entrou em 2026-08-26: e a copia byte a byte das 547 origens DECLARADAS no
  // manifesto de propriedade, feita para que `legacy/` possa ser apagada sem que a regra de
  // `propriedade.js` (a origem tem de existir e bater o hash) perca o objeto que confere. Sem
  // ela nesta lista, wikilink para a nova raiz resolvia relativo ao arquivo que o cita e nunca
  // fechava — o caveat que `AGENTS.md` declarava como limitacao conhecida.
  //
  // Os quatro prefixos sao raizes de projeto; qualquer outro resolve relativo ao arquivo.
  const base = /^(?:research|obsidian|legacy|fontes-legadas)\//.test(target) ? projectRoot : path.dirname(file);
  let resolved = path.resolve(base, target);
  if (!path.extname(resolved)) resolved += ".md";
  const relative = path.relative(projectRoot, resolved);
  if (relative.startsWith("..") || path.isAbsolute(relative)) return null;
  return resolved;
}


function validateLinksAndBlocks(files, projectRoot, issues, isentos) {
  const blockOwners = new Map();
  const parsedFiles = new Map();
  for (const file of files.filter((f) => !migradoVerbatim(f, isentos))) {
    let parsed;
    try { parsed = parseMarkdownFile(file); } catch { continue; }
    parsedFiles.set(path.resolve(file), parsed);
    for (const match of parsed.body.matchAll(/^\^([A-Za-z0-9][A-Za-z0-9-]*)\s*$/gm)) {
      const id = match[1];
      if (blockOwners.has(id)) issues.push(`${path.relative(projectRoot, file)}: block ID ^${id} duplicado com ${path.relative(projectRoot, blockOwners.get(id))}`);
      else blockOwners.set(id, file);
    }
  }
  for (const [file, parsed] of parsedFiles) {
    const label = path.relative(projectRoot, file).replace(/\\/g, "/");
    // OP-755 (T-192): arquivo append-only nao tem canal de correcao. Evento de tarefa
    // (research/tarefas/*/eventos/**) e historico `.log.md` nao se reescrevem, entao um wikilink
    // quebrado gravado ali deixava o preflight vermelho para sempre — medido em 2026-09-23:
    // 5 erros, todos o texto literal de exemplo da sintaxe, sem crase, em T-179/eventos/000004,
    // OP-755.log.md (2), Z-076.log.md e Z-077.log.md. So a RESOLUCAO de wikilink e pulada; a
    // varredura de block ID duplicado acima continua valendo para eles. Custo declarado: o unico
    // wikilink real medido em `.log.md` (OP-001-120-causas-raiz.log.md) deixa de ser conferido.
    if (label.endsWith(".log.md") || /^research\/tarefas\/[^/]+\/eventos\//.test(label)) continue;
    const bodyWithCodeMasked = maskMarkdownCode(parsed.body);
    for (const match of bodyWithCodeMasked.matchAll(/\[\[([^\]|#]+)?(?:#(\^[^\]|]+|[^\]|]+))?(?:\|[^\]]+)?\]\]/g)) {
      const [, rawTarget = "", anchor = ""] = match;
      const target = normalizeWikiTarget(file, rawTarget, projectRoot);
      if (!target || !fs.existsSync(target) || !fs.statSync(target).isFile()) {
        issues.push(`${label}: Wikilink nao resolvido '${match[0]}'`);
        continue;
      }
      if (anchor.startsWith("^")) {
        const targetParsed = parsedFiles.get(path.resolve(target)) || (() => { try { return parseMarkdownFile(target); } catch { return null; } })();
        if (!targetParsed || !new RegExp(`^\\^${anchor.slice(1).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*$`, "m").test(targetParsed.body)) {
          issues.push(`${label}: block ID nao resolvido em '${match[0]}'`);
        }
      }
    }
  }
}

// Wikilink dentro de codigo e exemplo literal, nao uma referencia declarada pelo documento.
// Mascara sem remover quebras de linha para que futuras mensagens possam conservar posicao.
function maskMarkdownCode(body) {
  const lines = body.split(/(?<=\n)/);
  let fence = null;
  const masked = lines.map((line) => {
    const marker = line.match(/^ {0,3}(`{3,}|~{3,})/);
    if (fence) {
      const closes = marker && marker[1][0] === fence.char && marker[1].length >= fence.length;
      if (closes) fence = null;
      return line.replace(/[^\r\n]/g, " ");
    }
    if (marker) {
      fence = { char: marker[1][0], length: marker[1].length };
      return line.replace(/[^\r\n]/g, " ");
    }
    if (/^(?: {4}|\t)/.test(line)) return line.replace(/[^\r\n]/g, " ");
    return line.replace(/(`+)([\s\S]*?)\1/g, (literal) => literal.replace(/[^\r\n]/g, " "));
  });
  return masked.join("");
}

function validateAssertionBlocks(body, file, issues) {
  const label = path.relative(process.cwd(), file).replace(/\\/g, "/");
  const regex = />\s*\[!afirmacao\]\s+(A-[A-Z0-9-]+)/g;
  for (const match of body.matchAll(regex)) {
    const id = match[1];
    const excerpt = body.slice(match.index, match.index + 1400);
    if (!new RegExp(`\\^${id}(?![A-Z0-9-])`).test(excerpt)) {
      issues.push(`${label}: afirmacao ${id} sem block ID correspondente`);
    }
    if (!/\[\[research\/evidencias\/[\s\S]+?\/evidencia\.md(?:#[^\]]+)?\]\]/.test(excerpt)) {
      issues.push(`${label}: afirmacao ${id} sem dossie canonico em research/evidencias`);
    }
  }
}

// A porta. `C-043` acumulou uma auditoria que o contradizia enquanto seguia marcado como
// confirmado — porque nada ligava o parecer ao estado do claim. Aqui a ligacao e mecanica:
// enquanto houver parecer aberto e bloqueante contra a entidade, ela nao passa de
// `validada`. Levantar o bloqueio exige fechar o parecer, nao contorna-lo.
function validateCriticalReviews(projectRoot, issues) {
  const manifesto = path.join(projectRoot, "research", "migracao", "propriedade.md");
  if (!fs.existsSync(manifesto)) return;
  let registros;
  try { registros = parseOwnershipFile(manifesto).records; } catch { return; }
  const abertos = bloqueios(projectRoot);
  if (!abertos.size) return;
  for (const record of registros) {
    if (record.fase !== "migrada") continue;
    const pareceres = bloqueiosDoAlvo(abertos, record.entidade);
    if (!pareceres.length) continue;
    issues.push(`research/migracao/propriedade.md:${record.line}: ${record.entidade} em fase ${record.fase} com parecer bloqueante aberto: ${pareceres.map((p) => p.arquivo).join(", ")}`);
  }
}


// Comparador norma <-> codigo. Compara ENUMERACOES, nunca listas de campo obrigatorio, e a
// restricao e o que torna isto util em vez de ruidoso: campo obrigatorio tem excecao legada
// documentada — 20 das 34 tarefas nasceram antes de `classe`, `prioridade` e
// `criterio_de_morte` existirem, e preenche-los dispara BUNDLE_NOT_READY. Um comparador de
// campos produziria ~60 achados que ninguem pode consertar, e preflight com achado inconsertavel
// vira preflight que ninguem le.
//
// Enumeracao e outra coisa: tem fonte unica no codigo, e divergir dela e defeito da norma. A
// propria `taxonomia/estados.md` ja declara isso — "a lista autoritativa e STATES/NEXT em
// tarefas.js; divergir dela e defeito desta secao".
//
// Nasceu da medicao de 7 divergencias norma<->codigo numa sessao so, todas achadas por leitura
// humana porque nada as comparava.
function enumeracaoDe(texto, marcador) {
  const linha = texto.split(/\r?\n/).find((l) => l.includes(marcador));
  if (!linha) return null;
  const m = linha.match(/<([^>]+)>/);
  return m ? m[1].split("|").map((v) => v.trim()).filter(Boolean) : null;
}

// `classe_defeito` e validada quando PRESENTE, nunca exigida de documento ja escrito. Exigir
// retroativamente daria 18 erros de preflight sobre documentos que ninguem tem autoridade para
// reclassificar — e preflight vermelho por defeito inconsertavel e preflight que ninguem le.
function validateDefectClass(projectRoot, issues) {
  const dir = path.join(projectRoot, "research", "oportunidades");
  if (!fs.existsSync(dir)) return;
  const { CLASSES_DEFEITO } = require("./oportunidades.js");
  for (const nome of fs.readdirSync(dir)) {
    if (!nome.endsWith(".md") || nome.endsWith(".log.md")) continue;
    let meta;
    try { meta = parseMarkdownFile(path.join(dir, nome)).metadata || {}; } catch { continue; }
    const classe = meta.classe_defeito;
    if (classe && !CLASSES_DEFEITO.has(String(classe))) {
      issues.push(`research/oportunidades/${nome}: classe_defeito invalida '${classe}'`);
    }
  }
}

function validateOpportunityReservations(projectRoot, issues) {
  const dir = path.join(projectRoot, "research", "oportunidades");
  if (!fs.existsSync(dir)) return;
  const ledger = path.join(dir, "RESERVAS.jsonl");
  const reservados = new Set();
  if (fs.existsSync(ledger)) {
    const linhas = fs.readFileSync(ledger, "utf8").split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < linhas.length; i += 1) {
      try {
        const entrada = JSON.parse(linhas[i]);
        if (entrada.id) reservados.add(String(entrada.id));
      } catch {
        issues.push(`research/oportunidades/RESERVAS.jsonl:${i + 1}: reserva JSON invalida`);
      }
    }
  }
  for (const nome of fs.readdirSync(dir)) {
    if (!nome.endsWith(".md") || nome.endsWith(".log.md")) continue;
    let meta;
    try { meta = parseMarkdownFile(path.join(dir, nome)).metadata || {}; } catch { continue; }
    if (meta.tipo_documento !== "investigacao.oportunidade") continue;
    const id = String(meta.id || "");
    if (/^OP-\d+$/.test(id) && !reservados.has(id)) {
      issues.push(`research/oportunidades/${nome}: ${id} ausente de RESERVAS.jsonl; oportunidade escrita fora da reserva canonica`);
    }
  }
}

function validateNormVsCode(projectRoot, issues) {
  const ler = (rel) => {
    const p = path.join(projectRoot, rel);
    return fs.existsSync(p) ? fs.readFileSync(p, "utf8") : null;
  };

  // Par 1 — estados.md contra STATES uniao TERMINAL. Comparar so contra STATES daria 3 falsos
  // positivos permanentes (os terminais), que foi o erro da primeira especificacao deste par.
  const estados = ler("research/taxonomia/estados.md");
  const tarefasJs = ler("research/ferramentas/tarefas.js");
  if (estados && tarefasJs) {
    const naNorma = new Set((estados.match(/^`criada[\s\S]*?`/m) || [""])[0]
      .replace(/`/g, "").split("|").map((v) => v.trim()).filter(Boolean));
    const emStates = new Set([
      ...(tarefasJs.match(/const STATES = \[([\s\S]*?)\]/) || ["", ""])[1].match(/"([a-z_]+)"/g) || [],
      ...(tarefasJs.match(/const TERMINAL = new Set\(\[([\s\S]*?)\]\)/) || ["", ""])[1].match(/"([a-z_]+)"/g) || [],
    ].map((v) => v.replace(/"/g, "")));
    if (naNorma.size && emStates.size) {
      const soNorma = [...naNorma].filter((v) => !emStates.has(v));
      const soCodigo = [...emStates].filter((v) => !naNorma.has(v));
      if (soNorma.length) issues.push(`research/taxonomia/estados.md: estado listado na norma e ausente de STATES/TERMINAL: ${soNorma.join(", ")}`);
      if (soCodigo.length) issues.push(`research/taxonomia/estados.md: estado vivo em tarefas.js e ausente da norma: ${soCodigo.join(", ")}`);
    }
  }

  // Papeis: a listagem de arquivos e a fonte. A tabela de FLUXO.md secao 1 e o schema sao projecoes dela.
  const dirPapeis = path.join(projectRoot, "research", "governanca", "papeis");
  const listarPapeis = (dir) => (fs.existsSync(dir)
    ? new Set(fs.readdirSync(dir).filter((f) => f.endsWith(".md") && !f.endsWith(".log.md")).map((f) => f.slice(0, -3)))
    : new Set());
  const papeisReais = listarPapeis(dirPapeis);
  // `papeis/aposentados/` e o cemiterio, e existe por causa de `montador-contexto`: o papel
  // foi absorvido pela etapa 0 de `agente-cientifico` em 2026-08-25, mas 30 tarefas
  // TERMINAIS ja tinham gravado `papel: montador-contexto` na propria `tarefa.md`. Reescrever
  // esses arquivos falsificaria registro datado (`AGENTS.md` §2.4); apagar o papel faria o
  // Par 5 gritar 30 vezes por historia que esta certa. Papel aposentado nao entra nos pares
  // 2 e 3 -- nao pode ser declarado em PAPEIS.md nem no enum do schema, e nenhuma tarefa
  // NOVA pode nascer com ele --, mas continua reconhecido pelo Par 5.
  // DEC-013 (2026-11-28): o arquivo do papel aposentado saiu (texto no commit 348f3182), e a
  // lista passa a vir tambem de `papeis.js`, que ja era quem traduz o nome antigo.
  const papeisAposentados = new Set([
    ...listarPapeis(path.join(dirPapeis, "aposentados")),
    ...Object.keys(require("./papeis").APOSENTADOS),
  ]);

  // Par 2 — a tabela de papeis de `FLUXO.md` secao 1 contra os arquivos de papel. Ate DEC-013
  // a tabela era `PAPEIS.md`. A linha da tabela abre com o papel entre crases e, na coluna
  // seguinte, o wikilink para `research/governanca/papeis/` — e isso que a separa das outras
  // tabelas do arquivo.
  const fluxoMd = ler("research/governanca/FLUXO.md");
  if (fluxoMd && papeisReais.size) {
    const declarados = new Set([...fluxoMd.matchAll(/^\| `([a-z-]+)` \| \[\[research\/governanca\/papeis\//gm)].map((m) => m[1]));
    const soNorma = [...declarados].filter((p) => !papeisReais.has(p));
    const soArquivo = [...papeisReais].filter((p) => !declarados.has(p));
    if (soNorma.length) issues.push(`research/governanca/FLUXO.md: papel declarado sem arquivo em governanca/papeis/: ${soNorma.join(", ")}`);
    if (soArquivo.length) issues.push(`research/governanca/FLUXO.md: papel com arquivo e nao declarado na tabela da secao 1: ${soArquivo.join(", ")}`);
  }

  // Par 3 — o enum de `papel` do schema de tarefa contra os papeis que existem. Este e o par
  // que substituiu "schema contra renderTask": aquele comparava listas de campo, achava zero, e
  // gritaria pelos 20 legados. Este acha divergencia real — o schema declarava 3 de 7 papeis
  // enquanto `papel: diretor` ja rodava em producao.
  const schemaTarefa = ler("research/schemas/tarefa.schema.md");
  if (schemaTarefa && papeisReais.size) {
    const enumPapel = enumeracaoDe(schemaTarefa, "papel:");
    if (enumPapel) {
      const faltando = [...papeisReais].filter((p) => !enumPapel.includes(p));
      const sobrando = enumPapel.filter((p) => !papeisReais.has(p));
      if (faltando.length) issues.push(`research/schemas/tarefa.schema.md: enum de 'papel' nao inclui papel existente: ${faltando.join(", ")}`);
      if (sobrando.length) issues.push(`research/schemas/tarefa.schema.md: enum de 'papel' cita papel inexistente: ${sobrando.join(", ")}`);
    }
  }

  // Par 4 — o enum de `classe` do schema contra CLASSES em tarefas.js.
  if (schemaTarefa && tarefasJs) {
    const enumClasse = enumeracaoDe(schemaTarefa, "classe:");
    const noCodigo = (tarefasJs.match(/const CLASSES = new Set\(\[([\s\S]*?)\]\)/) || ["", ""])[1].match(/"([a-z]+)"/g);
    if (enumClasse && noCodigo) {
      const codigo = noCodigo.map((v) => v.replace(/"/g, ""));
      const dif = [...enumClasse.filter((v) => !codigo.includes(v)), ...codigo.filter((v) => !enumClasse.includes(v))];
      if (dif.length) issues.push(`research/schemas/tarefa.schema.md: enum de 'classe' diverge de CLASSES em tarefas.js: ${dif.join(", ")}`);
    }
  }

  // Par 5 — o valor de `papel` usado nas tarefas vivas contra os papeis que existem. Pega
  // producao, nao so documento: e o que teria mostrado `papel: diretor` fora do enum.
  const raizTarefas = path.join(projectRoot, "research", "tarefas");
  if (fs.existsSync(raizTarefas) && papeisReais.size) {
    for (const dir of fs.readdirSync(raizTarefas).filter((d) => /^T-\d+$/.test(d))) {
      const arquivo = path.join(raizTarefas, dir, "tarefa.md");
      if (!fs.existsSync(arquivo)) continue;
      const papel = (fs.readFileSync(arquivo, "utf8").match(/^papel: (.+)$/m) || [])[1];
      if (papel && !papeisReais.has(papel.trim()) && !papeisAposentados.has(papel.trim())) issues.push(`research/tarefas/${dir}/tarefa.md: papel '${papel.trim()}' nao tem arquivo em governanca/papeis/`);
    }
  }

  // Par 6 — o enum de `estado` de OPORTUNIDADE no schema contra OPPORTUNITY_STATES (a copia
  // de codigo que valida cada arquivo, em `validateOpportunity`) e contra STATES de
  // `oportunidades.js` (a lista que a CLI usa para criar e mutar oportunidades). Os Pares 1-5
  // ja cobriam estado de tarefa, papeis e classe; nenhum cobria estado de OPORTUNIDADE, e foi
  // exatamente essa ausencia que deixou `DEC-006` secao 4 contar "4 pontos" enquanto o
  // inventario de `T-170` achava dezoito superficies, sem nada acusar a divergencia (`T-171`).
  const schemaOportunidade = ler("research/schemas/oportunidade.schema.md");
  if (schemaOportunidade) {
    const enumEstado = enumeracaoDe(schemaOportunidade, "estado:");
    if (enumEstado) {
      const { STATES: estadosCodigoOportunidades } = require("./oportunidades.js");
      const naNorma = new Set(enumEstado);
      const todos = new Set([...naNorma, ...OPPORTUNITY_STATES, ...estadosCodigoOportunidades]);
      for (const estado of todos) {
        const emNorma = naNorma.has(estado);
        const emValidar = OPPORTUNITY_STATES.has(estado);
        const emOportunidades = estadosCodigoOportunidades.has(estado);
        if (emNorma && emValidar && emOportunidades) continue;
        const ausenteDe = [];
        if (!emNorma) ausenteDe.push("schema (research/schemas/oportunidade.schema.md)");
        if (!emValidar) ausenteDe.push("OPPORTUNITY_STATES (validar.js)");
        if (!emOportunidades) ausenteDe.push("STATES (oportunidades.js)");
        issues.push(`estado de oportunidade '${estado}' ausente de: ${ausenteDe.join(", ")}`);
      }
    }
  }
}

function validateResearch(projectRoot) {
  const root = path.join(projectRoot, "research");
  const issues = [];
  const warnings = [];
  const ids = new Map();
  const files = listMarkdownFiles(root, { exclude: ["projecoes", "bundle", "lease", "outbox"] });
  const isentos = caminhosIsentos(projectRoot);
  for (const file of files) {
    let parsed;
    try {
      parsed = parseMarkdownFile(file);
    } catch (error) {
      issues.push(error.message);
      continue;
    }
    const label = path.relative(projectRoot, file).replace(/\\/g, "/");
    if (!parsed.metadata) {
      issues.push(`${label}: documento sem front matter`);
      continue;
    }
    validateMetadata(parsed.metadata, file, issues, isentos);
    validateVerificacaoFormal(parsed.metadata, file, projectRoot, issues);
    validateAssertionBlocks(parsed.body, file, issues);
    if (parsed.metadata.tipo_documento === "investigacao.oportunidade") {
      validateOpportunity(parsed.metadata, parsed.body, file, projectRoot, issues);
    }
    if (parsed.metadata.id) {
      if (ids.has(parsed.metadata.id)) issues.push(`${label}: id duplicado com ${ids.get(parsed.metadata.id)}`);
      else ids.set(parsed.metadata.id, label);
    }
  }
  validateLinksAndBlocks(files, projectRoot, issues, isentos);
  validateHistories(files, projectRoot, issues, warnings);
  validateCodeHeaders(projectRoot, issues);
  const externos = validateExternalSourceRoots(projectRoot, issues, warnings, ids, isentos);
  validateCriticalReviews(projectRoot, issues);
  validateNormVsCode(projectRoot, issues);
  conferirCatraca(projectRoot, issues);
  validateDefectClass(projectRoot, issues);
  validateOpportunityReservations(projectRoot, issues);
  const ownershipPath = path.join(root, "migracao", "propriedade.md");
  if (!fs.existsSync(ownershipPath)) issues.push("research/migracao/propriedade.md: ausente");
  else {
    try {
      validateOwnership(parseOwnershipFile(ownershipPath), projectRoot, { warnings });
    } catch (error) {
      issues.push(...(error.issues || [error.message]));
    }
  }
  const retiredArtifacts = findRetiredDatabaseArtifacts(projectRoot);
  if (retiredArtifacts.length) issues.push(`artefatos SQLite aposentados reapareceram: ${retiredArtifacts.join(", ")}`);
  const packagePath = path.join(projectRoot, "package.json");
  if (fs.existsSync(packagePath) && /better-sqlite3|research:reindex|rebuild_db|sync_registry/.test(fs.readFileSync(packagePath, "utf8"))) {
    issues.push("package.json: dependencia ou comando SQLite aposentado reapareceu");
  }
  return { ok: issues.length === 0, issues, warnings, files: files.length, ids: ids.size, externos };
}

if (require.main === module) {
  const projectRoot = path.resolve(__dirname, "..", "..");
  const result = validateResearch(projectRoot);
  result.warnings.forEach((warning) => console.warn(`[AVISO] ${warning}`));
  if (!result.ok) {
    console.error(`[RESEARCH] FALHOU (${result.issues.length} erro(s))`);
    result.issues.forEach((issue) => console.error(`- ${issue}`));
    process.exitCode = 1;
  } else {
    const suffix = result.warnings.length ? `, ${result.warnings.length} aviso(s)` : "";
    const externos = result.externos ? `, ${result.externos} em fontes-tNNN/` : "";
    console.log(`[RESEARCH] PASSOU: ${result.files} documentos, ${result.ids} IDs${externos}${suffix}`);
  }
}

// `normalizeWikiTarget` foi exportada em 2026-08-26 para o painel de leitura. O comportamento
// nao muda; o que muda e que a lista de raizes de projeto (`research|obsidian|legacy|
// fontes-legadas`) passa a ter UM dono. Copia-la para `painel/servidor.js` repetiria o defeito
// que `lib/legado.js:13-15` documenta — raiz do legado escrita a mao em dois lugares, o rename
// de 425706c mudou um so, e `brain.js` leu o grafo de diretorio inexistente por tres dias
// (OP-317). Wikilink que resolve no portao e nao resolve no painel seria a mesma divergencia.
module.exports = { ALLOWED, AXIOMAS_LEAN_PERMITIDOS, conferirVerificacaoFormal, digestoLean, validateNormVsCode, validateOpportunityReservations, DOCUMENT_TYPES, RELATIONS, STATEMENT_TYPES, SUPPORT_MODES, historyExistsAfterBriefRetry, normalizeWikiTarget, validateResearch };

## research/ferramentas/despertar.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.despertar
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-11
// atualizado_em: 2026-09-24
"use strict";

// Ponto de entrada do fluxo. Responde a UMA pergunta: "acordei — o que eu faco agora?"
//
// Nao ha papel de scheduler nesta arquitetura. O agente acorda ja sabendo que existe uma
// ordem de trabalho a buscar, pega a proxima, e trabalha dentro da pasta da tarefa sem
// conhecer nada fora dela. Este arquivo produz essa ordem.
//
// O que ele NAO faz, de proposito: nao executa a tarefa, nao transiciona alem de reservar,
// e nao decide merito. Ele seleciona e entrega o contrato. Misturar selecao com execucao
// devolveria o scheduler pela porta dos fundos.

const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const { ESTADOS_DE_VEREDITO, MONTAGEM_TTL_MS, PRIORIDADE_PADRAO, TERMINAL, diretorioLeaseVeredito, estadoDaOportunidade, listTasks, oportunidadeDoUltimoBloqueio, readEvents, readTask, transitionTask } = require("./tarefas");
const { bloqueios: pareceresBloqueantesPorAlvo, pareceresEm } = require("./revisao-critica");
// Z-045: `parseMarkdownFile` le o `ator` do parecer, para a ordem dizer quem o escreveu.
const { parseMarkdownFile } = require("./metadata");
const { planejar } = require("./planejar");
const { ler: lerLabs, semTarefaViva } = require("./labs");
const { lerOportunidades } = require("./planejar");
const { listar: listarZeladoria } = require("./zeladoria");
const { dataLocal } = require("./metadata");
const { resolverPapel } = require("./papeis");
const { acquireLease, isExpired, readLease, releaseLease } = require("./lease");
const { recusasCondicionaisSuperadas } = require("./propor");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");
const RAIZ_TAREFAS = path.join("research", "tarefas");
const PAPEIS = path.join("research", "governanca", "papeis");

// A `ordem` nao tinha nenhum campo citando oportunidade, e por isso uma oportunidade sobre
// o PROCESSO nao tinha rota ate o papel que poderia aplica-la: `OP-027` — o bundle de
// T-032 omitiu os pareceres que localizavam os artefatos — so chegou a quem montou T-033
// porque o dono a colou no prompt. Um fluxo que so funciona quando o humano transporta o
// achado a mao nao fecha o ciclo que `melhoria-continua.md` descreve.
//
// Tres sinais, e nenhum deles adivinha:
//
// 1. `papel_alvo` declarado na oportunidade bate com o papel da ordem — preciso, e so
//    existe se alguem declarou;
// 2. a oportunidade cita uma FERRAMENTA (`*.js`) ou um caminho que a `tarefa.md` ou o
//    documento do papel tambem citam. Medido: `OP-039` e `OP-042` descrevem defeitos de
//    `preparar-linhagem.js`, que a `tarefa.md` de T-022 manda usar, e as duas casam.
// 3. o TITULO da oportunidade nomeia exatamente o ID da tarefa. O titulo e deliberado:
//    procurar no corpo inteiro faria citacao incidental de outra tarefa virar rota. A
//    igualdade do token inteiro impede T-082 de casar com T-0820.
//
// O sinal 2 NAO pegava `OP-027` para a montagem de T-033: aquela `tarefa.md` nao nomeia
// ferramenta nem artefato que `OP-027` nomeie, e nao ha o que intersectar. Esse caso
// depende do sinal 1, declarado. A rota nao adivinha o que ninguem escreveu.
const RX_FERRAMENTA = /([a-z0-9-]+\.js)/g;
const RX_CAMINHO = /[a-zA-Z0-9_.-]+(?:\/[a-zA-Z0-9_.-]+)+\.md/g;
const RX_TAREFA = /\bT-\d{3,}\b/g;
const chavesDe = (texto) => new Set([
  ...[...texto.matchAll(RX_FERRAMENTA)].map((m) => m[1]),
  ...[...texto.matchAll(RX_CAMINHO)].map((m) => m[0]),
]);

// `raiz` existe para o teste: sem ela a funcao so seria exercitavel contra a fila viva do
// repositorio, e um teste ancorado numa oportunidade especifica quebra no dia em que ela
// for encerrada — foi o que aconteceu com a primeira versao deste teste, escrita e
// quebrada no mesmo turno. Mecanismo se testa com fixture; a fila viva e dado, nao contrato.
function oportunidadesDaOrdem(papel, tarefaDir, raiz = PROJECT_ROOT) {
  const base = path.join(raiz, "research", "oportunidades");
  if (!fs.existsSync(base)) return [];
  const contexto = new Set();
  const tarefaId = tarefaDir && /^T-\d+$/.test(path.basename(tarefaDir)) ? path.basename(tarefaDir) : null;
  for (const doc of [tarefaDir && path.join(tarefaDir, "tarefa.md"), path.join(raiz, PAPEIS, `${papel}.md`)]) {
    if (doc && fs.existsSync(doc)) for (const k of chavesDe(fs.readFileSync(doc, "utf8"))) contexto.add(k);
  }
  const achadas = [];
  for (const nome of fs.readdirSync(base).filter((f) => f.endsWith(".md") && !f.endsWith(".log.md"))) {
    const texto = fs.readFileSync(path.join(base, nome), "utf8");
    if (!/^estado: aberta$/m.test(texto)) continue;
    // `resolverPapel` porque 56 oportunidades ABERTAS declaram `papel_alvo:
    // montador-contexto`, papel aposentado em 2026-08-25. Sem a traducao elas parariam de
    // rotear para sempre, e reescreve-las falsificaria 56 registros datados (`research/ferramentas/papeis.js`).
    const declarado = resolverPapel((texto.match(/^papel_alvo: (.+)$/m) || [])[1]);
    const porDeclaracao = declarado === resolverPapel(papel);
    const titulo = (texto.match(/^# OP-\d+ — (.+)$/m) || [])[1] || "";
    const porTarefa = tarefaId !== null && new Set(titulo.match(RX_TAREFA) || []).has(tarefaId);
    const porMencao = [...chavesDe(texto)].some((k) => contexto.has(k));
    if (!porDeclaracao && !porTarefa && !porMencao) continue;
    achadas.push({
      id: nome.slice(0, 6),
      arquivo: path.join("research", "oportunidades", nome).split(path.sep).join("/"),
      titulo,
      porque: porTarefa
        ? "titulo nomeia explicitamente esta tarefa"
        : porDeclaracao
          ? "papel_alvo declarado"
          : "cita ferramenta ou artefato desta ordem",
    });
  }
  // Ordem estavel: tarefa explicitamente nomeada primeiro, declaracao de papel depois e
  // intersecao heuristica por ultimo. O vinculo com a entidade exata e mais especifico e
  // precisa sobreviver ao teto da ordem. Dentro de cada grupo, ID crescente.
  const prioridadeSinal = new Map([
    ["titulo nomeia explicitamente esta tarefa", 0],
    ["papel_alvo declarado", 1],
    ["cita ferramenta ou artefato desta ordem", 2],
  ]);
  achadas.sort((a, b) => prioridadeSinal.get(a.porque) - prioridadeSinal.get(b.porque) || a.id.localeCompare(b.id));
  return achadas;
}

// Quantas oportunidades cabem numa ordem antes de a lista parar de ser lida.
//
// Sem teto, `agente-cientifico` recebia 109 (medido em 2026-08-26; `revisor-critico` 87,
// `diretor` 73). Uma lista desse tamanho colada em toda ordem nao roteia nada: e a mesma
// falha de "instrumentar tudo e nao olhar nada", so que dentro do JSON que o agente le
// antes de trabalhar. 48 das 109 vieram do de-para de `montador-contexto`, que dobrou a
// lista de um papel so.
//
// O teto NAO trunca em silencio — isso e proibido, e pela mesma razao que um bundle
// truncado e proibido: produz trabalho que parece completo e nao e. O que exceder vira
// contagem explicita mais o comando que lista o resto.
const TETO_OPORTUNIDADES_NA_ORDEM = 12;

function oportunidadesDaOrdemComTeto(papel, tarefaDir, raiz = PROJECT_ROOT) {
  const todas = oportunidadesDaOrdem(papel, tarefaDir, raiz);
  if (todas.length <= TETO_OPORTUNIDADES_NA_ORDEM) return { oportunidades: todas };
  return {
    oportunidades: todas.slice(0, TETO_OPORTUNIDADES_NA_ORDEM),
    oportunidades_omitidas: {
      quantas: todas.length - TETO_OPORTUNIDADES_NA_ORDEM,
      de: todas.length,
      criterio: `as que nomeiam a tarefa no titulo primeiro, depois as declaradas em 'papel_alvo' e por fim as por mencao; ID crescente dentro de cada grupo. Teto de ${TETO_OPORTUNIDADES_NA_ORDEM}`,
      como_ver_todas: `node research/ferramentas/oportunidades.js listar --papel-alvo ${papel} --estado aberta`,
    },
  };
}

function servirReavaliacaoCondicional(root, ator, recusadas = []) {
  const condicionais = recusasCondicionaisSuperadas(path.resolve(PROJECT_ROOT, root));
  if (!condicionais.length) return null;
  return {
    ordem: {
      tarefa: null,
      titulo: `reavaliar ${condicionais.length} proposta(s) recusada(s) por gate encerrado`,
      papel: "diretor",
      arquivo_do_papel: arquivoDePapel("diretor"),
      pasta: root.split(path.sep).join("/"),
      estado_atual: null,
      proximo_estado: null,
      porque: "a recusa era condicional ao estado de uma oportunidade; o gate terminou e o merito ainda nao foi decidido",
      propostas_condicionais_superadas: condicionais.map((item) => ({ tarefa: item.tarefa, n: item.n, titulo: item.titulo, gate: item.gate, estado_gate: item.estado_gate })),
      como: "reavaliar sem criar automaticamente; depois registrar com 'node research/ferramentas/propor.js reavaliar --task-dir <pasta> --n N --ator A --decisao reencaminhada|mantida|descartada --motivo TEXTO'",
      ator,
    },
    recusadas,
  };
}

// Ordem de atendimento. Nao e arbitraria: fila que so cresce na frente nunca fecha nada.
//
// Revisao vem primeiro porque tarefa entregue e trabalho ja pago que ainda nao virou
// resultado — deixa-la esperando enquanto se abre tarefa nova e a forma mais barata de
// acumular estoque em processo. Execucao vem antes de montagem pela mesma razao: contexto
// pronto e investimento feito.
const JULGAMENTO = new Set(["resultado_entregue", "em_revisao", "em_conformidade"]);

// Os dois degraus de VEREDITO — `em_revisao -> em_conformidade` e `em_conformidade ->
// concluida` — tem `proximo: null` de proposito, ao contrario dos degraus de trabalho.
//
// Reservar significa 'peguei isto para fazer'. Nos degraus de trabalho o estado destino
// diz que o trabalho COMECOU, e transicionar ao reservar esta certo. Nos degraus de
// veredito o estado destino diz que o julgamento TERMINOU — e ai reservar vira julgar.
//
// Foi o que aconteceu com T-033: tres agendas dispararam no mesmo instante, cada
// `--reservar` avancou um degrau, e a tarefa foi de `resultado_entregue` a `concluida` em
// 2,917 segundos sem que ninguem lesse nada. A separacao de atores estava satisfeita, os
// tres eram distintos. O que faltava era exigir o artefato, e isso agora e a porta 4 de
// `tarefas.js` — que sem esta mudanca faria todo `--reservar` desta faixa estourar.
//
// Sem `proximo`, a ordem e entregue e o estado fica onde estava: o agente le, escreve, e
// transiciona com `tarefas.js transition`. A tarefa segue no topo da fila ate isso
// acontecer, que e onde uma revisao inacabada deve mesmo estar.
const PRIORIDADE = [
  // Faixa propria, ACIMA de `resultado_entregue`. Ordem de faixa e ordem de atendimento, e
  // tarefa devolvida e o estoque mais caro da fila: ja foi executada, ja foi julgada no
  // merito, e o que falta e um conserto formal nomeado no motivo da devolucao. Servi-la
  // depois de uma entrega nova seria abrir frente enquanto uma quase pronta espera.
  //
  // `papel: (t) => t.papel` e o ponto da mudanca inteira: quem conserta defeito formal e o
  // EXECUTOR, e enquanto o destino da devolucao era `resultado_entregue` a fila oferecia
  // `revisor-critico` — julgamento de uma entrega que ninguem tinha consertado.
  //
  // `proximo: "reivindicada"` porque este e degrau de TRABALHO, nao de veredito: o estado
  // destino diz que o conserto comecou, e reservar aqui nao julga nada. A transicao tambem
  // devolve a claim lease, que `transitionTask` cria ao entrar em `reivindicada`.
  {
    estado: "devolvida",
    papel: (t) => t.papel,
    proximo: "reivindicada",
    porque: "devolvida por defeito formal: o conserto e do executor, nao de um revisor. Leia o motivo do evento de devolucao, conserte na outbox/ e reentregue — a reentrega compara o digest da outbox e recusa se nada mudar",
  },
  {
    estado: "resultado_entregue",
    papel: () => "revisor-critico",
    proximo: "em_revisao",
    porque: "entrega aguardando parecer de merito; fechar o que ja foi feito vem antes de comecar o proximo",
  },
  {
    estado: "em_conformidade",
    papel: () => "revisor-integrador",
    proximo: null,
    porque: "merito ja julgado; falta o atestado de rito, e ele e de um terceiro ator (condicao 4 de AGENTS.md 2.5). Reservar nao encerra nem escolhe o veredito: confira a entrega, o parecer e o criterio de morte, depois use 'tarefas.js transition' com a saida sustentada — concluida; falhou --por-criterio-de-morte; devolvida --reason <defeito formal>; bloqueada --oportunidade OP-NNN; ou cancelada quando houver decisao operacional de abandonar",
  },
  {
    estado: "em_revisao",
    papel: () => "revisor-critico",
    proximo: null,
    porque: "parecer de merito em curso; concluir antes de abrir frente nova. Reservar nao aprova: escreva o parecer com 'revisao-critica.js criar --alvo <tarefa>' e so entao 'tarefas.js transition --status em_conformidade --ator <voce>'",
  },
  // Execucao ABANDONADA vem antes de execucao nova, e as duas faixas abaixo existem por causa
  // de uma orfandade real: em 13/ago o executor de T-033 reservou a ordem e morreu por limite
  // de sessao. A lease expirou, mas o estado continuou `reivindicada` — e como nao havia faixa
  // para esse estado, o despertar passou a PULAR a tarefa e entregar outra. Trabalho pago,
  // contexto montado, e invisivel para o fluxo permanentemente.
  //
  // A lease viva ja e filtrada acima (vai para `recusadas`), entao chegar aqui significa que
  // ninguem segura mais: e retomada, nao roubo. `proximo` e null porque o agente precisa
  // primeiro readquirir a lease — `lease.js acquire` — e so entao seguir com o token.
  {
    estado: "executando",
    papel: (t) => t.papel,
    proximo: null,
    porque: "execucao abandonada: a lease expirou e ninguem segura mais a tarefa; readquira com lease.js acquire e retome de onde a outbox parou",
  },
  // OP-376: a lease expirar so prova que NADA TRANSICIONOU depois disso — nao prova que a
  // execucao nao comecou. Medido em T-104: dois processos do executor seguiram rodando ~1h03m
  // apos a lease expirar e entregaram a outbox inteira, e o despertar seguinte serviu a mesma
  // ordem a outro ator dizendo "antes de a execucao comecar", frase que a cadeia de eventos nao
  // sustenta (ausencia de transicao nao e ausencia de processo). Sem vinculo entre tarefa e
  // processo do sistema operacional, esta ferramenta nao pode saber se ha execucao viva — so
  // pode dizer o que de fato observou.
  {
    estado: "reivindicada",
    papel: (t) => t.papel,
    proximo: null,
    porque: "reivindicada sem transicao registrada apos a lease expirar; pode ser abandono real ou execucao ainda em curso que nao chegou a escrever a outbox (OP-376: ausencia de transicao nao prova ausencia de processo) — confira se ha saida em progresso antes de readquirir com lease.js acquire e comecar do zero",
  },
  {
    estado: "contexto_pronto",
    papel: (t) => t.papel,
    proximo: "reivindicada",
    porque: "contexto montado e investimento feito; executar antes de montar outro",
  },
  // As tres faixas de montagem despacham `t.papel`, e nao um papel proprio: desde
  // 2026-08-25 montar o bundle e o passo 0 do papel que executa, e o papel
  // `montador-contexto` foi aposentado. Uma so rodada leva a tarefa de `criada` a executada,
  // em vez de duas ordens para dois atores — e eram 12 tarefas paradas em
  // `contexto_pendente` esperando o handoff quando a medicao foi feita.
  {
    estado: "montando_contexto",
    papel: (t) => t.papel,
    proximo: null,
    porque: "montagem interrompida no meio; retomar antes de iniciar outra",
  },
  {
    estado: "contexto_pendente",
    papel: (t) => t.papel,
    proximo: "montando_contexto",
    porque: "contexto pendente de montagem: monte o proprio bundle antes de executar",
  },
  // OP-227/OP-327: continuar a montagem iniciada vem antes de abrir outra frente. Quando
  // `criada` precedia esta faixa, duas reservas seguidas do mesmo ator tocavam duas tarefas
  // e o primeiro ciclo produzia apenas um flip administrativo para contexto_pendente.
  {
    estado: "criada",
    papel: (t) => t.papel,
    proximo: "contexto_pendente",
    porque: "tarefa nova, sem contexto: monte o proprio bundle antes de executar",
  },
];

// Montar virou passo 0 de executar, entao as faixas de montagem herdam as exclusoes da
// execucao: sao servidas com as mesmas checagens de julgamento que `contexto_pronto`.
const FAIXAS_DE_EXECUCAO = new Set(["criada", "contexto_pendente", "montando_contexto", "contexto_pronto", "devolvida", "reivindicada", "executando"]);

// Quanto tempo uma montagem em curso continua PERTENCENDO a quem a comecou.
//
// `montando_contexto` e a unica faixa de trabalho sem lease: a de mutacao nao cobre o
// intervalo entre transicoes, e a claim lease so nasce em `reivindicada`. As outras duas
// faixas de trabalho abandonado (`executando`, `reivindicada`) sao retomaveis porque a lease
// expira; esta nao tinha nada, e o dono morto segurava a pasta para sempre. Medido em T-078,
// parada desde 2026-08-25 com dono `agente-3` e nenhuma lease.
//
// 4 horas sai do ledger, nao do gosto: das 158 passagens completas por `montando_contexto`,
// a mediana e 3,6 min, o p95 e 25 min, e apenas TRES passaram de 4h — T-001 (8,7h) e T-048
// (18,4h e 123,0h), que sao exatamente os casos travados que esta regra existe para
// reclamar. O teto cobre 98,1% das montagens legitimas com folga de uma ordem de grandeza.
//
// OP-559: para parecer LEGADO com data sem hora, o commit real do proprio arquivo e a unica
// fonte que separa "escrito antes da entrega" de "escrito depois" quando os dois caem no mesmo
// dia civil -03:00 — medido em T-131, que teve dois pareceres datados `2026-08-31`, um as
// 22:38Z (antes da entrega) e outro as 02:40Z do dia seguinte (depois, so que o campo sem hora
// nao distingue os dois). `atualizado_em`/`criado_em` continuam compatibilidade com o acervo
// antigo (Z-026); a consulta distingue os instantes quando ha registro git.
// A consulta agora vive em revisao-critica.js, compartilhada com tarefas.js (OP-583).

// Expirar NAO rouba: a tarefa volta a ser oferecida, o dono original continua elegivel, e
// nenhum trabalho e apagado — o bundle parcial fica onde esta.
function montagemViva(tarefa, agora) {
  if (!tarefa.ator_montagem_em_curso) return false;
  const inicio = Date.parse(tarefa.inicio_montagem_em_curso || "");
  // Sem carimbo de inicio (tarefa legada, anterior ao campo) a montagem conta como viva: na
  // duvida, nao reclamar a pasta de quem talvez esteja trabalhando nela.
  if (!Number.isFinite(inicio)) return true;
  return agora - inicio < MONTAGEM_TTL_MS;
}

// Falha absorvida = o `lab.md` nomeia a tarefa em "Tecnicas descartadas". Enquanto nao
// nomear, a falha nao virou memoria do lab.
function falhasNaoAbsorvidas(root) {
  const labs = lerLabs();
  return listTasks(root)
    .filter((t) => t.status === "falhou" && t.lab)
    .filter((t) => {
      const lab = labs.find((l) => l.id === t.lab);
      if (!lab) return false;
      try { return !fs.readFileSync(path.join(PROJECT_ROOT, lab.arquivo), "utf8").includes(t.id); }
      catch { return false; }
    });
}

// Quantos atores DISTINTOS podem receber a mesma ordem sem que o estado mude. Dois: o
// segundo confirma o que o primeiro achou, e isso tem valor. O terceiro so repete — foi
// literalmente o que aconteceu, com `agente-3` escrevendo "nada mudou desde a confirmacao de
// agente-2".
const ATORES_ANTES_DE_ESCALAR = 2;
const VEREDITO_TTL_MS = 3_600_000;

// Z-063 — a guarda de `DESPERTAR.md` secao 7, "uma rodada, uma ordem".
//
// A regra existia so como prosa. As tres leases deste arquivo sao chaveadas por TAREFA
// (claim, veredito) ou pela FILA (zeladoria); nenhuma e chaveada por ATOR, entao a segunda
// chamada do mesmo ator na mesma rodada recebia OUTRA ordem sem nenhum atrito. Medido em
// 2026-09-07, T-078: `agente-1` chamou `--reservar` tres vezes seguidas — a primeira gravou
// `contexto_pendente -> montando_contexto` (evento 000010) e as duas seguintes devolveram uma
// ordem DIFERENTE (`escalada_esgotamento`, que alocou `sub-agente-1-ab`). Nenhuma recusa,
// nenhum aviso, e nenhum rastro: `tentativas.jsonl` grava RECUSA, nao SERVICO.
//
// O caso que a medicao nao alcanca e o pior: leases por tarefa nao atrapalham quando a
// segunda chamada cai em OUTRA tarefa, entao o mesmo ator podia sair executor em T-A e
// julgador em T-B na mesma rodada — a fusao de papeis que a secao 7 diz que destroi a
// separacao de atores. Nao foi executado porque executa-lo seria cometer o defeito.
//
// Terceira vez que este repositorio ve o mesmo padrao: o nome do subator virou codigo em
// 2026-08-27 e a recusa critico-vs-integrador em 2026-08-19, as duas porque "a prosa nao
// segurava". Agrava aqui, porque o fluxo roda em agenda automatica: nao ha humano no laco
// para ler a prosa e intervir.
//
// A guarda NAO recusa a segunda chamada — devolve a MESMA ordem, identica. Recusar travaria
// um agente que reiniciou no meio da rodada; devolver a mesma deixa ele retomar e torna uma
// segunda ordem DISTINTA impossivel por construcao.
//
// TTL de 30 min, tirado do ledger e nao do gosto. Sobre os 1635 eventos com `ator`, agrupando
// os de `agente-1|2|3` em rodadas por corte de 30 min de silencio (488 rodadas): a duracao da
// rodada tem mediana 4,7 min e p95 27,7 min, enquanto o intervalo ENTRE rodadas consecutivas
// do mesmo ator tem p05 42,7 min. 30 min fica na separacao: cobre 95% das rodadas legitimas e
// expira antes da proxima chegar. Expirar nao rouba nada — so devolve, como a posse de
// `montando_contexto` ja faz.
const RODADA_TTL_MS = 1_800_000;

// Fica em `research/rodadas/<ator>/`, derivado de `root` como a lease de zeladoria: um root de
// teste isola a guarda dentro dele em vez de tocar a rodada viva do repositorio.
function diretorioDaRodada(root, ator) {
  return path.resolve(PROJECT_ROOT, root, "..", "rodadas", String(ator).replace(/[^A-Za-z0-9._-]/g, "_"));
}

const leaseDaRodada = (dir) => path.join(dir, "lease");

function lerOrdemDaRodada(dir) {
  try {
    return JSON.parse(fs.readFileSync(path.join(dir, "ordem.json"), "utf8"));
  } catch { return null; }
}

// Escrita direta, sem rename: acontece sempre sob a lease de rodada ja adquirida, portanto nao
// ha segundo escritor a excluir, e `lease.js` documenta em OP-561 que rename COM substituicao e
// justamente a operacao que o NTFS recusa em ~2% dos casos.
function gravarOrdemDaRodada(dir, registro) {
  try {
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "ordem.json"), `${JSON.stringify(registro, null, 2)}\n`, "utf8");
    return true;
  } catch { return false; }
}

const comoEncerrarRodada = (dir, token) => `node research/ferramentas/lease.js release --lease ${path.relative(PROJECT_ROOT, leaseDaRodada(dir)).split(path.sep).join("/")} --token ${token}`;

function leaseVereditoAtiva(root, tarefa, agora = Date.now()) {
  if (!ESTADOS_DE_VEREDITO.has(tarefa.status)) return null;
  try {
    const directory = path.resolve(PROJECT_ROOT, root, tarefa.id);
    const lease = readLease(diretorioLeaseVeredito(directory, tarefa.status, tarefa.atualizado_em));
    return lease && !isExpired(lease, agora) ? lease : null;
  } catch { return null; }
}

const arquivoTentativas = (dir) => path.join(dir, "tentativas.jsonl");

// Tentativa e "recebi esta ordem e o estado nao mudou". Fica no diretorio da tarefa, fora da
// cadeia de eventos de proposito: evento e ato, e receber ordem sem conseguir agir nao e ato.
function registrarTentativa(dir, ator, estado) {
  try {
    fs.mkdirSync(dir, { recursive: true });
    fs.appendFileSync(arquivoTentativas(dir), `${JSON.stringify({ ator, estado })}\n`, "utf8");
  } catch { /* tentativa e telemetria: nunca deve impedir a ordem de sair */ }
}

// So contam as tentativas no estado ATUAL. Se a tarefa andou, o muro anterior deixou de
// existir e a contagem recomeca — senao uma tarefa longa acabaria escalada por ter passado
// por muitas maos legitimamente.
// OP-220: `ator_revisao` e `ator_devolucao` viraram CONJUNTOS -- eles lembram de
// TODAS as voltas, nao so da corrente. Comparar com === contra um array e sempre
// falso, e o filtro desapareceria em silencio. `ator_merito` virou conjunto em 2026-08-26
// pela mesma razao; `ator_montagem` continua singular de proposito, porque so ha um
// montador por volta e a transicao agora exige que ele seja quem assina.
function envolve(campo, ator) {
  if (!campo || !ator) return false;
  return Array.isArray(campo) ? campo.includes(ator) : campo === ator;
}

// OP-404: `registrarTentativa` so e chamada quando a ordem SAI (linha ~617). Uma tarefa
// recusada na SELECAO -- porque o ator e o executor, ou ja julgou o merito -- nunca grava
// nada, entao `bateram` fica vazio para sempre, o muro nunca dispara e a tarefa some em
// silencio. Medido nas cinco vivas em `em_conformidade` (T-050, T-053, T-059, T-085,
// T-086): zero linhas de tentativa, zero escalada, zero visibilidade para o diretor.
//
// A recusa vai para o MESMO arquivo com marca propria, porque as duas contagens medem
// coisas diferentes e nao podem se somar: `bateram` e "recebeu e nao andou"; `barrados` e
// "nem chegou a receber". O `porque` da escalada precisa dizer qual das duas aconteceu.
function registrarRecusa(dir, ator, estado) {
  try {
    fs.mkdirSync(dir, { recursive: true });
    const anteriores = atoresBarrados(dir, estado);
    if (anteriores.has(ator)) return;  // idempotente: um ator barrado N vezes conta 1
    fs.appendFileSync(arquivoTentativas(dir), `${JSON.stringify({ ator, estado, recusa: true })}\n`, "utf8");
  } catch { /* telemetria: nunca deve impedir a varredura */ }
}

// Z-021: as duas contagens abaixo filtravam por NOME de estado, e o comentario acima
// promete VISITA ("se a tarefa andou, o muro anterior deixou de existir e a contagem
// recomeca"). Uma tarefa que sai de um estado e VOLTA a ele carregava junto as tentativas
// da passagem anterior — a "tarefa longa escalada por ter passado por muitas maos
// legitimamente" que o proprio comentario diz querer evitar, reentrando por outra porta.
//
// Medido em T-117, 2026-08-27: `em_conformidade` foi visitado duas vezes (evento 000009,
// devolucao em 000010, revisita em 000015). A linha de `agente-3` da PRIMEIRA visita
// sobreviveu ao percurso `devolvida -> reivindicada -> executando -> resultado_entregue ->
// em_revisao -> em_conformidade` e somou com UMA linha nova para atingir
// ATORES_ANTES_DE_ESCALAR = 2. T-117 foi murada apos uma unica tentativa real na visita
// corrente. O efeito geral e pior que o caso: toda tarefa que passa por uma devolucao volta
// com o contador ja pela metade, e a segunda devolucao a mura de imediato.
//
// O conserto usa o que o arquivo ja tem, sem gravar campo novo: `tentativas.jsonl` e
// append-only e cada linha grava o `tarefa.status` do momento, entao uma linha de estado
// DIFERENTE prova que a tarefa andou, e tudo que veio antes dela e de outra visita. Contar
// so as linhas posteriores a ultima linha de estado diferente separa as visitas.
function tentativasDaVisitaCorrente(dir, estado) {
  try {
    const linhas = fs.readFileSync(arquivoTentativas(dir), "utf8").split(/\r?\n/).filter(Boolean);
    let visita = [];
    for (const l of linhas) {
      let t;
      try { t = JSON.parse(l); } catch { continue; /* linha truncada */ }
      if (t.estado === estado) visita.push(t);
      else visita = [];  // a tarefa andou: a visita anterior a este estado terminou aqui
    }
    return visita;
  } catch { return []; }
}

function atoresBarrados(dir, estado) {
  const atores = new Set();
  for (const t of tentativasDaVisitaCorrente(dir, estado)) if (t.recusa) atores.add(t.ator);
  return atores;
}

function atoresQueBateram(dir, estado) {
  const atores = new Set();
  for (const t of tentativasDaVisitaCorrente(dir, estado)) if (!t.recusa) atores.add(t.ator);
  return atores;
}

function arquivoDePapel(papel) {
  const alvo = path.join(PROJECT_ROOT, PAPEIS, `${papel}.md`);
  return fs.existsSync(alvo) ? path.join(PAPEIS, `${papel}.md`).split(path.sep).join("/") : null;
}

// NOMEACAO DE SUBATOR (DESPERTAR.md 5.6, item 1: "nunca reaproveite o nome de um subator
// que ja transicionou"). Ate 2026-08-27 essa regra vivia SO em prosa: a string
// `sub-<voce>-<letra>` aparecia uma unica vez no repositorio, dentro do `porque` que o pai
// le, e nenhuma linha de codigo conferia o nome escolhido. O pai tambem nao tinha como
// saber quais letras ja tinham queimado sem varrer o ledger inteiro — entao todo mundo
// chutava `-a`.
//
// MEDIDO no ledger em 2026-08-27, antes deste conserto: 3 dos 13 nomes ja existentes
// cobriam 8 rodadas em tarefas distintas — `sub-agente-2-a` em T-053, T-055, T-074 e T-107;
// `sub-agente-1-a` em T-085 e T-107; `sub-agente-3-c` em T-040 e T-116. Dois contextos sob
// um nome apagam no ledger a unica coisa que a separacao de atores mede.
//
// O conserto e tirar a contabilidade do modelo e devolve-la a quem ja tem o dado. A ordem
// passa a trazer `subator` com o nome pronto, e o `porque` nomeia esse nome em vez de um
// molde. Nao e validacao: e alocacao. Validar na transicao pegaria o erro so DEPOIS da
// rodada inteira do subator, jogando o trabalho fora.
const RX_ATOR_EVENTO = /^ator:\s*(\S+)\s*$/m;

// Sequencia bijetiva base-26: a..z, aa..az, ba.. — nunca reaproveita e nunca acaba. As
// letras ja queimadas do `agente-1` iam de `a` a `h`, entao o alfabeto simples ja estava
// perto do fim e um estouro silencioso voltaria a colidir.
function sufixoDeIndice(n) {
  let s = "";
  for (let i = n; i >= 0; i = Math.floor(i / 26) - 1) s = String.fromCharCode(97 + (i % 26)) + s;
  return s;
}

// Todo nome de subator que o ledger conhece, venha de transicao (eventos/) ou de tentativa
// e recusa (tentativas.jsonl). As duas contam: um subator que rodou e RECUSOU teve contexto
// proprio igual, e reusar o nome dele funde os dois contextos do mesmo jeito. Le o texto cru
// em vez de `readTask` porque so precisa da linha `ator:` e a varredura passa por todas as
// tarefas vivas e mortas.
function subatoresConhecidos(root) {
  const vistos = new Set();
  let dirs = [];
  try {
    dirs = fs.readdirSync(path.resolve(PROJECT_ROOT, root), { withFileTypes: true })
      .filter((d) => d.isDirectory()).map((d) => d.name);
  } catch { return vistos; }
  for (const dir of dirs) {
    const base = path.resolve(PROJECT_ROOT, root, dir);
    const eventos = path.join(base, "eventos");
    try {
      for (const nome of fs.readdirSync(eventos)) {
        if (!nome.endsWith(".md")) continue;
        const m = RX_ATOR_EVENTO.exec(fs.readFileSync(path.join(eventos, nome), "utf8"));
        if (m && m[1].startsWith("sub-")) vistos.add(m[1]);
      }
    } catch { /* tarefa sem eventos ainda: nada a colher */ }
    try {
      for (const l of fs.readFileSync(path.join(base, "tentativas.jsonl"), "utf8").split(/\r?\n/)) {
        if (!l) continue;
        try {
          const ator = JSON.parse(l).ator;
          if (typeof ator === "string" && ator.startsWith("sub-")) vistos.add(ator);
        } catch { /* linha corrompida nao pode calar a varredura inteira */ }
      }
    } catch { /* tarefa sem tentativas: idem */ }
  }
  return vistos;
}

// Devolve o proximo nome livre para o pai, ou `null` quando o pai NAO pode gerar subator.
// `null` nao e falha: e a profundidade 1 de 5.6 ("nao gera subator de subator"). Um ator que
// sempre pode cunhar um juiz novo tem tentativas infinitas de julgamento, e ai a separacao
// vira enfeite — entao um subator emparedado nao recebe nome nenhum, recebe 5.5.
function nomearSubator(root, pai) {
  // O dominio do alocador e o mesmo dominio de pais que a guarda consegue reconhecer.
  // Nomes fora dele nao sao identidades serviveis em --tarefa.
  if (typeof pai !== "string" || !/^[a-z0-9][a-z0-9-]*$/i.test(pai) || /^sub(?:-|$)/i.test(pai)) return null;
  const usados = subatoresConhecidos(root);
  for (let i = 0; ; i += 1) {
    const nome = `sub-${pai}-${sufixoDeIndice(i)}`;
    if (!usados.has(nome)) return nome;
  }
}

// T-202 (OP-767): a forma exata do nome que `nomearSubator` cunha — `sub-<pai>-<sufixo>`, com
// pai em [a-z0-9][a-z0-9-]* que nao e `sub` nem comeca por `sub-` (profundidade 1) e sufixo bijetivo de letras
// (`sufixoDeIndice`). A guarda de `--tarefa` de `despertar()` testava `^sub-agente-` e recusava
// todo subator de pai que nao se chama `agente-*`: medido em T-188, a escalada de
// `codex-ator-d` alocou `sub-codex-ator-d-a` e o despertar vinculado dele foi recusado antes de
// qualquer guarda de lease ou estado. Guarda e alocador passam a ler a mesma forma; ator comum
// (sem prefixo `sub-`) continua fora.
const RX_NOME_DE_SUBATOR = /^sub-(?!sub-)[a-z0-9][a-z0-9-]*-[a-z]+$/i;
function ehNomeDeSubator(ator) {
  return RX_NOME_DE_SUBATOR.test(String(ator || ""));
}

// Quantas horas paradas valem um degrau de prioridade. Sem isto, prioridade nao ordena a
// fila: ela apenas troca quem passa fome. Com a cota de migracao e prioridade fixa, um lote
// de linhagem em prioridade alta nunca mais seria atendido enquanto houvesse pesquisa viva —
// que e exatamente o defeito medido em 12/ago, com o sinal invertido.
//
// A tarefa envelhece ate 0, entao toda tarefa parada tempo suficiente chega na frente. E
// julgamento declarado, nao lei: mudar o numero e um ato visivel.
const ENVELHECIMENTO_HORAS = 24;

// Menor e antes. Legado sem o campo vale o padrao — nao 0, que o poria na frente de tudo por
// nao ter sido classificado, nem 9, que o esconderia pela mesma razao.
function prioridadeEfetiva(tarefa, agora) {
  const base = Number.isInteger(tarefa.prioridade) ? tarefa.prioridade : PRIORIDADE_PADRAO;
  const parada = Date.parse(tarefa.atualizado_em);
  if (!Number.isFinite(parada)) return base;
  const degraus = Math.floor(Math.max(0, agora - parada) / (ENVELHECIMENTO_HORAS * 3_600_000));
  return Math.max(0, base - degraus);
}

function ultimoBloqueio(tarefasRoot, tarefaId) {
  const eventos = readTask(tarefasRoot, tarefaId).events;
  return [...eventos].reverse().find((evento) => evento.type === "tarefa.transicao"
    && evento.payload?.estado_destino === "bloqueada") || null;
}

// DEC-008 §2 item 2 / T-174 E1: onde a frente e declarada. Formato minimo que o seletor le --
// front matter com `tarefa: T-NNN` e `lab: LAB-...`, mais campos livres que o seletor ignora
// (pergunta, evidencia, atores elegiveis: sao para leitura humana, nao para a maquina de
// selecao). Resolvido contra `root` pela MESMA convencao de `congelamentoPesquisaAtivo` logo
// abaixo -- subindo de `research/tarefas` para `research/` -- para que um root de teste isole
// a fixture sem tocar `research/governanca/` viva. So o dono escreve este arquivo (governanca
// protegida); esta funcao nunca cria nem edita, so le.
//
// Ausencia do arquivo e o comportamento anterior: nenhuma frente, nenhum aviso -- e o caso
// comum enquanto o piloto nao roda. Arquivo ILEGIVEL (front matter malformado, encoding
// quebrado) tambem vira "sem frente", mas com aviso em `console.error`: diferente da
// ausencia, um arquivo presente e quebrado e um erro de quem escreveu (so o dono), e
// silencia-lo esconderia esse erro do proximo `despertar`. Tarefa ausente ou mal-formada no
// front matter cai no mesmo "sem frente" silencioso -- o chamador confere existencia na raiz
// contra o inventario que ja tem em maos.
function frenteAdmitida(root) {
  const arquivo = path.join(path.dirname(path.resolve(PROJECT_ROOT, root)), "governanca", "piloto-frente-admitida.md");
  if (!fs.existsSync(arquivo)) return null;
  let metadata;
  try {
    ({ metadata } = parseMarkdownFile(arquivo));
  } catch (erro) {
    console.error(`[DESPERTAR] piloto-frente-admitida.md ilegivel, seguindo sem frente: ${erro.message}`);
    return null;
  }
  const tarefa = String(metadata?.tarefa || "").trim();
  if (!/^T-\d+$/.test(tarefa)) return null;
  const lab = metadata?.lab ? String(metadata.lab).trim() : null;
  return { tarefa, lab };
}

// E2 bullet 4 (T-174): rastro exato de rondas servidas a frente, para o DEC-008 §2 item 3 nao
// depender so da heuristica de `contar-rondas.js`. Vive DENTRO do diretorio da tarefa da
// frente -- nunca um arquivo fora dele, que e a restricao "nada de estado global" do item 1 e
// do criterio de morte 7 desta tarefa.
//
// T-201 (OP-761): a linha so e gravada quando a ordem da frente foi RESERVADA. Ate 2026-09-25
// ela era gravada em `servirEtapaDaFrente`, na SELECAO: `despertar` sem `--reservar` (consulta,
// sem transicao nem lease) e a reserva que perdia a corrida para outra agenda (OP-112,
// `excluirTarefas`) viravam ronda servida -- medido pelos testes T-201 M1 e M3 de
// frente-cientifica.test.js, que falham contra o codigo anterior. Agora a selecao so ANOTA o
// registro, fora do JSON da ordem, e `despertar` o grava depois do laco de reserva, se a ordem
// final e a mesma ordem da frente e nao traz `reserva_recusada`.
const pilotoPendente = new WeakMap();

function anotarPiloto(ordem, dir, registro) {
  pilotoPendente.set(ordem, { dir, registro });
}

function gravarPilotoSeReservada(ordem) {
  const pendente = ordem && !ordem.reserva_recusada ? pilotoPendente.get(ordem) : null;
  if (pendente) registrarPiloto(pendente.dir, pendente.registro);
}

function registrarPiloto(dir, registro) {
  try {
    fs.mkdirSync(dir, { recursive: true });
    fs.appendFileSync(path.join(dir, "piloto.jsonl"), `${JSON.stringify({ ...registro, hora: new Date().toISOString() })}\n`, "utf8");
  } catch { /* telemetria: nunca deve impedir a ordem de sair */ }
}

function congelamentoPesquisaAtivo(tarefasRoot) {
  const base = path.join(path.dirname(path.resolve(PROJECT_ROOT, tarefasRoot)), "oportunidades");
  if (!fs.existsSync(base)) return false;
  const arquivo = fs.readdirSync(base).find((nome) => /^OP-378-.*\.md$/.test(nome) && !nome.endsWith(".log.md"));
  if (!arquivo) return false;
  return /^estado: aberta$/m.test(fs.readFileSync(path.join(base, arquivo), "utf8"));
}

// OP-564 (medido em T-146, 2026-09-01): 14 das 21 tarefas em `bloqueada` esperavam uma
// oportunidade que JA estava `encerrada`, e o degrau das bloqueadas servia `bloqueadas[0]`
// — a primeira por ordem de diretorio, sempre a mesma — com um `porque` generico que nao
// dizia se a causa ainda existia. O bloqueio caiu quando a OP que o justificou fechou
// (`encerrada`) ou foi rejeitada (`recusada`); `aberta`, `aceita`, `em_tarefa` e `sem_desfecho`
// ainda prendem, mesmo que so a primeira seja barrada pelo portao BLOQUEIO_AINDA_ABERTO de
// `tarefas.js` (OP-418). A leitura do estado e a de `oportunidadeDoUltimoBloqueio`, que
// `tarefas.js` ja exporta; a raiz e resolvida contra PROJECT_ROOT, a MESMA convencao de
// `congelamentoPesquisaAtivo` logo acima, para que o degrau nao tenha duas ideias de onde
// fica `research/oportunidades`.
//
// T-170 / `DEC-006`: `sem_desfecho` fica FORA deste conjunto, e a omissao aqui e decisao
// escrita, nao heranca. O conjunto responde "a causa do bloqueio caiu?", e uma OP
// `sem_desfecho` e, por definicao do rotulo, uma OP que NADA resolveu — a tarefa dela terminou
// e o problema continua de pe. Declarar o bloqueio caido por causa dela mandaria a tarefa
// reabrir para reencontrar o mesmo obstaculo, que e o defeito que `Z-036` (linhas abaixo)
// consertou para `aceita` e `em_tarefa`. O que MUDA em relacao a `em_tarefa` nao e a dureza do
// bloqueio: e a frase que o explica, em `porqueDaBloqueada` — la "tem tarefa a caminho ou em
// curso" seria falsa, e este estado ganha ramo proprio.
const ESTADOS_DE_BLOQUEIO_CAIDO = new Set(["encerrada", "recusada"]);
// Z-035 (achado maior de RC-T-146): `caiu` olhava so a ULTIMA oportunidade, e o portao
// BLOQUEIO_AINDA_ABERTO de tarefas.js olha TODAS as causas de bloqueio da tarefa. Uma tarefa
// bloqueada por OP-A (aberta), superada, e depois por OP-B (encerrada) era servida como "o
// bloqueio caiu, reabra" — e a transicao recusava por OP-A. O bloqueio so caiu quando a
// ultima fechou E nenhuma anterior segue aberta; as anteriores abertas vao na ordem, nomeadas.
function causaDoBloqueio(tarefasRoot, tarefaId, mapaPareceres = null) {
  const raiz = path.resolve(PROJECT_ROOT, tarefasRoot);
  const eventos = readTask(tarefasRoot, tarefaId).events;
  const causa = oportunidadeDoUltimoBloqueio(raiz, eventos);
  if (!causa) return { oportunidade: null, estado: null, caiu: false, ultima_fechou: false, anteriores_abertas: [] };
  const ultimaFechou = ESTADOS_DE_BLOQUEIO_CAIDO.has(String(causa.estado || ""));
  // Z-036: contar so 'aberta' (o que o portao barra) deixava passar causa anterior 'aceita' ou
  // 'em_tarefa' — o planejador ja aceitou, a tarefa do conserto esta a caminho, e a causa NAO
  // caiu; a ordem dizia "reabra" e reabrir reencontrava o obstaculo (4 das 21 bloqueadas reais
  // em 2026-09-01). Viva e toda causa anterior fora de ESTADOS_DE_BLOQUEIO_CAIDO, inclusive a
  // que nao foi localizada no disco (estado nulo): nao se declara caido o que nao se leu.
  const vistas = new Set();
  const anterioresVivas = [];
  for (const evento of eventos) {
    if (evento.type !== "tarefa.transicao" || evento.payload?.estado_destino !== "bloqueada") continue;
    const id = String(evento.payload.oportunidade || "");
    if (!/^OP-[0-9]{3,}$/.test(id) || id === causa.id || vistas.has(id)) continue;
    vistas.add(id);
    const estado = estadoDaOportunidade(raiz, id).estado || null;
    if (!ESTADOS_DE_BLOQUEIO_CAIDO.has(String(estado || ""))) anterioresVivas.push({ id, estado });
  }
  const anterioresAbertas = anterioresVivas.filter((c) => c.estado === "aberta").map((c) => c.id);
  // Z-041: a OP que causou o bloqueio e uma parede; parecer de merito `bloqueante` ainda
  // `aberta` e OUTRA, independente dela. Em 2026-09-01, as CINCO bloqueadas que passavam nas duas
  // primeiras condicoes (T-100, T-126, T-128, T-135, T-138) tinham parecer aberto — cinco de
  // cinco —, e o ato que falta nelas nao e do diretor: e um `revisor-critico` fechar o parecer
  // com `revisao-critica.js resolver`.
  //
  // Z-042 corrige o ARGUMENTO, que estava errado: a porta seguinte NAO nega. `NEXT.bloqueada`
  // inclui `contexto_pendente` e o portao `BLOQUEIO_AINDA_ABERTO` (`tarefas.js`) olha so
  // oportunidades. Quem nega e `PARECER_BLOQUEANTE_ABERTO`, quatro degraus depois, em
  // `em_conformidade`. O motivo da condicao nao e recusa imediata, e desperdicio: reabrir manda a
  // tarefa refazer montagem e execucao inteiras para reencontrar o mesmo parecer.
  //
  // Z-042 tambem tira daqui a varredura: `pareceresEm` le todo `research/` (~10 mil arquivos), e
  // isto roda uma vez POR TAREFA BLOQUEADA, ate 32 vezes por rodada — medido 1,45s contra 17-31s.
  // O mapa vem pronto de `selecionar`, uma varredura por rodada. Sem mapa (chamador antigo),
  // cai no caminho de leitura direta, para a funcao continuar correta sozinha.
  const pareceresBloqueantes = (mapaPareceres
    ? (mapaPareceres.get(tarefaId) || []).map((p) => p.arquivo)
    : pareceresEm(path.resolve(raiz, ".."), tarefaId)
      .filter((p) => p.estado === "aberta" && p.severidade === "bloqueante")
      .map((p) => p.arquivo));
  return {
    oportunidade: causa.id,
    estado: causa.estado || null,
    caiu: ultimaFechou && anterioresVivas.length === 0 && pareceresBloqueantes.length === 0,
    pareceres_bloqueantes: pareceresBloqueantes,
    ultima_fechou: ultimaFechou,
    anteriores_abertas: anterioresAbertas,
    anteriores_vivas: anterioresVivas,
  };
}

// Bloqueio caido primeiro; dentro de cada grupo, a parada ha mais tempo (menor
// `atualizado_em`, desempate por id). Sem o segundo criterio a fila voltaria a servir
// sempre a mesma pasta enquanto ninguem a movesse.
function compararBloqueadas(a, b) {
  if (a.causa.caiu !== b.causa.caiu) return a.causa.caiu ? -1 : 1;
  const ta = Date.parse(a.tarefa.atualizado_em), tb = Date.parse(b.tarefa.atualizado_em);
  const va = Number.isFinite(ta) ? ta : Number.POSITIVE_INFINITY, vb = Number.isFinite(tb) ? tb : Number.POSITIVE_INFINITY;
  if (va !== vb) return va - vb;
  return a.tarefa.id < b.tarefa.id ? -1 : a.tarefa.id > b.tarefa.id ? 1 : 0;
}

function porqueDaBloqueada(causa) {
  const op = causa.oportunidade;
  if (!op) return "tarefa bloqueada sem oportunidade no evento de bloqueio (registro anterior a porta 3): trate como bloqueio vigente — decompor ou reescopar; sair do bloqueio e 'contexto_pendente' (reescopada) ou 'cancelada' (decomposta, filhas a substituem)";
  if (causa.ultima_fechou && !causa.anteriores_vivas?.length && causa.pareceres_bloqueantes?.length) return `${op} esta ${causa.estado} e nenhuma outra oportunidade prende esta tarefa, mas ${causa.pareceres_bloqueantes.join(", ")} continua(m) 'aberta' e 'bloqueante': o muro que sobra e de MERITO, e o ato que falta nao e seu. Um 'revisor-critico' distinto do executor fecha o parecer com 'revisao-critica.js resolver --arquivo <parecer> --ator <ele> --motivo <o que mudou no mundo>' — ou 'retirar', se o achado nao procede. Reabrir agora manda a tarefa refazer montagem e execucao para reencontrar o mesmo parecer`;
  if (causa.ultima_fechou && causa.anteriores_vivas?.length && !causa.anteriores_abertas.length) return `${op} esta ${causa.estado}, mas ${causa.anteriores_vivas.map((c) => `${c.id} (${c.estado || "nao localizada"})`).join(", ")}, causa anterior de bloqueio desta tarefa, ainda nao caiu: o portao BLOQUEIO_AINDA_ABERTO nao barra (so barra 'aberta'), mas reabrir agora reencontra o mesmo obstaculo. Decompor ou reescopar, ou esperar a tarefa dessa oportunidade fechar`;
  if (causa.ultima_fechou && causa.anteriores_abertas.length) return `${op} esta ${causa.estado}, mas ${causa.anteriores_abertas.join(", ")} (causa anterior de bloqueio desta tarefa) segue aberta e o portao BLOQUEIO_AINDA_ABERTO barra a saida: decompor ou reescopar; sair para contexto_pendente exige --superar-bloqueio nomeando ${causa.anteriores_abertas.join(", ")}, com --ator e --reason, ou resolver a causa anterior primeiro`;
  if (causa.caiu) return `${op} esta ${causa.estado}: o bloqueio caiu. Reabrir com 'tarefas.js transition --status contexto_pendente --ator <voce> --reason <o que mudou>' (o portao BLOQUEIO_AINDA_ABERTO nao barra OP fechada), ou cancelar/decompor se a premissa mudou`;
  if (causa.estado === "aberta") return `${op} segue aberta: decompor ou reescopar; sair para contexto_pendente exige --superar-bloqueio true com --ator e --reason (portao BLOQUEIO_AINDA_ABERTO de OP-418)`;
  if (causa.estado === "aceita" || causa.estado === "em_tarefa") return `${op} segue ${causa.estado} (tem tarefa a caminho ou em curso): a causa ainda nao caiu. Decompor ou reescopar; o portao BLOQUEIO_AINDA_ABERTO so barra OP 'aberta', entao a saida para contexto_pendente nao exige --superar-bloqueio, mas reabrir agora reencontra o mesmo obstaculo`;
  // T-170: ramo proprio, e a razao e uma frase falsa. Sem ele, `sem_desfecho` caia no `return`
  // final e a ordem dizia "nao foi localizada em research/oportunidades" — a OP esta la e foi
  // lida. Reusar o ramo de `aceita`/`em_tarefa` seria pior ainda: diria "tem tarefa a caminho
  // ou em curso" sobre a oportunidade cujo rotulo AFIRMA que a tarefa terminou e nada resolveu.
  // O bloqueio continua vivo (o estado esta fora de ESTADOS_DE_BLOQUEIO_CAIDO, de proposito) e
  // o que muda e o ato que falta: nao ha ninguem trabalhando nisto para esperar.
  if (causa.estado === "sem_desfecho") return `${op} esta sem_desfecho: a tarefa derivada dela ja terminou e NADA a resolveu, entao a causa deste bloqueio continua de pe e nao ha tarefa a caminho para esperar. O portao BLOQUEIO_AINDA_ABERTO so barra OP 'aberta', entao a saida para contexto_pendente nao exige --superar-bloqueio — mas reabrir sem tratar ${op} reencontra o mesmo obstaculo. O ato que falta e sobre ${op}: refazer (triar de novo com estado 'aberta'), encerrar apontando o que a resolveu, ou recusar com motivo`;
  return `${op} nao foi localizada em research/oportunidades (estado ${causa.estado === null ? "desconhecido" : `'${causa.estado}'`}): trate como bloqueio vigente — decompor ou reescopar; se a OP existir e estiver aberta, sair exige --superar-bloqueio true`;
}

// Z-056: o freio de Z-042 tira o parecer da faixa 7 depois de ATORES_ANTES_DE_ESCALAR atores sem
// transicao — e a faixa 7 e a UNICA que serve parecer bloqueante ao `revisor-critico`, o unico
// papel autorizado a fecha-lo. Medido em `RC-T-159` (2026-09-06): `agente-3` e `agente-1` na visita
// corrente de `bloqueada`, contador = 2, e nenhum critico voltaria a receber o parecer — enquanto
// ele continua `aberta` e continua bloqueando.
//
// A tarefa NAO fica orfa: a faixa 13 a serve ao `diretor`. O defeito e outro, e e circularidade —
// o menu do diretor (decompor, reescopar, `--superar-bloqueio`) nao contem fechar parecer, e
// `DESPERTAR.md` §4 diz-lhe explicitamente que fechar "nao e ato seu". O unico papel que pode
// fechar deixou de ser servido, e o papel que e servido foi mandado nao fechar.
//
// O conserto e ROTEAR em vez de silenciar (forma (a) do item, a menor): a faixa 13 passa a DIZER
// ao diretor que o parecer ficou sem critico elegivel, quem bateu, e que mover a tarefa para fora
// de `bloqueada` zera `tentativasDaVisitaCorrente` e devolve o parecer ao alcance de um critico.
// Nenhuma aresta nova e nenhum estado novo: dois campos na ordem e uma frase no `porque`.
//
// O freio e propriedade da TAREFA, nao do ator que acorda: `atoresQueBateram` conta a visita
// corrente inteira, entao a leitura aqui e a mesma que `pareceresQueTravam` faz na faixa 7. A
// recusa por execucao propria e por-ator e nao entra nisto — ela nao esfomeia ninguem.
function freioDoParecer(tarefasRoot, tarefaId, causa) {
  if (!causa.pareceres_bloqueantes?.length) return null;
  const atores = [...atoresQueBateram(path.resolve(PROJECT_ROOT, tarefasRoot, tarefaId), "bloqueada")];
  if (atores.length < ATORES_ANTES_DE_ESCALAR) return null;
  return { pareceres: causa.pareceres_bloqueantes, atores };
}

// A frase que a forma (a) de Z-056 acrescenta. Vazia quando o freio nao armou: ordem que avisa
// sempre nao avisa nada, e o diretor deixaria de ler o campo em duas rodadas.
function avisoDoFreio(tarefaId, freio) {
  if (!freio) return "";
  return ` ATENCAO, e isto nao esta no menu acima: ${freio.pareceres.join(", ")} ja foi(ram) servido(s) a ${freio.atores.join(", ")} sem fechar, e o freio de Z-042 tirou o parecer da faixa 7 — a UNICA que o serve ao 'revisor-critico', que e o unico papel autorizado a fecha-lo. Enquanto ${tarefaId} ficar parada em 'bloqueada', nenhum critico volta a receber o parecer e ele nao pode ser fechado por ninguem. Mover ${tarefaId} para fora de 'bloqueada' zera a contagem da visita corrente e devolve o parecer ao alcance de um critico na rodada seguinte; se voce reescopar ou decompor, saiba que a contagem do freio — e nao so o merito — e parte do que essa decisao destrava.`;
}

// Z-041: a selecao das bloqueadas virou funcao porque agora ela e servida em DUAS posicoes da
// escada — as de causa caida na faixa 7 (acima do estoque de montagem, senao nunca sao
// alcancadas) e as de causa viva no antigo degrau, agora 13. Os dois filtros (ator do bloqueio
// e OP-378) ficam aqui, uma vez so: duplica-los era o caminho garantido para as duas faixas
// divergirem no dia em que uma das regras mudasse.
//
// `candidatas` vem do inventario ja filtrado por `excluirTarefas` e por `--tarefa`, e nao de um
// `listTasks` novo: a versao anterior relia o disco aqui e ignorava as duas exclusoes, entao um
// subator vinculado a UMA tarefa podia receber outra bloqueada (o que OP-475 existe para
// impedir), e a candidata perdida de OP-112 voltava pela porta dos fundos.
function bloqueadasElegiveis(root, ator, candidatas, recusadas, mapaPareceres = null) {
  return candidatas.filter((t) => {
    if (t.status !== "bloqueada") return false;
    const bloqueio = ultimoBloqueio(root, t.id);
    if (bloqueio?.payload?.ator === ator) {
      recusadas.push({ id: t.id, motivo: `${ator} produziu o bloqueio vigente e nao pode decidir o proprio reescopo como diretor; aguarda ator distinto` });
      return false;
    }
    if (bloqueio?.payload?.oportunidade !== "OP-378") return true;
    recusadas.push({ id: t.id, motivo: "pesquisa nova congelada por OP-378; nao reconsiderar enquanto o passivo operacional estiver priorizado" });
    return false;
  }).map((tarefa) => {
    const causa = causaDoBloqueio(root, tarefa.id, mapaPareceres);
    return { tarefa, causa, freio: freioDoParecer(root, tarefa.id, causa) };
  }).sort(compararBloqueadas);
}

function servirBloqueada(root, ator, recusadas, { tarefa: b, causa, freio = null }) {
  const rotulo = causa.oportunidade
    ? `${causa.oportunidade} ${causa.caiu ? `ja ${causa.estado}` : `(${causa.estado || "estado desconhecido"})`}${causa.anteriores_vivas?.length ? ` com ${causa.anteriores_vivas.map((c) => `${c.id} ainda ${c.estado || "nao localizada"}`).join(", ")}` : ""}`
    : "sem oportunidade registrada";
  return {
    ordem: {
      tarefa: b.id,
      lab: b.lab || null,
      titulo: causa.caiu
        ? `reabrir, cancelar ou decompor ${b.id}, bloqueada por ${rotulo}`
        : `decompor ou reescopar ${b.id}, bloqueada por ${rotulo}`,
      papel: "diretor",
      arquivo_do_papel: arquivoDePapel("diretor"),
      pasta: `${root.split(path.sep).join("/")}/${b.id}`,
      estado_atual: "bloqueada",
      proximo_estado: null,
      oportunidade: causa.oportunidade,
      estado_da_oportunidade: causa.estado,
      bloqueio_caiu: causa.caiu,
      causas_anteriores_abertas: causa.anteriores_abertas || [],
      causas_anteriores_vivas: causa.anteriores_vivas || [],
      pareceres_bloqueantes: causa.pareceres_bloqueantes || [],
      pareceres_sem_critico_elegivel: freio ? freio.pareceres : [],
      atores_que_esgotaram_a_faixa_do_parecer: freio ? freio.atores : [],
      porque: porqueDaBloqueada(causa) + avisoDoFreio(b.id, freio),
      ator,
    },
    recusadas,
  };
}

// DEC-008 §2 item 1 / T-174 E2: a etapa elegivel da frente, servida antes de TODAS as faixas.
// Devolve `null` quando a frente nao tem etapa elegivel para este ator -- e ai o chamador
// registra a recusa e segue para a escada atual, sem nenhuma alteracao nela (nem nesta
// funcao nem em `selecionar`: nao ha contador de vez nem alternancia, so a mesma regra
// aplicada de novo a cada despertar).
//
// Nao ha ramo proprio para os nove estados do array `PRIORIDADE`: a chamada recursiva a
// `selecionar` com `tarefa` fixo reaproveita a MESMA filtragem que o modo vinculado de
// subator ja faz -- separacao, lease, esgotamento, congelamento, parecer ja escrito --, sem
// duplicar nenhuma guarda. Bloqueio e terminal ganham ramo proprio porque o modo vinculado
// devolve `ordem: null` para os dois, pelo comentario que fica logo antes do bloco
// `if (tarefaAlvo) {...}` mais abaixo ("nao procura substituto, lab, bloqueio ou
// oportunidade") -- exatamente a insuficiencia que a revisao adversarial da proposta mediu
// nos achados B2 e M1.
function servirEtapaDaFrente(root, ator, frente, tarefaFrente, recusadas, options) {
  const dirFrente = path.resolve(PROJECT_ROOT, root, tarefaFrente.id);

  if (TERMINAL.has(tarefaFrente.status)) {
    if (!frente.lab) {
      registrarRecusa(dirFrente, ator, tarefaFrente.status);
      recusadas.push({ id: tarefaFrente.id, motivo: `frente terminal em '${tarefaFrente.status}' sem lab declarado em piloto-frente-admitida.md; sem etapa elegivel` });
      return null;
    }
    const lab = lerLabs().find((l) => l.id === frente.lab);
    if (!lab) {
      registrarRecusa(dirFrente, ator, tarefaFrente.status);
      recusadas.push({ id: frente.lab, motivo: `lab '${frente.lab}' da frente nao encontrado; sem etapa elegivel` });
      return null;
    }
    const ordem = {
      tarefa: tarefaFrente.id,
      lab: lab.id,
      titulo: `dirigir ${lab.id}: decisao de continuidade do piloto de frente cientifica (${tarefaFrente.id} terminal)`,
      papel: "diretor",
      arquivo_do_papel: arquivoDePapel("diretor"),
      pasta: path.dirname(lab.arquivo),
      estado_atual: lab.estado_lab,
      proximo_estado: null,
      frente: true,
      // Servida "mesmo que o lab tenha outras tarefas vivas" (E2): ao contrario da faixa
      // generica de lab orfao, esta nao passa por `semTarefaViva` -- a frente e servida pela
      // decisao de continuidade do piloto, nao pela ausencia de outro trabalho no lab.
      porque: `${tarefaFrente.id}, tarefa da frente admitida, terminou em '${tarefaFrente.status}'; esta e a decisao de continuidade do piloto (DEC-008 §2 item 1), servida antes de todas as faixas enquanto o arquivo da frente existir`,
      ator,
    };
    anotarPiloto(ordem, dirFrente, { ator, estado: tarefaFrente.status, papel: ordem.papel });
    return { ordem, recusadas };
  }

  if (tarefaFrente.status === "bloqueada") {
    // `mapaPareceres` omitido (null): a frente bloqueada e caso raro dentro de uma rodada, e
    // `bloqueadasElegiveis`/`causaDoBloqueio` ja tem o caminho de leitura direta para quando
    // nao ha mapa pronto (comentario acima de `causaDoBloqueio`). Nao vale hoisting so por
    // isto: a escada normal continua com sua propria varredura preguicosa, sem mudanca.
    const elegiveis = bloqueadasElegiveis(root, ator, [tarefaFrente], recusadas);
    if (!elegiveis.length) {
      // `bloqueadasElegiveis` ja registrou o motivo em `recusadas` (ator produziu o proprio
      // bloqueio, ou OP-378). Falta so a persistencia em tentativas.jsonl, que ela nao faz.
      registrarRecusa(dirFrente, ator, tarefaFrente.status);
      return null;
    }
    const resultado = servirBloqueada(root, ator, recusadas, elegiveis[0]);
    resultado.ordem.frente = true;
    anotarPiloto(resultado.ordem, dirFrente, { ator, estado: tarefaFrente.status, papel: resultado.ordem.papel });
    return resultado;
  }

  const resultado = selecionar(root, ator, { ...options, tarefa: tarefaFrente.id });
  if (!resultado.ordem) {
    for (const r of resultado.recusadas) if (!recusadas.includes(r)) recusadas.push(r);
    registrarRecusa(dirFrente, ator, tarefaFrente.status);
    return null;
  }
  resultado.ordem.frente = true;
  anotarPiloto(resultado.ordem, dirFrente, { ator, estado: resultado.ordem.estado_atual, papel: resultado.ordem.papel });
  for (const r of resultado.recusadas) if (!recusadas.includes(r)) recusadas.push(r);
  return { ordem: resultado.ordem, recusadas };
}

// Z-045 (OP-566, ordem do dono em 2026-09-02): o degrau que faltava.
//
// Medido: 14 das 18 tarefas em `bloqueada` estao presas por parecer de merito `bloqueante` ainda
// `aberta`, e NENHUM degrau da escada servia um parecer aberto. Os dois degraus de critico que
// existem sao sobre entrega esperando julgamento; nenhum e sobre julgamento esperando fechamento.
// O ato existia na ferramenta (`revisao-critica.js resolver`/`retirar`) e nao existia para quem o
// executaria: o arquivo do papel nao o mencionava.
//
// RECORTE, e ele e o ponto: serve so parecer que TRAVA TAREFA VIVA em `bloqueada` — 14 hoje, nao
// os 103 abertos. Dos outros 89, 58 apontam para tarefa ja terminal e 24 sao varredura do legado
// de um dia so: nao travam nada, e servi-los faria deste degrau um mutirao que come a escada por
// semanas. Passivo sem bloqueio continua no relatorio da retrospectiva, que e onde ele mora.
//
// SEPARACAO (criterio (a) de OP-566): quem EXECUTOU a entrega julgada nao fecha o parecer contra o
// proprio trabalho. O AUTOR do parecer pode, e a norma autoriza isso explicitamente — retirar a
// propria critica nao e aprovar o proprio trabalho, e o contrario: remove a propria alavanca. Ver
// FLUXO.md, secao do degrau 7.
function pareceresQueTravam(root, ator, recusadas, candidatas, mapaPareceres, raizPareceres) {
  const bloqueadas = candidatas.filter((t) => t.status === "bloqueada");
  const saida = [];
  for (const tarefa of bloqueadas) {
    for (const parecer of mapaPareceres.get(tarefa.id) || []) {
      // A raiz e a MESMA com que `bloqueios()` montou o mapa (`parecer.arquivo` e relativo a ela),
      // e nao `PROJECT_ROOT`: com `--root` de teste os dois divergem, e juntar com o errado
      // procurava o parecer da fixture dentro do repositorio real. Ilegivel nao derruba a escada:
      // sem o autor a ordem sai igual, so sem dizer quem escreveu.
      let meta = {};
      try { meta = parseMarkdownFile(path.join(raizPareceres, parecer.arquivo)).metadata || {}; }
      catch (erro) { recusadas.push({ id: parecer.id, motivo: `parecer ilegivel (${erro.code || erro.message}); servido sem o nome do autor` }); }
      // O executor da entrega julgada nao limpa achado contra o proprio trabalho.
      // Montagem em curso conta como execucao: quem esta montando a tarefa e o executor dela,
      // mesmo antes de assinar `contexto_pronto` (a fixture de teste para em `montando_contexto`, e
      // e onde varias bloqueadas reais tambem param).
      const executores = [].concat(tarefa.ator_entrega || []).concat(tarefa.ator_montagem || []).concat(tarefa.ator_montagem_em_curso || []);
      if (executores.includes(ator)) {
        recusadas.push({ id: parecer.id, motivo: `${ator} executou ${tarefa.id} e nao fecha parecer contra a propria entrega; aguarda ator distinto` });
        continue;
      }
      const dirTarefa = path.resolve(PROJECT_ROOT, root, tarefa.id);
      const bateram = atoresQueBateram(dirTarefa, "bloqueada");
      if (bateram.size >= ATORES_ANTES_DE_ESCALAR) {
        recusadas.push({ id: parecer.id, motivo: `${[...bateram].join(", ")} receberam ${tarefa.id} sem que o parecer fechasse; sai do degrau para nao esfomear a fila` });
        continue;
      }
      saida.push({ tarefa, parecer, autor: meta.ator || null });
    }
  }
  // A parada ha mais tempo primeiro, como o resto da escada.
  return saida.sort((a, b) => String(a.tarefa.atualizado_em).localeCompare(String(b.tarefa.atualizado_em)));
}

function servirParecerQueTrava(root, ator, recusadas, { tarefa, parecer, autor }) {
  const resultado = {
    ordem: {
      tarefa: tarefa.id,
      lab: tarefa.lab || null,
      titulo: `fechar ${parecer.id}, que trava ${tarefa.id} em 'bloqueada'`,
      papel: "revisor-critico",
      arquivo_do_papel: arquivoDePapel("revisor-critico"),
      pasta: `${root.split(path.sep).join("/")}/${tarefa.id}`,
      estado_atual: "bloqueada",
      proximo_estado: null,
      parecer: parecer.arquivo,
      parecer_id: parecer.id,
      parecer_autor: autor,
      porque: `${parecer.id} esta 'aberta' e 'bloqueante' contra ${tarefa.id}, e enquanto estiver a tarefa nao sai de 'bloqueada' — o portao PARECER_BLOQUEANTE_ABERTO a barra em 'em_conformidade'. O ato e SEU e tem duas portas, nao tres: 'node research/ferramentas/revisao-critica.js resolver --arquivo ${parecer.arquivo} --ator ${ator} --motivo "<o que mudou no mundo>"' quando o achado caiu, ou '... retirar --arquivo ${parecer.arquivo} --ator ${ator} --motivo "<por que o achado nao procede>"' quando ele nao procede. Nao reabra a tarefa: fechado o parecer, a causa cai e a faixa seguinte a serve ao diretor na rodada seguinte.`,
      ator,
    },
    recusadas,
  };
  if (!autor) resultado.ordem.porque = "AUTOR DESCONHECIDO: o parecer nao informa ator; a condicao de autoria de revisor-critico §13 nao pode ser conferida. Nao presuma autoria pela pessoa que citou ou bloqueou a tarefa; reconcilie a proveniencia antes de invocar permissao de fechar parecer proprio. " + resultado.ordem.porque;
  return resultado;
}

function servirEscalada(root, ator, recusadas, m) {
  // Alocado UMA vez, aqui, e usado tanto no campo quanto na frase — se o `porque` e o campo
  // pudessem divergir, o pai teria de escolher entre os dois e voltariamos ao chute.
  const subator = m.esgotada ? nomearSubator(root, ator) : null;
  return {
    ordem: {
      tarefa: m.tarefa.id,
      lab: m.tarefa.lab || null,
      titulo: m.esgotada
        ? `gerar subator para ${m.tarefa.id}, sem ator elegivel em '${m.tarefa.status}'`
        : `decompor, reescopar ou bloquear ${m.tarefa.id}, emparedada em '${m.tarefa.status}'`,
      papel: "diretor",
      arquivo_do_papel: arquivoDePapel("diretor"),
      pasta: `${root.split(path.sep).join("/")}/${m.tarefa.id}`,
      estado_atual: m.tarefa.status,
      proximo_estado: null,
      tipo_ordem: "escalada_esgotamento",
      // OP-462/OP-463, 2026-08-26: esta string mandava "reescopar, decompor em filhas, ou
      // 'bloqueada'", e as tres foram medidas erradas para a faixa de ESGOTAMENTO. Reescopar
      // fabrica trabalho (o merito ja foi julgado) e barra MAIS atores, agravando a causa;
      // `cancelada` descarta entrega completa; e `NEXT.bloqueada` = {contexto_pendente,
      // cancelada} nao contem `concluida`, entao bloquear GASTA a unica saida barata que
      // ainda existia. Um quadro esgotado nao tem defeito de tarefa: falta ator. Por isso a
      // ordem agora manda gerar um subator (DESPERTAR.md 5.6) e so cai nas outras saidas se
      // o proprio subator recusar. As tres saidas antigas seguem descritas para a faixa de
      // MURO, que e outra coisa e continua sendo problema de escopo.
      porque: m.esgotada
        ? (subator
          ? `${m.bateram.join(", ")} estao barrados por separacao em '${m.tarefa.status}' e nao sobrou ator elegivel: falta ATOR, nao falta trabalho. Gere um subator (FLUXO.md 2.1) e desperte-o com --ator ${subator} --tarefa ${m.tarefa.id} --reservar — este nome e esta tarefa, exatamente, sem escolher substituto: o nome e o proximo livre no ledger, e reusar nome ja gasto funde dois contextos sob uma identidade. Entregue a ele so a identidade, a pasta e o papel — nunca o veredito nem a prova escolhida — e deixe que ele meca e decida. Se ele recusar, a recusa vale e a rodada termina; nao gere outro para conseguir outra resposta`
          : `${m.bateram.join(", ")} estao barrados por separacao em '${m.tarefa.status}' e nao sobrou ator elegivel, MAS voce e um subator e a profundidade e 1 (FLUXO.md 2.1): voce nao cunha juiz novo. Faca o que FLUXO.md 5 manda — registre a oportunidade e bloqueie a tarefa`)
        : `${m.bateram.join(", ")} receberam esta ordem em '${m.tarefa.status}' e o estado nao mudou: um terceiro executor produziria a terceira confirmacao do mesmo bloqueio. Saidas: reescopar, decompor em filhas, ou 'bloqueada' com --oportunidade`,
      // O nome ja alocado, fora da prosa, para quem le a ordem como dado e nao como texto.
      // Ausente (null) quando o pai nao pode gerar subator — ver `nomearSubator`.
      subator,
      ator,
      // Z-017, 2026-08-27: esta linha faltava, e a faixa de escalada saia com `oportunidades`
      // E `oportunidades_omitidas` ausentes — corte de 100%, em silencio. DESPERTAR.md proibe
      // as duas coisas: a secao 2 manda ler os achados que alcancam a ordem, e a secao do teto
      // diz que o corte "nunca e silencioso, pela mesma razao que um bundle truncado e
      // proibido: produz trabalho que parece completo e nao e".
      //
      // Doia mais aqui que no caminho normal. O `papel` desta faixa e literal "diretor" (acima),
      // e `papel_alvo: diretor` e justamente o canal de achado sobre o PROCESSO — o tipo que uma
      // escalada recebe. Medido no dia do conserto: 41 abertas para `diretor`, entre elas a
      // `OP-475`, que descreve o defeito de roteamento desta mesma faixa e nao alcancava o
      // agente que a recebia.
      ...oportunidadesDaOrdemComTeto("diretor", path.resolve(PROJECT_ROOT, root, m.tarefa.id)),
    },
    recusadas,
  };
}

// Selecao. Devolve a primeira tarefa atendivel na ordem de prioridade, mais o motivo pelo
// qual as que ficaram para tras ficaram — silencio aqui viraria "nao ha trabalho" quando na
// verdade ha trabalho bloqueado, que sao coisas opostas.
function selecionar(root, ator, options = {}) {
  const tarefaAlvo = options.tarefa ? String(options.tarefa).trim() : null;
  // Uso interno de `despertar`: quando uma agenda perde a corrida entre selecionar e
  // reservar, a candidata perdida nao pode voltar imediatamente sob o estado novo. Sem
  // esta exclusao a "segunda selecao" serviria a mesma pasta outra vez (agora no degrau de
  // julgamento seguinte) e continuaria escondendo o restante da fila. (OP-112)
  const excluidas = new Set([].concat(options.excluirTarefas || []).map(String));
  const inventario = listTasks(root);
  const todas = (tarefaAlvo ? inventario.filter((t) => t.id === tarefaAlvo) : inventario)
    .filter((t) => !excluidas.has(t.id));
  const recusadas = [];

  // OP-475/OP-497/OP-498: o subator nasce por causa de UMA tarefa nomeada. Sem este filtro,
  // ele entrava na fila geral, trabalhava em outra tarefa e deixava intacta a que motivou a
  // cunhagem. Alvo inexistente falha como diagnostico, sem cair silenciosamente na fila geral.
  if (tarefaAlvo && !todas.length) {
    return { ordem: null, recusadas: [{ id: tarefaAlvo, motivo: "tarefa vinculada ao subator nao existe nesta raiz" }] };
  }

  // DEC-008 §2 item 1 / T-174: a etapa elegivel da frente admitida vem antes de TUDO,
  // inclusive da zeladoria -- excecao unica registrada em `DESPERTAR.md` §4. Fora do modo
  // vinculado de subator (`tarefaAlvo`): esse modo ja serve uma tarefa fixa por outro motivo
  // (esgotamento, DESPERTAR.md §5.6), e a chamada recursiva que `servirEtapaDaFrente` faz
  // usaria o mesmo mecanismo para outra tarefa -- as duas nao se combinam nesta decisao.
  // `todas`, nao `inventario`: uma frente cuja tarefa acabou de perder uma corrida de
  // reserva (OP-112, `excluirTarefas`) nao deve ser re-oferecida na mesma chamada.
  if (!tarefaAlvo) {
    const frente = frenteAdmitida(root);
    const tarefaFrente = frente && todas.find((t) => t.id === frente.tarefa);
    if (tarefaFrente) {
      const servida = servirEtapaDaFrente(root, ator, frente, tarefaFrente, recusadas, options);
      if (servida) return servida;
    }
  }

  // ZELADORIA, e ela vem ANTES de tudo — inclusive de entrega esperando revisao. A posicao
  // contraria a regra que ordena o resto da escada ("fechar o que ja foi pago vem antes"), e a
  // excecao e deliberada.
  //
  // A fila de zeladoria tem uma propriedade que nenhuma outra tem: **termina toda rodada em
  // zero**. Isso nao e meta, e definicao — o `zelador` leva todos os itens e fecha cada um por
  // `resolver` ou `promover`. Uma faixa mais baixa tornaria a propriedade indefensavel: com 27
  // tarefas vivas medidas em 2026-08-26, a faixa nunca seria alcancada, a fila acumularia, e a
  // regra viraria enfeite.
  //
  // O custo e limitado e pago uma vez: UMA rodada por lote de chegada, nao uma por item. O
  // custo de nao fazer e ilimitado — foi assim que a fila de oportunidades chegou a 240
  // abertas com 238 sem decisao, que e o defeito que criou este papel.
  // A raiz da fila vem de `root`, nao do diretorio real. Sem isto todo teste que se isola com
  // `--root` continuava lendo a fila viva do repositorio, e UM item aberto derrubava 22 dos 107
  // testes de operacao — o instrumento com que se mede qualquer outra regressao.
  //
  // O `try/catch` segue `registrarTentativa`: telemetria e fila nunca devem impedir a ordem de
  // sair. Medido antes da guarda: um diretorio chamado `Z-999-....md` dentro da pasta fazia
  // `[DESPERTAR] EISDIR` e nenhum ator recebia ordem nenhuma.
  let zeladoriaAbertas = [];
  try {
    const raizZeladoria = path.resolve(PROJECT_ROOT, root, "..", "zeladoria");
    zeladoriaAbertas = listarZeladoria({ raiz: raizZeladoria }).filter((z) => z.estado === "aberta");
  } catch (error) {
    console.error(`[DESPERTAR] fila de zeladoria ilegivel, seguindo sem ela: ${error.message}`);
  }
  if (!tarefaAlvo && !options.ignorarZeladoria && zeladoriaAbertas.length) {
    return {
      ordem: {
        tarefa: null,
        titulo: `drenar a fila de zeladoria: ${zeladoriaAbertas.length} item(ns) aberto(s)`,
        papel: "zelador",
        arquivo_do_papel: arquivoDePapel("zelador"),
        pasta: "research/zeladoria",
        estado_atual: null,
        proximo_estado: null,
        porque: "a fila de zeladoria termina toda rodada em zero; leve TODOS os itens, nao escolha quantos. Cada um sai por 'zeladoria.js resolver' ou 'zeladoria.js promover' — nao ha terceira porta",
        itens: zeladoriaAbertas.map((z) => ({ id: z.id, alvo: z.alvo, arquivo: z.arquivo })),
        ator,
      },
      recusadas,
    };
  }

  const pesquisaCongelada = congelamentoPesquisaAtivo(root);
  const agora = options.agora ? Date.parse(options.agora) : Date.now();
  // Z-041, faixa 7 — POSICAO E A REGRA INTEIRA. Tarefa `bloqueada` cuja causa ja caiu e
  // trabalho pago e parado: reabri-la custa UMA transicao, e `tarefas.js` ja nao a barra
  // (BLOQUEIO_AINDA_ABERTO so barra OP `aberta`). Ela entra DEPOIS dos quatro degraus de
  // julgamento e das duas retomadas de lease — que fecham trabalho a um passo do fim, com
  // mediana de 1,5h — e ANTES do estoque de montagem, que e onde a tarefa reaberta vai cair.
  //
  // Abaixo daqui a faixa nao existe na pratica: era o degrau 12, e com 21 tarefas nos estados
  // 1-10 ele nao foi alcancado NENHUMA vez desde 2026-08-31; das 75 saidas de `bloqueada` na
  // historia, 66 vieram de sessoes que escolhem a tarefa direto, fora da escada. Acima daqui
  // ela passaria na frente de entrega esperando julgamento, e a regra da escada e fechar o que
  // esta a um passo do fim primeiro.
  //
  // Ordem do dono em 2026-09-01 (`Z-041`). O degrau das bloqueadas com causa VIVA continua
  // onde estava, agora numerado 13: la o ato e decidir, aqui e so reabrir.
  // Z-042: UMA varredura de pareceres por rodada, preguicosa — so paga quando ha bloqueada na
  // fila. Antes era uma por tarefa bloqueada, dentro de `causaDoBloqueio`, ate 32 por rodada.
  let mapaPareceres = null;
  const pareceresDaRodada = () => {
    if (!mapaPareceres) mapaPareceres = pareceresBloqueantesPorAlvo(path.resolve(PROJECT_ROOT, root, "..", ".."));
    return mapaPareceres;
  };
  let faixaCaidaAvaliada = false;
  for (const faixa of PRIORIDADE) {
    // `!tarefaAlvo`: o modo vinculado nao procura bloqueio (OP-475). A faixa 7 mora DENTRO do
    // laco, entao a guarda que protege o rodape nao a alcanca, e sem esta linha um subator
    // cunhado para um degrau especifico recebia ordem de diretor (Z-042).
    if (!tarefaAlvo && !faixaCaidaAvaliada && faixa.estado === "contexto_pronto") {
      faixaCaidaAvaliada = true;
      // Z-045, degrau 7 — ANTES da faixa de bloqueio caido, e a adjacencia e deliberada: fechar o
      // parecer faz a causa cair, e a faixa seguinte reabre a tarefa. Os dois formam a cadeia.
      // Depois dos quatro degraus de julgamento e das duas retomadas de lease, porque julgamento
      // NOVO tem precedencia sobre fechamento de julgamento velho (criterio (b) de OP-566).
      const travando = pareceresQueTravam(root, ator, recusadas, todas, pareceresDaRodada(), path.resolve(PROJECT_ROOT, root, "..", ".."));
      if (travando.length) return servirParecerQueTrava(root, ator, recusadas, travando[0]);
      // Z-042, FOME: a ordem de bloqueio nao pega lease, nao muda estado e nao grava recusa —
      // nada expira e nada escala. Enquanto a faixa era o degrau 12 isso custava zero, porque
      // nada ficava atras dela; em 7 ela tem a fila de montagem inteira atras, e 8 rodadas
      // medidas com 8 atores distintos serviram todas a MESMA pasta. O freio reusa a telemetria
      // que `registrarTentativa` ja grava: servida a ATORES_ANTES_DE_ESCALAR atores distintos
      // sem que a tarefa ande, ela sai da faixa barata e a rodada segue para a montagem. Ela nao
      // some — continua servivel no degrau 13, onde o ato e decidir.
      const caidas = bloqueadasElegiveis(root, ator, todas, recusadas, pareceresDaRodada()).filter((b) => b.causa.caiu);
      const servivel = caidas.find(({ tarefa }) => {
        const bateram = atoresQueBateram(path.resolve(PROJECT_ROOT, root, tarefa.id), "bloqueada");
        if (bateram.size < ATORES_ANTES_DE_ESCALAR) return true;
        recusadas.push({ id: tarefa.id, motivo: `${[...bateram].join(", ")} receberam a faixa de bloqueio caido e a tarefa nao andou; sai da faixa para nao esfomear a fila e continua servivel no degrau de bloqueio` });
        return false;
      });
      if (servivel) return servirBloqueada(root, ator, recusadas, servivel);
    }
    const candidatas = todas
      .filter((t) => t.status === faixa.estado)
      .sort((a, b) => prioridadeEfetiva(a, agora) - prioridadeEfetiva(b, agora)
        || String(a.atualizado_em).localeCompare(String(b.atualizado_em)));
    for (const tarefa of candidatas) {
      const dirTarefa = path.resolve(PROJECT_ROOT, root, tarefa.id);
      // OP-434: o congelamento vale tambem para o estoque que ja existia. Ausencia de
      // `classe` e o formato legado de pesquisa, igual ao default de `createTask` e ao
      // portao de admissao em `propor.js`. Plataforma e migracao continuam serviveis.
      if (pesquisaCongelada && String(tarefa.classe || "pesquisa") === "pesquisa") {
        recusadas.push({ id: tarefa.id, motivo: "tarefa de pesquisa congelada por OP-378; despacho preservado para plataforma, migracao e consertos operacionais" });
        continue;
      }
      // OP-404: esgotamento e diferente de muro. O muro e reativo -- custa
      // ATORES_ANTES_DE_ESCALAR ciclos servidos em vao. O esgotamento e provavel na hora:
      // quando N atores distintos ja foram BARRADOS por separacao neste mesmo estado, a
      // tarefa nao esta lenta, esta sem quem a mova, e esperar mais rodadas espera por algo
      // que nao vai chegar (os barrados nem chegam a gastar ciclo, entao `bateram` nao cresce).
      // A saida existe e ja e legal: `em_conformidade -> bloqueada` esta em NEXT, e
      // `bloqueada` fica fora de EXIGEM_ATOR, entao a separacao nao a barra. O que faltava
      // era alguem SABER que ela precisa ser usada.
      // O esgotamento so vale contra QUEM ESTA PEDINDO. Enquanto este teste ficou no topo do
      // laco, dois julgadores apenas ACORDANDO e sendo barrados tiravam a tarefa da fila de
      // todo mundo — inclusive do executor elegivel, que recebia "sem ator elegivel" sendo
      // ele proprio o ator elegivel. Antes da aposentadoria do montador isso era inalcancavel
      // nas faixas de montagem, que nao gravavam recusa; agora esta armado exatamente sobre o
      // passivo. O ator corrente tem de estar entre os barrados para a tarefa ser declarada
      // esgotada, e por isso a decisao desce para depois dos filtros de elegibilidade.
      const barrados = atoresBarrados(dirTarefa, tarefa.status);
      // Z-019: ha uma faixa cujo conjunto elegivel e um SINGLETON, e o teste de esgotamento
      // nao sabia disso. Em `contexto_pronto` so o montador pode reivindicar — decidido por
      // codigo nos dois lados (o filtro logo abaixo, e a recusa
      // `contexto_pronto -> reivindicada` de `tarefas.js`). Como nenhum dos barrados jamais
      // poderia ter sido elegivel, `esgotada` virava verdadeiro sem que o unico ator
      // elegivel tivesse sido sequer consultado, e a ordem servida prescrevia o unico
      // remedio que NAO pode funcionar: um subator recem-cunhado nunca e o montador.
      //
      // Medido em T-119, 2026-08-27: duas recusas em `contexto_pronto` (`sub-agente-1-j`,
      // `agente-2`) serviram a `agente-2` a ordem "gerar subator para T-119, sem ator
      // elegivel em 'contexto_pronto'". O subator `sub-agente-2-d` foi cunhado, rodou, e a
      // transicao devolveu `[SEPARACAO_VIOLADA] agente-1 montou e assinou este bundle`.
      // `agente-1` nunca tinha sido consultado nesta tarefa — nao esta barrado e nao aparece
      // em `tentativas.jsonl`. Custo por ocorrencia: duas rodadas gastas, um nome de subator
      // queimado no ledger, e a tarefa parada no mesmo estado.
      //
      // Uma faixa singleton so esgota quando esse unico ator esta barrado.
      const unicoElegivel = faixa.estado === "contexto_pronto" ? tarefa.ator_montagem : null;
      const esgotada = !tarefaAlvo && barrados.size >= ATORES_ANTES_DE_ESCALAR && barrados.has(ator)
        && (!unicoElegivel || barrados.has(unicoElegivel));
      if (esgotada) {
        recusadas.push({ id: tarefa.id, motivo: `${[...barrados].join(", ")} foram barrados por separacao em '${tarefa.status}': sem ator elegivel (esgotamento)` });
        // OP-453: esgotamento ja prova que este ator nao pode executar a aresta. Deixar a
        // ordem para depois da fila servivel matava a escalada enquanto houvesse trabalho
        // novo. O muro comum continua acumulado e servido somente no fim da selecao.
        return servirEscalada(root, ator, recusadas, { tarefa, bateram: [...barrados], esgotada: true });
      }
      if (tarefa.lease && !options.ignorarLease) {
        recusadas.push({ id: tarefa.id, motivo: `lease viva ate ${tarefa.lease.expira_em} (owner ${tarefa.lease.owner})` });
        continue;
      }
      // OP-358: veredito nao muda estado ao reservar, mas ainda e trabalho em curso. Uma
      // lease separada marca posse sem afirmar aprovacao. O mesmo ator pode retomar a ordem;
      // outro segue a fila. A aquisicao atomica acontece em `despertar`, depois da selecao.
      const leaseVeredito = leaseVereditoAtiva(root, tarefa, agora);
      if (leaseVeredito && leaseVeredito.owner !== ator && !options.ignorarLease) {
        recusadas.push({ id: tarefa.id, motivo: `veredito em curso por ${leaseVeredito.owner} ate ${leaseVeredito.expiresAt}; reservar nao julga, apenas impede trabalho duplicado` });
        continue;
      }
      // OP-222: `montando_contexto` nao usa claim lease, mas a entrada na faixa ja grava o
      // ator. Um segundo ator nao pode receber a mesma pasta em montagem; o ator original
      // continua elegivel para retomar depois de uma interrupcao.
      const retomadaMontagemExpirada = faixa.estado === "montando_contexto"
        && Boolean(tarefa.ator_montagem_em_curso) && !montagemViva(tarefa, agora);
      if (faixa.estado === "montando_contexto" && !retomadaMontagemExpirada && montagemViva(tarefa, agora) && tarefa.ator_montagem_em_curso !== ator) {
        recusadas.push({ id: tarefa.id, motivo: `montagem em curso por ${tarefa.ator_montagem_em_curso} desde ${tarefa.inicio_montagem_em_curso || "data desconhecida"}; ${ator} nao pode montar concorrentemente a mesma tarefa. A posse expira em ${MONTAGEM_TTL_MS / 3600000}h e a pasta volta a ser oferecida` });
        // `registrarRecusa` faltava aqui, e era a UNICA das cinco recusas vizinhas sem ele.
        // A consequencia media: `montando_contexto` nao usa claim lease, entao nao ha
        // expiracao que devolva a tarefa; sem recusa gravada, `atoresBarrados` fica em zero e
        // o esgotamento nunca dispara; e a tarefa nao e servida a ninguem, para sempre. T-078
        // ficou orfa assim em 2026-08-25, que e a livelock de `montando_contexto` que T-001
        // produziu e `bloqueada` existe para impedir, reentrando por outra porta.
        registrarRecusa(dirTarefa, ator, tarefa.status);
        continue;
      }
      // A separacao e verificada AQUI, na selecao, e nao so na transicao. Entregar a tarefa
      // ao proprio executor e depois recusar a transicao desperdicaria o ciclo inteiro.
      if (JULGAMENTO.has(faixa.estado) && envolve(tarefa.ator_entrega, ator)) {
        recusadas.push({ id: tarefa.id, motivo: `${ator} entregou esta tarefa e nao pode julga-la; aguarda ator distinto` });
        registrarRecusa(dirTarefa, ator, tarefa.status);
        continue;
      }
      // A montagem entrou nesta lista quando deixou de ser papel: quem esta barrado de
      // executar tambem esta barrado de escolher as fontes com que a execucao sera feita.
      // A colisao com `ator_montagem` saiu junto — montar e executar sao agora o mesmo ator
      // por desenho, e barrar isso deixaria toda tarefa sem quem a movesse.
      if (FAIXAS_DE_EXECUCAO.has(faixa.estado)) {
        const colisoes = [
          ["ator_revisao", tarefa.ator_revisao],
          ["ator_merito", tarefa.ator_merito],
          ["ator_bloqueio_merito", tarefa.ator_bloqueio_merito],
          ["ator_devolucao", tarefa.ator_devolucao],
        ].filter(([, valor]) => envolve(valor, ator)).map(([campo]) => campo);
        if (colisoes.length) {
          recusadas.push({ id: tarefa.id, motivo: `${ator} julgou esta tarefa e nao pode executar o proprio veredito; colisao em ${colisoes.join(", ")}; aguarda executor ou outro ator` });
          registrarRecusa(dirTarefa, ator, tarefa.status);
          continue;
        }
      }
      // OP-460: depois das exclusoes de julgamento, a continuidade da etapa 0. Esta ordem
      // preserva o diagnostico mais especifico (`ator_revisao`) quando as duas guardas
      // valem, sem permitir que outro executor herde um contexto escolhido pelo montador.
      if (faixa.estado === "contexto_pronto" && tarefa.ator_montagem && tarefa.ator_montagem !== ator) {
        recusadas.push({ id: tarefa.id, motivo: `bundle montado e assinado por ${tarefa.ator_montagem}; a etapa 0 pertence ao mesmo ator que executa, e ${ator} nao pode reivindicar contexto escolhido por outro` });
        registrarRecusa(dirTarefa, ator, tarefa.status);
        continue;
      }
      // O integrador tambem nao pode ser o critico: entregar-lhe a tarefa e recusar a
      // transicao depois gastaria o ciclo inteiro por nada.
      // Os DOIS degraus de merito contam, nao so o primeiro: quem entra em `em_revisao` abre o
      // parecer, quem fecha `em_revisao -> em_conformidade` afirma que o merito esta julgado, e
      // nem sempre sao o mesmo ator. Medido em T-069 (OP-219): agente-3 abriu, agente-1 fechou,
      // e o despertar seguinte ofereceu `revisor-integrador` a agente-1 — um ator nos dois eixos.
      if (faixa.estado === "em_conformidade" && (envolve(tarefa.ator_revisao, ator) || envolve(tarefa.ator_merito, ator))) {
        recusadas.push({ id: tarefa.id, motivo: `${ator} julgou o merito desta tarefa (abriu ou fechou o degrau em_revisao) e nao pode atestar a conformidade; aguarda terceiro ator` });
        registrarRecusa(dirTarefa, ator, tarefa.status);
        continue;
      }
      // Mesma economia dos filtros acima: quem devolveu (integrador) e quem deu o parecer
      // (critico) nao consertam o que julgaram, e recusar aqui evita gastar a rodada para
      // estourar na transicao. O EXECUTOR ORIGINAL nao e recusado — retomar o proprio conserto
      // e exatamente o que esta faixa existe para permitir.
      // E a volta SEGUINTE a devolucao: consertada e reentregue, a tarefa reabre a cadeia de
      // julgamento, e quem devolveu como integrador nao pode receber a ordem de critico.
      // `DESPERTAR.md` secao 1 ja dizia isso; o filtro nao existia, e o efeito foi medido em
      // T-040, T-050 e T-062 — tres atores, tres tarefas, todos servidos como `revisor-critico`
      // da entrega que eles mesmos tinham devolvido, todos parando a mao e bloqueando (OP-111
      // peca 1, OP-169). As duas faixas sao as do papel `revisor-critico`; `em_conformidade`
      // fica de fora de proposito, porque ali o papel servido e o de INTEGRADOR e continuar
      // integrando a mesma tarefa e o certo.
      if ((faixa.estado === "resultado_entregue" || faixa.estado === "em_revisao") && envolve(tarefa.ator_devolucao, ator)) {
        recusadas.push({ id: tarefa.id, motivo: `${ator} devolveu esta tarefa por defeito formal e nao pode dar o parecer de merito da volta seguinte; aguarda ator distinto` });
        registrarRecusa(dirTarefa, ator, tarefa.status);
        continue;
      }
      // OP-514: duas ordens servidas sem transicao sao HISTORICO, nao prova de bloqueio.
      // Neste ponto o ator corrente ja atravessou lease, posse e todas as guardas de
      // separacao do seletor. Esconder a ordem normal por causa de tentativas anteriores
      // fazia uma tarefa legal sair apenas como escalada de diretor. O esgotamento acima e
      // a rota que prova falta de ator; este contador continua visivel na ordem para
      // diagnostico, mas nao vence uma aresta atualmente servivel.
      const ocorrencias = tentativasDaVisitaCorrente(dirTarefa, tarefa.status).filter((t) => !t.recusa);
      const bateram = new Set(ocorrencias.map((t) => t.ator));
      // OP-625: um ator servido duas vezes tambem precisa aparecer na telemetria.
      // Isto nao altera a elegibilidade nem o muro de escalada.
      const tentativasSemProgresso = ocorrencias.length >= ATORES_ANTES_DE_ESCALAR ? [...bateram] : [];

      const papel = faixa.papel(tarefa);
      // Parecer JA ESCRITO muda o que a ordem pede. Medido em 2026-08-15 (OP-083): `T-040`
      // estava em `resultado_entregue` com `RC-T-040` ja emitido, e o despertar servia
      // "entrega aguardando parecer de merito" a tres atores seguidos — a fila oferecia
      // trabalho feito, e as tres agendas paravam na mesma entrega sem que nenhuma soubesse
      // que o parecer existia. O ato que falta nao e revisar: e FECHAR a revisao.
      const raizPareceres = path.resolve(PROJECT_ROOT, root, "..");
      const jaEscritos = papel === "revisor-critico"
        ? pareceresEm(raizPareceres, tarefa.id).filter((p) => p.estado === "aberta" && p.corpo_escrito)
        : [];
      // OP-244: existencia nao e vigencia. Medido em T-046 (2026-08-20) e reproduzido em
      // T-050/T-052/T-059 (OP-384, 2026-08-25): o parecer pode ser ANTERIOR ao reescopo que
      // trocou o objeto da tarefa, e "nao refaca a revisao" manda o ator afirmar merito
      // julgado sobre uma entrega que o parecer nunca viu. Comparamos com a entrada mais
      // recente em `resultado_entregue` (o evento que marca a entrega que pede parecer). Sem
      // evento de entrada, preservamos a compatibilidade; com entrega, data invalida nao
      // demonstra vigencia e nao pode instruir o ator a dispensar a revisao (OP-583).
      let entradaResultadoEntregue = null;
      if (papel === "revisor-critico") {
        for (const evento of readEvents(dirTarefa)) {
          if (evento.type === "tarefa.transicao" && evento.payload?.estado_destino === "resultado_entregue") {
            const instante = Date.parse(evento.at);
            if (Number.isFinite(instante) && (entradaResultadoEntregue === null || instante > entradaResultadoEntregue)) entradaResultadoEntregue = instante;
          }
        }
      }
      // Z-026 (2026-09-01) media meia-noite UTC contra o instante completo do evento e por isso
      // marcava ANTERIOR todo parecer escrito no MESMO DIA LOCAL da entrega — medido no acervo,
      // 73 de 76 pareceres abertos com evento de entrega. OP-559 (2026-09-01) mediu que a folga
      // de Z-026 tambem erra no sentido oposto: um parecer fechado entre 21h e 24h -03:00 sobre
      // uma entrega da mesma noite ja cai em UTC do dia seguinte, e a comparacao de calendario
      // marcava ANTERIOR o que na verdade era POSTERIOR (5 casos medidos, entre eles T-131 com
      // dois pareceres na mesma data civil, um antes e um depois da entrega). `criar`/`encerrar`
      // de `revisao-critica.js` agora gravam carimbo completo com offset (`agoraLocal`), e um
      // parecer assim cai direto no ramo de instante-contra-instante abaixo. Para o acervo
      // anterior a este conserto — data sem hora — o commit real do arquivo (`git log`) e a
      // fonte que distingue os dois lados sem depender de granularidade de dia; so cai na janela
      // conservadora do dia inteiro quando o arquivo nao esta versionado (fixtures de teste).
      const vigenciaDoParecer = (p) => {
        return require("./revisao-critica").parecerVigente(p, entradaResultadoEntregue, path.dirname(raizPareceres));
      };
      const pareceresVigentes = jaEscritos.filter(vigenciaDoParecer);
      const pareceresDesatualizados = jaEscritos.filter((p) => !vigenciaDoParecer(p));
      return {
        ordem: {
          tarefa: tarefa.id,
          titulo: tarefa.titulo,
          papel,
          arquivo_do_papel: arquivoDePapel(papel),
          pasta: `${root.split(path.sep).join("/")}/${tarefa.id}`,
          estado_atual: tarefa.status,
          proximo_estado: retomadaMontagemExpirada ? "montando_contexto" : faixa.proximo,
          ...(retomadaMontagemExpirada ? { retomada_montagem_em: new Date(agora).toISOString() } : {}),
          ...(leaseVeredito ? { lease_veredito_token: leaseVeredito.token } : {}),
          ...(jaEscritos.length ? { parecer_ja_escrito: jaEscritos.map((p) => ({ arquivo: p.arquivo, severidade: p.severidade, ...(p.ator ? { ator: p.ator } : {}), ...(pareceresDesatualizados.includes(p) ? { anterior_a_esta_entrega: true } : {}) })) } : {}),
          ...(tentativasSemProgresso.length ? {
            tentativas_sem_progresso: tentativasSemProgresso,
            tentativas_sem_progresso_total: ocorrencias.length,
          } : {}),
          porque: pareceresVigentes.length
            ? `parecer de merito JA ESCRITO (${pareceresVigentes.map((p) => `${p.arquivo} [${p.severidade}]${p.ator ? `, escrito por ${p.ator}` : ""}`).join(", ")}): nao refaca a revisao. O que falta e transicionar — 'em_conformidade' se a severidade permitir, ou 'bloqueada' com --oportunidade se for bloqueante (DESPERTAR.md secao 5)`
            : pareceresDesatualizados.length
              ? `parecer existente e ANTERIOR a esta entrega (${pareceresDesatualizados.map((p) => p.arquivo).join(", ")}): revise — a entrega em 'resultado_entregue' e posterior ao parecer, entao o merito dela ainda nao foi julgado`
              : tarefa.status === "reivindicada" && [].concat(tarefa.ator_devolucao ?? []).length > 0
                ? "conserto formal ja reivindicado e abandonado depois de uma devolucao: leia o evento de devolucao, readquira a lease e retome a outbox existente; nao refaca a tarefa do zero"
                : faixa.porque,
          ator,
          ...oportunidadesDaOrdemComTeto(papel, path.resolve(PROJECT_ROOT, root, tarefa.id)),
        },
        recusadas,
      };
    }
  }
  // O modo vinculado nao procura substituto, lab, bloqueio ou oportunidade. Se a tarefa
  // nomeada foi recusada por uma guarda real (lease, separacao, congelamento), essa recusa e
  // o resultado da rodada; servir outro trabalho recriaria exatamente OP-475.
  if (tarefaAlvo) {
    if (!recusadas.some((r) => r.id === tarefaAlvo)) {
      recusadas.push({
        id: tarefaAlvo,
        motivo: `tarefa vinculada mudou para '${todas[0].status}', estado que nao produz ordem para este subator; o papel e derivado do estado atual, nunca herdado da delegacao do pai`,
      });
    }
    return { ordem: null, recusadas };
  }
  // Nenhuma tarefa pede atencao. Antes de qualquer outra coisa, a pergunta que so passou a
  // existir quando lab virou entidade: ha PESQUISA ABERTA sem trabalho em curso?
  //
  // Isto vem antes do planejador de proposito. Planejador trabalha a partir da fila de
  // oportunidades — reage ao que ja foi achado. Diretor olha o estado da pesquisa e decide
  // o que perseguir, inclusive quando nao ha oportunidade nenhuma na fila. Um lab aberto e
  // parado e o sinal mais forte de que falta direcao, nao de que falta triagem.
  // Falha que o lab ainda nao absorveu vem ANTES de lab parado: o conhecimento produzido ao
  // falhar e perecivel — enquanto a tecnica nao entrar em "Tecnicas descartadas", o proximo
  // diretor pode repetir a tentativa que acabou de custar um ciclo inteiro.
  // Bloqueada sai da fila de execucao: ela ja esta com quem pode destrava-la, e devolve-la
  // aos executores recria a livelock que o estado existe para acabar.
  // OP-378 e uma restricao de despacho, nao um pedido para o diretor reconsiderar a mesma
  // pesquisa a cada rodada. O evento guarda a causa do bloqueio; enquanto ela for OP-378,
  // a tarefa congelada fica nomeada em `recusadas` e a fila segue para bloqueios operacionais.
  // Quando o diretor a reescopar, a nova transicao substitui naturalmente este marcador.
  //
  // OP-564: os dois filtros (ator do bloqueio, OP-378) vem ANTES e ficam como estavam; o que
  // muda e o que sobra deles. Em vez de `bloqueadas[0]`, a fila e ordenada por causa que ja
  // caiu (OP `encerrada`/`recusada`) primeiro e, dentro do grupo, pela parada ha mais tempo;
  // e a ordem diz ao diretor QUAL oportunidade prende a tarefa e em que estado ela esta.
  // Z-041: as de causa CAIDA ja foram servidas na faixa 7; aqui sobram as que exigem decisao
  // de verdade — causa ainda viva, ou sem oportunidade registrada. `recusadas` ja pode conter
  // as recusas da primeira chamada, e repeti-las nao muda o diagnostico: a lista e por motivo,
  // nao por ocorrencia.
  const bloqueadas = bloqueadasElegiveis(root, ator, todas, recusadas, pareceresDaRodada()).filter((b) => !b.causa.caiu);
  if (bloqueadas.length) {
    return servirBloqueada(root, ator, recusadas, bloqueadas[0]);
  }

  const naoAbsorvidas = falhasNaoAbsorvidas(root);
  if (naoAbsorvidas.length) {
    const f = naoAbsorvidas[0];
    return {
      ordem: {
        tarefa: f.id,
        lab: f.lab,
        titulo: `absorver a falha de ${f.id} em ${f.lab}`,
        papel: "diretor",
        arquivo_do_papel: arquivoDePapel("diretor"),
        pasta: `${root.split(path.sep).join("/")}/${f.id}`,
        estado_atual: "falhou",
        proximo_estado: null,
        porque: "tarefa falhou e o lab ainda nao registrou a tecnica descartada; o sistema pagou pela informacao e nao guardou",
        como: `node research/ferramentas/labs.js atualizar --lab <slug> --descartar "<tecnica>, falhou em ${f.id} porque <motivo>"`,
        ator,
      },
      recusadas,
    };
  }

  const orfaos = semTarefaViva({ root });
  if (orfaos.length && !pesquisaCongelada) {
    const lab = orfaos[0];
    return {
      ordem: {
        tarefa: null,
        lab: lab.id,
        titulo: `dirigir ${lab.id}: pesquisa aberta sem tarefa viva`,
        papel: "diretor",
        arquivo_do_papel: arquivoDePapel("diretor"),
        pasta: path.dirname(lab.arquivo),
        estado_atual: lab.estado_lab,
        proximo_estado: null,
        porque: "lab aberto sem tarefa viva: avaliar o estado da pesquisa, tracar o plano e criar as tarefas dele",
        labs_parados: orfaos.length,
        ator,
      },
      recusadas,
    };
  }
  if (orfaos.length && pesquisaCongelada) {
    recusadas.push({ id: "labs-parados", motivo: `${orfaos.length} lab(s) sem tarefa viva nao geram pesquisa nova enquanto OP-378 estiver aberta` });
  }

  // Oportunidade marcada `destino: lab` nao e trabalho do planejador — ela nao cabe numa
  // tarefa, e por isso ele a recusaria em silencio. O curador e quem decide se ela vira
  // frente propria. Vem depois do diretor: dirigir lab que existe custa menos que abrir um.
  const paraLab = lerOportunidades().filter((o) => o.destino === "lab" && (o.estado === "aberta" || o.estado === "aceita"));
  if (paraLab.length && !pesquisaCongelada) {
    return {
      ordem: {
        tarefa: null,
        titulo: `curar ${paraLab.length} oportunidade(s) marcada(s) para virar lab`,
        papel: "curador",
        arquivo_do_papel: arquivoDePapel("curador"),
        pasta: "research/oportunidades",
        estado_atual: null,
        proximo_estado: null,
        porque: "oportunidade nao cabe em tarefa e nao tem lab que a receba",
        candidatas: paraLab.map((o) => ({ id: o.id, titulo: o.titulo })),
        ator,
      },
      recusadas,
    };
  }
  if (paraLab.length && pesquisaCongelada) {
    recusadas.push({ id: "curadoria-lab", motivo: `${paraLab.length} oportunidade(s) para novo lab congelada(s) por OP-378` });
  }

  // Depois do diretor e do curador: verifica se ha o que planejar
  // — e essa e a diferenca entre um sistema que para quando a fila esvazia e um que nao.
  try {
    const plano = planejar({ root, ator, teto: options.teto });
    if (plano.vagas > 0 && plano.candidatas.length) {
      return {
        ordem: {
          tarefa: null,
          titulo: `planejar ${Math.min(plano.vagas, plano.candidatas.length)} tarefa(s) a partir da fila de oportunidades`,
          papel: "planejador",
          arquivo_do_papel: arquivoDePapel("planejador"),
          pasta: "research/oportunidades",
          estado_atual: null,
          proximo_estado: null,
          porque: `fila de tarefas com ${plano.vagas} vaga(s) e ${plano.candidatas.length} oportunidade(s) elegivel(is)`,
          candidatas: plano.candidatas.map((c) => ({ id: c.id, tipo: c.tipo, titulo: c.titulo })),
          ator,
        },
        recusadas,
      };
    }
    recusadas.push({ id: "planejamento", motivo: plano.vagas <= 0
      ? `fila cheia: ${plano.vivas}/${plano.teto} tarefas vivas`
      : `sem oportunidade elegivel: ${plano.recusadas.length} recusada(s) na triagem` });
  } catch (e) {
    recusadas.push({ id: "planejamento", motivo: e.message });
  }
  // OP-470: so depois do estoque operacional e das oportunidades elegiveis. Levantar um
  // gate nao cria pesquisa automaticamente, mas tambem nao pode sepultar a proposta numa
  // tarefa terminal. O diretor recebe o lote e encerra cada alerta por decisao append-only.
  const reavaliacao = servirReavaliacaoCondicional(root, ator, recusadas);
  if (reavaliacao) return reavaliacao;
  return { ordem: null, recusadas };
}

async function despertar(options = {}) {
  const root = options.root || RAIZ_TAREFAS;
  const ator = String(options.ator || "").trim();
  if (!ator) throw new Error("--ator obrigatorio: sem identidade o fluxo nao consegue separar quem executa de quem revisa.");
  if (options.tarefa && !ehNomeDeSubator(ator)) {
    throw new Error("--tarefa e exclusivo do subator alocado por uma ordem de esgotamento; atores comuns seguem a prioridade global");
  }

  // Z-063: a guarda de "uma rodada, uma ordem" e adquirida ANTES de selecionar, e nao depois,
  // porque o que ela protege e o ato de SERVIR — se a selecao ja rodou e a transicao ja
  // aconteceu, guardar depois nao desfaz nada.
  //
  // Sem `--reservar` nao ha guarda: um despertar de inspecao nao pega ordem nenhuma, nao
  // transiciona, e travar a rodada de quem so quis olhar seria o oposto do que a secao 7 quer.
  const rodadaDir = diretorioDaRodada(root, ator);
  const avisosDaRodada = [];
  let rodadaLease = null;
  if (options.reservar) {
    try {
      rodadaLease = await acquireLease(leaseDaRodada(rodadaDir), {
        owner: ator,
        waitMs: 0,
        ttlMs: options.rodadaTtlMs || RODADA_TTL_MS,
      });
    } catch (e) {
      const codigo = e.code || "ERRO_NA_LEASE_DE_RODADA";
      if (codigo === "LOCK_BUSY") {
        const guardado = lerOrdemDaRodada(rodadaDir);
        const viva = (() => { try { return readLease(leaseDaRodada(rodadaDir)); } catch { return null; } })();
        // Z-071: o vinculo de uma porta batida nao e ordem servida — devolve-lo como repeticao
        // entregaria de novo a ordem que diz que nao reservou.
        if (guardado && guardado.ordem && !guardado.reserva_pendente) {
          return {
            data: dataLocal(),
            ator,
            ordem: guardado.ordem,
            recusadas: guardado.recusadas || [],
            rodada: {
              repetida: true,
              servida_em: guardado.servida_em,
              expira_em: viva ? viva.expiresAt : null,
              porque: "esta rodada ja tem ordem servida; FLUXO.md secao 3 da uma ordem por despertar. Esta e a MESMA ordem, nao uma segunda: termine-a, ou encerre a rodada pelo comando abaixo se ela realmente acabou",
              ...(viva ? { como_encerrar: comoEncerrarRodada(rodadaDir, viva.token) } : {}),
            },
          };
        }
        // Lease viva e nenhuma ordem gravada: outra chamada do mesmo ator esta no meio de
        // servir. Nao ha o que devolver identico, e servir uma ordem diferente e exatamente o
        // defeito. Recusar aqui e a saida correta — a lease expira sozinha.
        return {
          data: dataLocal(),
          ator,
          ordem: null,
          recusadas: [{ id: "rodada", motivo: `outra chamada de ${ator} esta servindo uma ordem agora${viva ? ` (ate ${viva.expiresAt})` : ""}; uma rodada, uma ordem` }],
          mensagem: "rodada ja em curso para este ator",
        };
      }
      // Qualquer outra falha e da guarda, nao da fila. Bloquear a agenda automatica inteira por
      // um erro de disco na guarda seria pior que o defeito que ela previne, entao a ordem sai
      // sem ela — e a ausencia fica escrita em `recusadas`, nunca silenciosa.
      avisosDaRodada.push({ id: "rodada", motivo: `guarda de rodada indisponivel (${codigo}): ${e.message}; a ordem sai sem ela` });
    }
  }
  const encerrarRodadaVazia = () => {
    if (rodadaLease) { try { releaseLease(leaseDaRodada(rodadaDir), rodadaLease.token); } catch { /* a lease expira sozinha */ } }
  };

  // Z-071: a chamada que segue uma porta batida (`reserva_recusada`) re-serve a MESMA tarefa, e
  // nao a escada inteira. A porta devolve a ordem sem consumir a rodada para que o agente
  // "resolva o que a porta pede, e reserve" — mas resolver a porta ja e agir naquela tarefa, no
  // papel dela. Medido em 2026-09-10: `agente-1` recebeu `T-125 | revisor-critico` com
  // PROPOSTAS_PENDENTES, confirmou as propostas, chamou `--reservar` de novo e recebeu
  // `T-077 | diretor | escalada_esgotamento`, porque nesse intervalo a faixa de escalada passou
  // a valer. Tomar a segunda seria encadear (secao 7); ele nao tomou, e a rodada ficou gravada
  // com uma ordem que ninguem executou.
  //
  // O vinculo usa o modo de `--tarefa` do subator: sem substituto, sem zeladoria, papel
  // derivado do estado atual. Se a tarefa nao produz mais ordem para este ator, a recusa e o
  // resultado da rodada. Vale ate `expira_em`, contado da primeira porta e sem renovar.
  let opcoesSelecao = options;
  let vinculo = null;
  if (rodadaLease && !options.tarefa) {
    const guardado = lerOrdemDaRodada(rodadaDir);
    const pendente = guardado && guardado.reserva_pendente;
    if (pendente && pendente.tarefa && Date.parse(pendente.expira_em) > Date.now()) {
      vinculo = pendente;
      opcoesSelecao = { ...options, tarefa: pendente.tarefa };
    }
  }

  let { ordem, recusadas } = selecionar(root, ator, opcoesSelecao);
  if (!ordem) {
    if (vinculo) {
      recusadas.push({ id: "rodada", motivo: `a chamada anterior de ${ator} bateu em ${vinculo.codigo} ao reservar ${vinculo.tarefa}; ate ${vinculo.expira_em} esta rodada re-serve somente essa tarefa, e ela nao produz mais ordem para este ator. Uma rodada, uma ordem: a rodada termina aqui (Z-071)` });
    }
    // Nada servido: nao segure a rodada. Fila vazia agora nao pode impedir a proxima chamada de
    // pegar a tarefa que nascer daqui a um minuto.
    encerrarRodadaVazia();
    return { data: dataLocal(), ator, ordem: null, recusadas: [...recusadas, ...avisosDaRodada], mensagem: recusadas.length ? "nada atendivel agora: ha trabalho, mas bloqueado" : "fila vazia" };
  }

  // Reservar e opcional: um despertar de inspecao nao deve mexer no estado. Com --reservar,
  // o agente sai do despertar ja dono da tarefa.
  // Ordem sem proximo estado e ordem que nao transiciona nada — o agente recebe trabalho e o
  // estado fica onde estava. E exatamente a situacao em que um muro se esconde, entao ela e
  // registrada como tentativa.
  // A ordem sair e invariante — a telemetria deste mesmo arquivo ja e escrita assim ("nunca
  // deve impedir a ordem de sair"). Antes deste try/catch a reserva nao era: uma porta de
  // `tarefas.js` subia ate o `.catch` de `main` e matava o despertar inteiro. Medido em
  // 2026-08-26 com `--ator agente-3 --reservar`: duas propostas sem `- classe:` em T-053
  // dispararam PROPOSTAS_PENDENTES e o processo saiu com exit 1, stdout vazio, nenhum JSON —
  // nem `ordem: null` com `recusadas`, que e a forma que DESPERTAR.md secao 2 manda o agente
  // interpretar. A porta continua fechada e nada e afrouxado: o que muda e que a recusa vira
  // relato dentro da ordem, com o codigo e a instrucao que a propria porta ja escreve. O
  // agente recebe a ordem sem reserva, resolve o que a porta pede, e reserva. (Z-010)
  const perdidas = new Set([].concat(options.excluirTarefas || []).map(String));
  while (options.reservar && ordem) {
    // OP-477/Z-012: selecionar continua sincrono; a exclusao mutua acontece apenas no ato
    // de reservar. Quem perde a aquisicao atomica volta ao seletor com esta faixa omitida,
    // portanto recebe trabalho inferior em vez da mesma zeladoria ou `ordem: null`.
    if (ordem.papel === "zelador") {
      const leaseDir = path.resolve(PROJECT_ROOT, root, "..", "zeladoria", "lease");
      try {
        const lease = await acquireLease(leaseDir, {
          owner: ator, waitMs: 0, ttlMs: options.ttlMs || 3_600_000,
          ...(options.agora ? { now: () => Date.parse(options.agora) } : {}),
        });
        ordem.lease_zeladoria_token = lease.token;
        ordem.lease_zeladoria_expira_em = lease.expiresAt;
        ordem.como_liberar_lease = `node research/ferramentas/lease.js release --lease ${path.relative(PROJECT_ROOT, leaseDir).split(path.sep).join("/")} --token ${lease.token}`;
        break;
      } catch (e) {
        const codigo = e.code || "ERRO_NA_LEASE_DE_ZELADORIA";
        recusadas.push({ id: "zeladoria", motivo: `faixa ocupada (${codigo}): ${e.message}; seguindo para a proxima faixa` });
        if (codigo !== "LOCK_BUSY") {
          ordem.reserva_recusada = { codigo, motivo: e.message };
          break;
        }
        const proxima = selecionar(root, ator, { ...opcoesSelecao, ignorarZeladoria: true });
        recusadas.push(...proxima.recusadas);
        ordem = proxima.ordem;
        continue;
      }
    }
    if (ordem.tarefa && !ordem.proximo_estado) {
      // OP-552: escalada_esgotamento tambem chega aqui com `proximo_estado: null` (a ordem e
      // diretorial, nao um julgamento do proprio pai) — sem esta exclusao, o `--reservar` do
      // PAI cunhava a lease de veredito em nome dele, e essa mesma lease e o que recusa o
      // subator que a ordem manda cunhar para aquele degrau: a escalada nunca terminava.
      // Degrau de veredito NORMAL continua protegido, porque a condicao so muda para o tipo
      // que a propria ordem diretorial se autodeclara.
      if (ordem.tipo_ordem !== "escalada_esgotamento" && ESTADOS_DE_VEREDITO.has(ordem.estado_atual) && !ordem.lease_veredito_token) {
        const tarefa = listTasks(root).find((t) => t.id === ordem.tarefa);
        try {
          const directory = path.resolve(PROJECT_ROOT, root, tarefa.id);
          const lease = await acquireLease(diretorioLeaseVeredito(directory, tarefa.status, tarefa.atualizado_em), {
            owner: ator,
            waitMs: 0,
            ttlMs: options.ttlMs || VEREDITO_TTL_MS,
          });
          ordem.lease_veredito_token = lease.token;
          ordem.lease_veredito_expira_em = lease.expiresAt;
        } catch (e) {
          const codigo = e.code || "ERRO_NA_LEASE_DE_VEREDITO";
          recusadas.push({ id: ordem.tarefa, motivo: `marca de veredito recusada (${codigo}): ${e.message}` });
          // Z-027: LEASE_CORRUPT roteia como LOCK_BUSY. Servir a ordem com `porque` mandando
          // transicionar sobre uma lease ilegivel entrega ao ator um ato que tarefas.js vai
          // negar — custo de uma rodada. Defesa em profundidade: vale mesmo com a janela de
          // 0 byte de lease.js fechada.
          if ((codigo === "LOCK_BUSY" || codigo === "LEASE_CORRUPT") && !opcoesSelecao.tarefa) {
            perdidas.add(ordem.tarefa);
            const proxima = selecionar(root, ator, { ...opcoesSelecao, excluirTarefas: [...perdidas] });
            recusadas.push(...proxima.recusadas);
            ordem = proxima.ordem;
            continue;
          }
          ordem.reserva_recusada = { codigo, estado_alvo: ordem.estado_atual, motivo: e.message };
          break;
        }
      }
      // OP-514: uma escalada descreve tentativas anteriores; grava-la como NOVA tentativa
      // no mesmo estado fazia o diagnostico alimentar o proprio gatilho. Ordem normal sem
      // transicao continua registrada; escalada por esgotamento, que ja traz os barrados,
      // nao duplica telemetria.
      if (ordem.tipo_ordem !== "escalada_esgotamento") {
        registrarTentativa(path.resolve(PROJECT_ROOT, root, ordem.tarefa), ator, ordem.estado_atual);
      }
      break;
    }
    if (!ordem.proximo_estado) break;
    try {
      const r = await transitionTask(root, ordem.tarefa, ordem.proximo_estado, {
        reason: `despertar de ${ator}: ${ordem.porque}`,
        ator,
        claimTtlMs: options.ttlMs,
        ...(ordem.retomada_montagem_em ? { at: ordem.retomada_montagem_em } : {}),
      });
      ordem.estado_atual = r.state.status;
      if (r.claimLease) ordem.lease_token = r.claimLease.token;
      // T-208 (OP-624, OP-685, OP-777): a aresta resultado_entregue -> em_revisao abre uma visita
      // de veredito, e ate aqui nenhuma lease nascia nela -- o bloco acima so cunha quando a
      // ordem JA chega em estado de veredito, entao quem despertava depois recebia a marca e a
      // ordem de merito da visita que outro ator abriu. A lease nasce agora com quem abriu,
      // no endereco da visita nova (estado + updatedAt do evento que a abriu).
      if (ESTADOS_DE_VEREDITO.has(r.state.status) && ordem.tipo_ordem !== "escalada_esgotamento") {
        try {
          const lease = await acquireLease(diretorioLeaseVeredito(path.resolve(PROJECT_ROOT, root, ordem.tarefa), r.state.status, r.state.updatedAt), {
            owner: ator,
            waitMs: 0,
            ttlMs: options.ttlMs || VEREDITO_TTL_MS,
          });
          ordem.lease_veredito_token = lease.token;
          ordem.lease_veredito_expira_em = lease.expiresAt;
        } catch (e) {
          // A transicao ja aconteceu e nao se desfaz; a ordem sai sem token e diz por que.
          // Quem segura a marca e outro ator, e a porta de tarefas.js exige o token dele.
          recusadas.push({ id: ordem.tarefa, motivo: `marca de veredito da visita aberta recusada (${e.code || "ERRO_NA_LEASE_DE_VEREDITO"}): ${e.message}` });
        }
      }
      break;
    } catch (e) {
      const codigo = e.code || "ERRO_NA_TRANSICAO";
      recusadas.push({ id: ordem.tarefa, motivo: `reserva de '${ordem.proximo_estado}' recusada (${codigo}): ${e.message}` });
      // OP-112: INVALID_TRANSITION e o compare-and-swap dizendo que outra agenda moveu a
      // tarefa entre a leitura e a escrita. E fluxo concorrente normal, nao defeito da
      // candidata: exclui apenas a pasta perdida e volta ao seletor, preservando a recusa.
      // Outras portas (PROPOSTAS_PENDENTES, separacao, bundle) continuam devolvendo a ordem
      // original com diagnostico, porque exigem uma acao nela e nao uma candidata diferente.
      if (!new Set(["INVALID_TRANSITION", "MONTAGEM_AINDA_VIVA"]).has(codigo) || opcoesSelecao.tarefa) {
        ordem.reserva_recusada = { codigo, estado_alvo: ordem.proximo_estado, motivo: e.message };
        break;
      }
      perdidas.add(ordem.tarefa);
      const proxima = selecionar(root, ator, { ...opcoesSelecao, excluirTarefas: [...perdidas] });
      recusadas.push(...proxima.recusadas);
      ordem = proxima.ordem;
    }
  }
  recusadas.push(...avisosDaRodada);
  // T-201 (OP-761): so aqui a ordem da frente vira ronda servida -- com `--reservar`, depois do
  // laco, e so se a reserva nao foi recusada. A ordem que perdeu a corrida foi trocada por
  // `proxima.ordem` no laco e nao e mais a chave anotada; a rodada repetida retorna antes de
  // selecionar e nao passa por aqui.
  if (options.reservar) gravarPilotoSeReservada(ordem);
  if (rodadaLease) {
    // Ordem que NAO reservou nao consome a rodada. `DESPERTAR.md` secao 2 manda, para uma porta
    // batida no `--reservar`, que "o agente recebe a ordem sem reserva, resolve o que a porta
    // pede, e reserva" — e essa segunda chamada e a propria norma, nao uma segunda ordem.
    // Congelar a ordem com `reserva_recusada` dentro deixaria o agente preso: ele consertaria a
    // proposta pendente e receberia de volta, identica, a ordem que ainda diz que nao reservou.
    // Medido pelo teste de Z-010, que e exatamente essa sequencia.
    if (ordem && ordem.reserva_recusada) {
      // Z-071: nao consome a rodada, mas grava o vinculo — sem ele a proxima chamada reavalia
      // a escada e pode servir outra tarefa a quem ja agiu nesta.
      if (ordem.tarefa) {
        const expiraEm = vinculo ? vinculo.expira_em : new Date(Date.now() + (options.rodadaTtlMs || RODADA_TTL_MS)).toISOString();
        const gravou = gravarOrdemDaRodada(rodadaDir, {
          ator,
          servida_em: new Date().toISOString(),
          reserva_pendente: { tarefa: ordem.tarefa, codigo: ordem.reserva_recusada.codigo, expira_em: expiraEm },
          ordem,
          recusadas,
        });
        if (gravou) {
          ordem.reserva_recusada.proxima_chamada = `resolva o que a porta pede e chame --reservar de novo: ate ${expiraEm} a chamada de ${ator} re-serve somente ${ordem.tarefa}, nunca outra ordem (Z-071)`;
        } else {
          recusadas.push({ id: "rodada", motivo: `porta batida em ${ordem.tarefa} mas o vinculo nao foi gravado em rodadas/; a proxima chamada reavalia a escada e pode trazer outra ordem — se trouxer, nao a tome: esta rodada ja agiu em ${ordem.tarefa}` });
        }
      }
      encerrarRodadaVazia();
      return { data: dataLocal(), ator, ordem, recusadas };
    }
    if (ordem) {
      // A ordem servida passa a ter rastro. `tentativas.jsonl` grava recusa, nao servico —
      // ate aqui a ordem que um ator recebeu nao ficava escrita em lugar nenhum, e foi por
      // isso que a segunda ordem de T-078 so apareceu quando alguem foi procurar.
      // Sobrescrever o registro tambem consome o vinculo de Z-071, que so vale ate a reserva.
      const gravou = gravarOrdemDaRodada(rodadaDir, { ator, servida_em: new Date().toISOString(), token: rodadaLease.token, ordem, recusadas });
      if (!gravou) recusadas.push({ id: "rodada", motivo: "ordem servida mas nao gravada em rodadas/; a lease ainda impede uma segunda, mas a repeticao idempotente nao tem o que devolver" });
      return {
        data: dataLocal(),
        ator,
        ordem,
        recusadas,
        rodada: {
          repetida: false,
          expira_em: rodadaLease.expiresAt,
          como_encerrar: comoEncerrarRodada(rodadaDir, rodadaLease.token),
          ...(vinculo ? { apos_porta: { tarefa: vinculo.tarefa, codigo: vinculo.codigo } } : {}),
        },
      };
    }
    encerrarRodadaVazia();
  }
  return { data: dataLocal(), ator, ordem, recusadas };
}

async function main(argv) {
  const flags = {};
  for (let i = 0; i < argv.length; i += 1) {
    if (!argv[i].startsWith("--")) continue;
    flags[argv[i].slice(2)] = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[(i += 1)] : "true";
  }
  const r = await despertar({
    root: flags.root,
    ator: flags.ator,
    tarefa: flags.tarefa,
    reservar: flags.reservar === "true",
    ignorarLease: flags["ignorar-lease"] === "true",
    // 5 minutos e o padrao da lease e e curto demais para pesquisa: uma tarefa que passa
    // disso perde o token no meio da execucao. Aqui o padrao e 1 hora.
    ttlMs: flags.ttl ? Number(flags.ttl) : 3_600_000,
  });
  process.stdout.write(`${JSON.stringify(r, null, 2)}\n`);
  return r.ordem ? 0 : 0;
}

if (require.main === module) {
  main(process.argv.slice(2))
    .then((c) => { process.exitCode = c; })
    .catch((e) => { console.error(`[DESPERTAR] ${e.message}`); process.exitCode = 1; });
}

module.exports = { ENVELHECIMENTO_HORAS, MONTAGEM_TTL_MS, PRIORIDADE, RODADA_TTL_MS, TETO_OPORTUNIDADES_NA_ORDEM, VEREDITO_TTL_MS, congelamentoPesquisaAtivo, despertar, diretorioDaRodada, ehNomeDeSubator, frenteAdmitida, nomearSubator, oportunidadesDaOrdem, oportunidadesDaOrdemComTeto, prioridadeEfetiva, selecionar, servirReavaliacaoCondicional, subatoresConhecidos };

## research/ferramentas/retrospectiva.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.retrospectiva
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-12
// atualizado_em: 2026-10-02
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
  // FRENTES distintas que subiram desde a retrospectiva anterior — nao medidas soltas. Duas,
  // porque uma frente subindo e ruido de rodada.
  //
  // Z-044: contar MEDIDAS dava falso positivo garantido, porque `op_abertas` e as `def_<classe>`
  // sao colineares: criar UMA oportunidade de defeito sobe as duas, e o menor evento possivel do
  // sistema ja satisfazia o limiar. Pior, a propria emissao da retrospectiva cria oportunidade de
  // defeito, entao a ferramenta armava o proprio gatilho na rodada seguinte.
  //
  // Medido nos tres pares reais de projecao com marcador legivel, depois do conserto do parser:
  //   08-31 -> 08-31-2 : 2 medidas cruas, 1 frente (op_abertas + def_nao-classificada = a mesma OP)
  //   08-31-2 -> 08-31-3: 3 medidas cruas, 1 frente (op_abertas + duas classes de defeito)
  //   08-31-3 -> 09-01  : 3 medidas cruas, 3 frentes (bloqueios 29->37, bloqueadas 13->15, labs 0->2)
  // Contando medidas, 3 de 3 pares disparariam. Contando frentes, so o terceiro — que e o unico
  // em que o passivo cresceu mesmo.
  frentesQuePioraram: 2,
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
  // T-106 tentou refazer a escolha FORA da amostra e o criterio de morte pre-registrado
  // disparou: nos cinco instantes de 12:00Z de 20 a 24/ago, W=0,5d tem mediana de n = 0 e
  // W=1d mediana 6, ambos abaixo do piso de 10 fechamentos por janela exigido.
  // CORRIGIDO 2026-09-01 (OP-375, RC-T-106 achado 1, bloqueante): a causa NAO e "falta de
  // dado" — isso e negado por tres medicoes da propria entrega (RES-T-106 §3 e §7.1,
  // reproduzidas por `agente-1` em RC-T-106). A causa medida e que duas das sete janelas da
  // grade (0,5d e 1d) sao mais curtas que a granularidade em LOTE do fluxo: a grade secundaria
  // com 21 instantes confirma que amostrar mais denso NAO levanta essas duas janelas (mesmos
  // dois `W`, medianas 3 e 6), e a serie de fechamentos de `n(0,5d)` tem dez instantes
  // consecutivos em zero seguidos de um salto para 15 — assinatura de lote, nao de amostra
  // curta. Esperar mais dados nao teria calibrado nada; o valor 2 permanece por ausencia de
  // razao medida para troca-lo, e nao por ter passado em validacao fora da amostra.
  // Medido em T-072 (dentro da amostra) e em T-106 (tentativa fora da amostra, RES-T-106).
  //
  // NAO RECALIBRAR W enquanto OP-371 nao estiver encerrada (ela transporta para fora da pasta
  // de T-072 o achado 1 de RC-T-072; OP-408 e o achado concorrente do mesmo bundle): `W` e a
  // FORMA da grandeza recente (media x mediana) sao uma decisao so, e nao duas. Medido em
  // RES-T-106 §8.2 e reproduzido por `agente-1` em RC-T-106 (`outbox/codigo/replay.js`, grade
  // de 20 a 24/ago): as duas formas ORDENAM os sete `W` candidatos de jeito OPOSTO — a media
  // (forma publicada) tem maximo interior em `W=3d` (`9,1x`); a mediana (forma que o achado 1
  // propoe) e monotona crescente ate `W=7d` (`102x`). Calibrar `W` enquanto a forma da
  // grandeza esta contestada mede a escolha de forma, nao o fluxo (`OP-373`).
  // Z-048, 2026-09-03: esta precondicao era gatilhada pelo ESTADO DO PARECER — dizia "sem
  // antes resolver RC-T-072", o mesmo verbo do comando `revisao-critica.js resolver`. Fechar
  // a faixa 7 por roteamento (remedio (b) de OP-582: `resolver` com motivo que declara o
  // achado vivo) poria `RC-T-072` em `resolvida` e a linha leria como CUMPRIDA sem nada ter
  // sido consertado; o motivo do fechamento fica no historico do parecer, e quem chega aqui
  // checa o `estado:` e segue. O estado da OPORTUNIDADE que carrega o achado sobrevive a
  // qualquer fechamento da faixa 7, entao e ele o gatilho.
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
function contar(itens, chave) {
  const saida = {};
  for (const item of itens) { const k = chave(item); saida[k] = (saida[k] || 0) + 1; }
  return saida;
}

function medirVazao(root, tarefas, agora) {
  const porEstado = new Map();
  const paradas = [];
  const terminais = [];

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
      // Z-040: a lista guarda DESFECHO e CLASSE porque a mediana de um balde so mentia nas duas
      // pontas — 27 canceladas e 8 falhadas entravam em "concluidas", e `plataforma` (mediana 9,2h)
      // era agregada com `pesquisa` (85,0h), que difere por ordem de grandeza.
      if (Number.isFinite(total) && total >= 0) terminais.push({ id: t.id, horas: horas(total), eventos: ev.length, desfecho: t.status, classe: t.classe || "(sem classe)" });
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
    terminais: {
      total: terminais.length,
      por_desfecho: contar(terminais, (x) => x.desfecho),
      mediana_horas: mediana(terminais.map((c) => c.horas)),
      mediana_eventos: mediana(terminais.map((c) => c.eventos)),
      concluidas: {
        total: terminais.filter((x) => x.desfecho === "concluida").length,
        mediana_horas: mediana(terminais.filter((x) => x.desfecho === "concluida").map((c) => c.horas)),
      },
      // A pergunta util e "esta tarefa demorou muito?", e ela so tem resposta dentro da classe.
      por_classe: Object.fromEntries([...new Set(terminais.map((x) => x.classe))].sort().map((classe) => {
        const desta = terminais.filter((x) => x.classe === classe);
        const feitas = desta.filter((x) => x.desfecho === "concluida");
        return [classe, { total: desta.length, mediana_horas: mediana(desta.map((c) => c.horas)), concluidas: feitas.length, mediana_horas_concluidas: mediana(feitas.map((c) => c.horas)) }];
      })),
    },
  };
}

// Gargalo AS-OF um instante `t` do passado. Nao reusa `medirVazao` porque ela so limita a
// `agora` o intervalo ABERTO da tarefa viva (linha 136-141) — as passagens FECHADAS somam a
// cadeia inteira ate hoje, nao ate `t`. Chamar `medirVazao(root, tarefas, t)` com `t` no
// passado devolveria o gargalo de HOJE misturado com um intervalo aberto encolhido, nao o
// gargalo verdadeiro de `t`. Este helper filtra os eventos de cada tarefa a `at <= t` antes de
// somar, e so trata como intervalo aberto o que realmente estava aberto em `t` — inclusive
// quando a tarefa so viria a fechar DEPOIS de `t`.
function gargaloComoDe(root, tarefas, t) {
  const porEstado = new Map();
  for (const task of tarefas) {
    const evTudo = eventosDe(root, task.id);
    const ev = evTudo.filter((e) => Date.parse(e.at) <= t);
    if (!ev.length) continue;
    for (let i = 0; i < ev.length - 1; i += 1) {
      const estado = i === 0 ? "criada" : ev[i].payload?.estado_destino;
      const dt = Date.parse(ev[i + 1].at) - Date.parse(ev[i].at);
      if (!estado || !Number.isFinite(dt) || dt < 0) continue;
      const acc = porEstado.get(estado) || { estado, total_ms: 0 };
      acc.total_ms += dt;
      porEstado.set(estado, acc);
    }
    const estadoFinal = ev.length === 1 ? "criada" : ev.at(-1).payload?.estado_destino;
    if (!estadoFinal) continue;
    // So conta como FECHADA (sem intervalo aberto) se `t` ja inclui todo o historico real da
    // tarefa E o estado final observado bate com o status terminal dela — senao, em `t` ela
    // ainda estava aberta nesse estado, mesmo que hoje ja tenha terminado.
    const fechouDeFatoAteT = ev.length === evTudo.length && TERMINAIS.has(task.status) && estadoFinal === task.status;
    if (!fechouDeFatoAteT) {
      const ultimoAt = Date.parse(ev.at(-1).at);
      const aberto = Math.max(0, t - ultimoAt);
      const acc = porEstado.get(estadoFinal) || { estado: estadoFinal, total_ms: 0 };
      acc.total_ms += aberto;
      porEstado.set(estadoFinal, acc);
    }
  }
  const ranking = [...porEstado.values()].sort((a, b) => b.total_ms - a.total_ms);
  return ranking[0]?.estado ?? null;
}

// Detector de troca, por REPLAY: chama `gargaloComoDe` em cada passo entre `desde` e `ate` e
// registra toda vez que o TOP-1 muda de identidade. Existe para validar o marcador de
// execucao-a-execucao (`gargaloAnterior`, acima) contra a serie inteira — e o mesmo metodo que
// `RES-T-072` secao 9.1 e o parecer de `agente-3` usaram para medir a troca de 22/ago (OP-366):
// replay as-of em passo horario. E CARO (uma passagem por todas as tarefas a cada passo) de
// proposito — nao roda em toda chamada da ferramenta, so em diagnostico manual e validacao.
function linhaDoTempoGargalo(root, tarefas, desde, ate, passoMs = HORA) {
  const linha = [];
  let anterior;
  let temAnterior = false;
  for (let t = desde; t <= ate; t += passoMs) {
    const estado = gargaloComoDe(root, tarefas, t);
    if (!temAnterior || estado !== anterior) {
      linha.push({ at: new Date(t).toISOString(), de: temAnterior ? anterior : null, para: estado });
      anterior = estado;
      temAnterior = true;
    }
  }
  return linha;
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

// Estado do gargalo entre execucoes. `vazao.gargalo` e o TOP-1 por soma vitalicia entre
// estados, e nao um alvo fixo: ele pode trocar de identidade quando a serie se move, e nada
// avisava quando isso acontecia (OP-366, medido em `T-072` secao 9.1 e reproduzido de forma
// independente por `agente-3`: trocou de `criada` para `contexto_pendente` em
// `2026-08-22T16:00Z`, e todo achado calibrado contra a serie antiga — `gargalo-por-estado`,
// `gargalo-espera-recente` — passou a rodar sobre a serie do estado novo em silencio). Mesmo
// padrao de `pulsoAnterior`: le o marcador da projecao anterior em vez de recomputar a serie
// inteira a cada chamada.
function gargaloAnterior(hoje) {
  const dir = path.join(PROJECT_ROOT, "research", "projecoes");
  if (!fs.existsSync(dir)) return null;
  const datas = fs.readdirSync(dir)
    .map((n) => n.match(/^retrospectiva-(\d{4}-\d{2}-\d{2})\.md$/))
    .filter(Boolean).map((x) => x[1]).filter((d) => d < hoje).sort();
  if (!datas.length) return null;
  try {
    const marca = fs.readFileSync(path.join(dir, `retrospectiva-${datas.at(-1)}.md`), "utf8")
      .match(/<!-- vazao gargalo_estado=([^\s>]+)/);
    if (marca) return { data: datas.at(-1), estado: marca[1] === "—" ? null : marca[1] };
  } catch { /* projecao ilegivel: validar.js reporta */ }
  return null;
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
      // Z-037: mesma ancora de `listTasks` (PROJECT_ROOT), e nao o cwd.
      const arquivo = path.join(path.resolve(PROJECT_ROOT, root), t.id, "tarefa.md");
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

  // Atividade de lab: OP-343 mediu que ler a ultima entrada de lab.log.md mede ESCRITA NO
  // ARQUIVO, nao pesquisa — uma correcao de caminho (OP-317) tocou os 18 lab.log.md no mesmo
  // dia e a metrica saltou de 0 para 18 sem nenhum lab avancar um passo. A fonte melhor ja
  // existe: `tarefa.md` carrega `lab` e `classe`, e os eventos de cada tarefa carregam `at`.
  // Lab conta como ativo se tem tarefa em estado NAO-TERMINAL (trabalho em andamento, sem
  // depender de periodo) OU tarefa terminal DENTRO do periodo (reusa `noPeriodo`, que ja
  // ignora qualquer arquivo que a correcao de caminho de OP-317 tocou). Reporta-se as DUAS
  // contagens — pesquisa e qualquer classe — porque lab que so recebeu tarefa de `migracao`
  // nao e lab andando, e essa distincao e exatamente o que a metrica antiga nao sabia fazer.
  const labs = lerLabs();
  const tarefaAtiva = (t) => !TERMINAIS.has(t.status) || noPeriodo(t);
  const labsComTarefa = (filtroClasse) => labs.filter((l) =>
    tarefas.some((t) => t.lab === l.id && (!filtroClasse || t.classe === filtroClasse) && tarefaAtiva(t)));
  const ativos = labsComTarefa("pesquisa");
  const ativosQualquerClasse = labsComTarefa(null);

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
    labs_ativos: {
      n: ativos.length, total: labs.length, ids: ativos.map((l) => l.id),
      n_qualquer_classe: ativosQualquerClasse.length, ids_qualquer_classe: ativosQualquerClasse.map((l) => l.id),
    },
    oportunidades_pesquisa: {
      abertas: abertas.length,
      aceitas: pesquisaOPs.filter((o) => o.estado === "aceita" || o.estado === "em_tarefa").length,
      // T-170: balde proprio, e nao somado a `aceitas`. `aceitas` significa "o planejador
      // aceitou E alguem esta trabalhando"; para uma OP `sem_desfecho` a segunda metade e falsa
      // por definicao do rotulo. Sem este campo ela nao apareceria em balde nenhum — invisivel
      // no pulso, que e a forma exata do defeito que `DEC-006` veio acabar.
      sem_desfecho: pesquisaOPs.filter((o) => o.estado === "sem_desfecho").length,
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
  const medidas = {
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
    // `anterior` guarda a identidade do TOP-1 na ultima execucao registrada (OP-366): sem
    // isto, `gargalo-por-estado` e `gargalo-espera-recente` comparam series de estados
    // diferentes como se fossem a mesma sem avisar ninguem.
    vazao: (() => { const v = medirVazao(root, tarefas, agora); v.anterior = gargaloAnterior(hoje); return v; })(),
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
        // O balde de fallback chamava-se `nao_classificada`, com underscore, e o vocabulario
        // de `oportunidades.js` tem `nao-classificada`, com hifen. As duas coisas apareciam
        // como DUAS LINHAS quase identicas na mesma tabela — e o marcador de medidas, ao
        // nascer em 2026-08-31, exibiu `def_nao-classificada=10` ao lado de
        // `def_nao_classificada=1`, que foi como a colisao ficou visivel.
        //
        // Nao foram fundidas de proposito: significam coisas diferentes. `nao-classificada`
        // e alguem que OLHOU e declarou que nao da para atribuir causa; ausencia de campo e
        // ninguem ter olhado. Fundir apagaria essa distincao, que e a razao de o balde
        // existir. O que muda e so o rotulo, para os dois nao se confundirem na leitura.
        for (const o of vivos) { const k = o.classe || "sem-classe-declarada"; m[k] = (m[k] || 0) + 1; }
        return Object.entries(m).sort((a, b) => b[1] - a[1]).map(([classe, n]) => ({ classe, n }));
      })(),
    },
  };
  // `encerrados` depende dos contadores acima, entao e calculado DEPOIS e anexado. Calcular
  // dentro do literal leria campos ainda nao atribuidos e devolveria NaN em silencio.
  medidas.encerrados = medirEncerrados(medidas, hoje);
  return medidas;
}

// Achado e o que vira acao. Cada um nomeia o limiar que cruzou e QUEM conserta — retrospectiva
// que aponta problema sem dono produz relatorio, nao melhoria.
function achados(m) {
  const saida = [];
  const f = m.falhas;
  if (f.total >= LIMIARES.falhasSemNenhumaPorCriterio && f.por_criterio === 0) {
    saida.push({
      chave: "criterio-decorativo", tipo: "defeito", severidade: "alta", papel_alvo: "planejador", dono: "planejador e diretor",
      texto: `${f.total} tarefas falharam e NENHUMA morreu pelo proprio criterio. O criterio de morte esta decorativo: se ele nunca dispara, nao esta medindo nada. Quem formula tarefa precisa escrever criterio que possa de fato ser atingido.`,
    });
  }
  if (f.total && f.ma_formulacao / f.total >= LIMIARES.fracaoMaFormulacao) {
    saida.push({
      chave: "ma-formulacao", tipo: "defeito", severidade: "alta", papel_alvo: "planejador", dono: "quem formula a tarefa",
      texto: `${f.ma_formulacao} de ${f.total} falhas nao chegaram a testar o que prometiam. Isso e defeito de formulacao, nao de execucao, e cada uma consumiu um ciclo de montagem, execucao e revisao antes de aparecer.`,
    });
  }
  if (f.nao_absorvidas_pelo_lab.length) {
    saida.push({
      chave: "falha-nao-absorvida", tipo: "defeito", severidade: "media", papel_alvo: "diretor", dono: "diretor do lab",
      texto: `${f.nao_absorvidas_pelo_lab.length} falha(s) nao foram absorvidas pelo lab: ${f.nao_absorvidas_pelo_lab.map((x) => `${x.id}->${x.lab}`).join(", ")}. Enquanto a tecnica nao entrar em 'Tecnicas descartadas', o proximo diretor pode repetir a tentativa — o sistema pagou pela informacao e nao guardou.`,
    });
  }
  if (m.bloqueios.length >= LIMIARES.bloqueiosAbertos) {
    saida.push({
      // Z-044: era `revisor-critico`, e estava errado. `revisor-critico.md` nao menciona
      // `resolver` nem `retirar` — o papel sabe ESCREVER parecer, nao FECHAR parecer alheio, e
      // `OP-566` mediu exatamente isso 24h antes ("um ato que ninguem e mandado fazer"). Enquanto
      // `OP-566` estiver aberta, o dono e o `diretor`, que e quem decompoe bloqueio.
      chave: "bloqueios-abertos", tipo: "defeito", severidade: "alta", papel_alvo: "diretor", dono: "diretor, enquanto OP-566 estiver aberta: fechar parecer e ato de revisor-critico, mas nenhum degrau da escada o serve e o arquivo do papel nao ensina o comando",
      texto: `${m.bloqueios.length} entidade(s) com parecer bloqueante aberto: ${m.bloqueios.map((b) => b.alvo).join(", ")}. Trabalho a jusante segue se apoiando no que esta contestado.`,
    });
  }
  // Z-043: o unico achado que le `m.encerrados`, isto e, que compara a rodada de hoje com a
  // anterior em vez de olhar so o estoque de agora. Os outros 12 medem NIVEL; este mede
  // DERIVADA, e era o lado que faltava — `bloqueios-abertos` disparou em 23 de 23
  // retrospectivas com o contador indo de 3 a 37, e nenhuma rodada disse "esta subindo".
  //
  // LIMITE DECLARADO, e ele importa: isto NAO fecha o laco de melhoria. `emitir()` deduplica
  // por chave contra oportunidades nao encerradas, e `OP-018` (de `bloqueios-abertos`, aberta
  // desde 2026-08-12) prova que uma chave travada nunca mais emite. Este achado tem a mesma
  // trava. O que ele faz e nomear, na projecao de toda rodada, a medida que esta crescendo —
  // que hoje e informacao que a ferramenta calcula e joga fora.
  // Guarda: `achados` e chamada por testes e por chamadores que montam medidas parciais, e um
  // achado novo nao pode derrubar os outros 12 por um campo ausente. Sem `encerrados` nao ha
  // rodada anterior para comparar, e a derivada simplesmente nao existe.
  // FRENTE, nao medida: `op_abertas` e a soma que ja inclui as classes de defeito, entao sai do
  // gatilho (continua na tabela); e todas as `def_*` juntas contam como uma frente so.
  const frentesPioraram = (m.encerrados?.pioraram || []).filter((p) => p.chave !== "op_abertas");
  const classesDeDefeito = frentesPioraram.filter((p) => p.chave.startsWith("def_"));
  const frentes = frentesPioraram.filter((p) => !p.chave.startsWith("def_")).length + (classesDeDefeito.length ? 1 : 0);
  if (frentes >= LIMIARES.frentesQuePioraram) {
    const lista = frentesPioraram.map((p) => `${p.rotulo} ${p.antes}->${p.agora}`).join("; ");
    saida.push({
      chave: "passivo-crescendo", tipo: "defeito", severidade: "media", papel_alvo: "planejador", dono: "planejador: e quem converte fila em tarefa, e passivo que cresce e fila que nao vira trabalho",
      texto: `${frentes} frente(s) de passivo subiram desde a retrospectiva de ${m.encerrados.anterior}: ${lista}. Nivel alto e estado; nivel que sobe entre rodadas e passivo, e nenhum outro achado desta ferramenta mede a derivada. Frente, e nao medida: 'oportunidades abertas' fica fora do gatilho por ser a soma que inclui as classes de defeito, e as classes contam como uma so.`,
    });
  }
  if (m.labs.sem_objeto >= LIMIARES.labsSemObjeto) {
    saida.push({
      chave: "labs-sem-objeto", tipo: "registro", severidade: "media", papel_alvo: "diretor", dono: "diretor",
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
      chave: "fila-parada", tipo: "defeito", severidade: "alta", papel_alvo: "planejador", dono: "quem cria a tarefa: planejador ou diretor",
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
      chave: "gargalo-por-estado", tipo: "registro", severidade: "baixa", papel_alvo: "planejador", dono: "quem cria a tarefa: planejador ou diretor",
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
  // Severidade `baixa`, FORA de EMITEM ({alta, media}), pelo reescopo de T-072 (OP-371, saida
  // 2 do menor conserto de RC-T-072): o unico disparo fora da amostra de RES-T-072 (seis
  // instantes, ate 2026-08-24) era um lote de destravamento e nao uma taxa, e o gatilho nao
  // mede a forma da janela. Ate a condicao de forma existir, este achado e registro impresso,
  // como `gargalo-por-estado`, e nao abre oportunidade. Janela, limiar, condicao e texto nao
  // mudaram.
  const gr = m.vazao?.gargalo;
  if (gr && gr.passagens_recentes >= LIMIARES.passagensRecentesMin
        && gr.media_recente_horas != null && gr.media_horas > 0
        && gr.media_recente_horas / gr.media_horas >= LIMIARES.razaoEsperaRecente) {
    const r = Math.round((gr.media_recente_horas / gr.media_horas) * 100) / 100;
    saida.push({
      chave: "gargalo-espera-recente", tipo: "defeito", severidade: "baixa", papel_alvo: "planejador", dono: "quem cria a tarefa: planejador ou diretor",
      texto: `A espera recente em '${gr.estado}' esta ${r}x acima da propria media historica: ${gr.media_recente_horas}h por passagem fechada nos ultimos ${LIMIARES.janelaRecenteDias} dia(s) (${gr.passagens_recentes} fechamentos) contra ${gr.media_horas}h de media cumulativa em ${gr.passagens} passagens. As duas grandezas correm sobre o MESMO estado, entao a razao nao depende de escala nem da idade do repositorio; o que ela mede e que quem passou por '${gr.estado}' nesta janela esperou mais do que quem passou por ele na historia inteira. A soma \`horas\` nao serve de gatilho porque so cresce, e a media cumulativa nao serve porque amortece (OP-225): esta e a unica das tres que pode cair.`,
    });
  }
  // Troca de identidade do TOP-1. `vazao.gargalo` e "o estado que mais acumula", nao um alvo
  // fixo: pode trocar quando a serie se move, e os dois achados acima ficam calibrados contra
  // a identidade ANTIGA ate esta comparacao perceber a troca (OP-366, medido em `T-072` secao
  // 9.1 e reproduzido de forma independente por `agente-3`: trocou de `criada` para
  // `contexto_pendente` em `2026-08-22T16:00Z`). Severidade `media`, e nao `baixa`, porque o
  // silencio sobre a troca e o proprio defeito que `T-072`/`RC-T-096`-like leituras sofreriam.
  const ga = m.vazao?.anterior;
  if (ga && ga.estado && g && g.estado && ga.estado !== g.estado) {
    saida.push({
      chave: "vazao-gargalo-trocou", tipo: "registro", severidade: "media", papel_alvo: "planejador", dono: "quem cria a tarefa: planejador ou diretor",
      texto: `O estado com maior espera acumulada trocou de '${ga.estado}' (retrospectiva de ${ga.data}) para '${g.estado}' (agora). Todo achado chaveado no estado anterior - 'gargalo-por-estado' e 'gargalo-espera-recente' - foi calibrado contra a serie de '${ga.estado}' e passa a rodar sobre a serie de '${g.estado}' sem aviso, a nao ser por este achado.`,
    });
  }
  if (m.oportunidades.para_lab) {
    saida.push({
      chave: "op-para-lab", tipo: "registro", severidade: "baixa", papel_alvo: "curador", dono: "curador",
      texto: `${m.oportunidades.para_lab} oportunidade(s) marcada(s) para virar lab e ainda sem lab.`,
    });
  }
  // Regra do vazio (pulso-da-pesquisa.md §3): dois pulsos consecutivos MEDIDOS com zero
  // hipotese testada tem consequencia automatica na ordem do planejador, e o achado e o que
  // a declara em vigor. Um zero so, ou zero contra anterior nao-medido, nao dispara.
  const p = m.pulso;
  if (p && p.hipoteses_testadas.length === 0 && p.hipoteses_pulso_anterior === 0) {
    saida.push({
      chave: "regra-do-vazio", tipo: "defeito", severidade: "alta", papel_alvo: "planejador", dono: "planejador",
      texto: `Dois pulsos consecutivos com ZERO hipotese testada (ate ${p.periodo.fim}). A regra do vazio esta EM VIGOR: oportunidade de pesquisa com artefato pronto passa a frente de defeito de rastreabilidade na ordem de escolha, ate um pulso registrar ao menos uma hipotese testada (planejador.md secao 4). O rito esta andando e a ciencia nao.`,
    });
  }
  if (p && p.hipoteses_testadas.length === 0 && p.oportunidades_pesquisa.abertas === 0) {
    saida.push({
      // Z-044: era `curador`, e o dono em prosa dizia "curador e diretor" — o commit escolheu a
      // metade errada. `curador.md` tem um ato so (`labs.js criar`) e postura de excecao; o que
      // falta aqui e PRODUZIR oportunidade de pesquisa, e `diretor.md` §1 e explicito: "Voce nao
      // filtra: voce produz".
      chave: "funil-de-pesquisa-seco", tipo: "defeito", severidade: "alta", papel_alvo: "diretor", dono: "diretor: quem produz oportunidade de pesquisa quando a fila seca",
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
// Z-043: cada achado declara `papel_alvo`, e ele e o ENDERECO — `despertar.js` roteia a
// oportunidade ao ator que acorda naquele papel. O `dono` em prosa continua ao lado porque
// explica a escolha, mas prosa nao endereca ninguem: dos 12 achados, 8 tinham dono que era
// frase ("quem consegue produzir o artefato", "quem cria a tarefa: planejador ou diretor"), e a
// oportunidade nascia sem rota.
//
// Onde a prosa nomeia dois papeis, o campo escolhe quem executa o ATO, nao quem tem opiniao:
// fechar parecer e do `revisor-critico` (`revisao-critica.js resolver`/`retirar`), criar tarefa
// a partir da fila e do `planejador`, lab e do `diretor`, abrir lab e do `curador`.
//
// O valor e conferido na origem: `createOpportunity` recusa caminho, papel aposentado e papel
// sem documento em `research/governanca/papeis/`. Achado novo sem `papel_alvo` valido quebra o
// teste "todo achado declara papel_alvo roteavel".
const MARCA = "retrospectiva:";
const EMITEM = new Set(["alta", "media"]);

// Z-043: `criar` e `listar` entram por parametro, com o padrao de producao. Nao e enfeite de
// arquitetura — e a unica forma de exercitar esta funcao sem escrever na fila REAL:
// `createOpportunity` resolve o destino por `path.resolve(__dirname, "..", "..")` e ignora
// qualquer raiz que se passe, entao um teste honesto criaria oportunidade de verdade e queimaria
// um ID (aconteceu uma vez ao escrever este teste, e a fixture teve de ser removida a mao).
//
// E foi a ausencia desse teste que deixou a emissao morta por 20 dias: nada exercitava os
// argumentos, entao ninguem viu que `classe` nunca era passada. O defeito de raiz por constante
// e o mesmo que `zeladoria.js` teve (F11); consertar em `oportunidades.js` mexe na alocacao de
// ID, que e estado compartilhado, e por isso esta registrado em `OP-568` em vez de aqui.
function emitir(achadosLista, data, deps = {}) {
  const criar = deps.criar || createOpportunity;
  const listar = deps.listar || listOpportunities;
  const vivas = listar().filter(({ metadata }) => metadata.estado !== "encerrada" && metadata.estado !== "recusada");
  const jaAberta = new Set(vivas.map(({ metadata }) => {
    const m = String(metadata.origem || "").match(/retrospectiva:([a-z-]+)/);
    return m ? m[1] : null;
  }).filter(Boolean));

  const criadas = [], ignoradas = [];
  for (const achado of achadosLista) {
    try {
    if (!EMITEM.has(achado.severidade)) { ignoradas.push({ chave: achado.chave, motivo: `severidade ${achado.severidade}` }); continue; }
    if (jaAberta.has(achado.chave)) { ignoradas.push({ chave: achado.chave, motivo: "ja ha oportunidade viva com esta chave" }); continue; }
    const titulo = achado.texto.split(".")[0].trim().slice(0, 110);
    const tipo = achado.tipo || "defeito";
    const r = criar({
      titulo, tipo, data,
      papelAlvo: achado.papel_alvo,
      // Z-043: SEM ISTO A EMISSAO ESTAVA MORTA HA 20 DIAS. `createOpportunity` exige `classe`
      // quando o tipo e `defeito` desde 2026-08-13, e `emitir` nunca passou o campo: a chamada
      // lancava, e como o laco nao tem try/catch o PRIMEIRO achado de defeito derrubava a
      // emissao inteira — inclusive os de tipo `registro`, que passariam sozinhos. As duas unicas
      // oportunidades ja nascidas de retrospectiva (`OP-018`, `OP-019`) sao de 2026-08-12, o dia
      // ANTERIOR ao campo virar obrigatorio, e nenhuma nasceu depois.
      //
      // Por que `nao-classificada` e nao uma classe especifica: as seis classes foram derivadas
      // dos INSTRUMENTOS de descoberta de defeito CIENTIFICO (divergencia entre representacoes,
      // conclusao alem da amostra, regressao...). Achado operacional — fila parada, gargalo,
      // passivo crescendo — nao cai em nenhuma, e escolher a menos errada seria atribuir causa
      // que ninguem observou, que e o erro que o proprio comentario de `CLASSES_DEFEITO` diz que
      // o campo existe para impedir. A retrospectiva mede; quem triar classifica — a mesma
      // postura que ela ja declara para `custo`. A lacuna da taxonomia esta em `OP-568`.
      ...(tipo === "defeito" ? { classe: "nao-classificada" } : {}),
      origem: `${MARCA}${achado.chave} (${data})`,
      secoes: {
        oportunidade: achado.texto,
        porque: `Limiar cruzado na retrospectiva de ${data}. Dono nomeado pela medicao: ${achado.dono}. Roteada para \`${achado.papel_alvo}\`, que e quem executa o ato.${tipo === "defeito" ? " Nasce com `classe_defeito: nao-classificada`: a retrospectiva mede e nao diagnostica causa, e as seis classes cobrem defeito cientifico, nao operacional (`OP-568`). Quem triar classifica." : ""}`,
        custo: "Nao estimado pela retrospectiva: ela mede, nao dimensiona. Quem triar estima.",
        duplicata: `Deduplicado por chave \`${achado.chave}\` contra oportunidades nao encerradas. Nenhuma viva com esta chave no momento da emissao.`,
        // Z-044: sem `morte`, a secao fica so com o placeholder e `planejar.triar` RECUSA a
        // oportunidade na entrada — em TODO tipo, nao so em pesquisa. Medido em sandbox com o
        // `createOpportunity` real: as duas OPs emitidas nasciam e as duas eram recusadas por
        // "sem criterio de morte declarado". A emissao criava documento e nao criava trabalho.
        //
        // O criterio e derivavel do proprio achado, e e o mesmo para todos: o limiar que disparou
        // deixou de ser cruzado. Quem triar refina; o que nao pode e nascer sem nenhum.
        morte: `A medida que disparou este achado volta a ficar abaixo do limiar, e a retrospectiva seguinte nao emite \`${achado.chave}\` de novo. Se a tarefa derivada encerrar sem que a medida se mova, ela falhou: o conserto nao atacou o que a medicao apontou. Numero corrente na emissao: ver a secao 'Oportunidade'.`,
      },
      motivoHistorico: `limiar '${achado.chave}' cruzado na retrospectiva de ${data}: o achado precisava virar fila, e projecao nao e fila`,
    });
    criadas.push({ chave: achado.chave, id: r.id });
    } catch (erro) {
      // Z-044: sem isto, UM achado defeituoso derruba a emissao inteira — inclusive os que
      // passariam sozinhos. Foi o formato exato da pane de `classe`: o campo obrigatorio novo
      // apareceu em `createOpportunity`, `emitir` nao o passava, e a chamada lancava. O proximo
      // campo obrigatorio reproduz a pane; com o `catch`, ele custa uma linha em `ignoradas`.
      ignoradas.push({ chave: achado.chave, motivo: `falhou ao criar: ${erro.message}` });
    }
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
// `## Encerrados`, o quinto e ultimo item que `melhoria-continua.md` §4 exige: "o que
// melhorou desde a ultima, com a medida que comprova".
//
// Sem ele, o sistema so sabia contar problema. Toda leitura da retrospectiva saia enviesada
// para o pessimismo — nao porque as medidas mentissem, mas porque nenhuma delas podia cair
// visivelmente. Um loop de melhoria que nao consegue exibir melhoria nao fecha nem quando
// funciona.
//
// COMO COMPARA, e por que assim: cada retrospectiva grava um marcador `<!-- medidas ... -->`
// no rodape, no mesmo espirito do `<!-- pulso ... -->` que ja existia. A comparacao le o
// marcador da retrospectiva ANTERIOR e diffa contador a contador. Reparsear o markdown da
// anterior seria acoplar o formato de leitura ao de escrita; marcador e contrato estreito.
//
// O QUE ELE NAO PROVA, e a secao declara isso ao leitor: contador que caiu nao e conserto
// demonstrado. Parecer pode ter sido retirado, tarefa bloqueada pode ter sido cancelada,
// defeito pode ter sido reclassificado. A secao mostra a QUEDA e nomeia a medida; atribuir
// causa e leitura de quem le, e as outras secoes e que carregam o detalhe.
const COMPARAVEIS = [
  ["bloqueios", "pareceres bloqueantes abertos"],
  ["tarefas_bloqueadas", "tarefas em `bloqueada`"],
  ["op_abertas", "oportunidades abertas"],
  ["labs_sem_objeto", "labs sem objeto declarado"],
  ["nao_aplicado", "achados de retrospectiva sem fechar"],
];

function contadores(m) {
  const c = {
    bloqueios: m.bloqueios.length,
    tarefas_bloqueadas: m.tarefas.porEstado.bloqueada || 0,
    op_abertas: m.oportunidades.abertas,
    labs_sem_objeto: m.labs.sem_objeto,
    nao_aplicado: m.nao_aplicado.itens.length,
  };
  for (const d of m.oportunidades.por_classe || []) c[`def_${d.classe}`] = d.n;
  return c;
}

// O marcador da retrospectiva anterior a `hoje`. Anterior de verdade: reescrever a de hoje
// e comparar consigo mesma daria zero em tudo e chamaria isso de estabilidade.
// `dir` entra por parametro (com o default de producao) para o teste poder montar um
// diretorio de projecoes proprio. Sem isso a unica forma de exercitar a comparacao seria
// escrever na projecao real, que e regeneravel mas nao e area de teste.
function medidasAnteriores(hoje, dir = path.join(PROJECT_ROOT, "research", "projecoes")) {
  if (!fs.existsSync(dir)) return null;
  const datas = fs.readdirSync(dir)
    .map((n) => n.match(/^retrospectiva-(\d{4}-\d{2}-\d{2})\.md$/))
    .filter(Boolean).map((x) => x[1]).filter((d) => d < hoje).sort();
  for (const data of datas.reverse()) {
    try {
      // Z-044: era `.match(...)` nao-global, que pega a PRIMEIRA ocorrencia — e a primeira, em
      // tres das quatro projecoes com marcador, e a PROSA que esta propria ferramenta imprime
      // quando nao ha base ("Esta rodada grava o dela; a comparacao comeca na proxima"). O
      // resultado era `valores` vazio e NAO-nulo: nao caia para uma projecao mais antiga, e toda
      // medida era pulada por `!Number.isFinite(antes)`. Consequencia medida: `melhoraram` e
      // `pioraram` NUNCA foram nao-vazios em producao, e a secao "Encerrados" dizia "nenhuma
      // medida comparavel caiu" enquanto `bloqueios` ia de 29 a 37. A ultima ocorrencia e a que
      // a ferramenta grava (`renderizar` a escreve no fim do documento).
      const marcas = [...fs.readFileSync(path.join(dir, `retrospectiva-${data}.md`), "utf8").matchAll(/<!-- medidas ([^>]*)-->/g)];
      const marca = marcas.at(-1);
      if (!marca) continue;
      const valores = {};
      for (const par of marca[1].trim().split(/\s+/)) {
        const i = par.lastIndexOf("=");
        if (i > 0) valores[par.slice(0, i)] = Number(par.slice(i + 1));
      }
      // Marcador presente mas sem par legivel nao e base: seguir para uma projecao mais antiga
      // em vez de declarar "comparei e nada mudou", que foi o efeito do defeito anterior.
      if (!Object.keys(valores).length) continue;
      return { data, valores };
    } catch { /* projecao ilegivel: validar.js reporta */ }
  }
  return null;
}

function medirEncerrados(m, hoje, dir) {
  const agoraC = contadores(m);
  const anterior = medidasAnteriores(hoje, dir);
  if (!anterior) return { anterior: null, contadores: agoraC, melhoraram: [], pioraram: [] };
  const rotulo = (k) => (COMPARAVEIS.find(([c]) => c === k) || [])[1]
    || (k.startsWith("def_") ? `defeitos vivos da classe \`${k.slice(4)}\`` : k);
  const melhoraram = [];
  // Z-043: `pioraram` era um CONTADOR, e a projecao imprimia "N medida(s) subiram" sem dizer
  // quais. A comparacao ja sabia o nome e o numero das duas pontas e jogava fora justamente o
  // lado que importa: `bloqueios-abertos` foi de 3 a 37 em 23 retrospectivas seguidas e nenhuma
  // rodada acusou o crescimento. Agora e lista, com a mesma forma de `melhoraram`.
  const pioraram = [];
  for (const [k, v] of Object.entries(agoraC)) {
    const antes = anterior.valores[k];
    if (!Number.isFinite(antes)) continue;
    if (v < antes) melhoraram.push({ chave: k, rotulo: rotulo(k), antes, agora: v, queda: antes - v });
    else if (v > antes) pioraram.push({ chave: k, rotulo: rotulo(k), antes, agora: v, alta: v - antes });
  }
  melhoraram.sort((a, b) => b.queda - a.queda);
  pioraram.sort((a, b) => b.alta - a.alta);
  return { anterior: anterior.data, contadores: agoraC, melhoraram, pioraram };
}

function medirNaoAplicado(oportunidades, root, tarefas, agora) {
  // T-170 / `DEC-006`: `sem_desfecho` fica FORA de TERMINAIS_OP, e a omissao e declarada. Esta
  // secao mede "achado marcado que ainda nao foi aplicado"; uma OP `sem_desfecho` e literalmente
  // um achado que nao foi aplicado — a tarefa dela terminou e nada a resolveu —, entao ela tem
  // de continuar aparecendo. Trata-la como terminal apagaria da retrospectiva exatamente a
  // faixa que `DEC-006` criou para tornar visivel. O mesmo raciocinio vale para os dois outros
  // pares `["encerrada", "recusada"]` deste arquivo (defeitos vivos por classe, e a deduplicacao
  // de `emitir`): nos tres o par significa "decisao ja tomada", e sobre `sem_desfecho` nao ha
  // decisao tomada. Nenhum dos tres muda.
  const TERMINAIS_OP = new Set(["encerrada", "recusada"]);
  const TERMINAIS_T = new Set(["concluida", "cancelada", "falhou"]);
  const nascidas = oportunidades.filter((o) => String(o.origem || "").startsWith(MARCA));
  const paradas = nascidas.filter((o) => !TERMINAIS_OP.has(o.estado));
  if (!paradas.length) return { total_marcadas: nascidas.length, itens: [] };

  // O vinculo oportunidade -> tarefa nao existe em campo: a tarefa cita a OP no corpo. Le uma
  // vez so, e so quando ha item `em_tarefa` para resolver — varrer 100+ tarefas para nada
  // seria custo que a secao nao paga.
  const porOP = new Map();
  // T-170: `sem_desfecho` entra na condicao pelo mesmo motivo que `em_tarefa` — e a faixa em que
  // NOMEAR a tarefa muda o que o leitor faz a seguir. Sem isto a situacao sairia sem o T-NNN.
  if (paradas.some((o) => o.estado === "em_tarefa" || o.estado === "sem_desfecho")) {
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
    } else if (o.estado === "sem_desfecho") {
      // T-170: sem este ramo a OP cairia no padrao "aguarda triagem do planejador", que e falso
      // duas vezes — ela ja passou pelo planejador e a triagem nao a aceita de volta
      // (`planejar.js:224` so serve `aberta` e `aceita`). O ato que falta e sobre a propria OP.
      situacao = t
        ? `\`sem_desfecho\`: ${t.tarefa} terminou em \`${t.status}\` e nada a resolveu — refazer, encerrar apontando o que resolveu, ou recusar com motivo`
        : "`sem_desfecho`: a tarefa derivada terminou e nada a resolveu — refazer, encerrar apontando o que resolveu, ou recusar com motivo";
    }
    return { id: o.id, chave, nascida, idade_dias: nascida ? Math.round((agora - Date.parse(nascida)) / DIA) : null, estado: o.estado, situacao };
  });
  itens.sort((x, y) => (y.idade_dias ?? -1) - (x.idade_dias ?? -1));
  return { total_marcadas: nascidas.length, itens };
}

function renderizar(m, a, g = null) {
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
    // Z-005: a projecao passa a declarar QUAL item do gatilho a produziu e com que numero.
    // Sem isso, seis projecoes congeladas ficaram sem nomear item nenhum, e nao foi possivel
    // excluir que as emissoes de 08-16 e 08-18 tivessem cruzado outro item que nao os
    // terminais.
    ...(g ? [
      "## Gatilho",
      "",
      "> Item da secao 1 de `melhoria-continua.md` que produziu esta emissao. Periodo medido:",
      `> desde **${g.desde || "o início da história"}**.`,
      "",
      ...(g.disparou
        ? g.cruzados.map((c) => `- **${c.chave}** = ${c.numero} (limiar ${c.limiar}) — ${c.texto}${c.declarado ? " — **declarado** por quem emitiu, não inferido dos eventos" : ""}`)
        : ["- **nenhum** — emitida com `--forcar`, fora do gatilho. Não conta como retrospectiva por acúmulo."]),
      "",
      `<!-- gatilho ${g.disparou ? g.cruzados.map((c) => `${c.chave}=${c.numero}`).join(" ") : "nenhum forcada=1"} -->`,
      "",
    ] : []),
    "> GERADO por `research/ferramentas/retrospectiva.js`. Mede o fluxo e, na seção",
    "> `## Pulso da pesquisa`, o fim que o fluxo serve.",
    "",
    "## Pulso da pesquisa",
    "",
    "> Par da retrospectiva (`research/governanca/FLUXO.md` §13): mede a",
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
    `- labs com atividade de pesquisa: **${m.pulso.labs_ativos.n}** de ${m.pulso.labs_ativos.total}${m.pulso.labs_ativos.n ? ` — ${m.pulso.labs_ativos.ids.join(", ")}` : ""} (labs com tarefa de qualquer classe: **${m.pulso.labs_ativos.n_qualquer_classe}**${m.pulso.labs_ativos.n_qualquer_classe ? ` — ${m.pulso.labs_ativos.ids_qualquer_classe.join(", ")}` : ""}) — fonte: campo \`lab\`/\`classe\` de \`tarefa.md\`, tarefa não-terminal ou terminal no período (\`OP-343\`: \`lab.log.md\` media escrita no arquivo, não pesquisa)`,
    `- oportunidades de pesquisa: abertas **${m.pulso.oportunidades_pesquisa.abertas}**${m.pulso.oportunidades_pesquisa.idade_mediana_dias != null ? ` (idade mediana ${m.pulso.oportunidades_pesquisa.idade_mediana_dias} dia(s))` : ""}, aceitas/em tarefa ${m.pulso.oportunidades_pesquisa.aceitas}${m.pulso.oportunidades_pesquisa.sem_desfecho ? `, **sem desfecho ${m.pulso.oportunidades_pesquisa.sem_desfecho}** (a tarefa terminou e nada as resolveu)` : ""} — fonte: front matter em \`research/oportunidades/\``,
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
         "> Defeito encerrado antes de o campo existir aparece como `sem-classe-declarada`, e não como",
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
    `- terminais: **${m.vazao.terminais.total}** (${Object.entries(m.vazao.terminais.por_desfecho).map(([k, v]) => `${k} ${v}`).join(", ")}), mediana de **${m.vazao.terminais.mediana_horas ?? "—"}h** e **${m.vazao.terminais.mediana_eventos ?? "—"}** transições da criação ao fim`,
    `- só \`concluida\`: **${m.vazao.terminais.concluidas.total}**, mediana de **${m.vazao.terminais.concluidas.mediana_horas ?? "—"}h**`,
    // Z-040: sem a quebra por classe a mediana geral nao descreve nenhuma populacao real.
    `- mediana por classe (só \`concluida\`): ${Object.entries(m.vazao.terminais.por_classe).map(([c, v]) => `\`${c}\` **${v.mediana_horas_concluidas ?? "—"}h** em ${v.concluidas}`).join(" · ") || "—"}`,
    `- gargalo: **\`${m.vazao.gargalo?.estado ?? "—"}\`** com ${m.vazao.gargalo?.horas ?? 0}h somadas em ${m.vazao.gargalo?.passagens ?? 0} passagens${m.vazao.anterior?.estado && m.vazao.anterior.estado !== (m.vazao.gargalo?.estado ?? null) ? ` — **trocou** desde a retrospectiva de ${m.vazao.anterior.data} (era \`${m.vazao.anterior.estado}\`)` : ""}`,
    `- viva parada há mais tempo: ${m.vazao.parada_mais_antiga ? `**${m.vazao.parada_mais_antiga.id}** em \`${m.vazao.parada_mais_antiga.estado}\` há ${m.vazao.parada_mais_antiga.horas}h` : "_nenhuma_"}`,
    "",
    `<!-- vazao gargalo_estado=${m.vazao.gargalo?.estado ?? "—"} -->`,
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
    "## Encerrados",
    "",
    "> Exigido por `melhoria-continua.md` §4: *\"o que melhorou desde a última, com a medida",
    "> que comprova\"*. Sem esta seção nenhuma medida podia **cair** visivelmente, e a leitura",
    "> da retrospectiva saía enviesada para o pessimismo mesmo quando o fluxo melhorava.",
    "",
    "> **O que uma queda NÃO prova.** Contador menor não é conserto demonstrado: parecer pode",
    "> ter sido retirado, tarefa bloqueada pode ter sido cancelada, defeito pode ter sido",
    "> reclassificado. A seção exibe a queda e nomeia a medida; a causa está nas outras seções.",
    "",
    ...(m.encerrados.anterior === null
      ? ["_Sem base de comparação:_ nenhuma retrospectiva anterior carrega o marcador",
         "`<!-- medidas ... -->`. Esta rodada grava o dela; a comparação começa na próxima.",
         ""]
      : [`- comparado com a retrospectiva de **${m.encerrados.anterior}**`,
         ...(m.encerrados.melhoraram.length
           ? ["",
              "| medida | antes | agora | queda |",
              "|---|--:|--:|--:|",
              ...m.encerrados.melhoraram.map((e) => `| ${e.rotulo} | ${e.antes} | ${e.agora} | **-${e.queda}** |`)]
           : ["- **nenhuma medida comparável caiu.** Isso não é atestado de parada: as medidas",
              "  cobrem o que se sabia contar, e melhoria fora delas não aparece aqui"]),
         "",
         ...(m.encerrados.pioraram.length
           ? [`> ${m.encerrados.pioraram.length} medida(s) comparável(is) **subiram** desde ${m.encerrados.anterior}. Esta seção mostra o que melhorou; o que piorou vai nomeado abaixo, porque contar sem nomear foi como \`bloqueios-abertos\` passou de 3 a 37 em 23 retrospectivas sem nenhuma acusar o crescimento.`, "",
              "| medida | antes | agora | alta |", "|---|--:|--:|--:|",
              ...m.encerrados.pioraram.map((e) => `| ${e.rotulo} | ${e.antes} | ${e.agora} | **+${e.alta}** |`), ""]
           : []),
        ]),
    "## Achados",
    "",
  ];
  if (!a.length) l.push("Nenhum limiar cruzado nesta rodada. Isso não é atestado de saúde: os limiares cobrem o que se sabia medir.", "");
  for (const x of a) l.push(`### ${x.severidade} — dono: ${x.dono}`, "", x.texto, "");
  // Marcador de contadores, no mesmo espirito do `<!-- pulso ... -->`: e o que a proxima
  // rodada le para montar `## Encerrados`. Contrato estreito de proposito — reparsear a
  // tabela em markdown acoplaria o formato de leitura ao de escrita.
  l.push("", `<!-- medidas ${Object.entries(m.encerrados.contadores).map(([k, v]) => `${k}=${v}`).join(" ")} -->`, "");
  return l.join("\n");
}

// Z-005 (migrado de OP-188). `main()` escrevia a projecao incondicionalmente: o gatilho da
// secao 1 de `melhoria-continua.md` nunca era consultado, entao emissao por gatilho e emissao
// por chamada avulsa eram indistinguiveis depois do fato — e a projecao nunca dizia QUAL dos
// quatro itens disparou.
//
// Dois dos quatro itens sao mecanicos e a ferramenta os mede sozinha. Os outros dois
// (bloqueante reincidente, defeito de norma/ferramenta que travou o fluxo) dependem de
// julgamento e NAO sao inferiveis dos eventos; quem os observou nomeia com `--gatilho`.
//
// A escolha de recusar em vez de emitir mesmo assim e deliberada: retrospectiva emitida sem
// gatilho e exatamente a "retrospectiva vazia em semana parada" que a secao 1 existe para
// evitar. `--forcar` continua disponivel e fica gravado na projecao.
const ITENS_GATILHO = {
  terminais: { limiar: 10, texto: "tarefas terminais desde a ultima retrospectiva" },
  devolucoes: { limiar: 3, texto: "devolucoes ou rejeicoes desde a ultima retrospectiva" },
  bloqueante_reincidente: { limiar: 1, texto: "achado bloqueante que ja tinha aparecido antes", manual: true },
  defeito_de_fluxo: { limiar: 1, texto: "defeito de norma ou ferramenta que travou o fluxo", manual: true },
};

function contarDevolucoes(root, inicio) {
  let n = 0;
  for (const tarefa of listTasks(root)) {
    for (const evento of eventosDe(root, tarefa.id)) {
      if (evento.payload?.estado_destino !== "devolvida") continue;
      if (inicio === null) { n += 1; continue; }
      const quando = Date.parse(evento.at);
      if (Number.isFinite(quando) && quando >= inicio) n += 1;
    }
  }
  return n;
}

function gatilho(m, options = {}) {
  const root = options.root || RAIZ_TAREFAS;
  const desde = m.pulso.periodo.inicio;
  const inicio = desde ? Date.parse(desde + "T00:00:00-03:00") : null;
  const terminais = m.pulso.terminais_por_classe.reduce((s, c) => s + c.n, 0);
  const devolucoes = contarDevolucoes(root, inicio);
  const medido = { terminais, devolucoes };
  const cruzados = [];
  for (const [chave, item] of Object.entries(ITENS_GATILHO)) {
    if (item.manual) continue;
    if (medido[chave] >= item.limiar) cruzados.push({ chave, numero: medido[chave], limiar: item.limiar, texto: item.texto, declarado: false });
  }
  const declarado = String(options.gatilho || "").trim();
  if (declarado && ITENS_GATILHO[declarado]) {
    const item = ITENS_GATILHO[declarado];
    if (!cruzados.some((c) => c.chave === declarado)) {
      cruzados.push({ chave: declarado, numero: medido[declarado] ?? item.limiar, limiar: item.limiar, texto: item.texto, declarado: true });
    }
  }
  return { desde, medido, cruzados, disparou: cruzados.length > 0 };
}

function main(argv) {
  const o = {};
  for (let i = 0; i < argv.length; i += 1) {
    if (!argv[i].startsWith("--")) continue;
    o[argv[i].slice(2)] = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[(i += 1)] : "true";
  }
  const m = medir({ root: o.root });
  const a = achados(m);
  const g = gatilho(m, { root: o.root, gatilho: o.gatilho !== "true" ? o.gatilho : null });
  if (o.json === "true") { process.stdout.write(`${JSON.stringify({ ...m, achados: a, gatilho: g }, null, 2)}
`); return 0; }
  const forcado = o.forcar === "true";
  if (!g.disparou && !forcado) {
    console.log(`[RETROSPECTIVA] nenhum item do gatilho cruzou desde ${g.desde || "o inicio"}: ${g.medido.terminais}/10 terminais, ${g.medido.devolucoes}/3 devolucoes.`);
    console.log("Os outros dois itens dependem de julgamento e nao sao inferiveis dos eventos.");
    console.log("Se um deles ocorreu, nomeie: --gatilho bloqueante_reincidente | --gatilho defeito_de_fluxo.");
    console.log("Para emitir sem gatilho (fica gravado na projecao): --forcar true.");
    return 0;
  }
  // O nome colidia por dia: duas emissoes na mesma data sobrescreviam a primeira em silencio.
  let destino = path.join(PROJECT_ROOT, "research", "projecoes", `retrospectiva-${m.data}.md`);
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  for (let n = 2; fs.existsSync(destino); n += 1) {
    destino = path.join(PROJECT_ROOT, "research", "projecoes", `retrospectiva-${m.data}-${n}.md`);
  }
  fs.writeFileSync(destino, renderizar(m, a, g), "utf8");
  console.log(`gerado: ${path.relative(PROJECT_ROOT, destino).split(path.sep).join("/")}`);
  if (g.disparou) g.cruzados.forEach((c) => console.log(`gatilho: ${c.chave} = ${c.numero} (limiar ${c.limiar})${c.declarado ? " [declarado]" : ""}`));
  else console.log("gatilho: NENHUM — emitida com --forcar");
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

module.exports = { ITENS_GATILHO, LIMIARES, achados, gatilho, emitir, gargaloAnterior, gargaloComoDe, linhaDoTempoGargalo, medir, medirEncerrados, medirNaoAplicado, medirPulso, medirVazao, regraDoVazio, renderizar, ultimosPulsos };

## research/ferramentas/tarefas.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.tarefas
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-04
// atualizado_em: 2026-10-12
"use strict";

const { execFileSync } = require("node:child_process");
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { parseMarkdownFile } = require("./metadata.js");
const { acquireLease, isExpired, readLease, releaseLease, renewLease } = require("./lease.js");
const { papelAposentado } = require("./papeis.js");
// T-177 — a cobranca do quorum de nivel 3 na TRANSICAO. Ate esta linha existir,
// `linhagensDaTarefa` estava exportada e ninguem a chamava fora da CLI da propria catraca: o
// quorum de nivel 3 era prosa, e `T-176` foi concluida-tentada com 2 linhagens sem que nada
// barrasse. As duas linhas (este require e a chamada de `exigirQuorumNivel3`) sao ancoras de
// LINHA INTEIRA da catraca, entao tira-las reprova `validar.js` no mesmo ato.
const { ARQUIVOS_ANCORADOS, NIVEIS, linhagensDaTarefa, noEscopo } = require("./catraca-normativa.js");
// Carregado sob demanda: `propor.js` requer `tarefas.js`, e o ciclo quebraria no topo.
const propostasPendentes = (dir) => require("./propor.js").propostasPendentes(dir);

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");

const TASK_ID = /^T-\d{3,}$/;
const CLAIM_TTL_MS = 5 * 60 * 1000;
const EXECUCAO_CLAIM_TTL_MS = 4 * 60 * 60 * 1000;
const ESTADOS_DE_VEREDITO = new Set(["em_revisao", "em_conformidade"]);
// `em_conformidade` separa os dois eixos de julgamento, que sao independentes: o critico
// julga MERITO (a evidencia sustenta a conclusao?) e o integrador julga RITO (a entrega
// cumpriu o processo?). Entrega impecavel no rito pode nao sustentar a propria conclusao, e
// o inverso tambem acontece — colapsar os dois num estado so faz um dos eixos sumir.
//
// O estado tambem e o que torna a condicao 4 de AGENTS.md secao 2.5 executavel em vez de
// declarativa: antes dele, o fluxo ia de `em_revisao` direto a `concluida` e o integrador
// era papel escrito que nunca era chamado.
const STATES = [
  "criada", "contexto_pendente", "montando_contexto", "contexto_pronto",
  "reivindicada", "executando", "resultado_entregue", "em_revisao", "em_conformidade",
];
const TERMINAL = new Set(["concluida", "falhou", "cancelada"]);
// Fonte unica para os consumidores que perguntam se uma tarefa ainda ocupa a fila. Uma
// devolucao e uma conformidade pendente continuam esperando trabalho e portanto sao vivas.
// `bloqueada` fica deliberadamente fora: ela sai da fila de execucao e vira decisao do
// diretor (comentario da aresta lateral abaixo). Duplicar esta lista em planejar.js e
// labs.js fez ambos esquecerem `devolvida` e ainda divergirem sobre `em_conformidade`
// (OP-218; o segundo atomo ja aparecia em OP-140).
const ESTADOS_VIVOS = new Set([
  "criada", "contexto_pendente", "montando_contexto", "contexto_pronto", "reivindicada",
  "executando", "resultado_entregue", "em_revisao", "em_conformidade", "devolvida",
]);
// Classe de trabalho. Nao e taxonomia cientifica: e o eixo pelo qual a fila e cotada, para
// que um lote de migracao nao consuma sozinho o teto e deixe a pesquisa sem vaga.
const CLASSES = new Set(["pesquisa", "migracao", "plataforma"]);

// Prioridade de ATENDIMENTO: menor e antes. Existe porque o papel `diretor` manda ordenar o
// plano por "informacao por ciclo" — primeiro o experimento que mais reduz incerteza — e
// essa decisao nao tinha onde morar: o despertar servia FIFO por `atualizado_em`, entao a
// ordem que o diretor escolhia era descartada na hora de servir.
//
// Faixa 0-9 e nao um numero livre: escala aberta convida a inflacao, e prioridade em que
// todo mundo e 0 nao ordena nada. Tarefa sem o campo e legado e vale PRIORIDADE_PADRAO.
const PRIORIDADE_MIN = 0, PRIORIDADE_MAX = 9, PRIORIDADE_PADRAO = 5;
// Posse da etapa 0. Compartilhada com despertar.js para que a decisao de oferecer e a porta
// que registra a retomada usem o MESMO relogio; duas constantes iguais voltariam a divergir.
const MONTAGEM_TTL_MS = 4 * 60 * 60 * 1000;
const NEXT = Object.fromEntries(STATES.map((state, index) => [state, new Set(index === STATES.length - 1 ? [...TERMINAL] : [STATES[index + 1]])]));
for (const state of TERMINAL) NEXT[state] = new Set();
// Uma admissao invalida precisa poder ser anulada antes de gastar montagem e execucao.
// Sem esta aresta, tarefa criada automaticamente durante um congelamento so poderia ser
// cancelada depois de fabricar estados intermediarios que nunca aconteceram de verdade.
NEXT.criada.add("cancelada");
// T-273 (RES-T-272 secao 4.B): `contexto_pronto -> executando` no mesmo ato, so para quem assinou
// `contexto_pronto` e adquirindo a lease de execucao ali. `contexto_pronto -> reivindicada` continua
// valendo (e e o unico caminho para quem nao e o signatario, que continua recusado), assim como
// `devolvida -> reivindicada`. Aresta ACRESCENTADA: nenhuma guarda de `reivindicada` foi tocada.
NEXT.contexto_pronto.add("executando");
// OP-523/OP-524: reentrada registra, sob a lease de mutacao, quem retomou uma montagem cuja
// posse expirou. A aresta e guardada em transitionTask: dentro do TTL ela e recusada, logo
// nao abre uma rota geral de autotransicao nem permite que dois retomadores virem donos.
NEXT.montando_contexto.add("montando_contexto");
// Merito reprovado encerra na hora: nao ha por que conferir o rito de uma entrega cuja
// conclusao nao se sustenta.
NEXT.em_revisao.add("falhou");
NEXT.em_revisao.add("cancelada");

// `bloqueada` nao esta na cadeia linear: e uma saida LATERAL de qualquer estado de trabalho.
//
// Existe por causa de uma livelock real. T-001 ficou em `montando_contexto`, cujo proximo
// estado e "retomar montagem", e o corpus media 1,34 MB contra um limite de 1 MB — a tarefa
// era impossivel como escrita. Quem montava acertou ao recusar e ao parar na borda da propria
// autoridade (decompor e do diretor). Mas o despertar continuou entregando a MESMA tarefa a
// cada ator que acordava, e como `montando_contexto` tem prioridade alta, o diretor nunca
// era chamado. Tres agentes gastaram tres rodadas no mesmo muro.
//
// Uma tarefa bloqueada sai da fila de execucao e vira trabalho de quem pode destrava-la.
//
// `em_revisao` entrou por OP-081 (medido em T-038, 2026-08-15): um parecer BLOQUEANTE do
// revisor-critico nao tinha para onde ir — `em_conformidade` e barrada pela porta 5,
// `falhou` e decisao do integrador — e a tarefa ficava presa no topo da fila do despertar,
// servida a cada critico que acordasse sem que nenhum pudesse fechar a rodada.
// a norma de entao (hoje `FLUXO.md` §5) ja prescrevia esta saida ("a tarefa vai para 'bloqueada' com
// --oportunidade") antes de a maquina a implementar: aqui o codigo alcanca a norma escrita,
// nao o contrario. `bloqueada` continua exigindo `--oportunidade` (porta 3), entao o achado
// do critico sai da pasta da tarefa em vez de morrer nela.
//
// `contexto_pendente` entrou por OP-714 (medido em T-138, achado em T-181, consertado em T-183,
// 2026-09-10): era o unico estado de trabalho sem saida lateral, e e alcancavel por quem ja
// julgou, porque `bloqueada -> contexto_pendente` e a volta depois de um bloqueio. A separacao
// recusa `montando_contexto` a quem julgou (SEPARACAO_VIOLADA), entao o julgador ficava sem
// porta nenhuma: em T-138 o ator que abriu `em_revisao` e depois a devolveu a
// `contexto_pendente` nao conseguia tira-la, e sair custou tres despachos — uma montagem
// formal sem bundle so para alcancar `bloqueada`, o bloqueio e o cancelamento pelo diretor.
// Saida escolhida pelo planejador: (b), esta linha. NAO a (a), `contexto_pendente ->
// cancelada` direta: `cancelada` nao esta em EXIGEM_ATOR, entao a aresta abriria cancelamento
// sem ator registrado num estado que ja pode ter tido julgamento, e pularia a decisao que a
// norma da ao diretor na saida do bloqueio (FLUXO.md §3 e §5). `criada ->
// cancelada` se justifica porque `criada` nunca teve julgamento; `contexto_pendente` pode ter.
// Por aqui o bloqueio continua exigindo --oportunidade (porta 3) e cancelar segue sendo ato
// do diretor a partir de `bloqueada`.
const BLOQUEAVEIS = new Set(["contexto_pendente", "montando_contexto", "contexto_pronto", "reivindicada", "executando", "resultado_entregue", "em_revisao"]);
for (const estado of BLOQUEAVEIS) NEXT[estado].add("bloqueada");
// Sair do bloqueio: `contexto_pendente` remonta do zero apos a tarefa ser reescopada, e
// `cancelada` e o caso em que ela foi decomposta e as filhas a substituem.
NEXT.bloqueada = new Set(["contexto_pendente", "cancelada"]);

// OP-077 (medido em T-037, 2026-08-15): o papel `revisor-integrador` declara tres saidas —
// aceitar, DEVOLVER POR DEFEITO FORMAL, rejeitar — e `revisor-integrador.md` §7 nomeia
// `return_for_formal_fix` como decisao valida; `FLUXO.md` §6 tambem a lista. Mas `NEXT` so
// oferecia, de `em_conformidade`, os tres terminais: o defeito formal (a UNICA classe que o
// proprio papel manda nao consumir tentativa cientifica — §3) nao tinha aresta. Aqui o
// codigo alcanca a norma ja escrita nos dois documentos acima, nao o contrario.
//
// O alvo era `resultado_entregue` — reentrar no mesmo ponto por onde a cadeia de julgamento
// ja sabia correr, sem estado extra. Medido em T-057 e trocado aqui (T-070): reentrar em
// `resultado_entregue` poe a tarefa, no instante seguinte a devolucao, no estado que o
// despertar serve ao `revisor-critico` — e a fila volta a oferecer JULGAMENTO de uma entrega
// que ninguem consertou. O defeito formal e trabalho de EXECUTOR, e o estado tem de dizer isso.
//
// `devolvida` e lateral, como `bloqueada`: nao entra na cadeia linear, e sai dela por
// `reivindicada` (o conserto), `bloqueada` (o defeito nao cabe nesta tarefa) ou `cancelada`.
// O preco e explicito: a maquina ganha um estado, e `exigirSeparacao` ganha a excecao que
// deixa o EXECUTOR ORIGINAL retomar — consertar o proprio defeito formal nao e julgar-se.
NEXT.em_conformidade.add("devolvida");
// OP-354: o integrador tambem encontra defeitos fora da outbox (bundle, tarefa ou
// ferramenta). Nesses casos `devolvida` manda o problema ao executor errado, `falhou`
// falsifica um resultado cientifico e `concluida` o enterra. A saida lateral usa a mesma
// porta global de `bloqueada`, portanto continua exigindo uma OP que leve o achado ao
// diretor. OP-404 acrescentou o segundo caso: sem esta aresta, tornar a memoria de atores
// estrita pode deixar `em_conformidade` sem nenhum ator elegivel.
NEXT.em_conformidade.add("bloqueada");
NEXT.devolvida = new Set(["reivindicada", "bloqueada", "cancelada"]);

function taskError(code, message) { const error = new Error(message); error.code = code; return error; }
function stable(value) {
  if (Array.isArray(value)) return value.map(stable);
  if (value && typeof value === "object") return Object.fromEntries(Object.keys(value).sort().map((key) => [key, stable(value[key])]));
  return value;
}
function sha256(value) { return crypto.createHash("sha256").update(value).digest("hex"); }
// O arquivo tarefa.md mistura duas coisas: o contrato imutavel entregue ao executor e a
// projecao operacional da cadeia. Toda transicao muda somente `estado_operacional` e
// `atualizado_em`; usar o hash bruto como identidade do contrato fez a propria maquina
// invalidar o bundle que acabara de aceitar (OP-157/273) e bloquear a segunda volta
// (OP-420). O digest abaixo remove exatamente esses dois campos, preservando id, papel,
// classe, prioridade, criterio de morte, objetivo e instrucoes.
function taskContractDigest(value) {
  const text = Buffer.isBuffer(value) ? value.toString("utf8") : String(value);
  const contract = text
    .replace(/^estado_operacional:[^\r\n]*(?:\r?\n)/m, "")
    .replace(/^atualizado_em:[^\r\n]*(?:\r?\n)/m, "");
  return sha256(contract);
}
function eventHash(event) { const unsigned = { ...event }; delete unsigned.hash; return sha256(JSON.stringify(stable(unsigned))); }
function ensureId(id) { if (!TASK_ID.test(id)) throw taskError("INVALID_TASK_ID", `ID invalido: ${id}`); return id; }
// UMA convencao de raiz para o arquivo inteiro, e e a de `despertar.js` (que resolve a MESMA
// `--root research/tarefas` contra PROJECT_ROOT) e a de `propor.js:raizDeTarefas` (OP-261).
// Aqui a raiz saia de `path.resolve(root)`, ancorada no cwd: com o cwd fora do projeto e o
// root relativo que a norma (hoje `FLUXO.md` §3) manda passar, uma ferramenta achava as tarefas e a
// outra nao achava as oportunidades — `estadoDaOportunidade` devolvia `estado: null`,
// `bloqueiosAbertos` nao contava nenhuma como `aberta`, e o portao BLOQUEIO_AINDA_ABERTO
// parava de barrar EM SILENCIO (`Z-034`, medido em RC-T-146 caso A3).
// Raiz absoluta continua absoluta: so o caminho relativo troca de ancora.
function raizAbsoluta(root) { return path.resolve(PROJECT_ROOT, root); }

function resolveWithin(root, relative, label = "caminho") {
  if (typeof relative !== "string" || !relative || path.isAbsolute(relative) || relative.includes("\0")) throw taskError("INVALID_PATH", `${label} invalido.`);
  const base = raizAbsoluta(root); const resolved = path.resolve(base, relative);
  if (resolved === base || !resolved.startsWith(`${base}${path.sep}`)) throw taskError("INVALID_PATH", `${label} escapa da raiz.`);
  return resolved;
}
function taskDirectory(root, id) { return resolveWithin(root, ensureId(id), "tarefa"); }

function validateBundleReady(directory, id) {
  const bundle = path.join(directory, "bundle");
  const manifestPath = path.join(bundle, "manifesto.md"), proofPath = path.join(bundle, "prova-contexto.md"), contextPath = path.join(bundle, "contexto.md"), snapshotPath = path.join(bundle, "tarefa.md");
  for (const file of [manifestPath, proofPath, contextPath, snapshotPath]) {
    if (!fs.existsSync(file) || !fs.lstatSync(file).isFile() || fs.lstatSync(file).isSymbolicLink()) throw taskError("BUNDLE_NOT_READY", `Bundle incompleto para ${id}: ${path.basename(file)}.`);
  }
  const manifest = parseMarkdownFile(manifestPath).metadata, proof = parseMarkdownFile(proofPath).metadata;
  if (manifest?.tipo_documento !== "operacao.manifesto_contexto" || manifest.tarefa_id !== id || proof?.tipo_documento !== "avaliacao.auditoria") throw taskError("BUNDLE_NOT_READY", `Manifesto/prova de contexto invalidos para ${id}.`);
  const snapshot = fs.readFileSync(snapshotPath), live = fs.readFileSync(path.join(directory, "tarefa.md"));
  if (proof.tarefa_sha256 !== sha256(snapshot)) throw taskError("BUNDLE_NOT_READY", `Hash da fotografia tarefa.md do bundle diverge para ${id}.`);
  const snapshotContract = taskContractDigest(snapshot), liveContract = taskContractDigest(live);
  if (proof.tarefa_contrato_sha256 && proof.tarefa_contrato_sha256 !== snapshotContract) throw taskError("BUNDLE_NOT_READY", `Hash do contrato declarado na prova diverge da fotografia do bundle para ${id}.`);
  if (snapshotContract !== liveContract) throw taskError("BUNDLE_NOT_READY", `Contrato da tarefa diverge para ${id}; estado_operacional e atualizado_em sao ignorados, mas identidade, papel, objetivo, instrucoes e criterio permanecem protegidos.`);
  if (proof.contexto_sha256 !== sha256(fs.readFileSync(contextPath))) throw taskError("BUNDLE_NOT_READY", `Hash do contexto diverge para ${id}.`);
}

function validateDeliveryReady(directory, id, options = {}) {
  const manifestPath = path.join(directory, "bundle", "outbox", "MANIFESTO.md");
  if (!fs.existsSync(manifestPath)) throw taskError("DELIVERY_NOT_READY", `Allowlist da outbox ausente para ${id}.`);
  // A allowlist responde duas perguntas, e esta funcao faz so uma delas: o que TEM de
  // existir para entregar. `propostas.md` e autorizada pelo papel mas nao obrigatoria —
  // exigi-la pararia toda tarefa cujo executor nao tem o que propor. O parser vem de
  // `montar-contexto.js`, que escreve a lista: dois parsers da mesma linha divergem.
  const { lerAllowlist } = require("./montar-contexto.js");
  const allowed = lerAllowlist(parseMarkdownFile(manifestPath).body);
  if (!allowed.length) throw taskError("DELIVERY_NOT_READY", `Outbox sem entregas declaradas para ${id}.`);
  const obrigatorias = allowed.filter((a) => a.obrigatoria).map((a) => a.nome);
  if (!obrigatorias.length) throw taskError("DELIVERY_NOT_READY", `Outbox de ${id} so declara saidas opcionais: nao ha o que entregar.`);
  for (const relative of obrigatorias) {
    const file = resolveWithin(path.join(directory, "outbox"), relative, "entrega");
    if (!fs.existsSync(file) || !fs.lstatSync(file).isFile() || fs.lstatSync(file).isSymbolicLink()) throw taskError("DELIVERY_NOT_READY", `Entrega ausente ou invalida: ${relative}.`);
  }
  // OP-482: codigo congelado e fonte da tarefa seguinte. Sem interface, cada consumidor
  // recopia declaracoes ou neutraliza `main()` em VM. O portao vale somente na ENTREGA nova;
  // tarefas historicas nao sao revalidadas nem reescritas.
  //
  // OP-571: "entrega nova" acima nao e o mesmo que "toda transicao para resultado_entregue".
  // Numa REENTREGA depois de `devolvida`, `.js` cujo sha256 bate com o que esta MESMA tarefa ja
  // tinha na ultima vez que entrou em `resultado_entregue` ja passou por este portao (ou e
  // artefato historico anterior a ele) e nao volta a ser revalidado — reescreve-lo so para
  // satisfazer a interface destruiria um sha256 ja publicado (papel 9.1 §"preserve os bytes").
  // `options.codigoAnterior` vem vazio sempre que isto NAO e reentrega (primeira entrega) ou a
  // devolucao gravada e anterior a esta guarda: nesses casos nao ha o que comparar e o portao
  // roda cheio, sem excecao, para TODO arquivo.
  //
  // OP-716 (T-194): `devolvida` nao e o unico caminho de volta. Tarefa que volta por BLOQUEIO
  // (T-092: `em_conformidade -> bloqueada -> contexto_pendente`) nao tinha fotografia nenhuma e
  // o portao rodava cheio sobre `.js` que ela mesma ja tinha entregue. Por isso a fotografia
  // passou a ser gravada tambem em `resultado_entregue`, e quem chama passa aqui a do ULTIMO
  // `resultado_entregue` quando nao ha devolucao pendente (`fotografiaDeReferencia`). Primeira
  // entrega continua sem fotografia. `resultado_entregue` gravado antes de OP-716 nao a tem no
  // evento: desde OP-773 (T-210) ela e derivada do git (`fotografiaDoCommitDoEvento`).
  const codigoAnterior = parsePares(options.codigoAnterior);
  const codigo = path.join(directory, "outbox", "codigo");
  if (fs.existsSync(codigo)) {
    for (const nome of fs.readdirSync(codigo).filter((n) => n.endsWith(".js"))) {
      const bytes = fs.readFileSync(path.join(codigo, nome));
      if (codigoAnterior.get(nome) === sha256(bytes)) continue;
      const fonte = bytes.toString("utf8");
      if (!/\bmodule\.exports\s*=|\bexports\.[A-Za-z_$][\w$]*\s*=/.test(fonte)) {
        throw taskError("CODIGO_SEM_INTERFACE", `${nome}: artefato outbox/codigo precisa exportar a interface reutilizavel.`);
      }
      if (!/\brequire\.main\s*===\s*module\b/.test(fonte)) {
        throw taskError("CODIGO_SEM_INTERFACE", `${nome}: main executavel precisa ficar sob 'if (require.main === module)'.`);
      }
    }
  }
}

// Digest da outbox INTEIRA: todo arquivo sob `outbox/`, caminho relativo mais sha256 do
// conteudo, em ordem estavel de caminho. Inteira, e nao `resultado.md`, e a escolha e de
// OP-155 secao "Risco conhecido": conserto formal legitimo pode viver em `propostas.md` ou
// em qualquer saida que a allowlist declare opcional, e um digest de arquivo unico barraria
// essa reentrada. O separador e normalizado para `/` porque o valor vai para o ledger
// hash-encadeado e nao pode mudar de plataforma.
//
// O que este discriminante NAO distingue: conserto que nao toca a outbox (o defeito formal
// estava no bundle, no manifesto ou na propria tarefa.md). Nesse caso ele barra uma
// reentrada valida, e a mensagem de recusa diz o que alterar. Symlink e ignorado, mesma
// postura que `validateDeliveryReady` ja tem para a entrega obrigatoria.
function digestOutbox(directory) {
  const base = path.join(directory, "outbox");
  if (!fs.existsSync(base)) return sha256(Buffer.alloc(0));
  const entradas = [];
  const anda = (atual, prefixo) => {
    for (const nome of fs.readdirSync(atual).sort()) {
      const alvo = path.join(atual, nome), rel = prefixo ? `${prefixo}/${nome}` : nome;
      const st = fs.lstatSync(alvo);
      if (st.isSymbolicLink()) continue;
      if (st.isDirectory()) anda(alvo, rel);
      else if (st.isFile()) entradas.push(`${rel}\n${sha256(fs.readFileSync(alvo))}`);
    }
  };
  anda(base, "");
  return sha256(Buffer.from(entradas.join("\n")));
}

// Fotografia por arquivo somente dos Markdown da outbox. O digest agregado acima prova que
// houve conserto; esta fotografia menor diz QUAL cabecalho precisa acompanhar a reentrega
// sem tocar nos artefatos que permaneceram byte-identicos (OP-471).
function manifestoMarkdownOutbox(directory) {
  const base = path.join(directory, "outbox"), entradas = [];
  if (!fs.existsSync(base)) return "";
  const anda = (atual, prefixo) => {
    for (const nome of fs.readdirSync(atual).sort()) {
      const alvo = path.join(atual, nome), rel = prefixo ? `${prefixo}/${nome}` : nome;
      const st = fs.lstatSync(alvo);
      if (st.isSymbolicLink()) continue;
      if (st.isDirectory()) anda(alvo, rel);
      else if (st.isFile() && rel.endsWith(".md")) entradas.push(`${encodeURIComponent(rel)}=${sha256(fs.readFileSync(alvo))}`);
    }
  };
  anda(base, "");
  return entradas.join(";");
}

// Formato comum das fotografias por arquivo que `manifestoMarkdownOutbox` e
// `manifestoCodigoOutbox` escrevem (`nome=sha256;nome2=sha256`, nome com encodeURIComponent
// porque o separador e ';'/'=' e um caminho raro pode conter os dois). Um parser so, para as
// duas fotografias nao divergirem por acidente de manutencao.
function parsePares(fotografia) {
  if (!fotografia) return new Map();
  return new Map(String(fotografia).split(";").filter(Boolean).map((item) => {
    const at = item.lastIndexOf("=");
    return [decodeURIComponent(item.slice(0, at)), item.slice(at + 1)];
  }));
}

// Fotografia por arquivo, so de `outbox/codigo/*.js` (nao recursiva: o portao
// `CODIGO_SEM_INTERFACE` tambem so olha o nivel raso de `outbox/codigo`, e as duas listas tem
// de enxergar o mesmo conjunto de arquivos). Existe para OP-571: numa REENTREGA depois de
// `devolvida`, e o que permite ao portao saber QUAL `.js` e byte-identico ao que esta MESMA
// tarefa ja tinha na ultima vez que entrou em `resultado_entregue` — so esse pode pular a
// exigencia de interface. Gravada no evento de `devolvida` (a fotografia mais recente antes da
// reentrega), igual `manifestoMarkdownOutbox`, e desde OP-716 tambem no de `resultado_entregue`
// (o que ali esta passou pelo portao ou herdou a isencao), para a volta por bloqueio.
function manifestoCodigoOutbox(directory) {
  const base = path.join(directory, "outbox", "codigo");
  if (!fs.existsSync(base)) return "";
  return fs.readdirSync(base).filter((nome) => nome.endsWith(".js")).sort()
    .map((nome) => `${encodeURIComponent(nome)}=${sha256(fs.readFileSync(path.join(base, nome)))}`)
    .join(";");
}

function markdownAlterados(directory, fotografia) {
  if (!fotografia) return [];
  const anteriores = parsePares(fotografia);
  const atual = parsePares(manifestoMarkdownOutbox(directory));
  return [...atual.entries()].filter(([rel, digest]) => anteriores.get(rel) !== digest).map(([rel]) => rel);
}

function atualizarDatasOutbox(directory, relativos, data) {
  for (const rel of relativos) {
    const arquivo = resolveWithin(path.join(directory, "outbox"), rel, "artefato reentregue");
    const original = fs.readFileSync(arquivo, "utf8");
    const limite = original.indexOf("\n---", 4);
    if (!original.startsWith("---") || limite < 0 || !/^atualizado_em:\s*\d{4}-\d{2}-\d{2}\s*$/m.test(original.slice(0, limite))) continue;
    const atualizado = original.slice(0, limite).replace(/^atualizado_em:\s*\d{4}-\d{2}-\d{2}\s*$/m, `atualizado_em: ${data}`) + original.slice(limite);
    if (atualizado !== original) fs.writeFileSync(arquivo, atualizado, { encoding: "utf8", mode: 0o600 });
  }
}

// A devolucao CORRENTE, e so ela. A tarefa pode ser devolvida mais de uma vez, e o que prende
// a reentrada e a ultima: se depois da devolucao o executor ja reentregou, nao ha nada preso.
//
// Duas rotas, porque a historia tem as duas: a ROTA NOVA (T-070) devolve para `devolvida`, e a
// ROTA LEGADA (OP-077) devolvia para `resultado_entregue` vindo de `em_conformidade`. Varrer
// de tras para frente e parar na primeira entrada em qualquer um dos dois estados resolve as
// duas sem precisar saber qual versao da maquina escreveu a cadeia: se a mais recente for
// `devolvida`, ha devolucao pendente; se for `resultado_entregue` vindo de `executando`, o
// executor ja reentregou e nao ha.
function devolucaoPendente(eventos) {
  for (let i = eventos.length - 1; i >= 0; i -= 1) {
    const evento = eventos[i];
    if (evento.type !== "tarefa.transicao") continue;
    const destino = evento.payload.estado_destino;
    if (destino === "devolvida") return evento;
    if (destino === "resultado_entregue") return evento.payload.estado_anterior === "em_conformidade" ? evento : null;
  }
  return null;
}

// OP-773 / OP-798 (T-210): a fotografia de OP-716 e prospectiva, e cadeia cujo ultimo
// `resultado_entregue` foi gravado antes dela (T-092 evento 000010, T-066 evento 000015) nao a
// tem em evento nenhum. A fonte, para ESSE evento e so para ele, sao os blobs de
// `outbox/codigo/*.js` (nivel raso, como `manifestoCodigoOutbox`) no commit git que ACRESCENTOU
// o arquivo do evento, no mesmo formato `nome=sha256;...`. Nada aqui isenta: o portao continua
// comparando o sha256 dos bytes do DISCO com esta referencia, entao `.js` que nao estava naquele
// commit, ou cujos bytes mudaram depois dele, segue pelo portao cheio.
//
// FALHA FECHADA. Sem git, raiz fora de repositorio, evento nao rastreado, mais de um commit
// acrescentando o mesmo arquivo, commit sem `outbox/codigo`, tempo esgotado ou qualquer erro do
// subprocesso devolvem "" -- referencia vazia e portao cheio, como antes deste conserto. Nunca
// excecao nova. Link simbolico e subdiretorio do commit ficam de fora (so blob regular).
//
// O sha256 e o do BLOB, sem filtro de checkout. Onde `core.autocrlf`/`eol` converte fim de linha,
// o disco em CRLF nao bate com o blob em LF e o arquivo NAO e isento: erra para o lado fechado.
//
// So chama o git quando ha `.js` no disco: sem arquivo para comparar nao ha o que isentar, e a
// reentrega comum (sem `outbox/codigo`) nao paga subprocesso. E a unica dependencia de
// subprocesso deste arquivo; os comandos sao de leitura (`log`, `ls-tree`, `cat-file`).
function fotografiaDoCommitDoEvento(evento) {
  try {
    if (!evento?.file) return "";
    const directory = path.dirname(path.dirname(evento.file));
    const codigo = path.join(directory, "outbox", "codigo");
    if (!fs.existsSync(codigo) || !fs.readdirSync(codigo).some((nome) => nome.endsWith(".js"))) return "";
    const git = (args) => execFileSync("git", args, { cwd: directory, stdio: ["ignore", "pipe", "ignore"], windowsHide: true, timeout: 30_000, maxBuffer: 64 * 1024 * 1024 });
    const commits = git(["log", "--diff-filter=A", "--format=%H", "--", `eventos/${path.basename(evento.file)}`]).toString("utf8").split(/\r?\n/).filter(Boolean);
    if (commits.length !== 1 || !/^[0-9a-f]{40,64}$/.test(commits[0])) return "";
    const prefixo = "outbox/codigo/", pares = [];
    for (const entrada of git(["ls-tree", "-z", commits[0], "--", prefixo]).toString("utf8").split("\0").filter(Boolean)) {
      const campos = /^100(?:644|755) blob ([0-9a-f]{40,64})\t([\s\S]+)$/.exec(entrada);
      if (!campos || !campos[2].startsWith(prefixo)) continue;
      const nome = campos[2].slice(prefixo.length);
      if (nome.includes("/") || !nome.endsWith(".js")) continue;
      pares.push([nome, sha256(git(["cat-file", "blob", campos[1]]))]);
    }
    return pares.sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)).map(([nome, digest]) => `${encodeURIComponent(nome)}=${digest}`).join(";");
  } catch {
    return "";
  }
}

// OP-716: a fotografia de `outbox/codigo` contra a qual a reentrega e comparada. Com devolucao
// pendente, e a dela (OP-571, a mais recente). Sem devolucao pendente -- a volta foi por
// bloqueio ou qualquer outro caminho --, e a do ULTIMO `resultado_entregue`, e so dele: se esse
// evento nao gravou fotografia (anterior a OP-716), nao se procura outra mais antiga, porque o
// que esta pinado e o que a tarefa entregou por ultimo -- desde OP-773 a referencia desse MESMO
// evento vem do commit git que o acrescentou (`fotografiaDoCommitDoEvento`), ou fica vazia. Sem
// `resultado_entregue` anterior (primeira entrega) devolve vazio e o portao roda cheio.
function fotografiaDeReferencia(eventos, devolucao) {
  if (devolucao?.payload?.outbox_codigo_sha256) return devolucao.payload.outbox_codigo_sha256;
  for (let i = eventos.length - 1; i >= 0; i -= 1) {
    const evento = eventos[i];
    if (evento.type === "tarefa.transicao" && evento.payload.estado_destino === "resultado_entregue") {
      return evento.payload.outbox_codigo_sha256 || fotografiaDoCommitDoEvento(evento);
    }
  }
  return "";
}

// Mesma ancora de `raizAbsoluta`, um nivel acima: `research/tarefas` -> `research/oportunidades`.
function raizDeOportunidades(root) {
  return path.join(path.dirname(raizAbsoluta(root)), "oportunidades");
}

function estadoDaOportunidade(root, id) {
  const base = raizDeOportunidades(root);
  if (!fs.existsSync(base)) return { id, estado: null };
  const nome = fs.readdirSync(base).find((arquivo) => arquivo.startsWith(id + "-")
    && arquivo.endsWith(".md") && !arquivo.endsWith(".log.md"));
  if (!nome) return { id, estado: null };
  const metadata = parseMarkdownFile(path.join(base, nome)).metadata || {};
  return { id, estado: metadata.estado || null, arquivo: path.join(base, nome) };
}

// TODAS as causas de bloqueio ainda abertas, e nao so a ultima. `oportunidadeDoUltimoBloqueio`
// usa `.reverse().find`, entao uma tarefa bloqueada duas vezes por oportunidades diferentes
// passava pelo portao depois de superar so a mais recente — a anterior seguia aberta e
// invisivel. Foi o caso que `OP-418` mediu e que `Z-006` trouxe para a zeladoria.
//
// A ordem e a das primeiras aparicoes, para a mensagem de erro nomear as causas na ordem em
// que a tarefa esbarrou nelas.
function bloqueiosAbertos(root, eventos) {
  const vistos = new Set();
  const abertas = [];
  for (const evento of eventos) {
    if (evento.type !== "tarefa.transicao") continue;
    if (evento.payload.estado_destino !== "bloqueada") continue;
    const id = String(evento.payload.oportunidade || "");
    if (!/^OP-[0-9]{3,}$/.test(id) || vistos.has(id)) continue;
    vistos.add(id);
    const causa = estadoDaOportunidade(root, id);
    if (causa.estado === "aberta") abertas.push(Object.assign({}, causa, { bloqueio: evento }));
  }
  return abertas;
}

function oportunidadeDoUltimoBloqueio(root, eventos) {
  const bloqueio = [...eventos].reverse().find((evento) => evento.type === "tarefa.transicao"
    && evento.payload.estado_destino === "bloqueada"
    && /^OP-\d{3,}$/.test(String(evento.payload.oportunidade || "")));
  if (!bloqueio) return null;
  const id = String(bloqueio.payload.oportunidade);
  return Object.assign(estadoDaOportunidade(root, id), { bloqueio });
}

// T-309 (Z-109 parte b; decisao do dono em 2026-11-27, que autoriza este acoplamento so para este
// ato — `DEC-006` §6d/§6e). `create --oportunidade OP-NNN` liga a tarefa nova a uma oportunidade
// da fila: grava o vinculo no evento `tarefa.criada` e leva a OP a `em_tarefa`. Antes de existir,
// tarefa criada fora da triagem do planejador nunca movia a OP, e ela seguia candidata.
//
// Esta funcao so CONFERE, e confere TUDO antes de createTask escrever qualquer coisa: formato do
// id, ator, existencia, estado de origem e tarefa em curso. A escrita na OP vem depois, no mesmo
// ato de createTask (ver la a ordem e o desfazer). Nao e este o gancho de SAIDA de `em_tarefa`
// (`DEC-006` §6d) nem a faixa `falhou`/`cancelada` (§6b): nada aqui move uma OP para fora.
const ORIGENS_DE_EM_TAREFA = new Set(["aberta", "aceita"]);

// Tarefas que carregam o vinculo `oportunidade` no PRIMEIRO evento. So esse evento conta: o campo
// `oportunidade` de `transition` (bloqueada/falhou) diz que a OP e CAUSA do bloqueio, outra coisa.
function tarefasVinculadasA(root, opId) {
  const base = raizAbsoluta(root);
  if (!fs.existsSync(base)) return [];
  const achadas = [];
  for (const nome of fs.readdirSync(base).sort()) {
    if (!TASK_ID.test(nome)) continue;
    const pasta = path.join(base, nome, "eventos");
    if (!fs.existsSync(pasta)) continue;
    const primeiro = fs.readdirSync(pasta).sort()[0];
    if (!primeiro) continue;
    const meta = parseMarkdownFile(path.join(pasta, primeiro)).metadata || {};
    if (meta.tipo_evento !== "tarefa.criada" || String(meta.oportunidade || "") !== opId) continue;
    // estado REDUZIDO da cadeia (readTask), nao a projecao: a projecao e a copia derivada.
    const status = readTask(root, nome).state.status;
    achadas.push({ id: nome, status, emCurso: !TERMINAL.has(status) });
  }
  return achadas;
}

function conferirOportunidadeParaTarefa(root, bruto, ator) {
  const id = String(bruto === undefined || bruto === null ? "" : bruto).trim();
  if (!/^OP-\d{3,}$/.test(id)) throw taskError("OPORTUNIDADE_INVALIDA", `--oportunidade invalida: '${id}'; o formato e OP-NNN.`);
  const quem = String(ator === undefined || ator === null ? "" : ator).trim();
  if (!quem || quem === "true") throw taskError("OPORTUNIDADE_SEM_ATOR", `${id}: --oportunidade exige --ator: a marca "Aceita pelo planejador em <data> por <ator>" e o rastro da OP precisam nomear quem criou a tarefa.`);
  const op = estadoDaOportunidade(root, id);
  if (!op.arquivo) throw taskError("OPORTUNIDADE_INEXISTENTE", `${id} nao existe em ${path.relative(PROJECT_ROOT, raizDeOportunidades(root)).split(path.sep).join("/")}.`);
  if (!ORIGENS_DE_EM_TAREFA.has(op.estado)) {
    throw taskError("OPORTUNIDADE_FORA_DA_FILA", `${id} esta '${op.estado || "sem estado"}': a aresta ${op.estado || "(sem estado)"} -> em_tarefa nao existe em research/governanca/FLUXO.md secao 7; so ${[...ORIGENS_DE_EM_TAREFA].join(" e ")} viram em_tarefa por create. ${op.estado === "sem_desfecho" ? "sem_desfecho nao volta para a fila (DEC-006 secao 5). " : ""}Nenhuma tarefa foi criada e a OP nao foi tocada.`);
  }
  const emCurso = tarefasVinculadasA(root, id).filter((t) => t.emCurso);
  if (emCurso.length) {
    throw taskError("OPORTUNIDADE_JA_TEM_TAREFA", `${id} ja tem tarefa em curso criada com --oportunidade: ${emCurso.map((t) => `${t.id} (${t.status})`).join(", ")}. Se a OP segue '${op.estado}', a marcacao dela ficou incompleta: repare a OP, nao crie outra tarefa.`);
  }
  return { id, ator: quem, arquivo: op.arquivo, estadoAnterior: op.estado };
}

function requireClaimLease(directory, token) {
  const lease = readLease(path.join(directory, "lease"));
  if (!lease || isExpired(lease) || !token || lease.token !== token) throw taskError("CLAIM_LEASE_REQUIRED", "Lease ativa e token do agente sao obrigatorios.");
  return lease;
}

// A visita faz parte do endereco: uma lease de `em_revisao` anterior a uma devolucao nao
// pode reaparecer quando a tarefa voltar ao mesmo estado. `updatedAt` vem do ultimo evento.
function diretorioLeaseVeredito(directory, estado, updatedAt) {
  const visita = String(updatedAt || "sem-data").replace(/[^0-9A-Za-z]+/g, "-");
  return path.join(directory, "lease", "veredito", `${estado}-${visita}`);
}

function exigirLeaseVereditoAtiva(directory, current, options) {
  if (!ESTADOS_DE_VEREDITO.has(current.state.status)) return null;
  const leaseDir = diretorioLeaseVeredito(directory, current.state.status, current.state.updatedAt);
  const lease = readLease(leaseDir);
  if (!lease || isExpired(lease)) return null;
  if (!options.verdictToken || options.verdictToken !== lease.token || options.ator !== lease.owner) {
    throw taskError("VERDICT_LEASE_REQUIRED", `O veredito de ${current.state.status} esta reservado por ${lease.owner} ate ${lease.expiresAt}. Fechar esta visita exige --verdict-token da ordem e o mesmo --ator; a lease marca trabalho, nao aprovacao.`);
  }
  return { lease, leaseDir };
}

function renderTask(state) {
  return [
    "---",
    `id: ${state.id}`,
    "tipo_documento: operacao.tarefa",
    "estado_documental: ativo",
    `autoria: ${state.authorship}`,
    `tarefa_id: ${state.id}`,
    `estado_operacional: ${state.status}`,
    `papel: ${state.role}`,
    ...(state.lab ? [`lab: ${state.lab}`] : []),
    // Emitidos SO quando existem, e isso nao e economia de bytes. `tarefa.md` e projecao, e
    // o bundle congela o hash dela: escrever um campo novo em tarefa legada invalidaria o
    // bundle ja montado na proxima transicao, com a mensagem BUNDLE_NOT_READY, que se le
    // como bundle corrompido e nao como "a projecao ganhou um campo". Tarefa criada antes
    // desta guarda continua sem `classe`; quem consome trata ausencia como legado.
    ...(state.classe ? [`classe: ${state.classe}`] : []),
    ...(state.prioridade === undefined || state.prioridade === null ? [] : [`prioridade: ${state.prioridade}`]),
    ...(state.morte ? [`criterio_de_morte: ${state.morte}`] : []),
    ...(state.isencaoMorte ? [`isencao_criterio_de_morte: ${state.isencaoMorte}`] : []),
    `criado_em: ${state.createdAt}`,
    `atualizado_em: ${state.updatedAt}`,
    "---", "", `# ${state.id} — ${state.title}`, "", "## Objetivo", "", state.objective,
    "", "## Instrucoes", "", state.instructions, "",
  ].join("\n");
}

function renderEvent(event) {
  const lines = [
    "---",
    "tipo_documento: operacao.evento",
    "estado_documental: final",
    "autoria: Guilherme Farias Lima",
    "gerado_por: sistema-operacional",
    `criado_em: ${event.at}`,
    `atualizado_em: ${event.at}`,
    `id: ${event.eventId}`,
    `evento_id: ${event.eventId}`,
    `tarefa_id: ${event.taskId}`,
    `sequencia: ${event.seq}`,
    `tipo_evento: ${event.type}`,
    `ocorrido_em: ${event.at}`,
    `hash_anterior: ${event.prevHash || "null"}`,
    `hash: ${event.hash}`,
  ];
  for (const [key, value] of Object.entries(event.payload)) {
    if (value !== null && value !== undefined && typeof value !== "object") lines.push(`${key}: ${String(value).replace(/\r?\n/g, " ")}`);
  }
  lines.push("---", "", `# Evento ${String(event.seq).padStart(6, "0")} — ${event.type}`, "", "## Motivo", "", event.payload.motivo || "Nao informado.", "");
  return lines.join("\n");
}

function eventFromFile(file) {
  const { metadata, body } = parseMarkdownFile(file);
  if (!metadata || metadata.tipo_documento !== "operacao.evento") throw taskError("EVENT_CHAIN_CORRUPT", `Evento sem taxonomia: ${file}`);
  // A captura vai ate o FIM DO CORPO, e `## Motivo` e a ultima secao que `eventToMarkdown`
  // escreve — invariante do escritor, nao coincidencia. A versao anterior fechava a
  // alternativa em `$` sob flag `m`, onde `$` ancora fim de LINHA: motivo de mais de uma linha
  // voltava truncado na primeira, `eventHash` tinha assinado o motivo INTEIRO, o hash
  // recalculado divergia, e a tarefa passava a responder EVENT_CHAIN_CORRUPT em `show`,
  // `verify`, `recover` e no proprio despertar. Medido em T-107 (evento 000013: `--reason` de
  // 4.388 B, 856 B recuperados). E o mesmo modo de falha da allowlist abaixo, uma camada mais
  // fundo: nao e campo que some, e conteudo do mesmo campo. Quem acrescentar secao DEPOIS de
  // `## Motivo` no escritor tem de mudar este leitor junto.
  const capturado = (body.match(/^## Motivo\r?\n\r?\n([\s\S]*)$/m) || [])[1];
  const motivo = capturado?.trim() || "Nao informado.";
  // Z-095: ate 2026-10-06 `transitionTask` assinava o `--reason` CRU e este leitor apara.
  // Motivo com espaco nas pontas gravou evento que nunca reconfere (T-178/000011, motivo
  // terminado em "; "). O escritor agora apara antes de assinar; para os eventos ja gravados,
  // guardamos tambem o texto EXATO que `renderEvent` escreveu (o corpo menos a unica quebra de
  // linha final), e `verifyEvents` o confere quando o aparado nao reconfere. Nao afrouxa a
  // cadeia: o texto conferido continua sendo o do arquivo, e qualquer outro byte diverge.
  const motivoBruto = capturado?.replace(/\r?\n$/, "");
  const payload = {};
  // Allowlist, e ela e uma armadilha: campo de payload que nao estiver aqui some no
  // round-trip, o hash recalculado diverge, e a falha aparece como "Hash invalido" — que se
  // le como adulteracao da cadeia, nao como campo faltando no parser. Foi exatamente o que
  // aconteceu ao introduzir `ator`. Quem acrescentar campo ao payload tem de acrescentar aqui.
  for (const key of ["estado_anterior", "estado_destino", "estado_operacional", "titulo", "papel", "lab", "objetivo_sha256", "objetivo_anterior_sha256", "instrucoes_sha256", "ator", "oportunidade", "superou_bloqueio", "por_criterio_de_morte", "classe", "classe_anterior", "prioridade", "criterio_de_morte", "criterio_de_morte_anterior_sha256", "isencao_criterio_de_morte", "fonte", "fonte_sha256", "outbox_sha256", "outbox_markdown_sha256", "outbox_codigo_sha256", "ancorados_sha256"]) {
    if (metadata[key] !== undefined) payload[key] = String(metadata[key]);
  }
  payload.motivo = motivo;
  const evento = {
    version: 1, taskId: String(metadata.tarefa_id), seq: Number(metadata.sequencia),
    eventId: String(metadata.evento_id), at: String(metadata.ocorrido_em),
    type: String(metadata.tipo_evento), payload,
    prevHash: metadata.hash_anterior === null || metadata.hash_anterior === "null" ? null : String(metadata.hash_anterior),
    hash: String(metadata.hash), file,
  };
  // Nao enumeravel: fica fora do `{ ...event }` que vai ao hash e fora da saida JSON de `show`.
  if (motivoBruto && motivoBruto !== motivo) Object.defineProperty(evento, "motivoBruto", { value: motivoBruto, enumerable: false, writable: true });
  return evento;
}

function readEvents(directory) {
  const eventsDir = path.join(directory, "eventos");
  if (!fs.existsSync(eventsDir)) return [];
  const files = fs.readdirSync(eventsDir).filter((name) => /^\d{6}-[a-z0-9_-]+\.md$/.test(name)).sort();
  return files.map((name) => eventFromFile(path.join(eventsDir, name)));
}

function verifyEvents(events, expectedId = null) {
  let previous = null; const ids = new Set();
  events.forEach((event, index) => {
    if (event.version !== 1 || event.seq !== index + 1 || !Number.isFinite(Date.parse(event.at)) || !event.eventId || ids.has(event.eventId) || (expectedId && event.taskId !== expectedId)) throw taskError("EVENT_CHAIN_CORRUPT", `Evento ${index + 1} malformado.`);
    ids.add(event.eventId);
    const unsigned = { ...event }; delete unsigned.file;
    let confere = event.hash === eventHash(unsigned);
    if (!confere && event.motivoBruto) {
      // Z-095: evento gravado antes do conserto com o motivo cru. Se o texto exato do arquivo
      // reconfere, ele e o motivo assinado, e e o que o evento devolve.
      const exato = { ...unsigned, payload: { ...unsigned.payload, motivo: event.motivoBruto } };
      if (event.hash === eventHash(exato)) { confere = true; event.payload.motivo = event.motivoBruto; }
    }
    if (event.prevHash !== previous || !confere) throw taskError("EVENT_CHAIN_CORRUPT", `Hash invalido no evento ${index + 1}.`);
    previous = event.hash;
  });
  return { count: events.length, headHash: previous };
}

// Historia e fato; `NEXT` e politica sobre o FUTURO. Confundir os dois quebrou 8 tarefas ja
// concluidas no dia em que `em_conformidade` entrou na maquina: elas registravam
// `em_revisao -> concluida`, valido quando aconteceu e invalido depois, e passaram a ser
// ilegiveis. Nenhuma delas mudou — a regua mudou.
//
// A integridade da historia e garantida pela CADEIA DE HASH, que `verifyEvents` confere e que
// nenhuma alteracao de politica afeta. A continuidade (`estado_anterior` casa com o estado
// corrente) tambem e propriedade da propria historia e continua sendo erro duro.
//
// O que deixa de ser erro e a transicao que hoje nao existe mais no `NEXT`. Ela fica
// registrada como historica, para que uma auditoria consiga ve-la sem que a tarefa deixe de
// ser legivel. Quem decide o que pode acontecer AGORA e `transitionTask`, e la `NEXT` vale
// integralmente.
function reduceEvents(events, expectedId = null) {
  verifyEvents(events, expectedId);
  if (!events.length || events[0].type !== "tarefa.criada") throw taskError("EVENT_CHAIN_CORRUPT", "Primeiro evento deve ser tarefa.criada.");
  let status = "criada";
  const historicas = [];
  for (let index = 1; index < events.length; index += 1) {
    const event = events[index];
    if (event.type === "tarefa.reescopo") {
      if (event.payload.estado_operacional !== status) {
        throw taskError("EVENT_CHAIN_CORRUPT", `Reescopo no evento ${event.seq} declara estado '${event.payload.estado_operacional}', esperado '${status}'.`);
      }
      continue;
    }
    if (event.type !== "tarefa.transicao" || event.payload.estado_anterior !== status) {
      throw taskError("EVENT_CHAIN_CORRUPT", `Cadeia descontinua no evento ${event.seq}: esperado partir de '${status}'.`);
    }
    if (!NEXT[status]?.has(event.payload.estado_destino)) {
      historicas.push({ seq: event.seq, de: status, para: event.payload.estado_destino });
    }
    status = event.payload.estado_destino;
  }
  return { status, headHash: events.at(-1).hash, updatedAt: events.at(-1).at, transicoesHistoricas: historicas };
}

function nextId(root) {
  const numbers = fs.existsSync(root) ? fs.readdirSync(root, { withFileTypes: true }).filter((entry) => entry.isDirectory() && TASK_ID.test(entry.name)).map((entry) => Number(entry.name.slice(2))) : [];
  return `T-${String((numbers.length ? Math.max(...numbers) : 0) + 1).padStart(3, "0")}`;
}
function writeAtomic(file, text) { const temporary = `${file}.tmp-${crypto.randomUUID()}`; fs.writeFileSync(temporary, text, { encoding: "utf8", flag: "wx", mode: 0o600 }); fs.renameSync(temporary, file); }
function appendEvent(directory, event) {
  const slug = event.type.replace(/[^a-z0-9]+/g, "-");
  const file = path.join(directory, "eventos", `${String(event.seq).padStart(6, "0")}-${slug}.md`);
  fs.writeFileSync(file, renderEvent(event), { encoding: "utf8", flag: "wx", mode: 0o600 });
}


// Consulta por estado. Nao existia, e a ausencia era o que impedia qualquer despertar
// automatico: nada no repositorio sabia responder "o que esta esperando trabalho".
function listTasks(root, options = {}) {
  const raiz = raizAbsoluta(root);
  if (!fs.existsSync(raiz)) return [];
  const filtro = options.status ? new Set([].concat(options.status)) : null;
  const saida = [];
  for (const nome of fs.readdirSync(raiz).sort()) {
    if (!TASK_ID.test(nome)) continue;
    let tarefa;
    try { tarefa = readTask(root, nome); }
    catch (error) { saida.push({ id: nome, status: null, erro: error.message }); continue; }
    const meta = tarefa.projection.metadata;
    if (filtro && !filtro.has(tarefa.state.status)) continue;
    saida.push({
      id: nome,
      status: tarefa.state.status,
      papel: meta.papel,
      lab: meta.lab || null,
      classe: meta.classe || null,
      prioridade: meta.prioridade === undefined ? null : Number(meta.prioridade),
      criterio_de_morte: meta.criterio_de_morte || null,
      isencao_criterio_de_morte: meta.isencao_criterio_de_morte || null,
      titulo: projectionFields(taskDirectory(root, nome), nome).title,
      atualizado_em: tarefa.state.updatedAt,
      eventos: tarefa.events.length,
      ator_montagem: atorDe(tarefa.events, "contexto_pronto"),
      // OP-222: enquanto a montagem ainda nao chegou a `contexto_pronto`, o evento de
      // entrada e a unica identidade disponivel. Projeta-la impede que dois atores
      // recebam a mesma pasta e disputem um bundle que, por contrato, precisa nascer vazio.
      ator_montagem_em_curso: tarefa.state.status === "montando_contexto"
        ? atorDe(tarefa.events, "montando_contexto")
        : null,
      // QUANDO a montagem em curso comecou. `montando_contexto` e a unica faixa de trabalho
      // sem lease — a de mutacao nao vale aqui, e a claim lease so nasce em `reivindicada` —,
      // entao nao ha expiracao que devolva a pasta se o dono morrer no meio. Sem este campo
      // o despertar nao tinha como distinguir "montagem viva" de "montagem abandonada em
      // agosto", e T-078 ficou parada desde 2026-08-25 sem que nada a reclamasse.
      inicio_montagem_em_curso: tarefa.state.status === "montando_contexto"
        ? ultimaTransicaoPara(tarefa.events, "montando_contexto")?.at || null
        : null,
      // Origem filtrada: depois de uma devolucao (OP-077), a transicao mais recente para
      // `resultado_entregue` e a do integrador. Sem o filtro, `ator_entrega` vira ele, e o
      // executor real deixa de ser barrado por "quem entregou nao revisa".
      // OP-406: conjunto. A recusa na transicao chega tarde -- o agente ja trabalhou.
      ator_entrega: executoresDe(tarefa.events),
      // OP-220: conjunto, nao singular. `despertar.js` filtra a selecao sobre este
      // campo; singular, ele so excluia quem julgou por ULTIMO -- a mesma cegueira
      // das trancas, um andar acima.
      ator_revisao: atoresDe(tarefa.events, "em_revisao"),
      // Quem FECHOU o degrau de merito, que nem sempre e quem o abriu. Sem este campo o
      // despertar serviria a ordem de integrador a quem acabou de afirmar que o merito esta
      // julgado — medido em T-069 (OP-219), com agente-3 abrindo e agente-1 fechando.
      //
      // CONJUNTO desde 2026-08-26, pela mesma razao de `ator_revisao` duas linhas acima e
      // com o mesmo defeito medido: singular, o campo so lembrava de quem fechou por ULTIMO,
      // enquanto `exigirSeparacao` compara contra o conjunto de TODAS as voltas. A seleção
      // oferecia a tarefa a quem fechou a volta 1 e a transicao estourava depois — barato
      // antes, caro agora, porque a faixa oferecida ja inclui a montagem inteira.
      ator_merito: atoresDe(tarefa.events, "em_conformidade", "em_revisao"),
      // Quem BLOQUEOU o merito tambem julgou, mesmo quando outro ator abriu o degrau.
      // Sem este conjunto T-094 oferecia o proprio conserto a quem acabara de sustentar o
      // bloqueio, e a porta so falhava depois do trabalho (OP-466).
      ator_bloqueio_merito: atoresDe(tarefa.events, "bloqueada", "em_revisao"),
      // Quem devolveu por defeito formal. Sem este campo o despertar serviria a ordem de
      // conserto ao proprio integrador que a devolveu, e a recusa so apareceria na transicao.
      ator_devolucao: atoresDe(tarefa.events, "devolvida"),
      origem_reivindicacao: ultimaTransicaoPara(tarefa.events, "reivindicada")?.payload?.estado_anterior || null,
      transicoes_historicas: tarefa.state.transicoesHistoricas || [],
      lease: leaseAtiva(taskDirectory(root, nome)),
    });
  }
  return saida;
}

// Lease viva significa que alguem esta com a tarefa agora. O despertar precisa saber disso
// para nao entregar a mesma tarefa a dois agentes.
function leaseAtiva(directory) {
  const arquivo = path.join(directory, "lease", "lease.md");
  if (!fs.existsSync(arquivo)) return null;
  const texto = fs.readFileSync(arquivo, "utf8");
  const expira = (texto.match(/^expira_em:\s*(\S+)/m) || [])[1];
  const owner = (texto.match(/^owner:\s*(\S+)/m) || [])[1];
  if (!expira) return null;
  const viva = Date.parse(expira) > Date.now();
  return viva ? { owner, expira_em: expira } : null;
}

// ---------------- item 3: separacao executor x critico ----------------
// O ator de cada transicao fica no evento. Sem isso nao ha como checar a separacao — e a
// checagem e o ponto: rodando sozinho, o mesmo agente executa e aprova a propria entrega,
// que foi exatamente o vicio declarado em research/entregas/REVISAO-T008-T015.md.
// `estadoOrigem` existe porque `resultado_entregue` passou a ter DUAS portas de entrada com
// OP-077: a entrega normal (`executando ->`) e a devolucao por defeito formal
// (`em_conformidade ->`). Varrendo so pelo destino, esta funcao devolve a transicao MAIS
// RECENTE — e depois de uma devolucao essa e a do integrador, nao a do executor.
//
// Medido em 2026-08-15, com o roundtrip completo: sem o filtro, o executor que entregou
// conseguia "devolver" a propria entrega passando-se por integrador, porque a guarda comparava
// o ator contra o INTEGRADOR da devolucao anterior. Mesmo engano em `ator_entrega`, que e o
// campo com que `despertar.js` impede "quem entregou revisa".
function atorDe(eventos, estadoDestino, estadoOrigem = null) {
  for (let i = eventos.length - 1; i >= 0; i -= 1) {
    const e = eventos[i];
    if (e.type !== "tarefa.transicao" || e.payload.estado_destino !== estadoDestino) continue;
    if (estadoOrigem && e.payload.estado_anterior !== estadoOrigem) continue;
    return e.payload.ator || null;
  }
  return null;
}

// OP-220: `atorDe` devolve o ator MAIS RECENTE, e isso e o certo para o EXECUTOR --
// quem entregou por ultimo e quem responde pela entrega viva. Mas e cego para as
// trancas de separacao, que sao POR TAREFA e nao por volta: a partir da segunda
// devolucao, o critico e o integrador da volta 1 saem do escopo e passam a poder
// executar o conserto que eles proprios exigiram. Medido em root temporario: com
// critico B / integrador C na volta 1 e E / F na volta 2, `B` entrava em
// `devolvida -> reivindicada` e a tarefa saia de devolvida.
//
// Mesma varredura, acumulando em vez de retornar no primeiro acerto. A ordem e a
// dos eventos (mais antigo primeiro), e duplicatas somem -- o mesmo ator julgando
// duas voltas conta uma vez.
function atoresDe(eventos, estadoDestino, estadoOrigem = null) {
  const vistos = [];
  for (const e of eventos) {
    if (e.type !== "tarefa.transicao") continue;
    const devolucaoLegada = estadoDestino === "devolvida"
      && !estadoOrigem
      && e.payload.estado_anterior === "em_conformidade"
      && e.payload.estado_destino === "resultado_entregue";
    if (!devolucaoLegada && e.payload.estado_destino !== estadoDestino) continue;
    if (!devolucaoLegada && estadoOrigem && e.payload.estado_anterior !== estadoOrigem) continue;
    const ator = e.payload.ator || null;
    if (ator && !vistos.includes(ator)) vistos.push(ator);
  }
  return vistos;
}

// OP-435/OP-442: a assinatura da entrega pode ser feita por procuracao depois que a lease
// venceu. Nesse caso quem reivindicou continua sendo executor, ainda que outro ator grave
// `executando -> resultado_entregue`. A separacao precisa lembrar ambos; confiar somente no
// assinante permitiria ao autor real julgar o proprio merito e atestar o proprio rito.
function executoresDe(eventos) {
  return [...new Set([
    ...atoresDe(eventos, "reivindicada"),
    // T-273: quem entrou por `contexto_pronto -> executando` nao deixa evento em `reivindicada` e e executor.
    ...atoresDe(eventos, "executando", "contexto_pronto"),
    ...atoresDe(eventos, "resultado_entregue", "executando"),
  ])];
}

function ultimaTransicaoPara(eventos, estadoDestino) {
  for (let i = eventos.length - 1; i >= 0; i -= 1) {
    const evento = eventos[i];
    if (evento.type === "tarefa.transicao" && evento.payload.estado_destino === estadoDestino) return evento;
  }
  return null;
}

// `contexto_pronto` e `reivindicada` gravam QUEM MONTOU o bundle. Desde a aposentadoria do
// papel `montador-contexto` (2026-08-25) montar deixou de ser papel e virou o passo 0 do
// papel que executa, entao esse ator e, na rota normal, o proprio executor. O registro
// continua: proveniencia nao depende de haver exclusao para defender.
//
// `montando_contexto` entrou na lista no mesmo dia, ao ser medido que sem ele a guarda nova
// era teatro: o congelamento do bundle acontece INTEIRO dentro de `montando_contexto`
// (`agente-cientifico.md` §0.7 -- "so entao a tarefa transiciona"), e barrar so em
// `contexto_pronto` deixava o julgador escolher todas as fontes e um terceiro ator assinar
// por ele. Pior, `ator_montagem` passava a projetar o assinante, e o ledger gravava o
// montador errado.
// T-177 — quais arquivos guardados por ancora mudaram desde que ESTA tarefa comecou a
// executar. Nao depende de `git` (o portao nao pode ficar mudo quando um subprocesso falha),
// roda em qualquer raiz e e testavel sem montar repositorio.
//
// T-196 (OP-701) — ate aqui o sinal era SO o mtime contra a ULTIMA entrada em `executando`, e
// o comentario dizia que ele "nao erra para o lado de dispensar". Errava, por duas rotas
// medidas em RC-T-177-r2 e reproduzidas pelos testes `T-196 rota A/B` de
// `research/testes/catraca-normativa.test.js`:
//   rota A — `fs.utimesSync` rebobina o mtime de um arquivo editado de verdade, e o portao
//            ficava mudo (exit 0 com uma linhagem);
//   rota B — edicao na rodada 1, `devolvida`, reexecucao sem retocar: a janela reabria na
//            rodada 2 e esquecia a edicao, sem adversario nenhum.
// O conserto tem as duas metades que a OP nomeia:
//   (1) CONTEUDO: a entrada em `reivindicada` e em `executando` grava `ancorados_sha256`, o
//       sha256 de cada arquivo de ARQUIVOS_ANCORADOS; na transicao, arquivo cujo digest atual
//       difere da PRIMEIRA fotografia gravada conta como tocado, qualquer que seja o mtime;
//   (2) JANELA QUE NAO ESQUECE: a janela de mtime comeca na PRIMEIRA entrada em `reivindicada`
//       ou `executando` da tarefa inteira, e nao na ultima. Nenhuma volta anterior passou por
//       `concluida`, entao nenhuma edicao anterior foi julgada com quorum: esquece-la e dispensar.
// O mtime continua valendo como sinal adicional (tocado = mtime na janela OU digest diferente),
// porque e o unico sinal que alcanca tarefa cuja primeira entrada e anterior a T-196 e nao tem
// fotografia.
//
// O LIMITE, dito sem eufemismo: (a) os dois sinais sao APROXIMACAO POR CIMA — acusam mudanca
// feita por OUTRA tarefa dentro da janela, e a janela agora e mais longa; erram para o lado
// de cobrar, que e o seguro; (b) tarefa cuja primeira entrada nao gravou fotografia (anterior
// a T-196) so tem o mtime, e para ela a rota A continua aberta; (c) edicao feita ANTES da
// primeira `reivindicada` (durante a montagem) entra na propria fotografia e nao e vista por
// nenhum dos dois sinais. Nao ha, portanto, afirmacao de que o sinal nunca dispensa.
function fotografiaAncorados(projectRoot) {
  return ARQUIVOS_ANCORADOS.map((rel) => {
    let digest = "ausente";
    try { digest = sha256(fs.readFileSync(path.join(projectRoot, rel))); } catch {}
    return `${encodeURIComponent(rel)}=${digest}`;
  }).join(";");
}

function arquivosNivel3Tocados(projectRoot, desdeISO, fotografia = "") {
  const desde = Date.parse(desdeISO || "");
  if (!Number.isFinite(desde)) return null;
  const antes = parsePares(fotografia);
  const agora = antes.size ? parsePares(fotografiaAncorados(projectRoot)) : new Map();
  return ARQUIVOS_ANCORADOS.filter((rel) => {
    if (antes.has(rel) && antes.get(rel) !== agora.get(rel)) return true;
    try { return fs.statSync(path.join(projectRoot, rel)).mtimeMs > desde; } catch { return false; }
  });
}

// T-196: o inicio da janela e a fotografia de referencia, ambos da PRIMEIRA vez, nunca da ultima.
function janelaNivel3(eventos) {
  const entradas = eventos.filter((e) => e.type === "tarefa.transicao" && (e.payload.estado_destino === "reivindicada" || e.payload.estado_destino === "executando"));
  return { desde: entradas[0]?.at || null, fotografia: entradas.find((e) => e.payload.ancorados_sha256)?.payload.ancorados_sha256 || "" };
}

// A cobranca em si. Estreita de proposito: so em `concluida`, so em raiz que E copia do
// repositorio, e so quando algum arquivo guardado por ancora mudou na janela de execucao.
// Tarefa que nao toca nivel 3 transiciona como sempre transicionou — e ha teste para isso.
// Conta so as linhagens que carregam PAPEL (achado 2 de RC-T-176: contar qualquer transicao
// dizia ATINGIDO com tres montagens sucessivas) e soma o ator desta transicao, que ainda nao
// tem evento no disco.
function exigirQuorumNivel3(root, id, eventos, previous, status, ator) {
  if (status !== "concluida") return null;
  const projectRoot = path.resolve(raizAbsoluta(root), "..", "..");
  if (!noEscopo(projectRoot)) return null;
  const janela = janelaNivel3(eventos);
  const tocados = arquivosNivel3Tocados(projectRoot, janela.desde, janela.fotografia);
  if (!tocados || !tocados.length) return { cobrado: false, tocados: tocados || [] };
  const exigido = NIVEIS[3].quorum;
  const { linhagens, papeis, nomeDePapel } = linhagensDaTarefa(projectRoot, id, { comPapel: true, extras: [{ ator, estadoAnterior: previous, estadoDestino: status }] });
  if (linhagens.length < exigido) {
    throw taskError("QUORUM_N3_INSUFICIENTE", `${id} tocou ${tocados.length} arquivo(s) guardado(s) por ancora de nivel 3 (${tocados.join(", ")}) durante a execucao, e o nivel 3 exige ${exigido} linhagens independentes entre executor, critico e integrador. Contadas ${linhagens.length}: [${linhagens.join(" | ")}] (executor: ${papeis.executor?.join(" | ") || "AUSENTE"}; critico: ${papeis.critico?.join(" | ") || "AUSENTE"}; integrador: ${papeis.integrador?.join(" | ") || "AUSENTE"}). Cada rotulo de subagente distinto conta uma linhagem e o mesmo rotulo repetido conta uma so (DEC-014).${nomeDePapel && nomeDePapel.length ? ` Nao contam, por serem nome de papel e nao de linhagem (FLUXO.md §1): ${nomeDePapel.join(", ")}.` : ""} Confira com 'node research/ferramentas/catraca-normativa.js quorum --id ${id}'.`);
  }
  return { cobrado: true, tocados, linhagens };
}

// T-317 (OP-1035, decisao b): `concluida` tambem confere a catraca, quando a entrega tocou nivel 3.
// Medido em T-316 (L0, LD): com 3 rotulos, `concluida` fechava com `catraca-normativa.js conferir`
// REPROVANDO, porque so o preflight a chamava. E medido em T-317: com a chamada DENTRO de
// `exigirQuorumNivel3`, o caso QC (corpo neutralizado com `return null;`) pulava a catraca junto com o
// quorum — por isso esta e outra funcao, com a propria linha de chamada guardada por ancora. Cobra so
// quando a entrega tocou arquivo ancorado: tarefa que nao toca nivel 3 nao paga a conferencia (~18 ms) e
// nao fica refem de arvore suja por outro agente. `require` tardio para nao mexer na linha de import.
function exigirCatracaNivel3(root, id, eventos, status) {
  if (status !== "concluida") return null;
  const projectRoot = path.resolve(raizAbsoluta(root), "..", "..");
  if (!noEscopo(projectRoot)) return null;
  const janela = janelaNivel3(eventos);
  const tocados = arquivosNivel3Tocados(projectRoot, janela.desde, janela.fotografia);
  if (!tocados || !tocados.length) return null;
  const catraca = require("./catraca-normativa.js").conferir(projectRoot);
  if (!catraca.ok) {
    throw taskError("CATRACA_N3_REPROVADA", `${id} tocou arquivo(s) guardado(s) por ancora de nivel 3 (${tocados.join(", ")}) e a catraca de nivel 3 reprova a arvore na hora de fechar: ${catraca.faltando.slice(0, 5).map((f) => `${f.id}: ${String(f.motivo).slice(0, 160)}`).join(" // ")}${catraca.faltando.length > 5 ? ` // (+${catraca.faltando.length - 5})` : ""}. Corrija ou reverta primeiro (AGENTS.md secao 2.5); confira com 'node research/ferramentas/catraca-normativa.js conferir'.`);
  }
  return { tocados };
}

const EXIGEM_ATOR = new Set(["montando_contexto", "contexto_pronto", "reivindicada", "executando", "resultado_entregue", "em_revisao", "em_conformidade", "devolvida", "concluida", "falhou"]);

// Tres exclusoes, e cada uma tem uma razao propria:
//
//   critico     != executor    ninguem julga o merito do que produziu;
//   integrador  != executor    ninguem atesta o rito do que produziu;
//   integrador  != critico     merito e rito sao eixos independentes e nao saem do mesmo
//                              ator: dois pareceres do mesmo ator sao um parecer escrito
//                              duas vezes. Condicoes 3 e 4 de AGENTS.md secao 2.5.
//
// `executor != montador` foi APOSENTADA junto com o papel, e o que entrou no lugar e a
// regra inversa: **a montagem herda as exclusoes da execucao**. Quem nao pode executar a
// tarefa tambem nao pode montar o bundle dela. Sem esta linha um julgador escolheria as
// fontes do conserto do proprio veredito e so seria barrado um estado depois, com o bundle
// ja congelado — o mesmo vicio de antes, mudado de porta.
//
// O que estas exclusoes NAO dao: um segundo ataque ao merito. O integrador confere rito, e
// o papel dele proibe julgar merito. A condicao 3 e um refutador so — decisao registrada em
// research/governanca/DEC-005-quorum-e-um-refutador-mais-um-auditor.md.
function exigirSeparacao(eventos, status, ator, previous) {
  if (!EXIGEM_ATOR.has(status)) return;
  if (!String(ator || "").trim()) {
    throw taskError("ATOR_OBRIGATORIO", `Transicao para ${status} exige --ator: sem identidade nao ha como conferir a separacao entre executor, critico e integrador.`);
  }
  // OP-220: TODAS as voltas, nao so a corrente. A separacao de AGENTS.md 2.5 e de
  // PAPEIS.md e por TAREFA -- a volta 2 e conserto da volta 1, nao obra nova.
  const devolvedores = atoresDe(eventos, "devolvida");
  const criticoAbriu = atoresDe(eventos, "em_revisao");
  const criticoFechou = atoresDe(eventos, "em_conformidade", "em_revisao");
  // Quem saiu por `em_conformidade -> bloqueada` (a aresta de OP-354) julgou o rito, achou o
  // defeito e o nomeou. Ate esta linha ele nao era registrado como julgador em lugar nenhum:
  // o fluxo lhe oferecia montar e executar o conserto do defeito que ele mesmo apontou, e
  // com a montagem virando etapa 0 isso deixou de ter um segundo ator no meio.
  const bloquearamNoRito = atoresDe(eventos, "bloqueada", "em_conformidade");
  const bloquearamNoMerito = atoresDe(eventos, "bloqueada", "em_revisao");
  const julgadoresDaEntrega = [...devolvedores, ...criticoAbriu, ...criticoFechou,
    ...bloquearamNoRito, ...bloquearamNoMerito];
  // Montar e o passo 0 de executar: quem esta barrado de executar ja e barrado aqui, antes
  // de gastar a montagem. O executor de voltas anteriores NAO e barrado — remontar o
  // contexto do proprio conserto passou a ser exatamente o trabalho dele.
  //
  // As DUAS portas da montagem, e a ordem entre elas e o ponto: `montando_contexto` e onde o
  // trabalho acontece, e e ali que o julgador tem de parar. `contexto_pronto` e so a
  // assinatura, e ali a exigencia extra e de CONTINUIDADE — quem assina e quem montou. Sem
  // a segunda, o julgador montava e pedia a um terceiro que carimbasse.
  if (status === "montando_contexto" || status === "contexto_pronto") {
    if (julgadoresDaEntrega.includes(ator)) {
      throw taskError("SEPARACAO_VIOLADA", `${ator} julgou esta tarefa (abriu ou fechou o merito, devolveu ou bloqueou pelo rito) e nao pode montar o contexto do conserto: montar e o passo 0 de executar, e quem julga nao executa dentro do proprio veredito (research/governanca/FLUXO.md secao 2).`);
    }
    if (status === "contexto_pronto") {
      const montou = atorDe(eventos, "montando_contexto");
      if (montou && montou !== ator) {
        throw taskError("SEPARACAO_VIOLADA", `${montou} montou este bundle e ${ator} esta assinando por ele. Quem assina 'contexto_pronto' e quem montou: assinatura de terceiro apagaria a proveniencia da selecao de fontes, que e o unico controle que sobrou no lugar de 'executor != montador'.`);
      }
    }
    return;
  }
  // Excecao de separacao da devolucao (T-070), medida antes de ser escrita: com `devolvida`
  // instalada e sem esta excecao, o roundtrip barrou o EXECUTOR ORIGINAL em
  // `devolvida -> reivindicada` com SEPARACAO_VIOLADA e a mensagem "entregou esta tarefa e
  // nao pode julga-la" — que e a regra certa aplicada ao ato errado. Consertar o defeito
  // formal que o integrador nomeou nao e julgar a propria entrega: e refaze-la. Barrar ali
  // deixaria a tarefa devolvida sem ninguem que pudesse move-la, que e o mesmo livelock que
  // `bloqueada` existe para evitar.
  //
  // O que a excecao NAO afrouxa, e a mesma medicao mostrou que sem estas duas linhas ambos
  // passavam: quem DEVOLVEU (integrador) e quem deu o PARECER (critico) continuam barrados.
  // Executar dentro do proprio veredito e o vicio original — o integrador consertaria o
  // defeito que ele mesmo nomeou, e ninguem conferiria o conserto.
  if (status === "reivindicada") {
    if (previous === "contexto_pronto") {
      const montou = atorDe(eventos, "contexto_pronto");
      if (montou && montou !== ator) {
        throw taskError("SEPARACAO_VIOLADA", `${montou} montou e assinou este bundle; ${ator} nao pode reivindicar a execucao. Desde a aposentadoria de montador-contexto, montar e a etapa 0 do mesmo agente-cientifico que executa.`);
      }
    }
    if (julgadoresDaEntrega.includes(ator)) {
      throw taskError("SEPARACAO_VIOLADA", `${ator} julgou esta tarefa (abriu ou fechou o merito, ou devolveu pelo rito) e nao pode reivindicar o conserto. Quem julga nao executa dentro do proprio veredito (research/governanca/FLUXO.md secao 2).`);
    }
    return;
  }
  if (status === "executando") {
    // T-273: a aresta direta `contexto_pronto -> executando` herda a guarda de continuidade do ramo
    // `reivindicada` (quem executa e quem assinou o bundle) e a endurece: signatario ausente do
    // historico RECUSA, em vez de passar como no ramo `reivindicada` (`montou && ...`). Quem nao tem
    // signatario registrado usa a rota longa, que ja existia.
    if (previous === "contexto_pronto") {
      const montou = atorDe(eventos, "contexto_pronto");
      if (!montou || montou !== ator) {
        throw taskError("SEPARACAO_VIOLADA", `${montou || "ninguem registrado"} assinou este bundle; ${ator} nao pode entrar em executando por contexto_pronto -> executando. Quem executa e quem montou (FLUXO.md secao 2); os demais atores usam contexto_pronto -> reivindicada, que continua recusando o terceiro.`);
      }
    }
    if (julgadoresDaEntrega.includes(ator)) {
      throw taskError("SEPARACAO_VIOLADA", `${ator} julgou esta tarefa (abriu ou fechou o merito, ou devolveu pelo rito) e nao pode executa-la. A separacao vale tambem depois que outro ator deu o degrau de reivindicacao.`);
    }
    return;
  }
  // A entrada NORMAL em `resultado_entregue` (`executando` -> `resultado_entregue`) e sempre
  // o proprio executor gravando a si mesmo: nao ha quem excluir ainda. Mas OP-077 abriu uma
  // segunda porta de entrada, `em_conformidade` -> `resultado_entregue` (devolucao por
  // defeito formal), e ali `ator` e o revisor-integrador, nao o executor — e o executor da
  // RODADA ANTERIOR e exatamente quem a checagem abaixo tem de barrar: sem isto, o proprio
  // executor poderia "devolver" a propria entrega se passando por integrador.
  if (status === "resultado_entregue" && previous !== "em_conformidade") return;
  // OP-406, medido ao vivo em T-085: com a leitura singular, o executor da rodada 1
  // fechava `em_conformidade -> concluida` -- terminal, e a condicao 4 de AGENTS.md 2.5 --
  // sobre uma entrega cujas secoes 1-3 e 5-7 eram o proprio resultado.md dele, byte a byte.
  // A excecao de T-070 nao e afetada: ela retorna ANTES desta linha, entao o executor
  // continua podendo consertar o que o integrador devolveu. Medido: 71/71 na suite.
  const executores = executoresDe(eventos);
  // O merito tem DOIS degraus, e ate OP-219 a exclusao lia so o primeiro. Quem entra em
  // `em_revisao` abre o parecer; quem fecha `em_revisao -> em_conformidade` AFIRMA que o
  // merito esta julgado — e essa afirmacao e o ato que a condicao 3 de AGENTS.md 2.5 mede.
  // Quando os dois nao coincidem, o segundo carimbava o veredito sem que porta nenhuma o
  // registrasse como critico, e seguia elegivel a receber a ordem de `concluida` da MESMA
  // tarefa: um ator, os dois eixos, quorum de um.
  //
  // Medido em T-069 (OP-219): evento 000008 `resultado_entregue -> em_revisao` por agente-3,
  // evento 000009 `em_revisao -> em_conformidade` por agente-1, `RC-T-069` com
  // `ator: agente-3` — e o despertar seguinte oferecendo `revisor-integrador` a agente-1.
  const juizesDeMerito = [...atoresDe(eventos, "em_revisao"),
                          ...atoresDe(eventos, "em_conformidade", "em_revisao")];
  if (executores.includes(ator)) {
    throw taskError("SEPARACAO_VIOLADA", `${ator} entregou esta tarefa e nao pode julga-la. Merito e conformidade exigem ator distinto do executor (research/governanca/FLUXO.md secao 2).`);
  }
  // So `concluida` exige o terceiro ator. `em_conformidade` e o critico FECHANDO o proprio
  // parecer e passando a bola — proibi-lo ali deixaria a tarefa sem ninguem que pudesse
  // move-la, que foi o que a primeira versao desta regra fez.
  if ((status === "concluida" || status === "devolvida") && juizesDeMerito.includes(ator)) {
    throw taskError("QUORUM_INSUFICIENTE", `${ator} julgou o merito desta tarefa (abriu ou fechou o degrau em_revisao) e nao pode tambem julgar o rito (atestar a conformidade ou devolver por defeito formal). As condicoes 3 e 4 de AGENTS.md secao 2.5 exigem que merito e rito venham de atores distintos, nenhum deles o executor.`);
  }
  // A regra acima corre numa direcao so — impede que o CRITICO vire integrador. A direcao
  // inversa nao tinha guarda nenhuma, e e a que a fila percorre depois de uma devolucao:
  // fechada a volta, os dois papeis sao escolhidos de novo, e nada lembrava quem tinha
  // devolvido. a norma (hoje `FLUXO.md` §2) ja dizia "o critico nunca coincide com o integrador";
  // aqui o codigo alcanca a norma escrita, nao o contrario.
  //
  // Medido tres vezes antes de ser escrito, em tres pares ator/tarefa distintos: agente-3 em
  // T-040 (evento 000012), agente-2 em T-050 (evento 000012, 7m41s depois da propria
  // devolucao) e agente-1 em T-062 (evento 000012, por `despertar --reservar`, que ainda
  // sobrescreveu `ator_revisao`). Nas tres o despertar ofereceu `revisor-critico` a quem
  // acabara de devolver como integrador, e nas tres o agente parou e levou a tarefa a
  // `bloqueada` em vez de carimbar o proprio veredito — a separacao so se manteve porque
  // quem recebeu a ordem a recusou a mao.
  //
  // A peca 1 de `OP-111` pedia um campo `ator_conformidade` para o filtro poder existir.
  // `ator_devolucao` (T-070) ja e esse campo: a unica saida VIVA de `em_conformidade` para
  // um estado nao-terminal e `devolvida`, entao quem devolveu e exatamente quem julgou o
  // rito e continua no jogo. O que faltava era ler o campo.
  //
  // Limite conhecido, declarado e nao silenciado: a guarda tranca `em_revisao`, que e o
  // degrau em que o papel de critico se reivindica e o unico que o `despertar --reservar`
  // atravessa. Um ator que encontrasse a tarefa JA em `em_revisao` por mao de terceiro ainda
  // poderia fecha-la em `em_conformidade`; fechar tambem esse degrau exigiria decidir o que
  // fazer quando o critico da volta anterior e o unico ator restante, e isso nao foi medido.
  // OP-220: quem devolveu em QUALQUER volta nao da o parecer de merito da seguinte.
  // Singular, o integrador da volta 1 podia ser o critico da volta 3.
  const devolveram = atoresDe(eventos, "devolvida");
  if (status === "em_revisao" && devolveram.includes(ator)) {
    throw taskError("SEPARACAO_VIOLADA", `${ator} devolveu esta tarefa por defeito formal (rito) e nao pode dar o parecer de merito da volta seguinte. O critico nunca coincide com o integrador (research/governanca/FLUXO.md secao 2): julgar o merito do conserto que voce mesmo exigiu tornaria decorativos o parecer e a propria devolucao. Aguarda ator distinto do executor e de ${ator}.`);
  }
}

// Z-018: `propor.js` e `planejar.js` cortavam o titulo com `.slice(0, 120)` cru. O corte caia
// no meio da palavra e nao deixava marca, entao titulo truncado ficava indistinguivel de
// titulo completo — medido em `T-120`, que perdeu o " A e sob Q" final, exatamente a metade
// que nomeia as duas estatisticas comparadas, enquanto o log de confirmacao de `propor.js`
// registrava o titulo inteiro. Aqui o corte volta ate o ultimo espaco e assina com "…", de
// modo que quem le sabe que ha texto fora. O teto NAO mudou e nao e validado em lugar nenhum:
// `createTask` continua aceitando titulo de qualquer tamanho, e ha tarefas de 121 a 127
// caracteres criadas por outro caminho. Palavra unica maior que o teto cai no corte duro,
// porque nao ha fronteira para respeitar.
function tituloDeTarefa(titulo, max = 120) {
  const t = String(titulo || "").trim();
  if (t.length <= max) return t;
  const janela = t.slice(0, max - 1);
  const corte = janela.lastIndexOf(" ");
  const base = corte > 0 ? janela.slice(0, corte) : janela;
  return `${base.replace(/[\s,;:.\-]+$/, "")}…`;
}

async function createTask(root, input, options = {}) {
  const base = raizAbsoluta(root); fs.mkdirSync(base, { recursive: true });
  const allocatorDir = path.join(base, ".criacao-lease");
  const lease = await acquireLease(allocatorDir, { owner: options.owner, waitMs: options.waitMs ?? 5_000, ttlMs: options.ttlMs });
  try {
    const id = ensureId(input.id || nextId(base)); const directory = taskDirectory(base, id);
    const title = String(input.title || "").trim(), role = String(input.role || "").trim();
    const objective = String(input.objective || input.title || "").trim(), instructions = String(input.instructions || "").trim();
    const authorship = String(input.authorship || "Guilherme Farias Lima").trim();
    if (!title || !role || !objective || !instructions || !authorship) throw taskError("INVALID_ARGUMENT", "title, role, objective, instructions e authorship sao obrigatorios.");
    // O de-para de `research/ferramentas/papeis.js` existe para LER historia, nao para escrever mais dela: as
    // 30 tarefas que gravaram `papel: montador-contexto` sao registro datado e ficam como
    // estao, mas tarefa NOVA nasce com papel vivo. Sem esta porta o validador nao pega —
    // ele passou a aceitar papel aposentado justamente por causa daquelas 30.
    if (papelAposentado(role)) throw taskError("PAPEL_APOSENTADO", `Papel '${role}' foi aposentado e nao recebe tarefa nova. Veja research/ferramentas/papeis.js e research/governanca/FLUXO.md secao 1 para o papel que absorveu o trabalho.`);

    // Criterio de morte na PORTA de criacao, e nao so no planejador. Enquanto a exigencia
    // viveu apenas em planejar.js, o caminho direto (`tarefas.js create`) criou 7 tarefas sem
    // criterio nenhum — e os papeis `planejador` e `diretor` afirmavam, por escrito, que "a
    // ferramenta recusa sem". Duas portas, uma tranca.
    //
    // A isencao existe porque trabalho de plataforma as vezes nao tem medicao que o faca
    // falhar: migrar um arquivo verbatim ou consertar um caminho quebrado ou funciona ou nao.
    // Mas ela e NOMEADA e vai para o evento de criacao — isento com motivo e auditavel;
    // isento em silencio e o defeito que esta guarda existe para impedir.
    const classe = String(input.classe || "pesquisa").trim();
    if (!CLASSES.has(classe)) throw taskError("INVALID_ARGUMENT", `classe deve ser ${[...CLASSES].join(" | ")}.`);
    const prioridade = input.prioridade === undefined || input.prioridade === null || input.prioridade === ""
      ? PRIORIDADE_PADRAO
      : Number(input.prioridade);
    if (!Number.isInteger(prioridade) || prioridade < PRIORIDADE_MIN || prioridade > PRIORIDADE_MAX) {
      throw taskError("INVALID_ARGUMENT", `prioridade deve ser inteiro de ${PRIORIDADE_MIN} a ${PRIORIDADE_MAX} (menor e atendida antes).`);
    }
    const morte = String(input.morte || input.deathCriterion || "").trim().split(/\r?\n/).join(" ");
    const isencaoMorte = String(input.isencaoMorte || "").trim().split(/\r?\n/).join(" ");
    if (!morte && !isencaoMorte) {
      throw taskError("SEM_CRITERIO_DE_MORTE", "Toda tarefa declara a medicao que a faz falhar: passe --morte '<medicao>'. Sem isso a tarefa nunca termina, que e a falha do loop legado. Se este trabalho genuinamente nao tem criterio, use --isencao-morte '<por que nao tem>' — a isencao fica no evento de criacao e aparece na retrospectiva.");
    }
    if (isencaoMorte && isencaoMorte.length < 20) throw taskError("SEM_CRITERIO_DE_MORTE", "--isencao-morte precisa dizer POR QUE esta tarefa nao tem medicao que a faca falhar, com ao menos 20 caracteres.");
    // T-309: com `--oportunidade`, TUDO se confere aqui, antes de existir diretorio de tarefa e
    // antes de a OP ser tocada; uma recusa nao deixa rastro em nenhum dos dois lados. Sem a flag
    // este bloco nao roda e `create` e o de sempre.
    const oportunidade = input.oportunidade === undefined || input.oportunidade === null
      ? null
      : conferirOportunidadeParaTarefa(root, input.oportunidade, input.ator);
    let opAntes = null;
    fs.mkdirSync(directory);
    for (const subdir of ["bundle", "outbox", "lease", "eventos"]) fs.mkdirSync(path.join(directory, subdir));
    try {
      const at = input.at || new Date().toISOString(); if (!Number.isFinite(Date.parse(at))) throw taskError("INVALID_ARGUMENT", "Timestamp invalido.");
      // `lab` liga a tarefa a uma pesquisa aberta. Tarefa sem lab e legitima — trabalho
      // de plataforma nao pertence a lab nenhum — mas so tarefa COM lab conta para decidir
      // se aquele lab ficou sem trabalho e precisa de diretor.
      const state = { id, title, role, objective, instructions, authorship, lab: input.lab ? String(input.lab).trim() : null, classe, prioridade, morte, isencaoMorte, status: "criada", createdAt: at, updatedAt: at };
      writeAtomic(path.join(directory, "tarefa.md"), renderTask(state));
      // OP-343: `lab` so vivia na projecao (`tarefa.md`), nunca no evento — sem superficie
      // canonica que responda "de que lab e esta tarefa" quando a projecao falta ou diverge.
      // Gravar aqui e aditivo (so entra quando `--lab` foi passado) e nao migra tarefas ja
      // criadas: o vinculo delas, quando ausente, continua sem nascer em lugar nenhum.
      const event = { version: 1, taskId: id, seq: 1, eventId: input.eventId || crypto.randomUUID(), at, type: "tarefa.criada", payload: { titulo: title, papel: role, ...(state.lab ? { lab: state.lab } : {}), ...(oportunidade ? { oportunidade: oportunidade.id } : {}), classe, prioridade: String(prioridade), ...(morte ? { criterio_de_morte: morte } : {}), ...(isencaoMorte ? { isencao_criterio_de_morte: isencaoMorte } : {}), objetivo_sha256: sha256(objective), instrucoes_sha256: sha256(instructions), motivo: "Tarefa criada." }, prevHash: null };
      event.hash = eventHash(event); appendEvent(directory, event);
      // T-309: ORDEM DOS DOIS ATOS. Tarefa primeiro, OP depois, os dois dentro da lease de
      // alocacao (nenhum outro `create` enxerga o meio) e dentro deste `try`: se a escrita na OP
      // falhar, o `catch` abaixo apaga a pasta da tarefa — que ninguem viu — e devolve o
      // arquivo da OP ao que era. O contrario (OP primeiro) deixaria `Encaminhada para T-NNN`
      // apontando para tarefa que pode nunca existir, que e o rotulo sem referente que
      // `validar.js` ja caca. Resultado: ou os dois, ou nenhum (a linha do `.log.md` e a unica
      // parte que pode faltar, e `marcarEmTarefa` a avisa em stderr).
      if (oportunidade) {
        opAntes = fs.readFileSync(oportunidade.arquivo);
        require("./marcar-em-tarefa.js").marcarEmTarefa(oportunidade.arquivo, id, { ator: oportunidade.ator, origem: "tarefas.js create" });
      }
      return { directory, event, state, ...(oportunidade ? { oportunidade: { id: oportunidade.id, estado_anterior: oportunidade.estadoAnterior, estado: "em_tarefa" } } : {}) };
    } catch (error) {
      if (opAntes) { try { fs.writeFileSync(oportunidade.arquivo, opAntes); } catch { /* melhor esforco: o erro original e o que importa */ } }
      fs.rmSync(directory, { recursive: true, force: true }); throw error;
    }
  } finally { releaseLease(allocatorDir, lease.token); }
}

function readTask(root, id) {
  const directory = taskDirectory(root, id); const events = readEvents(directory); const reduced = reduceEvents(events, id);
  const parsed = parseMarkdownFile(path.join(directory, "tarefa.md"));
  if (!parsed.metadata || parsed.metadata.tipo_documento !== "operacao.tarefa" || parsed.metadata.tarefa_id !== id || parsed.metadata.estado_operacional !== reduced.status) throw taskError("PROJECTION_MISMATCH", `tarefa.md diverge dos eventos de ${id}.`);
  return { directory, events, state: { ...parsed.metadata, id, status: reduced.status, updatedAt: reduced.updatedAt, transicoesHistoricas: reduced.transicoesHistoricas }, projection: parsed };
}

function projectionFields(directory, id) {
  const projection = parseMarkdownFile(path.join(directory, "tarefa.md"));
  const meta = projection.metadata;
  if (!meta || meta.tipo_documento !== "operacao.tarefa" || meta.tarefa_id !== id) throw taskError("PROJECTION_CORRUPT", `tarefa.md invalida para ${id}.`);
  const title = projection.body.match(/^# .*? — (.*)$/m)?.[1] || id;
  const objective = projection.body.match(/^## Objetivo\r?\n\r?\n([\s\S]*?)\r?\n## Instrucoes/m)?.[1].trim() || "";
  const instructions = projection.body.match(/^## Instrucoes\r?\n\r?\n([\s\S]*)$/m)?.[1].trim() || "";
  if (!objective || !instructions || !meta.papel || !meta.autoria || !meta.criado_em) throw taskError("PROJECTION_CORRUPT", `tarefa.md perdeu campos irrecuperaveis de ${id}.`);
  return { projection, meta, title, objective, instructions };
}

function repairTaskProjection(root, id) {
  const directory = taskDirectory(root, id), events = readEvents(directory), reduced = reduceEvents(events, id);
  const fields = projectionFields(directory, id);
  writeAtomic(path.join(directory, "tarefa.md"), renderTask({ id, title: fields.title, role: fields.meta.papel, objective: fields.objective, instructions: fields.instructions, authorship: fields.meta.autoria, lab: fields.meta.lab, classe: fields.meta.classe, prioridade: fields.meta.prioridade, morte: fields.meta.criterio_de_morte, isencaoMorte: fields.meta.isencao_criterio_de_morte, status: reduced.status, createdAt: fields.meta.criado_em, updatedAt: reduced.updatedAt }));
  return readTask(root, id);
}

async function recoverTask(root, id, options = {}) {
  const directory = taskDirectory(root, id), leaseDir = path.join(directory, "lease", "mutacao");
  const lease = await acquireLease(leaseDir, { owner: options.owner, waitMs: options.waitMs ?? 5_000, ttlMs: options.ttlMs });
  try { return repairTaskProjection(root, id); }
  finally { releaseLease(leaseDir, lease.token); }
}

// OP-452: contrato truncado nao se repara editando a projecao em silencio nem fingindo uma
// transicao de estado. O reescopo e um evento append-only, restrito a tarefa bloqueada, e
// ancora o texto restaurado no digest da proposta congelada que o declarou originalmente.
async function reescoparTask(root, id, input = {}, options = {}) {
  const directory = taskDirectory(root, id), leaseDir = path.join(directory, "lease", "mutacao");
  const lease = await acquireLease(leaseDir, { owner: input.ator || options.owner, waitMs: options.waitMs ?? 5_000, ttlMs: options.ttlMs });
  try {
    const current = readTask(root, id);
    if (current.state.status !== "bloqueada") throw taskError("REESCOPO_FORA_DO_BLOQUEIO", `${id} esta em ${current.state.status}; reescopo de contrato exige estado bloqueada.`);
    const ator = String(input.ator || "").trim(), motivo = String(input.reason || input.motivo || "").trim();
    if (!ator || !motivo) throw taskError("REESCOPO_SEM_RASTRO", "Reescopo exige --ator e --reason.");
    const fonteRel = String(input.fonte || "").trim().split(path.sep).join("/");
    if (!fonteRel) throw taskError("REESCOPO_SEM_FONTE", "Reescopo exige --fonte relativa a raiz de tarefas.");
    const fonte = resolveWithin(root, fonteRel, "fonte do reescopo");
    if (!fs.existsSync(fonte) || !fs.lstatSync(fonte).isFile() || fs.lstatSync(fonte).isSymbolicLink()) throw taskError("REESCOPO_SEM_FONTE", `Fonte ausente ou invalida: ${fonteRel}.`);
    const fonteSha256 = sha256(fs.readFileSync(fonte));
    const esperado = String(input.fonteSha256 || input["fonte-sha256"] || "").trim();
    if (!esperado || esperado !== fonteSha256) throw taskError("REESCOPO_FONTE_DIVERGENTE", `Digest da fonte diverge para ${fonteRel}: esperado '${esperado || "ausente"}', medido '${fonteSha256}'.`);

    const fields = projectionFields(directory, id), meta = fields.meta;
    const objective = String(input.objective === undefined ? fields.objective : input.objective).trim();
    const morte = String(input.morte === undefined ? (meta.criterio_de_morte || "") : input.morte).trim().split(/\r?\n/).join(" ");
    const classe = String(input.classe === undefined ? (meta.classe || "pesquisa") : input.classe).trim();
    if (!objective || !morte) throw taskError("REESCOPO_CONTRATO_INVALIDO", "Reescopo exige objetivo e criterio de morte nao vazios.");
    if (!CLASSES.has(classe)) throw taskError("REESCOPO_CONTRATO_INVALIDO", `classe deve ser ${[...CLASSES].join(" | ")}.`);
    if (objective === fields.objective && morte === String(meta.criterio_de_morte || "") && classe === String(meta.classe || "pesquisa")) {
      throw taskError("REESCOPO_SEM_MUDANCA", `${id} ja possui o contrato informado.`);
    }

    const at = input.at || new Date().toISOString();
    if (!Number.isFinite(Date.parse(at))) throw taskError("INVALID_ARGUMENT", "Timestamp invalido.");
    // Z-097: o corpo `## Instrucoes` pode trazer o criterio embutido (propor.js/planejar.js escrevem
    // `CRITERIO DE MORTE: <morte>`); trocar so o front matter deixava duas versoes do contrato.
    const instructions = instrucoesComMorteNova(fields.instructions, String(meta.criterio_de_morte || ""), morte, current.events.length + 1);
    const event = {
      version: 1, taskId: id, seq: current.events.length + 1, eventId: input.eventId || crypto.randomUUID(), at,
      type: "tarefa.reescopo",
      payload: {
        estado_operacional: current.state.status, ator, fonte: fonteRel, fonte_sha256: fonteSha256,
        objetivo_anterior_sha256: sha256(fields.objective), objetivo_sha256: sha256(objective),
        criterio_de_morte_anterior_sha256: sha256(String(meta.criterio_de_morte || "")), criterio_de_morte: morte,
        classe_anterior: String(meta.classe || "pesquisa"), classe, motivo,
      },
      prevHash: current.events.at(-1).hash,
    };
    event.hash = eventHash(event); appendEvent(directory, event);
    writeAtomic(path.join(directory, "tarefa.md"), renderTask({
      id, title: fields.title, role: meta.papel, objective, instructions,
      authorship: meta.autoria, lab: meta.lab, classe, prioridade: meta.prioridade, morte,
      isencaoMorte: meta.isencao_criterio_de_morte, status: current.state.status,
      createdAt: meta.criado_em, updatedAt: at,
    }));
    return { event, state: readTask(root, id).state };
  } finally { releaseLease(leaseDir, lease.token); }
}

// Z-097. Troca exata do criterio antigo pelo novo no corpo; sem coincidencia exata mas com o marcador,
// anexa nota apontando o front matter (nao adivinha a fronteira de um texto livre).
function instrucoesComMorteNova(instructions, morteAntiga, morteNova, seq) {
  const texto = String(instructions || "");
  if (morteAntiga === morteNova || !texto.includes("CRITERIO DE MORTE:")) return texto;
  const antigo = `CRITERIO DE MORTE: ${morteAntiga}`;
  if (morteAntiga && texto.includes(antigo)) return texto.split(antigo).join(`CRITERIO DE MORTE: ${morteNova}`);
  return `${texto}\n\nNota do reescopo (evento ${String(seq).padStart(6, "0")}): o CRITERIO DE MORTE acima foi substituido; vale o criterio_de_morte do front matter.`;
}

async function transitionTask(root, id, status, options = {}) {
  const directory = taskDirectory(root, id); const leaseDir = path.join(directory, "lease", "mutacao");
  // Conferencia percorre esta MESMA funcao e para antes do primeiro efeito persistente.
  // Nao adquire nem a lease de mutacao: perguntar se uma porta passa nao pode deixar rastro.
  const lease = options.dryRun ? null : await acquireLease(leaseDir, { owner: options.owner, waitMs: options.waitMs ?? 5_000, ttlMs: options.ttlMs });
  let claimed = null;
  try {
    let current;
    try { current = readTask(root, id); }
    catch (error) {
      if (error.code !== "PROJECTION_MISMATCH") throw error;
      if (options.dryRun) throw error;
      current = repairTaskProjection(root, id);
    }
    const existing = options.eventId && current.events.find((event) => event.eventId === options.eventId);
    if (existing) {
      if (existing.type !== "tarefa.transicao" || existing.payload.estado_destino !== status) throw taskError("EVENT_ID_CONFLICT", `eventId ${options.eventId} ja foi usado para outro evento.`);
      return { event: existing, state: current.state, duplicate: true };
    }
    const previous = current.state.status;
    let bloqueioSuperado = null;
    if (!NEXT[previous]?.has(status)) throw taskError("INVALID_TRANSITION", `${previous} -> ${status} nao permitido.`);
    if (previous === "montando_contexto" && status === "montando_contexto") {
      const ator = String(options.ator || "").trim();
      if (!ator) throw taskError("ATOR_OBRIGATORIO", "Retomar montagem expirada exige --ator: a reentrada existe para registrar a nova posse.");
      const entrada = ultimaTransicaoPara(current.events, "montando_contexto");
      const inicio = Date.parse(entrada?.at || "");
      const agora = Date.parse(options.at || new Date().toISOString());
      // Sem carimbo confiavel a politica existente considera a posse viva. Falhar fechado
      // evita tomar uma pasta antiga de quem talvez ainda esteja trabalhando nela.
      if (!Number.isFinite(inicio) || !Number.isFinite(agora) || agora - inicio < MONTAGEM_TTL_MS) {
        const dono = entrada?.payload?.ator || "ator desconhecido";
        throw taskError("MONTAGEM_AINDA_VIVA", `montagem em curso por ${dono} desde ${entrada?.at || "data desconhecida"}; a posse de ${MONTAGEM_TTL_MS / 3600000}h ainda nao expirou.`);
      }
    }
    // OP-381: se uma rodada reservou este degrau, outro ator nao pode consumir o destino
    // enquanto o primeiro trabalha. Sem lease ativa, a transicao direta continua legal;
    // assim tarefas antigas e operacoes manuais nao ganham dependencia retroativa.
    const verdictLease = exigirLeaseVereditoAtiva(directory, current, options);
    // OP-418: entrar em `bloqueada` exige uma oportunidade; sair por cima da mesma OP ainda
    // aberta apagava a medicao e devolvia a tarefa ao mesmo obstaculo. A excecao existe para
    // reescopo que deliberadamente contorna uma OP cara, mas precisa ficar explicita no
    // evento com ator e motivo -- nao e uma saida silenciosa.
    if (previous === "bloqueada" && status === "contexto_pendente") {
      const abertas = bloqueiosAbertos(root, current.events);
      if (abertas.length) {
        const nomes = abertas.map((c) => c.id);
        const bruto = String(options.superarBloqueio === true ? "true" : (options.superarBloqueio || "")).trim();
        const nomeados = bruto.split(/[,s]+/).filter((v) => /^OP-[0-9]{3,}$/.test(v));
        if (bruto !== "true" && !nomeados.length) {
          throw taskError("BLOQUEIO_AINDA_ABERTO", id + " foi bloqueada por " + nomes.join(", ") + ", que continua(m) aberta(s). Resolva ou retire a(s) oportunidade(s) antes de reescopar; para sair deliberadamente por cima, use --superar-bloqueio com --ator e --reason, deixando a excecao no evento.");
        }
        // Com UMA causa aberta, `true` basta: nomear nao acrescenta informacao. Com duas ou
        // mais, nomear e obrigatorio — e exatamente onde o defeito mordia, porque quem
        // escrevia `true` estava superando tambem a causa que nem sabia existir.
        if (!nomeados.length && nomes.length > 1) {
          throw taskError("SUPERACAO_INCOMPLETA", id + " tem " + nomes.length + " causas de bloqueio abertas (" + nomes.join(", ") + "). Com mais de uma, --superar-bloqueio precisa nomear cada uma: superar em bloco esconderia justamente a causa que voce nao viu.");
        }
        if (nomeados.length) {
          const faltando = nomes.filter((n) => !nomeados.includes(n));
          if (faltando.length) {
            throw taskError("SUPERACAO_INCOMPLETA", "--superar-bloqueio nao cobre " + faltando.join(", ") + ", que continua(m) aberta(s) contra " + id + ". Nomeie todas as causas abertas ou resolva as que faltam.");
          }
        }
        if (!String(options.ator || "").trim() || !String(options.reason || "").trim()) {
          throw taskError("SUPERACAO_SEM_RASTRO", "Superar o(s) bloqueio(s) aberto(s) " + nomes.join(", ") + " exige --ator e --reason: a excecao precisa dizer quem decidiu e por que a(s) causa(s) aberta(s) nao impede(m) o reescopo.");
        }
        bloqueioSuperado = nomes.join(",");
      }
    }
    if (status === "contexto_pronto") validateBundleReady(directory, id);
    // OP-587: uma sonda de porta nao e entrega; use --dry-run para conferir sem gravar.
    if (status === "resultado_entregue" && /^teste[\s-]+de[\s-]+porta[.!]?$/i.test(String(options.reason || "").trim())) {
      throw taskError("ENTREGA_SEM_RELATO", "Motivo 'teste de porta' nao descreve entrega. Use --dry-run para sondar e informe o que mudou para efetivar a entrega.");
    }
    // T-273: entrada direta em `executando` por quem assinou `contexto_pronto`. Exclusividade pela
    // MESMA lease de `reivindicada` (waitMs 0: dono vivo => LOCK_BUSY), mas ja com o orcamento de
    // execucao; sem token de entrada, pois nao ha degrau intermediario. O token sai na resposta.
    const arestaDireta = previous === "contexto_pronto" && status === "executando";
    if (arestaDireta) {
      if (!String(options.ator || "").trim()) throw taskError("ATOR_OBRIGATORIO", "contexto_pronto -> executando exige --ator: so o signatario de contexto_pronto pode entrar por esta aresta.");
      if (options.dryRun) {
        const ativa = leaseAtiva(directory);
        if (ativa) throw taskError("LEASE_BUSY", `Lease viva de ${ativa.owner || "ator desconhecido"} ate ${ativa.expira_em}.`);
      } else claimed = await acquireLease(path.join(directory, "lease"), { owner: options.owner || options.ator, waitMs: 0, ttlMs: options.claimTtlMs ?? EXECUCAO_CLAIM_TTL_MS });
    }
    if (status === "reivindicada") {
      if (options.dryRun) {
        const ativa = leaseAtiva(directory);
        if (ativa) throw taskError("LEASE_BUSY", `Lease viva de ${ativa.owner || "ator desconhecido"} ate ${ativa.expira_em}.`);
      } else claimed = await acquireLease(path.join(directory, "lease"), { owner: options.owner || options.ator, waitMs: 0, ttlMs: options.claimTtlMs ?? CLAIM_TTL_MS });
    }
    // `resultado_entregue` voltou a ter UMA porta de entrada, `executando ->`, desde que a
    // devolucao passou a apontar para `devolvida` (T-070). A excecao de OP-077 — que dispensava
    // a claim lease quando quem entrava era o integrador devolvendo — deixou de ter o que
    // excetuar: quem entra aqui e sempre o executor, e ele segura a lease.
    let claimLease = (status === "executando" && !arestaDireta) || status === "resultado_entregue"
      ? requireClaimLease(directory, options.claimToken)
      : (arestaDireta ? claimed : null);
    // OP-571: precisa vir ANTES do portao de interface porque so ele sabe QUAIS `.js` de
    // outbox/codigo pulam a exigencia — os byte-identicos ao que a devolucao pendente gravou.
    // `devolucaoAntesDaEntrega` e computada uma vez e reaproveitada abaixo (linha ~1150), na
    // guarda DEVOLUCAO_SEM_CONSERTO que ja fazia a MESMA consulta: mesmos `current.events`,
    // mesmo instante, resultado identico — reusar em vez de rodar `devolucaoPendente` de novo
    // nao muda comportamento, so evita duas varreduras do mesmo historico.
    const devolucaoAntesDaEntrega = status === "resultado_entregue" && previous === "executando"
      ? devolucaoPendente(current.events)
      : null;
    // OP-716: sem devolucao pendente, a referencia e a fotografia do ultimo `resultado_entregue`.
    const codigoAnterior = status === "resultado_entregue" && previous === "executando"
      ? fotografiaDeReferencia(current.events, devolucaoAntesDaEntrega)
      : "";
    if (status === "resultado_entregue") validateDeliveryReady(directory, id, { codigoAnterior });
    if (TERMINAL.has(status) && !String(options.reason || "").trim()) throw taskError("REASON_REQUIRED", `Motivo obrigatorio para ${status}.`);
    // Devolucao tambem exige motivo, embora nao seja terminal: e a unica coisa que fica
    // escrita dizendo QUAL defeito formal a fez voltar (revisor-integrador.md §3).
    if (status === "devolvida" && !String(options.reason || "").trim()) {
      throw taskError("REASON_REQUIRED", `Motivo obrigatorio para devolver ${id} por defeito formal.`);
    }
    const atorEfetivo = options.ator || claimLease?.owner;
    exigirSeparacao(current.events, status, atorEfetivo, previous);

    // Porta 1 — proposta sem decisao. O executor pode ter proposto tarefa ou oportunidade na
    // outbox; se a revisao passar por cima, o achado some e o canal de proposta vira teatro.
    // Porta 6 — devolucao desfeita sem conserto. Medido quatro vezes (T-038, T-040, T-056,
    // T-046; OP-155 e OP-211): o integrador devolve por defeito formal, ninguem toca um byte
    // da outbox, e a cadeia de julgamento roda de novo — a devolucao e desfeita por
    // TRANSICAO em vez de por conserto. Em T-046 a guarda estava escrita em prosa no motivo
    // do proprio evento de devolucao e nao teve efeito nenhum, porque nenhuma linha de
    // codigo le motivo de evento. Aqui ela e um digest comparado.
    //
    // Devolucao gravada ANTES desta guarda nao tem `outbox_sha256` e passa: nao ha contra o
    // que comparar, e inventar um digest retroativo seria afirmar sobre bytes que ninguem
    // mediu na hora. Limite conhecido, nao lacuna silenciosa.
    // A guarda de digest (T-069) nasceu em `em_revisao` porque a rota legada devolvia direto
    // para `resultado_entregue`: o proximo degrau da tarefa devolvida era o julgamento, e era
    // ali que a devolucao podia ser desfeita por transicao. Com `devolvida` (T-070) a rota
    // passou a ser `devolvida -> reivindicada -> executando -> resultado_entregue`, e o degrau
    // em que a devolucao se desfaz virou a REENTREGA. Sem mover a guarda junto, ela ficaria
    // orfa na rota nova: em `em_revisao` a devolucao ja nao esta pendente (o executor
    // reentregou), e nada compararia byte nenhum.
    //
    // Ela nao foi MOVIDA e sim DUPLICADA de proposito: o ramo de `em_revisao` continua sendo o
    // unico que cobre cadeia gravada antes desta mudanca, em que a devolucao aponta para
    // `resultado_entregue`. Apagar aquele ramo abriria de novo, para as tarefas legadas, o
    // buraco que T-069 fechou.
    let markdownDaReentrega = [];
    if (status === "resultado_entregue" && previous === "executando") {
      const devolucao = devolucaoAntesDaEntrega;
      const gravado = devolucao?.payload?.outbox_sha256;
      if (gravado && gravado === digestOutbox(directory)) {
        throw taskError("DEVOLUCAO_SEM_CONSERTO", `${id} foi devolvida por defeito formal no evento ${String(devolucao.seq).padStart(6, "0")} (eventId ${devolucao.eventId}, ator ${devolucao.payload.ator || "nao informado"}, em ${devolucao.at}) e nenhum byte da outbox mudou desde entao: digest ${gravado}. Motivo registrado na devolucao: "${devolucao.payload.motivo}". Reentregar agora desfaz a devolucao por transicao em vez de por conserto. Consertar e alterar algum arquivo de outbox/. Se o defeito formal nao vive na outbox, registre ali o que responde a devolucao (propostas.md e uma saida autorizada) ou leve a tarefa a 'bloqueada' com --oportunidade, que devolve o achado a fila.`);
      }
      markdownDaReentrega = markdownAlterados(directory, devolucao?.payload?.outbox_markdown_sha256);
    }

    if (status === "em_revisao") {
      const devolucao = devolucaoPendente(current.events);
      const gravado = devolucao?.payload?.outbox_sha256;
      if (gravado && gravado === digestOutbox(directory)) {
        throw taskError("DEVOLUCAO_SEM_CONSERTO", `${id} foi devolvida por defeito formal no evento ${String(devolucao.seq).padStart(6, "0")} (eventId ${devolucao.eventId}, ator ${devolucao.payload.ator || "nao informado"}, em ${devolucao.at}) e nenhum byte da outbox mudou desde entao: digest ${gravado}. Motivo registrado na devolucao: "${devolucao.payload.motivo}". Reentrar no julgamento agora desfaz a devolucao por transicao em vez de por conserto. Consertar e alterar algum arquivo de outbox/. Se o defeito formal nao vive na outbox, registre ali o que responde a devolucao (propostas.md e uma saida autorizada) ou leve a tarefa a 'bloqueada' com --oportunidade, que devolve o achado a fila.`);
      }
      const pend = propostasPendentes(directory);
      if (pend) {
        throw taskError("PROPOSTAS_PENDENTES", `${pend.total - pend.decididas} proposta(s) sem decisao em ${pend.arquivo}. Rode 'node research/ferramentas/propor.js confirmar --task-dir ${directory} --ator <voce>' antes de revisar.`);
      }
    }

    // Porta 3 — bloqueio sem achado. Tarefa bloqueada E um achado: alguem mediu por que ela
    // nao anda, e essa medicao vale para quem for decompo-la. Sem oportunidade, o achado
    // morre dentro da pasta da tarefa, que foi exatamente o que aconteceu com T-001 — o
    // calculo de 1,34 MB contra 1 MB so existia num arquivo que ninguem fora dali lia.
    if (status === "bloqueada") {
      const op = String(options.oportunidade || "").trim();
      if (!/^OP-\d{3,}$/.test(op)) {
        throw taskError("BLOQUEIO_SEM_ACHADO", "Bloquear exige --oportunidade OP-NNN: registre o achado com 'node research/ferramentas/oportunidades.js criar' antes, para que o motivo do bloqueio saia da pasta da tarefa e chegue a quem pode decompo-la.");
      }
    }

    // Porta 2 — falha que nao realimenta. Tarefa morta pelo PROPRIO criterio e resultado
    // cientifico legitimo e nao gera nada; qualquer outra falha tem de deixar rastro na fila,
    // senao o sistema esquece o que descobriu ao falhar.
    if (status === "falhou") {
      const porCriterio = options.porCriterioDeMorte === true || options.porCriterioDeMorte === "true";
      const op = String(options.oportunidade || "").trim();
      if (!porCriterio && !op) {
        throw taskError("FALHA_SEM_RASTRO", "Falhar exige --por-criterio-de-morte (a tarefa morreu pela medicao que ela mesma declarou, e isso e resultado) OU --oportunidade OP-NNN (a falha achou algo que volta para a fila).");
      }
      if (op && !/^OP-\d{3,}$/.test(op)) throw taskError("FALHA_SEM_RASTRO", `--oportunidade invalida: '${op}'`);
    }

    // Portas 4 e 5 — reservar nao pode ser julgar. Medido em T-033, eventos 8, 9 e 10:
    // `resultado_entregue -> em_revisao -> em_conformidade -> concluida` em 2,917 SEGUNDOS,
    // tres atores distintos, nenhum trabalho entre eles. As tres agendas dispararam no mesmo
    // instante e cada `despertar --reservar` avancou um degrau. A separacao de atores estava
    // satisfeita — e ninguem revisou nada. Quando a tarefa fechou nao existia parecer algum
    // contra ela; o parecer, bloqueante, apareceu 13 minutos DEPOIS do estado terminal.
    //
    // A separacao de atores responde 'quem', e respondia bem. Nao respondia 'o que foi feito',
    // e para os degraus de julgamento a resposta tem de ser um artefato.
    if (status === "em_conformidade" || status === "concluida") {
      const { pareceresEm, parecerVigente, ultimaEntrega } = require("./revisao-critica.js");
      const pareceres = pareceresEm(path.resolve(raizAbsoluta(root), ".."), id);

      // Porta 4 — merito aprovado sem parecer. `em_conformidade` AFIRMA que o merito foi
      // julgado; sem artefato a afirmacao nao tem lastro, e o que nao esta escrito ninguem
      // contesta. So `em_conformidade` exige: `concluida` vem depois e ja herda a exigencia.
      if (status === "em_conformidade" && !pareceres.some((p) => p.corpo_escrito)) {
        throw taskError("PARECER_AUSENTE", `Nenhum parecer 'avaliacao.revisao_critica' com alvo_entidade ${id}. Passar a em_conformidade sem parecer e declarar merito julgado sem julgar: escreva o parecer com 'node research/ferramentas/revisao-critica.js criar --alvo ${id} --severidade bloqueante|maior|menor --titulo "<o que foi medido>"' antes de transicionar.`);
      }

      if (status === "em_conformidade" && !pareceres.some((p) =>
        p.corpo_escrito && p.estado !== "retirada" && parecerVigente(p, ultimaEntrega(current.events), path.resolve(raizAbsoluta(root), "../..")))) {
        throw taskError("PARECER_DESATUALIZADO", `${id}: nenhum parecer vigente para a ultima entrega; emita o julgamento desta entrega antes de transicionar.`);
      }

      // Porta 5 — encerrar por cima do bloqueio. Mesma regra que `validar.js` ja aplica a
      // entidade em `propriedade.md`: enquanto houver parecer aberto E bloqueante, nao passa.
      // Levantar o bloqueio exige resolver o parecer, nao contorna-lo. A saida e `bloqueada`,
      // que exige --oportunidade e portanto devolve o achado a fila em vez de enterra-lo.
      const travas = pareceres.filter((p) => p.estado === "aberta" && p.severidade === "bloqueante");
      if (travas.length) {
        throw taskError("PARECER_BLOQUEANTE_ABERTO", `${id} tem parecer bloqueante aberto: ${travas.map((p) => p.arquivo).join(", ")}. Resolva o parecer com 'node research/ferramentas/revisao-critica.js resolver --arquivo <parecer> --ator <voce> --motivo \"<o que mudou no mundo>\"' (ou 'retirar', se o achado nao procede) depois de enactar o menor conserto, ou leve a tarefa a 'bloqueada' com --oportunidade; ${status} por cima do bloqueio apagaria a medicao que o parecer registrou.`);
      }
    }
    // Porta 7 (T-177) — quorum de nivel 3 cobrado por CODIGO, e nao so por prosa. Fica ANTES
    // do retorno de `--dry-run` de proposito: perguntar se a porta passa tem de exercer a
    // cobranca, senao a conferencia mente sobre o portao que ela diz conferir.
    exigirQuorumNivel3(root, id, current.events, previous, status, atorEfetivo);
    exigirCatracaNivel3(root, id, current.events, status);
    if (options.dryRun) return { ok: true, modo: "SEM ESCREVER", id, estado_anterior: previous, estado_destino: status, ator: atorEfetivo || null };
    // OP-426/OP-446: cinco minutos protegem a reivindicacao que ainda nao comecou, mas nao
    // sao o orcamento da execucao. A entrada efetiva renova o MESMO token por quatro horas;
    // tarefa mais longa ainda pode usar `lease.js renew`, sem readquirir identidade.
    if (status === "executando" && !arestaDireta) {
      claimLease = await renewLease(path.join(directory, "lease"), options.claimToken, EXECUCAO_CLAIM_TTL_MS);
    }
    const ocorridoEm = options.at || new Date().toISOString();
    if (markdownDaReentrega.length) atualizarDatasOutbox(directory, markdownDaReentrega, ocorridoEm.slice(0, 10));
    // `outbox_codigo_sha256` so entra quando NAO vazio: o parser de front matter (`metadata.js`)
    // le `chave:` sem valor como CONTAINER `{}`, nao como string vazia, e `String({})` viraria
    // `"[object Object]"` no round-trip -- o hash recalculado divergiria do gravado e TODA
    // devolucao sem `.js` em outbox/codigo (a maioria) passaria a responder EVENT_CHAIN_CORRUPT.
    // Omitir a chave quando nao ha nada a comparar evita a linha vazia por completo.
    // OP-716: tambem em `resultado_entregue`, para a reentrega que volta sem passar por `devolvida`.
    const outboxCodigoSha256 = status === "devolvida" || status === "resultado_entregue" ? manifestoCodigoOutbox(directory) : "";
    // T-196 (OP-701): a fotografia de conteudo dos arquivos guardados por ancora, contra a qual
    // `exigirQuorumNivel3` compara na `concluida`. So em raiz que E copia do repositorio, pela
    // mesma regra que decide se a cobranca olha; fora dela a chave nao entra.
    const raizDoProjeto = path.resolve(raizAbsoluta(root), "..", "..");
    const ancoradosSha256 = (status === "reivindicada" || status === "executando") && noEscopo(raizDoProjeto) ? fotografiaAncorados(raizDoProjeto) : "";
    const event = { version: 1, taskId: id, seq: current.events.length + 1, eventId: options.eventId || crypto.randomUUID(), at: ocorridoEm, type: "tarefa.transicao", payload: { estado_anterior: previous, estado_destino: status, motivo: String(options.reason || "").trim() || "Transicao operacional.", ...(atorEfetivo ? { ator: atorEfetivo } : {}), ...(options.oportunidade ? { oportunidade: options.oportunidade } : {}), ...(bloqueioSuperado ? { superou_bloqueio: bloqueioSuperado } : {}), ...(options.porCriterioDeMorte ? { por_criterio_de_morte: "sim" } : {}), ...(status === "devolvida" ? { outbox_sha256: digestOutbox(directory), outbox_markdown_sha256: manifestoMarkdownOutbox(directory) } : {}), ...(outboxCodigoSha256 ? { outbox_codigo_sha256: outboxCodigoSha256 } : {}), ...(ancoradosSha256 ? { ancorados_sha256: ancoradosSha256 } : {}) }, prevHash: current.events.at(-1).hash };
    event.hash = eventHash(event); appendEvent(directory, event);
    const meta = current.projection.metadata;
    const { title, objective, instructions } = projectionFields(directory, id);
    writeAtomic(path.join(directory, "tarefa.md"), renderTask({ id, title, role: meta.papel, objective, instructions, authorship: meta.autoria, lab: meta.lab, classe: meta.classe, prioridade: meta.prioridade, morte: meta.criterio_de_morte, isencaoMorte: meta.isencao_criterio_de_morte, status, createdAt: meta.criado_em, updatedAt: event.at }));
    const result = { event, state: readTask(root, id).state };
    if (claimed) result.claimLease = claimed;
    if (status === "resultado_entregue") releaseLease(path.join(directory, "lease"), options.claimToken);
    if (verdictLease) releaseLease(verdictLease.leaseDir, verdictLease.lease.token);
    return result;
  } catch (error) {
    if (claimed) {
      try { releaseLease(path.join(directory, "lease"), claimed.token); } catch {}
    }
    throw error;
  } finally { if (lease) releaseLease(leaseDir, lease.token); }
}

function parseFlags(argv) {
  const [command, ...rest] = argv, flags = {};
  for (let i = 0; i < rest.length; i += 1) {
    if (!rest[i]?.startsWith("--")) throw taskError("INVALID_ARGUMENT", "Flags invalidas.");
    const key = rest[i].slice(2), next = rest[i + 1];
    if (next !== undefined && !next.startsWith("--")) { flags[key] = next; i += 1; }
    else flags[key] = true;
  }
  return { command, flags };
}
async function main(argv = process.argv.slice(2)) {
  const { command, flags } = parseFlags(argv); if (!flags.root) throw taskError("INVALID_ARGUMENT", "--root e obrigatorio."); let result;
  if (command === "create") result = await createTask(flags.root, { id: flags.id, title: flags.title, role: flags.role, objective: flags.objective, instructions: flags.instructions, lab: flags.lab, classe: flags.classe, prioridade: flags.prioridade, morte: flags.morte, isencaoMorte: flags["isencao-morte"], oportunidade: flags.oportunidade, ator: flags.ator });
  else if (command === "transition") result = await transitionTask(flags.root, flags.id, flags.status, { reason: flags.reason, ator: flags.ator, oportunidade: flags.oportunidade, superarBloqueio: flags["superar-bloqueio"], porCriterioDeMorte: flags["por-criterio-de-morte"], eventId: flags["event-id"], owner: flags.owner, claimToken: flags["claim-token"], verdictToken: flags["verdict-token"], claimTtlMs: flags["claim-ttl-ms"] ? Number(flags["claim-ttl-ms"]) : undefined, dryRun: flags["dry-run"] === true || flags["dry-run"] === "true" || flags.conferir === true || flags.conferir === "true" });
  else if (command === "list") result = listTasks(flags.root, { status: flags.status ? flags.status.split(",") : undefined });
  else if (command === "recover") result = await recoverTask(flags.root, flags.id);
  else if (command === "reescopo") result = await reescoparTask(flags.root, flags.id, { ator: flags.ator, reason: flags.reason, fonte: flags.fonte, fonteSha256: flags["fonte-sha256"], objective: flags.objective, morte: flags.morte, classe: flags.classe });
  else if (command === "show") result = readTask(flags.root, flags.id);
  else if (command === "verify") { const task = readTask(flags.root, flags.id); result = { ok: true, id: task.state.id, status: task.state.status, events: task.events.length }; }
  else throw taskError("INVALID_ARGUMENT", "Uso: tarefas.js create|transition|recover|reescopo|show|verify --root <dir>. create aceita --oportunidade OP-NNN --ator <quem> (OP aberta/aceita vira em_tarefa no mesmo ato; DEC-006 6d/6e, T-309).");
  process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
  // T-273: o token da aresta direta sai em linha propria e em stderr, que um filtro `| grep` sobre o
  // stdout nao descarta (OP-935: o token foi perdido por filtrar a saida).
  if (command === "transition" && result.claimLease && result.event?.payload?.estado_anterior === "contexto_pronto" && result.event.payload.estado_destino === "executando") process.stderr.write(`CLAIM_TOKEN=${result.claimLease.token}\n`);
}

// `STATES`, `TERMINAL` e `NEXT` passam a sair daqui porque o painel precisa da ORDEM canonica
// da cadeia para desenhar as colunas do processo, e a alternativa era reescrever a lista de
// estados dentro do painel. Lista de estado repetida ja divergiu nesta arvore: OP-218 mediu
// `planejar.js` e `labs.js` mantendo cada um a sua copia de "estado vivo", ambos esquecendo
// `devolvida` e discordando sobre `em_conformidade`. Exportar e so leitura -- a maquina de
// transicao continua sendo a daqui, e nenhum consumidor muta estes objetos.
module.exports = { CLAIM_TTL_MS, CLASSES, conferirOportunidadeParaTarefa, tarefasVinculadasA, ESTADOS_DE_VEREDITO, ESTADOS_VIVOS, EXECUCAO_CLAIM_TTL_MS, MONTAGEM_TTL_MS, NEXT, PRIORIDADE_MAX, PRIORIDADE_MIN, PRIORIDADE_PADRAO, STATES, TERMINAL, arquivosNivel3Tocados, atorDe, atoresDe, createTask, exigirCatracaNivel3, exigirQuorumNivel3, exigirSeparacao, tituloDeTarefa, leaseAtiva, listTasks, bloqueiosAbertos, diretorioLeaseVeredito, estadoDaOportunidade, eventHash, fotografiaDeReferencia, fotografiaDoCommitDoEvento, oportunidadeDoUltimoBloqueio, parseFlags, readEvents, readTask, recoverTask, reescoparTask, reduceEvents, resolveWithin, taskContractDigest, transitionTask, validateDeliveryReady, verifyEvents };
if (require.main === module) main().catch((error) => { process.stderr.write(`[${error.code || "ERROR"}] ${error.message}\n`); process.exitCode = 1; });

## research/ferramentas/planejar.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.planejar
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-12
// atualizado_em: 2026-09-25
"use strict";

// Converte oportunidade em tarefa. E a peca que faltava para o ciclo fechar sozinho: antes
// de DEC-004 quem criava tarefa era o dono, e isso fazia dele dependencia — as 15 tarefas
// acabariam e o sistema pararia.
//
// As tres restricoes abaixo nao sao configuracao. Sao o que separa autonomia de fila
// entupida, e por isso vivem no codigo e nao na norma:
//
//   TETO        so cria quando ha vaga. Fila que so cresce e indistinguivel de sistema
//               quebrado, e o custo aparece tres etapas depois, ja pago.
//   MORTE       toda tarefa declara a medicao que a faz falhar. Sem isso o sistema roda
//               para sempre sem concluir nada — a falha exata do loop legado.
//   SEM PROMOVER  o planejador cria investigacao e conserto. Promocao passa pela barra de
//               AGENTS.md secao 2.5, e quem a atravessa e o revisor-integrador.

const fs = require("node:fs");
const path = require("node:path");
const { createTask, ESTADOS_VIVOS, listTasks, tituloDeTarefa } = require("./tarefas");
const { dataLocal, listMarkdownFiles, parseMarkdownFile } = require("./metadata");
const { aferir, resumo } = require("./evidencia");
const { resolverPapel } = require("./papeis");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");
const OPORTUNIDADES = path.join(PROJECT_ROOT, "research", "oportunidades");
const RAIZ_TAREFAS = path.join("research", "tarefas");

// Teto da fila: tarefas vivas, isto e, nao concluidas nem canceladas nem falhadas.
//
// DESLIGADO POR DECISAO DO DONO em 2026-09-01. Era 12. O mecanismo continua
// inteiro — `planejar({ teto: N })` e `--teto N` seguem funcionando —, o que
// mudou e o PADRAO: sem numero declarado, nao ha teto.
//
// O que motivou: a varredura de triagem de 31/ago-01/set esvaziou `aberta` (165
// -> 5) e produziu 119 oportunidades `aceita`, todas julgadas boas e esperando
// vaga. Com teto 12, isso e ~10 rodadas de espera, e cada rodada de espera e
// mais evidencia envelhecendo — `aferir` ja acusa 28 das 147 com evidencia
// movida. O teto passou a segurar trabalho ja aprovado em vez de conter fila
// que so cresce.
//
// O QUE O TETO PROTEGIA, e que agora nao esta protegido por ele: a norma do
// planejador dizia "fila que so cresce e indistinguivel de sistema quebrado".
// Isso continua verdade. O que mudou e quem responde por isso: passa a ser
// julgamento de quem planeja, com o numero a vista em `plano.vivas`, e nao um
// limite que decide sozinho. Religar e passar `--teto 12`.
const TETO_PADRAO = Infinity;
// Cota por classe. O teto sozinho nao bastou: em 12/ago as 10 tarefas vivas eram TODAS de
// migracao de linhagem — o legado consumiu a fila inteira e o planejador ficou sem vaga, com
// a fila de oportunidades cheia. Teto compartilhado faz um tipo de trabalho matar o outro
// por ocupacao, sem ninguem decidir isso.
//
// A cota nao limita quem cria migracao; limita quanto da fila a migracao pode ESCONDER do
// planejador. Migracao acima da cota nao conta como vaga ocupada para efeito de planejamento.
const COTA_MIGRACAO = 4;
// Ordem de escolha, por custo de deixar parado — nao por interesse. Espelha a secao 4 do
// papel; mudar aqui sem mudar la deixa a norma mentindo sobre o comportamento.
const PRIORIDADE_TIPO = { defeito: 0, pesquisa: 1, registro: 2 };

// A secao 4 do papel enumera CINCO classes; este arquivo ordenava por tres, e a aproximacao
// tinha consequencia medida. Em 2026-08-15, com o pulso em zero, a triagem encheu as vagas
// com defeitos enquanto 5 oportunidades de pesquisa COM ARTEFATO PRONTO ficavam atras de 11
// defeitos de rastreabilidade (OP-091). `PRIORIDADE_TIPO` fica exportada por compatibilidade
// e para o teste que compara norma e codigo, mas quem ordena agora e `classeDeTriagem`.
const CLASSE = {
  DEFEITO_BLOQUEIA: 1,
  DEFEITO_RASTREABILIDADE: 2,
  PESQUISA_COM_ARTEFATO: 3,
  PESQUISA_SEM_ARTEFATO: 4,
  REGISTRO: 5,
};

// "Defeito que bloqueia" e, nas palavras do papel, "parecer critico aberto contra entidade".
// Isso e mecanico: a oportunidade nomeia entidade que esta no mapa de bloqueios. Classificar
// por `classe_defeito` seria adivinhar — aquela taxonomia descreve o TIPO do defeito, nao se
// ha trabalho a jusante se apoiando no que esta contestado.
//
// A busca cobre TITULO + OPORTUNIDADE, e nao o documento todo. A primeira versao varria
// tambem `porque`, `custo` e `morte`, e ali entidade aparece como PRECEDENTE, nao como alvo:
// revisao adversarial de 2026-08-16 mediu `OP-109` e `OP-112` subindo ao topo absoluto da
// fila porque a secao `Custo estimado` de cada uma cita `T-033` como exemplo de boa pratica
// ("no formato que T-033 ja usa"). Nenhuma das duas e sobre T-033.
//
// Titulo e `## Oportunidade` sao onde mora a afirmacao FALSEAVEL — o que a oportunidade
// declara ser o defeito. Precedente citado no custo nao torna o defeito bloqueante.
const RX_ENTIDADE = /\b([CTRF]-\d{2,3})\b/g;

// "Artefato pronto" (classe 3) contra "sem artefato" (classe 4) NAO e decidivel por maquina
// aqui, e a primeira versao fingiu que era. Ela usava "cita caminho que resolve em disco" e
// declarava, no proprio comentario, que erraria "para o lado de promover pesquisa". A revisao
// adversarial de 2026-08-16 mediu que erra nos DOIS sentidos, na fila real:
//
//   OP-060  promovida a classe 3 citando `research/tarefas/T-034/outbox/propostas.md` — que e
//           a PROVENIENCIA da oportunidade, de onde a ideia veio, e nao dado para a pergunta;
//   OP-076  rebaixada a classe 4 tendo os 4 artefatos prontos e existentes, porque os cita
//           pelo nome (`prova_composicao_j_2u_v1.md`) sem prefixo de diretorio, e o padrao
//           exigia uma barra.
//
// Ajustar o padrao seria afinar um instrumento que mede a coisa errada: presenca de string
// nao e existencia de dado. A distincao passou a ser DECLARADA — `artefato: pronto|ausente`
// no front matter, como `papel_alvo` resolveu o roteamento em OP-028 — e, sem declaracao,
// pesquisa conta como classe 3.
//
// Esse default e escolha, e ela esta do lado do que a regra do vazio existe para fazer:
// quando a ciencia parou, o custo de promover pesquisa que ainda precisa produzir dado e
// menor que o de deixar pesquisa pronta atras de defeito de rastreabilidade. Quem quiser a
// classe 4 declara.
const ARTEFATO = new Set(["pronto", "ausente"]);

// Entidade se procura onde o defeito e AFIRMADO. Ver o comentario de RX_ENTIDADE.
const textoDeAfirmacao = (op) => [op.titulo, op.oportunidade].filter(Boolean).join("\n");

function classeDeTriagem(op, bloqueados) {
  if (op.tipo === "registro") return CLASSE.REGISTRO;
  if (op.tipo === "pesquisa") {
    return ARTEFATO.has(op.artefato) && op.artefato === "ausente"
      ? CLASSE.PESQUISA_SEM_ARTEFATO
      : CLASSE.PESQUISA_COM_ARTEFATO;
  }
  const entidades = [...new Set([...textoDeAfirmacao(op).matchAll(RX_ENTIDADE)].map((m) => m[1]))];
  return entidades.some((e) => bloqueados.has(e)) ? CLASSE.DEFEITO_BLOQUEIA : CLASSE.DEFEITO_RASTREABILIDADE;
}

// A regra do vazio troca 2 e 3, e SO essas duas. A classe 1 continua primeiro, e a frase e do
// proprio protocolo: "pesquisa sobre base contestada nao e pesquisa valida".
function ordemEfetiva(classe, vazioEmVigor) {
  if (!vazioEmVigor) return classe;
  if (classe === CLASSE.DEFEITO_RASTREABILIDADE) return CLASSE.PESQUISA_COM_ARTEFATO;
  if (classe === CLASSE.PESQUISA_COM_ARTEFATO) return CLASSE.DEFEITO_RASTREABILIDADE;
  return classe;
}

// Traducao da ordem de triagem para a prioridade de ATENDIMENTO da tarefa. Sao escalas
// diferentes: a de cima decide o que vira tarefa, esta decide quando a tarefa e servida.
// Espalhadas na faixa 0-9 de proposito, para caber o que o diretor coloca entre elas.
const PRIORIDADE_TAREFA = { defeito: 1, pesquisa: 3, registro: 6 };

// `classe` e cota operacional, mas tambem e a primeira barreira que impede manutencao de
// fluxo de aparecer no pulso como ciencia. O canal do planejador conhece a origem: somente
// oportunidade de pesquisa abre uma tarefa de pesquisa; defeito e registro sao manutencao
// da plataforma de conhecimento. `migracao` continua sendo criada pelo canal proprio.
function classeDaOportunidade(op) {
  return op.tipo === "pesquisa" ? "pesquisa" : "plataforma";
}

// Classe da tarefa. Tarefa criada depois da guarda de classe declara a sua; tarefa anterior
// nao tem o campo, e cai num fallback NOMEADO em vez de virar `pesquisa` por omissao —
// classificar 10 tarefas de migracao como pesquisa zeraria a cota silenciosamente.
function classeDe(tarefa) {
  if (tarefa.classe) return tarefa.classe;
  return /^migrar\b/i.test(String(tarefa.titulo || "").trim()) ? "migracao" : "pesquisa";
}

// A ancora de fim-de-texto era `\Z`, que NAO EXISTE em JavaScript — e o caractere literal
// `Z` (o habito vem de Python, Ruby e PCRE). Com ela o lookahead so fecha quando vem OUTRA
// secao `## `, entao a ULTIMA secao do arquivo nunca casa, e este e um caminho de LEITURA:
// devolve `null` em SILENCIO. Medido em 2026-08-26 nas 475 oportunidades do repositorio:
// hoje nao perde nenhum campo, porque nenhuma das cinco secoes lidas aqui e a ultima de
// algum arquivo — a armadilha esta dormente, nao consertada, e quem move `## Orçamento`
// para o fim do template a acorda sem aviso. `labs.js` carregava o mesmo defeito em duas
// ancoras, e la ele ja estava ATIVO. Aqui `match` sem `replace` deixa `$(?![\s\S])` seguro;
// em `labs.js` nao dava, e por isso la o corte e por linha.
function secao(corpo, titulo) {
  const re = new RegExp(`^##\\s+${titulo}\\s*$([\\s\\S]*?)(?=^##\\s|$(?![\\s\\S]))`, "m");
  const m = corpo.match(re);
  return m ? m[1].replace(/<!--[\s\S]*?-->/g, "").trim() : null;
}

function lerOportunidades() {
  const saida = [];
  if (!fs.existsSync(OPORTUNIDADES)) return saida;
  for (const arquivo of listMarkdownFiles(OPORTUNIDADES)) {
    if (arquivo.endsWith(".log.md")) continue;
    let parsed;
    try { parsed = parseMarkdownFile(arquivo); } catch { continue; }
    const meta = parsed.metadata || {};
    if (meta.tipo_documento !== "investigacao.oportunidade") continue;
    saida.push({
      id: String(meta.id),
      tipo: String(meta.tipo),
      estado: String(meta.estado),
      destino: meta.destino ? String(meta.destino) : "tarefa",
      titulo: (parsed.body.match(/^#\s+\S+\s+—\s+(.+)$/m) || [])[1] || String(meta.id),
      oportunidade: secao(parsed.body, "Oportunidade"),
      porque: secao(parsed.body, "Por que vale"),
      custo: secao(parsed.body, "Custo estimado"),
      morte: secao(parsed.body, "Crit[ée]rio de morte"),
      // Z-004: a oportunidade pode trazer a conta pronta numa secao propria, e ai o
      // planejador nao precisa de --orcamento na linha de comando.
      orcamento: secao(parsed.body, "Or[çc]amento"),
      // `papel_alvo` e a chave que `oportunidades.js` grava. Ate 2026-08-16 esta linha lia
      // `meta.papel`, que nenhuma oportunidade tem: as 60 declaracoes nunca rotearam e toda
      // tarefa do planejador nascia `agente-cientifico`. Medido em T-057 (OP-135).
      // `resolverPapel` traduz papel aposentado para o vivo que o absorveu, e sem ele
      // 56 oportunidades abertas criariam tarefa com `papel: montador-contexto` — papel que
      // nao existe mais desde 2026-08-25 (`research/ferramentas/papeis.js`).
      papel: meta.papel_alvo ? resolverPapel(meta.papel_alvo) : meta.papel ? resolverPapel(meta.papel) : null,
      // `pronto` | `ausente`, opcional. Ausencia nao e erro: significa "nao declarado", e a
      // triagem trata pesquisa nao declarada como classe 3.
      artefato: meta.artefato ? String(meta.artefato) : null,
      caminho: path.relative(PROJECT_ROOT, arquivo).split(path.sep).join("/"),
      // OP-412: a oportunidade e uma MEDICAO, e medicao so vale enquanto o medido nao se
      // mexeu. O veredito e calculado aqui, contra o disco, e nao lido de um campo — campo
      // guardado envelheceria junto com o conteudo que ele deveria vigiar.
      evidencia: aferir(meta),
    });
  }
  return saida;
}

// As cinco perguntas da secao 2 do papel, na parte que da para conferir por maquina. As que
// exigem juizo — duplicata semantica, cabe num ciclo — ficam para o agente que ocupa o papel;
// esta funcao so garante que ele nao consiga pular as verificaveis.
function triar(op, tarefas) {
  const recusas = [];
  // T-170 / `DEC-006`: esta linha NAO muda, e nao mudar e a decisao. `sem_desfecho` cai aqui
  // como qualquer estado fora de `aberta`/`aceita`, e e isso que mantem a OP fora do laco de
  // recriacao (`DEC-006` secao 2): o estado novo nao devolve a oportunidade a fila do
  // planejador, entao nao depende da guarda de duplicata, que foi medida cega em 29 de 29 casos
  // (`T-167` secao 6). Deixar `sem_desfecho` entrar aqui reabriria o laco e e o que o criterio
  // de morte 4 de T-170 proibe. Voltar a OP para a fila e ato explicito de quem a reabrir —
  // reescrever `estado: aberta` com motivo —, nao consequencia automatica de um rotulo.
  if (op.estado !== "aberta" && op.estado !== "aceita") recusas.push(`estado '${op.estado}' nao e candidato`);
  // Marcada para virar lab: nao cabe numa tarefa, entao o planejador a recusaria de qualquer
  // forma — mas em silencio, e ela ficaria parada. Nomear a recusa e o que a encaminha ao
  // curador, que e quem decide se ela vira frente propria.
  if (op.destino === "lab") recusas.push("destino 'lab': cabe ao curador, nao ao planejador");
  if (!op.oportunidade) recusas.push("sem secao 'Oportunidade' preenchida");
  // Vale para TODO tipo, e nao so para pesquisa. Enquanto a triagem exigia apenas de
  // `pesquisa`, uma oportunidade de defeito passava aqui e era recusada logo depois por
  // `criar`, que exige de todas: a candidata aparecia elegivel e nunca virava tarefa. O lado
  // certo da discordancia e o de `criar` — o papel do planejador lista "criar tarefa sem
  // criterio de morte" entre os nunca, sem ressalva por tipo.
  if (!op.morte) recusas.push("sem criterio de morte declarado (obrigatorio em todo tipo)");
  // OP-412: evidencia movida NAO quer dizer afirmacao falsa — quer dizer afirmacao NAO
  // CONFERIDA. Quem conferiu foi quem escreveu, e o arquivo que ele leu ja e outro. Virar
  // tarefa assim gasta um ciclo inteiro de execucao para descobrir no fim que a premissa
  // mudou, que e exatamente o que custou a rodada da `OP-404`: ela afirmava que a aresta
  // `em_conformidade -> bloqueada` nao existia, e `OP-354` a criara no dia anterior.
  //
  // A recusa e reversivel de proposito e por UM comando:
  // `oportunidades.js gravar-medicao --id OP-NNN`, depois de reler. A saida barata e reler;
  // a saida cara e executar contra premissa velha.
  //
  // Sem `medido_em` nao ha recusa. Nao sabemos que envelheceu, e recusar 74 documentos por
  // ausencia de campo novo seria o retroativo obrigatorio que ja mordeu este repositorio
  // duas vezes (`OP-019`, `OP-028`).
  if (op.evidencia && op.evidencia.desatualizada) {
    recusas.push(`${resumo(op.evidencia)} — releia e recertifique com 'oportunidades.js gravar-medicao --id ${op.id}'`);
  }
  const jaTem = tarefas.find((t) => new RegExp(`\\b${op.id}\\b`).test(String(t.titulo || "")));
  if (jaTem) recusas.push(`ja existe tarefa para ${op.id}: ${jaTem.id}`);
  return recusas;
}

function planejar(options = {}) {
  const root = options.root || RAIZ_TAREFAS;
  const teto = Number.isFinite(options.teto) ? options.teto : TETO_PADRAO;
  const ator = String(options.ator || "").trim();
  if (!ator) throw new Error("--ator obrigatorio: quem planeja nao executa, e o fluxo confere.");

  const tarefas = listTasks(root);
  const vivas = tarefas.filter((t) => ESTADOS_VIVOS.has(t.status));
  const migracaoViva = vivas.filter((t) => classeDe(t) === "migracao");
  const cota = Number.isFinite(options.cotaMigracao) ? options.cotaMigracao : COTA_MIGRACAO;
  // Migracao excedente nao ocupa vaga de planejamento. Ela continua na fila e continua sendo
  // executada — o que ela deixa de fazer e bloquear a criacao de trabalho de pesquisa.
  const excedenteMigracao = Math.max(0, migracaoViva.length - cota);
  const ocupadas = vivas.length - excedenteMigracao;
  const vagas = teto - ocupadas;
  const oportunidades = lerOportunidades();

  const candidatas = [];
  const recusadas = [];
  for (const op of oportunidades) {
    const recusas = triar(op, tarefas);
    if (recusas.length) { recusadas.push({ id: op.id, motivos: recusas }); continue; }
    candidatas.push(op);
  }
  // `require` tardio: `despertar.js` ja importa este modulo, e `retrospectiva.js` importa
  // aquele — carregar no topo fecharia o ciclo.
  const { regraDoVazio } = require("./retrospectiva.js");
  const { bloqueios } = require("./revisao-critica.js");
  const vazio = regraDoVazio();
  const bloqueados = new Set(bloqueios(PROJECT_ROOT).keys());

  for (const op of candidatas) op.classe_triagem = classeDeTriagem(op, bloqueados);
  candidatas.sort((a, b) => ordemEfetiva(a.classe_triagem, vazio.emVigor) - ordemEfetiva(b.classe_triagem, vazio.emVigor)
    || a.id.localeCompare(b.id));

  return { vagas, teto, vivas: vivas.length, cota_migracao: cota, migracao_viva: migracaoViva.length, excedente_migracao: excedenteMigracao, regra_do_vazio: vazio, candidatas, recusadas };
}

// Z-004 (migrado de OP-184). O braco 2 do criterio de morte de `T-067` — "falha se a faixa
// aritmetica alcancada nao superar m=4 em nenhum primo novo" — era decidivel por aritmetica
// sobre numeros ja publicados, ANTES de a tarefa rodar: a taxa medida do ponto mais caro ja
// executado dava o piso, e o ponto pedido custava ordens de grandeza a mais. A tarefa rodou
// para confirmar o que a conta ja dizia.
//
// O gatilho e a palavra que a propria norma usa — `faixa` — e nao uma heuristica sobre o
// formato do enunciado. Literal, entao o falso positivo e raro e o falso negativo e honesto:
// quem escreve faixa sem dizer a palavra escapa, e isso e melhor que um portao que recusa
// criterio legitimo no caminho critico do planejador.
//
// O orcamento nao precisa provar que cabe. Precisa EXISTIR e trazer numero: uma conta
// declarada pode ser conferida e refutada; uma faixa sem conta nao pode nem ser discutida.
function exigeOrcamento(morte) {
  return /faixa/i.test(String(morte || ""));
}

function conferirOrcamento(op, options = {}) {
  const morte = op.morte || options.morte;
  if (!exigeOrcamento(morte)) return null;
  const declarado = String(options.orcamento || op.orcamento || "").trim();
  if (!declarado || declarado === "true") {
    throw new Error([
      op.id + ": o criterio de morte nomeia FAIXA e nenhum orcamento foi declarado.",
      "Faixa sem orcamento e decidivel pela aritmetica antes de a tarefa rodar — foi o que",
      "aconteceu em T-067, e a tarefa queimou uma rodada confirmando a conta.",
      "Multiplique a contagem do ponto pela taxa ja publicada e declare o resultado em",
      "--orcamento, ou numa secao '## Orcamento' da oportunidade. Nao precisa provar que",
      "cabe: precisa poder ser conferido.",
    ].join(" "));
  }
  if (!/[0-9]/.test(declarado)) {
    throw new Error(op.id + ": o orcamento declarado nao tem numero nenhum. Um orcamento sem conta nao pode ser conferido nem refutado — diga a contagem do ponto, a taxa usada e o produto.");
  }
  return declarado;
}

// A criacao e um ato separado da triagem, e de proposito: `planejar` inspeciona sem mexer,
// `criar` mexe. Selecionar e agir sao coisas diferentes em todo este fluxo.
// OP-754 (T-206): objetivo gravado em tarefa.md a partir da oportunidade.
//
// Ate LIMITE_OBJETIVO caracteres (contados depois de juntar as linhas com espaco), o texto sai
// IDENTICO ao que `.slice(0, 400)` produzia — quem esta abaixo do limite nao muda nada.
// Acima dele, o corte para numa fronteira de palavra e acrescenta uma marca visivel que diz
// quanto ficou e onde esta o resto. A fronteira e o ultimo espaco em branco ate a posicao
// LIMITE_OBJETIVO (inclusive, para que um espaco exatamente ali corte em 400); sem nenhum
// espaco ate la, avanca ate o primeiro espaco depois do limite; sem espaco nenhum, nao corta
// — preferir texto inteiro a quebrar uma palavra, que e o que a tarefa proibe.
// A marca nao contem quebra de linha nem "##", para nao tocar o parse de `## Objetivo` em
// tarefas.js.
const LIMITE_OBJETIVO = 400;
function objetivoDaOportunidade(op, limite = LIMITE_OBJETIVO) {
  const texto = String(op.oportunidade || op.titulo).split(/\r?\n/).join(" ");
  if (texto.length <= limite) return texto;
  let fim = -1;
  for (let i = limite; i > 0; i -= 1) if (/\s/.test(texto[i])) { fim = i; break; }
  if (fim === -1) {
    const depois = texto.slice(limite).search(/\s/);
    if (depois === -1) return texto;
    fim = limite + depois;
  }
  const mantido = texto.slice(0, fim).trimEnd();
  const onde = op.caminho ? "; texto integral em " + op.caminho + ", secao Oportunidade" : "";
  return mantido + " [… cortado pelo planejador: " + mantido.length + " de " + texto.length + " caracteres" + onde + "]";
}

async function criar(op, options) {
  const root = options.root || RAIZ_TAREFAS;
  // Z-060: `planejar()` exigia `--ator` e o descartava — nenhum registro nomeava quem triou, e a
  // mensagem de erro prometia "o fluxo confere" contra um dado que nao existia em lugar nenhum.
  // O ator agora atravessa ate o disco. Exigir aqui e barato: `main` so chega neste ponto depois
  // de `planejar()`, que ja recusa ator vazio, entao a guarda nao fecha nenhum caminho legitimo.
  const ator = String(options.ator || "").trim();
  if (!ator) throw new Error(`${op.id}: --ator obrigatorio em criar(): sem ele a triagem nao deixa rastro de quem a fez.`);
  const morte = op.morte || options.morte;
  if (!String(morte || "").trim()) {
    throw new Error(`${op.id}: criterio de morte obrigatorio. Sem a medicao que faz a tarefa falhar, ela nunca termina.`);
  }
  const orcamento = conferirOrcamento(op, options);
  const instrucoes = [
    `Oportunidade de origem: ${op.caminho} (${op.id}).`,
    op.porque ? `Por que vale: ${op.porque.split(/\r?\n/)[0]}` : null,
    op.custo ? `Custo estimado pela oportunidade: ${op.custo.split(/\r?\n/)[0]}` : null,
    "NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador.",
    `CRITERIO DE MORTE: ${String(morte).split(/\r?\n/).join(" ")}`,
    orcamento ? "ORCAMENTO DECLARADO (o criterio nomeia faixa): " + orcamento.split(/[\r\n]+/).join(" ") : null,
    "Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.",
  ].filter(Boolean).join(" ");

  const r = await createTask(root, {
    title: tituloDeTarefa(op.titulo),
    // O papel era fixo em agente-cientifico, e isso produzia tarefa mal-endereçada: uma
    // oportunidade cujo conserto e "o diretor formula o objeto de 16 labs" nao e trabalho de
    // executor, e quem a pegasse bloquearia por falta de autoridade — mais uma rodada
    // queimada pelo mesmo motivo de OP-017. A oportunidade pode declarar `papel:`.
    role: options.papel || op.papel || "agente-cientifico",
    // OP-754 (T-206): o corte era `.slice(0, 400)` cego — parava no meio da palavra e sem
    // marca, e o executor nao sabia que havia mais texto (T-179 terminava em "a pa").
    objective: objetivoDaOportunidade(op),
    instructions: instrucoes,
    // O criterio ja vai no texto das instrucoes; aqui vai tambem como CAMPO, porque e assim
    // que a guarda de createTask e a retrospectiva o leem sem parsear prosa.
    morte: String(morte).split(/\r?\n/).join(" "),
    classe: classeDaOportunidade(op),
    prioridade: options.prioridade !== undefined ? options.prioridade : PRIORIDADE_TAREFA[op.tipo],
  });
  // Marcar a origem e o que fecha o laco. Sem isto a OP continua `aberta`, volta a ser
  // candidata na rodada seguinte, e o planejador recria a mesma tarefa indefinidamente — a
  // guarda de duplicata por titulo so atenua, e depende de o titulo casar.
  marcarEmTarefa(op, r.state?.id || r.id, ator);
  return { tarefa: r.state?.id || r.id, oportunidade: op.id };
}

// T-309: o corpo (marca no corpo, estado, historico) mora em `marcar-em-tarefa.js`,
// compartilhado com `tarefas.js create --oportunidade`; os comentarios Z-033/Z-038/Z-060 foram
// com ele. Aqui ficam so a resolucao do arquivo pela raiz do projeto e a origem do ato.
function marcarEmTarefa(op, tarefaId, ator) {
  require("./marcar-em-tarefa").marcarEmTarefa(path.join(PROJECT_ROOT, op.caminho), tarefaId, { ator, origem: "planejar.js" });
}

async function main(argv) {
  const flags = {};
  for (let i = 0; i < argv.length; i += 1) {
    if (!argv[i].startsWith("--")) continue;
    flags[argv[i].slice(2)] = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[(i += 1)] : "true";
  }
  const plano = planejar({ root: flags.root, ator: flags.ator, teto: flags.teto ? Number(flags.teto) : undefined });

  if (flags.criar !== "true") {
    process.stdout.write(`${JSON.stringify({ data: dataLocal(), ...plano, candidatas: plano.candidatas.map((c) => ({ id: c.id, tipo: c.tipo, titulo: c.titulo })) }, null, 2)}\n`);
    return 0;
  }
  if (plano.vagas <= 0) {
    console.log(`fila cheia: ${plano.vivas}/${plano.teto} tarefas vivas. Nada criado — teto existe para isso.`);
    return 0;
  }
  const criadas = [];
  for (const op of plano.candidatas.slice(0, plano.vagas)) {
    try { criadas.push(await criar(op, { root: flags.root, orcamento: flags.orcamento, ator: flags.ator })); }
    catch (e) { console.log(`[recusada] ${e.message}`); }
  }
  console.log(criadas.length ? criadas.map((c) => `${c.tarefa} <- ${c.oportunidade}`).join("\n") : "nenhuma candidata elegivel");
  console.log(`${plano.vivas} vivas antes, ${plano.vagas} vaga(s), ${plano.recusadas.length} oportunidade(s) recusada(s) na triagem`);
  return 0;
}

if (require.main === module) {
  main(process.argv.slice(2))
    .then((c) => { process.exitCode = c; })
    .catch((e) => { console.error(`[PLANEJAR] ${e.message}`); process.exitCode = 1; });
}

module.exports = { LIMITE_OBJETIVO, objetivoDaOportunidade, conferirOrcamento, exigeOrcamento, CLASSE, PRIORIDADE_TAREFA, PRIORIDADE_TIPO, TETO_PADRAO, classeDaOportunidade, classeDeTriagem, criar, lerOportunidades, ordemEfetiva, planejar, triar };

## research/ferramentas/propor.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.propor
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-12
// atualizado_em: 2026-09-07
"use strict";

// O canal pelo qual o executor propoe TAREFA e OPORTUNIDADE sem ganhar escrita na fila.
//
// O agente cientifico so escreve na propria `outbox/` — e essa restricao nao foi afrouxada
// para dar-lhe estes dois poderes. Ele escreve a PROPOSTA na outbox; quem cria de fato e o
// revisor, ao confirmar. Assim o item "os agentes podem criar tarefas" fica verdadeiro sem
// que ninguem que executa consiga encher a propria fila.
//
// A assimetria e de proposito: propor e barato e deve ser, porque a melhor hora de notar o
// proximo experimento e no meio do atual. Admitir e caro, e por isso e de outro ator.

const fs = require("node:fs");
const path = require("node:path");
const { createTask, tituloDeTarefa } = require("./tarefas");
const { dataLocal, parseMarkdownFile } = require("./metadata");
const { acquireLease, releaseLease } = require("./lease");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");

// OP-261: o root implicito pertence ao projeto, nao ao cwd de quem chamou o CLI. `--root`
// continua injetavel para testes e worktrees; relativo tambem e resolvido contra o projeto.
function raizDeTarefas(options = {}) {
  return options.root
    ? path.resolve(PROJECT_ROOT, String(options.root))
    : path.join(PROJECT_ROOT, "research", "tarefas");
}
const ARQUIVO = "propostas.md";

function caminho(taskDir) { return path.join(path.resolve(taskDir), "outbox", ARQUIVO); }

function ler(taskDir) {
  const arquivo = caminho(taskDir);
  if (!fs.existsSync(arquivo)) return [];
  // Comentario HTML sai ANTES do parse. O template ensina por exemplo, e o exemplo tem a
  // forma exata de uma proposta — sem isto, `iniciar` seguido de `confirmar` criava uma
  // tarefa fantasma chamada "titulo curto", vinda do proprio template.
  const { body } = parseMarkdownFile(arquivo);
  const util = body.replace(/<!--[\s\S]*?-->/g, "");
  const propostas = [];
  // Uma proposta por bloco `### <tipo>: <titulo>`, com campos `- chave: valor`.
  for (const bloco of util.split(/^### /m).slice(1)) {
    const [cabecalho, ...resto] = bloco.split(/\r?\n/);
    const m = cabecalho.match(/^(tarefa|oportunidade|lab)\s*:\s*(.+)$/i);
    if (!m) continue;
    const campos = {};
    let campoAberto = null;
    for (const linha of resto) {
      const c = linha.match(/^-\s*([a-z_]+)\s*:\s*(.+)$/i);
      if (c) {
        campoAberto = c[1].toLowerCase();
        campos[campoAberto] = c[2].trim();
        continue;
      }
      const continuacao = linha.trim();
      if (!continuacao) { campoAberto = null; continue; }
      // OP-138: texto quebrado fisicamente continua o campo anterior. Uma nova lista ou
      // cabecalho NAO e continuacao: absorve-la inventaria conteudo e poderia engolir um
      // campo malformado em vez de deixa-lo visivel para a revisao.
      if (campoAberto && !/^[-#]/.test(continuacao)) {
        campos[campoAberto] = `${campos[campoAberto]} ${continuacao}`;
      } else {
        campoAberto = null;
      }
    }
    // O cabecalho do bloco (`### oportunidade:`) e quem decide o CANAL de encaminhamento —
    // e por isso vence por ultimo no spread. Um campo `- tipo:` dentro de uma oportunidade
    // (ex. `- tipo: defeito`) e a CLASSE da oportunidade, nao o canal; guarda-lo sob outra
    // chave evita que `- tipo: tarefa` dentro de um bloco `### oportunidade:` seja lido como
    // proposta de tarefa e abra a fila ao executor (OP-067).
    const canal = m[1].toLowerCase();
    propostas.push({
      titulo: m[2].trim(),
      ...campos,
      ...(campos.tipo !== undefined ? { tipo_oportunidade: campos.tipo } : {}),
      tipo: canal,
    });
  }
  return propostas;
}

const PREAMBULO_CANONICO = [
  "> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser",
  "> confirmado — propor e barato de proposito; admitir e de outro ator.",
].join("\n");

// OP-548: o preambulo acima e o UNICO que este arquivo grava. Um preambulo escrito a mao —
// "a classe pretendida vai dentro do `porque`" — contradiz o template (que sempre teve
// `- classe:` como campo proprio) e se replicou por copia de `propostas.md` vizinho em sete
// tarefas seguidas (T-128 a T-139), sem que nenhuma ferramenta o tivesse escrito. `iniciar`
// so escrevia o arquivo quando ele NAO existia, entao nunca corrigia o que fora copiado a
// mao. Regex frouxo de proposito: casa a frase errada em qualquer bloco `>` no topo do
// arquivo, sem exigir a pontuacao exata que pode variar entre copias.
const PREAMBULO_ERRADO = /^>.*vai dentro do.*porque.*$/m;

function corrigirPreambulo(conteudo) {
  // O preambulo e o paragrafo de blockquote (linhas consecutivas que comecam com `>`) logo
  // apos o titulo. Substituir so esse bloco, via regex ancorada no marcador, preserva as
  // linhas em branco ao redor e qualquer bloco de proposta ja escrito pelo executor abaixo.
  const padrao = /(# Propostas desta tarefa\r?\n\r?\n)((?:>[^\n]*\r?\n)+)/;
  const casado = conteudo.match(padrao);
  if (!casado || !PREAMBULO_ERRADO.test(casado[2])) return null;
  return conteudo.slice(0, casado.index) + casado[1] + `${PREAMBULO_CANONICO}\n` + conteudo.slice(casado.index + casado[0].length);
}

function iniciar(taskDir, meta = {}) {
  const arquivo = caminho(taskDir);
  fs.mkdirSync(path.dirname(arquivo), { recursive: true });
  if (fs.existsSync(arquivo)) {
    const conteudo = fs.readFileSync(arquivo, "utf8");
    const corrigido = corrigirPreambulo(conteudo);
    if (corrigido !== null) {
      fs.writeFileSync(arquivo, corrigido, "utf8");
      return { arquivo, criado: false, preambuloCorrigido: true };
    }
    return { arquivo, criado: false };
  }
  const corpo = [
    "---",
    `id: PROP-${path.basename(path.resolve(taskDir))}`,
    "tipo_documento: investigacao.proposta_trabalho",
    "estado_documental: em_revisao",
    "autoria: Guilherme Farias Lima",
    `criado_em: ${meta.data || dataLocal()}`,
    `atualizado_em: ${meta.data || dataLocal()}`,
    "---",
    "",
    "# Propostas desta tarefa",
    "",
    PREAMBULO_CANONICO,
    "",
    "<!-- Um bloco por proposta:",
    "",
    "### tarefa: titulo curto",
    "- objetivo: uma frase falseavel",
    "- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)",
    "- classe: pesquisa | migracao | plataforma      (OBRIGATORIO durante congelamento)",
    "- papel: agente-cientifico | diretor | outro papel documentado (opcional)",
    "- lab: LAB-XXX                                   (opcional)",
    "- porque: o que no resultado atual pediu isto",
    "",
    "### oportunidade: titulo curto",
    "- tipo: pesquisa | defeito | registro",
    "- classe: divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto | passivo-cientifico | nao-classificada (OBRIGATORIO para defeito)",
    "- porque: o ganho concreto, e o que se perde ao nao fazer",
    "-->",
    "",
  ].join("\n");
  fs.writeFileSync(arquivo, corpo, "utf8");
  return { arquivo, criado: true };
}

// OP-378 congelou pesquisa nova, mas a primeira implementacao so filtrava o despacho:
// `confirmar` ainda criava a tarefa e fazia o estoque crescer para depois deixa-la parada.
// A porta precisa existir no ponto de admissao. Proposta antiga sem `classe` conserva o
// default historico `pesquisa`; durante o congelamento, portanto, ela tambem nao entra.
function congelamentoPesquisaAtivo(tarefasRoot) {
  const base = path.join(path.dirname(path.resolve(tarefasRoot)), "oportunidades");
  if (!fs.existsSync(base)) return false;
  const arquivo = fs.readdirSync(base).find((nome) => /^OP-378-.*\.md$/.test(nome) && !nome.endsWith(".log.md"));
  if (!arquivo) return false;
  return /^estado: aberta$/m.test(fs.readFileSync(path.join(base, arquivo), "utf8"));
}

function estadoDaOportunidade(tarefasRoot, id) {
  const base = path.join(path.dirname(path.resolve(tarefasRoot)), "oportunidades");
  if (!fs.existsSync(base)) return null;
  const arquivo = fs.readdirSync(base).find((nome) => nome.startsWith(`${id}-`) && nome.endsWith(".md") && !nome.endsWith(".log.md"));
  if (!arquivo) return null;
  return (fs.readFileSync(path.join(base, arquivo), "utf8").match(/^estado: (.+)$/m) || [])[1] || null;
}

// OP-470: recusa por gate e veredito condicional, nao julgamento de merito. Quando a OP
// causadora deixa de estar aberta, a decisao antiga precisa voltar a uma fila humana. A
// varredura e deliberadamente somente-leitura: ela nao cria pesquisa, tarefa nem oportunidade.
function recusasCondicionaisSuperadas(tarefasRoot) {
  const raiz = path.resolve(tarefasRoot);
  if (!fs.existsSync(raiz)) return [];
  const achadas = [];
  for (const nome of fs.readdirSync(raiz)) {
    if (!/^T-\d{3}$/.test(nome)) continue;
    const arquivo = path.join(raiz, nome, "outbox", ARQUIVO);
    if (!fs.existsSync(arquivo)) continue;
    const texto = fs.readFileSync(arquivo, "utf8");
    const reavaliadas = new Set(
      [...texto.matchAll(/^- \*\*reavaliada\*\* (\d+) .*?\[(OP-\d{3})\]/gm)]
        .map((m) => `${m[1]}:${m[2]}`),
    );
    for (const m of texto.matchAll(/^- \*\*recusada\*\* (\d+) \(([^\r\n]+)\): ([^\r\n]*?\bpor (OP-\d{3})\b[^\r\n]*)$/gm)) {
      const [, n, titulo, motivo, gate] = m;
      if (reavaliadas.has(`${n}:${gate}`)) continue;
      const estado = estadoDaOportunidade(raiz, gate);
      // Gate ausente e estado desconhecido, nao gate superado. So um estado terminal
      // declarado autoriza recolocar a decisao na fila.
      // T-170: `sem_desfecho` entra na lista dos que NAO liberam. O gate era uma oportunidade,
      // e uma OP `sem_desfecho` e uma OP que nada resolveu — o gate nao foi superado, so a
      // tarefa dele acabou. Herdar por omissao aqui recolocaria propostas na fila com o
      // obstaculo intacto, que e a forma que este estado existe para nao ter.
      if (!estado || estado === "aberta" || estado === "aceita" || estado === "em_tarefa" || estado === "sem_desfecho") continue;
      achadas.push({ tarefa: nome, n, titulo, motivo, gate, estado_gate: estado, arquivo });
    }
  }
  return achadas.sort((a, b) => a.tarefa.localeCompare(b.tarefa) || Number(a.n) - Number(b.n));
}

function registrarReavaliacao(taskDir, options = {}) {
  const ator = String(options.ator || "").trim();
  const motivo = String(options.motivo || "").trim();
  const decisao = String(options.decisao || "").trim();
  const n = String(options.n || "").trim();
  if (!ator || motivo.length < 10 || !["reencaminhada", "mantida", "descartada"].includes(decisao) || !/^\d+$/.test(n)) {
    throw new Error("reavaliacao exige --ator, --n, --decisao reencaminhada|mantida|descartada e --motivo substantivo");
  }
  const raiz = path.dirname(path.resolve(taskDir));
  const pendente = recusasCondicionaisSuperadas(raiz).find((item) => item.tarefa === path.basename(path.resolve(taskDir)) && item.n === n);
  if (!pendente) throw new Error(`proposta ${n} nao possui recusa condicional superada pendente`);
  const linha = `- **reavaliada** ${n} (${pendente.titulo}) [${pendente.gate}]: ${decisao} por ${ator}; ${motivo}`;
  fs.appendFileSync(pendente.arquivo, `\n## Reavaliação condicional em ${dataLocal()}\n\n${linha}\n`, "utf8");
  return { ...pendente, decisao, ator };
}

// Confirmacao. Roda no papel de revisor, e a checagem que importa esta aqui: o executor da
// tarefa NAO pode confirmar as proprias propostas — seria dar-lhe a fila pela porta lateral,
// que e exatamente o que este canal existe para evitar.
// OP-369: quando `porque` cita `<arquivo>:<linhas>` entre crases, a citacao pode nascer
// divergindo do que o arquivo de fato faz e nada no caminho ate a montagem le o arquivo para
// conferir. `confirmar` nao julga se a afirmacao bate (isso continua sendo trabalho de quem
// confirma) — so traz o trecho citado para junto do enunciado, para os dois ficarem lado a
// lado. Medido em `T-104`: o `porque` citava `m2_ec_logdetrend.cpp:228-248` para `mu_linear`
// ser "calculado sobre todas as amostras", e a linha 229 e `mu = S2/total_p`, que nao le
// `samples` nenhuma.
const RAIZES_BUSCA_CITACAO = ["research/ferramentas", "research/labs", "research/tarefas", "fontes-legadas"];

function citacoesDeArquivo(texto) {
  const regex = /`([^`\s]+\.[a-zA-Z0-9]+):(\d+)(?:-(\d+))?`/g;
  const achados = [];
  let m;
  while ((m = regex.exec(String(texto || "")))) {
    achados.push({ caminho: m[1], inicio: Number(m[2]), fim: m[3] ? Number(m[3]) : Number(m[2]) });
  }
  return achados;
}

// So resolve fonte CANONICA e viva: nunca copia congelada em `bundle/arquivos/`, que pode
// estar defasada da fonte que a citacao de fato quer dizer. Ambiguidade (0 ou >1 candidato)
// devolve `null` em vez de adivinhar — enriquecer errado seria pior que nao enriquecer.
function localizarArquivo(projectRoot, caminhoCitado) {
  const direto = path.join(projectRoot, caminhoCitado);
  if (fs.existsSync(direto) && fs.statSync(direto).isFile()) return direto;
  const base = path.basename(caminhoCitado);
  const candidatos = [];
  for (const raizRelativa of RAIZES_BUSCA_CITACAO) {
    const raiz = path.join(projectRoot, raizRelativa);
    if (!fs.existsSync(raiz)) continue;
    const pilha = [raiz];
    while (pilha.length) {
      const dir = pilha.pop();
      let entradas;
      try { entradas = fs.readdirSync(dir, { withFileTypes: true }); } catch { continue; }
      for (const e of entradas) {
        if (e.name === "bundle" || e.name === "node_modules" || e.name === ".git") continue;
        const p = path.join(dir, e.name);
        if (e.isDirectory()) pilha.push(p);
        else if (e.name === base) candidatos.push(p);
      }
    }
  }
  const unicos = [...new Set(candidatos)];
  return unicos.length === 1 ? unicos[0] : null;
}

function trechoCitado(projectRoot, citacao) {
  const arquivo = localizarArquivo(projectRoot, citacao.caminho);
  if (!arquivo) return null;
  const linhas = fs.readFileSync(arquivo, "utf8").split("\n");
  const inicio = Math.max(1, citacao.inicio);
  const fim = Math.min(linhas.length, citacao.fim);
  if (inicio > linhas.length || inicio > fim) return null;
  return {
    caminho: path.relative(projectRoot, arquivo).split(path.sep).join("/"),
    linhas: `${inicio}-${fim}`,
    trecho: linhas.slice(inicio - 1, fim).join("\n"),
  };
}

// Anexa, sem julgar, o trecho de toda citacao `<arquivo>:<linhas>` encontrada em `porque` —
// uma por bloco de código, para quem confirma comparar visualmente contra a afirmacao do
// enunciado. Citacao cujo arquivo nao foi encontrado (0 ou >1 candidato) sai calada: e
// enriquecimento best-effort, nunca bloqueia a confirmacao.
function trechosCitadosEm(projectRoot, porque) {
  const citacoes = citacoesDeArquivo(porque);
  const blocos = [];
  for (const c of citacoes) {
    const achado = trechoCitado(projectRoot, c);
    if (!achado) continue;
    blocos.push(`Trecho citado (\`${achado.caminho}:${achado.linhas}\`, trazido por 'propor.js confirmar' sem julgar se sustenta a afirmacao):\n\`\`\`\n${achado.trecho}\n\`\`\``);
  }
  return blocos;
}

async function confirmarUmaVez(taskDir, options = {}) {
  const ator = String(options.ator || "").trim();
  if (!ator) throw new Error("--ator obrigatorio: confirmar proposta e ato de revisor, e o fluxo confere quem foi.");
  const tarefaMd = path.join(path.resolve(taskDir), "tarefa.md");
  const meta = fs.existsSync(tarefaMd) ? (parseMarkdownFile(tarefaMd).metadata || {}) : {};
  const executor = options.executor;
  if (executor && executor === ator) {
    throw new Error(`${ator} executou esta tarefa e nao pode confirmar as proprias propostas.`);
  }
  const propostasMd = caminho(taskDir);
  const propostas = ler(taskDir);
  const metadata = fs.existsSync(propostasMd) ? (parseMarkdownFile(propostasMd).metadata || {}) : {};
  // O carimbo historico vive no cabecalho e so sabe dizer que as PRIMEIRAS N propostas ja
  // foram decididas. Ele continua sendo lido para compatibilidade; toda decisao nova ganha
  // marca no proprio bloco. Assim acrescentar N+1 nao reabre as antigas nem fica barrado
  // pelo `decidido_por` global (OP-432).
  const legado = Math.max(0, Math.min(propostas.length, Number(metadata.decididas) || 0));
  const atoresDaDecisao = propostas.map((p, i) => p.decidido_por || (i < legado ? metadata.decidido_por : null));
  const pendentes = atoresDaDecisao.map((atorDecisao, i) => atorDecisao ? null : i).filter((i) => i !== null);
  if (!pendentes.length) {
    throw new Error(`propostas ja decididas${metadata.decidido_por ? ` por ${metadata.decidido_por}` : ""}; confirmar novamente nao cria tarefas`);
  }
  // Z-024: ate 2026-08-31 a ausencia de `--aceitar` significava ACEITAR TODAS, o inverso do
  // que `revisor-critico.md` seccao 12 declara ("Recusar e o caso comum"). Medido em
  // 2026-08-31: `agente-3` confirmou T-128 sem a flag pretendendo nao selecionar a proposta
  // 3, e T-132 nasceu assim mesmo. Silencio nao pode ser decisao — a flag passa a ser
  // exigida quando ha proposta de tarefa pendente, e `nenhuma` recusa todas explicitamente.
  const aceitarBruto = String(options.aceitar ?? "").trim();
  const aceitas = new Set(aceitarBruto.split(",").map((s) => s.trim()).filter(Boolean));
  const temPropostaSelecionavelPendente = pendentes.some((i) => ["tarefa", "oportunidade"].includes(propostas[i].tipo));
  if (temPropostaSelecionavelPendente) {
    // O parser de CLI grava "true" quando a flag vem sem valor. Aceitar isso silenciosamente
    // recusaria tudo por acidente, que e o mesmo defeito com o sinal trocado.
    if (!aceitarBruto || aceitarBruto === "true") {
      throw new Error("--aceitar obrigatorio quando ha proposta de tarefa ou oportunidade pendente: informe as escolhidas (ex.: --aceitar 1,3) ou '--aceitar nenhuma' para recusar todas. Omitir a flag nao aceita mais tudo (Z-024, OP-558).");
    }
    if (aceitas.has("nenhuma") && aceitas.size > 1) {
      throw new Error("'--aceitar nenhuma' recusa todas e nao se combina com numeros; escolha uma das duas formas.");
    }
  }
  const recusaTodas = aceitas.size === 1 && aceitas.has("nenhuma");
  const resultado = { criadas: [], encaminhadas: [], recusadas: [], avisos: [] };

  for (const [i, p] of propostas.entries()) {
    if (atoresDaDecisao[i]) continue;
    const marca = String(i + 1);
    // OP-558: o revisor confirma OU recusa cada proposta, inclusive oportunidade. OP-215
    // continua valendo para a selecionada: ela usa o alocador canonico em outro comando e
    // sai como `encaminhada`, nunca como tarefa criada nem como recusa.
    if (p.tipo === "oportunidade") {
      if (aceitas.size && !aceitas.has(marca)) {
        resultado.recusadas.push({ n: marca, titulo: p.titulo, motivo: recusaTodas ? "recusada por '--aceitar nenhuma'" : "nao selecionada pelo revisor" });
        continue;
      }
      if (p.tipo_oportunidade === "defeito" && !p.classe) {
        resultado.recusadas.push({
          n: marca,
          titulo: p.titulo,
          motivo: "proposta de defeito sem '- classe:'; acrescente ao bloco uma linha como '- classe: nao-classificada' e confirme novamente",
        });
        continue;
      }
      const flags = ` --tipo ${p.tipo_oportunidade || "registro"}${p.classe ? ` --classe ${p.classe}` : ""}`;
      resultado.encaminhadas.push({ n: marca, titulo: p.titulo, motivo: `encaminhar por 'node research/ferramentas/oportunidades.js criar${flags}'` });
      continue;
    }
    if (aceitas.size && !aceitas.has(marca)) { resultado.recusadas.push({ n: marca, titulo: p.titulo, motivo: recusaTodas ? "recusada por '--aceitar nenhuma'" : "nao selecionada pelo revisor" }); continue; }
    if (p.tipo === "tarefa") {
      if (!p.morte) { resultado.recusadas.push({ n: marca, titulo: p.titulo, motivo: "sem criterio de morte" }); continue; }
      const classe = String(p.classe || "pesquisa").trim();
      const tarefasRoot = raizDeTarefas(options);
      if (congelamentoPesquisaAtivo(tarefasRoot) && classe === "pesquisa") {
        resultado.recusadas.push({ n: marca, titulo: p.titulo, motivo: "pesquisa nova congelada por OP-378; proposta nao admitida na fila" });
        continue;
      }
      // OP-443: propostas anteriores ao campo obrigatorio nao declaravam `classe`. O
      // default historico continua fechando de forma conservadora em `pesquisa`, mas nao
      // pode mais ser silencioso: classe alimenta congelamento, despacho e retrospectiva.
      if (!p.classe) {
        resultado.avisos.push({
          n: marca,
          titulo: p.titulo,
          motivo: "sem '- classe:'; sera gravada a classe default 'pesquisa'",
        });
      }
      const r = await createTask(tarefasRoot, {
        title: tituloDeTarefa(p.titulo),
        // OP-212: classe e papel descrevem o objeto, nao a ordem da fila. O revisor que
        // confirma pode preservar a declaracao do executor; ausencia mantem o canal
        // historico de agente-cientifico. Prioridade continua deliberadamente fixa abaixo.
        role: p.papel || "agente-cientifico",
        objective: p.objetivo || p.titulo,
        instructions: [
          `Proposta pelo executor de ${meta.tarefa_id || path.basename(path.resolve(taskDir))}, confirmada por ${ator}.`,
          p.porque ? `Motivo declarado: ${p.porque}` : null,
          ...(p.porque ? trechosCitadosEm(PROJECT_ROOT, p.porque) : []),
          `CRITERIO DE MORTE: ${p.morte}`,
          "NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).",
        ].filter(Boolean).join(" "),
        lab: p.lab || meta.lab || null,
        // O criterio ja era exigido acima e ja ia no texto; agora vai tambem como campo, que
        // e o que a guarda de createTask e a retrospectiva leem sem parsear prosa.
        morte: p.morte,
        classe,
        // Proposta do executor nasce na prioridade de pesquisa. Quem propoe no meio da
        // execucao nao tem visao da fila inteira para arbitrar urgencia — isso e de quem
        // planeja ou dirige, e os dois podem reordenar depois.
        prioridade: 3,
      });
      resultado.criadas.push({ tipo: "tarefa", id: r.state.id, titulo: p.titulo });
    } else {
      // Oportunidade e lab nao sao criados aqui: `oportunidades.js` aloca ID sob lock, e lab
      // e ato do curador. A confirmacao registra o encaminhamento e para — duplicar a
      // criacao em dois lugares foi o dual-write que a arquitetura proibe.
      resultado.encaminhadas.push({ n: marca, titulo: p.titulo, motivo: "encaminhar por 'node research/ferramentas/labs.js criar'" });
    }
  }
  for (const i of pendentes) atoresDaDecisao[i] = ator;
  registrarDecisao(taskDir, ator, propostas, atoresDaDecisao, resultado);
  return resultado;
}

// A marca de decisao so e idempotencia se leitura, criacao das filhas e escrita da marca
// forem uma secao critica unica. Sem lease, dois revisores podem ler "nao decidida" juntos e
// criar o mesmo lote antes de qualquer um publicar `decidido_por` (OP-348).
async function confirmar(taskDir, options = {}) {
  const leaseDir = path.join(path.resolve(taskDir), "lease", "confirmacao-propostas");
  const lease = await acquireLease(leaseDir, { owner: options.ator, waitMs: options.waitMs ?? 5_000 });
  try { return await confirmarUmaVez(taskDir, options); }
  finally { releaseLease(leaseDir, lease.token); }
}

// A decisao fica NO arquivo, e nao so no console. E o que permite a porta abaixo saber se o
// revisor de fato olhou: sem carimbo, uma proposta esquecida na outbox e indistinguivel de
// uma proposta recusada.
function registrarDecisao(taskDir, ator, propostas, atoresDaDecisao, resultado) {
  const arquivo = caminho(taskDir);
  if (!fs.existsSync(arquivo)) return;
  let texto = fs.readFileSync(arquivo, "utf8");
  const marca = `decidido_por: ${ator}`;
  const total = atoresDaDecisao.filter(Boolean).length;
  texto = /^decidido_por: /m.test(texto)
    ? texto.replace(/^decidido_por: .*$/m, marca).replace(/^decididas: .*$/m, `decididas: ${total}`)
    : texto.replace(/^atualizado_em: (.*)$/m, `atualizado_em: $1\n${marca}\ndecididas: ${total}`);
  let indice = 0;
  // O template contem cabecalhos de exemplo dentro de comentario HTML. A mesma exclusao
  // usada por `ler` precisa valer aqui, senao os dois primeiros carimbos caem no exemplo.
  texto = texto.split(/(<!--[\s\S]*?-->)/g).map((trecho) => {
    if (trecho.startsWith("<!--")) return trecho;
    return trecho.replace(/^(###\s+(?:tarefa|oportunidade|lab)\s*:[^\r\n]*\r?\n)/gim, (cabecalho) => {
      const proposta = propostas[indice];
      const atorDaProposta = atoresDaDecisao[indice++];
      if (!proposta || !atorDaProposta || proposta.decidido_por) return cabecalho;
      return `${cabecalho}- decidido_por: ${atorDaProposta}\n`;
    });
  }).join("");
  const linhas = [
    "", `## Decisão de ${ator} em ${dataLocal()}`, "",
    ...resultado.criadas.map((c) => `- **criada** \`${c.id}\` — ${c.titulo}`),
    ...resultado.encaminhadas.map((c) => `- **encaminhada** ${c.n} (${c.titulo}): ${c.motivo}`),
    ...resultado.recusadas.map((c) => `- **recusada** ${c.n} (${c.titulo}): ${c.motivo}`),
    ...resultado.avisos.map((c) => `- **aviso** ${c.n} (${c.titulo}): ${c.motivo}`),
    "",
  ];
  fs.writeFileSync(arquivo, `${texto.replace(/\s*$/, "")}\n${linhas.join("\n")}`, "utf8");
}

// A porta. Proposta esquecida na outbox some sem ninguem notar, e o canal inteiro vaza —
// por isso a tarefa nao passa de `resultado_entregue` enquanto houver proposta sem decisao.
function propostasPendentes(taskDir) {
  const arquivo = caminho(taskDir);
  if (!fs.existsSync(arquivo)) return null;
  const { metadata } = parseMarkdownFile(arquivo);
  const propostas = ler(taskDir);
  const total = propostas.length;
  if (!total) return null;
  const legado = Math.max(0, Math.min(total, Number(metadata?.decididas) || 0));
  const decididas = propostas.filter((p, i) => p.decidido_por || (i < legado && metadata?.decidido_por)).length;
  if (decididas !== total) {
    return { total, decididas, arquivo: path.relative(PROJECT_ROOT, arquivo).split(path.sep).join("/") };
  }
  return null;
}

async function main(argv) {
  const [comando, ...resto] = argv;
  const o = {};
  for (let i = 0; i < resto.length; i += 1) {
    if (!resto[i].startsWith("--")) continue;
    o[resto[i].slice(2)] = resto[i + 1] && !resto[i + 1].startsWith("--") ? resto[(i += 1)] : "true";
  }
  if (comando === "iniciar") { const r = iniciar(o["task-dir"], o); console.log(r.criado ? `criado: ${r.arquivo}` : `ja existe: ${r.arquivo}`); return 0; }
  if (comando === "listar") { for (const [i, p] of ler(o["task-dir"]).entries()) console.log(`${i + 1}. [${p.tipo}] ${p.titulo}${p.morte ? "" : "  (SEM criterio de morte)"}`); return 0; }
  if (comando === "confirmar") {
    const r = await confirmar(o["task-dir"], o);
    r.criadas.forEach((c) => console.log(`criada ${c.id}: ${c.titulo}`));
    r.encaminhadas.forEach((c) => console.log(`encaminhada ${c.n} (${c.titulo}): ${c.motivo}`));
    r.recusadas.forEach((c) => console.log(`recusada ${c.n} (${c.titulo}): ${c.motivo}`));
    r.avisos.forEach((c) => console.log(`aviso ${c.n} (${c.titulo}): ${c.motivo}`));
    return 0;
  }
  if (comando === "reavaliar") {
    const r = registrarReavaliacao(o["task-dir"], o);
    console.log(`reavaliada ${r.tarefa}/${r.n} [${r.gate}]: ${r.decisao}`);
    return 0;
  }
  console.log("uso: propor.js <iniciar|listar|confirmar|reavaliar> --task-dir research/tarefas/T-NNN [--ator A] [--aceitar 1,3|nenhuma] [--n N --decisao reencaminhada|mantida|descartada --motivo TEXTO]");
  return 1;
}

if (require.main === module) {
  main(process.argv.slice(2)).then((c) => { process.exitCode = c; })
    .catch((e) => { console.error(`[PROPOR] ${e.message}`); process.exitCode = 1; });
}

module.exports = { caminho, citacoesDeArquivo, confirmar, congelamentoPesquisaAtivo, estadoDaOportunidade, iniciar, ler, localizarArquivo, propostasPendentes, raizDeTarefas, recusasCondicionaisSuperadas, registrarReavaliacao, trechoCitado, trechosCitadosEm };

## research/ferramentas/evidencia.js

// research-meta
// id: research.ferramentas.evidencia
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-25
// atualizado_em: 2026-09-07
"use strict";

// Aferição de evidência: uma oportunidade é uma MEDIÇÃO, e medição só vale enquanto o que
// foi medido não se mexeu.
//
// O defeito que originou este módulo (`OP-412`, medido em 2026-08-25): nada ligava a OP aos
// arquivos que ela mediu. O conteúdo envelhecia, o documento continuava `aberta`, e a fila
// carregava afirmações que já não eram verdade. Medido sobre as 243 abertas com o histórico
// do git: 90 de 219 (41%) tinham tido pelo menos um arquivo citado alterado DEPOIS de a OP
// nascer, e a proporção subia com a idade — 23% nas de 0-2 dias, 42% nas de 3-7, 47% nas de
// 8-14. A `OP-404` foi o caso que estourou na mão: afirmava que a aresta
// `em_conformidade -> bloqueada` não existia; `OP-354` a criara no dia anterior.
//
// O idioma já existia no repositório e não foi inventado aqui: `propriedade.md` certifica o
// arquivo legado por `hash_legado`, e `recertificar.js` regrava quando ele se move. Este
// módulo é o mesmo contrato aplicado à oportunidade — e a frase que `recertificar.js` usa
// vale igual: recertificar é afirmar "olhei o arquivo hoje e é este".
//
// O que este módulo NÃO faz, de propósito:
//
// - não decide se a OP continua CERTA. Digest movido não quer dizer afirmação falsa; quer
//   dizer afirmação NÃO CONFERIDA. Quem conferiu foi quem escreveu, e o que ele leu mudou;
// - não inventa `estado` de aferição. `aberta|aceita|em_tarefa|sem_desfecho|recusada|encerrada`
//   são os seis canônicos (o sexto veio de `DEC-006`, por T-170, e é da MÁQUINA DE
//   OPORTUNIDADES, não desta aferição), e um estado guardado aqui envelheceria exatamente como
//   o conteúdo que ele pretende vigiar. A aferição é CALCULADA na hora, contra o disco, toda
//   vez. A frase anterior dizia "não inventa um sexto estado" e contava cinco: era verdadeira
//   sobre a lista de 2026-08 e virou falsa quando a lista cresceu — o argumento nunca dependeu
//   do número, e agora não depende mais dele por escrito;
// - não exige `medido_em` de quem já existe. Retroativo obrigatório já mordeu este
//   repositório duas vezes — `OP-019` (16 de 18 labs receberam texto vazio, a métrica passou
//   a contar o vazio, e virou a `T-034` que segue sem executor) e `OP-028`, que descartou o
//   campo novo justamente pelo custo da migração. Ausência de `medido_em` significa
//   "não aferível por declaração", não "aprovada".

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");
const TAMANHO_DIGEST = 12;

// Separador `@` e não `:` porque caminho de Windows carrega `:` na letra do drive, e o
// front matter guarda caminho relativo ao raiz do projeto justamente para não carregar.
const SEPARADOR = "@";
const AUSENTE = "ausente";

function digestDe(caminhoRelativo) {
  const absoluto = path.resolve(PROJECT_ROOT, caminhoRelativo);
  // Fora do projeto não é evidência deste repositório: recusar em vez de digerir.
  const raiz = PROJECT_ROOT + path.sep;
  if (absoluto !== PROJECT_ROOT && !absoluto.startsWith(raiz)) return null;
  try {
    return crypto.createHash("sha256").update(fs.readFileSync(absoluto)).digest("hex").slice(0, TAMANHO_DIGEST);
  } catch {
    return null;
  }
}

// Aceita `caminho@digest` e também `caminho` pelado — declarar o arquivo sem digest é
// dizer "a medição depende disto e eu não anotei o que li". Isso é aferível como AUSENTE
// de baseline, não como intacto: contar digest que ninguém gravou como "confere" seria o
// carimbo que este módulo existe para não dar.
function lerDeclaracao(metadata) {
  const bruto = metadata && metadata.medido_em;
  if (!bruto) return [];
  const itens = Array.isArray(bruto) ? bruto : [bruto];
  return itens
    .map((item) => String(item).trim())
    .filter(Boolean)
    .map((item) => {
      const corte = item.lastIndexOf(SEPARADOR);
      if (corte <= 0) return { caminho: item, gravado: null };
      return { caminho: item.slice(0, corte), gravado: item.slice(corte + 1) };
    });
}

function formatarDeclaracao(caminho, digest) {
  return `${caminho}${SEPARADOR}${digest || AUSENTE}`;
}

// O veredito, calculado contra o disco de agora:
//
//   intacto   — digest gravado bate com o de hoje. A medição continua de pé;
//   movido    — o arquivo mudou desde que a OP foi escrita. A afirmação não foi conferida
//               contra o que está lá agora;
//   sumido    — o arquivo não existe mais. Caso extremo de movido, separado porque o
//               conserto é outro: reapontar ou encerrar, não reler;
//   sem_base  — declarado sem digest, ou gravado como `ausente`. Não dá para aferir.
function aferir(metadata) {
  const declarados = lerDeclaracao(metadata);
  const intactos = [];
  const movidos = [];
  const sumidos = [];
  const semBase = [];
  for (const { caminho, gravado } of declarados) {
    const agora = digestDe(caminho);
    if (!gravado || gravado === AUSENTE) { semBase.push({ caminho, agora }); continue; }
    if (agora === null) { sumidos.push({ caminho, gravado }); continue; }
    if (agora === gravado) intactos.push({ caminho, digest: agora });
    else movidos.push({ caminho, gravado, agora });
  }
  return {
    declarou: declarados.length > 0,
    intactos,
    movidos,
    sumidos,
    semBase,
    // `desatualizada` é a pergunta que a fila faz. Sem declaração ela é `false`: não
    // sabemos que envelheceu, e afirmar que envelheceu seria inventar o que não medimos.
    desatualizada: movidos.length > 0 || sumidos.length > 0,
  };
}

// Uma linha por OP, do jeito que a fila e o triador precisam ler.
function resumo(veredito) {
  if (!veredito.declarou) return "sem `medido_em` — não aferível por declaração";
  if (veredito.sumidos.length) {
    return `evidência SUMIU: ${veredito.sumidos.map((x) => x.caminho).join(", ")}`;
  }
  if (veredito.movidos.length) {
    return `evidência MOVIDA desde a medição: ${veredito.movidos.map((x) => x.caminho).join(", ")}`;
  }
  if (veredito.semBase.length) {
    return `${veredito.semBase.length} arquivo(s) declarados sem digest — sem base de comparação`;
  }
  return `evidência intacta (${veredito.intactos.length} arquivo(s))`;
}

module.exports = { AUSENTE, PROJECT_ROOT, aferir, digestDe, formatarDeclaracao, lerDeclaracao, resumo };

## research/ferramentas/painel/quadro.js

// research-meta
// id: research.ferramentas.painel.quadro
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-26
// atualizado_em: 2026-09-07
//
// Agregado do PROCESSO para o painel: as filas do repositorio arrumadas em colunas de estado.
// Este arquivo nao le markdown de corpo nem renderiza nada — ele so responde "onde estao as
// coisas paradas", que e a pergunta que a primeira entrega do painel nao respondia.
//
// NAO ESCREVE NADA, como o resto do painel. Nao ha `writeFileSync` aqui.
//
// --- quatro decisoes, todas com medicao de 2026-08-26 nesta arvore ------------------------
//
// 1. A ORDEM das colunas vem de `tarefas.js` (`STATES`, `TERMINAL`, `NEXT`), nao de uma lista
//    escrita aqui. Repetir a lista e o defeito que OP-218 mediu: `planejar.js` e `labs.js`
//    mantinham cada um a sua copia de "estado vivo", os dois esqueceram `devolvida` e ainda
//    divergiram sobre `em_conformidade`. As LATERAIS (`bloqueada`, `devolvida`) sao DERIVADAS
//    — sao as chaves de `NEXT` que nao estao na cadeia linear nem no terminal —, entao um
//    estado lateral novo aparece no painel sozinho, sem ninguem lembrar de o acrescentar.
//
// 2. Tarefa sai de `listTasks`, que REDUZ os eventos; oportunidade, lab e revisao saem do
//    INDICE, que le frontmatter. A assimetria e do dominio e nao de gosto: o estado de uma
//    tarefa e a projecao de um ledger append-only e pode divergir de `tarefa.md` (por isso o
//    item carrega `erro`), enquanto `estado`/`estado_lab`/`severidade` sao campos de
//    frontmatter e ja estao no indice, sem um byte de disco a mais.
//
// 3. `listOpportunities()` e `labs.ler()` NAO sao chamadas aqui, e nao por preguica: as duas
//    calculam a raiz do projeto de `__dirname` e ignoram qualquer raiz recebida. Chamadas de
//    um painel apontado para uma raiz temporaria, elas responderiam sobre a arvore VIVA — a
//    suite passaria lendo 481 oportunidades reais achando que leu as 2 da fixture. O indice e
//    parametrizado por raiz e le o mesmo frontmatter dos mesmos arquivos. `zeladoria.listar`
//    aceita raiz, entao ela e usada direto.
//
// 4. O agregado inteiro e memoizado por `(raiz, geracao)`. Medido: `listTasks` sobre as 117
//    tarefas desta arvore custa 434 ms na primeira chamada e 358 ms nas seguintes — sem memo,
//    cada F5 da home pagaria isso, e a home tem de abrir mostrando o processo. A geracao ja
//    sobe a cada `.md` que muda sob `research/`, inclusive os eventos das tarefas, entao ela e
//    a chave certa: cache que nao expira quando a fonte muda e cache que mente.
//
// 5. O memo e stale-while-revalidate, e nao "expira e reconstroi na frente do pedido". Medido
//    em 2026-08-27 no servidor vivo: a chamada quente responde em 3 ms, mas a PRIMEIRA apos a
//    geracao subir pagava 520-650 ms (2,5 s com cache de SO frio) — e o autocommit do
//    repositorio sobe a geracao a cada minuto, entao o caso "primeira apos a geracao subir"
//    era o caso comum, nao o raro. Agora o dado da geracao anterior sai IMEDIATAMENTE e a
//    reconstrucao roda em `setImmediate`; quem rotula a resposta como velha e a rota, que
//    compara `dados.geracao` com `indice.geracao()` e estampa `renovando:true`. Servir dado
//    velho SEM rotulo seria cache que mente; servir com rotulo e so honestidade barata.
"use strict";

const fs = require("node:fs");
const path = require("node:path");

const indice = require("./indice");
const { ESTADOS_VIVOS, NEXT, STATES, TERMINAL, listTasks } = require("../tarefas");
const { ALLOWED } = require("../validar");
const { listar: listarZeladoria } = require("../zeladoria");

const VIVOS = [...STATES];
const TERMINAIS = [...TERMINAL];
// Derivadas, decisao 1: tudo o que a maquina de transicao conhece e que nao esta na cadeia
// linear nem no terminal. Hoje sao `bloqueada` e `devolvida`.
const LATERAIS = Object.keys(NEXT).filter((estado) => !VIVOS.includes(estado) && !TERMINAIS.includes(estado));
const ORDEM_TAREFA = [...VIVOS, ...LATERAIS, ...TERMINAIS];

// Ordem de leitura, nao alfabetica: e a fila da esquerda para a direita. `aceita` existe no
// schema de `oportunidades.js` e tem zero ocorrencia hoje; fica na lista para nao sumir a
// coluna no dia em que a primeira aparecer.
//
// POSICAO DE `sem_desfecho`, DECIDIDA E NAO HERDADA (T-170, `DEC-006`): quarta, logo depois de
// `em_tarefa` e antes de `recusada`/`encerrada`. Duas razoes, e as duas saem da regra que a
// lista ja segue:
//   1. a ordem e a FILA, e a fila segue a aresta — `sem_desfecho` so e alcancavel a partir de
//      `em_tarefa`, entao le-la logo a direita dela mostra o caminho que o item percorreu;
//   2. a metade esquerda desta lista e "ainda espera alguem" e a direita e "a decisao ja foi
//      tomada". Uma OP `sem_desfecho` NAO teve decisao nenhuma tomada sobre ela — nada a
//      resolveu, ninguem a recusou. Por-la depois de `encerrada` a leria como desfecho, que e
//      exatamente a afirmacao que `DEC-006` recusou ao descartar `encerrada`.
const ORDEM_OPORTUNIDADE = ["aberta", "aceita", "em_tarefa", "sem_desfecho", "recusada", "encerrada"];
const ORDEM_LAB = ["aberta", "em_curso", "suspensa", "encerrada"];
const ORDEM_ZELADORIA = ["aberta", "promovida", "resolvida"];
const ORDEM_SEVERIDADE = ["bloqueante", "maior", "menor"];
const ORDEM_REVISAO = ["aberta", "resolvida"];

// A ordem do rigor e do FORTE para o FRACO: R4 primeiro. `ORDEM_*` alimenta a coluna do
// quadro e o desempate da lista, e para evidencia o leitor procura o topo da escala.
const ORDEM_RIGOR = ["R4", "R3", "R2", "R1", "R0"];

// DERIVADO de `ALLOWED.estado_epistemico`, e nao mais uma lista escrita a mao.
//
// Escrito a mao, era `["confirmado_no_escopo", "retratado"]` — os dois unicos estados que o
// acervo tinha em 2026-09-01. Em 2026-09-07 apareceram 3 dossies `apoiado_parcialmente`, que e
// canonico em `validar.js:44` desde sempre e nunca tinha ocorrido. A coluna nao sumiu, porque
// `colunas()` poe valor desconhecido no fim — mas caiu DEPOIS de `retratado`, e ler a faixa da
// esquerda para a direita passava a sugerir que apoio parcial e pior que retratacao.
//
// A ordem sai do validador; o FILTRO sai do dado. As duas metades tem razao propria:
//   - ordem canonica: `apoiado_parcialmente` (indice 3) vem antes de `confirmado_no_escopo`
//     (4), que vem antes de `retratado` (8). Estado novo entra no lugar certo sozinho.
//   - so o que tem conteudo: servir as 10 faixas daria 7 colunas vazias, e coluna vazia
//     empurra para fora da tela as que tem numero. Foi por isso que a lista era subconjunto.
function ordemEpistemica(itens) {
  const presentes = new Set(itens.map((e) => e.estado_epistemico));
  return [...ALLOWED.estado_epistemico].filter((estado) => presentes.has(estado));
}

const SEM_ESTADO = "(sem estado)";

// Quantos itens cada coluna que NAO e de tarefa leva na home. As 481 oportunidades inteiras
// no payload da home seriam ~300 KB por F5 para mostrar cartao que ninguem le sem rolar; a
// coluna leva a CONTAGEM (que e o dado) e uma amostra, e declara `truncado` quando cortou.
// Tarefa nao e truncada: o quadro de tarefas E a tela, e 117 cartoes cabem.
const AMOSTRA = 12;

const memo = { base: null, geracao: null, dados: null };

// A chave da reconstrucao de fundo em voo, ou null. E UMA promessa de trabalho por vez: sem
// esta guarda, tres F5 durante a mesma reconstrucao agendariam tres `listTasks` de 500 ms em
// fila, e o terceiro terminaria depois de a geracao ja ter subido de novo.
let renovacao = null;

function posix(valor) {
  return String(valor).replace(/\\/g, "/");
}

// Titulo de documento deste acervo mora no H1, nao no frontmatter: medido em 2026-08-26, 0 das
// 481 oportunidades tem `titulo` no YAML, e as 481 tem `# OP-NNN — <titulo>` na primeira linha
// do corpo. O corpo nao entra no indice de proposito (dezenas de MB), entao a leitura e aqui,
// por arquivo, com cache por `mtimeMs`+`size` — o mesmo par que `indice.invalidar` usa para
// decidir reparse. Medido: os 481 H1 saem em 22 ms, e so na primeira montagem apos a mudanca.
const cacheTitulo = new Map();

function tituloDe(raiz, caminhoRelativo, id) {
  const rel = posix(caminhoRelativo);
  const absoluto = path.join(raiz, rel);
  let st;
  try { st = fs.statSync(absoluto); } catch { return null; }
  const guardado = cacheTitulo.get(absoluto);
  if (guardado && guardado.mtimeMs === st.mtimeMs && guardado.size === st.size) return guardado.titulo;

  let bruto = "";
  try { bruto = fs.readFileSync(absoluto, "utf8"); } catch { return null; }
  const linha = bruto.match(/^#[ \t]+(.+?)[ \t]*$/m);
  let titulo = linha ? linha[1] : null;
  // `# OP-001 — aliases-legado ...` repete o id que a coluna ja mostra ao lado. Cortar o
  // prefixo so quando ele E o id evita comer um titulo que por acaso comece com travessao.
  if (titulo && id) {
    const separado = titulo.match(/^(\S+)\s+[—–-]\s+(.+)$/);
    if (separado && separado[1] === String(id)) titulo = separado[2];
  }
  cacheTitulo.set(absoluto, { mtimeMs: st.mtimeMs, size: st.size, titulo });
  return titulo;
}

function texto(valor) {
  if (valor === undefined || valor === null || valor === "") return null;
  return String(valor);
}

// Coluna com contagem SEMPRE presente, inclusive a de contagem zero que esta na ordem
// declarada. Coluna que some quando esvazia faz o quadro mudar de forma a cada F5, e quem le
// perde a referencia de onde a fila estava — o vazio e informacao.
function colunas(itens, campo, ordem, opcoes = {}) {
  const limite = opcoes.limite === undefined ? AMOSTRA : opcoes.limite;
  const balde = new Map();
  for (const estado of ordem) balde.set(estado, []);
  for (const item of itens) {
    const chave = texto(item[campo]) || SEM_ESTADO;
    if (!balde.has(chave)) balde.set(chave, []);
    balde.get(chave).push(item);
  }
  const saida = [];
  for (const [estado, lista] of balde) {
    const cortada = limite === null ? lista : lista.slice(0, limite);
    saida.push({
      estado,
      total: lista.length,
      truncado: cortada.length < lista.length,
      itens: cortada,
      ...(opcoes.faixa ? { faixa: opcoes.faixa(estado) } : {}),
    });
  }
  return saida;
}

function faixaDeTarefa(estado) {
  if (TERMINAIS.includes(estado)) return "terminal";
  if (LATERAIS.includes(estado)) return "lateral";
  if (VIVOS.includes(estado)) return "vivo";
  return "desconhecido";
}

function lerTarefas(raiz) {
  const base = path.join(raiz, "research", "tarefas");
  return listTasks(base).map((t) => ({
    id: t.id,
    // `titulo` de tarefa ja vem de `listTasks` (ele le o H1 de `tarefa.md`). O `||` cobre o
    // item degradado: quando `readTask` lanca, `listTasks` devolve `{id, status:null, erro}` e
    // mais nada — e o painel tem de MOSTRAR essa tarefa, nao a esconder.
    titulo: texto(t.titulo) || t.id,
    status: texto(t.status) || SEM_ESTADO,
    papel: texto(t.papel),
    lab: texto(t.lab),
    classe: texto(t.classe),
    prioridade: t.prioridade === undefined || t.prioridade === null || Number.isNaN(t.prioridade) ? null : Number(t.prioridade),
    // BOOLEANO, e nao o texto. Medido nesta arvore: o `criterio_de_morte` de T-049 tem 470
    // caracteres, e nenhuma coluna do painel o mostra — carregar 117 blocos desses no payload
    // da home seria peso puro. Quem quer o texto abre o documento da tarefa, que e um clique.
    tem_criterio_de_morte: Boolean(texto(t.criterio_de_morte)),
    eventos: Number(t.eventos || 0),
    atualizado_em: texto(t.atualizado_em),
    lease: t.lease ? { owner: texto(t.lease.owner), expira_em: texto(t.lease.expira_em) } : null,
    caminho: `research/tarefas/${t.id}/tarefa.md`,
    // A projecao `tarefa.md` divergindo dos eventos vira CAMPO, e nao excecao que derruba a
    // rota. Uma tarefa ilegivel em 117 nao pode apagar as outras 116 da tela: e a mesma licao
    // de OP-197, onde uma excecao de `parseMarkdownFile` abortou um build inteiro em vez de
    // virar uma referencia nao resolvida.
    erro: texto(t.erro),
  }));
}

function lerOportunidades(raiz) {
  return indice.porTipo("investigacao.oportunidade").map((e) => {
    const m = e.metadata || {};
    return {
      id: texto(m.id) || e.caminho.split("/").pop(),
      titulo: tituloDe(raiz, e.caminho, m.id) || texto(m.id) || e.caminho,
      tipo: texto(m.tipo) || SEM_ESTADO,
      estado: texto(m.estado) || SEM_ESTADO,
      classe_defeito: texto(m.classe_defeito) || texto(m.classe),
      papel_alvo: texto(m.papel_alvo) || texto(m.papel),
      destino: texto(m.destino),
      origem: texto(m.origem),
      medido_em: texto(m.medido_em),
      criado_em: texto(m.criado_em),
      atualizado_em: texto(m.atualizado_em),
      caminho: e.caminho,
      erro: texto(e.erro),
    };
  }).sort((a, b) => String(a.id).localeCompare(String(b.id)));
}

function lerLabs(raiz, tarefas) {
  const vivasPorLab = new Map();
  const totalPorLab = new Map();
  for (const t of tarefas) {
    if (!t.lab) continue;
    totalPorLab.set(t.lab, (totalPorLab.get(t.lab) || 0) + 1);
    if (ESTADOS_VIVOS.has(t.status)) vivasPorLab.set(t.lab, (vivasPorLab.get(t.lab) || 0) + 1);
  }
  return indice.porTipo("investigacao.lab").map((e) => {
    const m = e.metadata || {};
    const id = texto(m.id) || e.caminho;
    return {
      id,
      titulo: tituloDe(raiz, e.caminho, m.id) || id,
      estado_lab: texto(m.estado_lab) || SEM_ESTADO,
      desfecho: texto(m.desfecho),
      origem_legada: texto(m.origem_legada),
      slug: e.caminho.split("/").slice(-2, -1)[0] || null,
      // Lab aberto com ZERO tarefa viva e o gatilho do diretor (`labs.semTarefaViva`): nao ha
      // o que executar ali e alguem precisa decidir o que vem em seguida. O painel mostra o
      // numero em vez de esconder a pergunta atras de um comando de terminal.
      tarefas_vivas: vivasPorLab.get(id) || 0,
      tarefas_total: totalPorLab.get(id) || 0,
      caminho: e.caminho,
      erro: texto(e.erro),
    };
  }).sort((a, b) => String(a.id).localeCompare(String(b.id)));
}

// AS EVIDENCIAS (Q3 do FLUXO.md §6: qual evidencia sustenta ou refuta cada afirmacao).
// 79 dossies no indice, ate hoje alcancaveis so pela busca generica de Documentos.
//
// `alvo` e a coluna que fecha Q3: aponta a afirmacao que o dossie sustenta, e vem como
// wikilink `[[caminho#^bloco]]`. Serve cru, sem resolver — resolver aqui exigiria ler os 79
// corpos a cada geracao, e a visao Documento ja navega wikilink.
//
// NAO tratar ausencia de `rigor`/`estado_epistemico` como defeito: medidos 2026-09-01, 9 dos
// 79 vivem em `research/linhagens/` e sao copia VERBATIM do legado. `validar.js:76-84` os
// isenta de propositio — "exigir rigor/estado obrigaria o migrador a inventar classificacao".
// Exibir isso como falha seria o mesmo erro que a revisao do plano ja pegou uma vez com os
// 1.525 arquivos sem `.log.md`. A visao conta quantos sao e diz por que, sem acusar.
function lerEvidencias(raiz) {
  return indice.porTipo("evidencia.dossie").map((e) => {
    const m = e.metadata || {};
    const id = texto(m.id) || e.caminho.split("/").pop();
    // `modo_sustentacao` e LISTA no schema (`evidencia.schema.md`), nao escalar. Um `String()`
    // cru daria "a,b"; a virgula-espaco e o que a celula da tabela consegue quebrar.
    const modo = Array.isArray(m.modo_sustentacao)
      ? m.modo_sustentacao.map((v) => texto(v)).filter(Boolean).join(", ")
      : texto(m.modo_sustentacao);
    return {
      id,
      titulo: texto(m.titulo) || tituloDe(raiz, e.caminho, m.id) || id,
      alvo: texto(m.alvo),
      tipo_enunciado: texto(m.tipo_enunciado) || SEM_ESTADO,
      estado_epistemico: texto(m.estado_epistemico) || SEM_ESTADO,
      rigor: texto(m.rigor) || SEM_ESTADO,
      originalidade: texto(m.originalidade) || SEM_ESTADO,
      modo_sustentacao: modo,
      atualizado_em: texto(m.atualizado_em),
      caminho: e.caminho,
      erro: texto(e.erro),
    };
  }).sort((a, b) => String(a.id).localeCompare(String(b.id)));
}

function lerRevisoes(raiz) {
  return indice.porTipo("avaliacao.revisao_critica").map((e) => {
    const m = e.metadata || {};
    const id = texto(m.id) || e.caminho.split("/").pop();
    return {
      id,
      titulo: texto(m.titulo) || tituloDe(raiz, e.caminho, m.id) || id,
      estado: texto(m.estado) || SEM_ESTADO,
      severidade: texto(m.severidade) || SEM_ESTADO,
      alvo_entidade: texto(m.alvo_entidade),
      atualizado_em: texto(m.atualizado_em),
      caminho: e.caminho,
      erro: texto(e.erro),
    };
  }).sort((a, b) => String(a.id).localeCompare(String(b.id)));
}

function lerZeladoria(raiz) {
  let itens = [];
  try { itens = listarZeladoria({ raiz: path.join(raiz, "research", "zeladoria") }); } catch { itens = []; }
  return itens.map((z) => ({
    id: texto(z.id) || z.arquivo,
    titulo: texto(z.titulo) || texto(z.id) || z.arquivo,
    estado: texto(z.estado) || SEM_ESTADO,
    alvo: texto(z.alvo),
    op: texto(z.op),
    caminho: posix(z.arquivo),
  }));
}

function construirDados(base) {
  const inicio = Date.now();
  const tarefas = lerTarefas(base);
  const dados = {
    raiz: base,
    tarefas,
    oportunidades: lerOportunidades(base),
    labs: lerLabs(base, tarefas),
    evidencias: lerEvidencias(base),
    revisoes: lerRevisoes(base),
    zeladoria: lerZeladoria(base),
    ms: 0,
    geracao: indice.geracao(),
  };
  dados.ms = Date.now() - inicio;
  return dados;
}

function guardar(dados) {
  memo.base = dados.raiz;
  memo.geracao = dados.geracao;
  memo.dados = dados;
}

// A coleta inteira, memoizada por `(raiz, geracao)` — decisoes 4 e 5. Devolve o material CRU;
// quem agrupa em coluna e `montarQuadro`, e quem filtra sao as rotas.
//
// Tres saidas, nesta ordem:
//   memo na geracao atual  -> devolve, caso comum;
//   sem memo desta raiz    -> constroi SINCRONO: nao ha dado velho para servir, e a primeira
//                             abertura do painel tem de mostrar o processo, nao um vazio;
//   memo de geracao velha  -> devolve o VELHO ja e agenda UMA reconstrucao de fundo. O dado
//                             carrega `geracao` antiga de proposito: e por ela que a rota
//                             sabe estampar `renovando:true` e trocar o ETag.
function coletar(raiz) {
  const base = path.resolve(raiz);
  const geracao = indice.geracao();
  if (memo.dados && memo.base === base && memo.geracao === geracao) return memo.dados;
  if (!memo.dados || memo.base !== base) {
    const dados = construirDados(base);
    guardar(dados);
    return dados;
  }
  const chave = `${base}|${geracao}`;
  if (renovacao !== chave) {
    renovacao = chave;
    setImmediate(() => {
      try {
        // O indice e singleton de modulo e a suite o reaponta entre testes. Reconstruir aqui
        // com o indice ja apontado para OUTRA raiz misturaria duas arvores no mesmo memo.
        if (indice.raiz() !== base) return;
        guardar(construirDados(base));
      } finally {
        renovacao = null;
      }
    });
  }
  return memo.dados;
}

function montarQuadro(raiz) {
  const dados = coletar(raiz);
  return {
    geracao: dados.geracao,
    ms: dados.ms,
    amostra: AMOSTRA,
    tarefas: {
      total: dados.tarefas.length,
      degradadas: dados.tarefas.filter((t) => t.erro).length,
      ordem: { vivos: VIVOS, laterais: LATERAIS, terminais: TERMINAIS },
      // `limite:null` — o quadro de tarefas E a tela pedida, com os cartoes dentro das colunas.
      colunas: colunas(dados.tarefas, "status", ORDEM_TAREFA, { limite: null, faixa: faixaDeTarefa }),
    },
    oportunidades: {
      total: dados.oportunidades.length,
      ordem: ORDEM_OPORTUNIDADE,
      colunas: colunas(dados.oportunidades, "estado", ORDEM_OPORTUNIDADE),
    },
    labs: {
      total: dados.labs.length,
      ordem: ORDEM_LAB,
      colunas: colunas(dados.labs, "estado_lab", ORDEM_LAB, { limite: null }),
      // O gatilho do diretor, contado aqui para nao obrigar a tela a refazer a conta.
      sem_tarefa_viva: dados.labs.filter((l) => (l.estado_lab === "aberta" || l.estado_lab === "em_curso") && l.tarefas_vivas === 0).length,
    },
    evidencias: {
      total: dados.evidencias.length,
      ordem: ordemEpistemica(dados.evidencias),
      // `limite: 0` porque a faixa do quadro so precisa dos numeros: os 79 dossies moram na
      // aba, e cartao de evidencia no quadro competiria com as tarefas pela mesma largura.
      colunas: colunas(dados.evidencias, "estado_epistemico", ordemEpistemica(dados.evidencias), { limite: 0 }),
      porRigor: colunas(dados.evidencias, "rigor", ORDEM_RIGOR, { limite: 0 }),
    },
    revisoes: {
      total: dados.revisoes.length,
      ordem: ORDEM_SEVERIDADE,
      colunas: colunas(dados.revisoes, "severidade", ORDEM_SEVERIDADE),
      porEstado: colunas(dados.revisoes, "estado", ORDEM_REVISAO, { limite: 0 }),
    },
    zeladoria: {
      total: dados.zeladoria.length,
      ordem: ORDEM_ZELADORIA,
      colunas: colunas(dados.zeladoria, "estado", ORDEM_ZELADORIA),
    },
  };
}

function casa(valor, filtro) {
  if (!filtro) return true;
  return String(valor === null || valor === undefined ? "" : valor) === String(filtro);
}

function filtrarTarefas(raiz, filtros = {}) {
  return coletar(raiz).tarefas.filter((t) =>
    casa(t.status, filtros.status) &&
    casa(t.papel, filtros.papel) &&
    casa(t.lab, filtros.lab) &&
    casa(t.classe, filtros.classe));
}

function filtrarOportunidades(raiz, filtros = {}) {
  return coletar(raiz).oportunidades.filter((o) =>
    casa(o.estado, filtros.estado) &&
    casa(o.tipo, filtros.tipo) &&
    casa(o.classe_defeito, filtros.classe_defeito) &&
    casa(o.papel_alvo, filtros.papel_alvo));
}

function filtrarEvidencias(raiz, filtros = {}) {
  return coletar(raiz).evidencias.filter((e) =>
    casa(e.rigor, filtros.rigor) &&
    casa(e.estado_epistemico, filtros.estado_epistemico) &&
    casa(e.tipo_enunciado, filtros.tipo_enunciado) &&
    casa(e.originalidade, filtros.originalidade));
}

function filtrarRevisoes(raiz, filtros = {}) {
  return coletar(raiz).revisoes.filter((r) =>
    casa(r.estado, filtros.estado) &&
    casa(r.severidade, filtros.severidade));
}

// Os valores que EXISTEM hoje em cada eixo, para a tela montar `<select>` sem inventar opcao
// que nao filtra nada. Vem dos dados e nao do schema de proposito: schema ja divergiu do
// disco nesta arvore, e um filtro que devolve lista vazia parece defeito do painel.
function facetas(itens, campos) {
  const saida = {};
  for (const campo of campos) {
    const contagem = new Map();
    for (const item of itens) {
      const chave = texto(item[campo]);
      if (chave === null) continue;
      contagem.set(chave, (contagem.get(chave) || 0) + 1);
    }
    saida[campo] = [...contagem.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([valor, total]) => ({ valor, total }));
  }
  return saida;
}

/* ORDENACAO NO SERVIDOR, e nao no cliente, por um defeito que ja disparou.
   O cliente ordenava o array que tinha recebido. Enquanto as oportunidades cabiam no teto de
   500 isso coincidia com ordenar tudo — e a revisao de merito registrou a borda por escrito:
   "se as OPs passarem de 500 a ordenacao passa a ordenar so a primeira pagina, silenciosamente".
   Medido em 2026-08-27: sao 512. O teto entrega 500, e clicar em `prio` ordenava 500 de 512
   sem dizer nada; as 12 de fora nunca podiam aparecer no topo, por mais alta que fosse a
   prioridade delas. Ordenar aqui e ver o conjunto inteiro antes de fatiar.

   Ausencia vai para o FIM nos DOIS sentidos: prioridade ausente nao e prioridade 0, e deixar a
   ausencia liderar a ordem crescente diria que ela e a mais urgente. */
function comparavel(valor) {
  if (valor === null || valor === undefined || valor === "") return null;
  if (typeof valor === "number") return valor;
  const n = Number(valor);
  return Number.isFinite(n) && String(valor).trim() !== "" ? n : String(valor).toLowerCase();
}

function ordenarItens(itens, chave, desc) {
  if (!chave) return itens;
  const sentido = desc ? -1 : 1;
  return itens.slice().sort((a, b) => {
    const x = comparavel(a[chave]);
    const y = comparavel(b[chave]);
    if (x === null && y === null) return 0;
    if (x === null) return 1;
    if (y === null) return -1;
    if (typeof x === typeof y) return x < y ? -sentido : x > y ? sentido : 0;
    return String(x) < String(y) ? -sentido : sentido;
  });
}

module.exports = {
  AMOSTRA,
  LATERAIS,
  ordenarItens,
  ordemEpistemica,
  ORDEM_LAB,
  ORDEM_OPORTUNIDADE,
  ORDEM_RIGOR,
  ORDEM_SEVERIDADE,
  ORDEM_TAREFA,
  ORDEM_ZELADORIA,
  SEM_ESTADO,
  TERMINAIS,
  VIVOS,
  coletar,
  facetas,
  faixaDeTarefa,
  filtrarEvidencias,
  filtrarOportunidades,
  filtrarRevisoes,
  filtrarTarefas,
  montarQuadro,
  tituloDe,
};

## research/testes/oportunidades-saida-sem-desfecho.test.js

// research-meta
// id: research.testes.oportunidades-saida-sem-desfecho
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-29
// atualizado_em: 2026-11-29
"use strict";

// T-315 (OP-1028). `sem_desfecho` nao tinha comando de saida: `ORIGENS_QUE_ENCERRAM` era `aberta`,
// `aceita`, `em_tarefa`, e `encerrar` recusava `sem_desfecho` mesmo com o papel certo (o caso
// estava TRAVADO como recusa em `operacao.test.js`, teste de T-307). A regra escrita agora
// (`FLUXO.md` secao 7) e UMA aresta nova, `sem_desfecho -> encerrada`, ato exclusivo do
// `revisor-integrador`, com `--artefato` (min 3) e `--motivo` (min 20), e rastro no historico.
//
// O que este teste trava:
//   (1) a aresta existe e escreve estado + historico com o marcador da saida;
//   (2) ela recusa sem papel, com outro papel, sem artefato e sem motivo, sem tocar a OP;
//   (3) NENHUMA aresta de sem_desfecho para aberta ou aceita (reabriria o laco de recriacao da
//       secao 7): `aceitar` e `marcarSemDesfecho` continuam recusando a partir dela;
//   (4) `recusada` continua sem aresta para `encerrada`, e `encerrada` nao tem saida.
//
// O modulo sob teste pode ser trocado por `OPORTUNIDADES_JS_SOB_TESTE` (um .js que viva em
// research/ferramentas/, porque os `require("./...")` dele sao relativos); sem a variavel, vale o vivo.

const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");

const sob = process.env.OPORTUNIDADES_JS_SOB_TESTE;
const { encerrarOportunidade, aceitarOportunidade, marcarSemDesfecho } = require(sob ? path.resolve(sob) : "../ferramentas/oportunidades.js");
const { validateResearch } = require("../ferramentas/validar.js");

const MOTIVO = "T-315: o artefato resolveu a oportunidade e o criterio foi reconferido pelo integrador";
const ARTEFATO = "research/tarefas/T-315/outbox/resultado.md";

function fixture(t, estado) {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-t315-saida-"));
  t.after(() => { assert.ok(path.resolve(raiz).startsWith(path.resolve(os.tmpdir()))); fs.rmSync(raiz, { recursive: true, force: true }); });
  const ops = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(ops, { recursive: true });
  const arquivo = path.join(ops, "OP-960-fixture.md");
  fs.writeFileSync(arquivo, `---\nid: OP-960\ntipo_documento: investigacao.oportunidade\nestado_documental: ativo\nautoria: Guilherme Farias Lima\ntipo: defeito\nestado: ${estado}\norigem: fixture sem tarefa\ncriado_em: 2026-11-29\natualizado_em: 2026-11-29\n---\n\n# OP-960 fixture\n`);
  const log = arquivo.replace(/\.md$/, ".log.md");
  fs.writeFileSync(log, "# Historico\n\n## Entradas\n\n| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |\n|--:|------|-------|--------|--------------|--------------|---------------|\n");
  return { raiz, arquivo, log };
}

const estadoDe = (arquivo) => (fs.readFileSync(arquivo, "utf8").match(/^estado: (.+)$/m) || [])[1];
function intacta(f, estado, rotulo) {
  assert.equal(estadoDe(f.arquivo), estado, `${rotulo}: o estado nao pode mudar`);
  assert.doesNotMatch(fs.readFileSync(f.log, "utf8"), /oportunidades\.js (encerrar|aceitar)/, `${rotulo}: recusa nao grava historico`);
}

test("T-315/OP-1028: sem_desfecho -> encerrada passa com revisor-integrador, artefato e motivo, e deixa rastro com marcador", (t) => {
  const f = fixture(t, "sem_desfecho");
  const feito = encerrarOportunidade("OP-960", { motivo: MOTIVO, artefato: ARTEFATO, papel: "revisor-integrador", raiz: f.raiz });
  assert.equal(feito.id, "OP-960");
  assert.equal(estadoDe(f.arquivo), "encerrada", "sem_desfecho -> encerrada tem de passar com o papel certo");
  const historia = fs.readFileSync(f.log, "utf8");
  assert.match(historia, /revisor-integrador \| oportunidades\.js encerrar/, "o ato grava o papel e a origem");
  assert.match(historia, /artefato: research\/tarefas\/T-315\/outbox\/resultado\.md/, "o artefato vai para a mesma linha");
  assert.match(historia, /saida de sem_desfecho/, "o historico diz de onde a OP saiu: sem o marcador a saida e indistinguivel de encerrar a partir de aberta");
  const queixas = validateResearch(f.raiz).issues.filter((i) => /OP-960/.test(i) && /encerrada|sem_desfecho/.test(i));
  assert.deepEqual(queixas, [], "o validador aceita a OP encerrada com o rastro do ato");
});

test("T-315/OP-1028: a saida de sem_desfecho recusa papel errado, ausencia de papel, artefato e motivo fracos, sem tocar a OP", (t) => {
  for (const papel of [undefined, "", "planejador", "agente-cientifico", "revisor-critico", "sistema"]) {
    const f = fixture(t, "sem_desfecho");
    assert.throws(() => encerrarOportunidade("OP-960", { motivo: MOTIVO, artefato: ARTEFATO, papel, raiz: f.raiz }), /--papel revisor-integrador/, `papel ${JSON.stringify(papel)}`);
    intacta(f, "sem_desfecho", `papel ${JSON.stringify(papel)}`);
  }
  for (const artefato of [undefined, "", "ab", "true", true, "   "]) {
    const f = fixture(t, "sem_desfecho");
    assert.throws(() => encerrarOportunidade("OP-960", { motivo: MOTIVO, artefato, papel: "revisor-integrador", raiz: f.raiz }), /--artefato obrigatorio/, `artefato ${JSON.stringify(artefato)}`);
    intacta(f, "sem_desfecho", `artefato ${JSON.stringify(artefato)}`);
  }
  for (const motivo of [undefined, "", "curto demais", "x".repeat(19)]) {
    const f = fixture(t, "sem_desfecho");
    assert.throws(() => encerrarOportunidade("OP-960", { motivo, artefato: ARTEFATO, papel: "revisor-integrador", raiz: f.raiz }), /--motivo obrigatorio/, `motivo ${JSON.stringify(motivo)}`);
    intacta(f, "sem_desfecho", `motivo ${JSON.stringify(motivo)}`);
  }
});

test("T-315/OP-1028: nenhuma aresta nova de sem_desfecho para aberta ou aceita, e as saidas de recusada e encerrada seguem fechadas", (t) => {
  // (a) `aceitar` so sai de `aberta`: sem_desfecho -> aceita nao existe, nem com o papel certo.
  const a = fixture(t, "sem_desfecho");
  assert.throws(() => aceitarOportunidade("OP-960", { motivo: "tentativa de reabrir uma OP sem desfecho pelo caminho de aceitar", papel: "planejador", raiz: a.raiz }), /aresta sem_desfecho -> aceita nao existe/);
  intacta(a, "sem_desfecho", "aceitar");
  // (b) `marcarSemDesfecho` so sai de em_tarefa: nao ha volta nem repeticao a partir de sem_desfecho.
  const b = fixture(t, "sem_desfecho");
  assert.throws(() => marcarSemDesfecho("OP-960", { motivo: "tentativa de repetir o ato sobre OP que ja esta sem desfecho", tarefa: "T-9999", papel: "revisor-integrador", raiz: b.raiz }), /unica aresta para 'sem_desfecho' sai de 'em_tarefa'|tarefa/);
  assert.equal(estadoDe(b.arquivo), "sem_desfecho");
  // (c) depois de encerrada a OP nao volta: nem para si mesma, nem para outro estado.
  const c = fixture(t, "sem_desfecho");
  encerrarOportunidade("OP-960", { motivo: MOTIVO, artefato: ARTEFATO, papel: "revisor-integrador", raiz: c.raiz });
  assert.throws(() => encerrarOportunidade("OP-960", { motivo: MOTIVO, artefato: ARTEFATO, papel: "revisor-integrador", raiz: c.raiz }), /ja esta encerrada/);
  assert.throws(() => aceitarOportunidade("OP-960", { motivo: "tentativa de reabrir uma OP encerrada pelo caminho de aceitar", papel: "planejador", raiz: c.raiz }), /aresta encerrada -> aceita nao existe/);
  assert.equal(estadoDe(c.arquivo), "encerrada");
  // (d) recusada continua sem aresta para encerrada.
  const d = fixture(t, "recusada");
  assert.throws(() => encerrarOportunidade("OP-960", { motivo: MOTIVO, artefato: ARTEFATO, papel: "revisor-integrador", raiz: d.raiz }), (e) => e.message.includes("aresta recusada -> encerrada") && /FLUXO\.md secao 7/.test(e.message));
  intacta(d, "recusada", "recusada");
});

## research/testes/oportunidades-faixa-falhou-cancelada.test.js

// research-meta
// id: research.testes.oportunidades-faixa-falhou-cancelada
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-28
// atualizado_em: 2026-11-28
"use strict";

// T-311 (OP-670). Regressao da faixa `falhou`/`cancelada` de `DEC-006` secao 6b.
//
// ANTES de T-311, `oportunidades.js sem-desfecho` recusava qualquer tarefa que nao fosse `concluida`
// ("so trata 'concluida'"), e quatro OPs ficaram em `em_tarefa` com a tarefa terminal (OP-1020,
// OP-681, OP-598, OP-694). A regra escrita (`FLUXO.md` secao 7) decide por caso:
//
//   cancelada                      -> sem_desfecho
//   falhou com --oportunidade      -> sem_desfecho
//   falhou por criterio de morte   -> sem_desfecho SE o criterio que disparou difere do da OP;
//                                     se coincide, a OP foi respondida e o rotulo e `encerrada`
//                                     (por `encerrar`), entao este comando recusa e aponta.
//
// O teste e a PRIMEIRA linha de defesa contra a volta da recusa antiga: rodado contra o
// `oportunidades.js` do commit 9527a087 ele reprova (a saida esta no resultado de T-311). O modulo sob
// teste pode ser trocado por `OPORTUNIDADES_JS_SOB_TESTE` (caminho de um .js que viva em
// research/ferramentas/, porque os `require("./...")` dele sao relativos); sem a variavel, vale o vivo.

const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");

const RAIZ_DO_PROJETO = path.resolve(__dirname, "..", "..");
const sob = process.env.OPORTUNIDADES_JS_SOB_TESTE;
const { marcarSemDesfecho } = require(sob ? path.resolve(sob) : "../ferramentas/oportunidades.js");
const { createTask, transitionTask, readTask } = require("../ferramentas/tarefas.js");
const { createHistory } = require("../ferramentas/historico.js");
const { validateResearch } = require("../ferramentas/validar.js");

function sha256(buffer) { return crypto.createHash("sha256").update(buffer).digest("hex"); }

function raizTemporaria(t) {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-t311-faixa-"));
  t.after(() => { assert.ok(path.resolve(raiz).startsWith(path.resolve(os.tmpdir()))); fs.rmSync(raiz, { recursive: true, force: true }); });
  fs.mkdirSync(path.join(raiz, "research", "tarefas"), { recursive: true });
  fs.mkdirSync(path.join(raiz, "research", "oportunidades"), { recursive: true });
  return raiz;
}

function escreverOp(raiz, id, estado = "em_tarefa") {
  const arquivo = path.join(raiz, "research", "oportunidades", `${id}-fixture.md`);
  fs.writeFileSync(arquivo, [
    "---", `id: ${id}`, "tipo_documento: investigacao.oportunidade", "estado_documental: ativo",
    "autoria: Guilherme Farias Lima", "tipo: defeito", `estado: ${estado}`, "origem: fixture de T-311",
    "criado_em: 2026-11-28", "atualizado_em: 2026-11-28", "---", "", `# ${id} — fixture`, "",
    "## Critério de morte", "", "Morre se nenhum enunciado tocar a afirmacao.", "",
  ].join("\n"));
  createHistory(arquivo, { motivo: "fixture criada pelo proprio caso de teste", papel: "arquiteto", origem: "oportunidades-faixa-falhou-cancelada.test.js", data: "2026-11-28", root: raiz });
  return arquivo;
}

function escreverParecer(raiz, alvo) {
  const destino = path.join(raiz, "research", "revisoes");
  fs.mkdirSync(destino, { recursive: true });
  fs.writeFileSync(path.join(destino, `RC-${alvo}-menor.md`),
    `---\nid: RC-${alvo}\ntipo_documento: avaliacao.revisao_critica\nestado_documental: ativo\nautoria: Guilherme Farias Lima\nalvo_entidade: ${alvo}\nseveridade: menor\nestado: aberta\natualizado_em: ${new Date().toISOString()}\n---\n\n# Parecer de teste\n\n## Achados\nA verificacao do artefato desta fixture sustenta o julgamento no escopo do teste.\n`);
}

// Leva a tarefa de `criada` a `em_revisao` com bundle que passa nas portas do fluxo (mesmo caminho
// de `entregar` em operacao.test.js, que nao e exportado).
async function ateEmRevisao(root, id, ator) {
  await createTask(root, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id, title: `fixture ${id}`, role: "agente-cientifico", objective: "medir", instructions: "medir e entregar" });
  const dir = path.join(root, id), bundle = path.join(dir, "bundle");
  await transitionTask(root, id, "contexto_pendente");
  await transitionTask(root, id, "montando_contexto", { ator });
  const contexto = "---\nid: b:ctx\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\n---\n\n# Contexto\n";
  fs.writeFileSync(path.join(bundle, "contexto.md"), contexto);
  fs.writeFileSync(path.join(bundle, "manifesto.md"), `---\nid: b:man\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_id: ${id}\n---\n`);
  fs.copyFileSync(path.join(dir, "tarefa.md"), path.join(bundle, "tarefa.md"));
  fs.writeFileSync(path.join(bundle, "prova-contexto.md"), `---\nid: b:prova\ntipo_documento: avaliacao.auditoria\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_sha256: ${sha256(fs.readFileSync(path.join(dir, "tarefa.md")))}\ncontexto_sha256: ${sha256(Buffer.from(contexto))}\n---\n\n# Prova\n`);
  fs.mkdirSync(path.join(bundle, "outbox"), { recursive: true });
  fs.writeFileSync(path.join(bundle, "outbox", "MANIFESTO.md"), "---\nid: b:out\ntipo_documento: operacao.manifesto_contexto\nestado_documental: ativo\nautoria: Guilherme Farias Lima\n---\n\n# Outbox\n\n- resultado.md\n");
  fs.writeFileSync(path.join(dir, "outbox", "resultado.md"), "resultado");
  await transitionTask(root, id, "contexto_pronto", { ator });
  const c = await transitionTask(root, id, "reivindicada", { claimTtlMs: 600_000, ator });
  await transitionTask(root, id, "executando", { claimToken: c.claimLease.token });
  await transitionTask(root, id, "resultado_entregue", { claimToken: c.claimLease.token, ator });
  await transitionTask(root, id, "em_revisao", { reason: "abre merito", ator: "critico-t311" });
}

const estadoDe = (arquivo) => /^estado: (.+)$/m.exec(fs.readFileSync(arquivo, "utf8"))[1];
const historiaDe = (arquivo) => fs.readFileSync(`${arquivo.slice(0, -3)}.log.md`, "utf8");

test("T-311/OP-670: cancelada leva a OP a sem_desfecho, e o campo `oportunidade` do bloqueio e causa, nao origem", async (t) => {
  const raiz = raizTemporaria(t), root = path.join(raiz, "research", "tarefas");
  const origem = escreverOp(raiz, "OP-9101");
  const causa = escreverOp(raiz, "OP-9190"); // a OP que bloqueou a tarefa: nao e a origem

  // Caso real de T-150 e T-179: bloqueada por uma OP-causa e cancelada pelo diretor. O evento terminal
  // NAO carrega `oportunidade`; ela vive no evento de bloqueio anterior.
  await createTask(root, { morte: "falha se a regra confundir causa com origem", id: "T-9101", title: "cancelada depois de bloqueada", role: "agente-cientifico", objective: "x", instructions: "x" });
  await transitionTask(root, "T-9101", "contexto_pendente");
  await transitionTask(root, "T-9101", "montando_contexto", { ator: "montador-9101" });
  await transitionTask(root, "T-9101", "bloqueada", { ator: "montador-9101", reason: "causa medida", oportunidade: "OP-9190" });
  await transitionTask(root, "T-9101", "cancelada", { ator: "diretor-9101", reason: "decomposta: as filhas a substituem" });
  assert.equal(readTask(root, "T-9101").events.at(-1).payload.oportunidade, undefined, "o evento terminal de cancelada nao traz `oportunidade`");

  // A OP-causa nao pode ser movida como se fosse a origem: o campo do evento nomeia a CAUSA.
  const antesCausa = sha256(fs.readFileSync(causa));
  assert.throws(
    () => marcarSemDesfecho("OP-9190", { motivo: "tentativa de mover a causa como se fosse a origem", tarefa: "T-9101", papel: "revisor-integrador", raiz }),
    /CAUSA do bloqueio|nao a origem|nao e a origem/,
  );
  assert.equal(sha256(fs.readFileSync(causa)), antesCausa, "a recusa nao pode escrever na OP-causa");

  const r = marcarSemDesfecho("OP-9101", { motivo: "T-9101 foi decomposta e cancelada; nada respondeu a pergunta desta OP", tarefa: "T-9101", papel: "revisor-integrador", raiz });
  assert.equal(r.estado, "sem_desfecho");
  assert.equal(r.estado_tarefa, "cancelada");
  assert.equal(estadoDe(origem), "sem_desfecho");
  const historia = historiaDe(origem);
  assert.match(historia, /sem-desfecho/);
  assert.match(historia, /T-9101 chegou a 'cancelada'/);
  assert.match(historia, /OP-9190 e a causa do bloqueio, nao a origem/);
  assert.equal(estadoDe(causa), "em_tarefa", "a OP-causa continua como estava");

  // O ato escreve o rastro que o validador cobra: nenhuma queixa de `sem_desfecho` sem rastro.
  const queixas = validateResearch(raiz).issues.filter((i) => /OP-9101/.test(i) && /exige o rastro do ato|estado de oportunidade invalido/.test(i));
  assert.deepEqual(queixas, []);
});

test("T-311/OP-670: cancelada direto de criada e tarefa viva — viva e recusada, terminal passa", async (t) => {
  const raiz = raizTemporaria(t), root = path.join(raiz, "research", "tarefas");
  const op = escreverOp(raiz, "OP-9102");
  await createTask(root, { morte: "falha se a regra mover OP com tarefa viva", id: "T-9102", title: "viva", role: "agente-cientifico", objective: "x", instructions: "x" });
  const antes = sha256(fs.readFileSync(op));
  assert.throws(
    () => marcarSemDesfecho("OP-9102", { motivo: "a tarefa ainda esta criada, entao nao ha desfecho", tarefa: "T-9102", raiz }),
    /so trata tarefa terminal/,
    "sem_desfecho afirma que nao ha tarefa a caminho: com a tarefa viva a frase seria falsa",
  );
  assert.equal(sha256(fs.readFileSync(op)), antes);
  await transitionTask(root, "T-9102", "cancelada", { ator: "diretor-9102", reason: "cancelada antes de montar contexto" });
  const r = marcarSemDesfecho("OP-9102", { motivo: "T-9102 cancelada antes de qualquer trabalho; nada foi respondido", tarefa: "T-9102", papel: "revisor-integrador", raiz });
  assert.equal(r.estado, "sem_desfecho");
  assert.match(historiaDe(op), /T-9102 chegou a 'cancelada'/);
});

test("T-311/OP-670: falhou com --oportunidade leva a OP a sem_desfecho e nomeia o achado que voltou para a fila", async (t) => {
  const raiz = raizTemporaria(t), root = path.join(raiz, "research", "tarefas");
  const origem = escreverOp(raiz, "OP-9103");
  const achado = escreverOp(raiz, "OP-9193", "aberta"); // o achado novo, registrado ao falhar
  await ateEmRevisao(root, "T-9103", "executor-9103");
  await transitionTask(root, "T-9103", "falhou", { reason: "o gatilho declarado nao dispara; o achado voltou para a fila", ator: "critico-t311", oportunidade: "OP-9193" });
  const evento = readTask(root, "T-9103").events.at(-1);
  assert.equal(evento.payload.oportunidade, "OP-9193");
  assert.equal(evento.payload.por_criterio_de_morte, undefined, "este e o caso (ii): sem criterio de morte");

  // O achado novo nao e a origem.
  assert.throws(
    () => marcarSemDesfecho("OP-9193", { motivo: "tentativa de mover o achado novo como se fosse a origem", tarefa: "T-9103", raiz }),
    /CAUSA do bloqueio|achado novo|nao e a origem|nao a origem/,
  );
  assert.equal(estadoDe(achado), "aberta");

  const r = marcarSemDesfecho("OP-9103", { motivo: "T-9103 falhou porque mediu a coluna errada; a pergunta desta OP segue aberta", tarefa: "T-9103", papel: "revisor-integrador", raiz });
  assert.equal(r.estado, "sem_desfecho");
  assert.equal(r.estado_tarefa, "falhou");
  assert.equal(estadoDe(origem), "sem_desfecho");
  assert.match(historiaDe(origem), /T-9103 chegou a 'falhou' \(com a oportunidade OP-9193/);
});

test("T-311/OP-670: falhou por criterio de morte exige declarar se o criterio e o da OP; coincide manda para encerrar, difere vai a sem_desfecho", async (t) => {
  const raiz = raizTemporaria(t), root = path.join(raiz, "research", "tarefas");
  const coincide = escreverOp(raiz, "OP-9104"); // caso OP-1020: a pergunta da tarefa e a da OP
  const difere = escreverOp(raiz, "OP-9105");   // caso OP-681: a tarefa morreu por outro gatilho
  for (const id of ["T-9104", "T-9105"]) {
    await ateEmRevisao(root, id, `executor-${id}`);
    escreverParecer(raiz, id);
    await transitionTask(root, id, "falhou", { reason: "o criterio de morte pre-registrado dispara", ator: "critico-t311", porCriterioDeMorte: true });
    assert.equal(readTask(root, id).events.at(-1).payload.por_criterio_de_morte, "sim");
  }

  // Sem declarar: recusa e explica o que falta.
  const antes = sha256(fs.readFileSync(coincide));
  assert.throws(
    () => marcarSemDesfecho("OP-9104", { motivo: "T-9104 falhou por criterio de morte, sem declaracao", tarefa: "T-9104", raiz }),
    /--criterio-da-op coincide\|difere/,
  );
  // Valor invalido tambem recusa.
  assert.throws(
    () => marcarSemDesfecho("OP-9104", { motivo: "T-9104 falhou por criterio de morte, valor invalido", tarefa: "T-9104", criterioDaOp: "talvez", raiz }),
    /--criterio-da-op coincide\|difere/,
  );
  // Coincide: a OP foi respondida; `sem_desfecho` afirmaria que nada a resolveu. Recusa e aponta `encerrar`.
  assert.throws(
    () => marcarSemDesfecho("OP-9104", { motivo: "T-9104 respondeu a pergunta da propria OP", tarefa: "T-9104", criterioDaOp: "coincide", raiz }),
    /encerrada[\s\S]*oportunidades\.js encerrar[\s\S]*revisor-integrador/,
  );
  assert.equal(sha256(fs.readFileSync(coincide)), antes, "nenhuma recusa pode escrever na OP");
  assert.equal(estadoDe(coincide), "em_tarefa");

  // Difere: a tarefa morreu, mas nao pelo criterio da OP; nada resolveu a OP.
  const r = marcarSemDesfecho("OP-9105", { motivo: "T-9105 morreu por outro gatilho que nao o desta OP; a pergunta dela segue aberta", tarefa: "T-9105", criterioDaOp: "difere", papel: "revisor-integrador", raiz });
  assert.equal(r.estado, "sem_desfecho");
  assert.equal(r.estado_tarefa, "falhou");
  assert.match(historiaDe(difere), /T-9105 chegou a 'falhou' \(por criterio de morte; criterio da OP: difere/);
});

test("T-311/OP-670: a faixa concluida nao mudou", async (t) => {
  const raiz = raizTemporaria(t), root = path.join(raiz, "research", "tarefas");
  const op = escreverOp(raiz, "OP-9106");
  await ateEmRevisao(root, "T-9106", "executor-9106");
  escreverParecer(raiz, "T-9106");
  await transitionTask(root, "T-9106", "em_conformidade", { reason: "merito julgado", ator: "critico-t311" });
  await transitionTask(root, "T-9106", "concluida", { reason: "conformidade atestada", ator: "integrador-t311" });
  const r = marcarSemDesfecho("OP-9106", { motivo: "T-9106 respondeu outra pergunta que nao a desta OP", tarefa: "T-9106", papel: "revisor-integrador", raiz });
  assert.equal(r.estado, "sem_desfecho");
  assert.match(historiaDe(op), /T-9106 chegou a 'concluida' sem resolver OP-9106/);
});

test("T-311/OP-670: a regra mora nos tres lugares de norma (DEC-013), e os dois arquivos fundidos nao existem mais", () => {
  const ler = (...partes) => fs.readFileSync(path.join(RAIZ_DO_PROJETO, ...partes), "utf8");
  const fluxo = ler("research", "governanca", "FLUXO.md");
  assert.doesNotMatch(fluxo, /faixa `falhou`\/`cancelada`: em aberto|segue sem\s+decisão/, "FLUXO.md nao pode continuar dizendo que a faixa esta sem decisao");
  assert.match(fluxo, /Faixa `falhou`\/`cancelada` — decidida pelo fluxo em 2026-11-28/);
  assert.match(fluxo, /DEC-009/, "FLUXO.md 7 aponta DEC-009 secao 4 como o ato que tirou a decisao do dono");
  assert.match(fluxo, /--criterio-da-op/);
  // T-315 (OP-1028): ate T-311 a justificativa dizia "nao tem saida por ferramenta"; a saida passou a existir
  // (`sem_desfecho -> encerrada`, so do integrador, com artefato). O que o teste guarda e que a justificativa
  // nao volte a chamar `sem_desfecho` de reversivel nem de sem saida.
  assert.match(fluxo, /tem \*\*uma\*\* saída por ferramenta/, "a justificativa de 'na duvida, difere' tem de dizer que a saida existe e e uma so");
  assert.doesNotMatch(fluxo, /não tem saída por ferramenta/, "FLUXO.md nao pode voltar a dizer que sem_desfecho nao tem saida");
  assert.doesNotMatch(fluxo, /sem_desfecho` é reversível/);
  const decisoes = ler("research", "governanca", "DECISOES.md");
  const secao = decisoes.slice(decisoes.indexOf("## DEC-006"), decisoes.indexOf("## DEC-007"));
  assert.match(secao, /Nota de 2026-11-28/, "a secao DEC-006 recebe a nota datada");
  assert.match(secao, /decidir essa subfaixa ou escalar de novo/, "o que o texto de 2026-09-07 dizia fica citado");
  const papel = ler("research", "governanca", "papeis", "revisor-integrador.md");
  assert.match(papel, /--criterio-da-op/);
  assert.match(papel, /FLUXO\.md\]\] §7/);
  assert.doesNotMatch(papel, /tarefa `falhou` ou `cancelada` — o comando recusa, e a recusa está certa/);
  // DEC-013: norma so em AGENTS.md, FLUXO.md e papeis/. Os dois arquivos que T-311 editava em voo saem.
  for (const rel of [["research", "governanca", "DEC-006-oportunidade-sem-desfecho-ganha-estado-proprio.md"], ["research", "governanca", "protocolos", "oportunidades.md"]]) {
    assert.equal(fs.existsSync(path.join(RAIZ_DO_PROJETO, ...rel)), false, `${rel.join("/")} tem de ter sido fundido e apagado`);
  }
});

## research/testes/planejar.test.js

// research-meta
// id: research.testes.planejar
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-01
// atualizado_em: 2026-09-01
//
// Testes de `research/ferramentas/planejar.js` que nao cabem em `operacao.test.js` (5.099 linhas
// em 2026-09-01). Cada teste usa raiz temporaria e nunca escreve na fila real.
"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");

const { criar } = require("../ferramentas/planejar.js");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");

test("Z-033: marcarEmTarefa preserva o que ja existe sob '## Decisão' ao gravar a marca do planejador", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-planejar-z033-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  const arquivoOp = path.join(raiz, "OP-990-fixture.md");
  const decisaoRedigida = "Aceita: as duas medicoes conferem (21 bloqueadas; 14 atras de OP encerrada).";
  const notaFinal = "Nota posterior que tambem nao pode sumir.";
  fs.writeFileSync(arquivoOp, [
    "---",
    "id: OP-990",
    "tipo_documento: investigacao.oportunidade",
    "estado_documental: ativo",
    "autoria: Guilherme Farias Lima",
    "tipo: defeito",
    "estado: aberta",
    "criado_em: 2026-09-01",
    "atualizado_em: 2026-09-01",
    "---",
    "",
    "# OP-990 — fixture",
    "",
    "## Oportunidade",
    "",
    "uma frase falseavel",
    "",
    "## Decisão",
    "",
    decisaoRedigida,
    "",
    notaFinal,
    "",
  ].join("\n"), "utf8");
  try {
    const op = {
      id: "OP-990",
      tipo: "defeito",
      estado: "aberta",
      titulo: "fixture de Z-033",
      oportunidade: "uma frase falseavel",
      morte: "se a marca apagar o texto da decisao",
      // `marcarEmTarefa` resolve o arquivo por `path.join(PROJECT_ROOT, op.caminho)`, como
      // `lerOportunidades` o produz; a fixture fica fora do projeto e entra por caminho relativo.
      caminho: path.relative(PROJECT_ROOT, arquivoOp).split(path.sep).join("/"),
    };
    const r = await criar(op, { root, prioridade: 3, ator: "agente-teste" });
    assert.match(r.tarefa, /^T-\d+$/);
    const depois = fs.readFileSync(arquivoOp, "utf8");
    assert.match(depois, /^estado: em_tarefa$/m, "a OP e marcada em_tarefa");
    const iTitulo = depois.indexOf("## Decisão");
    const iMarca = depois.indexOf("**Aceita pelo planejador em");
    const iDecisao = depois.indexOf(decisaoRedigida);
    const iNota = depois.indexOf(notaFinal);
    assert(iMarca > iTitulo, "a marca fica abaixo do titulo");
    assert(iDecisao > iMarca, `a decisao redigida continua no arquivo, depois da marca:\n${depois}`);
    assert(iNota > iDecisao, "o resto do documento continua na mesma ordem");
    assert.equal(depois.indexOf("## Decisão", iTitulo + 1), -1, "o titulo nao e duplicado");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("Z-038: titulo '## Decisão' na ultima linha sem quebra final recebe a marca depois dele, nao antes do front matter", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-planejar-z038-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  const arquivoOp = path.join(raiz, "OP-992-fixture.md");
  fs.writeFileSync(arquivoOp, "---\nid: OP-992\nestado: aberta\natualizado_em: 2026-09-01\n---\n\n## Oportunidade\n\numa frase falseavel\n\n## Decisão", "utf8");
  try {
    await criar({
      id: "OP-992", tipo: "defeito", estado: "aberta", titulo: "fixture de Z-038",
      oportunidade: "uma frase falseavel", morte: "se a marca for parar antes do front matter",
      caminho: path.relative(PROJECT_ROOT, arquivoOp).split(path.sep).join("/"),
    }, { root, prioridade: 3, ator: "agente-teste" });
    const depois = fs.readFileSync(arquivoOp, "utf8");
    assert(depois.startsWith("---\nid: OP-992"), "o front matter continua na primeira linha:\n" + depois);
    assert(depois.indexOf("**Aceita pelo planejador em") > depois.indexOf("## Decisão"), "a marca vem depois do titulo");
    assert.match(depois, /## Decisão\n\n\*\*Aceita pelo planejador em/);
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("Z-033: sem titulo '## Decisão', a marca cria a secao no fim sem tocar o resto", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-planejar-z033b-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  const arquivoOp = path.join(raiz, "OP-991-fixture.md");
  const corpo = "## Oportunidade\n\numa frase falseavel\n\n## Busca de duplicata\n\nnada encontrado\n";
  fs.writeFileSync(arquivoOp, `---\nid: OP-991\nestado: aberta\natualizado_em: 2026-09-01\n---\n\n${corpo}`, "utf8");
  try {
    await criar({
      id: "OP-991", tipo: "defeito", estado: "aberta", titulo: "fixture b de Z-033",
      oportunidade: "uma frase falseavel", morte: "se apagar a busca de duplicata",
      caminho: path.relative(PROJECT_ROOT, arquivoOp).split(path.sep).join("/"),
    }, { root, prioridade: 3, ator: "agente-teste" });
    const depois = fs.readFileSync(arquivoOp, "utf8");
    assert(depois.includes("## Busca de duplicata\n\nnada encontrado"), "o corpo anterior sobrevive");
    assert(depois.lastIndexOf("## Decisão") > depois.indexOf("nada encontrado"), "a secao nova vai para o fim");
    assert.match(depois, /\*\*Aceita pelo planejador em/);
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("Z-060: o ator da triagem chega ao disco — carimbo da OP e entrada de historico — e criar() o exige", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-planejar-z060-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  const arquivoOp = path.join(raiz, "OP-993-fixture.md");
  const relativo = path.relative(PROJECT_ROOT, arquivoOp).split(path.sep).join("/");
  fs.writeFileSync(arquivoOp, [
    "---", "id: OP-993", "estado: aberta", "atualizado_em: 2026-09-07", "---", "",
    "# OP-993 — fixture", "", "## Oportunidade", "", "uma frase falseavel", "", "## Decisão", "",
  ].join("\n"), "utf8");
  // `appendHistory` recusa historico ausente, e e nele que a triagem passa a nomear o ator.
  fs.writeFileSync(arquivoOp.replace(/\.md$/, ".log.md"), [
    "---", "id: research.historico.op-993", "tipo_documento: operacao.historico_arquivo",
    "estado_documental: ativo", "autoria: Guilherme Farias Lima", "alvo: OP-993-fixture.md",
    "criado_em: 2026-09-07", "atualizado_em: 2026-09-07", "---", "",
    "# Histórico — OP-993-fixture.md", "", "## Entradas", "",
    "| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |",
    "|--:|------|-------|--------|--------------|--------|---------------|",
    "| 1 | 2026-09-07 | zelador | fixture | criacao | fixture de Z-060 | 000000000000 |", "",
  ].join("\n"), "utf8");
  const op = {
    id: "OP-993", tipo: "defeito", estado: "aberta", titulo: "fixture de Z-060",
    oportunidade: "uma frase falseavel", morte: "se a triagem nao nomear quem a fez",
    caminho: relativo,
  };
  try {
    await assert.rejects(
      () => criar({ ...op }, { root, prioridade: 3 }),
      /--ator obrigatorio/,
      "sem ator, criar() recusa em vez de gravar triagem anonima",
    );
    await criar(op, { root, prioridade: 3, ator: "agente-medidor" });
    const depois = fs.readFileSync(arquivoOp, "utf8");
    assert.match(depois, /\*\*Aceita pelo planejador em \d{4}-\d{2}-\d{2} por `agente-medidor`\.\*\*/, depois);
    // O rastro que `evidencias/oportunidade-em-tarefa-sem-desfecho.js` le nao pode ter mudado.
    assert.match(depois, /Encaminhada para `T-\d{3,}`/);
    const log = fs.readFileSync(arquivoOp.replace(/\.md$/, ".log.md"), "utf8");
    assert.match(log, /triada por agente-medidor/, log);
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

## test/run.js

#!/usr/bin/env node
// Runner da suite. Existe por um motivo so: a lista de arquivos de teste incluia tres que
// moram DENTRO de `legacy/labs/_governanca/tests/`, e `node --test` nao carrega arquivo que
// nao existe — entao apagar a pasta legada quebrava `npm test` por ausencia de arquivo, nao
// por regressao. Registrado em `OP-414`.
//
// A regra aqui e estreita de proposito: so pula arquivo que NAO EXISTE, e diz em voz alta
// quais pulou. Teste que existe e falha continua reprovando. Silenciar falha seria trocar um
// portao por um enfeite.
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const { spawnSync } = require("node:child_process");

const RAIZ = path.resolve(__dirname, "..");

const ARQUIVOS = [
  "research/testes/nucleo.test.js",
  "research/testes/operacao.test.js",
  "research/testes/zeladoria.test.js",
  "research/testes/planejar.test.js",
  "research/testes/painel.test.js",
  "research/testes/rag-piloto.test.js",
  "research/testes/busca-literal.test.js",
  "research/testes/sobrepor-nota.test.js",
  "research/testes/montar-contexto.test.js",
  "research/testes/portao-precedencia-comparadores.test.js",
  "research/testes/corpus-semantico.test.js",
  "research/testes/catraca-normativa.test.js",
  "research/testes/linhagem-rotulo.test.js",
  "research/testes/aresta-contexto-pronto-executando.test.js",
  "research/testes/fontes-externas-raiz.test.js",
  "research/testes/guardas-superficie.test.js",
  "research/testes/claims-nativos.test.js",
  "research/testes/frente-cientifica.test.js",
  "research/testes/revisao-critica-indice.test.js",
  "research/testes/oportunidades-faixa-falhou-cancelada.test.js",
  "research/testes/oportunidades-saida-sem-desfecho.test.js",
  "research/testes/verificacao-formal.test.js",
  // Codigo VIVO, e por isso rodam sempre. Estiveram em DEPENDEM_DO_LEGADO ate 2026-08-26 so
  // porque liam entradas de `legacy/`; as entradas que importam foram preservadas em
  // `fontes-legadas/`, e o unico teste sem substituto se pula sozinho dizendo por que.
  "test/brain-file-backend.test.js",
  "test/registry-parser.test.js",
];

// Arquivos cujo OBJETO de teste vive dentro de `legacy/`. Enquanto a pasta existir eles rodam
// normalmente e reprovam como qualquer outro; quando ela sair, saem junto, porque nao sobra o
// que exercitar. A lista e explicita para que a dependencia fique declarada em vez de virar
// falha misteriosa no dia da exclusao.
//
// - os tres de `_governanca/tests` moram dentro da pasta e testam `lease-lock.js` e
//   `ledger-operacional.js`, que so existem la, entao nao sobra o que exercitar.
//
// `brain-file-backend` e `registry-parser` SAIRAM desta lista em 2026-08-26. Os 15 testes
// exercitam codigo VIVO (`brain.js`, `lib/registry-parser.js`) e nao o legado; estavam aqui
// so porque liam entradas de `legacy/`. Medido: `brain/REGISTRY.md` foi preservado em
// `fontes-legadas/` e `caminhoLegado` o encontra; `legacy/data/` nunca existe num clone limpo
// e o teste ja tratava a ausencia como a forma FORTE da garantia. Sobra um unico teste preso
// a uma CLI legada, e ele se pula sozinho dizendo por que.
//
// Deixa-los aqui custava 15 testes de codigo vivo no dia da exclusao — que e exatamente o
// tipo de perda silenciosa que o programa de exclusao existe para nao cometer.
const DEPENDEM_DO_LEGADO = [
  "legacy/labs/_governanca/tests/lease-lock.test.js",
  "legacy/labs/_governanca/tests/ledger-operacional.test.js",
  "legacy/labs/_governanca/tests/template_contract.test.js",
];

const legadoPresente = fs.existsSync(path.join(RAIZ, "legacy"));
const candidatos = legadoPresente ? [...ARQUIVOS, ...DEPENDEM_DO_LEGADO] : ARQUIVOS;

const presentes = candidatos.filter((rel) => fs.existsSync(path.join(RAIZ, rel)));
const ausentes = candidatos.filter((rel) => !presentes.includes(rel));

if (!legadoPresente) {
  console.log(`[suite] \`legacy/\` ausente: ${DEPENDEM_DO_LEGADO.length} arquivo(s) cujo objeto de teste vive la nao foram executados:`);
  for (const rel of DEPENDEM_DO_LEGADO) console.log(`  - ${rel}`);
}

if (ausentes.length) {
  console.log(`[suite] ${ausentes.length} arquivo(s) de teste ausente(s), pulados:`);
  for (const rel of ausentes) console.log(`  - ${rel}`);
}

if (!presentes.length) {
  console.error("[suite] nenhum arquivo de teste encontrado");
  process.exit(1);
}

// A SUITE NAO PUBLICA ESTADO. Medido em 2026-08-26, por reproducao dupla: `zeladoria.js`
// resolvia o destino da projecao por constante de modulo e escrevia em
// `research/projecoes/fila-zeladoria.md` seja qual for a raiz — entao a fixture de teste `Z-001`
// era publicada por cima da fila real a cada `npm test`, e o autocommit deste repositorio ja
// absorveu mudanca acidental como rotina duas vezes (`OP-113`, `OP-170`). Projecao divergente e
// DEFEITO pelo `MANIFESTO.md` §4.
//
// O conserto ficou em `zeladoria.js` (F11). Este portao e outra coisa: ele nao sabe nada sobre
// zeladoria, e por isso o PROXIMO vazamento — de qualquer ferramenta que escreva aqui — nasce
// vermelho em vez de silencioso. Selo de conteudo, nao de mtime: reescrever o mesmo byte nao e
// vazamento, e mtime muda sem que nada mude.
const PROJECOES = path.join(RAIZ, "research", "projecoes");

function selarProjecoes() {
  const selo = new Map();
  if (!fs.existsSync(PROJECOES)) return selo;
  for (const nome of fs.readdirSync(PROJECOES).sort()) {
    const arquivo = path.join(PROJECOES, nome);
    if (!fs.statSync(arquivo).isFile()) continue;
    selo.set(nome, crypto.createHash("sha256").update(fs.readFileSync(arquivo)).digest("hex"));
  }
  return selo;
}

const seloAntes = selarProjecoes();
const r = spawnSync(process.execPath, ["--test", ...presentes], { cwd: RAIZ, stdio: "inherit" });
const seloDepois = selarProjecoes();

const mexidas = [...new Set([...seloAntes.keys(), ...seloDepois.keys()])]
  .filter((nome) => seloAntes.get(nome) !== seloDepois.get(nome)).sort();

if (mexidas.length) {
  console.error(`[suite] ${mexidas.length} projecao(oes) mudaram DURANTE a suite. Teste nao publica estado do repositorio:`);
  for (const nome of mexidas) {
    const como = !seloAntes.has(nome) ? "criada" : (!seloDepois.has(nome) ? "apagada" : "reescrita");
    console.error(`  - research/projecoes/${nome}  (${como})`);
  }
  console.error("[suite] leia o diff antes de mexer em codigo. Duas causas possiveis, e so uma e defeito:");
  console.error("[suite]   1. a ferramenta resolve o destino por constante e ignora a raiz que recebeu — e o defeito F11");
  console.error("[suite]      de `research/ferramentas/zeladoria.js`; conserte igual, e nos testes passe `--saida` para a raiz descartavel.");
  console.error("[suite]   2. outro agente regenerou a projecao de verdade enquanto a suite rodava — falso positivo, nao mude nada.");
  console.error("[suite] restaure com: git checkout -- research/projecoes/");
  process.exit(1);
}

process.exit(r.status === null ? 1 : r.status);

## package.json

{
  "name": "primos",
  "version": "1.0.0",
  "private": true,
  "description": "Tabela e grafico da acumulacao da coluna total_inf para numeros primos.",
  "scripts": {
    "test": "node test/run.js",
    "research:validate": "node research/ferramentas/validar.js",
    "research:superficies": "node research/ferramentas/guardas-superficie.js",
    "research:preflight": "npm run research:validate && npm run research:superficies && npm run research:testes-quorum",
    "research:testes-quorum": "node --test --test-name-pattern=\"T-196|DEC-014|T-313|T-314|T-317|o quorum conta\" research/testes/catraca-normativa.test.js research/testes/linhagem-rotulo.test.js",
    "research:task": "node research/ferramentas/tarefas.js",
    "research:despertar": "node research/ferramentas/despertar.js",
    "research:planejar": "node research/ferramentas/planejar.js",
    "research:labs": "node research/ferramentas/labs.js",
    "research:propor": "node research/ferramentas/propor.js",
    "research:retrospectiva": "node research/ferramentas/retrospectiva.js",
    "research:fila": "node research/ferramentas/tarefas.js list --root research/tarefas",
    "research:revisao": "node research/ferramentas/revisao-critica.js",
    "research:buscar": "node research/ferramentas/busca-literal.js",
    "research:corpus:index": "node research/ferramentas/indexar-corpus.js",
    "research:corpus:buscar": "node research/ferramentas/buscar-corpus.js",
    "research:corpus:hibrido": "node research/ferramentas/hibrido.js",
    "research:context": "node research/ferramentas/montar-contexto.js",
    "research:context:e2e": "node research/ferramentas/benchmark-contexto-ponta-a-ponta.js",
    "research:historico": "node research/ferramentas/historico.js",
    "research:oportunidade": "node research/ferramentas/oportunidades.js",
    "research:zeladoria": "node research/ferramentas/zeladoria.js",
    "research:painel": "node research/ferramentas/painel/servidor.js",
    "research:project": "node research/ferramentas/projetar.js",
    "research:rag": "node research/ferramentas/rag-piloto.js",
    "research:rag:auto": "node research/ferramentas/rag-orquestrador-local.js",
    "research:rag:benchmark": "node research/ferramentas/benchmark-rag-piloto.js",
    "research:rag:index": "node research/ferramentas/rag-piloto.js indexar",
    "research:rag:stress": "node research/ferramentas/benchmark-rag-complexo.js",
    "research:search:benchmark": "node research/ferramentas/benchmark-busca-contexto.js",
    "research:migrate": "node research/ferramentas/migrar.js",
    "legado:registry": "node lib/legado-cmd.js legacy/scripts/validate_registry.js",
    "legado:audit": "node lib/legado-cmd.js legacy/scripts/audit.js",
    "legado:operacao": "node lib/legado-cmd.js legacy/labs/_governanca/ferramentas/verificar-ledgers.js",
    "legado:verificar": "node lib/legado-cmd.js legacy/labs/_governanca/ferramentas/verificar-loop.js",
    "legado:contradicoes": "node lib/legado-cmd.js legacy/labs/_governanca/ferramentas/detectar-contradicoes.js",
    "legado:preflight": "npm run legado:registry && npm run legado:operacao && npm run legado:audit && npm run legado:verificar && npm run legado:contradicoes",
    "legado:mertens-export": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-exportar-sequencia.js",
    "legado:mertens-analyze": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-analisar-sequencia.js",
    "legado:mertens-cycle": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-ciclo.js",
    "legado:mertens-second-order": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-ajustar-segunda-ordem.js",
    "legado:mertens-veredito": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-veredito.js",
    "legado:mertens-oraculo": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-oraculo-exato.js",
    "legado:mertens-nulos": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-gerar-nulos.js",
    "legado:mertens-confirmar": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-confirmar-preditor.js",
    "lean:preparar": "node lean/scripts/lean.js preparar",
    "lean:build": "node lean/scripts/lean.js build",
    "lean:verificar": "node lean/scripts/lean.js verificar",
    "lean:controle": "node lean/scripts/lean.js controle",
    "lean:inventario": "node lean/scripts/lean.js inventario",
    "start": "node server.js",
    "table": "node gerar-tabela.js"
  }
}

## research/oportunidades/OP-827-op-408-esta-aceita-com-o-criterio-de-morte-disparado-pela-le.md

---
id: OP-827
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: em_tarefa
origem: T-217 (agente-3, zelador, 2026-10-04), passo (3) das Instrucoes; Z-091 item OP-408
papel_alvo: planejador
criado_em: 2026-10-04
atualizado_em: 2026-12-09
---

# OP-827 — OP-408 esta aceita com o criterio de morte disparado pela letra (nota de planejador-g1 de 2026-10-02) e nao tem rotulo verdadeiro: o protocolo de oportunidades secao 5 nao tem aresta aceita -> recusada, e encerrada afirma que algo a resolveu; o texto de T-217 (aceita -> encerrada pelo revisor-integrador) nao resolve este caso e o veda

## Oportunidade

Decidir, como norma de nivel 2, qual rotulo recebe oportunidade `aceita` cujo criterio de morte disparou depois do aceite (caso concreto: `OP-408`), e por qual aresta. Hoje `research/governanca/protocolos/oportunidades.md` secao 5 so tem `aberta -> recusada`; `grep -m1 '^estado:'` em `OP-408` devolve `aceita` (2026-10-04), e a nota de `planejador-g1` na Decisao dela (linha 105-109 por `grep -n "Nota do planejador|encerramento formal"`) le o criterio pela letra como *abandonada* e diz que o protocolo nao tem `aceita -> recusada`.

## Por que vale

`T-217` escreveu `aceita -> encerrada` (revisor-integrador, tres provas) e vedou expressamente usar `encerrada` para oportunidade que nada resolveu. Sem esta decisao, `OP-408` fica `aceita` para sempre e a triagem seguinte a le como trabalho pendente; e `OP-810`, que depende dela, so encerra apontando uma nota, nao um desfecho de `OP-408`.

## Custo estimado

Uma ou duas linhas em `oportunidades.md` secao 5 e no papel que receber o ato; caro porque e norma de nivel 2 (`DEC-010`): tarefa com tres atores distintos. Possivelmente toca `research/ferramentas/oportunidades.js` se a aresta precisar de comando (nivel 1, tarefa propria).

## Critério de morte

Morre se `grep -n -i "aceita.*recusad|recusada.*aceita" research/governanca/protocolos/oportunidades.md research/governanca/papeis/*.md` achar texto vigente que ja de rotulo a oportunidade aceita cujo criterio de morte disparou (em 2026-10-04 o grep devolve 4 linhas: `oportunidades.md:98`, que e a decisao do planejador sobre oportunidade `aberta`, e `oportunidades.md:111` e `revisor-integrador.md:99,127`, escritas por T-217 e que declaram o vao; nenhuma das quatro da o rotulo); ou se, relido o criterio de `OP-408` por comando sobre a remontagem de `T-072`, o diff NAO tocar a definicao do achado (entao o criterio nao disparou e `OP-408` nao e caso desta).

## Busca de duplicata

`grep -l -E "aceita -> recusada|aceita → recusada" research/oportunidades/OP-*.md research/zeladoria/Z-*.md` (2026-10-04, sem `.log.md`) acha so `OP-408` e `Z-091`, que registram o vao sem pedir a decisao. Sem duplicata.

## Decisão

**Aceita pelo planejador em 2026-12-09 por `planejador-orq1209`.** Encaminhada para `T-327`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
