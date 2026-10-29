---
id: OP-963
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: T-279 outbox/propostas.md #1, confirmada por critico-T279-s1
criado_em: 2026-10-29
atualizado_em: 2026-10-29
---

# OP-963 — Horas em bloqueada das R05 de T-278 mostram distribuicao assimetrica: separar espera por ator de espera por decisao do dono (T-279)

## Oportunidade

Separando as 40 saidas de R05 por quem a espera aguarda (ator disponivel x decisao do dono x congelamento), a mediana de 114,6 h se decompoe em parte evitavel e parte inevitavel.

## Por que vale

T-279 (`research/tarefas/T-279/outbox/tabelas/horas_r05.tsv`, gerado por `medir_t279.js`): das 40 R05 com saida, mediana 114,646 h, Q1 9,504 h, Q3 490,845 h; 9 de 40 saem em <= 4 h e 17 em >= 168 h (`awk` sobre a coluna 9). A mediana mistura espera que uma aresta lateral atacaria com espera inevitavel; sem separar, ela nao e custo evitavel (RES-T-279 §7). Ao nao fazer, fica sem resposta se R05 e custo real.

## Custo estimado

Um script de leitura sobre os mesmos eventos e `horas_r05.tsv`, mais classificacao do motivo de cada saida; um ciclo. Nao mede conserto.

## Critério de morte

Falha se menos de 20 das 40 saidas puderem ser classificadas sem ambiguidade entre espera por ator e espera por decisao; limiar proposto, o planejador pode ajustar.

## Busca de duplicata

Origem: propostas.md #1 de T-279. Busca de duplicata nao feita pelo integrador alem de listar a fila na criacao; fica para a triagem.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
