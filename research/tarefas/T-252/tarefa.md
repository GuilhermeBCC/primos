---
id: T-252
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-252
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 2
criterio_de_morte: a hipotese e abandonada se mu(v2)=0,00013099 ficar acima do p95 (tipo 7) de >=400 replicas do nulo a 10^9, ou se o controle positivo (seed 0 = mu de logd_v2 de T-250) nao reproduzir
criado_em: 2026-10-14T01:35:46.133Z
atualizado_em: 2026-10-14T02:45:44.556Z
---

# T-252 — T-250 seguimento: 400 replicas do nulo de mu a 10^9 para fixar o p95

## Objetivo

Origem OP-927/RC-T-250. Rodar o nulo de sinais aleatorios (driver nulo-main.inc de T-250, a_p de v2 calculado uma vez, ~3250 s) com >=400 seeds a 10^9 e reportar p95 tipo 7 de mu com intervalo (bootstrap), media e sd contra sigma_previsto, e a posicao de mu(v2)=0,00013099. Declarar a media negativa (-3,9 EP) e sd 0,77 de sigma_previsto do nulo de 40 replicas como objeto a explicar.

## Instrucoes

Ler RC-T-250 e T-250/outbox/resultado.md. Pre-registrar o criterio e o intervalo do p95 antes da corrida. Medir carga (OP-440). Scratch em tmpdir. Nao reescrever o criterio de T-250: a falha dele permanece.
