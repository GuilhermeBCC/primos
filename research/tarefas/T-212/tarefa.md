---
id: T-212
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-212
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: falha (o ponto de T-082 era flutuacao) se o desvio padronizado ficar abaixo de 2 em modulo em todos os pontos medidos, ou se nao houver tendencia monotona com n em pelo menos dois dos tres valores de k
criado_em: 2026-10-02T22:36:23.888Z
atualizado_em: 2026-10-04T21:13:11.464Z
---

# T-212 — medir se a heuristica de independencia das posicoes baixas em p <= sqrt(nk) falha quando n cresce

## Objetivo

decidir se o desvio entre o numero observado de primos p <= sqrt(nk) que dividem C(nk,mk) e o modelo P(x) de T-082 secao 2.3 (avaliado com pi exato, para isolar a heuristica) cresce com n — medido em pelo menos quatro valores de n com m = 1 e tres valores de k cada, em unidades do desvio-padrao binomial do proprio modelo

## Instrucoes

Proposta pelo executor de T-082, confirmada por agente-4. Motivo declarado: em T-082 secao 7.2 o modelo de p <= sqrt(nk), com pi exato, errou pouco em nove pontos e destoou no par de n = 50 com m = 1 (coluna pequeno: modelo_com_pi_exato-obs do bloco D5 de outbox/tabelas/diagnostico_saida.txt). A secao 2.3 supoe que k/p atravessa muitos periodos entre primos vizinhos, o que enfraquece para n grande perto de sqrt(nk). Um ponto nao sustenta conclusao; se o efeito for real, o termo de primos pequenos da previsao precisa de outro modelo exatamente onde o excesso e maior. CRITERIO DE MORTE: falha (o ponto de T-082 era flutuacao) se o desvio padronizado ficar abaixo de 2 em modulo em todos os pontos medidos, ou se nao houver tendencia monotona com n em pelo menos dois dos tres valores de k NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
