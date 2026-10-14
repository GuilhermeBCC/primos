---
id: T-249
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-249
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 1
criterio_de_morte: a hipotese 'a guarda -c[0] sozinha explica o mu publicado' e abandonada se, a 10^7 OU a 10^8, mu(so guarda corrigida) ficar acima do percentil 95 do nulo, ou se mu(so cornacchia_v2) ficar dentro do nulo (fonte: tabelas da outbox)
criado_em: 2026-10-13T21:43:54.194Z
atualizado_em: 2026-10-14T01:59:28.068Z
---

# T-249 — OP-925: ablação formal da guarda -c[0] isolada de cornacchia_v2 e da desambiguação, a 10^7 e 10^8

## Objetivo

medir mu (S2/pi) de m2_ec_fast com quatro variantes de compute_ap — original; só guarda corrigida; só cornacchia_v2; v2 completo — a 10^7 e 10^8, contra o modelo nulo de >=20 réplicas de T-245, e atribuir a diferença original-v2 a cada componente

## Instrucoes

Ordem direta do dono (Guilherme): 'continue' com as OPs de pesquisa 925, 926, 927 (2026-10-13). Origem: OP-925 (ler inteira). Base: T-245 (concluida; resultado.md, preregistro, codigo/), RC-T-245 (o crítico fez ablação exploratória a 10^7: só guarda mu -0,00072766; só cornacchia_v2 0,11572808 — não promovida), T-239 (compute-ap-sucessor.cpp), T-235 (cornacchia-sucessor.cpp). Pré-registrar antes de rodar; declarar no manifesto de montagem todos os .cpp com origem_estado antes do primeiro build (OP-921). g++; sem python; scratch em tmpdir.
