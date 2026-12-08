---
id: OP-1076
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: em_tarefa
origem: T-324 (concluida, RC-T-324 maior nao bloqueante) e pedido do Guilherme em chat 2026-12-07 'Sim, fechar H1'
papel_alvo: agente-cientifico
criado_em: 2026-12-08
atualizado_em: 2026-12-08
---

# OP-1076 — Emendar C-114: trocar H1 (teorema de Higham nao lido) pela prova propria da rota IEEE verificada em T-324, com rascunho R3 de evidencia.md, e fechar a ponte entre o true do TSV real e choleskyOk neste ambiente (RC-T-324 achado 1)

## Oportunidade

C-114 pode trocar a condição H1 (teorema de erro retroativo da Cholesky, fonte primária não lida) pela Proposição de [[research/labs/clique-maximo-espacos/cholesky-ieee-sem-higham-2026-12-07.md]], prova própria a partir do modelo IEEE e da ECMA-262, que T-324 conferiu passo a passo e RC-T-324 não refutou; no lugar de H1 entra (E), a conformidade do Node à ECMA-262.

## Por que vale

Tira de C-114 a única condição apoiada em teorema não lido (OP-1066 fechou `sem_desfecho` porque Higham e Rump-Jeannerod seguem fechados). O teto ω(C1000.9) ≤ 114 fica condicional só a hipóteses de ambiente e de proveniência (E, H2, H3), que se conferem por reexecução, e não a leitura de literatura.

## Custo estimado

Uma tarefa de rascunho de dossiê, como T-322: reescrever H1 no `evidencia.md` a partir da nota do lab e das saídas de T-324, mais uma reexecução de `choleskyOk` sobre amostra nova de nós reais do `rodada-alvo115.tsv` (o script `experimentos/arvore-c1000-reexecutar.js` já existe; cada nó leva de segundos a minutos).

## Critério de morte

A reexecução de `choleskyOk` com o código atual, em amostra de nós `theta` reais sorteada com semente declarada antes, devolve `false` em algum nó, ou devolve `true` com folga contra B menor que 1; ou a cota B recalculada sobre o TSV real não cobre a folga em algum nível; ou o crítico refuta um passo da Proposição.

## Busca de duplicata

`git grep -l -E "C-114" -- research/oportunidades` lista OP-1065 (só no histórico; encerrada pela criação de C-114) e OP-1066 (sem_desfecho, leitura de Higham); nenhuma pede a emenda pela rota IEEE. Escopo: um grep, sem denominador de ausência.

## Decisão

**Aceita pelo planejador em 2026-12-08 por `sub-plan-t`.** Encaminhada para `T-325`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
