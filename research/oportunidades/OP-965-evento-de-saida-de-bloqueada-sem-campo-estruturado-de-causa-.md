---
id: OP-965
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: RC-T-280
criado_em: 2026-10-31
atualizado_em: 2026-10-31
---

# OP-965 — Evento de saida de bloqueada sem campo estruturado de causa: classificar espera por regex sobre motivo livre (T-280)

## Oportunidade

Um campo estruturado `causa_da_espera` (ator|dono|congelamento|roteamento) no evento de saida de `bloqueada` torna a classificacao de T-280 uma leitura de campo, nao de regex sobre texto livre.

## Por que vale

Em T-280 (`classificacao_t280.tsv`) o vocabulario de A casou 40 de 40 motivos, N=0 foi automatico e 2 de 17 D citam o dono fora do papel de causa. Sem campo, toda medida de espera repete essa imprecisao (RC-T-280 achado 1).

## Custo estimado

Mudanca em `tarefas.js` (nao e desta pesquisa decidir) mais migracao nula; um ciclo.

## Critério de morte

Falha se, numa amostra de 40 saidas novas, a classificacao humana cega do `motivo` discordar do campo declarado em mais de 5.

## Busca de duplicata

Nao buscada por mim alem de OP-963/OP-964 (origens de T-280); triagem confere.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
