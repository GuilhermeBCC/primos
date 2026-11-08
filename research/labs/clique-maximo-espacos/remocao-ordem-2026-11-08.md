---
id: research.labs.clique-maximo-espacos.remocao-ordem-2026-11-08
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

# Ordem de remoção em K5: o que ela diz sobre a quantidade final de cliques

**Autor intelectual:** Guilherme Farias Lima. Pergunta dele: gerar todas as combinações únicas de remoção de
arestas num grafo de 5 vértices e ver se, olhando só a ordem de remoção pelos índices, dá para saber a
quantidade final de cliques. O agente (arquiteto, em chat) escreveu o script, rodou e registrou.

**Estado:** exploratório, sem parecer de `revisor-critico` nem de `revisor-integrador` (`AGENTS.md` §2.5).

**Relação com o lab.** Continua [[research/labs/clique-maximo-espacos/remocao-de-aresta-2026-11-05.md]], que
olha ω passo a passo. Aqui a pergunta é o **total** de cliques e o papel da **ordem**.

## Como reproduzir

Em `experimentos/`, com Node `v26.7.0`:

```
node remocao-ordem-k5.js
node remocao-pascal.js
```

Índices das arestas (saída do script): `0=(0,1) 1=(0,2) 2=(0,3) 3=(0,4) 4=(1,2) 5=(1,3) 6=(1,4) 7=(2,3)
8=(2,4) 9=(3,4)`. "Total" = cliques não vazias (a partir de 1 vértice).

## 1. A ordem não carrega informação

O grafo final é K5 menos o **conjunto** removido; qualquer permutação da mesma sequência dá o mesmo grafo, e
portanto o mesmo total. Das sequências sem repetição, só importa o conjunto: são 2^10 = 1024 casos
(`conjuntos: 1024` na saída).

Exemplo da saída: `ordem [0,1,4] [ 8, 4, 4 ]  ordem [4,1,0] [ 8, 4, 4 ]  finais 15` — cliques perdidas por
passo e total final iguais nas duas ordens. Que as perdas por passo coincidam aqui é deste exemplo; a regra
geral de perda por passo (cliques em N(u)∩N(v)) está no registro de 2026-11-05 §1.

## 2. Só a quantidade removida não basta

Saída do script, por quantidade de arestas removidas:

| removidas | ω | total | maximais |
|--:|---|---|---|
| 0 | 5 | 31 | 1 |
| 1 | 4 | 23 | 2 |
| 2 | 4, 3 | 17, 19 | 2, 4 |
| 3 | 4, 3 | 14, 15, 17 | 2, 3, 4 |
| 4 | 4, 3, 2 | 11, 12, 13, 16 | 2, 3, 4, 6 |
| 5 | 3, 2 | 10, 11, 12 | 3, 5 |
| 6 | 3, 2 | 9, 10 | 2, 3, 4, 5 |
| 7 | 3, 2 | 8, 9 | 3, 4 |
| 8 | 2 | 7 | 3, 4 |
| 9 | 2 | 6 | 4 |
| 10 | 1 | 5 | 5 |

Exemplo com 2 removidas: `(0,1)+(0,2) -> { total: 19, omega: 4 }` (arestas que se tocam) contra
`(0,1)+(2,3) -> { total: 17, omega: 3 }` (arestas disjuntas). O que decide é **como** as removidas se tocam.

## 3. O conjunto de índices basta: fórmula só com as removidas

Seja H o grafo das arestas removidas. Uma clique de G = K5 − H é um conjunto de vértices sem aresta de H
dentro, isto é, um conjunto independente de H. Por inclusão-exclusão sobre as arestas de H que caem dentro de
um subconjunto:

```
total(G) = Σ_{F ⊆ E(H)} (−1)^|F| · 2^(n − |V(F)|)  − 1
```

(o −1 tira o conjunto vazio; V(F) = vértices tocados por F). Prova curta: para cada S ⊆ V, a soma sobre os F
com V(F) ⊆ S de (−1)^|F| vale 1 se S não contém aresta de H e 0 caso contrário (é (1−1)^m com m ≥ 1 arestas
de H dentro de S); trocar a ordem das somas dá a fórmula.

Conferência: `formula bate em 1024` de 1024 conjuntos.

Que cliques de G sejam independentes do complemento é a definição de complemento; a fórmula é a contagem
clássica de conjuntos independentes por inclusão-exclusão [relato: de memória, NÃO LIDO].

## 3b. Cliques por tamanho com linhas do triângulo de Pascal

Ideia do Guilherme: trocar o total pela lista de cliques por tamanho, usando as linhas de Pascal. No §3, o
termo 2^(n−p) é a **soma** da linha n−p de Pascal. Sem somar a linha, cada termo conta os conjuntos de
tamanho k que contêm V(F): escolher os k−p vértices que faltam entre os n−p restantes. Agrupando os F pelo
número p = |V(F)| de vértices que tocam:

```
c_p = Σ_{F ⊆ E(H), |V(F)| = p} (−1)^|F|
a_k = Σ_p c_p · C(n−p, k−p)        (a_k = cliques de tamanho k em G = K_n − H)
```

Ou seja: a lista de cliques por tamanho é uma soma de **linhas de Pascal deslocadas** (linha n−p, deslocada
p casas), com pesos c_p. São só n+1 pesos. ω é o maior k com a_k > 0.

Conferência: `node remocao-pascal.js` → `Pascal = forca bruta em 1324` de 1324 casos (1024 de K5 + 300
aleatórios com n = 4..9).

Exemplo da saída, n = 5:

| removidas | c = (c_0..c_5) | linhas usadas | cliques por tamanho 1..5 |
|---|---|---|---|
| (0,1)+(0,2) | [1,0,−2,1,0,0] | 1·[1,5,10,10,5,1] − 2·[1,3,3,1]≫2 + 1·[1,2,1]≫3 | [5,8,5,1,0] |
| (0,1)+(2,3) | [1,0,−2,0,1,0] | 1·[1,5,10,10,5,1] − 2·[1,3,3,1]≫2 + 1·[1,1]≫4 | [5,8,4,0,0] |

(≫p = deslocada p casas.) A diferença entre os dois grafos está toda em **um peso**: c_3 = 1 contra c_4 = 1.

**Pesos baixos são locais em H.** c_0 = 1, c_1 = 0, c_2 = −m (cada aresta ausente sozinha), c_3 = cerejas −
triângulos de H (cereja = duas ausentes com um vértice em comum). Conferido: `c2=-m e c3=cerejas-tri em 1324`.
Cada c_p olha só subgrafos de H com p vértices.

**O que isto não dá.** A matriz que leva c em a é triangular com diagonal C(n−p, 0) = 1, então é inversível:
c carrega **exatamente** a mesma informação que a lista a. Calcular c inteiro rápido é o mesmo problema que
calcular a lista inteira rápido. Os c_p com p pequeno saem em O(n^p), o mesmo custo de contar k-cliques
pequenas direto. ω depende de c_p com p perto de n, que são os caros. [juizo] A pergunta que fica aberta é se
os pesos c_p têm padrão próprio (sinal, recorrência, cota) que dispense somar todos os F.

## 4. Limites

- Só n = 5 na varredura completa; n = 4..9 por amostra aleatória. As fórmulas valem para n qualquer pelas
  provas dos §3 e §3b, mas custam 2^|E(H)| termos: não são atalho de pior caso.
- Número de cliques maximais não foi reduzido a fórmula aqui; a tabela do §2 só mostra que a quantidade
  removida não o determina.
