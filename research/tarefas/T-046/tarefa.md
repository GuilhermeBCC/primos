---
id: T-046
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-046
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 1
criterio_de_morte: Com 10+ tarefas terminais acumuladas desde a última retrospectiva, rodar o `despertar.js`: se ele não despachar o papel que executa a retrospectiva, a tarefa derivada falhou.
criado_em: 2026-08-15T16:38:07.613Z
atualizado_em: 2026-08-19T01:56:09.621Z
---

# T-046 — gatilho da melhoria continua nao pertence a escada do despertar: ninguem dispara a retrospectiva

## Objetivo

`melhoria-continua.md` §1 define gatilho por acúmulo (10 tarefas terminais, 3 devoluções, 1 bloqueante reincidente, 1 trava de norma/ferramenta) e nenhum ponto do sistema o verifica: a escada do `despertar.js` (`FLUXO.md`) não tem condição para retrospectiva, e a tabela de comandos de `AGENTS.md` §3 não lista o comando — norma exige um ato periódico e nada o dispara.

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-054-gatilho-da-melhoria-continua-nao-pertence-a-escada-do-desper.md (OP-054). Por que vale: A retrospectiva e o pulso da pesquisa são o único laço de melhoria e a única medição de Custo estimado pela oportunidade: Pequeno: uma condição na escada do `despertar.js` — contar tarefas terminais desde o NAO promover claim, nao classificar e nao escrever em obsidian/: a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: Com 10+ tarefas terminais acumuladas desde a última retrospectiva, rodar o `despertar.js`: se ele não despachar o papel que executa a retrospectiva, a tarefa derivada falhou. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.
