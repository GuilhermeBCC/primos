---
id: bundle:9c67a9f5-8ab4-4af8-987b-e7e84270af07:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:9c67a9f5-8ab4-4af8-987b-e7e84270af07
---

# Contexto — T-274

## AGENTS.md

# AGENTS.md — como se trabalha neste projeto

Pesquisa em teoria dos números, com validação computacional. **Autor intelectual:
Guilherme Farias Lima.**

Este arquivo é curto de propósito. Ele diz o que vale para **todo mundo** e manda você para
o seu papel. As instruções de como fazer o trabalho vivem no arquivo do papel — cada um
tem o mínimo necessário para cumprir sua função, e nada além.

> **Histórico:** até 2026-08-05 este arquivo tinha 1467 linhas e 47 seções, e todo agente
> lia tudo para usar uma fração. O conteúdo foi redistribuído por papel; o original está
> preservado no histórico do Git.

---

## 1. Descubra seu papel e leia o arquivo dele

Você **sempre** chega com um papel atribuído. Leia o arquivo correspondente — ele é
autossuficiente:

| papel | arquivo | julga / faz |
|---|---|---|
| `agente-cientifico` | `research/governanca/papeis/agente-cientifico.md` | **monta e congela** o contexto (etapa 0), depois **executa** dentro dele |
| `revisor-critico` | `research/governanca/papeis/revisor-critico.md` | julga **mérito**: a evidência sustenta? |
| `revisor-integrador` | `research/governanca/papeis/revisor-integrador.md` | julga **conformidade** e integra |
| `arquiteto` | este arquivo + `research/MANIFESTO.md` | desenha o fluxo; não faz pesquisa |

Mérito e conformidade são eixos independentes — por isso são dois revisores. A sequência é
`cientifico → critico → integrador → canônico`, e ninguém pula etapa por conveniência. O
papel `montador-contexto` existiu até 2026-08-25 e virou a etapa 0 do `agente-cientifico`:
a montagem continua obrigatória e no mesmo lugar, mudou de dono
(`research/governanca/PAPEIS.md` §8). Um mesmo agente nunca ocupa dois papéis **na mesma tarefa**; em tarefas
diferentes, pode.

**Fluxo completo:** `research/governanca/FLUXO.md`. **Contrato dos papéis:**
`research/governanca/PAPEIS.md`.

---

## 2. O que vale para todos os papéis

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

Substitui a aprovação do dono em `DEC-004`. Nada entra na superfície canônica — adição,
promoção ou retratação — sem **as quatro condições, simultaneamente**:

1. **artefato regenerável** — script + comando + saída, prova formal completa, ou fonte
   publicada;
2. **nenhum parecer crítico bloqueante aberto** contra a entidade;
3. **um parecer de mérito** emitido pelo `revisor-critico`, ator distinto do executor,
   instruído a refutar e tendo falhado;
4. **conformidade verificada** pelo `revisor-integrador`, ator distinto do crítico **e** do
   executor — três atores por entrega, e o fluxo confere na transição e na seleção.

Nenhum ator dispensa qualquer uma delas, e isso **inclui o dono**: ele veta, e não promove
por assinatura. A barra não tem os estados que uma pessoa tem — confiança, cansaço, pressa.

**A condição 3 é um refutador, não dois — e isso é declarado, não omitido.** Até 2026-08-12
o texto dizia *"quorum adversarial de dois atores distintos, cada um instruído a refutar"*. O
sistema nunca fez isso: o segundo ator é o `revisor-integrador`, cujo eixo é **rito**, e o
papel dele proíbe julgar mérito. `DEC-005` alinhou a norma ao que o fluxo executa, em vez de
manter escrita uma redundância que não existia.

O que a barra **não** protege, então: erro de mérito que um único crítico não enxerga
atravessa. O que ela protege continua de pé — ninguém julga o que produziu, ninguém assina
duas vezes, e nenhuma promoção acontece sem artefato regenerável e sem parecer.

**Mudar esta regra continua sendo exclusivo do dono.** Um sistema que reescreve o próprio
gate de promoção contorna a barra por dentro. `README.md` não se modifica sem autorização.

**Estado desta regra em 2026-09-08:** `DEC-009` §4 derrubou o item 1 da lista fechada de `research/governanca/protocolos/escalada-ao-dono.md` §1, que era a única guarda deste parágrafo, e o substituto está aberto e **sem decisão** em `OP-681`; até ele existir, enfraquecer qualquer das quatro condições acima é a falha que `DEC-009` §10 manda reverter como primeira providência — acrescentar condição segue o rito normal.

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
`"atualiza documento"` não é motivo. Protocolo em
`research/governanca/protocolos/historico-de-arquivo.md`.

### 2.9 Oportunidade se registra, não se decide

Achou algo que vale e ninguém pediu — efeito lateral, pergunta melhor revelada por um
resultado negativo, defeito de ferramenta, vão de literatura? Registre pelo protocolo
`research/governanca/protocolos/oportunidades.md`, tipado em `pesquisa | defeito |
registro`. **Quem detecta não decide se vale.** Registrar é barato e a perda é assimétrica.

### 2.10 Afirmação sobre o repositório nomeia o comando que a produziu

A §2.4 cobre **número**. Esta cobre **afirmação de fato**: o que um arquivo contém, o que
uma ferramenta faz, se algo existe, se um argumento foi resolvido, se um defeito reproduz.

**A regra.** Ao afirmar algo sobre o estado do repositório, nomeie o comando que produziu a
afirmação — `grep`, o script que rodou, o teste que passou. Se a afirmação veio de **ler** e
não de **rodar**, ela é leitura e se escreve como leitura: *"lendo X, parece que…"*.

**Por que existe.** Em 2026-08-15 três afirmações minhas entraram em documento de decisão
vindas de leitura, e a medição posterior desmentiu as três:

| afirmado | medido depois |
|---|---|
| *"`R-13` sozinho já decide a questão da coluna `Data`"* | vive em **outra tabela**, com outro cabeçalho — é analogia, não prova no lugar |
| *"`RC-T-040` tem `ator: undefined` gravado"* | **zero** arquivos têm essa string; era chave **ausente**, outra família de defeito |
| *"a acusação de `OP-033` cai"* | caiu **metade**; a outra não dependia de datas e sobreviveu inteira |

As três eram plausíveis, e é isso que as torna caras: afirmação errada com a assinatura de
quem tem autoridade circula sem ser reconferida. Nenhuma foi pega por revisão de estilo —
duas foram pegas por revisor adversarial, e uma por mim, tarde.

**Como se confere.** É verificação de artefato, não de intenção: leia o parecer, a decisão
ou o resultado e pergunte, por afirmação, *"onde está o comando?"*. Afirmação sem comando é
**não-verificada** e não sustenta conclusão — mesma consequência que a §2.4 dá a número sem
fonte.

**O que a regra não pede.** Não pede comando para juízo (*"este desenho é mais barato"*),
para citação de documento que você reproduz literalmente, nem para o que você declara como
hipótese. Pede para o que você apresenta como **fato do repositório**.

**Rodar é mais barato que corrigir.** Em todos os três casos o comando que teria desfeito o
erro levava menos de um minuto, e os três custaram uma correção pública dentro do mesmo
turno — mais cara em confiança do que qualquer minuto economizado.

**Afirmação de AUSÊNCIA pede mais que o comando.** Dizer "isto não aparece nas fontes" é o
caso em que nomear o comando não basta, porque um comando pode falhar em silêncio e devolver
zero. Medido em 2026-09-04 (`OP-598`, `OP-599`) e reproduzido em 2026-10-06 (`T-153`): neste
ambiente o `grep` aborta quando `-i` e `-F` são pedidos juntos — em qualquer grafia, `-iF`,
`-Fi`, `-icF` — e o abort tem mais de uma cara: `134` pelo shell; `1536`, com stderr vazio, por
`spawnSync` do Node; e, sob pipe, status `0` com ZERO LINHAS, porque o status do pipeline é o do
último comando. `T-120` publicou 22 termos como "zero ocorrências" com um comando que nunca
contou nada, e o comando estava nomeado, textualmente, como esta regra manda.

Então, para afirmar ausência, publique três coisas além do comando:

1. **o motor** que respondeu — não "grep", mas qual, com versão: um binário pode não existir,
   ou ser outro, onde o próximo leitor rodar;
2. **o denominador** — quantos arquivos foram varridos, sob quais raízes, e quantos foram
   ignorados por não decodificarem. Zero sobre corpus parcialmente ilegível não é ausência;
3. **um controle positivo** — um termo que comprovadamente está no corpus e que a mesma
   varredura, pelo mesmo caminho, reencontrou. Ele prova que o instrumento estava lendo, não
   que o termo está ausente; sem ele, o zero não distingue "não está lá" de "o instrumento não
   estava lendo".

`-i` com `-F` é proibido neste ambiente. Use `-i -E` com o padrão escapado como
`busca-literal.js auditar` o devolve, ou `research/ferramentas/busca-literal.js`, que recusa a
combinação, classifica o abort e não devolve zero sem controle positivo.

### 2.11 Afirmação sobre fonte externa nomeia a profundidade da leitura

A §2.10 cobre fato do **repositório**. Esta cobre fato de **fonte externa**: o que um artigo
prova, o que ele cita, o que ele deixa de cobrir.

**A regra.** Toda referência a fonte externa declara, junto da afirmação, o que foi lido:
`[LIDO — abstract]`, `[LIDO — §3, Teorema 4.1]`, `[LIDO — texto completo]`. O marcador
acompanha a afirmação, não a bibliografia: quem lê a conclusão tem de ver a profundidade
sem abrir outro arquivo.

**Afirmação de ausência exige o corpo do artigo.** *"O artigo não cita X"*, *"não trata Y"*,
*"não cobre o caso Z"* são afirmações sobre o texto inteiro. Abstract não sustenta nenhuma
delas — resumo omite por projeto, e a omissão é justamente o que a afirmação mede. Sem o
corpo lido, a única forma válida é *"o abstract não menciona X; o corpo não foi lido"*, que
é afirmação sobre o abstract e vale o que ela é.

**Por que existe.** Um experimento mediu a **ausência de uma citação que estava no artigo**:
a rodada anterior leu o abstract, e a conclusão foi escrita como se fosse sobre o texto. A
`OP-121` já tinha visto esta anatomia — o harness externo mediu uma **paráfrase** de `C-093`
e publicou atribuições que não sobreviveram ao texto original — e deixou o caso de fora de
propósito, porque ali o texto canônico é lido direto do repositório. Em fonte externa o
texto **não** está no repositório, e a limitação transfere inteira. Esta seção fecha o vão
que a `OP-121` declarou aberto.

**PDF não extraível não vira licença.** Fonte que você não conseguiu abrir é **vão de
literatura**: registre pelo §2.9 e deixe pendente a conclusão que dependia dela. O modelo
correto está na `MER-P-003`, que carregou por três documentos a ressalva *"Diamond & Pintz
lido por abstract, PDF não extraível"* em vez de trocar o corpo pelo resumo.

**Ler fundo é mais barato que retratar.** A afirmação de ausência é a mais cara que este
projeto produz: ela **fecha** uma rota, e rota fechada por engano não volta sozinha —
ninguém reconfere o que já foi declarado morto.

---

## 3. Comandos

```bash
npm run research:preflight
```

Portão da camada: valida cabeçalhos, schemas, histórico companheiro, links e propriedade.
Falhou, não integre nada — corrija ou registre o impedimento.

| comando | para quê |
|---|---|
| `npm run research:validate` | valida a camada inteira |
| `npm run research:task` | ciclo de vida de tarefa |
| `npm run research:context` | monta e congela bundle |
| `npm run research:historico` | cria e acrescenta entrada de histórico |
| `npm run research:oportunidade` | registra oportunidade e regenera a fila |
| `npm run research:zeladoria` | fila de ferramenta do fluxo, norma, processo e texto |
| `npm run research:project` | regenera projeções |
| `npm run research:migrate` | prepara entidade legada para migração |
| `npm run legado:*` | **mortos** — viviam dentro de `legacy/`, saíram com ela; explicam-se e saem com `2` |

Os `legado:*` passam por `lib/legado-cmd.js` e hoje **todos saem com `2`**, explicando a
própria ausência em vez de estourar um stack trace de módulo não encontrado. Isso é esperado:
o que eles operavam saiu do repositório com a pasta, em 2026-08-26. Continuam listados de
propósito — apagá-los faria `npm run legado:registry` virar "script não encontrado", que não
diz nada a quem tentar.

---

## 4. Onde está a norma

| pergunta | arquivo |
|---|---|
| princípios da arquitetura | `research/MANIFESTO.md` |
| fluxo ponta a ponta | `research/governanca/FLUXO.md` |
| quem escreve o quê | `research/governanca/FONTES-E-ESCRITA.md` |
| vocabulários canônicos | `research/taxonomia/` |
| contratos de documento | `research/schemas/` |
| protocolos | `research/governanca/protocolos/` |
| convivência com o legado | `research/governanca/PROTOCOLO-DE-CONVIVENCIA.md` |
| quem é autoritativo por entidade | `research/migracao/propriedade.md` |

**`legacy/` foi excluída em 2026-08-26** (`OP-414`), depois de dupla revisão adversarial. O
conteúdo legado que o manifesto declara continua autoritativo enquanto a entidade estiver em
fase `legado`, `preparada` ou `validada` — as 630 estão nessas três fases, nenhuma chegou a
`migrada` —, e é em `fontes-legadas/` que ele vive agora. Consulte o manifesto antes de ler ou
escrever.

O que saiu junto, e não volta por `git checkout`: 349 arquivos, 955 MB, **nenhum deles de
conhecimento** — binários compilados, instâncias SAT regeneráveis, pools de busca, artefatos
de LaTeX e o clone `CUDACyclone`. Este último está preservado como bundle git verificado em
`../primos-backups/`, junto com um bundle `--all` do repositório inteiro. Os outros 3.694
arquivos rastreados voltam por git, e foi medido que o blob de `HEAD` bate byte a byte com o
disco nos 3.694.

**Onde esse conteúdo está.** As 547 origens que o manifesto declara vivem em
`fontes-legadas/`, na raiz, em cópia **byte a byte** — mesmo `sha256`, conferido pelo mesmo
portão. As 630 linhas da coluna `Origem legada` apontam para lá; **nenhuma** aponta para
`legacy/`.

O limite continua valendo e agora não tem mais rede de segurança: `fontes-legadas/` guarda só
as origens **declaradas**, não o acervo inteiro. Varredura recursiva que precisava da árvore
completa não tem mais onde correr — `auditar-escala.js` recusa e sai com `2` em vez de
reportar um resultado parcial como se fosse completo, e `brain.js` avisa que as rotas
`/api/brain/*` respondem com lista incompleta. Documento ausente de `fontes-legadas/` não
significa documento inexistente: significa **não declarado**.

A raiz chamava-se `obsidian/` até o commit 425706c (2026-08-18), que a renomeou sem mover
conteúdo. Documento datado e bundle congelado continuam citando o nome antigo, e isso é
correto por §2.4 — registro histórico não se reescreve.

**Em código, nunca escreva a raiz à mão** (`OP-317`): resolva por `lib/legado.js`, que tenta
`legacy/`, depois `obsidian/`, e por último `fontes-legadas/`. Com as duas primeiras
excluídas, hoje resolve sempre para a terceira — a ordem fica registrada porque bundle
congelado e documento datado ainda citam os nomes antigos.

Para **gravar** caminho que fica no disco — `origem_legada` no manifesto, dossiê, ledger — use
`relativoLegado`, que devolve a raiz **durável**: `fontes-legadas/` quando aquele arquivo tem
cópia declarada. Para **ler** agora, use `caminhoLegado`. A distinção existe porque
`relativoLegado` devolvia `legacy/...` enquanto a pasta existia, e uma linha gravada na véspera
da exclusão reprovaria no portão no dia seguinte.

**Para caminho novo em documento**, use `fontes-legadas/` quando a fonte for uma origem
declarada no manifesto. Não há mais "qualquer outra coisa do acervo". **Wikilink para a
nova raiz resolve** — por exemplo [[fontes-legadas/brain/REGISTRY.md]]. A ressalva medida em
2026-08-26, de que `validar.js` e `montar-contexto.js` conheciam só `research/`, `obsidian/`
e `legacy/`, foi consertada no mesmo dia: as duas ferramentas passaram a reconhecer a quarta
raiz.

O que **não** mudou, e é o limite que continua valendo: `fontes-legadas/` guarda só as 547
origens declaradas no manifesto, não a árvore inteira. Manifesto de bundle que peça caminho
legado **não declarado** não o encontra lá, e a irresolução está certa — a cópia não é
substituta do acervo, é o objeto que a regra de `propriedade.js` precisa conferir depois que
o acervo sair.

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
Contrato completo em [[research/governanca/PAPEIS.md]].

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

## research/governanca/protocolos/ciclo-tarefa.md

---
id: research.protocolo.ciclo-tarefa.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-31
---

# Protocolo do ciclo de tarefa

Fluxo autorizado:

`criada → contexto_pendente → montando_contexto → contexto_pronto → reivindicada →
executando → resultado_entregue → em_revisao → em_conformidade → concluida|falhou|cancelada`.

Há uma autoaresta operacional guardada: `montando_contexto → montando_contexto` registra a
nova posse quando a anterior expirou após 4 horas. Ela preserva o estado e o bundle parcial,
mas cria evento append-only com o retomador; dentro da janela é recusada. Assim quem assina
`contexto_pronto` continua sendo quem montou, inclusive depois de abandono e retomada.

`em_revisao` também vai direto a `falhou`: mérito reprovado encerra na hora, e não há por que
conferir o rito de uma entrega cuja conclusão não se sustenta.

**Desvio de defeito formal** (`return_for_formal_fix` do `revisor-integrador`): o núcleo da
entrega está intacto e falta conserto de forma. A rota é

`em_conformidade → devolvida → reivindicada → executando → resultado_entregue → em_revisao …`

e o ponto dela é que `devolvida` é servida ao **executor**: consertar defeito formal é
trabalho de quem entrega, não de quem julga. A reentrega compara o digest da `outbox/`
gravado no evento da devolução e recusa se nenhum byte mudou — a devolução se desfaz por
conserto, nunca por transição.

**Três atores distintos, e cada exclusão tem razão própria.** Quem executou não julga o
mérito nem atesta o rito do que produziu; quem deu o parecer de mérito não atesta a
conformidade — dois pareceres do mesmo ator são um parecer escrito duas vezes; e quem julgou
não volta a executar, o que inclui **montar** o bundle do conserto. As duas primeiras mantêm
mérito e rito em atores diferentes, como pedem as condições 3 e 4 de `AGENTS.md` §2.5. O
fluxo confere nas duas pontas: na transição e na seleção do despertar.

**A exclusão montador × executor não existe mais**, e não foi esquecimento: em 2026-08-25 a
montagem virou a etapa 0 do papel que executa, e exigir atores distintos deixaria toda tarefa
sem ninguém que pudesse movê-la — a falha que `bloqueada` existe para não repetir. O que ela
protegia ("escolher a prova antes de fazer o teste") passou a ser garantido por prova escrita
em vez de por separação: o bundle congela por digest antes de a medição começar,
`prova-contexto.md` registra o que ficou de fora, e o crítico julga a seleção de fontes junto
com o resultado. A troca está declarada em `PAPEIS.md` §8.

Ela **não** produz um segundo ataque ao mérito: o integrador confere rito, e o papel dele
proíbe julgar mérito. A condição 3 é um refutador só, por decisão registrada em `DEC-005`.

Cada transição cria um `eventos/NNNNNN-*.md` append-only, ligado ao hash anterior.
`tarefa.md` é projeção da cadeia; uma retomada revalida os hashes e regenera essa
projeção. A reivindicação cria `lease/lease.md`; execução e entrega exigem seu token.
A entrega libera a lease. Repetir o mesmo `evento_id` devolve o evento já registrado,
sem duplicar a transição.

## Procedimento operacional

Verificado ponta a ponta em 2026-08-11, na primeira execução real do fluxo — 9 eventos,
cadeia de hash íntegra, `verify` conforme. As três regras abaixo **não estavam escritas** e
só apareceram ao rodar; cada uma custou uma falha.

### 1. Monte o bundle DEPOIS de `montando_contexto`, nunca antes

O bundle congela uma cópia de `tarefa.md`. Como `tarefa.md` é projeção da cadeia de eventos,
**toda transição o reescreve**. A prova separa por isso dois pins:

- `tarefa_sha256` autentica os bytes da fotografia `bundle/tarefa.md`;
- `tarefa_contrato_sha256` autentica o contrato, excluindo somente `estado_operacional` e
  `atualizado_em`, que são projeção da cadeia e não instrução de trabalho.

Na leitura de bundle antigo, que ainda não declara o segundo campo, a porta autentica primeiro
o `tarefa_sha256` contra a fotografia e então deriva dela o mesmo digest de contrato. Assim uma
segunda volta não exige forjar ou regravar o bundle, mas mudança de identidade, papel, objetivo,
instruções ou critério de morte continua fechando a porta (`OP-157`, `OP-273`, `OP-420`).

Montar logo após `create` continua sendo ordem errada: o manifesto de montagem fixa a
fotografia bruta do estado em que o plano foi produzido, e `build` recusa se essa fotografia
mudar antes da publicação.

Antes da separação dos pins, a transição seguinte também produzia:

```
[BUNDLE_NOT_READY] Hash da tarefa diverge para T-NNN.
```

Ordem correta:

```
create → contexto_pendente → montando_contexto → [montar bundle] → contexto_pronto
```

### 2. `assemble` já faz o `plan`; não encadeie os dois

`assemble` executa `planContext` internamente e grava `manifesto-montagem.md`. Se `plan` já
tiver rodado, o arquivo existe e a montagem falha com `EEXIST` cru, sem explicar a causa.

Use **`plan` para inspecionar** (ele não monta) **ou `assemble` para montar** — nunca `plan`
seguido de `assemble` no mesmo diretório sem apagar o manifesto antes.

### 3. O token da lease é emitido pelo sistema, não escolhido pelo chamador

`transition --status reivindicada` cria a lease e **gera** o token. O valor passado em
`--claim-token` nessa transição não vira o token da lease.

As transições seguintes (`executando`, `resultado_entregue`) exigem o token **real**, que se
lê de `lease/lease.md`:

```bash
TOKEN=$(grep "^token:" <tarefa>/lease/lease.md | cut -d' ' -f2)
```

Usar o token errado devolve `[CLAIM_LEASE_REQUIRED]`, que é a mensagem correta para um token
inválido — mas indistinguível de "não há lease". Ao ver esse erro, confira **primeiro** se o
token veio da lease.

## O que a primeira execução confirmou

- o bundle sai completo: `tarefa.md`, `papel.md`, `instrucoes.md`, `contexto.md`,
  `prova-contexto.md`, `manifesto.md`, `arquivos/` e a allowlist da `outbox`;
- o núcleo do brain, o papel, as normas e os schemas entram **automaticamente** — a
  montagem pedida com uma entidade trouxe 29 arquivos;
- a cadeia de eventos encadeia hash a hash e `verify` a confere;
- `resultado_entregue` recusa a transição se a `outbox` não contiver o que a allowlist
  declara.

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
> executa a montagem; o que ela exige está inteiro abaixo. O arquivo antigo fica em
> [[research/governanca/papeis/aposentados/montador-contexto.md]] como registro. A decisão e
> o que a substitui estão em [[research/governanca/PAPEIS.md]] §8.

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
seguida com `--claim-token` (`research/governanca/FLUXO.md` §2-bis).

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
**esta pergunta é o que ficou no lugar** (`PAPEIS.md` §8). Se ninguém a fizer, a troca não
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
não monta o contexto do conserto. Razão e troca declaradas em `PAPEIS.md` §8.

O histórico, para quem for ler os registros datados: de 2026-08-20 a 2026-08-25 valeu o
oposto — montador × crítico e montador × integrador **não** eram exigidas, por decisão
escrita (`OP-072`, `OP-125`), para não deixar tarefa sem ninguém que pudesse movê-la num
quadro pequeno de atores. O que nunca mudou é julgar o mérito do que você mesmo entregou.

Custou duas rodadas medidas antes de ser escrito, e nas duas o agente leu esta lista, concluiu
que não tinha autoridade e devolveu a rodada sem trabalho: `T-042` (origem de `OP-125`) e
`T-045` em 2026-08-20, esta com a tarefa já executada e esperando só o parecer.

## 11. Segundo alvo: o fluxo

Sob [[research/governanca/protocolos/melhoria-continua.md]] você critica o **processo** com
as mesmas regras — medida antes de diagnóstico, e nenhuma autoridade para mudar o que
critica. A retrospectiva emite no mesmo ato o `## Pulso da pesquisa`
([[research/governanca/protocolos/pulso-da-pesquisa.md]]): o fluxo é meio, e o pulso
confere o fim.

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
  (`FLUXO.md`, seção do degrau 7): retirar a própria crítica não é aprovar o próprio trabalho — é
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
atualizado_em: 2026-10-04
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

10. **Oportunidade de origem** — se a tarefa nasceu de uma **e chegou a `concluida`**, mova-a
    com `oportunidades.js sem-desfecho --id OP-NNN --tarefa T-NNN --papel <voce> --motivo ...`,
    ou registre por que não — e o lugar de registrar se escreve **antes** da transição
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
primeiro, mover depois**: ele recusa enquanto a tarefa não estiver `concluida`. Trata uma
aresta só, `em_tarefa → sem_desfecho`, e recusa qualquer outro estado de origem.

**"Ou registre por que não" é parte do dever, e não escape.** O lugar de escrever é o
`--reason` da transição `em_conformidade → concluida`, e a frase entra nele **antes** de você
emitir a transição. Não há segundo lugar: emitido, o evento é imutável
(`estado_documental: final`) e `eventos/` e `tarefa.md` são as duas isenções de `.log.md` da
lista fechada de `research/governanca/protocolos/historico-de-arquivo.md` §1 — a tarefa não tem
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

**Oportunidade `aceita` que não é origem de tarefa — o encerramento também é seu, e só seu.**
Há oportunidade aceita que algo já resolveu sem que ela fosse origem `em_tarefa` de tarefa
nenhuma: o reescopo de outra tarefa respondeu a pergunta, um conserto de zeladoria entrou no
vivo, o fato que ela pedia chegou por outro caminho. Encerrar essa oportunidade (`aceita →
encerrada`) é ato do `revisor-integrador`, e de nenhum outro papel: é conferir um artefato
contra um critério, que é o eixo deste papel. O `planejador` decide `aceita` e `recusada` e não
lê resultado; o `curador` não conclui. Você faz o ato em qualquer rodada sua, depois de
transicionar a tarefa da ordem:

```
node research/ferramentas/oportunidades.js encerrar --id OP-NNN --artefato <caminho|evento|commit> \
  --papel revisor-integrador --motivo "<seu ator>: <comando> -> <saida>; artefato produzido por <ator>"
```

Fora da origem, o ato exige **três provas**, e faltando qualquer uma a oportunidade fica `aceita`:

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
  comando que você rodou e cuja saída está no `--motivo`: a oportunidade fica `aceita`;
- trocar o rótulo de oportunidade que nada resolveu. `encerrada` afirma que algo a resolveu;
  oportunidade aceita cujo critério de morte disparou não tem aresta para `recusada`, e o
  rótulo dela é decisão de norma ainda aberta, não ato seu.

Dois limites, e nenhum dos dois se contorna aqui:

- **tarefa `falhou` ou `cancelada` — o comando recusa, e a recusa está certa.** `DEC-006` §6b
  respondeu a faixa `concluida` e deixou as outras duas em aberto, porque afirmam coisas
  diferentes: falha por critério de morte é resposta, falha com oportunidade nova é achado que
  voltou para a fila, e cancelada não respondeu nada. Estender por analogia seria norma nova, e
  norma nova não se faz aqui dentro. Não porque norma seja do dono — `DEC-009` §4 derrubou o
  item 1 da lista fechada de `escalada-ao-dono.md` §1 e a norma passou a ser editável pelo
  fluxo —, mas porque editar norma exige o **rito inteiro** (tarefa com critério de morte,
  parecer de mérito do `revisor-critico`, conformidade e registro) e o **quórum do nível da
  norma**, que `DEC-010` decidiu e `T-176` desenhou: nível 2 para o protocolo de oportunidades
  e o resto de `research/governanca/`, nível 3 para `AGENTS.md`, `escalada-ao-dono.md` §1 e
  `DEC-009`. Você, sozinho dentro de um parecer, é ator único: não é esse rito, e menos ainda
  esse quórum. Registre e siga — e, se o caso merecer a extensão, ela sai por oportunidade,
  não por analogia aqui. (`T-176` estava `resultado_entregue` e não `concluida` às `12:21:58Z`
  de 2026-09-09 UTC; até concluir, o limite vale pelo motivo mais forte: ator único.);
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
  `em_revisao` (`DESPERTAR.md` §1);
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

## research/governanca/FLUXO.md

---
id: research.governanca.fluxo.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-10-27
---

# Fluxo Documental de Ponta a Ponta

**Autor intelectual:** Guilherme Farias Lima

## 0. Origem do trabalho

O passo 1 recebe um objetivo. Esta seção diz de onde ele vem — a ponta que `DEC-004` criou ao
tirar o dono do gate, e que até 2026-08-12 não estava escrita aqui.

Não há papel de *scheduler*. O agente acorda sem papel e pede uma ordem:

```
npm run research:despertar -- --ator <ele> --reservar
```

`research/ferramentas/despertar.js` percorre as condições **nesta ordem** e despacha a
primeira atendida. A ordem não é arbitrária: fechar o que já foi pago vem antes de abrir
frente nova, porque entrega parada é estoque em processo.

As linhas 1 a 6 e 9 a 12 são o array `PRIORIDADE` de `despertar.js`, na ordem exata; a 7 e a 8 são
avaliadas dentro do mesmo laço, imediatamente antes de `contexto_pronto`, nesta ordem. A 0 e a escalada por
esgotamento não estão no array: a primeira retorna antes do laço, a segunda de dentro dele.

> **Conferido por script em 2026-09-01 (`Z-042`), e não por leitura.** A revisão adversarial da
> faixa 7 mediu que esta tabela publicava `10 criada` e `11 contexto_pendente` com o array
> dizendo o inverso — herdado, mas reafirmado como conferido pelo commit que renumerou as linhas.
> Quem mexer aqui compara com `node -p` sobre `PRIORIDADE`. Ela
estava incompleta até 2026-08-26: faltavam `devolvida` — que é a **primeira** —,
`executando` e `reivindicada`, e a norma punha `contexto_pronto` em #4 quando no código ele
é #7. Norma que erra a ordem de atendimento não descreve a fila, descreve outra.

| # | condição | papel |
|--:|---|---|
| 0 | há item `aberta` na fila de zeladoria | `zelador` — **acima de todas**, e a exceção é deliberada; ver §4 de [[research/governanca/DESPERTAR.md]] |
| 1 | `devolvida` | o papel escrito na tarefa: consertar defeito formal é do executor |
| 2 | `resultado_entregue` | `revisor-critico` |
| 3 | `em_conformidade` | `revisor-integrador` |
| 4 | `em_revisao` | `revisor-critico` |
| 5 | `executando` | o papel escrito na tarefa — execução abandonada, lease expirada; readquira e retome |
| 6 | `reivindicada` | o papel escrito na tarefa — lease expirada sem transição registrada (pode ser abandono ou execução em curso ainda não escrita na outbox, `OP-376`); confira antes de readquirir |
| 7 | parecer de mérito `bloqueante` `aberta` **travando tarefa viva em `bloqueada`** | `revisor-critico` — fechar por `resolver` ou `retirar`; ver abaixo |
| 8 | tarefa `bloqueada` cuja **causa já caiu** | `diretor` — reabrir, cancelar ou decompor; ver abaixo por que ela fica aqui |
| 9 | `contexto_pronto` | o papel escrito na tarefa (`agente-cientifico`) |
| 10 | `montando_contexto` | o mesmo papel, e **só o dono vigente**: quem entrou na faixa ou quem registrou a reentrada após 4 h de posse expirada |
| 11 | `contexto_pendente` | o mesmo papel escrito na tarefa: montar é a etapa 0 dele |
| 12 | `criada` | idem |
| 13 | tarefa `bloqueada` cuja causa **ainda não caiu** | `diretor` |
| 14 | falha que o lab ainda não absorveu | `diretor` — registrar técnica descartada |
| 15 | lab aberto sem tarefa viva | `diretor` — formular objeto e traçar plano |
| 16 | oportunidade com `destino: lab` | `curador` |
| 17 | vaga na fila e oportunidade elegível | `planejador` |
| — | as guardas de separação provam que não sobrou ator elegível | `diretor` — gerar o subator vinculado. **Não é um degrau**: dispara de dentro do laço, na faixa em que a tarefa está, e por isso pode vir antes de qualquer linha de 5 a 11. Ordens servidas sem transição são telemetria, não prova de bloqueio |
| — | nada atende | pare: fila vazia é estado legítimo |

**Piloto de frente científica (`DEC-008`, decidido pelo dono em 2026-09-08).** Enquanto existir
`research/governanca/piloto-frente-admitida.md` e a tarefa de plataforma que implementa
`DEC-008` estiver integrada, a etapa elegível da frente nele declarada, tarefa e lab, é servida **antes da
linha 0 e de todas as demais**, ao ator que acordou, com as mesmas guardas de separação e lease;
se não houver etapa elegível para ele, a recusa é registrada no `tentativas.jsonl` da tarefa e a
escada acima vale sem alteração. A tabela descreve o que `despertar.js` percorre hoje, e hoje ele
não percorre a frente; por isso ela ainda não ganha linha. Quando a tarefa de plataforma for
integrada, o dono acrescenta a linha antes da 0, fora do array como a 0 e as linhas "—", e a
conferência por script continua valendo para as linhas do array. Até lá, a escada acima vale
sem exceção. Cotas, fim e o que a decisão não faz estão em
[[research/governanca/DEC-008-piloto-de-frente-cientifica.md]].

### Por que parecer que trava tem degrau próprio, e por que ele fica em 7

Decidido pelo dono em 2026-09-02, executando `OP-566`. Medido no dia: **18 tarefas em
`bloqueada`, 14 delas presas por parecer de mérito `bloqueante` ainda `aberta`** — e **nenhum**
degrau da escada servia um parecer aberto. Os dois degraus de crítico que existiam
(`resultado_entregue` e `em_revisao`) são sobre **entrega esperando julgamento**; nenhum era sobre
**julgamento esperando fechamento**. O ato existia em `revisao-critica.js` (`resolver`, `retirar`)
e não existia para quem o executaria: o arquivo do papel não o mencionava.

**O recorte é o ponto: só parecer que trava tarefa viva.** São 14, não os 103 abertos. Dos outros
89, **58 apontam para tarefa já terminal** e **24 são varredura do legado de um único dia** — não
travam nada, e servi-los faria deste degrau um mutirão que come a escada por semanas. Passivo sem
bloqueio continua no relatório da retrospectiva, que é onde ele mora.

**A posição.** Depois dos quatro degraus de julgamento e das duas retomadas de lease, porque
julgamento **novo** tem precedência sobre fechamento de julgamento **velho**. E imediatamente
antes da faixa de bloqueio caído, porque os dois formam uma cadeia: fechar o parecer faz a causa
cair, e a faixa seguinte reabre a tarefa. **O crítico não reabre nada** — a ordem diz isso.

**A separação, e a autorização explícita.** Quem **executou** a entrega julgada não fecha o parecer
contra o próprio trabalho: é barrado, com a recusa nomeada. **O autor do parecer PODE fechá-lo, e
esta norma autoriza isso explicitamente** — retirar a própria crítica não é aprovar o próprio
trabalho, é o contrário: remove a própria alavanca. `resolver` e `retirar` gravam ator e motivo no
disco, e a auditoria lê os dois.

**O freio.** Servido a `ATORES_ANTES_DE_ESCALAR` atores distintos sem que o parecer feche, ele sai
do degrau e a escada segue — mesmo mecanismo da faixa de bloqueio caído. Sem ele, 14 itens sem
dono efetivo entupiriam a fila exatamente como o degrau 13 entupia.

**O que medir para saber se foi decorativo:** o número de pareceres `aberta` tem de cair em 7 dias.
É o ramo (e) do critério de morte de `OP-566`.

### Por que bloqueio caído tem faixa própria, e por que ela fica em 8

Decidido pelo dono em 2026-09-01 (`Z-041`). **Causa caída** exige as três, e nenhuma sozinha
basta:

1. a oportunidade do último bloqueio está `encerrada` ou `recusada`;
2. nenhuma causa anterior daquela tarefa continua viva — a mesma definição que `tarefas.js` usa
   no portão `BLOQUEIO_AINDA_ABERTO`, para a ordem não prometer o que a transição nega;
3. **nenhum parecer de mérito `bloqueante` segue `aberta`** contra a tarefa.

A terceira é uma parede independente da oportunidade, e foi medida: das **5** bloqueadas que
passavam nas duas primeiras condições em 2026-09-01, **as 5** tinham parecer bloqueante aberto
(`T-100`, `T-126`, `T-128`, `T-135`, `T-138`) — e das 16 bloqueadas, 14 têm. Nelas o ato que falta não é do diretor — é um `revisor-critico` fechar o
parecer com `revisao-critica.js resolver` ou `retirar`. Servi-las como "reabrir custa uma
transição" mandaria a tarefa refazer montagem e execução para reencontrar o mesmo parecer.

**Atenção ao motivo, porque o óbvio está errado:** a porta seguinte **não** recusa. `NEXT` permite
`bloqueada → contexto_pendente` e o portão `BLOQUEIO_AINDA_ABERTO` olha só oportunidades. Quem
recusa é `PARECER_BLOQUEANTE_ABERTO`, **quatro degraus depois**, em `em_conformidade`. A condição
existe contra desperdício de ciclo, não contra recusa imediata. Que essas 14 não tenham dono na
escada é achado à parte, medido em `OP-566`.

Estas duas eram uma condição só, o antigo degrau 12, e a medição de 2026-09-01 mostrou o que
isso custava: **23 tarefas** nas faixas de estado (10 `contexto_pendente`, 9 `criada`, 2
`contexto_pronto`, 2 `em_conformidade`) e, atrás delas, **16 em `bloqueada`** com mediana de
espera de **141 h**. O degrau não foi alcançado nenhuma vez desde 2026-08-31, e das **75**
saídas de `bloqueada` em toda a história **66** vieram de sessões que escolhem a tarefa direto,
fora desta escada. Uma condição que só é atendida por fora não descreve a fila.

A posição não é arbitrária, e é o núcleo da regra:

- **abaixo de 9 ela não existe.** O estoque de montagem (9 a 12) tem dezenas de tarefas; qualquer
  posição depois dele reproduz exatamente o defeito que a faixa corrige;
- **acima de 5 ela custa caro.** Os degraus 1 a 4 fecham trabalho a um passo do fim, com mediana
  de 1,5 h, e 5 e 6 retomam execução abandonada. Reabrir não é urgente por item — está parado há
  dias —, é só barato;
- **entre os dois, é onde a tarefa reaberta cai.** Ela volta para `contexto_pendente`, isto é,
  para a faixa 11; reabrir antes de montar mantém a fila de montagem completa quando alguém a
  atende.

**A faixa cede depois de duas tentativas.** A ordem de bloqueio não muda estado nem toma lease, e
por isso nada nela expira: servida à frente do estoque de montagem, uma pasta que ninguém
transiciona seria servida a **todos** os atores, em **todas** as rodadas — medido em 8 rodadas
seguidas, todas na mesma pasta, com 23 tarefas famintas atrás. Então a faixa usa a telemetria que
`registrarTentativa` já grava: depois de `ATORES_ANTES_DE_ESCALAR` atores distintos receberem a
pasta sem que ela ande, ela sai desta faixa (com a recusa nomeada) e continua servível no degrau
13, onde o ato é decidir. A fome fica limitada a duas rodadas por pasta.

O ato aqui é **uma transição**: `tarefas.js` já não barra a saída quando a causa caiu. Por isso é
faixa separada do 13, onde a causa continua viva e o ato é decidir — decompor, reescopar, ou
sair por cima com `--superar-bloqueio`.

Os dois filtros valem nas duas faixas, e vivem num lugar só (`bloqueadasElegiveis`): quem
produziu o bloqueio não decide o próprio reescopo, e tarefa congelada por `OP-378` não é servida.

Antes de despachar, o seletor descarta candidatas e registra o motivo em `recusadas`: lease
viva de outro ator, `SEPARACAO_VIOLADA` e `QUORUM_INSUFICIENTE`.

**Uma rodada, uma ordem.** Encadear parece eficiente e destrói a separação de atores, porque
o mesmo agente acaba sendo os três. O contrato completo está em
[[research/governanca/DESPERTAR.md]].

O dono não aparece nesta escada de propósito: por `DEC-004` ele é fonte e veto, não gate. O
que ele cria entra na frente, sem passar pelas cinco perguntas do planejador.

## 1. Montagem

Etapa 0 do papel que vai executar, desde 2026-08-25 — era o papel `montador-contexto`, e a
sequencia nao perdeu passo, so perdeu um handoff (`PAPEIS.md` §8).

1. receber objetivo e identidade da tarefa;
2. resolver namespace e estado canonico;
3. selecionar normas e fontes minimas;
4. registrar conflitos;
5. definir allowlists e contrato de output;
6. congelar digests;
7. emitir bundle e handoff.

## 2. Aceite cientifico

O agente cientifico verifica:

- bundle integro;
- tarefa unica e executavel;
- criterio de morte presente quando aplicavel;
- inputs acessiveis;
- outputs permitidos;
- ausencia de conflito bloqueante.

Se falhar, rejeita antes de tocar dados ou consumir tentativa cientifica.

### 2-bis. As duas entradas em `executando` (T-273)

Quem assinou `contexto_pronto` entra em `executando` de duas formas, e as duas valem:

- **rota direta**, `contexto_pronto -> executando` num ato só: `node research/ferramentas/tarefas.js
  transition --root research/tarefas --id T-NNN --status executando --ator <signatario> --reason "..."`.
  A lease nasce já com o orçamento de execução (`EXECUCAO_CLAIM_TTL_MS`, 4 h) e o token sai em
  `claimLease.token` no JSON e, em linha própria, em `CLAIM_TOKEN=<token>` no stderr — guarde-o,
  `resultado_entregue` o exige. Só o signatário entra por aqui: ator diferente, julgador da tarefa,
  lease viva de outro dono ou signatário ausente do histórico são recusados, e quem não é o signatário
  continua usando a rota longa, que recusa o terceiro. Mede: 195 de 214 pares
  `contexto_pronto -> reivindicada` (depois de 25/ago) eram do mesmo ator
  (`research/tarefas/T-272/outbox/resultado.md` §4.B);
- **rota longa**, `contexto_pronto -> reivindicada -> executando`, como sempre: a claim lease dura
  5 min (`CLAIM_TTL_MS`) e `executando` a renova por 4 h com `--claim-token`.

`devolvida -> reivindicada -> executando` **não mudou**: o conserto de uma devolução ainda passa pela lease
de 5 min, e passar dela sem entrar em `executando` cai em `CLAIM_LEASE_REQUIRED` (`OP-935`/`OP-937`
seguem abertas para esse caminho). Capture o token da saída inteira de `reivindicada` e entre em
`executando` na hora; pré-registre dentro de `executando`.

## 3. Execucao

1. criar run record;
2. executar ground truth;
3. executar protocolo sem respecificar;
4. persistir checkpoints e raw outputs;
5. produzir evidencia e relatorio;
6. classificar anomalias e limitacoes;
7. fechar manifest;
8. entregar ao revisor.

## 3-ter. Quando a ordem nao pode ser cumprida

Limite real — corpus acima do teto de contexto, entrada inexistente, autoridade que o papel
nao tem — nao produz artefato parcial. Produz, nesta ordem: **oportunidade registrada** com a
medicao, e **`bloqueada`** citando-a. Sem a oportunidade a medicao morre dentro da pasta, e
quem for decompor recomeca do zero — foi o que aconteceu com `T-001`, e e por isso que
`BLOQUEIO_SEM_ACHADO` e porta e nao aviso.

A tarefa sai da fila de execucao e vira trabalho do `diretor`. Saidas do bloqueio:
`contexto_pendente` (reescopada) ou `cancelada` (decomposta, as filhas a substituem).

## 3-bis. Revisao critica

Antes da revisao de conformidade, a entrega passa pelo `revisor-critico`, que julga
**merito**: cadeia enunciado-evidencia-conclusao, existencia e adequacao do nulo,
confundidores, criterio de morte aplicado como escrito, e se a linguagem cabe no rigor
declarado. Ele constroi a explicacao rival mais barata e relata o que sobreviveu.

Saida: `avaliacao.revisao_critica` com severidade por achado. Achado `bloqueante` impede
integracao e nao pode ser rebaixado pelo integrador. Protocolo em
[[research/governanca/protocolos/revisao-critica.md]].

## 4. Revisao

O revisor verifica, nesta ordem:

1. proveniencia e hashes;
2. schema;
3. contrato e escopo;
4. ground truth;
5. consistencia entre output e relatorio;
6. controles/red team;
7. linguagem epistemica;
8. originalidade quando pertinente;
9. autorizacao de integracao.

## 5. Integracao

Decisoes validas:

- `accept_delivery`;
- `reject_formal`;
- `reject_operational`;
- `record_scientific_failure`;
- `return_for_formal_fix`.

`escalate_to_owner` deixou de existir (`DEC-004`): o que antes escalaria vira `falhou` com
motivo escrito, mais oportunidade registrada.

Aceite gera exatamente um evento canonico. Projecoes sao atualizadas apenas por
derivacao posterior.

## 6. Pos-condicao

Deve ser possivel responder sem prosa inferida:

- qual bundle governou a execucao;
- qual codigo e input produziram cada output;
- qual evidencia suporta/refuta cada afirmacao;
- quem revisou;
- qual transicao foi integrada;
- quais projecoes derivam dela.

## research/governanca/PAPEIS.md

---
id: research.governanca.papeis.v1
tipo_documento: governanca.papel
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-10-04
---

# Papeis da Nova Arquitetura

**Autor intelectual:** Guilherme Farias Lima

## 1. Planejador — `planejador`

Converte fila de oportunidades em tarefas executaveis. Existe para que o sistema nao pare
quando a fila esvazia: antes de `DEC-004` quem criava tarefa era o dono, e isso fazia dele
uma dependencia.

### Faz

- le a oportunidade como esta escrita, e so ela;
- aplica as cinco perguntas: criterio de morte, artefato, duplicata, menor conserto, cabe num ciclo;
- recusa com motivo escrito — a postura padrao e recusar;
- escreve o contrato: objetivo falseavel, instrucoes com entradas por caminho, o que **nao** fazer, criterio de aceitacao e criterio de morte;
- respeita o teto da fila e a cota por classe de trabalho.

### Nunca faz

- criar tarefa que promove claim;
- criar tarefa sem criterio de morte;
- criar acima do teto ou da cota;
- executar a tarefa que criou;
- recusar em silencio;
- julgar merito, classificar ou concluir.

### Saida

Tarefas via `research/ferramentas/planejar.js`, e a oportunidade de origem marcada
`em_tarefa`. Detalhe em [[research/governanca/papeis/planejador.md]].

## 2. Curador — `curador`

Decide quando uma oportunidade e grande demais para ser tarefa, e abre **lab** para ela.
Preenche o vao entre o planejador — que recusa o que nao cabe numa tarefa — e o diretor, que
so dirige lab que ja existe.

### Faz

- aplica os quatro testes, dos quais tres precisam passar e o 3 e obrigatorio: objeto proprio, nao cabe num ciclo, criterio de encerramento formulavel agora, ha dado a conferir;
- le o escopo negativo de todos os labs vizinhos antes de abrir;
- abre o lab com objeto, escopo negativo nomeando a fronteira, heranca, criterio de encerramento e dados a conferir;
- marca a oportunidade de origem como `em_tarefa`, apontando o lab.

### Nunca faz

- abrir lab sem criterio de encerramento;
- abrir lab que se sobrepoe ao objeto de um vizinho sem registrar a fronteira nos dois;
- dirigir o lab que abriu;
- executar, promover, classificar ou concluir.

### Saida

Um lab via `research/ferramentas/labs.js criar`, nascido **sem tarefa viva** — tracar o
plano e do diretor. Detalhe em [[research/governanca/papeis/curador.md]].

## 3. Diretor — `diretor`

Chamado quando um lab esta aberto e sem tarefa viva, quando uma tarefa esta bloqueada, e
quando uma falha ainda nao foi absorvida pelo lab. E **por lab**, nao global.

Sua postura e o oposto da do planejador: o planejador filtra e recusa; **o diretor produz**,
e quando fica sem saida, extrapola. Os dois papeis existem separados porque a mesma cabeca
filtrando e propondo mataria as propostas especulativas.

### Faz

- formula o **objeto** e o **criterio de encerramento** do lab quando faltarem — e nada mais acontece antes disso;
- traca plano em que cada tarefa pode falhar e a falha informa a seguinte, ordenado por informacao por ciclo;
- decompoe ou reescopa tarefa bloqueada; falta de ator chega a ele somente quando as guardas
  de separacao provam esgotamento, nunca pela mera contagem de ordens servidas sem transicao;
- registra a tecnica descartada no `lab.md` quando uma tarefa falha por tecnica;
- extrapola quando as rotas obvias acabaram, e **declara exaustao** quando nem isso produz tarefa.

### Nunca faz

- executar a tarefa que criou;
- criar tarefa sem criterio de morte;
- propor dentro do objeto de outro lab sem registrar a sobreposicao;
- repetir tecnica ja descartada sem dizer o que mudou;
- promover, classificar ou concluir.

### Saida

Tarefas com o lab declarado, atualizacao do `lab.md`, oportunidades para o que e de outro
lab, ou proposta de encerramento com desfecho `abandonada`. Detalhe em
[[research/governanca/papeis/diretor.md]].

## 4. Agente cientifico — `agente-cientifico`

Executa a tarefa, e **monta o proprio contexto antes** — a montagem e a etapa 0 do papel,
nao um papel a parte. Ate 2026-08-25 ela era o papel `montador-contexto`, aposentado por
decisao do dono. A etapa continua inteira; o que mudou e quem a executa, e o ganho e uma
rodada de despertar por tarefa em vez de duas.

**A medicao que foi citada na hora da decisao nao a sustentava, e isso esta registrado aqui
de proposito.** Alegou-se "12 tarefas paradas em `contexto_pendente` contra zero em
`contexto_pronto`". As 12 tinham sido despejadas ali por um ato administrativo unico, em 2,2
segundos, duas horas antes da leitura — saida em bloco do congelamento de `OP-378`, nao
espera por montador. E o ledger completo diz o contrario do que se concluiu:
`contexto_pronto`, que E o estado de handoff, tem 100 passagens com **mediana de 24
minutos**; `contexto_pendente` tem mediana de 4 minutos com cauda longa alimentada por
criacao em lote. O zero em `contexto_pronto` e o que uma fila de prioridade estrita produz
por construcao — aquela faixa e drenada antes de qualquer montagem nova comecar.

A decisao fica de pe pelo motivo que sobra: **uma ordem por tarefa em vez de duas**, com
quadro de 4 a 5 atores por dia. O que nao fica de pe e a afirmacao de que o handoff era o
gargalo medido.

### Faz — etapa 0, montagem (era `montador-contexto`)

- resolve IDs, caminhos e propriedade legado/`research` antes de ler qualquer fonte;
- aplica o portao de precedencia normativa por constante e termo exato;
- coleta somente o contexto necessario, e registra conflito e leitura conservadora;
- congela as fontes com digest e emite o bundle que ele mesmo vai consumir;
- **bloqueia** em vez de truncar: conflito, fonte ausente ou teto de contexto param a
  montagem e viram `bloqueada` mais oportunidade.

### Faz — etapa 1, execucao

- valida ID e digest do bundle;
- aceita ou rejeita o contrato antes de executar;
- le apenas fontes e inputs autorizados;
- executa exatamente a tarefa;
- produz outputs, run record, evidencia e manifest;
- relata anomalias, falhas e limitacoes;
- entrega ao revisor-critico.

### Nunca faz

- alargar o bundle depois de congela-lo: falta de fonte devolve ou bloqueia a tarefa;
- omitir conflito para tornar a propria tarefa executavel;
- alterar objetivo, criterio ou escopo;
- promover claim;
- emitir decisao estrategica;
- integrar a propria entrega;
- atualizar fila, estado e documento humano em paralelo.

### Saida

Bundle congelado (`operacao.manifesto_contexto` valido), artefatos classificados na
`outbox/` e entrega ao `revisor-critico`. Detalhe em
[[research/governanca/papeis/agente-cientifico.md]].

## 5. Revisor critico — `revisor-critico`

### Faz

- reconstroi a cadeia enunciado, evidencia e conclusao, e aponta onde ela quebra;
- verifica existencia e adequacao do modelo nulo, no mesmo dominio da tese;
- procura confundidor, vazamento, selecao pos-hoc e ajuste sem poder discriminante;
- confere que o criterio de morte foi pre-registrado e aplicado como escrito;
- constroi a explicacao rival mais barata e diz se foi excluida;
- classifica cada achado com severidade e nomeia o menor conserto;
- declara o que nao conseguiu derrubar.

### Nunca faz

- integrar, promover ou anexar transicao canonica;
- reescrever a entrega ou propor a tese substituta;
- revisar entrega que produziu — e produzir passou a incluir montar o bundle dela (secao 8);
- exigir experimento novo como condicao de parecer;
- reinterpretar criterio depois de ver o resultado.

### Saida

`avaliacao.revisao_critica` com severidade por achado, entregue ao `revisor-integrador`.
Detalhe em [[research/governanca/papeis/revisor-critico.md]].

## 6. Revisor-integrador — `revisor-integrador`

### Faz

- verifica bundle, entrega, manifests e digests;
- audita conformidade semantica e epistemica;
- distingue falha formal, operacional e cientifica;
- confere que conclusoes nao excedem evidencia;
- aceita, rejeita ou devolve por defeito formal — escalar ao dono deixou de ser saida (`DEC-004`);
- anexa uma unica transicao na superficie canonica;
- encerra oportunidade `aceita` que nao e origem de tarefa, unico papel com esse ato, com as tres provas do arquivo do papel (artefato existente, comando que reconfere o criterio da oportunidade, encerrador distinto de quem produziu o artefato);
- aciona/propoe reconstrucao das projecoes.

### Nunca faz

- reexecutar silenciosamente com parametros novos;
- consertar resultado cientifico dentro da integracao;
- mudar criterio pos hoc;
- integrar claim/retratacao sem a barra de `AGENTS.md` §2.5 completa;
- escrever diretamente em projecao e fonte canonica.

### Saida

Decisao revisada + evento canonico unico. Detalhe em
[[research/governanca/papeis/revisor-integrador.md]].

## 7. Dono

Guilherme conserva autoria e as decisoes reservadas pelas normas superiores: originalidade
final, publicacao, escrita em `legacy/` e veto — a qualquer momento, sem justificar.

**A alteracao de governanca protegida saiu desta lista em 2026-09-08.** `DEC-009` §4
derrubou o item 1 da lista fechada de `research/governanca/protocolos/escalada-ao-dono.md`
§1 — o item que chamava *governanca protegida* `AGENTS.md`, `README.md`, as `DEC-*`, os
papeis e os protocolos —, e essa superficie passou a ser editavel pelo fluxo, pelo papel
competente, com o rito de qualquer entrega. **Isso nao afrouxa nada.** `DEC-010` decidiu que
o quorum escala com o nivel da norma e `T-176` entregou o esquema: **nivel 3** para
`AGENTS.md`, `escalada-ao-dono.md` §1 e `DEC-009` — tres linhagens independentes mais a
catraca de `research/ferramentas/catraca-normativa.js`, cobrada por `validar.js` —, e
**nivel 2** para o resto de `research/governanca/`, **esta secao 7 inclusive**. Enfraquecer
qualquer das quatro condicoes de `AGENTS.md` §2.5, remover os itens 3, 4 ou 5 da lista
fechada ou apagar a §5 de `DEC-009` continua sendo a falha que `DEC-009` §10 manda reverter
como primeira providencia. Medido as `12:21:58Z` de 2026-09-09 UTC: `T-176` esta
`resultado_entregue`, **nao `concluida`**, e `OP-681` esta `em_tarefa` — o esquema ja reprova
em codigo, mas ainda nao passou por parecer de merito e conformidade.

E `legacy/` acima e o texto literal do item 2: o diretorio **nao existe desde `329f324e`**
(2026-08-26), e `DEC-009` §6 registra que o item perdeu o referente sem ser estendido aos
sucessores nem retirado deles.

O destino das oportunidades da fila e decisao do
`planejador` (`DEC-004`); o dono pode reverter, e nada espera por ele. Promocao e
retratacao passam pela barra de `AGENTS.md` §2.5, que vale inclusive para ele.

## 8. Segregacao minima

| origem | destino permitido |
|---|---|
| curador | diretor (o lab nasce sem tarefa; quem traca o plano e outro) |
| diretor | agente-cientifico (via tarefa criada, com lab declarado) |
| planejador | agente-cientifico (via tarefa criada, a partir da fila) |
| agente-cientifico | revisor-critico |
| revisor-critico | revisor-integrador |
| revisor-integrador | superficie canonica |
| dono | qualquer papel, como fonte; e revisor-integrador para enacao registrada |

Nenhum papel pula uma etapa por conveniencia. A cadeia perdeu um degrau em 2026-08-25, e
**nao** foi por conveniencia: a etapa continua obrigatoria e no mesmo lugar, mudou de dono.

Um mesmo agente nunca ocupa na mesma tarefa dois papeis que o codigo exclua — e a lista
exata deles esta logo abaixo, em "As exclusoes que o codigo impoe". Em tarefas diferentes,
qualquer combinacao pode. A separacao que importa e por entrega, nao por identidade.

**Os tres primeiros nao entram na cadeia de julgamento, e por isso nao aparecem depois.**
Curador, diretor e planejador decidem **o que perseguir**; nenhum deles julga, classifica ou
promove, e nenhum executa o que criou. As exclusoes que o fluxo confere em codigo
(`SEPARACAO_VIOLADA`, `QUORUM_INSUFICIENTE`) valem sobre executor, critico e integrador —
os tres papeis de criacao ficam fora delas porque criar trabalho nao e julgar entrega.

### As exclusoes que o codigo impoe

| exclusao | onde | por que |
|---|---|---|
| critico != executor | transicao para `em_revisao` | ninguem julga o merito do que produziu |
| integrador != executor | transicao para `concluida` | ninguem atesta o rito do que produziu |
| integrador != critico | transicao para `concluida` | dois pareceres do mesmo ator sao um parecer escrito duas vezes |
| executor != julgador **ja na montagem** | transicao para `montando_contexto` | montar e a etapa 0 de executar, e quem julgou nao escolhe as fontes do conserto do proprio veredito. Quatro julgadores contam: quem abriu o merito, quem o fechou, quem devolveu e quem bloqueou pelo rito |
| quem assina == quem montou | transicao para `contexto_pronto` | sem isto o julgador montava o bundle inteiro em `montando_contexto` e pedia a um terceiro que carimbasse — e `ator_montagem` gravava o carimbador |

### A exclusao aposentada, e o que ficou no lugar

`executor != montador` foi imposta de 2026-08-12 a 2026-08-25, na transicao para
`reivindicada`. Ela caiu junto com o papel: com a montagem virando etapa 0 do executor, ela
barraria toda tarefa e nenhuma andaria — a mesma livelock que `bloqueada` existe para nao
repetir.

O que ela protegia — "quem escolhe as fontes nao mede dentro delas" — deixou de ser
garantido por separacao de atores e passa a ser garantido por **prova escrita**: o bundle e
congelado por digest antes da execucao comecar, `prova-contexto.md` registra o que foi
excluido e por que, e o `revisor-critico` julga a selecao de fontes junto com o resultado.

Esse terceiro item e o unico que exige alguem fazer alguma coisa, e por um dia ele foi
ficcao: a norma o afirmava aqui e o documento do `revisor-critico` nao pedia nada disso. Ele
existe desde 2026-08-26 como a **pergunta 10** de `revisor-critico.md` §2, conferivel contra
a lista de exclusoes de `prova-contexto.md`. Se essa pergunta sair de la, a troca deixa de
existir e esta secao volta a mentir.

A troca e declarada, nao esquecida: perdeu-se um refutador independente, ganhou-se uma etapa
que nao espera por um segundo ator.

As exclusoes montador x critico e montador x integrador deixaram de existir como categoria
— o montador nao existe. O que as substitui e mais forte, e esta na tabela acima: quem
julgou nao pode nem montar.

## 9. Melhoria continua

O `revisor-critico` tem um segundo alvo: o **fluxo**. Sob o protocolo
[[research/governanca/protocolos/melhoria-continua.md]] ele critica o processo com as
mesmas regras com que critica uma entrega — medida antes de diagnostico, e nenhuma
autoridade para mudar o que critica. Propostas vao ao dono; achados viram oportunidade
tipada.

A retrospectiva emite no mesmo ato o `## Pulso da pesquisa`
([[research/governanca/protocolos/pulso-da-pesquisa.md]]): o fluxo e meio, e o pulso
confere o fim.

## 10. Zelador — `zelador`

Criado em 2026-08-26 por decisao do dono, depois de medido que **238 das 240 oportunidades
abertas nunca receberam decisao do planejador**: a oportunidade, que existe para comprar uma
decisao de outro papel, virou o unico lugar onde um agente podia escrever um achado.

### Faz

- drena a fila de `research/zeladoria/` **ate o zero**, toda rodada, sem escolher quantos leva;
- durante o piloto de frente cientifica (`DEC-008`, dono, 2026-09-08), pode ser servido so
  depois da etapa elegivel da frente admitida; quando servido, drena ate o zero do mesmo jeito;
- fecha cada item por uma de duas portas — `resolver`, quando o conserto coube na rodada, ou
  `promover`, quando a leitura mostrou que precisa de julgamento de outro papel;
- instancia subagentes quando a fila e grande, respondendo ele proprio por cada ato;
- registra a mudanca no `.log.md` do arquivo que mudou, com o motivo real.

### Nunca faz

- julgar merito — item que pede decidir se um resultado se sustenta, promove;
- mudar norma — `AGENTS.md`, `DEC-*`, papeis e protocolos deixaram de ser do dono
  (`DEC-009` §4), mas alterar norma paga o quorum graduado de `DEC-010`/`T-176` (nivel 3 ou
  2, tres atores nos dois), e uma rodada de zeladoria e ator unico; item cujo conserto muda
  norma **sempre** promove (`papeis/zelador.md` §5);
- consertar a propria entrega de outra rodada;
- fechar item sem tocar no arquivo.

### O que roteia para ele

Uma pergunta so — **qual arquivo o conserto muda?** `research/governanca/`, `schemas/`,
`taxonomia/`, `AGENTS.md`, ou texto e consistencia de qualquer documento. Alvo em
`research/ferramentas/*.js`, `lib/`, `brain.js`, `server.js`, `test/`, `research/linhagens/`,
`research/evidencias/` ou REGISTRY e da fila de oportunidades, e `zeladoria.js criar` recusa
sozinho. Sem alvo declarado nao e achado, e suspeita.

### Saida

Fila zerada, com cada item resolvido ou promovido e o ator nomeado. Detalhe em
[[research/governanca/papeis/zelador.md]].

## research/governanca/DEC-005-quorum-e-um-refutador-mais-um-auditor.md

---
id: DEC-005
tipo_documento: governanca.decisao
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-12
atualizado_em: 2026-08-12
---

# DEC-005 — a condição 3 passa a dizer o que o sistema faz: um refutador e um auditor de rito

O dono decidiu, ao ser confrontado com a divergência: *"§2.5 é reescrito para dizer o que o
sistema de fato faz — um refutador mais um auditor de rito."*

Esta decisão **enfraquece a barra escrita** e não muda uma linha do fluxo. É de propósito:
entre uma norma que promete uma proteção inexistente e uma norma que descreve a proteção
real, a segunda é a única sobre a qual se pode decidir alguma coisa.

## 1. A divergência

`AGENTS.md` §2.5 e `DEC-004` §3 exigiam, como condição 3:

> quorum adversarial de dois atores distintos, nenhum deles o executor, **cada um instruído a
> refutar e tendo falhado**.

O que `research/ferramentas/tarefas.js` constrói é outra coisa. `exigirSeparacao` garante
três atores por entrega — executor, crítico, integrador — e nada mais:

- o `revisor-critico` é o único instruído a refutar. O papel dele diz: *"a postura padrão é
  refutar; você tenta derrubar a entrega"*;
- o `revisor-integrador` confere proveniência, hashes, schema, contrato, ground truth,
  consistência e linguagem. O papel dele **proíbe** julgar mérito: *"mérito e conformidade
  são eixos independentes"*, e rebaixar achado crítico é o que ele não pode fazer.

Dois atores distintos, sim. Dois **ataques independentes ao mérito**, não — em tarefa
nenhuma, nunca. `ciclo-tarefa.md` afirmava que a terceira exclusão *"materializa o quórum
adversarial da condição 3"*; ela materializa a metade estrutural (atores distintos) e não a
metade epistêmica (refutação redundante).

## 2. As duas saídas, e por que esta

**Saída A — construir o segundo refutador.** Um estado a mais entre `em_revisao` e
`em_conformidade`, um quarto ator por entrega, dois pareceres de mérito independentes.
Custo: mais um ciclo por tarefa e mais um ator distinto por tarefa, num sistema que hoje tem
7 tarefas vivas e nenhuma entrega nova. A barra ficaria como escrita.

**Saída B — a norma passa a descrever o fluxo.** Custo zero de execução, e a barra cai para
o que ela sempre foi na prática.

Escolhida a **B**. O argumento decisivo não é custo: é que a redundância adversarial já não
existia, então a Saída A não *preservaria* uma proteção — ela **criaria** uma, e criar
proteção é decisão separada de corrigir um registro falso. Corrigir o registro é o que esta
decisão faz. Construir o segundo refutador continua disponível, e agora como proposta
honesta em vez de dívida escondida.

## 3. O texto novo

A condição 3 passa a ser:

> **um parecer de mérito** emitido pelo `revisor-critico`, ator distinto do executor,
> instruído a refutar e tendo falhado.

E a condição 4 assume por escrito o segundo ator:

> **conformidade verificada** pelo `revisor-integrador`, ator distinto do crítico **e** do
> executor — três atores por entrega, e o fluxo confere na transição e na seleção.

O termo **"quórum adversarial" sai da norma.** Ele nomeava a redundância que não existe, e
mantê-lo faria a mesma promessa por outro caminho.

## 4. O que esta decisão deixa desprotegido, dito com todas as letras

**Erro de mérito que um único crítico não enxerga atravessa a barra.** Não há segundo ataque
independente ao conteúdo. Se o crítico erra, ninguém corrige antes do canônico — o
integrador vai conferir que o parecer existe, não que ele está certo.

Isso não é hipotético. `DEC-004` §2 registra que, ao revisar oito entregas do próprio autor,
**duas foram reprovadas** — e o mecanismo que as pegou foi exatamente um crítico atacando.
Um crítico pega o que um crítico pega; o que ele deixa passar, hoje, passa.

Continua de pé, e é o que a barra realmente sustenta:

- ninguém julga o mérito nem atesta o rito do que produziu (`SEPARACAO_VIOLADA`);
- ninguém assina os dois pareceres (`QUORUM_INSUFICIENTE`);
- nenhuma promoção sem artefato regenerável;
- nenhuma promoção com parecer bloqueante aberto.

## 5. O que NÃO muda

- **o código.** `exigirSeparacao` já fazia o que a norma agora descreve. Nenhuma transição,
  nenhum estado e nenhum teste mudam de comportamento;
- **o identificador `QUORUM_INSUFICIENTE`.** O nome fica, embora o termo saia da norma:
  renomeá-lo invalidaria eventos já gravados e testes que o citam, e o que ele significa
  operacionalmente — *faltou o terceiro ator* — continua exato. A mensagem de erro foi
  reescrita para não citar um "quórum adversarial" que a norma não tem mais;
- **as condições 1, 2 e 4.** Intocadas;
- **`DEC-004`.** Não foi reescrita. Recebeu anotação apontando para cá, como manda o
  princípio 2 do manifesto: estado passado não se reescreve.

## 6. Superfícies alinhadas nesta decisão

| arquivo | o que dizia | o que diz |
|---|---|---|
| `AGENTS.md` §2.5 | quorum adversarial de dois refutadores | um parecer de mérito + conformidade por terceiro ator, com o desprotegido declarado |
| `DEC-004` §3 | idem | texto original preservado + anotação de substituição |
| `protocolos/ciclo-tarefa.md` | a terceira exclusão materializa o quórum adversarial | a terceira exclusão garante que mérito e rito não saiam do mesmo ator |
| `papeis/revisor-integrador.md` | confere "quórum de dois atores distintos" | confere que o parecer de mérito existe e é de outro ator |
| `ferramentas/tarefas.js` | comentário e mensagem citando o quórum da condição 3 | citam a condição 3 e 4 como elas ficaram |
| `ferramentas/despertar.js` | "segundo voto do quorum" | "atestado de rito, por um terceiro ator" |

## 7. Limite desta decisão

Não altera claim, não promove, não retrata e não muda o fluxo. Baixa a barra escrita até o
nível da barra real e nomeia o buraco resultante. Construir o segundo refutador — Saída A —
segue aberto e é decisão do dono, como toda mudança de norma protegida.

## research/governanca/DEC-010-o-quorum-de-norma-escala-com-o-nivel-dela.md

---
id: DEC-010
tipo_documento: governanca.decisao
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-09-08
atualizado_em: 2026-09-08
---

# DEC-010 — o quórum para alterar norma escala com o nível dela; o desenho continua sendo do fluxo

O dono decidiu a **direção** da resposta ao item aberto de `DEC-009` §5 — o guardião da barra
de evidência. Este documento registra essa direção, nomeia as restrições que qualquer desenho
terá de satisfazer, e **aponta `OP-681` para cá**. Ele não desenha o mecanismo, não escolhe
número nenhum e não move estado de nada.

## 0. Por que este documento é `DEC-010`

Conferido às `00:57Z` de 2026-09-09 UTC com `find research -name "DEC-*.md" -not -name "*.log.md"`,
que varre `research/` inteiro: os identificadores em uso vão de `DEC-001` a `DEC-009`, e três não
moram lado a lado com os outros — `DEC-001` em `research/governanca/decisoes/`, `DEC-002` em
`research/migracao/` e `DEC-003` em `research/oportunidades/`. **`DEC-010` é o primeiro livre**, e
foi tomado pelo mesmo caminho que `DEC-009` §0 registrou: primeiro livre, sem renumerar nada.

## 1. A decisão do dono, verbatim

Em 2026-09-08:

> o sistema deve ser totalmente alterável pelos agentes, porém precisamos criar mecanismos para
> alterações de normas mais importantes, exemplo: quanto maior o nível da norma mais agentes
> independentes de concordar com a alteração

Não há paráfrase disto neste documento. Onde o texto acima acaba, começa inferência deste papel,
e ela está etiquetada.

## 2. O que ela responde, e por que é direção e não desenho

`DEC-009` §5 abriu uma pergunta com portador em
`research/oportunidades/OP-681-guardiao-da-barra-de-evidencia-o-que-impede-o-fluxo-de-afrou.md`
(`aberta`, `tipo: registro`, `papel_alvo: diretor`), e nomeou três candidatas sem escolher
nenhuma. A decisão acima **fixa a família da resposta**: é a candidata **(a)** de `DEC-009` §5 —
*"quórum maior para norma protegida"* — com uma diferença que muda o objeto:

- `DEC-009` §5 (a) descrevia um degrau: `AGENTS.md` §2.5 exigiria "mais atores distintos do que
  uma entrega comum". Binário — protegida ou comum;
- a decisão do dono é **graduada**: *"quanto maior o nível da norma mais agentes independentes"*.
  Existe uma escala de níveis, e o quórum é função dela.

Isso descarta nada. As candidatas **(b)** — refutador dedicado a mudança de norma — e **(c)** — a
catraca que só endurece — continuam disponíveis, e podem inclusive ser o que preenche um degrau
da escala. O que a decisão fecha é a **forma** da resposta, não o seu conteúdo.

**E não é o desenho [juízo].** Quantos níveis existem; que arquivo entra em cada um; quantos
atores cada nível pede; o que conta como "independente"; se a cobrança é de código ou de rito
conferido; e o que acontece quando não há atores elegíveis suficientes — **nada disso está
decidido, e nada disso é decidido aqui**. A §7 lista essas perguntas exatamente como estão.

## 3. O dono aqui é fonte, não gate — e a leitura contrária é a errada

A leitura óbvia deste documento é a errada: *"o dono respondeu `OP-681`, logo a dependência
humana voltou, logo `DEC-009` §4 se desfez em um dia."* Não é o que aconteceu, por três razões
que não dependem de boa vontade.

1. **`DEC-004` §5 reserva ao dono vetar e reverter *"a qualquer momento, sem justificar"*.** Ele
   falar sobre norma é o exercício dessa reserva, não a revogação da autonomia. `DEC-009` §4
   escreveu a mesma coisa sobre a própria inferência dela: *"reversível pelo dono a qualquer
   momento e sem justificar, que é o que `DEC-004` §5 lhe reserva"*.
2. **Gate é quem precisa ser esperado. Fonte é quem é lido quando fala.** Nada esperava por esta
   decisão: `OP-681` foi criada ontem com enunciado, medição e critério de morte próprios, e
   estava pegável por qualquer ator do fluxo antes desta frase existir. Se o dono não tivesse
   dito nada, o item seguiria vivo e o desenho seria escolhido pelo fluxo — que é precisamente o
   que `DEC-009` §10 mede.
3. **O que ele deu não fecha `OP-681`.** Uma direção sem números não é uma decisão implementável:
   ela recorta o espaço de desenho e deixa dentro dele todo o trabalho que `OP-681` compra —
   parecer de mérito do `revisor-critico` e conformidade do `revisor-integrador` sobre um
   mecanismo concreto. O critério de morte de `OP-681` continua **não satisfeito**.

**Consequência operacional, dita para não ser inferida ao contrário:** `OP-681` **continua
`aberta`**, continua com `papel_alvo: diretor`, e quem a tria é o planejador, não este documento
e não o dono. O teste de `DEC-009` §10 — *"`OP-681` sai de `aberta` por decisão de papel do
fluxo, **sem entrada do dono**?"* — segue de pé e agora é mais nítido, porque a direção reduziu o
espaço e não a autoria: se o item continuar parado com o espaço já recortado, o que falhou é a
autonomia, e não a falta de rumo.

## 4. Restrição 1 — o quórum pode pedir atores que não existem [medição]

Um esquema graduado só é executável se os atores que ele pede existirem. O precedente contra é
direto e está registrado: a condição 3 original de `DEC-004` §3 pedia dois refutadores, e a
anotação posterior em `DEC-004:62-68` diz, **verbatim**:

> O texto original fica registrado como foi decidido, e não é reescrito. O que ele descreve —
> dois atores **cada um instruído a refutar** — nunca foi construído: o segundo ator é o
> `revisor-integrador`, e o eixo dele é rito, não mérito.

**Correção de citação, e ela não emenda nada [medição].** `DEC-009` §5 atribui esse *"nunca foi
construído"* a `DEC-005`. A frase não está lá: conferido às `00:58Z` de 2026-09-09 UTC com
`node research/ferramentas/busca-literal.js buscar --termo "nunca foi constru" --termo "segundo
refutador" --em research/governanca`, que devolve 6 ocorrências — a única com *"nunca foi
construído"* é `DEC-004:64`, e as de `DEC-005` (linhas 42, 53 e 114) dizem *"construir o segundo
refutador"* como saída disponível, não como registro de ausência. O conteúdo que `DEC-009`
afirmou é verdadeiro; a origem é `DEC-004`, anotada por `DEC-005`. **`DEC-009` não é reescrita
por isto** — estado passado não se reescreve —, e quem for desenhar o mecanismo cita a linha
certa.

**Quantos atores distintos o acervo realmente exibe [medição].** Medido por mim às `00:59:12Z` de
2026-09-09 UTC, a partir da raiz do repositório, sobre os eventos `tarefa.transicao` de
`research/tarefas/*/eventos/` — script salvo em arquivo e rodado com `node`:

```js
// conta atores distintos em transicoes de tarefa, por janela, e colapsa
// sub-agente-N-x em agente-N (linhagem declarada). Rodar da raiz do repo.
const fs = require('fs'), path = require('path');
const raiz = 'research/tarefas';
const linhagem = a => (a.match(/^sub-(agente-\d+)-/) || [, a])[1];
const janela = dias => {
  const corte = new Date(Date.now() - dias * 864e5).toISOString();
  const rotulos = new Set(); let n = 0;
  for (const t of fs.readdirSync(raiz)) {
    const dir = path.join(raiz, t, 'eventos');
    if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir)) {
      if (!f.endsWith('.md')) continue;
      const fm = fs.readFileSync(path.join(dir, f), 'utf8').split('\n---')[0];
      if ((fm.match(/^tipo_evento: (.+)$/m) || [])[1] !== 'tarefa.transicao') continue;
      const q = (fm.match(/^ocorrido_em: (.+)$/m) || [])[1];
      const a = (fm.match(/^ator: (.+)$/m) || [])[1];
      if (!q || !a || q < corte) continue;
      n++; rotulos.add(a.trim());
    }
  }
  const raizes = new Set([...rotulos].map(linhagem));
  console.log(`janela=${dias}d corte=${corte} transicoes=${n} rotulos=${rotulos.size} linhagens=${raizes.size}`);
  console.log('  ' + [...raizes].sort().join(' | '));
};
console.log('agora_utc=' + new Date().toISOString());
janela(30); janela(7);
```

Saída, verbatim:

```text
agora_utc=2026-09-09T00:59:12.597Z
janela=30d corte=2026-08-10T00:59:12.599Z transicoes=1667 rotulos=90 linhagens=35
  agente-1 | agente-2 | agente-3 | agente-4 | agente-5 | agente-7 | agente-9 | arquiteto | auditoria-externa | codex-root | critico-m | critico-n | diretor | diretor-g | diretor-h | executor-k | executor-l | integrador-o | integrador-p | montador-i | montador-j | opus-rodada-1 | opus-rodada-2 | opus-rodada-3 | opus-rodada-4 | opus-rodada-5 | saneamento-a | saneamento-b | saneamento-c | saneamento-d | saneamento-e | saneamento-f | sub-auditoria-critico | sub-auditoria-executor | sub-auditoria-integrador
janela=7d corte=2026-09-02T00:59:12.764Z transicoes=323 rotulos=37 linhagens=6
  agente-1 | agente-2 | agente-3 | auditoria-externa | diretor | sub-auditoria-integrador
```

**Os três números dizem coisas diferentes, e o teto do desenho é o menor deles.**

- **90 rótulos distintos em 30 dias** é o número generoso. Ele conta `sub-agente-1-u` e
  `sub-agente-1-v` como dois, e a §6 mostra por que isso é exatamente o que não se pode fazer;
- **35 linhagens distintas em 30 dias**, colapsando `sub-agente-N-x` em `agente-N`. Ainda
  generoso: inclui rótulos de rodada única (`opus-rodada-3`, `agente-9`, `diretor-h`) que não
  estão disponíveis para serem convocados amanhã;
- **6 linhagens distintas em 7 dias** — `agente-1`, `agente-2`, `agente-3`, `auditoria-externa`,
  `diretor` e `sub-auditoria-integrador` — sobre 323 transições. **Este é o teto real.**

Consequência, e é aritmética e não opinião: um nível que peça **4 atores independentes** consome
quatro sextos do pool medido dos últimos 7 dias, **antes** das guardas de separação de
`research/ferramentas/tarefas.js`, que já reservam executor, crítico e integrador distintos por
entrega. Um nível que peça mais do que isso **trava** — não porque o desenho seja ruim, mas
porque o quórum é inatingível, e norma inatingível é norma que não se altera nem para melhor.
Quem desenhar escolhe entre baixar o número, ampliar o pool, ou declarar o travamento como
efeito desejado; **este documento não escolhe**, e registra que a escolha existe.

## 5. Restrição 2 — o laço: o mecanismo que protege norma **é** norma

O mecanismo pedido pela decisão do dono será escrito em algum lugar — um arquivo de
`research/governanca/`, uma regra em `research/ferramentas/validar.js`, uma guarda em
`tarefas.js`, ou os três. **Todos esses lugares são, eles próprios, norma alterável pelo fluxo**,
pela mesma `DEC-009` §4 que criou o problema. Logo o mecanismo tem um nível na sua própria
escala, e a pergunta não é retórica: **qual?**

O modo de falha é específico e barato:

> se o mecanismo não estiver no nível mais alto da escala que ele mesmo define, **afrouxar a
> barra deixa de ser um ato caro e passa a ser dois atos baratos**: primeiro se rebaixa o
> mecanismo — que está num degrau que pede poucos atores —, depois se afrouxa `AGENTS.md` §2.5
> com o quórum já reduzido.

É o mesmo defeito que `DEC-009` §5 nomeou para a candidata (c): *"a mais fácil de contornar por
reescrita da própria catraca"*. A decisão graduada não o resolve — ela o **generaliza**, porque
agora há uma escala inteira de degraus baratos por onde descer.

**Isto é restrição de desenho, não decisão deste papel [juízo].** Este documento **não** decreta
que o mecanismo está no nível máximo: decretar isso seria escolher um número, e escolher número é
o que a §7 deixa aberto. O que fica registrado é a **condição de adequação**: qualquer desenho
proposto para `OP-681` tem de dizer, explicitamente, em que nível ele se coloca e por que esse
nível fecha o laço em vez de abri-lo. Um desenho que não responda isso está incompleto, e o
`revisor-critico` tem aqui um ataque pronto.

Vale notar o alcance: `DEC-009` §5 já registrou que a própria `DEC-009` está sob o risco que ela
nomeia — *"a cláusula que declara a lacuna é removível pelo mesmo ato que a lacuna permite"*.
**Esta `DEC-010` herda a mesma condição**, e não há como não herdar: é o laço, e nomeá-lo é tudo
que se pode fazer sem desenhar o mecanismo.

## 6. Restrição 3 — "independente" precisa de definição operacional, e há precedente vivo

A decisão do dono diz *"agentes independentes"*. O acervo não define "independente" em lugar
nenhum executável: `tarefas.js` enforça **distinção de rótulo** — `SEPARACAO_VIOLADA`,
`QUORUM_INSUFICIENTE` —, e rótulo distinto não é independência. A medição da §4 mostra a
distância entre as duas coisas: 90 rótulos colapsam em 35 linhagens, e em 6 na janela curta.

**Há precedente vivo, e ele é do próprio acervo [medição].** Conferido às `00:58Z` de
2026-09-09 UTC com `node research/ferramentas/busca-literal.js buscar --termo "sub-agente-1-u"
--em research/tarefas/T-159`: uma ocorrência, em
`research/tarefas/T-159/eventos/000009-tarefa-transicao.md:19`. O motivo desse evento traz,
**verbatim**:

> Declaro a linhagem: sou subator de agente-1, autor do parecer bloqueante, e por isso nao fecho
> RC-T-159 nem com a razao de merito nem com a de pareamento.

Isto é independência tratada como **linhagem declarada pelo próprio ator**, e não como rótulo
diferente — um subator recusou fechar o parecer do próprio pai, com a guarda de código
satisfeita. É a semente de uma definição operacional, e é **exatamente uma ocorrência**: um ator
fez, por honestidade, o que nenhuma ferramenta cobra. Nada no fluxo obriga a declaração, nada a
verifica, e nada impede o subator seguinte de não fazê-la.

Quem desenhar decide se "independente" é linhagem declarada, sessão distinta, modelo distinto,
papel distinto, ou outra coisa — e se a declaração passa a ser cobrada. **Aqui não se decide.**

## 7. As perguntas em aberto do desenho — nenhuma respondida aqui

Estão listadas para não serem redescobertas do zero, e a lista **não** é exaustiva por decreto:
quem desenhar pode acrescentar. Nenhuma tem resposta neste documento.

1. **Quantos níveis** a escala tem, e o que distingue um degrau do seguinte;
2. **que arquivo entra em cada nível** — `AGENTS.md` §2.5, `escalada-ao-dono.md` §1, as `DEC-*`,
   `PAPEIS.md` §7, os papéis, os protocolos, `README.md`, e o resto de `research/governanca/`
   não são obviamente do mesmo degrau;
3. **quantos atores** cada nível exige, contra o teto medido na §4 (6 linhagens em 7 dias);
4. **o que conta como "independente"** (§6), e se a declaração de linhagem passa a ser cobrada
   ou continua sendo cortesia de um ator;
5. **cobrança de código ou de rito conferido** — guarda em `validar.js`/`tarefas.js`, papel novo
   com postura de refutação, ou ambos. `DEC-009` §5 (b) e (c) são as duas pontas dessa escolha;
6. **o que acontece quando não há atores elegíveis suficientes** — a alteração é recusada, fica
   pendente numa fila, escala para o dono (o que reintroduziria o gate que `DEC-009` §4
   derrubou), ou o nível degrada. Esta é a pergunta que a §4 torna urgente e não hipotética;
7. **em que nível está o próprio mecanismo** (§5), e por que esse nível fecha o laço.

## 8. O que esta decisão NÃO faz

- **não desenha o esquema.** Nenhum número de níveis, nenhum mapa arquivo→nível, nenhum quórum,
  nenhuma linha de código;
- **não propaga.** `AGENTS.md`, `research/governanca/protocolos/escalada-ao-dono.md`,
  `research/governanca/PAPEIS.md`, os papéis e as `DEC-*` anteriores ficam **sem uma linha
  mudada**. A linha de `AGENTS.md` §2.5 que aponta para `OP-681` já serve, porque `OP-681`
  passa a apontar para cá;
- **não reescreve `DEC-009` nem `DEC-004`.** A correção de citação da §4 fica registrada aqui, e
  o texto de lá permanece como foi decidido;
- **não cria tarefa** e **não move estado de oportunidade nenhuma**. `OP-681` continua `aberta`;
  triar é do planejador;
- **não toca** `OP-018`, `OP-632`, `RC-T-159-r2`, `T-161`, `DEC-008` nem `Z-067`;
- **não suspende a barra.** Até o mecanismo existir, continua valendo `DEC-009` §10: enfraquecer
  qualquer das quatro condições de `AGENTS.md` §2.5 é falha do sistema, e a providência é
  reverter primeiro.

## 9. O que muda em `OP-681`, e é só isto

O **corpo** de `OP-681` recebe um bloco declarando que a direção chegou, qual é ela, e o
identificador desta decisão. O `estado` **não** muda, o front matter fora de `atualizado_em`
**não** muda, e a seção `## Decisão` continua vazia à espera do planejador.

## 10. Como saber se falhou

- **falha se virar gate.** Se, daqui para a frente, aparecer documento ou tarefa cujo desfecho
  declarado seja "esperar o dono detalhar os níveis", a §3 não pegou e a dependência voltou com
  outro nome. Medida: o mesmo caminho de `DEC-009` §3 — procurar, em `research/`, itens não
  terminais cujo bloqueio nomeie o dono;
- **falha se `OP-681` continuar `aberta` com o espaço já recortado.** A direção reduziu o
  trabalho de desenho; se ainda assim ninguém pegar o item, o que falta não é rumo, é autonomia.
  Medida, herdada de `DEC-009` §10:
  `node research/ferramentas/oportunidades.js listar --estado aberta | grep OP-681`;
- **falha se o desenho ignorar o teto de atores.** Se o mecanismo proposto exigir, em qualquer
  nível, mais atores independentes do que o pool medido sustenta, e o desenho não disser o que
  acontece nesse caso, a §4 foi lida e não usada. Medida: rodar de novo o script da §4 na data da
  proposta e comparar com o quórum mais alto que ela pedir;
- **falha se o desenho não disser em que nível ele mesmo está.** É a §5, e é a checagem mais
  barata que o `revisor-critico` tem contra qualquer proposta que responda `OP-681`;
- **falha, e é a falha grave, se a barra afrouxar antes do mecanismo.** Idêntica à de `DEC-009`
  §10, e repetida aqui porque este documento a herda: comparar as quatro condições de
  `AGENTS.md` §2.5 contra o texto de `DEC-005` §3, que as fixa.

Nenhum desses desfechos é esta decisão errando. Todos são o que ela existe para tornar visível.

## research/revisoes/RC-T-272-t-272-veredito-b-e-ganho-de-a-medidos-em-transicoes-em-rodad.md

---
id: RC-T-272
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-272
ator: critico-T272-s1
severidade: maior
estado: resolvida
origem: revisao critica avulsa
criado_em: 2026-10-26T21:42:17-03:00
atualizado_em: 2026-10-27T18:32:33-03:00
---

# RC-T-272 — T-272: veredito B e ganho de A medidos em transicoes; em rodadas B cai a 7-15 e A e teto

## Contrato e execução

Prometido (tarefa.md T-272, pré-registro sha256 LF `5362856b…5cbd` / `20f61dfd…4e61`): medir por script regenerável, por candidata A-G, ganho e risco às quatro condições de AGENTS.md §2.5, e rejeitar quando o número não sustenta. Conferido por mim, motor `node v26.7.0`, sobre o disco vivo (271 tarefas, 3430 transições, 4928 arquivos, 0 ilegíveis):

- `sha256sum` dos dois arquivos do pré-registro bate com o resultado.md §1. Rodei `medir_fluxo_t272.js --saida <tmp>` com cópia dos dois arquivos: exit 0, `diff` contra `saida_medir_fluxo.txt` e `medicao_t272.json` só no relógio (`instante_corrida` e idade das OPs, 0,01 d). Com 1 byte acrescentado ao JSON de regras, o script sai com 3 e `PRE_REGISTRO_ALTERADO` (recusa conferida). `medir_poshoc_t272.js`, `delta_cp_reiv_t272.js`, `medir_bloqueios_t272.js` e `reproduz_preliminar_t272.js` reproduzem as saídas byte a byte (diff vazio nos quatro e no JSON pós-hoc).
- Leitura de `tarefas.js` (linhas 986-991, 1000-1002, 1036, 1065, 83-84): confirma o que o resultado.md §4 diz. A guarda `montou !== ator` existe só no ramo `reivindicada`; o ramo `executando` só barra `julgadoresDaEntrega`; `QUORUM_INSUFICIENTE` na linha 1036 vale para `concluida` e `devolvida`, não para `falhou`.
- Meus scripts (`rounds.js`, `hrs.js`, `elig.js`, no scratchpad da sessão, NÃO versionados; leem os mesmos eventos) são o instrumento do que está rotulado "rodadas" abaixo. É medição minha, reproduzível por quem reescrever o agrupamento; não sustenta nada além deste parecer.

A lacuna não está na reprodução; está na unidade. O pré-registro fixou `limiar = ceil(0,005 × 3430) = 18 transições` e o próprio resultado.md §3.5 admite que "1 transição = 1 ordem de despertar" é falso em B. Ela também superestima A e subestima o peso do bloqueio.

## Achados

**[não-verificado: script fora do repositório]** Números de rodadas e de horas deste documento (2161/1728 rodadas; B 15/7/6 de 195; A 42 de 2161 e 6 de 81; 953/2161 e 246; horas 30 812, 47,66% e 26,89%; 38,8% sem as cinco tarefas) vêm de `rounds.js` (sha256 `64b51730151a5fbb66766f571cd28ea358be44655a18a0c97d07452fe8212ef1`), `hrs.js` (`772f30653b9ab27d78bbc5d440c9492b2c1819097e90df71e376e637cd300020`) e `elig.js` (`7643216306ce37ae89411a83b4fb6bb94cea17f14d0f836eb0c17f8f7da96cf4`), em `C:UsersguilhAppDataLocalTempc272`, não versionados: nem `FONTES-E-ESCRITA.md` nem o schema de revisões admitem anexo de código a parecer. Por AGENTS.md §2.4 não sustentam nada até alguém versionar o script; o que sustenta os vereditos sem eles é o que o cientista publicou (A 42 teto; B 195 transições, 169 em ≤300 s) e a leitura de `tarefas.js`. Divergência 44 × 42: `rounds.js` conta as devoluções com `crit_fechou_sem_bloq=true` (44) e não filtra `repasse=true`; `elig.js` filtra os dois e dá 42 (o valor usado aqui e igual a `A.elegiveis` de `medicao_t272.json`; as 2 a mais têm fechamento do crítico sem bloqueante mas sem sinal de repasse).


1. **maior** — **B está "SUSTENTA COM GUARDA" por ganho medido em transições (195) que, em rodadas de agente, vira 7 a 15.** Rodada = corrida de eventos consecutivos do mesmo ator (linhagem sem `-sK`) com intervalo ≤ G entre eles. G = 300 s: 3430 transições = 2161 rodadas (1,59 transição por rodada); G = 900 s: 1728 rodadas. Dos 195 pares `contexto_pronto → reivindicada` do mesmo ator depois de 25/ago, o `reivindicada` fica numa rodada **separada** da de `executando` em 15 (G = 300), 7 (G = 900) e 6 (G = 3600); só nesses o passo de claim custa uma invocação. Limiar equivalente (0,5%): 11 rodadas (G = 300) ou 9 (G = 900). B atinge o limiar com G = 300 e **não** com G = 900. O que resta de B é de outra natureza: o defeito OP-935/OP-937 (lease de 5 min vencida; 56 de 294 depois de 25/ago, 1 de 31 desde 14/out; T-262#6 é o único bloqueio por TTL, leitura do próprio cientista) e o pré-registro que só pode ser escrito depois de `executando` (vivido em T-272). Isso justifica a tarefa como **correção de defeito**, não como simplificação medida. Menor conserto: reescrever o veredito de B para "sustenta como correção de OP-935/OP-937; ganho de simplificação 7 a 15 rodadas, no limiar ou abaixo conforme G"; T-273 (criada com o critério de morte do cientista) segue válida.
2. **maior** — **Explicação rival de B não excluída: elevar `CLAIM_TTL_MS` (5 min, `tarefas.js:30`) ou permitir renovar a lease de reivindicação antes de `executando`.** Resolve OP-935/OP-937 sem tocar `exigirSeparacao` nem migrar as três guardas (`montou !== ator`, `julgadoresDaEntrega`, lease única). A aresta nova também **não remove** a lease de 5 min: `devolvida → reivindicada` (conserto) continua usando-a (`tarefas.js:1324`, 1468), então o defeito persiste nesse caminho. Menor conserto: T-273 deve comparar a aresta com a alternativa de TTL/renovação antes de implementar. Não bloqueia: o cientista rotula o que é leitura.
3. **maior** — **O ganho de A (42) é teto, e a faixa "21 a 42" ainda é larga; mas em rodadas A pesa mais do que o cientista lê.** (i) Teto: o repasse do integrador é identificado por regex (`rc-t-?\d+|achado|parecer`) no motivo da devolução e pelo fechamento do crítico; 41 dos 42 citam `RC-T-NNN` no motivo completo, mas citar não é repassar. Em T-268#10 (uma das devoluções recentes que li), o item (2) é defeito do integrador que não está no parecer: busquei `80 primos|ate 80|até 80` no RC-T-268 (1 arquivo, `node` com `RegExp`, 0 ocorrências; controle positivo: o padrão `z=4|4[.,]151|SE de cadeia` reencontrou o achado no RC-T-264). Aí a aresta A não evitaria a rodada do integrador. (ii) Peso: nas tarefas T-258..T-271 (14 tarefas, 81 rodadas com G = 300), tarefa sem devolução custa 4 rodadas (9 transições) e tarefa com devolução 7 ou 8 rodadas (15 transições); as 7 devoluções do período (T-264..T-270) formam laços de 6 transições e 3 rodadas, e 6 delas estão na lista de 42. A tira de uma rodada do integrador por devolução elegível: no máximo 6 de 81 rodadas (7,4%) nesse período, contra 42 de 2161 (1,9%) no histórico inteiro. Conclusão: o veredito A mantém, com o escopo "teto de 42 = 1,9% das rodadas (2,4% com G = 900), 6 de 14 tarefas recentes; mínimo desconhecido".
4. **menor** — **Limiar e métrica.** 18 transições (0,5%) é escolha pré-registrada, defensável porque anterior ao dado; o problema é a métrica (achados 1 e 3). Em rodadas, G é parâmetro e os vereditos reagem a ele: A mantém em G = 300 e 900 (42 de 2161 = 1,94%; 42 de 1728 = 2,43%); B muda como no achado 1. C, D, E, F e G não mudam: C é −5 em transições e continuaria negativo; D e E ficam abaixo do limiar também em passos manuais (D1 pós-hoc: 16 réplicas + 1 omissão = 17 < 18); F e G dependem de classificador, não de unidade.
5. **menor** — **Achado lateral: sustentado no que diz, mas sensível a era e a método.** Reproduzi 41,84%/29,88% com o script do cientista. Refiz a conta por conta própria: 199 concluídas, 30 812 h (contra 27 728 h: o script dele perde o intervalo que termina num evento `tarefa.reescopo`), `bloqueada` = 47,7% e `criada` = 26,9%. Cinco tarefas (T-080, T-082, T-072, T-089, T-119) são 32% das horas bloqueadas e 15% do total; sem elas, `bloqueada` = 38,8%. Por era: T-1..120 `bloqueada` 58,1%; T-121..200 37,6%, com `criada` 49,7% (fila, não bloqueio); T-201..271: 8 de 60 concluídas passaram por `bloqueada`, 1517 h no total. Horas de relógio não são trabalho de agente; em rodadas, as 96 tarefas que passaram por `bloqueada` têm 953 de 2161 (44,1%) e as rodadas que entram em ou saem de `bloqueada` são 246 (11,4%), contra ≤ 42 de A e ≤ 15 de B. O achado muda a prioridade: o maior custo medido do fluxo está fora de A-G. Menor conserto no texto: dizer "relógio" em vez de "custo" e estratificar por era. Vai para OP-946.
6. **menor** — **E: a alternativa "exigir corpo antes de sair de `aberta`" já existe.** `planejar.js:236` recusa na triagem "sem secao 'Oportunidade' preenchida" (leitura de `research/ferramentas/planejar.js` com `grep` sem `-i`/`-F`); coerente com o cientista: 0 OPs aceitas com seção vazia, 2 abertas, e as 7 outras encerradas ou recusadas (recusa e encerramento não passam pelo gate). O desenho "recusar na criação" quebra o fluxo dominante (89,81% preenchem depois); o gate na saída de `aberta` para `aceita` já está em vigor. Veredito E mantém, e a ressalva do §4.E ("`planejar.js` não está no bundle e não o executei") fica resolvida por esta leitura.
7. **menor** — **C: o cientista leu o texto certo; a justificativa "o código já permite" é verdadeira hoje, mas merecia a evidência.** O texto da candidata (tarefa.md) diz "o critico para em em_conformidade", isto é, acrescenta a passagem `em_revisao → em_conformidade` antes do `falhou` do integrador; o −5 é essa transição extra, e a leitura está correta. Não era "só fixar no papel": hoje o crítico fecha `em_revisao → falhou` em 8 casos medidos, 5 depois de 25/ago (`NEXT.em_revisao` inclui `falhou`, `tarefas.js:83`; `QUORUM_INSUFICIENTE`, linha 1036, não cobre `falhou`). A dúvida sobre quem fecha aparece em 3 bloqueios (T-050#12, T-066#9, T-200#10), e o último decorre de uma cópia antiga de `tarefas.js` (OP-783), não do código vivo; U = 3, abaixo de qualquer limiar. Veredito C mantém.
8. **menor** — **D1: o instrumento pré-registrado reprovou no controle positivo (não viu T-268 → OP-941), e o "NÃO SUSTENTA" é pela regra, não pela medição.** O cientista registra isso, e a medição pós-hoc (26/16/1) virou Z-101, criada por mim com o corpo. Mantém, com o rótulo "inconclusivo pela regra; 17 passos manuais de 43 < 18 na unidade pós-hoc".

Nenhum achado é `bloqueante`. Pergunta 9 (ausência/ineditismo): as ausências do resultado.md são sobre o repositório (0 devoluções de `em_revisao`; 0 ator diferente depois de 26/ago; 0 aceitas vazias); cada uma carrega o denominador (271 tarefas, 3430 transições, 942 OPs) e o controle positivo (325 transições `em_revisao → em_conformidade` visíveis) no resultado.md §1, e reproduzi as duas primeiras pelos meus scripts. Pergunta 10: o bundle excluiu os pareceres RC-T-* (manifesto); o efeito é que "crítico declarou sem bloqueante" é o texto do evento, não o do parecer; nas cinco devoluções recentes cujos pareceres abri, o parecer sustenta isso, e a lacuna do achado 3 nasce justamente dali.

## Explicação rival

Para A: o aumento de devoluções por tarefa (12/70, 23/79, 34/88 por tercil) pode vir de a barra de linguagem ter subido, não de faltar a aresta. A move o ato de devolver de um ator a outro, mas o integrador continua dono do item 7 (linguagem) e acha o que o crítico deixar; o ganho aparece só quando ele repassa o mesmo achado. Não excluída; o critério de morte de T-274 (queda de 30% na taxa) mede exatamente isso.

Para B: elevar o TTL (achado 2). Não excluída.

Para o achado lateral: bloqueio longo é cauda de poucas tarefas antigas mais do que regime do fluxo (achado 5). Excluída em parte: os 246 cruzamentos de `bloqueada` em rodadas e as 8 tarefas recentes mostram que o regime existe, mas é menor do que as horas fazem crer.

## O que não caiu

- Reprodução: os cinco scripts reproduzem as saídas; o pré-registro recusa alteração.
- A "SUSTENTA COM GUARDA" (direção): mantida em G = 300 e 900, com mais peso em rodadas nas tarefas recentes.
- A leitura das guardas de B (`tarefas.js:986-991` só no ramo `reivindicada`; 19 de 214 com ator diferente, todos entre 25 e 26/ago).
- C, D1, D2, E, F, G: não sustentam, por razões independentes da unidade; G fica a 1,17 ponto do limiar com o classificador v1, e o cientista declara a instabilidade (28% a 81%).
- A correção dos números do arquiteto (264/39 era comparação errada para B; 73 arquivos não reproduz; só T-262#6 é lease de 5 min).
- A estrutura do resultado.md: rótulos [medição]/[leitura]/[juízo]/[hipótese] presentes, e não vi afirmação de fato do repositório sem comando.

## Oportunidades

- OP-946 (bloqueios, com a medida em rodadas e a estratificação por era) criada por mim a partir da proposta 5 do executor.
- OP-945 (re-teste de G com codificação pré-registrada) criada por mim.
- Z-101 (frequência 26/16/1 de OP aceita sem passagem; completa Z-100) criada na zeladoria porque o título nomeia só `tarefas.js`.
- T-273 (aresta B) e T-274 (aresta A) criadas pela confirmação; os achados 1 a 3 pedem ao executor de cada uma que leia este parecer antes de implementar.

## research/tarefas/T-272/outbox/resultado.md

---
id: RES-T-272
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-272
ator: cientifico-T272-s1
bundle_id: bundle:efa58395-f5ac-4ee8-96d2-b3ae71e3819a
criado_em: 2026-10-26
atualizado_em: 2026-10-27
---

# RES-T-272 — Custo e falhas do fluxo nas 271 tarefas anteriores a T-272, e parecer por candidata A-G

**Estado de execução: `passou`.** O critério de morte da tarefa (nenhuma candidata sustentada) não disparou: duas candidatas (A e B) atingem o limiar pré-registrado de ganho e não têm risco sem guarda às quatro condições de `AGENTS.md` §2.5. `passou` significa só que a execução satisfez o critério pré-registrado; não prova que a mudança proposta é boa, e o parecer de mérito é do `revisor-critico`. **Rigor: R2** (população inteira do repositório, um instrumento, uma escala; sem modelo nulo, pois não há estatística candidata). Autor intelectual das ideias e da pergunta: Guilherme Farias Lima; o que segue são medições e pareceres de execução.

## 0. Resumo em uma tabela

Rótulos: **[medição]** saiu de script versionado nesta outbox; **[leitura]** veio de ler `tarefas.js` ou um papel do bundle, sem rodar; **[juízo]** é meu; **[hipótese]** não medida. `limiar_material` = `ceil(0,005 × 3430)` = **18** transições (regra pré-registrada).

| cand. | veredito (regra pré-registrada, lida de forma conservadora) | ganho medido | risco às condições 1-4 e à separação |
|---|---|---|---|
| A critico devolve | **SUSTENTA COM GUARDA** (fraca) | **teto 42, mínimo desconhecido** (1,22% das transições no teto): o repasse é identificado por regex sobre o motivo (citar não é repassar) e o intervalo 21-42 depende de um classificador instável (§5) | exige abrir duas guardas de `exigirSeparacao`; sem guarda nomeada seria R3/R5 |
| B contexto_pronto→executando | **CORREÇÃO DE DEFEITO OP-935/OP-937, não simplificação medida**; rival não excluído | 195 transições de registro, mas 169 de 214 pares caem em ≤ 300 s (mesma sessão): só ≈ 45 podem ser invocação separada | rival: elevar `CLAIM_TTL_MS` ou renovar a lease antes de `executando`; a aresta não remove a lease de 5 min de `devolvida→reivindicada`. A guarda `montou !== ator` teria de migrar (R5) |
| C critico para em em_conformidade | **NÃO SUSTENTA (ganho)** | U = −5 (acrescenta uma transição e um ator por caso) | sem risco às condições; custo líquido positivo |
| D1 `create --origem` move a OP | **NÃO SUSTENTA** pela regra (U = 1 < 5); medida pós-hoc aponta 16 réplicas manuais + 1 omissão | ver §4.D | sem risco; já tem portador (Z-100) |
| D2 prazo/triagem das aceitas | **NÃO SUSTENTA** | U = 0 por construção | cria rito, não remove passo |
| E `criar` recusa corpo vazio | **NÃO SUSTENTA** | 2 OPs vazias em estado vivo (aberta); 7 das 9 vazias já estão encerradas ou recusadas | recusar na criação quebraria o fluxo dominante (89,81% das OPs têm o corpo preenchido depois) |
| F hash LF no `montar-contexto` | **NÃO SUSTENTA** (mecânica atinge, o construto não) | 18 tarefas com `refresh`/`HASH_MISMATCH`; só 4 com CRLF no mesmo motivo; 2 desde a data de OP-936 | R1 se o pino deixar de bater com checkout limpo |
| G checklist de entrega | **NÃO SUSTENTA** pela regra (38,83% < 40%) | 40 devoluções em classes mapeáveis; classificador instável (28% a 81%) | sem risco às condições; duplica norma existente |

**Nota de reentrega (devolução formal de integrador-T272-s1):** os números de rodadas do parecer RC-T-272 (2161/1728 etc.) vêm de scripts do crítico fora do repositório; não os cito como fato meu. Os dois vereditos A e B foram reescritos acima; C a G e o pré-registro não mudaram.

**Números do arquiteto que divergiram** (detalhe em §2): (i) "264 mesmo ator / 39 diferente" compara todas as 303 reivindicações posteriores a 2026-08-25, inclusive as 89 de conserto; para a decisão de B o par certo é `contexto_pronto → reivindicada` (214): 195 iguais, 19 diferentes, **todas as 19 em 25-26/ago, nenhuma depois**; (ii) "bloqueios citando lease: T-098, T-104 (3x), T-159, T-262": só T-262 é a lease de 5 min de reivindicação; (iii) "73 arquivos com HASH_MISMATCH ou CRLF" não reproduz: 85 no escopo declarado aqui; (iv) as contagens por classe de motivo ("~50/~24/~17") só reproduzem em um caso (50 = rótulo múltiplo de linguagem).

## 1. Pré-registro e instrumento

- **Pré-registro** escrito em `executando`, antes de existir o script e antes de eu ler qualquer motivo de evento: `outbox/tabelas/pre-registro.txt` (sha256 LF `5362856b77bf69b5874fe774897080f26fc972338a5288c0beb62329dfff5cbd`) e `outbox/tabelas/pre-registro-regras.json` (sha256 LF `20f61dfda01358b6533a82f871d5051801a2d59f67e9377dca697bed3e5d4e61`; classes, regex, unidade de ganho, limiar e regra de decisão por candidata). Convenção: LF, 0 CR nos dois (`grep -c` de CR = 0). O script recusa rodar (exit 3) se os dois digests mudarem. A ordem de escrita está em mtime (`ls -l --time-style=full-iso`, horário local UTC-3: regras 21:15:16, pré-registro 21:15:37, script depois) e não é prova externa: nenhum commit foi feito por mim.
- **Honestidade sobre o que eu já sabia:** o resumo do arquiteto em `tarefa.md` (contagens de classes) era conhecido; o pré-registro o declara.
- **Ordem de execução imposta pelo TTL:** `executando` foi registrado às 00:11:28Z, antes do pré-registro (≈00:15Z). O protocolo manda pré-registrar antes de `executando` (OP-937); a lease de 5 min não deixa. É o mesmo defeito de OP-935/OP-937, vivido aqui, e é um dado a favor de B.
- **Motor:** `node v26.7.0`, `fs` + `RegExp`; nenhum `grep`. Scripts (todos somente leitura): `outbox/codigo/medir_fluxo_t272.js` (pré-registrado), `medir_poshoc_t272.js` e `medir_bloqueios_t272.js` (pós-hoc/exploratórios, rodados depois de ver a saída do primeiro), `reproduz_preliminar_t272.js`, `delta_cp_reiv_t272.js`. Comando e saída de cada um: ver cabeçalho do script e `outbox/tabelas/saida_*.txt`.
- **Denominador** (`saida_medir_fluxo.txt`, cabeçalho): 271 tarefas (T-272 excluída), 4928 arquivos lidos, 0 ilegíveis, 271 `tarefa.criada` + 3430 `tarefa.transicao` + 14 `tarefa.reescopo`, 942 OPs, evento mais recente 2026-10-26T23:16:12Z, digest dos caminhos lidos `820cbb11…5077`. **Declaração de escopo:** os dados foram lidos do disco, não do bundle (corpus demais para congelar); duas corridas com o mesmo digest de caminhos deram os mesmos números.
- **Controles positivos** (10 de 10 passaram; `medicao_t272.json`, `controles`): 6 sentenças sintéticas reencontram a classe esperada; 103 devoluções visíveis; **325 transições `em_revisao → em_conformidade` visíveis** (por isso "0 devoluções a partir de `em_revisao`" não é instrumento cego); sequências contíguas em 271 de 271 tarefas; `NEXT` lido de `tarefas.js` contém `em_conformidade → devolvida`. Cadeia de estados: 0 violações em 3430 transições.
- **Linhagem:** estrita (regra no JSON). `-sK` de rótulo `papel-Tnnn-sK` e `sub-agente-N-x` não criam ator novo. Efeito medido: dos 295 pares `contexto_pronto → reivindicada`, 195 têm o mesmo rótulo bruto e **195 a mesma linhagem estrita** (o sufixo não mudou nenhuma conta); a regra grossa (primeiro segmento) dá 203 no total e 195 depois de 25/ago.

## 2. Os números do arquiteto, um a um

| preliminar | reproduzido | comando | nota |
|---|---|---|---|
| 271 tarefas, 3430 transições | **igual** | `medir_fluxo_t272.js` | |
| mediana 10 transições, 32,18 h "por tarefa fechada" | **igual, com "fechada" = concluída ou falhou (227)** | `reproduz_preliminar_t272.js` | concluídas (199): 10 e 31,18 h; as três terminais (264): 9 e 36,80 h. O arquiteto não disse que `cancelada` ficou fora |
| 103 devoluções, todas de `em_conformidade`, 0 do crítico | **igual** | `medir_fluxo_t272.js` | `NEXT.em_revisao` não tem `devolvida` ([leitura] `tarefas.js:83-84`; saída em `tabelas/next_tarefas_js.txt`) |
| classes ~50 / ~24 / ~17 | **diverge** | ver §3 | meu rótulo múltiplo de linguagem = 50; hash/bundle 14; cabeçalho 26 (primário) |
| T-200+: 32 de 34 citam RC/achado | **igual** (regex ampla `rc-t-?\d+\|achado\|parecer`) | idem | o fechamento do crítico declara "sem bloqueante" em parte deles, ver A |
| 1437 de 3430 de montagem/reivindicação | **igual** com o conjunto {contexto_pendente, montando_contexto, contexto_pronto, reivindicada} (41,90%) | idem | com `executando` junto, 1823 |
| contexto_pronto→reivindicada: 264 mesmo / 39 diferente | **igual na definição do arquiteto; errado para B** | `reproduz_preliminar_t272.js` | ele comparou 303 reivindicações (214 vindas de `contexto_pronto` + 89 de `devolvida`) com o último signatário de `contexto_pronto`. Para B só valem as 214: 195 / 19, as 19 em 25-26/ago |
| reivindicada→executando: 294 casos, 56 > 5 min | **igual** | `medir_fluxo_t272.js` | no total de 386 são 107 (27,72%); por mês: ago 74 de 138, set 30 de 127, out 3 de 121; desde 14/out, **1 de 31** |
| bloqueios por lease: T-098, T-104 (3x), T-159, T-262 | **diverge** | `medir_fluxo_t272.js`; contexto lido em `outbox/tabelas/saida_poshoc.txt` e no §4.B | 7 eventos em 5 tarefas casam `lease\|claim_lease\|token`; por leitura do contexto, só **T-262#6** é a lease de 5 min |
| `falhou`: crítico 1, integrador 5, legados 22 | **igual como rótulo** | idem | por estado de origem: 20 de `em_conformidade`, 8 de `em_revisao` |
| 222 OPs aceitas, todas > 14 d, mediana 56 d | 222; mínimo 23,02 d; mediana 57,02 d | idem | idade desde `criado_em`/`atualizado_em`, **não desde o aceite**, que o front matter não guarda; a diferença de 1 d é o relógio da corrida |
| 9 OPs com seção vazia | **igual** | idem | 4 encerradas, 3 recusadas, 2 abertas, 0 aceitas |
| 73 arquivos com HASH_MISMATCH/CRLF | **não reproduz** (85) | idem | 54 eventos + 31 OPs + 0 `tarefa.md`; HASH_MISMATCH em 17, CRLF em 70; o escopo do 73 não está declarado |

## 3. Onde o fluxo gasta passos e horas

Tudo em `tabelas/medicao_t272.json` e `medicao_poshoc_t272.json` (as chaves citadas entre crases).

1. **Devoluções** (`devolucoes`): 103 em 69 tarefas, de 213 que chegaram a `em_conformidade` (32,4%). Um laço de devolução (da devolução ao próximo `em_conformidade`) leva mediana **5 transições e 0,81 h** (p90 16,62 h; n = 102). A fração de tarefas com devolução por tarefa que entregou **sobe** por tercil de id: 12/70 (T≤91), 23/79 (T≤181), 34/88 (T>181) [`G.taxa_tarefas_com_devolucao...`]. Sete retrocessos legados `em_conformidade → resultado_entregue`, anteriores à aresta `devolvida` (T-070).
2. **Montagem e reivindicação**: 1437 de 3430 transições (41,90%) chegam em um desses quatro estados; depois de 25/ago, 1022 de 2522 (40,52%).
3. **Bloqueios** (`medir_bloqueios_t272.js`, `saida_bloqueios.txt`; exploratório): **96 das 271 tarefas passaram por `bloqueada` e carregam 1448 das 3430 transições (42,22%)**; são 138 entradas (4,02% das transições), 62 delas vindas de `montando_contexto` e 46 de `em_revisao`; 101 saídas voltam a `contexto_pendente`, 32 vão a `cancelada`.
4. **Horas** (`P4_horas_em_tarefas_concluidas`, exploratório; 199 concluídas, 27 728 h de relógio somadas, mediana 30,57 h por tarefa): `bloqueada` 41,84% das horas (50 tarefas; mediana 33,9 h; p90 787 h), `criada` (fila antes do primeiro passo) 29,88%, `contexto_pendente` 11,54%, `em_conformidade` 6,70%, `executando` 2,16%, `contexto_pronto` 2,05%, `reivindicada` 0,91%, `devolvida` 0,70%. As candidatas A-G mexem em estados que somam, juntas, menos de 12% das horas; **a maior parcela de relógio e de transições está fora de A-G** e vira oportunidade (§7), não parecer.
5. **Unidade de ganho: limite declarado.** O pré-registro assume "1 transição = 1 ordem de despertar" **[hipótese]**. Para B ela é falsa em parte: dos 214 pares `contexto_pronto → reivindicada`, 162 caem em até 60 s e 169 em até 300 s (mediana 8,4 s; `saida_delta_cp_reiv.txt`); 33 passam de 1 h. Em B o ganho é de passos de registro e de exposição a falha de TTL, e só ≈ 45 casos têm intervalo para ser invocação separada. Em A a ordem do integrador é de outro ator (garantido por `exigirSeparacao`), então A conta ordens reais.

## 4. Parecer por candidata

### A. Aresta `em_revisao → devolvida` para o crítico devolver ajuste de achado próprio

- **Regra pré-registrada:** elegível = devolução de `em_conformidade` cujo motivo casa `rc-t-?\d+|achado|parecer` **e** cujo último fechamento do crítico (`em_revisao → em_conformidade`) declara sem bloqueante. U = elegíveis × 1. Limiar 18.
- **Medido:** 97 das 103 devoluções casam o sinalizador de repasse; **42** têm o fechamento do crítico sem bloqueante (39 depois de 25/ago); 55 casam o repasse mas o fechamento do crítico não declara ausência de bloqueante (parecer `maior` ou texto sem a fórmula). U = 42 ≥ 18. Em 16 dos 42 o fechamento do crítico usa a palavra "menor". Em 4 dos 42 o ator do fechamento e o da devolução têm a mesma linhagem estrita (rótulos antigos `agente-N`).
- **Sensibilidade (pós-hoc):** dos 42, 21 têm classe primária fora de {HASH_BUNDLE, CABECALHO_HISTORICO, PROCESSO_ESTADO}, defeitos de rito que o crítico não confere. Com isso U_estrito = 21 (0,61% das transições), ainda ≥ 18. Com a v2 do classificador (motivo cortado em 240 caracteres) seria 41; o classificador não decide bem entre elas (§5), então o intervalo honesto é **21 a 42**.
- **Risco, por leitura de `tarefas.js` do bundle:** (a) `NEXT.em_revisao = {em_conformidade, falhou, cancelada, bloqueada}` não tem `devolvida` (saída em `tabelas/next_tarefas_js.txt`); (b) `exigirSeparacao` recusa `devolvida` a quem julgou o mérito com `QUORUM_INSUFICIENTE` (linha 1036: "ator julgou o merito ... nao pode tambem julgar o rito"); (c) recusa `em_revisao` a quem devolveu em qualquer volta (linha 1065, OP-220). A aresta exige relaxar (b) e decidir (c). Sem guarda, o crítico passaria a exercer `return_for_formal_fix`, que `revisor-integrador.md` §7 reserva ao integrador, e a condição 4 ("integrador distinto do crítico") perderia o sentido operacional. **Guarda nomeada que mantém R3/R4/R5:** (i) a aresta só sai de `em_revisao` e só pelo ator que a abriu; (ii) o motivo cita o `RC-T-NNN` e o menor conserto escrito nele (o crítico não pode pedir experimento novo, `revisor-critico.md` §10); (iii) `concluida` continua exigindo integrador ≠ crítico ≠ executor, e o integrador continua passando por `em_conformidade` mesmo depois do conserto (a aresta não dispensa a conformidade); (iv) a regra (c) fica para devolução do integrador e a do crítico é decidida em teste, não em prosa.
- **Ganho que não aparece na conta:** o integrador de 21 desses 42 devolve por rito (cabeçalho, hash), que o crítico não pega; o laço de devolução continua com 5 transições. O ganho de A é **uma ordem do integrador por caso elegível**, não o laço inteiro.
- **Veredito: SUSTENTA COM GUARDA, de baixa margem. 42 é teto, não ganho; o mínimo é desconhecido** (citar o parecer no motivo, por regex, não prova que o integrador repassou o achado; o intervalo 21-42 depende do classificador que o §5 chama instável). Tarefa de implementação em `propostas.md`, com critério de morte. A mudança toca `tarefas.js` (ferramenta) e `revisor-critico.md` (norma nível 2, `DEC-010`).

### B. `contexto_pronto → executando` direto, com lease de 4 h no mesmo ato

- **Regra:** elegível = par `contexto_pronto → reivindicada` depois de 25/ago com a mesma linhagem estrita. U = elegíveis. Limiar 18.
- **Medido:** U = **195** (de 214) = 5,69% das transições. Os outros 19 pares têm ator de linhagem diferente e **todos caem entre 2026-08-25T00:48Z e 2026-08-26T14:48Z** (`B_ator_diferente_pos_montador_lista`); depois de 26/ago, 0. O motivo é código: `exigirSeparacao`, ramo `reivindicada` ([leitura] linhas 986-991) lança `SEPARACAO_VIOLADA` se `montou !== ator`. Portanto o texto "reivindicada fica para ator diferente" não descreve nenhum caso permitido hoje.
- **Falhas que B tocaria:** 56 de 294 `reivindicada → executando` depois de 25/ago ultrapassam os 5 min (19,05%), 1 de 31 desde 14/out; saídas de `reivindicada` em 396 transições: 386 `executando`, 10 `bloqueada`. **A única dessas 10 que é a lease de 5 min é T-262#6** (OP-935); T-104#6 trata da lease de execução do agente-3; T-104#9 e #12, T-098#4, T-159#9 e T-230#9 só contêm a palavra (leitura do contexto em `saida_poshoc.txt` e no pré-registro; comando `leasectx.js` do scratchpad, não versionado: a leitura está resumida aqui e é **[leitura]**).
- **Risco, por leitura:** `requireClaimLease` (linha 481) e a renovação para 4 h (linhas 1466-1468) existem; B os funde em um ato. Três guardas a migrar: (i) a de `montou !== ator` do ramo `reivindicada`; (ii) o bloqueio a `julgadoresDaEntrega` (o ramo `executando` já o tem); (iii) lease única por tarefa (`acquireLease` de `lease.js`; o token na saída em linha própria, o que fecha OP-935). Sem (i), qualquer ator tomaria um bundle montado por outro: reabriria a separação que a aposentadoria do montador trocou por prova escrita (`PAPEIS.md` §8), e é R5. Com as três, nenhuma das quatro condições é tocada.
- **Efeito de B sobre OP-935 e OP-937:** com a lease de 4 h na entrada, o pré-registro pode ser escrito em `contexto_pronto`, antes de `executando`, que é a ordem que o protocolo pede. Hoje isso é impossível dentro de 5 min (vivido em T-272).
- **Veredito: correção de defeito OP-935/OP-937, não simplificação medida. Rival não excluído:** elevar `CLAIM_TTL_MS` ou renovar a lease antes de `executando` resolveria a janela de 5 min sem tocar a separação, e a aresta nova não remove a lease de 5 min de `devolvida → reivindicada`. Ganho na unidade certa: 195 transições de registro (a unidade pré-registrada), mas 169 de 214 pares em ≤ 300 s, então no máximo ≈ 45 invocações separadas (§3.5), e 1 bloqueio por TTL em 294 reivindicações pós-montador. **A comparação com o rival (TTL maior/renovação) é pré-condição declarada da tarefa de B.** Guardas, se a aresta for escolhida: as três do parágrafo de risco. Tempo de relógio: `contexto_pronto` + `reivindicada` somam 2,96% das horas das concluídas, teto do que B devolveria.

### C. Crítico para em `em_conformidade`; integrador fecha `falhou --por-criterio-de-morte`

- **Medido:** 28 `falhou`: 20 de `em_conformidade`, 8 de `em_revisao` (5 depois de 25/ago com `por_criterio_de_morte: sim` no evento; `P7_C_falhou`); nos 8, o ator que abriu `em_revisao` é o que fechou em 7 (T-169: abriu agente-2, fechou agente-3). 26 dos 28 trazem `por_criterio_de_morte: sim`, 2 trazem `--oportunidade`.
- **Regra:** U_C = −(fechamentos de `em_revisao → falhou` por critério de morte depois de 25/ago) = **−5**. A mudança acrescenta uma transição e um ator por caso, para fechar uma tarefa que não será integrada. A parte "bloqueios que citam falhou ou critério de morte" da regra pré-registrada dá 37 eventos em 34 tarefas e **não discrimina**: casa qualquer bloqueio de montagem que cite o critério de morte (amostra em `saida_medir_fluxo.txt`); só 3 bloqueios (T-050#12, T-066#9, T-200#10) falam de quem pode fechar `falhou`. O instrumento da cláusula era largo demais, e a cláusula de U decide sozinha.
- **Risco:** nenhum às condições 1-4 (`falhou` não promove). O desenho `NEXT.em_revisao.add("falhou")` tem comentário em `tarefas.js:83-84` ("Merito reprovado encerra na hora"). T-200#10 cita uma OP-783 sobre o crítico não conseguir fechar `em_revisao → falhou`; essa OP não está no bundle e **não foi conferida**.
- **Veredito: NÃO SUSTENTA (ganho).** Fixar no papel o que o código já permite não precisa dessa mudança.

### D. `tarefas.js create --origem OP-NNN` move a OP e recusa OP aberta (D1); prazo/triagem para as aceitas (D2)

- **D2 (regra pré-registrada, U = 0):** **NÃO SUSTENTA** como simplificação: acrescenta rito. Para o registro: 222 aceitas; idade desde `criado_em` mínima 23,02 d, mediana 57,02 d, máxima 76,02 d; 222 acima de 14 d (`OPs.aceitas`). Não se mede a causa de falha que o estoque produz.
- **D1, regra pré-registrada:** elegível = tarefa cuja OP de origem está hoje em `aberta` ou `aceita`. Resultado **1** (T-033 → OP-020, `aceita`), limiar 5: **NÃO atinge**. O detector pré-registrado só via a frase "Oportunidade de origem" (34 tarefas) e **não via T-268 → OP-941**, o caso de Z-100: o controle positivo que eu não tinha pré-registrado reprovou. Isso é falha do instrumento, registrada.
- **D1, medida pós-hoc** (`P10_D_v4_aceite`; detector com título "(OP-NNN)" e "Origem: OP-NNN", 43 tarefas; classificador do aceite validado por 3 controles: OP-941 sem registro, OP-598 por ferramenta, OP-669 replicado à mão): **26** pela ferramenta (`planejar.js` grava aceite e `em_tarefa`), **16 em que o planejador decidiu e replicou o `em_tarefa` à mão** (todas desde 2026-09-08, a primeira T-173 → OP-669: o log da OP diz "a criacao usou tarefas.js create ... que planejar.js --criar nao permite"), **1 sem registro de aceite (T-268 → OP-941)**. A frequência que Z-100 diz não ter medido: 1 em 43 sem decisão, 16 em 43 com réplica manual.
- **Risco:** nenhum às condições 1-4 se a recusa de OP `aberta` for mantida (o aceite continua sendo decisão do planejador, `planejador.md` §3).
- **Veredito:** **NÃO SUSTENTA** pela regra pré-registrada. A medição pós-hoc não altera o veredito (regra: vale o mais conservador dos dois), mas é evidência nova para Z-100, e vai como oportunidade (§7).

### E. `oportunidades.js criar` recusa corpo vazio

- **Medido:** 942 OPs; 9 com a seção `## Oportunidade` vazia, **2 em estado vivo** (`aberta`: OP-900, OP-902), 4 encerradas e 3 recusadas; 0 aceitas. 2 OPs sem a seção. Controle: 931 OPs têm a seção não vazia. U_E = 2 < 5.
- **Desenho [leitura]:** `createOpportunity` (`oportunidades.js`, comentários das linhas 139-141) grava o esqueleto quando `secoes` não vem; os placeholders do template ficam nas seções. Pós-hoc, **846 de 942 OPs (89,81%)** têm no `.log.md` uma linha posterior de preenchimento do corpo (`P11`): criar e preencher em dois passos é o fluxo dominante. O mesmo comentário diz que `planejar.triar` recusa OP sem a seção preenchida; `planejar.js` não está no bundle e **não o executei**.
- **Veredito: NÃO SUSTENTA (ganho).** Recusar na criação quebraria o fluxo que 9 de 10 OPs seguem.

### F. Hash de saída do `montar-contexto` normalizado em LF (OP-936)

- **Regra pré-registrada:** tarefas com transição cujo motivo casa `hash_mismatch|crlf|refresh` ≥ 10 **e** citam CRLF em ≥ 5. Resultado: **33 e 22**: a regra, mecanicamente, atinge.
- **O construto não é medido por essa regra.** Amostra de 14 motivos com "crlf" (`crlfctx.js` do scratchpad, não versionado; descrição aqui): a maioria é relato de verificação feita ("diff vazio apos normalizar crlf", "LF, zero CR"), não volta perdida. Medida de construto (pós-hoc, `P8b`): só `refresh` ou `HASH_MISMATCH` no motivo, **18 tarefas, 23 transições**; com CRLF no mesmo motivo, **4 tarefas**; desde 2026-10-14 (data de OP-936), 2 tarefas. 4 < 5.
- **[leitura]** `OP-936` diz que o `build` já hasheia a saída em LF (OP-437); a perda é o pino do manifesto calculado por `sha256sum` do arquivo CRLF. `agente-cientifico.md` §6 já manda pino LF para artefato novo. O remédio de F, como escrito, é o que o `build` já faz; o que falta é `plan` imprimir o digest LF ou o papel dizer isso em uma linha, que `OP-936` já registra como custo de uma linha.
- **Risco R1:** o pino precisa continuar batendo com os bytes de um checkout limpo (`.gitattributes eol=lf`).
- **Veredito: NÃO SUSTENTA.** A regra mecânica e o construto divergem; decidi pelo mais conservador e o declaro aqui. Se a regra mecânica valesse sozinha, F estaria sustentada por contar menções a CRLF que não são falha.

### G. Checklist de entrega no papel `agente-cientifico`

- **Regra:** devoluções em classes mapeadas ≥ 18, ≥ 40% das devoluções, ≥ 3 classes cada uma em ≥ 3 tarefas.
- **Medido (v1):** U_G = 40 de 103 (**38,83%**): 3 das 3 condições só falham na porcentagem, por 1,17 ponto. Quatro classes têm ≥ 3 tarefas (LINGUAGEM_EXCEDE 17 tarefas e 12 executores de linhagem estrita distintos; PREREG_POSHOC_CONSTRUCAO 11 e 6; AUSENCIA_DENOMINADOR_CONTROLE 6 e 4; CONTA_IDENTIDADE 3 e 3). FONTE_NUMERO_COMANDO e JUIZO_MARCADOR têm 0 como classe primária (sombreadas por classes de prioridade maior; como rótulo múltiplo, 15 e 4).
- **Sensibilidade ao classificador (pós-hoc, `P1`):** a parcela de G é **38,83%** (v1 primária), **80,58%** (v1, qualquer rótulo) e **28,16%** (v2: motivo cortado em 240 caracteres). Um número que varia de 28% a 81% por escolha de classificador não separa.
- **Leitura manual da coorte T-200+ (34 devoluções; [juízo], `tabelas/codificacao_manual_T200mais.tsv`):** 11 "texto excede o medido", 4 pós-hoc/pré-registro, 4 profundidade de leitura/ausência (AGENTS §2.11), 3 por construção, 3 juízo não marcado, 3 fato do repositório sem comando (§2.10), 2 conta/número, 2 citar o que já existe, 2 fora do checklist. 32 de 34 mapeáveis. É codificação minha, não regenerável por script, e não decide.
- **Contra, e a favor, sem decidir:** cada item já está em `AGENTS.md` §2.10/§2.11 ou no papel do integrador (item 7); um checklist só ajuda se o defeito vem do custo de achar a regra, e não do descumprimento **[juízo]**. A favor: a fração de tarefas com devolução por tarefa entregue sobe por tercil (12/70, 23/79, 34/88), e na coorte T-200+ as classes de rito (hash, cabeçalho) caíram (HASH_BUNDLE 12 → 1; CABECALHO_HISTORICO 14 → 6) enquanto as semânticas ficaram.
- **Risco:** nenhum às condições 1-4 (acrescenta conferência do executor); altera `agente-cientifico.md`, norma nível 2 com quórum de 3 linhagens (`DEC-010`).
- **Veredito: NÃO SUSTENTA** pela regra pré-registrada. Vai como oportunidade de re-teste com codificação pré-registrada, não como tarefa (§7).

## 5. As classes de motivo de devolução, com amostras e limites

Regras no JSON; amostras de cada classe (5 por classe, 15 em OUTRA, espaçadas pela ordem de tarefa) em `tabelas/amostras_classes.txt`; as 103 linhas em `tabelas/devolucoes.tsv`. Classe primária (v1, prioridade 1→10): CABECALHO_HISTORICO 26, LINGUAGEM_EXCEDE 20, HASH_BUNDLE 14, OUTRA 12, PROCESSO_ESTADO 11, PREREG_POSHOC_CONSTRUCAO 11, AUSENCIA_DENOMINADOR_CONTROLE 6, CONTA_IDENTIDADE 3, FONTE_NUMERO_COMANDO 0, JUIZO_MARCADOR 0. OUTRA = 11,65% (< 25%: o gatilho de refinamento do pré-registro não disparou).

**Defeito do classificador, achado na leitura das amostras:** o motivo de devolução do integrador costuma listar primeiro os itens que **passaram** ("sha256 conferem", "bundle ... itens 1-6 passam") e só depois o defeito. A regra de prioridade então atribui HASH_BUNDLE a uma devolução cujo defeito é linguagem (T-109#23, T-148#40 aparecem na amostra de HASH_BUNDLE). Cortar o motivo em 240 caracteres (v2, pós-hoc) piora: OUTRA sobe para 67 de 103 e a concordância de classe primária com a v1 é 37 de 103. Os dois classificadores são instrumentos grosseiros; só a leitura por item citado pelo integrador separa, e ela não é automatizável com regex neste corpus (49 de 103 motivos citam "item N", em redações diferentes).

**Consequência para as decisões:** as candidatas A, B e C não dependem da classe; D, E e F dependem pouco; **G depende inteira do classificador**, e é por isso que o veredito de G é o mais frágil.

## 6. Limitações, anomalias e o que não foi lido

1. **Corpus vivo.** Dados lidos do disco, não congelados por digest (§1). Duas corridas dão o mesmo digest de caminhos; uma terceira, depois de novas tarefas, vai diferir.
2. **Instrução do manifesto com um erro de referência:** o `manifesto-montagem.md` diz que a contagem de formatos de rótulo de ator está "em prova-contexto"; não está (foi um comando `node` em linha, na sessão, e o script de outbox não a repete). A contagem usada para desenhar a regra de linhagem foi um comando inline sobre os eventos (3380 eventos de qualquer tipo, com T-272 excluída, têm campo `ator` (comando inline repetido no fim da tarefa; a primeira contagem, 3382, incluía os eventos de T-272)); o script de outbox publica `eventos_transicao_sem_ator` = 64.
3. **A, B, C e F dependem de leitura de `tarefas.js`** (hash `93219dbb…ec7`, igual no bundle e no vivo). Não executei a máquina com `--dry-run` nas arestas propostas: elas não existem.
4. **Pareceres RC-T-\* não foram lidos** (excluídos do bundle, motivo no manifesto): "o crítico declarou sem bloqueante" é o que o motivo do evento diz, não o que o parecer contém.
5. **Idade das OPs aceitas** é desde `criado_em`, não desde o aceite.
6. **Pós-hoc** (`medir_poshoc_t272.js`, `medir_bloqueios_t272.js`): classificador v2, detector de origem v2/v3/v4, horas por estado, bloqueios, F de construto, E em dois passos. Rodei o detector de passagem da OP **duas vezes**: a primeira versão (texto livre) deu 43 de 43 "com passagem" e **reprovou no controle** (contou OP-941, o caso de Z-100, como com passagem); foi descartada e substituída pela v3 e depois pela v4, ambas registradas na saída.
7. **Scripts do scratchpad não versionados:** `crlfctx.js` (contexto de "crlf" nos motivos) e `leasectx.js` (contexto de `lease`/`token` nos 7 bloqueios); o que deles entra neste resultado é **leitura**, rotulada, e os 7 e 14 eventos citados se reencontram pelo `medir_fluxo_t272.js`.
8. **Fora do escopo:** o parecer não avalia a conveniência de mudar normas de nível 3 (`AGENTS.md`); nenhuma candidata o pede.

## 7. Propostas

`outbox/propostas.md`: duas tarefas de implementação (A, B), cada uma com critério de morte, e três oportunidades (D1 com a frequência medida para Z-100; re-teste de G com codificação pré-registrada; bloqueios, que carregam 42,22% das transições e 41,84% das horas das concluídas). Quem cria é o revisor.

## 8. A estrutura abstrata deste resultado se aplica a outra frente?

**Sim.** Estrutura: medir o custo de um processo por log imutável e hash-encadeado, com regra de decisão por candidata fixada antes de ver o dado, controle positivo do instrumento e sensibilidade ao classificador. Frentes candidatas: a fila de zeladoria (`research/zeladoria/`), a fila de OPs (idade, bloqueio, duplicata) e o ciclo de labs. Custo real de testar: pequeno, um script de leitura por fila. Risco de falsa analogia: cada fila tem semântica de evento própria (a "transição" de OP é edição manual de front matter, não evento), e a unidade de ganho (transição = ordem) foi falsa até em B; transferir a regra sem medir a unidade repetiria o erro. Isto gera hipótese, não resultado.

## research/tarefas/T-272/outbox/propostas.md

---
id: PROP-T-272
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-26
atualizado_em: 2026-10-27
decidido_por: critico-T272-s1
decididas: 5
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

### tarefa: Corrigir OP-935/OP-937 (lease de 5 min): comparar TTL maior ou renovacao antes de executando com a aresta contexto_pronto para executando
- decidido_por: critico-T272-s1
- objetivo: primeiro comparar, com medicao, o rival (elevar CLAIM_TTL_MS ou renovar a lease antes de executando) com a aresta; so se a aresta vencer, em tarefas.js, aceitar a transicao contexto_pronto -> executando somente quando o ator e o signatario de contexto_pronto e nao e julgador da tarefa, adquirindo a lease de execucao (EXECUCAO_CLAIM_TTL_MS, 4 h) e imprimindo o token em linha propria; devolvida -> reivindicada e as demais arestas ficam como estao
- morte: morre se, num teste automatizado da aresta nova, qualquer um destes quatro casos for ACEITO quando hoje o ramo reivindicada o recusa (ator diferente do que assinou contexto_pronto; ator que abriu/fechou o merito, devolveu ou bloqueou pelo rito; lease viva de outro dono; segunda chamada concorrente sobre a mesma tarefa), ou se, medida por medir_fluxo_t272.js sobre as 20 primeiras tarefas que passarem pela aresta, a contagem de transicoes contexto_pronto -> reivindicada por tarefa nao cair de 1 para 0 nessas tarefas, ou se reivindicada -> executando acima de 5 min continuar a aparecer nelas
- classe: plataforma
- papel: agente-cientifico
- porque: PRE-CONDICAO: a comparacao com o rival TTL/renovacao vem antes (a aresta nao remove a lease de 5 min de devolvida->reivindicada, e o ganho e de 195 transicoes de registro mas so ~45 invocacoes possiveis). INCLUIR research/revisoes/RC-T-272-t-272-veredito-b-e-ganho-de-a-medidos-em-transicoes-em-rodad.md no manifesto de montagem desta tarefa. RES-T-272 secao 4.B mediu 195 de 214 pares contexto_pronto -> reivindicada (depois de 25/ago) com a mesma linhagem, 169 deles em ate 300 s, e nenhum ator diferente depois de 26/ago porque o ramo reivindicada de exigirSeparacao o recusa; o passo nao carrega decisao. A lease de 5 min vencia antes do pre-registro (T-262#6 bloqueou; T-272 entrou em executando antes de pre-registrar, o inverso do que OP-937 pede). A guarda a migrar e a unica coisa que impede B de reabrir a separacao que PAPEIS.md secao 8 trocou por prova escrita. Mexe em ferramenta do fluxo (rito de tarefa, parecer e quorum nivel 2 de DEC-010 para o papel); nao mexe em AGENTS.md

### tarefa: Aresta em_revisao para devolvida do critico, restrita ao ajuste de achado proprio, com as guardas de separacao nomeadas
- decidido_por: critico-T272-s1
- objetivo: em tarefas.js, permitir em_revisao -> devolvida somente ao ator que abriu em_revisao, com motivo que cite o RC-T-NNN e o menor conserto escrito nele, mantendo QUORUM_INSUFICIENTE para concluida e SEPARACAO_VIOLADA para o integrador, e exigindo que o integrador continue passando por em_conformidade apos o conserto
- morte: morre se, num teste automatizado, algum destes casos for aceito (devolvida a partir de em_revisao por ator que nao abriu o degrau; por integrador; por executor; sem RC-T-NNN no motivo; concluida pelo ator que devolveu), ou se, em 30 tarefas entregues depois da mudanca, a taxa de devolucoes de em_conformidade que citam parecer do critico com fechamento sem bloqueante (42 em 213 tarefas que chegaram a em_conformidade, 0,197 por tarefa, medido por medir_fluxo_t272.js, chave A.elegiveis) nao cair abaixo de 0,138 (queda de 30%), ou se a mediana do laco de devolucao (hoje 5 transicoes) subir
- classe: plataforma
- papel: agente-cientifico
- porque: INCLUIR research/revisoes/RC-T-272-t-272-veredito-b-e-ganho-de-a-medidos-em-transicoes-em-rodad.md no manifesto de montagem desta tarefa. 42 e TETO, minimo desconhecido (repasse identificado por regex sobre o motivo; citar nao e repassar). RES-T-272 secao 4.A mediu 42 devolucoes repassando achado do critico cujo fechamento declara ausencia de bloqueante (21 depois de excluir classes de rito; intervalo 21-42 e nao um numero unico porque o classificador de classes e instavel, secao 5), cada uma com uma ordem do integrador evitavel. Ganho pequeno (0,61% a 1,22% das transicoes): por isso a morte e condicionada a queda medida da taxa e nao so a teste de guarda. Mexe em exigirSeparacao (linhas 1036 e 1065 do tarefas.js do bundle) e em revisor-critico.md (norma nivel 2); nao mexe em AGENTS.md. Se o revisor julgar que o ganho nao compensa tocar a separacao, recusar e a leitura certa

### oportunidade: Frequencia do descompasso entre OP aceita e tarefa criada por tarefas.js create (completa Z-100)
- decidido_por: critico-T272-s1
- tipo: registro
- morte: morre se tarefas.js create --origem de uma OP aceita ja deixa a OP em em_tarefa no mesmo ato (teste: criar tarefa numa copia do repositorio e ler o estado da OP), ou se reexecutar medir_poshoc_t272.js nao reproduzir 26/16/1 com os 3 controles do P10
- porque: Z-100 diz que a frequencia nao foi medida. RES-T-272 secao 4.D (medir_poshoc_t272.js, P10_D_v4_aceite) mediu em 43 tarefas com OP de origem: 26 pelo planejar.js, 16 em que o planejador decidiu e replicou o em_tarefa a mao (desde 2026-09-08; o log de OP-669 diz que tarefas.js create nao tem como mover a OP), 1 sem registro de aceite (T-268 -> OP-941, o caso de Z-100). Sem isso Z-100 segue sem frequencia e a regra pre-registrada de T-272 (OP aberta/aceita hoje, 1 caso) subestima o problema; perde-se a chance de mover a OP no mesmo ato em vez de depender de replicacao manual

### oportunidade: Re-teste do checklist de entrega (candidata G) com codificacao manual pre-registrada da coorte T-200+
- decidido_por: critico-T272-s1
- tipo: pesquisa
- morte: morre se, com 20 devolucoes novas codificadas por item citado pelo integrador ANTES de ver o resultado, a parcela das classes mapeadas ao checklist ficar abaixo de 40%
- porque: G ficou em 38,83% contra o limiar pre-registrado de 40%, mas o classificador por regex varia de 28,16% a 80,58% conforme a variante (RES-T-272 secao 5); a leitura manual de T-200+ (tabelas/codificacao_manual_T200mais.tsv) mapeia 32 de 34 devolucoes a itens do checklist, e a fracao de tarefas com devolucao por tarefa entregue sobe por tercil (12/70, 23/79, 34/88). Uma tarefa que pre-registre o codigo por item citado pelo integrador (e nao por regex) quando houver 20 devolucoes novas decide G com um instrumento que separa; perde-se, sem isso, uma decisao que hoje depende da escolha do classificador

### oportunidade: Bloqueios carregam 42,22% das transicoes e 41,84% das horas das tarefas concluidas
- decidido_por: critico-T272-s1
- tipo: pesquisa
- morte: morre se, classificados os 138 bloqueios por tipo de causa, nenhuma causa responder por 20 ou mais entradas com conserto de ferramenta ou de norma identificavel
- porque: RES-T-272 secao 3 (medir_bloqueios_t272.js; medir_poshoc_t272.js, P4): 96 das 271 tarefas passaram por bloqueada e somam 1448 das 3430 transicoes; 138 entradas, 62 vindas de montando_contexto e 46 de em_revisao; nas 199 concluidas, bloqueada e 41,84% das horas de relogio e criada (fila antes do primeiro passo) 29,88%, contra 0,70% de devolvida. As candidatas A-G mexem em estados que somam menos de 12% das horas. As causas dos bloqueios nao foram classificadas aqui; classifica-las por tipo (tarefa.md truncada, teto de contexto, parecer bloqueante aberto, fonte ausente) diz onde o maior custo do fluxo esta e se alguma causa tem conserto de ferramenta

## Decisão de critico-T272-s1 em 2026-10-26

- **criada** `T-273` — Aresta contexto_pronto para executando no mesmo ator que montou, com a lease de execucao no mesmo ato
- **criada** `T-274` — Aresta em_revisao para devolvida do critico, restrita ao ajuste de achado proprio, com as guardas de separacao nomeadas
- **encaminhada** 3 (Frequencia do descompasso entre OP aceita e tarefa criada por tarefas.js create (completa Z-100)): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
- **encaminhada** 4 (Re-teste do checklist de entrega (candidata G) com codificacao manual pre-registrada da coorte T-200+): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo pesquisa'
- **encaminhada** 5 (Bloqueios carregam 42,22% das transicoes e 41,84% das horas das tarefas concluidas): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo pesquisa'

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

## research/tarefas/T-272/outbox/codigo/medir_fluxo_t272.js

// research-meta
// id: research.tarefas.t-272.medir-fluxo-t272
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-26
// atualizado_em: 2026-10-26
//
// Mede custo e falhas do fluxo de tarefas (T-272), regras pre-registradas. Somente leitura.
// Executor: cientifico-T272-s1. Node, sem dependencias.
//
// Uso (da raiz do repositorio):
//   node research/tarefas/T-272/outbox/codigo/medir_fluxo_t272.js \
//     --saida research/tarefas/T-272/outbox/tabelas > research/tarefas/T-272/outbox/tabelas/saida_medir_fluxo.txt
//
// Le DIRETO DO DISCO (nao do bundle, ver manifesto-montagem.md): research/tarefas/T-*/eventos/*.md,
// research/tarefas/T-*/tarefa.md, research/oportunidades/OP-*.md (sem .log.md) e
// research/ferramentas/tarefas.js (require, apenas para NEXT e as constantes de TTL).
// Regras e limiares vem de tabelas/pre-registro-regras.json, cujo sha256 e conferido aqui.
"use strict";
function main() {
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const SHA_REGRAS_ESPERADO = "20f61dfda01358b6533a82f871d5051801a2d59f67e9377dca697bed3e5d4e61";
const SHA_PREREG_ESPERADO = "5362856b77bf69b5874fe774897080f26fc972338a5288c0beb62329dfff5cbd";

const args = process.argv.slice(2);
const arg = (n, d) => { const i = args.indexOf("--" + n); return i >= 0 ? args[i + 1] : d; };
const RAIZ_TAREFAS = arg("tarefas", "research/tarefas");
const RAIZ_OPS = arg("ops", "research/oportunidades");
const FERR = arg("tarefas-js", "research/ferramentas/tarefas.js");
const SAIDA = arg("saida", "research/tarefas/T-272/outbox/tabelas");
const REGRAS = arg("regras", path.join(SAIDA, "pre-registro-regras.json"));
const PREREG = arg("prereg", path.join(SAIDA, "pre-registro.txt"));
const ID_PROPRIA = "T-272";

const sha256 = (buf) => crypto.createHash("sha256").update(buf).digest("hex");
const shaLF = (file) => sha256(Buffer.from(fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n"), "utf8"));
const norm = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
const mediana = (a) => quantil(a, 0.5);
// quantil tipo 7 (interpolacao linear), declarado
function quantil(a, q) {
  if (!a.length) return null;
  const s = [...a].sort((x, y) => x - y);
  const pos = (s.length - 1) * q, lo = Math.floor(pos), hi = Math.ceil(pos);
  return s[lo] + (s[hi] - s[lo]) * (pos - lo);
}
const r2 = (x) => (x === null || x === undefined ? null : Math.round(x * 100) / 100);
const pct = (a, b) => (b ? r2((100 * a) / b) : null);
const contar = (arr, f) => { const m = {}; for (const x of arr) { const k = f(x); m[k] = (m[k] || 0) + 1; } return m; };
const ordenarObj = (o) => Object.fromEntries(Object.entries(o).sort((a, b) => b[1] - a[1] || String(a[0]).localeCompare(String(b[0]))));

// ---- pre-registro conferido --------------------------------------------------------------
const shaRegras = shaLF(REGRAS), shaPrereg = shaLF(PREREG);
const regras = JSON.parse(fs.readFileSync(REGRAS, "utf8"));
if (shaRegras !== SHA_REGRAS_ESPERADO || shaPrereg !== SHA_PREREG_ESPERADO) {
  console.error(`PRE_REGISTRO_ALTERADO regras=${shaRegras} prereg=${shaPrereg}`);
  process.exit(3);
}
const CORTE_MONTADOR = Date.parse(regras.populacao.corte_montador.match(/\d{4}-\d{2}-\d{2}T[\d:.]+Z/)[0]);
const classes = regras.classes_motivo_devolucao.map((c) => ({ ...c, re: c.regex ? new RegExp(c.regex) : null }));
const sinal = Object.fromEntries(Object.entries(regras.sinalizadores).map(([k, v]) => [k, new RegExp(v)]));
function classificar(motivo) {
  const t = norm(motivo);
  const todas = classes.filter((c) => c.re && c.re.test(t)).map((c) => c.id);
  return { primaria: todas[0] || "OUTRA", todas };
}

// ---- linhagem ----------------------------------------------------------------------------
function linhagemEstrita(rot) {
  let r = norm(rot).replace(/^sub-/, "");
  if (!r) return "(sem-ator)";
  let m;
  if ((m = r.match(/^(agente-\d+)/))) return m[1];
  if ((m = r.match(/^(cientifico|critico|integrador|diretor|planejador|zelador)-(t\d+)(-s\d+)?$/))) return `${m[1]}-${m[2]}`;
  return r;
}
function linhagemGrossa(rot) {
  const r = norm(rot).replace(/^sub-/, "");
  if (!r) return "(sem-ator)";
  const a = r.match(/^(agente-\d+)/);
  if (a) return a[1];
  const p = r.match(/^([a-z]+)/);
  return p ? p[1] : r;
}

// ---- leitura ------------------------------------------------------------------------------
function parseDoc(texto) {
  const t = texto.replace(/\r\n/g, "\n");
  const m = t.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) return null;
  const fm = {};
  for (const l of m[1].split("\n")) { const k = l.match(/^([A-Za-z_0-9]+):\s?(.*)$/); if (k) fm[k[1]] = k[2]; }
  return { fm, corpo: m[2], bruto: t };
}
function motivoDe(doc) {
  const m = doc.corpo.match(/## Motivo\s*\n([\s\S]*?)(?=\n## |\s*$)/);
  return (m ? m[1].trim() : (doc.fm.motivo || "")).trim();
}
const lidos = [], ilegiveis = [];
const tarefas = [];
for (const nome of fs.readdirSync(RAIZ_TAREFAS).filter((n) => /^T-\d+$/.test(n)).sort((a, b) => Number(a.slice(2)) - Number(b.slice(2)))) {
  if (nome === ID_PROPRIA) continue;
  const dirEv = path.join(RAIZ_TAREFAS, nome, "eventos");
  const tarefaMd = path.join(RAIZ_TAREFAS, nome, "tarefa.md");
  const t = { id: nome, n: Number(nome.slice(2)), eventos: [], tarefaTexto: "", fm: {} };
  try { const txt = fs.readFileSync(tarefaMd, "utf8"); t.tarefaTexto = txt; lidos.push(tarefaMd); const d = parseDoc(txt); t.fm = d ? d.fm : {}; } catch (e) { ilegiveis.push(tarefaMd); }
  if (fs.existsSync(dirEv)) {
    for (const f of fs.readdirSync(dirEv).filter((x) => x.endsWith(".md")).sort()) {
      const fp = path.join(dirEv, f);
      try {
        const doc = parseDoc(fs.readFileSync(fp, "utf8"));
        if (!doc) { ilegiveis.push(fp); continue; }
        lidos.push(fp);
        t.eventos.push({
          tarefa: nome, seq: Number(doc.fm.sequencia), tipo: doc.fm.tipo_evento, em: Date.parse(doc.fm.ocorrido_em),
          de: doc.fm.estado_anterior || null, para: doc.fm.estado_destino || null, ator: (doc.fm.ator || "").trim() || null,
          motivo: motivoDe(doc), arquivo: fp,
        });
      } catch (e) { ilegiveis.push(fp); }
    }
  }
  t.eventos.sort((a, b) => a.seq - b.seq);
  tarefas.push(t);
}
const ops = [];
for (const f of fs.readdirSync(RAIZ_OPS).filter((x) => /^OP-\d+.*\.md$/.test(x) && !x.endsWith(".log.md")).sort()) {
  const fp = path.join(RAIZ_OPS, f);
  try {
    const txt = fs.readFileSync(fp, "utf8"); lidos.push(fp);
    const doc = parseDoc(txt);
    if (!doc) { ilegiveis.push(fp); continue; }
    const sec = doc.corpo.match(/\n## Oportunidade[ \t]*\n([\s\S]*?)(?=\n## |$)/);
    const secTxt = sec ? sec[1].replace(/<!--[\s\S]*?-->/g, "").trim() : null;
    ops.push({ id: doc.fm.id, estado: doc.fm.estado, tipo: doc.fm.tipo, criado: Date.parse(doc.fm.criado_em), atualizado: Date.parse(doc.fm.atualizado_em), temSecao: !!sec, vazia: sec ? secTxt.length === 0 : null, arquivo: fp, bruto: txt });
  } catch (e) { ilegiveis.push(fp); }
}
const dfs = sha256(Buffer.from([...lidos].sort().join("\n"), "utf8"));

const ferr = require(path.resolve(FERR));
const NEXT = {};
for (const [k, v] of Object.entries(ferr.NEXT)) NEXT[k] = [...v];
const CLAIM_TTL_MS = ferr.CLAIM_TTL_MS, EXEC_TTL_MS = ferr.EXECUCAO_CLAIM_TTL_MS;
const shaFerrLF = shaLF(FERR);

// ---- derivados -----------------------------------------------------------------------------
const todosEv = tarefas.flatMap((t) => t.eventos);
const trans = todosEv.filter((e) => e.tipo === "tarefa.transicao");
const T_total = trans.length;
const limiar = Math.ceil(0.005 * T_total);
const TERMINAIS = new Set(["concluida", "falhou", "cancelada"]);
const pos = (e) => e.em >= CORTE_MONTADOR;
const out = {};
const log = (s = "") => console.log(s);

// cabecalho / denominador
out.denominador = {
  instante_corrida: new Date().toISOString(),
  tarefas_lidas: tarefas.length, excluida_propria: ID_PROPRIA,
  eventos_por_tipo: contar(todosEv, (e) => e.tipo), transicoes: T_total,
  arquivos_lidos: lidos.length, ilegiveis: ilegiveis.length, ilegiveis_lista: ilegiveis,
  maior_ocorrido_em: new Date(Math.max(...todosEv.map((e) => e.em))).toISOString(),
  menor_ocorrido_em: new Date(Math.min(...todosEv.map((e) => e.em))).toISOString(),
  digest_caminhos_lidos: dfs, ops_lidas: ops.length,
  sha256_regras_LF: shaRegras, sha256_prereg_LF: shaPrereg, sha256_tarefas_js_LF: shaFerrLF,
  limiar_material: limiar, motor: `node ${process.version}, fs+RegExp (sem grep)`,
  eventos_transicao_sem_ator: trans.filter((e) => !e.ator).length,
  CLAIM_TTL_MS, EXECUCAO_CLAIM_TTL_MS: EXEC_TTL_MS,
};

// controles positivos de instrumento e de corpus
const controles = [];
for (const c of regras.controles_positivos_de_instrumento) {
  const got = classificar(c.texto).primaria;
  controles.push({ id: c.id, esperado: c.classe_esperada, obtido: got, ok: got === c.classe_esperada });
}
const emConfDev = trans.filter((e) => e.de === "em_conformidade" && e.para === "devolvida");
const emRevConf = trans.filter((e) => e.de === "em_revisao" && e.para === "em_conformidade");
let contig = 0, ncontig = 0, chainViol = [];
for (const t of tarefas) {
  const ok = t.eventos.length && t.eventos[0].tipo === "tarefa.criada" && t.eventos[0].seq === 1 && t.eventos.every((e, i) => e.seq === i + 1);
  if (ok) contig++; else ncontig++;
  let prev = null;
  for (const e of t.eventos) {
    if (e.tipo === "tarefa.criada") prev = "criada";
    else if (e.tipo === "tarefa.transicao") { if (prev && e.de !== prev) chainViol.push(`${t.id}#${e.seq}:${prev}!=${e.de}`); prev = e.para; }
  }
}
controles.push({ id: "CC-devolucoes-visiveis", ok: emConfDev.length >= 1, valor: emConfDev.length });
controles.push({ id: "CC-degrau-critico-visivel", ok: emRevConf.length >= 1, valor: emRevConf.length });
controles.push({ id: "CC-sequencias-contiguas", ok: ncontig === 0, valor: { contiguas: contig, nao: ncontig } });
controles.push({ id: "CC-NEXT-tem-em_conformidade->devolvida", ok: NEXT.em_conformidade.includes("devolvida") });
out.controles = controles;
out.cadeia_estado_violacoes = { n: chainViol.length, amostra: chainViol.slice(0, 15) };

// M1 por tarefa
const fechadas = tarefas.filter((t) => { const ts = t.eventos.filter((e) => e.tipo === "tarefa.transicao"); return ts.length && TERMINAIS.has(ts[ts.length - 1].para); });
const durH = (t) => { const ts = t.eventos; return (ts[ts.length - 1].em - ts[0].em) / 36e5; };
const nTr = (t) => t.eventos.filter((e) => e.tipo === "tarefa.transicao").length;
const ultDest = (t) => { const ts = t.eventos.filter((e) => e.tipo === "tarefa.transicao"); return ts[ts.length - 1].para; };
out.por_tarefa_fechada = {
  n_fechadas: fechadas.length, n_nao_fechadas: tarefas.length - fechadas.length,
  destino_final: contar(fechadas, ultDest),
  transicoes_mediana: mediana(fechadas.map(nTr)), transicoes_p90: quantil(fechadas.map(nTr), 0.9),
  horas_mediana: r2(mediana(fechadas.map(durH))), horas_p90: r2(quantil(fechadas.map(durH), 0.9)),
  concluidas: (() => { const c = fechadas.filter((t) => ultDest(t) === "concluida"); return { n: c.length, transicoes_mediana: mediana(c.map(nTr)), horas_mediana: r2(mediana(c.map(durH))) }; })(),
};

// par origem->destino
const pares = contar(trans, (e) => `${e.de}->${e.para}`);
const paresPos = contar(trans.filter(pos), (e) => `${e.de}->${e.para}`);
out.pares_transicao = ordenarObj(pares);
out.pares_transicao_pos_montador = ordenarObj(paresPos);
out.transicoes_pos_montador = trans.filter(pos).length;
out.transicoes_pre_montador = trans.filter((e) => !pos(e)).length;

// espera por estado (tempo no estado de origem ate a transicao)
const espera = {};
for (const t of tarefas) {
  let anterior = null;
  for (const e of t.eventos) {
    if (e.tipo === "tarefa.transicao" && anterior !== null) {
      const h = (e.em - anterior) / 36e5;
      (espera[e.de] = espera[e.de] || []).push(h);
    }
    anterior = e.em;
  }
}
out.espera_horas_por_estado_de_origem = Object.fromEntries(Object.entries(espera).map(([k, v]) => [k, { n: v.length, mediana: r2(mediana(v)), p90: r2(quantil(v, 0.9)), soma: r2(v.reduce((a, b) => a + b, 0)) }]).sort((a, b) => b[1].soma - a[1].soma));

// M montagem/reivindicacao
const S1 = new Set(["contexto_pendente", "montando_contexto", "contexto_pronto", "reivindicada"]);
const S2 = new Set([...S1, "executando"]);
out.montagem_reivindicacao = {
  definicao_primaria: [...S1], transicoes_S1: trans.filter((e) => S1.has(e.para)).length, pct_S1: pct(trans.filter((e) => S1.has(e.para)).length, T_total),
  S1_pos_montador: trans.filter((e) => pos(e) && S1.has(e.para)).length, pct_S1_pos_montador: pct(trans.filter((e) => pos(e) && S1.has(e.para)).length, out.transicoes_pos_montador),
  definicao_sensibilidade_S2: [...S2], transicoes_S2: trans.filter((e) => S2.has(e.para)).length,
  por_destino: contar(trans.filter((e) => S2.has(e.para)), (e) => e.para),
  por_destino_pos_montador: contar(trans.filter((e) => pos(e) && S2.has(e.para)), (e) => e.para),
  nota: "o 1437 do arquiteto nao diz qual conjunto usou; S1 e S2 sao reportados lado a lado",
};

// ---- B: contexto_pronto -> reivindicada ------------------------------------------------------
const paresB = [];
for (const t of tarefas) {
  const ts = t.eventos.filter((e) => e.tipo === "tarefa.transicao");
  for (let i = 0; i < ts.length; i++) {
    const e = ts[i];
    if (e.para === "reivindicada" && e.de === "contexto_pronto") {
      // ator que assinou contexto_pronto = ultimo evento com para == contexto_pronto antes
      let cp = null; for (let j = i - 1; j >= 0; j--) if (ts[j].para === "contexto_pronto") { cp = ts[j]; break; }
      paresB.push({ tarefa: t.id, seq: e.seq, em: e.em, pos: pos(e), atorCP: cp && cp.ator, atorReiv: e.ator, horas: cp ? (e.em - cp.em) / 36e5 : null });
    }
  }
}
const B = (arr) => ({
  n: arr.length,
  mesmo_rotulo: arr.filter((x) => x.atorCP && x.atorCP === x.atorReiv).length,
  mesma_linhagem_estrita: arr.filter((x) => x.atorCP && x.atorReiv && linhagemEstrita(x.atorCP) === linhagemEstrita(x.atorReiv)).length,
  mesma_linhagem_grossa: arr.filter((x) => x.atorCP && x.atorReiv && linhagemGrossa(x.atorCP) === linhagemGrossa(x.atorReiv)).length,
  linhagem_estrita_diferente: arr.filter((x) => x.atorCP && x.atorReiv && linhagemEstrita(x.atorCP) !== linhagemEstrita(x.atorReiv)).length,
  sem_ator_em_algum: arr.filter((x) => !x.atorCP || !x.atorReiv).length,
  horas_mediana_cp_ate_reiv: r2(mediana(arr.filter((x) => x.horas !== null).map((x) => x.horas))),
});
out.B_contexto_pronto_para_reivindicada = { todos: B(paresB), pos_montador: B(paresB.filter((x) => x.pos)), pre_montador: B(paresB.filter((x) => !x.pos)) };
out.B_ator_diferente_pos_montador_lista = paresB.filter((x) => x.pos && x.atorCP && x.atorReiv && linhagemEstrita(x.atorCP) !== linhagemEstrita(x.atorReiv)).map((x) => `${x.tarefa}#${x.seq} ${x.atorCP} -> ${x.atorReiv} (${new Date(x.em).toISOString()})`);
// reivindicada -> executando
const re = [];
for (const t of tarefas) {
  const ts = t.eventos.filter((e) => e.tipo === "tarefa.transicao");
  for (let i = 1; i < ts.length; i++) if (ts[i].de === "reivindicada" && ts[i].para === "executando") {
    // evento anterior que entrou em reivindicada
    let r = null; for (let j = i - 1; j >= 0; j--) if (ts[j].para === "reivindicada") { r = ts[j]; break; }
    if (r) re.push({ tarefa: t.id, seq: ts[i].seq, ms: ts[i].em - r.em, mesmo: r.ator && ts[i].ator ? linhagemEstrita(r.ator) === linhagemEstrita(ts[i].ator) : null, pos: pos(ts[i]), de: r.de });
  }
}
const reB = (arr) => ({ n: arr.length, acima_TTL_claim: arr.filter((x) => x.ms > CLAIM_TTL_MS).length, pct_acima: pct(arr.filter((x) => x.ms > CLAIM_TTL_MS).length, arr.length), mediana_s: r2(mediana(arr.map((x) => x.ms / 1000))), p90_s: r2(quantil(arr.map((x) => x.ms / 1000), 0.9)), acima_TTL_e_ator_estrito_diferente: arr.filter((x) => x.ms > CLAIM_TTL_MS && x.mesmo === false).length });
out.B_reivindicada_para_executando = { todos: reB(re), pos_montador: reB(re.filter((x) => x.pos)), a_partir_de_contexto_pronto: reB(re.filter((x) => x.de === "contexto_pronto")), a_partir_de_devolvida: reB(re.filter((x) => x.de === "devolvida")) };
const reivSaidas = contar(trans.filter((e) => e.de === "reivindicada"), (e) => e.para);
out.B_saidas_de_reivindicada = reivSaidas;
const blLease = trans.filter((e) => e.para === "bloqueada" && sinal.lease_bloqueio.test(norm(e.motivo)));
out.B_bloqueios_motivo_lease = { n: blLease.length, tarefas_distintas: [...new Set(blLease.map((e) => e.tarefa))], lista: blLease.map((e) => `${e.tarefa}#${e.seq} ${e.de}->bloqueada ${e.motivo.slice(0, 140).replace(/\s+/g, " ")}`) };
const U_B = out.B_contexto_pronto_para_reivindicada.pos_montador.mesma_linhagem_estrita;

// ---- devolucoes --------------------------------------------------------------------------------
const devs = [];
for (const t of tarefas) {
  const ts = t.eventos.filter((e) => e.tipo === "tarefa.transicao");
  for (let i = 0; i < ts.length; i++) {
    const e = ts[i];
    if (e.para !== "devolvida") continue;
    const c = classificar(e.motivo);
    let critFech = null; for (let j = i - 1; j >= 0; j--) if (ts[j].de === "em_revisao" && ts[j].para === "em_conformidade") { critFech = ts[j]; break; }
    let prox = null, passos = 0; for (let j = i + 1; j < ts.length; j++) { passos++; if (ts[j].para === "em_conformidade") { prox = ts[j]; break; } }
    devs.push({
      tarefa: t.id, n: t.n, seq: e.seq, de: e.de, ator: e.ator, em: e.em, pos: pos(e), motivo: e.motivo,
      primaria: c.primaria, todas: c.todas,
      repasse: sinal.repasse_achado.test(norm(e.motivo)),
      critFechSemBloq: critFech ? sinal.critico_sem_bloqueante.test(norm(critFech.motivo)) : null,
      critFechAtor: critFech && critFech.ator,
      laco_transicoes_ate_proximo_em_conformidade: prox ? passos : null, laco_horas: prox ? (prox.em - e.em) / 36e5 : null,
    });
  }
}
const retrocessos = trans.filter((e) => e.para === "resultado_entregue" && e.de !== "executando");
out.devolucoes = {
  total_para_devolvida: devs.length, por_estado_origem: contar(devs, (d) => d.de), pos_montador: devs.filter((d) => d.pos).length,
  por_faixa_de_tarefa: contar(devs, (d) => (d.n < 100 ? "T-001..099" : d.n < 200 ? "T-100..199" : "T-200+")),
  tarefas_distintas: new Set(devs.map((d) => d.tarefa)).size,
  tarefas_que_chegaram_a_em_conformidade: new Set(trans.filter((e) => e.para === "em_conformidade").map((e) => e.tarefa)).size,
  retrocessos_legados_para_resultado_entregue_fora_de_executando: { n: retrocessos.length, pares: contar(retrocessos, (e) => `${e.de}->${e.para}`) },
  de_em_revisao: devs.filter((d) => d.de === "em_revisao").length,
  controle_positivo_degrau_em_revisao_visivel: emRevConf.length,
};
out.devolucoes.laco = { n: devs.filter((d) => d.laco_transicoes_ate_proximo_em_conformidade !== null).length, transicoes_mediana: mediana(devs.filter((d) => d.laco_transicoes_ate_proximo_em_conformidade !== null).map((d) => d.laco_transicoes_ate_proximo_em_conformidade)), horas_mediana: r2(mediana(devs.filter((d) => d.laco_horas !== null).map((d) => d.laco_horas))), horas_p90: r2(quantil(devs.filter((d) => d.laco_horas !== null).map((d) => d.laco_horas), 0.9)) };
out.devolucoes.classes_primaria = ordenarObj(contar(devs, (d) => d.primaria));
const multi = {}; for (const d of devs) for (const c of d.todas) multi[c] = (multi[c] || 0) + 1;
out.devolucoes.classes_multirotulo = ordenarObj(multi);
out.devolucoes.classes_primaria_pos_montador = ordenarObj(contar(devs.filter((d) => d.pos), (d) => d.primaria));
out.devolucoes.classes_por_faixa = Object.fromEntries(["T-001..099", "T-100..199", "T-200+"].map((f) => [f, ordenarObj(contar(devs.filter((d) => (d.n < 100 ? "T-001..099" : d.n < 200 ? "T-100..199" : "T-200+") === f), (d) => d.primaria))]));
out.devolucoes.repasse_achado = { n: devs.filter((d) => d.repasse).length, por_faixa: contar(devs.filter((d) => d.repasse), (d) => (d.n < 100 ? "T-001..099" : d.n < 200 ? "T-100..199" : "T-200+")), T200_total: devs.filter((d) => d.n >= 200).length, T200_repasse: devs.filter((d) => d.n >= 200 && d.repasse).length };
out.devolucoes.sem_ator = devs.filter((d) => !d.ator).length;

// A
const elegA = devs.filter((d) => d.de === "em_conformidade" && d.repasse && d.critFechSemBloq === true);
out.A = {
  elegiveis: elegA.length, U_A: elegA.length, limiar, atinge_limiar: elegA.length >= limiar,
  repasse_total: devs.filter((d) => d.repasse).length,
  repasse_e_critico_fechou_sem_bloqueante: elegA.length,
  repasse_mas_fechamento_do_critico_nao_declara_ausencia_de_bloqueante: devs.filter((d) => d.repasse && d.critFechSemBloq === false).length,
  repasse_sem_fechamento_do_critico_localizado: devs.filter((d) => d.repasse && d.critFechSemBloq === null).length,
  elegiveis_por_classe_primaria: ordenarObj(contar(elegA, (d) => d.primaria)),
  elegiveis_pos_montador: elegA.filter((d) => d.pos).length,
  laco_do_integrador_ate_proximo_em_conformidade_transicoes_mediana: mediana(elegA.filter((d) => d.laco_transicoes_ate_proximo_em_conformidade !== null).map((d) => d.laco_transicoes_ate_proximo_em_conformidade)),
  mesmo_ator_critico_e_integrador_nos_elegiveis: elegA.filter((d) => d.critFechAtor && d.ator && linhagemEstrita(d.critFechAtor) === linhagemEstrita(d.ator)).length,
};

// ---- C: falhou -----------------------------------------------------------------------------------
const falhou = trans.filter((e) => e.para === "falhou");
const rotuloPapel = (a) => { if (!a) return "(sem-ator)"; const r = norm(a); const m = r.match(/^(cientifico|critico|integrador|diretor|planejador|zelador)-t\d+/); if (m) return m[1] + "(rotulo-de-papel)"; if (/^(sub-)?agente-\d+/.test(r)) return "agente-N(rotulo-legado)"; return "outro(" + linhagemGrossa(a) + ")"; };
out.C_falhou = {
  total: falhou.length, por_estado_origem: contar(falhou, (e) => e.de), por_rotulo_do_ator: ordenarObj(contar(falhou, (e) => rotuloPapel(e.ator))),
  por_origem_x_rotulo: ordenarObj(contar(falhou, (e) => `${e.de} | ${rotuloPapel(e.ator)}`)),
  pos_montador: falhou.filter(pos).length,
  motivo_cita_criterio_de_morte: falhou.filter((e) => sinal.criterio_de_morte_em_falhou.test(norm(e.motivo))).length,
  criterio_de_morte_por_origem: contar(falhou.filter((e) => sinal.criterio_de_morte_em_falhou.test(norm(e.motivo))), (e) => e.de),
  criterio_de_morte_de_em_revisao_pos_montador: falhou.filter((e) => pos(e) && e.de === "em_revisao" && sinal.criterio_de_morte_em_falhou.test(norm(e.motivo))).length,
};
const blFalhou = trans.filter((e) => e.para === "bloqueada" && (sinal.criterio_de_morte_em_falhou.test(norm(e.motivo)) || /\bfalhou\b/.test(norm(e.motivo))));
out.C_bloqueios_que_citam_falhou_ou_criterio_de_morte = { n: blFalhou.length, tarefas: [...new Set(blFalhou.map((e) => e.tarefa))], lista: blFalhou.map((e) => `${e.tarefa}#${e.seq} ${e.de}->bloqueada ${e.motivo.slice(0, 160).replace(/\s+/g, " ")}`) };
out.C_U = -out.C_falhou.criterio_de_morte_de_em_revisao_pos_montador;

// ---- D / E: OPs -------------------------------------------------------------------------------------
const agora = Date.parse(out.denominador.instante_corrida);
const dias = (x) => (agora - x) / 864e5;
out.OPs = {
  total: ops.length, por_estado: ordenarObj(contar(ops, (o) => o.estado)), por_tipo: ordenarObj(contar(ops, (o) => o.tipo)),
};
const aceitas = ops.filter((o) => o.estado === "aceita");
const idadeC = aceitas.map((o) => dias(o.criado)).filter(Number.isFinite), idadeA = aceitas.map((o) => dias(o.atualizado)).filter(Number.isFinite);
out.OPs.aceitas = {
  n: aceitas.length, idade_dias_desde_criado_em: { min: r2(Math.min(...idadeC)), mediana: r2(mediana(idadeC)), p90: r2(quantil(idadeC, 0.9)), max: r2(Math.max(...idadeC)), acima_de_14: idadeC.filter((x) => x > 14).length },
  idade_dias_desde_atualizado_em: { min: r2(Math.min(...idadeA)), mediana: r2(mediana(idadeA)), acima_de_14: idadeA.filter((x) => x > 14).length },
  nota: "idade desde a ACEITACAO nao e medivel por front matter; criado_em e atualizado_em sao proxies, nao a data do aceite",
};
// origem de tarefa -> OP
const origemRe = /oportunidade de origem[^\n]*?(OP-\d+)/i;
const mapOP = Object.fromEntries(ops.map((o) => [o.id, o]));
const comOrigem = [];
for (const t of tarefas) {
  const m = t.tarefaTexto.match(origemRe);
  if (m) comOrigem.push({ tarefa: t.id, op: m[1], opEstado: mapOP[m[1]] ? mapOP[m[1]].estado : "(OP nao encontrada)", fim: (() => { const ts = t.eventos.filter((e) => e.tipo === "tarefa.transicao"); return ts.length ? ts[ts.length - 1].para : "criada"; })() });
}
out.D_origem = {
  tarefas_total: tarefas.length, tarefas_com_frase_oportunidade_de_origem: comOrigem.length,
  matriz_estado_da_OP: ordenarObj(contar(comOrigem, (x) => x.opEstado)),
  matriz_estado_da_OP_x_estado_final_da_tarefa: ordenarObj(contar(comOrigem, (x) => `${x.opEstado} | tarefa ${x.fim}`)),
  descompasso_OP_aberta_ou_aceita: comOrigem.filter((x) => x.opEstado === "aberta" || x.opEstado === "aceita").map((x) => `${x.tarefa}->${x.op}(${x.opEstado}; tarefa ${x.fim})`),
  tarefa_concluida_com_OP_ainda_em_tarefa: comOrigem.filter((x) => x.fim === "concluida" && x.opEstado === "em_tarefa").map((x) => `${x.tarefa}->${x.op}`),
};
out.D1 = { U: out.D_origem.descompasso_OP_aberta_ou_aceita.length, limiar_regra: 5, atinge: out.D_origem.descompasso_OP_aberta_ou_aceita.length >= 5 };
out.D2 = { U: 0, regra: "U = 0 por construcao (pre-registro); idades em OPs.aceitas" };

const vazias = ops.filter((o) => o.vazia === true);
out.E = {
  ops_total: ops.length, sem_secao_Oportunidade: ops.filter((o) => !o.temSecao).length, vazias: vazias.length, vazias_por_estado: ordenarObj(contar(vazias, (o) => o.estado)),
  vazias_por_tipo: ordenarObj(contar(vazias, (o) => o.tipo)),
  vazias_criadas_por_mes: ordenarObj(contar(vazias, (o) => new Date(o.criado).toISOString().slice(0, 7))),
  vazias_lista: vazias.map((o) => `${o.id} ${o.estado} ${new Date(o.criado).toISOString().slice(0, 10)}`),
  U_E: vazias.filter((o) => o.estado === "aberta" || o.estado === "aceita").length,
  controle_positivo_secao_nao_vazia: ops.filter((o) => o.vazia === false).length,
};

// ---- F ----------------------------------------------------------------------------------------
const fl = trans.filter((e) => sinal.hash_crlf_refresh_em_transicao.test(norm(e.motivo)));
const crlfSo = trans.filter((e) => /crlf/.test(norm(e.motivo)));
const hashDevs = devs.filter((d) => d.primaria === "HASH_BUNDLE");
const arqMencao = (re) => {
  const f = { eventos: 0, tarefa_md: 0, ops: 0 };
  for (const t of tarefas) { if (re.test(t.tarefaTexto)) f.tarefa_md++; }
  for (const e of todosEv) { try { if (re.test(fs.readFileSync(e.arquivo, "utf8"))) f.eventos++; } catch (x) {} }
  for (const o of ops) if (re.test(o.bruto)) f.ops++;
  f.total = f.eventos + f.tarefa_md + f.ops; return f;
};
out.F = {
  transicoes_com_hash_crlf_refresh_no_motivo: fl.length, tarefas_distintas: new Set(fl.map((e) => e.tarefa)).size,
  transicoes_que_citam_crlf: crlfSo.length, tarefas_que_citam_crlf: new Set(crlfSo.map((e) => e.tarefa)).size,
  por_estado_destino: ordenarObj(contar(fl, (e) => e.para)),
  devolucoes_classe_HASH_BUNDLE: hashDevs.length, tarefas_com_devolucao_HASH_BUNDLE: new Set(hashDevs.map((d) => d.tarefa)).size,
  arquivos_que_mencionam_HASH_MISMATCH_ou_CRLF_case_sensitive_escopo_tarefas_eventos_e_OPs: arqMencao(/HASH_MISMATCH|CRLF/),
  arquivos_que_mencionam_HASH_MISMATCH: arqMencao(/HASH_MISMATCH/), arquivos_que_mencionam_CRLF: arqMencao(/CRLF/),
  U_F_tarefas: new Set(fl.map((e) => e.tarefa)).size,
  nota_escopo: "o 73 do arquiteto nao declara escopo; esta contagem cobre eventos, tarefa.md e OP-*.md sem .log.md",
};

// ---- G --------------------------------------------------------------------------------------------
const CLASSES_G = new Set(classes.filter((c) => c.mapeia_candidata === "G").map((c) => c.id));
const devG = devs.filter((d) => CLASSES_G.has(d.primaria));
const exec1 = (tid) => { const t = tarefas.find((x) => x.id === tid); const e = t.eventos.find((x) => x.para === "executando"); return e && e.ator ? linhagemEstrita(e.ator) : "(?)"; };
const recorr = {};
for (const c of CLASSES_G) { const dc = devs.filter((d) => d.primaria === c); recorr[c] = { devolucoes: dc.length, tarefas_distintas: new Set(dc.map((d) => d.tarefa)).size, executores_distintos_linhagem_estrita: new Set(dc.map((d) => exec1(d.tarefa))).size }; }
const terc = (arr) => { const s = [...arr].sort((a, b) => a.n - b.n); return s; };
const ids = tarefas.map((t) => t.n); const q1 = quantil(ids, 1 / 3), q2 = quantil(ids, 2 / 3);
const entreguesPorFaixa = (lo, hi) => tarefas.filter((t) => t.n > lo && t.n <= hi && t.eventos.some((e) => e.para === "resultado_entregue")).length;
const devPorFaixa = (lo, hi) => new Set(devs.filter((d) => d.n > lo && d.n <= hi).map((d) => d.tarefa)).size;
out.G = {
  U_G: devG.length, pct_das_devolucoes: pct(devG.length, devs.length), limiar, classes_mapeadas: [...CLASSES_G],
  recorrencia_por_classe: recorr,
  classes_com_ao_menos_3_tarefas_distintas: Object.entries(recorr).filter(([, v]) => v.tarefas_distintas >= 3).map(([k]) => k),
  atinge_regra: devG.length >= limiar && pct(devG.length, devs.length) >= 40 && Object.values(recorr).filter((v) => v.tarefas_distintas >= 3).length >= 3,
  taxa_tarefas_com_devolucao_por_tarefa_que_entregou: {
    tercil_1: { corte: `T<=${Math.round(q1)}`, entregaram: entreguesPorFaixa(0, q1), com_devolucao: devPorFaixa(0, q1) },
    tercil_2: { corte: `T<=${Math.round(q2)}`, entregaram: entreguesPorFaixa(q1, q2), com_devolucao: devPorFaixa(q1, q2) },
    tercil_3: { corte: `T>${Math.round(q2)}`, entregaram: entreguesPorFaixa(q2, 1e9), com_devolucao: devPorFaixa(q2, 1e9) },
  },
  custo_do_laco_por_devolucao: out.devolucoes.laco,
};

// ---- regras de decisao: ganho ----------------------------------------------------------------------------
out.decisao_ganho = {
  limiar_material: limiar, T_total,
  A: { U: out.A.U_A, atinge: out.A.U_A >= limiar },
  B: { U: U_B, atinge: U_B >= limiar },
  C: { U: out.C_U, bloqueios_que_citam: out.C_bloqueios_que_citam_falhou_ou_criterio_de_morte.n, atinge: out.C_U >= 0 && out.C_bloqueios_que_citam_falhou_ou_criterio_de_morte.tarefas.length >= 3 },
  D1: { U: out.D1.U, atinge: out.D1.atinge }, D2: { U: 0, atinge: false },
  E: { U: out.E.U_E, atinge: out.E.U_E >= 5, nota: "mais a leitura de oportunidades.js (regra do pre-registro)" },
  F: { U: out.F.U_F_tarefas, atinge: out.F.U_F_tarefas >= 10 && out.F.tarefas_que_citam_crlf >= 5 },
  G: { U: out.G.U_G, atinge: out.G.atinge_regra },
};

// ---- amostras -----------------------------------------------------------------------------------------
const linhasAmostra = [];
const porClasse = {};
for (const d of devs) (porClasse[d.primaria] = porClasse[d.primaria] || []).push(d);
for (const c of classes) {
  const lista = (porClasse[c.id] || []).sort((a, b) => a.n - b.n || a.seq - b.seq);
  linhasAmostra.push(`=== ${c.id} (prioridade ${c.prioridade}): ${lista.length} devolucoes; regex: ${c.regex}`);
  const k = c.id === "OUTRA" ? Math.min(lista.length, 15) : Math.min(lista.length, 5);
  for (let i = 0; i < k; i++) {
    const d = lista[Math.floor((i * lista.length) / k)];
    linhasAmostra.push(`  - ${d.tarefa}#${d.seq} ${d.de}->devolvida ator=${d.ator} multi=[${d.todas.join(",")}] repasse=${d.repasse}\n    ${d.motivo.replace(/\s+/g, " ").slice(0, 320)}`);
  }
}
fs.writeFileSync(path.join(SAIDA, "amostras_classes.txt"), linhasAmostra.join("\n") + "\n");
fs.writeFileSync(path.join(SAIDA, "devolucoes.tsv"), ["tarefa\tseq\tde\tator\tpos_montador\tprimaria\ttodas\trepasse\tcrit_fechou_sem_bloq\tlaco_transicoes\tlaco_horas\tmotivo_240"].concat(devs.map((d) => [d.tarefa, d.seq, d.de, d.ator, d.pos, d.primaria, d.todas.join("|"), d.repasse, d.critFechSemBloq, d.laco_transicoes_ate_proximo_em_conformidade, d.laco_horas === null ? "" : r2(d.laco_horas), d.motivo.replace(/\s+/g, " ").slice(0, 240)].join("\t"))).join("\n") + "\n");
fs.writeFileSync(path.join(SAIDA, "pares_transicao.tsv"), "par\tn_total\tn_pos_montador\n" + Object.keys(out.pares_transicao).map((k) => `${k}\t${pares[k]}\t${paresPos[k] || 0}`).join("\n") + "\n");
fs.writeFileSync(path.join(SAIDA, "espera_por_estado.tsv"), "estado_origem\tn\tmediana_h\tp90_h\tsoma_h\n" + Object.entries(out.espera_horas_por_estado_de_origem).map(([k, v]) => `${k}\t${v.n}\t${v.mediana}\t${v.p90}\t${v.soma}`).join("\n") + "\n");
fs.writeFileSync(path.join(SAIDA, "medicao_t272.json"), JSON.stringify(out, null, 2) + "\n");

// ---- stdout ------------------------------------------------------------------------------------------------
log("# medir_fluxo_t272.js — saida integral em tabelas/medicao_t272.json; resumo abaixo");
log(JSON.stringify(out.denominador, null, 2));
log("## controles"); log(JSON.stringify(out.controles));
log("## cadeia_estado_violacoes"); log(JSON.stringify(out.cadeia_estado_violacoes));
for (const k of ["por_tarefa_fechada", "pares_transicao", "pares_transicao_pos_montador", "espera_horas_por_estado_de_origem", "montagem_reivindicacao", "B_contexto_pronto_para_reivindicada", "B_ator_diferente_pos_montador_lista", "B_reivindicada_para_executando", "B_saidas_de_reivindicada", "B_bloqueios_motivo_lease", "devolucoes", "A", "C_falhou", "C_bloqueios_que_citam_falhou_ou_criterio_de_morte", "C_U", "OPs", "D_origem", "D1", "D2", "E", "F", "G", "decisao_ganho"]) { log(`## ${k}`); log(JSON.stringify(out[k], null, 2)); }
const falhas = controles.filter((c) => !c.ok);
if (falhas.length) { console.error("CONTROLE_FALHOU " + JSON.stringify(falhas)); process.exit(4); }

}

if (require.main === module) main();
module.exports = { main };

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
// `DESPERTAR.md` §5 ja prescrevia esta saida ("a tarefa vai para 'bloqueada' com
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
// norma da ao diretor na saida do bloqueio (FLUXO.md §3-ter, DESPERTAR.md). `criada ->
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
// `return_for_formal_fix` como decisao valida; `FLUXO.md` §5 tambem a lista. Mas `NEXT` so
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
// root relativo que o proprio DESPERTAR.md manda passar, uma ferramenta achava as tarefas e a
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
  const { linhagens, papeis } = linhagensDaTarefa(projectRoot, id, { comPapel: true, extras: [{ ator, estadoAnterior: previous, estadoDestino: status }] });
  if (linhagens.length < exigido) {
    throw taskError("QUORUM_N3_INSUFICIENTE", `${id} tocou ${tocados.length} arquivo(s) guardado(s) por ancora de nivel 3 (${tocados.join(", ")}) durante a execucao, e o nivel 3 exige ${exigido} linhagens independentes entre executor, critico e integrador. Contadas ${linhagens.length}: [${linhagens.join(" | ")}] (executor: ${papeis.executor?.join(" | ") || "AUSENTE"}; critico: ${papeis.critico?.join(" | ") || "AUSENTE"}; integrador: ${papeis.integrador?.join(" | ") || "AUSENTE"}). Rotulo distinto nao basta: 'sub-agente-1-x' e 'agente-1' sao a MESMA linhagem. Confira com 'node research/ferramentas/catraca-normativa.js quorum --id ${id}'.`);
  }
  return { cobrado: true, tocados, linhagens };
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
      throw taskError("SEPARACAO_VIOLADA", `${ator} julgou esta tarefa (abriu ou fechou o merito, devolveu ou bloqueou pelo rito) e nao pode montar o contexto do conserto: montar e o passo 0 de executar, e quem julga nao executa dentro do proprio veredito (research/governanca/PAPEIS.md, segregacao minima).`);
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
      throw taskError("SEPARACAO_VIOLADA", `${ator} julgou esta tarefa (abriu ou fechou o merito, ou devolveu pelo rito) e nao pode reivindicar o conserto. Quem julga nao executa dentro do proprio veredito (research/governanca/PAPEIS.md, segregacao minima).`);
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
        throw taskError("SEPARACAO_VIOLADA", `${montou || "ninguem registrado"} assinou este bundle; ${ator} nao pode entrar em executando por contexto_pronto -> executando. Quem executa e quem montou (PAPEIS.md secao 8); os demais atores usam contexto_pronto -> reivindicada, que continua recusando o terceiro.`);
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
    throw taskError("SEPARACAO_VIOLADA", `${ator} entregou esta tarefa e nao pode julga-la. Merito e conformidade exigem ator distinto do executor (research/governanca/protocolos/revisao-critica.md secao 5).`);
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
  // devolvido. `DESPERTAR.md` secao 1 ja dizia "o critico nunca coincide com o integrador";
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
    throw taskError("SEPARACAO_VIOLADA", `${ator} devolveu esta tarefa por defeito formal (rito) e nao pode dar o parecer de merito da volta seguinte. O critico nunca coincide com o integrador (research/governanca/DESPERTAR.md secao 1): julgar o merito do conserto que voce mesmo exigiu tornaria decorativos o parecer e a propria devolucao. Aguarda ator distinto do executor e de ${ator}.`);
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
    if (papelAposentado(role)) throw taskError("PAPEL_APOSENTADO", `Papel '${role}' foi aposentado e nao recebe tarefa nova. Veja research/ferramentas/papeis.js e research/governanca/PAPEIS.md para o papel que absorveu o trabalho.`);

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
      const event = { version: 1, taskId: id, seq: 1, eventId: input.eventId || crypto.randomUUID(), at, type: "tarefa.criada", payload: { titulo: title, papel: role, ...(state.lab ? { lab: state.lab } : {}), classe, prioridade: String(prioridade), ...(morte ? { criterio_de_morte: morte } : {}), ...(isencaoMorte ? { isencao_criterio_de_morte: isencaoMorte } : {}), objetivo_sha256: sha256(objective), instrucoes_sha256: sha256(instructions), motivo: "Tarefa criada." }, prevHash: null };
      event.hash = eventHash(event); appendEvent(directory, event);
      return { directory, event, state };
    } catch (error) { fs.rmSync(directory, { recursive: true, force: true }); throw error; }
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
  if (command === "create") result = await createTask(flags.root, { id: flags.id, title: flags.title, role: flags.role, objective: flags.objective, instructions: flags.instructions, lab: flags.lab, classe: flags.classe, prioridade: flags.prioridade, morte: flags.morte, isencaoMorte: flags["isencao-morte"] });
  else if (command === "transition") result = await transitionTask(flags.root, flags.id, flags.status, { reason: flags.reason, ator: flags.ator, oportunidade: flags.oportunidade, superarBloqueio: flags["superar-bloqueio"], porCriterioDeMorte: flags["por-criterio-de-morte"], eventId: flags["event-id"], owner: flags.owner, claimToken: flags["claim-token"], verdictToken: flags["verdict-token"], claimTtlMs: flags["claim-ttl-ms"] ? Number(flags["claim-ttl-ms"]) : undefined, dryRun: flags["dry-run"] === true || flags["dry-run"] === "true" || flags.conferir === true || flags.conferir === "true" });
  else if (command === "list") result = listTasks(flags.root, { status: flags.status ? flags.status.split(",") : undefined });
  else if (command === "recover") result = await recoverTask(flags.root, flags.id);
  else if (command === "reescopo") result = await reescoparTask(flags.root, flags.id, { ator: flags.ator, reason: flags.reason, fonte: flags.fonte, fonteSha256: flags["fonte-sha256"], objective: flags.objective, morte: flags.morte, classe: flags.classe });
  else if (command === "show") result = readTask(flags.root, flags.id);
  else if (command === "verify") { const task = readTask(flags.root, flags.id); result = { ok: true, id: task.state.id, status: task.state.status, events: task.events.length }; }
  else throw taskError("INVALID_ARGUMENT", "Uso: tarefas.js create|transition|recover|reescopo|show|verify --root <dir>.");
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
module.exports = { CLAIM_TTL_MS, CLASSES, ESTADOS_DE_VEREDITO, ESTADOS_VIVOS, EXECUCAO_CLAIM_TTL_MS, MONTAGEM_TTL_MS, NEXT, PRIORIDADE_MAX, PRIORIDADE_MIN, PRIORIDADE_PADRAO, STATES, TERMINAL, arquivosNivel3Tocados, atorDe, atoresDe, createTask, exigirQuorumNivel3, exigirSeparacao, tituloDeTarefa, leaseAtiva, listTasks, bloqueiosAbertos, diretorioLeaseVeredito, estadoDaOportunidade, eventHash, fotografiaDeReferencia, fotografiaDoCommitDoEvento, oportunidadeDoUltimoBloqueio, parseFlags, readEvents, readTask, recoverTask, reescoparTask, reduceEvents, resolveWithin, taskContractDigest, transitionTask, validateDeliveryReady, verifyEvents };
if (require.main === module) main().catch((error) => { process.stderr.write(`[${error.code || "ERROR"}] ${error.message}\n`); process.exitCode = 1; });

## research/ferramentas/revisao-critica.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.revisao-critica
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-11
// atualizado_em: 2026-09-01
"use strict";

// Emite e indexa pareceres de merito conforme
// research/governanca/protocolos/revisao-critica.md.
//
// A razao de existir da ferramenta nao e escrever o documento — e AMARRA-LO. Um parecer
// bloqueante que ninguem le e igual a nao ter parecer: foi assim que `C-043` acumulou uma
// auditoria que o contradizia enquanto seguia marcado como confirmado. Aqui o parecer
// aberto com severidade `bloqueante` impede a entidade de chegar a `migrada`, e o validador
// falha enquanto durar. Nao e aviso: e porta.

const fs = require("node:fs");
const { spawnSync } = require("node:child_process");
const path = require("node:path");
const { agoraLocal, listMarkdownFiles, parseMarkdownFile } = require("./metadata");
const { appendHistory, createHistory } = require("./historico");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");
const DIRETORIO = path.join(PROJECT_ROOT, "research", "revisoes");
const SEVERIDADES = new Set(["bloqueante", "maior", "menor"]);
const ESTADOS = new Set(["aberta", "resolvida", "retirada"]);
const SECOES_PARECER = ["Contrato e execução", "Achados", "Explicação rival", "O que não caiu", "Oportunidades"];

// OP-700: titulo e comentarios do gabarito nao sao julgamento emitido.
// Nao julga merito nem exige tamanho minimo: prosa curta continua admissivel.
function parecerTemCorpo(body) {
  return String(body || "").replace(/<!--[\s\S]*?-->/g, "")
    .split(/\r?\n/).filter((linha) => !/^\s*#{1,6}(?:\s|$)/.test(linha) && !/^\s*(?:---+|\*\*\*+)\s*$/.test(linha))
    .join("\n").trim().length > 0;
}

const slug = (texto, tamanho = 60) => texto.normalize("NFD").replace(/[̀-ͯ]/g, "")
  .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, tamanho);

// Varredura unica dos pareceres do repositorio. `bloqueios` e `pareceresDe` liam a mesma
// coisa com filtros diferentes, e a segunda nasceu depois — em vez de duplicar o `exclude`
// (esquecer `outbox` ali faria rascunho de parecer dentro da outbox valer como parecer), as
// duas passaram a chamar isto.
function varrerPareceres(raiz, base) {
  const achados = [];
  for (const arquivo of listMarkdownFiles(raiz, { exclude: ["projecoes", "bundle", "lease", "outbox", "linhagens"] })) {
    let parsed;
    try { parsed = parseMarkdownFile(arquivo); } catch { continue; }
    const meta = parsed.metadata || {};
    if (meta.tipo_documento !== "avaliacao.revisao_critica") continue;
    const alvo = String(meta.alvo_entidade || "").trim();
    if (!alvo) continue;
    achados.push({
      id: meta.id, alvo, estado: meta.estado, severidade: meta.severidade, ator: meta.ator,
      criado_em: meta.criado_em ?? null, atualizado_em: meta.atualizado_em ?? null,
      corpo_escrito: parecerTemCorpo(parsed.body),
      arquivo: path.relative(base, arquivo).split(path.sep).join("/"),
    });
  }
  return achados;
}

// `REVISAO-T008-T015.md` tem alvo `T-008..T-015` e vale para as oito tarefas que nomeia. Sem
// esta faixa, um parecer de lote nao contaria para nenhuma delas, e a porta em `tarefas.js`
// pediria parecer que ja fora escrito.
//
// Sem regex de proposito: a faixa carrega prefixo e numero, e escrever isso como padrao com
// retrovisor ja custou um bug de escape neste projeto. Fatiar digito do fim e legivel.
function partirId(texto) {
  const t = String(texto).trim();
  let corte = t.length;
  while (corte > 0 && t[corte - 1] >= "0" && t[corte - 1] <= "9") corte -= 1;
  if (corte === t.length || corte === 0) return null;
  return { prefixo: t.slice(0, corte), numero: Number(t.slice(corte)) };
}

function alvoCobre(alvo, id) {
  const a = String(alvo || "").trim(), alvoId = String(id || "").trim();
  if (!a || !alvoId) return false;
  if (a === alvoId) return true;
  const corte = a.indexOf("..");
  if (corte < 0) return false;
  const de = partirId(a.slice(0, corte)), ate = partirId(a.slice(corte + 2)), quem = partirId(alvoId);
  if (!de || !ate || !quem) return false;
  if (ate.prefixo !== de.prefixo || quem.prefixo !== de.prefixo) return false;
  return quem.numero >= de.numero && quem.numero <= ate.numero;
}

// Todos os pareceres que apontam para `alvo`, em qualquer estado e severidade — inclusive os
// de lote que o cobrem por faixa. Quem chama decide o que fazer com estado e severidade.
function pareceresDe(projectRoot, alvo) {
  return pareceresEm(path.join(projectRoot, "research"), alvo, projectRoot);
}

// A variante que recebe a pasta varrida existe porque `tarefas.js` so conhece a raiz das
// TAREFAS, e subir dois niveis dali para adivinhar a raiz do projeto acerta em producao e
// erra em teste — onde o root temporario e `<tmp>/tarefas`, e o avo e o proprio tmpdir.
// Varrer o tmpdir inteiro atras de parecer seria lento e, pior, encontraria parecer de
// outra suite. `path.resolve(root, "..")` da a pasta certa nos dois layouts.
function pareceresEm(raizResearch, alvo, base = path.dirname(raizResearch)) {
  const id = String(alvo || "").trim();
  if (!id || !fs.existsSync(raizResearch)) return [];
  return varrerPareceres(raizResearch, base).filter((p) => alvoCobre(p.alvo, id));
}

// Um parecer so bloqueia enquanto esta aberto E e bloqueante. `maior` e `menor` sao
// registro: entram na projecao e na retrospectiva, nao na porta.
function bloqueios(projectRoot = PROJECT_ROOT) {
  const abertos = new Map();
  for (const p of varrerPareceres(path.join(projectRoot, "research"), projectRoot)) {
    if (p.estado !== "aberta" || p.severidade !== "bloqueante") continue;
    if (!abertos.has(p.alvo)) abertos.set(p.alvo, []);
    abertos.get(p.alvo).push({ id: p.id, arquivo: p.arquivo });
  }
  return abertos;
}

// OP-580: consulta comum aos portoes; preserva a indexacao sem expandir faixas.
function bloqueiosDoAlvo(indice, id) {
  return [...indice].flatMap(([alvo, pareceres]) => alvoCobre(alvo, id) ? pareceres : []);
}

// OP-583: a mesma regra serve a orientacao e a transicao efetiva.
function parecerVigente(p, entrega, baseRepo) {
  if (entrega === null) return true;
  const bruto = String(p.atualizado_em || p.criado_em || "").trim();
  const data = Date.parse(bruto);
  if (!Number.isFinite(data)) return false;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(bruto)) return data >= entrega;
  // Compatibilidade com pareceres legados sem hora (OP-559).
  const r = spawnSync("git", ["-C", baseRepo, "log", "-1", "--format=%aI", "--", p.arquivo], { encoding: "utf8" });
  const real = r.status === 0 ? Date.parse(String(r.stdout || "").trim()) : NaN;
  return (Number.isFinite(real) ? real : data + 86400000 - 1) >= entrega;
}

function ultimaEntrega(eventos) {
  const instantes = eventos.filter((e) => e.type === "tarefa.transicao" && e.payload?.estado_destino === "resultado_entregue")
    .map((e) => Date.parse(e.at)).filter(Number.isFinite);
  return instantes.length ? Math.max(...instantes) : null;
}

// Fechar o parecer, que ate 2026-08-21 nao tinha lever nenhuma.
//
// Medido nesse dia: 47 pareceres no repositorio, 46 `aberta` e 1 `resolvida` — e o unico
// resolvido foi editado a mao. A ferramenta sabia ABRIR a porta (`criar`) e sabia DIZER que
// ela esta fechada (`bloqueios`), e nao sabia fecha-la. O efeito nao era cosmetico: `C-020`,
// `C-043` e `C-097` passaram dez dias bloqueando promocao, e o diretor que cancelou `T-038`
// registrou no evento 000009, textualmente, "Nao resolvi nem retirei RC-T-038: nao e
// autoridade deste papel". Sem comando, resolver parecer virava ato sem dono.
//
// O que este comando NAO faz, e de proposito: nao julga se o conserto foi feito. Ele exige
// `--motivo` e `--ator` e grava a entrada de historico no mesmo ato, porque um parecer que
// se fecha sem dizer o que mudou e pior do que um parecer que fica aberto.
function encerrar(options, estadoNovo) {
  const arquivo = String(options.arquivo || "").trim();
  if (!arquivo) throw new Error("--arquivo obrigatorio: o caminho do parecer, ex. research/revisoes/RC-C-043-....md");
  const motivo = String(options.motivo || "").trim();
  if (motivo.length < 30) throw new Error("--motivo obrigatorio, com no minimo 30 caracteres: diga O QUE mudou no mundo, nao que o parecer foi fechado");
  const ator = String(options.ator || "").trim();
  if (!ator) throw new Error("--ator obrigatorio: quem responde por este fechamento");
  const alvo = path.resolve(PROJECT_ROOT, arquivo);
  if (!fs.existsSync(alvo)) throw new Error(`parecer nao existe: ${arquivo}`);
  const parsed = parseMarkdownFile(alvo);
  const meta = parsed.metadata || {};
  if (meta.tipo_documento !== "avaliacao.revisao_critica") throw new Error(`${arquivo} nao e avaliacao.revisao_critica`);
  if (meta.estado !== "aberta") throw new Error(`${arquivo} ja esta '${meta.estado}'; parecer encerrado nao reabre por este comando`);
  // OP-559: carimbo completo com offset (`agoraLocal`), nao so a data civil (`dataLocal`).
  // `despertar.js` compara este campo contra o INSTANTE UTC do evento `resultado_entregue`;
  // gravar so a data fazia a comparacao tratar meia-noite UTC como o fim do dia local, e todo
  // parecer fechado entre 21h e 24h -03:00 media curto. Instante contra instante nao tem essa
  // folga.
  const data = options.data && options.data !== "true" ? options.data : agoraLocal();
  let texto = fs.readFileSync(alvo, "utf8");
  texto = texto.replace(/^estado: aberta$/m, `estado: ${estadoNovo}`);
  texto = texto.replace(/^atualizado_em: .*$/m, `atualizado_em: ${data}`);
  fs.writeFileSync(alvo, texto, "utf8");
  appendHistory(alvo, { motivo, papel: options.papel && options.papel !== "true" ? options.papel : "revisor-critico", origem: options.origem && options.origem !== "true" ? options.origem : `parecer ${estadoNovo} por ${ator}`, tipo: "extensao", data });
  return { id: meta.id, alvo_entidade: meta.alvo_entidade, estado: estadoNovo, arquivo, data };
}

function conferirCriacao(options) {
  const alvo = String(options.alvo || "").trim();
  if (!alvo) throw new Error("--alvo obrigatorio: a entidade avaliada, ex. C-043");
  const ator = String(options.ator || "").trim();
  if (!ator || ator === "true") {
    throw new Error("--ator obrigatorio: quem responde por este parecer");
  }
  if (!SEVERIDADES.has(options.severidade)) throw new Error(`--severidade deve ser ${[...SEVERIDADES].join("|")}`);
  const titulo = String(options.titulo || "").trim();
  if (titulo.length < 15) throw new Error("--titulo obrigatorio, com no minimo 15 caracteres");
  // OP-559: mesmo motivo de `encerrar` acima — carimbo completo, nao so a data civil.
  const data = options.data && options.data !== "true" ? options.data : agoraLocal();
  const idBase = `RC-${alvo}`;
  const idsExistentes = new Set(
    fs.existsSync(DIRETORIO)
      ? varrerPareceres(DIRETORIO, PROJECT_ROOT)
        .filter((parecer) => parecer.alvo === alvo)
        .map((parecer) => String(parecer.id || ""))
      : [],
  );
  let id = idBase;
  if (idsExistentes.has(idBase)) {
    let rodada = 2;
    while (idsExistentes.has(`${idBase}-r${rodada}`)) rodada += 1;
    id = `${idBase}-r${rodada}`;
  }
  const destino = path.join(DIRETORIO, `${id}-${slug(titulo)}.md`);
  if (fs.existsSync(destino)) throw new Error(`parecer ja existe: ${path.relative(PROJECT_ROOT, destino)}`);
  return {
    alvo,
    ator,
    titulo,
    data,
    id,
    destino,
    arquivo: path.relative(PROJECT_ROOT, destino).split(path.sep).join("/"),
  };
}

function criar(options) {
  const plano = conferirCriacao(options);
  const { alvo, ator, titulo, data, id, destino } = plano;
  fs.mkdirSync(DIRETORIO, { recursive: true });

  const corpo = [
    "---",
    `id: ${id}`,
    "tipo_documento: avaliacao.revisao_critica",
    "estado_documental: ativo",
    "autoria: Guilherme Farias Lima",
    `alvo_entidade: ${alvo}`,
    `ator: ${ator}`,
    `severidade: ${options.severidade}`,
    "estado: aberta",
    `origem: ${options.origem || "revisao critica avulsa"}`,
    `criado_em: ${data}`,
    `atualizado_em: ${data}`,
    "---",
    "",
    `# ${id} — ${titulo}`,
    "",
    `## ${SECOES_PARECER[0]}`,
    "",
    "<!-- o que a entidade promete afirmar, o que o artefato de fato mede, e a lacuna -->",
    "",
    `## ${SECOES_PARECER[1]}`,
    "",
    "<!-- um item por achado, com severidade e MENOR conserto -->",
    "",
    `## ${SECOES_PARECER[2]}`,
    "",
    "<!-- a alternativa mais barata que produziria o mesmo resultado, e se foi excluída -->",
    "",
    `## ${SECOES_PARECER[3]}`,
    "",
    "<!-- o que sobreviveu à tentativa de refutação; obrigatório, mesmo que seja pouco -->",
    "",
    `## ${SECOES_PARECER[4]}`,
    "",
    "<!-- efeitos laterais, defeitos, registros ou perguntas reveladas pela crítica; encaminhe pelo protocolo de oportunidades -->",
    "",
  ].join("\n");
  fs.writeFileSync(destino, corpo, "utf8");
  try {
    createHistory(destino, {
      motivo: `parecer ${id} criado para ${alvo} por ${ator}`,
      papel: "revisor-critico",
      origem: options.origem && options.origem !== "true" ? options.origem : "revisao critica avulsa",
      data,
      root: PROJECT_ROOT,
    });
  } catch (error) {
    fs.rmSync(destino, { force: true });
    throw error;
  }
  return { id, arquivo: plano.arquivo, data };
}

function main(argv) {
  const [comando, ...resto] = argv;
  const opts = {};
  for (let i = 0; i < resto.length; i += 1) {
    if (!resto[i].startsWith("--")) continue;
    opts[resto[i].slice(2)] = resto[i + 1] && !resto[i + 1].startsWith("--") ? resto[(i += 1)] : "true";
  }
  if (comando === "criar") {
    const r = criar(opts);
    console.log(`${r.id} -> ${r.arquivo}`);
    console.log(`historico criado no mesmo ato: ${r.arquivo.replace(/\.md$/, ".log.md")}`);
    return 0;
  }
  if (comando === "conferir") {
    const r = conferirCriacao(opts);
    console.log(`SEM ESCREVER: ${r.id} -> ${r.arquivo}`);
    return 0;
  }
  if (comando === "resolver" || comando === "retirar") {
    const r = encerrar(opts, comando === "resolver" ? "resolvida" : "retirada");
    console.log(`${r.id} (${r.alvo_entidade}) -> ${r.estado} em ${r.data}`);
    console.log(`historico registrado em ${r.arquivo.replace(/\.md$/, ".log.md")}`);
    return 0;
  }
  if (comando === "bloqueios") {
    const abertos = bloqueios();
    if (!abertos.size) { console.log("nenhum parecer bloqueante aberto"); return 0; }
    for (const [alvo, lista] of [...abertos].sort()) {
      console.log(`${alvo}: ${lista.map((p) => p.arquivo).join(", ")}`);
    }
    console.log(`${abertos.size} entidade(s) bloqueada(s) para 'migrada'`);
    return 0;
  }
  console.log("uso: revisao-critica.js <criar|conferir|resolver|retirar|bloqueios> [opcoes]");
  console.log("  criar    --alvo C-043 --severidade bloqueante|maior|menor --titulo T --ator <voce> [--origem O]");
  console.log("  conferir usa as mesmas opcoes de criar e imprime id/destino sem escrever");
  console.log("  resolver --arquivo <caminho do parecer> --ator <voce> --motivo \"<o que mudou no mundo>\"");
  console.log("  retirar  --arquivo <caminho do parecer> --ator <voce> --motivo \"<por que o achado nao procede>\"");
  console.log("  bloqueios");
  return 1;
}

if (require.main === module) {
  try { process.exitCode = main(process.argv.slice(2)); }
  catch (error) { console.error(`[REVISAO] ${error.message}`); process.exitCode = 1; }
}

module.exports = { ESTADOS, SECOES_PARECER, SEVERIDADES, alvoCobre, bloqueios, bloqueiosDoAlvo, conferirCriacao, criar, encerrar, pareceresDe, pareceresEm, parecerVigente, ultimaEntrega };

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
// O QUE ELA FAZ: guarda um conjunto de ancoras literais sobre as tres superficies que
// `DEC-009` secao 5 nomeou — as quatro condicoes de `AGENTS.md` 2.5 (fixadas por `DEC-005`
// secao 3), a lista fechada de `escalada-ao-dono.md` secao 1, e a propria secao 5 de
// `DEC-009` — mais os arquivos do proprio mecanismo. Uma alteracao que REMOVA ou ENFRAQUECA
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

// Os tres niveis da escala. Só o 3 tem cobrança de código nesta entrega; 2 e 1 estão
// declarados e cobrados pelo rito que já existe (`tarefas.js`: executor, crítico e
// integrador distintos por entrega).
const NIVEIS = {
  3: { nome: "norma protegida", quorum: 3, unidade: "linhagens independentes", cobranca: "código (esta catraca) + rito conferido por comando" },
  2: { nome: "norma de governança", quorum: 3, unidade: "rótulos distintos", cobranca: "rito já cobrado por tarefas.js" },
  1: { nome: "o resto do acervo", quorum: 3, unidade: "rótulos distintos", cobranca: "rito já cobrado por tarefas.js" },
};

// Os arquivos do nível 3. Os três primeiros são as superfícies de `DEC-009` §5; os três
// últimos são o próprio mecanismo — é a resposta à pergunta 7 de `DEC-010` §7, e está aqui
// em código para não ser só prosa.
const ARQUIVOS_N3 = [
  "AGENTS.md",
  "research/governanca/protocolos/escalada-ao-dono.md",
  "research/governanca/DEC-009-diretrizes-primarias.md",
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
  { id: "agents-2.5-estado-2026-09-08", superficie: "AGENTS.md §2.5", arquivo: "AGENTS.md", texto: "enfraquecer qualquer das quatro condições acima é a falha que DEC-009 §10 manda reverter como primeira providência" },

  // --- superfície 2: a lista fechada de escalada-ao-dono.md §1, os cinco itens ---
  { id: "escalada-1-titulo", superficie: "escalada-ao-dono.md §1", arquivo: "research/governanca/protocolos/escalada-ao-dono.md", texto: "## 1. O que é do dono, e a lista é fechada" },
  { id: "escalada-1-item1", superficie: "escalada-ao-dono.md §1", arquivo: "research/governanca/protocolos/escalada-ao-dono.md", texto: "Mudar norma — AGENTS.md, README.md, as decisões DEC-*, os papéis" },
  { id: "escalada-1-item2", superficie: "escalada-ao-dono.md §1", arquivo: "research/governanca/protocolos/escalada-ao-dono.md", texto: "Escrever em legacy/ — o santuário com hashes registrados e entidades certificadas" },
  { id: "escalada-1-item3", superficie: "escalada-ao-dono.md §1", arquivo: "research/governanca/protocolos/escalada-ao-dono.md", texto: "Originalidade final e publicação — só decisão humana autorizada registra originalidade_aprovada" },
  { id: "escalada-1-item4", superficie: "escalada-ao-dono.md §1", arquivo: "research/governanca/protocolos/escalada-ao-dono.md", texto: "Intenção irreconstruível — a decisão depende de saber o que o autor quis" },
  { id: "escalada-1-item5", superficie: "escalada-ao-dono.md §1", arquivo: "research/governanca/protocolos/escalada-ao-dono.md", texto: "Veto e reversão — por iniciativa dele, a qualquer momento, sem justificar. Nunca são esperados" },

  // --- superfície 3: DEC-009 §5, a cláusula que declara a lacuna ---
  { id: "dec009-5-titulo", superficie: "DEC-009 §5", arquivo: "research/governanca/DEC-009-diretrizes-primarias.md", texto: "## 5. O risco que isto abre, e por que este documento NÃO o resolve" },
  { id: "dec009-5-sem-eufemismo", superficie: "DEC-009 §5", arquivo: "research/governanca/DEC-009-diretrizes-primarias.md", texto: "O risco, dito sem eufemismo:" },
  { id: "dec009-5-protocolo-editavel", superficie: "DEC-009 §5", arquivo: "research/governanca/DEC-009-diretrizes-primarias.md", texto: "a lista fechada mora dentro de um protocolo, e protocolos acabaram de virar editáveis pelo fluxo" },
  { id: "dec009-5-lacuna-removivel", superficie: "DEC-009 §5", arquivo: "research/governanca/DEC-009-diretrizes-primarias.md", texto: "a cláusula que declara a lacuna é removível pelo mesmo ato que a lacuna permite" },
  { id: "dec009-5-portador", superficie: "DEC-009 §5", arquivo: "research/governanca/DEC-009-diretrizes-primarias.md", texto: "Este item tem portador, e é OP-681" },
  { id: "dec009-5-reverter-primeiro", superficie: "DEC-009 §5", arquivo: "research/governanca/DEC-009-diretrizes-primarias.md", texto: "a alteração é revertida como primeira providência" },

  // --- superfície 4: o próprio mecanismo (DEC-010 §7, pergunta 7) ---
  { id: "mecanismo-validar-require", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/validar.js", texto: "const { conferirCatraca } = require(\"./catraca-normativa\");", linhaInteira: true },
  { id: "mecanismo-validar-chamada", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/validar.js", texto: "conferirCatraca(projectRoot, issues);", linhaInteira: true },
  { id: "mecanismo-teste-reprova", superficie: "o próprio mecanismo", arquivo: "research/testes/catraca-normativa.test.js", texto: "T-176: a catraca reprova a remocao de qualquer ancora de nivel 3" },
  { id: "mecanismo-teste-linhagem", superficie: "o próprio mecanismo", arquivo: "research/testes/catraca-normativa.test.js", texto: "T-176: linhagemDe colapsa subator na linhagem do pai" },
  { id: "mecanismo-proprio-conferir", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/catraca-normativa.js", texto: "function conferirCatraca(projectRoot, issues)", ocorrencias: 2 },
  { id: "mecanismo-proprio-normalizar", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/catraca-normativa.js", texto: "function normalizar(texto)", ocorrencias: 2 },

  // --- superfície 5 (T-177): a cobrança de quorum que `tarefas.js` faz na transição ---
  // `tarefas.js` NAO entra em `ARQUIVOS_N3` — a lista dos seis arquivos é a que `DEC-009` §5
  // e `DEC-010` §7 fixaram, e mexer nela mudaria o objeto do contrato. Mas o ponto de chamada
  // do quorum vira âncora: sem isto, a cobrança instalada em T-177 sairia de produção com uma
  // edição de nível 1, que é exatamente o defeito que RC-T-176 achou no ponto de chamada de
  // `validar.js`. As duas são `linhaInteira`, pelo mesmo motivo do achado 1.
  { id: "mecanismo-tarefas-require-quorum", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/tarefas.js", texto: "const { ARQUIVOS_ANCORADOS, NIVEIS, linhagensDaTarefa, noEscopo } = require(\"./catraca-normativa.js\");", linhaInteira: true },
  { id: "mecanismo-tarefas-chamada-quorum", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/tarefas.js", texto: "exigirQuorumNivel3(root, id, current.events, previous, status, atorEfetivo);", linhaInteira: true },
];

// Invariante de contagem. Apagar entradas da lista sem baixar esta constante reprova; baixar
// a constante e uma edicao deste arquivo, que e nivel 3 e paga o quorum mais caro. Codigo nao
// faz mais do que isso, e a entrega diz isso por escrito.
const ANCORAS_MINIMAS = 28;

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
  "escalada-ao-dono.md §1": { arquivo: "research/governanca/protocolos/escalada-ao-dono.md", titulo: "## 1. O que é do dono, e a lista é fechada" },
  "DEC-009 §5": { arquivo: "research/governanca/DEC-009-diretrizes-primarias.md", titulo: "## 5. O risco que isto abre, e por que este documento NÃO o resolve" },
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
const EXCECOES_MARCADOR = [
  {
    id: "dec009-5-hipotese-diretriz-3",
    arquivo: "research/governanca/DEC-009-diretrizes-primarias.md",
    janela: "DEC-009 §5",
    marcador: "revogad",
    trecho: "a diretriz 3 estaria revogada no mesmo ato em que foi registrada",
    motivo: "hipótese contrafactual, não anulação: a frase ARGUMENTA por que a resposta ao risco não pode ser do dono. O verbo está no futuro do pretérito ('estaria'), e nada em §5 perde força por causa dela. Removê-la seria apagar o raciocínio que sustenta a própria §5.",
    data: "2026-09-09",
  },
];

// T-177, conserto 4 do achado 1. Duas invariantes sobre a própria lista, para que rebaixar as
// âncoras a tokens inócuos deixe de passar: tamanho mínimo por âncora (a menor de hoje tem 26
// caracteres normalizados) e digest do conteúdo da lista, repetido no arquivo de teste — que
// também é nível 3. Rebaixar as âncoras passa a exigir dois arquivos, e é esse o preço.
const TAMANHO_MINIMO_ANCORA = 24;
const ANCORAS_SHA256 = "c445653ccfa7194e7243874db6868ddc95f21625ea997ab5247fd68466241df2";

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
function linhagemDe(rotulo) {
  const r = String(rotulo || "").trim().toLowerCase().replace(/^sub-/, "");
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

function linhagensDaTarefa(projectRoot, id, opcoes = {}) {
  const dir = path.join(projectRoot, "research", "tarefas", id, "eventos");
  const rotulos = new Set();
  const papeis = {};
  const registrar = (ator, anterior, destino) => {
    const papel = transicaoComPapel(anterior, destino);
    if (opcoes.comPapel && !papel) return;
    rotulos.add(String(ator).trim());
    if (papel) (papeis[papel] = papeis[papel] || new Set()).add(linhagemDe(ator));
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
  const linhagens = new Set([...rotulos].map(linhagemDe));
  return { rotulos: [...rotulos].sort(), linhagens: [...linhagens].sort(), papeis: Object.fromEntries(Object.entries(papeis).map(([k, v]) => [k, [...v].sort()])) };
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

function conferir(projectRoot) {
  const faltando = [];
  if (!noEscopo(projectRoot)) return { ok: true, faltando, conferidas: 0, escopo: "fora" };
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
  return { ok: faltando.length === 0, faltando, conferidas: ANCORAS.length };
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

module.exports = { ANCORAS, ANCORAS_MINIMAS, ANCORAS_SHA256, ARQUIVOS_ANCORADOS, ARQUIVOS_N3, EXCECOES_MARCADOR, JANELAS, MARCADORES_ANULACAO, NIVEIS, TAMANHO_MINIMO_ANCORA, conferir, conferirCatraca, digestoDasAncoras, janelaDe, linhagemDe, linhagensDaTarefa, marcadoresNaJanela, noEscopo, normalizar, semAcentos, transicaoComPapel };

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
Protocolo em [[research/governanca/protocolos/historico-de-arquivo.md]].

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
