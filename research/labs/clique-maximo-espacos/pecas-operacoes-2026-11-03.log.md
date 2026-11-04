---
id: research.historico.labs-clique-maximo-espacos-pecas-operacoes-2026-11-03
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/pecas-operacoes-2026-11-03.md
criado_em: 2026-11-03
atualizado_em: 2026-11-03
---

# Histórico — pecas-operacoes-2026-11-03.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-11-03 | arquiteto | ordem do dono em chat, 2026-11-03 | criacao | pedido do Guilherme: forca bruta sobre pecas (11) x codificacoes (4) x agregacoes (8) x leituras (mod, Omega, mmc, mdc...) para ver qual da omega; so o controle (cliques maximais) saiu consistente; melhor peca barata e 'ligada a uma aresta' com 0.03% de erro; saida de experimentos/pecas-operacoes-forca-bruta.js | 26fa12074b3a |
| 2 | 2026-11-03 | arquiteto | ordem do dono em chat, 2026-11-03 | correcao | a quantidade de amostras por tamanho vinha sem fonte; passa a citar o total da saida e marca o argumento do comando como relato | d95526ffaa49 |
| 3 | 2026-11-03 | arquiteto | ordem do dono em chat, 2026-11-03 | extensao | pedido do Guilherme: testar 'ligada a uma aresta' em todos os grafos de 7 vertices; o 0.03% de n=6 era decoreba (1.736% em n=7); 'maior peca que e clique' e piso com 0.065% de erro e falha no octaedro; saida de experimentos/ligada-aresta-n7.js | e782e816e576 |
| 4 | 2026-11-03 | arquiteto | ordem do dono em chat, 2026-11-03 | extensao | pedido do Guilherme: testar 'maior peca que e clique' em 8 a 11 vertices; erro (cl<omega) cresce com n, ~dobra por vertice a p=1/2 e chega a 8.6% em grafo denso de 11v; corrige o 0.065% de n=7, que era erro de tabela e nao cl<omega (real 0.0871%); saida de experimentos/maior-peca-clique.js | ba4aad454007 |
| 5 | 2026-11-03 | arquiteto | ordem do dono em chat, 2026-11-03 | correcao | intervalo da densidade sorteada vinha sem fonte; passa a apontar para o cabecalho do script | 3f1722e96e1a |
| 6 | 2026-11-03 | arquiteto | ordem do dono em chat, 2026-11-03 | extensao | pergunta do Guilherme: o erro e previsivel? razao nao constante (1.63-1.95), modelos de probabilidade erram por 8x a centenas de vezes; falhas dependem da paridade do numero de cliques maximos (hipotese: gemeos trocaveis); saida de experimentos/erro-peca-clique-modelo.js | a87e4abd49f0 |
| 7 | 2026-11-03 | arquiteto | ordem do dono em chat, 2026-11-03 | extensao | pedido do Guilherme: testar se toda falha vem de gemeos trocaveis; vale em n=7 (100%), cai a partir de n=9 (falha com um so clique maximo, sem troca); gemeos falsos explicam 16.57% em n=11; saida de experimentos/gemeos-trocaveis.js | bc5a2b67eecb |
| 8 | 2026-11-03 | arquiteto | ordem do dono em chat, 2026-11-03 | extensao | pedido do Guilherme: analisar falhas sem gemeos; deducao falha <=> rastros de fora cobrem todos os pares de cada clique maximo; classes GEMEO, so TROCA e NENHUM (rastros pequenos), a ultima cresce 4->78->347 de n=9 a 11; saida de experimentos/falhas-sem-gemeos.js | 478ddd188b13 |
| 9 | 2026-11-03 | arquiteto | ordem do dono em chat, 2026-11-03 | extensao | pedido do Guilherme: atacar a falha de todos os lados; 5 ataques (tri, descasca, profundidade, teto, certificado) medidos em erro e passos no pior caso; descasca sem erro em sorteio e busca adversaria, derrubado por contraexemplo montado (48 vertices, omega=6, descasca=5); nenhum exato bate o BK com pivo no maximo de passos; saidas de atacar-falha-peca.js, descasca-adversario.js, descasca-contraexemplo.js | 48b58e63cc37 |
| 10 | 2026-11-03 | arquiteto | ordem do dono em chat, 2026-11-03 | extensao | pedido do Guilherme: testar o teto como poda dentro do BK; corta mais nos que a poda por cores, mas custa ate 30x mais passos no maximo (n=30 denso 160724 vs 5251); poda por cores (conhecida) vence de n=20 em diante; saida de experimentos/bk-poda-teto.js | 622e74f2e5ae |
