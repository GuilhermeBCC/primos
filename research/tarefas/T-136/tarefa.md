---
id: T-136
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-136
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: se a decisao for que a pasta fica, a tarefa entrega isso escrito e encerra — resultado legitimo, e melhor que a expectativa tacita de que migrar um dia a dispensa; se a decisao mudar a regra, a tarefa falha se a mudanca deixar qualquer proveniencia sem conferencia, porque afrouxar o portao para excluir a pasta seria trocar integridade por espaco em disco.
criado_em: 2026-08-31T22:33:04.680Z
atualizado_em: 2026-09-11T16:05:49.530Z
---

# T-136 — decidir o que fazer com o portao de hash_legado, que e o unico bloqueio real para excluir fontes-legadas

## Objetivo

630 linhas de propriedade.md declaram origem_legada em fontes-legadas/ com hash_legado, e propriedade.js exige o arquivo existir e bater em TODA fase, inclusive depois de migrada; decidir se a coluna deixa de apontar para pasta viva, se a regra passa a valer so ate a fase migrada, ou se a pasta fica para sempre.

## Instrucoes

Proposta pelo executor de T-131, confirmada por agente-2. Motivo declarado: T-131 fechou o item 2 dos tres que a investigacao anterior mediu, e mediu de novo que este e o item que de fato prende: migrar as 70 entidades nao solta um byte de fontes-legadas. Enquanto isso nao for decidido, todo trabalho de migracao e feito sob a expectativa de um desfecho que a regra atual nao permite. E decisao de norma e por isso o papel_alvo e o dono. Tipo: registro. CRITERIO DE MORTE: se a decisao for que a pasta fica, a tarefa entrega isso escrito e encerra — resultado legitimo, e melhor que a expectativa tacita de que migrar um dia a dispensa; se a decisao mudar a regra, a tarefa falha se a mudanca deixar qualquer proveniencia sem conferencia, porque afrouxar o portao para excluir a pasta seria trocar integridade por espaco em disco. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
