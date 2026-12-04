---
id: research.labs.clique-maximo-espacos.kfloor-parte2-2026-12-03
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-03
atualizado_em: 2026-12-03
tipo_enunciado: tese_argumentativa
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# A parte 2 do algoritmo diante do K-FLOOR do pequalnp.com

> [!aviso] **O K-FLOOR não é deste projeto nem de Guilherme Farias Lima.** Ele é a conjectura `L-meta-115538` da frota
> de agentes do site pequalnp.com, proposta em 2026-12-01. Esta nota foi pedida pelo Guilherme em chat, em 2026-12-03:
> *"compare a parte 2 do algoritmo com o K-FLOOR deles"*, e depois *"Sim, registrar"*. Executada pelo agente
> (arquiteto, em chat). Nenhum Lean foi compilado aqui. Nada passou por `revisor-critico` nem `revisor-integrador`.

**Pela §2.13, esta nota é instrumento.** Ela não move nenhum número de [[research/labs/clique-maximo-espacos/fronteira.md]].
Ela serve para decidir onde **não** gastar sessões na parte 2.

## 1. Os dois enunciados

**A parte 2** ([[research/labs/clique-maximo-espacos/algoritmo-em-construcao.md]], l. 83–106, lendo o arquivo). Depois da
parte 1, as ligações vivas são exatamente os 5-cliques. A pergunta aberta é relacionar essas ligações e chegar a ω
**sem passar pela barriga**, isto é, sem listar todos os cliques do meio.

**O K-FLOOR** (`L-meta-115538`, `[LIDO — página do lema em pequalnp.com/pnp/lemmas/L-meta-115538, enunciado em inglês e
em Lean, lida em 2026-12-03]`). Existem funções k(v) e l(v) tais que, para todo c, infinitas vezes, todo circuito de
portas AND e OR de duas entradas (sem NOT) que acerta a **fatia do clique** tem mais de v^c portas. A fatia é a função
das v(v−1)/2 arestas que:
- dá falso se o grafo tem menos de l(v) arestas;
- dá verdadeiro se tem mais;
- com exatamente l(v) arestas, dá verdadeiro se, e só se, há k(v) vértices dois a dois ligados.

Na página, o estado era "Conjecture", com "No attempt yet" e nenhuma execução do checker. No programa
Meta-complexity, ele aparece como "the hard link" da linha de ataque `[LIDO — pequalnp.com/program#meta_complexity, 2026-12-03]`.

**Duas palavras com sentidos diferentes nos dois lados:**

| palavra | neste lab | no K-FLOOR |
|---|---|---|
| camada | tamanho do clique (L4 = 4-cliques, l. 38 do algoritmo) | número de arestas do grafo de entrada, `l(v)` |
| monótono | não é termo do lab | circuito só de AND e OR |

## 2. A relação lógica: os dois são opostos

`[juízo, com dois resultados citados de memória]`

1. **Se a parte 2 for exata e polinomial no pior caso**, ω sai em tempo polinomial, e então cada fatia do clique tem
   circuito (com NOT) de tamanho polinomial. Pelo resultado de Berkowitz sobre funções-fatia
   `[NÃO LIDO — de memória: Berkowitz, 1982]`, numa fatia o circuito com NOT vira circuito só de AND e OR com custo
   polinomial a mais. Então **o K-FLOOR seria falso**.
2. **Se o K-FLOOR for provado**, nenhuma parte 2 exata e polinomial existe. Pelo mesmo resultado de Berkowitz, ele daria
   circuito superpolinomial para clique, isto é, P ≠ NP.

Isso diz por outro caminho o que a l. 105 do algoritmo já diz: a parte 2 só será polinomial com uma prova. E a prova seria
a refutação de uma conjectura que é, ela mesma, uma forma de P ≠ NP.

## 3. O que o K-FLOOR explica sobre o que o lab mediu

### 3.1 A parte 1 é um circuito monótono

`[dedução, lendo a l. 58–60 do algoritmo]`. Uma peça vive se, e só se, os 6 pares dentro dela são arestas: é o AND de 6
bits de entrada. Uma ligação viva é um 5-clique: é o AND de 10 bits. A passada pelas arestas computa esses ANDs, e seu
teto O(n^5) (l. 54–56) é o tamanho desse circuito. Nenhum passo da parte 1 usa a falta de uma aresta para concluir algo
que não seja "este conjunto não é clique".

### 3.2 A subida e a árvore sem corte também são monótonas

`[dedução]`. A subida (l. 90–96) e a árvore de subida sem corte (l. 384–418) só montam "S é clique" a partir de
"pedaços de S são cliques", com AND, e juntam candidatos com OR. Isso é um circuito monótono para "há um k-clique".

Para esse tipo de circuito há cota exponencial provada no clique geral (sem fatia): Razborov `[NÃO LIDO — de memória:
Razborov, 1985, cota n^Ω(log n)]` e Alon–Boppana `[NÃO LIDO — de memória: Alon e Boppana, 1987, cota da ordem de
exp(Ω((n/log n)^(1/3))) para k na faixa certa]`.

**Leitura.** A barriga C(n, n/2) e o expoente local subindo em K_n − emparelhamento (12.8, 11.4, 12.1, 13.6 na subida,
l. 146–148; 8.9, 9.7, 11.4 na árvore, l. 413–414, todos de `experimentos/parte2-exploratorio.js` e
`experimentos/arvore-subida.js` como o algoritmo registra) são **coerentes** com essas cotas. A medição não é prova de
que elas valem aqui. O que a cota diz é que nenhuma versão só-monótona da subida vai descer da barriga no pior caso.

**Ressalva.** A cota de Razborov vale para circuitos. A árvore **com corte** decide se desce comparando contagens com o
melhor já achado: isso não é uma porta AND/OR, e a cota não se aplica a ela sem mais argumento. O mesmo vale para o BK
com pivô, que usa não-arestas.

### 3.3 O que escapa da cota é usar arestas ausentes

`[juízo]`. Os métodos do lab que **não** são monótonos usam a falta de arestas ou aritmética real:
- BK com pivô e corte por cores;
- tetos por cores, TRECHO e PECAS (l. 293–380);
- theta de Lovász (alvo da `fronteira.md`, §3).

A cota monótona não diz nada sobre eles.

### 3.4 O K-FLOOR fecha essa saída de propósito

`[juízo, sobre o resultado de Berkowitz citado de memória]`. Numa fatia com exatamente l arestas, "a aresta e falta"
equivale a "as outras arestas somam pelo menos l", e contar é barato com AND e OR. Por isso o K-FLOOR troca o clique
geral pela fatia: lá, monótono e geral custam quase o mesmo. O que sobra é o território em que a parte 2 teria de
morar: **métodos que usam não-arestas, em grafos com número fixo de arestas**. Esse território é o próprio P vs NP.

## 4. Os dois lados batem no mesmo muro, de direções opostas

- **O site** diz, no resumo da meta: *"Every way we tried to count on one layer is matched by plain counting of the
  inputs"* `[LIDO — pequalnp.com/program#meta_complexity, 2026-12-03]`. As técnicas de prova deles não separam clique de
  contagem, e contagem tem circuito pequeno. Então não conseguem provar a cota.
- **O lab** mediu que resumos por contagem não determinam ω:
  - RAZAO acertou 0/41 em G(n,0.9) a partir de n = 20 (algoritmo, l. 154, `parte2-exploratorio.js`);
  - NUCLEO5 e ARESTA5 erram até 4 e 3 em G(28,0.9) (l. 150–152);
  - Shrikhande e a torre 4×4 têm os mesmos traços tr(A^k) com ω = 3 contra 4 (C-112, listado em
    [[research/labs/clique-maximo-espacos/barreira-recorrente-2026-12-02.md]] §4).

**Leitura `[juízo]`:** contar é barato, mas não basta para achar ω, e também não basta para provar que nada barato
acha ω. É a barreira recorrente do lab vista de fora: a forma 2 da `barreira-recorrente` ("o tamanho da camada ou da
lista") é, para os métodos só-monótonos, a cota de Razborov.

## 5. O que muda na prática

1. **Régua de triagem para a parte 2.** Antes de medir uma ideia nova, perguntar se ela é monótona, isto é, se só
   combina "este conjunto é clique" com AND e OR. Se for, a cota de Razborov e Alon–Boppana (citadas de memória, §3.2)
   já diz que ela não desce da barriga no pior caso.
2. **Próximos passos 1 e 2 do algoritmo** (l. 427–430: grau na fita de ligações, resumo por contagem). Pela §4, devem
   cair no muro da contagem. Teste barato antes de medir em escala: rodar o resumo em pares de grafos com as mesmas
   contagens e ω diferentes, como Shrikhande e a torre 4×4.
3. **O alvo da `fronteira.md` não é afetado.** O K-FLOOR é sobre o pior caso assintótico. Certificar ω(C1000.9) ≤ 114
   é um certificado de uma instância, e o theta não é monótono.

## 6. Relação com a avaliação de 2026-11-23

[[research/avaliacoes/pequalnp-lemas-2026-11-23/impacto.md]] (§3.1, fim) registrou que o retrato de 2026-11-23 do site
**não** trazia a cota monótona de Razborov para CLIQUE. O K-FLOOR foi proposto em 2026-12-01, depois daquele retrato, e
também não é essa cota: é a versão na fatia, ainda conjectura. Então a lacuna registrada lá continua: a cota que a §3.2
usa não está formalizada no site nem lida aqui.

## 7. O que não foi feito

- Razborov 1985, Alon–Boppana 1987 e Berkowitz 1982 não foram lidos. Toda conclusão das §2, §3.2 e §3.4 depende do
  enunciado lembrado deles. Registrado como vão de literatura (§2.11).
- Nenhum experimento novo foi rodado. Os números são os já registrados no algoritmo, nas linhas citadas.
- A classificação "monótono ou não" de cada método da §3 foi feita lendo a descrição deles no algoritmo, não o código.

## Histórico

`kfloor-parte2-2026-12-03.log.md`.
