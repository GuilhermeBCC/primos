---
id: T-247
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-247
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: a tarefa falha se ambas as funcoes acertarem 1609 de 1609 (os dois indeterminados viram nao-afetados e a proposta de nota de errata a eles cai); uma tentativa
criado_em: 2026-10-13T15:45:59.928Z
atualizado_em: 2026-10-13T20:36:58.875Z
---

# T-247 — medir a_p de m2_ec_psiE.cpp e de m2_ec_logdetrend_v2.cpp contra a forca bruta em p = 1 mod 3, 13 <= p < 30000

## Objetivo

trazer ao bundle os fontes `m2_ec_psiE.cpp` e `m2_ec_logdetrend_v2.cpp`, extrair a `compute_ap*` de cada um verbatim e contar acertos contra a contagem de pontos por forca bruta, para decidir se as linhas S1/psi_E/S3 (5,76M primos, 10^8) de `resultados_m2_ec_2026-05-16.md` e o `resultados_m2_ec_logdetrend_v2_2026-05-17.md` sao afetados

## Instrucoes

Proposta pelo executor de T-239, confirmada por critico-T239-s1. Motivo declarado: T-239 classificou `m2_ec_psiE.cpp` e `m2_ec_logdetrend_v2` como indeterminados porque os fontes nao estavam no bundle (`outbox/tabelas/classificacao-consumidores.csv`, grupos outro-programa e doc-resultado) CRITERIO DE MORTE: a tarefa falha se ambas as funcoes acertarem 1609 de 1609 (os dois indeterminados viram nao-afetados e a proposta de nota de errata a eles cai); uma tentativa NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
