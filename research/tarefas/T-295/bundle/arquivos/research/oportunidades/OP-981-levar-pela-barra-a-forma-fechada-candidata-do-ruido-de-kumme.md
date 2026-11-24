---
id: OP-981
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: research/labs/p007-lei-parabolica-r3/forma-fechada-ruido-2026-11-23.md
papel_alvo: agente-cientifico
criado_em: 2026-11-23
atualizado_em: 2026-11-23
---

# OP-981 — Levar pela barra a forma fechada candidata do ruido de Kummer: C_inf = (k-1)/2 - zeta(1/2)(soma sqrt(theta_j) - 1)

## Oportunidade

**Hipótese falseável:** para proporções racionais fixas θ_j, (1/√N)·Σ_{p≤√N} v_p(N!/∏(θ_j N)!) ln p → (k−1)/2 − ζ(1/2)(Σ_j √θ_j − 1).

Derivação, testes e revisão exploratória em [[research/labs/p007-lei-parabolica-r3/forma-fechada-ruido-2026-11-23.md]]. Se passar: critério (a) de `p007-lei-parabolica-r3`, fonte analítica de `C-091` e o C_k de `generalizacao-ruido-central`.

## Por que vale

É a pergunta aberta do lab P-007 e a pendência que encerrou generalizacao-ruido-central. A âncora C-091 está confirmada sem fonte analítica achada.

## Custo estimado

Médio: escrever o passo 2 com constantes, decidir o passo 1 (equidistribuição de N/p módulo m sobre primos perto de √N) por literatura ou prova, buscar precedência a fundo e passar por crítico e integrador.

## Critério de morte

Morre se a medição em escala maior se afastar da previsão corrigida (limite mais parcelas i ≥ 3) de forma sistemática, se o passo 1 for falso, ou se a constante já estiver publicada; neste caso vira citação.

## Busca de duplicata

`git grep -l -I -E "C_inf|forma fechada" -- research/oportunidades` em 2026-11-23: 22 arquivos, quase todos com "forma fechada" em outro sentido. Lidas as próximas: `OP-058` (encerrada; C_k é combinação de C(θ)), `OP-160`, `OP-161` e `OP-166` (scripts e rotas de Kummer legadas), `OP-815` (outra forma fechada, recusada). Nenhuma propõe esta forma.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
