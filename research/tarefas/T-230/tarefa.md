---
id: T-230
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-230
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 1
criterio_de_morte: a tarefa falha se, depois da mudanca, a consulta efetiva publicada para 'sigma > 1/2' ainda descartar o comparador e a linha plantada com 'sigma = 1/2' ainda casar, ou se algum teste existente da ferramenta passar a falhar (fonte: saida do teste da outbox)
criado_em: 2026-10-09T22:49:47.259Z
atualizado_em: 2026-10-10T13:50:37.855Z
---

# T-230 — OP-880: portao-precedencia.js descarta o comparador ao normalizar 'sigma > 1/2'

## Objetivo

corrigir research/ferramentas/portao-precedencia.js para que a consulta efetiva preserve comparadores (>, <, >=, <=, =) ou recuse/avise quando os descartar, de modo que buscar 'sigma > 1/2' nao case linha que so contem 'sigma = 1/2', com teste automatizado que planta os dois casos

## Instrucoes

Ordem direta do dono (Guilherme) em 2026-10-09 ('pode seguir' sobre a lista de pendencias da T-225); urgente. Autoriza excecao a DEC-012 para esta tarefa de plataforma. Origem: OP-880 (ler inteira); vizinhas OP-804, OP-824, OP-826. Evidencia do defeito: fontes-t225/portao/t225-portao2.json. Mudanca de ferramenta passa por critico e integrador como qualquer entrega; o codigo vai na outbox (outbox/codigo/) e quem aplica e o integrador, pelo rito do papel dele. Nao quebrar consultas existentes: rodar os testes da ferramenta antes e depois.
