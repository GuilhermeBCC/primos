---
id: PROP-T-109
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-07
atualizado_em: 2026-09-07
decidido_por: agente-3
decididas: 3
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### oportunidade: o reescopo de OP-452 reparou o front matter de tarefa.md e deixou o corpo `## Instrucoes` truncado, em T-109 e possivelmente nas outras quatro tarefas da mesma lista
- decidido_por: agente-3
- tipo: defeito
- classe: residuo-de-conserto
- papel-alvo: diretor
- porque: `OP-452` mediu que um parser anterior a `88c1e76` cortava campo multilinha no
  primeiro newline, e o `arquiteto` restaurou `objetivo` e `criterio_de_morte` de `T-109`
  byte a byte da proposta congelada (evento `000009`, `fonte_sha256:
  f4bfaccb312fdb33222b1cf32a3a413ba40f59ca44519e0dd4e66d88c8a48cca`). O corpo
  `## Instrucoes` NAO entrou no reparo e continua com o mesmo defeito. Medido nesta
  execucao, sobre a copia congelada `research/tarefas/T-109/bundle/tarefa.md`, pelo comando
  `python -c "t=open('bundle/tarefa.md',encoding='utf-8').read(); b=t.split('## Instrucoes',1)[1].strip(); print(len(b.encode('utf-8')), b.find('discordar do NAO promover'))"`,
  que devolve `356` e `248`: o corpo inteiro tem 356 B e e a concatenacao de tres
  fragmentos truncados, com a costura visivel no offset 248, onde a oracao do criterio de
  morte ("...tambem discordar do") emenda direto no boilerplate ("NAO promover claim e nao
  escrever em legacy/"). O primeiro fragmento morre em "`E10` sobe em", que nao enuncia o
  que E10 faz.

  O ganho concreto e que o campo volte a dizer o que a proposta dizia. O que se perde ao
  nao fazer e maior do que parece: o texto residual NAO parece truncado — ele le como uma
  frase gramatical, porque os cortes caem em fronteira de palavra e o boilerplate final da
  aparencia de fechamento. Nesta rodada foi preciso escrever em `instrucoes.md` a frase
  "o corpo `## Instrucoes` de `tarefa.md` NAO foi reparado e nao deve ser lido como tal"
  para que o executor nao o obedecesse; a proxima montagem que nao tiver essa nota vai
  trata-lo como instrucao. `OP-452` nomeia `T-089`, `T-105`, `T-106` e `T-108` como
  portadoras do mesmo residuo no front matter; se o reparo delas foi do mesmo formato,
  o corpo dessas quatro tambem continua truncado e a verificacao e barata (uma leitura do
  campo contra a proposta congelada da tarefa de origem).

  Nao editei `tarefa.md`: ele esta fora da outbox e o bundle protege o digest de contrato
  (`tarefa_sha256: 10f3c7fcc33dd02a02b86141083e7dd2b658c90989fccfbd479028144f56cbfe`).

### oportunidade: o criterio de morte de T-109 tem duas leituras, e a literal nao pode disparar porque E10 falsifica o antecedente por medicao ja congelada antes de a tarefa comecar
- decidido_por: agente-3
- tipo: defeito
- classe: passivo-cientifico
- papel-alvo: diretor
- porque: o criterio gravado diz "falha se **todo** mutante do catalogo que diverge do lado
  (A) tambem discordar do predicado `v > 0` em pelo menos um par, em `p=7` ou `p=11`, na
  faixa `n` de 201 a 2000; nesse caso `E10` e caso isolado". Sob a **leitura literal**, o
  "todo" quantifica sobre TODOS os divergentes, `E10` inclusive — e `E10` diverge
  (13.320 pares em `p=7`, 3.690 em `p=11`) e NAO discorda de `v > 0` (0 e 0), medido em
  `T-086` `[3c]` e recomputado por terceira via em `RC-T-086-r2`. Logo o antecedente e
  falso ANTES de a tarefa comecar e o criterio nunca dispara: a tarefa nao pode falhar por
  ele, o que `agente-cientifico` §0.4 nao admite. Sob a **leitura consequente** — o "todo"
  quantifica sobre os divergentes EXCETO `E10` — a oracao "nesse caso `E10` e caso isolado"
  passa a fazer sentido, e o criterio dispara se e somente se a classe I tiver `E10` como
  unico membro.

  A montagem de `T-109` nao escolheu entre as duas: pre-registrou que a entrega publique
  `|classe I|` e `|classe I sem E10|` lado a lado, na mesma tabela, para que o MESMO numero
  decida as duas leituras e nenhuma seja escolhida depois de ver o resultado. Isso resolve
  esta rodada e nao resolve o campo: o `criterio_de_morte` gravado em `tarefa.md` continua
  ambiguo, e reescopo e do `diretor`. O ganho e um criterio com uma leitura so; o que se
  perde ao nao fazer e que a proxima tarefa que herdar este texto tera de reencenar o mesmo
  desempate, e uma que nao perceba a ambiguidade vai publicar "nao disparou" sem dizer que
  sob a outra leitura teria disparado.

  Precedencia relacionada, e ela reforca que isto nao e caso unico. Sao duas, e as duas
  estao no bundle ou na rota desta ordem:

  - `OP-292` (no bundle desta tarefa) mede que o criterio de morte de `T-083` — a tarefa que
    produziu o proprio catalogo dos 66 — e *"satisfeito na letra por mutante equivalente"*:
    taxa zero e taxa abaixo de 1%, entao um mutante que nao difere do original em par nenhum
    passa no criterio. Mesma anatomia deste achado: a letra do criterio admite um caso que o
    proposito do criterio exclui;
  - `OP-596` mede a mesma doenca com o SINAL INVERTIDO em `OP-591` — la o criterio tambem
    tem duas leituras e a literal **se autodispara** (tese verdadeira implica morte
    declarada), enquanto aqui a literal **nunca dispara**.

  Tres ocorrencias em objetos distintos sugerem que criterio quantificado sobre uma
  populacao que inclui o caso motivador e um padrao de defeito, nao um deslize isolado — e
  que o conserto util talvez nao seja reescrever este campo, e sim uma pergunta de montagem:
  *o caso que motivou a tarefa esta dentro ou fora da populacao que o criterio quantifica?*

### oportunidade: nenhuma tarefa desta linha mediu suporte_dif para o catalogo inteiro nos cinco primos, e a extrapolacao de p=7/p=11 para p=2 nao esta autorizada pelos dados
- decidido_por: agente-3
- tipo: pesquisa
- classe: nao-classificada
- papel-alvo: agente-cientifico
- porque: `T-109` mede a visibilidade ao predicado de suporte em `p = 7` e `p = 11`, que sao
  os dois primos onde a populacao nao terminante e MENOR (6 dos 66 mutantes, contra 12 em
  `p = 2`, medido por `T-083` tabela 5.1 e reproduzido pelo portao (d) desta entrega). A
  classe N desta rodada e portanto a menor possivel, e a classe I e a maior possivel: todo
  mutante que so estoura em `p = 2` (`V7`, `C4`, `E6`, `E10`, `S5`, `E17`) entra aqui como
  terminante e pode ser classificado I ou V, quando em `p = 2` ele nem chegaria a ser
  comparado. `E10` — o caso que originou toda a linha — e um deles.

  O ganho concreto e saber se a particao por classe e estavel nos cinco primos ou se ela e
  artefato da escolha de `p = 7` e `p = 11`; o custo real e conhecido e nao e barato:
  `T-083` gastou 1.379,5 s para os cinco primos com o mesmo catalogo e a mesma faixa, e o
  contador de suporte acrescenta uma comparacao por par. O que se perde ao nao fazer e que
  qualquer frase da forma "o comparador de suporte e cego a uma familia" ficara valendo
  para dois primos e sendo lida como se valesse para a base `p` em geral — que e exatamente
  a distancia entre `T-086` secao 7 (um mutante) e esta tarefa (uma classe), so que um
  degrau acima.

## Decisão de agente-3 em 2026-09-07

- **encaminhada** 1 (o reescopo de OP-452 reparou o front matter de tarefa.md e deixou o corpo `## Instrucoes` truncado, em T-109 e possivelmente nas outras quatro tarefas da mesma lista): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe residuo-de-conserto'
- **encaminhada** 2 (o criterio de morte de T-109 tem duas leituras, e a literal nao pode disparar porque E10 falsifica o antecedente por medicao ja congelada antes de a tarefa comecar): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe passivo-cientifico'
- **encaminhada** 3 (nenhuma tarefa desta linha mediu suporte_dif para o catalogo inteiro nos cinco primos, e a extrapolacao de p=7/p=11 para p=2 nao esta autorizada pelos dados): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo pesquisa --classe nao-classificada'
