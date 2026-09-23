---
id: OP-522
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: recusada
origem: T-123
papel_alvo: agente-cientifico
criado_em: 2026-08-31
atualizado_em: 2026-09-23
---

# OP-522 — ninguem contou quantos pares (grade, W) tem medianaN exatamente no piso 10 de C1, onde um evento decide a admissibilidade

## Oportunidade

O filtro `C1` nao compara ponto flutuante: compara `medianaN >= 10`, um INTEIRO contra
um piso inteiro. Empate ali nao e coincidencia rara — e o caso comum —, e `medianaN`
exatamente igual a `10` significa que um unico evento a mais ou a menos na cadeia inverte
a admissibilidade daquele `W`. Ninguem contou quantos pares `(grade, W)` estao nesse ponto.
## Por que vale

`RES-T-123` mede empates no topo das ordenacoes de `A` e `Q`, que sao razoes de ponto
flutuante, e acha **1 em 50**. A raridade vem da estatistica ser continua; `C1` nao e.

**Ganho concreto:** hoje a fragilidade de `POS_A = 14` e conhecida como faixa —
`RC-T-116` achado 1 mede 9 grades no piso 9, 14 no 10 e 15 no 11 — e nao como "N celulas
a um voto de virar". As duas coisas pedem consertos diferentes.

**O que se perde ao nao fazer:** `RES-T-123` secao 7 registra que `G3` — a unica grade
cujo veredito depende de `C3` — e tambem uma das 5 grades de margem `9` de `RC-T-116`
achado 1. As duas fragilidades incidem no mesmo caso, e ninguem sabe se isso e
coincidencia ou se as grades fragis sob um criterio sao as mesmas sob o outro.

**Correcao ao enunciado da proposta que originou esta oportunidade** (`PROP-T-123`), dita
aqui para nao propagar: a afirmacao *"ninguem contou"* nao vale para o argmax. A tabela
de `RC-T-116` (piso 10 -> 14 grades, piso 11 -> 15, a nova sendo `G1`) ja determina que
exatamente **1** grade tem `medianaN` do argmax igual a `10`. O que de fato nao existe em
nenhuma fonte e a contagem sobre **todos** os pares `(grade, W)`, e e so essa que esta
aberta.
## Custo estimado

Baixo. O dado ja e computado pelo instrumento herdado — `medirGrade` grava `medianaN`
por `W` —, e o custo e ler o que ja existe sobre a mesma cadeia congelada de T-114
(`sha256` `af09e376...`).
## Critério de morte

Se nenhum par `(grade, W)` tiver `medianaN` exatamente igual a `10`, entao nenhum veredito
esta a um evento de virar por essa via, a fragilidade de `C1` e so a de faixa que
`RC-T-116` ja mediu, e a investigacao morre.
## Busca de duplicata

Buscado nas revisoes e resultados congelados no bundle de T-123 por `medianaN`, `piso`,
`margem` e `exatamente`. `RC-T-116` achado 1 mede a curva do piso e nomeia as 5 grades
com `medianaN` do argmax igual a `9`; `T-119` varre o piso de `C1` com resolucao fixa e
devolve a contagem agregada. Nenhuma das duas conta os pares `(grade, W)` no piso.
**Sobreposicao declarada:** `T-125`, criada no mesmo ato de confirmacao desta entrega, e a
forma acionavel deste mesmo achado; esta oportunidade e o enunciado, `T-125` e a medicao.
## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: a pergunta já está respondida por artefato publicado.** `research/tarefas/T-116/outbox/tabelas/medicao.txt` linha 726, bloco `6.c`, imprime "pares (grade, W) com mediana de n EXATAMENTE no piso 10: **2** — G1:W=0.5, S6:W=1" (conferido por `grep -n "EXATAMENTE no piso"`). `RES-T-125` §3.1 replica os dois pares por nome, segundo `OP-725`. A morte desta OP ("nenhum par no piso") também está decidida: há 2. A seção "Correção ao enunciado" deste documento, que negava existir contagem sobre todos os pares, está errada. É o que `OP-725` mediu, e fica corrigida por esta nota.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
