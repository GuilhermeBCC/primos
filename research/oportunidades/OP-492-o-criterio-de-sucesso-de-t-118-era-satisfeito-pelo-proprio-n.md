---
id: OP-492
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: encerrada
origem: T-118
papel_alvo: planejador
criado_em: 2026-08-27
atualizado_em: 2026-08-30
---

# OP-492 — o criterio de sucesso de T-118 era satisfeito pelo proprio nulo em 200 de 200 seeds, e nenhum portao do fluxo olha para isso antes do congelamento

## Oportunidade

O fluxo obriga a **publicar** a probabilidade de o criterio de sucesso ser satisfeito por acaso
sob o nulo da propria entrega, mas nao a **declarar antes do congelamento** qual valor dela
tornaria o criterio inaceitavel — entao um criterio vacuo e pre-registrado, hasheado, e so se
descobre vacuo depois de medido, quando ja nao da para troca-lo.

## Por que vale

**Medido duas vezes na mesma linhagem.** `RC-T-114` achado 2 mediu que o criterio de sucesso de
`T-114` era satisfeito por acaso em cerca de `99,93%` das realizacoes sob o proprio nulo da
entrega, e o conserto adotado foi obrigar a PUBLICAR essa probabilidade ao lado do carimbo.
`RES-T-118` secao 5.3 publica a sua: **200 de 200 seeds**, isto e, `1,0000`.

O conserto de `RC-T-114` funcionou como **transparencia** e nao como **portao**: o criterio
fraco foi pre-registrado, congelado por `sha256`, e a sua vacuidade so apareceu na secao 5.3 da
propria entrega que ele deveria ter disciplinado.

O ganho concreto: a obrigacao existe hoje na prosa das Instrucoes de montagem, tarefa a tarefa,
e depende de o executor lembrar. Um portao que pedisse a probabilidade sob o nulo — ou que ao
menos obrigasse o pre-registro a declarar **qual valor dela tornaria o criterio inaceitavel** —
pegaria o defeito quando ainda da para trocar o criterio.

O que se perde ao nao fazer: o padrao ja apareceu em `T-114` e em `T-118`; a terceira sai igual,
gastando uma faixa de dados para carimbar algo que o acaso carimbaria.

**NAO e pedido para mudar o criterio de `T-118`**, que ja esta medido e falseado — a entrega
publicou o numero contra si mesma, que e exatamente o comportamento que o conserto de
`RC-T-114` pedia.

## Custo estimado

**Medio.** O portao e barato de descrever e caro de posicionar: a probabilidade sob o nulo so e
computavel depois de o nulo existir, e o nulo costuma ser construido junto com o instrumento,
depois do congelamento do pre-registro. A saida provavel e a mais fraca e mais barata — obrigar
o pre-registro a declarar o **limiar de vacuidade** (*"se P(criterio | nulo) > X, o criterio
nao vale"*) sem exigir o numero medido naquele instante.

## Critério de morte

Se, varrendo as entregas com nulo pre-registrado, a probabilidade de satisfazer o criterio de
sucesso sob o nulo ficar abaixo de `0,90` em todas exceto `T-114` e `T-118`, entao o padrao e
de duas ocorrencias e nao de um defeito sistematico do fluxo, e a tarefa derivada **falha** por
propor portao para um caso que nao se repete.

## Busca de duplicata

Buscado em `research/oportunidades/` por `nulo`, `criterio de sucesso`, `vacuo` e `pre-registro`.
Nao encontrada oportunidade que peca o portao; `RC-T-114` achado 2 e a origem do conserto atual,
que e de publicacao e nao de portao, e por isso esta oportunidade nao o duplica.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
