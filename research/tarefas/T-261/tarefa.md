---
id: T-261
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-261
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: qualquer a_p divergente em p<=4e5 ou |mu_linear(sucessor) - mu_linear(v2 de T-245)| > 1e-8 a 1e8.
criado_em: 2026-10-14T12:01:36.787Z
atualizado_em: 2026-10-14T13:08:32.924Z
---

# T-261 — sucessor de m2_ec_logdetrend.cpp com o mesmo conserto

## Objetivo

m2_ec_logdetrend (copia recuperada por T-211, com a mesma guarda -c[0]) trocando cornacchia e compute_ap_fast pelos sucessores de T-257 reproduz a_p da forca bruta em todo p=1 mod 3, 13<=p<=4e5, e o seu mu_linear a 1e8 coincide com o do v2 de T-245 (out_logd_v2_8) a 1e-8.

## Instrucoes

Proposta pelo executor de T-257, confirmada por critico-T257-s1. Motivo declarado: T-239 §6 classificou m2_ec_logdetrend.cpp como produtor afetado pela mesma guarda; T-257 resolveu so m2_ec_fast.cpp (OP-899), e o resultado de logdetrend publicado (mu_linear=0.12652340) segue sem sucessor. CRITERIO DE MORTE: qualquer a_p divergente em p<=4e5 ou |mu_linear(sucessor) - mu_linear(v2 de T-245)| > 1e-8 a 1e8. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
