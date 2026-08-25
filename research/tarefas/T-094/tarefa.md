---
id: T-094
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-094
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: reler resultado.md antes de editar; se a tabela por modo ja estiver na secao 12, a conclusao de escopo estiver restrita a LINEAR, a limitacao de reamostragem estiver na secao 14 e a razao 4.6x/6.1x estiver correta, registrar que o conserto estava aplicado e nao alterar.
criado_em: 2026-08-21T16:35:33.790Z
atualizado_em: 2026-08-25T21:32:30.007Z
---

# T-094 — corrigir o escopo da entrega diante da inversao por detrending

## Objetivo

Aplicar somente as correcoes textuais de `RC-T-094`, usando as saidas ja anexadas e sem corrida nova.

## Instrucoes

Reescopo do diretor em 2026-08-25 sobre o parecer bloqueante. Em `outbox/resultado.md`: (1) acrescentar a secao 12 a tabela `ambas - baseline` por modo, com 10^7 = `-3.050803e-3`, `+4.659000e-4`, `+3.173213e-3` e 10^8 = `+1.833662e-3`, `-5.635755e-4`, `+1.644192e-3` para `LINEAR`, `LOG`, `LOGFIT`; (2) reconhecer que o modo inverte o sinal e que separar modo x escala nao e desta tarefa; (3) restringir a segunda frase da secao 0 ao objetivo `LINEAR`, dizendo que os quatro valores, um por `vv=4,5,6,7`, nao formam sequencia monotona sob LINEAR e que a razao 1.330 de OP-332 nao os descreve; (4) acrescentar a secao 14 que nao ha estimativa de deslocamento tipico sob reamostragem arbitraria; (5) corrigir a frase para `4.6x o de 10^6 e 6.1x o de 10^9`. Nao rodar nada, nao alterar valores anexados, nao promover claim e nao escrever em `legacy/`.
