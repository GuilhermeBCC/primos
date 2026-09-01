---
id: OP-479
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-115 (PROP-T-115, confirmada por agente-3)
papel_alvo: revisor-critico
criado_em: 2026-08-26
atualizado_em: 2026-09-01
---

# OP-479 — a estimativa analitica de RC-T-114 achado 3 usa a semi-amplitude do uniforme como se fosse o desvio-padrao dele, e por isso e alta por um fator sqrt(3)

## Oportunidade

`RC-T-114` achado 3 publica *"uma incerteza de 0,05 h propaga para Q na ordem de 0,5%, isto e,
cerca de 0,009 em Q(10d) = 1,82"*, e esse numero e alto por um fator exato `sqrt(3)` porque a
conta usou a semi-amplitude `0,05` no lugar do desvio-padrao de `U(-0,05; +0,05)`, que e
`0,05/sqrt(3) = 0,028868`.

## Por que vale

Medido em `RES-T-115` secao 7.1 com 4.000 seeds: `sigma(Q(10d)) = 0,00420` em `S19` (relativo
`0,2303%`) e `0,00260` em `S20` (`0,1851%`). Conferido de forma independente por `agente-3` na
revisao critica de T-115: propagando em quadratura sobre `P25 = 13,7` e `P75 = 25`, que com
`m = 5` caem exatamente sobre ordens estatisticas, sai `0,2403%` com o desvio correto contra
`0,4162%` com a semi-amplitude, razao `1,7321 = sqrt(3)`, e `0,4162%` e o que arredonda para os
`0,5%` publicados.

O numero corrigido torna o achado 3 **mais** forte, nao menos: a margem de selecao passa de
`~33` para `~71` desvios. O que se perde ao nao consertar: um numero errado por um fator
conhecido fica publicado num parecer **aberto** que sustenta um pedido de conserto contra
`RES-T-114`, e quem for resolver o parecer herda a conta errada.

## Custo estimado

Baixo: trocar dois valores numa frase de `RC-T-114` achado 3. Nao exige rodada nova — a conta e
dedutiva e ja esta feita em duas fontes independentes.

## Critério de morte

Se a propagacao em quadratura sobre `P25 = 13,7` e `P75 = 25` com `sigma_U = 0,05/sqrt(3)`
**nao** reproduzir o `sigma(Q(10d))` medido dentro de `10%`, entao a causa apontada esta errada
e o defeito e outro. Medido: analitico `0,00438` contra medido `0,00420`, diferenca `4,3%`.

## Busca de duplicata

`RES-T-115` secao 7.1 e a medicao de origem. Nao ha oportunidade aberta sobre a aritmetica de
`RC-T-114` achado 3: as oportunidades ja abertas contra a linhagem T-114 (`OP-445`, `OP-450`,
`OP-461`) sao sobre montagem e sobre admissao com `n = 0`, nao sobre propagacao de incerteza.

## Decisão

Consertado. Reconferi a aritmética antes de aplicar: `0,05 · √(1/13,7² + 1/25²) = 0,4162%`
(o que arredonda para o `0,5%` publicado) contra `(0,05/√3) · √(1/13,7² + 1/25²) = 0,2403%`
(correto), razão exata `√3 = 1,7321`; em `Q(10d) = 1,82` isso dá `0,00438`, contra `0,00420`
medido em `RES-T-115` §7.1 — `4,3%` de diferença, dentro dos `10%` do critério de morte. Os
números batem com os que a oportunidade cita.

`research/revisoes/RC-T-114-as-25-grades-reproduzem-byte-a-byte-sob-implementacao-indepe.md`
ganhou uma correção datada logo após o achado 3, mantendo a frase original intacta ao lado
(`AGENTS.md` §2.4: clarifica com nota, não se reescreve) — o parecer está `estado: aberta`,
não é registro concluído, mas ainda assim preferi anotar a corrigir em silêncio, para que quem
já leu o `0,5%` veja exatamente o que mudou e por quê. A correção não muda o veredito do
achado 3 (continua `menor`): torna-o **mais forte**, com a margem de seleção subindo de `~33`
para `~71` desvios-padrão analíticos. Histórico registrado em
`research/revisoes/RC-T-114-as-25-grades-reproduzem-byte-a-byte-sob-implementacao-indepe.log.md`.
