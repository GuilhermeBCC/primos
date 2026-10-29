---
id: research.labs.clique-maximo-espacos.binomio-corrigido-2026-10-29
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-10-29
atualizado_em: 2026-10-29
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Binômio corrigido pelas arestas ausentes

**Autor intelectual:** Guilherme Farias Lima. Ele observou que, no grafo completo, tirar uma
aresta tira um número de cliques que sai do binômio de Newton. Também pediu para corrigir o
binômio olhando só as arestas ausentes, sem listar cliques. O agente (arquiteto, em chat)
escreveu o script, rodou e registrou. Continua
[[research/labs/clique-maximo-espacos/arestas-ausentes-2026-10-29.md]].

**Estado:** exploratório, sem parecer de `revisor-critico` nem de `revisor-integrador`
(`AGENTS.md` §2.5). A fórmula é inclusão-exclusão padrão, e precedência não foi verificada.

## Como reproduzir

Em `experimentos/`, com Node (`v26.7.0` na medição):

```
node binomio-corrigido.js 1
```

## A fórmula

No grafo completo K_n há C(n,k) cliques de tamanho k. Tirar uma aresta tira C(n−2, k−2) deles:
no K₅, a perda é de 1, 3, 3 e 1 nos tamanhos 2 a 5. Com várias ausentes, a contagem exata é

  c_k = Σ_{S ⊆ ausentes} (−1)^{|S|} · C(n − v(S), k − v(S)),

onde v(S) é o número de vértices que as ausentes de S tocam.

**Por que vale (dedução).** Um k-conjunto é clique ⟺ não contém nenhuma ausente. A
inclusão-exclusão sobre "contém a ausente e" conta os k-conjuntos que não contêm nenhuma. Os
k-conjuntos que contêm todas as ausentes de S são C(n − v(S), k − v(S)).

**Corte que já vem de graça:** se v(S) > k, o termo vale zero. Só entram conjuntos de ausentes
que cabem em k vértices.

A **ordem t** de truncamento usa só os conjuntos com |S| ≤ t. A ordem 1 é "binômio menos uma
correção por ausente".

## Exemplo: K₅ sem 7–11 e sem 2–3

Saída do script:

```
EXEMPLO k=2 | ordem0:10 ordem1:-2 | soma=8 | direto=8
EXEMPLO k=3 | ordem0:10 ordem1:-6 | soma=4 | direto=4
EXEMPLO k=4 | ordem0:5 ordem1:-6 ordem2:1 | soma=0 | direto=0
EXEMPLO k=5 | ordem0:1 ordem1:-2 ordem2:1 | soma=0 | direto=0
```

O termo de ordem 2 em k=4 corrige a dupla contagem: o conjunto {2,3,7,11} contém as duas
ausentes e foi subtraído duas vezes.

## Aleatórios (30 grafos por linha, semente 1)

Saída do script. Os erros são médias de |truncado − direto|; "termos" é a média de termos usados
na conta exata; "cliques" é a média de k-cliques que existem.

| n | p | k | exato = direto | erro ordem 1 | erro ordem 2 | erro ordem 3 | termos | cliques |
|--:|--:|--:|:-:|--:|--:|--:|--:|--:|
| 10 | 0.9 | 3 | 30/30 | 3.3 | 0.0 | 0.0 | 9 | 88 |
| 10 | 0.9 | 6 | 30/30 | 140.0 | 61.0 | 16.5 | 37 | 42 |
| 12 | 0.8 | 4 | 30/30 | 223.2 | 67.5 | 11.6 | 173 | 132 |
| 12 | 0.8 | 6 | 30/30 | 1844.7 | 1926.9 | 1273.9 | 1713 | 32 |
| 12 | 0.6 | 4 | 30/30 | 770.1 | 543.5 | 198.5 | 1297 | 25 |
| 12 | 0.6 | 6 | 30/30 | 4868.4 | 12290.0 | 19342.4 | 83474 | 3 |
| 16 | 0.9 | 4 | 30/30 | 236.1 | 32.9 | 3.1 | 117 | 949 |
| 16 | 0.9 | 6 | 30/30 | 5689.3 | 2686.1 | 859.7 | 872 | 1519 |

(As outras linhas, k = 3, 4, 5, 6 em cada família, estão na saída completa.)

Leitura:

1. **A conta exata acerta sempre:** 30/30 em todas as 16 linhas da saída.
2. **Truncar não serve.** Nos grafos densos com k pequeno o erro cai a cada ordem. Mas com k
   maior ou grafo menos denso ele não cai, e às vezes cresce: em G(12,0.6), k=6, foi de 4868.4
   para 19342.4. Os termos têm sinais alternados e se cancelam, então é preciso ir até o fim.
3. **O custo depende da densidade, ao contrário de listar cliques:**
   - Denso, G(16,0.9), k=6: 872 termos para 1519 cliques. A fórmula trabalha menos que a lista.
   - Esparso, G(12,0.6), k=6: 83474 termos para 3 cliques. Muito pior que listar.

## O que isso mostra (juízo)

A correção do binômio pelas ausentes é exata, e o trabalho dela cresce com os subconjuntos de
**ausentes** que cabem em k vértices. Listar cliques cresce com os subconjuntos de **presentes**.
As duas são a mesma conta vista de lados opostos (grafo e complemento). É o mesmo padrão da
ramificação nas ausentes: em grafo denso, olhar o que falta é mais barato.

Uma hipótese que fica, não testada aqui: escolher o lado pela densidade (listar presentes quando
esparso, somar ausentes quando denso) melhoraria os dois. Mas o pior caso é perto de p = 1/2,
onde os dois lados são grandes.

## Limites

- n ≤ 16, 30 grafos por linha, uma semente.
- O custo foi medido em termos e cliques, não em tempo.
- Para achar ω, a fórmula precisa decidir se c_k > 0 perto de k = ω+1, e lá a soma é zero com
  muitos termos. Isso não foi medido separadamente.
