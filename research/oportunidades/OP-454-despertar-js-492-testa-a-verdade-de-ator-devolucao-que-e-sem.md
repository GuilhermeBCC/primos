---
id: OP-454
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-074, despertar de agente-2 em 2026-08-26T13:25:41Z
papel_alvo: diretor
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# OP-454 — despertar.js:492 testa a verdade de ator_devolucao, que e SEMPRE um array e portanto sempre truthy: toda ordem em reivindicada manda ler um evento de devolucao que nao existe, e em T-074 os 16 eventos tem zero transicoes para devolvida

## Oportunidade

`despertar.js:492` decide o texto de `ordem.porque` com
`tarefa.status === "reivindicada" && tarefa.ator_devolucao`, e `tarefa.ator_devolucao` e
`atoresDe(tarefa.events, "devolvida")` (`tarefas.js:442`), que retorna o array `vistos`
(`tarefas.js:498-511`). Array vazio e truthy em JavaScript, entao o operando da direita nunca
e falso e **toda** ordem servida em `reivindicada` recebe o texto da devolucao, tenha havido
devolucao ou nao. O ramo `faixa.porque` correto para essa faixa — *"reivindicada e abandonada:
a lease expirou antes de a execucao comecar; readquira com lease.js acquire e execute"*
(`despertar.js:171`) — e inalcancavel.

Medido nesta rodada, com os comandos:

- `node research/ferramentas/despertar.js --ator agente-2 --reservar` (2026-08-26T13:25:41Z)
  devolveu, para T-074, `porque: "conserto formal ja reivindicado e abandonado depois de uma
  devolucao: leia o evento de devolucao, readquira a lease e retome a outbox existente; nao
  refaca a tarefa do zero"` — 1 ocorrencia na saida;
- `grep -l "estado_destino: devolvida" research/tarefas/T-074/eventos/*.md | wc -l` -> **0**,
  contra `ls research/tarefas/T-074/eventos/*.md | wc -l` -> **16**. T-074 nunca foi devolvida;
- `node -e` sobre `listTasks("research/tarefas")`: para T-074,
  `ator_devolucao = []`, `Array.isArray -> true`, `length 0`, **`Boolean([]) === true`**.

O sitio e unico. `envolve()` (`despertar.js:247-250`) existe exatamente para ler estes campos
como conjunto (`Array.isArray(campo) ? campo.includes(ator) : campo === ator`) e e usado nas
duas outras leituras de campo-conjunto do arquivo, linhas 421 e 438. So a linha 492 testa o
campo cru.

O defeito e o mesmo formato de OP-220 — campo que virou CONJUNTO e ficou um leitor lendo-o
como escalar —, mas nao e o mesmo sitio nem o mesmo efeito: OP-220 e OP-338/OP-316 tratam de
**filtros de selecao** (quem pode receber a ordem); esta trata do **texto da ordem servida**,
que nenhuma daquelas toca.

## Por que vale

Ganho concreto: a ordem para de mandar o agente procurar um artefato que nao existe. Nesta
rodada o custo foi pago: agente-2 leu os 14 eventos entao existentes de T-074 procurando o
evento de devolucao que a ordem nomeia, nao achou nenhum, e so entao pode concluir que a
tarefa estava orfa por lease expirada — que era o diagnostico correto, e que o texto certo
teria dado de graca. Os dois textos prescrevem trabalhos diferentes: *"leia o motivo do evento
de devolucao e conserte o defeito formal"* contra *"readquira a lease e execute"*.

O que se perde ao nao fazer: a faixa `reivindicada` existe por causa de uma orfandade real
(T-033 em 13/ago, comentada em `despertar.js:154-163`) e o texto que a explica e inalcancavel
desde que existe. Enquanto ficar assim, todo agente que herdar uma reivindicacao abandonada
comeca a rodada com uma afirmacao falsa sobre a cadeia de eventos da propria tarefa — e a
cadeia de eventos e justamente a fonte que o fluxo trata como inviolavel.

## Custo estimado

Baixo, e o conserto nao e a parte cara. Uma linha: trocar `&& tarefa.ator_devolucao` por
`&& tarefa.ator_devolucao.length` (ou pela funcao `envolve`-equivalente ja no arquivo). O que
custa e a regressao: uma tarefa em `reivindicada` **sem** evento de devolucao tem de receber o
texto de lease expirada, e uma **com** devolucao (a rota `devolvida -> reivindicada`, T-070)
tem de continuar recebendo o texto do conserto. As duas precisam de fixture, porque hoje
nenhum teste distingue os dois casos — se distinguisse, o defeito nao teria sobrevivido.

## Criterio de morte

Falha se, com uma tarefa em `reivindicada` cuja cadeia de eventos tem **zero** transicoes com
`estado_destino: devolvida`, `despertar.js` servir `ordem.porque` comecando por *"reivindicada
e abandonada: a lease expirou"* — porque entao o ramo ja discrimina e nao ha defeito. Falha
tambem se `atoresDe` devolver `null`/`undefined` (e nao `[]`) quando nao ha ator, porque entao
o teste de verdade da linha 492 ja discrimina por si e a causa medida aqui esta errada.

## Busca de duplicata

`grep -ril "ator_devolucao" research/oportunidades/` -> 8 documentos alem dos agrupamentos:
OP-214, OP-220, OP-242, OP-312, OP-316, OP-338, OP-383, OP-398. Lidos os dois mais proximos:
OP-316 (`estado: recusada`) e sobre o **filtro de selecao** da faixa `devolvida` nao aplicar a
recusa executor/montador; OP-338 (`estado: encerrada`) e sobre a guarda "quem julgou nao
conserta" estar chaveada na faixa e nao no estado. Nenhuma das duas toca a construcao de
`ordem.porque`, e nenhuma menciona a linha 492 nem a truthiness de array vazio. OP-220 nomeia
a migracao escalar->conjunto que criou a condicao, mas trata dos leitores de separacao, nao
deste. Nao e duplicata.

## Decisão

**Encerrada em 2026-08-26.** O leitor agora exige uma coleção `ator_devolucao` não vazia
antes de servir o texto de conserto formal. A regressão conjunta distingue as duas cadeias:
`devolvida -> reivindicada` conserva a instrução de conserto, enquanto uma tarefa
`reivindicada` sem evento `devolvida` volta a informar a expiração da lease.

Verificação: `node --test --test-name-pattern "OP-221.*OP-454"
research/testes/operacao.test.js` passou com 1 teste e 0 falhas. A busca
`rg -n "&& tarefa\\.ator_[a-z_]+|\\? tarefa\\.ator_[a-z_]+|tarefa\\.ator_[a-z_]+ \\?"
research/ferramentas research/testes --glob "*.js"` confirmou que não há outro leitor
operacional usando um campo-conjunto `ator_*` cru como booleano; o outro resultado é o campo
escalar `ator_montagem_em_curso`.
