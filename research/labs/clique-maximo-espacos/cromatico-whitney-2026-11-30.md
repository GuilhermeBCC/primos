---
id: research.labs.clique-maximo-espacos.cromatico-whitney-2026-11-30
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

# Polinômio cromático pela fórmula de Whitney, como par de 1/ζ(2)

**Autor intelectual:** Guilherme Farias Lima. Pedido dele em chat (2026-11-30): *"teste o polinômio cromático pela
fórmula de Whitney"*, depois de [[research/labs/clique-maximo-espacos/quadrados-vs-grafos-2026-11-30.md]] §4 apontar
essa rota. O agente (arquiteto, em chat) escreveu o script, rodou e registrou.

**Estado:** exploratório, sem parecer de `revisor-critico` nem de `revisor-integrador` (`AGENTS.md` §2.5). Os
teoremas conferidos aqui são clássicos `[NÃO LIDO — de memória]`: fórmula de Whitney (1932), P(G,−1) e orientações
acíclicas (Stanley 1973), fatoração por blocos. Nada aqui é resultado novo; o que a nota acrescenta é o dicionário
com os livres de quadrados e a comparação com os cliques do lab.

## 1. Fonte

`node experimentos/cromatico-whitney.js 6 7`, saída em `experimentos/cromatico-whitney.saida.txt` (cerca de 80 s).
Whitney e cancelamento: todos os grafos rotulados com n ≤ 6 (32 768 em n = 6). Floresta, blocos e 2-conexos: todos
com n ≤ 7 (2 097 152). Independência: todos os F ⊆ E(K_n), n ≤ 5, com x = 3, por força bruta nas colorações.
A contagem de referência de P(G,x) é independente da fórmula de Whitney: P = Σ_k p_k·(x)_k, com p_k = partições
dos vértices em k conjuntos independentes.

## 2. O dicionário

| livres de quadrados | polinômio cromático |
|---|---|
| inteiro sorteado em 1..N | coloração sorteada dos n vértices com x cores (x^n) |
| proibição "p² divide n" | "a aresta e é monocromática" |
| peso 1/p² | 1/x |
| livre de quadrados | coloração própria |
| interseção 1/(p₁⋯p_j)² | x^(c(F) − n) = x^(−posto(F)) |
| Π_p (1 − 1/p²) | x^n·(1 − 1/x)^m, só para florestas |
| "primo" | bloco (componente 2-conexo) |

## 3. O que foi medido

| teste | resultado |
|---|---|
| **W.** Whitney Σ_F (−1)^\|F\| x^c(F) contra a contagem por partições | igual em todos os grafos, n = 2..6 (32 768/32 768 em n = 6) |
| **I.** colorações com F inteiro monocromático = x^c(F) | 1024/1024 F em K_5, x = 3 |
| **I.** essa contagem é o produto x^n·(1/x)^\|F\| | em **todas** as florestas (291/291 em K_5) e em **nenhum** F com ciclo (0/733) |
| **E.** P(G,x) = x^(n−m)(x−1)^m, o "produto de Euler" | exatamente nas florestas: 36 961 grafos em n = 7, todos florestas, e todas as florestas |
| **B.** P(G,x) = x^c(G)·Π_blocos P(B,x)/x | 2 097 152/2 097 152 em n = 7 |
| **N.** Σ_j \|w_j\| = \|P(G,−1)\| (orientações acíclicas) | 32 768/32 768 em n = 6 |
| **N.** fração de termos que sobra após o cancelamento, Σ\|w_j\|/2^m, média | 1,00 → 0,96 → 0,88 → 0,73 → 0,54 (n = 2..6) |
| mesma medida nos cliques, Σ\|c_t\|/2^m̄ sobre as não-arestas | 1,00 → 0,79 → 0,49 → 0,22 (n = 3..6) |
| **D.** conexos que são 2-conexos (um "primo" só) | 0,25 → 0,26 → 0,33 → 0,43 → 0,54 (n = 3..7) |

## 4. Leitura `[juizo]`

1. **O cromático é um par mais fiel que os cliques.** O universo é uniforme (todas as x^n colorações), cada
   proibição tem peso fixo 1/x, e a interseção é x^(−posto(F)), uma fórmula que se calcula só olhando F, como
   1/d². Os cliques têm universo de tamanho fixo k, e por isso nem não-arestas disjuntas são independentes
   (`quadrados-vs-grafos` §2, linha B).
2. **A independência falha exatamente nos ciclos.** As proibições de um F são independentes se e só se F é floresta
   (I); o produto de Euler vale se e só se o grafo é floresta (E). Nos inteiros todas as proibições são
   independentes, e o grafo correspondente seria uma floresta. Cada ciclo cria a dependência que nos inteiros não
   existe: com todas as arestas de um ciclo menos uma monocromáticas, a última também é.
3. **Os "primos" são os blocos** (B), e a fração de grafos que não fatoram cresce com n (D), como os componentes
   conexos do complemento em `quadrados-vs-grafos` §2, linha D.
4. **O cromático não escapa da dificuldade.** A soma tem 2^m termos e o cancelamento deixa uma fração que cai devagar
   (N); o que sobra conta orientações acíclicas, que também crescem exponencialmente. Calcular P(G,x) é #P-difícil
   em geral, e P(G,3) > 0 decide a 3-coloração, que é NP-completa `[NÃO LIDO — de memória: Jaeger, Vertigan e Welsh
   1990]`. Os pontos fáceis conhecidos são x = 0, 1, 2. Por isso o par mais fiel dos livres de quadrados também não
   dá um atalho.
5. **Correção de `quadrados-vs-grafos` §4.** Lá está escrito que "a Möbius do reticulado de partições é fixa" e que
   isso seria o par mais fiel de μ(d). Só a parte do termo é local: cada termo de Whitney se calcula só com F. Os
   coeficientes agrupados w_j, que fazem o papel de μ(d), dependem de G (são a Möbius do reticulado de ligações de
   G, e os do K_n são os do reticulado de partições inteiro). O mesmo vale nos cliques com c_t. Agrupar não remove
   a dependência do grafo em nenhum dos dois.

## 5. Limites

- Whitney e cancelamento só até n = 6; independência só em K_n até n = 5 com x = 3.
- A medida de cancelamento compara somas de tamanhos diferentes (arestas no cromático, não-arestas nos cliques);
  serve para ver a tendência, não para dizer qual dos dois é mais barato.
- Sem revisor.
