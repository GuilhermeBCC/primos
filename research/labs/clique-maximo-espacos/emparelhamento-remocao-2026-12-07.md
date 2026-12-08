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
(o tempo do P4 está na saída e muda de rodada para rodada). **Teto do script:** n ≤ 7. As máscaras de arestas são int
de 32 bits, que estoura em silêncio a partir de n = 9, e o P4 percorre 2^C(n,2) conjuntos, inviável já em n = 8; o
script recusa n > 7 com saída 2. Notação: F = arestas removidas de K_n, G = K_n − F; a_k = k-cliques de G; m_k = emparelhamentos de G com k
arestas; ω, ν = clique máximo e emparelhamento máximo de G; τ(F) = cobertura mínima de vértices de F. Arestas pelo
número do lab, e(a,b) = (a−1)(2n−a)/2 + (b−a−1); cliques pelo idx dentro da camada k.

Controle P0: o idx do script bate com a posição lexicográfica em 1012/1012 conjuntos (N = 2..9), e e(a,b) bate com
o idx de k = 2 em 120/120.

## 2. O cruzamento: duas arestas, o termo cruzado dos dois lados

P1, n = 7, todos os pares de arestas de K_7 (105 disjuntos, 105 incidentes). Conta quantos objetos contêm **as
duas** arestas, que é o termo de interferência da inclusão-exclusão.

| par de arestas | k-cliques com as duas (k = 0..7) | emparelhamentos com as duas (k = 0..3) |
|---|---|---|
| disjuntas, \|V\| = 4 | 0,0,0,0,1,3,3,1 = C(n−4, k−4) | 0,0,1,3 = M(n−4, k−2) |
| incidentes, \|V\| = 3 | 0,0,0,1,4,6,4,1 = C(n−3, k−3) | 0,0,0,0 |

Fórmula conferida em 105/105 pares de cada tipo.

**Leitura.** Nos cliques, o termo cruzado é maior para arestas incidentes: C(n−3,k−3) contra C(n−4,k−4). Somando as
linhas acima dá 16 contra 8 (`node -e` em chat, 2026-12-07). Termo cruzado maior quer dizer interseção maior, então
as duas remoções juntas matam **menos** cliques. Nos emparelhamentos, o termo cruzado de arestas incidentes é zero,
porque nenhum emparelhamento contém duas arestas com vértice comum; só as disjuntas têm termo cruzado.

Analogia `[juizo]`, na linguagem de `quadrados-vs-grafos`: para os emparelhamentos, as não-arestas incidentes são "primos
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

(Tabela completa, com as 15 arestas, na saída.) Somando as 15 arestas são 46 blocos. Em n = 6, k = 3, só a aresta 0,
(1,2), mata um bloco contíguo: os triângulos {1,2,c}, que são os C(n−2,k−2) primeiros idx, o prefixo da camada. Nas
outras, os mortos ficam espalhados em 2 a 4 blocos. Nenhum outro (n,k) foi medido.

**`[hipotese]`** Se o padrão se mantiver em outros (n,k), uma peneira por índice que remova as não-arestas "em bloco"
só é barata para a não-aresta (1,2), a primeira da ordem. Não medido.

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
1. **Arestas disjuntas: ω cai mais, e os emparelhamentos caem menos.** Com j = 3, o emparelhamento removido leva ω
   de 6 para 3 (K_6 vira o grafo de três pares, a = coeficientes de (1+2x)^3) e deixa 51 emparelhamentos. A estrela
   leva ω só para 5 e deixa 46. Isso é a §2 aplicada, não um achado independente: arestas disjuntas têm termo cruzado
   menor nos cliques e termo cruzado positivo nos emparelhamentos.
2. **ω cai um por vértice de cobertura, não por aresta.** No P4 abaixo, ω(K_n − F) = n − τ(F) em todos os F. O
   emparelhamento de j arestas tem τ = j; a estrela tem τ = 1.
3. **Cada lado enxerga uma coisa diferente.** Caminho e triângulo têm o mesmo a_k (1,6,12,10,3), mas m_k diferentes
   (1,12,28,7 contra 1,12,27,6). Estrela e triângulo têm o mesmo m_k (1,12,27,6), mas a_k diferentes. Entre essas três formas,
   nenhum dos dois perfis sozinho separa tudo, e os dois juntos separam. A §6 mostra que isso não vale em geral.

## 5. Conferência exaustiva

P4, n = 7, todos os 2 097 152 conjuntos F ⊆ E(K_7):
- ω(K_n − F) = n − τ(F): 2 097 152/2 097 152;
- inclusão-exclusão dos cliques, a_k = Σ_{S⊆F} (−1)^|S| C(n−|V(S)|, k−|V(S)|): 198 440/198 440 (todos os F com
  |F| ≤ 7);
- inclusão-exclusão dos emparelhamentos, m_k = Σ_{S⊆F, S emparelhamento} (−1)^|S| M(n−2|S|, k−|S|): 198 440/198 440.

A segunda fórmula é a primeira com o filtro "S é emparelhamento": os termos com remoções incidentes são zero, e é
isso que a §2 mede par a par.

## 6. O par (a_k, m_k) não separa as formas de F

A pergunta veio do revisor em chat: o par separa todas as formas de F até isomorfismo? O P5 responde para n = 6,
percorrendo todo F ⊆ E(K_6) e reduzindo cada um à forma canônica sob as n! permutações dos vértices:
- 156 classes de isomorfismo de F;
- perfis distintos: 138 de (a,m), 54 só de a, 98 só de m;
- 18 perfis (a,m) caem em mais de uma classe, juntando 36 classes. A menor colisão tem |F| = 4.

Exemplo da saída: F = {0,2,3,5} e F = {1,2,5,6}, em números e, dão os dois a = 1,6,11,8,2,0,0 e m = 1,11,23,5. Lendo
a numeração e(a,b) de n = 6, o primeiro é a estrela {(1,2),(1,4),(1,5)} com a aresta (2,3) pendurada (aranha), e o
segundo é o ciclo 1–3–2–4–1. O revisor contou 17 colisões num verificador próprio, fora do repositório; vale o número
regenerável do P5.

As três formas comparadas na §4.3 ficam separadas porque são poucas, não porque o par seja completo. Para j = 3, o P3
mede quatro formas (emparelhamento, estrela, caminho, triângulo); a quinta, caminho P3 mais aresta solta, só aparece
no P5.

**Aberto `[hipotese]`:** o que falta ao par para separar tudo. Isso tem cara de "polinômio que distingue grafos", e a
busca na literatura vem antes de qualquer experimento (§2.13). A posição de fronteira do lab está em
[[research/labs/clique-maximo-espacos/fronteira.md]].
