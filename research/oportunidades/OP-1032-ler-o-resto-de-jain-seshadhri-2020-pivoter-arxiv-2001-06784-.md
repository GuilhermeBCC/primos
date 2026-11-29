---
id: OP-1032
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: research/labs/clique-maximo-espacos/pascal-porcentagem-2026-11-28.md §14e
destino: lab
criado_em: 2026-11-29
atualizado_em: 2026-11-29
---

# OP-1032 — Ler o resto de Jain-Seshadhri 2020 (Pivoter, arXiv 2001.06784, §5 a §7) antes de reivindicar a regra 'pivo so com ate 1 ausente' e a garantia F19 <= LISTA

## Oportunidade
O texto completo de Jain e Seshadhri 2020 (secoes 5 a 7) traz, ou nao traz, (a) uma regra de pivo usada so quando o pivo tem poucos ausentes e (b) uma garantia de nunca gastar mais que listar os cliques; a leitura decide isso.

## Por que vale
A nota pascal-porcentagem-2026-11-28.md §14c prova F19 <= LISTA com a regra de no maximo 1 ausente. Se isso ja estiver publicado, a nota precisa citar e nao reivindicar; se nao estiver, a prova pode ser a parte propria da linha. Sem a leitura, a precedencia fica aberta.

## Custo estimado
Baixo: um artigo de cerca de 10 paginas [relato: tamanho tipico de artigo WSDM, nao conferido]; a versao HTML v1 do arXiv abriu ate o comeco do §5.

## Critério de morte
Morre se o corpo inteiro lido mostrar a mesma regra (pivo so com <= 1 ausente, ou equivalente) junto com a garantia de custo <= listagem; ai a §14 vira citacao, sem parte propria.

## Busca de duplicata
grep -rliE "pivoter|seshadhri|succinct clique tree" em research/ e fontes-legadas/ (GNU grep 3.0; denominador: 27440 arquivos .md/.js/.txt por find): so misto-precedencia-e-pior-caso-2026-11-13.md, que cita outro artigo de Seshadhri (co-treewidth), nao a SCT. Controle positivo: "hoede" achado em 3 arquivos do lab pela mesma varredura.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
