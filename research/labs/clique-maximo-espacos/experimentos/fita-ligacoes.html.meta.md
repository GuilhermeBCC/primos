---
id: research.labs.clique-maximo-espacos.experimentos.fita-ligacoes.sidecar
tipo_documento: evidencia.codigo
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-04
atualizado_em: 2026-11-04
alvo: research/labs/clique-maximo-espacos/experimentos/fita-ligacoes.html
---

# Página "Fita das Ligações"

Visualização pedida pelo Guilherme em 2026-11-04 ("monte uma visualização para que eu possa entender de
maneira visual") para a lógica dos pulos registrada em
[[research/labs/clique-maximo-espacos/algoritmo-em-construcao.md]].

Publicada como artifact privado em `https://claude.ai/artifact/JttjvYEXDi9Sujf3vBcCJ4`. A cópia desta pasta é a
versão 2.

A versão 2 (pedido do Guilherme, 2026-11-05: "põe na página") acrescenta:
- clique numa aresta, no grafo ou na fita, tira a aresta ou a põe de volta;
- botões "grafo completo", "exemplo: sem {1,2} e {5,7}" e "sortear arestas";
- o cartão **Árvore de subida**, com a mesma regra de `experimentos/arvore-subida.js`: raízes = 4-cliques
  vivos, filho = S + v lido só da fita, ★ no maior clique, contagens de nós e leituras. Clicar num 4-clique da
  árvore o mostra como P.

Conferido no navegador em 2026-11-05:
- o exemplo deu 16 raízes, 20 nós, maior clique 5 e 37 leituras, igual a `node arvore-subida.js exemplo`;
- K6 completo deu 22 nós e maior clique 6;
- K6 sem a aresta 14 deu 9 raízes, 11 nós e maior clique 5.

## O que a página tem

- O usuário escolhe o número de vértices (6 a 10) e um 4-clique P. Os botões levam ao primeiro, ao último, ao
  anterior e ao próximo. O número de cada 4-clique é o mesmo da página Cliques em Duas Cores (base
  `C(n,2) + C(n,3)`).
- **O grafo:** os vértices de P ficam em amarelo. Cada aresta tem a cor do seu tipo: d (dentro de P), L (ligação,
  1 vértice dentro e 1 fora) e f (fora-fora, tracejada).
- **A fita por linha:** linha `a` = arestas `{a,b}` com `b > a`, cada célula com o número da aresta e o tipo.
- **A fita inteira:** as mesmas células numa fila só, e a fita em letras (`fLLLL|LLLL|ddd|dd|d|`).
- **Contagens:** d, L = `4·(n−4)`, f = `C(n−4,2)`, total `C(n,2)`, quantos blocos de L seguidos, e a lista dos
  pulos.
- Passar o mouse numa aresta ou numa célula acende a mesma aresta nos três lugares.

## Conferência

No navegador (2026-11-04), a fita em letras e a contagem de blocos bateram com
`node flor-de-4-cliques.js blocos 6` e `blocos 7`:
- 6 vértices: último `fLLLL|LLLL|ddd|dd|d|` (1 bloco), primeiro `dddLL|ddLL|dLL|LL|f|` (3 blocos);
- 7 vértices: último `ffLLLL|fLLLL|LLLL|ddd|dd|d|` (2 blocos), primeiro em 3 blocos.
