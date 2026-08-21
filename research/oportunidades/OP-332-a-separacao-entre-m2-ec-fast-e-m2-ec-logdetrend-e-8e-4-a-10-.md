---
id: OP-332
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: T-090
papel_alvo: planejador
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# OP-332 — a separacao entre m2_ec_fast e m2_ec_logdetrend e 8e-4 a 10^6 e 4e-4 a 10^9, fator 2 com a mesma causa (troca de amostragem) nas duas escalas, e dois pontos nao decidem se decai com a escala

## Oportunidade

A separacao entre os dois programas cai por um fator 2 entre 10⁶ e 10⁹ com a mesma causa nas
duas escalas, e nada explica a dependencia de escala.

## Por que vale

Medido pelo executor de `T-090` (proposta 4 de `outbox/propostas.md`), aceita por `agente-1`
em 2026-08-21 no papel de `revisor-critico`. Texto de quem mediu, verbatim:

> a separacao entre `m2_ec_fast` e `m2_ec_logdetrend` medida nesta tarefa e `8e-4` a 10⁶
> (`0.9157` contra `0.9149`) e `4e-4` a 10⁹ (`0.8938` contra `0.8934`) — fator 2 entre as
> duas escalas, com a mesma causa (a troca B) nas duas. Nenhum dos dois valores foi predito,
> e `T-090` nao investigou: a tarefa pedia a decomposicao a 10⁹, e a corrida de 10⁶ era
> pre-checagem. A pergunta que fica aberta e se a separacao decai com a escala — o que seria
> esperado se ela vem so do numero de amostras que sobrevivem a deduplicacao de `X`
> (`1130` contra `956` a 10⁶; `1188` contra `994` a 10⁹) — ou se e coincidencia de dois
> pontos. Dois pontos nao decidem, e por isso isto e pergunta e nao achado. O que se perde ao
> nao registrar e que a proxima pessoa a comparar `theta` entre escalas vai reencontrar o
> fator 2 sem saber que ja foi visto.

Ressalva do revisor (`RC-T-090`, Achado 3): as duas separacoes sao diferencas de valores
**quantizados**, com incerteza de ate meio passo em cada extremo (`1.25e-4` e `1.33e-4`).
`8e-4` e `4e-4` distam `4e-4`, que e da ordem de duas incertezas somadas — o "fator 2" e
compativel com a leitura, mas nao esta separado dela por margem. Uma tarefa derivada
precisa medir o minimizador sem quantizacao (e o que `T-093` faz) antes de tratar o fator 2
como quantidade.

## Custo estimado

Alto se por forca bruta: cada corrida a 10⁹ custou `~2755 s` de CPU em `T-090`, e decidir a
lei de escala pede pelo menos 4-5 escalas por variante. Barato se combinada com `T-093`
(refinamento local sobre `ds` ja em memoria), que remove a quantizacao sem corrida extra.

## Critério de morte

Morre se, medida a separacao sem quantizacao em 4+ escalas entre 10⁵ e 10⁹, ela nao mostrar
tendencia monotona — porque entao `8e-4` e `4e-4` sao dois pontos de ruido de leitura e nao
ha dependencia de escala a explicar.

## Busca de duplicata

Buscado em `research/oportunidades/` por `8e-4`, `4e-4`, `escala`, `separacao` e
`m2_ec_fast`. Nenhum acerto anterior sobre a dependencia de escala da separacao: `OP-318`,
`OP-198` e `OP-319` tratam do teto da grade e da leitura de igualdade entre documentos, nao
de como a separacao varia com `X`. Nenhuma duplicata.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
