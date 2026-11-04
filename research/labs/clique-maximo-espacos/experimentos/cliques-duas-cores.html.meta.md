---
id: research.labs.clique-maximo-espacos.experimentos.cliques-duas-cores.sidecar
tipo_documento: evidencia.codigo
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-10-29
atualizado_em: 2026-11-04
alvo: research/labs/clique-maximo-espacos/experimentos/cliques-duas-cores.html
---

# Página de cliques em duas cores

Ferramenta interativa pedida pelo Guilherme em 2026-10-29. Publicada como artifact privado em
`https://claude.ai/artifact/UkvVYnKLgSBN9JPzE4CafY`; a cópia desta pasta é a **versão 39**. A 39 (pedido do Guilherme, 2026-11-04) põe no 3D a caixa "só ligações que formam clique maior": com um nó escolhido, apaga as ligações da mesma linha dele cujo pai (os dois juntos) não é clique de uma cor só; o título diz quantas formam clique maior e quantas foram apagadas. Conferido no navegador com 8 vértices: nos 18 cliques de 3 a 7 vértices, a contagem bateu com a feita à mão a partir das cores dos pais, e sobraram na tela só as ligações contadas. A 38 mostra, no nó escolhido da árvore de todos os cliques (e do 3D), a
conferência por mod da ideia do Guilherme: cada aresta vale um primo na ordem do índice, cada cor vale o produto
dos primos das suas arestas, o clique cheio vale o produto dos primos das arestas dele, e resto 0 quer dizer que o
clique existe naquela cor (exemplo do K₄ em `node exemplo-k4-mod.js`). A 37 (pedido do Guilherme, 2026-11-01) faz o 3D ocupar a largura toda
(o quadro segue a largura disponível, com altura até 80% da janela), segura a rolagem quando se clica num desenho
(o texto de cima muda de altura e empurrava a página) e põe embaixo do 3D a tabela das **arestas que cada camada
toca**: num K_n, um clique de k vértices toca as C(k,2) arestas de dentro e as k(n−k) que ligam ele ao resto, e
sobra o clique dos n − k vértices de fora, com C(n−k,2) arestas. O nó escolhido também diz quantas toca. A 36 mostra no grafo completo o número de cada aresta (combToIndex, o
mesmo das árvores), com a caixa "número das arestas" para esconder; conferido no navegador com o K₄: 6 números,
{1,2} = 0 … {3,4} = 5, e os dois diâmetros sem sobrepor. A 35 põe no 3D uma caixa por camada (K_n … K₂, pedido do
Guilherme): caixa desligada apaga os nós daquela camada e todas as ligações que tocam neles, mesmo os da seleção, e
a escala passa a caber só nas camadas ligadas. A 34 só põe a aba "Todos os cliques em 3D" em primeiro lugar, aberta ao
carregar. A 31 só pôs um disco opaco embaixo de cada nó das abas "todos" e 3D,
para as linhas ficarem atrás e não aparecerem dentro dos nós. A 32 só impede que o mouse selecione as letras e
os números dos desenhos. A 33 destaca a seleção inteira (pedido do Guilherme): escolhido um nó, ficam acesos
ele, os filhos, os pais e os vizinhos da mesma linha, com as ligações entre eles; o resto vai para trás e fica
apagado (no 3D, também menor).

## O que a página tem

**Aba "Duas cores".** Grafo completo com arestas azuis e vermelhas, cliques de cada cor lado a lado,
efeito de trocar a cor de uma aresta, e busca tabu ("Otimizar") que minimiza o maior clique
monocromático. Abaixo, três abas de árvore (desde a versão 29). A primeira é a **árvore de janelas**,
desenho do Guilherme:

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

A segunda aba é a **árvore de todos os cliques** (pedida em 2026-10-31). A árvore de fileiras só tem
vértices seguidos, então no K4 os triângulos 7 = {1,2,4} e 8 = {1,3,4} não aparecem. Na árvore nova:

- a linha K_m tem os C(n,m) conjuntos de m vértices, com o mesmo índice sequencial;
- cada nó liga nos filhos que tiram um vértice qualquer;
- nó colorido é clique de uma cor só, e nó apagado desce;
- a primeira linha, de cima para baixo, com nó colorido é a do maior clique de uma cor;
- **ligações da mesma linha** (versão 29, observação do Guilherme sobre o K4: "existe pelo menos uma aresta
  que liga 6-7, 6-8, 6-9, 7-8, 7-9, 8-9"): dois nós que trocam um vértice a por b se juntam no pai pela
  aresta {a,b}; o arco mostra o número dessa aresta. São as ligações de união da árvore de janelas,
  generalizadas para qualquer troca. Desde a versão 30, a pedido do Guilherme: só existem da linha dos
  triângulos para cima (na última linha os nós já são as arestas), e toda ligação mostra o número da sua
  aresta, não só as do nó escolhido;
- é desenhada até K8.

A terceira aba é **todos os cliques em 3D**: os mesmos nós, cada linha num andar, girados com o mouse. Dois
formatos:

- **cone** (padrão desde a versão 30, pedido do Guilherme): o K_n na ponta, e cada linha é um anel de raio
  proporcional à profundidade, com os nós na ordem do índice;
- **soma das direções**: o nó fica na soma das direções 3D dos seus vértices (tabela U3, gerada por
  `node posicoes-3d.js`).

As mesmas regras das ligações valem no 3D.

**Aba "Dobra 2ⁿ".** Colunas de bolinhas por tamanho de clique na ordem do combToIndex, com as
divisórias das cópias até chegar na aresta.

## Cópia e testes

Bytes idênticos à cópia do scratchpad da sessão (sha256
`4b9b4e6e819df8c22855bca6ba4c1feb376b61c82ec52a92fd49da1d54678d56`, conferido por `sha256sum` nos dois
arquivos em 2026-10-31). Testes, nesta pasta:

- `node teste-otimizar.js cliques-duas-cores.html`: a busca tabu contra força bruta, n = 5 a 16.
- `node teste-arvore-janelas.js cliques-duas-cores.html`: no K_n completo, n = 3 a 10, confere soma
  das filhas, índice sem repetição e igual à contagem lexicográfica, e que arestas da última linha
  mais ligações cobrem as C(n,2) arestas, cada uma uma vez. Saída em 2026-10-29: `PASSOU` nos 6 valores
  de n.
- `node teste-arvore-todos.js cliques-duas-cores.html`: na árvore de todos os cliques, n = 4 a 8 (completos
  e de duas cores ao acaso), confere C(n,m) nós por linha, índices 0 … 2^n − n − 2 sem repetir e iguais à
  contagem lexicográfica, m ligações por nó, e que a primeira linha com clique de uma cor tem o tamanho
  max(ω azul, ω vermelho) da força bruta. Desde a versão 29 confere também as ligações da mesma linha
  (m·(n−m) por nó; aresta = par trocado; na linha K_m cada aresta aparece C(n−2, m−1) vezes) e a menor
  distância 3D entre dois nós (maior que 0,3). Desde a versão 30: nenhuma ligação na última linha, um
  número de aresta por ligação desenhada, e a distância 3D nos dois formatos. Desde a versão 33: escolhido um
  nó de 3 vértices, ficam apagados todos menos ele, os 3 filhos, os n−3 pais e os 3·(n−3) vizinhos. Desde a versão 35: com esse nó escolhido e a caixa K₃ desligada, o 3D
  não tem nó de 3 vértices nem ligação que toque neles, e há n − 1 caixas. Desde a versão 38: em todo nó, o resto
  do mod é 0 exatamente na cor em que o nó é clique. Saída em
  2026-10-31: `PASSOU` nos 17 grafos.
- `node teste-arestas-tocadas.js cliques-duas-cores.html`: para n = 3 a 12 e todos os 2^n conjuntos de vértices,
  confere que a contagem da página bate com a contagem aresta por aresta, que toca = C(k,2) + k(n−k) e sobra =
  C(n−k,2), e os exemplos do Guilherme (K6 e K7); imprime a tabela de n = 4 a 12. Saída em 2026-11-01: 8184
  conjuntos iguais, `PASSOU`.
- `node posicoes-3d.js`: regenera a tabela U3 do 3D; a última linha da saída é igual à tabela da página
  (conferido em 2026-10-31).

Contexto e resultados: [[research/labs/clique-maximo-espacos/relatorio-2026-10-29.md]].
