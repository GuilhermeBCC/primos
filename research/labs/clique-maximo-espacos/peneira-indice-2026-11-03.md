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
