---
id: research.labs.clique-maximo-espacos.experimentos.cliques-duas-cores.sidecar
tipo_documento: evidencia.codigo
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-10-29
atualizado_em: 2026-10-29
alvo: research/labs/clique-maximo-espacos/experimentos/cliques-duas-cores.html
---

# Página de cliques em duas cores

Ferramenta interativa pedida pelo Guilherme em 2026-10-29. Publicada como artifact privado em
`https://claude.ai/artifact/UkvVYnKLgSBN9JPzE4CafY`; a cópia desta pasta é a **versão 27**.

## O que a página tem

**Aba "Duas cores".** Grafo completo com arestas azuis e vermelhas, cliques de cada cor lado a lado,
efeito de trocar a cor de uma aresta, e busca tabu ("Otimizar") que minimiza o maior clique
monocromático. Abaixo, a **árvore de janelas**, desenho do Guilherme:

- cada nó é uma fileira de vértices seguidos {s+1, …, s+m};
- o filho da esquerda tira o último vértice, o da direita tira o primeiro;
- a linha do nó são os cliques de uma cor só da fileira, por tamanho, deslocados s casas
  (no K5: 1 5 10 10 5 1 → 1 4 6 4 1 0 + 0 1 4 6 4 1);
- a mesma fileira chega por C(d,s) caminhos, então é desenhada uma vez só (vira um triângulo)
  e mostra "×C(d,s)";
- o número no nó é um identificador sequencial do clique: arestas primeiro, com o combToIndex
  (0 … C(n,2)−1), depois triângulos, e assim por diante;
- entre duas fileiras vizinhas da mesma linha há uma **ligação de união**, com o número da aresta
  {s+1, s+m+1} que junta as duas no pai.

No grafo de duas cores a soma das filhas pode não fechar com o pai; a página marca esses nós com
borda grossa.

**Aba "Dobra 2ⁿ".** Colunas de bolinhas por tamanho de clique na ordem do combToIndex, com as
divisórias das cópias até chegar na aresta.

## Cópia e testes

Bytes idênticos à cópia do scratchpad da sessão (sha256
`fe9dfe446ae63f5d3852e768f0f3978e3a6ba98c37951682ff7c8b88028071cb`, conferido por `sha256sum` nos dois
arquivos). Testes, nesta pasta:

- `node teste-otimizar.js cliques-duas-cores.html`: a busca tabu contra força bruta, n = 5 a 16.
- `node teste-arvore-janelas.js cliques-duas-cores.html`: no K_n completo, n = 3 a 10, confere soma
  das filhas, índice sem repetição e igual à contagem lexicográfica, e que arestas da última linha
  mais ligações cobrem as C(n,2) arestas, cada uma uma vez. Saída em 2026-10-29: `PASSOU` nos 6 valores
  de n.

Contexto e resultados: [[research/labs/clique-maximo-espacos/relatorio-2026-10-29.md]].
