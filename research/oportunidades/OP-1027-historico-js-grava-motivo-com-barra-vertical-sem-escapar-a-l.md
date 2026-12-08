---
id: OP-1027
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: recusada
origem: arquiteto, aviso de OBJETIVOS.md em 2026-11-28
papel_alvo: planejador
criado_em: 2026-11-28
atualizado_em: 2026-12-08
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

**Recusada pelo planejador em 2026-12-08 por `planejador-rev-1208-L5`.** O criterio de morte da propria OP ("um motivo com barra vertical gravado pela ferramenta ja sai escapado") esta satisfeito, e o diagnostico da OP (a ferramenta nao escapa) nao reproduz. Reproducao feita em arquivo de teste fora do repositorio: `node research/ferramentas/historico.js criar <x.md>` e `registrar <x.md> --motivo "termo S entre |barras| e valor |x|<1 ..."` gravaram a linha com `\|` (barras escapadas), e a ultima linha ficou com 12 barras (8 estruturais + 4 escapadas, contadas por `grep -o "|" | wc -l`). O escape existe em `research/ferramentas/historico.js` (`escapeCell`, linhas 61-62, usado nas linhas 93 e 105) desde 2026-08-05 (`git log -S"escapeCell(motivo)" -- research/ferramentas/historico.js` devolve 14ec5f0d), isto e, antes da entrada 6 de `research/objetivos/OBJETIVOS.log.md` (2026-11-01), cujo motivo traz `|S|=s` cru (`sed -n 24p research/objetivos/OBJETIVOS.log.md | grep -o "|" | wc -l` devolve 10): essa linha nao saiu desta versao da ferramenta, e foi gravada por outro caminho (edicao a mao, leitura nao comprovada por comando). O aviso falso de OBJETIVOS ja foi calado pela errata da entrada 6 repetida e `node research/ferramentas/validar.js | grep -c -i objetivos` devolve 0 hoje. A duplicidade do numero 6 e historica e append-only. Reversivel: se alguem reproduzir motivo com `|` saindo sem escape pela ferramenta, reabra com o comando.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
