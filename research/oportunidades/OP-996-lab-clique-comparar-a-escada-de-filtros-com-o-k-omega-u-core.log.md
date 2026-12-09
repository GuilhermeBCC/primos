---
id: research.historico.oportunidades-op-996-lab-clique-comparar-a-escada-de-filtros-com-o-k-omega-u-core
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-996-lab-clique-comparar-a-escada-de-filtros-com-o-k-omega-u-core.md
criado_em: 2026-11-24
atualizado_em: 2026-11-24
---

# Histórico — OP-996-lab-clique-comparar-a-escada-de-filtros-com-o-k-omega-u-core.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-11-24 | sistema | research/avaliacoes/arxiv-labs-2026-11-24/varredura.md secao 2; lido so pelo abstract | criacao | achado em research/avaliacoes/arxiv-labs-2026-11-24/varredura.md secao 2; lido so pelo abstract: Lab clique: comparar a escada de filtros com o (k,omega^u)-core/truss de Krpan-Povh (arXiv:2607.11726) | 1d0572fbe244 |
| 2 | 2026-11-24 | arquiteto | pedido do Guilherme em chat, 2026-11-24: buscar no arxiv | extensao | preenche frase, ganho, custo, criterio de morte e busca de duplicata com controle | d470932a91a9 |
| 3 | 2026-11-24 | arquiteto | parecer do subagente revisor (sonnet), 2026-11-24 | correcao | frase e criterio de morte iam alem do abstract ou nao eram mensuraveis; reescritos | 20f65fb298e9 |
| 4 | 2026-11-24 | arquiteto | pedido do Guilherme em chat, 2026-11-24: Sim, ler Krpan-Povh | extensao | nota datada: artigo lido inteiro; a ideia a testar e descascar por teto; codigo publico pede sim do dono para baixar | 0cb41dafa1d7 |
| 5 | 2026-11-24 | arquiteto | parecer do subagente revisor (sonnet), 2026-11-24, sobre a leitura de Krpan-Povh | correcao | a nota anterior propunha testar o que o lab ja faz; a pergunta passa a ser d>0 e structions, com criterio de morte na regua de consultas | b575870e611c |
| 6 | 2026-11-24 | arquiteto | pedido do Guilherme em chat, 2026-11-24: Sim, baixar | extensao | codigo compilado e conferido; teste da OP ainda aberto | e4a07d7741b1 |
| 7 | 2026-11-24 | arquiteto | pedido do Guilherme em chat, 2026-11-24: Sim, rodar nos 70 | extensao | registrar a corrida do código de Krpan-Povh nos 70 grafos: structions certificam 56, incluindo o pior caso do lab; critério de morte por consultas continua sem medir | 2ec1a93ec6a8 |
| 8 | 2026-11-24 | arquiteto | pedido do Guilherme em chat, 2026-11-24: Sim, contar | extensao | structions contadas por consultas baixam o pior caso para 0.0740 do congelado; critério de morte (b) não se cumpriu | ba11a1338236 |
| 9 | 2026-11-24 | arquiteto | revisor subagente, 2026-11-24 | correcao | cobrar a leitura inicial n(n-1)/2 na struction contada (números regenerados); ω comparado em 42, não 43; M215 continua aberta no custo; pior caso congelado é o máximo dos 69 e vale para 70 grafos fixos; propriedade ω-1 sustentada por tests.cpp e força bruta do revisor | 9849a83e139f |
| 10 | 2026-11-26 | arquiteto | pedido do Guilherme em chat, 2026-11-26: finalize o que ficou em aberto | extensao | parte (a) medida (§85): truss d=0 piora o pior caso 4.517x e d=1 nunca age; critério de morte (a) cumpriu-se, (b) não | 4013f84cd972 |
| 11 | 2026-11-26 | arquiteto | revisor subagente, 2026-11-26 | correcao | contador guardado em c85/contador-triangulo.saida.txt (5 grafos, incluindo o pior); referências de linha corrigidas; d=1 'não exercitada' em vez de 'morreu'; E.has(k(u,a)) fora da conta declarado | 4050b461895e |
| 12 | 2026-11-27 | arquiteto | pedido do Guilherme em chat, 2026-11-27: vamos parar | extensao | pedido do Guilherme em chat, 2026-11-27: vamos parar — descida em Z:12:16:5 parada após ~27 h sem saída; congelado segue sem esse grafo | 93e0e71c65c2 |
| 13 | 2026-12-09 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/labs/clique-maximo-espacos/experimentos/krpan-povh/comparar-struction.saida.txt — revisor-integrador-enc-1209-B: node -e 9457280031/127719858276 -> 0.074047 (pior caso de 'struction, senao descida' sobre o pior caso congelado da descida, ambos lidos nas linhas finais de comparar-struction.saida.txt; primeira linha 'bate 70, difere 0'); a regra de aresta d=0 piora o pior caso 4.517x (claims-certas §85 M239) e d=1 recebe 0 arestas vivas (c85/contador-triangulo.saida.txt: 'triangulo 0 testadas'), mesmas consultas que d=0 (M237). Critério de morte corrigido da OP ('nenhum dos dois baixa o pior caso') nao disparou: as structions baixam. Limites declarados: valor vale para os 70 grafos fixos; d=1 foi nao exercitada (sem informacao alem de nao baixar nestes grafos); truss sozinho sem a busca da descida nao medido; congelado e o maximo dos 69 (descida em Z:12:16:5 parada sem contagem). Nao reexecutei comparar-struction.js (pasta ub_improve_results externa); recalculei so a razao. Artefatos produzidos pelo arquiteto em chat, distinto de mim | 6cafb013c038 |
