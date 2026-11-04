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

## Próximos passos possíveis

1. Medir quantas ligações vivas cada 5-clique tem com outros 5-cliques (o "grau" na fita de
   ligações), em G(n,1/2) e em Paley. Ver se esse número separa ω.
2. Trocar a subida por um resumo da fita de ligações (contagem por vértice, por aresta) e medir se o
   resumo acerta ω no pior caso.

## Histórico

`algoritmo-em-construcao.log.md`.
