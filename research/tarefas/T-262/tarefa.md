---
id: T-262
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-262
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: falha se, para mu_inj igual ao mu(original) de T-245, a fracao for acima de 5 por cento em alguma escala (theta discrimina a deriva) ou se, em todas as mu_inj da grade, a fracao ficar dentro de 3 pontos percentuais da fracao sem deriva (theta e cego a deriva linear por construcao; "nao discrimina" passa de ausencia de evidencia a propriedade medida).
criado_em: 2026-10-14T12:08:28.636Z
atualizado_em: 2026-10-14T17:23:57.950Z
---

# T-262 — Potencia de theta_lin com deriva injetada no nulo FIX

## Objetivo

medir, no nulo FIX de T-255 com deriva linear injetada de tamanho mu_inj (0,0005 a 0,13 por primo, grade pre-registrada incluindo o mu(original) de T-245), a distribuicao de theta_lin e a fracao de replicas em que |theta_lin(com deriva) - theta_lin(sem deriva, mesma semente)| supera o p95 de D de T-255 a 10^7 e 10^8.

## Instrucoes

Proposta pelo executor de T-255, confirmada por critico-T255-s1. Motivo declarado: T-255 mede so a dispersao de theta sob nulo e compara com um unico delta (uma realizacao de orig e v2, 4 casas); delta <= p95D e ausencia de evidencia de discriminacao, nao medida de potencia. theta_lin subtrai mu*pi, entao a deriva linear deve ser quase invisivel a ele; isto e leitura do metodo, nao medida (cf. resultado.md de T-255 secao 8). CRITERIO DE MORTE: falha se, para mu_inj igual ao mu(original) de T-245, a fracao for acima de 5 por cento em alguma escala (theta discrimina a deriva) ou se, em todas as mu_inj da grade, a fracao ficar dentro de 3 pontos percentuais da fracao sem deriva (theta e cego a deriva linear por construcao; "nao discrimina" passa de ausencia de evidencia a propriedade medida). NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
