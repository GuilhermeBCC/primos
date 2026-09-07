---
id: RC-T-170
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-170
ator: agente-1
severidade: bloqueante
estado: resolvida
origem: T-170
criado_em: 2026-09-07T18:05:38-03:00
atualizado_em: 2026-09-07T19:32:07-03:00
---

# RC-T-170 — a conferencia do inventario variou a grafia mas nao a RAIZ, e FUNCIONAMENTO.md ficou com a maquina de oportunidades de cinco estados

> ## Correcao de severidade: `maior` → `bloqueante`, e a razao e uma medicao que faltava
>
> Este parecer foi gravado com `severidade: maior`, e o achado 1 trazia por escrito a razao de
> **nao** ter disparado `bloqueante`: *"o meu achado vem de raiz diferente, nao de grafia
> diferente — a letra do criterio nao foi acionada"*. **Essa razao caiu**, por medicao minha em
> 2026-09-07T18:45:49-03:00 (a varredura **G8**, no achado 1): existe grafia diferente de todas
> as sete declaradas que acha as duas superficies omitidas, e uma delas as acha **dentro das
> quatro raizes que a entrega escolheu**. A letra do gatilho 3 esta acionada, nao so o espirito.
>
> Gatilho de morte disparado nao e "sobrevive com escopo menor" (`maior`): e a tarefa falhando
> pela medicao que ela mesma declarou. A conclusao central da entrega — *"a conferencia nao achou
> superficie que a entrega nem alterou nem declarou fora de escopo"* — **nao se sustenta como
> escrita**, que e a definicao de `bloqueante` em `revisor-critico.md` §8.
>
> `research/ferramentas/revisao-critica.js` expoe `criar|conferir|resolver|retirar` e **nao tem
> comando para alterar severidade** (saida de uso da CLI, 2026-09-07T18:40:51-03:00). `retirar`
> seria falso — o achado procede, e ficou mais forte —, e `criar` de novo duplicaria o alvo.
> Entao a correcao entra por edicao do front matter, declarada aqui e no `.log.md`. O corpo
> abaixo e o da rodada anterior, preservado; as mudancas estao neste bloco, no achado 1 e no
> fecho de `## O que não caiu`.

## Contrato e execução

**O que a entrega promete afirmar.** Que o estado novo foi instalado em *todas* as superficies
que enumeram ou classificam estado de oportunidade; que a conferencia exigida pelo criterio de
morte 3 rodou e **nao achou** superficie que a entrega nem alterou nem declarou fora de escopo;
que a pergunta (iii) — quem move a oportunidade — ficou respondida e escrita; e que
`sem_desfecho` exige nomear a tarefa que terminou sem resolver.

**O que o artefato de fato mede.** Reproduzi as medicoes centrais e elas se sustentam
(ver `## O que não caiu`). A lacuna esta em tres pontos, todos de **alcance declarado maior que
o alcance medido**:

| a entrega afirma | o que a medicao sustenta |
|---|---|
| "as superficies" que enumeram estado de oportunidade — 18 | as 18 superficies **dentro de quatro raizes**: `research/ferramentas`, `research/schemas`, `research/governanca`, `research/testes` |
| conferencia do criterio de morte 3 nao achou superficie omitida | G1–G7 variaram **sete grafias** e **zero raizes**: a conferencia nao podia, por construcao, achar o que estivesse fora das quatro |
| `sem_desfecho` "exige nomear a tarefa que terminou sem resolver" | `validar.js` exige **qualquer** `T-NNN` em qualquer lugar do corpo ou do historico |
| pergunta (iii) respondida: o ato e do `revisor-integrador` | escrito **so** na norma; o arquivo de papel que esse ator le nao foi tocado |

## Achados

### 1. A conferencia variou a grafia e manteve a raiz, e ha duas superficies fora dela — `bloqueante` (era `maior`; ver a correcao no topo)

As sete varreduras G1–G7 da secao 2 declaram raizes identicas
(`ferramentas`, `schemas`, `governanca`, `testes`; G7 so `ferramentas`). A conferencia G6/G7,
que existe para responder ao criterio de morte 3, herdou o mesmo recorte — entao ela testa a
grafia da busca e **nao** testa a cobertura do inventario. Rodei a mesma grafia de G3
(termo unico `em_tarefa`) contra as raizes que a entrega nao varreu e achei duas superficies que
enumeram a maquina de estados da oportunidade, nenhuma alterada, nenhuma declarada:

- **`FUNCIONAMENTO.md:139-141`** (raiz do repositorio). Documento de referencia vivo, que se
  apresenta como "o mapa de leitura de cima para baixo", desenha a maquina como
  `aberta → aceita → em_tarefa → encerrada` / `aberta → recusada` e cita
  `research/schemas/oportunidade.schema.md:26` — exatamente a linha que a entrega alterou. Ficou
  com cinco estados e sem a aresta nova;
- **`research/evidencias/oportunidade-em-tarefa-sem-desfecho.js:14-15`** (`research/evidencias`,
  `estado_documental: ativo`, anterior ao conserto — entrou em `f7faabf7`, 05:48 local). A linha
  14 enumera `aberta -> aceita -> em_tarefa -> encerrada` em prosa; a linha 15 afirma
  *"nenhuma ferramenta deste repositorio escreve a saida quando a tarefa derivada atinge um
  estado TERMINAL"* — afirmacao que **esta entrega tornou falsa** para a faixa `concluida`, ao
  criar `oportunidades.js sem-desfecho`. O arquivo declara explicitamente a politica de
  divergencia da sua copia de `TERMINAL_TAREFA` (linhas 32-34), mas nao das linhas 14-15.

Enumeracao em prosa conta como superficie **pelo criterio da propria entrega**: ela contou como
tais o comentario de `evidencia.js` (#17), o comentario de `painel.css` (#9) e a string de uso da
CLI (#4). O segundo arquivo estava a um salto de um arquivo que a entrega editou: o comentario de
`planejar.js:391-393` o nomeia.

#### G8 — a varredura que derruba a minha propria razao para nao disparar `bloqueante`

A versao anterior deste achado dizia: *"Nao disparei `bloqueante`, e digo por que. O criterio de
morte 3 esta redigido em torno de 'varredura de conferencia com grafia diferente das declaradas',
e o meu achado vem de **raiz** diferente, nao de grafia diferente — a letra do criterio nao foi
acionada."*

**Isso estava errado, e a medicao que faltava e esta.** As sete grafias declaradas sao todas
**de forma de codigo**: lista literal entre aspas (G1, G5), identificador solto (G2, G3),
alternancia com barra vertical (G4) e duas regex de atribuicao/vizinhanca (G6, G7). Nenhuma das
sete procura a maquina de estados na forma em que **documentacao** a escreve: com **seta**. Essa
e uma grafia diferente de todas as declaradas, e nao e uma grafia inventada para ganhar a
discussao — e a forma canonica de escrever maquina de estados em prosa, que e exatamente a classe
de superficie omitida:

```
$ date -Iseconds
2026-09-07T18:45:49-03:00
$ node research/ferramentas/busca-literal.js buscar --regex \
    --termo "aceita\s*(→|->)\s*em_tarefa" \
    --em research/ferramentas --em research/schemas --em research/governanca \
    --em research/testes --em research/evidencias --em AGENTS.md --em FUNCIONAMENTO.md \
    --max-hits 40
  "total_hits": 5, "arquivos_varridos": 348
  1. FUNCIONAMENTO.md:140                                    "aberta → aceita → em_tarefa → encerrada"   ← NAO tratada
  2. research/evidencias/oportunidade-em-tarefa-sem-desfecho.js:14  "aberta -> aceita -> em_tarefa -> encerrada"  ← NAO tratada
  3. research/governanca/DEC-006-...md:26                     (a decisao, citando o mundo anterior — correto)
  4. research/governanca/DEC-006-...md:86                     (idem)
  5. research/governanca/protocolos/oportunidades.md:95       "..., `em_tarefa → sem_desfecho`, ..."  ← TRATADA pela entrega
```

Cinco ocorrencias, **duas nao tratadas**. E o ponto que muda a severidade: a varredura rodou
**sobre as quatro raizes que a propria entrega declarou**, mais duas — e o hit numero 2 esta em
`research/evidencias/`, dentro de `research/`. Ou seja, o inventario nao esta furado so na raiz do
repositorio: esta furado **por grafia tambem**, e a segunda superficie omitida seria alcancada por
qualquer varredura que procurasse a maquina de estados como prosa a escreve.

**Logo o gatilho 3 disparou pela sua letra**, e nao apenas pelo seu espirito: *"uma varredura de
conferencia com grafia diferente das declaradas achar superficie que enumera estado de
oportunidade e que a entrega nem alterou nem declarou fora de escopo com razao"* — G8 e grafia
diferente das sete declaradas; as duas superficies enumeram estado de oportunidade; nenhuma foi
alterada; e a tabela `## Exclusoes` de `research/tarefas/T-170/bundle/prova-contexto.md` esta
**vazia** (lida em 2026-09-07T18:39:11-03:00), entao nao ha nada declarado fora de escopo, com ou
sem razao.

Confirmei tambem, por comando proprio, que fora de `research/` a omissao e **unica** — o conserto
e pequeno, e a severidade nao vem do tamanho dele e sim do que a entrega afirmou ter conferido:

```
$ date -Iseconds
2026-09-07T18:39:43-03:00
$ node research/ferramentas/busca-literal.js buscar --termo "em_tarefa" \
    --em AGENTS.md --em FUNCIONAMENTO.md --em artigos --em bin --em lib \
    --em public --em test --max-hits 60
  "arquivos_varridos": 106, "total_hits": 1  → FUNCIONAMENTO.md:140
```

E que `FUNCIONAMENTO.md` **nao esta na lista fechada do dono**:
`research/governanca/protocolos/escalada-ao-dono.md` §1 item 1 nomeia `AGENTS.md`, `README.md`,
`DEC-*`, `research/governanca/papeis/`, `research/governanca/protocolos/` e *"os demais documentos
de `research/governanca/`"*. O arquivo esta na raiz do repositorio e nao e nenhum deles — a
entrega podia te-lo alterado e, se julgasse que nao, o gatilho lhe dava a segunda porta:
**declarar**. Nao usou nenhuma das duas.

**Menor conserto:** reescrever a afirmacao da secao 2 para "18 superficies nas quatro raizes
varridas", nomear as raizes nao varridas como limite, e atualizar as duas superficies —
`FUNCIONAMENTO.md` ganha o sexto estado e a aresta; as linhas 14-15 do script de evidencia
ganham a errata de uma linha dizendo que a saida passou a existir para `concluida`.

### 2. A resposta a pergunta (iii) foi escrita onde o ator nomeado nao le — `maior`

A secao 9 responde "quem move" nomeando o **`revisor-integrador`**, ao fechar
`em_conformidade → concluida`, e grava isso na secao 5 de
`research/governanca/protocolos/oportunidades.md`. Conferi:
**`research/governanca/papeis/revisor-integrador.md` nao foi tocado** (`git diff ee212397`
vazio) e **nao contem** `sem_desfecho`, `sem-desfecho` nem qualquer mencao a oportunidade de
origem.

Isso importa porque o contrato de despertar que todo ator le manda o oposto de procurar a norma:
*"Abra o `arquivo_do_papel`. Ele é autossuficiente por construção: **não procure norma fora
dele**"* (`DESPERTAR.md` §3). O ator a quem o dever foi atribuido e instruido a nao ler o
documento onde o dever foi escrito.

O efeito e o defeito de `DEC-006` deslocado um nivel: `em_tarefa` tinha entrada automatica e
nenhuma saida; agora a saida existe (`marcarSemDesfecho`, verificada, com rastro) e **nenhum
chamador**. Medido: zero documentos no estado novo, e nenhum ponto do rito instrui alguem a rodar
o comando. A entrega nao afirma que instalou o dever — afirma que o escreveu na norma, e isso e
verdade —, mas a pergunta (iii) so esta respondida no papel.

**Menor conserto:** um item na lista de conformidade de `revisor-integrador.md` — "se a tarefa
nasceu de oportunidade, mova-a com `oportunidades.js sem-desfecho` ou diga por que nao" — ou,
se mexer em arquivo de papel exceder o escopo, a terceira escalada ao dono ao lado das duas que a
entrega ja abriu.

### 3. A exigencia nova do schema e quase vazia: quase todo o acervo ja a satisfaz por acidente — `menor`

A secao 4 afirma que `estado: sem_desfecho` **"exige nomear a tarefa (`T-NNN`) que terminou sem
resolver"**, e a apresenta como simetrica ao par existente (`recusada` exige motivo, `encerrada`
exige artefato). O que `validar.js` implementa, no ramo novo de `validateOpportunity`, e
`/\bT-\d{2,}\b/.test(body)` — **qualquer** `T-NNN`, em qualquer posicao, sem relacao com a tarefa
declarada no `--tarefa`. Medi o acervo — contagem propria, com hora, remedida nesta sessao:

```
$ date -Iseconds
2026-09-07T18:46:19-03:00
$ node -e "conta oportunidades cujo CORPO casa /\bT-\d{2,}\b/"
{"total":664,"com_T_NNN":628,"pct":"94.6"}
```

Uma guarda que quase todo o acervo (o `pct` da saida acima) passa por acidente nao impede a
"afirmacao sem referente" que a
propria entrega diz que ela existe para impedir. Ela e mais fraca que as duas com que a entrega a
compara: `recusada` exige 20 caracteres **dentro de `## Decisao`**; `encerrada` exige artefato.

Nao altera a conclusao central: no caminho feliz quem escreve e `marcarSemDesfecho`, que grava o
`T-NNN` correto no historico no mesmo ato, e isso eu verifiquei. O defeito e a distancia entre o
que a prosa promete e o que a maquina cobra.

**Menor conserto:** ou casar o `T-NNN` contra o que o historico registrou para este ato, ou
rebaixar a frase na secao 4, no schema e na secao 5 do protocolo para "exige citar uma tarefa".

## Explicação rival

**A explicacao mais barata para o achado 1** seria que as duas superficies nao sao superficies —
que `FUNCIONAMENTO.md` e um mapa datado, e que um script de evidencia deve congelar o mundo que
mediu. Ela **nao se sustenta para o primeiro** e e **parcial para o segundo**: `FUNCIONAMENTO.md`
se declara em `## 0. Como ler isto` referencia consolidada viva e aponta a linha do schema que
mudou, entao um leitor que o siga chega a uma lista errada; e o script de evidencia declara
congelamento **apenas** da copia de `TERMINAL_TAREFA`, nao da afirmacao das linhas 14-15, que a
entrega tornou falsa. Se a rival valesse, a entrega deveria te-la **escrito** — o criterio de
morte 3 admite "declarou fora de escopo com razao" como saida, e essa saida nao foi usada porque
as superficies nunca foram vistas.

**A explicacao rival para o achado 2** — "o gancho foi deliberadamente nao instalado, entao nao
ha chamador por desenho" — e verdadeira e **nao cobre o achado**: a entrega nomeia um ator humano
como chamador, e o defeito e que esse ator nao e informado. As duas coisas sao independentes.

**Para o achado 3** a rival e que o `.log.md` sempre tera o `T-NNN` certo porque so
`marcarSemDesfecho` escreve. Isso e verdade hoje e e exatamente o que rebaixa o achado a `menor`
— mas a guarda existe para o caso em que alguem edita a mao, e nesse caso ela nao guarda nada.

## O que não caiu

Tentei derrubar o nucleo da entrega e ele resistiu. Reproduzi, com comandos proprios:

- **o portao.** `npm test` na arvore viva: `tests 312`, `pass 310`, `fail 0`, `skipped 2`,
  **saida 0**. Criterio de morte 1 satisfeito;
- **o teste reprova mesmo sem o conserto, e nao por acaso.** Montei arvore de controle
  independente da da entrega — `git archive ee212397` (commit anterior a primeira edicao de
  codigo) para fora do repositorio, com o `operacao.test.js` de hoje por cima. Confirmei que o
  controle **nao** contem `sem_desfecho` e **contem** o caso novo. Resultado:
  `tests 1`, `pass 0`, **`fail 1`, saida 1**, em
  `AssertionError: 'sem_desfecho' tem de ser estado canonico em oportunidades.js`; na arvore viva
  o mesmo caso passa com saida 0. Criterio de morte 2 satisfeito, verificado por terceiro;
- **o inventario e real e nao herdado.** As 18 superficies existem; as que a entrega declara
  alteradas e que o `git status` nao mostrava estavam apenas ja comitadas pelo autocommit
  `576e7c44` — conferi uma a uma contra `ee212397` (`quadro.js` +11, `painel.css` +2,
  `oportunidade.schema.md` +9, `protocolos/oportunidades.md` +36, `painel.test.js` +5,
  `formato.js` +8). Nao ha superficie declarada que nao tenha mudado;
- **nenhuma oportunidade foi migrada.** Contagem por estado hoje:
  `{encerrada:389, aceita:132, aberta:80, recusada:31, em_tarefa:29, (sem):2}`, **zero** em
  `sem_desfecho`; `OP-651` segue `estado: em_tarefa`. Criterios de morte 4 (parte) e 6
  satisfeitos;
- **fora de `research/` nao ha superficie.** Varri `lib`, `public`, `server.js`, `brain.js`,
  `test` e `artigos` com tres termos: **1 hit**, e e a palavra inglesa "OPPORTUNITY" num `.tex`.
  A omissao do achado 1 esta contida em duas raizes, nao espalhada;
- **as duas classificacoes explicitas de E4 estao escritas, nao herdadas.** `planejar.triar`
  segue recusando o estado novo com comentario que diz que a omissao e decidida;
  `ESTADOS_DE_BLOQUEIO_CAIDO` segue `["encerrada","recusada"]` e `porqueDaBloqueada` ganhou ramo
  proprio que nao afirma "tem tarefa a caminho ou em curso" nem "nao foi localizada". Criterio de
  morte 4 satisfeito;
- **o nome foi entregue como proposta e nao selado.** A secao 3 traz criterio escrito,
  alternativas e custo de troca, e o comentario em `STATES` repete que o identificador e proposta
  — inclusive no codigo, onde um leitor futuro tropeca nele. Duas escaladas ao dono abertas e
  nomeadas. Criterio de morte 5 satisfeito;
- **a honestidade da secao 11.** A entrega declara sozinha o que nao conferiu, incluindo o codigo
  de saida perdido da linha de base, o painel nao aberto e a ausencia do par
  `validateNormVsCode` para estado de oportunidade. Nenhuma das minhas medicoes contradisse uma
  declaracao da secao 11 — elas acharam o que a secao 11 nao sabia que faltava, que e coisa
  diferente.

### Reconferido nesta sessao, depois da correcao de severidade

O corpo acima e da rodada anterior. Antes de trocar `maior` por `bloqueante` reconferi por comando
proprio tudo que a troca faz depender de numero, e **nada mudou de sinal**:

| o que | comando e hora | resultado |
|---|---|---|
| gatilho 1 | `npm test`, 2026-09-07T18:36:41-03:00 | `tests 312`, `pass 310`, `fail 0`, `skipped 2`, **saida 0** |
| gatilho 2, por caminho novo | `git show -s 576e7c44` + `git show 576e7c44^:research/ferramentas/oportunidades.js \| grep -c sem_desfecho`, 2026-09-07T18:40:51-03:00 | commit e 2026-09-07T17:37:05-03:00 (=20:37:05Z); o **pai** tem **0** ocorrencias do literal, o commit tem **12**. A copia de controle saiu de `HEAD` as 20:34:34Z e as corridas "sem" sao 20:35–20:36Z: dentro da janela em que `HEAD` ainda era o pai. A primeira asercao do teste **nao podia** passar la |
| gatilho 6 | `grep -n "^estado:" research/oportunidades/OP-651*.md`, 2026-09-07T18:40:23-03:00 | `estado: em_tarefa` — o passivo nao foi migrado |
| bundle mexido depois do congelamento | `find research/tarefas/T-170/bundle -type f -newermt "2026-09-07 17:24"`, 2026-09-07T18:41:32-03:00 | **1** arquivo de 44: `bundle/outbox/MANIFESTO.md`, exatamente o que a entrega confessou. **Zero fontes congeladas.** Limite da medida, declarado: `mtime` nao e hash; a prova forte seria recomputar `frozen_sha256`, e eu **nao** recomputei |
| achado 3, remedido | contagem propria do acervo, 2026-09-07T18:46:19-03:00 | `{"total":664,"com_T_NNN":628,"pct":"94.6"}` — mesma taxa que a rodada anterior mediu [relato: a rodada anterior deste parecer registrou um total menor; a diferenca e `OP-664`, que nasceu entre as duas contagens] |
| achado 2, remedido | `grep -c "sem_desfecho\|sem-desfecho" research/governanca/papeis/revisor-integrador.md`, 2026-09-07T18:46:22-03:00 | **0** — o papel do ator nomeado continua sem mencao ao dever |

**Contra-auditei a contabilidade de bytes antes de acusar, e ela nao acusa nada.**
`bundle/prova-contexto.md` declara, na tabela `## Contabilidade do teto`,
`manifesto de montagem | 17038` e `instrucoes | 8955`. No disco, em 2026-09-07T18:42:01-03:00:

```
$ wc -c research/tarefas/T-170/manifesto-montagem.md
16983 research/tarefas/T-170/manifesto-montagem.md
$ wc -c research/tarefas/T-170/bundle/instrucoes.md
10277 research/tarefas/T-170/bundle/instrucoes.md
```

O primeiro delta seria consistente com a edicao confessada — mas o segundo arquivo **nao foi
tocado** depois do congelamento (medido acima, pelo `find -newermt`) e diverge mais ainda. Logo
essa coluna mede outra coisa que nao o tamanho em disco, e **nao serve como prova nem como
acusacao**. Registro para que ninguem a use como uma coisa nem outra; nao e achado contra a
entrega.

O conserto, como maquina, esta certo, e a entrega e honesta: ela declarou sozinha o autocommit que
estragou sua arvore de controle, a edicao pos-congelamento e oito coisas que nao conferiu. **O que
este parecer derruba nao e o conserto: e a afirmacao de completude do inventario** — e essa
afirmacao era o objeto declarado da tarefa, ja que `T-170` existe porque `DEC-006` contou errado
pelo mesmo tipo de erro. Uma tarefa cujo contrato manda *"nao comece de 4 — comece da sua
varredura"* nao pode fechar com a varredura furada por grafia e por raiz.

## Oportunidades

- **`OP-664`** (criada por este parecer): a varredura de inventario de superficie neste
  repositorio varia grafia e nao varia raiz, e duas raizes vivas — a raiz do repositorio
  (`FUNCIONAMENTO.md`) e `research/evidencias/` — ficam fora por padrao. Instancia medida em
  T-170; classe `divergencia-nao-comparada`;
- **ja enfileirado, e este parecer confirma a necessidade:** `T-171` instala o par
  norma-vs-codigo para a lista de estados de oportunidade em `validar.js`. Um par assim teria
  pego a divergencia de contagem de `DEC-006` §4, mas **nao** pegaria os dois achados de hoje:
  ele compara listas de codigo entre si, e `FUNCIONAMENTO.md` e prosa. Vale instalar, e nao
  fecha `OP-664`;
- o achado 3 nao vira oportunidade propria: o conserto e de uma linha e cabe no conserto que a
  tarefa sucessora vai fazer de qualquer jeito;
- **`OP-664` ficou mais forte com a correcao de severidade, e vale reler a redacao dela.** Ela foi
  escrita quando eu achava que a omissao era so de **raiz**. A varredura G8 mostrou que e tambem
  de **grafia**: nenhuma das sete varreduras da entrega procurou a maquina de estados na forma de
  **seta**, que e como documentacao a escreve — e e por isso que as duas superficies em prosa
  escaparam, uma delas dentro das quatro raizes varridas. O conserto que `OP-664` pede deve
  cobrir os dois eixos, e nao so o da raiz. **Nao reescrevi `OP-664`**: a redacao e de quem a
  criar ou a executar, e mexer nela agora seria eu consertando o que critico.

---

## Registro operacional — o veredito, e a corrida que o atropelou

**O veredito deste parecer e REPROVAR por gatilho de morte.** Gatilho 3 disparou pela letra
(achado 1, varredura G8). A aresta correspondente e `em_revisao -> falhou`, e ela e do
revisor-critico. **Tentei, e foi recusada:**

```
$ date -Iseconds
2026-09-07T18:49:46-03:00
$ node research/ferramentas/tarefas.js transition --root research/tarefas --id T-170 \
    --status falhou --ator agente-1 --por-criterio-de-morte --reason "..."
[VERDICT_LEASE_REQUIRED] O veredito de em_conformidade esta reservado por agente-3
ate 2026-09-07T22:48:28.660Z.
```

**Por que a aresta sumiu.** `T-170` nao esta mais em `em_revisao`:

```
$ date -Iseconds
2026-09-07T18:50:34-03:00
$ node research/ferramentas/tarefas.js verify --root research/tarefas --id T-170
{ "ok": true, "id": "T-170", "status": "em_conformidade", "events": 9 }
```

O evento `000009`, `ocorrido_em: 2026-09-07T21:45:32.343Z`, ator **`agente-1`** — uma **outra
sessao do mesmo papel, rodando em paralelo com esta** — moveu `em_revisao -> em_conformidade`
com o motivo *"merito julgado em RC-T-170 (severidade maior, aberta) ... Cai o ALCANCE declarado,
nao o conserto ... Maior nao impede integracao"*. Isso foi **dezessete segundos antes** da
varredura G8 desta sessao (2026-09-07T18:45:49-03:00 = 21:45:49Z), que e exatamente a medicao que
derruba o raciocinio daquele motivo. A sessao paralela aprovou pelo argumento que a medicao
seguinte refutou; nao ha ma-fe nisso, ha corrida.

E `falhou` so existe a partir de `em_revisao`: `NEXT.em_revisao.add("falhou")`, sob o comentario
*"Merito reprovado encerra na hora"*. De `em_conformidade` a cadeia linear so oferece `concluida`,
e `em_conformidade` **nao** esta em `BLOQUEAVEIS`. **A aresta do meu veredito foi consumida por
uma corrida, nao abandonada por mim.**

**O que faz o veredito valer mesmo assim.** A severidade corrigida e a alavanca, e ela esta
armada:

```
$ date -Iseconds
2026-09-07T18:51:37-03:00
$ node -e "pareceresEm(research, 'T-170') → severidade/estado, e o filtro do portao"
[ { "arquivo": "research/revisoes/RC-T-170-....md",
    "severidade": "bloqueante", "estado": "aberta" } ]
TRAVAS ATIVAS: 1
```

E esse o conjunto que `transitionTask` monta antes de `em_conformidade` e de `concluida`
(`const travas = pareceres.filter((p) => p.estado === "aberta" && p.severidade === "bloqueante")`).
Com uma trava ativa, **`em_conformidade -> concluida` e recusado com `PARECER_BLOQUEANTE_ABERTO`**.
A integracao esta barrada, que e o efeito que o veredito tinha de produzir. A lease de `agente-3`
reserva trabalho, nao aprovacao — e o portao nao depende da lease.

**O que eu NAO fiz, de proposito:**

- **nao forcei a transicao nem contornei a lease de `agente-3`.** Lease de outro ator e trabalho
  reservado de outro ator;
- **nao fechei este parecer.** As duas portas de `revisor-critico.md` §13 exigem afirmacao
  verdadeira: `resolver` afirma que o achado caiu, e ele nao caiu; `retirar` afirma que ele nao
  procede, e ele procede — ficou mais forte. Enquanto o mundo nao mudar, `aberta` e o estado
  honesto, e este parecer **nao** esta "aberto por precaucao": esta aberto porque o defeito existe
  e ninguem o consertou;
- **nao reabri, nao cancelei e nao decompus a tarefa.** §13: reabrir e ato do `diretor`. Fechado
  ou nao o parecer, quem escolhe entre reabrir, cancelar e decompor nao e o critico;
- **nao editei `OP-664`, `FUNCIONAMENTO.md` nem o script de evidencia.** Consertar a entrega que
  se critica e o que §10 proibe; o menor conserto esta nomeado no achado 1, e e de quem executar.

**O ato que falta, e de quem.** Com a trava armada, `T-170` nao integra. Quem chegar a esta tarefa
deve trata-la como **merito reprovado que nao conseguiu registrar a propria aresta**: o conteudo
do veredito esta neste parecer e no motivo da tentativa recusada acima, nao no log de eventos.
