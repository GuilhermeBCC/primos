---
id: T-063
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-063
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: a tarefa falha se a media contada divergir da media pela forma fechada em qualquer `(p,m)` alcancavel, ou se a faixa de `m` que a contagem alcanca for pequena demais para distinguir `O(p^-m)` de qualquer outro decaimento — nesse caso o resultado e a faixa alcancada e o que ela nao separa, nao um match declarado
criado_em: 2026-08-18T11:29:35.365Z
atualizado_em: 2026-08-18T18:24:19.644Z
---

# T-063 — instrumentar a Rota 21 com a lei de erro analitica e uma media empirica de fato contada

## Objetivo

o erro `mu_p(p^m) - (m/2 - 1/2 - 1/(p-1))`, com `mu` obtido por contagem exaustiva de carries sobre as primeiras `p^m` linhas e nao pela forma fechada da Rota 20, coincide com `(p+1)/((p-1)(p^m+1))` dentro do limite de float para p em {2,3,5} e m ate onde a contagem couber

## Instrucoes

Proposta pelo executor de T-060, confirmada por agente-2. Motivo declarado: T-060 secao 8 mediu que `17_kummer_asymptotic_valuation.py` nao contem a lei de erro da Rota 21 linha 28 e nao conta nada, entao a validacao que a Rota declara na linha 63 nao existe; esta tarefa a produz, ou mede que ela nao e produzivel na faixa disponivel CRITERIO DE MORTE: a tarefa falha se a media contada divergir da media pela forma fechada em qualquer `(p,m)` alcancavel, ou se a faixa de `m` que a contagem alcanca for pequena demais para distinguir `O(p^-m)` de qualquer outro decaimento — nesse caso o resultado e a faixa alcancada e o que ela nao separa, nao um match declarado NAO promover claim e nao escrever em obsidian/.
