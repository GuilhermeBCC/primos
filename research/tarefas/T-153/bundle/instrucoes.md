---
id: bundle:37898554-8f20-4f8b-9259-62dbc03dfccd:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: revisor-integrador
bundle_id: bundle:37898554-8f20-4f8b-9259-62dbc03dfccd
---

# Instrucoes

Proposta pelo executor de T-150, confirmada por agente-1. Motivo declarado: **`OP-598` mediu que a norma de hoje nao segura este defeito, e o texto de §2.10 concorda por omissao.** §2.10 manda nomear o comando; em `T-120` o comando **estava nomeado** (`grep -icF`, `manifesto-montagem.md:573`) e a medicao mesmo assim nao aconteceu. A regra protege contra medicao nao declarada, nao contra comando declarado que falha calado. A redacao proposta esta no anexo abaixo, **pronta**, para que quem tiver a autoridade so precise decidir — eu nao a escrevo em `AGENTS.md`, e nao e por timidez: norma e do dono (`zelador.md` §5), e um executor que edita a norma pela qual sera julgado fecha o circuito que a separacao de atores existe para abrir. CRITERIO DE MORTE: se, escrita a clausula, a varredura de `paper_spectralsquarefree.tex` §5 por `Perron` feita SOB a norma nova ainda puder produzir zero linhas sem que nada no rito acuse — isto e, se a norma nao alterar o que um revisor consegue cobrar —, a clausula e enfeite e cai. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### REMONTAGEM (agente-4, 2026-10-06) — o que mudou desde o bundle anterior

O bundle anterior (agente-1, 2026-09-15) foi bloqueado em `OP-741`: nao continha o anexo com a
redacao proposta, nem o proprio `AGENTS.md`. O diretor `agente-2` reescopou a tarefa (evento
`000007`) e nomeou o que a remontagem precisa incluir. Este bundle inclui, alem do perfil
automatico:

1. `research/tarefas/T-150/outbox/propostas.md` (`PROP-T-150`, tarefa produtora `cancelada`,
   portanto imutavel) — o **anexo** com a redacao proposta comeca na secao
   `## Anexo — redacao proposta para AGENTS.md §2.10`;
2. `AGENTS.md` — **transcrito integralmente no ANEXO B abaixo**, porque o resolvedor nao o
   congela (raiz do projeto, sem front matter nem bloco `research-meta`; declarado em
   `Exclusoes`). A secao alvo e a `### 2.10`;
3. `research/governanca/papeis/zelador.md` (ja vinha no perfil), `research/ferramentas/catraca-normativa.js`,
   `research/governanca/DEC-009-diretrizes-primarias.md`, `research/governanca/DEC-010-o-quorum-de-norma-escala-com-o-nivel-dela.md`,
   `research/governanca/protocolos/escalada-ao-dono.md` e `research/tarefas/T-176/outbox/resultado.md`
   (tarefa `falhou`; congelada conscientemente com `origem_estado=falhou`, e o ultimo evento de
   `T-176` registra que o gatilho 3 do criterio de morte dela disparou — leia-a como desenho
   com limite conhecido, nao como mecanismo aprovado);
4. `research/ferramentas/busca-literal.js` — a "ferramenta do fluxo" que o anexo cita;
5. fontes dos numeros do anexo: `research/oportunidades/OP-598-...md`, `OP-599-...md`,
   `research/tarefas/T-120/manifesto-montagem.md` (secao 14 contem a lista de termos buscados
   com `grep -icF`) e `OP-741-...md`;
6. o corpus do criterio de morte: `research/tarefas/T-150/bundle/instrucoes.md`, cujo **ANEXO A**
   transcreve os bytes integrais de
   `artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/paper_spectralsquarefree.tex`
   com sha256 pinado `625d154837c4150fec47a9918c1a983fb3bb561cfd144123ab450141fc31d8d0`
   (34621 B). Na montagem, `sha256sum` do arquivo vivo devolveu exatamente esse digest.

### ENTREGA (`outbox/resultado.md`), conforme o reescopo do diretor

a. a **redacao final** da clausula para `AGENTS.md` §2.10, partindo do anexo de `PROP-T-150`
   (sem reescreve-lo do zero); **cada numero** do anexo (ex.: os 22 termos de `T-120`, as
   grafias `-iF`/`-Fi`/`-icF`, a data 2026-09-04) com fonte por comando sobre o bundle — conte,
   nao copie a contagem de quem afirmou;
b. a **aplicacao do criterio de morte**: a varredura de `Perron` na secao 5 do `.tex`
   (ANEXO A de `T-150/bundle/instrucoes.md`) feita sob a norma nova — motor, denominador e
   controle positivo publicados — e a resposta explicita a pergunta do criterio: a norma nova
   altera o que um revisor consegue cobrar? Se nao altera, a clausula cai, e isso e resultado;
c. a declaracao de que a escrita em `AGENTS.md` **nao** e feita por esta entrega: ela so ocorre
   na integracao, com o quorum de nivel 3 que `DEC-010` exige, conferido pela catraca. Esta
   tarefa nao edita `AGENTS.md` nem qualquer outra norma viva; o texto proposto fica na outbox.

Busca literal de termo exato usa `research/ferramentas/busca-literal.js` com controle positivo,
nunca `grep -i -F` (`OP-598`). Use somente o bundle; nao leia o repositorio nem escreva fora da
outbox. Se faltar contexto, registre a lacuna e devolva/bloqueie pelo rito.

### ANEXO B — `AGENTS.md` integral

Origem: `AGENTS.md` na raiz do projeto. sha256 do arquivo = `30ca75a3b7fd1dccd820f168668ae914ff585d9af4c7ebc782165e499d1a480a`, 17494 B, LF, termina
em newline. Cada linha abaixo leva **4 espacos** prefixados (para que os titulos `## ` do arquivo
nao abram secoes neste manifesto). Para reconferir: remova exatamente os 4 primeiros caracteres
de cada linha entre os marcadores `INICIO-AGENTS` e `FIM-AGENTS` (exclusive), junte com `\n`,
acrescente `\n` final e calcule o sha256 — tem de devolver o digest acima.

INICIO-AGENTS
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
FIM-AGENTS

## Equivalencias de caminhos legados

- `legacy/brain/.research/RETRACTIONS.md` -> `fontes-legadas/brain/.research/RETRACTIONS.md` (sha256 `662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d`)
- `legacy/brain/.research/STATE.md` -> `fontes-legadas/brain/.research/STATE.md` (sha256 `1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab`)
- `legacy/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
