---
id: OP-972
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: research/labs/clique-maximo-espacos/fita-pascal-remocao-2026-11-09.md §9d
destino: lab
papel_alvo: agente-cientifico
criado_em: 2026-11-09
atualizado_em: 2026-11-09
---

# OP-972 — Mapeamento da volta: o que o polinômio de cliques (e I8/I9) diz sobre o grafo; precedência da fórmula P^(k)/k! = soma sobre k-cliques de P(N(T))

## Oportunidade

Hipótese do Guilherme: a volta do dicionário (do polinômio para o grafo) tem estrutura mapeável. Em concreto: as fatorações do polinômio de cliques que não vêm de complemento desconexo (4244 até n=8, §9a) e os grafos com garra no complemento com só raízes reais (8124 de 11883, §9a) caem em poucas famílias descritíveis. Falseável: se as famílias forem tantas quanto os casos, não há mapa.

## Por que vale

A volta é problema aberto publicado: "independence equivalent/unique" (arXiv:1810.05317) e raízes reais além de sem-garra (aberto, resumo de busca). Os dados até n=8 já existem no lab (polinomio-dicionario.js). Também fica pendente a precedência da fórmula P^(k)/k! = Σ_{k-cliques T} P(N(T)) para todo k: arXiv:2205.08133 [LIDO — §4–5] só tem k=3 com G conexo e sem K5 e diz não haver fórmula para derivadas altas.

## Custo estimado

Baixo para listar e classificar até n=8 (minutos). Médio para a precedência: Hoede-Li 1994 e a literatura de Taylor do polinômio multivariado não foram lidos pelo corpo.

## Critério de morte

(a) A fórmula de todo k achada publicada em fonte lida pelo corpo: a parte de precedência morre como novidade. (b) As fatorações acidentais e as raízes reais com garra não se agrupam em famílias com descrição menor que a lista: a parte do mapa morre.

## Busca de duplicata

6 buscas web em 2026-11-09 (§9d da nota de origem). Encontrado: derivadas 1 e 2 (Hoede-Li 1994; arXiv:2205.08133), P(-1) (arXiv:1706.00863), irredutível ⇔ conexo no multivariado (Scott-Sokal cond-mat/0309352, Prop. 2.30, só resumo), Chudnovsky-Seymour. Não encontrado: fórmula de todo k; classificação das fatorações acidentais. Relacionada: OP-971 (precedência de I8/I9).

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
