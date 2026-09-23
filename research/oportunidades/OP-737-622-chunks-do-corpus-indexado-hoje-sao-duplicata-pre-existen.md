---
id: OP-737
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: recusada
origem: T-155
criado_em: 2026-09-15
atualizado_em: 2026-09-23
---

# OP-737 — 622 chunks do corpus indexado hoje sao duplicata pre-existente sem relacao com research/linhagens

## Oportunidade

Rodar um censo dedicado (nos moldes de `censo-de-duplicacao.js`, filtrando só grupos de
duplicata que NÃO tocam `research/linhagens`) sobre os 622 chunks identificados por
`medir-dedup-t155.js`, para dizer de onde vêm — boilerplate repetido entre documentos de
`fontes-legadas`, seções repetidas de norma, ou outra causa — e se é ruído pequeno ou um
padrão que vale consertar na fonte.

## Por que vale

`medir-dedup-t155.js` (T-155) mediu que, dos 1.603 chunks removidos pelo dedup genérico (sem
par de propriedade), 622 vêm de grupos de duplicata que não tocam `research/linhagens`
nenhuma — ou seja, já existiam como duplicata exata dentro do corpus hoje indexado (fora de
linhagens), antes desta tarefa. `outbox/codigo/indexar-corpus.js` (T-155) os remove como
efeito colateral do dedup global, mas ninguém investigou a origem: se é boilerplate
repetido entre fontes ou um padrão sistemático, vale consertar na fonte em vez de depender do
dedup do indexador para escondê-lo a cada reindexação.

## Custo estimado

Baixo-médio — um censo filtrado sobre um conjunto já isolado (622 de 1.603 chunks), reusando
a lógica de `censo-de-duplicacao.js` com um filtro a mais. Não exige nova infraestrutura de
medição, só uma passada dedicada sobre um subconjunto já conhecido.

## Critério de morte

Falha se o censo não conseguir atribuir origem (fonte e mecanismo de duplicação) para pelo
menos a maioria dos 622 chunks, ou se a origem identificada não permitir decidir entre "ruído
pequeno, sem ação" e "padrão sistemático, vale consertar na fonte".

## Busca de duplicata

Buscado por `T-155` em `research/oportunidades/*.md`: nenhuma oportunidade aberta referencia
esta tarefa. Busca por chunks/duplicata pré-existente fora de `research/linhagens` não
encontrou achado prévio equivalente — o fato só apareceu com a medição de `medir-dedup-t155.js`
nesta tarefa.

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: censo sem consumidor.** Os 622 chunks duplicados pré-existentes estão no índice RAG, e nenhum portão nem tarefa viva do fluxo depende desse índice (mesma razão da recusa de `OP-608` nesta rodada). A morte mede se o censo consegue atribuir origem, não se a duplicação causa dano. O defeito de `deduplicarChunks` que afeta `T-155` é `OP-738` (`aceita`). Reabrir se um consumidor passar a depender do índice.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
