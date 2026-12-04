---
id: OP-1058
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aberta
origem: research/labs/clique-maximo-espacos/zona-intermediaria-2026-11-07.md §11b e §12, sessao de chat 2026-12-03
destino: lab
criado_em: 2026-12-03
atualizado_em: 2026-12-03
---

# OP-1058 — Precedente achado depois: Jerrum-Meeks (arXiv:1310.6524) cobre a contagem da zona cinzenta

## Oportunidade

A §11b de [[research/labs/clique-maximo-espacos/zona-intermediaria-2026-11-07.md]] (2026-12-03) provou que contar uma camada da zona cinzenta, com o tamanho na entrada, decide se há clique de tamanho k. Só depois, na sessão que escreveu a §12, a busca externa achou Jerrum & Meeks, arXiv:1310.6524, Teorema 3.5. Pelo resultado de busca, o teorema diz que contar subgrafos induzidos de k vértices cujo número de arestas cai em o(k²) intervalos é #W[1]-completo. A zona cinzenta é um intervalo só: de 1 a C(k,2) − 1 arestas. `[NÃO LIDO — só resultado de busca]`.

Falseável: ler o Teorema 3.5 e conferir se a zona cinzenta está mesmo coberta, com o parâmetro k.

## Por que vale

- A §11b não pode ser lida como resultado do lab sem citar o precedente. A redução da §11b é NP-difícil clássica, e a de Jerrum–Meeks é parametrizada; podem ser afirmações diferentes, e só a leitura decide.
- É o defeito de processo da `AGENTS.md` §2.13: a busca externa veio depois do primeiro experimento.

## Custo estimado

Uma leitura de artigo (Teorema 3.5 e definições), menos de uma sessão.

## Critério de morte

Se o Teorema 3.5, lido, não cobrir propriedades definidas por um intervalo só, ou exigir hipótese que a zona cinzenta não cumpre, a OP fecha sem mudar a §11b além de uma nota.

## Busca de duplicata

WebSearch padrão, 2026-12-03: "induced subgraphs with given number of edges counting … Jerrum Meeks". Achou arXiv:1310.6524 e arXiv:1410.3375 (paridade do número de arestas). O lab não cita nenhum dos dois antes da §12: `grep -l -E "1310\.6524|Jerrum|Meeks" research/labs/clique-maximo-espacos/*.md` (GNU grep 3.0) achou 0 de 148 arquivos `.md`; o controle positivo `grep -l -E "Hoede"` na mesma raiz achou 12. Rodado em 2026-12-03, antes de a §12 ser escrita.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
