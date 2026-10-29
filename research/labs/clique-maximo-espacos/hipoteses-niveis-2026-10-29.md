---
id: research.labs.clique-maximo-espacos.hipoteses-niveis-2026-10-29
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

# Teste das hipóteses sobre níveis (vértices, arestas, triângulos, …)

**Autor intelectual:** Guilherme Farias Lima, que pediu o teste. O agente (arquiteto, em chat)
escreveu os scripts, rodou e registrou. Continua
[[research/labs/clique-maximo-espacos/comparacao-niveis-2026-10-29.md]].

**Estado:** exploratório, sem parecer de `revisor-critico` nem de `revisor-integrador`
(`AGENTS.md` §2.5). Varredura de literatura não feita; é provável que o filtro geral abaixo já
exista com outro nome (decomposição em "nuclei", Sariyüce 2015 `[NÃO LIDO]`).

## Filtro geral do nível j para o alvo k

Para 1 ≤ j ≤ k−1: um j-clique C fica vivo se existem pelo menos k−j vértices w ligados a todo o
C tais que todos os j-subconjuntos de C∪{w} que contêm w estejam vivos. Repete até parar. Se
sobrar algum j-clique, o nível diz "talvez exista K_k". Se não sobrar nenhum, diz "não existe".
j=1 é o k-core, j=2 é o k-truss e j=3 é o filtro de triângulos da comparação anterior.

**O filtro só erra para um lado (dedução).** Seja C um j-clique dentro de um K_k chamado Q. Os
k−j vértices de Q fora de C servem de w, e todo j-subconjunto de Q também está dentro de Q. Por
indução nas rodadas, nada que está dentro de um K_k é apagado. Então o filtro pode dizer
"talvez" sem existir K_k, mas nunca diz "não existe" quando existe.

Conferência cruzada: em n=6, k=4, o nível 2 erra em 15 grafos e o nível 3 em 0. Esses são os
mesmos números de `comparar-niveis.js`.

## Como reproduzir

Em `experimentos/`, com Node (`v26.7.0` na medição):

```
node niveis-gerais.js tudo 1
node ajuste-arestas.js
```

## H-a — "o primeiro nível que nunca erra para K_k é o dos (k−1)-cliques"

**Resultado: verdadeira no pior caso, para este filtro, e com uma ressalva que muda o sentido.**

1. **O nível k−1 nunca erra (dedução).** Com j=k−1, um (k−1)-clique C sobrevive se existe ≥ 1 w
   ligado a todo C. Isso é exatamente "C∪{w} é um K_k". Pelo item acima, nada dentro de um K_k
   é apagado, então sobra algo ⟺ existe K_k.
2. **Todo nível j ≤ k−2 é enganado pelo politopo cruzado K₂,₂,…,₂ com k−1 partes (dedução +
   execução).** O grafo tem 2(k−1) vértices, todos ligados exceto os pares da mesma parte, e
   ω = k−1. Um j-clique usa j partes diferentes. Os candidatos w são os 2(k−1−j) vértices das
   outras partes. Todos estão ligados a C, e todo subconjunto que os envolve é um clique vivo.
   Como 2(k−1−j) ≥ k−j ⟺ j ≤ k−2, nada é apagado, e o nível diz "talvez".
   Saída de `niveis-gerais.js` (bloco `ARMADILHA`), para k = 3 a 7: em todos os casos os níveis
   1…k−2 dizem `talvez(erro)` e o nível k−1 diz `nao_existe(certo)`. Exemplo da linha k=5:
   `ARMADILHA K_{2x4} | omega=4 | procura K5 | nivel_j=1:talvez(erro) nivel_j=2:talvez(erro) nivel_j=3:talvez(erro) nivel_j=4:nao_existe(certo)`.
3. **A ressalva.** O nível k−1 é exato porque a pergunta dele *é* a pergunta original: "algum
   (k−1)-clique tem um vizinho comum a todos?". Ele não é um atalho. É o mesmo problema, escrito
   de outro jeito.

**Em grafos que não são armadilha, níveis baixos costumam bastar.** Bloco `ALEATORIO` (300
grafos G(12,0.8), procurando K₇ em 116 grafos sem K₇): o nível 1 errou 116 vezes, o nível 2
errou 35, o nível 3 errou 5, e os níveis 4, 5 e 6 erraram 0. Em G(12,0.5) e G(16,0.7), nenhum
erro apareceu do nível 3 para cima. O pior caso precisa de k−1; o caso típico medido precisou
de bem menos.

## H-b — "triângulos são enganados ao procurar K₅"

**Resultado: confirmada.** O politopo cruzado K₂,₂,₂,₂ (8 vértices, ω=4) engana o nível 3 na
procura de K₅: linha k=5 do bloco `ARMADILHA`, acima. É o mesmo truque do octaedro (K₂,₂,₂), um
nível acima. Em grafos aleatórios também aparece: 5 erros do nível 3 em G(12,0.8) procurando K₇.

## H-c — "o custo cresce com o número de (k−1)-cliques"

**Resultado: em parte.** Bloco `CUSTO` (G(n,1/2), média de 3 grafos por n):

| n | ω médio | j=1 | j=2 | j=3 | j=4 | j=5 | j=6 | j=7 |
|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| 15 | 5.0 | 15 | 53 | 59 | 25 | 4 | 0 | 0 |
| 30 | 6.0 | 30 | 214 | 472 | 347 | 102 | 14 | 1 |

- Perto de ω, os (k−1)-cliques são **poucos**: 14 seis-cliques em n=30. A contagem do topo
  sozinha não explica o custo.
- Mas para **listar** os (k−1)-cliques é preciso passar pelos níveis do meio, que são os maiores
  (472 triângulos em n=30). Somando todos os níveis, o total foi de 156 (n=15) para 1180 (n=30),
  7.6 vezes mais com o dobro de vértices.
- **Hipótese que fica, não testada aqui:** o custo real é a soma de todos os níveis abaixo de k,
  e o nível do meio domina. Nos grafos de Moon–Moser do relatório principal (seção 2), essa soma
  é exponencial.

## Hipótese anterior, derrubada: "a assinatura das arestas decide ω"

Em n ≤ 6 a assinatura E nunca deixou ω ambíguo (comparação anterior). Em n=16 isso falha. Saída
de `ajuste-arestas.js`:

```
torre 4x4:  arestas=48 vizinhos_comuns_por_aresta={2} ajuste(...)=true  omega=4
Shrikhande: arestas=48 vizinhos_comuns_por_aresta={2} ajuste(...)=false omega=3
```

Os dois grafos têm a mesma assinatura E, mas ω diferente. O "ajuste" que os separa (os
vizinhos comuns de cada aresta estão ligados entre si?) é uma pergunta sobre K₄, ou seja, do
nível de cima.

## Conclusão (juízo, sobre estes dados)

Consertar um nível sempre exigiu subir para o nível de cima. No pior caso, só o nível k−1 decide
K_k, e esse nível é o próprio problema. Isso vale para o filtro testado aqui, que é uma família
específica de regras. Uma regra mais esperta, no mesmo nível, não foi descartada.

## Limites

- A parte exaustiva vai só até n=6. A aleatória usou 3 famílias pequenas, com uma semente.
- O resultado do pior caso (H-a, item 2) é uma dedução para **este** filtro. Não prova que
  nenhuma outra informação do nível j decida K_k.
- Custo medido como contagem de cliques, não como tempo. São 3 grafos por n.
