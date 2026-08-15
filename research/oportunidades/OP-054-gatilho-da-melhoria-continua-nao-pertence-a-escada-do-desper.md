---
id: OP-054
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: revisao do sistema de papeis, 2026-08-14
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# OP-054 — gatilho da melhoria continua nao pertence a escada do despertar: ninguem dispara a retrospectiva

## Oportunidade

`melhoria-continua.md` §1 define gatilho por acúmulo (10 tarefas terminais, 3 devoluções,
1 bloqueante reincidente, 1 trava de norma/ferramenta) e nenhum ponto do sistema o
verifica: a escada do `despertar.js` (`FLUXO.md`) não tem condição para retrospectiva, e a
tabela de comandos de `AGENTS.md` §3 não lista o comando — norma exige um ato periódico e
nada o dispara.

## Por que vale

A retrospectiva e o pulso da pesquisa são o único laço de melhoria e a única medição de
progresso científico do sistema, e hoje dependem de alguém lembrar — regra que depende de
lembrar depende de sorte (`melhoria-continua.md` §5). As três retrospectivas existentes
(2026-08-12/13/14) foram disparadas à mão. Sem gatilho na escada, a regra do vazio
(`pulso-da-pesquisa.md` §3) pode passar sem nunca ser avaliada.

## Custo estimado

Pequeno: uma condição na escada do `despertar.js` — contar tarefas terminais desde o
último `avaliacao.retrospectiva` e despachar o `revisor-critico` quando qualquer item do
gatilho de `melhoria-continua.md` §1 cruzar — mais uma linha na tabela de comandos de
`AGENTS.md`. O que encarece: decidir a posição na escada (antes ou depois das condições de
tarefa).

## Critério de morte

Com 10+ tarefas terminais acumuladas desde a última retrospectiva, rodar o `despertar.js`:
se ele não despachar o papel que executa a retrospectiva, a tarefa derivada falhou.

## Busca de duplicata

Buscado "retrospectiva", "gatilho", "despertar" em `research/oportunidades/`: OP-052
(encerrada) instrumentou a **emissão** do pulso, não o gatilho; OP-028 trata de despertar ×
oportunidades abertas para o montador; OP-030/OP-037 tratam de `reservar`. Nenhuma OP viva
sobre quem dispara a retrospectiva.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
