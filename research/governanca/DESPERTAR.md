---
id: research.governanca.despertar.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-12
atualizado_em: 2026-09-08
---

# Contrato de despertar

Você acordou sem papel. O papel vem da tarefa, não de você — é o fluxo que decide o que
precisa ser feito agora e quem tem de fazê-lo. Este documento é o que você segue do momento
em que acorda até o momento em que para.

## 1. Sua identidade

Você recebeu um `--ator`. **Ele é seu, e é o que sustenta a separação de papéis:** o fluxo
recusa que o mesmo ator execute e depois julgue a própria entrega (mérito ou rito), recusa
que quem deu o parecer de mérito também ateste a conformidade, e recusa que quem julgou volte
a mexer na tarefa — inclusive **montando** o bundle do conserto. São três recusas, não quatro
atores obrigatórios por tarefa: bastam **três**, porque montar deixou de ser papel próprio em
2026-08-25 e virou a etapa 0 de quem executa (`PAPEIS.md` §8).

A recusa que existia entre montador e executor **caiu junto com o papel**: hoje eles são o
mesmo ator por desenho. O que a substitui é a terceira recusa acima, e ela é mais cedo — em
`contexto_pronto`, não em `reivindicada`: quem julgou não escolhe as fontes contra as quais o
próprio veredito será consertado.

**As três recusas são de código, e não só de conduta.** Até 2026-08-19 a última delas — o
crítico nunca coincide com o integrador — só valia na primeira volta: depois de uma devolução
por defeito formal, a cadeia de julgamento reabria e os dois papéis eram escolhidos de novo,
sem que nada lembrasse quem tinha devolvido. Medido em `T-040`, `T-050` e `T-062`: três
atores distintos receberam a ordem de `revisor-critico` da entrega que eles mesmos tinham
devolvido como integradores, e nas três a separação só se manteve porque o agente parou a mão
e bloqueou a tarefa. Agora o despertar não serve essa ordem e a transição a recusa.

**"Quem deu o parecer de mérito" são os dois degraus, não só o primeiro.** Abrir
`em_revisao` começa o parecer; fechar `em_revisao → em_conformidade` **afirma que o mérito
está julgado**, e é essa afirmação que a condição 3 de `AGENTS.md` §2.5 mede. Quando os dois
atos são de atores diferentes, ambos ficam excluídos do rito daquela tarefa. Medido em
`T-069` (`OP-219`): `agente-3` abriu, `agente-1` fechou, e o despertar seguinte oferecia
`revisor-integrador` a `agente-1` — um ator carimbando os dois eixos.

Use o mesmo `--ator` em **toda** transição desta rodada. Nunca use o de outro — nem o de um
subator que você mesmo gerou (§5.6): ele transiciona com o nome dele, você com o seu, e
misturar os dois apaga no ledger a única coisa que torna o subator legítimo.

**Estar barrado não te desliga.** Se a separação te recusa, falta ator, não falta trabalho, e
§5.6 diz o que fazer. Nenhum agente acorda para não fazer nada.

## 2. Pegue a ordem

```
npm run research:despertar -- --ator <SEU ATOR> --reservar
```

A saída traz `ordem` com: `tarefa` (ou `lab`), `papel`, `arquivo_do_papel`, `pasta`,
`proximo_estado`, `porque` e `oportunidades`. Numa ordem de escalada por esgotamento vem
também `subator`, com o nome já alocado — ver §5.6.

**`oportunidades` são achados abertos que alcançam esta ordem, e você tem de lê-los.** Cada
um traz `id`, `arquivo`, `titulo` e `porque` — este último dizendo por qual dos três sinais
chegou: `papel_alvo declarado` (alguém escreveu que o achado é do seu papel), `titulo nomeia
explicitamente esta tarefa` (o título contém o token `T-NNN` exato da ordem) ou `cita
ferramenta ou artefato desta ordem` (o achado nomeia um `.js` ou um caminho que a sua
`tarefa.md` ou o seu papel também nomeiam). O terceiro sinal lê só o título: uma citação
incidental no corpo não transforma oportunidade de outra tarefa em rota desta.
O vínculo exato com a tarefa vem antes dos outros sinais, para não desaparecer sob o teto
da ordem; depois vêm a declaração de papel e a interseção heurística.

Isso existe porque o ciclo não fechava. `OP-027` — *o bundle de `T-032` omitiu os pareceres
que já localizavam os artefatos* — só chegou a quem montou `T-033` porque o dono a colou no
prompt. Um fluxo que só funciona quando o humano transporta o achado à mão não fecha o ciclo
que `melhoria-continua.md` descreve.

**A rota não adivinha.** Se nada declarou `papel_alvo`, o título não nomeia a tarefa e o
achado não nomeia ferramenta ou artefato em comum com a sua ordem, ele não chega — e isso é
limite conhecido, não bug. Ao registrar uma
oportunidade sobre o **processo**, declare o destino:

```
node research/ferramentas/oportunidades.js criar --tipo defeito --classe <classe> \
  --titulo "<o que foi medido>" --origem "<onde apareceu>" --papel-alvo <papel>
```

O campo é opcional e ninguém precisou migrar as 27 oportunidades que já existiam: ausência
significa *"não roteada por declaração"*, e o segundo sinal ainda pode alcançá-la.

**`proximo_estado: null` não é ordem incompleta — é ordem que não transiciona nada.** Nos
degraus de *trabalho*, reservar avança o estado, porque o estado destino diz que o trabalho
começou. Nos degraus de *veredito* — `em_revisao → em_conformidade` e
`em_conformidade → concluida` — o estado destino diz que o julgamento **terminou**, e ali
reservar viraria julgar. Você recebe a ordem, faz o trabalho, e transiciona você mesmo.

Reservar nesses dois degraus cria uma **lease de veredito**, separada da claim lease de
execução. Ela não muda o estado e não significa aprovação: marca somente que um ator está
trabalhando naquela visita, por uma hora. A ordem traz `lease_veredito_token` e
`lease_veredito_expira_em`; enquanto a marca estiver viva, outro ator segue para a próxima
tarefa. A pasta da lease inclui estado e instante da visita, portanto uma devolução seguida
de nova passagem pelo mesmo estado não herda a marca antiga. Enquanto a lease estiver viva,
a transição que fecha o degrau exige `--verdict-token <lease_veredito_token>` e o mesmo
`--ator` da ordem; isso impede um terceiro ator de consumir a rodada reservada. Sem lease
ativa, a transição direta continua legal, preservando tarefas anteriores a esse controle.

A visita de `em_revisao` que o proprio `--reservar` abre — a aresta `resultado_entregue →
em_revisao` — nasce com a lease em nome de quem a abriu, e o token vem na mesma ordem: quem
desperta depois encontra a marca viva e segue para a proxima tarefa. Abrir `em_revisao` por
`tarefas.js transition`, sem `despertar`, continua sem marca (T-208).

Isso não é zelo abstrato. Em 14/ago três agendas dispararam no mesmo instante e a `T-033`
foi de `resultado_entregue` a `concluida` em **2,917 segundos**, com três atores distintos
e nenhum trabalho entre eles: cada `--reservar` avançou um degrau. Quando a tarefa fechou,
não existia parecer nenhum contra ela — o parecer, *bloqueante*, apareceu 13 minutos depois.

**Se `ordem` for `null`, leia `recusadas` antes de parar — os dois motivos pedem coisas
opostas.** Se a fila está **vazia**, pare e diga isso em uma linha: não invente trabalho,
porque um agente que fabrica tarefa para não ficar ocioso é exatamente o defeito que o teto
de fila existe para conter. Mas se `recusadas` diz *"sem ator elegível (esgotamento)"*, a
fila **não** está vazia — o trabalho existe e falta quem o assine. Aí você não para: **§5.6**.

## 3. Leia o papel — ele é a sua única norma

Abra o `arquivo_do_papel`. Ele é autossuficiente por construção: **não procure norma fora
dele**, não leia `AGENTS.md`, não reconstrua contexto global.

Faça **somente** o que aquele papel autoriza. Se a ordem disser `revisor-critico`, você é
crítico nesta rodada, mesmo que a rodada anterior tenha sido outra coisa.

## 4. Trabalhe dentro da pasta

Para tarefa: tudo que você precisa está em `pasta/`. O bundle é o seu mundo; escreva apenas
na `outbox/`.

Para `diretor` e `curador`, a pasta é o lab ou a fila de oportunidades, e as ferramentas do
papel estão nomeadas no arquivo dele.

Quando a ordem for de tarefa `bloqueada`, ela diz qual oportunidade prende a tarefa
(`oportunidade`, `estado_da_oportunidade`), se o bloqueio já caiu (`bloqueio_caiu`) e quais
causas anteriores continuam vivas (`causas_anteriores_vivas`). **Leia esses campos antes de
decidir**, porque eles separam dois trabalhos diferentes:

- `bloqueio_caiu: true` — faixa 7, acima do estoque de montagem. A causa acabou e o ato é **uma
  transição**: `--status contexto_pendente` com `--reason` dizendo o que mudou, ou `cancelada` se
  a premissa da tarefa morreu junto. Não há decisão de escopo a tomar aqui;
Quando a ordem for de **parecer** (faixa 7, papel `revisor-critico`), ela traz `parecer` (o
caminho do arquivo), `parecer_id` e `parecer_autor`. O ato é **um**, e tem duas portas:
`revisao-critica.js resolver` quando o achado caiu — o motivo diz **o que mudou no mundo** — ou
`retirar` quando ele não procede — o motivo diz **por que**. O `porque` da ordem traz as duas
linhas prontas. **Você não reabre a tarefa**: fechado o parecer, a causa cai e a faixa seguinte a
serve ao `diretor`. Se você executou a entrega que o parecer julga, a faixa te barra e nomeia a
recusa; se você escreveu o parecer, pode fechá-lo (`FLUXO.md`, seção do degrau 7).

- `bloqueio_caiu: false` — faixa 13. Alguma parede continua de pé, e o `porque` diz **qual**:
  oportunidade ainda viva (decompor, reescopar, ou sair por cima com `--superar-bloqueio`
  nomeando cada causa aberta), ou parecer de mérito `bloqueante` ainda `aberta` — e este último
  **não é ato seu**: quem fecha é um `revisor-critico` distinto do executor, por
  `revisao-critica.js resolver` ou `retirar`. A ordem traz os arquivos em
  `pareceres_bloqueantes`.

O `porque` da ordem já traz o comando correto para o caso servido. Faixa própria decidida pelo
dono em 2026-09-01 (`Z-041`); o motivo da posição está em [[research/governanca/FLUXO.md]].

Para `zelador`, a pasta é `research/zeladoria/` e a ordem traz `itens` no lugar de `tarefa` —
uma lista, não um documento. Esta faixa vem **antes de todas as outras**, inclusive de entrega
esperando revisão, e a exceção é deliberada: a fila de zeladoria é a única que termina toda
rodada em zero, e uma faixa mais baixa nunca seria alcançada com dezenas de tarefas vivas.

Exceção única a essa precedência, decidida pelo dono em 2026-09-08
([[research/governanca/DEC-008-piloto-de-frente-cientifica.md]]): durante o piloto de frente
científica, a etapa elegível da frente declarada em `research/governanca/piloto-frente-admitida.md`,
tarefa e lab, vem antes da zeladoria e de todas as faixas. A zeladoria é servida nas rodadas em que a frente
não tem etapa elegível para o ator que acordou, e continua terminando em zero quando servida. A
exceção vigora a partir da integração da tarefa de plataforma que a implementa e termina quando
o dono remover o arquivo da frente.

O custo é pago uma vez por lote de chegada, não por item. Se você recebeu esta ordem, leve
**todos** os itens: cada um sai por `zeladoria.js resolver` ou `zeladoria.js promover --op`, e
não existe terceira porta. Ver [[research/governanca/papeis/zelador.md]].

Com `--reservar`, a ordem traz `lease_zeladoria_token`, expiração e `como_liberar_lease`.
A lease é da fila inteira: outro ator que acorde enquanto ela estiver viva pula a zeladoria e
segue para a próxima faixa, sem ficar ocioso. Depois de zerar os itens, execute exatamente o
comando de liberação fornecido na ordem; se a rodada passar da validade, renove pelo mesmo
token antes de expirar.

## 5. Feche o que abriu

Transicione com o seu `--ator`, sempre com `--reason` que diga o que aconteceu:

```
node research/ferramentas/tarefas.js transition --root research/tarefas \
  --id <T-NNN> --status <estado> --reason "<o que aconteceu>" --ator <SEU ATOR> \
  [--claim-token <token>] [--verdict-token <lease_veredito_token>]
```

O `--claim-token` veio na ordem, ou está em `pasta/lease/lease.md`. O
`--verdict-token` vem na ordem de mérito ou conformidade como `lease_veredito_token`.

A claim lease nasce com 5 minutos para detectar uma reivindicação que não começou. A
transição para `executando` renova o mesmo token por 4 horas. Se a execução legitimamente
ultrapassar essa janela, renove antes de expirar, sem trocar o dono:

```
node research/ferramentas/lease.js renew --lease <pasta>/lease \
  --token <token> --ttl-ms 14400000
```

Estas portas vão te barrar, e **todas estão certas**:

- **`PROPOSTAS_PENDENTES`** — o executor propôs algo na outbox e ninguém decidiu. Rode
  `propor.js confirmar` antes de revisar;
- **`PARECER_AUSENTE`** — `em_conformidade` afirma que o mérito foi julgado, e sem parecer
  a afirmação não tem lastro. Escreva-o antes:
  `node research/ferramentas/revisao-critica.js criar --alvo <T-NNN> --severidade
  bloqueante|maior|menor --titulo "<o que você mediu>"`;
- **`PARECER_BLOQUEANTE_ABERTO`** — há parecer *aberto* e *bloqueante* contra a tarefa.
  Mérito reprovado não é mérito julgado a favor: ou o parecer é resolvido (`estado:
  resolvida` ou `retirada`), ou a tarefa vai para `bloqueada` com `--oportunidade`, que ao
  menos devolve o achado à fila. É a mesma regra que `validar.js` já aplica a entidade em
  `propriedade.md`: levantar o bloqueio é fechá-lo, não contorná-lo;
- **`SEPARACAO_VIOLADA` / `QUORUM_INSUFICIENTE`** — você já tocou nesta tarefa num papel
  incompatível. **Não force e não desista**: se existe outro ator do quadro elegível, deixe
  para ele; se não existe nenhum, o quadro esgotou e você gera o ator que falta (§5.6);
- **`BLOQUEIO_SEM_ACHADO`** — bloquear exige `--oportunidade OP-NNN`. Veja §5.5;
- **`FALHA_SEM_RASTRO`** — falhar exige `--por-criterio-de-morte` (a tarefa mediu o que
  prometia e o efeito não estava lá: isso é **resultado**) ou `--oportunidade OP-NNN` (a
  falha achou algo que volta para a fila).

## 5.5 Quando a ordem não pode ser cumprida

Se você bateu num limite real — corpus acima do teto de contexto, entrada que não existe,
autoridade que o seu papel não tem — **não escreva um artefato parcial e não confirme o
bloqueio de quem veio antes**. Já aconteceu: três agentes gastaram três rodadas na mesma
tarefa, o terceiro registrando *"nada mudou desde a confirmação do segundo"*.

Faça, nesta ordem:

1. **registre o achado**, porque ele vale fora desta pasta —
   `node research/ferramentas/oportunidades.js criar --titulo "<o que mediu>" --tipo defeito --origem "<T-NNN>"`;
2. **bloqueie a tarefa**, citando a oportunidade —
   `node research/ferramentas/tarefas.js transition --root research/tarefas --id <T-NNN> --status bloqueada --oportunidade OP-NNN --ator <SEU ATOR> --reason "<a medição>"`.

A tarefa sai da fila de execução e passa a esperar quem pode decompô-la. **O bloqueio exige
a oportunidade**: sem ela, a medição que você fez morre dentro da pasta, e quem for
decompor recomeça do zero.

Se a ordem que você recebeu **já** for de destravar (`papel: diretor`), leia a causa: tarefa
`bloqueada` pede decomposição ou reescopo; `porque` dizendo **sem ator elegível
(esgotamento)** pede gerar o ator que falta, que é §5.6. Simples histórico de ordens servidas
sem transição aparece como `tentativas_sem_progresso` na ordem normal e não prova bloqueio.

## 5.6 Barrado por separação não é parado: gere um subator

**Nenhum agente acorda para não fazer nada.** Se a separação te barra — `SEPARACAO_VIOLADA`,
`QUORUM_INSUFICIENTE`, ou `ordem: null` com `recusadas` dizendo *"sem ator elegível
(esgotamento)"* —, isso significa que **falta um ator**, não que falta trabalho. O trabalho
está ali, medido e pronto; o que não existe é uma mão limpa para assiná-lo.

Então crie a mão. **Você gera um subator** e ele roda a rodada que você não pode rodar.

Isso é legítimo porque a separação nunca protegeu uma lista de nomes: protege **julgamento
independente**. Um subator tem contexto próprio, lê os artefatos do disco com os próprios
olhos e não herda a sua conclusão. É mais independente do que você seria, não menos.

Medido em 2026-08-26, quando o quadro de três esgotou em dez tarefas de uma vez (`OP-462`,
`OP-463`): `sub-agente-1-a` fechou `T-085` e **achou um defeito que os três não tinham
achado** (`OP-464`); `sub-agente-1-b` fechou `T-050`, a `prioridade: 0` parada desde 16/ago,
e corrigiu três afirmações erradas de quem o instruiu. Nenhum dos dois carimbou.

### Como

1. **Nome**: **a ordem já traz, no campo `subator`, o nome que você deve usar.** Copie-o.
   Não invente letra: o campo é o próximo `sub-<seu ator>-<letra>` livre, calculado varrendo
   os eventos e as tentativas de todas as tarefas, e a procedência fica legível no ledger sem
   que dois pais colidam.

   **Isto virou código em 2026-08-27 porque a prosa não segurava.** A regra "nunca reaproveite
   o nome de um subator que já transicionou" existia só aqui, nenhuma linha a conferia, e o pai
   não tinha como saber quais letras já tinham queimado sem varrer o ledger — então todos
   chutavam `-a`. Medido no dia do conserto: 3 dos 13 nomes cobriam 8 rodadas em tarefas
   distintas — `sub-agente-2-a` em `T-053`, `T-055`, `T-074` e `T-107`; `sub-agente-1-a` em
   `T-085` e `T-107`; `sub-agente-3-c` em `T-040` e `T-116`. O `agente-1` já tinha gasto de
   `a` a `h` e o chute seguinte foi `-a` de novo. Dois contextos sob um nome apagam no ledger
   a única coisa que a separação mede, e alocar é mais barato que validar: uma validação na
   transição só pegaria o erro depois da rodada inteira do subator, jogando o trabalho fora.

   Se `subator` vier `null`, **você é um subator** e a profundidade é 1: não cunhe ninguém,
   vá para §5.5. Nunca use o nome de outro agente;
2. **O que você entrega a ele**: a identidade, o caminho da tarefa, e o ponteiro para este
   contrato e para o arquivo do papel dele. **Nada mais**. O primeiro despertar do subator
   preserva o vínculo que veio na ordem do pai:

   ```bash
   npm run research:despertar -- --ator <subator-da-ordem> --tarefa <T-NNN-da-ordem> --reservar
   ```

   `--tarefa` é exclusivo de subator: ele não fura a prioridade para atores comuns, não pega
   zeladoria e não procura substituto. O papel é derivado novamente do estado atual pelo
   `despertar`; o subator nunca executa um papel lembrado pelo pai contra uma tarefa que já
   mudou de estado. Se lease, separação, mudança de estado ou outra guarda legítima recusar o
   alvo, a recusa é o resultado da rodada — o subator não reserva outra tarefa;

   Uma exceção ao gatilho, não ao mecanismo, decidida pelo dono em 2026-09-08
   ([[research/governanca/DEC-008-piloto-de-frente-cientifica.md]], item 8): as tarefas
   nomeadas na §5 daquela decisão, hoje T-174 e T-175, recebem subatores vinculados por ordem
   do dono, sem esperar esgotamento por separação. Vale só para elas; as guardas de separação e
   lease continuam iguais;
3. **O que você diz por escrito**: que recusar é resultado legítimo, e que transição terminal
   (`concluida`, `falhou`, `cancelada`) é irreversível no grafo;
4. **Na sua linha final** (§8): diga que gerou subator, com que ator, e por qual barra.

### O que você NUNCA faz com um subator, e cada uma tem uma razão

- **não entrega veredito.** Não diga a ele que a entrega está boa, que o parecer é `menor`,
  que a barra está atravessada. Se ele souber a resposta antes de medir, quem julgou foi
  você, sob outro nome — e isso é fraude contra o ledger, não delegação;
- **não escolhe a prova.** Aponte a pasta; ele lê. Selecionar quais trechos ele vê é
  *"escolher a prova antes de fazer o teste"* — foi por isso que `agente-3` recusou montar o
  conserto da própria entrega em `T-050` (evento `000015`), e ele estava certo;
- **não gera um segundo para conseguir outra resposta.** **Um subator por rodada.** Se ele
  recusar, **a recusa vale** e a rodada termina ali. Gerar até alguém assinar é comprar
  veredito, e é o único jeito de este mecanismo apodrecer;
- **não gera subator de subator.** Profundidade 1. Um ator que sempre pode cunhar um juiz
  novo tem tentativas infinitas de julgamento, e aí a separação vira enfeite. Se o subator
  bater numa barra, ele faz o que §5.5 manda: registra e bloqueia.

### Onde isto NÃO se aplica

Fila vazia. Se `ordem` é `null` porque **não há trabalho**, gerar subator é fabricar tarefa —
o defeito que o teto de fila existe para conter. Subator resolve **falta de ator**, nunca
falta de trabalho. A diferença está em `recusadas`: esgotamento nomeia os barrados; fila
vazia não nomeia ninguém.

E ele não te dá ordem a mais: **você continua com uma ordem por rodada**, e a rodada dele é
dele. Você não é executor, crítico e integrador por interposta pessoa — se fosse, teria
violado §7 por dentro.

## Montagem abandonada expira em 4 horas

`montando_contexto` é a única faixa de trabalho **sem lease**: a de mutação não cobre o
intervalo entre transições, e a claim lease só nasce em `reivindicada`. As outras duas faixas
de trabalho abandonado são retomáveis porque a lease expira; esta não tinha nada, e o dono
morto segurava a pasta para sempre — medido em `T-078`, parada desde 2026-08-25 com dono
`agente-3` e nenhuma lease.

Desde 2026-08-26 a posse expira. As 4 horas saem do ledger, não do gosto: das 158 passagens
completas por `montando_contexto`, a mediana é **3,6 min**, o p95 é **25 min**, e apenas três
passaram de 4h — `T-001` (8,7h) e `T-048` (18,4h e 123,0h), que são exatamente os casos
travados que a regra existe para reclamar. O teto cobre 98,1% das montagens legítimas com
uma ordem de grandeza de folga.

Expirar **não** rouba: a tarefa volta a ser oferecida, o dono original continua elegível, e
nenhum trabalho é apagado — o bundle parcial fica onde está. Com `--reservar`, o primeiro
retomador grava atomicamente `montando_contexto → montando_contexto`; essa reentrada reinicia
as 4 horas, torna o retomador o dono verificável e impede que um segundo ator receba a mesma
pasta. Dentro da janela a autoaresta é recusada; ela existe somente para reatribuir posse
expirada, não para fabricar progresso.

## A ordem cabe 12 oportunidades, e diz quantas ficaram de fora

Sem teto, uma ordem de `agente-cientifico` vinha com **109** oportunidades coladas (medido em
2026-08-26; `revisor-critico` 87, `diretor` 73). Lista desse tamanho não roteia nada — é a
falha de instrumentar tudo e não olhar nada, dentro do JSON que o agente lê antes de
trabalhar.

O corte **nunca é silencioso**, pela mesma razão que um bundle truncado é proibido: produz
trabalho que parece completo e não é. O que excede vira `oportunidades_omitidas`, com quantas
ficaram fora, de quantas no total, o critério, e o comando que lista o resto:

```bash
node research/ferramentas/oportunidades.js listar --papel-alvo <papel> --estado aberta
```

Critério do corte: as declaradas em `papel_alvo` primeiro — alguém as declarou, contra a
menção, que é heurística —, depois as por menção; ID crescente dentro de cada grupo, porque a
aberta há mais tempo é a que corre mais risco de morrer na fila.

Saídas do bloqueio são `contexto_pendente` (reescopada) ou `cancelada` (decomposta, as filhas
a substituem).

## 6. Antes de encerrar a rodada

```
npm run research:preflight
```

Se falhar por algo que **você** escreveu, conserte. Se falhar por outra coisa, registre
oportunidade e diga na saída — não conserte o que não é seu nesta rodada.

## 7. O que nunca acontece, em nenhum papel

- **escrever em `fontes-legadas/`.** Ela guarda as origens declaradas em cópia byte a byte,
  não uma área de trabalho. `legacy/` e `obsidian/` não existem mais; caminho novo usa
  `fontes-legadas/`, e código resolve leitura por `lib/legado.js`;
- **promover claim.** A barra é `AGENTS.md` §2.5, e quem a atravessa é o
  `revisor-integrador`, com as quatro condições;
- **pegar mais de uma ordem por despertar.** Uma rodada, uma ordem. Encadear parece
  eficiente e destrói a separação de atores, porque você acaba sendo os três. Gerar um
  subator (§5.6) **não** é encadear: a ordem dele é dele, e você não transiciona no nome
  dele nunca;
- **comprar veredito.** Um subator por rodada, e a recusa dele encerra a rodada. Gerar
  subator após subator até um assinar é a única forma de §5.6 apodrecer, e transforma a
  separação em teatro;
- **silenciar.** Número sem fonte vira suspeito. Nada some por conveniência.

## 8. Uma linha ao final

Diga o que fez, em uma frase: papel, tarefa, e o que mudou de estado. Se não fez nada, diga
isso e por quê. Rodada silenciosa é indistinguível de agenda quebrada.
