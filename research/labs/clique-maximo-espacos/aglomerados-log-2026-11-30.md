---
id: research.labs.clique-maximo-espacos.aglomerados-log-2026-11-30
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-30
atualizado_em: 2026-11-30
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Expansão em aglomerados de log C(G,x): o par de log ζ

**Autor intelectual:** Guilherme Farias Lima. Pedido dele em chat (2026-11-30): *"teste a expansão em aglomerados
de log C(G,x)"*, a terceira rota de [[research/labs/clique-maximo-espacos/quadrados-vs-grafos-2026-11-30.md]] §4,
depois de [[research/labs/clique-maximo-espacos/cromatico-whitney-2026-11-30.md]] e
[[research/labs/clique-maximo-espacos/matriz-arvore-2026-11-30.md]]. O agente (arquiteto, em chat) escreveu o
script, rodou e registrou.

**Estado:** exploratório, sem parecer de `revisor-critico` nem de `revisor-integrador` (`AGENTS.md` §2.5). A expansão
de Mayer/Ursell, a propriedade de sinais alternados e a ligação do raio com a raiz de menor módulo são conhecidas
(Scott & Sokal, arXiv:cond-mat/0309352) `[relato: de memória, corpo NÃO LIDO]`. O lab já tem a raiz de menor módulo
de C(G,x) por outro caminho (memória do projeto: "Raízes reais de cliques", Csikvári Cor. 3.4). Nada aqui é resultado
novo; a nota confere as propriedades e mede quanto custa.

## 1. Fonte

`node experimentos/aglomerados-log.js`, saída em `experimentos/aglomerados-log.saida.txt` (23 s).

> **Nota (2026-12-08, OP-1063).** O gerador do script tem ciclo de período 10466. O grafo G(160, 0.95) daqui repete o
> próprio padrão de arestas. Com mulberry32 em três sementes, os conexos de G(160, 0.95) com k = 2, 3 e 4 ficam
> entre 598 e 708, entre 4221 e 5969 e entre 37975 e 63937. Os desta rodada (660, 5180, 51908) caem dentro das três
> faixas. Detalhe em
> [[research/labs/clique-maximo-espacos/triagem-gerador-op1063-2026-12-07.md]].
C(G,x) = I(H,x), H = complemento de G. log C(G,x) = Σ_k b_k x^k, e o script trabalha com c_k = k·b_k, que é
inteiro (c_k = k·a_k − Σ_{j<k} c_j·a_{k−j}). Todas as contas de U, L e A são exatas (BigInt).

## 2. O dicionário

| log ζ(s) | log C(G,x) |
|---|---|
| Σ_p Σ_m p^(−ms)/m | Σ_k b_k x^k |
| cada termo só depende de um primo p | cada termo só depende de um pedaço conexo pequeno de H |
| primos distintos não interagem | pedaços que não se tocam em H não interagem (o log de um produto é soma) |
| polo em s = 1 | raiz de menor módulo r de C(G,x) |

## 3. O que foi medido

| teste | resultado |
|---|---|
| **U.** b_k pelo log da série = soma de Ursell sobre aglomerados (multiconjuntos de vértices com grafo de incompatibilidade conexo) | 4096/4096 pares (grafo, k) em n = 5, k ≤ 4; também n = 1..4 com k ≤ 5 |
| **L.** localidade: b_k(H) = Σ β_k(S) só sobre S com H[S] conexo e \|S\| ≤ k (β_k por Möbius nos subconjuntos) | 196 608/196 608 pares (grafo, k) em n = 6, k ≤ 6; 4 900 944 termos locais não nulos |
| **A.** sinais alternados, (−1)^(k+1)·c_k ≥ 0 | 458 752/458 752 em n = 6 (k ≤ 14); 20 971 520/20 971 520 em n = 7 (k ≤ 10) |
| **R.** −c_(k+1)/c_k → 1/\|r\| | C5: 3.617886 → 3.618034 = 1/\|r\|; P5: 3.999997 → 4.000000; K3,3: 3.000000 |
| **K.** nº de termos locais (conjuntos conexos de H, tamanho k) contra C(n,k), k = 6 | G(40,0.5): 3030613 / 3838380; G(40,0.9): 21082 / 3838380; G(80,0.9): 1367552 / 300500200; G(160,0.95): 6875387 / 21193254160 |

No R, a bisseção do script errou a raiz do K3,3 (saída: `r = -1011.686148`): lá C = 1 + 6x + 9x² = (1 + 3x)² tem raiz dupla
em −1/3 e não troca de sinal. A razão da série acertou o 3 sozinha. O K mede só **quantos** termos locais existem;
o cálculo de a_k a partir deles (pela exponencial da série) não foi implementado.

## 4. Leitura `[juizo]`

1. **Este é o par certo de log ζ.** Cada coeficiente é uma soma de termos locais, um por pedaço conexo de H de
   tamanho ≤ k (L). Os termos não se cancelam entre si dentro de uma ordem: o sinal de b_k é sempre (−1)^(k+1)
   (A). O raio de convergência é a raiz de menor módulo (R), como o polo de ζ governa log ζ. Nos livres de
   quadrados cada primo é um pedaço de um vértice só; aqui os pedaços crescem com k.
2. **Para k fixo, o custo é o número de pedaços conexos de H, não C(n,k).** No grafo denso (H esparso) a diferença é
   grande: em G(160, 0.95), k = 6, são 6875387 pedaços contra 21193254160 subconjuntos (K). Contar a_k para k fixo
   nesse caso fica perto de n·(e·Δ_H)^(k−1), onde Δ_H é o grau máximo de H `[relato: cota padrão de árvores
   geradoras de conjuntos conexos, de memória]`. É a mesma direção que o lab já viu: o grafo denso é o caso bom.
3. **O clique máximo continua exponencial.** ω é o grau de C(G,x), e a série do log não tem grau: para achar ω é
   preciso ir até k ≈ ω, e o número de pedaços cresce como (e·Δ_H)^k. No grafo denso o ω também é grande, então o
   ganho do item 2 se perde. Em G(40, 0.5) quase todo conjunto de tamanho 6 já é conexo em H (3030613 de 3838380),
   e não sobra ganho nenhum.
4. **Comparação com os três testes anteriores.** Os cliques por k fixo não fatoram; o cromático fatora por blocos
   mas é #P-difícil; as árvores geradoras colapsam num determinante. O log em aglomerados é o único dos quatro em
   que o "produto de Euler" vira soma de termos locais **com sinal garantido**, mas o número de termos é exponencial
   em k. Contar k-conjuntos independentes em grafos de grau limitado é tratável para k fixo (FPT em k e Δ)
   `[relato: de memória, NÃO LIDO]`; é isso que a expansão entrega, e não mais.

## 5. Limites

- U só até n = 5; L até n = 6; A até n = 7 (k ≤ 10).
- R em três grafos; a bisseção do script não trata raiz dupla.
- K é contagem de termos em um grafo por linha, uma semente; o algoritmo de contagem completo não foi escrito nem
  medido.
- Sem revisor.
