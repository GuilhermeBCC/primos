---
id: OP-642
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
classe_defeito: nao-classificada
estado: recusada
origem: T-105
papel_alvo: planejador
criado_em: 2026-09-06
atualizado_em: 2026-09-23
---

# OP-642 — fila-parada tambem reporta so o topo de um ranking (ordena paradas por horas abertas e nomeia as 6 primeiras) e ninguem mediu o que fica de fora; RISCO DE FALSA ANALOGIA ALTO, declarado: paradas e espera_por_estado correm sobre populacoes disjuntas (OP-223) e fila-parada nao usa argmax

## Oportunidade

<!-- uma frase falseável -->

## Por que vale

<!-- ganho concreto, e o que se perde ao não fazer -->

## Custo estimado

<!-- ordem de grandeza, e o que a torna cara -->

## Critério de morte

<!-- obrigatório: a medição que faria a tarefa derivada falhar -->

## Busca de duplicata

<!-- o que foi buscado, e o que foi encontrado -->

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: perguntas 2 e 5 negativas.** As seções `Oportunidade` e `Critério de morte` estão vazias (só o comentário do template), e `planejar.js` recusa pelos mesmos dois motivos na triagem de máquina (`node research/ferramentas/planejar.js --ator planejador-g1`, lista `recusadas`). Sem enunciado e sem morte não há o que julgar. O título sozinho não é contrato. Pode voltar como `aberta` preenchida.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
