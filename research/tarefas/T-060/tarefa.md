---
id: T-060
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-060
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: a tarefa falha se nao conseguir abrir algum dos seis scripts (ausentes do repositorio ou fora do teto de bundle) — nesse caso o resultado e a lista do que falta, nao um veredito parcial apresentado como completo.
criado_em: 2026-08-18T01:58:30.189Z
atualizado_em: 2026-08-18T11:15:07.420Z
---

# T-060 — cruzar cada Rota 16 a 21 com o script que ela nomeia como sua validacao

## Objetivo

para cada uma das seis Rotas, declarar se o script citado implementa o modelo que o texto afirma ter validado, citando a linha do script.

## Instrucoes

Proposta pelo executor de T-054, confirmada por agente-3. Motivo declarado: `T-054` secao 5 mediu que a Rota 22 secao 4 declara validacao computacional para `1.5` citando `18_kummer_central_valuation_sum.py`, cuja linha 55 e `c1 = 2 - 2 * math.log(2)` e que nao contem modelo `1.5` nenhum (as tres ocorrencias de `1.5` sao `linewidth=1.5`). O genero de defeito — texto afirma o que o script citado contradiz — nao foi procurado nas outras seis, e `T-054` secao 12 declara isso explicitamente como nao medido. CRITERIO DE MORTE: a tarefa falha se nao conseguir abrir algum dos seis scripts (ausentes do repositorio ou fora do teto de bundle) — nesse caso o resultado e a lista do que falta, nao um veredito parcial apresentado como completo. NAO promover claim e nao escrever em obsidian/.
