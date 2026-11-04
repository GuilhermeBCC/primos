---
id: research.labs.clique-maximo-espacos.pecas-operacoes-2026-11-03
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-03
atualizado_em: 2026-11-03
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Qual peça e qual operação dão ω? (força bruta)

**Autor intelectual:** Guilherme Farias Lima. A dúvida dele: qual **peça** usar (clique, caminho,
cliques ligados a uma aresta, arestas opostas…) e qual **referência matemática** (primos, mod,
divisão, mmc, mdc, congruência…). O pedido: listar todas as peças e todas as operações, por força
bruta, e ver qual combinação dá um resultado consistente. O agente (arquiteto, em chat) escreveu
o script, rodou e registrou.

**Estado:** exploratório, sem parecer de `revisor-critico` nem de `revisor-integrador`
(`AGENTS.md` §2.5).

**Precedência interna.** [[research/labs/clique-maximo-espacos/primos-vs-bits-2026-10-29.md]] já
deduziu que, com primo por vértice, divisibilidade, mdc e mmc são operações de conjunto
(pertence, interseção, união). Este estudo não reabre isso. Ele mede o resto da grade: outras
peças, primo por aresta, soma, xor, mod, Ω.

## Como reproduzir

Em `experimentos/`, com Node `v26.7.0`:

```
node pecas-operacoes-forca-bruta.js 3000
```

Levou 673 s na medição.

## Montagem

Uma combinação é **peça × codificação × agregação × leitura**:

- **peças (11):** aresta, aresta ausente, caminho de 3 e de 4 vértices, ciclo de 4, arestas
  opostas (duas arestas presentes sem vértice comum), K3, K4, "ligada a uma aresta" (a aresta uv
  mais os vizinhos comuns de u e v), vizinhança fechada N[v], cliques maximais;
- **codificações (4):** produto dos primos dos vértices (V), produto dos primos das arestas (E),
  máscara de bits (B), soma dos primos dos vértices (S);
- **agregações (8):** contagem, produto, mmc, mdc, soma, máximo, xor, maior Ω de uma ocorrência;
- **leituras:** valor, número de bits, mod m (m = 2..40, que cobre congruência), Ω, número de
  primos distintos, maior expoente.

**Consistente** (definição do script): a leitura determina ω(G). Nenhum valor da leitura aparece
em dois grafos com ω diferente. A tabela valor → ω tem no máximo 64 valores; acima disso a regra
estaria decorando o grafo. O treino usa **todos** os 2^15 = 32768 grafos rotulados de 6 vértices
(eles contêm os de 4 e 5, com vértices isolados). Depois a mesma tabela é conferida em grafos
sorteados de 7 e 8 vértices, metade de cada; o total é o `6000` da saída [relato: o argumento do
comando acima dá a quantidade por tamanho].

**Controle positivo:** (maximais, V, maior Ω, valor) é ω por definição. Ele tem de sair
consistente, e saiu.

## Resultado

Saída:

```
TREINO | n=6 | grafos=32768 | combinacoes=14036 | tabela<=64: 13850 | consistentes: 65 | 673.0 s
```

- **As 65 combinações consistentes são todas o controle**, lido de outro jeito. Exemplos: o mod m
  de um número ≤ 6, ou a codificação E no lugar de V. Nas 6000 amostras de 7 e 8 vértices,
  `0/6000` contradições. As 224 "sem resposta" são grafos com ω = 7 ou 8, valor que o treino de
  6 vértices nunca viu.
- **Nenhuma peça além dos cliques maximais deu ω sem erro.** O menor erro de cada peça, no treino:

```
aresta        23.03%  (aresta | - | contagem | valor)
ausente       23.03%  (ausente | - | contagem | valor)
caminho3      17.02%  (caminho3 | - | contagem | valor)
caminho4      14.30%  (caminho4 | V | produto | maiorExp)
ciclo4        25.50%  (ciclo4 | V | produto | maiorExp)
opostas       22.70%  (opostas | E | produto | maiorExp)
K3            5.41%  (K3 | - | contagem | valor)
K4            17.67%  (K4 | - | contagem | valor)
ligadaAresta  0.03%  (ligadaAresta | E | produto | Omega)
vizinhanca    23.03%  (vizinhanca | V | produto | Omega)
maximais      0.00%  (maximais | V | maiorOmega | valor)
```

Erro = fração dos grafos cujo ω não é o ω da maioria do seu valor de leitura.

## Leitura

1. **A peça decide, e a operação quase não importa.** Em cada peça, o melhor resultado vem de
   uma leitura simples: contagem, Ω ou maior expoente. Mod, mmc e mdc não fizeram nenhuma peça
   cruzar a linha do erro zero. Isso combina com a precedência: sobre primos, essas operações só
   reescrevem conjuntos.
2. **A única peça que dá ω sozinha é o clique maximal, e ela é o próprio problema.** Listar os
   cliques maximais custa até 3^(n/3) no pior caso. Ler ω dela é circular.
3. **A melhor peça barata é "ligada a uma aresta"** (aresta uv mais os vizinhos comuns; listar
   custa n³). Com E, produto e Ω, o erro foi 0.03% em 32768 grafos, mas a tabela usou 53 dos 64
   valores. Então parte do acerto pode ser decoreba de n = 6. Com uma leitura mais curta
   (maior Ω, 14 valores) o erro sobe para 0.48%. É a única pista não circular desta grade.
4. **Isto é n ≤ 8.** O negativo vale para esta grade e estes tamanhos. Não é prova de que
   nenhuma operação funciona.

## "Ligada a uma aresta" em todos os grafos de 7 vértices (acréscimo de 2026-11-03)

Pedido do Guilherme: testar a melhor pista em n = 7 inteiro, sem limite de tabela. Script:
`node ligada-aresta-n7.js` (em `experimentos/`), 2 s.

Peça da aresta uv: P_uv = {u, v} ∪ (vizinhos comuns de u e v). Para cada aresta, s = |P_uv| e
m = arestas dentro de P_uv. As leituras da força bruta são somas e máximos desses números. A
leitura "E, produto, Ω" é Σ m, porque cada aresta dentro de cada peça põe um primo no produto.
Entra uma leitura nova, a mais direta: **"maior peça que é clique"**, ou seja, o maior s entre
as arestas com m = s(s−1)/2.

Saída, n = 7 (2097152 grafos), com a tabela de n = 6 aplicada a n = 7:

```
E-produto-Omega (soma m)   valores= 128 | erro=1.736% (36414/2097152) | tabela n=6 em n=7: contradicoes=132251 sem_resposta=1017818
E-maiorOmega (max m)       valores=  20 | erro=1.591% (33369/2097152) | tabela n=6 em n=7: contradicoes=6671 sem_resposta=9689
V-produto-Omega (soma s)   valores=  89 | erro=9.240% (193774/2097152) | tabela n=6 em n=7: contradicoes=342811 sem_resposta=759168
V-maiorOmega (max s)       valores=   7 | erro=13.016% (272966/2097152) | tabela n=6 em n=7: contradicoes=0 sem_resposta=17725
maior peca que e clique    valores=   7 | erro=0.065% (1366/2097152) | tabela n=6 em n=7: contradicoes=1365 sem_resposta=1
```

Leitura:

1. **O 0.03% de n = 6 era decoreba.** Em n = 7, Σ m erra 1.736%. A tabela aprendida em n = 6
   dá 132251 contradições em n = 7. Não é regra.
2. **"Maior peça que é clique" é a melhor leitura**: erra 0.065% em n = 7, com só 7 valores.
   Ela nunca passa de ω, porque a peça é um clique (dedução). Então ela é um **piso**, e o erro
   é sempre para baixo.
3. **Onde ela erra: o octaedro.** O exemplo de n = 6 é `G16350`, com 12 arestas, ausentes
   `[12,34,56]` e todos os graus iguais a 4. Esse é o octaedro: ω = 3, mas os vizinhos comuns de
   cada aresta são um par **sem** aresta entre si. Então nenhuma peça é clique. O exemplo de
   n = 7 (`G49118`, ausentes `[12,34,56,27,37,47,57,67]`) é o octaedro com um vértice pendurado
   no vértice 1. Saída de um decodificador no scratchpad, que lê o número do grafo como bits de
   aresta.
4. **Consertar o octaedro pede recursão.** Dentro da peça, seria preciso procurar o maior
   clique de novo. Isso é o próprio algoritmo de ramificação, não uma conta [juizo].

Os buracos ímpares de [[research/labs/clique-maximo-espacos/claims-certas-2026-11-03.md]] não
aparecem nos exemplos: o defeito aqui é o octaedro.

**Nota de correção (mesmo dia).** O 0.065% do item 2 é o erro de **tabela**: os grafos fora do ω
da maioria do seu valor. A falha de verdade, cl < ω, é maior. Em n = 7 ela atinge 1827 grafos
(0.0871%), pela saída de `node maior-peca-clique.js todos 7`. A tabela esconde a diferença
porque, em alguns valores, a maioria já é o ω errado.

## "Maior peça que é clique" de 8 a 11 vértices (acréscimo de 2026-11-03)

Pedido do Guilherme: testar a leitura em 8, 9, 10 e 11 vértices. Script:
`node maior-peca-clique.js todos 8` e `node maior-peca-clique.js amostra N 1000000` para
N = 9, 10, 11 (em `experimentos/`, Node `v26.7.0`). Aqui **erro = cl < ω**, sem tabela.

- n = 8 cabe inteiro (2^28 grafos rotulados, 158 s).
- De 9 a 11 não cabe, então vai por amostra: 1000000 grafos com cada aresta a 1/2, que é a mesma
  distribuição de "todos", e 1000000 com densidade sorteada, para chegar em ω alto [relato: o intervalo da densidade
  está no cabeçalho de `maior-peca-clique.js`].

| n | grafos | aresta a 1/2 | densidade sorteada | maior falta ω − cl vista |
|--:|---|--:|--:|--:|
| 7 | todos | 0.0871% | — | 3 |
| 8 | todos | 0.1421% | — | 4 |
| 9 | amostra | 0.2523% | 3.2230% | 5 |
| 10 | amostra | 0.4916% | 5.4866% | 6 |
| 11 | amostra | 0.9163% | 8.6028% | 7 |

Linhas de saída, n = 8 e n = 11:

```
TODOS | n=8 | grafos=268435456 | erro=0.1421% (381493) | 158.0 s
AMOSTRA p=1/2 | n=11 | grafos=1000000 | erro=0.9163% (9163) | 2.2 s
AMOSTRA densidade sorteada | n=11 | grafos=1000000 | erro=8.6028% (86028) | 2.3 s
   exemplo: ω=6 cl=1 ausentes=[2-4,4-6,5-6,3-7,5-8,7-8,6-9,8-9,5-10,1-11,10-11]
```

Leitura:

1. **O erro cresce com n.** Com aresta a 1/2, ele fica perto do dobro a cada vértice a mais:
   0.087, 0.142, 0.252, 0.492, 0.916%. A tendência aponta para a leitura falhar na maioria dos
   grafos grandes [hipotese: extrapolação de 5 pontos, não medida acima de 11].
2. **Em grafo denso a falha é grande e funda.** Com densidade sorteada, o erro vai a 8.6% em
   n = 11, e a falta chega a ω − cl = 7. Há casos com **cl = 1 e ω = 6**: em todas as arestas, os
   vizinhos comuns têm alguma aresta ausente, então nenhuma peça é clique. Um só par ausente
   perto de cada aresta basta para estragar a peça.
3. **Os erros se concentram no ω do meio.** Em n = 11, densidade sorteada: ω ≤ 3 quase não erra,
   e ω ≥ 9 não erra. O erro fica em ω de 4 a 8. Nos dois extremos a peça já é o clique inteiro
   ou quase.
4. **Conclusão:** a leitura é um piso correto (cl ≤ ω sempre), mas **não é uma regra para ω**.
   O octaedro de n = 6 era o primeiro caso de uma família que cresce.

## O erro é previsível? (acréscimo de 2026-11-03)

Pergunta do Guilherme. Script: `node erro-peca-clique-modelo.js` (em `experimentos/`). As taxas
da parte 1 foram copiadas das saídas de `maior-peca-clique.js`. A parte 2 sorteia 200000 grafos
por n, com aresta a 1/2.

**Ritmo.** Razão do erro de um n para o seguinte: `1.631`, `1.776`, `1.948`, `1.864`. Cresce
perto de dobrar, mas a razão não é constante.

**Modelo ingênuo falha.** Supõe um só clique máximo e arestas independentes. Ele prevê `44.366%`
para n = 8 e ω = 3, e o medido é `0.095%`. Erra por centenas de vezes.

**Modelo "cada clique máximo falha sozinho" também falha.** Mede q, a chance de um clique máximo
falhar, e prevê q^M para um grafo com M cliques máximos:

```
n=8 | falha medida=0.157% | falha por clique max q=8.45% | prev q^M=2.431%
n=11 | falha medida=0.884% | falha por clique max q=24.79% | prev q^M=7.508%
```

Prevê de 8 a 15 vezes mais falha que a medida. Então as falhas dos cliques **não** são
independentes.

**O padrão que aparece: paridade de M.** Falhas por número de cliques máximos, n = 8:

```
M1=54000/0 M2=39481/20 M3=29525/0 M4=24611/120 M5=18964/2 M6=13664/8 M7=8613/0 M8=5446/104
```

- Com **um só** clique máximo, n = 8 não falhou nenhuma vez.
- Com M **par** (2, 4, 8), falha muito mais que com M ímpar (3, 5, 7). O mesmo vale em n = 9, 10
  e 11.

**Leitura [hipotese].** O octaedro tem 8 triângulos máximos, que vêm em pares trocáveis: cada
vértice tem um "gêmeo" sem aresta com ele. A paridade sugere que as falhas vêm desse tipo de
família, em que trocar um vértice pelo gêmeo dá outro clique máximo. Se for isso, o erro é
previsível pela **estrutura** (gêmeos trocáveis), e não por uma fórmula de probabilidade.
Ainda não foi testado.

## Toda falha vem de gêmeos trocáveis? (acréscimo de 2026-11-03)

Pedido do Guilherme: testar a hipótese da seção anterior. Script: `node gemeos-trocaveis.js todos 7`
e `node gemeos-trocaveis.js amostra N 200000` para N = 8 a 11 (em `experimentos/`), com aresta
a 1/2.

Duas versões de "gêmeo", olhando cada clique máximo K:

- **TROCA:** existe y fora de K vizinho de exatamente ω−1 vértices de K. Então trocar o vértice
  que falta por y dá outro clique máximo.
- **GEMEO:** existe x em K e y fora de K com a mesma vizinhança (gêmeos falsos, como os
  vértices opostos do octaedro).

"Todos" quer dizer que todo clique máximo do grafo tem a propriedade.

| n | falham | TROCA todos, nas falhas | GEMEO todos, nas falhas | TROCA todos, nas que acertam | P(falha \| GEMEO todos) |
|--:|--:|--:|--:|--:|--:|
| 7 (todos) | 1827 | 100.00% | 100.00% | 59.34% | 0.86% |
| 8 | 251 | 100.00% | 94.42% | 58.56% | 2.03% |
| 9 | 524 | 99.24% | 71.18% | 57.27% | 5.62% |
| 10 | 1048 | 92.56% | 36.74% | 56.17% | 9.97% |
| 11 | 1937 | 81.62% | 16.57% | 54.80% | 14.63% |

Leitura:

1. **A hipótese cai a partir de n = 9.** Em n = 7 toda falha tem gêmeos. Mas em n = 9 aparece
   falha **sem troca nenhuma** e com **um só** clique máximo:
   `ω=5 M=1 ausentes=[1-5,2-5,3-5,4-5,3-6,3-7,4-7,4-8,4-9,5-9,6-9,8-9]`. Em n = 11, os gêmeos
   falsos explicam só 16.57% das falhas.
2. **Os gêmeos também não preveem a falha.** A TROCA aparece em mais da metade dos grafos que
   acertam. Com GEMEO em todos os cliques, a chance de falhar é no máximo 14.63%.
3. **Leitura [hipotese]: são dois mecanismos.** Em grafo pequeno, a falha precisa de simetria
   (gêmeos, como no octaedro). Em grafo maior, há vértices de fora suficientes para que cada
   aresta do clique ganhe um vizinho comum de fora **por acaso**. Esse segundo mecanismo cresce
   com n e toma o lugar do primeiro. Isso combinaria com o erro quase dobrando a cada vértice.
4. **Resposta à pergunta "o erro é previsível?":** não por gêmeos. Prever exige olhar se cada
   aresta de cada clique máximo tem vizinho comum de fora. Isso é a própria definição da falha,
   e precisa conhecer os cliques máximos [juizo].

## As falhas sem gêmeos (acréscimo de 2026-11-03)

Pedido do Guilherme: analisar o que sobra das falhas tirando os gêmeos. Script:
`node falhas-sem-gemeos.js N 200000` para N = 9, 10, 11 (em `experimentos/`), com a mesma
semente de `gemeos-trocaveis.js`.

**Rastro.** Para um clique máximo K e um vértice w de fora, o rastro de w é T_w = N(w) ∩ K: os
vértices de K que w enxerga.

**Dedução.** A peça da aresta uv não é clique ⟺ algum w de fora vê u e v ⟺ {u, v} cabe em algum
rastro. Então:

> **falha ⟺ em todo clique máximo, os rastros cobrem todos os pares do clique.**

Gêmeo e troca são casos disso: a troca é um rastro de tamanho ω − 1, quase o clique inteiro. Um
rastro de tamanho ω não existe, porque K não seria máximo.

**Três classes de falha** (saída, linha `classes:`):

```
n=9  | so TROCA=147  | GEMEO=373 | NENHUM (todo rastro <= ω-2)=4
n=10 | so TROCA=585  | GEMEO=385 | NENHUM (todo rastro <= ω-2)=78
n=11 | so TROCA=1260 | NENHUM (todo rastro <= ω-2)=347 | GEMEO=321 | TROCA em parte dos cliques=9
```

- **GEMEO:** a simetria do octaedro.
- **só TROCA:** um vértice de fora vê ω − 1 vértices do clique e cobre quase todos os pares. Uns
  poucos rastros pequenos cobrem o resto. O padrão mais comum é ω = 4 com rastros {3,3,2}. Em
  n = 11, `K={5,6,8,11} rastros={5,6} {6,8,11} {5,8,11}`.
- **NENHUM:** todos os rastros são pequenos (≤ ω − 2) e mesmo assim cobrem todos os pares. Os
  padrões são `ω=5` com `{3,3,3,3}` e `ω=4` com `{2,2,2,2,2,2}`. No segundo, cada aresta do clique
  tem o **seu próprio** vizinho de fora, por exemplo
  `K={3,5,7,11} rastros={3,5} {3,7} {5,11} {3,11} {5,7} {7,11}`.

Leitura:

1. **O "algo a mais" é a cobertura de pares.** Gêmeos são o caso extremo e mais simétrico. A
   troca é o caso de um rastro grande. A classe NENHUM é o caso genérico de muitos rastros
   pequenos.
2. **A classe genérica é a que mais cresce:** 4, 78 e 347 falhas em n = 9, 10 e 11. Os gêmeos
   ficam parados, com 373, 385 e 321. Isso sustenta o segundo mecanismo da seção anterior: com
   mais vértices de fora, pares cobertos por acaso [hipotese: tendência de 3 pontos].
3. **Isso descreve a falha, mas não a prevê barato.** A condição depende dos cliques máximos.
   Testá-la sem conhecê-los seria resolver o problema [juizo].

## Atacar a falha de todos os lados (acréscimo de 2026-11-03)

Pedido do Guilherme: "encontrar a falha é o primeiro passo, agora o próximo é atacá-la de todos
os lados". O critério do lab vale aqui: método geral, medido por **passos no pior caso**
(memória `clique-criterio-pior-caso`, `regras-de-exclusao.md`). Script:
`node atacar-falha-peca.js todos 7`, `amostra N 100000` e `denso N 100000` para N = 8 a 11 (em
`experimentos/`). Passo = uma operação de máscara (AND, OR, contagem) contada nos laços. O exato de
referência é o BK com pivô, medido na mesma unidade.

**Os ataques:**

| ataque | ideia | tipo |
|---|---|---|
| cl0 | a leitura original | piso |
| tri | peça de triângulo: só falha se os rastros cobrirem todos os trios | piso |
| descasca | dentro de cada peça, tira o vértice com menos vizinhos até sobrar clique | piso |
| prof d | peça dentro da peça, d níveis; d = ∞ é exato (ramificação por aresta) | piso, exato em ∞ |
| teto | maior 2 + cores gulosas dos vizinhos comuns de uma aresta | teto |
| cert | se piso = teto, acabou; senão roda prof ∞ | exato |

**Erro dos pisos** (linha `erro dos pisos`), no pior grupo medido, `DENSO | n=11`:

```
cl0=8.4380% (8438) | tri=0.5040% (504) | descasca=0.0000% (0) | prof1=0.0110% (11) | prof2=0.0000% (0)
```

**Passos médio/MÁXIMO**, mesmo grupo:

```
cl0=67/468 | tri=163/1618 | descasca=332/1656 | prof1=565/8796 | prof2=2593/66330 | teto=116/473 | cert (exato)=683/35632 | prof inf (exato)=3950/129884 | BK pivo (exato)=60/224
```

**Certificado por piso = teto:** de `99.23%` (n = 7, todos) até `83.26%` (n = 11, aresta a 1/2)
e `84.47%` (n = 11, denso).

**O descascar sem erro: caçado.** Ele não errou em nenhum grupo acima, nem em 100000 sorteados de
12, 14, 16 e 20 vértices (`node atacar-falha-peca.js cacar N 100000`: `descasca < ω: 0`), nem na
busca adversária `node descasca-adversario.js N 200 3000` para N = 8 a 14
(`grafos com descasca < ω: 0`). Então o contraexemplo foi **montado**, por dedução:

- clique K de 6 vértices; blocos de K que cobrem cada par **exatamente uma vez**;
- cada bloco ganha um "enfeite" ligado só a ele, com **muitos vizinhos e clique pequeno**: K₃,₃
  para bloco de 3, octaedro para bloco de 2;
- na peça de uv, o enfeite tem mais vizinhos que os vértices de K fora do bloco, e o descasque tira
  os vértices de K primeiro.

`node descasca-contraexemplo.js`:

```
A (k=6, 4 blocos K33 + 3 octaedros) | vertices=48 arestas=195 | ω=6 | descasca=5 | cl0=5
B (k=6, um octaedro por par) | vertices=96 arestas=375 | ω=6 | descasca=5 | cl0=1
```

Leitura:

1. **Todo piso de uma passada cai.** cl0, tri e descasca erram, e o descasca só cai em grafo
   montado, porque ele é guloso e o sorteio não acha a armadilha. O caso B mostra a falha do cl0
   no extremo: dá **1** num grafo com ω = 6.
2. **O que fica exato é recursão.** prof ∞ e cert nunca erraram, e prof 2 não errou nas amostras.
   Mas prof d com d fixo também deve cair: basta repetir a construção um nível abaixo [hipotese,
   não montado].
3. **No critério do lab, nenhum ataque ganha do BK com pivô.** Em todos os grupos, o MÁXIMO de
   passos do BK é o menor dos exatos: `BK pivo (exato)=60/224` contra `cert (exato)=683/35632`
   em n = 11 denso. A família das peças é ramificação por aresta **sem pivô**, e o pivô é o que
   corta o pior caso [juizo].
4. **O que se aproveita:** o teto (2 + cores dos vizinhos comuns) é barato (máximo 473 passos
   naquele grupo) e certifica a resposta em mais de 80% dos grafos medidos. Como poda dentro do BK,
   isso não foi medido aqui.

## O teto como poda dentro do BK (acréscimo de 2026-11-03)

Pedido do Guilherme: testar o teto da seção anterior como corte dentro do BK com pivô. Script:
`node bk-poda-teto.js todos 7`, `amostra N 100000` e `denso N 100000` para N = 9 e 11, e
`amostra N 2000` e `denso N 2000` para N = 16, 20, 25 e 30 (em `experimentos/`). As quatro podas
rodam no mesmo BK:

- **pc:** corta se |R| + |P| ≤ melhor (a referência);
- **cores:** corta se |R| + cores gulosas de P ≤ melhor [relato: é a poda por coloração da família
  MCQ de Tomita, de memória, NÃO LIDO];
- **teto:** corta se |R| + teto(P) ≤ melhor;
- **cores>teto:** tenta cores e, se não cortar, tenta o teto.

O custo de calcular a poda entra nos passos. "Nós que ramificam" conta só os nós que passaram pela
poda, ou seja, o poder de corte sem o custo.

Saída, n = 30 denso:

```
  passos medio / MAXIMO: pc=1381/10502 | cores=822/5251 | teto=18954/160724 | cores>teto=16292/153779
  nos que ramificam medio / MAXIMO (sem o custo da poda): pc=135.6/1163 | cores=23.6/207 | teto=19.6/162 | cores>teto=19.4/162
```

Passos no MÁXIMO, por grupo (das linhas `passos medio / MAXIMO`):

| grupo | pc | cores | teto | cores>teto |
|---|--:|--:|--:|--:|
| n=7 todos | 48 | 64 | 181 | 207 |
| n=11 denso | 224 | 269 | 1408 | 1472 |
| n=20 denso | 1400 | 1146 | 20029 | 18434 |
| n=30 1/2 | 1236 | 1017 | 5650 | 5324 |
| n=30 denso | 10502 | 5251 | 160724 | 153779 |

Leitura:

1. **O teto corta mais**, e corta sempre: menos nós que ramificam que cores em todos os grupos (n = 30
   denso: 162 contra 207 no máximo).
2. **Mas custa muito mais do que economiza.** Calcular o teto em cada nó passa por todas as arestas
   de P. No total de passos ele perde em todos os grupos, por até 30 vezes no máximo (160724 contra
   5251). Tentar cores antes (cores>teto) não salva.
3. **Quem ganha é a poda por cores**, que já é conhecida: a partir de n = 20 ela tem o menor
   máximo. Em grafo pequeno ganha o pc, porque colorir também custa.
4. **Conclusão desta linha:** a família das peças não melhora o pior caso, nem como atalho nem como
   poda. O que ela deu de útil foi o **mapa da falha** (cobertura de pares por rastros) e o
   contraexemplo do descascar [juizo].
