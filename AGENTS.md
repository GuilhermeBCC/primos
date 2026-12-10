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

- **O conteúdo declarado vive em `fontes/fontes-legadas/`**: as 547 origens que o manifesto
  `research/migracao/propriedade.md` declara, em cópia byte a byte (mesmo `sha256`, conferido
  pelo portão). A pasta `fontes/` reúne as raízes de fonte — `fontes/fontes-legadas/` e as cópias
  congeladas `fontes/fontes-tNNN/` (`FLUXO.md` §10) —, que até `T-328` ficavam soltas na raiz do
  repositório. O conteúdo legado que o manifesto declara
  continua autoritativo enquanto a entidade estiver em fase `legado`, `preparada` ou `validada`;
  só `migrada` transfere a autoridade (`FLUXO.md` §11). Consulte o manifesto antes de ler ou
  escrever.
- **`fontes/fontes-legadas/` não é área de trabalho.** Ninguém escreve lá.
- **Só o declarado está lá.** Documento ausente de `fontes/fontes-legadas/` não significa documento
  inexistente: significa **não declarado**. Varredura que precisava da árvore inteira recusa
  (`auditar-escala.js` sai com `2`), e `brain.js` avisa que `/api/brain/*` responde lista
  incompleta.
- **O que saiu e não volta por `git checkout`** — binários, instâncias SAT regeneráveis, pools
  de busca, artefatos de LaTeX e o clone `CUDACyclone` — não era conhecimento; o clone e um
  bundle `--all` do repositório estão em `../primos-backups/`.
- **Em código, nunca escreva a raiz à mão** (`OP-317`): resolva por `lib/legado.js`. Para
  **ler** agora, `caminhoLegado`; para **gravar** caminho que fica no disco (manifesto,
  dossiê, ledger), `relativoLegado`, que devolve a raiz durável `fontes/fontes-legadas/`.
- **Em documento**, caminho novo usa `fontes/fontes-legadas/`, e wikilink para lá resolve — por
  exemplo [[fontes/fontes-legadas/brain/REGISTRY.md]].
- **O nome antigo continua resolvendo, e não se reescreve.** Citação a `fontes-legadas/x` ou a
  `fontes-tNNN/x` — wikilink, `origem_legada` do ledger, `alvo` de sidecar, caminho em manifesto —
  é lida por `lib/legado.js` (`resolverCompat`): o caminho como está escrito e, se não existe, o mesmo com
  o prefixo `fontes/`. Registro histórico datado (`research/tarefas/*/bundle`, eventos, pareceres)
  não é editado (§2.4). A compatibilidade vale para quem passa por `lib/legado.js`; comando de shell ou
  script que monta o caminho antigo à mão não é coberto. O que `T-328` não cobre está em
  `research/tarefas/T-328/outbox/resultado.md`.

---

> Uma ideia só vira avanço quando sobrevive à validação.
> Antes de defender uma hipótese, tente refutá-la.
