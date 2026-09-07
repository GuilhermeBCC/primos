---
id: RC-T-170
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-170
ator: agente-1
severidade: maior
estado: aberta
origem: T-170
criado_em: 2026-09-07T18:05:38-03:00
atualizado_em: 2026-09-07T18:22:00-03:00
---

# RC-T-170 — a conferencia do inventario variou a grafia mas nao a RAIZ, e FUNCIONAMENTO.md ficou com a maquina de oportunidades de cinco estados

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

### 1. A conferencia variou a grafia e manteve a raiz, e ha duas superficies fora dela — `maior`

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

**Nao disparei `bloqueante`, e digo por que.** O criterio de morte 3 esta redigido em torno de
*"varredura de conferencia com grafia diferente das declaradas"*, e o meu achado vem de **raiz**
diferente, nao de grafia diferente — a letra do criterio nao foi acionada. O defeito que ele
existe para pegar, porem, e este. O que cai e o **alcance declarado**, nao o conserto.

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

### 3. A exigencia nova do schema e quase vazia: 627 de 663 documentos ja a satisfazem — `menor`

A secao 4 afirma que `estado: sem_desfecho` **"exige nomear a tarefa (`T-NNN`) que terminou sem
resolver"**, e a apresenta como simetrica ao par existente (`recusada` exige motivo, `encerrada`
exige artefato). O que `validar.js` implementa, no ramo novo de `validateOpportunity`, e
`/\bT-\d{2,}\b/.test(body)` — **qualquer** `T-NNN`, em qualquer posicao, sem relacao com a tarefa
declarada no `--tarefa`. Medi o acervo:

```
oportunidades no acervo: 663
cujo CORPO ja cita algum T-NNN: 627 (94.6%)
```

Uma guarda que 94,6% do acervo passa por acidente nao impede a "afirmacao sem referente" que a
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

O conserto, como maquina, esta certo. O que este parecer derruba e o **alcance declarado** dele.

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
- o achado 3 nao vira oportunidade propria: o conserto e de uma linha e cabe na reescrita de
  escopo que a severidade `maior` ja exige.
