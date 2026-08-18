---
id: T-062
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-062
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: a tarefa falha se aparecer ao menos um par `(n,k)` em que a valoracao por divisao inteira difere da contagem de carries, e nesse caso o resultado e o menor par divergente e os dois valores, porque isso derrubaria o lado medido dos cinco vereditos de sustenta de T-060
criado_em: 2026-08-18T11:29:35.344Z
atualizado_em: 2026-08-18T15:08:53.785Z
---

# T-062 — conferir a contagem de carries dos seis scripts de Kummer contra o coeficiente binomial exato

## Objetivo

para p em {2,3,5} e n ate 200, `v_p(binom(n,k))` obtido dividindo o inteiro exato `math.comb(n,k)` por `p` repetidamente e igual a contagem de carries que `val_p` produz, em todos os pares `(n,k)`

## Instrucoes

Proposta pelo executor de T-060, confirmada por agente-2. Motivo declarado: T-060 secao 9 mediu que nenhum dos seis scripts calcula um coeficiente binomial, entao o lado chamado de forca bruta ja assume o Teorema de Kummer; o teste que distingue texto mal descrito de medicao sem lastro exige rodar, e rodar era proibido na instrucao secao 9 de T-060 CRITERIO DE MORTE: a tarefa falha se aparecer ao menos um par `(n,k)` em que a valoracao por divisao inteira difere da contagem de carries, e nesse caso o resultado e o menor par divergente e os dois valores, porque isso derrubaria o lado medido dos cinco vereditos de sustenta de T-060 NAO promover claim e nao escrever em obsidian/.
