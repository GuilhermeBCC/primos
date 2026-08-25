---
id: T-083
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-083
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: reler resultado.md antes de editar; se as duas ocorrencias ja disserem demonstravel, a ressalva sobre o comparador ja estiver na secao 6.1, 0,7698 substituir 0,7688 e a decomposicao dos nao-terminantes ja estiver declarada, registrar que o conserto estava aplicado e nao alterar.
criado_em: 2026-08-20T17:37:25.834Z
atualizado_em: 2026-08-25T20:31:30.022Z
---

# T-083 — corrigir as cinco edicoes formais da entrega ja medida

## Objetivo

Aplicar somente as correcoes textuais determinadas no evento 000010 e em `RC-T-083`, preservando integralmente o veredito, o piso 0,696592 e os 9.913.500 pares ja medidos.

## Instrucoes

Reescopo do diretor em 2026-08-25 depois do conserto de `OP-312`, que removeu o deadlock da retomada. Em `outbox/resultado.md`: (1) trocar por `demonstravel` as duas passagens que chamam o poder do comparador de `demonstrado`; (2) acrescentar na secao 6.1 que o comparador de `verificacao-kummer-estendida.py` nao foi executado nesta tarefa, que E10 foi medido por `outbox/enumeracao-mutantes.py`, que o demonstrado e a existencia do alvo raro e que `T-086` mede o poder; (3) trocar as duas grafias `0,7688` por `0,7698`; (4) na secao 8.2 e na linha correspondente da tabela 5.1, declarar que a taxa publicada soma resposta errada e nao-terminacao, que a coluna de estouros permite decompor e que o veredito nao muda excluindo nao-terminantes. Nenhuma medicao nova, nenhuma reexecucao e nenhum outro numero muda. Nao promover claim e nao escrever em `legacy/`.
