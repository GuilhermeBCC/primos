---
id: OP-955
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: T-275 / RC-T-275
criado_em: 2026-10-27
atualizado_em: 2026-10-27
---

# OP-955 — Linha de base gulosa de Erdos-Rankin para o annealing da Frente G (B <= 307), hipotese com risco alto de falsa analogia

## Oportunidade

Implementar a escolha gulosa de uma classe residual por primo (descrita em long_gaps.pdf §3) para B <= 307 e comparar com o annealing da Frente G (lacuna composta de 1726) da uma linha de base barata.

## Por que vale

Linha de base para a Frente G a custo baixo; sem ela nao se sabe se o annealing supera a heuristica do artigo. E hipotese, nao resultado: transferencia gera hipotese, nao prova.

## Custo estimado

Baixo a medio: um script e uma comparacao em B fixo.

## Critério de morte

Morre se a escolha gulosa, no regime finito com B fixo e sem primos auxiliares acima do crivo, nao puder ser definida, ou cobrir menos que o annealing em todos os B testados (risco alto de falsa analogia, RES-T-275 §6).

## Busca de duplicata

Sem busca alem do resultado de T-275; o planejador confere a Frente G.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
