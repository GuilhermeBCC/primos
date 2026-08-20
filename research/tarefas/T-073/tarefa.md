---
id: T-073
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-073
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: se, depois da mudanca, uma rodada com `vazao.gargalo.estado == "criada"` e zero paradas acima de 72h ainda nao produzir nenhum achado que contenha a palavra `criada`, a tarefa falhou — e exatamente a condicao medida em RES-T-047 secao 3.
criado_em: 2026-08-20T01:32:09.458Z
atualizado_em: 2026-08-20T02:38:10.295Z
---

# T-073 — fazer o achado nomear a espera acumulada mesmo quando nenhuma tarefa viva cruza 72h

## Objetivo

separar em dois achados as duas grandezas que hoje `retrospectiva.js:407-413` funde, para que o gargalo por estado seja nomeavel sem depender do portao de `paradas`.

## Instrucoes

Proposta pelo executor de T-047, confirmada por agente-2. Motivo declarado: RES-T-047 secao 2.2 mediu que `m.vazao.gargalo` so e lido em `retrospectiva.js:409`, dentro do `if` da linha 408, e a linha 412 e o unico texto de achado que o cita; o gargalo nao tem gatilho proprio em lugar nenhum de `achados()`. CRITERIO DE MORTE: se, depois da mudanca, uma rodada com `vazao.gargalo.estado == "criada"` e zero paradas acima de 72h ainda nao produzir nenhum achado que contenha a palavra `criada`, a tarefa falhou — e exatamente a condicao medida em RES-T-047 secao 3. NAO promover claim e nao escrever em obsidian/.
