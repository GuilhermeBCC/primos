---
id: research.labs.clique-maximo-espacos.camada-de-bits-2026-11-02
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-02
atualizado_em: 2026-11-02
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Do número das arestas ao número dos 3-cliques

**Autor intelectual:** Guilherme Farias Lima. A pergunta dele foi esta. O grafo de 5 vértices é um número
de 10 bits, um por aresta (G = 0111111101 = 509). Que número de 10 bits guarda os 3-cliques? E como
transformar 509 nele? Ele pediu para tornar isso uma pesquisa. O agente (arquiteto, em chat)
escreveu o script, rodou e registrou.

**Estado:** exploratório, sem parecer de `revisor-critico` nem de `revisor-integrador`
(`AGENTS.md` §2.5).

## Precedência interna (lida antes de escrever)

Leitura de [[research/labs/clique-maximo-espacos/relatorio-2026-10-29.md]]:

- §11: o número da camada L_m (um bit por m-conjunto) se monta pelos filhos. S é clique quando
  os m filhos estão em L_{m−1}. O **modo A** abaixo é essa regra, escrita como operação sobre o
  número inteiro.
- §13: a peneira de bits começa com tudo aceso e apaga os conjuntos que contêm uma aresta ausente.
  O **modo B** é essa peneira, mas presa a uma camada só: C(n,k) bits em vez de 2^n.

O que é novo aqui: os dois modos medidos como **operações de palavra** sobre o número da camada
(quantos blocos cada cópia e cada máscara têm), e o ponto em que um modo empata com o outro.

## Como reproduzir

```
node camada-de-bits.js
```

(em `experimentos/`, Node `v26.7.0`)

## Os dois modos

O número da camada k, L_k, tem uma luz para cada k-conjunto. L_2 = G.

- **Modo A (cópias + AND):** L_k = copia_1(L_{k−1}) AND … AND copia_k(L_{k−1}). A cópia i acende a
  luz de cada k-conjunto quando está acesa a luz do (k−1)-conjunto que sobra ao tirar o i-ésimo
  vértice dele.
- **Modo B (apagar):** comece com tudo aceso. Para cada aresta ausente e, apague a máscara K_e, que
  acende os k-conjuntos que contêm as duas pontas de e.

**Por que os dois estão certos (dedução, curta).** Um k-conjunto é clique ⟺ todos os seus
(k−1)-subconjuntos são cliques (para k ≥ 3, cada par cabe num deles). Isso é o modo A. Um
k-conjunto é clique ⟺ nenhuma aresta ausente tem as duas pontas nele. Isso é o modo B.

**Conferência:** `CONFERENCIA | modoA=modoB=bruto em 3342/3342`. Foram os 1024 grafos de 5
vértices, com k = 3..5, e 90 grafos aleatórios com n = 8, 12 e 16, k = 3..5, nas ordens lex e colex.
No exemplo do Guilherme: `G=509 | L3 modoA=198 modoB=198 bruto=198`, ou seja,
L_3 = 0011000110.

## Quanto custa: blocos

A máquina trabalha em palavras de 32 ou 64 bits. Uma cópia é barata quando dá para movê-la em
trechos inteiros. Um **bloco** é um trecho de luzes vizinhas que se copia de uma vez: ou a fonte
anda junto com o destino (deslocamento), ou a fonte fica parada (espalhamento). Saída:

| ordem | n | k | luzes C(n,k) | blocos por cópia | blocos da máscara K_e (média) |
|---|--:|--:|--:|---|--:|
| lex | 10 | 3 | 120 | 8 · 36 · 36 | 6.0 |
| lex | 20 | 3 | 1140 | 18 · 171 · 171 | 12.8 |
| lex | 30 | 3 | 4060 | 28 · 406 · 406 | 19.5 |
| lex | 30 | 4 | 27405 | 27 · 378 · 3654 · 3654 | 204.8 |
| colex | 30 | 3 | 4060 | 406 · 406 · 28 | 19.5 |

(as linhas completas estão na saída do script)

Leitura:

1. **Uma cópia é barata e as outras não.** Tirar o primeiro vértice (em lex) dá n−2 blocos. As
   cópias que tiram o vértice do meio ou o último dão C(n−1, k−1) blocos. A conta é
   `node -e "const C=(n,k)=>k===0?1:C(n-1,k-1)*n/k;console.log(C(9,2),C(19,2),C(29,2),C(9,3),C(19,3))"`, que
   dá `36 171 406 84 969`, igual aos blocos da saída. Um bloco tem, em média, umas n/k luzes. A cópia anda em pedaços curtos, e não
   em palavras cheias.
2. **Trocar lex por colex não ajuda.** A tabela só troca de lugar (406 · 406 · 28 contra
   28 · 406 · 406).
3. **Empate entre os modos (n = 30).**
   - k = 3: o modo A custa 840 blocos e o modo B custa 19.5 por aresta ausente. Empatam em 43.1
     arestas ausentes, de 435 pares.
   - k = 4: o modo A custa 7713 blocos, e o empate fica em 37.7 arestas ausentes.
   - As contas vêm de `node -e "console.log(28+406+406, (840/19.5).toFixed(1), 30*29/2, 27+378+3654+3654, ((27+378+3654+3654)/204.8).toFixed(1))"`.
   - Então o modo B (apagar) ganha só em grafo **muito denso**, com menos de uns 10% de arestas
     ausentes (juízo, sobre n = 30).

## O que isso mostra (juízo)

- O número dos 3-cliques existe e sai de G por operações fixas, que só dependem de n. Mas ele
  tem C(n,3) luzes. Montar o número **é** olhar todos os trios: a conta fica em fila, não fica
  menor.
- O custo real está no número de blocos, e duas das três cópias quebram em pedaços de tamanho
  ~n/k. Uma ordem das luzes em que **todas** as cópias tenham poucos blocos tornaria o modo A
  quase uma conta de palavra cheia. Lex e colex não fazem isso.

## Resposta à pergunta da ordem: girar em Z_p, com p primo (acréscimo de 2026-11-02)

Pergunta do Guilherme: existe uma ordem das luzes em que as k cópias andem **todas** em blocos
grandes? Script: `node camada-rotacao.js` (em `experimentos/`).

**A ordem.** Os vértices viram 0, 1, …, p−1, com p primo. Um grafo com n não primo ganha vértices
isolados até o primo seguinte. "Girar" um conjunto é somar 1 a cada vértice (mod p). Os k-conjuntos
que viram uns aos outros por giro formam uma **órbita**. Cada órbita vira um **campo** de p luzes,
em que a luz x é o conjunto R+x (R é o representante da órbita).

**Por que p primo.** Um conjunto só volta a si mesmo depois de t giros, com 0 < t < p, se
k·t ≡ 0 (mod p). Com p primo e 2 ≤ k < p, isso não acontece. Então toda órbita tem p elementos, e
todo campo tem o mesmo tamanho. É o mesmo argumento de órbita da `OP-970` (Relação 2: cliques de
grafo circulante com p vértices vêm em múltiplos de p). Aqui o giro arruma a memória e não é
simetria do grafo: o grafo pode ser qualquer um.

**Por que toda cópia vira um giro (dedução).** Tire o i-ésimo vértice de R. O que sobra é S0 + t,
com S0 um representante da camada de baixo. Então, para todo x, o conjunto (R+x) sem o vértice
correspondente é S0 + (t+x), e a luz x da cópia i é a luz (x+t) mod p do campo S0. Isso vale para o
campo inteiro de uma vez: **a cópia i de um campo é um giro de t casas de um campo de baixo.** Fica

  L_k[R] = giro(L_{k−1}[S0_1], t_1) AND … AND giro(L_{k−1}[S0_k], t_k).

**Conferência:** `rotacao = bruto em 2264/2264`. Foram os 1024 grafos de 5 vértices (k = 3, 4) e
72 grafos aleatórios com n = 7, 8, 11, 12, 13 e 16, completados até um primo (k = 3..5).

**O exemplo do Guilherme** (5 vértices, faltam {1,3} e {4,5}). A saída é esta:

```
L2 campos: {1,2}+x: 10111 | {1,3}+x: 11110
L3 campos: {1,2,3}+x: 10010 via rot(10111,1) & rot(11110,0) & rot(10111,0)
         | {1,2,4}+x: 00011 via rot(11110,1) & rot(11110,3) & rot(10111,0)
3-cliques = 4 (bruto 4)
```

O grafo inteiro cabe em 2 campos de 5 luzes: as arestas de "distância 1" e as de "distância 2".
Os 3-cliques também cabem em 2 campos. Cada campo de cima é 3 giros e 2 ANDs.

**Custo.** Saída (as rotações são as que a montagem da camada k faz):

| n | p | k | luzes C(n,k) | luzes com folga | rotações | blocos lex (soma das k cópias) |
|--:|--:|--:|--:|--:|--:|--:|
| 13 | 13 | 3 | 286 | 286 | 66 | 143 |
| 31 | 31 | 3 | 4495 | 4495 | 435 | 899 |
| 31 | 31 | 4 | 31465 | 31465 | 4060 | 8554 |
| 32 | 37 | 4 | 35960 | 66045 | 7140 | 9454 |
| 61 | 61 | 3 | 35990 | 35990 | 1770 | — |
| 61 | 61 | 4 | 521855 | 521855 | 34220 | — |

Contas tiradas dela, com
`node -e "const C=(n,k)=>k===0?1:C(n-1,k-1)*n/k;for(const[p,k,rot,lex] of [[31,3,435,899],[31,4,4060,8554],[61,3,1770,0],[61,4,34220,0]])console.log(p,k,'lex/rot=',lex?(lex/rot).toFixed(2):'-','piso_k_copias=k*C/64=',Math.ceil(k*C(p,k)/64),'rot/piso=',(rot/Math.ceil(k*C(p,k)/64)).toFixed(2),'C(p-1,k-1)=',C(p-1,k-1));console.log('folga 32->37 k=4:',(66045/35960).toFixed(2),'k=3:',(7770/4960).toFixed(2))"`:

- **Contra lex:** em p = 31, a lex tem 2.07 vezes mais blocos (k = 3) e 2.11 vezes (k = 4). Além
  disso, todo bloco da rotação é um campo inteiro de p luzes, e não um pedaço de ~n/k luzes.
- **Contra o piso:** cada uma das k cópias precisa ao menos tocar todas as luzes da camada. Isso dá
  um piso de k·C(n,k)/64 operações de palavra de 64 bits. Com p = 61, um campo cabe numa palavra, e a
  rotação fica a 1.05 vez do piso (k = 3 e k = 4). Com p = 31, o campo usa meia palavra, e a razão
  sobe para 2.06.
- **Preço da folga:** com n não primo, os vértices extras custam luzes. De 32 para 37, a camada fica
  1.57 vez maior (k = 3) e 1.84 vez (k = 4).

**Leitura (juízo).** A resposta é **sim**. Girar em Z_p, com p primo, faz as k cópias andarem todas
em blocos do mesmo tamanho, e com p perto de 64 o modo A fica a 5% do piso de palavras. É o melhor
que dá **dentro da camada**. O tamanho da camada continua C(n,k): a ordem nova arruma a fila, mas
não encurta. O muro (listar a camada inteira) não mudou.

## Cliques grandes: todas as camadas, até k = n (acréscimo de 2026-11-02)

Pedido do Guilherme: os testes acima foram só até k = 5; testar cliques maiores. Script:
`node camada-cliques-grandes.js` (em `experimentos/`). Os três métodos (modo A, modo B e giro em Z_p)
rodam em **todas** as camadas, de k = 3 até k = n. Os grafos são densos, alguns com clique plantado,
para que existam cliques grandes. Cada camada é comparada com a força bruta. Saída:

| n | densidade | clique plantado | maior clique | cliques por camada, k = 3, 4, … (força bruta) | A = B = giro = bruto |
|--:|--:|--:|--:|---|:-:|
| 10 | 0.9 | 0 | 7 | 96 129 102 44 8 | sim |
| 10 | 0.5 | 9 | 9 | 94 136 131 85 36 9 1 | sim |
| 12 | 0.85 | 0 | 9 | 175 315 371 287 141 40 5 | sim |
| 12 | 0.6 | 11 | 11 | 186 365 497 483 337 166 55 11 1 | sim |
| 13 | 0.95 | 0 | 13 | 286 715 1287 1716 1716 1287 715 286 78 13 1 | sim |
| 14 | 0.7 | 12 | 13 | 314 771 1357 1772 1744 1295 716 286 78 13 1 | sim |
| 14 | 0.9 | 0 | 9 | 239 432 489 350 154 38 4 | sim |
| 16 | 0.8 | 13 | 13 | 471 1303 2543 3622 3830 3019 1758 737 211 37 3 | sim |
| 16 | 0.5 | 16 | 16 | 560 1820 4368 8008 11440 12870 11440 8008 4368 1820 560 120 16 1 | sim |

`CONFERENCIA | camadas iguais nos 3 metodos e na forca bruta: 99/99 | maior clique testado: k=16`.

Os casos n = 13 (densidade 0.95) e n = 16 (clique plantado de 16) saíram grafos completos, e a
linha deles é a linha do triângulo de Pascal. Isso serve de controle: a camada k do grafo completo
tem C(n,k) cliques.

## Outros modos além de A e B (acréscimo de 2026-11-02)

Pergunta do Guilherme: existem mais modos? Script: `node camada-outros-modos.js` (em `experimentos/`).
Com S = {s_1 < … < s_k}:

| modo | regra | o que lê |
|---|---|---|
| A | todos os k filhos (S sem um vértice) | k luzes de L_{k−1} |
| B | apagar pelas arestas ausentes | as arestas ausentes, até achar uma dentro de S |
| **C** | 2 filhos (sem s_k e sem s_{k−1}) e a aresta {s_{k−1}, s_k} | 2 luzes de L_{k−1} + 1 de G |
| D | 1 filho (sem s_k) e as k−1 arestas de s_k | 1 luz de L_{k−1} + k−1 de G (a "dobra" da §15 do relatório) |
| E | metade de baixo e metade de cima, e as arestas cruzadas | 2 luzes de camadas do meio + a·b de G |

**Por que C está certo (dedução).** S sem s_k e S sem s_{k−1} juntos contêm todos os pares de S,
menos o par {s_{k−1}, s_k}. Esse par vem de G. Então os dois filhos e a aresta bastam.

**Conferência:** `modos A,B,C,D,E = bruto em 99/99 camadas`, nos mesmos 9 grafos da seção
anterior (n = 10..16, todas as camadas até k = n).

**Leituras por luz nova** (grafo com n = 16, densidade 0.8 e clique plantado de 13):

| modo | k = 3 | k = 4 | k = 6 | k = 8 | k = 12 |
|---|--:|--:|--:|--:|--:|
| A | 3.0 | 4.0 | 6.0 | 8.0 | 12.0 |
| B | 6.5 | 6.1 | 4.9 | 3.7 | 1.8 |
| **C** | 3.0 | 3.0 | 3.0 | 3.0 | 3.0 |
| D | 3.0 | 4.0 | 6.0 | 8.0 | 12.0 |
| E | 4.0 | 6.0 | 11.0 | 18.0 | 38.0 |

Leitura:

- **C lê sempre 3 luzes, em qualquer camada.** O modo A lê k. Para clique grande, C é k/3 vezes
  mais barato que A.
- Na ordem por giros em Z_p, todo pedaço fixo de um conjunto é um giro (S0 + t). Então C também
  vira **3 giros por órbita**, em qualquer k (dedução, não medida aqui).
- B lê pouco em camadas altas porque acha logo uma aresta ausente. O número dele depende do grafo,
  e o de A, C, D e E não depende.
- E (metades) é o pior: as arestas cruzadas crescem como (k/2)².

**Os modos C, D e E também são contas sobre números.** Observação do Guilherme: A e B
transformavam números (G = 509 → 198), e C, D e E tinham sido explicados conjunto por conjunto.
Mas os três também são "copiar números de camada e fazer AND", como o modo A. Só muda **quais**
cópias entram. Script: `node modos-numeros-5v.js` (em `experimentos/`), no grafo de 5 vértices
sem {1,3} e {4,5}. Modo C, camada 4:

```
copia de L3 (sem o ultimo)         10100 = 20
copia de L3 (sem o penultimo)      10111 = 23
copia de G (penultimo-ultimo)      00011 = 3
AND                                00000 = 0
```

Na camada 3, a saída é `todos: A=198 B=198 C=198 D=198 E=198`. Na camada 4, ela é
`todos: A=0 B=0 C=0 D=0 E=0`.

**Família diferente: modos que contam em vez de marcar.** Eles dão o **número** de cliques da
camada, e não as luzes:

- o binômio corrigido (inclusão-exclusão sobre as arestas ausentes), em
  [[research/labs/clique-maximo-espacos/binomio-corrigido-2026-10-29.md]];
- traço(A³)/6 e a multiplicação de números grandes, na §12 do relatório;
- para 3t-cliques, há a técnica de montar um grafo cujos vértices são os t-cliques e contar
  triângulos nele com multiplicação de matrizes [relato: Nešetřil–Poljak 1985, não lido].

## Modos diretos e busca binária nas camadas (acréscimo de 2026-11-02)

**Modos diretos.** Dois modos vão de G a qualquer camada sem passar pelas de baixo:

- **B**, que apaga pelas arestas ausentes;
- **F** (novo), que faz o AND das k(k−1)/2 cópias de G, uma para cada aresta do grupo. É o primo-mod da
  §11 do relatório, aplicado ao número inteiro.

No grafo de 6 vértices sem {1,2} e {5,6}, os dois vão de 16382 direto a 3264, os 4-cliques
(`direto6v.js`, rodado em chat, no scratchpad da sessão).

**Pergunta do Guilherme.** Isso faz deles o melhor modo para a busca binária nas camadas, que é o
desenho da §28 do relatório (perguntar no meio; se sim, sobe; se não, desce)? Script:
`node busca-binaria-camadas.js` (em `experimentos/`).

Parte 1, por fórmula (montar a camada inteira, sem parar cedo):

| n | ω | ausentes | perguntas | binária F | binária B | escada C até ω+1 | F / escada |
|--:|--:|--:|---|--:|--:|--:|--:|
| 20 | 5 | 95 | K11 não, K6 não, K3 sim, K4 sim, K5 sim | 1.00e+7 | 2.17e+7 | 180747 | 55.4 |
| 20 | 12 | 20 | K11 sim, K16 não, K13 não, K12 sim | 2.42e+7 | 7.53e+6 | 2.96e+6 | 8.2 |
| 30 | 7 | 218 | K16 não, K8 não, K4 sim, K6 sim, K7 sim | 1.77e+10 | 3.36e+10 | 2.60e+7 | 680.3 |
| 40 | 28 | 78 | K21 sim, K31 não, K26 sim, K28 sim, K29 não | 3.83e+13 | 1.27e+13 | 3.29e+12 | 11.6 |

Parte 2, em grafos reais. O modo F para na primeira luz acesa quando a resposta é "sim". A
escada usa o modo D só sobre os cliques que existem:

| grafo | ω | perguntas (camada, resposta, leituras) | binária F | escada | binária / escada |
|---|--:|---|--:|--:|--:|
| G(16, 0.5) | 6 | K9 não 19160, K5 sim 1834, K7 não 21282, K6 sim 4184 | 46460 | 1307 | 35.5 |
| G(16, 0.9) | 10 | K9 sim 859, K13 não 5669, K11 não 50366, K10 sim 2067 | 58961 | 53929 | 1.1 |
| G(20, 0.5) | 5 | K11 não 322277, K6 não 72687, K3 sim 21, K4 sim 761, K5 sim 5469 | 401215 | 1688 | 237.7 |
| G(24, 0.5) | 5 | K13 não 5991901, K7 não 655378, K4 sim 412, K5 sim 4507, K6 não 251273 | 6903471 | 5056 | 1365.4 |
| G(24, 0.85) | 11 | K13 não 13629699, K7 sim 11964, K10 sim 381236, K11 sim 791649, K12 não 14602722 | 29417270 | 288863 | 101.8 |

**Leitura.**

- **Não: para a busca binária, os modos diretos são o pior caminho.** Eles perderam para a escada em
  todos os casos, de 1.1 a 1365.4 vezes.
- **Por quê.** A primeira pergunta cai no meio, e o meio é a **maior** camada: C(n, n/2). Um "não"
  obriga a ler a camada inteira, porque o modo direto não sabe quais luzes pular. A escada só visita
  grupos que crescem de um clique que já existe. As luzes apagadas de baixo nunca viram trabalho em
  cima.
- **Isso confirma a §28 por outro lado.** Lá, a busca binária deu certo porque cada pergunta usava
  ramificação, que poda. Com modo direto não há poda. Os modos que usam a camada de baixo (A, C, D)
  é que poupam, porque a camada de baixo funciona como poda.
- Onde o modo direto serve (juízo): para perguntar sobre um k pequeno, ou para conferir de uma vez um
  k que já se suspeita.

## Algum modo olha o grafo inteiro de uma vez? (acréscimo de 2026-11-02)

Pergunta do Guilherme. Os modos A a F olham uma camada por vez. Já existe, no relatório, o que
cruza a matriz inteira: a §34 (Nešetřil–Poljak, e Motzkin–Straus só citado) e a §35 (placar: os
cruzamentos de matriz perdem para a MCQ). Aqui se medem três contas que usam a matriz A inteira e
devolvem algo sobre ω de uma vez `[NÃO LIDO — enunciados de memória]`:

- **teto espectral:** ω ≤ λ1 + 1 (λ1 = maior autovalor de A; Wilf 1967);
- **piso espectral:** ω ≥ n / (n − λ1) (Wilf 1986);
- **Motzkin–Straus:** o máximo de xᵀAx, com x ≥ 0 e soma 1, vale 1 − 1/ω. Ele é aproximado pela
  dinâmica do replicador, x ← x∘(Ax)/(xᵀAx), que parte do centro e só faz contas com a matriz
  inteira.

Script: `node grafo-inteiro.js` (em `experimentos/`). Saída:

| grafo | ω exato | piso espectral | Motzkin–Straus: k / tamanho do suporte / suporte é clique? | teto espectral |
|---|--:|--:|---|--:|
| G(20, 0.5) | 6 | 3 | 6 / 8 / não | 12 |
| G(20, 0.9) | 13 | 8 | 13 / 13 / sim | 18 |
| G(30, 0.5) | 6 | 2 | 6 / 6 / sim | 15 |
| G(30, 0.7) | 9 | 3 | 8 / 10 / não | 20 |
| G(30, 0.5) + K12 | 12 | 3 | 12 / 12 / sim | 18 |
| G(40, 0.5) | 7 | 3 | 6 / 9 / não | 21 |
| G(40, 0.8) | 12 | 5 | 12 / 15 / não | 31 |
| G(40, 0.3) + K15 | 15 | 2 | 15 / 15 / sim | 18 |
| G(60, 0.5) | 8 | 3 | 6 / 8 / não | 31 |
| G(60, 0.9) | 25 | 9 | 25 / 28 / não | 53 |
| G(60, 0.5) + K20 | 20 | 3 | 20 / 20 / sim | 35 |

`ACERTOS de ω exato em 11 grafos | piso espectral 0 | Motzkin–Straus do centro 8 | teto espectral 0`.

**Leitura.**

- **Os dois tetos e pisos espectrais olham o grafo inteiro, mas ficam longe.** Nenhum dos dois
  acertou ω em nenhum caso. O teto chega a ser o dobro de ω (G(60, 0.5): 31 contra 8).
- **Motzkin–Straus é a única conta exata que olha o grafo inteiro.** O número que ela devolve "é" ω,
  e o 8 de 11 acima precisa ser lido com cuidado:
  - em 5 dos 8 acertos, o suporte final é um clique de tamanho ω. Só esses 5 estão **certificados**,
    e 3 deles são cliques plantados;
  - nos outros 3 acertos, o suporte não é clique: o replicador não chegou a um ponto limpo, e o k
    veio de arredondar.
- **Por que isso não resolve.** Achar o máximo **global** de xᵀAx é tão difícil quanto o clique
  máximo `[NÃO LIDO — de memória]`. O replicador acha máximos **locais**, e um local dá um clique
  maximal, que pode não ser o maior. Além disso, ele não dá a prova do "não existe maior": o único
  teto aqui é o espectral, que está longe.
- **Leitura geral (juízo).** Olhar o grafo inteiro de uma vez dá respostas **rápidas e vagas** (os
  espectros) ou **exatas e difíceis** (Motzkin–Straus). É a mesma troca da §35: a matriz responde
  muitas perguntas juntas, e o clique máximo é uma pergunta só.

**O que a poda espectral poupa, em tempo** (pergunta do Guilherme: comparar o tempo dos tamanhos
removidos com o tempo de calcular λ1). Script: `node espectro-poda.js` (em `experimentos/`). A
busca binária usa uma ramificação com teto de cores por pergunta, como na §28 do relatório. Saída:

| grafo | ω | λ1 (ms) | piso..teto | removidos | verificar removidos por modo F (leituras) | binária em [1, n]: perguntas / nós / ms | binária em [piso, teto] |
|---|--:|--:|---|---|--:|---|---|
| G(30, 0.5) | 6 | 12.9 | 2..15 | 16 de 30 | 6.71e+10 | 5 / 34 / 0.6 | 4 / 29 / 0.2 |
| G(60, 0.5) | 8 | 15.5 | 3..31 | 31 de 60 | 2.28e+20 | 6 / 160 / 0.8 | 5 / 155 / 1.0 |
| G(60, 0.9) | 26 | 15.7 | 10..54 | 15 de 60 | 6.22e+11 | 6 / 367 / 1.3 | 5 / 206 / 0.8 |
| G(100, 0.5) | 9 | 36.9 | 2..50 | 51 de 100 | 8.47e+32 | 7 / 632 / 2.1 | 6 / 809 / 2.5 |
| G(100, 0.7) | 16 | 71.6 | 4..71 | 32 de 100 | 2.07e+28 | 6 / 3859 / 13.2 | 6 / 4466 / 19.6 |
| G(150, 0.5) | 10 | 72.9 | 3..77 | 75 de 150 | 1.61e+48 | 7 / 7088 / 21.2 | 7 / 6454 / 16.5 |

(as linhas G(30, 0.9) e G(60, 0.7) estão na saída do script)

- **Contra o modo F, a poda parece gigante:** os tamanhos removidos custariam até 1.61e+48 leituras.
  Mas ninguém verifica esses tamanhos assim.
- **Contra a busca binária com ramificação, a poda quase não poupa.** As perguntas longe de ω já
  eram quase de graça: é a leitura 2 da §28. A busca com o intervalo podado economizou no máximo
  uma pergunta. Em G(100, 0.5) e G(100, 0.7), ela gastou **mais** nós, porque o caminho das perguntas
  mudou.
- **Calcular λ1 custou mais que a busca inteira** em todos os casos medidos: de 10.1 a 72.9 ms,
  contra 0.2 a 21.2 ms da busca. A potência da matriz com 2000 passos é cara, e um λ1 com menos
  passos custaria menos `[hipotese]`. Mas a poda não tem o que poupar, porque o custo está nas duas
  perguntas do limiar (K_ω e K_{ω+1}), e o espectro não chega perto delas.
- **Juízo:** o espectro corta o que já era barato. Um teto só ajuda se ficar perto de ω+1.

**Não medido, e é o próximo candidato forte:** o número theta de Lovász, ϑ(Ḡ). Ele olha o grafo
inteiro, é um teto calculável em tempo polinomial (programação semidefinida) e fica entre ω e o
número cromático `[NÃO LIDO — de memória]`. É o melhor teto "de uma vez" conhecido, e este lab ainda
não tem um solver para ele.

## Os zeros da cadeia de bits (acréscimo de 2026-11-02)

**Pedido do Guilherme.** "Precisamos usar a informação dos 0 da cadeia de bits também, estamos olhando
apenas os 1."

**O que um 0 diz.** Um 1 em L_k é um clique; um 0 é um grupo que não é clique.

`node experimentos/zeros-certificado.js` (CONFERENCIA 1867776/1867776, em todos os grafos de 6 vértices):
um grupo é 0 em L_k **se e só se** contém uma aresta ausente de G. Prova curta: se não é clique, falta
um par; se falta um par, não é clique. Então:

- os 0 de todas as camadas já estão nos 0 de G, porque NOT L_k = OU das máscaras das ausentes, que é o
  modo B pelo avesso;
- os 0 das camadas de cima não trazem informação nova; eles são a "sombra para cima" dos 0 de G.

**Precedência interna.** Os 0 de G já foram usados no relatório:
[[research/labs/clique-maximo-espacos/relatorio-2026-10-29.md]]:
- §23 (2): descida pelas ausentes, com limite por emparelhamento;
- §25: o "lado contrário", com coloração como limite;
- regra X16: clique máximo = n − menor cobertura das ausentes.

O que esta seção acrescenta é a leitura em bits. Os 0 servem para provar **"não existe K_m" sem ler as
C(n, m) luzes**: um certificado curto feito só de 0 diz que L_m inteiro é zero.

**Três certificados de 0**, todos com limite ≥ ω conferido em cada caso:
- **emparelhamento:** r ausentes disjuntas, e um clique perde 1 vértice de cada, logo ω ≤ n − r;
- **cores:** grupos sem aresta dentro, e um clique pega 1 de cada, logo ω ≤ cores (DSATUR);
- **cores − blocos de 3:** três cores cuja união não tem triângulo, ou seja, o pedaço de L_3 ali dentro
  é todo 0. Um clique pega no máximo 2 delas, e cada bloco poupa 1.

| grafo | ω | emparelhamento | cores | cores − blocos de 3 | ms certificado | ms ramificação |
|---|---|---|---|---|---|---|
| G(30, 0.5) | 6 | 16 | 8 | 7 | 0.7 | 0.2 |
| G(30, 0.7) | 10 | 17 | 11 | **10** | 0.2 | 0.3 |
| G(30, 0.95) | 24 | **24** | **24** | **24** | 1.0 | 0.2 |
| G(60, 0.5) | 8 | 31 | 12 | 11 | 0.9 | 0.5 |
| G(60, 0.9) | 23 | 32 | 26 | 26 | 2.2 | 6.2 |
| G(100, 0.7) | 15 | 51 | 28 | 27 | 5.9 | 9.0 |
| G(100, 0.9) | 32 | 55 | 44 | 39 | 4.7 | 297.9 |
| G(100, 0.5) + K25 | 25 | 51 | **25** | **25** | 5.4 | 0.1 |

(13 grafos no total; as outras linhas estão na saída do script)

O script dá FECHA (limite = ω) em 13 grafos: emparelhamento 1, cores 5, cores − blocos de 3 6. A
DISTANCIA MEDIA até ω é 16.46 para o emparelhamento, 3.92 para cores e 3.23 para cores − blocos de 3.

**Leitura.**
- **Os 0 dão a prova do "não", que é o gargalo.** Quando o certificado fecha, "não existe K_{ω+1}" fica
  provado sem ramificar e sem ler a camada.
- **O emparelhamento é fraco** fora do grafo muito denso: em G(100, 0.5) dá 51 para ω = 9. Cada ausente
  "custa" 2 vértices para poupar 1.
- **As cores são o certificado de 0 que funciona.** Cada cor junta muitos 0 de uma vez.
- **Os blocos de 3 (usar os 0 de L_3) ajudam um pouco:** fecharam um caso a mais (G(30, 0.7)) e
  baixaram G(100, 0.9) de 44 para 39. Mas ainda ficam longe de ω no grafo aleatório médio.
- **O certificado é rápido** (0.2 a 5.9 ms). Ganhou da ramificação inteira em G(60, 0.9) e
  G(100, 0.9), mas nesses grafos não fechou.
- **Juízo:** usar os 0 é exatamente a metade que faltava na escada; a escada só sabe dizer "sim".
  O vão que sobra é χ > ω: há grafos em que nenhuma divisão em cores chega a ω.

**Precedência externa.** Cores como limite são as da MCQ (Tomita). Juntar cores que não podem estar
todas no clique é a ideia dos limites por MaxSAT e "infra-cromáticos" (Li e Quan; San Segundo)
`[NÃO LIDO — atribuição de memória]`. Não reivindicar como novo.

## Modo contador: a aresta como conjunto, soma no lugar do AND (acréscimo de 2026-11-02)

**Ideia do Guilherme.** "Uma aresta representa um conjunto (exemplo 1 3 3 1). Precisamos dar um valor a esse
conjunto e uma forma automática de testar se um desses cliques foi completado."

**Leitura usada `[juizo]`.** 1 3 3 1 é a linha 3 do triângulo de Pascal, o perfil de um K_3 completo:
1 vazio, 3 vértices, 3 arestas e 1 triângulo. Um grupo de k vértices está completo quando tem as C(k,2)
arestas da linha k.

**Como funciona** (`node experimentos/contador-de-arestas.js`):
1. Cada grupo de k vértices ganha uma **casa** de b bits num número inteiro.
2. **O valor do conjunto da aresta e** é K_e, um 1 na casa de cada grupo que contém e.
3. **N_k = soma dos K_e das arestas presentes.** Cada casa guarda quantas arestas o seu grupo tem.
4. **Teste automático:** some 2^(b−1) − C(k,2) em toda casa. O bit de cima da casa acende **se e só
   se** ela tinha C(k,2). Um AND com a máscara dos bits de cima marca todos os cliques de uma vez.
   b é o menor com 2^(b−1) ≥ C(k,2), então nenhuma casa vaza para a vizinha.

**Exemplo 5v** (sem {1,3} e {4,5}; saída EXEMPLO do script):

| k | bits por casa | alvo | casas (grupo 1 primeiro) | resultado |
|---|---|---|---|---|
| 2 | 1 | 1 | 1 0 1 1 1 1 1 1 1 0 | L2 = 509 |
| 3 | 3 | 3 | 2 3 3 2 2 2 3 3 2 2 | L3 = 198 = bruto |
| 4 | 4 | 6 | 5 5 5 4 5 | L4 = 0 = bruto |

Conferência: CONFERENCIA 23920/23920 contra força bruta, em todo k, com grafos de 6 vértices
(1 em cada 7) e 60 grafos aleatórios de 7 a 12 vértices.

**Leitura.**
- **O modo funciona para todo k**, com uma soma e um teste de bit de cima.
- **Ele guarda mais que os modos de AND.** A casa diz quantas arestas faltam. Em L4 do 5v, as casas
  de valor 5 são "quase K_4", e falta só uma aresta. Aqui os 0 da seção anterior ganham uma medida:
  falta = C(k,2) − casa.
- **O preço é o tamanho.** Cada grupo gasta b bits em vez de 1. Em n = 30 o script dá TAMANHO
  12180 bits contra 4060 luzes (k = 3) e 691945800 contra 86493225 (k = 12). O número ainda tem
  uma casa por grupo de k, a mesma barreira C(n,k) de todos os modos de camada.
- **Parentesco interno `[juizo]`:** é o primo-mod (§11 do relatório) com soma no lugar de produto.
  No primo-mod, N é um produto de primos e o grupo está completo quando P_S divide N. Aqui, contar
  arestas é o expoente desse produto, e completar é a casa chegar ao alvo. É também o modo B pelo
  avesso: soma as presentes em vez de apagar pelas ausentes.

**Precedência externa.** Somar contadores lado a lado numa palavra e testar pelo bit de cima é a
técnica SWAR, "SIMD dentro de um registrador" `[NÃO LIDO — de memória]`.

### O que a visão de contador revela (acréscimo de 2026-11-02)

**Pergunta do Guilherme.** "É outra forma de ver o problema, geralmente revela algo. O que podemos aprender e
como usar o que aprendemos?"

`node experimentos/contador-momentos.js` mede três coisas.

**(1) Tudo é linear até o último passo.** O script imprime LINEAR 26123/26123: (k−2)·e(S) = soma de e(S−v) para
todo grupo S, porque cada aresta de S fica em k−2 filhos. Então as casas de qualquer camada são somas das
casas de baixo, e das arestas. A única conta que não é soma é o teste final "casa = C(k,2)".
**Aprendizado:** toda a dificuldade mora num só passo, o limiar.

**(2) As médias só dizem "sim", e dizem pouco.** Se nenhuma casa chega a m = C(k,2), então soma d² ≤ (m−1)·soma d.
As duas somas saem só do número de arestas e das "cerejas" (pares de arestas com uma ponta em comum), sem
olhar grupo nenhum (FORMULA 9/9 contra a contagem grupo a grupo). Quando a desigualdade quebra, K_k existe.

| grafo | ω | maior k provado por momentos | maior k por Turán |
|---|---|---|---|
| G(30, 0.9) | 16 | 5 | 8 |
| G(60, 0.9) | 23 | 5 | 9 |
| G(100, 0.5) | 10 | 3 | 3 |
| G(100, 0.9) | 32 | 5 | 10 |
| G(100, 0.5) + K25 | 25 | 3 | 3 |

O motivo: um clique é **uma casa fora da curva**, e a média dilui uma casa entre C(n,k).

**(3) O "não" não sai de contagem.** O script mostra a linha NAO: o grafo 7 (estrela de 3 arestas, ω = 2) e o
grafo 35 (triângulo, ω = 3) têm os mesmos |E| = 3 e P2 = 3. Então eles têm as mesmas somas d e d² em toda
camada, e só um tem o triângulo. Médias não enxergam uma casa sozinha.

**Como usar `[juizo]`:**
- **Não procurar o "não" em totais.** Total, média, momento e espectro (seção "Algum modo olha o grafo
  inteiro") são todos médias, e todos falharam no mesmo lugar. A prova do "não" tem de vir de **arrumação**
  dos zeros, como as cores da seção dos zeros, e não de quantidade.
- **Gastar esforço só no limiar.** A parte linear pode ser feita por qualquer conta rápida (matriz, número
  grande). O que custa é decidir "casa = alvo", e é ali que a pesquisa deve morar.
- **Usar a casa como "quanto falta"** para guiar a busca até os quase-cliques `[hipotese]`, não medido.

### Busca guiada pelo "quanto falta" (acréscimo de 2026-11-02)

**Pedido do Guilherme.** Testar a casa como "quanto falta" para guiar a busca.

**Como funciona** (`node experimentos/quanto-falta.js`):
- Para um k fixo, a busca guarda **um só** grupo S e o seu quanto falta D = C(k,2) − e(S).
- A cada passo, troca o vértice de S com mais ausentes dentro pelo vértice de fora que mais baixa D.
- Uma lista tabu curta impede de voltar no passo seguinte.
- Quando D = 0, achou K_k e sobe para k + 1.
- Ela não guarda camada nenhuma: anda de casa em casa.
- "Juntas" = a guiada dá o recorde, e a ramificação com cores só prova.

| grafo | ω | ramificação: ms até ter ω / até provar | guiada: maior k / ms até ω | juntas: guiada + prova |
|---|---|---|---|---|
| G(100, 0.5) | 10 | 3.1 / 4.1 | 10 / 92.0 | 331.5 + 3.3 |
| G(100, 0.7) | 14 | 0.4 / 31.2 | 14 / 0.8 | 140.5 + 25.0 |
| G(100, 0.9) | 30 | 1.8 / 502.0 | 30 / 1.7 | 126.9 + 456.0 |
| G(150, 0.7) | 18 | 6.3 / 145.7 | 16 / − | 229.9 + 145.6 |
| G(200, 0.7) + K25 | 25 | 118.9 / 213.8 | 20 / − | 651.3 + 186.2 |
| G(120, 0.9) | 33 | 1059.4 / 1860.3 | 33 / 33.9 | 177.2 + 1776.0 |

(10 grafos; as outras linhas estão na saída do script)

O script dá GUIADA CHEGOU A ω em 6 de 10 grafos, e JUNTAS mais rápidas que a ramificação sozinha em 0 de 10.

**Leitura.**
- **O quanto falta acha o "sim" rápido no grafo denso:** em G(120, 0.9), 33.9 ms contra 1059.4 ms da ramificação
  até ter ω. Mas ela erra em 4 de 10: em G(200, 0.7) + K25 parou em 20 e não achou o clique plantado.
- **Dar ω de presente quase não encurta a prova.** Em G(120, 0.9), a prova caiu de 1860.3 para 1776.0 ms. Em
  G(100, 0.9), de 502.0 para 456.0 ms.
- **Isto mede o gargalo direto:** mesmo sabendo a resposta, quase todo o tempo vai em provar "não existe
  K_{ω+1}". A guiada também gasta a maior parte do tempo dela tentando, sem sucesso, o k = ω + 1.
- **Juízo:** o quanto falta é bom para achar, inútil para provar. Ele confirma a lição da visão de contador.
  O "não" tem de vir da arrumação dos zeros, e não da busca.

**Precedência externa.** Busca local de k fixo com tabu é a família de heurísticas de clique por troca de
vértices `[NÃO LIDO — de memória]`. Não reivindicar como novo.

**Precedência externa.** A contagem por momentos é a ideia de Goodman e da contagem de subgrafos; Turán é o
teorema clássico de densidade `[NÃO LIDO — de memória]`.

## O gargalo pelas contagens de cliques inferiores (acréscimo de 2026-11-02)

**Hipótese do Guilherme.** Foco no gargalo, que é provar que não existe um clique maior. "A contagem de cliques
inferiores já nos diz se pode ou não ter um clique superior."

**Por quê.** Um K_m tem C(m,j) cliques de tamanho j dentro dele. Sem cliques pequenos suficientes, não há o
grande.

`node experimentos/contagem-inferior.js` (para com erro se algum teste matar um K_ω que existe; não parou).

**(G) Versão global: só os totais c_j.** Todos os 2^21 grafos de 7 vértices:

| totais usados | decidem? | vetores ambíguos (um grafo com, outro sem) | exemplo |
|---|---|---|---|
| c_1, c_2 → K_3 | não | 10 de 22 | 7 vértices, 3 arestas |
| c_1..c_3 → K_4 | não | 17 de 110 | 7, 9, 4 |
| c_1..c_4 → K_5 | sim, em 7 vértices | 0 de 152 | − |

Os totais **não** decidem em geral: com os mesmos 9 arestas e 4 triângulos, um grafo tem K_4 e outro não. É a
lição da visão de contador: um total não enxerga onde as peças estão.

**(L) Versão local: contar por peça e descascar.** Uma peça só pode estar num K_m se tem cliques maiores
vivos em volta dela:
- **L1:** vértice vivo só se está em ≥ m−1 arestas vivas (núcleo);
- **L2:** + aresta viva só se está em ≥ m−2 triângulos vivos;
- **L3:** + triângulo vivo só se está em ≥ m−3 K_4 vivos.

Repete até parar. Se tudo morre, "não existe K_m" está provado. É uma prova curta e conferível.

Em 1 de cada 16 grafos de 7 vértices (131072), o script mede quantos têm "não existe K_{ω+1}" provado:
L1 110167, L2 131012, **L3 131072 (todos)**, cores DSATUR 127866.

Grafos maiores, com m = ω+1 (vértices vivos depois de L1 / L2 / L3; 0 = provado):

| grafo | ω | L1 / L2 / L3 | ms L3 | cores DSATUR |
|---|---|---|---|---|
| G(30, 0.3) | 5 | 29 / **0** / 0 | 0.6 | **5** |
| G(30, 0.5) | 6 | 30 / **0** / 0 | 1.1 | 7 |
| G(30, 0.9) | 18 | 30 / 30 / **0** | 31.2 | **18** |
| G(60, 0.2) | 4 | 60 / **0** / 0 | 0.4 | 6 |
| G(60, 0.5) | 8 | 60 / 60 / **0** | 15.3 | 12 |
| G(60, 0.3) + K12 | 12 | 59 / **0** / 0 | 3.0 | **12** |
| G(60, 0.9) | 24 | 60 / 60 / 60 | 284.2 | 27 |
| Moon–Moser 30 | 10 | 30 / 30 / 30 | 14.3 | **10** |

**Leitura.**
- **A hipótese vale na forma local, não na global.** Total sozinho não decide. Contar **em volta de cada peça**
  e repetir provou o "não" em 6 de 8 grafos e em todos os 131072 de 7 vértices testados.
- **Descascar e cores se completam.** Em G(60, 0.5), L3 provou e as cores pararam em 12, para ω = 8. No
  Moon–Moser foi o contrário: as cores provaram e L3 não. Juntas, só G(60, 0.9) ficou sem prova.
- **Cada nível sobe um degrau e custa mais.** L2 olha triângulos (n³) e L3 olha K_4 (n⁴). Um nível m−1 seria
  a força bruta inteira. A pergunta passa a ser **de qual nível cada grafo precisa** `[hipotese]`.
- **Juízo:** este é o primeiro certificado do "não" deste lab que nasce das camadas, e não das cores. É a
  escada das camadas usada ao contrário: as camadas de baixo, contadas peça por peça, matam a de cima.

### De qual nível cada grafo precisa (acréscimo de 2026-11-02)

**Pedido do Guilherme.** Testar níveis acima de L3 e achar o menor nível que prova o "não" em cada grafo.

`node experimentos/descascar-niveis.js` usa o descascar no nível J:
- um i-clique com i < J fica vivo só se está em ≥ m−i (i+1)-cliques vivos;
- no topo, um J-clique fica vivo só se tem ≥ m−J extensões com todos os J-subconjuntos vivos;
- o nível J = ω sempre prova, então J ≤ ω.

Conferência: em m = ω nunca mata tudo (o script para com erro se matar; não parou).

**Grafos pequenos.** Em 600 grafos de 8 a 12 vértices, a linha DISTRIBUICAO dá o menor J sempre entre 1 e 4.
J = ω só apareceu com ω ≤ 2 (14 casos de J = 2, ω = 2).

**Grafos maiores e famílias simétricas:**

| grafo | ω | menor nível J | cliques guardados | ms descascar | ms ramificação |
|---|---|---|---|---|---|
| G(30, 0.5) | 6 | 2 | 236 | 3.4 | 0.0 |
| G(30, 0.9) | 16 | 4 | 18354 | 907.6 | 0.1 |
| G(60, 0.5) | 8 | 3 | 5249 | 73.5 | 0.7 |
| G(60, 0.7) | 13 | 4 | 76427 | 3824.5 | 1.6 |
| G(60, 0.9) | 24 | > 4 (passou de 2000000 cliques) | − | − | 7.0 |
| G(60, 0.5) + K15 | 15 | 2 | 976 | 26.5 | 0.2 |
| Paley 29 | 4 | **4 = ω** | 841 | 2.4 | 0.1 |
| Paley 37 | 4 | **4 = ω** | 1813 | 5.4 | 0.4 |
| Moon–Moser 15 | 5 | **5 = ω** | 1023 | 3.0 | 0.0 |
| Moon–Moser 24 | 8 | **8 = ω** | 65535 | 358.5 | 0.0 |

(13 casos; as outras linhas estão na saída do script)

**Leitura.**
- **No grafo aleatório basta um nível baixo:** J de 2 a 4, mesmo com ω = 16. As contagens locais de cliques
  pequenos já matam o clique grande.
- **No grafo simétrico, nenhum nível abaixo de ω basta.** Paley e Moon–Moser precisaram de J = ω, ou seja, de
  listar todos os ω-cliques. É a força bruta.
- **Por quê:** num grafo simétrico, toda peça de um mesmo tamanho tem o mesmo número de extensões. Se uma peça
  passa no teste, todas passam, e nada morre até o último degrau. Contar só vê diferenças, e a simetria apaga as
  diferenças. É a lição da visão de contador de novo, agora dentro do descascar.
- **Pelo critério de pior caso do lab, os simétricos são o caso que importa.** Ali o descascar vira força bruta.
- **Tempo:** a ramificação ganhou em todos os casos medidos. Este código guarda os cliques em conjuntos de texto e
  não foi otimizado, então o ms do descascar está inflado `[juizo]`. Mas o número de cliques guardados (76427 em
  G(60, 0.7)) já é muito maior que os nós da ramificação.
- **Juízo:** para o "não" no pior caso, contar peças não basta. Falta algo que use a simetria em vez de sofrer com
  ela, como o argumento de órbitas da OP-970 (Relação 2), já citado na seção dos giros em Z_p.

### Usar a simetria em vez de sofrer com ela (acréscimo de 2026-11-02)

**Pedido do Guilherme.** "Falta algo que use a simetria em vez de sofrer com ela, como o argumento de órbitas
da OP-970. Explore mais."

**Base.** A OP-970, Relação 2
([[research/oportunidades/OP-970-primos-da-forma-2-n-3-quais-expoentes-e-o-que-bloqueia-os-ou.md]]), mostra que
num circulante com p primo os cliques andam em rodas de exatamente p. Para o "não" isso dá: se existe um K_m,
existe um em cada posição da roda, então basta procurar um que passe por um ponto fixo.

`node experimentos/simetria-orbitas.js` compara cinco provas de ω, todas exatas e iguais entre si (o script
para com erro se alguma divergir):
- **(a)** ramificação com cores, sem simetria;
- **(b)** fixar um vértice: ω = 1 + ω(vizinhos de 0);
- **(c)** fixar uma aresta, só no Paley, onde todas as arestas são iguais: ω = 2 + ω(vizinhos comuns de 0 e 1);
- **(d)** ramificação por órbitas: em cada nó, as simetrias que preservam o nó separam os candidatos em órbitas,
  e a busca ramifica em "v entra" ou "ninguém da órbita de v entra";
- **(e)** descascar (descascar-niveis.js) dentro do pedaço que sobra em (c).

| grafo | simetrias | ω | (a) nós | (b) nós | (c) nós | (d) nós | (e) pedaço: vértices, menor nível |
|---|---|---|---|---|---|---|---|
| Paley 29 | 406 | 4 | 51 | 9 | 3 | 9 | 6, 2 de ω=2 |
| Paley 53 | 1378 | 5 | 397 | 19 | 4 | 21 | 12, 3 de ω=3 |
| Paley 73 | 2628 | 5 | 1384 | 77 | 13 | 25 | 17, 2 de ω=3 |
| Paley 97 | 4656 | 6 | 4343 | 241 | 24 | 47 | 23, 4 de ω=4 |
| Paley 101 | 5050 | 5 | 7692 | 344 | 27 | 43 | 24, 3 de ω=3 |
| Paley 109 | 5886 | 6 | 6431 | 330 | 28 | 55 | 26, 4 de ω=4 |
| Paley 113 | 6328 | 7 | 2610 | 128 | 14 | 31 | 27, 3 de ω=5 |
| circulante 151 | 302 | 12 | 2191 | 137 | − | 163 | − |
| Moon–Moser 12 | 31104 | 4 | 5 | 4 | − | 9 | − |

(16 casos; as outras linhas estão na saída do script)

**Leitura.**
- **Usar a simetria funciona.** Fixar uma aresta no Paley 101 levou a prova de 7692 nós para 27. O ganho cresce com
  p: de 51/3 no Paley 29 para 7692/27 no Paley 101.
- **Mas o ganho tem teto, e o teto é o tamanho do grupo.** O grupo do Paley tem p(p−1)/2 simetrias (coluna
  "simetrias", 406 = 29·28/2) e o grafo tem p(p−1)/4 arestas. Então uma aresta fixa só tem 2 simetrias sobrando
  (conta: grupo ÷ arestas). Fixar a aresta gasta quase toda a simetria de uma vez. O pedaço que sobra quase não é
  simétrico, e a parte exponencial mora nele.
- **Por isso as órbitas mais fundo (d) não ganharam de (c):** depois do primeiro passo, quase não há órbita para
  usar. Um grupo de tamanho polinomial só poupa um fator polinomial `[juizo]`.
- **Dentro do pedaço, contar às vezes volta a funcionar:** no Paley 113 bastou o nível 3 para ω = 5, e no Paley 73
  o nível 2 para ω = 3. Mas no Paley 53, 97 e 109 o pedaço ainda pediu nível = ω.
- **Juízo:** a simetria resolve o **topo** da prova (um fator do tamanho do grupo), e a contagem ou as cores
  precisam resolver o **pedaço**. Simetria e contagem se completam, como já se completavam descascar e cores.
  Para o "não" no pior caso, o pedaço do Paley é o alvo `[hipotese]`: um grafo pequeno, com pouca simetria, onde
  nenhuma das ferramentas medidas prova sempre com custo baixo.

**Precedência externa.** Ramificação por órbitas ("orbital branching", Ostrowski, Linderoth e outros) e quebra de
simetria em programação inteira `[NÃO LIDO — atribuição de memória]`. O grupo do Paley ser x → ax + b com a
quadrado é `[relato: de memória; o script confere só circulante e Moon–Moser]`. Não reivindicar como novo.

### Pior caso em grafos gerais, sem famílias (acréscimo de 2026-11-02)

**Pedido do Guilherme.** "Sem Paley, apenas grafos gerais." O critério do lab vale: o pior caso sobre os grafos de
cada n, sem famílias escolhidas.

**Pergunta.** Qual é o **maior** nível J que algum grafo de n vértices exige para o descascar provar "não existe
K_{ω+1}"? O nível J custa cerca de n^J, e J = ω é a força bruta.

`node experimentos/nao-pior-caso-geral.js` roda em duas partes:
- exaustivo: todos os grafos de 5 e 6 vértices;
- adversarial: de 8 a 14 vértices, começa de grafos sorteados e troca uma aresta por vez, sempre em busca do
  J maior.

| n | como | pior achado | grafos que exigem J = ω (com ω ≥ 2) |
|---|---|---|---|
| 5 | todos os 1024 | ω = 3, J = 2 | 97 |
| 6 | todos os 32768 | ω = 3, **J = 3 = ω** | 2872 |
| 8 | adversarial | ω = 4, **J = 4 = ω**, grau 6..6 | − |
| 10 | adversarial | ω = 5, **J = 5 = ω**, grau 8..8 | − |
| 12 | adversarial | ω = 6, J = 5, grau 6..10 | − |
| 14 | adversarial | ω = 6, **J = 6 = ω**, grau 5..12 | − |

(as arestas de cada pior grafo estão na saída do script)

**Leitura.**
- **No pior caso geral, contar peças é força bruta.** Em todo n de 6 a 14 (menos n = 12), a busca achou um grafo
  geral que exige J = ω. O J do pior caso cresce junto com ω.
- **Não é só simetria.** Os piores de n = 8 e n = 10 são regulares, com todos os graus iguais. Os de n = 12 e
  n = 14 têm graus de 6 a 10 e de 5 a 12. A busca começou de grafos sorteados e não recebeu família nenhuma.
- **O adversário é só um piso do pior caso:** pode haver grafos piores que a busca não achou. Isso só reforça
  a leitura.
- **Juízo:** a hipótese "a contagem de cliques inferiores diz se pode ter um superior" vale peça por peça no grafo
  típico. **No pior caso geral ela não poupa nada**, porque existe grafo em que só o último degrau decide. Junto
  com as seções anteriores, as rotas medidas para o "não" ficam assim:

| rota | falha no pior caso geral porque |
|---|---|
| totais e médias (contador, momentos, espectro) | não enxergam uma casa sozinha |
| cores | χ > ω existe |
| descascar por contagem | precisa de J = ω (esta tabela) |
| simetria | grafo geral não tem simetria |

## Pular as camadas até o clique já achado (acréscimo de 2026-11-02)

**Ideia do Guilherme.** Melhoria nos modos de camada: "quando encontrar um clique de tamanho X, ignorar os
cálculos para aquele tamanho de clique ou menor".

**Precedência interna.** A mesma ideia, na ramificação, é a §24 do relatório, e a poda por recorde da ramificação
já faz isso. A regra X17 ([[research/labs/clique-maximo-espacos/regras-de-exclusao.md]]) registra quando a parada
não dispara. Na busca guiada (seção "Busca guiada pelo quanto falta"), dar ω de presente encurtou a prova pouco.
Falta medir a ideia **nos modos de camada**, e é isso que esta seção faz.

**Como.** Na escada, L_{k+1} é montado a partir de L_k. Pular as camadas ≤ X obriga a montar L_{X+1} pelo modo
direto F, parando em cada grupo na primeira ausente, e depois seguir a escada D dali. O clique de tamanho X é dado de
graça, e X = ω é o melhor caso da ideia.

`node experimentos/pular-camadas.js` (leituras de aresta; o script para com erro se pular errar ω):

| grafo | ω | escada inteira = até L_ω + L_{ω+1} | pular, X = ω−2 | X = ω−1 | X = ω | pular / escada |
|---|---|---|---|---|---|---|
| G(20, 0.5) | 6 | 4117 = 4110 + 7 | 38754 | 99552 | 203126 | 9.41 |
| G(24, 0.8) | 10 | 124895 = 124876 + 19 | 6772032 | 10404517 | 13557750 | 54.22 |
| G(28, 0.7) | 9 | 86953 = 86934 + 19 | 8643333 | 18749469 | 34958150 | 99.40 |
| G(32, 0.7) | 9 | 157824 = 157824 + 0 | 34827445 | 93055223 | 214158367 | 220.67 |
| G(36, 0.6) | 9 | 115603 = 115594 + 9 | 71041775 | 219262342 | 587425900 | 614.53 |

(9 grafos; as outras linhas estão na saída do script)

**Leitura.**
- **Pular piorou em todos os 9 grafos, de 9.41 a 614.53 vezes.** E piora mais quanto mais se pula: X = ω foi o
  pior em todos.
- **Por quê:** na escada, a camada L_{ω+1}, que é o "não", custou quase nada (de 0 a 74 leituras), porque ela só
  estende os poucos ω-cliques que existem. Quem paga o "não" são as camadas de baixo: elas são a poda. Sem elas, o
  modo direto tem de ler todos os C(n, X+1) grupos.
- **Nos modos de camada, as camadas de baixo SÃO a prova do "não"** `[juizo]`. Na escada, o gargalo não é a última
  camada, mas a soma das camadas do meio (a §22 do relatório já viu isso na dobra).
- **Onde a ideia vale:** na ramificação, que já faz isso com o recorde (§24). Lá, um clique achado corta os ramos que
  não passam dele, sem perder a poda.

## Impacto da aresta com identificadores que se cancelam (acréscimo de 2026-11-02)

**Ideia do Guilherme.** Voltar ao impacto da aresta no grafo. Cada aresta soma, em cada camada, um número de
identificação de cada grupo que ela toca (1 3 3 1). Não se contam cliques. A soma é numa operação em que os
repetidos se eliminam, e uma operação no final diz se existe clique na camada.

**O 1 3 3 1 é o impacto da aresta.** `node experimentos/xor-identificadores.js` imprime a linha IMPACTO: com 5
vértices, a aresta {1,2} toca 1 3 3 1 grupos nas camadas 2 a 5, que é C(3, k−2). Em geral, uma aresta toca
C(n−2, k−2) grupos da camada k: a linha n−2 do triângulo de Pascal.

**"Repetidos se eliminam" = XOR** (soma sem vai-um, x XOR x = 0). Três versões, em todos os 32768 grafos de 6
vértices, contra a força bruta (erros nas camadas 3 / 4 / 5 / 6):

| versão | o que guarda | erros |
|---|---|---|
| X1: 1 bit por grupo | a paridade das arestas do grupo | 5757 / 27626 / 31572 / 16383 |
| XR, 4 bits por grupo, id sorteado | XOR dos ids das arestas presentes; clique se bate no alvo | 4923 / 18142 / 10252 / 2047 |
| XR, 8 bits | idem | 0 / 472 / 572 / 127 |
| XR, 16 bits | idem | **0 / 0 / 0 / 0** |
| XU, 16 bits: todas as casas num número só | um teste final num número | 26977 / 5142 / 171 / 0 |

**Leitura.**
- **Com 1 bit, cancelar repetidos apaga a conta.** Sobra só par ou ímpar. Um grupo com 1 aresta fica igual a um
  triângulo, porque 1 e 3 são ímpares.
- **Com identificadores sorteados de b bits, funciona.** Cada grupo termina igual ao seu alvo só se tem todas as
  arestas, a menos de um acerto por acaso (chance 1/2^b). Com 16 bits, zero erros em 6 vértices. Mas cada grupo
  gasta 16 bits, mais que os 3 a 5 bits do modo contador (TAMANHO de contador-de-arestas.js, k = 3 a 5), que é
  exato.
- **Um número só por camada (XU) não serve.** Somar todas as casas e comparar com o alvo total responde "**todos**
  os grupos estão completos?", e não "**existe** um completo?". Só acertou na camada 6, que tem um grupo só.
- **Por quê `[juizo]`:** somar (com ou sem vai-um) é linear, como a seção do contador mediu. "Todos completos" é
  um E, e cabe numa soma. "Existe um completo" é um OU, e não cabe: o OU precisa olhar casa por casa. O SWAR do
  modo contador olha todas as casas com um AND, mas o número ainda tem uma casa por grupo, C(n,k) casas.
- **O que a ideia acrescenta:** o modo é **dinâmico**. Tirar uma aresta é fazer o mesmo XOR de novo, e o grupo
  volta ao que era. Isso serve para um grafo que muda aresta a aresta. O modo contador também faz isso, com
  subtração.

**Precedência externa.** Identificadores sorteados com XOR e teste contra alvo são "fingerprinting" e hashing por
XOR (como Zobrist), e o isolamento por pesos aleatórios é Valiant–Vazirani e Mulmuley–Vazirani–Vazirani
`[NÃO LIDO — atribuição de memória]`. Não reivindicar como novo.

### Busca pelo melhor identificador (acréscimo de 2026-11-02)

**Pedido do Guilherme.** "Faça uma busca pelo melhor identificador, que traria os melhores resultados."

**Espaço de busca** (`node experimentos/melhor-identificador.js`):
- cada posição de aresta do grupo (ab, ac, bc, …) recebe um identificador v_j de b bits;
- operação: XOR, OR, AND ou SOMA mod 2^b;
- a operação roda sobre as arestas **presentes** ou sobre as **ausentes**;
- o teste é casa = alvo;
- "exato" quer dizer que nenhum grupo incompleto bate no alvo, para todo subconjunto de arestas.

A busca é exaustiva sobre os multiconjuntos de identificadores, com b crescente.

Menor b exato, em bits por grupo:

| operação | lado | k = 3 | k = 4 | k = 5 | exemplo |
|---|---|---|---|---|---|
| **OR** | **ausentes** | **1** | **1** | **1** | todos = 1 |
| **AND** | **ausentes** | **1** | **1** | **1** | todos = 0 (De Morgan do OR) |
| SOMA | presentes ou ausentes | 2 | 3 | > 3 (limite da busca) | todos = 1 (é o modo contador) |
| XOR | presentes ou ausentes | 3 | > 4 (limite) | > 3 (limite) | 1, 2, 4 |
| OR | presentes | 3 | > 4 (limite) | > 3 (limite) | 1, 2, 4 |
| AND | presentes | 3 | > 4 (limite) | > 3 (limite) | 3, 5, 6 |

**O melhor identificador é 1 bit por grupo, com OR sobre as arestas que faltam: é o modo B.**

**Por que os outros precisam de mais bits** (provas curtas):
- **XOR:** se b < C(k,2), os identificadores são linearmente dependentes, e algum conjunto deles dá XOR 0. Tirar
  essas arestas deixa a casa no alvo, e o grupo incompleto passa por clique. Então b ≥ C(k,2).
- **OR das presentes:** cada posição precisa de um bit que só ela acende. Sem isso, tirar aquela aresta não muda a
  casa. Então b ≥ C(k,2).
- **SOMA:** a casa conta as arestas e precisa distinguir C(k,2) das contagens menores, sem dar a volta. Então
  2^b > C(k,2), e são log₂ bits: é o modo contador.
- **OR das ausentes:** a pergunta "falta alguma aresta?" é um OU, e um bit guarda um OU. Pelo lado das presentes,
  a pergunta é "estão todas?", e é preciso lembrar cada posição.

**Custo do vencedor:**
- C(n,k) bits por camada, uma luz por grupo;
- uma operação por aresta **ausente** e por grupo que ela toca, C(n−2,k−2) grupos por aresta;
- no grafo denso faltam poucas arestas, e o custo é baixo; no ralo faltam muitas.

**Juízo:** a busca confirma, pelo lado dos identificadores, a seção dos zeros: o jeito mais barato de marcar um
clique é registrar o que **falta**. Nenhum identificador tira a camada da barreira de C(n,k) luzes; o que se
escolhe é só quantos bits cada luz custa, e o mínimo é 1.

## Cores e descascar numa regra só, contra a fábrica de piores casos (acréscimo de 2026-11-02)

**Pedido do Guilherme.** Testar as ideias 1 e 2 da lista de 2026-11-02:
- a "fábrica de piores casos" (busca adversarial);
- uma regra única que junta cores e descascar, aplicada em todo grafo, sem escolher por família.

**A regra.** No nível J, uma peça S de tamanho i fica viva só se o conjunto W das suas extensões vivas precisa de
≥ m − i cores (DSATUR). As cores de W são um teto para o clique dentro de W, então a regra nunca mata peça de um
K_m. O script confere isso: em m = ω sempre sobra alguém. O nível 0 é "cores do grafo inteiro ≤ ω". A regra
antiga (só contar) é o caso |W| ≥ m − i.

`node experimentos/nao-cores-descascar.js` (partes 1 a 3) e `node experimentos/nao-cores-descascar.js construcao`
(parte 4):

| teste | só contar | cores + descascar |
|---|---|---|
| todos os grafos de 5 vértices: pior nível / grafos que exigem nível = ω | 2 / 97 | 1 / 0 |
| todos os grafos de 6 vértices | 3 / 2872 | 1 / 0 |
| piores antigos (nao-pior-caso-geral.js), n = 8, 10, 12, 14 | 4, 5, 5, 6 | **0, 0, 0, 0** |
| fábrica nova contra a regra combinada, n = 8 a 16 | 2 (nos mesmos grafos) | **1** em todos (ω até 8) |
| **construção:** junção de 1, 2, 3 grafos de Grötzsch (n = 11, 22, 33; ω = 2, 4, 6) | 2, 4, 6 | **1, 2, 3** |

**Leitura.**
- **A regra combinada é muito mais forte que as duas sozinhas.** Ela derrubou todos os piores grafos antigos já no
  nível 0, e a fábrica não achou nenhum grafo geral de até 16 vértices que pedisse mais que o nível 1.
- **Mas a fábrica sorteada é fraca, e uma construção a derrota.** A junção de t cópias do grafo de Grötzsch
  (11 vértices, sem triângulo, precisa de 4 cores) tem ω = 2t e precisa de 4t cores. Cada vizinhança carrega cópias
  inteiras, então as cores locais ficam sempre acima do clique local. A regra combinada precisou do nível
  t = ω/2.
- **Ganho medido:** do nível ω (só contar) para o nível ω/2. O custo do nível J é cerca de n^J, então é a raiz
  quadrada da força bruta nessa família `[juizo]`. Continua exponencial.
- **O ciclo da fábrica funcionou como ideia** `[juizo]`: a regra nova derrubou os piores antigos, e um pior novo
  apareceu, desta vez por construção e não por sorteio. A próxima rodada seria uma regra que mate a junção de
  Grötzsch: um teto local melhor que as cores gulosas, como o theta de Lovász, que nunca foi medido aqui.
- **Limite esperado `[hipotese]`:** toda regra que roda em tempo polinomial deve ter o seu pior caso. Se não
  tivesse, o clique máximo teria prova curta do "não", e isso é a pergunta NP vs coNP. A fábrica não resolve isso:
  ela mede **quão longe** cada regra empurra o pior caso.

**Precedência externa.** Usar cores na vizinhança de cada vértice como teto é o que fazem os algoritmos de clique
com "re-coloração" e os limites por MaxSAT (Tomita, Li e Quan, San Segundo); a junção de Mycielski/Grötzsch como
grafo com ω pequeno e χ grande é clássica `[NÃO LIDO — atribuição de memória]`.

### Próxima rodada da fábrica: theta de Lovász no lugar das cores (acréscimo de 2026-11-02)

**Pedido do Guilherme.** Testar o theta de Lovász como a regra que mata a junção de Grötzsch.

**Como.** `node experimentos/theta-lovasz.js`. O teto usado é ω(G) ≤ ϑ(Ḡ) = menor λ_max(M) sobre matrizes M com 1 na
diagonal e nas arestas, e entradas livres nas não-arestas `[relato: forma de memória, NÃO LIDO]`. Qualquer escolha
das entradas livres dá um teto válido, então otimizar mal só enfraquece o teto e nunca o torna errado. O λ_max sai
do método de Jacobi, e as entradas livres descem pelo subgradiente.

Conferências do script:
- C5 dá 2.2362, contra √5 = 2.2361 esperado `[relato]`;
- o teto fica ≥ ω em 40/40 grafos sorteados;
- a regra local nunca matou um K_ω que existe.

A primeira rodada, com passo fixo, deu teto 10.190 na junção de 2, acima das 8 cores. O cálculo estava parando
cedo. Com passo proporcional a n, o resultado foi:

| grafo | n | ω | cores (DSATUR) | teto theta | nível cores + descascar | nível theta + descascar | ms theta |
|---|---|---|---|---|---|---|---|
| junção de 1 Grötzsch | 11 | 2 | 4 | 2.416 | 1 | **0** | 31 |
| junção de 2 Grötzsch | 22 | 4 | 8 | 4.825 | 2 | **0** | 244 |
| junção de 3 Grötzsch | 33 | 6 | 12 | 7.367 | 3 | **1** | 15575 |

A fábrica contra theta + descascar (busca curta, 3 x 150 trocas) deu nível 0, 0, 0 em n = 8, 10, 12.

**Leitura.**
- **O theta derruba a junção de Grötzsch:** nível 0, 0, 1 contra 1, 2, 3 das cores. É a regra da próxima rodada
  funcionando como o ciclo previa.
- **Mas o vão já aparece:** o teto cresce cerca de 2.4 por cópia (2.416, 4.825, 7.367), enquanto ω cresce 2 por
  cópia. O excesso soma, e com 3 cópias o teto global já passou de 7, por isso precisou do nível 1. A expectativa é
  que o nível volte a crescer com mais cópias, mais devagar que nas cores `[hipotese]`, não medido: a junção de 4
  não foi rodada pelo custo.
- **O preço é alto:** 15575 ms na junção de 3 contra frações de segundo das cores. O theta é polinomial, mas pesado
  nesta implementação.
- **Juízo:** cada rodada da fábrica empurra o pior caso para mais longe: só contar (nível ω), depois cores (ω/2), e
  agora theta, que é menor nesta família. Nenhuma rodada chegou a um nível fixo. Pela literatura, existem grafos
  em que ϑ fica muito acima de ω `[NÃO LIDO — de memória: Feige; Juhász]`, então a próxima construção já existe.

**Precedência externa.** O theta de Lovász (1979) como teto de ω, e o seu uso em ramificação de clique
`[NÃO LIDO — atribuição de memória]`.

**Precedência externa (do descascar, seções acima).** Núcleo (k-core), k-truss e a generalização para cliques (decomposição em "nucleus",
Sariyüce e outros, 2015) `[NÃO LIDO — atribuição de memória]`. Hierarquias de níveis desse tipo lembram
Sherali–Adams `[NÃO LIDO]`. Não reivindicar como novo.

## Perguntas abertas (hipóteses)

- ~~Existe uma ordem dos k-conjuntos em que as k cópias tenham, todas, poucos blocos?~~ Respondida
  acima: a ordem por giros em Z_p.
- `[hipotese]` Com n não primo, dá para evitar a folga usando órbitas curtas (os conjuntos que voltam
  a si mesmos antes de p giros) em vez de vértices extras?
- `[hipotese]` O campo de 61 luzes casa com a palavra de 64 bits. Uma camada em que cada palavra
  carrega um campo deixa de ter "vai um" entre campos. Isso pode servir à dobra local das §17 e
  §18 do relatório.
- `[hipotese]` Misturar os modos: usar B quando faltam poucas arestas e A no resto, com a
  escolha feita pela densidade de cada camada.
- `[hipotese]` Em vez da camada inteira, montar só as luzes que interessam: os conjuntos dentro
  da vizinhança de um vértice. Isso liga esta pesquisa à dobra local das §17 e §18 do relatório.

## Limites

- Os blocos foram contados nas duas ordens mais simples. Nenhuma outra ordem foi testada.
- "Bloco" é um modelo de custo e não um tempo medido: o relógio não foi medido.
- n vai até 30 e k até 4.
