---
id: research.labs.clique-maximo-espacos.emparelhamento-remocao-2026-12-07
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-07
atualizado_em: 2026-12-07
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Emparelhamentos de K_n cruzados com a remoção de arestas, pelo índice do clique

**Autor intelectual:** Guilherme Farias Lima. Pedido dele em chat (2026-12-07): *"faça um cruzamento dos
emparelhamentos de arestas, e quando removemos um, como ele interfere no grafo (use os índices do clique para
referência na comparação)"*. Antes disso, ele perguntou de quantas formas se faz um emparelhamento em K_n. O
agente (arquiteto, em chat) escreveu o script, rodou e registrou.

**Estado:** exploratório, sem parecer de `revisor-critico` nem de `revisor-integrador` (`AGENTS.md` §2.5).

**Fronteira (§2.13) `[juizo]`.** Isto é **instrumento**, não avanço: não há delta contra resultado publicado. As
fórmulas M(n,k) = n!/(k!(n−2k)!2^k), α(H) = n − τ(H) e as duas inclusões-exclusões são contas padrão `[NÃO LIDO —
de memória]`. A medição serve ao lab como dicionário entre remover não-arestas e contar cliques, ao lado de
[[research/labs/clique-maximo-espacos/quadrados-vs-grafos-2026-11-30.md]].

**Precedência interna.** A inclusão-exclusão por não-aresta já foi medida exata em `remocao-ordem-2026-11-08`. O
caso "complemento é um emparelhamento", (1+2x)^m(1+x)^(n−2m), está em `quadrados-vs-grafos` §2 C. O índice é o
`combToIndex` de [[research/labs/clique-maximo-espacos/indice-por-arestas-2026-11-28.md]] §0–§1. O que esta nota
acrescenta é o **lado dos emparelhamentos** da mesma remoção, e a comparação dos dois lados.

## 1. Fonte

`node experimentos/emparelhamento-remocao.js 7 6 3`, saída em `experimentos/emparelhamento-remocao.saida.txt`
(o P4, a parte cara, levou 6.9 s pela própria saída). Notação: F = arestas removidas de K_n, G = K_n − F; a_k = k-cliques de G; m_k = emparelhamentos de G com k
arestas; ω, ν = clique máximo e emparelhamento máximo de G; τ(F) = cobertura mínima de vértices de F. Arestas pelo
número do lab, e(a,b) = (a−1)(2n−a)/2 + (b−a−1); cliques pelo idx dentro da camada k.

Controle P0: o idx do script bate com a posição lexicográfica em 1012/1012 conjuntos (N = 2..9), e e(a,b) bate com
o idx de k = 2 em 120/120.

## 2. O cruzamento: duas arestas, os dois lados se espelham

P1, n = 7, todos os pares de arestas de K_7 (105 disjuntos, 105 incidentes). Conta quantos objetos contêm **as
duas** arestas, que é o termo de interferência da inclusão-exclusão.

| par de arestas | k-cliques com as duas (k = 0..7) | emparelhamentos com as duas (k = 0..3) |
|---|---|---|
| disjuntas, \|V\| = 4 | 0,0,0,0,1,3,3,1 = C(n−4, k−4) | 0,0,1,3 = M(n−4, k−2) |
| incidentes, \|V\| = 3 | 0,0,0,1,4,6,4,1 = C(n−3, k−3) | 0,0,0,0 |

Fórmula conferida em 105/105 pares de cada tipo.

**Leitura `[juizo]`.** Os dois lados se espelham. Nos cliques, duas remoções que **se tocam** interferem mais
(16 cliques com as duas, contra 8 nas disjuntas, somando as linhas acima). Nos emparelhamentos, remoções que se tocam
**não interferem** (nenhum emparelhamento contém duas arestas com vértice comum), e só as disjuntas interferem.

Na linguagem de `quadrados-vs-grafos`: para os emparelhamentos, as não-arestas incidentes são "primos
independentes" (os conjuntos mortos não se cruzam, e as perdas somam). Para os cliques, é o contrário.

## 3. Remover uma aresta: onde caem os índices mortos

P2, n = 6, k = 3: a saída dá "cada aresta mata C(n−2,k−2)=4 de C(n,k)=20" triângulos.

| aresta | número e | idx dos triângulos mortos | blocos contíguos |
|---|--:|---|--:|
| (1,2) | 0 | 0,1,2,3 | 1 |
| (1,3) | 1 | 0,4,5,6 | 2 |
| (1,5) | 3 | 2,5,7,9 | 4 |
| (2,3) | 5 | 0,10,11,12 | 2 |
| (5,6) | 14 | 9,15,18,19 | 3 |

(Tabela completa, com as 15 arestas, na saída.) Somando as 15 arestas são 46 blocos. Só a aresta 0, (1,2), mata um
bloco contíguo: o prefixo da camada. Nas outras, os mortos ficam espalhados em 2 a 4 blocos.

**Leitura `[juizo]`.** Na ordem lexicográfica, só as arestas que saem do vértice 1 começam com um bloco de mortos
contíguo (os triângulos {1,b,c}, c > b). O resto se espalha. Uma peneira por índice que remova as não-arestas
"em bloco" só é barata para as não-arestas do primeiro vértice da ordem.

## 4. Remover j arestas: a forma da remoção, vista pelos dois lados

P3, n = 6 (K_6: a = 1,6,15,20,15,6,1; 76 emparelhamentos).

| F (números e) | forma | a_k (k = 0..6) | ω | m_k (k = 0..3) | total de emparelhamentos |
|---|---|---|--:|---|--:|
| {0} | 1 aresta | 1,6,14,16,9,2,0 | 5 | 1,14,39,12 | 66 |
| {0,9} | emparelhamento j = 2 | 1,6,13,12,4,0,0 | 4 | 1,13,34,10 | 58 |
| {0,1} | estrela j = 2 | 1,6,13,13,6,1,0 | 5 | 1,13,33,9 | 56 |
| {0,9,14} | emparelhamento j = 3 | 1,6,12,8,0,0,0 | 3 | 1,12,30,8 | 51 |
| {0,1,2} | estrela j = 3 | 1,6,12,11,5,1,0 | 5 | 1,12,27,6 | 46 |
| {0,5,9} | caminho j = 3 | 1,6,12,10,3,0,0 | 4 | 1,12,28,7 | 48 |
| {0,1,5} | triângulo j = 3 | 1,6,12,10,3,0,0 | 4 | 1,12,27,6 | 46 |

O ν ficou em 3 nos sete casos.

**Leitura `[juizo]`.**
1. **A ordem se inverte.** Com j = 3, remover um emparelhamento é o que mais estraga os cliques (ω cai de 6 para 3,
   e K_6 vira o grafo de três pares, a = coeficientes de (1+2x)^3) e o que menos estraga os emparelhamentos (51).
   A estrela é o contrário: ω só cai para 5, e os emparelhamentos caem para 46.
2. **ω cai um por vértice de cobertura, não por aresta.** No P4 abaixo, ω(K_n − F) = n − τ(F) em todos os F. O
   emparelhamento de j arestas tem τ = j; a estrela tem τ = 1.
3. **Cada lado enxerga uma coisa diferente.** Caminho e triângulo têm o mesmo a_k (1,6,12,10,3), mas m_k diferentes
   (1,12,28,7 contra 1,12,27,6). Estrela e triângulo têm o mesmo m_k (1,12,27,6), mas a_k diferentes. Para essas três formas,
   nenhum dos dois perfis sozinho separa tudo; os dois juntos separam.

## 5. Conferência exaustiva

P4, n = 7, todos os 2 097 152 conjuntos F ⊆ E(K_7) (6.9 s):
- ω(K_n − F) = n − τ(F): 2 097 152/2 097 152;
- inclusão-exclusão dos cliques, a_k = Σ_{S⊆F} (−1)^|S| C(n−|V(S)|, k−|V(S)|): 198 440/198 440 (todos os F com
  |F| ≤ 7);
- inclusão-exclusão dos emparelhamentos, m_k = Σ_{S⊆F, S emparelhamento} (−1)^|S| M(n−2|S|, k−|S|): 198 440/198 440.

A segunda fórmula é a primeira com o filtro "S é emparelhamento": os termos com remoções incidentes são zero, e é
isso que a §2 mede par a par.

## 6. O que fica aberto `[hipotese]`

- Se o par (a_k, m_k) de K_n − F separa todas as formas de F até isomorfismo, para n pequeno. Só três formas com
  j = 3 foram comparadas aqui. Essa pergunta tem cara de "polinômio que distingue grafos", e a busca na literatura
  vem antes de qualquer experimento (§2.13).
