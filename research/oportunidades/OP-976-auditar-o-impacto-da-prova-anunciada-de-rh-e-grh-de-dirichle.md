---
id: OP-976
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: research/avaliacoes/estudo-prova-rh-2026-11-22/nota-de-leitura.md
papel_alvo: agente-cientifico
criado_em: 2026-11-22
atualizado_em: 2026-11-22
---

# OP-976 — Auditar o impacto da prova anunciada de RH e GRH de Dirichlet em C-109, C-111, Objetivo 6 e alvo do milenio

## Oportunidade

**Hipótese falseável:** se a prova anunciada estiver correta, ao menos um enunciado, escopo ou rota do projeto muda de leitura: a condição de `C-109` passa a verdadeira, o corolário x^(2/3) de `C-111` passa a ser implicado por GRH (o enunciado principal, sem log, não), o Objetivo 6 perde o caráter de problema aberto, ou `OP-692` perde RH como alvo.

Leitura registrada em [[research/avaliacoes/estudo-prova-rh-2026-11-22/nota-de-leitura.md]]. Condicional à correção da prova de Alpöge + Claude, que este projeto não verificou.

## Por que vale

Sem auditoria o projeto pode gastar rodada provando o que virou teorema, ou tratar prova de terceiro como se cumprisse `DEC-011` §2.b, que pede claim próprio.

## Custo estimado

Médio: conferir enunciado a enunciado contra os teoremas de `Main.lean`, com denominador, como `AUD-ZETA23`. Qualquer nota em objetivo ou claim passa por crítico e integrador.

## Critério de morte

Morre, com "sem impacto medido", se a passagem por todos os claims e labs abertos que citam RH, GRH ou cota de psi não achar enunciado, escopo ou rota que mude sob os teoremas exatos de `Main.lean`.

## Busca de duplicata

`git grep -l -I -w` por Riemann e GRH em `research/oportunidades` em 2026-11-22. Vizinhas: `OP-022` (mesmo eixo para ZETA23), `OP-692` e `OP-849` (alvo e enunciado oficial). Nenhuma trata desta fonte.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
