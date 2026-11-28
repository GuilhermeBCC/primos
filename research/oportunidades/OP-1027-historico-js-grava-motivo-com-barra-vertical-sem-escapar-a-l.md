---
id: OP-1027
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
origem: arquiteto, aviso de OBJETIVOS.md em 2026-11-28
papel_alvo: planejador
criado_em: 2026-11-28
atualizado_em: 2026-11-28
---

# OP-1027 — historico.js grava motivo com barra vertical sem escapar: a linha ganha colunas, validar.js le o digest errado (aviso falso em OBJETIVOS.md) e a numeracao repete (duas entradas 6)

## Oportunidade

`research/ferramentas/historico.js registrar` grava o motivo sem escapar barra vertical. A entrada 6 de `research/objetivos/OBJETIVOS.log.md` (Nota 3, T-282) traz o termo S entre barras: `tail -1 ... | grep -o "|" | wc -l` deu 10 barras contra 8 do cabecalho. Com isso, `validar.js` leu o digest na coluna errada e acusou "mudou fora do protocolo", embora `sha256sum` do arquivo (df6ff6a55871) seja igual ao digest gravado e `git show 4aa50cff` mostre que nada mudou desde a Nota 3. A errata do arquiteto em 2026-11-28 calou o aviso (`validar.js | grep -c OBJETIVOS` deu 0), mas saiu numerada 6 de novo, porque a contagem tambem le a tabela quebrada.

## Por que vale

Aviso falso de "fora do protocolo" ensina a ignorar o aviso. Qualquer nota com valor absoluto, cardinalidade ou norma no motivo repete o defeito.

## Custo estimado

Pequeno: escapar barra no motivo (ou recusar) em historico.js, com teste; conferir se validar.js tolera as linhas antigas.

## Critério de morte

Morre se um motivo com barra vertical gravado pela ferramenta ja sair escapado ou recusado (teste de regressao passando sem mudanca de codigo).

## Busca de duplicata

Nao conferida com controle positivo; triagem confere com busca-literal.js por "barra vertical" e "escapar" em research/oportunidades.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
