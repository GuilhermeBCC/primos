---
id: OP-1030
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: sub-orq-c integrador T-312; parecer RC-T-312 achado 1, medido por sub-orq-b com linhagensDaTarefa
criado_em: 2026-11-28
atualizado_em: 2026-11-28
---

# OP-1030 — rotuloDe nao normaliza acento: Critico com acento e sub-critico contam como linhagem no quorum de nivel 3

## Oportunidade

`rotuloDe` em `research/ferramentas/catraca-normativa.js` faz so trim e minusculas; um rotulo `Critico` com acento ou `sub-critico` conta como linhagem propria no quorum de nivel 3 em vez de cair em `nomeDePapel` (medido por `sub-orq-b` em `RC-T-312` achado 1, script de borda no scratchpad dele; leitura minha do parecer, nao rodei).

## Por que vale

Fecha uma brecha pequena de contagem; menor conserto: aplicar o mesmo `normalize("NFD")` de `linhagemDe` em `rotuloDe` e decidir se `sub-<papel>` conta. O filtro nunca foi a barreira (a independencia de contexto, `DEC-014`, nenhum codigo confere), por isso e menor, nao bloqueante.

## Custo estimado

Uma linha em `rotuloDe` e um caso em `research/testes/linhagem-rotulo.test.js`; toca arquivo de nivel 3, entao exige tres linhagens.

## Critério de morte

Morre se `linhagensDaTarefa` ja dar `nomeDePapel` para `Crítico` e `sub-critico` ao rodar o script de borda do parecer, ou se o conserto exigir alterar `ANCORAS`/`ANCORAS_SHA256`.

## Busca de duplicata

sub-orq-c, 2026-11-28: nao feita alem de `OP-1029`/`T-312`, de que esta nasce; duplicata nao verificada. Ressalva declarada.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
