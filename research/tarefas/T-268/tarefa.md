---
id: T-268
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-268
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 5
criterio_de_morte: morre se f+ do original em x>=1/2 cair fora de [0,66;0,68], ou f+ de v2 em x>=1/2 cair fora de [p2,5;p97,5] da Binomial(n,1/2), ou v2 apresentar zeros com p=1 mod 3 acima de 1e3
criado_em: 2026-10-14T22:28:43.514Z
atualizado_em: 2026-10-26T15:20:33.750Z
---

# T-268 — Comparar f+(x) do psiE original com v2: o vies de sinal em x>=1/2 vem do guarda que nunca testa -c[0]? (OP-941)

## Objetivo

medir, a 10^8 e em faixas de x=|a_p|/(2 sqrt p) com resolucao declarada antes de rodar, a fracao f+(x) de a_p>0 no psiE original (compute_ap_fast com defeito) e em v2 (research/evidencias/m2_ec_fast_v2.cpp), e dizer se a previsao algebrica de RC-T-266 (original: 1/2 em x<1/2 e 2/3 em x>=1/2; v2: 1/2 em toda faixa, sem zeros extras com p=1 mod 3) se sustenta

## Instrucoes

Origem: OP-941 (corpo, criterio de morte e busca de duplicata la). Fontes: T-266/outbox (perm-t266.cpp, out_perm.txt linha DESC), RC-T-266 (juizo algebrico: s,t>=0, (2s+t)^2>=p, (s+2t)^2>=p, (t-s)^2<p), T-249, T-257, research/evidencias/m2_ec_fast_v2.cpp. Pre-registrar previsao e faixas ANTES de rodar. Medir tambem, primo a primo, se o a_p do original difere do de v2 so por sinal em x>=1/2 (contagem de discordancias por tipo: sinal trocado, zero no lugar de valor, valor diferente). Atribuicao causal so se a contagem primo a primo a sustentar; caso contrario, escrever como compatibilidade.
