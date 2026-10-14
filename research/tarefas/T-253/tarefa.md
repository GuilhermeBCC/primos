---
id: T-253
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-253
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: falha se mu(v2) em alguma escala ficar acima do p95 tipo 7 de FIX com M>=1000
criado_em: 2026-10-14T02:47:22.159Z
atualizado_em: 2026-10-14T03:53:01.973Z
---

# T-253 — Reavaliar o nulo de T-245 a 10^6, 10^7 e 10^8 com sementes independentes (FIX)

## Objetivo

refazer o p95 tipo 7 e a posicao de mu(v2) em T-245 usando o replica FIX de nulo-t252.inc com >=1000 replicas por escala

## Instrucoes

Proposta pelo executor de T-252, confirmada por critico-T252-s1. Motivo declarado: T-252 mostrou que as replicas LEG de T-245/T-250 sao correlacionadas; o p95 de T-245 precisa ser recalculado sem esse defeito (a 10^7 o piloto de T-252 ja indica mu(v2) abaixo do p95 de FIX, M=400, nao e resultado de T-245) CRITERIO DE MORTE: falha se mu(v2) em alguma escala ficar acima do p95 tipo 7 de FIX com M>=1000 NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
