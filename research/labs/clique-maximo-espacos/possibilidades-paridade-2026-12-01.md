---
id: research.labs.clique-maximo-espacos.possibilidades-paridade-2026-12-01
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-01
atualizado_em: 2026-12-01
tipo_enunciado: hipotese_experimental
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Possibilidades para cada frente da paridade grafo ↔ modelo 2

Pedido do Guilherme (2026-12-01): "antes de começar a destrinchar, vamos levantar todas as possibilidades para cada ponto;
a tradução tem que ser perfeita". Palpite dele: **usar alguns primos especiais em vez da sequência normal**.

Este documento é um levantamento, não uma medição das frentes. As frentes vêm de
[[research/labs/clique-maximo-espacos/de-para-grafo-modelo2-2026-12-01.md]] §5. As bases conferidas vêm de
`node experimentos/possibilidades-paridade.js 1` (P1 a P5).

**"Tradução perfeita"** quer dizer que a adjacência do grafo é reproduzida exatamente, em todos os pares, e que o objeto
traduzido (clique, conjunto independente, aresta nova) tem critério aritmético exato. Cada possibilidade abaixo diz se é
perfeita, o que custa e qual seria o primeiro teste.

## 0. Bases conferidas

| | afirmação | resultado |
|---|---|---|
| P1 | trocar os primos (sequência normal ou primos grandes embaralhados) não muda o grafo | 36/36 grafos |
| P2 | os mesmos números lidos com mdc > 1 dão exatamente o complemento | 36/36 |
| P3 | um primo por não-aresta: S independente ⟺ o produto de S tem exatamente C(\|S\|,2) primos ao quadrado | 36/36 grafos, todos os subconjuntos |
| P4 | um primo por conjunto independente maximal: codificação exata, todo conjunto independente tem um primo comum, e α = maior classe | 36/36 |
| P5 | mdc(2^a − 1, 2^b − 1) = 2^mdc(a,b) − 1 e mdc(F_a, F_b) = F_mdc(a,b) | 3600/3600 pares a, b ≤ 60 |

**Prova de P1, numa linha:** mdc(u, v) = 1 depende só de os conjuntos de primos de u e v se cruzarem, e uma troca
injetiva de primos preserva cruzamentos.

**Correção do de-para (P2, P4).** As linhas "complemento" e "conjunto independente" estavam marcadas ✘ e têm tradução
perfeita:
- o complemento é a mesma lista de números lida com mdc > 1, que é o modelo 1;
- o conjunto independente tem critério exato com um primo por não-aresta (o critério dos quadrados do modelo 1) ou com um
  primo por conjunto independente maximal (primo comum).

O que falha é só a cobertura gulosa, onde {6, 10, 15} não tem primo comum.

## 1. O palpite: primos especiais

Por P1, **sob a regra mdc = 1, nenhuma escolha de primos muda o grafo, o número de primos ou os vértices leves.** Primos
especiais só podem ajudar se a tradução usar algo além do mdc. Há dois caminhos.

**Caminho A: o tamanho dos primos.** Nos inteiros, toda a facilidade veio do tamanho:
- cada número ≤ N tem no máximo um primo > √N;
- números com j primos têm menor primo ≤ N^(1/j).

Escolher **quais classes recebem primos grandes** é uma escolha real. As possibilidades:

| | ideia | perfeita? | o que daria | primeiro teste |
|---|---|---|---|---|
| A1 | primos grandes para uma **coloração** de G (cada vértice em exatamente uma classe grande, classes disjuntas) e primos pequenos para cobrir as não-arestas restantes | sim | recria "um primo grande por número"; a programação dinâmica roda só sobre os pequenos, com custo 2^k_pequeno · n | medir k_pequeno contra k da gulosa, em aleatórios e nas famílias do lab |
| A2 | ordenar os primos pelo tamanho das classes (classe maior ganha primo menor) | sim | números menores, um "N" menor e cotas π(N^(1/j)) menos frouxas | medir log N e a cota contra ω |
| A3 | orçamento: exigir que todo número fique ≤ N escolhido | sim, se couber | força o análogo de "p·q·r ≤ N"; um vértice com muitos primos teria de usar primos pequenos | ver para quais grafos existe codificação com N pequeno |

`[juízo]` A1 é a versão mais forte do palpite. Ela não muda quantos primos existem, muda **quais são grandes**, e é isso
que a programação dinâmica dos inteiros explora.

**A1 medido** em [[research/labs/clique-maximo-espacos/a1-coloracao-primos-grandes-2026-12-01.md]]:
- a tradução é perfeita (20/20);
- recria a facilidade nos grafos estruturados: multipartidos com k_pequeno = 0, e coprimos de 1..60 com 3, abaixo de
  π(√60) = 4;
- não recria nos aleatórios: k_pequeno ≥ n em 6 de 12.

**Caminho B: primos com relações além do mdc.** Aqui a adjacência deixa de ser só mdc. A tradução pode continuar perfeita
se a nova regra reproduzir o grafo.

| | família | o que tem de especial | o que poderia dar | risco |
|---|---|---|---|---|
| B1 | divisibilidade forte: 2^a − 1, Fibonacci | mdc dos números = número no mdc dos índices (P5) | os números viram índices; a mesma estrutura de mdc num reticulado menor | `[juízo]` só reescreve o modelo 2 nos índices; não muda a dificuldade |
| B2 | resíduos quadráticos (símbolo de Legendre, grafos de Paley) | segunda relação entre números, além do mdc | codificar arestas por resíduo; ligação com a linha de Paley do projeto | é outro modelo; a perfeição depende de achar a regra |
| B3 | primos ≡ 1 (mod 4) e inteiros gaussianos | p = a² + b², fatoração em Z[i] | dois "lados" por primo; talvez aresta e não-aresta no mesmo número | especulativo |
| B4 | primos ≡ 1 (mod m), caracteres e raízes da unidade | vetores complexos por número | representações ortonormais, que é a linguagem do ϑ de Lovász | especulativo; o ϑ já foi medido como caro no lab |
| B5 | primos gêmeos, de Sophie Germain, primoriais | nenhuma relação nova sob o mdc | — | descartado por P1, a não ser que entre pelo tamanho (caminho A) |

## 2. Frente 1: codificação compacta

Todas as opções são perfeitas, porque a adjacência é exata. Elas diferem no custo e na estrutura que produzem.

| | codificação | primos k | estrutura | estado |
|---|---|---|---|---|
| 1a | um primo por não-aresta | número de não-arestas | cada vértice tem tantos primos quanto não-vizinhos; independente pelo critério dos quadrados (P3) | medido (`modelo2-coprimos` §B) |
| 1b | cobertura gulosa por conjuntos independentes | menor (n = 24: de 135 para 38) | sem Helly ({6, 10, 15}) | medido |
| 1c | cobertura **mínima** | o menor possível, o "número de interseção" do complemento `[NÃO LIDO — de memória]` | NP-difícil de achar `[NÃO LIDO]` | não medido: falta saber a distância entre a gulosa e o mínimo em n pequeno |
| 1d | um primo por conjunto independente **maximal** | o número de conjuntos independentes maximais (até 3^(n/3), Moon–Moser `[NÃO LIDO]`) | Helly perfeito, α = maior classe (P4) | medido aqui: gasta mais que a gulosa a partir de n = 12 (15.3 contra 11.4 primos em média) |
| 1e | coloração como primos grandes + cobertura pequena (A1) | k_grande = χ ou próximo; k_pequeno é o que importa | "um primo grande por número" | não medido |
| 1f | quociente por gêmeos (um número por classe de gêmeos, com multiplicidade) | menor em grafos com gêmeos | o contador comprime nos falsos gêmeos | medido em parte (`modelo2-coprimos` §E) |
| 1g | expoentes, potências, números não livres de quadrado | não muda nada (só o conjunto de primos conta) | — | descartado: P1 cobre |
| 1h | classes de grafos com k pequeno: multipartidos (k = número de partes), complementos de grafo de linha (2 primos por vértice), co-intervalo e outras | k pequeno por construção | os algoritmos dos inteiros transferem | `[hipótese]` listar as classes e medir k em cada uma |

## 3. Frente 2: o análogo de "número ≤ N"

| | possibilidade | perfeita? | nota |
|---|---|---|---|
| 2a | N = maior número da codificação | sim | a cota ω ≤ π(N^(1/j)) + 1 vale, mas fica frouxa, porque números com muitos primos ficam enormes |
| 2b | pesos: log p por primo e orçamento log N por vértice (A2, A3) | sim | é o mesmo que escolher tamanhos de primos |
| 2c | trocar "tamanho" por **ordem**: o menor primo de cada vértice define uma coloração (cor = menor primo) | sim | é a cota "menor primo", que valeu nos triplos e foi frouxa nos pares |
| 2d | restrição puramente de grafo: degenerescência, ou grau no complemento ≤ d | — | `[hipótese]` vértices com ≤ 2 não-vizinhos são leves no 1a |

## 4. Frente 3: o caso mix-grandes

| | possibilidade | nota |
|---|---|---|
| 3a | programação dinâmica sobre os primos < N^(1/3), que são poucos (11 em N = 30000), mais emparelhamento para o resto, com estado | precisa tratar os conflitos que os pesados criam fora desses primos |
| 3b | ramificar nos "slots" do menor primo: no máximo π(N^(1/3)) pesados no clique, e para cada slot escolher um pesado ou nenhum | custo n^π(N^(1/3)) no pior caso |
| 3c | relaxamento melhor que a estrela: o programa linear do empacotamento de conjuntos | a estrela deixa um número de 3 primos gastar 2; o programa linear não |
| 3d | MCQ com a coloração "menor primo" mais a cota de emparelhamento | junta as duas cotas que cada família aceita |

## 5. Frente 4: conjunto independente e complemento

Corrigida por P2 a P4: as duas linhas têm tradução perfeita.

| | possibilidade | perfeita? | custo |
|---|---|---|---|
| 4a | complemento = mesmos números com mdc > 1 (modelo 1) | sim (P2) | nenhum |
| 4b | independente com um primo por não-aresta: C(\|S\|,2) primos ao quadrado | sim (P3) | k = número de não-arestas |
| 4c | independente com um primo por independente maximal: primo comum (Helly) | sim (P4) | k = número de maximais |
| 4d | independente na cobertura gulosa: pares com mdc > 1 | o critério par a par é exato; o critério "um primo comum" não | — |

`[juízo]` A dificuldade não some, ela muda de lugar. Em 4c, α vira "a maior classe", mas montar as classes já é listar
os conjuntos independentes maximais.

## 6. Frente 5: acrescentar aresta

| | possibilidade | local? |
|---|---|---|
| 5a | um primo por não-aresta: dividir u e v pelo primo do par | sim |
| 5b | cobertura gulosa: tirar de u os primos comuns e recobrir os pares perdidos com primos novos | não; o custo é o número de pares perdidos (média de 1.14 a 4.69 em C4 do de-para) |
| 5c | codificação híbrida: classes grandes mais um primo por par para as não-arestas "frágeis" | `[hipótese]` local nas frágeis |
| 5d | um primo por maximal: a família de maximais muda | não |

## 7. Frente 6: invariantes

| | possibilidade | nota |
|---|---|---|
| 6a | lista de números a menos de troca de primos | é o próprio grafo (P1): perfeita, mas não resume nada |
| 6b | produto (∏p)² | não determina ω (C3 do de-para) |
| 6c | grau por Möbius (medido, 2894/2894) → Turán, Caro–Wei e núcleo no modelo 2 | transposição direta, que falta rodar |
| 6d | polinômio de cliques pelo contador por máscara | exato; caro em grafo arbitrário |
| 6e | ϑ por vetores de caracteres (B4) | especulativo |

## 8. Itens ◐ do de-para

- **Gêmeos verdadeiros** (u ~ v com a mesma vizinhança fechada).
  - Como u ~ v, os conjuntos de primos de u e v são disjuntos. Então não existe a forma "mesmo número", que vale para os
    falsos gêmeos.
  - O critério exato é que todo outro vértice cruze os primos de u se e só se cruzar os de v. Não há fórmula aritmética
    curta para isso.
  - Possibilidade: o quociente da 1f, com um número por classe mais a multiplicidade.
- **Coloração.** Ver 2c e A1.
- **ω.** Ver as frentes 1 a 3.

## Por onde começar `[juízo]`

1. **A1 / 1e**, o palpite na forma de tamanho: medir k_pequeno quando uma coloração recebe os primos grandes. É barato e
   decide se "primos especiais por tamanho" recria a facilidade dos inteiros.
2. **1c**: medir a cobertura mínima em n pequeno, para saber se o gargalo é a gulosa ou o próprio grafo.
3. **1h**: listar as classes de grafos com k pequeno.

O caminho B fica para depois. Ele troca de modelo, e a perfeição dele não está garantida.

## Precedência

- Representar um grafo por conjuntos que se cruzam (número de interseção, Erdős–Goodman–Pósa), conjuntos independentes
  maximais (Moon–Moser), sequências de divisibilidade forte, grafos de Paley e ϑ de Lovász: `[NÃO LIDO — de memória]`.
- No projeto, a linha de Paley é a escada carro-chefe (memória do projeto, não conferida aqui). No lab, o ϑ foi medido em
  `theta-lovasz.js`. A cobertura gulosa e o "um primo por não-aresta" são de `modelo2-coprimos.js`.
