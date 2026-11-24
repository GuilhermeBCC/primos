---
id: OP-996
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: research/avaliacoes/arxiv-labs-2026-11-24/varredura.md secao 2; lido so pelo abstract
destino: lab
papel_alvo: agente-cientifico
criado_em: 2026-11-24
atualizado_em: 2026-11-24
---

# OP-996 — Lab clique: comparar a escada de filtros com o (k,omega^u)-core/truss de Krpan-Povh (arXiv:2607.11726)

## Oportunidade

Ler o corpo de arXiv:2607.11726 (Krpan e Povh) decide se a escada de filtros do lab, com teto, já é o (k,omega^u)-core/truss deles; a comparação também ajuda o critério "superada" do lab, que fala da nucleus decomposition de Sariyüce 2015. [LIDO — abstract]

## Por que vale

Fecha ou mantém aberta a precedência da linha mais antiga do lab. Sem isso, o lab pode medir de novo algo publicado.

## Custo estimado

Horas: ler um artigo e comparar com `comparacao-niveis-2026-10-29.md` e `camada-de-bits-2026-11-02.md`.

## Critério de morte

Morre se, nos grafos de `comparacao-niveis-2026-10-29.md`, o (k,omega^u)-truss deles não der teto menor que o melhor teto do lab (NUCLEO5/ARESTA5) em nenhum grafo.

## Busca de duplicata

`grep -rlE "Krpan|Povh" research/labs fontes-legadas/labs`: 0 arquivos. Controle `Paley`: 35 em research/labs.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## Nota datada (2026-11-24): artigo lido no texto completo

Leitura em [[research/labs/clique-maximo-espacos/literatura-krpan-povh-2026-11-24.md]]. O que ela muda nesta OP:
a ideia a testar é **descascar pelo teto da vizinhança comum** em vez de pela contagem de cliques (NUCLEO5/ARESTA5).
O código dos autores é público; usá-lo pede baixar o repositório, o que precisa do sim do Guilherme. O critério de
morte continua o mesmo e não foi medido.

## Correção datada (2026-11-24, mesmo dia): a nota acima errou

O lab **já** descasca pelo teto da vizinhança (`claims-certas-2026-11-03.md` l. 1269) e já tem a escada que desce
(l. 1640–1644). O artigo, de 2026-07-13, tem **precedência** sobre essas duas peças. A pergunta desta OP passa a ser:
o truss com clique testemunha d > 0 e as structions baixam o pior caso de consultas da descida do lab nos 70 grafos
da §79? Critério de morte: nenhum dos dois baixa o pior caso, na régua de consultas da §74.

## Nota datada (2026-11-24): código compilado

O código dos autores compila aqui sem Boost e sem MOSEK, pela receita em
`research/labs/clique-maximo-espacos/experimentos/krpan-povh/compilar.sh`. O controle em C125-9 bate com o registro
deles. O teste desta OP ainda não foi feito: falta converter os grafos da §79 e contar consultas na régua da §74.
