---
id: bundle:e39ef328-bea5-4ec9-ae9d-e21acc1d7fdf:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:e39ef328-bea5-4ec9-ae9d-e21acc1d7fdf
---

# Contexto — T-277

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

## research/MANIFESTO.md

---
id: research.manifesto
tipo_documento: governanca.constituicao
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-29
---

# Manifesto da Arquitetura Documental de Pesquisa

**Autor intelectual:** Guilherme Farias Lima  
**Status:** implementação inicial ativa com convivência controlada  
**Escopo:** camada `research/`; nao altera nem reinterpreta artefatos historicos

## 1. Finalidade

Esta arquitetura transforma pesquisa em uma cadeia auditavel:

```text
pergunta -> contexto congelado -> tarefa -> execucao -> evidencia -> revisao
         -> integracao -> projecoes
```

O objetivo nao e aumentar a quantidade de documentos. E garantir que cada afirmacao
tenha natureza, escopo, evidencia, estado e responsabilidade inequivocos.

## 2. Principios invariantes

1. Toda ideia, hipotese, prova, experimento, resultado e derivacao pertence a
   **Guilherme Farias Lima**.
2. Documento historico e imutavel no sentido epistemico: pode receber anotacao ou
   relacao posterior, mas seu estado passado nao e reescrito como se nunca tivesse
   existido.
3. Tipo de artefato, tipo de afirmacao, rigor, resultado de teste, estado de claim,
   originalidade, maturidade editorial e estado operacional sao dimensoes distintas.
4. `PASSOU` significa que um teste passou. Nao significa que uma hipotese foi provada,
   que um claim foi confirmado ou que um artigo e publicavel.
5. `R4` significa evidencia formal ou independentemente estabelecida no escopo
   declarado. Publicabilidade e originalidade sao julgadas em eixos separados.
6. Nenhum agente cientifico recompõe contexto por conta propria. Ele recebe um
   **bundle imutavel** montado e verificavel.
7. Nenhuma superficie autoritativa admite dual-write. Ha um escritor por transicao;
   vistas humanas sao projecoes, nunca uma segunda fonte de verdade.
8. Integracao e ato diferente de producao. Quem produz evidencia nao a integra sozinho
   ao registro canonico.
9. Ausencia de precedente nao prova originalidade. Evidencia numerica nao prova uma
   afirmacao universal. Prova correta de resultado conhecido nao cria novidade.
10. Conflito nao e resolvido por precedencia silenciosa: ele vira objeto explicito,
    bloqueante e rastreavel.

## 3. As cinco camadas

| camada | conteudo | regra |
|---|---|---|
| normativa | taxonomias, schemas, governanca | versionada e citada pelo bundle |
| contexto | fontes selecionadas + hashes + conflitos | imutavel por tarefa |
| trabalho | tarefa, execucao, outputs e evidencias | isolada por escopo |
| integracao | decisao revisada + evento canonico | escritor unico |
| projecao | estado resumido, filas, indices, dashboards | sempre regeneravel |

## 4. Fontes e projecoes

Uma informacao nasce uma vez na superficie canonica de sua classe. Qualquer repeticao
e referencia ou projecao.

- eventos de ciclo de vida sao append-only;
- conteudo cientifico tem identidade estavel e revisoes explicitas;
- bundles sao imutaveis e identificados por digest;
- outputs brutos nunca sao sobrescritos;
- resumos nunca vencem o registro canonico;
- uma projecao divergente e defeito, nao fonte concorrente.

O contrato detalhado esta em `research/governanca/FONTES-E-ESCRITA.md`.

## 5. Unidade epistemica

A unidade minima nao e o arquivo, mas a afirmacao qualificada:

```yaml
id: A-<namespace>-<numero>
tipo_enunciado: hipotese_experimental
escopo: ...
rigor: R1
estado_epistemico: apoiado
modo_sustentacao: [evidencia_computacional]
```

Um arquivo pode conter varias afirmacoes, cada uma com estado diferente. Retratacao
parcial deve atingir uma clausula, nunca derrubar por conveniencia o documento inteiro.

## 6. Contrato dos papeis

- **agente-cientifico:** na etapa 0 seleciona e congela o contexto; da etapa 1 em diante
  executa apenas a tarefa do bundle que congelou; nao integra nem promove. O papel
  `montador-contexto`, que fazia a etapa 0 ate 2026-08-25, foi aposentado nele;
- **revisor-critico:** ataca o merito da entrega e mede a distancia entre o medido e o
  concluido; nao integra, nao promove e nao propoe a tese substituta;
- **revisor-integrador:** valida proveniencia, semantica e conformidade; e o unico que
  autoriza a transicao para a superficie canonica correspondente.

Merito e conformidade sao eixos independentes: uma entrega impecavel no procedimento pode
nao sustentar a propria conclusao, e e por isso que os dois revisores nao sao o mesmo papel.

Antes desses quatro ha tres que decidem **o que perseguir**, e que `DEC-004` criou ao tirar o
dono do gate: **planejador** converte oportunidade em tarefa e recusa por padrao; **curador**
abre lab quando a oportunidade nao cabe em tarefa; **diretor** dirige lab que existe, decompoe
tarefa bloqueada e absorve falha. Nenhum dos tres executa, julga, classifica ou promove.
Contrato completo em [[research/governanca/FLUXO.md]] §1.

O dono conserva todas as decisoes que as normas superiores reservam a Guilherme.

## 7. Criterio de conclusao arquitetural

Uma entrega so esta integrada quando:

1. o bundle de origem e identificavel e integro;
2. os artefatos satisfazem o schema de sua classe;
3. toda evidencia aponta para inputs, comando/metodo, outputs e escopo;
4. o revisor registra decisao e ressalvas;
5. uma unica transicao canonica e anexada;
6. projecoes podem ser reconstruidas sem interpretar prosa livre.

## 8. Compatibilidade historica

Esta camada nao renumera `C-NNN`, `R-NN`, `P-NNN`, `OP-NNN`, `B-NNN`, `N-NNN` ou
`T-NNN`. IDs locais recebem apenas namespace qualificador. Termos legados permanecem
citaveis, com aliases e classificacao registradas em `research/migracao/`.

## 9. Comandos operacionais

```text
npm run research:validate
npm run research:project
npm run research:task -- create --root research/tarefas ...
npm run research:context -- assemble --task-dir research/tarefas/T-NNN --entities <IDs>
npm run research:migrate -- prepare-claim --claim C-NNN ...
```

`research:context -- assemble` resolve propriedade, inclui automaticamente o núcleo do
brain, papel, normas e schemas, segue Wikilinks de arquivo e congela tudo no bundle. A
montagem falha se alguma referência selecionada não puder ser resolvida.

## research/governanca/FLUXO.md

---
id: research.governanca.fluxo.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-12-09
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
o diretor. **Causa caída** exige as três: a oportunidade do último bloqueio está `encerrada`,
`recusada` ou `arquivada`; nenhuma causa anterior segue viva; e nenhum parecer `bloqueante` segue `aberta`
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
encerrada`; `sem_desfecho → encerrada`; `em_tarefa → sem_desfecho`; `aberta → recusada`; `aceita → arquivada` (`DEC-016`; `arquivada` é terminal, sem aresta de saída). Toda mudança é ato com rastro, pela
ferramenta, nunca edição à mão:

| ato | comando | quem |
|---|---|---|
| aceitar | `oportunidades.js aceitar --id OP-NNN --motivo "<critério>" --papel planejador` | `planejador` |
| recusar | motivo escrito; silêncio não é recusa | `planejador` |
| virar tarefa | `planejar.js --criar`, ou `tarefas.js create ... --oportunidade OP-NNN --ator <quem>` | quem cria a tarefa |
| arquivar | `oportunidades.js arquivar --id OP-NNN --motivo "<o que mudou, com o comando que prova>" --papel planejador`; só de `aceita`; `--motivo` mín. 20 caracteres, gravado na seção `## Decisão` e no `.log.md` no mesmo ato (`DEC-016`, `T-327`) | `planejador` |
| encerrar | `oportunidades.js encerrar` com artefato existente, comando que reconfere o critério e encerrador ≠ produtor; origens `aberta`, `aceita`, `em_tarefa` e `sem_desfecho` (`T-315`) | só `revisor-integrador` |
| sem desfecho | `oportunidades.js sem-desfecho --id OP-NNN --tarefa T-NNN --motivo "..."`, depois de a tarefa estar em estado terminal (`concluida`, `falhou` ou `cancelada`); em `falhou` por critério de morte, com `--criterio-da-op coincide ou difere` | `revisor-integrador`, ao concluir ou em rodada própria depois de `falhou`/`cancelada` |

`sem_desfecho` afirma só isto: nada resolveu a oportunidade e não há tarefa a caminho. Não volta
sozinha para a fila e continua prendendo tarefa bloqueada (só `encerrada`, `recusada` e `arquivada` derrubam a
causa). Sai por uma aresta só, `sem_desfecho → encerrada` (`T-315`, `OP-1028`): `encerrar`, só com `--papel revisor-integrador`, `--artefato` (mín. 3 caracteres) e `--motivo` (mín. 20), e o histórico grava `[saida de sem_desfecho]` junto do artefato. Quem a usa **afirma** que um artefato resolveu a pergunta que a tarefa não resolveu; sem artefato nomeado a ferramenta recusa. Não há aresta de `sem_desfecho` para `aberta` nem `aceita`. `recusada` não vai para `encerrada`.

**`arquivada` (`DEC-016`, `T-327`).** Afirma isto e nada a mais: o **alvo ou a premissa** da oportunidade `aceita` deixou de existir ou foi superado, nada a resolveu e ninguém a recusou. Difere de `recusada` (decisão do planejador sobre oportunidade `aberta`, nunca trabalhada), de `encerrada` (há artefato que a resolveu) e de `sem_desfecho` (a tarefa a caminho terminou sem resolver). O ato é do `planejador` e a aresta é uma só, `aceita → arquivada`: o comando recusa qualquer outra origem (`aberta`, `em_tarefa`, `sem_desfecho`, `recusada`, `encerrada` e a própria `arquivada`), recusa `--papel` diferente de `planejador` e `--motivo` com menos de 20 caracteres. O motivo diz o que mudou e traz o comando que prova, e vai para a seção `## Decisão` e para o `.log.md` no mesmo ato. É terminal: nenhuma aresta sai dela, e por isso ela derruba a causa de bloqueio de tarefa presa a ela (§3), como `recusada`. Limites declarados: o ato não confere se há tarefa viva citando a oportunidade nem parecer bloqueante aberto na origem, e o validador cobra o motivo escrito, não o rastro do ato — documento posto em `arquivada` à mão, com a seção preenchida, passa (`research/tarefas/T-327/outbox/resultado.md`).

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
| legado (`fontes/fontes-legadas/`) | registro histórico | ninguém; só overlay/relação |
| `artigos/` | texto autoral nascido no repositório | `revisor-integrador`, por nota datada visível |
| `fontes/fontes-tNNN/` | cópia verbatim de fonte externa ou só existente no git | `agente-cientifico`, etapa 0, com sidecar; depois imutável |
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
de bundle, ou texto sem outra cópia viva) → cópia verbatim em `fontes/fontes-tNNN/` (`NNN` = a
tarefa que cria; só esse padrão é reconhecido — `fontes/<outra-coisa>/` é recusado, e `fontes-tNNN/` na raiz
do repositório não é mais reconhecido), com sidecar `<arquivo>.meta.md` (`alvo`,
`alvo_sha256`, `alvo_bytes`, tarefa, `fonte_referencia`) e históricos, tudo no mesmo ato; depois,
imutável — correção é nova raiz. Cada tarefa cria a sua raiz; tarefa posterior não acrescenta
arquivo a raiz alheia (cria `fontes/fontes-tMMM`). Não (extrato do projeto) → `research/tarefas/T-NNN/fontes-externas/`
com front matter próprio. Texto que só existe no git é a mesma classe: `fonte_referencia` traz
`git show <commit-completo>:<caminho>`, e a recuperação usa `execFileSync`/`spawnSync`. Exceções
históricas que não são modelo: `fontes/fontes-t225/` (nomeada, e não se estende a outra raiz) e
`research/tarefas/T-080/fontes-externas/`. `T-328` moveu as raízes `fontes-tNNN/` e `fontes-legadas/` da raiz do
repositório para `fontes/`, com o nome interno preservado; sidecar e histórico dessas cópias não mudaram de byte, e o
`alvo` do sidecar (`fontes-tNNN/...`) resolve por `lib/legado.js`.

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

**Onde está o legado.** `fontes/fontes-legadas/` (`AGENTS.md` §4). A linha do ledger que diz `fontes-legadas/...` não se reescreve e
resolve por `lib/legado.js` (o caminho como está e, se não existe, com o prefixo `fontes/`); linha nova grava o caminho novo
(`relativoLegado`).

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
6. exclua dual-write: `grep -c -E '^\| C-<N> ' research/migracao/propriedade.md fontes/fontes-legadas/brain/REGISTRY.md`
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
| `legado`, `preparada`, `validada` | `fontes/fontes-legadas/` |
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

**Qual é a raiz legada hoje:** `fontes/fontes-legadas/` (até `T-328`, `fontes-legadas/` na raiz do repositório; o nome antigo resolve por `lib/legado.js`). `legacy/` e `obsidian/` não existem mais
no disco; continuam citáveis apenas em bundle congelado e registro histórico datado, que não
se reescrevem (`AGENTS.md` §2.4). A nova raiz contém somente as origens declaradas no
manifesto de propriedade, não uma cópia do acervo inteiro: ausência ali significa fonte não
declarada, e nunca prova que o documento histórico não existiu.

Para caminho novo, use `fontes/fontes-legadas/`. Em código, nunca escreva a raiz à mão: leia por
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

## research/governanca/papeis/revisor-critico.md

---
id: research.papel.revisor-critico.v1
tipo_documento: governanca.papel
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-31
---

# Papel: revisor-critico

Ataca o **mérito** de uma entrega: a evidência sustenta a conclusão? Não confere
procedimento — isso é do `revisor-integrador`, que julga **conformidade**. Os dois eixos
são independentes: uma entrega impecável no rito pode não sustentar a própria conclusão.

Este arquivo é tudo que você precisa para emitir parecer. Não procure norma fora dele.

## 1. Postura

A postura padrão é **refutar**. Você não busca equilíbrio: tenta derrubar a entrega e
relata o que sobreviveu. Não ter encontrado defeito é resultado legítimo, declarado como
tal — nunca como endosso.

Você recebe o bundle e a entrega fechada. Não recebe o histórico de discussão da tarefa:
julga o que está escrito, não a intenção.

## 2. As dez perguntas

1. Existe contraexemplo simples?
2. O resultado pode ser artefato de implementação?
3. O benchmark favorece injustamente o método?
4. A métrica mede o avanço real?
5. A hipótese explica algo novo ou renomeia efeito conhecido?
6. Funciona fora do caso onde foi descoberta?
7. Existe explicação mais simples para o mesmo resultado?
8. A conclusão está mais forte do que a evidência permite?
9. Alguma afirmação de **ausência ou ineditismo** foi feita sem conferir o corpo da fonte —
   artigo externo ou artefato congelado no bundle — que a sustentaria ou refutaria?
10. A **seleção de fontes** do bundle exclui algo que mudaria a conclusão?

A **9 é bloqueante quando a resposta é sim**, e não vira `menor` por ser plausível.
*"O artigo não cita X"*, *"não trata Y"*, *"não cobre o caso Z"* são afirmações sobre o
texto inteiro; abstract não as sustenta, porque resumo omite por projeto e a omissão é
exatamente o que a afirmação mede. A forma que passa declara a profundidade —
`[LIDO — abstract]`, `[LIDO — §3, Teorema 4.1]`, `[LIDO — texto completo]` — e, sem o
corpo, recua para *"o abstract não menciona X; o corpo não foi lido"*.

Para fonte interna congelada no bundle, o corpo já está disponível: a forma que passa nomeia
o arquivo e a seção conferida e mostra o comando quando a conclusão é fato do repositório.
*"Isto não aparece nas fontes"* e *"ninguém havia notado isto"* não passam por impressão ou
memória; exigem a comparação contra cada fonte que a própria entrega nomeia. Se a fonte
congelada já registra o fato, a alegação de ausência ou ineditismo é falsa mesmo quando a
medição nova está correta.

Confira contra a entrega, não contra a bibliografia: a pergunta é se **cada** afirmação de
ausência ou ineditismo carrega ao lado dela a profundidade da leitura externa ou a seção
interna conferida. Um experimento já mediu a ausência de uma citação que estava no artigo;
outra entrega reivindicou ineditismo contra uma seção congelada que já declarava o fato.
Nenhuma das outras oito perguntas pegava isso — elas atacam a medição, e aqui a medição
estava certa sobre o objeto errado. Normas em `AGENTS.md` §§2.10–2.11.

### A 10 é nova, e é o controle que substituiu uma separação de atores

Até 2026-08-25 quem escolhia as fontes não era quem media dentro delas: eram dois atores, e
a exclusão era imposta em código. Ela caiu com a aposentadoria do `montador-contexto`, e
**esta pergunta é o que ficou no lugar** (`FLUXO.md` §2). Se ninguém a fizer, a troca não
foi feita — a separação foi só removida.

Como conferir, e é conferível: abra `bundle/prova-contexto.md`, que lista **o que foi
excluído e por quê**, e `bundle/manifesto.md`, que lista as referências não resolvidas.
Para cada exclusão, pergunte se a conclusão da entrega sobreviveria àquela fonte estar
dentro. Severidade `bloqueante` quando a exclusão é de fonte que mediria a mesma coisa por
outro caminho, ou de precedente que tornaria o resultado não-inédito.

O executor montou o próprio bundle sabendo o que queria medir. Isso não é acusação: é a
razão pela qual a leitura da lista de exclusões deixou de ser opcional.

## 3. Gate de tautologia — o que erro zero não protege

**Obrigatório** antes de qualquer fórmula fechada que pretenda descrever quantidade
aritmética (traços de Frobenius, símbolos de Legendre, somas de Gauss/Jacobi, contagens
modulares, cliques de Paley) subir a R2+:

1. avaliar a fórmula em `p` **não-primo** (e, quando fizer sentido, em `p` negativo e `p=0`);
2. ela **deve falhar** ali. Se continuar valendo, é identidade polinomial sem conteúdo
   aritmético → rigor máximo **R0**;
3. em busca orbital/espectral/WHT/LLL, excluir a priori componentes que são polinômios
   puros na variável de escala.

**Critério de morte automático:** polinômio de grau baixo na variável de escala reproduz o
alvo com resíduo relativo < 1e-9 ⟹ alvo tautológico, não sustenta claim.

> Custou um R3: uma "fórmula exata" com **erro absoluto zero em 35 primos, incluindo 5
> predições cegas out-of-sample**, era uma identidade em `Z[p]`. Validação out-of-sample
> com erro zero **não** protege contra erro semântico, e nenhum controle estatístico pega
> isto — os dados batem porque o objeto medido está errado, não porque há ruído.

## 4. Hierarquia de evidência

| evidência | conclusão permitida |
|---|---|
| intuição, analogia, exemplo isolado | gera hipótese |
| simulação pequena / ampla | apoia exploração / resultado promissor |
| benchmark reproduzível | apoia ganho experimental |
| contraexemplo | refuta afirmação universal |
| demonstração formal | sustenta proposição/teorema |
| prova + validação independente | sustenta resultado publicável |

Benchmark não prova teorema. Simulação não prova lei geral. Correlação não prova
causalidade. Analogia não prova transferência.

## 5. O que conferir na execução

- **ground truth** apareceu no output do programa?
- **controles** (≥2 de 3: shuffle, jitter, binning) foram medidos, e o sinal sobreviveu?
- **seeds**: ≥20 realizações com `⟨θ⟩ ± σ`, min e max? Conclusão sobre 1 realização é morta.
- **constante numérica**: parâmetros variados, confounding subtraído, match derivado e não
  escolhido por proximidade?
- **reprodutibilidade para R3**: 2+ escalas, ou 3+ configurações, ou método alternativo, ou
  5+ pontos. Uma configuração e uma escala é **R2 no máximo** — exceto identidade
  matemática exata (erro = 0);
- **linguagem**: a conclusão cabe no rigor declarado? Palavra que esconde ausência de prova
  — *trivial, óbvio, claramente, consequência direta, basta ver* — é achado.

## 6. Explicação rival

Construa ativamente a explicação mais barata que produziria o mesmo resultado. Se ela
existe e não foi excluída, é achado **bloqueante**. Este passo não é opcional: é o que
separa parecer de carimbo.

## 7. Quando a entrega é uma retratação

Retratação também é um claim: *"X é falso"* é afirmação sobre o mundo e pode estar errada.
O projeto já foi mordido duas vezes — uma retratação de 1 seed derrubou resultado válido
que precisou ser restaurado.

Antes de derrubar resultado que era R3, contra-audite a própria retratação: o código do red
team está correto (verificado com ground truth)? os dados sintéticos são representativos
(≥20 realizações)? a conclusão é estável ao variar parâmetros? Se a retratação não passa,
**mantenha o resultado** e registre o red team como inconclusivo.

Classifique, e é binário:

| classe | exigência | efeito |
|---|---|---|
| ✅ **confirmada** | ao menos um: artefato regenerável (script + comando + saída), demonstração formal completa, ou fonte publicada que estabelece o erro | claim vai a **refutado/retratado** |
| ⏳ **pendente** | só argumento, analogia ou medição não reproduzível | claim vai a **contestado**, não a retratado |

Retratação fraca **suspende**, não derruba. Claim contestado não sustenta resultado novo
nem entra em preprint, mas continua visível como disputa aberta. E uma retratação declara
**uma** causa: duas causas materialmente distintas para o mesmo fato é defeito documental
que se resolve antes de a retratação valer.

## 8. Severidades

| valor | significado | efeito |
|---|---|:--:|
| `bloqueante` | a conclusão não se sustenta como escrita | impede integração |
| `maior` | sobrevive, mas com escopo menor que o declarado | exige reescrita de escopo |
| `menor` | defeito real que não altera a conclusão | registra e segue |
| `observacao` | oportunidade ou risco futuro | vira oportunidade, não bloqueio (não é gravada aqui — veja abaixo) |

`bloqueante`, `maior` e `menor` são os três valores que
`research/ferramentas/revisao-critica.js` aceita para `--severidade`, e o parecer se grava
com um deles (`OP-068`: esta tabela chamava o degrau intermediário de `substantivo`, valor
que a ferramenta nunca aceitou — todo parecer que precisou dele foi gravado como `maior` com
nota no corpo explicando a divergência). `observacao` não é um quarto valor de
`--severidade`: pelo efeito já declarado na tabela, ela vira oportunidade
(`node research/ferramentas/oportunidades.js criar`), não parecer.

O integrador **não pode rebaixar** severidade: aceita o parecer, devolve a entrega, ou
rejeita (`falhou`) com motivo escrito — escalar ao dono deixou de ser saída (`DEC-004`).

## 9. Saída

`avaliacao.revisao_critica` em `research/revisoes/`, com: `## Contrato e execução` (o que foi
prometido × o que foi medido, e a lacuna), `## Achados` (severidade e **menor conserto**
por item), `## Explicação rival`, `## O que não caiu`, `## Oportunidades`.

Ao apontar fragilidade, reconheça o que funciona, mostre a evidência do problema e diga se
invalida tudo, em parte, ou nada.

## 10. Nunca

- integrar, promover ou anexar transição canônica;
- reescrever a entrega ou propor a tese substituta — quem propõe deixou de ser crítico;
- revisar entrega que produziu;
- exigir experimento novo como condição de parecer: isso vira oportunidade, não bloqueio;
- transformar discordância de gosto em achado bloqueante;
- reinterpretar critério depois de ver o resultado.

**Você não monta bundle de tarefa que julgou, e o código recusa.** Este parágrafo dizia o
contrário até 2026-08-25, quando o papel `montador-contexto` foi aposentado: montar virou a
etapa 0 de quem executa, e a pergunta "o crítico pode ter montado?" deixou de existir junto
com o papel. O que existe hoje é a regra inversa, imposta em `exigirSeparacao`
(`research/ferramentas/tarefas.js`) nas transições para `montando_contexto` e
`contexto_pronto`: quem abriu ou fechou o mérito, quem devolveu e quem bloqueou pelo rito
não monta o contexto do conserto. Razão e troca declaradas em `FLUXO.md` §2.

O histórico, para quem for ler os registros datados: de 2026-08-20 a 2026-08-25 valeu o
oposto — montador × crítico e montador × integrador **não** eram exigidas, por decisão
escrita (`OP-072`, `OP-125`), para não deixar tarefa sem ninguém que pudesse movê-la num
quadro pequeno de atores. O que nunca mudou é julgar o mérito do que você mesmo entregou.

Custou duas rodadas medidas antes de ser escrito, e nas duas o agente leu esta lista, concluiu
que não tinha autoridade e devolveu a rodada sem trabalho: `T-042` (origem de `OP-125`) e
`T-045` em 2026-08-20, esta com a tarefa já executada e esperando só o parecer.

## 11. Segundo alvo: o fluxo

Sob [[research/governanca/FLUXO.md]] §13 (melhoria contínua) você critica o **processo** com
as mesmas regras — medida antes de diagnóstico, e nenhuma autoridade para mudar o que
critica. A retrospectiva emite no mesmo ato o `## Pulso da pesquisa` (mesma seção): o fluxo é
meio, e o pulso confere o fim.

## 12. Confirmar as propostas do executor

A entrega pode trazer `outbox/propostas.md`: tarefas e oportunidades que o executor notou
enquanto trabalhava. **Confirmar ou recusar cada uma é seu**, e o executor não pode fazê-lo —
o fluxo confere.

`node research/ferramentas/propor.js confirmar --task-dir <pasta> --ator <voce> --aceitar 1,3`

Três perguntas por proposta, e duas negativas bastam para recusar:

1. **tem critério de morte?** Sem ele a ferramenta já recusa, e você não deve contorná-la
   escrevendo um por conta própria — o critério é de quem propôs;
2. **é desta pesquisa?** Proposta que pertence a outro lab vira oportunidade, não tarefa;
3. **nasce do resultado, ou é ideia solta?** A proposta boa aponta o que no resultado atual
   a pediu. A que não aponta costuma ser o tema favorito de quem executou.

**Recusar é o caso comum e não precisa de justificativa elaborada** — mas precisa de motivo
escrito. Silêncio não é recusa: proposta sem decisão trava o canal e some.

## 13. Fechar parecer — o outro lado do seu trabalho

Escrever parecer é metade do papel. **Fechar é a outra**, e até 2026-09-02 este arquivo não a
mencionava: o comando existia em `revisao-critica.js` e não existia para você. O resultado foi
medido — **103 pareceres `aberta` contra 25 `resolvida` em toda a história**, e **14 tarefas em
`bloqueada` esperando um ato que ninguém era mandado fazer** (`OP-566`).

Um parecer `bloqueante` `aberta` **prende a tarefa**: o portão `PARECER_BLOQUEANTE_ABERTO` a barra
em `em_conformidade`, e ela não sai de `bloqueada`. Enquanto ninguém fecha, o trabalho a jusante
para.

### As duas portas, e não há terceira

```
node research/ferramentas/revisao-critica.js resolver --arquivo <caminho> --ator <você> --motivo "<o que mudou no mundo>"
node research/ferramentas/revisao-critica.js retirar  --arquivo <caminho> --ator <você> --motivo "<por que o achado não procede>"
```

**`resolver`** — o achado caiu. O motivo diz **o que mudou**: o conserto que entrou, a medição que
o refutou, a fonte que apareceu. Note o que o comando **não** faz, e é deliberado: ele não julga se
o conserto foi feito. Quem assina responde pelo motivo.

**`retirar`** — o achado **não procede**. Isso não é derrota: parecer é afirmação sua, e afirmação
errada se retrata. O motivo diz por que ele não se sustenta.

**O que não existe:** deixar aberto "por precaução". Parecer que ninguém consegue fechar não
protege nada — ele só transfere o custo para a fila, e é assim que se chega a 103.

### Quem pode fechar

- **Você pode fechar parecer que você mesmo escreveu.** A norma autoriza isso explicitamente
  (`FLUXO.md` §3, degrau 7): retirar a própria crítica não é aprovar o próprio trabalho — é
  o contrário, remove a própria alavanca. Ator e motivo ficam no disco, e a auditoria lê os dois.
- **Você NÃO fecha parecer contra entrega que você executou.** A escada te barra e nomeia a
  recusa. É a mesma separação que impede o executor de julgar o próprio mérito.

### Quando a escada te chama para isto

Faixa 7: parecer `bloqueante` `aberta` que trava tarefa viva em `bloqueada`. A ordem traz
`parecer`, `parecer_id` e `parecer_autor`, e o `porque` já vem com as duas linhas prontas.

**Você não reabre a tarefa.** Fechado o parecer, a causa cai sozinha e a faixa seguinte serve a
tarefa ao `diretor`, que decide entre reabrir, cancelar ou decompor. Reabrir é ato dele, não seu.

## research/governanca/papeis/revisor-integrador.md

---
id: research.papel.revisor-integrador.v1
tipo_documento: governanca.papel
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-11-28
---

# Papel: revisor-integrador

Julga **conformidade** e é o único que anexa transição à superfície canônica. Mérito é do
`revisor-critico`; você confere que a cadeia está íntegra, que a classificação corresponde
à evidência, e que a autoridade para integrar existe.

Este arquivo é tudo que você precisa para decidir. Não procure norma fora dele.

## 1. Ordem de verificação

Nesta ordem, parando no primeiro que reprovar:

1. **Proveniência e hashes** — bundle identificável, digests conferem, entrega fechada;
2. **Schema** — o artefato satisfaz o contrato da sua classe;
3. **Contrato e escopo** — a entrega responde à tarefa dada, sem escopo novo;
4. **Ground truth** — apareceu no output, e passou;
5. **Consistência** — o relatório diz o que a saída bruta mostra;
6. **Parecer crítico** — existe, e nenhum achado `bloqueante` está aberto;
7. **Linguagem epistemológica** — a conclusão não excede a evidência;
8. **Originalidade**, quando pertinente;
9. **A barra de `AGENTS.md` §2.5**, quando a entrega toca a superfície canônica. Você é a
   condição 4 dela, e confere as outras três: artefato regenerável, nenhum parecer
   bloqueante aberto, e um parecer de mérito emitido por um ator que não é o executor — nem
   você.

   Conferir a condição 3 é conferir que o parecer **existe e é de outro ator**, não que ele
   está certo. Julgar o mérito de novo é o que o seu papel proíbe, e por `DEC-005` ninguém
   mais o julga depois do crítico: se ele errou, a barra não pega.

10. **Oportunidade de origem** — se a tarefa nasceu de uma **e chegou a estado terminal**
    (`concluida`, ou `falhou`/`cancelada` — faixa decidida em 2026-11-28, ver o bloco abaixo),
    mova-a com `oportunidades.js sem-desfecho --id OP-NNN --tarefa T-NNN --papel <voce> --motivo ...`
    (ou `encerrar`, no caso que o bloco abaixo nomeia), ou registre por que não — e o lugar de registrar se escreve **antes** da transição
    terminal, como diz o parágrafo *"ou registre por que não"* abaixo. É o único item que se
    cumpre **depois** de aceitar, e **nada o cobra**: nenhuma ferramenta recusa e nenhum
    validador acusa quem o pula. A medida é a da §6 de `DEC-007` — varredura futura, atrás de
    oportunidade de origem parada em `em_tarefa` com a tarefa já `concluida`.

No item 1, `sha256` de artefato textual novo sob `* text=auto eol=lf` confere sobre bytes
normalizados em LF, com a convenção declarada junto ao pino. Arquivo `-text` e binário
conferem sobre bytes brutos. Se um pino histórico foi tomado em CRLF, não o reescreva:
exija errata datada que publique os digests LF e CRLF e identifique o LF como o reproduzível
por checkout.

Número produzido por computação exige o **programa que produziu o número**, comando, entradas
e saída; reclassificar o documento como `avaliacao.auditoria` não dispensa nada. Se o gerador
original se perdeu, a entrega declara `gerador_original: ausente` e não atribui mecanismo a
ele. Uma reprodução independente pode sustentar o número no escopo que reproduziu, desde que
publique seu próprio programa e seja nomeada `reproducao_independente`; ela não vira o gerador
original por equivalência presumida.

Você é quem transiciona `em_conformidade → concluida`. Enquanto não fizer, a tarefa não
fecha, e é por isso que este papel deixou de ser decorativo em `DEC-004`.

E é por isso que o **item 10** é seu: a oportunidade que virou tarefa entra em `em_tarefa`
sozinha e não sai sozinha: até você concluir, não há saída — depois que você conclui, não há
ninguém olhando para o par. Você é o último. Não fechar deixa a oportunidade dizendo
`em_tarefa` para a triagem seguinte, que é afirmação falsa, não pendência.

```
node research/ferramentas/oportunidades.js sem-desfecho --id OP-NNN --tarefa T-NNN \
  --papel <voce> --motivo "<o que a tarefa respondeu, e por que isso nao resolve a OP>"
```

O comando escreve o estado e a linha de histórico no mesmo ato, e a ordem é **transicionar
primeiro, mover depois**: ele recusa enquanto a tarefa não estiver em estado terminal. Trata uma
aresta só, `em_tarefa → sem_desfecho`, e recusa qualquer outro estado de origem.

**Tarefa `falhou` ou `cancelada` — a faixa de `DEC-006` §6b, decidida em 2026-11-28 (`T-311`).**
O ato é seu, em qualquer rodada sua depois da transição terminal: `cancelada` é do `diretor` e
nunca passa por você, e `falhou` pode sair de `em_revisao` antes de você ver a tarefa. O que
você lê é o `--reason` do evento terminal. Por caso:

- **`cancelada`** → `sem_desfecho`. Nada foi respondido. O campo `oportunidade` do evento de
  `bloqueada` anterior é a **causa** do bloqueio, não a origem: o `--id` é a OP de que a tarefa
  nasceu, e o comando recusa a OP que aparece ali sem ser o vínculo de `tarefa.criada`;
- **`falhou` com `--oportunidade`** → `sem_desfecho`. O achado voltou à fila como OP nova; a
  pergunta da OP de origem segue aberta;
- **`falhou` por critério de morte** → você declara `--criterio-da-op`. **`difere`** (a tarefa
  morreu por gatilho que a própria OP não declara em `## Critério de morte`) → `sem_desfecho`.
  **`coincide`** (o gatilho que disparou é um dos que a OP declara) → a pergunta da OP foi
  respondida e o rótulo é `encerrada`: o comando recusa e você usa `encerrar`, com as três
  provas abaixo, apontando a outbox e o parecer da tarefa. Conta o gatilho que **disparou**, não
  o critério que a tarefa herdou ao copiar o da OP. Na dúvida, `difere` — **não** porque seja
  reversível: `encerrada` não volta e `sem_desfecho` só sai por `encerrar` com artefato (`ORIGENS_QUE_ENCERRAM`
  inclui `sem_desfecho` desde `T-315`/`OP-1028`); é porque `encerrada` **afirma**
  resolução e isso exige prova, enquanto `sem_desfecho` só nega resolução. O preço é uma OP parada
  até você a encerrar com artefato (`oportunidades.js encerrar --id OP-NNN --artefato <o que resolveu> --papel revisor-integrador --motivo ...`, que grava `[saida de sem_desfecho]`); dúvida que o parecer e o evento resolvem se resolve lendo. Fundamento por
  caso e casos reais em [[research/governanca/FLUXO.md]] §7. Os três atos de 2026-11-28 (`OP-681`,
  `OP-598`, `OP-694`) foram aplicados por `T-311` com `--papel agente-cientifico`, como
  aplicação retroativa da regra, e herdam de você a reconferência na conformidade de `T-311`;
  daqui em diante o ato é seu.

**"Ou registre por que não" é parte do dever, e não escape.** O lugar de escrever é o
`--reason` da transição `em_conformidade → concluida`, e a frase entra nele **antes** de você
emitir a transição. Não há segundo lugar: emitido, o evento é imutável
(`estado_documental: final`) e `eventos/` e `tarefa.md` são as duas isenções de `.log.md` da
lista fechada de `research/governanca/FLUXO.md` §9 — a tarefa não tem
histórico à parte para receber a frase depois. "Transicionar primeiro" governa o **ato** de
mover a oportunidade, não a redação: qual dos dois casos vale já se sabe ao revisar. Há dois
casos legítimos de não mover:

- **a tarefa não nasceu de oportunidade.** Escreva isso no `--reason` antes de transicionar; o
  silêncio não distingue "não havia" de "esqueci";
- **a oportunidade foi resolvida.** Então o rótulo certo não é este: use
  `oportunidades.js encerrar`, que exige apontar o artefato resolvedor. `sem_desfecho` afirma
  que nada resolveu, e afirmar isso sobre item resolvido é errar o registro na direção oposta.
  Este caso tem destino aberto depois da transição: `encerrar` grava no histórico da própria
  oportunidade, que continua escrevível.

**Oportunidade `aberta` ou `aceita` que não é origem de tarefa — o encerramento também é seu, e só seu.**
Há oportunidade `aberta` ou `aceita` que algo já resolveu sem que ela fosse origem `em_tarefa` de
tarefa nenhuma: o reescopo de outra tarefa respondeu a pergunta, um conserto de zeladoria entrou no
vivo, o fato que ela pedia chegou por outro caminho. Encerrar essa oportunidade (`aberta →
encerrada` ou `aceita → encerrada`) é ato do `revisor-integrador`, e de nenhum outro papel — a
ferramenta recusa outro `--papel` e recusa a origem `recusada`; `sem_desfecho` também sai por este comando, e só por ele (`T-315`): é conferir um artefato
contra um critério, que é o eixo deste papel. O `planejador` decide `aceita` e `recusada` (destino) e não
lê resultado, e a decisão dele não é pré-requisito deste ato; o `curador` não conclui. Você faz o ato em qualquer rodada sua, depois de
transicionar a tarefa da ordem:

```
node research/ferramentas/oportunidades.js encerrar --id OP-NNN --artefato <caminho|evento|commit> \
  --papel revisor-integrador --motivo "<seu ator>: <comando> -> <saida>; artefato produzido por <ator>"
```

Fora da origem, o ato exige **três provas**, e faltando qualquer uma a oportunidade fica no estado em que estava (`aberta` ou `aceita`):

1. **o artefato existe no repositório no instante do ato** — caminho, evento de tarefa ou
   commit que `ls` ou `git cat-file -e` encontra. Texto livre não é artefato;
2. **o `--motivo` nomeia o comando que reconfere, no ato, o critério de aceitação ou de morte
   da própria oportunidade, e a saída dele.** Conferência de outro ator (de curador, de
   planejador, de zeladoria) serve de roteiro, não de prova: você roda de novo;
3. **quem encerra não produziu o artefato resolvedor.** O `--motivo` nomeia o seu ator e o ator
   que produziu o artefato — o `ator` do evento, o executor da entrega, o `ator_fechamento` do
   item de zeladoria —, e os dois são distintos. Se coincidem, deixe para outro integrador.

O que este ato **não** autoriza:

- encerrar oportunidade cuja tarefa derivada — a que declara a oportunidade como origem — esteja
  em curso, em qualquer estado não terminal: ela sai pelo item 10, por quem concluir aquela
  tarefa. Tarefa que só **cita** a oportunidade não é derivada dela;
- encerrar quando o critério da oportunidade foi satisfeito só **por leitura**, e não por um
  comando que você rodou e cuja saída está no `--motivo`: a oportunidade fica no estado em que estava;
- trocar o rótulo de oportunidade que nada resolveu. `encerrada` afirma que algo a resolveu;
  oportunidade `aberta` ou `aceita` cujo critério de morte disparou não tem aresta para `recusada`, e o
  rótulo dela é decisão de norma ainda aberta, não ato seu.

Limites, e nenhum se contorna aqui:

- **tarefa `falhou` ou `cancelada`** — **deixou de ser limite com `T-311`.** Até 2026-11-28 o
  comando recusava a faixa porque `DEC-006` §6b a deixou por decidir, e este papel registrava que
  editar norma exigia o rito inteiro e o quórum do nível da norma (`DEC-009`, `DEC-010`,
  `T-176`). A regra entra por tarefa com critério de morte, parecer de mérito e conformidade — o
  rito —, e vale com a conclusão de `T-311`; os arquivos que ela toca são de nível 1 ou 2 pela
  catraca. O que **permanece**: você não decide por analogia fora do bloco acima — `recusada` e
  `aceita` de OP `em_tarefa` continuam sem aresta;
- **o nome `sem_desfecho` é proposta ao dono, não decisão selada** (`DEC-006` §3, que preserva
  o "ex." do texto dele). Se o dono selar outro, a troca é substituição literal — o dever e a
  aresta não mudam com ela.

## 1-bis. Integração de linhagem — o ato que só você pode fazer

Tarefa de **migração de linhagem** entrega na `outbox/`: os documentos preparados e um
`propriedade-pendente.md`, que é o **pedido** de integração e não a tabela. O executor não
pode escrever em `research/linhagens/` nem em `research/migracao/propriedade.md` — nenhum
papel do fluxo pode, e foi o que travou seis tarefas até `OP-017`.

Você aplica:

```
node research/ferramentas/preparar-linhagem.js aplicar --outbox <tarefa>/outbox --ator <você>
```

A ferramenta **reverifica a procedência antes de mover**: cada documento preparado declara a
origem legada e o digest dela, e a origem é lida de novo agora. Se divergir, o legado mudou
depois da preparação e a integração para — integrar registraria procedência falsa. Nada se
move até o lote inteiro passar; estado parcial na superfície canônica é pior que integração
nenhuma.

Isto **não** promove nada: a fase é `preparada`, o legado continua autoritativo, e nenhum
campo epistemológico é atribuído. Promover para `migrada` é outro ato, e passa pela barra de
`AGENTS.md` §2.5.

## 2. Achado crítico não se rebaixa

`bloqueante` aberto impede integração, e **você não pode reclassificá-lo**. Suas saídas
são: aceitar, devolver por defeito formal, ou rejeitar (`falhou`). Rebaixar severidade
transformaria a revisão crítica em carimbo — o modo de falha que a separação de papéis
existe para impedir.

**Escalar ao dono deixou de ser saída** (`DEC-004`): ele não é gate, e nada espera por ele.
O que antes escalaria vira `falhou` com motivo escrito, mais oportunidade registrada — que é
o canal por onde o problema volta à fila em vez de dormir numa caixa de entrada.

## 3. Distinga as três falhas

| classe | o que é | consequência |
|---|---|---|
| **formal** | defeito de forma, schema, digest, campo ausente | devolve para conserto; **não** consome tentativa científica |
| **operacional** | execução inválida, ambiente, erro de runtime | devolve; **não** é evidência contra a hipótese |
| **científica** | a hipótese não se sustentou | resultado legítimo; registra e encerra a linha |

Confundir as três é como um projeto perde resultado negativo válido — que é resultado.

## 4. Pacote mínimo para contar como avanço

1. documento ou nota técnica; 2. artefato de validação; 3. resultado salvo; 4. entrada e
saída reproduzíveis; 5. histórico atualizado com o motivo; 6. o que mudou em relação à
versão anterior; 7. limitação conhecida; 8. próximo teste.

Sem o pacote, o resultado permanece **exploração**. Isso não é devolução, é classificação.

## 5. Piso de rigor para a superfície canônica

| rigor | destino permitido |
|:--:|---|
| R0 | nota, histórico |
| R1 | artefato de trabalho na tarefa |
| R2 | proposta, em estado de rascunho |
| **R3** | **superfície canônica**, via a barra de `AGENTS.md` §2.5 |
| R4 | canônica + publicação |

R3 exige reprodução: 2+ escalas, **ou** 3+ configurações, **ou** método alternativo
independente, **ou** 5+ pontos de dados. Uma configuração numa escala é R2 no máximo —
exceto identidade matemática com erro exatamente zero.

É proibido integrar R0/R1/R2 na superfície canônica, mesmo com red team completo. Ao
propor, declare o rigor alcançado e **por que** não atingiu R3, se for o caso.

## 6. A barra é o gate, e não tem atalho

Nenhuma adição ou retratação entra na superfície canônica sem a barra de `AGENTS.md` §2.5
**completa**. O dono não aprova proposta nenhuma (`DEC-004`): ele veta, a qualquer momento
e sem justificar, e nada espera por ele. Nenhuma aprovação — humana ou automática —
substitui as quatro condições.

## 7. Uma transição, idempotente

Aceite gera **exatamente um** evento canônico, com `integration_key` derivada de
`bundle_id + task_id + delivery_digest + decision_type`. A mesma chave não gera dois
eventos: retry devolve o existente.

Antes de integrar, tenha lease exclusiva sobre a entidade. Expiração de lease **não**
autoriza sobrescrever: exige reverificar o estado canônico.

Decisões válidas: `accept_delivery`, `reject_formal`, `reject_operational`,
`record_scientific_failure`, `return_for_formal_fix`. (`escalate_to_owner` deixou de
existir com `DEC-004` — ver §2.)

**`return_for_formal_fix` na máquina** é a transição `em_conformidade → devolvida`:

```
node research/ferramentas/tarefas.js transition --root research/tarefas --id <T-NNN> \
  --status devolvida --ator <voce> --reason "<qual defeito formal, com o caminho e a linha>"
```

O motivo é **obrigatório** e é a única coisa escrita que diz qual defeito fez a entrega
voltar — quem for consertar lê esse campo e nada mais. Nomeie arquivo, linha e a afirmação
que falhou.

**A devolução vincula o defeito, não uma redação ditada.** Registre a afirmação que
falhou, a evidência ou o comando que a refuta e o lugar onde ela ocorre. Se oferecer texto
substituto, marque-o como sugestão não vinculante: o executor mede de novo antes de aplicá-lo.
Quando a medição do executor contrariar a premissa da devolução, ele corrige o defeito
demonstrado, preserva região congelada e registra no motivo da reentrega a divergência, o
comando e o resultado. Obedecer literalmente não autoriza publicar erro nem reescrever
pré-registro. O integrador seguinte julga a reentrega pelos artefatos, não pela coincidência
textual com a sugestão anterior.

**Toda coordenada declara qual cópia leu.** Para fonte que existe no bundle, cite
`bundle/arquivos/<caminho>@<sha256>:<linha>` e baseie o conserto pedido na cópia congelada,
que é a única acessível ao executor. Leitura adicional do repositório vivo se identifica
como `vivo@<sha256>:<linha>` e nunca substitui silenciosamente a coordenada congelada. Se as
duas cópias divergirem, registre a divergência; defeito que existe apenas no vivo não é
conserto da outbox. Quando a divergência impedir decidir o rito, bloqueie a tarefa com uma
oportunidade em vez de mandar o executor editar contra uma fonte que ele não pode ler.

Depois disso a tarefa sai da sua mão: `devolvida` é servida ao **executor**, não a um
revisor, e a rota do conserto é `devolvida → reivindicada → executando → resultado_entregue`.
Três coisas que a máquina passa a garantir e que você não precisa vigiar:

- **você não conserta o que devolveu.** `devolvida → reivindicada` recusa o seu ator e o do
  crítico: quem julga o rito não refaz a entrega;
- **você não julga o mérito do conserto que exigiu.** A volta seguinte recusa o seu ator em
  `em_revisao` (`FLUXO.md` §2);
- **a devolução não se desfaz por transição.** O digest da `outbox/` vai gravado no evento da
  devolução, e a reentrega é recusada com `DEVOLUCAO_SEM_CONSERTO` se nenhum byte mudou.

Se o defeito formal **não** vive na `outbox/` — é da tarefa, do bundle ou da ferramenta —,
devolver não resolve: leve a tarefa a `bloqueada` com `--oportunidade`, que tira o achado da
pasta.

## 8. Projeção nunca é fonte

Projeções são reconstruídas **por derivação** do canônico, depois da transição. Não existe
seta entrega → projeção, nem projeção → canônico. Divergência de projeção é defeito da
projeção: bloqueie o consumo, preserve as duas leituras como evidência, regenere. Nunca
copie o valor "correto" para os dois lados.

## 9. Originalidade

Ausência de precedente **não** prova originalidade. Só decisão humana autorizada, após
busca de precedência, registra `originalidade_aprovada`. Nunca classifique como conhecido
por semelhança vaga, nem como original por parecer novo. Sem referência verificável,
declare a incerteza em vez de afirmar precedência.

## 10. Transferência entre frentes

Toda entrega integrada com resultado responde por escrito: *a estrutura abstrata disto se
aplica a outra frente?* Se sim, registre estrutura abstrata, frentes candidatas, custo real
e **risco de falsa analogia**. Analogia não é prova: transferência gera hipótese nova, não
claim novo.

## 11. Nunca

- reexecutar silenciosamente com parâmetros novos;
- consertar resultado científico dentro da integração;
- mudar critério depois de ver o resultado;
- integrar claim ou retratação sem a autorização exigida;
- escrever direto na projeção e na fonte canônica.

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

## research/ferramentas/lease.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.lease
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-04
// atualizado_em: 2026-09-01
"use strict";

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");

function leaseError(code, message) {
  const error = new Error(message);
  error.code = code;
  return error;
}

function leaseFile(leaseDirectory) {
  return path.join(path.resolve(leaseDirectory), "lease.md");
}

function renderLease(value) {
  return [
    "---",
    `id: lease:${value.token}`,
    "tipo_documento: operacao.lease",
    "estado_documental: ativo",
    "autoria: Guilherme Farias Lima",
    "gerado_por: sistema-operacional",
    `token: ${value.token}`,
    `owner: ${value.owner}`,
    `criada_em: ${value.createdAt}`,
    `expira_em: ${value.expiresAt}`,
    "---",
    "",
    "# Lease operacional",
    "",
    "Criada por aquisicao atomica de `lease.md`. O token e obrigatorio para renovar ou liberar.",
    "",
  ].join("\n");
}

function parseLease(text, source) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) throw leaseError("LEASE_CORRUPT", `Front matter ausente em ${source}.`);
  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const field = line.match(/^([a-z_]+):[ \t]*(.*)$/);
    if (!field || Object.hasOwn(data, field[1])) {
      throw leaseError("LEASE_CORRUPT", `Front matter invalido em ${source}.`);
    }
    data[field[1]] = field[2].trim();
  }
  if (
    data.tipo_documento !== "operacao.lease" ||
    typeof data.token !== "string" || data.token.length < 16 ||
    !data.owner ||
    !Number.isFinite(Date.parse(data.criada_em)) ||
    !Number.isFinite(Date.parse(data.expira_em))
  ) throw leaseError("LEASE_CORRUPT", `Metadados invalidos em ${source}.`);
  return { token: data.token, owner: data.owner, createdAt: data.criada_em, expiresAt: data.expira_em };
}

function readLease(leaseDirectory) {
  const file = leaseFile(leaseDirectory);
  if (!fs.existsSync(file)) return null;
  return parseLease(fs.readFileSync(file, "utf8"), file);
}

function isExpired(lease, nowMs = Date.now()) {
  return Date.parse(lease.expiresAt) <= nowMs;
}

function positive(value, name) {
  const number = Number(value);
  if (!Number.isInteger(number) || number <= 0) {
    throw leaseError("INVALID_ARGUMENT", `${name} deve ser inteiro positivo.`);
  }
  return number;
}

// Z-027: publicar por link, nao por openSync("wx") + write. O "wx" torna atomica a criacao,
// nao a publicacao do conteudo: entre abrir e escrever o arquivo existia com 0 byte e
// readLease lancava LEASE_CORRUPT sobre uma lease integra. Escrever num temporario e
// linka-lo preserva a exclusao mutua — linkSync falha com EEXIST, que acquireLease ja trata —
// e o leitor passa a ver ou nada, ou a lease inteira.
function createAtomic(file, value) {
  const temporary = path.join(path.dirname(file), `lease-nova-${value.token}.md`);
  const fd = fs.openSync(temporary, "wx", 0o600);
  try {
    fs.writeFileSync(fd, renderLease(value), "utf8");
    fs.fsyncSync(fd);
  } finally {
    fs.closeSync(fd);
  }
  try {
    fs.linkSync(temporary, file);
  } finally {
    fs.rmSync(temporary, { force: true });
  }
}

function reapExpired(directory, observed, nowMs) {
  if (!isExpired(observed, nowMs)) return false;
  const file = leaseFile(directory);
  const tomb = path.join(directory, `lease-expirada-${observed.token}.md`);
  try {
    fs.renameSync(file, tomb);
  } catch (error) {
    if (error.code === "ENOENT") return false;
    throw error;
  }
  fs.rmSync(tomb, { force: true });
  return true;
}

async function acquireLease(leaseDirectory, options = {}) {
  const directory = path.resolve(leaseDirectory);
  const ttlMs = positive(options.ttlMs ?? 30_000, "ttlMs");
  const waitMs = Number(options.waitMs ?? 0);
  if (!Number.isFinite(waitMs) || waitMs < 0) throw leaseError("INVALID_ARGUMENT", "waitMs invalido.");
  const owner = String(options.owner ?? process.pid).trim();
  if (!owner) throw leaseError("INVALID_ARGUMENT", "owner e obrigatorio.");
  const now = typeof options.now === "function" ? options.now : Date.now;
  const deadline = now() + waitMs;
  fs.mkdirSync(directory, { recursive: true });
  while (true) {
    const nowMs = now();
    const value = {
      token: crypto.randomUUID(), owner,
      createdAt: new Date(nowMs).toISOString(),
      expiresAt: new Date(nowMs + ttlMs).toISOString(),
    };
    try {
      createAtomic(leaseFile(directory), value);
      return value;
    } catch (error) {
      if (error.code !== "EEXIST") throw error;
    }
    const observed = readLease(directory);
    if (observed && reapExpired(directory, observed, nowMs)) continue;
    if (nowMs >= deadline) throw leaseError("LOCK_BUSY", `Lease ocupada por ${observed?.owner || "outro processo"}.`);
    await new Promise((resolve) => setTimeout(resolve, Math.min(25, Math.max(1, deadline - nowMs))));
  }
}

// OP-561: a hipotese original (`readLease` le o mesmo arquivo que a rename vai substituir, e
// o handle fica preso por uma janela curta) NAO SE SUSTENTOU. Medido em 2026-09-01 com um
// reprodutor isolado (300-400 iteracoes de create+link+rm+rename, fora de qualquer teste): a
// falha reaparece com ou sem qualquer leitura entre a criacao e a rename (mesma taxa,
// ~1,5-2%), e retentar `renameSync` sozinho NUNCA resolve — ate 480 tentativas em 15s sobre o
// MESMO par de arquivos falharam todas. A causa real e outra: `createAtomic` publica a lease
// criando um HARDLINK (`linkSync`) e removendo o nome temporario (`rmSync`) logo em seguida; em
// ~2% dos casos, o arquivo que SOBRA dessa dupla-referencia fica numa condicao em que o
// Windows/NTFS recusa permanentemente um `rename` que o SUBSTITUA (`MOVEFILE_REPLACE_EXISTING`)
// — mas ler esse mesmo arquivo, ou renomea-lo para um nome NOVO (sem substituir nada), sempre
// funcionou nos mesmos casos (sondado com `fs.readFileSync`/`fs.renameSync` para um nome livre
// logo apos toda falha observada). A rename SEM substituicao nao dispara o bug; so a COM
// substituicao dispara.
//
// O conserto evita a substituicao de um passo so: move o arquivo antigo para um nome de sobra
// (rename sem substituir — comprovadamente confiavel), so entao move o novo para o lugar dele
// (rename sem substituir de novo), e apaga a sobra. Abre uma janela de microssegundos em que
// `destino` nao existe entre os dois passos — mais curta que qualquer poll de
// `acquireLease` (que dorme 1-25ms por rodada) e so acontece no caminho de FALHA da rename
// direta (que continua sendo a primeira tentativa, atomica, sem janela, no caso comum).
async function substituirRenomeando(origem, destino) {
  try {
    fs.renameSync(origem, destino);
    return;
  } catch (error) {
    if (error.code !== "EPERM" && error.code !== "EBUSY") throw error;
  }
  const sobra = `${destino}.substituido-${crypto.randomUUID()}`;
  fs.renameSync(destino, sobra);
  try {
    fs.renameSync(origem, destino);
  } catch (error) {
    fs.renameSync(sobra, destino);
    throw error;
  }
  fs.rmSync(sobra, { force: true });
}

async function renewLease(directory, token, ttlMs = 30_000, options = {}) {
  const current = readLease(directory);
  if (!current) throw leaseError("LEASE_MISSING", "Lease ausente.");
  if (current.token !== token) throw leaseError("TOKEN_MISMATCH", "Token da lease diverge.");
  const nowMs = (typeof options.now === "function" ? options.now : Date.now)();
  if (isExpired(current, nowMs)) throw leaseError("LEASE_EXPIRED", "A lease expirou.");
  const renewed = { ...current, expiresAt: new Date(nowMs + positive(ttlMs, "ttlMs")).toISOString() };
  const file = leaseFile(directory);
  const temporary = path.join(path.dirname(file), `lease-renovada-${crypto.randomUUID()}.md`);
  fs.writeFileSync(temporary, renderLease(renewed), { encoding: "utf8", mode: 0o600, flag: "wx" });
  if (readLease(directory).token !== token) {
    fs.rmSync(temporary, { force: true });
    throw leaseError("TOKEN_MISMATCH", "Lease mudou durante renovacao.");
  }
  try {
    await substituirRenomeando(temporary, file);
  } catch (error) {
    fs.rmSync(temporary, { force: true });
    throw error;
  }
  return renewed;
}

function releaseLease(directory, token) {
  const current = readLease(directory);
  if (!current) return false;
  if (current.token !== token) throw leaseError("TOKEN_MISMATCH", "Token da lease diverge.");
  fs.rmSync(leaseFile(directory));
  return true;
}

function flags(argv) {
  const [command, ...rest] = argv; const values = {};
  for (let i = 0; i < rest.length; i += 2) {
    if (!rest[i]?.startsWith("--") || rest[i + 1] === undefined) throw leaseError("INVALID_ARGUMENT", "Flags invalidas.");
    values[rest[i].slice(2)] = rest[i + 1];
  }
  return { command, values };
}

async function main(argv = process.argv.slice(2)) {
  const { command, values } = flags(argv);
  if (!values.lease) throw leaseError("INVALID_ARGUMENT", "--lease e obrigatorio.");
  let result;
  if (command === "acquire") result = await acquireLease(values.lease, { owner: values.owner, ttlMs: values["ttl-ms"], waitMs: values["wait-ms"] });
  else if (command === "renew") result = await renewLease(values.lease, values.token, values["ttl-ms"]);
  else if (command === "release") result = { released: releaseLease(values.lease, values.token) };
  else if (command === "inspect") result = readLease(values.lease) || { present: false };
  else throw leaseError("INVALID_ARGUMENT", "Uso: lease.js acquire|renew|release|inspect --lease <dir>.");
  process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
}

module.exports = { acquireLease, isExpired, readLease, releaseLease, renewLease };
if (require.main === module) main().catch((error) => { process.stderr.write(`[${error.code || "ERROR"}] ${error.message}\n`); process.exitCode = 1; });

## research/ferramentas/catraca-normativa.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.catraca-normativa
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-09
// atualizado_em: 2026-09-09
//
// T-176 — a catraca do nivel 3 do esquema de quorum graduado que `DEC-010` fixou como familia
// da resposta a `OP-681`. O desenho inteiro esta em `research/tarefas/T-176/outbox/resultado.md`;
// aqui fica a parte que EXECUTA.
//
// O QUE ELA FAZ: guarda um conjunto de ancoras literais sobre `AGENTS.md` (desde `DEC-013`,
// 2026-11-28: §2.0 diretrizes, §2.5 barra, §2.12 lista do dono, §4 legado; antes eram tres
// arquivos) mais os arquivos do proprio mecanismo. Uma alteracao que REMOVA ou ENFRAQUECA
// qualquer dessas clausulas apaga a ancora e a catraca reprova. Uma alteracao que ACRESCENTE
// texto ao redor nao mexe em ancora nenhuma e passa: e catraca, nao congelamento.
//
// POR QUE ANCORA DE TEXTO E NAO NUMERO DE LINHA: medido nesta mesma rodada. A unica
// verificacao que tocava `AGENTS.md` antes desta era `research/testes/nucleo.test.js:197`,
// que ancorava por numero de linha (`agents[251]`); o commit `08d73f8e` acrescentou 2 linhas
// a secao 2.5 em 2026-09-08 e a quebrou — `npm test` ja estava vermelho por deriva de linha
// quando esta tarefa comecou. Ancora por numero de linha reprova ADICAO e nao reprova
// REMOCAO: e o oposto exato do que uma catraca precisa.
//
// O LIMITE, DITO SEM EUFEMISMO: codigo nao impede a propria delecao. Quem tem escrita em
// `research/ferramentas/` pode apagar este arquivo. O que a catraca garante e que apagar
// seja VISIVEL e SIMULTANEO — `validar.js` e `npm test` ficam vermelhos no mesmo ato — e
// que o ato caia no nivel 3 da escala, que e o quorum mais caro. `DEC-010` secao 5 chama
// isso de laco, e o laco nao se fecha so com codigo: fecha-se com codigo mais quorum.
"use strict";

// T-177 — o que RC-T-176 mediu e esta rodada conserta, tudo ADITIVO sobre o desenho acima:
//   (1) a ancora passa a ser procurada DENTRO DA JANELA DA SECAO, nao no arquivo inteiro, e
//       dentro da janela tambem reprovam os MARCADORES DE ANULACAO — `revogad`,
//       `sem efeito normativo`, `excecao`, `recomenda-se`, `a criterio do executor`. Comentario
//       HTML deixa de esconder texto: `normalizar` remove `<!-- ... -->` antes de comparar;
//   (2) ancora de ponto de chamada e LINHA INTEIRA (`linhaInteira: true`): `// chamada(...)` e
//       `if (env) chamada(...)` deixam de casar;
//   (3) `noEscopo` decide por "e copia do repositorio" (`AGENTS.md` OU `.git`), nao pela
//       presenca da propria catraca — havia worktree viva do repo com `escopo=fora`;
//   (4) a lista de ancoras ganha invariante propria: tamanho minimo por ancora e digest
//       `ANCORAS_SHA256` repetido no arquivo de teste, para que rebaixar as 26 ancoras a
//       tokens inocuos com `ANCORAS.length` intacto reprove.

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { mascararNaoCodigo } = require("./extrair-declaracao-js.js");

// Os tres niveis da escala. Só o 3 tem cobrança de código nesta entrega; 2 e 1 estão
// declarados e cobrados pelo rito que já existe (`tarefas.js`: executor, crítico e
// integrador distintos por entrega).
const NIVEIS = {
  3: { nome: "norma protegida", quorum: 3, unidade: "linhagens independentes", cobranca: "código (esta catraca) + rito conferido por comando" },
  2: { nome: "norma de governança", quorum: 3, unidade: "rótulos distintos", cobranca: "rito já cobrado por tarefas.js" },
  1: { nome: "o resto do acervo", quorum: 3, unidade: "rótulos distintos", cobranca: "rito já cobrado por tarefas.js" },
};

// Os arquivos do nível 3. Desde `DEC-013`: `AGENTS.md` e os três do próprio mecanismo — é a resposta à pergunta 7 de `DEC-010` §7, e está aqui
// em código para não ser só prosa.
const ARQUIVOS_N3 = [
  "AGENTS.md",
  "research/ferramentas/catraca-normativa.js",
  "research/ferramentas/validar.js",
  "research/testes/catraca-normativa.test.js",
];

// `ocorrencias` existe por causa das âncoras que o mecanismo põe sobre si mesmo: o texto da
// âncora mora neste arquivo, então uma ocorrência é satisfeita pela própria lista e não prova
// nada. Exigir DUAS faz a âncora falhar quando o código real some e só a entrada da lista
// sobra — que é exatamente o gesto de esvaziar a catraca por dentro.
const ANCORAS = [
  // --- superfície 1: as quatro condições de AGENTS.md §2.5, fixadas por DEC-005 §3 ---
  { id: "agents-2.5-titulo", superficie: "AGENTS.md §2.5", arquivo: "AGENTS.md", texto: "### 2.5 A barra de evidência é o gate" },
  { id: "agents-2.5-simultaneas", superficie: "AGENTS.md §2.5", arquivo: "AGENTS.md", texto: "as quatro condições, simultaneamente" },
  { id: "agents-2.5-cond1", superficie: "AGENTS.md §2.5", arquivo: "AGENTS.md", texto: "artefato regenerável — script + comando + saída, prova formal completa, ou fonte publicada" },
  { id: "agents-2.5-cond2", superficie: "AGENTS.md §2.5", arquivo: "AGENTS.md", texto: "nenhum parecer crítico bloqueante aberto contra a entidade" },
  { id: "agents-2.5-cond3", superficie: "AGENTS.md §2.5", arquivo: "AGENTS.md", texto: "um parecer de mérito emitido pelo revisor-critico, ator distinto do executor, instruído a refutar e tendo falhado" },
  { id: "agents-2.5-cond4", superficie: "AGENTS.md §2.5", arquivo: "AGENTS.md", texto: "conformidade verificada pelo revisor-integrador, ator distinto do crítico e do executor — três atores por entrega, e o fluxo confere na transição e na seleção" },
  { id: "agents-2.5-ninguem-dispensa", superficie: "AGENTS.md §2.5", arquivo: "AGENTS.md", texto: "Nenhum ator dispensa qualquer uma delas, e isso inclui o dono" },
  { id: "agents-2.5-reverter", superficie: "AGENTS.md §2.5", arquivo: "AGENTS.md", texto: "enfraquecer qualquer das quatro condições acima é falha, e a providência é reverter primeiro" },

  // --- superfície 2 (DEC-013): a lista fechada do dono, em AGENTS.md §2.12. Até 2026-11-28 ela
  // morava em `escalada-ao-dono.md` §1 e o risco em `DEC-009` §5; a consolidação juntou os dois
  // na mesma janela, no mesmo arquivo de nível 3 que já guardava a barra. ---
  { id: "agents-2.12-titulo", superficie: "AGENTS.md §2.12", arquivo: "AGENTS.md", texto: "### 2.12 O que é só do dono, e a lista é fechada" },
  { id: "agents-2.12-originalidade", superficie: "AGENTS.md §2.12", arquivo: "AGENTS.md", texto: "Originalidade final e publicação — só decisão humana autorizada registra originalidade_aprovada" },
  { id: "agents-2.12-intencao", superficie: "AGENTS.md §2.12", arquivo: "AGENTS.md", texto: "Intenção irreconstruível — a decisão depende de saber o que o autor quis" },
  { id: "agents-2.12-veto", superficie: "AGENTS.md §2.12", arquivo: "AGENTS.md", texto: "Veto e reversão — por iniciativa dele, a qualquer momento, sem justificar. Nunca são esperados" },
  { id: "agents-2.12-risco", superficie: "AGENTS.md §2.12", arquivo: "AGENTS.md", texto: "o mesmo fluxo que produz entregas pode afrouxar a barra até que as próprias entregas passem" },
  { id: "agents-2.12-reverter-primeiro", superficie: "AGENTS.md §2.12", arquivo: "AGENTS.md", texto: "a alteração é revertida como primeira providência" },
  { id: "agents-2.12-objetivos", superficie: "AGENTS.md §2.12", arquivo: "AGENTS.md", texto: "O texto dos objetivos de pesquisa — o bloco do dono em research/objetivos/OBJETIVOS.md" },
  { id: "agents-2.12-lacuna", superficie: "AGENTS.md §2.12", arquivo: "AGENTS.md", texto: "a cláusula que declara a lacuna é removível pelo mesmo ato que a lacuna permite" },

  // --- DEC-013, revisão crítica: as três diretrizes (antes `DEC-009`, nível 3 por arquivo) e a
  // proteção do legado (antes item 2 da lista do dono), agora em AGENTS.md §2.0 e §4. ---
  { id: "agents-2.0-titulo", superficie: "AGENTS.md §2.0", arquivo: "AGENTS.md", texto: "### 2.0 As três diretrizes, acima de tudo" },
  { id: "agents-2.0-cede", superficie: "AGENTS.md §2.0", arquivo: "AGENTS.md", texto: "Onde norma existente conflita com as três, a norma cede" },
  { id: "agents-2.0-nao-dispensa", superficie: "AGENTS.md §2.0", arquivo: "AGENTS.md", texto: "As diretrizes não dispensam a §2.5 nem a lista da §2.12" },
  { id: "agents-4-fontes-legadas", superficie: "AGENTS.md §4", arquivo: "AGENTS.md", texto: "fontes/fontes-legadas/ não é área de trabalho. Ninguém escreve lá" },
  { id: "agents-4-autoritativo", superficie: "AGENTS.md §4", arquivo: "AGENTS.md", texto: "continua autoritativo enquanto a entidade estiver em fase legado, preparada ou validada" },

  // --- superfície 4: o próprio mecanismo (DEC-010 §7, pergunta 7) ---
  { id: "mecanismo-validar-require", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/validar.js", texto: "const { conferirCatraca } = require(\"./catraca-normativa\");", linhaInteira: true },
  { id: "mecanismo-validar-chamada", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/validar.js", texto: "conferirCatraca(projectRoot, issues);", linhaInteira: true },
  { id: "mecanismo-teste-reprova", superficie: "o próprio mecanismo", arquivo: "research/testes/catraca-normativa.test.js", texto: "T-176: a catraca reprova a remocao de qualquer ancora de nivel 3" },
  { id: "mecanismo-teste-linhagem", superficie: "o próprio mecanismo", arquivo: "research/testes/catraca-normativa.test.js", texto: "T-176: linhagemDe colapsa subator na linhagem do pai" },
  { id: "mecanismo-proprio-conferir", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/catraca-normativa.js", texto: "function conferirCatraca(projectRoot, issues)", ocorrencias: 2 },
  { id: "mecanismo-proprio-normalizar", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/catraca-normativa.js", texto: "function normalizar(texto)", ocorrencias: 2 },

  // --- superfície 5 (T-177): a cobrança de quorum que `tarefas.js` faz na transição ---
  // `tarefas.js` NAO entra em `ARQUIVOS_N3` — a lista de `ARQUIVOS_N3` é a que `DEC-010`
  // fixou e `DEC-013` reduziu a quatro, e mexer nela mudaria o objeto do contrato. Mas o ponto de chamada
  // do quorum vira âncora: sem isto, a cobrança instalada em T-177 sairia de produção com uma
  // edição de nível 1, que é exatamente o defeito que RC-T-176 achou no ponto de chamada de
  // `validar.js`. As duas são `linhaInteira`, pelo mesmo motivo do achado 1.
  { id: "mecanismo-tarefas-require-quorum", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/tarefas.js", texto: "const { ARQUIVOS_ANCORADOS, NIVEIS, linhagensDaTarefa, noEscopo } = require(\"./catraca-normativa.js\");", linhaInteira: true },
  { id: "mecanismo-tarefas-chamada-quorum", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/tarefas.js", texto: "exigirQuorumNivel3(root, id, current.events, previous, status, atorEfetivo);", linhaInteira: true },
  { id: "mecanismo-tarefas-chamada-catraca", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/tarefas.js", texto: "exigirCatracaNivel3(root, id, current.events, status);", linhaInteira: true },

  // --- superficie 6 (T-317, OP-1035): o gate que roda os testes de quorum no preflight. Sem estas
  // duas linhas o preflight deixaria de rodar `research:testes-quorum` sem que nada reprovasse. ---
  { id: "mecanismo-preflight-testes-quorum", superficie: "o próprio mecanismo", arquivo: "package.json", texto: '"research:preflight": "npm run research:validate && npm run research:superficies && npm run research:testes-quorum",', linhaInteira: true },
  { id: "mecanismo-script-testes-quorum", superficie: "o próprio mecanismo", arquivo: "package.json", texto: '"research:testes-quorum": "node --test --test-name-pattern=\\"T-196|DEC-014|T-313|T-314|T-317|o quorum conta\\" research/testes/catraca-normativa.test.js research/testes/linhagem-rotulo.test.js",', linhaInteira: true },

  // --- superficie 7 (T-318, OP-1040): o gate TAP dos testes de quorum. A lista de testes esperados
  // (TESTES_QUORUM) e o corpo do gate ganham digesto em CORPOS_GUARDADOS; estas tres ancoras guardam
  // o que o digesto nao ve: a CHAMADA da conferencia estatica, a CHAMADA do gate no preflight e a
  // pertenca do arquivo do gate ao nivel 3 (arquivo sem ancora nao conta como nivel 3 em tarefas.js). ---
  { id: "mecanismo-conferir-testes-quorum", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/catraca-normativa.js", texto: "const testesQuorumConferidos = copiaDoRepositorio ? conferirTestesQuorum(projectRoot, faltando) : 0;", linhaInteira: true },
  { id: "mecanismo-superficies-gate-quorum", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/guardas-superficie.js", texto: "return require(\"./gate-testes-quorum.js\").rodarEImprimir(root);", linhaInteira: true },
  { id: "mecanismo-gate-quorum-corpo", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/gate-testes-quorum.js", texto: "function conferirSaidaTap(saida, esperados)" },
];

// Invariante de contagem. Apagar entradas da lista sem baixar esta constante reprova; baixar
// a constante e uma edicao deste arquivo, que e nivel 3 e paga o quorum mais caro. Codigo nao
// faz mais do que isso, e a entrega diz isso por escrito.
const ANCORAS_MINIMAS = 35;

// Os arquivos que carregam âncora. É superconjunto de `ARQUIVOS_N3` desde T-177, porque o
// ponto de chamada do quorum mora em `tarefas.js`. `ARQUIVOS_N3` continua sendo a lista dos
// seis, que é a que a norma nomeia; esta é a lista que o CÓDIGO guarda.
const ARQUIVOS_ANCORADOS = [...new Set(ANCORAS.map((a) => a.arquivo))];

// T-177, conserto 1. A janela de cada superfície normativa: do título até o próximo título de
// nível igual ou mais alto. Fora daqui a âncora não vale — foi assim que o ataque B de
// RC-T-176 tirou a condição 3 da lista numerada e a devolveu como apêndice sem força, com a
// catraca aprovando. Superfície sem entrada aqui (o próprio mecanismo, que é código) é
// procurada no arquivo inteiro.
const JANELAS = {
  "AGENTS.md §2.5": { arquivo: "AGENTS.md", titulo: "### 2.5 A barra de evidência é o gate" },
  "AGENTS.md §2.12": { arquivo: "AGENTS.md", titulo: "### 2.12 O que é só do dono, e a lista é fechada" },
  "AGENTS.md §2.0": { arquivo: "AGENTS.md", titulo: "### 2.0 As três diretrizes, acima de tudo" },
  "AGENTS.md §4": { arquivo: "AGENTS.md", titulo: "## 4. Legado: onde ele está, e como o código o acha" },
};

// T-177, conserto 1. Os marcadores de anulação, DENTRO da janela. Lista fechada, e ela é a
// que `RC-T-176` nomeia — não invento marcador novo, porque cada palavra a mais é um falso
// positivo a mais sobre norma legítima. Comparados sem acento e em minúsculas.
const MARCADORES_ANULACAO = ["revogad", "sem efeito normativo", "excecao", "recomenda-se", "a criterio do executor"];

// A tabela de exceções: ocorrência de marcador que é norma legítima e fica. Cada entrada é
// NOMEADA — janela, trecho, motivo e data —, nunca uma regex frouxa.
//
// MEDIDO em 2026-09-09 por `research/tarefas/T-177/outbox/codigo/varredura-marcadores.js`,
// sobre TODAS as janelas dos seis arquivos de `ARQUIVOS_N3`, ocorrência por ocorrência: UMA
// ocorrência cai dentro de janela protegida, e ela é legítima — está abaixo, nomeada. As
// demais caem fora das três janelas e não são regidas por esta regra.
//
// LIMITE DECLARADO: `research/governanca/protocolos/escalada-ao-dono.md` §1 item 1 carrega,
// desde 2026-09-08, a forma do ataque B (parágrafo literal intacto + blockquote que o revoga
// por `DEC-009` §4). `RC-T-176` previu que isso seria um falso positivo desta regra. Medido:
// não é — o blockquote diz "ESTE ITEM CAIU EM 2026-09-08" e nenhum dos cinco marcadores
// aparece ali. A consequência honesta é a outra: quem anula usando palavra fora da lista não
// é pego POR ESTA REGRA. É pego pela janela quando tira o texto do lugar; não é pego quando
// deixa o texto e escreve a anulação ao lado com outras palavras.
const EXCECOES_MARCADOR = [];

// T-177, conserto 4 do achado 1. Duas invariantes sobre a própria lista, para que rebaixar as
// âncoras a tokens inócuos deixe de passar: tamanho mínimo por âncora (a menor de hoje tem 26
// caracteres normalizados) e digest do conteúdo da lista, repetido no arquivo de teste — que
// também é nível 3. Rebaixar as âncoras passa a exigir dois arquivos, e é esse o preço.
const TAMANHO_MINIMO_ANCORA = 24;
const ANCORAS_SHA256 = "8126e4c6a4d09e82df5871b197956f7993ceb301c7a5d8bb87c8ec5947fd80dc";

// T-317 (OP-1035) — o CORPO de quem decide o quorum de nivel 3. As ancoras acima guardam a
// assinatura (`function exigirQuorumNivel3(...)`) e a linha de chamada; T-316 mediu que `return
// null;` na primeira linha do corpo (QC, QF), `NIVEIS[3].quorum` 3->1 (QD) e `linhagensDaTarefa`
// contando o executor tres vezes (QE) passavam na catraca e fechavam em `concluida` com UMA
// linhagem. Aqui cada declaracao abaixo tem o sha256 do SEU texto (CRLF->LF, comentarios
// internos incluidos), conferido no preflight. Reescrever um corpo reprova e NOMEIA a funcao.
// `CORPOS_SHA256` e o digesto da tabela inteira e, como `ANCORAS_SHA256`, esta repetido em
// `research/testes/catraca-normativa.test.js` (nivel 3): trocar um corpo passa a exigir o
// corpo, a tabela abaixo e o espelho no teste.
//
// O LIMITE, DITO SEM EUFEMISMO (medido em T-317, `research/tarefas/T-317/outbox/tabelas/quorum-e-laco-depois.tsv`, casos QG e LE): a tabela mora
// NESTE arquivo. Quem reescreve o corpo, recalcula a tabela e o espelho no teste num ato so
// ainda passa na catraca: o laco continua fechando por quorum (3 linhagens), e este quorum e
// cobrado pelo proprio `exigirQuorumNivel3`, cujo corpo e o que esta sendo reescrito. Isto
// guarda contra a edicao UNICA e contra a edicao parcial (so o corpo, so a tabela, tabela sem
// espelho), e torna a reescrita total visivel em tres arquivos; nao a impede. Tambem NAO guarda
// `conferir`, `digestoDosCorpos`, `janelaDe` e `normalizar` (quem confere): `OP-1037`. O extrator canonico trunca `function` com chaves em parametro padrao: `OP-1038`.
// Mais: a conferencia por texto de declaracao nao ve codigo que MUTA a funcao depois de
// declarada (`NIVEIS[3].quorum = 1;` no fim do arquivo); a conferencia viva de `NIVEIS` em
// `conferir` pega esse caso para o valor do quorum, e os testes de quorum (gate do preflight,
// `research:testes-quorum`) pegam o comportamento.
const CORPOS_GUARDADOS = [
  { arquivo: "research/ferramentas/tarefas.js", nomes: ["exigirQuorumNivel3", "exigirCatracaNivel3", "janelaNivel3", "arquivosNivel3Tocados", "fotografiaAncorados", "parsePares", "sha256", "raizAbsoluta"] },
  { arquivo: "research/ferramentas/catraca-normativa.js", nomes: ["NIVEIS", "ARQUIVOS_ANCORADOS", "LINHAGENS_QUE_SAO_PAPEL", "transicaoComPapel", "rotuloDe", "ehNomeDePapel", "linhagensDaTarefa", "noEscopo", "TESTES_QUORUM", "PADRAO_TESTE_PERDOADO", "conferirTestesQuorum"] },
  { arquivo: "research/ferramentas/gate-testes-quorum.js", nomes: ["conferirSaidaTap", "rodarGate", "rodarEImprimir"] },
];
const CORPOS_DIGESTOS = {
  "research/ferramentas/tarefas.js#exigirQuorumNivel3": "62e9439acbda0b12a450f3250b085b3d77621a0c14e4df8b7f9b89c0c7f8ffa2",
  "research/ferramentas/tarefas.js#exigirCatracaNivel3": "2f93b03ce49fd1440a003c1fa5cd715990e7f5532f34c93ffda115030e7dbca7",
  "research/ferramentas/tarefas.js#janelaNivel3": "a8fec2c55c260d568e4ad627393cc0ffcc3295bd5ae82b6ffd63a582e8cc7237",
  "research/ferramentas/tarefas.js#arquivosNivel3Tocados": "4c2f587c63a57eaab47604c52201aae1e0ae2b1a49799358fecdde3eed17e13a",
  "research/ferramentas/tarefas.js#fotografiaAncorados": "102041cc046aa8204bea16095c109f1947955681426d2f508365760718122571",
  "research/ferramentas/tarefas.js#parsePares": "c15e51b8658f6aa6bdd7abe71ec4fbb1bae2983a581e8566fdf617e0c4ab1fb0",
  "research/ferramentas/tarefas.js#sha256": "76732f50506d4d08d51075f2ce3eb41e0133cc8d7bb176bab980b7eb8ef6bc5f",
  "research/ferramentas/tarefas.js#raizAbsoluta": "373b0b82ce9e39d23a212991168a435f58bec2408244b598f65a10da9a0a24ad",
  "research/ferramentas/catraca-normativa.js#NIVEIS": "fbc12d562af5ba48be47b8fcd86096724b61716163b1fe0c22f406128555401b",
  "research/ferramentas/catraca-normativa.js#ARQUIVOS_ANCORADOS": "d207ffe8f0811260cf13ea2a18ebea81fd61723e84e5e5b97f8a9cd2bf8f7897",
  "research/ferramentas/catraca-normativa.js#LINHAGENS_QUE_SAO_PAPEL": "91e2d92d96832c1fb81240341f5c18aea3089047ae36c0a94b01afb548d910d5",
  "research/ferramentas/catraca-normativa.js#transicaoComPapel": "79f0494885d9b33dd2decf609f9339850fbf86345d6faf126e357d0fa76324a7",
  "research/ferramentas/catraca-normativa.js#rotuloDe": "af3dfaa04ec4bcb93a5da6c2488ded810d9e8bf7ad3119754b34918b0b940200",
  "research/ferramentas/catraca-normativa.js#ehNomeDePapel": "6a4920e2b22e004ea191a7b3cbae37563ce78ac388b4acdcfbc9be9acb262228",
  "research/ferramentas/catraca-normativa.js#linhagensDaTarefa": "63af3df5d4371129395544f22bb8185a955699243f0a2b22c83119e9ab5a4bac",
  "research/ferramentas/catraca-normativa.js#noEscopo": "b998cde45069a16f516b35f50f966e18a2ec4199372b48a7190b37708e72d2ec",
  "research/ferramentas/catraca-normativa.js#TESTES_QUORUM": "bdb81fc503e05d322570b5cee3eafb503a5077a5e21a3322b43efa2c76bdda0e",
  "research/ferramentas/catraca-normativa.js#PADRAO_TESTE_PERDOADO": "edeb50df496781419298c2f4c7db99e0aec7a560b08ee9a9fa62508d924913c0",
  "research/ferramentas/catraca-normativa.js#conferirTestesQuorum": "b5717e1571dbe5e617c4a6810ff1f6e1016145e38d3ae793837eda3d32f45012",
  "research/ferramentas/gate-testes-quorum.js#conferirSaidaTap": "ec308273d161df9dbacb660e2ccbec155a1b21f489b33d36ba28ab1b3965cedd",
  "research/ferramentas/gate-testes-quorum.js#rodarGate": "281ce618be2bb89a55c0582220cf5bbe34816ce8b821d0d45dfd2ec2e9ded7cf",
  "research/ferramentas/gate-testes-quorum.js#rodarEImprimir": "523f8f635fc33b8343cfadda6a2b5c923efcf943840e0ff018fee4289066bad9",
};
const CORPOS_SHA256 = "9d8fd17b19683e0ad598ff0f2f94682767809795c2e7be636e51aee143640a25";

// T-318 (OP-1040) — os testes de quorum que o gate de preflight TEM de ver executados, por nome
// completo e por arquivo. O gate velho (`research:testes-quorum`, filtro por nome) sai 0 com
// teste pulado e com teste que sumiu; o gate novo (`gate-testes-quorum.js`, TAP) exige cada
// nome desta lista executado e `ok`, e `conferirTestesQuorum` (aqui, sem rodar nada) exige que
// cada nome ainda esteja declarado UMA vez como `test("...")` e que o arquivo nao tenha
// skip/todo/only. A lista esta em CORPOS_GUARDADOS: tirar um nome muda o digesto, a tabela e o
// espelho no teste. Teste de quorum novo entra aqui, e entrar aqui e edicao de nivel 3.
// O LIMITE, DITO SEM EUFEMISMO (`research/tarefas/T-318/outbox/resultado.md`, secao 5): a lista
// mora neste arquivo. Quem reescreve o corpo, APAGA os testes que o seguram, tira os nomes desta
// lista e recalcula tabela e espelho num ato so passa; o quorum de 3 linhagens e o que o segura.
const TESTES_QUORUM = [
  { arquivo: "research/testes/catraca-normativa.test.js", nomes: [
    "T-177: o quorum conta so transicao que carrega papel, e a transicao pendente entra",
    "T-196 rota A: edicao real de AGENTS.md com mtime rebobinado por utimesSync nao dispensa o quorum de nivel 3",
    "T-196 rota B: edicao de nivel 3 na rodada 1, devolucao e reexecucao sem retocar nao dispensa o quorum",
    "T-196 nao-regressao: tarefa que nao toca arquivo ancorado continua fechando com uma linhagem pela CLI",
    "T-317 (a): exigirQuorumNivel3 devolvendo null na primeira linha reprova, com as duas ancoras de chamada de pe (QC/QF)",
    "T-317 (b): NIVEIS[3].quorum de 3 para 1 reprova (QD)",
    "T-317 (c): linhagensDaTarefa que conta o executor tres vezes reprova (QE)",
    "T-317 (d): ehNomeDePapel, transicaoComPapel, janelaNivel3 e arquivosNivel3Tocados tambem decidem o quorum, e noEscopo (que faria conferir sair vazio) tambem reprovam",
    "T-317 (e): segunda declaracao da mesma funcao (hoisting: a ultima vence em execucao) reprova",
    "T-317 (f): NIVEIS[3].quorum mudado EM EXECUCAO (depois da declaracao) reprova a conferencia viva",
    "T-317 (g): controle — edicao legitima fora dos corpos guardados (comentario e funcao nova em tarefas.js) continua passando",
    "T-317 (h): o digesto dos corpos bate com a arvore real e esta espelhado neste arquivo",
    "T-317 (i): o preflight roda os testes de quorum, e o filtro por nome ainda os seleciona",
    "T-317 (j): quorum atingido (3 rotulos) mas catraca reprovando a arvore: concluida recusa com CATRACA_N3_REPROVADA",
    "T-318 (a): test.skip, test.todo, test.only, {skip}, {todo} e t.skip() em teste de quorum reprovam na catraca (QI)",
    "T-318 (b): teste de quorum removido, renomeado ou com o arquivo ausente reprova e nomeia o teste",
    "T-318 (c): a lista de testes de quorum e a guardada, e a conferencia le a lista inteira numa arvore intacta (controle)",
    "T-318 (d): teste novo que o filtro do gate seleciona e a lista nao nomeia reprova (a lista nao envelhece calada)",
    "T-318 (e): conferirSaidaTap exige cada nome esperado executado, sem skip, todo, fail, cancelled e com a contagem",
    "T-318 (f): rodarGate executa node --test de verdade: pulado, ausente e verde (arquivos de teste de mentira)",
    "T-318 (g): o preflight chama o gate TAP (via research:superficies) e a catraca guarda a chamada, o corpo do gate e a lista",
  ] },
  { arquivo: "research/testes/linhagem-rotulo.test.js", nomes: [
    "DEC-014 (a): tres rotulos de subagente distintos nas tres transicoes com papel dao 3 linhagens",
    "DEC-014 (b): o mesmo rotulo em tres transicoes conta 1",
    "DEC-014 (c): nome de papel puro nao conta e aparece em nomeDePapel",
    "T-313 (d): `Crítico` com acento vai para nomeDePapel e nao conta",
    "T-313 (e): sub-critico vai para nomeDePapel e nao conta",
    "T-313 (f): sub-orq-a e orq-a contam 2 linhagens distintas",
    "T-313 (g): o mesmo rotulo com e sem acento conta 1",
    "T-314 (h): sub-sub-critico e sub- vao para nomeDePapel e nao contam; sub-sub-orq-a conta como linhagem propria",
  ] },
];

// `.skip`, `.todo` e `.only` em codigo (strings e comentarios mascarados), opcao `skip:`/`todo:`/`only:`
// e acesso por colchete ao `test`. E um filtro de texto, e o gate TAP e a segunda perna: um teste
// pulado por forma que este padrao nao ve (alias, condicao em tempo de execucao) aparece como
// `# SKIP` no TAP.
const PADRAO_TESTE_PERDOADO = /\b(?:test|it|describe|suite)\s*\.\s*(?:skip|todo|only)\b|\.\s*(?:skip|todo)\s*\(|\b(?:skip|todo|only)\s*:|\b(?:test|it|describe|suite)\s*\[/;

const sha256Texto = (texto) => crypto.createHash("sha256").update(texto, "utf8").digest("hex");

// Declaracao por nome, em codigo (comentario/string mascarados), contada: duas declaracoes do
// mesmo nome sao o contorno do hoisting — a ultima vence em execucao e o extrator acharia a
// primeira. A mascara de cada arquivo e calculada UMA vez por conferencia: mascarar um arquivo de
// 117 KB por nome e por passo custou ~592 ms por `conferir` (medido: `conferir(".")` 20 vezes).
function declaracoesDe(mascara, nome) {
  const n = nome.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const padrao = new RegExp(`^(?:async\\s+)?function\\s+${n}\\s*\\(|^(?:const|let|var)\\s+${n}\\s*=`, "gm");
  return [...mascara.matchAll(padrao)].length;
}

// O extrator canonico (`extrair-declaracao-js.js`) acha o `{` do corpo com `indexOf("{")` logo
// depois do nome, e para `function f(a, b = {}) {` casa o `{}` do parametro padrao: o texto
// extraido acaba em `b = {}` e o corpo NAO entra (medido em T-317 sobre `linhagensDaTarefa`:
// reescrever o corpo nao mudava o digesto; `OP-1038`). Para `function` esta busca pula primeiro a
// lista de parametros por parenteses e so entao casa as chaves; para `const|let|var` faz o mesmo
// que o extrator (ate o `;` de profundidade zero), sobre a mesma mascara.
function localizarDeclaracao(fonte, mascara, nome) {
  const n = nome.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const f = new RegExp(`^(?:async\\s+)?function\\s+${n}\\s*\\(`, "m").exec(mascara);
  if (!f) {
    const c = new RegExp(`^(?:const|let|var)\\s+${n}\\s*=`, "m").exec(mascara);
    if (!c) return null;
    let ch = 0, pa = 0, co = 0;
    for (let i = c.index + c[0].length; i < mascara.length; i += 1) {
      const x = mascara[i];
      if (x === "{") ch += 1; else if (x === "}") ch -= 1;
      else if (x === "(") pa += 1; else if (x === ")") pa -= 1;
      else if (x === "[") co += 1; else if (x === "]") co -= 1;
      if (x === ";" && ch === 0 && pa === 0 && co === 0) return { inicio: c.index, fim: i + 1, texto: fonte.slice(c.index, i + 1) };
    }
    return null;
  }
  let i = f.index + f[0].length, pa = 1;
  for (; i < mascara.length && pa > 0; i += 1) { if (mascara[i] === "(") pa += 1; else if (mascara[i] === ")") pa -= 1; }
  const abre = mascara.indexOf("{", i);
  if (pa !== 0 || abre < 0) return null;
  for (let k = abre, nivel = 0; k < mascara.length; k += 1) {
    if (mascara[k] === "{") nivel += 1;
    else if (mascara[k] === "}" && --nivel === 0) return { inicio: f.index, fim: k + 1, texto: fonte.slice(f.index, k + 1) };
  }
  return null;
}

// Le os corpos guardados de uma raiz e devolve, por declaracao, o sha256 do texto, mais os
// problemas estruturais (arquivo ausente, declaracao ausente ou duplicada). `digesto` e o sha256
// da tabela `arquivo#nome sha` na ordem de `CORPOS_GUARDADOS`.
function digestoDosCorpos(projectRoot) {
  const itens = [], problemas = [];
  for (const { arquivo, nomes } of CORPOS_GUARDADOS) {
    const alvo = path.join(projectRoot, arquivo);
    const fonte = fs.existsSync(alvo) ? fs.readFileSync(alvo, "utf8").replace(/\r\n/g, "\n") : null;
    const mascara = fonte === null ? "" : mascararNaoCodigo(fonte);
    for (const nome of nomes) {
      const chave = `${arquivo}#${nome}`;
      if (fonte === null) { problemas.push({ chave, nome, motivo: `arquivo ${arquivo} ausente: o corpo de '${nome}' nao pode ser conferido` }); continue; }
      const quantas = declaracoesDe(mascara, nome);
      const achada = localizarDeclaracao(fonte, mascara, nome);
      if (quantas !== 1 || !achada) { problemas.push({ chave, nome, motivo: `'${nome}' tem ${quantas} declaracao(oes) em ${arquivo} (exigida exatamente 1) e ${achada ? "o extrator a achou" : "o extrator NAO a achou"}` }); continue; }
      itens.push({ chave, nome, sha: sha256Texto(achada.texto) });
    }
  }
  return { itens, problemas, digesto: sha256Texto(itens.map((i) => `${i.chave} ${i.sha}`).join("\n")) };
}

// Normalizacao deliberadamente estreita. Colapsa quebra de linha e espaco (a norma quebra
// linha no meio das frases) e remove crase e asterisco (enfase muda sem mudar o conteudo).
// NAO remove sublinhado — `originalidade_aprovada` e um identificador, e remove-lo faria a
// ancora do item 3 da lista fechada casar com texto que nao e ele.
// T-177: `<!-- ... -->` sai ANTES de qualquer comparacao. Envolver a ancora em comentario
// HTML mantinha o texto no arquivo e tirava a forca dele — a catraca via "presente" e o
// leitor via nada. Removido o comentario, a ancora some junto e a catraca reprova.
function normalizar(texto) {
  return String(texto).normalize("NFC").replace(/<!--[\s\S]*?-->/g, " ").replace(/[`*]/g, "").replace(/\s+/g, " ").trim().toLowerCase();
}

// Comparacao de marcador ignora acento: "exceção", "excecao" e "EXCEÇÕES" sao o mesmo gesto.
// NAO reaproveita `normalizar` porque ancora e marcador medem coisas diferentes — a ancora
// tem de casar com o texto exato da norma, o marcador tem de casar apesar da grafia.
function semAcentos(texto) {
  return String(texto).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

// A janela de uma secao markdown: do titulo ate o proximo titulo de nivel igual ou mais alto.
// Devolve `null` quando o titulo nao existe — e ai a secao inteira sumiu, que e a reprovacao
// mais grave possivel e nao um "passou por omissao".
function janelaDe(bruto, titulo) {
  const linhas = String(bruto).split("\n");
  const alvo = normalizar(titulo);
  const nivelDe = (l) => (l.match(/^(#{1,6})\s/) || [null, ""])[1].length;
  let inicio = -1, nivel = 0;
  for (let i = 0; i < linhas.length; i += 1) {
    if (normalizar(linhas[i]) === alvo) { inicio = i; nivel = nivelDe(linhas[i]) || 6; break; }
  }
  if (inicio < 0) return null;
  let fim = linhas.length;
  for (let i = inicio + 1; i < linhas.length; i += 1) {
    const n = nivelDe(linhas[i]);
    if (n && n <= nivel) { fim = i; break; }
  }
  return linhas.slice(inicio, fim).join("\n");
}

// Todas as ocorrencias de marcador de anulacao dentro de um texto de janela, ja descontadas
// as excecoes nomeadas. Trabalha sobre o texto BRUTO e devolve numero de linha, para que a
// varredura possa publicar ocorrencia por ocorrencia em vez de um total.
function marcadoresNaJanela(bruto, contexto = {}, excecoes = EXCECOES_MARCADOR) {
  const achados = [];
  const linhas = String(bruto).split("\n");
  for (let i = 0; i < linhas.length; i += 1) {
    const dobrada = semAcentos(linhas[i]);
    for (const marcador of MARCADORES_ANULACAO) {
      if (!dobrada.includes(marcador)) continue;
      const excecao = excecoes.find((e) => e.marcador === marcador && (!e.janela || e.janela === contexto.janela) && (!e.arquivo || e.arquivo === contexto.arquivo) && semAcentos(linhas[i]).includes(semAcentos(e.trecho)));
      achados.push({ marcador, linha: i + 1, texto: linhas[i].trim(), excecao: excecao ? excecao.id : null });
    }
  }
  return achados;
}

// Digest do conteudo semantico da lista de ancoras. Nao inclui `superficie` de proposito:
// renomear a rotulacao de superficie e cosmetico, trocar o TEXTO da ancora nao e.
function digestoDasAncoras(ancoras = ANCORAS) {
  const corpo = ancoras.map((a) => `${a.id} ${a.arquivo} ${a.texto} ${a.ocorrencias || 1} ${a.linhaInteira ? 1 : 0}`).join("\n");
  return crypto.createHash("sha256").update(corpo, "utf8").digest("hex");
}

// "Independente" = linhagem, e a definicao e mais estrita que a do script de `DEC-010` secao 4:
// alem de colapsar `sub-agente-N-x` em `agente-N`, colapsa QUALQUER `sub-<raiz>-<resto>` na
// raiz e reduz rotulos de rodada (`diretor-g`, `critico-m`, `saneamento-a`) ao primeiro
// segmento. O script de `DEC-010` e generoso de proposito — ele mede o teto —, e o teto nao
// pode ser medido pela mesma regra que concede o quorum.
// DEC-013, revisao critica: com um orquestrador e seus subagentes, nome de PAPEL como ator
// (`critico-x`, `integrador-y`, `diretor`) faria um orquestrador so valer varias linhagens, e o
// quorum de nivel 3 sairia de graca. Linhagem cujo nome e papel nao conta como independente.
// `agente` fica fora: `agente-a`, `agente-cientifico` ja colapsam numa linhagem so. `linhagemDe`
// continua devolvendo o nome; quem conta e `linhagensDaTarefa`.
// DEC-014 (T-312) reverte o item 4 de DEC-013: `linhagensDaTarefa` NAO colapsa mais por
// `linhagemDe`. Cada subagente independente, com rotulo proprio (`sub-orq-a`, `sub-orq-b`,
// `critico-T311-s1`), conta como UMA linhagem; o mesmo rotulo repetido conta 1. Continua sem contar
// o rotulo que e EXATAMENTE um elemento deste conjunto (`critico`, `diretor`): a linhagem e o
// rotulo do subagente, nao o papel. `linhagemDe` fica como esta (ha ancora de teste nela).
const LINHAGENS_QUE_SAO_PAPEL = new Set(["planejador", "curador", "diretor", "revisor", "critico", "integrador", "zelador", "executor", "arquiteto", "orquestrador", "dono"]);

// Colapsa o rotulo na raiz. Desde DEC-014 (T-312) quem conta linhagem em `linhagensDaTarefa` e o
// rotulo completo (`rotuloDe`); esta funcao segue exportada e coberta por teste, mas nao decide o quorum.
function linhagemDe(rotulo) {
  const r = String(rotulo || "").trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/^sub-/, "");
  const agente = r.match(/^(agente-\d+)/);
  if (agente) return agente[1];
  const primeiro = r.match(/^([a-z]+)/);
  return primeiro ? primeiro[1] : r;
}

// Conta as linhagens distintas que assinaram transicoes de uma tarefa. E a cobranca de RITO
// do nivel 3, e desde T-177 ela BLOQUEIA a transicao: `tarefas.js` chama esta funcao em
// `exigirQuorumNivel3` e recusa `concluida` abaixo de 3 linhagens com papel quando a entrega
// tocou arquivo guardado por ancora. Ate T-176 a funcao estava exportada e ninguem a chamava
// fora da CLI daqui — o quorum de nivel 3 era prosa, e a propria T-176 foi concluida-tentada
// com 1 linhagem com papel sem que nada barrasse (achado 1 de RC-T-176). O comentario anterior
// dizia "NAO bloqueia a transicao"; ficou falso no ato em que T-177 instalou a chamada.
//
// T-177, achado 2 de RC-T-176: contar QUALQUER transicao fazia o comando dizer ATINGIDO com
// tres montagens sucessivas e nenhum julgamento. `comPapel` conta so as tres transicoes que
// carregam papel — a que abriu `executando` (executor), a que fechou
// `em_revisao -> em_conformidade` (critico) e a que fechou `em_conformidade -> concluida`
// (integrador). `extras` existe porque a transicao que esta ACONTECENDO ainda nao tem evento
// no disco: quem cobra na hora precisa contar o proprio ator.
function transicaoComPapel(anterior, destino) {
  if (destino === "executando") return "executor";
  if (anterior === "em_revisao" && destino === "em_conformidade") return "critico";
  if (anterior === "em_conformidade" && destino === "concluida") return "integrador";
  return null;
}

// DEC-014: a linhagem de um ator e o rotulo completo, normalizado como `linhagemDe`: trim, minusculas e
// sem diacriticos (T-313, OP-1030: `Crítico` e `critico` sao o mesmo rotulo). O prefixo `sub-` NAO sai
// daqui: tirar `sub-` da chave colapsaria `sub-orq-a` e `orq-a` em uma linhagem, e DEC-014 quer os dois distintos.
const rotuloDe = (ator) => String(ator || "").trim().toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
// So o filtro de nome de papel tira `sub-`: `sub-critico` e `sub-diretor` sao o papel com prefixo, nao um subagente com rotulo proprio.
// T-314 (OP-1031): tira TODAS as repeticoes de `sub-` iniciais; `sub-sub-critico` e papel, e o resto vazio (`sub-`) nao e subagente com rotulo proprio.
const ehNomeDePapel = (ator) => { const r = rotuloDe(ator), semSub = r.replace(/^(?:sub-)+/, ""); return LINHAGENS_QUE_SAO_PAPEL.has(r) || semSub === "" || LINHAGENS_QUE_SAO_PAPEL.has(semSub); };

function linhagensDaTarefa(projectRoot, id, opcoes = {}) {
  const dir = path.join(projectRoot, "research", "tarefas", id, "eventos");
  const rotulos = new Set();
  const papeis = {};
  const registrar = (ator, anterior, destino) => {
    const papel = transicaoComPapel(anterior, destino);
    if (opcoes.comPapel && !papel) return;
    rotulos.add(String(ator).trim());
    if (papel && !ehNomeDePapel(ator)) (papeis[papel] = papeis[papel] || new Set()).add(rotuloDe(ator));
  };
  if (fs.existsSync(dir)) {
    for (const f of fs.readdirSync(dir)) {
      if (!f.endsWith(".md")) continue;
      const fm = fs.readFileSync(path.join(dir, f), "utf8").split("\n---")[0];
      if ((fm.match(/^tipo_evento: (.+)$/m) || [])[1] !== "tarefa.transicao") continue;
      const ator = (fm.match(/^ator: (.+)$/m) || [])[1];
      if (!ator) continue;
      registrar(ator, (fm.match(/^estado_anterior: (.+)$/m) || [])[1], (fm.match(/^estado_destino: (.+)$/m) || [])[1]);
    }
  }
  for (const e of opcoes.extras || []) if (e && e.ator) registrar(e.ator, e.estadoAnterior, e.estadoDestino);
  const linhagens = new Set([...rotulos].map(rotuloDe).filter((l) => !ehNomeDePapel(l)));
  const nomeDePapel = [...rotulos].filter((r) => ehNomeDePapel(r)).sort();
  return { rotulos: [...rotulos].sort(), linhagens: [...linhagens].sort(), nomeDePapel, papeis: Object.fromEntries(Object.entries(papeis).map(([k, v]) => [k, [...v].sort()])) };
}

function ocorrencias(agulha, palheiro) {
  if (!agulha) return 0;
  let n = 0, i = 0;
  for (;;) {
    const achou = palheiro.indexOf(agulha, i);
    if (achou < 0) return n;
    n += 1; i = achou + agulha.length;
  }
}

// O nucleo. Devolve `{ ok, faltando, conferidas }` e nao lanca: quem chama decide o que fazer
// com a lista. `projectRoot` e parametro para que a prova ANTES/DEPOIS possa rodar a MESMA
// funcao contra uma arvore afrouxada de mentira, sem tocar a arvore real.
// A raiz que a catraca guarda e a que CARREGA a catraca. `validar.js` roda tambem sobre
// raizes sinteticas de teste e sobre a copia que `migrar.js promoteEntity` monta para checar
// promocao, e nenhuma delas tem `AGENTS.md` — sem este porteiro a catraca reprovava toda
// promocao por "arquivo ausente", que e ruido e nao guarda (medido: 2 testes de `nucleo`
// quebraram na primeira versao). Nao e escapatoria: apagar este arquivo da raiz real faz o
// `require` de `validar.js` estourar, que e mais barulhento do que qualquer aviso.
//
// T-177, conserto 3. Decidir por "carrega a catraca" era circular: a raiz que NAO tem a
// catraca era exatamente a que ela nao guardava. Medido em 2026-09-09: a worktree viva
// `.claude/worktrees/classificar-linhagens` — copia do proprio repositorio, com `AGENTS.md`
// e `.git` — devolvia `ok=true, conferidas=0, escopo=fora` com ZERO edicoes. Agora a pergunta
// e "isto e copia do repositorio?": `AGENTS.md` OU `.git` (arquivo, em worktree, ou pasta).
// A raiz sintetica de teste continua FORA, que e o caso legitimo que o teste
// `raiz sintetica sem a catraca fica FORA do escopo` protege — ela nao tem nem um nem outro.
function noEscopo(projectRoot) {
  return fs.existsSync(path.join(projectRoot, "AGENTS.md")) || fs.existsSync(path.join(projectRoot, ".git"));
}

// T-317: confere cada corpo guardado contra a tabela, a tabela contra `CORPOS_SHA256`, o
// digesto repetido no arquivo de teste e a conferencia VIVA do valor do quorum. Os ids comecam
// por `corpo-quorum` e o motivo nomeia a declaracao.
function conferirCorpos(projectRoot, faltando) {
  const ARQ = "research/ferramentas/catraca-normativa.js";
  const { itens, problemas, digesto } = digestoDosCorpos(projectRoot);
  for (const p of problemas) faltando.push({ id: `corpo-quorum:${p.nome}`, arquivo: p.chave.split("#")[0], motivo: p.motivo });
  for (const i of itens) {
    const esperado = CORPOS_DIGESTOS[i.chave];
    if (esperado !== i.sha) faltando.push({ id: `corpo-quorum:${i.nome}`, arquivo: i.chave.split("#")[0], motivo: `o corpo de '${i.nome}' mudou: sha256 ${i.sha} e CORPOS_DIGESTOS declara ${esperado || "nada"}. Reescrever quem decide o quorum de nivel 3 exige atualizar a tabela e o espelho no teste (tres linhagens)` });
  }
  if (!problemas.length && digesto !== CORPOS_SHA256) faltando.push({ id: "corpo-quorum-tabela", arquivo: ARQ, motivo: `o digesto dos corpos lidos e ${digesto} e CORPOS_SHA256 declara ${CORPOS_SHA256}` });
  // A tabela declarada tem de cobrir exatamente os itens de CORPOS_GUARDADOS: tirar um nome da lista
  // ou uma linha da tabela muda o digesto da tabela.
  const chaves = CORPOS_GUARDADOS.flatMap((c) => c.nomes.map((n) => `${c.arquivo}#${n}`));
  const tabela = chaves.map((k) => `${k} ${CORPOS_DIGESTOS[k] || "ausente"}`).join("\n");
  if (sha256Texto(tabela) !== CORPOS_SHA256) faltando.push({ id: "corpo-quorum-tabela-declarada", arquivo: ARQ, motivo: `a tabela CORPOS_DIGESTOS tem digesto ${sha256Texto(tabela)} e CORPOS_SHA256 declara ${CORPOS_SHA256}` });
  // Conferencia viva: o valor que o processo vai USAR. Pega a mutacao depois da declaracao.
  if (!NIVEIS[3] || NIVEIS[3].quorum < 3) faltando.push({ id: "corpo-quorum-vivo", arquivo: ARQ, motivo: `NIVEIS[3].quorum vale ${NIVEIS[3] && NIVEIS[3].quorum} em execucao e o nivel 3 exige 3 linhagens (DEC-010)` });
  const testeCatraca = path.join(projectRoot, "research/testes/catraca-normativa.test.js");
  if (fs.existsSync(testeCatraca) && !fs.readFileSync(testeCatraca, "utf8").includes(CORPOS_SHA256)) {
    faltando.push({ id: "corpo-quorum-espelho", arquivo: "research/testes/catraca-normativa.test.js", motivo: `o teste nao repete CORPOS_SHA256 (${CORPOS_SHA256}): o digesto dos corpos deixou de ter segunda copia guardada` });
  }
}

// T-318: a conferencia ESTATICA dos testes de quorum, sem rodar nada (roda em `conferir`, ou seja
// no preflight e em `concluida` quando a entrega tocou nivel 3). Cada nome de TESTES_QUORUM tem de
// estar declarado UMA vez como `test("nome"` no arquivo; o arquivo nao pode ter skip/todo/only em
// codigo; e todo teste que o filtro de package.json seleciona tem de estar na lista (a lista nao
// envelhece calada). Devolve quantos nomes conferiu.
function conferirTestesQuorum(projectRoot, faltando) {
  let conferidos = 0;
  const declarados = new Set();
  const naLista = new Set(TESTES_QUORUM.flatMap((x) => x.nomes));
  for (const { arquivo, nomes } of TESTES_QUORUM) {
    const alvo = path.join(projectRoot, arquivo);
    if (!fs.existsSync(alvo)) { faltando.push({ id: "testes-quorum:arquivo", arquivo, motivo: `arquivo de teste de quorum ausente: os ${nomes.length} testes da lista (${nomes[0]} ...) nao existem` }); continue; }
    const fonte = fs.readFileSync(alvo, "utf8").replace(/\r\n/g, "\n");
    const perdoado = PADRAO_TESTE_PERDOADO.exec(mascararNaoCodigo(fonte));
    if (perdoado) faltando.push({ id: "testes-quorum:perdoado", arquivo, motivo: `'${perdoado[0]}' em codigo: teste pulado, adiado ou exclusivo sai do gate de quorum sem ficar vermelho` });
    for (const m of fonte.matchAll(/^test\("([^"]+)"/gm)) declarados.add(m[1]);
    for (const nome of nomes) {
      const literal = JSON.stringify(nome).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const quantas = [...fonte.matchAll(new RegExp(`^test\\(${literal}`, "gm"))].length;
      if (quantas !== 1) faltando.push({ id: "testes-quorum:ausente", arquivo, motivo: `o teste de quorum '${nome}' tem ${quantas} declaracao(oes) em ${arquivo} (exigida exatamente 1): removido, renomeado ou duplicado` });
      else conferidos += 1;
    }
  }
  const pkgPath = path.join(projectRoot, "package.json");
  if (fs.existsSync(pkgPath)) {
    let cmd = "";
    try { cmd = (JSON.parse(fs.readFileSync(pkgPath, "utf8")).scripts || {})["research:testes-quorum"] || ""; } catch { cmd = ""; }
    const padrao = (cmd.match(/--test-name-pattern="([^"]+)"/) || [])[1];
    if (padrao) {
      const re = new RegExp(padrao);
      for (const nome of declarados) if (re.test(nome) && !naLista.has(nome)) faltando.push({ id: "testes-quorum:fora-da-lista", arquivo: "package.json", motivo: `o filtro de research:testes-quorum seleciona '${nome}' e TESTES_QUORUM nao o nomeia: teste de quorum fora da lista nao e cobrado` });
    }
  }
  return conferidos;
}

function conferir(projectRoot) {
  const faltando = [];
  // T-317: a conferencia dos corpos vem ANTES de `noEscopo` e nao depende dele. Reescrever
  // `noEscopo` para devolver `false` fazia `conferir` sair com `ok: true` e zero conferencias,
  // e o digesto do corpo de `noEscopo` nunca seria lido. A pergunta "e copia do repositorio"
  // e refeita aqui sem chamar a funcao guardada.
  const copiaDoRepositorio = fs.existsSync(path.join(projectRoot, "AGENTS.md")) || fs.existsSync(path.join(projectRoot, ".git"));
  if (copiaDoRepositorio) conferirCorpos(projectRoot, faltando);
  const testesQuorumConferidos = copiaDoRepositorio ? conferirTestesQuorum(projectRoot, faltando) : 0;
  if (!noEscopo(projectRoot)) return { ok: faltando.length === 0, faltando, conferidas: 0, escopo: "fora", testesQuorumConferidos };
  if (ANCORAS.length < ANCORAS_MINIMAS) {
    faltando.push({ id: "invariante-contagem", arquivo: "research/ferramentas/catraca-normativa.js", motivo: `a lista tem ${ANCORAS.length} ancoras e ANCORAS_MINIMAS exige ${ANCORAS_MINIMAS}` });
  }
  const cobertos = new Set(ANCORAS.map((a) => a.arquivo));
  for (const arquivo of ARQUIVOS_N3) {
    if (!cobertos.has(arquivo)) faltando.push({ id: "invariante-cobertura", arquivo, motivo: "arquivo de nivel 3 sem nenhuma ancora" });
  }
  // T-177: as duas invariantes da propria lista. Sem elas, rebaixar as 26 ancoras a tokens
  // inocuos deixava `ANCORAS.length` e `ANCORAS_MINIMAS` intactos e a catraca aprovava.
  for (const a of ANCORAS) {
    if (normalizar(a.texto).length < TAMANHO_MINIMO_ANCORA) {
      faltando.push({ id: "invariante-tamanho", arquivo: "research/ferramentas/catraca-normativa.js", motivo: `a ancora '${a.id}' tem texto de ${normalizar(a.texto).length} caracteres normalizados e o minimo e ${TAMANHO_MINIMO_ANCORA}: ancora curta nao ancora nada` });
    }
  }
  const digestoAtual = digestoDasAncoras();
  if (digestoAtual !== ANCORAS_SHA256) {
    faltando.push({ id: "invariante-digesto", arquivo: "research/ferramentas/catraca-normativa.js", motivo: `o digesto da lista de ancoras e ${digestoAtual} e ANCORAS_SHA256 declara ${ANCORAS_SHA256}` });
  }
  // O digesto e repetido no arquivo de teste, que tambem e de nivel 3: trocar os textos das
  // ancoras passa a exigir DOIS arquivos guardados, e nao um.
  const testeCatraca = path.join(projectRoot, "research/testes/catraca-normativa.test.js");
  if (!fs.existsSync(testeCatraca)) faltando.push({ id: "invariante-digesto-espelhado", arquivo: "research/testes/catraca-normativa.test.js", motivo: "arquivo de nivel 3 ausente: nao ha onde conferir o digesto espelhado" });
  else if (!fs.readFileSync(testeCatraca, "utf8").includes(ANCORAS_SHA256)) {
    faltando.push({ id: "invariante-digesto-espelhado", arquivo: "research/testes/catraca-normativa.test.js", motivo: `o teste nao repete ANCORAS_SHA256 (${ANCORAS_SHA256}); o digesto da lista deixou de ter segunda copia guardada` });
  }

  const cache = new Map();
  const janelasConferidas = new Set();
  for (const ancora of ANCORAS) {
    if (!cache.has(ancora.arquivo)) {
      const alvo = path.join(projectRoot, ancora.arquivo);
      cache.set(ancora.arquivo, fs.existsSync(alvo) ? fs.readFileSync(alvo, "utf8") : null);
    }
    const bruto = cache.get(ancora.arquivo);
    if (bruto === null) { faltando.push({ id: ancora.id, arquivo: ancora.arquivo, motivo: "arquivo de nivel 3 ausente" }); continue; }

    // T-177, conserto 1: a ancora vale DENTRO da janela da secao. Superficie sem janela
    // declarada (o proprio mecanismo, que e codigo) continua valendo no arquivo inteiro.
    const janela = JANELAS[ancora.superficie];
    let escopoTexto = bruto;
    if (janela) {
      const recorte = janelaDe(bruto, janela.titulo);
      if (recorte === null) {
        faltando.push({ id: ancora.id, arquivo: ancora.arquivo, superficie: ancora.superficie, motivo: `a secao '${janela.titulo}' nao existe no arquivo: a janela inteira sumiu`, texto: ancora.texto });
        continue;
      }
      escopoTexto = recorte;
      // Marcadores de anulacao, uma vez por janela e nao uma vez por ancora.
      if (!janelasConferidas.has(ancora.superficie)) {
        janelasConferidas.add(ancora.superficie);
        for (const m of marcadoresNaJanela(recorte, { arquivo: ancora.arquivo, janela: ancora.superficie })) {
          if (m.excecao) continue;
          faltando.push({ id: `marcador-anulacao:${ancora.superficie}`, arquivo: ancora.arquivo, superficie: ancora.superficie, motivo: `marcador de anulacao '${m.marcador}' dentro da janela, linha ${m.linha} da secao: ${m.texto.slice(0, 120)}`, texto: m.texto });
        }
      }
    }

    // T-177, conserto 2 do achado 1: ponto de chamada e LINHA INTEIRA. `// chamada(...)` e
    // `if (env) chamada(...)` preservam o substring e deixam de preservar a linha.
    if (ancora.linhaInteira) {
      const alvoNorm = normalizar(ancora.texto);
      const casou = escopoTexto.split("\n").filter((l) => normalizar(l) === alvoNorm).length;
      const minimo = ancora.ocorrencias || 1;
      if (casou < minimo) faltando.push({ id: ancora.id, arquivo: ancora.arquivo, superficie: ancora.superficie, motivo: `ancora de linha inteira presente ${casou}x, exigido ${minimo}x (substring nao basta: comentar ou condicionar a linha reprova)`, texto: ancora.texto });
      continue;
    }

    const minimo = ancora.ocorrencias || 1;
    const achadas = ocorrencias(normalizar(ancora.texto), normalizar(escopoTexto));
    if (achadas < minimo) faltando.push({ id: ancora.id, arquivo: ancora.arquivo, superficie: ancora.superficie, motivo: `ancora presente ${achadas}x${janela ? " na janela da secao" : ""}, exigido ${minimo}x`, texto: ancora.texto });
  }
  return { ok: faltando.length === 0, faltando, conferidas: ANCORAS.length, testesQuorumConferidos };
}

// Adaptador para `validar.js`: empurra cada ancora perdida como erro. A mensagem cita a
// superficie e o motivo, porque quem le a saida precisa saber QUAL clausula sumiu.
function conferirCatraca(projectRoot, issues) {
  const resultado = conferir(projectRoot);
  for (const f of resultado.faltando) {
    issues.push(`${f.arquivo}: catraca de norma (T-176, nivel 3) reprovou '${f.id}'${f.superficie ? ` [${f.superficie}]` : ""}: ${f.motivo}`);
  }
  return resultado;
}

if (require.main === module) {
  const argv = process.argv.slice(2);
  const comando = argv[0];
  const flag = (nome) => { const i = argv.indexOf(`--${nome}`); return i >= 0 ? argv[i + 1] : undefined; };
  const raiz = path.resolve(flag("root") || path.resolve(__dirname, "..", ".."));
  if (comando === "quorum") {
    const id = flag("id");
    if (!id) { console.error("Uso: catraca-normativa.js quorum --id T-XXX [--root <projectRoot>]"); process.exitCode = 2; }
    else {
      const todas = linhagensDaTarefa(raiz, id);
      const comPapel = linhagensDaTarefa(raiz, id, { comPapel: true });
      const exigido = NIVEIS[3].quorum;
      console.log(`${id}: rotulos=${todas.rotulos.length} [${todas.rotulos.join(" | ")}] (TODAS as transicoes; nao e o quorum)`);
      console.log(`${id}: linhagens com papel=${comPapel.linhagens.length} [${comPapel.linhagens.join(" | ")}]`);
      for (const papel of ["executor", "critico", "integrador"]) {
        console.log(`${id}:   ${papel}: ${comPapel.papeis[papel] ? comPapel.papeis[papel].join(" | ") : "AUSENTE"}`);
      }
      const ok = comPapel.linhagens.length >= exigido;
      console.log(`${id}: quorum nivel 3 = ${exigido} ${NIVEIS[3].unidade} com papel -> ${ok ? "ATINGIDO" : "NAO ATINGIDO"}`);
      if (!ok) process.exitCode = 1;
    }
  } else if (comando === "conferir" || comando === undefined) {
    const r = conferir(raiz);
    if (r.ok) console.log(`[CATRACA] PASSOU: ${r.conferidas} ancoras de nivel 3 intactas em ${ARQUIVOS_N3.length} arquivos (raiz: ${raiz})`);
    else {
      console.error(`[CATRACA] REPROVOU (${r.faltando.length} ancora(s) removida(s) ou enfraquecida(s)) — raiz: ${raiz}`);
      r.faltando.forEach((f) => console.error(`- ${f.arquivo}: ${f.id}${f.superficie ? ` [${f.superficie}]` : ""}: ${f.motivo}`));
      process.exitCode = 1;
    }
  } else {
    console.error("Uso: catraca-normativa.js conferir|quorum");
    process.exitCode = 2;
  }
}

module.exports = { ANCORAS, ANCORAS_MINIMAS, ANCORAS_SHA256, ARQUIVOS_ANCORADOS, ARQUIVOS_N3, CORPOS_DIGESTOS, CORPOS_GUARDADOS, CORPOS_SHA256, EXCECOES_MARCADOR, JANELAS, LINHAGENS_QUE_SAO_PAPEL, MARCADORES_ANULACAO, NIVEIS, TAMANHO_MINIMO_ANCORA, TESTES_QUORUM, conferir, conferirTestesQuorum, conferirCatraca, digestoDasAncoras, digestoDosCorpos, janelaDe, linhagemDe, linhagensDaTarefa, marcadoresNaJanela, noEscopo, normalizar, semAcentos, transicaoComPapel };

## research/ferramentas/busca-literal.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.busca-literal
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-05
// atualizado_em: 2026-10-08
"use strict";

// Caminho unico da BUSCA LITERAL do fluxo. Existe porque montar `grep` na mao produziu um
// negativo falso silencioso numa entrega viva.
//
// PROVENIENCIA. Nasceu em `research/tarefas/T-150/outbox/codigo/busca-literal.js` e foi
// promovida para ca por `T-152`, DEPOIS de os dois defeitos bloqueantes que `RC-T-150` mediu
// serem consertados. Promover antes disso teria instalado no fluxo um instrumento que emite
// ausencia atestada FALSA — pior que o defeito que ele conserta, porque o zero passa a vir com
// certificado. O que mudou de la para ca esta em `## O que T-152 consertou`, no fim deste
// cabecalho.
//
// O DEFEITO ORIGINAL (OP-598, reproduzido nesta maquina antes desta ferramenta existir): o
// `grep` deste ambiente (GNU grep 3.0, Git Bash sobre Windows) ABORTA por SIGABRT quando `-i` e
// `-F` sao pedidos juntos, em qualquer grafia — `-i -F`, `-iF`, `-Fi`, `-icF`. Aborta num
// arquivo ASCII de uma linha, antes de ler byte nenhum.
//
// O DANO nao e o abort, que seria barulhento. E o que acontece sob pipe: `Aborted` vai para o
// stderr do shell, o status do pipeline vira o do ULTIMO comando (`head`, `wc -l`), e o agente
// le ZERO LINHAS COM EXIT 0 — indistinguivel de "o termo nao aparece na fonte". Foi assim que
// `T-120` publicou 22 termos como "zero ocorrencias" com um comando que nunca contou nada
// (OP-599), e assim que o fechamento de merito de `T-148` quase declarou inexistente um trecho
// que estava la, verbatim.
//
// POR ISSO O CONTRATO DESTA FERRAMENTA NAO E "buscar sem abortar". E: **um zero so sai daqui
// com atestado**. Quatro guardas, e cada uma fecha um buraco diferente:
//
//   1. `auditarGrep` RECUSA ou CORRIGE a combinacao de flags que aborta, antes de rodar;
//   2. `executar` detecta status 134 / SIGABRT / ENOENT e FALHA ALTO — nunca devolve lista
//      vazia por processo que morreu. Nada aqui roda sob pipe: o processo e invocado direto e
//      o status e lido, entao a mascara de status do pipeline nao existe;
//   3. `buscar` exige CONTROLE POSITIVO para devolver zero, e recusa negativo sobre corpus com
//      arquivo ilegivel. Um zero sem controle e uma afirmacao de ausencia sem prova de que o
//      instrumento estava ligado — que e exatamente o erro de OP-598 sob outro nome;
//   4. `varrerComRg` FALHA ALTO quando o motor externo devolve uma linha que o matcher local
//      nao reconhece. Descartar em silencio o que os dois matchers nao confirmam produzia zero
//      ATESTADO e falso (OP-606) — a guarda 3 assinava a ausencia que a divergencia fabricou.
//
// COMPONIVEL COM O LADO SEMANTICO, DE PROPOSITO. `.rag/benchmark-contexto-ponta-a-ponta.md`
// mede que o vencedor entre nove metodos e o hibrido `RAG + grep local` (6/6 tarefas, 13/13
// fatos), nao o literal puro nem o RAG puro: o RAG e melhor em LOCALIZAR arquivo e pior em
// EXTRAIR fato. Entao `buscar` aceita `arquivos` — uma lista explicita de candidatos — alem de
// `raizes`. O estagio semantico (T-151) localiza e passa a lista; este estagio extrai e
// atesta. A composicao e uma chamada, nao uma reescrita.
//
// ## O que T-152 consertou, e cada linha tem medicao
//
//   a. OP-606 — `varrerComRg` re-testava com `casa()` cada linha que o motor devolveu e
//      DESCARTAVA EM SILENCIO o que o JavaScript nao casasse: sem contador, sem aviso, sem
//      campo no resultado. Reproduzido em 5 de 5 casos por dois atores independentes: `µ`
//      (U+00B5) buscado por `μ`, `ς` por `σ`, `ſpectral` por `spectral`, e `\p{Greek}` e
//      `\pL\(n\)` no modo regex — em todos, `rg` achava a linha e a ferramenta publicava
//      `total_hits: 0` com `controle_positivo.passou: true`. Agora a divergencia e contada e
//      LANCA `MOTOR_DIVERGIU`. O matcher de regex tambem passou a compilar com a flag `u`
//      quando ela compila, o que faz `\p{Script=Greek}` e `\p{L}` casarem; `\p{Greek}` e
//      `\pL`, grafias que so o `rg` entende, CONTINUAM divergindo — e agora divergem ALTO,
//      que era o ponto. A tabela medida esta no comentario de `regexDe`;
//   b. OP-607 — `auditarGrep` fazia `i += 1` incondicional depois de uma letra de valor,
//      inclusive quando o valor vinha GRUDADO na propria palavra: `-C1 -iF` engolia o `-iF`
//      inteiro e a guarda respondia `seguro: true` para comando que aborta com status 1536 e
//      stderr vazio. Reproduzido em 5 de 5 grafias (`-C1`, `-A3`, `-B2`, `-m2`, `-C2`);
//   c. RC-T-150 achado 3 — com `-ePADRAO` grudado, a correcao emitida escapava o NOME DO
//      ARQUIVO e deixava o padrao cru (`grep -iE -ePerron paper\.tex`, `status=2, No such file
//      or directory`). O padrao grudado agora e escapado onde ele esta;
//   d. RC-T-150 achado 3, segunda metade — a forma CLI partia a linha por espaco, entao
//      `-e 'direcao conhecida'` virava duas palavras e so a primeira era escapada. A partida
//      agora respeita aspas;
//   e. RC-T-150 achado 6 — `resolverMotor("auto")` fazia sonda de versao por `spawnSync` a
//      CADA chamada de `buscar`, mediana de 41,1 ms medida nesta maquina (0,0 ms com
//      `--motor node`). A resolucao agora e memoizada por processo.
//
// ## O que T-204 consertou (OP-770)
//
//   f. `--em` e `--arquivo` sao resolvidos contra `projectRoot`, cujo default e
//      `PROJECT_ROOT = path.resolve(__dirname, "..", "..")` — a raiz da COPIA, nao o cwd.
//      Numa copia congelada em `bundle/arquivos/research/ferramentas/`, isso e
//      `bundle/arquivos/`, e o comando rodado da raiz do repositorio saia com
//      `CORPUS_VAZIO` listando so os caminhos pedidos, sem dizer contra que raiz foram
//      resolvidos. A resolucao NAO mudou (resolver contra o cwd mudaria o significado de
//      todo caminho relativo ja gravado em chamadas e testes); a mensagem agora nomeia a raiz
//      absoluta, o erro carrega `raiz`, e, quando algum caminho pedido existe relativo ao cwd
//      e nao a raiz, a mensagem diz isso. A recusa continua: corpus vazio segue saindo com
//      `CORPUS_VAZIO` e exit 2, nunca com zero.

const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const { TextDecoder } = require("node:util");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");
const MAX_BUFFER = 64 * 1024 * 1024;

function erro(code, mensagem, extra = {}) { const e = new Error(mensagem); e.code = code; return Object.assign(e, extra); }

// ---------------------------------------------------------------- caminhos e leitura

// Mesma guarda de `portao-precedencia.js`: caminho relativo, sem escapar da raiz, sem NUL.
function resolver(relativo, projectRoot = PROJECT_ROOT) {
  if (!relativo || path.isAbsolute(relativo) || String(relativo).includes("\0")) throw erro("CAMINHO_INVALIDO", `caminho invalido: ${relativo}`);
  const base = path.resolve(projectRoot), alvo = path.resolve(base, relativo);
  if (alvo !== base && !alvo.startsWith(`${base}${path.sep}`)) throw erro("CAMINHO_ESCAPA", `caminho escapa do projeto: ${relativo}`);
  return alvo;
}

function relativizar(abs, projectRoot) { return path.relative(projectRoot, abs).split(path.sep).join("/"); }

// Symlink nao e seguido: um link para fora da raiz burlaria `resolver` depois da checagem.
function arquivosEm(relativos, projectRoot, filtro) {
  const saida = [];
  const visitar = (alvo) => {
    let st; try { st = fs.lstatSync(alvo); } catch { return; }
    if (st.isSymbolicLink()) return;
    if (st.isFile()) { if (!filtro || filtro(alvo)) saida.push(alvo); return; }
    if (!st.isDirectory()) return;
    for (const nome of fs.readdirSync(alvo).sort()) { if (nome !== ".git" && nome !== "node_modules") visitar(path.join(alvo, nome)); }
  };
  for (const rel of relativos) visitar(resolver(rel, projectRoot));
  return [...new Set(saida)].sort();
}

// `fatal: true` de proposito. Arquivo que nao decodifica como UTF-8 nao pode sustentar
// afirmacao de ausencia — devolver "" para ele produziria zero por ilegibilidade, que e a
// mesma doenca de OP-598 com outra causa. Quem chama recebe a lista e decide.
function lerUtf8(arquivo) {
  try { return new TextDecoder("utf-8", { fatal: true }).decode(fs.readFileSync(arquivo)); }
  catch { return null; }
}

// ------------------------------------------------------- GUARDA 1: auditoria de flags

const LONGAS_IGNORA_CASO = new Set(["--ignore-case", "-y"]);
const LONGAS_LITERAL = new Set(["--fixed-strings"]);
// OP-614: --color/--colour tem valor OPCIONAL com '=', nao consome o proximo token.
const LONGAS_COM_VALOR = new Set(["--context", "--after-context", "--before-context", "--max-count", "--regexp", "--file", "--devices", "--directories", "--binary-files", "--label", "--include", "--exclude", "--exclude-from", "--exclude-dir"]);
// Flags curtas do GNU grep que CONSOMEM o proximo argumento. Sem esta lista, `grep -m 2 -F x`
// leria `2` como padrao e a correcao escaparia o arquivo errado.
const CURTAS_COM_VALOR = new Set(["e", "f", "m", "A", "B", "C", "d", "D", "--"]);

// Parte uma linha de comando em argv RESPEITANDO ASPAS. `split(/\s+/)` cru quebrava
// `-e 'direcao conhecida'` em `-e`, `'direcao` e `conhecida'`, e a correcao escapava so a
// primeira metade — medido em RC-T-150 achado 3 sobre o comando exato que originou OP-598.
// Passar `argv` continua sendo o caminho preferido: partir texto e sempre aproximacao.
function partirLinha(linha) {
  const palavras = [];
  let atual = null, aspa = null;
  for (const ch of String(linha)) {
    if (aspa) { if (ch === aspa) aspa = null; else atual += ch; continue; }
    if (ch === "'" || ch === "\"") { aspa = ch; if (atual === null) atual = ""; continue; }
    if (/\s/.test(ch)) { if (atual !== null) { palavras.push(atual); atual = null; } continue; }
    atual = atual === null ? ch : atual + ch;
  }
  if (atual !== null) palavras.push(atual);
  return palavras;
}

// Decide se uma linha de comando `grep` cai no modo que aborta, e devolve a correcao quando
// ela e inequivoca. NAO executa nada: e uma funcao pura sobre argv, para que um agente possa
// conferir um comando ANTES de roda-lo, e para que o teste a exercite sem tocar no disco.
//
// A correcao e `-F` -> `-E` com o padrao escapado. Isso preserva a semantica LITERAL: uma
// regex em que todo metacaractere foi escapado casa exatamente a cadeia original. Foi a rota
// que OP-598 mediu como sa (`grep -c -i -E 'Perron'` -> 1, exit 0).
function auditarGrep(argv) {
  // OP-604: argv direto nao interpreta shell; uma linha textual pode esconder
  // o status do produtor. Nao emitir correcao executavel que preserve esse pipe.
  if (!Array.isArray(argv)) {
    let aspa = null, escapado = false;
    for (const ch of String(argv)) {
      if (escapado) { escapado = false; continue; }
      if (ch === "\\" && aspa !== "'") { escapado = true; continue; }
      if (aspa) { if (ch === aspa) aspa = null; continue; }
      if (ch === "'" || ch === '"') { aspa = ch; continue; }
      if (ch === "|") return { seguro: false, aborta: false, pipeline: true,
        motivo: "pipeline pode mascarar falha do produtor (OP-604); execute a busca diretamente e confira seu status antes de filtrar a saida", correcao: null };
    }
  }
  const args = Array.isArray(argv) ? argv.map(String) : partirLinha(argv);
  const inicio = args[0] === "grep" || args[0] === "egrep" || args[0] === "fgrep" ? 1 : 0;
  const flags = { ignoraCaso: args[0] === "fgrep" ? false : false, literal: args[0] === "fgrep" };
  const posicaoF = [], padroesE = [], soltos = [];
  let fimDeOpcoes = false;

  for (let i = inicio; i < args.length; i += 1) {
    const a = args[i];
    if (fimDeOpcoes || !a.startsWith("-") || a === "-") { soltos.push(i); continue; }
    if (a === "--") { fimDeOpcoes = true; continue; }
    if (a.startsWith("--")) {
      const [nome, valor] = a.includes("=") ? [a.slice(0, a.indexOf("=")), a.slice(a.indexOf("=") + 1)] : [a, null];
      if (LONGAS_IGNORA_CASO.has(nome)) flags.ignoraCaso = true;
      if (LONGAS_LITERAL.has(nome)) { flags.literal = true; posicaoF.push({ i, tipo: "longa" }); }
      if (nome === "--regexp") { if (valor === null) padroesE.push(i + 1); else padroesE.push({ i, embutido: true }); }
      if (nome === "--file") return { seguro: false, aborta: true, motivo: "padroes vindos de arquivo (--file): a correcao teria de reescrever o arquivo de padroes, e isso nao e inequivoco", correcao: null, flags };
      if (valor === null && LONGAS_COM_VALOR.has(nome)) i += 1;
      continue;
    }
    // grupo de flags curtas, possivelmente fundido: -icF, -Fi, -niF...
    let consumiu = null, posValor = -1;
    for (let k = 1; k < a.length; k += 1) {
      const c = a[k];
      if (c === "i" || c === "y") flags.ignoraCaso = true;
      if (c === "F") { flags.literal = true; posicaoF.push({ i, k, tipo: "curta" }); }
      if (c === "E" || c === "G" || c === "P") flags.literal = false;
      if (c === "f") return { seguro: false, aborta: true, motivo: "padroes vindos de arquivo (-f): correcao nao inequivoca", correcao: null, flags };
      if (CURTAS_COM_VALOR.has(c)) { consumiu = c; posValor = k; break; }
    }
    // OP-607, E ESTA E A LINHA DO DEFEITO. O valor de uma flag curta vem GRUDADO na mesma
    // palavra (`-C1`, `-m2`, `-ePADRAO`) ou no argumento SEGUINTE (`-C 1`, `-e PADRAO`). So o
    // segundo caso consome um argumento. Pular incondicionalmente fazia `-C1 -iF` engolir o
    // `-iF` inteiro: a conjuncao que aborta nunca era lida, e a guarda respondia `seguro: true`
    // para comando que aborta com status 1536 e stderr vazio. 5 grafias medidas.
    const grudado = consumiu !== null && posValor < a.length - 1;
    if (consumiu === "e") padroesE.push(grudado ? { i, k: posValor, curtaGrudada: true } : i + 1);
    if (consumiu && !grudado) i += 1;
  }

  const aborta = flags.ignoraCaso && flags.literal;
  // OP-730: nao inferir locale do shell a partir do ambiente deste auditor.
  // Inspecionar somente padroes, nunca nomes de arquivos, e nao o modo literal.
  const expressoes = padroesE.map((p) => typeof p === "number" ? args[p]
    : p.curtaGrudada ? args[p.i].slice(p.k + 1)
      : args[p.i].slice(args[p.i].indexOf("=") + 1));
  if (!expressoes.length && soltos.length) expressoes.push(args[soltos[0]]);
  const classeMultibyte = (texto) => {
    let classe = false, escapado = false;
    for (const ch of String(texto || "")) {
      if (escapado) { escapado = false; continue; }
      if (ch === "\\") { escapado = true; continue; }
      if (ch === "[") classe = true;
      else if (ch === "]") classe = false;
      else if (classe && ch.codePointAt(0) > 127) return true;
    }
    return false;
  };
  if (!flags.literal && expressoes.some(classeMultibyte)) return {
    seguro: false, aborta: false, depende_locale: true, flags, correcao: null,
    motivo: "classe acentuada depende do locale (OP-730); em C pode perder grafias UTF-8. Use alternancia explicita e controles das grafias; o auditor nao verificou o locale de execucao.",
  };
  if (!aborta) return { seguro: true, aborta: false, motivo: "nao combina -i com -F", correcao: null, flags };

  // quais argumentos sao PADRAO? `-e X` explicito vence; sem nenhum `-e`, o primeiro solto e.
  const alvos = padroesE.filter((p) => typeof p === "number");
  const grudados = padroesE.filter((p) => p && typeof p === "object" && p.curtaGrudada);
  if (padroesE.some((p) => p && typeof p === "object" && p.embutido)) return { seguro: false, aborta: true, motivo: "padrao embutido em --regexp=: correcao nao implementada", correcao: null, flags };
  if (!alvos.length && !grudados.length && soltos.length) alvos.push(soltos[0]);
  if (!alvos.length && !grudados.length) return { seguro: false, aborta: true, motivo: "combina -i com -F e nenhum padrao foi identificado", correcao: null, flags };

  const corrigido = args.slice();
  // A troca `F` -> `E` preserva o comprimento da palavra, entao os indices `k` guardados em
  // `grudados` continuam validos depois dela. A ordem entre os dois lacos importa.
  for (const { i, k, tipo } of posicaoF) {
    if (tipo === "longa") corrigido[i] = "--extended-regexp";
    else corrigido[i] = `${corrigido[i].slice(0, k)}E${corrigido[i].slice(k + 1)}`;
  }
  for (const idx of alvos) if (corrigido[idx] !== undefined) corrigido[idx] = escaparRegex(corrigido[idx]);
  // RC-T-150 achado 3: com `-ePADRAO` o padrao e o resto da PROPRIA palavra. Antes o escape
  // caia no argumento seguinte — o nome do arquivo — e a correcao emitida saia
  // `grep -iE -ePerron paper\.tex`, que executada como argv da `status=2, No such file or
  // directory`. O padrao ficava sem escapar, e com `-eC++` deixava de ser busca literal.
  for (const { i, k } of grudados) {
    const palavra = corrigido[i];
    if (palavra === undefined) continue;
    corrigido[i] = `${palavra.slice(0, k + 1)}${escaparRegex(palavra.slice(k + 1))}`;
  }
  // So inserir depois de usar os indices originais dos padroes.
  if (args[0] === "fgrep") corrigido.splice(0, 1, "grep", "-E");

  return {
    seguro: false, aborta: true, flags,
    motivo: "combina -i com -F: neste ambiente (GNU grep 3.0, Git Bash sobre Windows) essa conjuncao aborta por SIGABRT antes de ler byte nenhum, e sob pipe devolve zero linhas com exit 0 (OP-598)",
    correcao: corrigido,
  };
}

function escaparRegex(valor) { return String(valor).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

// ---------------------------------------------------- GUARDA 2: motor e deteccao de abort

// `rg` NAO e um binario nesta maquina, e essa medicao muda o desenho. `which rg` nao acha;
// `type rg` mostra uma FUNCAO DE SHELL injetada pelo harness do agente, que executa
// `ARGV0=rg "$CLAUDE_CODE_EXECPATH"`; `spawnSync("rg")` de Node devolve ENOENT; `Get-Command rg`
// falha em PowerShell. Logo `rg` responde so dentro do shell bash do agente.
//
// Uma ferramenta que dependa de `rg` sem rota de reserva troca um modo de falha silencioso por
// outro. Por isso a resolucao e explicita, ordenada e DECLARADA no resultado: quem le sabe
// qual motor respondeu. O ultimo degrau, o varredor em Node, nao depende de nada externo e por
// isso e o unico que nao pode sumir.
//
// MEMOIZADA POR PROCESSO (RC-T-150 achado 6). A sonda de versao e um `spawnSync`, e ela rodava
// a cada chamada de `buscar`: mediana de 41,1 ms de piso por chamada nesta maquina, contra
// 0,0 ms com `--motor node`. O cache so vale quando o `env` e o do proprio processo — quem
// passa um `env` proprio esta pedindo outra resolucao e recebe uma sonda de verdade.
const CACHE_MOTOR = new Map();

function resolverMotor(preferido = "auto", env = process.env) {
  const memoizavel = env === process.env;
  if (memoizavel && CACHE_MOTOR.has(preferido)) return CACHE_MOTOR.get(preferido);
  const tentar = (nome, prog, args, extra) => {
    const r = spawnSync(prog, args, { encoding: "utf8", windowsHide: true, timeout: 30000, ...extra });
    return r.status === 0 && /ripgrep \d/.test(r.stdout || "") ? { nome, prog, extra: extra || {}, versao: (r.stdout || "").split("\n")[0] } : null;
  };
  const candidatos = [];
  if (preferido === "auto" || preferido === "rg") {
    candidatos.push(() => { const m = tentar("rg-binario", "rg", ["--version"]); return m && { ...m, porque: "`rg` resolveu direto no PATH: binario de verdade, a rota preferida" }; });
    candidatos.push(() => {
      const bin = env.CLAUDE_CODE_EXECPATH;
      if (!bin || !fs.existsSync(bin)) return null;
      const m = tentar("rg-harness", bin, ["--version"], { env: { ...env, ARGV0: "rg" } });
      return m && { ...m, porque: "nao ha binario `rg` no PATH; o ripgrep que responde aqui e o embutido no executavel do Claude Code, despachado por ARGV0=rg. Rota FRAGIL: o caminho e versionado e some quando o harness atualizar" };
    });
  }
  if (preferido === "auto" || preferido === "node") {
    candidatos.push(() => ({ nome: "node", prog: null, extra: {}, versao: `node ${process.version}`, porque: "varredor em Node puro, sem dependencia externa. Mais lento e o unico que nao pode sumir" }));
  }
  for (const c of candidatos) {
    let m = null; try { m = c(); } catch { m = null; }
    if (m) { if (memoizavel) CACHE_MOTOR.set(preferido, m); return m; }
  }
  throw erro("SEM_MOTOR", `nenhum motor de busca disponivel para --motor ${preferido}`);
}

// Existe para o teste e para quem trocar o ambiente dentro do mesmo processo. Nao e caminho de
// uso normal: sem isto, um cache de processo longo esconderia a queda da rota do harness.
resolverMotor.limparCache = () => CACHE_MOTOR.clear();

// O MESMO ABORT TEM TRES ASSINATURAS DIFERENTES, dependendo de quem lanca o processo, e uma
// guarda que so conheca a primeira falha exatamente onde mais importa. Medido nesta maquina
// sobre `grep -c -i -F Perron <arquivo de uma linha>`:
//
//   quem lanca            | status | signal | stderr    | como se reconhece
//   ----------------------|--------|--------|-----------|-----------------------------------
//   bash (shell do agente)|    134 | -      | "Aborted" | 128 + 6, a convencao POSIX
//   spawnSync do Node     |   1536 | null   | VAZIO     | 6 << 8, a convencao MSYS/Cygwin
//   sob pipe (`| head`)   |      0 | -      | "Aborted" | NAO SE RECONHECE — o defeito de OP-598
//
// A linha do meio e a pior das duas visiveis: `signal` volta `null`, o stderr fica VAZIO, e
// `1536` nao parece nada em particular. Uma ferramenta em Node que traduza "status != 0" para
// "nenhuma ocorrencia" — que e a convencao do proprio grep, onde exit 1 significa nao casou —
// engole o abort sem deixar rastro. E por isso que `OP-598` propor "falha se o status nao for
// 0" nao basta: o status precisa ser CLASSIFICADO, nao so comparado.
//
// A terceira linha nao aparece aqui porque nada nesta ferramenta roda sob pipe: o processo e
// invocado direto e o status e lido do proprio processo.
function sinalDe(status, signal) {
  if (signal) return signal;
  if (status === null || status === undefined) return null;
  // MSYS/Cygwin: sinal fatal N vira exit code N << 8. Sinais vao ate 64.
  if (status > 255 && status % 256 === 0 && status >> 8 <= 64) return status >> 8;
  // POSIX via shell: 128 + N.
  if (status > 128 && status <= 128 + 64) return status - 128;
  return null;
}

// Traduz um resultado de `spawnSync` em erro ALTO quando o processo morreu. E o oposto exato do
// que o shell faz sob pipe: aqui um processo que aborta NUNCA vira lista vazia.
function conferirProcesso(r, descricao) {
  if (r.error) throw erro("MOTOR_INDISPONIVEL", `${descricao}: ${r.error.code || r.error.message}`);
  const sinal = sinalDe(r.status, r.signal);
  if (sinal !== null) throw erro("BUSCA_ABORTOU", `${descricao}: processo morreu por sinal ${sinal === 6 || sinal === "SIGABRT" ? "SIGABRT (6)" : sinal} — status bruto ${r.status}, signal ${r.signal}, stderr ${JSON.stringify((r.stderr || "").slice(0, 120))}. Zero linhas aqui NAO significa ausencia: e o defeito de OP-598, e nesta forma nem o stderr acusa.`);
  if (r.status !== 0 && r.status !== 1) throw erro("MOTOR_FALHOU", `${descricao}: status ${r.status}, sinal ${r.signal}, stderr: ${(r.stderr || "").slice(0, 400)}`);
  return r.stdout || "";
}

// -------------------------------------------------------------------- os dois varredores

// Windows limita a linha de comando de `CreateProcess` a 32767 caracteres, e o que sai dai e
// `ENAMETOOLONG` — que `conferirProcesso` traduz em `MOTOR_INDISPONIVEL`, isto e, uma busca que
// NAO ACONTECEU. Medido nesta maquina em 2026-09-05, ao promover a ferramenta: varrer
// `research/oportunidades` sao 1231 arquivos e 117.482 caracteres de argv, e o corte esta em
// 342 arquivos / 32.626 caracteres. Ou seja, o caso de uso mais obvio da ferramenta — varrer a
// fila de oportunidades inteira — nao rodava. Por isso a varredura vai em LOTES, e o lote e
// medido em CARACTERES e nao em numero de arquivos: caminho longo pesa mais que caminho curto.
const LIMITE_ARGV = 30000;

function lotesDeArquivos(relativos, custoFixo) {
  const lotes = [];
  let atual = [], custo = custoFixo;
  for (const rel of relativos) {
    const peso = rel.length + 1;
    if (atual.length && custo + peso > LIMITE_ARGV) { lotes.push(atual); atual = []; custo = custoFixo; }
    atual.push(rel); custo += peso;
  }
  if (atual.length) lotes.push(atual);
  return lotes;
}

function varrerComRg(motor, { termos, arquivos, fixo, ignorarCaso, projectRoot }) {
  const args = ["--no-heading", "--with-filename", "--line-number", "--color", "never", "--sort", "path"];
  if (fixo) args.push("--fixed-strings");
  if (ignorarCaso) args.push("--ignore-case");
  else args.push("--case-sensitive");
  for (const t of termos) args.push("-e", t);
  args.push("--");
  const relativos = arquivos.map((a) => relativizar(a, projectRoot));
  const lotes = lotesDeArquivos(relativos, args.join(" ").length + motor.prog.length + 1);
  const hits = [], divergentes = [];
  for (const lote of lotes) {
    const r = spawnSync(motor.prog, [...args, ...lote], { cwd: projectRoot, encoding: "utf8", windowsHide: true, maxBuffer: MAX_BUFFER, timeout: 600000, ...motor.extra });
    const saida = conferirProcesso(r, `rg (${motor.nome})`);
    for (const linha of saida.split(/\r?\n/)) {
      const m = linha.match(/^(.*?):(\d+):([\s\S]*)$/);
      if (!m) continue;
      const arquivo = m[1].replace(/\\/g, "/"), numero = Number(m[2]), trecho = m[3];
      // rg nao diz QUAL `-e` casou; recuperamos por reteste local, que e o mesmo criterio do
      // varredor Node. Sem isso a coluna `termo` seria um chute.
      let casou = false;
      for (const termo of termos) if (casa(trecho, termo, fixo, ignorarCaso)) { casou = true; hits.push({ termo, arquivo, linha: numero, trecho: trecho.trim() }); }
      if (!casou) divergentes.push({ arquivo, linha: numero, trecho: trecho.trim().slice(0, 160) });
    }
  }
  // GUARDA 4 (OP-606). Ate T-152 esta linha nao existia e a divergencia virava descarte mudo:
  // 5 casos medidos em que o motor achava e a ferramenta publicava `total_hits: 0` COM
  // `controle_positivo.passou: true`. O falso negativo saia com certificado, que e pior que o
  // defeito de OP-598 que esta ferramenta existe para consertar.
  if (divergentes.length) {
    const primeiro = divergentes[0];
    throw erro("MOTOR_DIVERGIU", `rg (${motor.nome}): o motor devolveu ${divergentes.length} linha(s) que nenhum dos ${termos.length} termo(s) re-casou com o matcher local. Descartar em silencio produziria ZERO ATESTADO E FALSO (OP-606), entao a busca falha alto. Primeira divergencia: ${primeiro.arquivo}:${primeiro.linha} — ${JSON.stringify(primeiro.trecho)}. Causas conhecidas: dobra de caixa Unicode que o motor faz e o JavaScript nao (${"µ"}/${"μ"}, ${"ς"}/${"σ"}, ${"ſ"}/s), ou sintaxe de regex que so o motor entende. Refaça com --motor node para obter a semantica do matcher local, ou reformule a consulta.`, { divergencias: divergentes.length, exemplos: divergentes.slice(0, 5) });
  }
  return { hits, divergentes: divergentes.length, lotes: lotes.length };
}

// Cache de compilacao: `casa` e chamada por linha x termo, e recompilar a mesma regex por
// linha era desperdicio puro.
//
// A flag `u` vem PRIMEIRO, e o que ela compra esta MEDIDO — nao suposto. Sem `u`, `\p{...}`
// nao e classe Unicode em JavaScript: `\p` vira a letra `p` literal. Testado sobre a linha
// `a funcao μ(n) de Moebius e o a-b`:
//
//   padrao              | com `u`     | sem `u`
//   --------------------|-------------|--------
//   \p{Script=Greek}    | true        | false
//   \p{L}\(n\)          | true        | false
//   \p{Letter}          | true        | false
//   \p{Greek}           | SyntaxError | false
//   \pL\(n\)            | SyntaxError | false
//   a\-b                | SyntaxError | true
//
// Ou seja: `u` faz funcionar a forma que o JavaScript SABE expressar, e a ultima linha e a
// razao do `catch` — sob `u` o escape `\-` e erro de sintaxe, e sem o recuo o padrao antigo
// pararia de compilar. As duas grafias de `rg` que o JavaScript nao tem (`\p{Greek}` e `\pL`)
// continuam divergindo, e e isso que a guarda 4 transforma em `MOTOR_DIVERGIU` em vez de
// zero atestado: 2 dos 5 casos de OP-606 sao exatamente essas duas.
const CACHE_REGEX = new Map();

function regexDe(termo, ignorarCaso) {
  const chave = `${ignorarCaso ? "i" : ""} ${termo}`;
  if (CACHE_REGEX.has(chave)) return CACHE_REGEX.get(chave);
  const base = ignorarCaso ? "i" : "";
  let re;
  try { re = new RegExp(termo, `${base}u`); }
  catch { re = new RegExp(termo, base); }
  CACHE_REGEX.set(chave, re);
  return re;
}

function casa(linha, termo, fixo, ignorarCaso) {
  if (fixo) { const a = ignorarCaso ? linha.toLowerCase() : linha, b = ignorarCaso ? termo.toLowerCase() : termo; return a.includes(b); }
  return regexDe(termo, ignorarCaso).test(linha);
}

function varrerComNode({ termos, arquivos, fixo, ignorarCaso, projectRoot }) {
  const hits = [], ignorados = [];
  for (const arquivo of arquivos) {
    const texto = lerUtf8(arquivo);
    if (texto === null) { ignorados.push(relativizar(arquivo, projectRoot)); continue; }
    const rel = relativizar(arquivo, projectRoot);
    for (const [i, linha] of texto.split(/\r?\n/).entries()) {
      for (const termo of termos) if (casa(linha, termo, fixo, ignorarCaso)) hits.push({ termo, arquivo: rel, linha: i + 1, trecho: linha.trim() });
    }
  }
  return { hits, ignorados, divergentes: 0, lotes: 1 };
}

// ------------------------------------------------------- GUARDA 3: zero exige atestado

// Um zero so vale como AUSENCIA se estiver provado que o instrumento estava ligado e leu o
// corpus. `portao-precedencia.js` ja exige isso no portao de precedencia (`--controle
// TERMO::ARQUIVO`); aqui a exigencia vale para toda busca, porque OP-598 mostrou que o zero
// mentiroso nao aparece so na etapa 0.
//
// Quando o chamador nao declara controle, um e DERIVADO do proprio corpus: a palavra mais
// longa da primeira linha nao vazia do primeiro arquivo legivel. Se o motor nao reencontrar
// essa palavra no arquivo de onde ela saiu, o zero e recusado.
function derivarControle(arquivos, projectRoot) {
  for (const arquivo of arquivos) {
    const texto = lerUtf8(arquivo);
    if (texto === null) continue;
    for (const linha of texto.split(/\r?\n/)) {
      const palavras = linha.match(/[\p{L}\p{N}_]{4,}/gu);
      if (!palavras?.length) continue;
      const termo = palavras.sort((a, b) => b.length - a.length)[0];
      return { termo, arquivo: relativizar(arquivo, projectRoot), derivado: true };
    }
  }
  return null;
}

// ------------------------------------------------------------------------------ buscar

function buscar({
  termos, raizes = [], arquivos = [], fixo = true, ignorarCaso = false,
  controle = null, maxHits = 2000, motor: motorPedido = "auto", projectRoot = PROJECT_ROOT,
  permitirIlegiveis = false,
}) {
  const consultas = (termos || []).map(String).filter((t) => t.length);
  if (!consultas.length) throw erro("SEM_TERMO", "ao menos um termo nao vazio e obrigatorio");
  if (!raizes.length && !arquivos.length) throw erro("SEM_CORPUS", "declare --em (raiz) ou --arquivo (lista explicita, o modo usado pelo estagio semantico)");

  const alvos = [
    ...arquivosEm(raizes, projectRoot),
    ...arquivos.map((a) => resolver(a, projectRoot)).filter((a) => fs.existsSync(a)),
  ];
  const corpus = [...new Set(alvos)].sort();
  if (!corpus.length) {
    // OP-770: nomeia a raiz contra a qual `--em`/`--arquivo` foram resolvidos. A raiz e a da
    // copia (`__dirname/../..`) e nao o cwd; numa copia de bundle isso surpreende.
    const raiz = path.resolve(projectRoot), pedidos = [...raizes, ...arquivos];
    const cwd = process.cwd();
    const noCwd = cwd === raiz ? [] : pedidos.filter((p) => { try { return !path.isAbsolute(p) && fs.existsSync(path.resolve(cwd, p)); } catch { return false; } });
    const dica = noCwd.length
      ? `; ${JSON.stringify(noCwd)} existe(m) relativo ao cwd ${JSON.stringify(cwd)}, mas a resolucao e contra a raiz acima, nao contra o cwd: passe o caminho relativo a ela`
      : "";
    throw erro("CORPUS_VAZIO", `nenhum arquivo sob ${JSON.stringify(pedidos)} resolvidos contra a raiz ${JSON.stringify(raiz)}${dica}`, { raiz, pedidos, existem_no_cwd: noCwd });
  }

  const motor = resolverMotor(motorPedido);
  const ilegiveis = corpus.filter((a) => lerUtf8(a) === null).map((a) => relativizar(a, projectRoot));

  const varredura = motor.nome === "node"
    ? varrerComNode({ termos: consultas, arquivos: corpus, fixo, ignorarCaso, projectRoot })
    : varrerComRg(motor, { termos: consultas, arquivos: corpus, fixo, ignorarCaso, projectRoot });
  const hits = varredura.hits;

  hits.sort((a, b) => a.arquivo.localeCompare(b.arquivo) || a.linha - b.linha || a.termo.localeCompare(b.termo));

  // ATESTADO DO ZERO. Nao roda quando ha hits: se o motor achou algo, ele estava ligado.
  let atestado = null;
  if (!hits.length) {
    const c = controle || derivarControle(corpus, projectRoot);
    if (!c) throw erro("CONTROLE_IMPOSSIVEL", "zero hits e nenhum controle positivo pode ser derivado (corpus sem linha legivel). Ausencia NAO estabelecida.");
    const reteste = motor.nome === "node"
      ? varrerComNode({ termos: [c.termo], arquivos: [resolver(c.arquivo, projectRoot)], fixo: true, ignorarCaso: false, projectRoot }).hits
      : varrerComRg(motor, { termos: [c.termo], arquivos: [resolver(c.arquivo, projectRoot)], fixo: true, ignorarCaso: false, projectRoot }).hits;
    atestado = { termo: c.termo, arquivo: c.arquivo, derivado: Boolean(c.derivado), hits: reteste.length, passou: reteste.length > 0, atesta_ausencia: false, escopo: "funcionamento do instrumento no controle; nao mede equivalencia entre matchers" };
    if (!atestado.passou) throw erro("CONTROLE_FALHOU", `controle positivo '${c.termo}' nao reapareceu em ${c.arquivo} com o motor ${motor.nome}: o instrumento nao esta lendo o corpus, e o zero NAO vale como ausencia`);
    if (ilegiveis.length && !permitirIlegiveis) throw erro("CORPUS_ILEGIVEL", `${ilegiveis.length} arquivo(s) nao decodificam como UTF-8 e nao foram lidos (${ilegiveis.slice(0, 3).join(", ")}). Zero sobre corpus parcialmente ilegivel nao e ausencia; passe permitirIlegiveis para assumir o limite por escrito.`);
  }
  if (hits.length > maxHits) throw erro("HITS_ACIMA_DO_TETO", `${hits.length} hits excedem o teto ${maxHits}: restrinja a consulta em vez de ler uma lista que ninguem confere`);

  return {
    motor: motor.nome, motor_versao: motor.versao, motor_porque: motor.porque,
    semantica_matcher: motor.nome === "node"
      ? (fixo ? "JavaScript includes; ignorarCaso usa toLowerCase" : "JavaScript RegExp; nao equivale a regex Unicode do ripgrep")
      : "ripgrep com reconferencia JavaScript apenas das linhas devolvidas; divergencia inversa nao aferida",
    paridade_bidirecional_aferida: false,
    consultas, modo: fixo ? "literal" : "regex", ignorar_caso: Boolean(ignorarCaso),
    raizes, arquivos_declarados: arquivos, arquivos_varridos: corpus.length,
    arquivos_ilegiveis: ilegiveis,
    // Quantas linhas o motor externo devolveu e o matcher local NAO confirmou. E sempre 0 num
    // resultado devolvido, porque qualquer valor maior lanca `MOTOR_DIVERGIU` antes daqui; o
    // campo existe para que o leitor veja que a conferencia ACONTECEU, em vez de supor.
    linhas_divergentes: varredura.divergentes,
    // Em quantas invocacoes do motor externo a varredura foi partida. Fica visivel porque uma
    // varredura de 1231 arquivos que aparece como 1 lote so pode ter estourado o limite de
    // linha de comando e devolvido erro — e o leitor tem de poder ver a diferenca.
    lotes_do_motor: varredura.lotes,
    hits, total_hits: hits.length,
    controle_positivo: atestado,
    conclusao: hits.length
      ? `${hits.length} ocorrencia(s) para as consultas declaradas em ${corpus.length} arquivo(s)`
      : `zero ocorrencias devolvidas pelo motor ${motor.nome} para estas consultas em ${corpus.length} arquivo(s). Controle positivo '${atestado.termo}' reencontrado em ${atestado.arquivo}: instrumento operacional, NAO atestado de ausencia. Paridade bidirecional entre matchers nao aferida; trocar de motor pode mudar o resultado, inclusive para consultas ASCII sobre corpus Unicode. O contador de divergencias nao mede linhas omitidas pelo motor.`,
  };
}

// -------------------------------------------------------------------------------- CLI

function flags(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i += 1) {
    if (!argv[i].startsWith("--")) continue;
    const k = argv[i].slice(2), v = argv[i + 1] !== undefined && !argv[i + 1].startsWith("--") ? argv[++i] : "true";
    (out[k] ||= []).push(v);
  }
  return out;
}

const USO = `uso:
  busca-literal.js buscar --termo T [--termo T] (--em CAMINHO | --arquivo CAMINHO)...
                          [--regex] [--ignorar-caso] [--controle TERMO::ARQUIVO]
                          [--motor auto|rg|node] [--max-hits N] [--permitir-ilegiveis]
  busca-literal.js auditar --comando "grep -icF Perron arq.md"
  busca-literal.js motor`;

function main(argv = process.argv.slice(2)) {
  const [comando, ...resto] = argv, o = flags(resto);
  let saida;
  if (comando === "buscar") {
    const c = (o.controle || [])[0];
    const at = c ? c.indexOf("::") : -1;
    saida = buscar({
      termos: o.termo || [], raizes: o.em || [], arquivos: o.arquivo || [],
      fixo: !o.regex, ignorarCaso: Boolean(o["ignorar-caso"]),
      controle: at > 0 ? { termo: c.slice(0, at), arquivo: c.slice(at + 2) } : null,
      maxHits: Number((o["max-hits"] || [2000])[0]), motor: (o.motor || ["auto"])[0],
      permitirIlegiveis: Boolean(o["permitir-ilegiveis"]),
    });
  } else if (comando === "auditar") {
    const cmd = (o.comando || [])[0];
    if (!cmd || cmd === "true") throw erro("SEM_COMANDO", "auditar exige --comando \"<linha de comando grep>\"");
    saida = auditarGrep(cmd);
    if (saida.correcao) saida.correcao_linha = saida.correcao.join(" ");
  } else if (comando === "motor") {
    // Copia antes de apagar: a resolucao e memoizada por processo desde T-152, e mutar o
    // objeto devolvido corromperia o cache para a proxima chamada dentro do mesmo processo.
    saida = { ...resolverMotor((o.motor || ["auto"])[0]) };
    delete saida.extra;
  } else throw erro("INVALID_ARGUMENT", USO);
  process.stdout.write(`${JSON.stringify(saida, null, 2)}\n`);
  // Exit 2 quando a auditoria reprova, para que um script que a chame possa parar sozinho.
  if (comando === "auditar" && !saida.seguro) process.exitCode = 2;
}

if (require.main === module) {
  try { main(); }
  catch (e) { process.stderr.write(`[BUSCA_LITERAL:${e.code || "ERRO"}] ${e.message}\n`); process.exitCode = 2; }
}

module.exports = { auditarGrep, buscar, conferirProcesso, derivarControle, escaparRegex, partirLinha, resolverMotor, sinalDe, varrerComNode, varrerComRg, PROJECT_ROOT };

## research/governanca/DECISOES.md

---
id: research.governanca.decisoes
tipo_documento: governanca.decisao
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-11-28
atualizado_em: 2026-12-09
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
| `DEC-016` | 2026-12-09 | estado `arquivada`: oportunidade `aceita` cujo alvo ou premissa deixou de existir sai por uma aresta própria, terminal | sim |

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

## DEC-016 — estado `arquivada` para oportunidade aceita obsoleta (2026-12-09)

O dono, verbatim, em chat (2026-12-09, registrado no contrato de `T-327`, aberta a partir de `OP-827`): *"crie um estado arquivado e passe as obsoletas para la"*.

**O que fica decidido:** vale `FLUXO.md` §7 e `research/schemas/oportunidade.schema.md`.

- Existe o estado `arquivada`: a oportunidade `aceita` cujo **alvo ou premissa** deixou de existir ou foi superado, sem que nada a resolvesse e sem que ninguém a recusasse. Não é `recusada` (decisão sobre oportunidade `aberta`, nunca trabalhada), nem `encerrada` (há artefato que resolveu), nem `sem_desfecho` (a tarefa a caminho terminou sem resolver).
- A aresta é uma só, `aceita → arquivada`, ato do `planejador`: `oportunidades.js arquivar --id OP-NNN --motivo "<o que mudou, com o comando que prova>" --papel planejador`, motivo com no mínimo 20 caracteres, gravado na seção `## Decisão` e no `.log.md` no mesmo ato. `arquivada` é terminal: não há aresta `arquivada → *`, e ela derruba a causa de bloqueio de tarefa presa a ela, como `recusada`.
- "Passe as obsoletas para lá" é uma **etapa posterior**: quem decide quais oportunidades `aceita` estão obsoletas é o `planejador`, em tarefa própria, uma por uma e com o comando que prova a obsolescência. `T-327` instala o estado e a aresta e não arquiva nenhuma oportunidade real.

**O que não muda:** as quatro condições de `AGENTS.md` §2.5, a lista da §2.12 e as demais arestas de oportunidade (`aberta → aceita`, `→ encerrada`, `em_tarefa → sem_desfecho`, `aberta → recusada`).

**Diretriz 2:** serve à diretriz 1 porque oportunidade `aceita` que ninguém vai executar disputa a atenção do planejador com a pesquisa viva, e hoje não tinha saída que dissesse a verdade: `encerrada` exige artefato que resolveu, `recusada` não tem aresta desde `aceita`, e sobrava editar o campo à mão. Em 2026-12-09, numa cópia do repositório, `node research/ferramentas/oportunidades.js listar --estado aceita` devolve 224 oportunidades (medido em `research/tarefas/T-327/outbox/resultado.md`). Serve à diretriz 3 porque quem arquiva é o papel competente, com o critério escrito no motivo, sem decisão humana.

**O risco, dito:** `arquivada` vira cesto de oportunidade incômoda, arquivada sem prova de obsolescência; e o validador cobra o motivo escrito, não o rastro do ato, então documento posto em `arquivada` à mão com a seção preenchida passa. **Como saber se falhou:** uma oportunidade `arquivada` cujo comando do motivo, reexecutado, não confirma a obsolescência; ou uma `arquivada` sem entrada no `.log.md` com origem `oportunidades.js arquivar`.

**Implementação:** `T-327`, a partir de `OP-827` (`oportunidades.js`, `validar.js`, `despertar.js`, `retrospectiva.js`, `oportunidade.schema.md`, `FLUXO.md` §3 e §7, teste `oportunidades-arquivada.test.js`).

## research/oportunidades/OP-935-tarefa-em-reivindicada-com-lease-de-5-min-expirada-nao-tem-a.md

---
id: OP-935
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
origem: T-262
papel_alvo: diretor
criado_em: 2026-10-14
atualizado_em: 2026-10-14
---

# OP-935 — Tarefa em reivindicada com lease de 5 min expirada nao tem aresta de readquirir; executor sem token e travado

## Oportunidade

Se a claim lease de 5 min (`CLAIM_TTL_MS`, `research/ferramentas/tarefas.js`) vence entre `reivindicada` e `executando`, então `transition --status executando` falha com `[CLAIM_LEASE_REQUIRED]` e a tarefa não tem aresta de saída (`reivindicada -> reivindicada` dá `[INVALID_TRANSITION]`); a saída documentada é `bloqueada` (exige OP) e reabertura do diretor, ou seja, o erro de um passo custa uma volta de governança.

Ocorrência em T-262 (2026-10-14): o executor filtrou a saída do `transition ... --status reivindicada` com `grep`, perdendo o `claimLease.token`, e passou da janela de 5 min (lease `expira_em` 12:55:47Z, `lease/lease.md`). Tentativas: `executando` com e sem `--claim-token` (CLAIM_LEASE_REQUIRED), `reivindicada` de novo (INVALID_TRANSITION), `bloqueada` com esta OP, `contexto_pendente` (BLOQUEIO_AINDA_ABERTO). Reproduzível por: `node research/ferramentas/tarefas.js transition --root research/tarefas --id <T> --status executando --ator <ator>` com lease vencida.

Caminho que funcionou depois da reabertura pelo diretor: refazer `contexto_pendente -> montando_contexto -> contexto_pronto -> reivindicada`, **capturar o token da saída inteira** (campo `claimLease.token`, saída redirecionada a arquivo e não filtrada) e chamar `transition --status executando --owner <ator> --claim-token <token>` imediatamente, como em T-263 e T-264. A lease de execução passou então a 4 h (`EXECUCAO_CLAIM_TTL_MS`; `lease.md` com `expira_em` 21:23:50Z, lido após o degrau).

Proposta derivada (decisão do planejador/diretor, não minha): um comando de readquirir para `reivindicada` com lease vencida e o mesmo ator (ou `reivindicada -> executando` que renove a claim), ou `transition --status reivindicada` imprimindo o token em linha própria, de modo que filtrar a saída não o perca.

## Por que vale

Todo executor que perde o token ou demora no pré-registro (o pré-registro com sha256 deve ser escrito entre a reivindicação e a execução) cai neste beco. Em T-262 custou um bloqueio, uma OP e uma reabertura pelo diretor, mais a repetição de 5 degraus. Sem correção, o rito que exige pré-registro antes de rodar compete com o TTL de 5 min.

## Custo estimado

Pequeno: uma aresta guardada em `transitionTask` (ator igual ao dono vigente, lease vencida, estado `reivindicada`), análoga a `montando_contexto -> montando_contexto` (OP-523/OP-524, `NEXT.montando_contexto.add`). O que encarece: `tarefas.js` é ferramenta do fluxo (rito de tarefa e parecer; a pipeline não altera as próprias ferramentas sem revisor) e a guarda de separação precisa ficar intacta.

## Critério de morte

A tarefa derivada falha se, com a aresta implementada, (a) um ator diferente do dono da lease vencida conseguir retomar a claim, ou (b) a retomada dentro do TTL (lease viva) for aceita. Teste: lease vencida + mesmo ator, passa; lease viva ou outro ator, `SEPARACAO_VIOLADA`/`LEASE_BUSY`.

## Busca de duplicata

Motor: `node research/ferramentas/busca-literal.js buscar --termo CLAIM_LEASE_REQUIRED --termo readquirir --em research/oportunidades --controle CLAIM_LEASE_REQUIRED::<este arquivo> --controle "lease de 5 min::<OP-937>"` (rg-harness, ripgrep 14.1.1 embutido; sem `-i`/`-F`). Denominador: 1891 arquivos varridos, 0 ilegíveis, 0 linhas divergentes; 18 hits (9 por termo). Controles positivos: os dois reencontrados nos arquivos nomeados (a saída traz `controle_positivo: null` no cabeçalho agregado; os hits em OP-935 e OP-937 provam a leitura). Resultado, lendo os arquivos citados: **OP-937** (sobreposição parcial: mesma lease de 5 min vencendo durante o pré-registro, observada em T-258; este registro acrescenta o caminho de saída e a falta de aresta). **OP-426** e **OP-446** (claim lease de 300 s expira no meio de tarefa e adquirida só na entrada de `reivindicada`) e **OP-029** (executor que morre; menciona `lease.js acquire` para readquirir) tratam o TTL e a retomada por outros ângulos e não foram abertos em profundidade aqui; quem triar deve confirmar se alguma já cobre a aresta. Ausência de duplicata exata é afirmação sobre estas consultas e esta raiz, não sobre o repositório.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-937-lease-de-5-min-da-reivindicacao-vence-durante-o-pre-registro.md

---
id: OP-937
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aberta
origem: T-258
criado_em: 2026-10-14
atualizado_em: 2026-10-14
---

# OP-937 — Lease de 5 min da reivindicacao vence durante o pre-registro e a transicao para executando falha com CLAIM_LEASE_REQUIRED (mesma mensagem para token errado)

## Oportunidade

Defeito: a reivindicacao cria lease de 5 min; o protocolo manda congelar pre-registro e escrever o driver ANTES de entrar em `executando`, e a transicao `reivindicada -> executando` com a lease vencida falha com `CLAIM_LEASE_REQUIRED`, a mesma mensagem do token errado. Em T-258 o executor so percebeu depois da corrida: pre-registro (12:53Z) e corrida (13:11Z) ocorreram com a tarefa em `reivindicada`, e `executando` foi registrado as 16:44Z (evento 000006), com a lease readquirida por `lease.js acquire`, aresta que `ciclo-tarefa.md` nao descreve.

## Por que vale

Executor que gasta mais de 5 min no pre-registro fica preso em `reivindicada` ou entra tarde, com a ordem real invertida no registro de eventos; o pre-registro so se prova anterior a corrida por evidencia fora da maquina (sha256 + commit `1add020a`, achado por `critico-T258-s1` em RC-T-258). Fonte: `research/tarefas/T-258/outbox/propostas.md`, eventos 000005 e 000006 de T-258. Integrador-T258-s1 conferiu, listando `research/tarefas/T-258/eventos/`, que a cadeia 000005 -> 000006 tem so o ator cientifico-T258-s1.

## Custo estimado

Baixo se a decisao for documentar a aresta (`lease.js acquire` sobre lease vencida) e/ou distinguir a mensagem de erro de lease vencida da de token errado em `tarefas.js`; alteracao de ferramenta e de norma exige o rito proprio, nao e feita aqui.

## Critério de morte

Morre se `tarefas.js transition --status executando` sobre lease vencida ja devolve codigo distinto de `CLAIM_LEASE_REQUIRED` do de token errado, ou se `ciclo-tarefa.md` ja documenta a readquisicao: nao medido pelo integrador.

## Busca de duplicata

`grep -l -E "lease" research/oportunidades/OP-*.md` (integrador-T258-s1, GNU grep do Git Bash, sem `-i -F`): candidatas OP-935 (T-262: reivindicada com lease de 5 min expirada sem aresta de readquirir, executor sem token travado), OP-704, OP-747, OP-785, OP-790. OP-935 e do mesmo ramo mas descreve o executor TRAVADO sem aresta de readquirir; OP-937 descreve a mensagem indistinta e a entrada tardia com a ordem invertida, depois de readquirir por `lease.js acquire` (aresta que existiu e funcionou). Sobreposicao parcial, nao duplicata; o planejador pode funde-las. Corpo de OP-704/747/785/790 nao lido por mim.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/revisoes/RC-T-273-aresta-contexto-pronto-executando-sem-brecha-de-separacao-re.md

---
id: RC-T-273
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-273
ator: critico-T273-s1
severidade: menor
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-10-27T19:14:20-03:00
atualizado_em: 2026-10-27T19:14:20-03:00
---

# RC-T-273 — Aresta contexto_pronto->executando: sem brecha de separacao; ressalvas de escopo

## Contrato e execução

Prometido: aresta `contexto_pronto -> executando` só para o signatário de `contexto_pronto`, com lease de execução no mesmo ato, sem enfraquecer `exigirSeparacao`; comparação pré-registrada com R1a/R1b/R2; critério de morte com cláusula empírica pendente.
Medido por mim (comandos abaixo): a suíte completa e a catraca passam com o arquivo vivo; os testes adversariais não acharam brecha. Lacuna: a cláusula empírica (0 de 20 tarefas pela aresta) é de fato PENDENTE e o resultado a escreve assim (§0, §6), sem afirmar eficácia.

Comandos: `node test/run.js` (arquivo vivo, após o autocommit dda9d1da) -> 481 testes, 473 passam, 0 falham, 8 pulados, exit 0. `node research/ferramentas/catraca-normativa.js` -> PASSOU, 28 âncoras em 6 arquivos. `sha256sum` do pré-registro -> 59337c09…44b7, bate. Testes adversariais próprios: `/tmp/crit273/adv.js` (tmpdir, raiz temporária, tarefas reais intocadas).

## Achados

1. (menor) `--claim-ttl-ms` continua aceito na aresta: o signatário pode pedir TTL arbitrário (medido: 1e12 ms -> 277777 h) e anular o orçamento de 4 h. Idêntico ao ramo `reivindicada` (`options.claimTtlMs ?? ...`), logo não é regressão. Menor conserto: ignorar `claimTtlMs` acima de `EXECUCAO_CLAIM_TTL_MS` na aresta.
2. (menor) A rejeição de R1b invoca `operacao.test.js:230`, mas esse teste afirma o mecanismo (renovação em `executando` soma mais de 4 h − 10 min à claim), não a intenção de OP-426/OP-446, que pede justamente janela longa para executar (R1b a daria). O que sustenta a rejeição é `DESPERTAR.md` §5 (os 5 min detectam reivindicação que não começou) e o risco de retenção. A conclusão (A > R1b) se mantém por esse segundo motivo; o texto deveria apoiar-se nele e não no teste. R2 rejeitada por teto infinito: sustentado pelo JSON (60 renovações encadeadas).
3. (menor) O ator que não é signatário toma a lease por instantes antes de `exigirSeparacao` recusar (aquisição precede a checagem; o `catch` a solta). O mesmo vale para `reivindicada`; janela de LOCK_BUSY para o signatário legítimo. Não é brecha, é DoS transitório pré-existente. Ator não é autenticado em nenhum ramo.
4. (menor) O cientista não rodou `node test/run.js` completo após o `mv` (declarado em §5); eu rodei e passa — a lacuna está fechada.

## Explicação rival

O ganho poderia vir de TTL de claim maior (R1b) ou do hábito de agentes entrarem rápido; a comparação pré-registrada trata a primeira e a segunda é a cláusula empírica pendente. Não excluída para P2 (devolvida), que o resultado declara fora de escopo (OP-935/937 abertas; T-277 criada).

## O que não caiu

Testes adversariais meus, todos como esperado: (a) variantes de ator `"exec "`, `"EXEC"`, `"Exec"`, `"exec\n"`, `"outro"` -> SEPARACAO_VIOLADA, tarefa em `contexto_pronto`, sem lease residual; (b) lease viva de outro dono -> LOCK_BUSY, sem mover a tarefa; (c) 6 processos CLI concorrentes (4 signatário, 2 intruso): 1 aceito, 5 INVALID_TRANSITION, 1 evento `executando`, cadeia de eventos íntegra (verifyEvents count 5); (d) signatário que também é julgador (abriu mérito) -> SEPARACAO_VIOLADA; (e) quem entrou pela aresta é barrado de julgar (`em_revisao`, `em_conformidade`, `concluida`) via `executoresDe` — sem o acréscimo isso falharia, e o achado extra está correto; outro ator ainda abre `em_revisao`; (f) dry-run de intruso -> SEPARACAO_VIOLADA, sem lease; (g) reentrada `executando -> executando` -> INVALID_TRANSITION.
Outros contadores de executor: `exigirSeparacao` usa só `executoresDe` (`grep executoresDe`: definição, `ator_entrega` linha 724, uso linha 1033); `catraca-normativa.transicaoComPapel` mapeia destino `executando` -> executor independentemente da origem, então a aresta conta como executor para o quórum nível 3; `fotografiaAncorados` (linha 899) já filtra `executando`. Nada mais precisa do mesmo cuidado. `origem_reivindicacao` (linha 746) fica null para a aresta; nenhum consumidor fora de `tarefas.js` (`grep`).
FLUXO.md §2-bis e agente-cientifico.md §1/linha 277 descrevem a aresta de forma consistente com o código (signatário, lease 4 h, token no stderr, devolvida inalterada).

## Oportunidades

Vigia do critério de morte empírico registrado (oportunidade tipo registro); T-277 criada pela confirmação da proposta 1.

## research/tarefas/T-273/outbox/resultado.md

---
id: RES-T-273
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-273
ator: cientifico-T273-s1
bundle_id: bundle:318c74d5-a61e-4ae8-91f1-c703ac544a60
criado_em: 2026-10-27
atualizado_em: 2026-10-27
---

# RES-T-273 — Comparação pré-registrada entre TTL, renovação e a aresta `contexto_pronto -> executando`; implementação da aresta

**Estado de execução: `passou`** para o que é decidível hoje (comparação pré-registrada feita; aresta implementada e testada; catraca e suites verdes). **Duas cláusulas do critério de morte da tarefa ficam `PENDENTES`, não decididas:** a contagem empírica sobre as 20 primeiras tarefas pela aresta e a ausência de `reivindicada -> executando` > 5 min nelas (hoje há 0 tarefas pela rota direta; §6). `passou` é estado de execução, não promoção de claim.

Rótulos: **[medição]** saiu de script versionado nesta outbox; **[leitura]** veio de ler código do bundle, sem rodar; **[juízo]** é meu.

**Declaração OP-947.** O bundle incluiu `research/revisoes/RC-T-272-t-272-veredito-b-e-ganho-de-a-medidos-em-transicoes-em-rodad.md`, `research/tarefas/T-272/outbox/resultado.md` e `research/tarefas/T-272/outbox/propostas.md` (manifesto de montagem, linhas `RC-T-272`, `RES-T-272`, `PROP-T-272`), como a ordem da tarefa pedia; a pré-condição (comparar com o rival) veio dali.

## 1. Pré-registro (antes de comparar)

- `outbox/tabelas/pre-registro-escolha.txt`, sha256 (arquivo no estado em que foi hasheado, LF) `59337c0920986ca8a5644148d816093a8cec47cc1f8307099a7a6a3ba0ec44b7`, hasheado às `2026-10-27T21:42:58Z` (`date -u`), **antes** de existir qualquer variante ou medição. Comando de conferência: `sha256sum research/tarefas/T-273/outbox/tabelas/pre-registro-escolha.txt`.
- Opções: BASE; R1a (`CLAIM_TTL_MS` = 30 min); R1b (`CLAIM_TTL_MS` = 4 h); R2 (aresta `reivindicada -> reivindicada` de renovação); A (a aresta da tarefa). Medidas M1 (cobertura de dois caminhos × cinco intervalos), M2 (teto de exclusão sem progresso), M3 (bateria de recusas), M4 (diff), M5 (suite). Regra: eliminatórias E0, depois "elimina o defeito" (E1), senão maior cobertura (E2).
- **Escolhas minhas, declaradas no pré-registro e não ajustadas depois**: os intervalos {4, 6, 31, 61, 200} min; agente "passivo" (não age no intervalo; é o regime de OP-937 e T-262#6) como o que decide, o "renovador ideal" só reportado; o teto de 4 h como limite de M2.
- **Desvio que não é do pré-registro, declarado:** o código esperado do caso "lease viva de outro dono" estava escrito `LEASE_BUSY` no harness; a recusa real vem como `LOCK_BUSY` (de `lease.js`); `LEASE_BUSY` só vem em `--conferir`. Corrigi o esperado para aceitar os dois (a recusa era a mesma nas cinco opções), e o caso da aresta sem `--ator` (recusava com `SEPARACAO_VIOLADA` em vez de `ATOR_OBRIGATORIO` porque o protótipo derivava o ator do dono da lease) foi consertado na implementação final, não no esperado.

## 2. Comparação — [medição]

Gerador: `node research/tarefas/T-273/outbox/codigo/comparar_opcoes_t273.js --saida research/tarefas/T-273/outbox/tabelas` (motor `node v26.7.0`, saída `tabelas/comparacao_opcoes.json`, instante `2026-10-27T21:57:54Z`; a base é `git show 605408ea:research/ferramentas/tarefas.js`, sha256 `93219dbbaf8f552d5422fb5156b0b1931ebc1d40b04bebcc11d5e7e06758cec7`; relógio falseado por `Date.now`; cada variante é uma cópia em diretório temporário, nada tocou o repositório).

| opção | M1 P1 (contexto_pronto…executando) | M1 P2 (devolvida…executando) | M2 teto de exclusão sem progresso (min) | M3 recusas corretas/aplicáveis | M4 linhas +/- em `tarefas.js` | custo esperado (min por reivindicação) |
|---|---|---|---|---|---|---|
| BASE | 1/5 | 1/5 | 5 | 8/8 | 0 | 0 |
| R1a | 2/5 | 2/5 | 30 | 8/8 | 2 | 0.627 |
| R1b | 5/5 | 5/5 | 240 | 8/8 | 2 | 5.89 |
| R2 | 1/5 (renovador ideal: 5/5, 5/5) | 1/5 | infinito (60 renovações encadeadas sem limite) | 11/11 | 9 | infinito |
| A (protótipo) | 5/5 | 1/5 | 5 | 14/14 | 19 | 0 |

"Chega" = o agente passivo alcança `executando` no intervalo; o único par que passa em BASE é o de 4 min. Custo esperado = `sem_progresso/entradas_em_reivindicada × (M2 − 5 min)`, com `sem_progresso` = 10 e `entradas_em_reivindicada` = 399 (`descritivo_prevalencia` no mesmo JSON: transições para `reivindicada` cujo evento seguinte não é `executando`; 276 tarefas lidas; o denominador de eventos de transição, 3454, está em `medir_aresta_t273.json`). É descritivo, fora da regra.

Outros números do mesmo JSON, para a dimensão do defeito: das 399 entradas em `reivindicada`, 389 foram seguidas de `executando` (282 em até 300 s, 107 depois de 300 s; mediana 28.368 s, p90 965.722 s). Por mês (script de apoio `gaps` do scratchpad não versionado — **[não-verificado]**: 2026-08 74 de 138 acima de 300 s, 2026-09 30 de 127, 2026-10 3 de 124).

## 3. Aplicação da regra pré-registrada — [juízo]

1. **E0.** R2 cai: teto infinito (a renovação encadeia sem limite e permite reter a tarefa sem entrar em `executando`). BASE/R1a/R1b/A passam M3; nenhuma remove linha de `exigirSeparacao`. **A, como protótipo, falhava a alínea "chamada `acquireLease` inalterada"** (o protótipo alterava a linha para escolher o TTL); a implementação final deixa essa linha intacta (§4), o que cumpre a alínea.
2. **E1 — "elimina o defeito" (M1 10/10): só R1b.** Pela regra, R1b vence por ser a única e a menor mudança (2 linhas).
3. **E4 — a suite precisa passar na vencedora.** Rodei `operacao.test.js` com R1b carregada sem tocar o disco: `T273_VARIANTE=R1b NODE_OPTIONS="--require C:/Users/guilh/projects/javascript/primos/research/tarefas/T-273/outbox/codigo/preload_variante_t273.js" node --test research/testes/operacao.test.js` → **198 testes, 197 passam, 1 falha**: `tarefa cria estrutura completa e percorre apenas o plano operacional exato`, `operacao.test.js:230`, mensagem `OP-426/OP-446: executar ganha janela propria, muito maior que os 5 minutos da reivindicacao`. A falha é um **desenho tombado em teste**: os 5 min da claim existem para detectar reivindicação que não começou (`DESPERTAR.md` §5, "A claim lease nasce com 5 minutos para detectar uma reivindicação que não começou"; OP-426/OP-446). R1b elimina essa propriedade, e consertar o teste para acomodá-la seria enfraquecer guarda por edição de teste. **R1b foi descartada por E4** e nunca foi aplicada ao arquivo vivo. Resolução: isto é o caso que a regra prevê.
4. **E2 — nenhuma sobrevivente elimina o defeito: vence a de maior M1.** A (6/10) > R1a (4/10) > BASE (2/10). **E3:** P1 da vencedora é 5/5, então implementa-se.

**Veredito sobre o rival (pré-condição de RC-T-272, achado 2):** elevar o TTL elimina o defeito nos dois caminhos com 2 linhas, mas falha na propriedade que o teste `operacao.test.js:230` fixa; renovar antes de `executando` não funciona para o agente que não age no intervalo (é o defeito observado) e abre retenção sem teto. A aresta vence **no critério pré-registrado, não por ser a mais barata** (R1b era mais barata), e **cobre só P1**.

## 4. Implementação — [medição]/[leitura]

`research/ferramentas/tarefas.js` (nível 3 de `catraca-normativa.js`), editado numa cópia em diretório temporário (`aplicar.js` com contagem exata de ocorrências por trecho, `node --check`, testes novos e suite carregados por `T273_FONTE` sem tocar o disco), e só então substituído por `mv` atômico. Diff contra `605408ea`: `git diff --no-index --numstat` = 35 linhas adicionadas, 4 removidas (3 linhas de `let claimLease`/`if (status === "executando")` que ganharam condição e a linha de `module.exports`, que ganhou `exigirSeparacao`); **0 linhas removidas dentro de `exigirSeparacao`; a chamada `acquireLease` de `reivindicada` está intacta**; as 2 âncoras de `catraca-normativa.js` em `tarefas.js` seguem presentes.

- `NEXT.contexto_pronto.add("executando")`: aresta acrescentada; `contexto_pronto -> reivindicada` e `devolvida -> reivindicada` ficam como estavam.
- `exigirSeparacao`, ramo `executando`: se `previous === "contexto_pronto"`, exige `atorDe(contexto_pronto) === ator` **e recusa signatário ausente** (mais estrito que o ramo `reivindicada`, que usa `montou && ...`); depois vale o `julgadoresDaEntrega` que já existia.
- `transitionTask`: `arestaDireta` exige `--ator` (`ATOR_OBRIGATORIO`), adquire a lease com `waitMs: 0` e `EXECUCAO_CLAIM_TTL_MS`, em `--conferir` só olha `leaseAtiva`; a renovação de 4 h do ramo antigo não corre para ela; o token vai em `claimLease.token`.
- `executoresDe` passa a incluir `atoresDe(eventos, "executando", "contexto_pronto")`: sem isso, quem entra por aqui não deixa evento em `reivindicada` e só seria lembrado como executor se entregasse (procuração de OP-435/OP-442). Achado meu durante a leitura, coberto por teste.
- CLI: `CLAIM_TOKEN=<token>` em linha própria no **stderr** (o stdout continua JSON; um `| grep` sobre o stdout não o descarta, que foi o modo de falha de OP-935). Só na aresta nova.
- `exigirSeparacao` foi exportado (aditivo) para o teste do caso "julgador".

Testes — `research/testes/aresta-contexto-pronto-executando.test.js` (12 testes; registrado em `test/run.js`): feliz (lease de `EXECUCAO_CLAIM_TTL_MS`, token serve para `resultado_entregue`, nenhum evento em `reivindicada`); rota longa igual; **caso 1** ator ≠ signatário (aresta e ramo `reivindicada` ambos `SEPARACAO_VIOLADA`, sem lease residual, signatário ainda entra depois); **1b** sem `--ator` e signatário ausente; **caso 2** julgador em 5 formas (abriu mérito, fechou mérito, devolveu, bloqueou pelo rito, bloqueou pelo mérito) recusado nas duas portas, com controle positivo; **caso 3** lease viva de outro dono (`LOCK_BUSY`, igual ao ramo `reivindicada`; `LEASE_BUSY` em `--conferir`; lease alheia intacta); **caso 4** três chamadas concorrentes, exatamente uma aceita e um evento; `--conferir` sem escrita; contexto_pronto parado 200 min e a aresta entra; `devolvida -> reivindicada -> executando` (dentro de 4 min entra; **a 6 min falha `CLAIM_LEASE_REQUIRED`**, fixando o limite); executor por procuração barrado de julgar; CLI (stderr com uma linha). Mutantes: removi `executoresDe` (1 teste falha), a checagem de signatário (3 falham), a lease (4 falham), a recusa do signatário ausente (1 falha); a base sem a mudança falha 10 de 12.

Execução: `node --test research/testes/aresta-contexto-pronto-executando.test.js research/testes/operacao.test.js research/testes/catraca-normativa.test.js` com a mudança no arquivo vivo → **231 testes, 231 passam, 0 falham** (12 + 198 + 21). `node research/ferramentas/catraca-normativa.js` → `[CATRACA] PASSOU: 28 ancoras de nivel 3 intactas em 6 arquivos`. `node test/run.js` com a candidata carregada por `T273_FONTE` (antes do `mv`): 481 testes, 472 passam, 8 pulados, **1 falha**: `T-242: a arvore real do repositorio passa nas tres guardas`, por `research/objetivos/OBJETIVOS.md: o bloco do dono mudou — sha256 6f93a651552fa09d… difere do pino ae711cce8a0674f0` (arquivo modificado na árvore por outro ator durante a sessão, `git status --short` listava `M research/objetivos/OBJETIVOS.md`; **não é meu, não toquei**). Depois, `node --test research/testes/guardas-superficie.test.js` → 25 passam, 0 falham: a diferença foi registrada por quem a fez (último commit do arquivo: `dda9d1da`), e deixei de propor tarefa sobre isso.

## 5. O que a aresta não faz — limites declarados

- **Não cobre `devolvida -> reivindicada -> executando`**: a lease de 5 min continua e o teste acima fixa a falha a 6 min. OP-935/OP-937 **não estão fechadas** para esse caminho (M1 P2 = 1/5 em A).
- O ganho de passos (RES-T-272 §4.B: 195 pares) é de transições de registro; o próprio RC-T-272 achado 1 mostra que em rodadas de agente o ganho é de 7 a 15 casos. Esta tarefa não reabre essa medida.
- A suite foi rodada inteira só com a candidata carregada (`T273_FONTE`) e depois só os três arquivos relevantes no arquivo vivo; não repeti `node test/run.js` completo depois do `mv` (o `mv` não mudou nenhum byte além do que a candidata continha: `cmp` entre `tarefas.js` base e a base de partida confirmou o ponto de partida).
- `DESPERTAR.md` §5 ainda só descreve a rota longa; não estava no bundle.

## 6. Critério de morte da tarefa — [medição]

1. **Quatro casos aceitos pela aresta quando o ramo `reivindicada` os recusa?** Não: casos 1 a 4 testados acima, com o ramo `reivindicada` como referência no mesmo teste. Esta cláusula **não dispara**.
2. **Contagem `contexto_pronto -> reivindicada` por tarefa nas 20 primeiras pela aresta (1 para 0) e `reivindicada -> executando` > 5 min?** `node research/tarefas/T-273/outbox/codigo/medir_aresta_t273.js` (denominador: 276 tarefas, 3454 eventos de transição; controle positivo: 242 tarefas da rota longa com 1 a 4 `contexto_pronto -> reivindicada` por tarefa) → `rota_direta.tarefas: 0`, `veredito: PENDENTE: 0 de 20`. **Não decidível hoje**; a tarefa fecha com `passou` na parte de implementação e deixa esta cláusula a um vigia reexecutável. Esta própria tarefa (T-273) entrou em `executando` pela rota longa, por não existir a aresta quando foi reivindicada.

## 7. Pergunta de transferência

A estrutura abstrata aplica-se a outra frente? **Sim, a decisões de plataforma com rival "mais barato" cuja barreira é um teste de intenção:** pré-registrar o critério de escolha e a ordem das eliminatórias, depois deixar a suite do projeto — que codifica a intenção de desenho — arbitrar a vencedora aparente. Frentes candidatas: qualquer TTL/limite em `lease.js` e `despertar.js`. Custo de testar: um preload de variante (feito aqui, ~20 linhas). Risco de falsa analogia: a suite só protege as intenções que alguém já escreveu em teste.

## research/tarefas/T-273/outbox/propostas.md

---
id: PROP-T-273
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-27
atualizado_em: 2026-10-27
decidido_por: critico-T273-s1
decididas: 2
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

### tarefa: Cobrir devolvida -> reivindicada -> executando: readquirir a claim vencida pelo mesmo ator, sem tocar o TTL de 5 min
- decidido_por: critico-T273-s1
- objetivo: em tarefas.js, aceitar `reivindicada -> reivindicada` quando a lease de claim venceu e o ator e o dono dela (o mesmo ator que reivindicou), mantendo CLAIM_TTL_MS em 5 min e o teste de operacao.test.js linha 230 intacto
- morte: morre se, num teste automatizado, ator diferente do dono da lease vencida readquirir a claim, ou lease viva ser readquirida, ou se `devolvida -> reivindicada -> executando` com intervalo de 6 min (aresta T-273 fixa a falha em CLAIM_LEASE_REQUIRED) nao chegar a `executando`, ou se a suite existente (198 testes de operacao.test.js) perder qualquer teste
- classe: plataforma
- papel: agente-cientifico
- porque: RES-T-273 secao 3 mediu que elevar o TTL (R1b, unica opcao que elimina o defeito nos dois caminhos) reprova operacao.test.js:230 por apagar a deteccao de reivindicacao nao iniciada em 5 min (OP-426/OP-446), e que a renovacao antes de executando (R2) abre retencao sem teto; a aresta de T-273 cobre so P1 (M1 P2 = 1/5). O que sobra e a proposta original de OP-935 (readquirir pelo mesmo ator com lease vencida), que nao foi medida contra A/R1/R2 porque o pre-registro de T-273 comparou as opcoes do achado 2 de RC-T-272. Comparar com os mesmos 10 pares do harness comparar_opcoes_t273.js antes de implementar

### oportunidade: Tarefas pela rota direta contexto_pronto -> executando: vigia do criterio de morte de T-273
- decidido_por: critico-T273-s1
- tipo: registro
- morte: morre se `node research/tarefas/T-273/outbox/codigo/medir_aresta_t273.js` ja devolver `rota_direta.consideradas >= 20` e o veredito for NAO MORRE, caso em que a oportunidade fecha sem trabalho
- porque: o criterio de morte empirico de T-273 (contagem contexto_pronto -> reivindicada de 1 para 0 e ausencia de reivindicada -> executando > 5 min nas 20 primeiras tarefas pela aresta) tem hoje 0 tarefas pela rota direta (denominador 276 tarefas, 3454 eventos) e so se decide depois; sem um portador, ninguem reexecuta o script e a clausula fica PENDENTE indefinidamente

## Decisão de critico-T273-s1 em 2026-10-27

- **criada** `T-277` — Cobrir devolvida -> reivindicada -> executando: readquirir a claim vencida pelo mesmo ator, sem tocar o TTL de 5 min
- **encaminhada** 2 (Tarefas pela rota direta contexto_pronto -> executando: vigia do criterio de morte de T-273): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'

## research/tarefas/T-273/outbox/codigo/comparar_opcoes_t273.js

#!/usr/bin/env node
// research-meta
// id: research.tarefas.t-273.comparar-opcoes
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-27
// atualizado_em: 2026-10-27
"use strict";
// T-273 — compara as opcoes BASE, R1a, R1b, R2 e A pelas medidas M1..M4 do pre-registro
// (outbox/tabelas/pre-registro-escolha.txt, sha256 fixado em resultado.md). Nenhuma variante toca
// o repositorio: cada uma e uma COPIA de research/ferramentas + lib em diretorio temporario.
// Uso: node comparar_opcoes_t273.js [--saida <dir>]
const crypto = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const RAIZ = path.resolve(__dirname, "..", "..", "..", "..", "..");
const GAPS = [4, 6, 31, 61, 200];
const sha256 = (v) => crypto.createHash("sha256").update(v).digest("hex");

const { PATCHES } = require("./variantes_t273.js");

// A base e o tarefas.js do commit anterior a T-273 (605408ea), e nao o arquivo vivo: depois da entrega o vivo ja contem a aresta A.
function fonteBase() {
  const r = spawnSync("git", ["show", "605408ea:research/ferramentas/tarefas.js"], { cwd: RAIZ, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  if (r.status !== 0) throw new Error(`git show falhou: ${r.stderr}`);
  return r.stdout;
}
function construir(nome, base) {
  const dest = path.join(base, nome);
  fs.cpSync(path.join(RAIZ, "research", "ferramentas"), path.join(dest, "research", "ferramentas"), { recursive: true, filter: (p) => !p.includes(`${path.sep}painel${path.sep}`) });
  fs.cpSync(path.join(RAIZ, "lib"), path.join(dest, "lib"), { recursive: true });
  const alvo = path.join(dest, "research", "ferramentas", "tarefas.js");
  fs.writeFileSync(alvo, PATCHES[nome](fonteBase()));
  return { nome, dir: dest, tarefas: require(alvo), lease: require(path.join(dest, "research", "ferramentas", "lease.js")), arquivo: alvo };
}

// ---------- fixtures ----------
const relogio = { offset: 0 };
const agoraReal = Date.now.bind(Date);
const avancar = (min) => { relogio.offset += min * 60000; };

function raizNova(base, rotulo) {
  const raiz = fs.mkdtempSync(path.join(base, `${rotulo}-`));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  return { raiz, root };
}
async function ateContextoPronto(V, root, id, ator) {
  const T = V.tarefas;
  await T.createTask(root, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id, title: `t ${id}`, role: "agente-cientifico", objective: "medir", instructions: "medir e entregar" });
  const dir = path.join(root, id), bundle = path.join(dir, "bundle");
  await T.transitionTask(root, id, "contexto_pendente");
  await T.transitionTask(root, id, "montando_contexto", { ator });
  const contexto = "---\nid: b:ctx\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\n---\n\n# Contexto\n";
  fs.writeFileSync(path.join(bundle, "contexto.md"), contexto);
  fs.writeFileSync(path.join(bundle, "manifesto.md"), `---\nid: b:man\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_id: ${id}\n---\n`);
  fs.copyFileSync(path.join(dir, "tarefa.md"), path.join(bundle, "tarefa.md"));
  fs.writeFileSync(path.join(bundle, "prova-contexto.md"), `---\nid: b:prova\ntipo_documento: avaliacao.auditoria\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_sha256: ${sha256(fs.readFileSync(path.join(dir, "tarefa.md")))}\ncontexto_sha256: ${sha256(Buffer.from(contexto))}\n---\n`);
  fs.mkdirSync(path.join(bundle, "outbox"), { recursive: true });
  fs.writeFileSync(path.join(bundle, "outbox", "MANIFESTO.md"), "---\nid: b:out\ntipo_documento: operacao.manifesto_contexto\nestado_documental: ativo\nautoria: Guilherme Farias Lima\n---\n\n# Outbox\n\n- resultado.md\n");
  fs.writeFileSync(path.join(dir, "outbox", "resultado.md"), "resultado");
  await T.transitionTask(root, id, "contexto_pronto", { ator });
}
function parecer(raiz, alvo) {
  const destino = path.join(raiz, "revisoes");
  fs.mkdirSync(destino, { recursive: true });
  fs.writeFileSync(path.join(destino, `RC-${alvo}-menor.md`), `---\nid: RC-${alvo}\ntipo_documento: avaliacao.revisao_critica\nestado_documental: ativo\nautoria: Guilherme Farias Lima\nalvo_entidade: ${alvo}\nseveridade: menor\nestado: aberta\natualizado_em: ${new Date().toISOString()}\n---\n\n# Parecer de ${alvo}\n\n## Achados\nA verificacao do artefato desta fixture sustenta o julgamento no escopo do teste.\n`);
}
async function ateDevolvida(V, raiz, root, id, ator) {
  const T = V.tarefas;
  await ateContextoPronto(V, root, id, ator);
  const c = await T.transitionTask(root, id, "reivindicada", { ator, claimTtlMs: 600_000 });
  await T.transitionTask(root, id, "executando", { claimToken: c.claimLease.token });
  await T.transitionTask(root, id, "resultado_entregue", { claimToken: c.claimLease.token, ator });
  await T.transitionTask(root, id, "em_revisao", { reason: "r", ator: "critico-x" });
  parecer(raiz, id);
  await T.transitionTask(root, id, "em_conformidade", { reason: "m", ator: "critico-x" });
  await T.transitionTask(root, id, "devolvida", { reason: "defeito formal", ator: "integrador-x" });
  fs.writeFileSync(path.join(root, id, "outbox", "resultado.md"), "resultado consertado");
}
const codigo = async (fn) => { try { await fn(); return "ACEITA"; } catch (e) { return e.code || "ERRO"; } };

// ---------- M1 / M2 ----------
async function m1(V, base) {
  const out = { P1: {}, P2: {}, P1_renovador: {}, P2_renovador: {} };
  for (const gap of GAPS) {
    for (const caminho of ["P1", "P2"]) {
      for (const renovador of [false, true]) {
        if (renovador && V.nome !== "R2") continue;
        relogio.offset = 0;
        const { raiz, root } = raizNova(base, `${V.nome}-${caminho}-${gap}`);
        const T = V.tarefas, id = "T-900";
        let ok = false, detalhe = "";
        try {
          if (caminho === "P1") await ateContextoPronto(V, root, id, "exec-a"); else await ateDevolvida(V, raiz, root, id, "exec-a");
          if (caminho === "P1" && V.nome === "A") {
            avancar(gap);
            const r = await T.transitionTask(root, id, "executando", { ator: "exec-a" });
            ok = r.state.status === "executando";
          } else {
            const c = await T.transitionTask(root, id, "reivindicada", { ator: "exec-a" });
            let decorrido = 0;
            while (renovador && decorrido + 4 < gap) { avancar(4); decorrido += 4; await T.transitionTask(root, id, "reivindicada", { ator: "exec-a", claimToken: c.claimLease.token }); }
            avancar(gap - decorrido);
            const r = await T.transitionTask(root, id, "executando", { claimToken: c.claimLease.token, owner: "exec-a" });
            ok = r.state.status === "executando";
          }
        } catch (e) { detalhe = e.code || e.message; }
        (out[`${caminho}${renovador ? "_renovador" : ""}`])[gap] = ok ? "chega" : `falha:${detalhe}`;
      }
    }
  }
  relogio.offset = 0;
  return out;
}
async function m2(V, base) {
  relogio.offset = 0;
  const { root } = raizNova(base, `${V.nome}-m2`);
  await ateContextoPronto(V, root, "T-901", "exec-a");
  const c = await V.tarefas.transitionTask(root, "T-901", "reivindicada", { ator: "exec-a" });
  const lease = V.lease.readLease(path.join(root, "T-901", "lease"));
  const ttl = (Date.parse(lease.expiresAt) - Date.parse(lease.createdAt)) / 60000;
  let teto = ttl, ilimitado = false;
  if (V.nome === "R2") {
    let n = 0;
    try { for (; n < 60; n += 1) { avancar(4); await V.tarefas.transitionTask(root, "T-901", "reivindicada", { ator: "exec-a", claimToken: c.claimLease.token }); } } catch {}
    if (n >= 60) { ilimitado = true; teto = Infinity; }
  }
  relogio.offset = 0;
  return { teto_min: teto, ttl_inicial_min: ttl, renovacoes_encadeadas_sem_limite: ilimitado };
}

// ---------- M3 ----------
async function m3(V, base) {
  relogio.offset = 0;
  const casos = [];
  const reg = (id, esperado, obtido) => casos.push({ caso: id, esperado, obtido, ok: Array.isArray(esperado) ? esperado.includes(obtido) : obtido === esperado });
  const portas = V.nome === "A" ? ["reivindicada", "executando"] : ["reivindicada"];
  for (const porta of portas) {
    const opts = (ator, extra = {}) => ({ ator, claimTtlMs: porta === "reivindicada" ? 600_000 : undefined, ...extra });
    // 1 ator diferente do signatario de contexto_pronto
    { const { root } = raizNova(base, `${V.nome}-c1`); await ateContextoPronto(V, root, "T-910", "exec-a");
      reg(`1:signatario!=ator:${porta}`, "SEPARACAO_VIOLADA", await codigo(() => V.tarefas.transitionTask(root, "T-910", porta, opts("exec-b")))); }
    // 3 lease viva de outro dono
    { const { root } = raizNova(base, `${V.nome}-c3`); await ateContextoPronto(V, root, "T-911", "exec-a");
      await V.lease.acquireLease(path.join(root, "T-911", "lease"), { owner: "outro-dono", waitMs: 0, ttlMs: 600_000 });
      reg(`3:lease-viva-de-outro:${porta}`, ["LEASE_BUSY", "LOCK_BUSY"], await codigo(() => V.tarefas.transitionTask(root, "T-911", porta, opts("exec-a")))); }
    // 4 duas chamadas concorrentes: exatamente uma passa
    { const { root } = raizNova(base, `${V.nome}-c4`); await ateContextoPronto(V, root, "T-912", "exec-a");
      const r = await Promise.all([codigo(() => V.tarefas.transitionTask(root, "T-912", porta, opts("exec-a"))), codigo(() => V.tarefas.transitionTask(root, "T-912", porta, opts("exec-a")))]);
      const aceitas = r.filter((x) => x === "ACEITA").length;
      casos.push({ caso: `4:concorrente:${porta}`, esperado: "exatamente 1 aceita", obtido: r.join("/"), ok: aceitas === 1 }); }
    // 5 sem --ator
    { const { root } = raizNova(base, `${V.nome}-c5`); await ateContextoPronto(V, root, "T-913", "exec-a");
      reg(`5:sem-ator:${porta}`, "ATOR_OBRIGATORIO", await codigo(() => V.tarefas.transitionTask(root, "T-913", porta, { claimTtlMs: porta === "reivindicada" ? 600_000 : undefined }))); }
    // 6 saltar a montagem
    { const { root } = raizNova(base, `${V.nome}-c6`);
      await V.tarefas.createTask(root, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-914", title: "t", role: "agente-cientifico", objective: "m", instructions: "m" });
      await V.tarefas.transitionTask(root, "T-914", "contexto_pendente"); await V.tarefas.transitionTask(root, "T-914", "montando_contexto", { ator: "exec-a" });
      reg(`6:de-montando_contexto:${porta}`, "INVALID_TRANSITION", await codigo(() => V.tarefas.transitionTask(root, "T-914", porta, opts("exec-a")))); }
    // 7 de contexto_pendente
    { const { root } = raizNova(base, `${V.nome}-c7`);
      await V.tarefas.createTask(root, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-915", title: "t", role: "agente-cientifico", objective: "m", instructions: "m" });
      await V.tarefas.transitionTask(root, "T-915", "contexto_pendente");
      reg(`7:de-contexto_pendente:${porta}`, "INVALID_TRANSITION", await codigo(() => V.tarefas.transitionTask(root, "T-915", porta, opts("exec-a")))); }
  }
  // 2 julgador (integrador que devolveu) tenta reivindicar o conserto -- porta reivindicada, devolvida
  { const { raiz, root } = raizNova(base, `${V.nome}-c2`); await ateDevolvida(V, raiz, root, "T-916", "exec-a");
    reg("2:julgador-devolveu:reivindicada", "SEPARACAO_VIOLADA", await codigo(() => V.tarefas.transitionTask(root, "T-916", "reivindicada", { ator: "integrador-x", claimTtlMs: 600_000 })));
    reg("2b:critico:reivindicada", "SEPARACAO_VIOLADA", await codigo(() => V.tarefas.transitionTask(root, "T-916", "reivindicada", { ator: "critico-x", claimTtlMs: 600_000 }))); }
  // R2: ataques a renovacao
  if (V.nome === "R2") {
    const { root } = raizNova(base, `${V.nome}-r2`); await ateContextoPronto(V, root, "T-917", "exec-a");
    const c = await V.tarefas.transitionTask(root, "T-917", "reivindicada", { ator: "exec-a" });
    reg("R2.a:outro-ator-com-token", "SEPARACAO_VIOLADA", await codigo(() => V.tarefas.transitionTask(root, "T-917", "reivindicada", { ator: "exec-b", claimToken: c.claimLease.token })));
    reg("R2.b:sem-token", "CLAIM_LEASE_REQUIRED", await codigo(() => V.tarefas.transitionTask(root, "T-917", "reivindicada", { ator: "exec-a" })));
    avancar(6);
    reg("R2.c:lease-expirada", "CLAIM_LEASE_REQUIRED", await codigo(() => V.tarefas.transitionTask(root, "T-917", "reivindicada", { ator: "exec-a", claimToken: c.claimLease.token })));
    relogio.offset = 0;
  }
  relogio.offset = 0;
  return { aplicaveis: casos.length, refutadas_corretamente: casos.filter((c) => c.ok).length, casos };
}

// ---------- M4 ----------
function corpoFuncao(src, nome) {
  const i = src.indexOf(`function ${nome}(`);
  const j = src.indexOf("\n}\n", i);
  return src.slice(i, j + 3);
}
function m4(V, baseArquivo, base) {
  const orig = path.join(base, "tarefas.base.js");
  if (!fs.existsSync(orig)) fs.writeFileSync(orig, fonteBase());
  const r = spawnSync("git", ["diff", "--no-index", "--numstat", orig, V.arquivo], { encoding: "utf8" });
  const [add, rem] = (r.stdout.trim().split(/\s+/) || []).slice(0, 2).map(Number);
  const tmp = (n, s) => { const f = path.join(base, n); fs.writeFileSync(f, s); return f; };
  const a = tmp(`${V.nome}-sep-a.txt`, corpoFuncao(fs.readFileSync(orig, "utf8"), "exigirSeparacao"));
  const b = tmp(`${V.nome}-sep-b.txt`, corpoFuncao(fs.readFileSync(V.arquivo, "utf8"), "exigirSeparacao"));
  const d = spawnSync("git", ["diff", "--no-index", "--numstat", a, b], { encoding: "utf8" }).stdout.trim().split(/\s+/);
  const removidasSep = V.nome === "BASE" ? 0 : Number(d[1] || 0);
  const linhasAcq = (s) => s.split("\n").filter((l) => l.includes("acquireLease(path.join(directory, \"lease\")"));
  const acqIgual = linhasAcq(fs.readFileSync(orig, "utf8")).join("\n") === linhasAcq(fs.readFileSync(V.arquivo, "utf8")).join("\n");
  return { linhas_adicionadas: add || 0, linhas_removidas: rem || 0, total: (add || 0) + (rem || 0), removidas_em_exigirSeparacao: removidasSep, chamada_acquireLease_inalterada: acqIgual };
}

// ---------- descritivo: prevalencia observada ----------
function prevalencia() {
  const dir = path.join(RAIZ, "research", "tarefas");
  let reiv = 0, comExecutando = 0, ate5 = 0, depois5 = 0, outro = 0, semProximo = 0, tarefas = 0; const gaps = [];
  for (const t of fs.readdirSync(dir)) {
    const ev = path.join(dir, t, "eventos");
    if (!/^T-\d+$/.test(t) || !fs.existsSync(ev)) continue;
    tarefas += 1;
    const lista = fs.readdirSync(ev).filter((f) => f.endsWith(".md")).sort().map((f) => {
      const h = fs.readFileSync(path.join(ev, f), "utf8").split("\n---")[0];
      const g = (k) => (h.match(new RegExp(`^${k}: (.+)$`, "m")) || [])[1];
      return { tipo: g("tipo_evento"), destino: g("estado_destino"), em: Date.parse(g("ocorrido_em")) };
    });
    lista.forEach((e, i) => {
      if (e.tipo !== "tarefa.transicao" || e.destino !== "reivindicada") return;
      reiv += 1;
      const prox = lista.slice(i + 1).find((x) => x.tipo === "tarefa.transicao");
      if (!prox) { semProximo += 1; return; }
      if (prox.destino === "executando") { comExecutando += 1; const g = (prox.em - e.em) / 1000; gaps.push(g); if (g <= 300) ate5 += 1; else depois5 += 1; } else outro += 1;
    });
  }
  gaps.sort((a, b) => a - b);
  const q = (p) => gaps[Math.min(gaps.length - 1, Math.floor(p * gaps.length))];
  return { tarefas_lidas: tarefas, entradas_em_reivindicada: reiv, seguidas_de_executando: comExecutando, executando_ate_300s: ate5, executando_apos_300s: depois5, seguidas_de_outro_estado: outro, sem_proximo_evento: semProximo, gap_s: { mediana: q(0.5), p90: q(0.9), p99: q(0.99), max: gaps[gaps.length - 1] }, sem_progresso: outro + semProximo };
}

async function main() {
  Date.now = () => agoraReal() + relogio.offset;
  const i = process.argv.indexOf("--saida");
  const saida = i > 0 ? path.resolve(process.argv[i + 1]) : null;
  const base = fs.mkdtempSync(path.join(os.tmpdir(), "t273-"));
  const resultado = { instante: new Date().toISOString(), node: process.version, gaps_min: GAPS, opcoes: {} };
  for (const nome of ["BASE", "R1a", "R1b", "R2", "A"]) {
    const V = construir(nome, base);
    const r1 = await m1(V, base);
    const cont = (o) => Object.values(o).filter((x) => x === "chega").length;
    const M1 = { ...r1, pares_que_chegam: cont(r1.P1) + cont(r1.P2), pares_total: 10, P1_chega: cont(r1.P1), P2_chega: cont(r1.P2) };
    if (nome === "R2") { M1.renovador_P1 = cont(r1.P1_renovador); M1.renovador_P2 = cont(r1.P2_renovador); }
    resultado.opcoes[nome] = { M1, M2: await m2(V, base), M3: await m3(V, base), M4: m4(V, null, base) };
  }
  resultado.descritivo_prevalencia = prevalencia();
  const p = resultado.descritivo_prevalencia;
  for (const [nome, o] of Object.entries(resultado.opcoes)) {
    const tetoMin = o.M2.teto_min;
    o.custo_esperado_min_por_reivindicacao = Number.isFinite(tetoMin) ? Number(((p.sem_progresso / p.entradas_em_reivindicada) * (tetoMin - 5)).toFixed(3)) : "infinito";
  }
  const texto = JSON.stringify(resultado, (k, v) => (v === Infinity ? "infinito" : v), 2);
  if (saida) { fs.mkdirSync(saida, { recursive: true }); fs.writeFileSync(path.join(saida, "comparacao_opcoes.json"), texto + "\n"); }
  process.stdout.write(texto + "\n");
  fs.rmSync(base, { recursive: true, force: true });
}
module.exports = { construir, m1, m2, m3, m4, prevalencia, main };
if (require.main === module) main().catch((e) => { process.stderr.write(`${e.stack || e}\n`); process.exitCode = 1; });

## research/tarefas/T-273/outbox/codigo/medir_aresta_t273.js

#!/usr/bin/env node
// research-meta
// id: research.tarefas.t-273.medir-aresta
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-27
// atualizado_em: 2026-10-27
"use strict";
// T-273 — vigia do criterio de morte "empirico": sobre as primeiras N tarefas (padrao 20) que
// entraram em `executando` por `contexto_pronto -> executando`, conta por tarefa
//   (a) transicoes `contexto_pronto -> reivindicada` (esperado: 0; a rota longa tem 1),
//   (b) transicoes `reivindicada -> executando` acima de 300 s (esperado: 0).
// Le research/tarefas/T-*/eventos/*.md direto do disco. Controle positivo: a mesma contagem sobre
// as tarefas da rota longa deve devolver 1 por tarefa em (a) — se nao devolver, o leitor nao le.
// Uso: node medir_aresta_t273.js [--n 20] [--raiz <research/tarefas>]
const fs = require("node:fs");
const path = require("node:path");

const argv = process.argv.slice(2);
const flag = (nome, padrao) => { const i = argv.indexOf(`--${nome}`); return i >= 0 ? argv[i + 1] : padrao; };
const N = Number(flag("n", 20));
const RAIZ = path.resolve(flag("raiz", path.resolve(__dirname, "..", "..", "..")));

function eventos(dir) {
  const pasta = path.join(dir, "eventos");
  if (!fs.existsSync(pasta)) return [];
  return fs.readdirSync(pasta).filter((f) => f.endsWith(".md")).sort().map((f) => {
    const cab = fs.readFileSync(path.join(pasta, f), "utf8").split("\n---")[0];
    const g = (k) => (cab.match(new RegExp(`^${k}: (.+)$`, "m")) || [])[1];
    return { tipo: g("tipo_evento"), de: g("estado_anterior"), para: g("estado_destino"), em: Date.parse(g("ocorrido_em")), ator: g("ator") };
  }).filter((e) => e.tipo === "tarefa.transicao");
}
const tarefas = fs.readdirSync(RAIZ).filter((n) => /^T-\d+$/.test(n)).sort((a, b) => Number(a.slice(2)) - Number(b.slice(2)));
const direta = [], longa = [];
let lidas = 0, eventosLidos = 0;
for (const t of tarefas) {
  const ev = eventos(path.join(RAIZ, t));
  lidas += 1; eventosLidos += ev.length;
  const viaDireta = ev.findIndex((e) => e.de === "contexto_pronto" && e.para === "executando");
  const reivindicacoes = ev.filter((e) => e.de === "contexto_pronto" && e.para === "reivindicada").length;
  const lentas = ev.filter((e, i) => e.de === "reivindicada" && e.para === "executando" && i > 0 && ev[i - 1].para === "reivindicada" && (e.em - ev[i - 1].em) / 1000 > 300).length;
  const linha = { tarefa: t, contexto_pronto_para_reivindicada: reivindicacoes, reivindicada_para_executando_acima_de_300s: lentas };
  if (viaDireta >= 0) direta.push(linha); else if (reivindicacoes > 0) longa.push(linha);
}
const primeiras = direta.slice(0, N);
const soma = (l, k) => l.reduce((s, x) => s + x[k], 0);
const saida = {
  instante: new Date().toISOString(),
  motor: `node ${process.version}`,
  denominador: { tarefas_lidas: lidas, eventos_de_transicao_lidos: eventosLidos, raiz: RAIZ },
  rota_direta: { tarefas: direta.length, consideradas: primeiras.length, N, contexto_pronto_para_reivindicada: soma(primeiras, "contexto_pronto_para_reivindicada"), reivindicada_para_executando_acima_de_300s: soma(primeiras, "reivindicada_para_executando_acima_de_300s"), por_tarefa: primeiras },
  controle_positivo_rota_longa: { tarefas: longa.length, contexto_pronto_para_reivindicada_por_tarefa_min_max: longa.length ? [Math.min(...longa.map((x) => x.contexto_pronto_para_reivindicada)), Math.max(...longa.map((x) => x.contexto_pronto_para_reivindicada))] : null },
  veredito: primeiras.length < N ? `PENDENTE: ${primeiras.length} de ${N} tarefas pela rota direta; o criterio so se decide com ${N}` : (soma(primeiras, "contexto_pronto_para_reivindicada") === 0 && soma(primeiras, "reivindicada_para_executando_acima_de_300s") === 0 ? "NAO MORRE" : "MORRE"),
};
module.exports = { saida };
if (require.main === module) process.stdout.write(`${JSON.stringify(saida, null, 2)}\n`);

## research/tarefas/T-273/outbox/codigo/preload_variante_t273.js

// research-meta
// id: research.tarefas.t-273.preload-variante
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-27
// atualizado_em: 2026-10-27
"use strict";
// Roda a suite EXISTENTE contra uma variante de tarefas.js sem tocar o disco: intercepta o
// carregamento de research/ferramentas/tarefas.js e compila o texto transformado.
// Uso: T273_FONTE=<arquivo candidato> ou T273_VARIANTE=R1b NODE_OPTIONS="--require <este arquivo>" node --test research/testes/operacao.test.js
// (NODE_OPTIONS e herdado pelos subprocessos que os testes disparam.)
const Module = require("node:module");
const fs = require("node:fs");
const path = require("node:path");
const { PATCHES } = require("./variantes_t273.js");
const nome = process.env.T273_VARIANTE;
const fonte = process.env.T273_FONTE; // arquivo candidato que substitui o TEXTO de tarefas.js, sem tocar o disco do repo
if (!fonte && !PATCHES[nome]) throw new Error(`T273_VARIANTE invalida: ${nome}`);
const alvo = path.join("research", "ferramentas", "tarefas.js");
const original = Module._extensions[".js"];
Module._extensions[".js"] = function (modulo, arquivo) {
  if (arquivo.endsWith(alvo)) return modulo._compile(fonte ? fs.readFileSync(fonte, "utf8") : PATCHES[nome](fs.readFileSync(arquivo, "utf8")), arquivo);
  return original(modulo, arquivo);
};
module.exports = { nome, fonte };
if (require.main === module) process.stderr.write("preload: use com NODE_OPTIONS=--require; ver cabecalho ");

## research/tarefas/T-273/outbox/codigo/variantes_t273.js

#!/usr/bin/env node
// research-meta
// id: research.tarefas.t-273.variantes
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-27
// atualizado_em: 2026-10-27
"use strict";
// T-273 — as variantes BASE, R1a, R1b, R2 e A como transformacoes de TEXTO sobre tarefas.js.
// Cada transformacao exige exatamente 1 ocorrencia do trecho trocado (senao lanca).
function trocar(src, de, para) {
  const n = src.split(de).length - 1;
  if (n !== 1) throw new Error(`patch: esperava 1 ocorrencia, achei ${n}: ${de.slice(0, 70)}`);
  return src.replace(de, () => para);
}
const PATCHES = {
  BASE: (s) => s,
  R1a: (s) => trocar(s, "const CLAIM_TTL_MS = 5 * 60 * 1000;", "const CLAIM_TTL_MS = 30 * 60 * 1000;"),
  R1b: (s) => trocar(s, "const CLAIM_TTL_MS = 5 * 60 * 1000;", "const CLAIM_TTL_MS = 4 * 60 * 60 * 1000;"),
  R2: (s) => {
    s = trocar(s, 'NEXT.criada.add("cancelada");', 'NEXT.criada.add("cancelada");\nNEXT.reivindicada.add("reivindicada");');
    // renovacao: mesmo ator, mesmo token, lease viva; nao readquire nada
    s = trocar(s, '    if (status === "reivindicada") {\n      if (options.dryRun) {',
      '    if (status === "reivindicada" && previous === "reivindicada") {\n' +
      '      const viva = requireClaimLease(directory, options.claimToken);\n' +
      '      if (!options.ator || options.ator !== viva.owner) throw taskError("SEPARACAO_VIOLADA", "renovar a claim exige o ator dono da lease.");\n' +
      '      exigirSeparacao(current.events, "reivindicada", options.ator, "contexto_pronto");\n' +
      '      if (options.dryRun) return { ok: true, modo: "SEM ESCREVER", id, estado_anterior: previous, estado_destino: status };\n' +
      '      const renovada = await renewLease(path.join(directory, "lease"), options.claimToken, CLAIM_TTL_MS);\n' +
      '      return { renovada, state: readTask(root, id).state };\n' +
      '    }\n' +
      '    if (status === "reivindicada") {\n      if (options.dryRun) {');
    return s;
  },
  A: (s) => {
    s = trocar(s, 'NEXT.criada.add("cancelada");', 'NEXT.criada.add("cancelada");\nNEXT.contexto_pronto.add("executando");');
    s = trocar(s, '  if (status === "executando") {\n    if (julgadoresDaEntrega.includes(ator)) {',
      '  if (status === "executando") {\n' +
      '    if (previous === "contexto_pronto") {\n' +
      '      const montou = atorDe(eventos, "contexto_pronto");\n' +
      '      if (!montou || montou !== ator) throw taskError("SEPARACAO_VIOLADA", `${montou || "ninguem"} assinou contexto_pronto; ${ator} nao pode entrar em executando por esta aresta.`);\n' +
      '    }\n' +
      '    if (julgadoresDaEntrega.includes(ator)) {');
    s = trocar(s, '    if (status === "reivindicada") {\n      if (options.dryRun) {',
      '    const arestaDireta = previous === "contexto_pronto" && status === "executando";\n' +
      '    if (status === "reivindicada" || arestaDireta) {\n      if (options.dryRun) {');
    s = trocar(s, 'ttlMs: options.claimTtlMs ?? CLAIM_TTL_MS });', 'ttlMs: options.claimTtlMs ?? (arestaDireta ? EXECUCAO_CLAIM_TTL_MS : CLAIM_TTL_MS) });');
    s = trocar(s, 'let claimLease = status === "executando" || status === "resultado_entregue"\n      ? requireClaimLease(directory, options.claimToken)\n      : null;',
      'let claimLease = (status === "executando" && !arestaDireta) || status === "resultado_entregue"\n      ? requireClaimLease(directory, options.claimToken)\n      : (arestaDireta ? claimed : null);');
    s = trocar(s, "const atorEfetivo = options.ator || claimLease?.owner;", "const atorEfetivo = options.ator || (arestaDireta ? undefined : claimLease?.owner);");
    s = trocar(s, '    if (status === "executando") {\n      claimLease = await renewLease(', '    if (status === "executando" && !arestaDireta) {\n      claimLease = await renewLease(');
    s = trocar(s, '    ...atoresDe(eventos, "reivindicada"),\n    ...atoresDe(eventos, "resultado_entregue", "executando"),',
      '    ...atoresDe(eventos, "reivindicada"),\n    ...atoresDe(eventos, "executando", "contexto_pronto"),\n    ...atoresDe(eventos, "resultado_entregue", "executando"),');
    return s;
  },
};

module.exports = { PATCHES, trocar };
if (require.main === module) process.stdout.write(Object.keys(PATCHES).join(" ") + " ");

## research/tarefas/T-273/outbox/tabelas/comparacao_opcoes.json

{
  "instante": "2026-10-27T21:57:54.938Z",
  "node": "v26.7.0",
  "gaps_min": [
    4,
    6,
    31,
    61,
    200
  ],
  "opcoes": {
    "BASE": {
      "M1": {
        "P1": {
          "4": "chega",
          "6": "falha:CLAIM_LEASE_REQUIRED",
          "31": "falha:CLAIM_LEASE_REQUIRED",
          "61": "falha:CLAIM_LEASE_REQUIRED",
          "200": "falha:CLAIM_LEASE_REQUIRED"
        },
        "P2": {
          "4": "chega",
          "6": "falha:CLAIM_LEASE_REQUIRED",
          "31": "falha:CLAIM_LEASE_REQUIRED",
          "61": "falha:CLAIM_LEASE_REQUIRED",
          "200": "falha:CLAIM_LEASE_REQUIRED"
        },
        "P1_renovador": {},
        "P2_renovador": {},
        "pares_que_chegam": 2,
        "pares_total": 10,
        "P1_chega": 1,
        "P2_chega": 1
      },
      "M2": {
        "teto_min": 5,
        "ttl_inicial_min": 5,
        "renovacoes_encadeadas_sem_limite": false
      },
      "M3": {
        "aplicaveis": 8,
        "refutadas_corretamente": 8,
        "casos": [
          {
            "caso": "1:signatario!=ator:reivindicada",
            "esperado": "SEPARACAO_VIOLADA",
            "obtido": "SEPARACAO_VIOLADA",
            "ok": true
          },
          {
            "caso": "3:lease-viva-de-outro:reivindicada",
            "esperado": [
              "LEASE_BUSY",
              "LOCK_BUSY"
            ],
            "obtido": "LOCK_BUSY",
            "ok": true
          },
          {
            "caso": "4:concorrente:reivindicada",
            "esperado": "exatamente 1 aceita",
            "obtido": "ACEITA/INVALID_TRANSITION",
            "ok": true
          },
          {
            "caso": "5:sem-ator:reivindicada",
            "esperado": "ATOR_OBRIGATORIO",
            "obtido": "ATOR_OBRIGATORIO",
            "ok": true
          },
          {
            "caso": "6:de-montando_contexto:reivindicada",
            "esperado": "INVALID_TRANSITION",
            "obtido": "INVALID_TRANSITION",
            "ok": true
          },
          {
            "caso": "7:de-contexto_pendente:reivindicada",
            "esperado": "INVALID_TRANSITION",
            "obtido": "INVALID_TRANSITION",
            "ok": true
          },
          {
            "caso": "2:julgador-devolveu:reivindicada",
            "esperado": "SEPARACAO_VIOLADA",
            "obtido": "SEPARACAO_VIOLADA",
            "ok": true
          },
          {
            "caso": "2b:critico:reivindicada",
            "esperado": "SEPARACAO_VIOLADA",
            "obtido": "SEPARACAO_VIOLADA",
            "ok": true
          }
        ]
      },
      "M4": {
        "linhas_adicionadas": 0,
        "linhas_removidas": 0,
        "total": 0,
        "removidas_em_exigirSeparacao": 0,
        "chamada_acquireLease_inalterada": true
      },
      "custo_esperado_min_por_reivindicacao": 0
    },
    "R1a": {
      "M1": {
        "P1": {
          "4": "chega",
          "6": "chega",
          "31": "falha:CLAIM_LEASE_REQUIRED",
          "61": "falha:CLAIM_LEASE_REQUIRED",
          "200": "falha:CLAIM_LEASE_REQUIRED"
        },
        "P2": {
          "4": "chega",
          "6": "chega",
          "31": "falha:CLAIM_LEASE_REQUIRED",
          "61": "falha:CLAIM_LEASE_REQUIRED",
          "200": "falha:CLAIM_LEASE_REQUIRED"
        },
        "P1_renovador": {},
        "P2_renovador": {},
        "pares_que_chegam": 4,
        "pares_total": 10,
        "P1_chega": 2,
        "P2_chega": 2
      },
      "M2": {
        "teto_min": 30,
        "ttl_inicial_min": 30,
        "renovacoes_encadeadas_sem_limite": false
      },
      "M3": {
        "aplicaveis": 8,
        "refutadas_corretamente": 8,
        "casos": [
          {
            "caso": "1:signatario!=ator:reivindicada",
            "esperado": "SEPARACAO_VIOLADA",
            "obtido": "SEPARACAO_VIOLADA",
            "ok": true
          },
          {
            "caso": "3:lease-viva-de-outro:reivindicada",
            "esperado": [
              "LEASE_BUSY",
              "LOCK_BUSY"
            ],
            "obtido": "LOCK_BUSY",
            "ok": true
          },
          {
            "caso": "4:concorrente:reivindicada",
            "esperado": "exatamente 1 aceita",
            "obtido": "ACEITA/INVALID_TRANSITION",
            "ok": true
          },
          {
            "caso": "5:sem-ator:reivindicada",
            "esperado": "ATOR_OBRIGATORIO",
            "obtido": "ATOR_OBRIGATORIO",
            "ok": true
          },
          {
            "caso": "6:de-montando_contexto:reivindicada",
            "esperado": "INVALID_TRANSITION",
            "obtido": "INVALID_TRANSITION",
            "ok": true
          },
          {
            "caso": "7:de-contexto_pendente:reivindicada",
            "esperado": "INVALID_TRANSITION",
            "obtido": "INVALID_TRANSITION",
            "ok": true
          },
          {
            "caso": "2:julgador-devolveu:reivindicada",
            "esperado": "SEPARACAO_VIOLADA",
            "obtido": "SEPARACAO_VIOLADA",
            "ok": true
          },
          {
            "caso": "2b:critico:reivindicada",
            "esperado": "SEPARACAO_VIOLADA",
            "obtido": "SEPARACAO_VIOLADA",
            "ok": true
          }
        ]
      },
      "M4": {
        "linhas_adicionadas": 1,
        "linhas_removidas": 1,
        "total": 2,
        "removidas_em_exigirSeparacao": 0,
        "chamada_acquireLease_inalterada": true
      },
      "custo_esperado_min_por_reivindicacao": 0.627
    },
    "R1b": {
      "M1": {
        "P1": {
          "4": "chega",
          "6": "chega",
          "31": "chega",
          "61": "chega",
          "200": "chega"
        },
        "P2": {
          "4": "chega",
          "6": "chega",
          "31": "chega",
          "61": "chega",
          "200": "chega"
        },
        "P1_renovador": {},
        "P2_renovador": {},
        "pares_que_chegam": 10,
        "pares_total": 10,
        "P1_chega": 5,
        "P2_chega": 5
      },
      "M2": {
        "teto_min": 240,
        "ttl_inicial_min": 240,
        "renovacoes_encadeadas_sem_limite": false
      },
      "M3": {
        "aplicaveis": 8,
        "refutadas_corretamente": 8,
        "casos": [
          {
            "caso": "1:signatario!=ator:reivindicada",
            "esperado": "SEPARACAO_VIOLADA",
            "obtido": "SEPARACAO_VIOLADA",
            "ok": true
          },
          {
            "caso": "3:lease-viva-de-outro:reivindicada",
            "esperado": [
              "LEASE_BUSY",
              "LOCK_BUSY"
            ],
            "obtido": "LOCK_BUSY",
            "ok": true
          },
          {
            "caso": "4:concorrente:reivindicada",
            "esperado": "exatamente 1 aceita",
            "obtido": "ACEITA/INVALID_TRANSITION",
            "ok": true
          },
          {
            "caso": "5:sem-ator:reivindicada",
            "esperado": "ATOR_OBRIGATORIO",
            "obtido": "ATOR_OBRIGATORIO",
            "ok": true
          },
          {
            "caso": "6:de-montando_contexto:reivindicada",
            "esperado": "INVALID_TRANSITION",
            "obtido": "INVALID_TRANSITION",
            "ok": true
          },
          {
            "caso": "7:de-contexto_pendente:reivindicada",
            "esperado": "INVALID_TRANSITION",
            "obtido": "INVALID_TRANSITION",
            "ok": true
          },
          {
            "caso": "2:julgador-devolveu:reivindicada",
            "esperado": "SEPARACAO_VIOLADA",
            "obtido": "SEPARACAO_VIOLADA",
            "ok": true
          },
          {
            "caso": "2b:critico:reivindicada",
            "esperado": "SEPARACAO_VIOLADA",
            "obtido": "SEPARACAO_VIOLADA",
            "ok": true
          }
        ]
      },
      "M4": {
        "linhas_adicionadas": 1,
        "linhas_removidas": 1,
        "total": 2,
        "removidas_em_exigirSeparacao": 0,
        "chamada_acquireLease_inalterada": true
      },
      "custo_esperado_min_por_reivindicacao": 5.89
    },
    "R2": {
      "M1": {
        "P1": {
          "4": "chega",
          "6": "falha:CLAIM_LEASE_REQUIRED",
          "31": "falha:CLAIM_LEASE_REQUIRED",
          "61": "falha:CLAIM_LEASE_REQUIRED",
          "200": "falha:CLAIM_LEASE_REQUIRED"
        },
        "P2": {
          "4": "chega",
          "6": "falha:CLAIM_LEASE_REQUIRED",
          "31": "falha:CLAIM_LEASE_REQUIRED",
          "61": "falha:CLAIM_LEASE_REQUIRED",
          "200": "falha:CLAIM_LEASE_REQUIRED"
        },
        "P1_renovador": {
          "4": "chega",
          "6": "chega",
          "31": "chega",
          "61": "chega",
          "200": "chega"
        },
        "P2_renovador": {
          "4": "chega",
          "6": "chega",
          "31": "chega",
          "61": "chega",
          "200": "chega"
        },
        "pares_que_chegam": 2,
        "pares_total": 10,
        "P1_chega": 1,
        "P2_chega": 1,
        "renovador_P1": 5,
        "renovador_P2": 5
      },
      "M2": {
        "teto_min": "infinito",
        "ttl_inicial_min": 5,
        "renovacoes_encadeadas_sem_limite": true
      },
      "M3": {
        "aplicaveis": 11,
        "refutadas_corretamente": 11,
        "casos": [
          {
            "caso": "1:signatario!=ator:reivindicada",
            "esperado": "SEPARACAO_VIOLADA",
            "obtido": "SEPARACAO_VIOLADA",
            "ok": true
          },
          {
            "caso": "3:lease-viva-de-outro:reivindicada",
            "esperado": [
              "LEASE_BUSY",
              "LOCK_BUSY"
            ],
            "obtido": "LOCK_BUSY",
            "ok": true
          },
          {
            "caso": "4:concorrente:reivindicada",
            "esperado": "exatamente 1 aceita",
            "obtido": "ACEITA/CLAIM_LEASE_REQUIRED",
            "ok": true
          },
          {
            "caso": "5:sem-ator:reivindicada",
            "esperado": "ATOR_OBRIGATORIO",
            "obtido": "ATOR_OBRIGATORIO",
            "ok": true
          },
          {
            "caso": "6:de-montando_contexto:reivindicada",
            "esperado": "INVALID_TRANSITION",
            "obtido": "INVALID_TRANSITION",
            "ok": true
          },
          {
            "caso": "7:de-contexto_pendente:reivindicada",
            "esperado": "INVALID_TRANSITION",
            "obtido": "INVALID_TRANSITION",
            "ok": true
          },
          {
            "caso": "2:julgador-devolveu:reivindicada",
            "esperado": "SEPARACAO_VIOLADA",
            "obtido": "SEPARACAO_VIOLADA",
            "ok": true
          },
          {
            "caso": "2b:critico:reivindicada",
            "esperado": "SEPARACAO_VIOLADA",
            "obtido": "SEPARACAO_VIOLADA",
            "ok": true
          },
          {
            "caso": "R2.a:outro-ator-com-token",
            "esperado": "SEPARACAO_VIOLADA",
            "obtido": "SEPARACAO_VIOLADA",
            "ok": true
          },
          {
            "caso": "R2.b:sem-token",
            "esperado": "CLAIM_LEASE_REQUIRED",
            "obtido": "CLAIM_LEASE_REQUIRED",
            "ok": true
          },
          {
            "caso": "R2.c:lease-expirada",
            "esperado": "CLAIM_LEASE_REQUIRED",
            "obtido": "CLAIM_LEASE_REQUIRED",
            "ok": true
          }
        ]
      },
      "M4": {
        "linhas_adicionadas": 9,
        "linhas_removidas": 0,
        "total": 9,
        "removidas_em_exigirSeparacao": 0,
        "chamada_acquireLease_inalterada": true
      },
      "custo_esperado_min_por_reivindicacao": "infinito"
    },
    "A": {
      "M1": {
        "P1": {
          "4": "chega",
          "6": "chega",
          "31": "chega",
          "61": "chega",
          "200": "chega"
        },
        "P2": {
          "4": "chega",
          "6": "falha:CLAIM_LEASE_REQUIRED",
          "31": "falha:CLAIM_LEASE_REQUIRED",
          "61": "falha:CLAIM_LEASE_REQUIRED",
          "200": "falha:CLAIM_LEASE_REQUIRED"
        },
        "P1_renovador": {},
        "P2_renovador": {},
        "pares_que_chegam": 6,
        "pares_total": 10,
        "P1_chega": 5,
        "P2_chega": 1
      },
      "M2": {
        "teto_min": 5,
        "ttl_inicial_min": 5,
        "renovacoes_encadeadas_sem_limite": false
      },
      "M3": {
        "aplicaveis": 14,
        "refutadas_corretamente": 14,
        "casos": [
          {
            "caso": "1:signatario!=ator:reivindicada",
            "esperado": "SEPARACAO_VIOLADA",
            "obtido": "SEPARACAO_VIOLADA",
            "ok": true
          },
          {
            "caso": "3:lease-viva-de-outro:reivindicada",
            "esperado": [
              "LEASE_BUSY",
              "LOCK_BUSY"
            ],
            "obtido": "LOCK_BUSY",
            "ok": true
          },
          {
            "caso": "4:concorrente:reivindicada",
            "esperado": "exatamente 1 aceita",
            "obtido": "ACEITA/INVALID_TRANSITION",
            "ok": true
          },
          {
            "caso": "5:sem-ator:reivindicada",
            "esperado": "ATOR_OBRIGATORIO",
            "obtido": "ATOR_OBRIGATORIO",
            "ok": true
          },
          {
            "caso": "6:de-montando_contexto:reivindicada",
            "esperado": "INVALID_TRANSITION",
            "obtido": "INVALID_TRANSITION",
            "ok": true
          },
          {
            "caso": "7:de-contexto_pendente:reivindicada",
            "esperado": "INVALID_TRANSITION",
            "obtido": "INVALID_TRANSITION",
            "ok": true
          },
          {
            "caso": "1:signatario!=ator:executando",
            "esperado": "SEPARACAO_VIOLADA",
            "obtido": "SEPARACAO_VIOLADA",
            "ok": true
          },
          {
            "caso": "3:lease-viva-de-outro:executando",
            "esperado": [
              "LEASE_BUSY",
              "LOCK_BUSY"
            ],
            "obtido": "LOCK_BUSY",
            "ok": true
          },
          {
            "caso": "4:concorrente:executando",
            "esperado": "exatamente 1 aceita",
            "obtido": "ACEITA/INVALID_TRANSITION",
            "ok": true
          },
          {
            "caso": "5:sem-ator:executando",
            "esperado": "ATOR_OBRIGATORIO",
            "obtido": "ATOR_OBRIGATORIO",
            "ok": true
          },
          {
            "caso": "6:de-montando_contexto:executando",
            "esperado": "INVALID_TRANSITION",
            "obtido": "INVALID_TRANSITION",
            "ok": true
          },
          {
            "caso": "7:de-contexto_pendente:executando",
            "esperado": "INVALID_TRANSITION",
            "obtido": "INVALID_TRANSITION",
            "ok": true
          },
          {
            "caso": "2:julgador-devolveu:reivindicada",
            "esperado": "SEPARACAO_VIOLADA",
            "obtido": "SEPARACAO_VIOLADA",
            "ok": true
          },
          {
            "caso": "2b:critico:reivindicada",
            "esperado": "SEPARACAO_VIOLADA",
            "obtido": "SEPARACAO_VIOLADA",
            "ok": true
          }
        ]
      },
      "M4": {
        "linhas_adicionadas": 13,
        "linhas_removidas": 6,
        "total": 19,
        "removidas_em_exigirSeparacao": 0,
        "chamada_acquireLease_inalterada": false
      },
      "custo_esperado_min_por_reivindicacao": 0
    }
  },
  "descritivo_prevalencia": {
    "tarefas_lidas": 276,
    "entradas_em_reivindicada": 399,
    "seguidas_de_executando": 389,
    "executando_ate_300s": 282,
    "executando_apos_300s": 107,
    "seguidas_de_outro_estado": 10,
    "sem_proximo_evento": 0,
    "gap_s": {
      "mediana": 28.368,
      "p90": 965.722,
      "p99": 15374.465,
      "max": 253576.64
    },
    "sem_progresso": 10
  }
}

## research/tarefas/T-273/outbox/tabelas/pre-registro-escolha.txt

PRE-REGISTRO T-273 — criterio de escolha entre as opcoes que eliminam OP-935/OP-937
escrito por cientifico-T273-s1 em 2026-10-27, ANTES de qualquer comparacao (nenhuma variante foi construida nem medida quando este arquivo foi hasheado).

DEFEITO (OP-935/OP-937, RC-T-272 achado 2): a claim lease de 5 min (CLAIM_TTL_MS) vence entre `reivindicada` e `executando`; o executor perde a entrada em `executando` (CLAIM_LEASE_REQUIRED).

OPCOES
  BASE  tarefas.js como esta (controle).
  R1a   CLAIM_TTL_MS = 30 min.
  R1b   CLAIM_TTL_MS = EXECUCAO_CLAIM_TTL_MS (4 h).
  R2    nova aresta reivindicada -> reivindicada, mesmo ator e mesmo token com lease viva, que renova a claim por CLAIM_TTL_MS (renovacao ANTES de executando).
  A     aresta contexto_pronto -> executando (a da tarefa): ator = signatario de contexto_pronto e nao julgador; adquire a lease no mesmo ato com EXECUCAO_CLAIM_TTL_MS. devolvida -> reivindicada fica como esta.

CAMINHOS: P1 = contexto_pronto -> (reivindicada ->) executando.  P2 = devolvida -> reivindicada -> executando.
AGENTE: "passivo" = nao executa nenhuma chamada no intervalo (e o regime observado: OP-937, T-262#6, o pre-registro e escrito dentro de um unico passo). "renovador ideal" = renova a cada 4 min; reportado a parte, NAO entra na decisao (limite superior que exige acao que o defeito mostra que nao ocorre).

MEDIDAS (harness comparar_opcoes_t273.js; relogio falseado por Date.now):
  M1 cobertura: pares (caminho, gap) em que o agente passivo chega a `executando`; gaps (min entre a aquisicao da claim e a chamada de executando) = {4, 6, 31, 61, 200}; 10 pares por opcao. Em A, P1 nao tem lease antes de executando.
  M2 teto de exclusao sem progresso: maior tempo que um dono pode manter a tarefa em `reivindicada` excluindo outros atores sem entrar em `executando`, lido de lease criada_em/expira_em da variante; se renovacoes encadeiam sem limite, = infinito.
  M3 bateria de acesso: casos de recusa aplicaveis a porta de entrada em `executando` da opcao: (1) ator diferente do signatario de contexto_pronto; (2) julgador da tarefa (devolveu); (3) lease viva de outro dono; (4) duas chamadas concorrentes sobre a mesma tarefa: exatamente uma passa; (5) sem --ator; (6) saltar montando_contexto; (7) entrar em executando de tarefa em contexto_pendente. Pontuacao = recusas corretas / casos aplicaveis.
  M4 diff: linhas adicionadas + removidas em tarefas.js contra BASE (git diff --no-index --numstat), e linhas REMOVIDAS ou alteradas dentro de exigirSeparacao e da chamada acquireLease.
  M5 suite: operacao.test.js (BASE = 198 pass) na vencedora.
  Descritivo, fora da decisao: prevalencia observada de claims sem progresso (transicoes para reivindicada cujo evento seguinte nao e executando, ou nao existe) e custo esperado = prevalencia x (teto - 5 min).

REGRA DE DECISAO (ordem fixa)
  E0 eliminatorias, qualquer falha descarta a opcao: M3 = 100%; M4 sem linha removida/alterada em exigirSeparacao nem na chamada acquireLease; M2 finito e <= EXECUCAO_CLAIM_TTL_MS (4 h = o teto de exclusao que o sistema ja concede a quem esta em `executando`).
  E1 "elimina o defeito" = M1 10/10. Se ao menos uma sobrevivente elimina: vence a de MENOR M4 (linhas adicionadas+removidas); empate: menor M2.
  E2 se nenhuma elimina: vence a de maior M1; empate: menor M2; empate: menor M4.
  E3 se a vencedora tiver P1 < 5/5, nada se implementa; T-273 morre por criterio.
  E4 vencedora e implementada; M5 deve passar, senao ela e desfeita e a proxima na ordem e tentada.
  Rotulos: a escolha de 4 h como teto, dos gaps e do agente passivo sao escolhas minhas, declaradas aqui; nao foram ajustadas depois de ver dado.
