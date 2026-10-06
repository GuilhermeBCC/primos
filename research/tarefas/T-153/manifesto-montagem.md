---
id: montagem:T-153:7d938ffd-8145-42b4-96ec-06ba5401ab49
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-06
atualizado_em: 2026-10-06
autoria: Guilherme Farias Lima
gerado_por: revisor-integrador
tarefa_id: T-153
papel: revisor-integrador
tarefa_sha256: f18ecceb1f054414c6460a99dbc6802e07530bfa5280d6eab4f92a1174525b3c
tarefa_contrato_sha256: aff09d4c279096cfd7e5975e11135149314f4b0679c636dc765927cff459b60f
outbox: [resultado.md]
outbox_opcional: [codigo/*.js, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-153

## Instrucoes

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

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| research.manifesto | research/MANIFESTO.md | 66d0a5a69e26451cc32d4a24c953225d34ff1dce0eabb32ab04adc03531dc977 | perfil normativo e papel |  |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |  |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |  |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | af9cbfbd5f4f155f7db1a2098c2529d8ea3c1a74e13080ac0d62ae01b15c66ac | perfil normativo e papel |  |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |  |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |  |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |  |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |  |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |  |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 4ebcee17dc83f3446babc44bb23a8d2cf368997779e077b897c8eda85250b437 | perfil normativo e papel |  |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | 8ba5231b6fd861ea7424c57090a602b02635fc97d68a241a0a985d12ecb2b93e | perfil normativo e papel |  |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |  |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | c380b052e2785bee61685512b1e33c6a30d60532f33c81b9d20b04ec4bab0e45 | perfil normativo e papel |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 10e3a28e0dbe2062632443d8c255f3f7f9e1240095b07f488b3f0276a6009dbb | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | 99226f19366b2bb6124b07d6aea5325a10b8dd6928ed41d08dddd48789b46335 | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 189578670f0e19216dd0b7d56378123d5b61a98ee9fb157caec1dc43f63060cc | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | cd2927f3022bee9123543b79d53080a8186b017242e4ebd87836cdb5395dd857 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 13c56b98548fcee43761749d0b469d10769fca3120ac7e868cf290211635af58 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | c000dc683daf0a028426462ab088a8856a6d1afae2171d46ee518f49f34be592 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | c7a5753f43a4c39a2a0402675d4d5cc3c7fb102eaf9ceef276cda405cd8add3e | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 65b6f57bf3f2d0f844fa7b3b23151eba3447c6c43cea01ee3760b798c7ccf0c8 | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 7ec6767b47386bef7e17a34b58fce39b7b18407553b95c96edd8bf698f127b0d | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | 2eb964914fa488abd383572650bd8be9625496d28b8c6ba8d9abc42d78cd2267 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |
| PROP-T-150 | research/tarefas/T-150/outbox/propostas.md | 2b5b1c2fd9ec14551a7969b7b604688c5338126549aa8f35c99556b9a3500c0d | o ANEXO com a redacao proposta para AGENTS.md 2.10 (T-150 cancelada, imutavel) |  |
| research.ferramentas.catraca-normativa | research/ferramentas/catraca-normativa.js | 265e38393141d655696948c7f588351d8ed949ec2264cc2cb435709d174916a6 | catraca do nivel 3 (DEC-010/T-176): o que a integracao em AGENTS.md tem de atravessar |  |
| research.ferramentas.busca-literal | research/ferramentas/busca-literal.js | 31ed901cd96c32a21cb92f489dfd16d9630b558d8f106f21696f9458adeef876 | a ferramenta do fluxo que o anexo cita (T-152 concluida); usar para a varredura do criterio de morte |  |
| DEC-009 | research/governanca/DEC-009-diretrizes-primarias.md | e3173fe61684e804b35c281ce73662ae4c7979696b132a34b50e3850b5f1f31c | superou a premissa 'norma e do dono' (secao 4) e nomeia as superficies de nivel 3 (secao 5) |  |
| DEC-010 | research/governanca/DEC-010-o-quorum-de-norma-escala-com-o-nivel-dela.md | da753fb57c6e62e05268a754aedb9b1d0792e43bb5253953056d95341ddce628 | quorum de norma por nivel; AGENTS.md e nivel 3 |  |
| research.protocolo.escalada-ao-dono.v1 | research/governanca/protocolos/escalada-ao-dono.md | 35a829c4ee01185cebcade10011fe903c6b90d3a644d8a4fcf2769bb7e705fb0 | lista fechada secao 1 citada por AGENTS.md 2.5 e por DEC-009 |  |
| RES-T-176 | research/tarefas/T-176/outbox/resultado.md | eb144670fb884787592bda54fb17e93cacb1b45cc9d655a365f926a661fb858b | desenho do quorum de nivel 3; T-176 falhou (gatilho 3 do criterio de morte) — limite conhecido | falhou |
| OP-598 | research/oportunidades/OP-598-grep-i-f-aborta-exit-134-neste-ambiente-e-sob-pipe-devolve-z.md | 163682fd3c96095fa9c9b2223444a8ad0ff58bea8e0c39da5927efb1aba34e1a | fonte do defeito grep -i -F citado pelo anexo |  |
| OP-599 | research/oportunidades/OP-599-instancia-medida-do-defeito-de-op-598-numa-entrega-viva-t-12.md | c1876ea35fca853a40dbaf40dca2b71e3ba353f033ccf1171c36ab29195ea9cb | instancia medida do defeito em T-120 citada pelo anexo |  |
| OP-741 | research/oportunidades/OP-741-bundle-de-t-153-monta-sem-o-anexo-com-a-redacao-pronta-de-ag.md | 53b8a0815520c98d0e6b6de92478972d85fc19db67e52840202d31300d36b34c | a causa do bloqueio que esta remontagem conserta |  |
| montagem:T-120:1856f4e5-2a2a-44aa-add3-64c3fc44e2a5 | research/tarefas/T-120/manifesto-montagem.md | f3c277297dc8ccd411d7110b504d9f99d55fb89753788030befb24b0f5f04c75 | fonte dos termos publicados como zero com grep -icF (secao 14); T-120 falhou |  |
| bundle:457dc79c-f0c8-4e24-88f8-f08e122fff1b:instrucoes | research/tarefas/T-150/bundle/instrucoes.md | 310b0ac9486831bd6a0028b6aa29309ee49474e4645fdb5b7c2ffb6d874a0e52 | ANEXO A: bytes integrais de paper_spectralsquarefree.tex (sha 625d1548...), corpus do criterio de morte |  |

## Exclusoes

| caminho | motivo |
|---|---|
| AGENTS.md | nao congelavel pelo resolvedor (raiz do projeto, sem front matter nem research-meta, sem linha em propriedade.md). Conteudo INTEGRAL transcrito no ANEXO B das Instrucoes, com sha256 pinado e receita de reconferencia; a reversao foi conferida no ato da montagem. |
| artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/paper_spectralsquarefree.tex | fora de research/ e de fontes-legadas/, sem propriedade registrada: o resolvedor nao o congela. Os bytes integrais ja estao no ANEXO A de research/tarefas/T-150/bundle/instrucoes.md (em Arquivos), com o mesmo sha256 625d154837c4150fec47a9918c1a983fb3bb561cfd144123ab450141fc31d8d0 que sha256sum devolveu sobre o vivo na montagem. A autoridade cientifica do artigo nao e reivindicada: ele e corpus de bytes do criterio de morte. |
| artigos/** exceto o .tex acima | EXCLUSAO EM BLOCO: esta tarefa nao produz nem revisa artigo. |
| research/tarefas/T-150/outbox/** exceto propostas.md; research/tarefas/T-152/**; research/tarefas/T-176/outbox/** exceto resultado.md | EXCLUSAO EM BLOCO: tabelas, codigo e pre-registros dessas tarefas nao sao necessarios para redigir a clausula nem para o criterio de morte; a ferramenta resultante de T-152 entra como research/ferramentas/busca-literal.js. |
| research/tarefas/T-120/** exceto manifesto-montagem.md | EXCLUSAO EM BLOCO: a fonte dos termos e a secao 14 do manifesto; a entrega e o desfecho de T-120 estao resumidos em OP-599. |
| research/oportunidades/** exceto OP-598, OP-599, OP-741 | EXCLUSAO EM BLOCO: as demais oportunidades roteadas pela ordem (OP-827, OP-829, OP-830, OP-832, OP-835, OP-843, OP-844) nao tratam de afirmacao de ausencia nem de AGENTS.md 2.10. |
| bundle anterior de T-153 (agente-1, 2026-09-15) | substituido por esta remontagem; movido para fora do repositorio (scratchpad do agente-4), nao apagado. Manifesto anterior idem. |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
