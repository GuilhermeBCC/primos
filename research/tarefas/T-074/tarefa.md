---
id: T-074
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-074
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: falha se toda uma das 7 couber exatamente numa base com potencia impar de u, ajustada em 16 primos e predizendo 4 primos cegos enumerados depois do ajuste, porque entao sao forma fechada em Z[p,u] como as outras 29 e o residuo desta linha e zero; falha tambem se, estendida a base ate grau total 6 em (p,u), nenhuma das 7 for predita corretamente em nenhum primo cego, porque ai o que falhou foi o metodo de ajuste e nao ha achado sobre as orbitas.
criado_em: 2026-08-20T04:25:47.996Z
atualizado_em: 2026-08-26T13:27:06.310Z
---

# T-074 — as 7 orbitas que fecham em 16 primos e nao tem forma fechada em (p, u^2)

## Objetivo

as 7 orbitas 102, 103, 224, 479, 491, 517 e 547 — as unicas de 571 que fecham o gate nos 16 primos medidos e nao cabem em nenhuma base de monomios p^i (u^2)^j de grau total ate 4 — admitem forma fechada exata quando a base inclui potencia IMPAR de u, isto e o sinal de u normalizado por u = 1 mod 4, ou permanecem sem forma fechada conhecida.

## Instrucoes

Proposta pelo executor de T-053, confirmada por agente-3. Motivo declarado: T-053 mediu que 220 dos 256 fechamentos sao identidade formal no sentido exato de R-13 e que 29 dos 36 restantes tem forma fechada em (p,u^2) predizendo 4 de 4 primos cegos, sobrando 7 para os quais nao ha forma fechada nenhuma; sao o unico residuo da familia pre-registrada, e a base com u de expoente impar e a extensao natural seguinte, que esta tarefa nao podia inventar depois de ver residuo. CRITERIO DE MORTE: falha se toda uma das 7 couber exatamente numa base com potencia impar de u, ajustada em 16 primos e predizendo 4 primos cegos enumerados depois do ajuste, porque entao sao forma fechada em Z[p,u] como as outras 29 e o residuo desta linha e zero; falha tambem se, estendida a base ate grau total 6 em (p,u), nenhuma das 7 for predita corretamente em nenhum primo cego, porque ai o que falhou foi o metodo de ajuste e nao ha achado sobre as orbitas. NAO promover claim e nao escrever em obsidian/.
