---
id: T-225
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-225
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 1
criterio_de_morte: a tarefa falha se, lido o corpo das seis familias, nenhuma afirmacao canonica do projeto sob os objetivos 1, 5 ou 6 for classificada como superada, contradita ou perde-precedencia (fonte: tabela familia x afirmacao da outbox); falha tambem se mais de duas das seis familias ficarem sem corpo lido
criado_em: 2026-10-09T13:24:09.912Z
atualizado_em: 2026-10-09T13:50:02.658Z
---

# T-225 — Impacto do release openai/math (2026-10) sobre os objetivos 1, 5 e 6: leitura do corpo das familias 003, 007, 021, 026, 011, 012

## Objetivo

para cada uma das familias 003, 007, 021, 026, 011 e 012 do release openai/math (CONTENTS.md de 2026-10-06/07), ler o corpo do manuscrito e classificar cada afirmacao canonica do projeto (claim C-NNN, retratacao ou texto de objetivo) sob os objetivos 1, 5 e 6 que ela toca como superada | contradita | perde-precedencia | complementada | intocada, com trecho do manuscrito [LIDO - secao] e trecho do claim, numa tabela familia x afirmacao

## Instrucoes

Ordem direta do dono (Guilherme) em 2026-10-09: urgente, seguir ate a resolucao total. Origem: OP-876. Fontes externas: https://github.com/openai/math (CONTENTS.md e preprints/ das seis familias); os PDFs e o Lean das familias (lean/docs/NNN.md quando houver) sao baixados e congelados no bundle na etapa 0 - etapa 1 sem rede. Marcar profundidade de leitura por AGENTS.md 2.11; PDF nao extraivel vira vao registrado, nunca troca de corpo por resumo. Ausencia de afirmacao do projeto tocada exige controle positivo (AGENTS.md 2.10). Nao julgar se o manuscrito esta correto: registrar estado de verificacao declarado (Lean da afirmacao principal sim/nao, revisao externa sim/nao). NAO promover nem retratar claim, NAO escrever fora da outbox; o que for retratacao/rebaixamento vira proposta em outbox/propostas.md. NAO escrever em fontes-legadas/.
