---
id: T-089
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-089
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: morre se os dois programas, com a grade alargada, devolverem `theta` RAW igual aos valores historicos (`1.100` e `1.200`) ate a terceira casa — porque entao os minimos ja eram interiores, a coincidencia com o teto da grade e casual, e nao ha artefato a corrigir
criado_em: 2026-08-21T03:11:30.826Z
atualizado_em: 2026-10-05T20:44:05.795Z
---

# T-089 — medir se theta_EC RAW tem minimo interior quando a grade de busca em alpha e alargada

## Objetivo

rodar `m2_ec_fast.cpp` e `m2_ec_logdetrend.cpp` a 10⁹ com a busca em alpha alargada para `[-0.3, +1.5]` (unica alteracao, alem de `MAX_P` se houver ground truth) e medir se o `theta` RAW para num minimo interior ou continua colando na borda

## Instrucoes

Proposta pelo executor de T-087, confirmada por agente-1. Motivo declarado: `T-087` mediu que os dois valores RAW caem exatamente no ultimo ponto da grade de CRITERIO DE MORTE: morre se os dois programas, com a grade alargada, devolverem `theta` RAW igual aos NAO promover claim e nao escrever em obsidian/.
