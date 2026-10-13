---
id: OP-912
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: T-241 (propostas.md 2; RC-T-241)
criado_em: 2026-10-12
atualizado_em: 2026-10-12
---

# OP-912 — Reexecutar orquestrador_transicao_fase e solver_bs_multi em K=255..257 de B=97 para ligar 1200 s e 4 h a uma formulacao por medida

## Oportunidade

Reexecutar os dois scripts recuperados do git em K pequenos de B=97 distingue por medida qual formulacao (orquestrador ou solver_bs_multi) corresponde aos tempos do lab, em vez de por constante de codigo.

## Por que vale

Nenhum log das corridas de K=258 existe (T-241, extrato S1; historico inteiro conferido em RC-T-241): so reexecutar liga 1200 s ou 4 h a uma formulacao por medida. Ganho: desambiguar uma legenda; pode ser recusada sem perda cientifica. Origem: propostas.md 2 de T-241.

## Custo estimado

horas de CPU em maquina compartilhada (agente-cientifico.md 5, OP-440); exige ortools.

## Critério de morte

Morre se a reexecucao dos dois modelos em K=255 (9 s no lab) e K=256 mostrar tempos de parede da mesma ordem de grandeza nos dois, de modo que o tempo nao distingue os modelos; ou se ortools nao estiver disponivel.

## Busca de duplicata

Nao feita por este ator; conferir OP-904 e OP-905 antes de triar.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
