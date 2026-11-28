---
id: research.labs.clique-maximo-espacos.peneira-indice-2026-11-03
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

# Peneira na ordem do índice: o primeiro "1" do fim é o clique máximo

**Autor intelectual:** Guilherme Farias Lima. O algoritmo é dele:

1. um bit por clique candidato, na ordem do índice do lab;
2. a cadeia começa toda em "1";
3. para cada aresta ausente, põe "0" nos cliques que ela toca, achando os índices sem esforço;
4. no fim, lê do último bit para o primeiro, e o primeiro "1" é o clique máximo.

O agente (arquiteto, em chat) implementou, conferiu e mediu.

**Estado:** exploratório, sem parecer de `revisor-critico` nem de `revisor-integrador`
(`AGENTS.md` §2.5).

**Precedência interna.** `experimentos/peneira-bits-cliques.js` (2026-11-01) é a mesma peneira, ideia
do Guilherme, mas na ordem das **máscaras** (bit = subconjunto). Lá o clique máximo pede olhar o
tamanho de todos os que sobram. A novidade aqui é a ordem por **tamanho**, que faz a primeira luz do
fim ser a resposta. Em [[research/labs/clique-maximo-espacos/regras-de-exclusao.md]] a peneira de bits
já está descartada acima de uns 30 vértices; este estudo não muda isso.

## Como reproduzir

Em `experimentos/`, com Node `v26.7.0`:

```
node peneira-indice.js
```

Levou `7m18` na medição; quase tudo é a linha de n = 18.

## O índice

É o de `experimentos/cliques-duas-cores.html` (`combToIndex`): as arestas vêm primeiro
(0 … C(n,2) − 1), depois os triângulos, e assim por diante. Dentro de cada tamanho, o índice é a
posição lexicográfica. Como o tamanho cresce com o índice, o último "1" é um clique de tamanho
máximo.

## Como achar os índices sem esforço (dedução)

1. **Trechos seguidos.** Todos os k-conjuntos que começam com o mesmo começo p₁ < … < pⱼ ficam
   seguidos na ordem lexicográfica, e são C(n − pⱼ, k − j). Para a aresta {a, b}, fixa-se o começo
   até b, com a dentro dele. O resto é livre: forma **um trecho seguido de bits**, que se zera palavra
   por palavra.
2. **O início do trecho com uma subtração.** O passo i do combToIndex soma
   Σ_{x = prev+1}^{p−1} C(n − x, r), com r = k − i − 1. Pela soma do taco de hóquei, isso é
   C(n − prev, r + 1) − C(n − p + 1, r + 1). Sem laço.

Então o algoritmo só percorre os começos que contêm a e terminam em b. Cada começo dá um trecho.

## Exemplo do lab: 5 vértices sem {1,3} e {4,5}

```
EXEMPLO 5v sem {1,3},{4,5} | bits (índice 0 à esquerda, 26 bits): 10111111100110001100000000
  ligados: 0={1,2} 2={1,4} 3={1,5} 4={2,3} 5={2,4} 6={2,5} 7={3,4} 8={3,5} 11={1,2,4} 12={1,2,5} 16={2,3,4} 17={2,3,5}
  primeiro "1" do fim: {2,3,5}
```

O clique máximo tem 3 vértices, e o último "1" é {2,3,5}.

## Conferência

```
CONFERENCIA | n=5 todos | peneira e de-cima acertam ω e devolvem clique em 2048/2048
CONFERENCIA | n=6 todos | peneira e de-cima acertam ω e devolvem clique em 65536/65536
CONFERENCIA | sorteados n=8..22 | acertos 640/640
```

Cada grafo conta duas vezes: uma para a peneira, outra para a variante "de cima".

A primeira versão tinha um defeito: o laço dos começos parava cedo quando a aresta não começava no
vértice 1, e {4,5} ficava aceso no exemplo. A conferência acusou isso (`1184/2048` em n = 5). Depois
do conserto, ficou como acima.

## Custo, no critério do lab (passos no pior caso)

Passo = uma palavra zerada, um começo visitado ou uma palavra lida na varredura. A variante "de cima"
faz uma camada por vez, da maior para a menor, e para na primeira com "1". Saída (densidade
sorteada, 200 grafos por n, médio/MÁXIMO):

```
  n=10 | bits=1013 | peneira=18291/35439 | de cima=17732/35447 | BK pivo=48/94
  n=14 | bits=16369 | peneira=502212/1023738 | de cima=491257/1023749 | BK pivo=104/246
  n=18 | bits=262125 | peneira=13346341/25991333 | de cima=13197856/25991349 | BK pivo=198/630
```

Leitura:

1. **O algoritmo está certo**, e achar os índices custa O(1) por trecho, como o Guilherme pediu.
2. **O custo é o tamanho da cadeia.** São 2ⁿ − n − 1 bits, e cada aresta ausente apaga até 2ⁿ⁻²
   deles. De n = 14 para n = 18 o máximo sobe perto de 25 vezes, e o BK com pivô sobe menos de 3.
3. **"De cima" quase não ajuda.** Quando ω é pequeno, ele passa por quase todas as camadas, e as do
   meio são as maiores [juizo, pela forma dos binômios].
4. **O gargalo não é achar os índices, é visitar cada clique candidato.** Para o pior caso
   melhorar, a peneira teria de **não visitar** os trechos que não podem ganhar. Isso é poda, como
   em `experimentos/peneira-com-poda.js` [hipotese: não medido nesta ordem].

## Apagar sem repetir (acréscimo de 2026-11-03)

Ideia do Guilherme: a primeira aresta ausente apaga os "1 3 3 1" conjuntos que a contêm (n = 5). As
seguintes só devem apagar o que ainda não caiu, tirando os vértices que já formam aresta ausente com
as pontas: "1 2 1". Cada vértice entra uma vez nessa conta. Script: `node remocao-sem-repeticao.js`
(em `experimentos/`).

**Regra VERTICE (a pedida).** Para a aresta ausente {u,v}, W = vértices que **não** formam aresta
ausente anterior com u nem com v. Apaga {u,v} ∪ T para todo T ⊆ W. Isso dá a linha de binômios de |W|.

**Regra EXATA.** Igual, mas T também não pode conter uma aresta ausente anterior **inteira** dentro
de W. Dedução: assim, cada não-clique cai uma vez só, pela primeira aresta ausente que contém.

Passo a passo, 5 vértices sem {1,3} e {4,5} (o exemplo do lab):

```
  aresta ausente {1,3}: ... livres W = {2,4,5}
    apaga, por tamanho do resto (0,1,2,…): 1 3 3 1  = 8 conjuntos
  aresta ausente {4,5}: vertices tirados ...: nenhum | livres W = {1,2,3} | ausentes anteriores DENTRO de W: {1,3}
 regra VERTICE:  1 3 3 1  -> apagados DE NOVO 2  ({1,3,4,5} e {1,2,3,4,5})
 regra EXATA:    1 3 2 0  -> apagados DE NOVO 0, sobram 12 cliques
```

Com 5 vértices sem {1,3} e {1,4} (ponta comum), as duas regras dão `1 2 1` e não repetem nada.

Sorteados (densidade sorteada, 50 grafos por n):

```
  n=8 | operacoes de apagar: VERTICE=11721 (de novo 1381) | EXATA=10340 (de novo 0) | EXATA apaga cada nao-clique uma vez: 50/50
  n=10 | operacoes de apagar: VERTICE=56718 (de novo 10104) | EXATA=46614 (de novo 0) | EXATA apaga cada nao-clique uma vez: 50/50
  n=12 | operacoes de apagar: VERTICE=255115 (de novo 62011) | EXATA=193104 (de novo 0) | EXATA apaga cada nao-clique uma vez: 50/50
```

Leitura:

1. **A ideia do Guilherme está certa para arestas ausentes que tocam u ou v.** Nesse caso, tirar o
   vértice basta, e cada vértice sai uma vez só, mesmo que forme várias ausentes.
2. **Falta um caso: aresta ausente anterior com as duas pontas em W.** Ela não tira nenhum vértice,
   mas proíbe o par. Por isso a linha não é mais um binômio: `1 3 2 0` em vez de `1 3 3 1`.
3. **A linha da regra EXATA é uma contagem de cliques menor.** T não pode conter ausente anterior,
   então T é um clique (incluindo o vazio) do grafo W, onde as arestas ausentes são as anteriores.
   `1 3 2 0` são os cliques de {1,2,3} sem {1,3}: 1 vazio, 3 vértices, 2 arestas, 0 triângulos. O
   problema chama a si mesmo, menor, a cada aresta ausente [dedução, conferida em 150/150 sorteados].
4. **O que isso muda no custo:** zero repetição. Cada não-clique é tocado uma vez. O total ainda é o
   número de não-cliques, que cresce como 2ⁿ. Repetição zero por outro caminho (construir em vez de
   apagar) já estava em `experimentos/peneira-sem-repeticao.js` (2026-11-01).

## Onde a fita ficou, depois do grafo dos 4-cliques (acréscimo de 2026-11-04)

O Guilherme perguntou como ficou a fita de bits. Rodei de novo `node experimentos/peneira-indice.js` (9 min 19 s)
e a saída é a mesma de antes:

```
CONFERENCIA | sorteados n=8..22 | acertos 640/640
  n=18 | bits=262125 | peneira=13346341/25991333 | de cima=13197856/25991349 | BK pivo=198/630
```

Ligação com o que se mediu em 2026-11-04 (`quatro-cliques-2026-11-03.md`, seção "outras formas de guardar os
4-cliques"):

1. **A camada de 4-cliques é um pedaço da fita.** O tabuleiro G4 é a camada L4 da fita, com C(n,4) bits. Pela
   D1, ela sozinha decide todas as camadas de cima. Mas as formas que listam os 4-cliques perderam para o BK no
   pior caso, pelo mesmo motivo da fita inteira: pagam por cada candidato antes de começar.
2. **A regra EXATA de apagar sem repetir é o método AUSENTES.** A regra EXATA chama o mesmo problema, menor, a
   cada aresta ausente. O método AUSENTES faz isso com corte: para cada aresta ausente, ou tira u, ou tira v, e
   para quando não pode ganhar. Foi a única forma que às vezes ganhou de BASE (pior caso 232 contra 256 em n = 12,
   364 contra 544 em n = 16). [juizo: a fita com poda, pedida na leitura 4 acima, é esse método.]

## Dobra + índice + poda (acréscimo de 2026-11-28)

Pedido do Guilherme: juntar a dobra (construir em vez de apagar, `experimentos/peneira-sem-repeticao.js`),
o índice deste documento e a poda (`experimentos/peneira-com-poda.js`). Script:
`node dobra-indice-poda.js` (em `experimentos/`, 7 s).

**Precedência.** Dobra com poda já existia, na ordem das **máscaras**, no §16 de
[[research/labs/clique-maximo-espacos/relatorio-2026-10-29.md]]. O novo é a ordem do índice dentro da dobra, e uma
poda por clique (vizinhos comuns), não por vértice.

**Como junta:**

1. **Dobra de cima para baixo.** Os vértices chegam de n até 1. O vértice novo k é o **menor** do clique e entra na
   frente. Cada clique guardado T leva cand(T), os vizinhos comuns de T abaixo de min(T). {k} ∪ T nasce se k está em
   cand(T). Cada clique nasce uma vez só.
2. **Índice com uma conta** (dedução, pela soma do taco de hóquei), com m = |T|:
   posição({k} ∪ T) = posição(T) + [C(n, m+1) − C(n−k+1, m+1)] − [C(n, m) − C(n−k, m)].
   Conferida: `FORMULA | posição({k} ∪ T) pela conta = combToIndex em 1981/1981 conjuntos (n = 2..10)`.
   Andando para cima (k como maior) a conta não fica simples na ordem lexicográfica, porque o que cada posição soma
   depende do tamanho final. Por isso a dobra desce.
3. **Poda.** T só fica na lista se |T| + cores gulosas de cand(T) > recorde. O recorde começa com um clique guloso, e
   o bit dele é aceso, então o primeiro "1" do fim continua sendo o clique máximo.

**Exemplo do lab** (5 vértices sem {1,3} e {4,5}, sem poda):

```
  chega 3: nascem {3} {3,5}→bit 8 {3,4}→bit 7
  chega 2: nascem {2} {2,5}→bit 6 {2,4}→bit 5 {2,3}→bit 4 {2,3,5}→bit 17 {2,3,4}→bit 16
  chega 1: nascem {1} {1,5}→bit 3 {1,4}→bit 2 {1,2}→bit 0 {1,2,5}→bit 12 {1,2,4}→bit 11
  cadeia (índice 0 à esquerda): 10111111100110001100000000 | primeiro "1" do fim: {2,3,5}
```

A cadeia é a mesma da peneira que apaga (seção "Exemplo do lab", acima).

**Conferência:**

```
CONFERENCIA | n=5 todos | dobra+índice, sem e com poda, acertam ω e devolvem clique em 2048/2048
CONFERENCIA | n=6 todos | dobra+índice, sem e com poda, acertam ω e devolvem clique em 65536/65536
CONFERENCIA | sorteados n=8..24 | acertos 1000/1000
```

**Passos médio/MÁXIMO** (densidade sorteada, 200 grafos por n). A varredura da cadeia vai à parte, em palavras:

```
  n=18 | dobra+indice=23692/458695 | dobra+indice+poda=756/2678 | BK pivo+cores=222/676 || varredura (com poda) do fim: 6233/8192 palavras, da camada do recorde: 297/1507 | cliques guardados com poda, max: 23
  n=26 | dobra+indice=623240/37945295 | dobra+indice+poda=1744/8532 | BK pivo+cores=519/2347 || varredura (com poda) do fim: 1865916/2097152 palavras, da camada do recorde: 40066/324306 | cliques guardados com poda, max: 35
```

Leitura:

1. **A junção funciona, e a poda corta muito.** Em n = 26 o máximo cai de 37945295 para 8532 passos. Com poda, a
   lista nunca passou de 35 cliques guardados.
2. **Ainda perde do BK com pivô e cores**, que ficou em 2347 no máximo em n = 26.
3. **O gargalo agora é a cadeia de bits, não a dobra.** Ler a cadeia do fim custa até 2097152 palavras em n = 26,
   mais de 200 vezes o trabalho da dobra com poda. Mesmo começando da camada do recorde, são até 324306.
4. **Com poda, a cadeia sobra.** O recorde já é ω no fim, e a lista guarda o clique. A cadeia só guarda a resposta
   num lugar que custa 2ⁿ bits para ler [juizo]. O que se aproveita da junção é a dobra que desce com índice em O(1)
   e a poda por clique. A cadeia vale como **mapa** de todos os cliques, sem poda, não como caminho rápido para ω.
