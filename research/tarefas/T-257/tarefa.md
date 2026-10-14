---
id: T-257
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-257
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 1
criterio_de_morte: a tarefa falha se o sucessor errar a_p não nulo em qualquer primo p = 1 mod 3 até 4·10^5, ou se o mu a 10^8 diferir do v2 de T-245 em mais de 1e-8 (fonte: saídas da outbox)
criado_em: 2026-10-14T11:43:19.692Z
atualizado_em: 2026-10-14T11:59:25.078Z
---

# T-257 — OP-899: sucessor completo de m2_ec_fast.cpp com compute_ap_fast_v2

## Objetivo

produzir sucessor completo de m2_ec_fast.cpp (fontes-legadas não se edita) trocando compute_ap_fast por compute_ap_fast_v2 e cornacchia por cornacchia_v2 (T-239, T-235), e validá-lo: a_p contra força bruta em todos os p = 1 mod 3 até 4·10^5, e mu a 10^8 igual ao v2 de T-245 em 8 decimais

## Instrucoes

Ordem direta do dono (Guilherme): 'continue' com OP-932, OP-928, OP-899 (2026-10-14). Origem: OP-899 (ler inteira). Base: T-239 (compute-ap-sucessor.cpp), T-235 (cornacchia-sucessor.cpp), T-246 (compute-ap-v3: resolve p=13 e 181 — avalie incluir e declare), T-245, T-249, T-254. Entregar o .cpp na outbox com instrução para o integrador colocá-lo em research/evidencias/ com sidecar e .log.md. Manifesto com origem_estado de todos os .cpp antes do primeiro build (OP-921). Scratch em tmpdir; g++; sem python.
