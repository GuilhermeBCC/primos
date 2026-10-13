---
id: T-245
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-245
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: a hipotese 'o drift publicado e efeito da guarda -c[0]' e abandonada se, a 10^7 E a 10^8, mu(v2) ficar acima do percentil 95 de mu em >=20 replicas de um modelo nulo na mesma faixa (sinais de a_p sorteados com |a_p| preservado, seeds declaradas) E |theta_lin(v2) - theta_lin(original)| < 0,05; reportar <mu>+-sigma, min e max do nulo; fonte: tabelas da outbox
criado_em: 2026-10-13T15:45:59.887Z
atualizado_em: 2026-10-13T21:09:04.164Z
---

# T-245 — re-medir theta_EC e mu de m2_ec_fast e m2_ec_logdetrend com compute_ap_fast_v2 ate 10^8

## Objetivo

compilar copias de `m2_ec_fast.cpp` e de `m2_ec_logdetrend.cpp` com `compute_ap_fast` trocada por `compute_ap_fast_v2` (T-239/outbox/codigo/compute-ap-sucessor.cpp), rodar a 10^8 e medir se `mu` cai por fator maior que 10 e se `theta_lin` muda mais que o limiar 0,05 [juizo: limiar escolhido pelo executor] em relacao ao programa original rodado a 10^8 na mesma maquina

## Instrucoes

Proposta pelo executor de T-239, confirmada por critico-T239-s1. Motivo declarado: T-239 mediu `mu_orig/mu_suc = 53,2598` ate 10^6 (outbox/tabelas/medicao-ap-30000.txt, linha EFEITO), e o `mu_linear = 0.12652340` [relato: resultados_m2_ec_logdetrend_2026-05-17.md, tambem T-087/saida_m2_ec_fast.txt] publicado em `resultados_m2_ec_logdetrend_2026-05-17.md` e da mesma ordem que `mu_orig = 0.12853071`; a leitura de que o drift e artefato da guarda e HIPOTESE, nao medida a 10^8 CRITERIO DE MORTE: a hipotese 'o drift publicado e efeito da guarda -c[0]' e abandonada se, a 10^7 E a 10^8, mu(v2) ficar acima do percentil 95 de mu em >=20 replicas de um modelo nulo na mesma faixa (sinais de a_p sorteados com |a_p| preservado, seeds declaradas) E |theta_lin(v2) - theta_lin(original)| < 0,05; reportar <mu>+-sigma, min e max do nulo; fonte: tabelas da outbox NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
