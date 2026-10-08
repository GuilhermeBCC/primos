---
id: OP-872
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
origem: piloto DEC-008, 2026-10-08: research/tarefas/T-223/piloto.jsonl linha 4 e relatos de agente-6 e agente-5 depois de T-223 e T-224
papel_alvo: planejador
criado_em: 2026-10-08
atualizado_em: 2026-10-08
---

# OP-872 — com a tarefa da frente terminal e a decisao de continuidade ja registrada, despertar continua servindo a mesma ordem de diretor a todo ator ate o arquivo da frente ser trocado a mao

## Oportunidade

Com `tarefa:` do arquivo da frente apontando para tarefa terminal, `despertar --reservar` serve a decisão de continuidade do diretor a todo ator, mesmo depois de ela estar registrada. Medido duas vezes em 2026-10-08: depois de `T-223`, `agente-5` decidiu (commit `9a6da4ea`) e `agente-6` recebeu a mesma ordem 68 s depois (`research/tarefas/T-223/piloto.jsonl`, linha 4); depois de `T-224`, o diretor avisou o mesmo. Nos dois casos o laço só parou quando o `arquiteto` trocou o arquivo à mão para `tarefa: nenhuma`.

## Por que vale

Cada volta do laço gasta uma rodada inteira de um ator e conta como ronda servida na cota do piloto. E a confirmação das propostas do diretor, que faria nascer a tarefa seguinte, nunca é servida enquanto o laço dura.

## Custo estimado

Pequeno [juízo]: o seletor da frente pode deixar de servir o diretor quando o lab da frente já tem decisão de continuidade registrada depois do fim da tarefa. `DEC-012` permite, porque destrava a pesquisa da frente.

## Critério de morte

A tarefa derivada falha se, com a frente apontando para tarefa terminal e uma decisão de continuidade já registrada no `propostas.md` do lab, dois `despertar` seguidos de atores distintos ainda receberem a mesma ordem de diretor.

## Busca de duplicata

`OP-866` é vizinha, mas trata a corrida de montagem de tarefa nova, não este laço. A proposta 1 do diretor no `propostas.md` do lab descrevia este mesmo defeito e foi aceita por `agente-6` sem virar OP; esta OP é esse registro.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
