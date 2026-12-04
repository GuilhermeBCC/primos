---
id: research.historico.labs-clique-maximo-espacos-algoritmo-em-construcao
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/algoritmo-em-construcao.md
criado_em: 2026-11-04
atualizado_em: 2026-11-04
---

# Histórico — algoritmo-em-construcao.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-11-04 | arquiteto | ordem do dono em chat, 2026-11-04 | criacao | Guilherme pediu um lugar fixo para o algoritmo em construcao (passada pelas arestas + relacionar ligacoes); registra a parte 1 como O(n^5) por deducao e medida (experimentos/passada-arestas.js 8..40: 0 erros, ligacoes vivas = 10x 5-cliques, p cai para 5) e a parte 2 como aberta | 6cfd6015e741 |
| 2 | 2026-11-04 | arquiteto | ordem do dono em chat, 2026-11-04 | extensao | Guilherme pediu exploratorio da parte 2 com tudo que o lab testou; parte2-exploratorio.js aplica subida, BK em G', nucleos por vertice e por aresta, cores, piso guloso e razao as ligacoes vivas; no denso G'=G (a parte 1 nao tira nada), exatos seguem exponenciais, tetos polinomiais erram ate 4 em G(28,0.9) | ccfca233b1a3 |
| 3 | 2026-11-04 | arquiteto | ordem do dono em chat, 2026-11-04 | extensao | Guilherme perguntou quantos 4-cliques formam um 6-clique; registra a regra m-3 4-cliques do mesmo trecho ligados dois a dois (flor-de-4-cliques.js, 72900/72900) e que as 4 ligacoes do exemplo sao o mesmo 5-clique; dificil segue sendo o clique dentro do trecho | 668f10816015 |
| 4 | 2026-11-04 | arquiteto | ordem do dono em chat, 2026-11-04 | extensao | Guilherme apontou 8 em vez de 3 para o 6-clique em 6v; registra que 8 sao as ligacoes de um 4-clique (necessario, falta a aresta entre os dois de fora) e 3 e o menor grupo que prova; nao era erro, eram duas contagens | 3a838ac30f8f |
| 5 | 2026-11-04 | arquiteto | ordem do dono em chat, 2026-11-04 | extensao | Guilherme observou que em 6v as 8 ligacoes do 49 tem arestas seguidas 1..8; flor-de-4-cliques.js seguidas mostra que falta a aresta 0 ({1,2}: K6 sem ela tem 8/8 vivas e nao e 6-clique) e que em 7 e 8 vertices os numeros pulam | c1057a3339d1 |
| 6 | 2026-11-04 | arquiteto | ordem do dono em chat, 2026-11-04 | extensao | Guilherme pediu analisar por que as ligacoes so saem seguidas em 6v; flor-de-4-cliques.js blocos 6/7 mostra que a primeira nao e seguida, o ultimo 4-clique tem a fita em escada e os pulos sao as arestas fora-fora (C(n-4,2)), as que as ligacoes nao olham | ea352f3f2fd3 |
| 7 | 2026-11-04 | arquiteto | ordem do dono em chat, 2026-11-04 | extensao | Guilherme mandou testar a conferencia entre trechos; trechos-consistencia.js: teto TRECHO exato em 576/576 sorteados com 5-clique, mas erra t-3 na juncao de t C5 (t=4..6) e custa mais que o BK; nao fecha a parte 2; proximo passo registrado (teto com pecas ou nivel 2 dentro do trecho) | 5e4ea2316549 |
| 8 | 2026-11-04 | arquiteto | ordem do dono em chat, 2026-11-04 | extensao | Guilherme mandou seguir com o teto melhor dentro do trecho; trechos-teto-interno.js: PECAS (C5) e NIVEL2 consertam juncoes de C5, mas PECAS erra 1 em juncao de 4 C7 e 4 C-barra-7; TRECHO herda a fraqueza do teto interno; precedencia Sherali-Adams/Lasserre a ler | d3b661319a36 |
| 9 | 2026-11-04 | arquiteto | ordem do dono em chat, 2026-11-04 | extensao | Guilherme pediu salvar a logica dos pulos e uma visualizacao; aponta a pagina fita-ligacoes.html publicada | 2be01d7fe561 |
| 10 | 2026-11-05 | arquiteto | ordem do dono em chat, 2026-11-05 | extensao | Guilherme perguntou quais e quantos 4-cliques formam o 6-clique e como se espalham com 7v; flor-de-4-cliques.js dentro6: sempre 15, no comeco de cada trecho com prefixo em {1..5}, com n-6 zeros no fim do trecho | 6f8ea04ad64b |
| 11 | 2026-11-05 | arquiteto | ordem do dono em chat, 2026-11-05 | extensao | Guilherme pediu o padrao de trechos para o segundo clique; flor-de-4-cliques.js clique N S: 2o clique tem as mesmas contagens por trecho que o 1o, so o ultimo 1 de cada trecho anda; o 3o 6-clique de 7v ja muda as contagens | 61fc02b59b0d |
| 12 | 2026-11-05 | arquiteto | ordem do dono em chat, 2026-11-05 | extensao | ideia do Guilherme de arvore de verificacao do clique menor ao maior; arvore-subida.js le so a fita (4-cliques vivos + ligacoes), exemplo K7 sem {1,2},{5,7} e medicao: visita todos os cliques, corte ajuda mas cresce mais rapido que o BK | 0eb17cf8bd3a |
| 13 | 2026-12-03 | arquiteto | pedido do Guilherme em chat, 2026-12-03 | extensao | A parte 2 não apontava a nota kfloor-parte2-2026-12-03, que mostra que as versões monótonas da subida já têm cota exponencial conhecida; sem o ponteiro, a próxima sessão poderia medir de novo ideias só-monótonas. Acrescenta parágrafo depois do Limite externo. | 2c0441ccc302 |
| 14 | 2026-12-03 | arquiteto | pedido do Guilherme em chat, 2026-12-03 (leitura da OP-1056) | correcao | O ponteiro para kfloor-parte2 citava a cota monótona como NÃO LIDO de memória; depois da leitura da OP-1056 ela está lida (Alon-Boppana 1987, Teorema 3.9), e o marcador passa a apontar a nota de leitura. | 9c7b1191945e |
