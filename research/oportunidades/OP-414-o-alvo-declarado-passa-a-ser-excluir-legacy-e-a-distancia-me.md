---
id: OP-414
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: decisao do dono, 2026-08-25: o alvo e excluir legacy/, nao remendar as referencias
papel_alvo: diretor
criado_em: 2026-08-25
atualizado_em: 2026-08-27
---

# OP-414 — o alvo declarado passa a ser EXCLUIR legacy/, e a distancia medida ate poder excluir e 0 de 630 entidades em migrada, 2.777 arquivos nao-.md fora de qualquer inventario, e 19 consumidores vivos alem do server.js que serve o app inteiro de dentro do legado

## Oportunidade

`legacy/` pode deixar de existir no repositorio sem que nenhuma autoridade se perca — e hoje
nao pode. Este registro declara o alvo e mede a distancia ate ele. Ele **nao** propoe apagar
agora, e **nao** substitui [[research/migracao/PLANO-BRAIN.md]]: declara o destino que aquele
plano nao declara.

O que muda de direcao: ate aqui todo achado sobre o legado propunha **fazer as referencias
funcionarem** (`OP-170`, `OP-186`, `OP-262`, `OP-279`, `OP-317`, e as duas direcoes de custo
de `OP-233`). O alvo agora e o oposto — **sair** do legado, nao remendar o caminho ate ele.
Quem for escrever tarefa a partir de qualquer OP sobre `obsidian/` precisa saber disso antes
de escolher o conserto.

## Por que vale

Enquanto as duas arvores forem autoritativas ao mesmo tempo, o repositorio esta no dual-write
que [[research/MANIFESTO.md]] e [[research/governanca/FLUXO.md]] §11 (antes `PROTOCOLO-DE-CONVIVENCIA.md`, commit 348f3182) proibem —
e a proibicao nao e teorica: `research/migracao/pendencias.md` fecha dizendo, em texto,
*"`obsidian/` continua autoritativo"*.

E o passivo **cresce**. A medicao de 2026-08-25 registrada em `OP-233` mostrou oito
oportunidades **ja abertas** ganhando citacao ao prefixo morto dentro de uma hora, com o total
de abertas parado: cada rodada que registra achado sobre o legado reescreve o endereco que
depois vai precisar ser desfeito.

Ordem de grandeza do que esta parado do outro lado: `legacy/` tem **4.043 arquivos** e **1,2 GB**.

## Custo estimado

Alto, e a decomposicao importa mais que o total: sao quatro frentes independentes, e tres delas
ja tem dono documental. Nao e trabalho de uma sessao.

**Frente 1 — autoridade.** `research/migracao/propriedade.md` registra **630 entidades**:
374 `validada`, 252 `preparada`, 4 `legado`, e **0 `migrada`**. `validada` certifica que a
copia e fiel; so `migrada` transfere autoridade
([[research/governanca/FLUXO.md]] §11 (antes `protocolos/migracao-entidade.md`, commit 348f3182) §"O que cada fase exige"). A barra por
entidade e a de `DEC-004` §3 com a condicao 3 substituida por `DEC-005`: artefato regenerivel,
nenhum parecer bloqueante aberto, um parecer de merito do `revisor-critico`, e conformidade do
`revisor-integrador`. Hoje ha **9 entidades bloqueadas** — `node research/ferramentas/revisao-critica.js bloqueios`.

**Frente 2 — inventario.** O inventario de migracao cobre so os `.md`: **1.266** dos 4.043
arquivos. Os outros **2.777** nunca foram inventariados — 758 `.py`, 430 `.js`, 411 `.txt`,
321 `.cpp`, 123 `.json`, 101 `.csv`, 49 `.c`, 36 `.pdf`, 32 `.tex`. E o codigo que produziu os
numeros dos claims. Ja registrado por `OP-073`, que continua valendo por si.

**Frente 3 — consumidores dentro de `research/`.** Sete ferramentas leem `legacy/`
(`montar-contexto.js`, `validar.js`, `planejar.js`, `propor.js`, `recertificar.js`,
`auditar-escala.js`, `projetar-espinha.js`) e dez normas vivas apontam para la, incluindo
`DESPERTAR.md`, `PAPEIS.md` e quatro arquivos de papel.

**Frente 4 — consumidores fora de `research/`.** `server.js` serve o aplicativo **inteiro** de
dentro do legado: `caminhoLegado()` de `lib/legado.js` resolve a raiz e as rotas entregam
`index.html` e o resto de dentro dela. Tambem `brain.js` e `test/brain-file-backend.test.js`.
Esta frente ja estava nomeada em `PLANO-BRAIN.md` §Fase 4, item 15 — *"enquanto o frontend ler
`obsidian/brain/`, marcar algo como `migrada` cria o dual-write que a arquitetura proibe. Isso
e trabalho de engenharia que ninguem comecou"*. Continua sem comecar.

A ordem recomendada ja existe e nao e deste registro reescrever: `PLANO-BRAIN.md` §8.

## Critério de morte

Duas medicoes, e qualquer uma derruba este registro na forma em que ele esta escrito.

1. **A frente 4 e menor do que este texto afirma.** Num worktree descartavel, mover `legacy/`
   para fora da arvore e rodar `npm run research:preflight` e `npm test`. Se ambos passarem,
   as frentes 3 e 4 nao sao bloqueio de exclusao e sim de leitura sob demanda, e o programa
   encolhe. Medicao barata — **executada em 2026-08-25**, resultado na secao seguinte.
2. **A frente 1 nao e por entidade.** Se o `revisor-integrador` estabelecer que a autoridade
   pode ser transferida em **bloco** — um congelamento unico do legado por digest mais
   projecao — em vez de entidade a entidade pela fase `migrada`, entao as 630 entidades deixam
   de ser caminho critico e o custo cai de anos para semanas. **Investigado em 2026-08-25** —
   ver secao propria: o bloco esta proibido pela §4 do `PROTOCOLO-DE-CONVIVENCIA`, e a
   pergunta que sobrou nao e essa.

**O que este registro NAO pode virar:** tarefa que apague qualquer coisa. Nenhuma tarefa
derivada daqui exclui arquivo antes de as quatro frentes fecharem, e a exclusao em si e ato do
dono.

## Resultado do critério de morte 1 — executado em 2026-08-25

Par de controle num clone local descartavel (`git clone --local`), mesma arvore, duas
execucoes. A unica diferenca entre elas e a presenca de `legacy/`.

| execucao | `npm run research:preflight` | `npm test` |
|---|---|---|
| **com `legacy/`** (controle) | PASSOU, saida 0 | saida 0 — 129 testes, 129 `pass`, 0 `fail` |
| **sem `legacy/`** | FALHOU, saida 1, **700 erros** | saida 1 — 102 testes, 90 `pass`, **12 `fail`** |

Os 700 erros, por familia:

| familia | quantos | onde |
|---|--:|---|
| `origem legada nao existe` | 630 | `research/migracao/propriedade.md` — uma por entidade |
| `Wikilink nao resolvido` apontando para `legacy/brain/REGISTRY.md` | 70 | `research/evidencias/brain/C-*/evidencia.md` |

**E o mesmo 700 de `OP-170`.** Aquela oportunidade mediu, quando o rename `obsidian/` ->
`legacy/` entrou fora do rito, exatamente as mesmas duas familias com os mesmos numeros — 630
e 70. Renomear o legado e apagar o legado produzem o **mesmo conjunto de falhas**: o validador
tem 700 dependencias duras da arvore legada, e o nome dela nao importa. Isso reduz a frente 3
a uma lista fechada e contavel, o que e uma boa noticia — mas nao a elimina.

**Nos testes, 27 testes nao falham: eles somem.** De 129 para 102, porque tres dos sete
arquivos que o `npm test` executa moram dentro do legado —
`legacy/labs/_governanca/tests/lease-lock.test.js`, `ledger-operacional.test.js` e
`template_contract.test.js`. Os 12 `fail` restantes vem de `test/registry-parser.test.js`,
que invoca `legacy/scripts/validate_registry.js` como subprocesso. Ha ainda 13 scripts
`legado:*` em `package.json` apontando para dentro de `legacy/`.

**Ruido controlado.** As 172 linhas `mudou fora do protocolo — digest nao bate` aparecem nas
**duas** execucoes: sao artefato do checkout novo do clone (fim de linha), o mesmo efeito que
`OP-026` descreveu em 12/ago. Nao entram na conta dos 700.

**Veredito: o criterio de morte 1 NAO foi atingido.** As frentes 3 e 4 sao bloqueio real de
exclusao, e nao leitura sob demanda. O programa nao encolhe por aqui. O criterio de morte 2
foi investigado logo em seguida, na secao abaixo.

## Investigação do critério de morte 2 — 2026-08-25

O criterio 2 foi escrito como *"transferencia em bloco: um congelamento unico do legado por
digest"*. Levantadas as normas, ele **nao pode existir nessa forma** — e existe uma forma
vizinha que a norma ja autoriza.

**1. O bloco esta proibido, e por texto explicito.**
[[research/governanca/FLUXO.md]] §11 (antes `PROTOCOLO-DE-CONVIVENCIA.md`, commit 348f3182) §4: *"A unidade de corte e uma
linhagem/tarefa fechada, **nunca o repositorio inteiro**."* Nao e questao aberta; e norma
vigente. O criterio 2, como escrito, esta morto.

**2. Mas a unidade que a norma nomeia nao e a entidade — e a linhagem.** As 630 entidades de
`research/migracao/propriedade.md` ja estao distribuidas em 14 linhagens mais 87 registros
fora de qualquer linhagem:

| linhagem | entidades | fase |
|---|--:|---|
| `ccl` | 197 | `validada` |
| `stv` | 141 | `preparada` |
| `psq` | 90 | `validada` |
| (fora de linhagem) | 87 | 83 `preparada`, 4 `legado` |
| `shd` | 35 | `validada` |
| `ipr` | 28 | `validada` |
| `ces` | 13 | `preparada` |
| `prp` | 12 | `validada` |
| `icg` | 8 | `preparada` |
| `mer` | 7 | `validada` |
| `ctb` | 5 | `validada` |
| `lgb` | 3 | `preparada` |
| `kum` | 2 | `preparada` |
| `gea`, `grc` | 1 cada | `preparada` |

**3. Nenhuma linhagem mistura fase.** Cada uma das 14 esta inteiramente numa unica fase. Isso
nao foi declarado em lugar nenhum — e o que a tabela mostra quando se agrupa por destino. Sete
linhagens concentram **as 374 `validada`**: `ccl` 197, `psq` 90, `shd` 35, `ipr` 28, `prp` 12,
`mer` 7, `ctb` 5. Na pratica, a linhagem **ja e** a unidade de trabalho.

**4. A contradicao que ninguem reconciliou.**
[[research/governanca/FLUXO.md]] §11 (antes `protocolos/migracao-entidade.md`, commit 348f3182) chama-se "Migracao de uma entidade" e
manda no passo 6 *"mudar em uma unica alteracao para `migrada`"*; `DEC-004` §3 fala em parecer
bloqueante *"contra a entidade"*. Os dois escrevem a barra **por entidade**.
`PROTOCOLO-DE-CONVIVENCIA` §4 fixa a unidade de corte **por linhagem**. Nenhum documento
reconcilia os dois, e a diferenca entre as duas leituras e o tamanho da frente 1: **630 atos
ou 15**.

**5. A fase orfa.** `legado_projetado` aparece na enumeracao em
`PROTOCOLO-DE-CONVIVENCIA.md:36`, `propriedade.md:16` e `:683`, e
`papeis/montador-contexto.md:26`, e **quatro ferramentas** ja a tratam como
`research/`-autoritativa — `projetar.js:77` e `:200`, `propriedade.js:107`, `validar.js:457`.
A tabela "O que cada fase exige" de `migracao-entidade.md` tem tres linhas — `preparada`,
`validada`, `migrada` — e `legado_projetado` **nao esta nela**. Nenhuma norma diz o que ela
exige nem quem a concede, e **zero entidades** estao nela. E uma porta construida, ligada aos
consumidores, e sem fechadura escrita. O passo 7 do mesmo protocolo — *"gerar o legado somente
como projecao, entao encerrar consumidores antigos"* — descreve o que ela provavelmente
deveria significar, mas descrever nao e definir barra.

**As tres perguntas para o `revisor-integrador`**, nesta ordem:

1. A barra de `DEC-004` §3 com a emenda de `DEC-005` aplica-se **por entidade** ou **por
   linhagem fechada**? Se por linhagem, a frente 1 cai de 630 atos para 15.
2. O que a fase `legado_projetado` exige, e quem a concede? Ela ja transfere autoridade em
   quatro ferramentas sem barra escrita em norma nenhuma. **Esta pergunta saiu daqui e virou
   `OP-417`**, com objeto proprio e criterio de morte proprio — quem responder, responde la;
   este registro so consome a resposta.
3. Quais das sete linhagens `validada` (`ccl`, `psq`, `shd`, `ipr`, `prp`, `mer`, `ctb` — 374
   entidades) satisfazem os sete requisitos de `PROTOCOLO-DE-CONVIVENCIA` §4 como linhagem
   fechada, e quais podem cortar hoje?

**O que esta investigacao NAO estabelece.** Nenhuma das tres respostas. Levantar norma nao e
decidir, e a decisao nao e deste papel. O que mudou e que a pergunta deixou de ser *"da para
fazer em bloco?"* — que a §4 ja respondeu com nao — e passou a ser *"a unidade e a entidade ou
a linhagem?"*, que ninguem tinha perguntado e que vale um fator de 42 no custo da frente 1.

> **Esta secao esta ERRADA no ponto central, e a correcao esta na secao seguinte.** Nao ha
> contradicao entre as duas normas: elas falam de eixos diferentes. O "fator de 42" nao
> existe. O texto fica como foi escrito, e a correcao vem como registro novo.

## Correção de 2026-08-25 — o erro de categoria da seção anterior

A secao acima afirma que `migracao-entidade.md`/`DEC-004` e `PROTOCOLO-DE-CONVIVENCIA` §4 se
contradizem sobre a unidade da barra, e que reconcilia-los valeria um fator de 42 no custo.
**As duas afirmacoes sao falsas**, e a segunda so existia por causa da primeira.

**As normas nao se contradizem: falam de eixos diferentes.**

- `PROTOCOLO-DE-CONVIVENCIA.md:26` abre a secao **"2. Um fluxo por entidade"**, e a linha 28
  diz: *"Uma entidade migra integralmente para o fluxo novo ou permanece no legado."* O
  proprio protocolo ja nomeia a unidade de **autoridade**, e ela e a entidade.
- `PROTOCOLO-DE-CONVIVENCIA.md:52` diz que *"a unidade de **corte** e uma linhagem/tarefa
  fechada"*, e os sete requisitos das linhas 54-60 sao **todos operacionais**: nenhuma tarefa
  em execucao, legado congelado, bundle gerado, aliases resolvidos, escritor canonico nomeado,
  rollback definido, projecoes marcadas. Nenhum deles menciona `tipo_enunciado`, `rigor`,
  parecer de merito ou artefato regenerivel — o vocabulario inteiro da barra de promocao esta
  ausente da secao.

Corte responde *"o encanamento desta fatia pode parar de depender do legado?"*. A barra
responde *"este documento pode ser fonte de autoridade?"*. A secao anterior tratou as duas
como a mesma variavel. Isso e erro de categoria, e a "contradicao que ninguem reconciliou" nao
existia — nao ha dois textos sobre o mesmo objeto discordando.

**A leitura corrigida.** A unidade de **julgamento** e a entidade, sempre: `migracao-entidade.md:49`
exige *"classificacao canonica atribuida por revisor, com a evidencia de **cada** atribuicao"*, e
"cada" nao sobrevive a leitura coletiva. A unidade de **artefato** — quantos documentos de
parecer se escreve — pode ser a linhagem, porque o sistema ja aceita essa forma: `alvoCobre` e
`partirId` em `revisao-critica.js:60-78` fazem um parecer de faixa (`T-008..T-015`) contar para
todas as tarefas que ele nomeia. **Mas a faixa so casa IDs terminados em digito com prefixo
comum**, e boa parte dos IDs de linhagem nao e assim — `IPR-COMPILADO-LITERATURA`,
`CTB-ANALISE-CUN`, `CCL-ONDE-ESTA-O-PADRAO`. Para esses, o mecanismo de lote nao alcanca hoje.

**Lote no documento, nunca lote no julgamento.** `AUDITORIA-FASE-2.md` e o precedente exato, e
prova o lado certo: um documento, um ator, 334 entidades — e a verificacao contada **linha a
linha** na tabela das linhas 22-29. Um artefato, 334 julgamentos. Nao um julgamento cobrindo
334.

**O custo real da frente 1**, entao: **374 julgamentos**, possivelmente empacotados em 7
documentos de parecer mais 7 atos de conformidade. Nao 14. O ganho do lote e de escrita e de
rito, nao de leitura.

**Achado colateral, e ele reforca a `OP-417`.** `validar.js:445-462` (`validateCriticalReviews`)
so barra `migrada` quando ha **parecer bloqueante aberto** — a condicao 2. Ele nao confere que
o parecer de merito exista, nem que a conformidade exista, nem o artefato regenerivel. Ou seja:
uma promocao a `migrada` sem C1, C3 e C4 **passaria no portao hoje**. Era exatamente a previsao
declarada no criterio de morte de `OP-417`, e aqui ela ganha uma segunda confirmacao por outro
caminho.

**Procedencia desta correcao, e o limite dela.** A leitura acima foi produzida a pedido do dono
em 2026-08-25, por dois leitores independentes postos em oposicao — um no papel de
`revisor-integrador` e um instruido a refutar —, e os dois convergiram no ponto central. Mas
**nenhum dos dois e ator registrado deste fluxo**: nao tem lease, nao consta de evento, e o que
produziram nao esta em `research/revisoes/`. Portanto esta correcao **nao e** a condicao 3 nem
a condicao 4 de `DEC-004` §3, e nao conta como parecer para entidade nenhuma. Ela corrige um
erro de leitura desta oportunidade, e nada mais. Quem for enactar refaz o ato dentro do fluxo.

## Execução de 2026-08-25 — o que foi liberado, o que foi preservado, e a única parede que restou

A pedido do dono, a frente de liberação foi executada. Medição por par de controle em clone
descartável, com `legacy/` removido: **700 erros antes, 631 depois**.

### O que foi preservado (o conteúdo que a exclusão perderia)

Quatro entidades do manifesto estavam em fase `legado` **com a coluna `Destino` vazia** — isto
é, o conteúdo existia apenas dentro de `legacy/` e apagar a pasta o perderia. Transcritas
verbatim para `research/linhagens/src/`, com digest no cabeçalho, e movidas para `preparada`
(passo 2 do protocolo; nenhum campo epistemológico atribuído):

| entidade | origem | bytes |
|---|---|--:|
| `SRC-BRAIN-REGISTRY` | `legacy/brain/REGISTRY.md` | 35.690 |
| `SRC-BRAIN-RETRACTIONS` | `legacy/brain/.research/RETRACTIONS.md` | 2.593 |
| `SRC-BRAIN-ROADMAP` | `legacy/brain/ROADMAP.md` | 119.992 |
| `SRC-BRAIN-STATE` | `legacy/brain/.research/STATE.md` | 3.326 |

**Mais um instantâneo que não estava em lugar nenhum.** 69 dos 70 dossiês de
`research/evidencias/brain/` declaram como fonte da sua evidência o `REGISTRY.md` no digest
`036c032f…`. Essa versão **não existe na árvore de trabalho** — o arquivo vivo tem digest
`c11f467a…`. Ela sobrevivia apenas como blob do commit `01301a2` (2026-07-20). Recuperada e
preservada como `SRC-BRAIN-REGISTRY-036C032F`, com o digest reconferido byte a byte.

Ou seja: **69 pinos de evidência já estavam quebrados com o `legacy/` presente**, e ninguém
tinha medido isso.

### O que foi liberado

Os 73 dossiês de evidência foram re-apontados, cada um para a versão que ele próprio fixa pelo
digest — 69 para o instantâneo `036c032f`, 1 para a versão atual, 3 sem digest declarado para a
atual. Histórico registrado em cada um. **Os 70 erros de wikilink caíram para zero.**

### A parede: `propriedade.js:139-142`

```js
if (record.origem_legada && record.hash_legado) {
  const legacy = resolveInside(projectRoot, record.origem_legada);
  if (!fs.existsSync(legacy)) issues.push(`${prefix}: origem legada nao existe`);
```

**A regra não olha a fase.** Ela dispara sempre que `origem_legada` está declarada, e as 630
linhas do manifesto a declaram. Consequência que ninguém tinha escrito: **carimbar as entidades
como `migrada` não libera nada** — os 630 erros apareceriam do mesmo jeito. Não existe caminho
por fase que torne `legacy/` apagável.

E isso é uma divergência entre norma e código, não uma decisão de projeto:

- `PROTOCOLO-DE-CONVIVENCIA` §2 e `migracao-entidade.md` passos 6 e 7 dizem que a partir de
  `migrada` o legado deixa de ser autoritativo e passa a ser **projeção**, com os consumidores
  antigos encerrados;
- `propriedade.md` §"Regras da tabela" diz que o `Hash legado` existe para governar a migração e
  detectar deriva **durante** ela;
- o código exige o arquivo em **toda** fase, inclusive depois que a norma já o declarou não
  autoritativo.

**O conserto é de uma linha**, e a evidência para autorizá-lo já está medida: as 630 origens
foram conferidas nesta rodada e **630/630 hashes batem** contra o registrado — o corpus legado
está íntegro e integralmente representado em `research/` (543 dossiês contêm o original verbatim,
83 são dossiês de evidência derivados, e as 4 fontes-núcleo acima foram preservadas agora).

Mexer em `propriedade.js` muda o que o portão exige, e por isso não foi feito nesta rodada.

### Resíduo do lado da aplicação, medido

| item | situação |
|---|---|
| `npm test` | 3 dos 7 arquivos de teste **moram dentro** de `legacy/labs/_governanca/tests/` |
| `package.json` | 13 scripts `legado:*` apontam para dentro de `legacy/` |
| `server.js` | serve o app inteiro de `legacy/` via `caminhoLegado()` de `lib/legado.js`; a rota pública `/brain/` depende disso |

**Dois desses três itens não são bloqueio, e vale registrar por quê.** Os 3 testes exercitam
`lease-lock.js` e `ledger-operacional.js`, que foram procurados na árvore inteira e existem
**apenas** dentro de `legacy/labs/_governanca/ferramentas/`. Os 13 scripts `legado:*` invocam
código na mesma condição. Ou seja: código e teste morrem juntos, e não há nada a migrar — o
custo é uma edição de `package.json` no dia da exclusão, não um trabalho de portabilidade.
Retirá-los agora seria reduzir a cobertura de código que ainda existe.

O `server.js` é o único consumidor de verdade: ele serve o aplicativo inteiro de dentro do
legado, e a rota pública `/brain/` depende disso. Esse exige decisão sobre o que passa a ser
servido.

### O `server.js`, medido: o visualizador morre junto com o vault

Três rotas leem o legado, e foram rastreadas até o fim:

| rota | serve |
|---|---|
| `/brain`, `/brain/` | `legacy/index.html` — 37 KB |
| `/brain/*` | qualquer arquivo sob `legacy/` |
| `/notas/*` | `legacy/brain/` — 1.293 arquivos |
| `/api/brain/*` | `brain.js`, com `BRAIN_DIR = caminhoLegado(__dirname, "brain")` |

**O único chamador dessas rotas em todo o repositório é o próprio `server.js`.** Varredura por
`/brain` e `/notas/` fora de `legacy/` e de `node_modules/` não devolve nenhum arquivo em
`public/`, `frontend/` ou qualquer outro lugar. E `legacy/index.html` é um visualizador
autocontido — `<title>Segundo Cérebro — Laboratório de Pesquisa</title>` —, enquanto o
aplicativo atual tem a própria entrada em `public/index.html`.

Ou seja: a dependência da aplicação não é uma integração, é **um visualizador do vault antigo**.
Ele deixa de ter o que mostrar quando o vault sai, e nada no app vivo quebra junto. A decisão
que parecia produto é, medida, remoção de três rotas mais uma constante em `brain.js`.

### A aplicação foi liberada nesta rodada

As três rotas saíram de `server.js`, com o motivo e a medição registrados no próprio arquivo.
`obsidianDir` e o `require` de `lib/legado` saíram junto: **`server.js` não lê mais nada da
árvore legada** — a única ocorrência da palavra é o comentário que explica a remoção.

Em `brain.js`, `AUTHORITATIVE_FILES` e `MIGRATION_TASK` anunciavam ao cliente caminhos sob
`legacy/brain/`. Passaram a apontar para as cópias preservadas em `research/linhagens/src/` e
para esta oportunidade. `BRAIN_DIR` ficou de propósito: `scanMarkdown` já guarda com
`existsSync`, então com a pasta ausente o backend devolve lista vazia em vez de quebrar — é a
última linha a sair, no dia da exclusão.

Verificado depois da mudança, com o legado ainda presente: `npm test` **144/144**,
`research:preflight` **PASSOU com 3.942 documentos**.

E o par de controle, com `legacy/` removido:

| medição | antes | agora |
|---|--:|--:|
| erros do validador | 700 | **630** |
| famílias de erro | 2 | **1** |

Os 630 restantes são **uma única família, de uma única regra**. Não há mais nada disperso.

### Os 630: resolvidos sem afrouxar a regra

A primeira leitura concluiu que só uma mudança em `propriedade.js:142` liberaria os 630, e que
carimbar `migrada` não liberaria nada. A segunda parte segue verdadeira. A primeira estava
errada, e o caminho certo não exigia tocar na regra.

A regra pede duas coisas: que a `origem_legada` **exista** e que o `sha256` dela **bata** com o
`hash_legado`. Nada nela exige que o arquivo esteja dentro de `legacy/`. Então as 547 origens
distintas foram copiadas **byte a byte** para `fontes-legadas/` na raiz do projeto, com o
`sha256` de cada cópia reconferido no disco contra o registrado, e as 630 linhas do manifesto
re-apontadas para lá.

**A verificação não foi enfraquecida — os bytes que ela confere mudaram de lugar.** Mesmo
digest, mesma comparação, mesmo erro se alguém alterar um caractere.

Custo: 4,01 MB, contra os 1,2 GB de `legacy/`.

A pasta ficou fora de `research/` de propósito: `validar.js` varre `research/` e exigiria front
matter de cada arquivo, o que quebraria cópias verbatim. `resolveInside` aceita qualquer caminho
dentro do projeto, então a raiz serve.

### O último elo: `lib/legado.js`

`caminhoLegado()` resolvia `legacy/` ou `obsidian/`. Como `fontes-legadas/` espelha a mesma
estrutura de caminho, bastou acrescentá-la à lista **em último lugar**: enquanto `legacy/`
existir ela vence a busca e nada muda; quando sair, os caminhos declarados continuam
resolvendo contra a cópia preservada.

A ordem não pode ser invertida — `fontes-legadas/` guarda apenas as origens declaradas, não a
árvore inteira, e promovê-la cedo encolheria silenciosamente o que varreduras recursivas veem.

### Medição final: `legacy/` pode ser excluída

Árvore de trabalho completa, com `legacy/` removida:

| portão | resultado |
|---|---|
| `research/ferramentas/validar.js` | **PASSOU — 3.951 documentos, 3.951 IDs, zero erros** |
| `npm test` | **105 testes, 105 passam, 0 falham** |
| `brain.js` + `buildGraph` | carregam e produzem 80 claims, 13 retratações, 9 fronteiras |
| `server.js` | carrega |

Com `legacy/` presente, no repositório real: `npm test` **146/146** e preflight **PASSOU**.
Nenhuma regressão.

Os 700 erros do começo desta rodada estão em **zero**.

### O que ainda pertence ao dia da exclusão

Os 13 scripts `legado:*` do `package.json` apontam para código que sai junto e falharão se
alguém os invocar depois. Não bloqueiam a exclusão nem o portão — são uma limpeza, não uma
dependência. O `test/run.js` já declara e pula os 5 arquivos de teste cujo objeto vive lá.

## Revisão adversarial de 2026-08-26, e os quatro bloqueantes que ela achou

A conclusão "pode apagar" foi submetida a uma revisão com mandato de derrubá-la. Ela derrubou
**duas das quatro cláusulas** da tese, e as outras duas resistiram a ataque direto.

**O que resistiu.** A revisão não usou amostra: conferiu as 630 linhas e as 547 origens, e
achou **zero bytes diferentes** e **630/630 hashes batendo**. Foi atrás da suspeita óbvia — que
os hashes tivessem sido reescritos para casar com a cópia — e conferiu no diff do commit que
**apenas a coluna de caminho mudou**. O validador passa com e sem a pasta.

**O que caiu, e era erro de leitura registrado aqui.** Esta oportunidade afirmava que os 13
scripts `legado:*` eram "limpeza, não dependência". Errado: `AGENTS.md` os anuncia como família
de comandos, `legado:preflight` é uma cadeia inteira, e os caminhos são **literais** em
`package.json` — não passam por `lib/legado.js`, então o fallback nunca os alcançou.

### Os quatro bloqueantes, e o que foi feito

**1. Os 13 comandos `legado:*`.** Passaram a rodar por `lib/legado-cmd.js`. Com a pasta
presente, executam o alvo e devolvem o código de saída dele, sem interferir. Sem ela, explicam
o que aconteceu e onde o conteúdo sobreviveu, e saem com 2 — em vez de `MODULE_NOT_FOUND`.

**2. `auditar-escala.js` dava veredito errado em silêncio.** Medido: com a árvore completa, os
80 claims saem `{nao_verificavel:78, nao_alcanca:1, alcanca:1}`; sem ela, `{nao_verificavel:80}`
— e o processo terminava com **código 0 nas duas vezes**. Ganhou guarda explícita.

A guarda **não** é `existsSync` da raiz: sem `legacy/`, `raizLegada` cai para
`fontes-legadas/`, que existe, e uma checagem por existência passaria batido varrendo 548
arquivos no lugar de 4.043. O que decide é se a raiz resolvida é a árvore **completa**. Sem
ela, sai com 2; com `--sem-legado`, roda e avisa que todo `nao_verificavel` significa
`nao procurado`, não `procurado e não achado`.

**3. Os dois JSON de Mertens, 51,6 MB fora do git.** A revisão os apontou como perda
permanente. Conferido antes de aceitar: a exclusão é **decisão anterior do próprio projeto**,
escrita no `.gitignore` do lab — *"dado gerado regenerável não é conhecimento"*. E o que
sustenta a decisão continua de pé: os relatórios de análise estão rastreados, os 8 scripts
geradores estão 8/8 rastreados, `pesquisa-exportar-sequencia.js` não usa `Math.random`, semente
nem `Date.now`, e sua única dependência (`lib/pesquisa.js`) mora na **raiz**, não no legado.
Perda aceita e registrada em `fontes-legadas/README.md`.

**4. `CUDACyclone`, gitlink sem `.gitmodules`.** A URL do upstream vivia apenas dentro de
`.git/` e sairia junto. Registrada em `fontes-legadas/README.md`: upstream, commit fixado
`ac5a0e97`, data, e o comando de recuperação — com o limite dito em voz alta, que isso depende
do upstream continuar no ar.

### Medição depois dos quatro consertos

| | com `legacy/` | sem `legacy/` |
|---|---|---|
| `validar.js` | PASSOU, 4.108 documentos | **PASSOU, 4.108 documentos** |
| `npm test` | 156 / 156 | **114 / 114** |
| `npm run legado:registry` | executa, saída normal | mensagem explicativa, exit 2 |
| `auditar-escala.js` | exit 0, veredito inalterado | **exit 2**, recusa dar veredito |

### `AGENTS.md` — atualizado com autorização explícita do dono

`AGENTS.md` está na lista exclusiva de `escalada-ao-dono.md` §1. A mudança foi feita em
2026-08-26 **com autorização explícita do dono**, pedida e concedida em conversa; sem ela, o
arquivo teria ficado intocado.

Três passagens mudaram, e nenhuma inventa norma nova — todas passam a descrever o que já é
verdade no disco:

- **a linha dos comandos `legado:*`** deixou de dizer apenas "em descontinuação" e passa a
  dizer que as ferramentas vivem **dentro** de `legacy/` e saem junto, mais o comportamento
  novo: executam normal enquanto a pasta existe, explicam a própria ausência e saem com `2`
  depois;
- **a passagem sobre autoridade** deixou de dizer que `legacy/` é autoritativo e passa a dizer
  que o **conteúdo legado** é, registrando onde ele está: as 547 origens declaradas em
  `fontes-legadas/`, byte a byte, conferidas pelo mesmo portão. Também registra o número que
  faltava — as 630 entidades estão em `legado`, `preparada` ou `validada`, e **nenhuma chegou a
  `migrada`**;
- **a orientação de caminho** passou a explicar a ordem de `lib/legado.js` (`legacy/`,
  `obsidian/`, `fontes-legadas/`) e por que ela é deliberada, e a distinguir origem declarada
  de acervo geral.

E carrega a ressalva medida, em vez de escondê-la: **um wikilink para `fontes-legadas/`
reprova no portão hoje**, porque `validar.js` e `montar-contexto.js` só conhecem três prefixos.
Até isso ser consertado, a norma manda citar a pasta em código ou prosa, nunca em wikilink.
Sem esse aviso, a própria norma mandaria o agente fazer o que o portão barra.

### Não bloqueantes que a revisão levantou e seguem abertos

- `validar.js:402`, `montar-contexto.js:168` e `:235` não reconhecem o prefixo
  `fontes-legadas/`. Provado por experimento: um wikilink para lá **reprova no portão**. Um
  agente que siga a norma e escreva o caminho novo é barrado;
- `test/brain-file-backend.test.js` (8 testes) e `test/registry-parser.test.js` (7) testam
  código **vivo** (`brain.js`, `lib/registry-parser.js`), não apenas do legado. Estão
  declarados como dependentes em `test/run.js` e deixam de rodar após a exclusão;
- 682 caminhos legados citados por 415 documentos vivos ficam sem cópia na árvore. Mitigação
  medida pela revisão: 3.146 dos 3.495 não preservados estão rastreados, e numa amostra de 200
  o blob de `HEAD` bate byte a byte em 200/200. É custo de arqueologia, não perda;
- `.claude/settings.json` tem regras `deny`/`ask` protegendo arquivos dentro de `legacy/`, que
  viram regras vazias. **Este item e o `Z-001` da fila de zeladoria**, promovido para ca porque
  o conserto so pode acontecer no ato da exclusao — enquanto a pasta existe a protecao e real.
  A citacao existe para que `promovida` tenha destino verificavel: sem ela o item saiu da fila
  e o achado passou a depender desta linha nunca ser editada. Uma revisao adversarial mediu o
  vazamento: zero arquivos de `research/oportunidades/` citavam `Z-001`.


## Dois não-bloqueantes fechados em 2026-08-26

### As ferramentas passaram a conhecer `fontes-legadas/`

`validar.js` e `montar-contexto.js` reconheciam só `research/`, `obsidian/` e `legacy/` como
raízes de projeto. Consequência medida: wikilink para a quarta raiz resolvia relativo ao
arquivo que o cita e nunca fechava — o `AGENTS.md` declarava isso como limitação conhecida, e
a passagem foi corrigida no mesmo ato.

Forjaria conferida: o teste novo em `nucleo.test.js` **falha** com a regex antiga (14/15) e
passa com a nova (15/15). Ele afirma as duas metades — que a raiz resolve, e que alvo
inexistente sob ela continua reprovando, para a raiz nova não virar passe livre.

Em `montar-contexto.js` o rótulo `origin` continua `obsidian` para as três raízes legadas, e
isso é deliberado: ele nomeia o **lado**, não o diretório, e `resolveSources` compara
`origin === "obsidian"` contra `hash_legado` para detectar deriva. Trocar o rótulo desligaria
essa guarda em silêncio.

### Os 15 testes de código vivo deixam de morrer com a pasta

`test/brain-file-backend.test.js` (8) e `test/registry-parser.test.js` (7) estavam declarados
em `DEPENDEM_DO_LEGADO` e sairiam junto com `legacy/`. Eles exercitam `brain.js` e
`lib/registry-parser.js` — **código vivo** —, e estavam ali só porque liam entradas legadas.

Medido, entrada por entrada:

| entrada | em `legacy/` | em `fontes-legadas/` | desfecho |
|---|---|---|---|
| `brain/REGISTRY.md` | sim | **sim** | `caminhoLegado` acha; testes seguem rodando |
| `data/` | não (gitignorado) | não | o teste já tratava ausência como a forma FORTE da garantia |
| `scripts/validate_registry.js` | sim | não | 1 teste se pula sozinho, com motivo |
| `index.html` | sim | não | 1 teste se pula sozinho, com motivo |

**13 dos 15 sobrevivem.** Os 2 que não sobrevivem têm alvo legado de verdade: uma CLI que é
segunda implementação da validação que `lib/registry-parser.js` já faz, e o visualizador
autocontido do vault — que nunca integrou o app, e cujas rotas já saíram do `server.js`. Os
dois usam `skip` com motivo em vez de remoção: enquanto o legado existir a garantia continua
sendo exercitada, e quem rodar sem ele lê por que o teste não rodou.

Verificado numa cópia da árvore **sem** `legacy/`: `161 testes, 159 pass, 0 fail, 2 skipped`.
Com a pasta presente: `188/188, 0 skipped`.

**Erro cometido e corrigido no caminho:** a primeira versão tirou os dois arquivos de
`DEPENDEM_DO_LEGADO` sem os pôr em `ARQUIVOS`, e eles simplesmente pararam de rodar — 188
viraram 173. O oposto do que a mudança pretendia, e invisível se ninguém contasse os testes.


## Revisão adversarial dupla e checklist de exclusão — 2026-08-26

Dois revisores independentes, com lentes separadas e mandato de **provar que é perigoso**
apagar. Os dois concluíram que é seguro, e cada um trouxe achado que o outro não viu.

### O que a revisão confirmou por medição

| medição | resultado |
|---|---|
| hashes do manifesto conferidos (todos, não amostra) | **630 / 630** |
| `origem_legada` apontando para `fontes-legadas/` | **630 / 630**, zero para `legacy/` |
| `fontes-legadas/X` == `legacy/X` (caminho + sha256) | **631 / 631** |
| blob de `HEAD` == disco, em todos os rastreados | **3.694 / 3.694** |
| bundles que ficam impossíveis de re-verificar | **0** |
| citações vivas que viram ponteiro para o nada | **1** (um `.exe`) |
| caminhos legados **já** quebrados hoje, antes de qualquer exclusão | 182 |
| perda permanente (nem cópia, nem git) | **349 arquivos, 955 MB — 0 de conhecimento** |

O melhor ataque do revisor de conteúdo foi o mais fino: o repositório tem `core.autocrlf=true`
**e** `.gitattributes` com `eol=lf`, que é a condição exata em que o blob difere do disco e
`git show` devolveria bytes diferentes. Testou os 3.694. Nenhum diferiu.

`propriedade.js` foi verificado como **não-vácuo**: o revisor corrompeu um `hash_legado` em
memória e a validação levantou `origem legada mudou depois do hash registrado`. Não está
passando por lista vazia nem por caminho não resolvido.

### Duas falhas silenciosas, e uma delas não estava catalogada

**`brain.js` servia lista PARCIAL como 200.** `BRAIN_DIR` cai para `fontes-legadas/brain`, que
**existe** — logo o `existsSync` de `scanMarkdown` nunca dispara. 338 `.md` contra 535:
`/claims/C-001/doc` ia de 11 para 9 documentos, `/system-docs/README.md` de 200 para 404. O
comentário que este repositório carregava afirmava o oposto — que a pasta ausente produzia
*lista vazia*. Era falso, e lista parcial é pior que lista vazia, porque quem consome não tem
como saber que falta algo.

A queda foi mantida (tirá-la mataria a rota do REGISTRY, a única com teste) e passou a
**falar**: `avisarAcervoParcial()` emite, uma vez por processo, qual raiz respondeu e por quê.
Atenuante medido: nenhum consumidor interno chama `/api/brain/*` — só os testes.

**`.claude/agents/explorador.md` mandava ler 4 caminhos que iam morrer.** Nenhum portão lê
`.claude/agents/`, então nada avisaria. O caminho mais caro era
`legacy/brain/.research/RETRACTIONS.md`, citado na instrução *"verifique sempre o status de um
claim antes de reportá-lo como fato"* — um agente que não acha o arquivo tipicamente segue sem
ele, e reporta claim **retratado** como fato. Exatamente o que a instrução existe para impedir.

Os três de `brain/` foram trocados pelas cópias verbatim de `research/linhagens/src/`, com
digest conferido (`c11f467a…`, `1abcb23d…`, `662e222b…`). `legacy/README.md` **não tem cópia** —
o `README.md` de `fontes-legadas/` é outro documento —, e o item passou a apontar `AGENTS.md`.
O item 3 agora manda **parar** se o arquivo não abrir.

### A armadilha de sequenciamento, removida em vez de anotada

`relativoLegado` devolvia `legacy/brain/REGISTRY.md` enquanto a pasta existisse, e `migrar.js`
grava esse valor em `origem_legada`. Qualquer `prepare-claim` rodado **antes** da exclusão
plantaria linha que `propriedade.js` reprovaria no dia seguinte, derrubando o preflight.

A recomendação da revisão era "não rode `migrar.js prepare-*` até apagar". Lembrete não é
guarda: `raizDuravel()` passa a preferir `fontes-legadas/` **para o arquivo específico que tem
cópia**, e caminho sem cópia continua apontando a raiz viva, que é a verdade sobre onde ele
mora. O que se **lê** não mudou; o que se **grava** passou a sobreviver à exclusão.

### Reversibilidade: um buraco real

`CUDACyclone` é repositório aninhado registrado como gitlink **sem `.gitmodules`**, e o commit
`ac5a0e97` **não está no object store** — `git checkout HEAD -- legacy/` recria pasta vazia. E
o repositório **não tem remote nenhum**, então 3.027 arquivos passariam a existir só dentro de
um `.git` sem espelho.

Preservado antes de qualquer exclusão, fora do repositório, em `../primos-backups/`:

- `cudacyclone-ac5a0e97.bundle` — `git bundle verify`: *"records a complete history"*; mais a
  árvore crua. Os **14** arquivos de conteúdo (a contagem de 42 da revisão incluía o `.git`
  interno do repositório aninhado);
- `primos-completo-2026-08-26.bundle` (94 MB) — `--all`, verificado, *"complete history"*;
- `git fsck --full`: **0 erros**, 20 objetos soltos (normais).

Backup em disco vizinho não é backup: precisa sair desta máquina.

### Estado após os cinco itens

| | com `legacy/` | sem `legacy/` |
|---|---|---|
| `research:preflight` | `PASSOU: 4158 documentos` | **idêntico** |
| `npm test` | **192 / 192**, 0 skip | 165 / **163 pass**, 0 fail, 2 skip |
| manifesto | 630 registros, 0 warnings | **idêntico** |
| despertar dos 3 agentes | ordem normal | ordem normal |

**Falta um item, e é deliberado.** As 6 regras `deny`/`ask` de `.claude/settings.json` (`Z-001`)
**não** foram retiradas: enquanto a pasta existe elas são proteção de verdade, e removê-las
hoje abriria o buraco que elas fecham. Saem no mesmo ato da exclusão, não antes.

**A pasta não foi apagada.** A exclusão é ato do dono.

## Busca de duplicata

Buscado na fila por `excluir legacy`, `apagar legacy`, `remover legacy`, `deletar legacy`,
`excluir o legado` e `dual-write`. **Nenhuma oportunidade propoe a exclusao** — este e o
primeiro registro do alvo. Vizinhas, e nenhuma e esta:

- **`OP-233`** (aberta) — mede o residuo do rename `obsidian/` -> `legacy/` e propoe duas
  direcoes de conserto, ambas no sentido de fazer a referencia funcionar. Complementar, nao
  duplicata: `OP-233` mede o dano, este declara o destino. Quem executar `OP-233` precisa ler
  este antes de escolher entre as duas direcoes dela;
- **`OP-073`** (aberta) — o inventario de migracao cobre so `.md`. E a frente 2 acima, e
  continua valendo por si; este registro nao a absorve;
- **`OP-170`, `OP-186`, `OP-262`, `OP-279`, `OP-317`, `OP-165`** (encerradas) — todas
  consertaram referencia ao prefixo morto. Direcao oposta a esta, e por isso nao servem de
  precedente para o que vier daqui;
- **`PLANO-BRAIN.md`** — nao e oportunidade, e e a peca mais proxima: cobre as fases 0 a 4 e
  ja nomeia a frente 4 como trabalho nao comecado. Este registro nao o substitui.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
