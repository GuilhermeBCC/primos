---
id: T-245
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-245
estado_operacional: criada
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: a tarefa falha se `|theta_lin(v2) - theta_lin(original)| < 0,01` E `mu(v2)/mu(original) > 0,5` a 10^8 (o defeito da guarda nao move o drift que os documentos chamam de secular); duas escalas (10^7 e 10^8) antes de pivotar
criado_em: 2026-10-13T15:45:59.887Z
atualizado_em: 2026-10-13T15:45:59.887Z
---

# T-245 — re-medir theta_EC e mu de m2_ec_fast e m2_ec_logdetrend com compute_ap_fast_v2 ate 10^8

## Objetivo

compilar copias de `m2_ec_fast.cpp` e de `m2_ec_logdetrend.cpp` com `compute_ap_fast` trocada por `compute_ap_fast_v2` (T-239/outbox/codigo/compute-ap-sucessor.cpp), rodar a 10^8 e medir se `mu` cai por fator maior que 10 e se `theta_lin` muda mais que o limiar 0,05 [juizo: limiar escolhido pelo executor] em relacao ao programa original rodado a 10^8 na mesma maquina

## Instrucoes

Proposta pelo executor de T-239, confirmada por critico-T239-s1. Motivo declarado: T-239 mediu `mu_orig/mu_suc = 53,2598` ate 10^6 (outbox/tabelas/medicao-ap-30000.txt, linha EFEITO), e o `mu_linear = 0.12652340` [relato: resultados_m2_ec_logdetrend_2026-05-17.md, tambem T-087/saida_m2_ec_fast.txt] publicado em `resultados_m2_ec_logdetrend_2026-05-17.md` e da mesma ordem que `mu_orig = 0.12853071`; a leitura de que o drift e artefato da guarda e HIPOTESE, nao medida a 10^8 CRITERIO DE MORTE: a tarefa falha se `|theta_lin(v2) - theta_lin(original)| < 0,01` E `mu(v2)/mu(original) > 0,5` a 10^8 (o defeito da guarda nao move o drift que os documentos chamam de secular); duas escalas (10^7 e 10^8) antes de pivotar NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
