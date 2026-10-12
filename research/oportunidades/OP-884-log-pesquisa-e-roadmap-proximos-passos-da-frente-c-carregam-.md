---
id: OP-884
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: T-227
criado_em: 2026-10-09
atualizado_em: 2026-10-12
---

# OP-884 — LOG_PESQUISA e ROADMAP_PROXIMOS_PASSOS da Frente C carregam validado analiticamente e nao tem superficie para nota

## Oportunidade

Decidir se a remissão das notas de T-227 nos dois RESUMO basta para quem ler
`complexidade_np_bacias_crt/LOG_PESQUISA.md` (l.6) e `ROADMAP_PROXIMOS_PASSOS.md` (l.24) pelo git, ou
se o manifesto de propriedade deve declará-los como origem para receberem a mesma nota.

## Por que vale

Proposta 2 de `T-227`, aceita por `critico-T227-s1` em `RC-T-227`. As duas fontes são as que
originam o 0,43 ("validando os limites teóricos de Iwaniec"; "validado analiticamente em alinhamento
com a cota ... por Iwaniec (1978)") e só existem no histórico git (`329f324e^`, transcritas em
`research/tarefas/T-227/bundle/instrucoes.md` §4, l.84-96, conferido por `grep -n` do crítico). Quem
as ler pelo git não verá o rebaixamento.

## Custo estimado

Uma decisão de propriedade; se declarar, uma migração de duas origens.

## Critério de morte

Morre se `fontes-legadas/` ou `research/migracao/propriedade.md` já declarar uma das duas como origem
(então a superfície existe e basta aplicar a nota).

## Busca de duplicata

`grep -l -E "LOG_PESQUISA" research/oportunidades/OP-*.md` (GNU grep 3.0): OP-298, OP-310, OP-318,
OP-841 (linha M2-EC, outra frente) e esta. Nenhuma trata da Frente C.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
