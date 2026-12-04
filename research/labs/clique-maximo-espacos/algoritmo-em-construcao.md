---
id: research.labs.clique-maximo-espacos.algoritmo-em-construcao
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-04
atualizado_em: 2026-11-04
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Algoritmo em construção — passada pelas arestas + ligações dos 4-cliques

**Autor intelectual:** Guilherme Farias Lima. Este é o lugar fixo do algoritmo que ele está
construindo; cada sessão nova continua daqui. O agente (arquiteto, em chat) registra, mede e confere.

**Estado:** em construção. A parte 1 tem dedução e medição. A parte 2 está aberta. Sem parecer de
`revisor-critico` nem de `revisor-integrador` (`AGENTS.md` §2.5).

**De onde veio.** Seções "passada apaga ligações" e "regra dos índices" de
[[research/labs/clique-maximo-espacos/quatro-cliques-2026-11-03.md]], e o teste
`experimentos/ligacoes-validas.js testar`.

## A ideia, nas palavras dele

> A regra: duas peças ligadas dividem tudo menos um vértice cada. Os dois vértices que sobram formam
> o par de fora. Se o par de fora é aresta, as duas peças juntas formam um clique maior. Se o par de
> fora falta, a passada pelas arestas apaga essa ligação. Então, depois da passada, toda ligação que
> sobra já é um clique maior.
>
> Passar pelas arestas é a primeira parte, só garanta que é polinomial. A segunda parte é relacionar
> as ligações que sobraram. (Guilherme, chat, 2026-11-04)

## Os objetos

- **Peça:** um 4-conjunto de vértices. Fita L4 com um bit por peça: `C(n,4)` bits.
- **Ligação:** duas peças que dividem 3 vértices. Ela fica inteira descrita por `(S, {u,v})`:
  `S` = os 5 vértices da união e `{u,v}` = o par de fora. Cada 5-conjunto tem 10 pares, então há
  `10·C(n,5)` ligações.

## Parte 1 — a passada pelas arestas (polinomial: deduzido e medido)

**Passos:**

1. Liga todos os bits de L4 e da fita de ligações.
2. Para cada par `{u,v}` (1 passo para olhar se é aresta). Se o par **falta**:
   - apaga as peças que contêm `u` e `v`: `C(n−2,2)` passos;
   - apaga as ligações cujo par de fora é `{u,v}`: `C(n−2,3)` passos.
3. Leitura final: uma ligação vive se o bit dela está ligado **e** as duas peças das pontas vivem
   (1 passo por ligação).

**Teto (dedução).** Passos ≤ `C(n,4) + 20·C(n,5) + C(n,2) + C(n,2)·(C(n−2,2) + C(n−2,3))`. Cada
parcela é um polinômio em `n`, e a maior é de grau 5. Logo a parte 1 é `O(n^5)`. O pior caso é o
grafo vazio, em que todo par falta.

**O que sobra (dedução).** A peça `P` vive ⇔ nenhum par dentro dela falta ⇔ `P` é 4-clique. A
ligação `(S,{u,v})` vive ⇔ `S−v` e `S−u` são 4-cliques e `{u,v}` é aresta ⇔ todo par de `S` é aresta
⇔ `S` é 5-clique. Então **as ligações vivas são exatamente os 5-cliques, cada um 10 vezes**.

**Medição.** Fonte: `node experimentos/passada-arestas.js 8,12,16,24,32,40` (2026-11-04, 8 s).
Conta os passos e confere tudo contra força bruta.

| n | passos, grafo vazio (= teto) | passos, G(n,1/2) | passos, completo | erros | p local (vazio) |
|--:|--:|--:|--:|--:|--:|
| 8 | 2198 | 1743 | 1218 | 0 | - |
| 12 | 27291 | 22011 | 16401 | 0 | 6.21 |
| 16 | 143900 | 116145 | 89300 | 0 | 5.78 |
| 24 | 1349778 | 1121319 | 860982 | 0 | 5.52 |
| 32 | 6293496 | 5156261 | 4063976 | 0 | 5.35 |
| 40 | 20380750 | 16825679 | 13252330 | 0 | 5.27 |

- Nos 18 grafos medidos (6 valores de `n` × 3 grafos), as ligações vivas deram 10 × (número de
  5-cliques), e a conferência deu 0 erros.
- O expoente local `p = ln(passos2/passos1)/ln(n2/n1)` cai em direção a 5, como o teto `O(n^5)` prevê.

**Ressalva.** `O(n^5)` vale porque o tamanho da peça está **fixo** em 4. Se a mesma passada fosse
feita em peças de tamanho `k`, a fita teria `C(n,k)` bits. Isso deixa de ser polinomial quando `k`
cresce com `n` [juizo: `C(n,n/2)` cresce como `2^n/√n`, a "barriga" medida em
`experimentos/subida-fita.js`].

## Parte 2 — relacionar as ligações que sobraram (ABERTA)

**O que já se sabe (dedução da parte 1):** cada ligação viva é um 5-clique. Relacionar ligações é,
então, relacionar 5-cliques.

**O que já foi medido sobre isso:**

- **Subir camada por camada.** Duas ligações vivas que dividem 4 vértices formam um 6-clique ⇔ o par
  de fora delas é aresta. É a mesma regra um nível acima. Repetir até o fim é a subida da fita.
  - Ela confere 1 par em vez de `k−1` subconjuntos, e fica 2–4,5× mais barata
    (`experimentos/ligacoes-validas.js subida`).
  - Mas ela passa pela barriga: em `K_n`, a camada do meio tem `C(n,n/2)` cliques
    (`experimentos/subida-fita.js`).
  - Na família G(n,1/2), a subida teve expoente local maior que o BK em todos os `n` medidos até 30
    (`experimentos/subida-fita.js familia 30 21`).
- **Índices.** A ordem dos filhos e o salto de índice entre eles têm fórmula fechada (R1, R2,
  `experimentos/indices-subida.js conferir 14`). Ela diz **onde** estão os vizinhos na fita, mas não
  diz quantos deles sobem.

**Pergunta aberta (para a próxima sessão):** como relacionar as ligações vivas e chegar ao tamanho do
clique máximo **sem** passar pela barriga, isto é, sem listar todos os cliques do meio?

**Limite externo.** Clique máximo é NP-difícil [relato: Karp 1972, de memória, NÃO LIDO]. Então a
parte 2 só será polinomial no pior caso com uma **prova**. Medição em `n` pequeno não basta.

**Comparação com o K-FLOOR do pequalnp.com (2026-12-03):**
[[research/labs/clique-maximo-espacos/kfloor-parte2-2026-12-03.md]]. Parte 2 exata e polinomial refutaria aquela
conjectura. A parte 1, a subida e a árvore sem corte são circuitos monótonos, e para esses há cota exponencial
[LIDO — Alon–Boppana 1987, Teorema 3.9; leitura em
[[research/labs/clique-maximo-espacos/literatura-monotono-fatias-2026-12-03.md]]]. Triar cada ideia nova da parte 2
por monotonia antes de medir.

## Parte 2 — exploratório: o que o lab já testou, aplicado às ligações vivas (2026-11-04)

**Pedido do Guilherme:** "vamos para parte 2, começar com um exploratório de tudo que testamos
aplicado a essa parte agora".

**Fonte de todos os números desta seção:** `node experimentos/parte2-exploratorio.js 41`
(2026-11-04). Usa 41 grafos sorteados por linha, com semente fixa; "MAX" é o pior caso entre eles.
O passo é contado na mesma unidade de `subida-fita.js`. Os passos da parte 1 não entram (são
`O(n^5)`, seção acima). O ω de todo método exato foi conferido contra o BK em G, e o script para se
algum diverge: nenhum divergiu.

**O que entrou:**

| ideia do lab | de onde vem | como foi aplicada às ligações vivas |
|---|---|---|
| subida da fita, 1 conferência | `subida-fita.js`, `ligacoes-validas.js` | sobe a partir de L5 (as ligações vivas) |
| BK com corte por cores | `subida-fita.js` (referência) | no grafo G' = só as arestas que estão em alguma ligação viva |
| núcleo (descascar por contagem) | `nucleo-j.js`, `grafo-4-cliques.js` | teto: por vértice, contando 5-cliques vivos (NUCLEO5), e por aresta (ARESTA5) |
| teto por cores | `claims-certas` §3 | coloração gulosa de G' |
| clique guloso como piso | `motzkin-straus-ordem.js` (ordem barata) | ordem = quantos 5-cliques vivos contêm o vértice |
| razões entre contagens | `razoes-omega.js` | palpite `4 + 5·c5/c4` |

**Resultado (pior caso, n = 28):**

| família | BK em G | BK em G' (só busca) | SUBIDA1 | ler as ligações (`10·c5`) | erro máx. do teto CORES / NUCLEO5 / ARESTA5 | fechou sem busca |
|---|--:|--:|--:|--:|---|--:|
| G(n,0.5) | 636 | 605 | 230 | 3040 | 4 / 0 / 0 | 26/41 |
| G(n,0.75) | 1788 | 1788 | 52856 | 84750 | 4 / 3 / 1 | 15/41 |
| G(n,0.9) | 4555 | 4555 | 4262076 | 452960 | 5 / 4 / 3 | 9/41 |
| K_n − emparelhamento (n = 26) | 547 | 547 | 4658400 | 411840 | 0 / 0 / 0 | 1/1 |

**Leitura (o que a medição mostra):**

1. **Em grafo denso, a parte 1 não tira nada.** Em G(n,0.75), G(n,0.9) e K_n − emparelhamento, o
   BK em G' deu os mesmos passos que o BK em G, em todas as linhas. O motivo (dedução): quando toda
   aresta está em algum 5-clique, G' = G. Então a parte 2 recebe o problema inteiro. Qualquer método
   aplicado às ligações vivas custa o mesmo que aplicado ao grafo original.
2. **Em G(n,0.5) a parte 1 ajuda pouco:** o pior caso do BK caiu de 636 para 605 em n = 28.
3. **A subida (exata) cresce rápido demais.** Em K_n − emparelhamento, o expoente local foi
   12.8, 11.4, 12.1, 13.6 (subindo). O BK ficou em 1.8–1.9. Esta é a barriga: a família tem
   `3^(n/2)` cliques [juizo: cada par do emparelhamento entra com 0, 1 ou o outro vértice].
4. **Os tetos sem busca são polinomiais, mas não exatos.**
   - NUCLEO5 e ARESTA5 acertaram ω em todo G(n,0.5) e em todo K_n − emparelhamento medido.
   - No denso eles erram: até 4 (NUCLEO5) e 3 (ARESTA5) em G(28,0.9).
   - "Fechou sem busca" (piso = teto) caiu de 41/41 para 9/41 em G(n,0.9), de n = 12 a n = 28.
   - O custo deles no pior caso (465167 em G(28,0.9)) já passa o do BK (4555).
5. **RAZAO não serve:** acertou 0/41 em G(n,0.9) a partir de n = 20.
6. **Ler as ligações** teve expoente local entre 2.2 e 9.0 nas linhas medidas (n pequeno pula).
   Mas ela é limitada por `10·C(n,5)`, então é `O(n^5)` (dedução).

**Não entrou, e por quê.** H', Motzkin–Straus completo, peneira do índice, theta de Lovász, peças e
buracos, complemento partido. Todos já foram medidos sobre o grafo G. Pela leitura 1, no denso a
parte 2 recebe G' = G. Então, ali, o resultado deles é o mesmo já registrado no lab. Eles só mudariam
em grafo esparso, onde a parte 1 tira arestas. Isso fica como teste possível, não feito.

**Conclusão do exploratório [juizo].** Nada do que o lab já tinha, aplicado às ligações vivas, deu um
método exato com crescimento menor que o do BK. O que é polinomial (núcleos, cores, piso) é teto ou
piso. O que é exato (subida, BK) é a busca de sempre. A parte 2 precisa de uma ideia que use as
ligações de um jeito que o grafo sozinho não dá. A leitura 1 diz onde isso é mais difícil: no denso,
as ligações vivas carregam a mesma informação que o grafo.

## Quantos 4-cliques fazem um m-clique (acréscimo de 2026-11-04)

**Pergunta do Guilherme:** "o difícil é continuar subindo? para formar um 6-clique quantos 4-cliques
precisamos?". Ela veio do exemplo da página, com 6 vértices: o nó 49 = {3,4,5,6}. Tirar as arestas
de 2 apagou as ligações para 45–48. Sobraram 4 ligações, para 41 = {1,3,4,5}, 42 = {1,3,4,6},
43 = {1,3,5,6} e 44 = {1,4,5,6}.

- Os índices vêm de `node experimentos/flor-de-4-cliques.js exemplo`.
- A leitura das ligações vem do print do Guilherme [relato].

**Leitura do exemplo (dedução).** As 4 ligações vivas são **o mesmo 5-clique**, {1,3,4,5,6}, visto 4
vezes. Cada uma junta o 49 com outro 4-clique dentro dele. Contar ligações vivas, então, não é contar
5-cliques: um 5-clique aparece como 10 ligações.

**A regra (dedução, conferida).** Um conjunto `S` de `m` vértices é clique ⇔ seus `m − 3` 4-cliques
que têm em comum os **3 menores vértices** de `S` estão todos vivos e ligados dois a dois por
ligações vivas.

- Para um **6-clique**: bastam **3** 4-cliques, com o mesmo triângulo, ligados dois a dois (um
  triângulo de ligações).
- Para um m-clique: bastam `m − 3`.
- Os 6 pares de fora dessas ligações são exatamente as arestas que nenhum dos 3 contém.
- Fonte: `node experimentos/flor-de-4-cliques.js conferir 11 30`. Olhou 72900 conjuntos de 5 a 8
  vértices, em 30 grafos por n, de n = 6 a 11. A regra acertou 72900/72900.

**3 ou 8? (observação do Guilherme, mesmo dia).** Ele contou **8**: em 6 vértices, cada 4-clique tem 8
ligações (`4·(n − 4)`, tabela de `ligacoes-4-cliques.js`). As duas contas medem coisas diferentes
(dedução):

- **8** = quantas ligações **um** 4-clique tem. Se os 6 vértices formam um 6-clique, as 8 ligações do
  49 ficam vivas, então ver as 8 é **necessário**. Mas não é suficiente: os pares de fora delas são
  sempre {vértice do 49, vértice de fora}, e a aresta {1,2}, entre os dois de fora, nunca é olhada.
  Fecha com mais uma ligação, por exemplo {1,4,5,6}–{2,4,5,6}, cujo par de fora é {1,2}.
- **3** = o menor grupo que **prova** o 6-clique: 1234, 1235 e 1236, ligados dois a dois. Eles cobrem
  6 + 3 + 3 = 12 arestas, e as 3 ligações (pares de fora 45, 46, 56) cobrem as outras 3. Isso dá as 15
  arestas de 6 vértices.

**"Basta olhar as 8 conexões seguidas" (observação do Guilherme, mesmo dia).** Na página, com 6
vértices, as ligações do 49 têm os números de aresta **1 a 8, seguidos**. Fonte de tudo abaixo:
`node experimentos/flor-de-4-cliques.js seguidas`.

- **Quase.** No K6 sem a aresta {1,2}, as 8 ligações do 49 ficam vivas (8/8), e {1..6} **não** é
  6-clique. Falta a aresta **0** = {1,2}. Com ela, os números 0 a 8 são exatamente as arestas que
  saem de {1,2}. Junto com as arestas 9 a 14, que estão dentro do 49, isso dá as 15 arestas.
- **"Seguidas" é coisa de 6 vértices.** Com 7 vértices, as 12 ligações do último 4-clique têm os
  números 2–5 e 7–14: pula o 6 = {2,3}. Com 8, são 3–6, 9–12 e 14–21. Em 6 vértices sobra só um
  par de fora, o {1,2}, e por isso não há buraco no meio (dedução).

**A lógica dos pulos (pedido do Guilherme: "pode ser seguida na primeira, e na 7 deve ter outra
lógica").** Fonte: `node experimentos/flor-de-4-cliques.js blocos 6` e `blocos 7`. Para cada 4-conjunto
P, o script escreve a fita das arestas, linha por linha (linha `a` = arestas `{a,b}` com `b > a`):
`d` = dentro de P, `L` = ligação de P, `f` = fora-fora (nenhum vértice em P).

- **Na primeira não é seguida.** {1,2,3,4} dá 3 blocos de `L` em 6 vértices (`dddLL|ddLL|dLL|LL|f|`)
  e 3 em 7.
- **O último 4-clique é o que tem menos blocos:** 1 em 6 vértices e 2 em 7 (o mínimo das duas
  listas). A fita dele é uma escada. Cada vértice de fora tem uma linha "uns `f`, depois 4 `L`", e as
  linhas do próprio P vêm por último, só com `d`.
  - 7 vértices: `ffLLLL|fLLLL|LLLL|ddd|dd|d|`
  - 6 vértices: `fLLLL|LLLL|ddd|dd|d|`
- **Os pulos são os `f`, e os `f` são as arestas entre os vértices de fora** (dedução, visível nas
  fitas). Em 6 vértices só existe um `f`, a aresta 0 = {1,2}, e ele cai antes do primeiro `L`. Por
  isso as ligações saem seguidas, 1 a 8. Em 7 vértices são 3 `f`: as arestas 0, 1 e 6 ({1,2}, {1,3},
  {2,3}). A 6 cai no meio e quebra a sequência.
- **Contagem por 4-clique (dedução):** `6` d + `4·(n − 4)` L + `C(n − 4, 2)` f = `C(n,2)`. Em 7 vértices:
  6 + 12 + 3 = 21.

Leitura: os pulos não são ruído. Eles são exatamente as arestas que as ligações de P **não** olham.
Para P crescer até um clique maior, os `f` entre os vértices escolhidos também têm de ser aresta, e
escolher esses vértices é de novo o problema do clique, agora entre os vértices de fora.

**Os 15 4-cliques do primeiro 6-clique, espalhados na fita (pergunta do Guilherme, 2026-11-05).**
Fonte: `node experimentos/flor-de-4-cliques.js dentro6`. O 6-clique {1..6} tem `C(6,4)` = 15 4-cliques,
com qualquer n. Na fita, eles ficam assim:

- n = 6: ocupam a camada inteira, 35..49.
- n = 7: 56 57 58 60 61 63 66 67 69 72 76 77 79 82 86. A camada vai de 56 a 90.
- n = 8: 84 85 86 89 90 93 99 100 103 109 119 120 123 129 139. A camada vai de 84 a 153.

Por trecho (mesmos 3 primeiros vértices), em bits (1 = está em {1..6}):

- n = 6: `123:111 124:11 125:1 134:11 …`
- n = 7: `123:1110 124:110 125:10 126:0 …`
- n = 8: `123:11100 124:1100 125:100 126:00 127:0 …`

Padrão (visto nas três saídas; a dedução é que o trecho `abc` lista o 4º vértice em ordem crescente):
- cada trecho do 6-clique **guarda os seus 1 no começo** e ganha `n − 6` zeros no fim;
- os trechos novos (prefixo com 6 ou mais) são só zeros.

Então os 15 nunca se misturam: eles são o **começo de cada trecho** que tem prefixo dentro de {1..5}.

**Segundo clique (pedido do Guilherme, 2026-11-05).** Fonte: `node experimentos/flor-de-4-cliques.js
clique N S`.
- O 2º 6-clique de 7 vértices é {1,2,3,4,5,7}. Ele tem as **mesmas contagens por trecho** que o 1º
  ({1..6}): `a=1: [3 2 1 0] [2 1 0] [1 0] [0] | …`.
- Os bits mudam: em cada trecho, o último 1 anda uma casa para a direita (`123:1110` vira
  `123:1101`), porque o 4º vértice 6 foi trocado pelo 7.
- Com 8 vértices vale o mesmo: o 1º e o 2º 7-clique ({1..7} e {1..6,8}) têm as mesmas contagens, e
  `123:11110` vira `123:11101`.
- O 3º 6-clique de 7 vértices, {1,2,3,4,6,7}, já muda as contagens (`a=1: [3 2 0 1] [2 0 1] [0 1] [0]`).
  O vértice trocado agora é o 5, que aparece como 3º vértice de trechos (o 125 fica vazio).
- Leitura (dedução): a contagem de cada trecho `abc` é quantos vértices do clique estão acima de `c`.
  Então ela só muda quando a troca mexe nos vértices que podem ser `a`, `b` ou `c`.

**O que isso diz sobre "o difícil".** Os `m − 3` 4-cliques têm os mesmos 3 primeiros vértices. Então
eles estão no **mesmo trecho** da fita. Dentro de um trecho, as ligações vivas formam um grafo nos
vértices de extensão. O clique máximo de G é 3 + o maior clique desse grafo, procurado em todos os
trechos (dedução).

Isso é bom e ruim:
- **Bom:** cada pedaço é menor e fica num lugar conhecido da fita.
- **Ruim:** achar o maior clique dentro do trecho é o **mesmo problema**, num grafo menor. É o trecho
  de `indices-pares-4-cliques.js`, que já se sabia ser a vizinhança comum dos 3 vértices
  [juizo: é a recursão que o BK faz ao escolher vértices].

O difícil continua sendo subir: a subida só troca o grafo grande por muitos grafos menores do mesmo
tipo.

## Conferência entre trechos (teste de 2026-11-04)

**Pedido do Guilherme:** "pode testar". A ideia é o próximo passo proposto no chat: um m-clique aparece
ao mesmo tempo em todos os `C(m,3)` trechos dos triângulos dentro dele. Então um teto que exige esse
apoio de muitos trechos juntos pode ser mais justo que o teto de um trecho sozinho.

**O teto TRECHO (dedução).**
- O trecho de um triângulo `C` é o grafo dos vizinhos comuns dos 3 vértices. As ligações vivas
  entre os 4-cliques `C+x` são as arestas entre os `x` (regra do par de fora).
- Para um `m` candidato, o triângulo é **forte** se as cores gulosas do seu trecho dão ≥ `m − 3`.
  No trecho só conta o `x` cujos 3 triângulos novos (`{a,b,x}`, `{a,c,x}`, `{b,c,x}`) também são
  fortes.
- Repete até parar. Se não sobra triângulo forte, ω < `m`.
- **Nunca fica abaixo de ω.** Num m-clique, todo triângulo dele vê os outros `m − 3` vértices, e as
  cores de um grafo com `(m − 3)`-clique são ≥ `m − 3`. O script também confere isso e para se
  falhar; não falhou.
- **Custo:** polinomial (triângulos `O(n^3)`, cores `O(n^2)`, rodadas e valores de `m` limitados).

**Sorteados.** Fonte: `node experimentos/trechos-consistencia.js 41`, com as mesmas sementes de
`parte2-exploratorio.js`.
- TRECHO acertou ω em **todos** os 576 grafos com 5-clique (soma da coluna "TRECHO exato").
- O NUCLEO5 errou até 4 (G(28,0.9)), e as cores até 5.
- "Fechou sem busca" em G(28,0.9) subiu de 6/41 (piso = menor de CORES e NUCLEO5) para 30/41 (piso =
  TRECHO). O que falta agora é o **piso** (clique guloso), não o teto.
- **Custo:** TRECHO gasta mais passos que o BK em todo n medido. Por exemplo, em G(28,0.9) o pior caso
  foi 819372 contra 4555.

**Grafos difíceis.** Fonte: `node experimentos/trechos-consistencia.js dificil`.

| grafo | n | ω | teto CORES | teto TRECHO |
|---|--:|--:|--:|--:|
| junção de 2 C5 | 10 | 4 | 6 | 4 |
| junção de 3 C5 | 15 | 6 | 9 | 6 |
| junção de 4 C5 | 20 | 8 | 12 | 9 |
| junção de 5 C5 | 25 | 10 | 15 | 12 |
| junção de 6 C5 | 30 | 12 | 18 | 15 |
| Paley 29 | 29 | 4 | 10 | 4 |

- **TRECHO não é exato.** Na junção de t cópias de C5, o erro é 0, 0, 1, 2, 3 para t = 2..6. Ele
  cresce com t.
- O motivo é o mesmo de sempre: o teto de cada trecho são cores, e cada C5 pede 3 cores para um
  clique de 2 [juizo: o ciclo ímpar é a obstrução que `claims-certas` §8–§9 já tratou com peças].
- A busca adversária não achou erro. Ela faz 1500 trocas de aresta (`it < 1500` no modo `dificil` de
  `trechos-consistencia.js`), com 3 sementes, para n = 10, 12, 14. Mas ela
  deriva para grafos de ω pequeno, onde TRECHO é fácil. Isso não conta como prova.

**Leitura [juizo].** É o teto mais justo que o lab já mediu com custo polinomial: errou 0 nos
sorteados e menos que a metade das cores nas junções de C5. Mas não é exato, e o erro na família
montada cresce. Logo não fecha a parte 2.

## Teto melhor dentro do trecho (acréscimo de 2026-11-04)

**Pedido do Guilherme:** "pode seguir", isto é, fazer o passo 0 abaixo. O script
`experimentos/trechos-teto-interno.js` troca o teto de dentro de cada trecho por:
- **PECAS:** versão simples da regra das peças (`claims-certas` §14). Acha um C5 induzido e o aceita
  se `2 + cores(resto)` baixa a conta. Um clique usa no máximo 2 vértices de um C5 induzido.
  Limite de 60 tentativas, o mesmo de `peca-barata.js`.
- **NIVEL2:** o próprio TRECHO, aplicado ao grafo do trecho.

Os dois nunca ficam abaixo de ω, e o script confere isso: não falhou.

**Junções de C5** (`node experimentos/trechos-teto-interno.js juncao`):

| grafo | n | ω | TRECHO com CORES / PECAS / NIVEL2 | passos BK / CORES / PECAS / NIVEL2 |
|---|--:|--:|---|---|
| junção de 4 C5 | 20 | 8 | 9 / **8** / **8** | 4674 / 125161 / 170715 / 3338870 |
| junção de 5 C5 | 25 | 10 | 12 / **10** / **10** | 23539 / 385071 / 661335 / 80013890 |
| junção de 6 C5 | 30 | 12 | 15 / **12** / **12** | 117904 / 924391 / 1908315 / 749379393 |
| junção de 6 C5 sem 6 arestas | 30 | 12 | 14 / **12** / **12** | 49971 / 1476380 / 2651820 / 1030796023 |

- PECAS e NIVEL2 consertam as junções de C5.
- PECAS custa até cerca de 2× o TRECHO com cores. NIVEL2 cresce rápido demais: 749379393 passos em
  n = 30.

**Sorteados** (`node experimentos/trechos-teto-interno.js sorteados 21`, n = 12..24, q = 0.5, 0.75,
0.9): os três acertaram ω nos 252 grafos (12 linhas × 21). O pior caso de PECAS em G(24,0.9) foi
809290 passos, contra 1746 do BK.

**Peças que PECAS não conhece** (`node experimentos/trechos-teto-interno.js outros`):

| grafo | n | ω | TRECHO com CORES / PECAS |
|---|--:|--:|---|
| junção de 3 C̄7 | 21 | 9 | 9 / 9 |
| junção de 4 C̄7 | 28 | 12 | 13 / **13** |
| junção de 4 C7 | 28 | 8 | 9 / **9** |
| junção de 2 Grötzsch | 22 | 4 | 4 / 4 |

**Leitura [juizo].**
- O TRECHO **herda a fraqueza do teto de dentro**. Cada peça nova conserta a família dela (C5), e
  uma família com outra obstrução (C7, C̄7) volta a errar a partir de 4 cópias.
- É a mesma corrida de `claims-certas` §8–§21: peça nova, família nova que escapa.
- O que a conferência entre trechos dá de verdade: com o mesmo teto de dentro, ela erra menos que esse
  teto aplicado no grafo inteiro. Mas ela não vira exata sozinha.
- Lembra as hierarquias de "levantar e projetar" (Sherali–Adams, Lasserre), que juntam
  conferências locais em níveis [relato: de memória, NÃO LIDO]. Isso é precedência a ler antes de
  seguir por esse caminho.

## Árvore de subida (ideia do Guilherme, 2026-11-05)

**A ideia:** "seguir uma linha de verificação partindo do clique menor e sempre tentando chegar no clique
maior", numa árvore. Script: `experimentos/arvore-subida.js`. Ele só lê o que a parte 1 deixou: os
4-cliques vivos e as ligações vivas.

- **Raízes:** os 4-cliques vivos.
- **Filho de S:** S + v, com v maior que todos os vértices de S. Ele existe se, com C = os 3
  menores de S, o 4-clique C+v está vivo e as ligações de C+v com cada C+e (e ∈ S − C) estão vivas.
  É a regra dos m − 3. Custa 1 + (|S| − 3) leituras de bit.
- Cada clique aparece uma vez, e ω é o andar mais fundo.
- Com **corte**: só desce se |S| + (quantos filhos) > o melhor já achado.

**Exemplo** (`node experimentos/arvore-subida.js exemplo`, K7 sem {1,2} e {5,7}):
- 16 4-cliques vivos, 20 nós, ω = 5, 37 leituras da fita.
- Os 4 ramos que sobem: {1,3,4,5} → {1,3,4,5,6}; {1,3,4,6} → {1,3,4,6,7}; {2,3,4,5} → {2,3,4,5,6};
  {2,3,4,6} → {2,3,4,6,7}.

**Medição** (`node experimentos/arvore-subida.js medir 21`; o ω foi conferido contra o BK em todos os
grafos):

| família | n | nós da árvore (pior caso) | leituras sem corte | leituras com corte | passos BK |
|---|--:|--:|--:|--:|--:|
| G(n,0.5) | 24 | 436 | 2538 | 2105 | 439 |
| G(n,0.9) | 24 | 1315808 | 10180157 | 253095 | 4122 |
| K_n − emparelhamento | 22 | 175584 | 1239648 | 614448 | 397 |

- **Leitura (dedução):** sem corte, a árvore visita **todos** os cliques de 4 ou mais vértices.
  Então o custo é o número de cliques, que é exponencial em K_n − emparelhamento (`3^(n/2)` cliques).
- O corte ajuda (G(24,0.9): 10180157 → 253095), mas o expoente local segue subindo: 8.9, 9.7, 11.4 em
  K_n − emparelhamento. O BK ficou em 1.8–1.9.
- O BK ganha por dois motivos: o pivô (não entra em ramos que dariam o mesmo clique por outro
  caminho) e o teto por cores em cada nó.
- A árvore é a estrutura certa para **organizar** a conferência. Para ficar barata, ela precisa
  cortar ramos inteiros antes de entrar neles, e o corte de "quantos filhos sobram" é fraco.

## Próximos passos possíveis

0. ~~**Trocar as cores dentro de cada trecho**~~ feito (seção acima): PECAS conserta C5 e cai em
   C7/C̄7. Texto original do passo: **trocar as cores dentro de cada trecho por um teto que conhece ciclos ímpares** (a regra das peças
   de `claims-certas` §8–§14), ou por TRECHO de novo, dentro do trecho (nível 2). Medir se a junção de
   C5 fecha e quanto o custo sobe.

1. Medir quantas ligações vivas cada 5-clique tem com outros 5-cliques (o "grau" na fita de
   ligações), em G(n,1/2) e em Paley. Ver se esse número separa ω.
2. Trocar a subida por um resumo da fita de ligações (contagem por vértice, por aresta) e medir se o
   resumo acerta ω no pior caso.

## Histórico

`algoritmo-em-construcao.log.md`.

**Visualização da lógica dos pulos:** `experimentos/fita-ligacoes.html`, publicada em
`https://claude.ai/artifact/JttjvYEXDi9Sujf3vBcCJ4`.
