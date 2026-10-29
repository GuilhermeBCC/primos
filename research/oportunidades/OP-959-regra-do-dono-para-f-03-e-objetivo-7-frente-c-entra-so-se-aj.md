---
id: OP-959
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aberta
origem: dono (chat 2026-10-28) + T-275 resultado.md l.69
papel_alvo: planejador
criado_em: 2026-10-28
atualizado_em: 2026-10-28
---

# OP-959 — Regra do dono para F-03 e Objetivo 7: Frente C entra so se ajudar a resolver o O7; leitura do arquiteto: nao ajuda (mede dureza de SAT de Jacobsthal, nao da algoritmo de clique); C-021 e a peca ligada a clique

## Oportunidade

Uma tarefa julga se a Frente C (C-020, `draft_artigo_fase1.tex`) ajuda a resolver o Objetivo 7; pela regra do dono no chat de 2026-10-28 (*"a Frente C ajuda a resolver o obj 7, se sim ela faz parte"*), so entra no O7 se ajudar. Leitura do arquiteto, por leitura e nao por comando: `fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md` descreve a Frente C como medicao de onde uma familia de SAT de cobertura CRT/Jacobsthal passa de SAT a UNSAT (K_crit), com annealing e CP-SAT; nao propoe algoritmo para clique. Medir dureza aponta para o lado oposto de um algoritmo polinomial. Logo, pela leitura, nao ajuda e fica fora do O7. C-021 (isomorfismo crivo<->clique, `C-021_isomorfismo_crivo_clique.md`) e a peca de F-03 que fala de clique.

## Por que vale

Fecha a sensibilidade F-03 que T-275 (`outbox/resultado.md` l.69) declarou aberta e nao decidida: se a Frente C entrasse no O7, G1 ficaria sob um objetivo e o criterio de morte de T-275 mudaria de leitura. Sem registro, o proximo agente reabre a pergunta ao dono.

## Custo estimado

Baixo: uma tarefa de leitura dos dossies C-020 e C-021 e do draft, sem experimento.

## Critério de morte

A tarefa derivada falha se nenhum texto da Frente C oferecer ingrediente de algoritmo para clique (reducao, cota superior, heuristica com garantia); nesse caso a leitura acima vale e a Frente C fica fora do O7.

## Busca de duplicata

`grep -rn "F-03" research/oportunidades` e a lista de arquivos de T-275 (`grep -l "muralha NP|Frente C|F-03" research`): a pergunta so aparece em T-275 resultado.md l.69 e no RC de T-275; nenhuma OP anterior.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
