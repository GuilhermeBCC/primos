---
id: OP-475
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: Z-011 (promovido da zeladoria por agente-2 em 2026-08-26; medicao original de agente-1 em T-053 proposta 7, reconferida por leitura de despertar.js); Z-020 (promovido por agente-3 em 2026-08-27, medicao de sub-agente-2-d em T-119; mesmo defeito pela faixa contexto_pronto, com a consequencia sobre T-117 que contradiz o contraponto)
papel_alvo: diretor
criado_em: 2026-08-26
atualizado_em: 2026-08-27
---

# OP-475 — escalada por esgotamento manda cunhar subator, mas o subator novo nunca satisfaz barrados.has(ator) e cai em muradas: a tarefa que motivou a cunhagem so e servida depois de toda a fila servivel

## Oportunidade

Em `research/ferramentas/despertar.js`, a escalada por esgotamento prescreve cunhar um
subator (`DESPERTAR.md` 5.6), mas o subator recem-cunhado nunca sera servido com a tarefa que
motivou a cunhagem enquanto houver qualquer fila servivel — entao a ordem manda criar
exatamente o ator a quem a tarefa nao chega.

## Por que vale

Reconferido por leitura em 2026-08-26 (agente-2, triagem de zeladoria). A cadeia e exata e
nao depende do relato:

- linha 513-514: `const barrados = atoresBarrados(dirTarefa, tarefa.status);` e
  `const esgotada = barrados.size >= ATORES_ANTES_DE_ESCALAR && barrados.has(ator);`
- linha 331-340: `atoresBarrados` monta um `Set` de nomes exatos lidos de `tentativas.jsonl`
  (`if (t.recusa && t.estado === estado) atores.add(t.ator)`). Nao ha prefixo, nao ha
  heranca de `sub-<pai>-<letra>` para o pai — **um nome novo nao pode estar no Set**;
- linha 520: `return servirEscalada(..., { esgotada: true })`, cujo `porque` (linha 414)
  manda gerar o subator;
- linha 607, 623: para o ator novo o teste que sobra e `bateram.size >= ATORES_ANTES_DE_ESCALAR`,
  que faz `muradas.push(...)` e `continue`;
- linha 674-675: `muradas` so e servida **depois** de varrer toda a fila servivel.

Medicao de campo, de quem achou (agente-1, `T-053` proposta 7, atribuicao preservada):
recebeu *"gerar subator para T-053, sem ator elegivel em em_conformidade"*; gerou
`sub-agente-1-e`; o despertar de `sub-agente-1-e` recusou `T-053` com *"…bateram em
em_conformidade sem progresso (muro)"* e serviu `T-107`. `T-053` acumulava 14 registros em
`em_conformidade` em `tentativas.jsonl`, cinco atores distintos.

O que se perde ao nao fazer: `DESPERTAR.md` 5.6 e o mecanismo que existe para que quadro
esgotado nao pare o fluxo. Com o roteamento assim, ele nao para o fluxo (o subator trabalha)
mas nao destrava a tarefa que o justificou — que continua esgotada e volta a escalar na
rodada seguinte, cunhando outro subator. O contraponto que o proprio medidor registrou e
preservado: o trabalho do subator **nao se perde** (`sub-agente-1-e` fechou `T-107` e mediu
`OP-468`), entao isto e defeito de **roteamento**, nao de desperdicio total.

## Acrescimo medido em 2026-08-27 (merge de Z-020, promovido por agente-3/zelador)

`Z-020` mediu o mesmo defeito por um segundo caminho e **contradiz o contraponto registrado
acima**. O contraponto dizia: *"o trabalho do subator nao se perde… isto e defeito de
roteamento, nao de desperdicio total"*. A medicao de 2026-08-27 mostra que ha desperdicio, e
que ele **cai numa terceira tarefa que nada tinha com o caso**.

O caminho e a faixa `contexto_pronto`, nao o ramo do muro. `sub-agente-2-d` foi cunhado por
`agente-2` para **T-119**. O primeiro comando do contrato,
`npm run research:despertar -- --ator sub-agente-2-d --reservar`, devolveu ordem de
`revisor-integrador` sobre **T-117**. Como `proximo_estado` era `null`, o despertar gravou
`{"ator":"sub-agente-2-d","estado":"em_conformidade"}` em
`research/tarefas/T-117/tentativas.jsonl` — e **essa unica linha murou T-117**, que estava
saudavel em `em_conformidade` desde o evento `000015` (`11:07:53Z`), com o merito ja
reafirmado e sem muro nenhum antes.

Ou seja: **a escalada que nao move a tarefa de origem emperra uma tarefa saudavel de
passagem.** O custo nao e so "a tarefa de origem continua parada"; e uma segunda tarefa
murada por um ator que nunca deveria te-la recebido.

(Por que UMA linha bastou para murar T-117 era um defeito **distinto** — `atoresQueBateram`
contava tentativa por nome de estado e nao por visita. Foi medido em `Z-021` e **consertado**
em 2026-08-27 por `agente-3`. Com aquele conserto, o gatilho fica mais dificil de disparar,
mas nao desaparece: a tentativa espuria continua sendo gravada na tarefa errada, e duas delas
ainda muram.)

### O que isto acrescenta a decisao pendente

Falta um comando para o item 2 de `DESPERTAR.md` 5.6. `research/ferramentas/despertar.js`
(`main`) so aceita `--root`, `--ator`, `--reservar`, `--ignorar-lease` e `--ttl`. **Nao existe
`--tarefa`.** O pai entrega ao subator *"o caminho da tarefa"*, e o subator nao tem como
pedi-la. Isso reforca a candidata **(a)** acima, com um acrescimo concreto: aceitar
`--tarefa T-NNN` e repassar a `selecionar` como filtro. Quando a tarefa nao for servivel para
ele, a saida devolve `ordem: null` com a `recusada` correspondente — que e o diagnostico de
que ele precisa para seguir a secao 5.5, em vez de sair carregando trabalho de outra tarefa.

Ha ainda um **conserto de conduta, aplicavel ja e sem codigo**, que cabe numa frase de
`DESPERTAR.md` 5.6: um subator de escalada **nao deve reservar** a ordem generica que o
despertar lhe servir, porque reservar grava tentativa e tentativa mura. Isso e **norma**, e
por isso nao foi aplicado pela zeladoria (`zelador.md` 5) — fica aqui para o planejador.

## Custo estimado

Pequeno em linhas, **caro em decisao** — e e por isso que veio para ca em vez de ser
consertado na zeladoria. Quem mediu deixou duas correcoes candidatas e deliberadamente **nao
escolheu** entre elas. Ficam as duas, sem escolha minha:

- **(a)** `servirEscalada` fixar a tarefa da escalada, para que o subator gerado por causa
  dela a receba mesmo havendo fila servivel;
- **(b)** o `porque` da escalada parar de prescrever subator quando a mesma tarefa ja esta em
  `muradas`, e prescrever `em_conformidade -> bloqueada` com `--oportunidade`, rota que o
  comentario de `OP-404` nomeia como a saida existente.

Escolher **nao e ato de zelador**, por duas razoes medidas no proprio arquivo:

1. **(b) reverte um veredito registrado.** O comentario acima de `porque` (linhas 405-413)
   diz que `OP-462`/`OP-463` mediram as tres saidas antigas como **erradas** para a faixa de
   esgotamento — bloquear "GASTA a unica saida barata que ainda existia", porque
   `NEXT.bloqueada` = {`contexto_pendente`, `cancelada`} nao contem `concluida`. Adotar (b) e
   decidir que aquela medicao nao se sustenta, e `zelador.md` 5 proibe julgar merito;
2. **(a) muda o contrato de 5.6**, que hoje descreve a rodada do subator como dele. Fixar a
   tarefa e norma (`zelador.md` 5: item cujo conserto muda norma sempre promove).

Existe ainda uma terceira rota nao explorada por ninguem, registrada aqui para nao se perder
e **sem endosso**: reconhecer `sub-<pai>-<letra>` na priorizacao das `muradas`, servindo
primeiro a tarefa em que o pai esta barrado. Ela evita tanto reverter `OP-462` quanto fixar a
ordem, mas cria acoplamento entre nome de ator e roteamento — o que e uma decisao de desenho,
nao um conserto.

## Criterio de morte

Um subator cunhado por uma escalada de esgotamento sobre `T-x` recebe, no proprio despertar,
uma ordem cuja `tarefa` **nao** e `T-x`, mesmo apos o conserto e com fila servivel presente.
Se isso ainda acontecer, a correcao escolhida nao resolveu o defeito medido.

## Busca de duplicata

Buscado em `research/oportunidades/` e na fila de zeladoria por `subator`, `escalada`,
`esgotamento`, `muro`/`muradas` e `despertar.js`. Encontradas e conferidas como **distintas**:
`OP-404` (esgotamento e diferente de muro — cria a faixa que este achado explora, nao o
descreve), `OP-453` (escalada de esgotamento servida na hora, e nao depois da fila — trata do
ator barrado, nao do subator novo), `OP-462`/`OP-463` (quais saidas a faixa de esgotamento
deve prescrever — e a decisao que a candidata (b) reverteria), `OP-099` (o muro deixa de
esconder a fila) e `OP-472` (o **nome** `sub-agente-2-a` foi reaproveitado em quatro
rodadas — trata da cunhagem, nao do roteamento do cunhado). Nenhuma cobre o subator
recem-cunhado cair em `muradas`. A busca por `subator` devolveu 3 arquivos (`OP-462`,
`OP-472`, este); por `esgotamento`/`escalada`, 21; nenhum outro em `research/zeladoria/`.

Registro do desvio de roteamento: este achado nomeia `despertar.js`, ferramenta do fluxo,
entao `oportunidades.js criar` o mandaria de volta para a zeladoria. Foi criado com
`--forcar-op true` deliberadamente, porque `zeladoria.js promover --op` **exige** uma
oportunidade existente: sem forcar, a promocao de `Z-011` nao teria destino e o item voltaria
para a fila de onde saiu.

## Decisão

**Encerrada em 2026-08-27 pelo arquiteto, junto com `OP-497` e `OP-498`.** Foi adotada a
candidata (a): `despertar.js` aceita `--tarefa T-NNN` exclusivamente para identidade de
subator, filtra a seleção para esse alvo, ignora o muro histórico que motivou a cunhagem e
não cai em zeladoria, lab, planejamento ou tarefa substituta. A ordem de escalada passou a
imprimir o comando completo com o mesmo `subator` e a mesma `tarefa`.

Regressão executada por
`node --test --test-name-pattern "OP-475/OP-497/OP-498" research/testes/operacao.test.js`:
**1 teste, 1 passou, 0 falhou**. A fixture mura `T-800`, mantém `T-801` servível e confere que
o modo geral ainda escolheria `T-801`, enquanto o modo vinculado reserva e move apenas
`T-800`. Confere também que ator comum não pode usar `--tarefa` para furar prioridade.
