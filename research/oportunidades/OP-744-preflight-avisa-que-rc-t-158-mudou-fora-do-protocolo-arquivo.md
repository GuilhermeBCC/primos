---
id: OP-744
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aberta
origem: npm run research:preflight rodado por agente-3 no rito de conformidade de T-158, 2026-09-16
papel_alvo: curador
criado_em: 2026-09-15
atualizado_em: 2026-09-15
---

# OP-744 — preflight avisa que RC-T-158 mudou fora do protocolo: arquivo vivo tem sha256 1ba36683a511 e o log tem uma unica entrada de criacao com digest_depois 67e84eacd3e3, e nenhuma oportunidade carrega este aviso

## Oportunidade

`npm run research:preflight`, rodado em 2026-09-16 por `agente-3` ao fechar o rito de
conformidade de `T-158`, emite:

```
[AVISO] research/revisoes/RC-T-158-portao-regeneracao-aceita-item-cujo-produz-declarado-nunca-f.md: mudou fora do protocolo — digest nao bate com a ultima entrada do historico
```

Medido: `sha256` do arquivo vivo (bruto e LF, iguais) começa em `1ba36683a511`; o `.log.md`
dele tem **uma** entrada, `| 1 | 2026-09-15T19:14:02-03:00 | revisor-critico | ... | criacao |
... | 67e84eacd3e3 |`. O único commit que tocou o arquivo é o autocommit `f2ea9b97`
(2026-09-15 19:17:31 -03:00), três minutos depois do `criado_em` do log. Logo o corpo do
parecer mudou entre a criação e o commit, e nenhuma entrada registrou a mudança. A frase
falseável: nenhuma oportunidade ou item de zeladoria carrega este aviso específico para
`RC-T-158`.

## Por que vale

Este é o mesmo mecanismo que `OP-402`, `OP-703` e `OP-713` já mediram em outros arquivos
(digest fora do protocolo, sem histórico da mudança) — recorrente, não isolado — mas esta
instância importa em particular porque `RC-T-158` foi o parecer de mérito usado para fechar
`T-158` (`revisor-integrador`, item 6 do papel: "parecer crítico existe, e nenhum achado
bloqueante está aberto"). O integrador leu e confiou no conteúdo vivo do arquivo; sem uma
entrada de histórico que explique a diferença, ninguém consegue provar depois que o texto
lido é o que o crítico pretendia publicar, nem distinguir edição legítima (typo, formatação)
de adulteração. É o mesmo risco que `OP-640` já registrou para `outbox/propostas.md`.

## Custo estimado

Minutos. Uma entrada nova no `.log.md` de `RC-T-158` com o motivo real da edição de corpo e o
digest atual (`1ba36683a511`...), sem tocar o corpo do parecer nem reescrever a entrada 1 do
log.

## Critério de morte

Falha se, depois do conserto, `npm run research:preflight` ainda emitir o aviso para
`RC-T-158`, ou se o conserto editar o corpo de `RC-T-158` ou reescrever a entrada 1 do log em
vez de acrescentar uma entrada nova.

## Busca de duplicata

`grep -lF RC-T-158` em `research/oportunidades/` e `research/zeladoria/`, fora dos próprios
arquivos de `RC-T-158`: zero. `OP-402`, `OP-703` e `OP-713` cobrem o mesmo mecanismo em outros
arquivos (`OP-385`, quatro avisos de 2026-09-10, `OP-709`) e não nomeiam `RC-T-158`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
