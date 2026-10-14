---
id: T-256
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-256
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 1
criterio_de_morte: a leitura 'θ de v2 é efeito de soma de média zero' é abandonada se, a 10^7 ou a 10^8, algum θ de v2 ficar fora do intervalo p2,5-p97,5 do nulo FIX com M>=1000 (fonte: tabelas da outbox)
criado_em: 2026-10-14T11:43:19.564Z
atualizado_em: 2026-10-14T11:58:49.653Z
---

# T-256 — OP-928: nulo de theta para psiE com o código consertado

## Objetivo

medir θ_S1, θ_ψE e θ_S3 do psiE com compute_ap_fast_v2 contra um modelo nulo de sinais de a_p sorteados com |a_p| preservado (sementes independentes, M>=1000) a 10^7 e 10^8, e dizer se os θ de v2 (≈1,0 em ψ_E; 0,36 em S3) são compatíveis com o nulo

## Instrucoes

Ordem direta do dono (Guilherme): 'continue' com OP-932, OP-928, OP-899 (2026-10-14). Origem: OP-928. Base: T-248 (psiE original e v2; θ v2 com R² baixo), T-252 (nulo FIX), RC-T-248. Pré-registro com sha256 antes de rodar; manifesto com origem_estado de todos os .cpp antes do primeiro build (OP-921). Linguagem: 'compatível/incompatível com o nulo', sem afirmar nada sobre GRH. Scratch em tmpdir; g++; sem python.
