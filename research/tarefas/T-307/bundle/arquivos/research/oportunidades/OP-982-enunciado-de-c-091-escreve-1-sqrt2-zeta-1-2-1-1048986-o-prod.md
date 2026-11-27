---
id: OP-982
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: encerrada
origem: T-288
criado_em: 2026-11-23
atualizado_em: 2026-11-27
---

# OP-982 — Enunciado de C-091 escreve (1-sqrt2)zeta(1/2) = 1,1048986; o produto vale 0,60490

## Oportunidade

<!-- uma frase falseável -->

## Por que vale

<!-- ganho concreto, e o que se perde ao não fazer -->

## Custo estimado

<!-- ordem de grandeza, e o que a torna cara -->

## Critério de morte

Morre se (1-sqrt2)*zeta(1/2) calculado de novo der 1,1048986 (o produto vale 0,6048986; node -e com zeta(0.5) = -1.4603545088).

## Busca de duplicata

Nao buscada pelo critico alem da leitura de C-091/evidencia.md linha 29 (grep -n por 1.1048986); duplicata possivel em RES-T-288 secao 7 item 4 (mesmo achado, origem T-288).

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
