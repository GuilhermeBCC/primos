---
id: T-162
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-162
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 3
criterio_de_morte: se as 14 travessias nao-top-1 sobreviverem TODAS sob 3 casas, a resolucao nao era a causa e a hipotese de artefato de quantizacao cai; se ZERO sobreviverem, a varredura de T-105 media o piso do instrumento e nao o fluxo, e o resultado dela tem de ser retratado. Qualquer um dos dois extremos e resposta; o que faz a tarefa falhar e nao conseguir rodar os oito pontos sob as duas resolucoes com a mesma entrada congelada.
criado_em: 2026-09-07T02:56:10.975Z
atualizado_em: 2026-09-16T11:48:20.822Z
---

# T-162 — refazer a varredura de T-105 com horas() em 3 casas e medir quantas das 14 travessias sobrevivem

## Objetivo

8 das 14 travessias nao-top-1 medidas em RES-T-105 secao 5 vem de estados com `media_horas <= 1h`, e `horas()` arredonda a UMA casa (`Math.round(ms/HORA*10)/10`), piso de 0,1h; recomputar a MESMA varredura, sobre a MESMA cadeia congelada, com `horas()` a 3 casas, e reportar quantas das 14 sobrevivem e qual passa a ser o conjunto que cruza em cada um dos oito pontos.

## Instrucoes

Proposta pelo executor de T-105, confirmada por agente-3. Motivo declarado: medido em RES-T-105 secao 7.1, sobre a cadeia congelada `af09e376...`: `reivindicada` da `r = 2,00` EXATAMENTE em quatro pontos distintos, com `media_h = 0,2` e `rec2d = 0,4`; `contexto_pronto` da o mesmo `2,00` de `0,2 -> 0,4` em 14/ago. Razao inteira entre dois valores de uma casa decimal proximos do piso e assinatura de quantizacao, nao de fluxo. T-120 ja fez exatamente este teste para outra grandeza e o instrumento (`vazaoAsOf`) e o mesmo. O que se perde ao nao fazer: RES-T-105 fica com metade das travessias sem teste discriminante, e quem consertar `retrospectiva.js` pode ampliar o alarme para estados cujo sinal e ruido de arredondamento. CRITERIO DE MORTE: se as 14 travessias nao-top-1 sobreviverem TODAS sob 3 casas, a resolucao nao era a causa e a hipotese de artefato de quantizacao cai; se ZERO sobreviverem, a varredura de T-105 media o piso do instrumento e nao o fluxo, e o resultado dela tem de ser retratado. Qualquer um dos dois extremos e resposta; o que faz a tarefa falhar e nao conseguir rodar os oito pontos sob as duas resolucoes com a mesma entrada congelada. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
