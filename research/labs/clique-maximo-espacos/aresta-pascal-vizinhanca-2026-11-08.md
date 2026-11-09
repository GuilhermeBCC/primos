---
id: research.labs.clique-maximo-espacos.aresta-pascal-vizinhanca-2026-11-08
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-08
atualizado_em: 2026-11-08
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# O número da aresta é a vizinhança comum dela, e em grafo cordal é uma linha de Pascal

**Autor intelectual:** Guilherme Farias Lima. Perguntas dele: "encontrar algo novo na relação do número da
aresta com o resultado final do clique" e "o que pode ser guardado no número da aresta, até onde conseguimos
usá-lo para revelar a lista de cliques final". A linha é a do §3d de
[[research/labs/clique-maximo-espacos/remocao-ordem-2026-11-08.md]]. O agente (arquiteto, em chat) formulou os
testes e mediu.

**Estado:** exploratório, sem parecer de `revisor-critico` nem de `revisor-integrador` (`AGENTS.md` §2.5).
Script: `experimentos/aresta-pascal-vizinhanca.js`. C(G) é o polinômio de cliques: o coeficiente de x^k é o
número de cliques com k vértices, contando a vazia.

## 1. A identidade (provada)

**Proposição.** Para toda aresta uv de G: C(G) − C(G − uv) = x² · C(G[N(u) ∩ N(v)]).

*Demonstração.* Tirar uv destrói exatamente as cliques que contêm u e v. Cada uma delas é {u, v} ∪ K, onde K é
uma clique dentro de N(u) ∩ N(v). A correspondência é um para um, e o tamanho sobe 2. ∎

**Telescópio.** Saindo de K_n, onde C(K_n) = (1 + x)^n é a linha n de Pascal, e tirando as arestas uma a uma
em qualquer ordem:

  C(G) = (1 + x)^n − Σ_t x² · C(vizinhança comum da t-ésima aresta, no grafo daquele momento).

Então **o número que a aresta guarda é o polinômio da vizinhança comum dela no momento em que sai**. Ele vale
para qualquer grafo e qualquer ordem, e a lista final sai dele inteira.

Conferência (`node aresta-pascal-vizinhanca.js identidade`):

- `certa em 2144 de 2144 arestas` (n = 2..12);
- telescópio `certo em 132 de 132 grafos`, cada um numa ordem aleatória.

**O papel da ordem.** O §1 da nota de remoção mediu que a ordem não muda o resultado final. Aqui ela muda o
**número de cada aresta**: a mesma aresta guarda polinômios diferentes conforme o que já saiu antes. A soma não
muda.

## 2. Quando o número vira um inteiro só: grafos cordais

Se a vizinhança comum é uma clique com c vértices, o número da aresta é x²(1 + x)^c: uma linha de Pascal
deslocada, e basta guardar o inteiro **c**. Chame de **ordem de Pascal** uma ordem de retirada em que isso vale
para toda aresta. Com ela:

  C(G) = (1 + x)^n − Σ_e x² (1 + x)^(c_e),

e a lista por tamanho e o ω (o grau) saem só de inteiros e linhas de Pascal.

**Resultado** (`node aresta-pascal-vizinhanca.js pascal`; busca exata sobre todas as ordens):

| n | grafos rotulados | cordais | (ordem de Pascal existe) = (cordal) |
|---|--:|--:|--:|
| 4 | 64 | 61 | 64 de 64 |
| 5 | 1024 | 822 | 1024 de 1024 |
| 6 | 32768 | 18154 | 32768 de 32768 |

(n = 1, 2, 3 também em todos os grafos.)

[hipotese] **A ordem de Pascal existe se e só se G é cordal**, isto é, se todo ciclo com 4 ou mais vértices tem
um atalho. Ela está conferida em todos os grafos rotulados com n ≤ 6, mas não está provada. O meio "só se" tem
um argumento no caso C4 induzido a–b–c–d: b e d continuam na vizinhança comum de a e c, então ac só sai depois
que bd sai; pelo mesmo motivo, bd só sai depois de ac. Nenhuma das duas sai primeiro. Para ciclos maiores, o
argumento não foi escrito.

**Como achar a ordem.** Um guloso que tira qualquer aresta com vizinhança comum clique trava: chega ao fim em
`299 de 392` cordais aleatórios (n = 4..12). Exigindo também que o grafo continue cordal a cada passo
(`CORDAL=1`), chega ao fim em `392 de 392`, e a soma de Pascal bate com C(G) em `392 de 392`. Que entre grafos
cordais dá para andar uma aresta por vez sem sair da classe é resultado conhecido [relato: de memória, NÃO
LIDO; atribuição não conferida], e a precedência da fórmula de Pascal por arestas não foi buscada.

## 3. Quando não é cordal: quantas arestas precisam de número grande

Chame de **ruim** a aresta cuja vizinhança comum não é clique. O número dela é o polinômio de um grafo menor, e
calculá-lo é o mesmo problema de novo, num grafo menor. Comando: `node aresta-pascal-vizinhanca.js defeito`
(mínimo exato de ruins por busca 0-1; mínimo exato de fill-in, que é o menor número de arestas que deixa G
cordal):

| n | p | não cordais | ruins = fill | ruins < fill | ruins > fill |
|---|---|--:|--:|--:|--:|
| 6 | 0.4 | 20 | 16 | 4 | 0 |
| 7 | 0.4 | 40 | 33 | 7 | 0 |
| 8 | 0.4 | 34 | 24 | 10 | 0 |
| 8 | 0.8 | 40 | 37 | 3 | 0 |

(As 12 linhas estão na saída, e em nenhuma ruins > fill.)

**Proposição condicional.** Se a hipótese do §2 vale no sentido "cordal ⇒ ordem de Pascal", o mínimo de ruins é
no máximo o fill-in mínimo.

*Demonstração.* Seja G′ ⊇ G cordal com f arestas a mais. Na ordem de retirada, tire de K_n até G′ por uma ordem
de Pascal de G′ (zero ruins), e depois tire as f arestas de G′ − G (no máximo f ruins). ∎

## 4. Resposta: o que cabe no número da aresta, e até onde ele revela a lista

1. **Sempre:** o polinômio da vizinhança comum no momento da retirada. Revela a lista inteira, exata. Mas
   calcular esse número é o mesmo problema num grafo menor.
2. **Em grafo cordal, com a ordem certa:** um único inteiro c por aresta. A lista final é a linha n de Pascal
   menos as linhas c deslocadas por 2. Nada de recursão.
3. **Fora disso:** as arestas ruins, no máximo o fill-in (condicional ao §3), guardam polinômios de grafos
   menores. O que falta para a lista é tão grande quanto o grafo está longe de ser cordal.

## 5. Limites

- Hipótese do §2 conferida só até n = 6 (todos os grafos) e em cordais aleatórios até n = 12. Não está provada.
- Fill-in e ruins medidos só até n = 8, e com até 16 não-arestas.
- Para grafos aleatórios grandes, o fill-in não foi medido. Se ele for grande, o item 3 do §4 fica caro
  [juizo].
- Precedência: a identidade do §1 é uma recorrência de remoção de aresta, e é provável que já seja conhecida
  [juizo]. Não foi buscada.

## 5b. Em grafos grandes, quase toda aresta é ruim

Pedido do Guilherme ("Medir ruins em grande"). Script `experimentos/aresta-ruins-grande.js`:

- G′ cordal vem de uma ordem de eliminação, por menor grau ou por menor preenchimento;
- **etapa 1:** de K_n até G′, por ordem de Pascal;
- **etapa 2:** de G′ até G, tirando as F arestas de preenchimento e contando as ruins. Fica a melhor de três
  ordens: inversa, direta e gulosa (a gulosa só com F ≤ 3000).

Conferência: `node aresta-ruins-grande.js conferir` deu `etapa 1 sem ruins em 320 de 320 | telescopio completo =
forca bruta em 320 de 320` (n = 3..12). É mais evidência para o sentido "cordal ⇒ ordem de Pascal" do §2.

Medição: `node aresta-ruins-grande.js medir "20:0.5;20:0.9;40:0.3;40:0.5;40:0.7;40:0.9;60:0.5;60:0.9;100:0.5;100:0.9;150:0.7;200:0.5;200:0.9" <brock200_2> <san200_0.7_1> <p_hat300-1>`
(uma semente; arquivos DIMACS da nota de literatura, §7). M é o número de não-arestas, ou seja, de arestas
tiradas de K_n. Melhor regra por linha:

| grafo | n | M | F | ruins | ruins / M | vizinhança comum das ruins: média | máx |
|---|--:|--:|--:|--:|--:|--:|--:|
| G(20, 0.5) | 20 | 94 | 46 | 46 | 0.489 | 9.0 | 14 |
| G(40, 0.5) | 40 | 392 | 243 | 239 | 0.610 | 19.7 | 29 |
| G(40, 0.9) | 40 | 81 | 67 | 66 | 0.815 | 34.1 | 36 |
| G(60, 0.5) | 60 | 883 | 601 | 601 | 0.681 | 30.8 | 49 |
| G(100, 0.5) | 100 | 2450 | 1989 | 1969 | 0.804 | 54.2 | 84 |
| G(100, 0.9) | 100 | 460 | 416 | 416 | 0.904 | 88.9 | 97 |
| G(200, 0.5) | 200 | 10139 | 9019 | 9019 | 0.890 | 110.3 | 186 |
| G(200, 0.9) | 200 | 2088 | 1995 | 1994 | 0.955 | 177.6 | 193 |
| brock200_2 | 200 | 10024 | 9022 | 9022 | 0.900 | 111.6 | 188 |
| san200_0.7_1 | 200 | 5970 | 5526 | 5526 | 0.926 | 139.7 | 192 |
| p_hat300-1 | 300 | 33917 | 22497 | 22497 | 0.663 | 110.3 | 242 |

(As outras linhas, com as duas regras, estão na saída.)

Leitura:

- **Quase toda aresta de preenchimento sai ruim.** Ruins ficou igual a F, ou poucas abaixo, em todas as linhas.
- **A fração de ruins sobe com n:** em G(n, 0.5), `0.489` (n = 20), `0.610` (40), `0.681` (60), `0.804`
  (100), `0.890` (200).
- **O subproblema quase não encolhe.** A vizinhança comum das ruins tem em média cerca de metade de n em
  G(n, 0.5), e quase n em G(n, 0.9). O número dessas arestas é o polinômio de um grafo quase do tamanho do
  original.
- **Conclusão para esta receita:** em grafos aleatórios e DIMACS desse tamanho, o número de Pascal (um inteiro
  por aresta) cobre de `0.045` (G(200, 0.9)) a `0.337` (p_hat300-1) das arestas tiradas. O resto pede
  recursão em grafos grandes. Não escala [juizo].

O que fica de fora: a vizinhança comum foi medida em G′, que é mais denso que G. Uma ordem que misture as duas
etapas, em vez de passar por um G′ fixo, pode ter menos ruins, porque o mínimo exato do §3 às vezes ficou
abaixo do fill-in. Isso não foi medido em grande. O fill-in de grafos aleatórios densos deve ser grande de
qualquer jeito [relato: de memória, NÃO LIDO].

## 6. Próximos passos sugeridos

1. Provar o "só se" do §2 para ciclos induzidos de comprimento ≥ 5.
2. Medir, em grafos maiores, o número de ruins de uma completação cordal barata (por ordem de eliminação), e
   ver como ele cresce com n e p.
3. Ver se as arestas ruins também se encaixam em Pascal depois de uma volta de recursão (número de dois níveis).
