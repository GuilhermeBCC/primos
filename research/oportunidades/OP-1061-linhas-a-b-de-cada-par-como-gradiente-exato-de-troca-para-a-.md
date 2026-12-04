---
id: OP-1061
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: research/labs/clique-maximo-espacos/aresta-dois-lados-pascal-2026-12-03.md §3d, §3e, §5
destino: lab
papel_alvo: planejador
criado_em: 2026-12-03
atualizado_em: 2026-12-03
---

# OP-1061 — Linhas A/B de cada par como gradiente exato de troca para a multiplicidade de Ramsey de K_4 (aberta entre 0.0287 e ~0.0303, NAO LIDO); Paley(29) estavel por troca em K_3..K_5

## Oportunidade

As linhas A (cliques nos vizinhos comuns) e B (independentes nos nao-vizinhos comuns) de cada par dao, para todo nivel k de uma vez, a variacao exata de c_k + i_k ao trocar o par; uma busca guiada por elas acha, para algum n entre 18 e 30, uma 2-coloracao com menos K_4 monocromaticos que a melhor publicada para aquele n.

## Por que vale

A multiplicidade de Ramsey de K_4 e aberta (constante entre 0.0287 e cerca de 0.0303, [NAO LIDO — so resultados de busca], arXiv:1207.4714 e arXiv:2206.04036). Em aresta-dois-lados-pascal-2026-12-03.md §3e a descida gulosa de um par chegou ao minimo de Goodman (168 em n=18) mas parou em 21.2 K_4 monocromaticos em n=18, contra 9 conhecido [NAO LIDO]; o gradiente multinivel e Paley(29) estavel por troca em K_3..K_5 (§3d) sao os pontos de partida. Sem a OP, a ponte entre o lab de clique e um numero publicado aberto se perde.

## Custo estimado

Leitura de Parczyk-Pokutta-Spiegel-Szabo (texto completo) e da tabela de valores por n antes de qualquer experimento (AGENTS.md §2.13); depois, busca local com o script existente, segundos por grafo ate n=30. Caro: ir alem de n=31 pede mascara maior, e mover a constante assintotica pede blow-up/flag algebras, fora do que o lab tem.

## Critério de morte

Falha se, depois de ler a fonte, a busca guiada pelas linhas A/B nao igualar o melhor valor publicado em nenhum n testado de 18 a 30, ou se a fonte ja usar o mesmo gradiente de troca.

## Busca de duplicata

grep -l -i -E "ramsey multiplicity|multiplicidade de ramsey|thomason|K_4 monocrom" em research/oportunidades/*.md (GNU grep 3.0, 2122 arquivos .md na pasta pelo ls desta sessao): so a propria OP-1061. Controle positivo: "goodman" acha 1 arquivo (OP-972). No lab de clique, Goodman so aparece como controle (relatorio-2026-10-29 §1, binomio-paley).

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
