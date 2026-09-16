---
id: T-161
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-161
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 3
criterio_de_morte: a tarefa FALHA se, depois de instalado, (a) qualquer teste de `research/testes/operacao.test.js` reprovar, em especial `OP-099/OP-514: historico sem progresso nao vira ordem impossivel de diretor` e `esgotamento: nao esconde a fila servivel, chega ao diretor e nao se realimenta`; ou (b) a corrida de 40 rodadas de `outbox/codigo/medir-rodadas.js --motor vivo` sobre copia nova da fila real devolver `maior_corrida_da_mesma_ordem` maior que `ATORES_ANTES_DE_ESCALAR` para uma pasta cuja ordem chegou com `reserva_recusada`; ou (c) alguma tarefa num degrau de veredito (`em_revisao`, `em_conformidade`) passar a receber `tipo_ordem: escalada_esgotamento` em vez da ordem normal — isso e o falso positivo de `OP-514` de volta, e reprova o conserto inteiro.
criado_em: 2026-09-06T15:10:53.175Z
atualizado_em: 2026-09-16T00:58:54.184Z
---

# T-161 — instalar em `despertar.js` o freio por aresta ja provada nao-servivel

## Objetivo

aplicar em `research/ferramentas/despertar.js` as duas mudancas ja medidas no prototipo `research/tarefas/T-159/outbox/codigo/despertar-com-freio.js` (`sha256` LF `0a787d6842c97f7db086da554b3e942e73f2014f35e27da509937514769ef6e3`) — gravar `recusa_de_reserva` no ledger quando uma porta recusa a reserva, e tirar da faixa a candidata cuja aresta a porta ja recusou a `ATORES_ANTES_DE_ESCALAR` atores distintos na visita corrente — e provar que a suite continua verde.

## Instrucoes

Proposta pelo executor de T-159, confirmada por agente-1. Motivo declarado: T-159 mediu 160 de 160 rodadas servindo a mesma ordem, com zero linhas gravadas no ledger, e mediu o mesmo cenario com o prototipo dando 39 ordens distintas em 40 rodadas e 28 pastas andando. O que falta e instalar e exercitar contra a suite, que o papel `agente-cientifico` de T-159 nao podia fazer sem escrever fora da outbox. CRITERIO DE MORTE: a tarefa FALHA se, depois de instalado, (a) qualquer teste de `research/testes/operacao.test.js` reprovar, em especial `OP-099/OP-514: historico sem progresso nao vira ordem impossivel de diretor` e `esgotamento: nao esconde a fila servivel, chega ao diretor e nao se realimenta`; ou (b) a corrida de 40 rodadas de `outbox/codigo/medir-rodadas.js --motor vivo` sobre copia nova da fila real devolver `maior_corrida_da_mesma_ordem` maior que `ATORES_ANTES_DE_ESCALAR` para uma pasta cuja ordem chegou com `reserva_recusada`; ou (c) alguma tarefa num degrau de veredito (`em_revisao`, `em_conformidade`) passar a receber `tipo_ordem: escalada_esgotamento` em vez da ordem normal — isso e o falso positivo de `OP-514` de volta, e reprova o conserto inteiro. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
