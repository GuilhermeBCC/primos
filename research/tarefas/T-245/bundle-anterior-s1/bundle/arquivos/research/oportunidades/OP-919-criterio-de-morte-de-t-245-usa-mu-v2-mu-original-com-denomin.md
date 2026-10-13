---
id: OP-919
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: RC-T-239 achado A4
papel_alvo: diretor
criado_em: 2026-10-13
atualizado_em: 2026-10-13
---

# OP-919 — Criterio de morte de T-245 usa mu(v2)/mu(original) com denominador no ruido e limiar de theta divergente do objetivo (0,01 vs 0,05); trocar por comparacao com modelo nulo de >=20 replicas (RC-T-239 A4)

## Oportunidade

O critério de morte de T-245 compara mu(v2)/mu(original) > 0,5 e |Δtheta_lin| < 0,01, mas o objetivo da mesma tarefa usa limiar 0,05 para theta, e RC-T-239 A4 mostrou que mu(v2) está no nível do ruído (S2_suc ≈ 189 contra sqrt(pi) ≈ 280 a 10^6), o que torna o quociente mal condicionado.

## Por que vale

Sem trocar, T-245 pode "passar" ou "falhar" por ruído do denominador, e a pergunta central (o drift publicado é efeito da guarda?) fica sem resposta legível.

## Custo estimado

Um reescopo de T-245 antes da montagem.

## Critério de morte

Morre se o critério de T-245 já comparar mu(v2) com um modelo nulo de >=20 réplicas (conferir com grep '^criterio_de_morte:' research/tarefas/T-245/tarefa.md).

## Busca de duplicata

Achado A4 de RC-T-239 (research/revisoes/RC-T-239-*.md), que registrou a ressalva sem reescrever a proposta. Nenhuma OP anterior sobre o critério de T-245, que nasceu nesta mesma revisão.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
