---
id: OP-845
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: aberta
origem: T-155 (revisao de merito da reentrega, RC-T-155-r2)
papel_alvo: agente-cientifico
criado_em: 2026-10-05
atualizado_em: 2026-10-05
---

# OP-845 — indicesPropriedade de T-155 (outbox indexar-corpus.js e medir-dedup-t155.js) guarda um registro por origem_legada; 89 entidades dividem fontes-legadas/brain/REGISTRY.md e so C-112 fica, entao SRC-BRAIN-REGISTRY (32 digests em comum com o legado) nunca recebe decisao de fase e, migrada, sobrevive em fontes-legadas; o contrafactual de R.3 conta so decisoes e da 0

## Oportunidade

Se `indicesPropriedade` indexar **todos** os registros que dividem uma mesma `origem_legada`
(lista por chave, não um registro por chave), então no contrafactual "tudo migrado" nenhum
digest que é par `origem_legada`/`destino` de uma entidade sobrevive em `fontes-legadas/`; hoje
sobrevivem 32.

## Por que vale

Medido por `agente-3` em `git_head a0234de6`, com o script de checagem transcrito em
[[research/revisoes/RC-T-155-r2-indicespropriedade-guarda-um-registro-por-origem-legada-e-89.md]]:

- `propriedade.md` tem 635 registros com par. **Uma** `origem_legada` se repete:
  `fontes-legadas/brain/REGISTRY.md`, com 89 registros, todos `preparada`. `porLegado` é um `Map`
  e guarda só o último: `C-112`.
- Só uma das 89 entidades, `SRC-BRAIN-REGISTRY` (`destino research/linhagens/src/SRC-BRAIN-REGISTRY.md`),
  tem digests em comum com o legado: 32. Esses 32 grupos não recebem nenhuma decisão de fase
  e vão para o desempate genérico, que é alfabético (`fontes-legadas/` < `research/`).
- No ledger real (`preparada`) isso acerta por sorte: o lado legado é o autoritativo. No
  contrafactual com todas as entidades `migrada`, os 32 digests sobrevivem em
  `fontes-legadas/brain/REGISTRY.md`. Isso viola o critério de morte 2 de T-155 no momento em que
  `SRC-BRAIN-REGISTRY` migrar.
- A contagem de `resultado.md` R.3, item 1 ("0 decisões com sobrevivente em `fontes-legadas`")
  e `violacoes` de `medir-dedup-t155.js` olham **só as decisões**. Entidade sem decisão é
  invisível para os dois, e nenhum dos dois dispararia.

Sem o conserto, a primeira migração de `SRC-BRAIN-REGISTRY` deixa o índice apontando para o
legado, e o instrumento que deveria pegar isso passa vazio.

## Custo estimado

É pequeno: troca `Map<arquivo, registro>` por `Map<arquivo, registro[]>` em `indicesPropriedade`
e itera sobre a lista em `deduplicarChunks`. O critério 2 passa a ser medido por digest e não
por decisão. Remedir leva uma corrida sem rede, de segundos.

## Critério de morte

A tarefa derivada falha se, depois do conserto, a checagem por digest (sobreviventes reais
contra os lados autoritativos de **todas** as entidades com par, em vez de só das decididas)
continuar dando mais de 0 digests com sobrevivente em `fontes-legadas/` para entidade
`migrada` no contrafactual "tudo migrado".

## Busca de duplicata

Busca: `grep -rlE "porLegado|SRC-BRAIN-REGISTRY.*(dedup|indexar)|origem_legada (repetida|compartilhada)" research/oportunidades research/revisoes`,
sem resultado. OP-736 (critério 2 por vacuidade) e OP-738 (sobrevivente alheio) são vizinhas,
mas não cobrem o sombreamento de registros por chave repetida.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
