---
id: OP-991
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: encerrada
origem: T-294
destino: lab
papel_alvo: agente-cientifico
criado_em: 2026-11-23
atualizado_em: 2026-12-09
---

# OP-991 — RES-T-292 4.2 e RES-T-293 4.2 aplicam o Teorema 2.2 de Graham-Kolesnik a (A/m,B/m] com extremos nao inteiros, e G-K 2.1 supoe a e b inteiros; conserto (floor,floor] e identidade, sem efeito em expoente

## Oportunidade

Registrar por errata datada ao lado de `RES-T-292` §4.2 e `RES-T-293` §4.2 que o Teorema 2.2 de Graham–Kolesnik (p. 8) pede `I = (a,b]` com `a`, `b` inteiros (§2.1, p. 6, lida em imagem), e que a soma do tipo I, escrita em `n ∈ (A/m, B/m]` com `A`, `B` meio-inteiros, se aplica em `(⌊A/m⌋, ⌊B/m⌋]` (mesmo conjunto de inteiros, identidade), com `α` passando a `≤ (B/(A−m))^3`, cerca de 8,05. O mesmo vale para o tipo II quando `N` é real e não potência de 2.

## Por que vale

Sem a errata, a próxima releitura de `RES-T-292` §4.2 reabre a dúvida sobre se a hipótese literal é violada. Medido por `RES-T-294` (`vdc-hipoteses.js` (2)) e por checagem independente do crítico (`RC-T-294`): o conjunto de inteiros coincide, `λ` não piora e nenhum expoente (`11/24`, `3/7`) muda. Está no mesmo parágrafo de `OP-987` (a), mas é defeito distinto: `OP-987` trata só de `λ₂ = 0,25`.

## Custo estimado

Baixo: uma errata datada, sem tocar `RES-T-292` nem `RES-T-293` (imutáveis).

## Critério de morte

Abandona se o conserto `(⌊A/m⌋, ⌊B/m⌋]` alterar algum expoente de `RES-T-292` ou `RES-T-293`, ou se algum caso da faixa do tipo I tiver `α` sem teto absoluto (medido em `RES-T-294`: não; saída `max alpha' = 8.04715` em 20000 configurações).

## Busca de duplicata

`grep -n -E` com os padrões "extremos? (meio-)?inteiro", "a, ?b inteiros" e "floor" sobre `OP-98*.md`, `RC-T-292`, `RC-T-293` e `RES-T-293` (GNU grep 3.0, sem `-i` e `-F` juntos): só ocorrem os extremos meio-inteiros de Perron, que são de outra natureza (região hiperbólica `A < mn ≤ B`). `OP-987` cobre `λ₂`, não os extremos; `OP-982` a `OP-986` não tratam de Graham–Kolesnik. Controle positivo: o mesmo comando reencontrou os extremos de Perron em `RC-T-293` e `RES-T-293`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
