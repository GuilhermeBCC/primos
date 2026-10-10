---
id: OP-885
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-227
criado_em: 2026-10-10
atualizado_em: 2026-10-10
---

# OP-885 — Nota datada de T-227 afirma ausencia de cota quadratica antes de 021 sem marcador e fixa a origem do 0,43 em 10 pontos que a propria entrega diz nao reconstruidos

## Oportunidade

A `outbox/nota-datada.md` de `T-227` passa a (a) atribuir a 021a §1 [LIDO — excerto], ou retirar, a
frase "antes de 021 não havia cota quadrática publicada" e declarar, em cada uma das três notas, que o
corpo de Iwaniec 1978 não foi lido; e (b) trocar "ajuste empírico sobre 10 pontos com B ∈ [13, 97]"
por "ajuste em dados com B ≤ 97 (LOG_PESQUISA l.5); a origem exata do 0,43 não foi reconstruída",
mantendo os 10 pontos do draft como a faixa publicada que a nota examina.

## Por que vale

É o conserto do parecer bloqueante `RC-T-227` (achados A1 e A2). O resto da nota sobrevive à
refutação; sem este conserto o integrador não pode aplicá-la, e a nota levaria para três superfícies
canônicas uma afirmação de ausência sobre a literatura sem profundidade ao lado (AGENTS.md §2.11) e
contradita em tom pela fonte congelada que a própria nota cita (`lean-docs/021.md` l.9: *"The earlier
quadratic bound is also retained"*, não confrontada).

## Custo estimado

Reescrita textual de três parágrafos da outbox; nenhuma medição nova.

## Critério de morte

Morre se a frase de (a) puder ser sustentada por leitura de corpo — Iwaniec 1978 e a literatura que 021a
§1 cita — com profundidade declarada ao lado; aí o conserto de (a) é só o marcador.

## Busca de duplicata

`grep -l -E "T-227" research/oportunidades/OP-*.md` (GNU grep 3.0) devolve, fora os `.log.md`,
OP-227 e OP-327 (despertar, outro assunto), OP-883, OP-884 e esta. OP-883 e OP-884 são as propostas
aceitas da entrega e tratam do draft e do LOG/ROADMAP, não da nota.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
