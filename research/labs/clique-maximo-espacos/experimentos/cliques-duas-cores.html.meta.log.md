---
id: research.historico.labs-clique-maximo-espacos-experimentos-cliques-duas-cores-html-meta
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/experimentos/cliques-duas-cores.html.meta.md
criado_em: 2026-10-29
atualizado_em: 2026-10-29
---

# Histórico — cliques-duas-cores.html.meta.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-10-29 | arquiteto | ordem do dono em chat, 2026-10-29 | criacao | html nao tem onde carregar cabecalho; sidecar declara origem, digest e teste da pagina copiada do scratchpad | abf32a1e5362 |
| 2 | 2026-10-29 | arquiteto | ordem do dono em chat, 2026-10-29 | extensao | copia da pagina estava na versao 3; dono confirmou a arvore de janelas com indice sequencial e ligacoes de uniao (versao 27) e perguntou se estava salva; sidecar ganha digest novo, descricao das abas e o teste teste-arvore-janelas.js | bc2770b402dd |
| 3 | 2026-10-31 | arquiteto | ordem do dono em chat, 2026-10-31 | extensao | arvore de fileiras nao mostra cliques com buraco (K4: 7={1,2,4} e 8={1,3,4}); dono pediu arvore com todos os cliques; versao 28, digest novo e teste teste-arvore-todos.js | 1c834b6e5bbe |
| 4 | 2026-10-31 | arquiteto | ordem do dono em chat, 2026-10-31 | extensao | dono pediu as duas arvores em abas, observou que os triangulos do K4 se ligam dois a dois (6-7 ... 8-9) e sugeriu 3D; versao 29 com abas, ligacoes da mesma linha, aba 3D, digest novo, teste ampliado e posicoes-3d.js | 88898e71f18e |
| 5 | 2026-10-31 | arquiteto | ordem do dono em chat, 2026-10-31 | extensao | dono pediu 3D em formato de cone, nenhuma ligacao na ultima linha e o indice da aresta em toda ligacao a partir dos triangulos; versao 30, digest novo e teste ampliado | 457091f12984 |
| 6 | 2026-10-31 | arquiteto | ordem do dono em chat, 2026-10-31 | extensao | dono viu linhas atravessando os nos (preenchimento azul/vermelho e nos apagados sao translucidos); versao 31 poe disco opaco embaixo de cada no; digest novo | 7b51c1efd4c5 |
| 7 | 2026-10-31 | arquiteto | ordem do dono em chat, 2026-10-31 | extensao | dono pediu que o mouse nao selecione letras e numeros dos desenhos (rotulo K2 ficava selecionado ao clicar); versao 32 com user-select none nos svg; digest novo | 130472314595 |
| 8 | 2026-10-31 | arquiteto | ordem do dono em chat, 2026-10-31 | extensao | dono pediu destacar a selecao inteira e nao so o no; versao 33 acende no, filhos, pais e vizinhos da mesma linha e manda o resto para tras apagado; digest novo e teste ampliado | 03c09e9c760a |
| 9 | 2026-10-31 | arquiteto | ordem do dono em chat, 2026-10-31 | extensao | dono pediu a aba Todos os cliques em 3D como primeira e o site salvo no projeto; versao 34, digest novo | 05c18cfc0b8b |
| 10 | 2026-10-31 | arquiteto | ordem do dono em chat, 2026-10-31 | extensao | versão 35: Guilherme pediu uma caixa por camada K no 3D; desligar apaga os nós da camada e as ligações que tocam neles, mesmo selecionados; teste-arvore-todos.js ganhou a conferência (8), PASSOU nos 17 grafos | 4ad3b7d22a10 |
| 11 | 2026-10-31 | arquiteto | ordem do dono em chat, 2026-10-31 | extensao | versão 36: Guilherme pediu para ver os índices das arestas no grafo completo; número = combToIndex, com caixa para esconder; os 3 testes seguem PASSOU e o K4 foi conferido no navegador | 8bc10975a67c |
| 12 | 2026-11-01 | arquiteto | ordem do dono em chat, 2026-11-01 | extensao | versão 37: Guilherme pediu o 3D na largura toda, sem a rolagem pular ao clicar, e a contagem de arestas que cada camada toca contra o total; teste-arestas-tocadas.js novo, PASSOU em 8184 conjuntos | eede15afde81 |
| 13 | 2026-11-01 | arquiteto | ordem do dono em chat, 2026-11-01 | extensao | versão 38: Guilherme descreveu a conferência por produto de arestas e mod no K4; a página mostra o mod no nó escolhido e teste-arvore-todos.js confere (9), PASSOU nos 17 grafos | ecd794b86a02 |
| 14 | 2026-11-04 | arquiteto | ordem do dono em chat, 2026-11-04 | extensao | versão 39: Guilherme pediu no 3D uma caixa para apagar as ligações do nó escolhido que não formam clique de nível superior; os 3 testes da página seguem PASSOU e a contagem foi conferida no navegador em 18 cliques com n=8 | 024aa122a577 |
