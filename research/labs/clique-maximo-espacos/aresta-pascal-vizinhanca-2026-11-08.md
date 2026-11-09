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

## 6. Próximos passos sugeridos

1. Provar o "só se" do §2 para ciclos induzidos de comprimento ≥ 5.
2. Medir, em grafos maiores, o número de ruins de uma completação cordal barata (por ordem de eliminação), e
   ver como ele cresce com n e p.
3. Ver se as arestas ruins também se encaixam em Pascal depois de uma volta de recursão (número de dois níveis).
