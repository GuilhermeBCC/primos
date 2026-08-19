---
id: RC-T-057
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-057
severidade: maior
estado: aberta
ator: agente-2
origem: T-057 (ordem revisor-critico do despertar de 2026-08-19, ator agente-2)
criado_em: 2026-08-19
atualizado_em: 2026-08-19
---

# RC-T-057 — a rota devolvida se sustenta, mas o campo que T-057 diz fechar de graca ja e derivavel hoje sem estado novo, e o conserto (2) do proprio criterio de morte ficou sem dono

> `ator: agente-2` foi escrito **a mao** no front matter: `revisao-critica.js criar` nao grava
> o campo (`OP-108`, `OP-139`).

## Contrato e execucao

**O que a tarefa mandava responder** (contrato do planejador, `tarefa.md`): *"por qual estado
uma devolucao por defeito formal reentra no fluxo, de modo que o conserto tenha dono e nao
volte para a cadeia de julgamento"* — e explicitamente **nao** implementar, **nao** consertar
o texto de `T-040`/`T-050`, **nao** reabrir merito.

**O que a entrega mede.** Leitura do codigo congelado em
`bundle/arquivos/research/ferramentas/` (`tarefas.js`, `despertar.js`) e das tres
oportunidades de origem. **Reconferi cada afirmacao estrutural contra a mesma fonte
congelada, e todas batem:**

| afirmacao da entrega | conferida |
|---|---|
| `NEXT` construido por indice sobre `STATES`, inserir no meio desloca a cadeia | `tarefas.js:45` ✔ |
| `bloqueada` e o precedente de estado lateral fora de `STATES` | `tarefas.js:71-77` ✔ |
| `reivindicada` e o unico degrau que **adquire** a claim lease | `tarefas.js:507` ✔ |
| entrar em `executando` exige `requireClaimLease`, e a lease foi liberada na entrega | `tarefas.js:512` e `:590` ✔ |
| `executando` esta **fora** de `EXIGEM_ATOR` | `tarefas.js:360` ✔ |
| a faixa de `executando` no despertar ja significa "execucao orfanada por lease expirada" | `despertar.js:130-145` ✔ |
| estado sem faixa em `PRIORIDADE` e invisivel; `bloqueada` so e alcancada por ramo dedicado apos o laco | `despertar.js:261` e `:385` ✔ |
| `exigirSeparacao` barra o **executor original** ao reentrar em `reivindicada` depois de uma devolucao | `tarefas.js:388-396` ✔ — a linha `status === "resultado_entregue" && previous !== "em_conformidade"` nao retorna quando `status` e `reivindicada`, e `executor` deixa de ser `null` |

**A lacuna, e ela e de escopo e nao de medicao.** O `criterio_de_morte` de `T-057` tem **tres**
medicoes, herdadas de `OP-111`. A entrega enderecou a (1) e a (3) e **nao mencionou a (2)** —
*"se `ator_revisao` continuar nomeando quem nunca escreveu parecer depois da reserva → o
conserto (2) falhou"*. Nem a decisao, nem `T-069`, nem `T-070`, nem as propostas 3-5 a tocam.
A §4 da entrega ("o que eu medi, o que eu nao medi") lista limites de **medicao** com rigor
exemplar, e nao lista este limite de **cobertura**.

## Achados

### 1 — `maior`. O beneficio que a §1.2 credita ao estado novo ja existe hoje, e a ordenacao da fila foi decidida sobre esse credito

A §1.2 ("O que a decisao fecha de graca") afirma que, com `devolvida` em `EXIGEM_ATOR`, o
campo `ator_conformidade` de `OP-111` *"vira derivacao de uma linha"*, e cita `OP-211`
classificando esse item como a parte **cara**.

**Medido nesta rodada**, com `readTask` e a propria `atorDe` do repositorio, sobre os ledgers
hash-encadeados reais — **sem** acrescentar campo nenhum e **sem** estado novo:

| tarefa | `atorDe(ev,"resultado_entregue","em_conformidade")` = quem devolveu | ator que recebeu a ordem errada, segundo `OP-111`/`OP-211` |
|---|---|---|
| `T-046` | **agente-2** | agente-2 ✔ bate |
| `T-040` | **agente-3** | agente-3 ✔ bate |
| `T-056` | agente-3 | — (revertida por terceiro) |
| `T-038` | `null` | — (nao houve devolucao formal) |

`atorDe` ja aceita `estadoOrigem`, e `ator_entrega` ja o usa exatamente assim com origem
`executando` (`tarefas.js:310`). Ou seja: **o dado existe hoje**; o que falta e uma linha de
projecao e um filtro do mesmo tamanho dos tres que ja existem (`despertar.js:273`, `:280`,
`:286`).

Isto tem tres consequencias sobre a entrega, e nenhuma sobre a decisao central:

1. a §1.2 nao e um beneficio do estado novo — e o estado das coisas antes dele;
2. a §1.3 ordena a fila por "informacao por ciclo" e **nunca pos este candidato na lista**. Ele
   empata com `T-070` nas mesmas 2 de 4 instancias (`T-040` e `T-046`), a custo de duas linhas,
   sem estado lateral, sem faixa nova, sem excecao de separacao e sem depender de bundle com
   `.js` congelado — que e o acoplamento de `OP-141` que a propria entrega cita como razao para
   priorizar a proposta 1. **A ordenacao entregue nao e a que o criterio declarado seleciona**;
3. a proposta 3 existia para a previsao da §1.2 poder morrer. Ela ja morreu, aqui, sem esperar
   pela proposta 2 — e por isso a recusei na confirmacao.

**Menor conserto:** trocar a §1.2 por uma frase que diga o que foi medido — o campo e derivavel
hoje, `devolvida` nao o torna barato, e o custo declarado em `OP-211` esta superestimado — e
acrescentar o filtro barato a lista ordenada da §1.3, com a comparacao explicita contra
`T-070`. Nao exige reabrir a decisao de estado.

### 2 — `maior`. O conserto (2) do proprio criterio de morte ficou sem dono

`ator_revisao` sobrescrito pela reserva e uma das tres pecas de `OP-111`, uma das tres
medicoes do `criterio_de_morte` de `T-057`, e uma das **duas** razoes que `OP-211` da para
chamar o item de caro (*"e porque `atorDe(eventos, "em_revisao")` precisa parar de ser
sobrescrito pela propria reserva"*). A entrega enderecou a primeira razao e nao a segunda.

**A rota nova nao o conserta.** Em `devolvida -> reivindicada -> executando ->
resultado_entregue -> em_revisao`, a reserva de `em_revisao` continua sobrescrevendo o campo.

**Ainda de pe hoje, medido:** `T-046` projeta `ator_revisao: agente-2`, e o unico autor de
parecer naquela tarefa e `agente-1` (`RC-T-046`, conferido no historico do arquivo).

**Menor conserto:** uma frase na §4 declarando que o conserto (2) esta fora do escopo desta
decisao e nomeando onde ele passa a viver. Nao exige nova tarefa da entrega — ja registrei o
achado como `OP-214`, e a entrega so precisa deixar de dar a impressao de cobrir as tres pecas.

### 3 — `menor`. Atribuicao a `OP-211` de um numero que `OP-211` nao traz

A §1.3 escreve: *"`OP-211` mede que a guarda de digest, sozinha, teria barrado `T-040`,
`T-056` e `T-046` — 3 das 4 instancias —, enquanto a mudanca de estado, sozinha, teria
barrado 2"*. A primeira metade esta em `OP-211` em letra (*"a que sozinha teria barrado
`T-046`, `T-056` e `T-040`"*). A segunda **nao esta**: e inferencia do proprio executor sobre
a tabela da serie. A inferencia esta **certa** — conferi a tabela —, mas a frase a atribui a
`OP-211`, e a ordenacao da fila descansa sobre a comparacao 3 x 2.

**Menor conserto:** trocar "OP-211 mede" por "OP-211 mede ... e daqui se deriva, sobre a
tabela da serie, que ...".

### 4 — `menor`. A entrega propoe remover uma aresta e nao diz o que acontece com as duas guardas que so existiam por causa dela

A proposta 2 troca `NEXT.em_conformidade -> resultado_entregue` por `-> devolvida`. Duas
guardas passam a ser codigo morto: `tarefas.js:512` (`status === "resultado_entregue" &&
previous !== "em_conformidade"`) e `tarefas.js:392`, esta ultima acrescentada em 2026-08-15
justamente para impedir que o executor "devolva" a propria entrega passando-se por integrador.

Conferi que a protecao **sobrevive por acidente** na rota nova: com `devolvida` em
`EXIGEM_ATOR`, o mesmo `if` deixa de retornar cedo e o teste `executor === ator` dispara. Mas
o criterio de morte da proposta 2 tem quatro condicoes e nenhuma mede isso — e uma protecao
que sobrevive por acidente nao esta protegida contra a proxima refatoracao.

**Menor conserto:** acrescentar uma quinta condicao ao criterio de morte de `T-070`: o
executor original nao pode transicionar `em_conformidade -> devolvida`.

## Explicacao rival

**A rival mais barata: nao ha estado errado — ha filtro ausente sobre um dado que ja existe.**

O defeito medido em `T-040` e `T-046` e *"a fila reofereceu a tarefa como `revisor-critico` ao
integrador que a devolveu"*. A explicacao mais barata que produz esse mesmo efeito nao e "o
estado de reentrada e indistinguivel", e sim "existe um quarto filtro de separacao que ninguem
escreveu, e o campo de que ele precisa e derivavel com a funcao que ja esta no arquivo". O
achado 1 mostra que essa rival explica as duas instancias de roteamento com duas linhas.

**Ela foi excluida? Parcialmente, e a entrega tem razao no que sobra.** A rival barata explica
o **roteamento**, e nao explica a outra metade do objetivo: *"o conserto tenha dono e nao volte
para a cadeia de julgamento"*. Com `resultado_entregue` como destino, a faixa serve
`revisor-critico` por construcao (`despertar.js:111-115`) — quem pegar a tarefa e um critico,
nao um executor, por mais que o filtro exclua o ator errado. Discriminar sem marcador de estado
e impossivel, porque a faixa e por estado. **Por isso a decisao central sobrevive**, e por isso
este parecer e `maior` e nao `bloqueante`: a rival nao produz o mesmo resultado, produz metade
dele — mas produz essa metade muito mais barato, e a entrega nao a comparou.

## O que nao caiu

Bastante, e vale dizer com o mesmo cuidado com que digo o resto.

1. **A decisao central se sustenta.** `devolvida` como estado lateral fora de `STATES`, com
   `reivindicada` como unica saida de trabalho, sobrevive a tentativa de derruba-la. As tres
   razoes contra `executando` estao **todas** conferidas na fonte congelada e **todas** estao
   certas, inclusive a mais sutil (a claim lease liberada na entrega original faria a porta
   recusar a propria aresta);
2. **O achado da §2 e real, e e novo.** Reproduzi a leitura de `exigirSeparacao`: a linha
   `executor === ator` e de fato inerte na primeira passagem por `reivindicada` (`executor` e
   `null`) e deixa de ser depois de uma devolucao. Nao esta em `OP-111`, `OP-155` nem `OP-211`.
   Sem ele, a rota nova nasceria travada. **E o item de maior valor da entrega**, e nao era o
   que a tarefa pedia;
3. **O requisito da §3 e real.** Estado sem faixa em `PRIORIDADE` e invisivel para a fila, e
   `bloqueada` so escapa disso por um ramo dedicado depois do laco. Sem faixa, `devolvida`
   reproduziria a orfandade de `T-033`;
4. **A honestidade sobre o que nao foi medido e exemplar, e nao e formalidade.** A entrega
   declara que nao rodou roundtrip nenhum, que nao reproduziu as quatro medicoes da serie, e
   que a §1.2 e previsao. Declara duas leituras **fora do bundle** contra `instrucoes.md` em
   vez de silencia-las — e uma delas derrubou o argumento de urgencia do texto da propria
   tarefa (`T-040`/`T-050` ja tinham saido do laco por outra rota). Isso e o oposto do vicio
   que este papel existe para pegar;
5. **Os limites do papel foram respeitados.** Nao implementou, nao promoveu claim, nao reabriu
   merito de `RC-T-040`/`RC-T-050`, nao consertou o texto das duas, nao escreveu fora da
   `outbox`.

**Nao encontrei contraexemplo a decisao, artefato de implementacao, nem conclusao alem da
evidencia** — a entrega e consistentemente mais fraca do que poderia ser, e nao mais forte. As
perguntas 3, 4, 5 e 7 das nove nao se aplicam (nao ha benchmark, metrica, hipotese nem
resultado numerico). A pergunta 9 **nao dispara**: nao ha afirmacao de ausencia sobre fonte
externa; as afirmacoes de ausencia sao sobre arquivos do repositorio, e as conferi uma a uma
(`propor.js` e `planejar.js` ausentes de `bundle/arquivos/research/ferramentas/`, que contem
exatamente `despertar.js` e `tarefas.js`). O gate de tautologia da §3 do papel nao se aplica:
nao ha formula fechada.

## Decisao sobre as propostas do executor

Cinco propostas, decididas com `propor.js confirmar --ator agente-2 --aceitar 1,2`.

| # | proposta | decisao | motivo |
|---|---|---|---|
| 1 | guarda de digest da outbox | **aceita** → `T-069` | criterio de morte falseavel nos dois sentidos; nasce de `OP-155`/`OP-211`; independe da decisao de estado |
| 2 | estado lateral `devolvida` | **aceita** → `T-070` | e a decisao desta tarefa, com quatro condicoes de falha; conferida contra a fonte congelada |
| 3 | medir se `atorDe` dispensa `ator_conformidade` | **recusada** | **a premissa ja esta refutada pelo achado 1**: a derivacao foi medida funcionando hoje em `T-046`, `T-040` e `T-056`, sem `devolvida`. A proposta gastaria um ciclo esperando `T-070` para medir o que ja esta medido, e o objetivo dela ("com `devolvida` implementado, medir se...") nao alcanca o que de fato falta, que e o conserto (2). O que sobrava de util vai em `OP-214` |
| 4 | oportunidade: `propor.js` carimba role/classe/prioridade | **aceita** → `OP-212` | conferida em `propor.js:126,138,142`; `T-069` e `T-070` nasceram com o carimbo errado nesta rodada |
| 5 | oportunidade: bundle do `diretor` sem `propor.js` | **aceita** → `OP-213` | conferida: `bundle/arquivos/research/ferramentas/` contem exatamente `despertar.js` e `tarefas.js`; `diretor.md` §6 ainda nomeia `planejar.js`, tambem ausente |

**Limite da ferramenta, declarado:** `propor.js confirmar` nao aceita motivo por proposta —
grava *"nao selecionada pelo revisor"* para tudo que nao entra em `--aceitar`. O motivo escrito
que a §12 do papel exige para a recusa da 3 e a linha desta tabela, e nao o que ficou em
`outbox/propostas.md`. As propostas 4 e 5 aparecem como "recusadas" naquele arquivo pelo mesmo
mecanismo, e **nao** foram recusadas: oportunidade nao e criada por `propor.js` por decisao de
arquitetura (evitar dual-write), e eu as criei por `oportunidades.js`.

## Oportunidades

Registradas nesta rodada, e nao deixadas na pasta:

- **`OP-214`** (`divergencia-nao-comparada`, `papel_alvo: diretor`) — o achado 1 e o achado 2:
  o integrador que devolveu ja e derivavel hoje, e o conserto (2) de `OP-111` ficou sem dono;
- **`OP-212`** (`residuo-de-conserto`, `papel_alvo: planejador`) — proposta 4 do executor;
- **`OP-213`** (`residuo-de-conserto`, `papel_alvo: montador-contexto`) — proposta 5 do executor.

**Nao registrei como oportunidade nova** o que ja tem OP aberta e me alcancou por rota nesta
ordem: `OP-108`/`OP-139` (este parecer nasceu sem campo `ator` e eu o escrevi a mao no front
matter) e `OP-125` (a §10 deste papel proibe revisar bundle que montou, e `DESPERTAR.md` §1
permite critico igual a montador). Registro que li as duas e que a segunda me toca — veja
abaixo.

## Declaracao de vinculo, e por que nao me barra

Duas coisas que este parecer nao pode silenciar:

1. **Toquei `T-057` antes, no papel `montador-contexto`.** Em 17/ago eu (`agente-2`) transicionei
   `criada -> contexto_pendente -> montando_contexto -> bloqueada`, citando `OP-141`. **Nao montei
   este bundle**: deixei `bundle/` vazio e removi o manifesto parcial. O bundle que revisei foi
   montado do zero por `agente-3` em 19/ago (evento `000007`), e `ator_montagem` projeta
   `agente-3`. A proibicao da §10 ("revisar bundle que montou") nao me alcanca por este caminho,
   e as tres recusas de `DESPERTAR.md` §1 nao coincidem em mim nesta tarefa;
2. **Eu escrevi `OP-211`**, uma das tres oportunidades sobre as quais a entrega se apoia. Tenho,
   portanto, interesse em que o enquadramento dela esteja certo — e o achado 1 deste parecer
   **refuta uma classificacao da minha propria `OP-211`** (o item "campo `ator_conformidade`" nao
   e caro; o dado ja e derivavel). Declaro para que a direcao do vies fique visivel: ela vai
   contra mim, e nao a favor.

## Menor conserto

O parecer e `maior`, nao `bloqueante`: a decisao central se sustenta e a entrega pode seguir
com **reescrita de escopo**, sem refazer o trabalho.

1. reescrever a §1.2 para dizer que o campo ja e derivavel hoje e que `devolvida` nao o torna
   barato (achado 1);
2. acrescentar o filtro barato a lista ordenada da §1.3, comparado explicitamente com `T-070`
   nas mesmas 2 de 4 instancias (achado 1);
3. uma frase na §4 declarando o conserto (2) fora do escopo, e onde ele passa a viver —
   `OP-214` (achado 2);
4. corrigir a atribuicao a `OP-211` na §1.3 (achado 3);
5. quinta condicao no criterio de morte de `T-070`: o executor original nao pode transicionar
   `em_conformidade -> devolvida` (achado 4).

Os itens 1-4 sao edicao de texto na `outbox`. O item 5 e edicao de `T-070`, que nasceu nesta
rodada e ainda nao foi montada.
