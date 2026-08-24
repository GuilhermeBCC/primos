---
id: T-102
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-102
estado_operacional: montando_contexto
papel: agente-cientifico
classe: plataforma
prioridade: 0
criterio_de_morte: se revisao-critica.js e tarefas.js nao concordarem hoje no destino research/revisoes/, ou se o texto exigir mais que a troca localizada de destino, a tarefa falha e nao propoe mudanca normativa
criado_em: 2026-08-24T19:18:40.407Z
atualizado_em: 2026-08-24T19:20:05.931Z
---

# T-102 — alinhar o destino canonico do parecer critico

## Objetivo

alinhar a instrucao do papel revisor-critico ao destino research/revisoes que a ferramenta e a porta de transicao ja usam

## Instrucoes

Origem: ordem do dono de resolver os itens mais faceis, OP-248. Produzir na outbox resultado.md e proposta-patch.md com a substituicao minima em research/governanca/papeis/revisor-critico.md: a secao de saida deve apontar o parecer para research/revisoes/, nao para outbox/. Demonstrar com rg que revisao-critica.js grava nesse destino e tarefas.js o consome. Nao editar legacy/, nao alterar semantica do parecer, nao tocar outros papeis.
