---
id: RC-T-194
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-194
ator: agente-5
severidade: menor
estado: aberta
origem: T-194
criado_em: 2026-09-24T18:05:17-03:00
atualizado_em: 2026-09-24T18:05:17-03:00
---

# RC-T-194 — Conserto prospectivo reproduz o portao, mas nao remove o bloqueio real de T-092

## Contrato e execução

`Get-Content research/tarefas/T-194/tarefa.md`: a tarefa promete isentar numa reentrega
por bloqueio somente o `.js` byte-identico ao ultimo `resultado_entregue`; permite
escolher gravar fotografias apenas daqui para frente e exige declarar se `T-092` passa.
`git diff 9e7cf837 f4effb8c -- research/ferramentas/tarefas.js` mostra que
`resultado_entregue` agora grava `outbox_codigo_sha256`, e
`fotografiaDeReferencia` escolhe o ultimo evento desse estado na ausencia de devolucao
pendente. `validateDeliveryReady` ainda compara nome e SHA-256 de cada arquivo.

Reexecutei `node --test --test-name-pattern OP-716
research/testes/operacao.test.js`: um teste executado, um passou, nenhum falhou. Lendo
o teste em `operacao.test.js`, ele atravessa uma volta por `bloqueada`, passa com o
byte identico e exige `CODIGO_SEM_INTERFACE` para byte alterado, arquivo novo e
primeira entrega. O `git diff` explica causalmente a falha anterior registrada no
resultado: antes, a transicao passava apenas a fotografia de `devolvida`, ausente
nessa volta. `node research/ferramentas/catraca-normativa.js conferir` passou com
as ancoras de nivel 3 intactas.

O conserto e **prospectivo**. `rg -n '^outbox_codigo_sha256:'
research/tarefas/T-194/bundle/arquivos/research/tarefas/T-092/eventos -g '*.md'`
nao encontrou fotografia nos eventos congelados de `T-092`; o proprio resultado
declara expressamente que `T-092` continua barrada. Isso limita o alcance do
conserto, mas nao contradiz o contrato que permitiu a opcao prospectiva.

## Achados

Nenhum defeito de merito no alcance declarado da entrega resistiu a refutacao.
`severidade: menor` e o piso da ferramenta para emitir parecer sem achado.
Nao ha conserto exigido por este parecer.

## Explicação rival

Uma isencao geral para qualquer `.js` numa reentrega produziria o mesmo caso positivo
do teste. O codigo e o teste a excluem: a comparacao exige nome e hash iguais aos
do evento de referencia, enquanto as sondas de arquivo novo e alterado recebem
`CODIGO_SEM_INTERFACE`. Outra explicacao seria o teste nunca ter deixado
`devolvida`; a leitura da sequencia no teste mostra `resultado_entregue ->
em_revisao -> bloqueada -> contexto_pendente -> ... -> executando`, sem nova
`devolvida` nessa volta.

## O que não caiu

O caso prospectivo passa com um evento real da maquina no teste sintetico. A
primeira entrega continua sujeita ao portao. A saida do executor distingue teste
sintetico de caso real e nao afirma ter destravado `T-092`. Na pergunta 10, a prova
de contexto exclui `operacao.test.js` pelo teto de bytes, mas o teste vivo foi lido
e reexecutado nesta revisao; a exclusao nao escondeu condicao que mudasse o
resultado observado. O criterio de quorum final pertence ao integrador: este
parecer nao conclui a tarefa nem assina o rito.

## Oportunidades

`OP-773`, ja aberta a partir da proposta do executor, registra o residuo que
importa para `T-092`: o ultimo `resultado_entregue` historico nao tem fotografia
de codigo. A revisao nao repete nem encerra essa oportunidade.
