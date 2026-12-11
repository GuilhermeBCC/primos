---
id: OP-1094
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aberta
origem: T-330 proposta 2 (confirmada por sub-arq-k)
criado_em: 2026-12-10
atualizado_em: 2026-12-10
---

# OP-1094 — lean.js grava arquivo_lean relativo ao pai do diretorio lean; copia ensaiada tem de se chamar lean dentro de raiz propria

## Oportunidade

`lean/scripts/lean.js verificar` grava `arquivo_lean` como `path.relative(REPO, arq)` (l.151), onde REPO e o pai do diretorio `lean/`; `validar.js` (`conferirVerificacaoFormal`) exige exatamente `lean/<modulo>.lean`, entao uma copia ensaiada so confere se o diretorio copiado se chamar `lean`.

## Por que vale

Quem ensaia `verificacao_formal` em copia perde uma rodada de `lean:verificar` (relato do executor de T-330: cerca de 2 min com cache quente; sub-arq-k usou `<raiz>/lean` e nao tropecou). Uma linha em `lean/README.md` secao 2 evita.

## Custo estimado

Uma linha de documentacao, ou uma flag `--raiz` em `lean.js`.

## Critério de morte

A tarefa derivada falha se, apos o conserto, uma copia em diretorio de outro nome ainda gravar `arquivo_lean` que `conferirVerificacaoFormal` recusa por esse motivo.

## Busca de duplicata

Nao buscada pelo critico; a classificacao `registro` e do executor e foi confirmada por leitura de `lean/scripts/lean.js` l.151.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
