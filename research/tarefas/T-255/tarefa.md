---
id: T-255
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-255
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 1
criterio_de_morte: a afirmação 'theta não discrimina' é abandonada se, a 10^7 ou a 10^8, |theta_lin(original)-theta_lin(v2)| ficar acima do p95 de |theta_lin - mediana| do nulo FIX com M>=1000 (fonte: tabelas da outbox)
criado_em: 2026-10-14T11:43:19.400Z
atualizado_em: 2026-10-14T12:06:16.163Z
---

# T-255 — OP-932: refazer o sd de theta_lin do nulo de T-245 com sementes independentes

## Objetivo

medir theta_lin por réplica no nulo FIX de sementes independentes (nulo-t252.inc estendido para devolver theta_lin) com M>=1000 a 10^7 e 10^8, e dizer se 'theta não discrimina' de T-245 se sustenta: comparar |theta_lin(original)-theta_lin(v2)| com o sd e o p95 bilateral do nulo

## Instrucoes

Ordem direta do dono (Guilherme): 'continue' com OP-932, OP-928, OP-899 (2026-10-14). Origem: OP-932. Base: T-245, T-252 (nulo FIX), T-253 (só mu), T-254. Pré-registro com sha256 antes de rodar; manifesto com origem_estado de todos os .cpp antes do primeiro build (OP-921). Scratch em tmpdir; g++; sem python.
