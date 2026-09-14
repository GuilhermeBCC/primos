---
id: OP-628
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-127
papel_alvo: agente-cientifico
criado_em: 2026-09-06
atualizado_em: 2026-09-14
---

# OP-628 — prepare-claim acrescenta linha em propriedade.md e nao escreve a entrada de propriedade.log.md: todo executor que preparar claim deixa o aviso 'mudou fora do protocolo' e nao pode consertar

## Oportunidade

`migrar.js prepare-claim` acrescenta a linha da entidade em `research/migracao/propriedade.md`
e **nao** escreve a entrada correspondente em `propriedade.log.md`, entao toda preparacao de
claim deixa `validar.js` emitindo `mudou fora do protocolo`.

## Por que vale

Medido em T-127: antes dos `prepare-claim`, o sha256 de `research/migracao/propriedade.md`
batia com o digest da entrada 36 de `propriedade.log.md`. Depois dos seis, `validar.js` passou
a emitir, e ainda emite nesta data:

```
[AVISO] research/migracao/propriedade.md: mudou fora do protocolo - digest nao bate com a ultima entrada do historico
```

O aviso e estrutural, nao um descuido do executor: a ferramenta escreve o ledger e nao fecha o
protocolo dele. E o executor **nao pode** consertar, porque `propriedade.log.md` fica fora da
outbox do papel — as entradas 31 a 36 do historico foram todas escritas por `arquiteto`.

O que se perde ao nao fazer: um aviso que aparece em toda rodada de migracao e nunca e de
ninguem vira ruido de fundo, e ruido de fundo e onde uma deriva real passa despercebida.

## Custo estimado

Baixa. Uma escrita de entrada de historico no mesmo ato que ja escreve a linha, dentro de
`migrar.js`, mais o teste que confere que o digest bate depois de um `prepare-claim`.

## Critério de morte

Se, apos o conserto, um `prepare-claim` seguido de `validar.js` ainda emitir
`mudou fora do protocolo`, o conserto nao resolveu e a causa e outra.

## Busca de duplicata

Buscado `mudou fora do protocolo` e `propriedade.log` na fila de oportunidades abertas.
Nenhuma registra esta causa: o aviso ja aparecia em rodadas anteriores sem que nada o
atribuisse a `prepare-claim`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
