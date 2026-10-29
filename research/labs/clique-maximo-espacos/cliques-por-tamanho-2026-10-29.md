---
id: research.labs.clique-maximo-espacos.cliques-por-tamanho-2026-10-29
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

# Cliques por tamanho na linguagem dos primos

**Autor intelectual:** Guilherme Farias Lima, que propôs analisar por tamanho de clique usando
primos e produtos de primos para identificar os subgrafos. O agente (arquiteto, em chat)
escreveu o script, rodou e registrou. Continua
[[research/labs/clique-maximo-espacos/hipoteses-niveis-2026-10-29.md]].

**Estado:** exploratório, sem parecer de `revisor-critico` nem de `revisor-integrador`
(`AGENTS.md` §2.5).

## Notação

- Cada vértice x recebe um primo p_x.
- Um conjunto S de vértices tem id(S) = produto dos primos dos seus vértices.
- L_x = produto dos primos da vizinhança fechada N[x] (o próprio x e seus vizinhos).
- O **nível j** é a lista dos ids dos cliques de j vértices.
- ext(C) = mdc(L_x : x ∈ C) / id(C).

## Como reproduzir

Em `experimentos/`, com Node (`v26.7.0` na medição):

```
node cliques-por-tamanho.js 1
```

## Regras testadas

Testadas em 400 grafos aleatórios, com 4 a 12 vértices e densidade de 0.3 a 0.9, contra contagem
direta na matriz. Saída: `grafos=400 falhas: P1=0 P2=0 P3=0 P4=0 P5=0`.

| regra | enunciado | por que vale (curto) |
|---|---|---|
| P1 extensões | ext(C) é o produto dos primos dos vizinhos comuns de C, e o número de extensões é Ω(ext(C)) | p_w divide todo L_x de C ⟺ w ∈ N[x] para todo x ∈ C; tirar id(C) remove os próprios vértices |
| P2 maximal | C é maximal ⟺ mdc(L_x : x ∈ C) = id(C) | é P1 com zero vizinhos comuns |
| P3 subida | para j ≥ 2, D com j+1 primos é clique ⟺ D/p está no nível j para todo p ∣ D | com j+1 ≥ 3, cada par de D fica dentro de alguma face D/p, que é clique |
| P4 contagem | Σ_{C no nível j} Ω(ext(C)) = (j+1) · \|nível j+1\| | cada (j+1)-clique é contado uma vez por cada uma das suas j+1 faces |
| P5 expoente | no produto de todos os ids do nível j, o expoente de p_x é o número de j-cliques que contêm x | cada clique contribui p_x uma vez se contém x |

Leitura das regras:

- **P3** diz que, a partir do nível 2, cada nível sai **só dos números do nível anterior**, sem
  olhar o grafo. O grafo inteiro está nos níveis 1 e 2: os primos e os produtos de dois primos
  (as arestas).
- **P4** diz que o nível j já sabe **quantos** cliques o nível j+1 vai ter, só com mdc.

## Exemplo: grafo B (K₅ nos primos 2, 3, 5, 7, 11, sem a aresta 7–11)

Saída do script, com L = 2310, 2310, 2310, 210, 330:

| j | quantos | ids | extensões por clique | maximais |
|--:|--:|---|---|---|
| 1 | 5 | 2, 3, 5, 7, 11 | 4, 4, 4, 3, 3 | — |
| 2 | 9 | 6, 10, 14, 22, 15, 21, 33, 35, 55 | 3, 3, 2, 2, 3, 2, 2, 2, 2 | — |
| 3 | 7 | 30, 42, 66, 70, 110, 105, 165 | 2, 1, 1, 1, 1, 1, 1 | — |
| 4 | 2 | 210, 330 | 0, 0 | 210, 330 |

Conferindo P4 nesse exemplo (aritmética da tabela):

- nível 1: 4+4+4+3+3 = 18 = 2·9;
- nível 2: 3+3+2+2+3+2+2+2+2 = 21 = 3·7;
- nível 3: 2+1+1+1+1+1+1 = 8 = 4·2.

O maior clique tem 4 vértices: 210 = 2·3·5·7 e 330 = 2·3·5·11. Os dois são maximais porque
mdc(L) = id.

O script também imprime a mesma tabela para um G(10, 0.6). Nele, o nível 4 tem um único id,
22287, e o mmc de cada nível cai de 6469693230 (todos os 10 primos) no nível 1 para 22287 no
nível 4. O mmc do nível j é o produto dos vértices que estão em algum j-clique.

## O que isso mostra (juízo)

A linguagem dos primos transforma "procurar cliques" numa escada de números. Cada degrau sai do
anterior (P3), e o tamanho do próximo degrau é previsto por mdc (P4). O clique máximo é o último
degrau não vazio, e os maximais são os ids em que mdc(L) = id.

O que **não** muda é o custo. Para subir um degrau é preciso listar o degrau atual inteiro, e os
degraus do meio são os maiores: 472 triângulos em média em `CUSTO G(30,0.5)`, saída de `niveis-gerais.js tudo 1`, em
[[research/labs/clique-maximo-espacos/hipoteses-niveis-2026-10-29.md]]. É a mesma busca, escrita
em aritmética. A pergunta que fica aberta é se algum número **agregado** de um nível (produto,
mmc, soma de Ω) permite pular degraus sem listar. O expoente de P5 é um candidato, e não foi
testado como atalho.

## Limites

- Os grafos testados têm até 12 vértices e usam uma semente.
- As justificativas curtas acima são deduções escritas aqui, sem revisão.
- P1 e P2 dependem de cada primo aparecer uma vez só em L_x. Isso vale porque cada vértice tem
  um primo diferente.
