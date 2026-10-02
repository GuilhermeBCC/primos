---
id: OP-800
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aberta
origem: T-210 (agente-2, executor; resultado.md secao 7)
papel_alvo: diretor
criado_em: 2026-10-01
atualizado_em: 2026-10-01
---

# OP-800 — depois de T-210, a referencia derivada do git para resultado_entregue sem fotografia e o estado de outbox/codigo no COMMIT que acrescentou o evento, nao no instante do evento: .js escrito depois do evento e antes do commit entra na referencia (medido na fixture do teste OP-773 de operacao.test.js, onde medir.js e escrito depois do evento e a sonda passa)

## Oportunidade

A referencia que `fotografiaDoCommitDoEvento` (research/ferramentas/tarefas.js, instalada por T-210) devolve e o conjunto de blobs de `outbox/codigo/*.js` no commit que acrescentou o arquivo do evento, e esse commit pode conter `.js` escrito DEPOIS do evento: nesse caso um `.js` sem interface que a tarefa nunca entregou e isento do portao CODIGO_SEM_INTERFACE.

Medido: no teste `OP-773` de research/testes/operacao.test.js a fixture faz exatamente isso de proposito (o evento de `resultado_entregue` nasce com `outbox/codigo` ausente, `medir.js` sem interface e escrito depois, e so entao vem o `git commit`), e a sonda passa (`node --test --test-name-pattern "OP-773" research/testes/operacao.test.js` -> pass 1, fail 0). Nao medido: se alguma cadeia viva tem `.js` nessa janela. O censo de T-210 (resultado.md secao 5) lista 9 tarefas nao terminais cujo ultimo `resultado_entregue` nao tem fotografia; em nenhuma delas foi conferido se o `.js` do commit ja existia no instante do evento.

## Por que vale

A janela existe neste repositorio por construcao: o commit e feito por gancho ao fim do turno, e nao pela transicao, entao tudo o que o ator escreve entre a transicao e o fim do turno cai no mesmo commit do evento. A condicao que aciona a derivacao (ultimo `resultado_entregue` sem `outbox_codigo_sha256`) tambem e verdadeira para entrega feita DEPOIS de OP-716 com `outbox/codigo` vazio, porque o escritor omite a chave quando nao ha `.js`; o evento sozinho nao distingue "anterior a OP-716" de "posterior, sem codigo". Perde-se, se ninguem decidir, a garantia de que so codigo ja entregue pula o portao; ganha-se, decidindo, uma referencia que nao depende de quando o commit foi feito.

Leitura, nao medicao: o caso exige que o mesmo ator escreva `.js` sem interface em `outbox/codigo` no mesmo turno, depois de entregar, e que a tarefa volte a `executando` por bloqueio; o portao da entrega seguinte grava a fotografia de OP-716 e a janela se fecha para aquela cadeia.

## Custo estimado

Pequeno em linhas, e pago em quorum de nivel 3 (`tarefas.js` carrega 2 ancoras). Duas saidas possiveis, sem escolha feita aqui: (a) o escritor gravar a chave `outbox_codigo_sha256` tambem quando nao ha `.js` (valor sentinela nao vazio), de modo que so cadeia realmente anterior a OP-716 caia na derivacao por git -- mexe no round-trip do front matter, que o comentario de `outboxCodigoSha256` descreve como armadilha; (b) aceitar o limite e declara-lo na norma do portao.

## Critério de morte

Falha se, depois do conserto, numa fixture com `git init` em que o evento de `resultado_entregue` e gravado pela maquina de hoje com `outbox/codigo` vazio e um `.js` sem interface e escrito depois do evento e antes do commit, a reentrega por bloqueio ainda passar sem CODIGO_SEM_INTERFACE; ou se o teste `OP-773` deixar de cobrir cadeia realmente anterior a fotografia (T-066, T-092) sem alterar bytes.

## Busca de duplicata

`ls research/oportunidades | grep -i "codigo-sem-interface\|fotografia\|commit"` (agente-2, 2026-10-01) -> OP-543, OP-571, OP-716, OP-773, OP-798. OP-543 trata de branch de migracao; as outras quatro sao as causas-mae deste portao e nenhuma trata da granularidade do commit, que so passou a existir com T-210.

Roteamento: criada com `--forcar-op true`. O titulo nomeia ferramenta do fluxo e iria para a zeladoria, mas o conserto nao fecha numa rodada de zelador (exige decisao de desenho e quorum de nivel 3), que e o caso que zelador.md secao 2-bis manda nao por na fila.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
