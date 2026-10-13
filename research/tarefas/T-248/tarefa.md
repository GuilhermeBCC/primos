---
id: T-248
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-248
estado_operacional: criada
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: a tarefa falha se a re-execucao de psiE a 10^8 com a_p corrigido (compute_ap_fast_v2 de T-239) mantiver S1, psi_E e S3 dentro de 1% dos publicados (o defeito nao move os numeros dos documentos); duas escalas (10^6 e 10^7) antes de pivotar
criado_em: 2026-10-13T20:44:11.544Z
atualizado_em: 2026-10-13T20:44:11.544Z
---

# T-248 — nota de errata nos dois documentos afetados por a_p defeituoso (psiE e logdetrend_v2)

## Objetivo

propor a quem decide, sem retratar claim, uma nota datada em resultados_m2_ec_2026-05-16.md (linhas S1/psi_E/S3) e em resultados_m2_ec_logdetrend_v2_2026-05-17.md dizendo que o produtor tem compute_ap com 290 erros em 1609 primos p=1 mod 3, 13<=p<30000 (T-247/outbox/tabelas/saida-medicao-psiE.txt e saida-medicao-ldv2.txt)

## Instrucoes

Proposta pelo executor de T-247, confirmada por critico-T247-s1. Motivo declarado: T-247 mediu 1319 de 1609 em psiE e em logdetrend_v2 (identicos primo a primo ao m2_ec_fast.cpp); o efeito nos numeros publicados a 10^8 e 10^9 nao foi medido CRITERIO DE MORTE: a tarefa falha se a re-execucao de psiE a 10^8 com a_p corrigido (compute_ap_fast_v2 de T-239) mantiver S1, psi_E e S3 dentro de 1% dos publicados (o defeito nao move os numeros dos documentos); duas escalas (10^6 e 10^7) antes de pivotar NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
