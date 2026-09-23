---
id: OP-748
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: recusada
origem: T-168
criado_em: 2026-09-16
atualizado_em: 2026-09-23
---

# OP-748 — regressaoLinear coage null para 0 quando ajusta serie com posicoes nulas, produzindo inclinacao espuria em vez de null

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

**Motivo: perguntas 2 e 5 negativas.** As seções `Oportunidade` e `Critério de morte` estão vazias, e `planejar.js` recusa pelos mesmos dois motivos (`node research/ferramentas/planejar.js --ator planejador-g1`, lista `recusadas`). O título nomeia um defeito plausível (`regressaoLinear` troca `null` por 0), sem arquivo, sem linha e sem medição. Pode voltar preenchida.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
