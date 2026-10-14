---
id: T-259
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-259
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: a leitura 'o theta 1,500 publicado e efeito de a_p com sinal/magnitude defeituosos, nao de soma de media zero' e abandonada se theta_psiE do original a 10^8 (1.5001 em T-248 resumo.tsv) cair dentro de [p2,5;p97,5] do nulo do original (fonte: tabelas da outbox)
criado_em: 2026-10-14T12:00:17.969Z
atualizado_em: 2026-10-14T13:06:13.733Z
---

# T-259 — nulo de theta com |a_p| do compute_ap_fast original (psiE orig) a 10^7 e 10^8

## Objetivo

medir theta_S1, theta_psiE e theta_S3 do psiE original (compute_ap_fast, sem v2) contra um nulo FIX de sinais sorteados com |a_p| do original preservado, M>=1000, e dizer se os theta publicados (1.423, 1.500, 0.918, T-248 resumo.tsv) sao compativeis com o nulo

## Instrucoes

Proposta pelo executor de T-256, confirmada por critico-T256-s1. Motivo declarado: T-256 mostra que os theta de v2 cabem num nulo de soma de media zero; falta o mesmo teste para o original, que e o numero que o documento publicou (psi_E 1.500 vs p97,5 do nulo de v2 a 10^8 [relato: tabelas/stats_t256.txt, linha FIX 10^8 theta_psiE], mas |a_p| do original e outro: nao comparavel sem medir) CRITERIO DE MORTE: a leitura 'o theta 1,500 publicado e efeito de a_p com sinal/magnitude defeituosos, nao de soma de media zero' e abandonada se theta_psiE do original a 10^8 (1.5001 em T-248 resumo.tsv) cair dentro de [p2,5;p97,5] do nulo do original (fonte: tabelas da outbox) NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
