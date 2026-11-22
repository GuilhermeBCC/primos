---
id: research.labs.clique-maximo-espacos.aresta-pascal-vizinhanca-2026-11-08
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-08
atualizado_em: 2026-11-22
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# O número da aresta é a vizinhança comum dela, e em grafo cordal é uma linha de Pascal

**Autor intelectual:** Guilherme Farias Lima. Perguntas dele: "encontrar algo novo na relação do número da
aresta com o resultado final do clique" e "o que pode ser guardado no número da aresta, até onde conseguimos
usá-lo para revelar a lista de cliques final". A linha é a do §3d de
[[research/labs/clique-maximo-espacos/remocao-ordem-2026-11-08.md]]. O agente (arquiteto, em chat) formulou os
testes e mediu.

**Estado:** exploratório, sem parecer de `revisor-critico` nem de `revisor-integrador` (`AGENTS.md` §2.5).
Script: `experimentos/aresta-pascal-vizinhanca.js`. C(G) é o polinômio de cliques: o coeficiente de x^k é o
número de cliques com k vértices, contando a vazia.

## 1. A identidade (provada)

**Proposição.** Para toda aresta uv de G: C(G) − C(G − uv) = x² · C(G[N(u) ∩ N(v)]).

*Demonstração.* Tirar uv destrói exatamente as cliques que contêm u e v. Cada uma delas é {u, v} ∪ K, onde K é
uma clique dentro de N(u) ∩ N(v). A correspondência é um para um, e o tamanho sobe 2. ∎

**Telescópio.** Saindo de K_n, onde C(K_n) = (1 + x)^n é a linha n de Pascal, e tirando as arestas uma a uma
em qualquer ordem:

  C(G) = (1 + x)^n − Σ_t x² · C(vizinhança comum da t-ésima aresta, no grafo daquele momento).

Então **o número que a aresta guarda é o polinômio da vizinhança comum dela no momento em que sai**. Ele vale
para qualquer grafo e qualquer ordem, e a lista final sai dele inteira.

Conferência (`node aresta-pascal-vizinhanca.js identidade`):

- `certa em 2144 de 2144 arestas` (n = 2..12);
- telescópio `certo em 132 de 132 grafos`, cada um numa ordem aleatória.

**O papel da ordem.** O §1 da nota de remoção mediu que a ordem não muda o resultado final. Aqui ela muda o
**número de cada aresta**: a mesma aresta guarda polinômios diferentes conforme o que já saiu antes. A soma não
muda.

## 2. Quando o número vira um inteiro só: grafos cordais

Se a vizinhança comum é uma clique com c vértices, o número da aresta é x²(1 + x)^c: uma linha de Pascal
deslocada, e basta guardar o inteiro **c**. Chame de **ordem de Pascal** uma ordem de retirada em que isso vale
para toda aresta. Com ela:

  C(G) = (1 + x)^n − Σ_e x² (1 + x)^(c_e),

e a lista por tamanho e o ω (o grau) saem só de inteiros e linhas de Pascal.

**Resultado** (`node aresta-pascal-vizinhanca.js pascal`; busca exata sobre todas as ordens):

| n | grafos rotulados | cordais | (ordem de Pascal existe) = (cordal) |
|---|--:|--:|--:|
| 4 | 64 | 61 | 64 de 64 |
| 5 | 1024 | 822 | 1024 de 1024 |
| 6 | 32768 | 18154 | 32768 de 32768 |

(n = 1, 2, 3 também em todos os grafos.)

[hipotese] **A ordem de Pascal existe se e só se G é cordal**, isto é, se todo ciclo com 4 ou mais vértices tem
um atalho. Ela está conferida em todos os grafos rotulados com n ≤ 6, mas não está provada. O meio "só se" tem
um argumento no caso C4 induzido a–b–c–d: b e d continuam na vizinhança comum de a e c, então ac só sai depois
que bd sai; pelo mesmo motivo, bd só sai depois de ac. Nenhuma das duas sai primeiro. Para ciclos maiores, o
argumento não foi escrito. **Atualização 2026-11-09:** o "só se" está provado para todo G; ver §5l. **Atualização 2026-11-12:** o "se" também está provado; ver §5z6.

**Como achar a ordem.** Um guloso que tira qualquer aresta com vizinhança comum clique trava: chega ao fim em
`299 de 392` cordais aleatórios (n = 4..12). Exigindo também que o grafo continue cordal a cada passo
(`CORDAL=1`), chega ao fim em `392 de 392`, e a soma de Pascal bate com C(G) em `392 de 392`. Que entre grafos
cordais dá para andar uma aresta por vez sem sair da classe é resultado conhecido [relato: de memória, NÃO
LIDO; atribuição não conferida], e a precedência da fórmula de Pascal por arestas não foi buscada.

## 3. Quando não é cordal: quantas arestas precisam de número grande

Chame de **ruim** a aresta cuja vizinhança comum não é clique. O número dela é o polinômio de um grafo menor, e
calculá-lo é o mesmo problema de novo, num grafo menor. Comando: `node aresta-pascal-vizinhanca.js defeito`
(mínimo exato de ruins por busca 0-1; mínimo exato de fill-in, que é o menor número de arestas que deixa G
cordal):

| n | p | não cordais | ruins = fill | ruins < fill | ruins > fill |
|---|---|--:|--:|--:|--:|
| 6 | 0.4 | 20 | 16 | 4 | 0 |
| 7 | 0.4 | 40 | 33 | 7 | 0 |
| 8 | 0.4 | 34 | 24 | 10 | 0 |
| 8 | 0.8 | 40 | 37 | 3 | 0 |

(As 12 linhas estão na saída, e em nenhuma ruins > fill.)

**Proposição condicional.** Se a hipótese do §2 vale no sentido "cordal ⇒ ordem de Pascal", o mínimo de ruins é
no máximo o fill-in mínimo.

*Demonstração.* Seja G′ ⊇ G cordal com f arestas a mais. Na ordem de retirada, tire de K_n até G′ por uma ordem
de Pascal de G′ (zero ruins), e depois tire as f arestas de G′ − G (no máximo f ruins). ∎

**Atualização 2026-11-13:** a hipótese usada aqui ("cordal ⇒ ordem de Pascal") está provada no §5z6 e é corolário
de Rose, Tarjan e Lueker (§5z7). A Proposição deixa de ser condicional.

## 4. Resposta: o que cabe no número da aresta, e até onde ele revela a lista

1. **Sempre:** o polinômio da vizinhança comum no momento da retirada. Revela a lista inteira, exata. Mas
   calcular esse número é o mesmo problema num grafo menor.
2. **Em grafo cordal, com a ordem certa:** um único inteiro c por aresta. A lista final é a linha n de Pascal
   menos as linhas c deslocadas por 2. Nada de recursão.
3. **Fora disso:** as arestas ruins, no máximo o fill-in (condicional ao §3), guardam polinômios de grafos
   menores. O que falta para a lista é tão grande quanto o grafo está longe de ser cordal.

## 5. Limites

- Hipótese do §2 conferida só até n = 6 (todos os grafos) e em cordais aleatórios até n = 12. Não está provada.
- Fill-in e ruins medidos só até n = 8, e com até 16 não-arestas.
- Para grafos aleatórios grandes, o fill-in não foi medido. Se ele for grande, o item 3 do §4 fica caro
  [juizo].
- Precedência: **a identidade do §1 já estava no lab.** "k-cliques perdidos ao remover uv = (k−2)-cliques nos
  vizinhos comuns" está conferida em [[research/labs/clique-maximo-espacos/remocao-de-aresta-2026-11-05.md]] e
  retomada como P1 em [[research/labs/clique-maximo-espacos/quatro-cliques-2026-11-03.md]] (seção "Lista de
  cliques nas arestas", 2026-11-08) [relato: lido por `sed -n 1080,1120p` naquela nota]. O que esta nota
  acrescenta é a parte de Pascal: a ordem de Pascal, a relação com grafos cordais e o piso do §5c.

## 5b. Em grafos grandes, quase toda aresta é ruim

Pedido do Guilherme ("Medir ruins em grande"). Script `experimentos/aresta-ruins-grande.js`:

- G′ cordal vem de uma ordem de eliminação, por menor grau ou por menor preenchimento;
- **etapa 1:** de K_n até G′, por ordem de Pascal;
- **etapa 2:** de G′ até G, tirando as F arestas de preenchimento e contando as ruins. Fica a melhor de três
  ordens: inversa, direta e gulosa (a gulosa só com F ≤ 3000).

Conferência: `node aresta-ruins-grande.js conferir` deu `etapa 1 sem ruins em 320 de 320 | telescopio completo =
forca bruta em 320 de 320` (n = 3..12). É mais evidência para o sentido "cordal ⇒ ordem de Pascal" do §2.

Medição: `node aresta-ruins-grande.js medir "20:0.5;20:0.9;40:0.3;40:0.5;40:0.7;40:0.9;60:0.5;60:0.9;100:0.5;100:0.9;150:0.7;200:0.5;200:0.9" <brock200_2> <san200_0.7_1> <p_hat300-1>`
(uma semente; arquivos DIMACS da nota de literatura, §7). M é o número de não-arestas, ou seja, de arestas
tiradas de K_n. Melhor regra por linha:

| grafo | n | M | F | ruins | ruins / M | vizinhança comum das ruins: média | máx |
|---|--:|--:|--:|--:|--:|--:|--:|
| G(20, 0.5) | 20 | 94 | 46 | 46 | 0.489 | 9.0 | 14 |
| G(40, 0.5) | 40 | 392 | 243 | 239 | 0.610 | 19.7 | 29 |
| G(40, 0.9) | 40 | 81 | 67 | 66 | 0.815 | 34.1 | 36 |
| G(60, 0.5) | 60 | 883 | 601 | 601 | 0.681 | 30.8 | 49 |
| G(100, 0.5) | 100 | 2450 | 1989 | 1969 | 0.804 | 54.2 | 84 |
| G(100, 0.9) | 100 | 460 | 416 | 416 | 0.904 | 88.9 | 97 |
| G(200, 0.5) | 200 | 10139 | 9019 | 9019 | 0.890 | 110.3 | 186 |
| G(200, 0.9) | 200 | 2088 | 1995 | 1994 | 0.955 | 177.6 | 193 |
| brock200_2 | 200 | 10024 | 9022 | 9022 | 0.900 | 111.6 | 188 |
| san200_0.7_1 | 200 | 5970 | 5526 | 5526 | 0.926 | 139.7 | 192 |
| p_hat300-1 | 300 | 33917 | 22497 | 22497 | 0.663 | 110.3 | 242 |

(As outras linhas, com as duas regras, estão na saída.)

Leitura:

- **Quase toda aresta de preenchimento sai ruim.** Ruins ficou igual a F, ou poucas abaixo, em todas as linhas.
- **A fração de ruins sobe com n:** em G(n, 0.5), `0.489` (n = 20), `0.610` (40), `0.681` (60), `0.804`
  (100), `0.890` (200).
- **O subproblema quase não encolhe.** A vizinhança comum das ruins tem em média cerca de metade de n em
  G(n, 0.5), e quase n em G(n, 0.9). O número dessas arestas é o polinômio de um grafo quase do tamanho do
  original.
- **Conclusão para esta receita:** em grafos aleatórios e DIMACS desse tamanho, o número de Pascal (um inteiro
  por aresta) cobre de `0.045` (G(200, 0.9)) a `0.337` (p_hat300-1) das arestas tiradas. O resto pede
  recursão em grafos grandes. Não escala [juizo].

O que fica de fora: a vizinhança comum foi medida em G′, que é mais denso que G. Uma ordem que misture as duas
etapas, em vez de passar por um G′ fixo, pode ter menos ruins, porque o mínimo exato do §3 às vezes ficou
abaixo do fill-in. Isso não foi medido em grande. O fill-in de grafos aleatórios densos deve ser grande de
qualquer jeito [relato: de memória, NÃO LIDO].

## 5c. Ordem misturada, e um piso que vale para qualquer ordem

Pedido do Guilherme ("Sim, testa"). Script `experimentos/aresta-ruins-misturada.js`. A ideia era fechar a brecha
do §5b, de que a receita com G′ fixo pode inflar as ruins.

**Guloso misturado.** De K_n até G, tirando só as arestas que G não tem. Primeiro tira uma boa; se não há, a ruim
de menor vizinhança comum.

- Em n = 5..8, ele bate o mínimo exato em `286 de 346` e fica acima em `60` (soma `372` contra `285`).
- Em grande, fica **pior** que a receita do §5b: G(60, 0.5) `678` contra `601`; G(100, 0.5) `2203` contra
  `1969`.

**Proposição (piso para qualquer ordem).** Se u–a–v–b é um ciclo de 4 vértices induzido em G (uv e ab não são
arestas de G), então em toda ordem de retirada de K_n até G pelo menos uma de uv e ab é ruim.

*Demonstração.* Suponha que ab sai depois de uv. Quando ab sai, u e v são vizinhos de a e de b (as arestas ua, ub,
va, vb são de G e nunca saem), então estão na vizinhança comum de ab. Mas uv já saiu, então essa vizinhança comum
não é clique, e ab é ruim. O caso simétrico é igual. ∎

Então as ruins cobrem todo par conflitante {uv, ab}, e o número de pares conflitantes disjuntos (um
emparelhamento) é um piso. O script usa um emparelhamento guloso, o melhor de 3 ordens.

- Conferência: em n = 5..8 nenhuma linha `ERRO piso`, ou seja, o piso nunca passou do mínimo exato nos 346 grafos
  (soma do piso `271`, do exato `285`).
- Medição: `node aresta-ruins-misturada.js medir "20:0.5;40:0.5;40:0.9;60:0.5;60:0.9;100:0.5;100:0.9"` e
  `SO_PISO=1 node aresta-ruins-misturada.js medir "150:0.7;200:0.5;200:0.9" <brock200_2> <san200_0.7_1> <p_hat300-1>`:

| grafo | M | piso | piso / M | ruins da receita §5b |
|---|--:|--:|--:|--:|
| G(20, 0.5) | 94 | 31 | 0.330 | 46 |
| G(60, 0.5) | 883 | 424 | 0.480 | 601 |
| G(100, 0.5) | 2450 | 1216 | 0.496 | 1969 |
| G(100, 0.9) | 460 | 230 | 0.500 | 416 |
| G(200, 0.5) | 10139 | 5054 | 0.498 | 9019 |
| G(200, 0.9) | 2088 | 1044 | 0.500 | 1994 |
| brock200_2 | 10024 | 5002 | 0.499 | 9022 |
| san200_0.7_1 | 5970 | 2982 | 0.499 | 5526 |
| p_hat300-1 | 33917 | 15199 | 0.448 | 22497 |

Leitura:

- **Em grafos grandes, nenhuma ordem escapa de ter cerca de metade das arestas tiradas ruins.** O piso fica em
  `0.448`..`0.500` de M a partir de n = 100. O teto 0.5 vem do emparelhamento: cada par usa duas arestas. O
  mínimo verdadeiro fica entre o piso e a receita.
- **A brecha do §5b fecha.** Misturar as etapas pode, no máximo, levar a fração de `0.890` (receita, G(200, 0.5))
  para perto de `0.498` (piso). Não leva a zero.
- **O subproblema das ruins continua grande.** A vizinhança comum de uma ruim uv contém pelo menos
  N_G(u) ∩ N_G(v), que em G(n, p) tem em média (n − 2)p² vértices [juizo: conta de valor esperado, não medida].

**Conclusão para o caminho "um inteiro de Pascal por aresta":** ele é exato e completo em grafos cordais. Em grafos
aleatórios e DIMACS, pelo menos cerca de metade das arestas precisa guardar o polinômio de um grafo grande, por
qualquer ordem. O número da aresta não fica pequeno por ordenação; teria de mudar de forma [juizo].

## 5d. Passos de 4-clique

Pergunta do Guilherme: "se usarmos 4-cliques?". O obstáculo do §5c é o quadrado sem diagonais, e um quadrado
cabe num 4-conjunto.

**O passo.** Tira de uma vez um conjunto F de arestas dentro de um mesmo 4-conjunto. O número do passo vem por
inclusão-exclusão, no grafo **antes** do passo:

  Σ_{∅≠F′⊆F} (−1)^(|F′|+1) · x^|V(F′)| · C(N(V(F′))),

onde o termo é nulo se V(F′) não é clique. O passo é bom quando toda vizinhança comum dos termos é clique; aí o
número é uma soma de no máximo 2^|F| − 1 linhas de Pascal. As duas diagonais de um quadrado, tiradas juntas,
nenhuma vê a outra já tirada, e por isso o travamento do C4 some.

Script: `experimentos/aresta-passo-k4.js`, com três modos de passo: `aresta` (uma por vez), `par` (uma, ou as
duas diagonais disjuntas de um 4-conjunto) e `k4` (qualquer F dentro de um 4-conjunto).

- **Conferência.** `node aresta-passo-k4.js conferir`: telescópio com passos de 4-clique aleatórios = força
  bruta em `96 de 96` (n = 4..11).
- **Quem fecha** (`node aresta-passo-k4.js fecha`), sem nenhum passo ruim:
  - n = 5, todos os 1024 grafos: aresta `822`, par `984`, k4 `984`;
  - n = 6, amostra de 1500: aresta `841`, par `1251`, k4 `1251`;
  - `(fecha aresta)=(cordal)` em `1024` de 1024 e `1500` de 1500, mais evidência para o §2.
- **Mínimo de ruins** (`node aresta-passo-k4.js minimo`, soma em 25 grafos por linha): n = 7, p = 0.4 cai de
  `25` (aresta) para `11` (k4); n = 7, p = 0.6 cai de `28` para `14`.

**A hipótese "fecha com 4-cliques ⟺ sem ciclo induzido de 5 ou mais vértices" caiu.** Ela bateu em `972` de
1024 grafos com n = 5. O contraexemplo do script, `[28,28,3,3,3]`, é K_{2,3}: os vértices 0 e 1 se ligam a 2, 3
e 4, e nada mais. A diagonal 01 está em três quadrados (com 23, 24 e 34). Um 4-conjunto junta 01 a só uma
delas, e as outras duas travam.

**Proposição (piso para qualquer ordem com passos de 4-clique).** Seja Γ o grafo de conflito: os vértices são as
não-arestas de G, e uv ~ ab quando u–a–v–b é C4 induzido de G. Seja B o conjunto das não-arestas tiradas em
passo ruim. Então o resto, I = (não-arestas) − B, induz em Γ grau máximo ≤ 1.

*Demonstração.* Sejam uv ∉ B, no passo σ (bom), e ab uma parceira de uv em Γ que não está em σ.

- Se ab saiu antes de σ: o termo de uv em σ tem a e b na vizinhança comum, já separados, e σ é ruim. Absurdo.
- Então ab sai depois, e o termo de ab no passo dela tem u e v, já separados: ab ∈ B.
- Um 4-conjunto que contém u e v tem só mais dois vértices, então σ contém no máximo uma parceira de uv.

Logo uv tem no máximo um vizinho em I. ∎

Consequências: |B| ≥ M − α₁(Γ) ≥ M − 2α(Γ), e passos ruins ≥ |B| / 6, porque um 4-conjunto tem 6 pares. Para uma
aresta por vez, I é independente, e ruins ≥ M − α(Γ). O script usa α(Γ) ≤ min(κ, M − ν), com κ uma cobertura
gulosa de Γ por cliques e ν um emparelhamento guloso.

`node aresta-passo-k4-piso.js conferir`: piso aresta ≤ mínimo exato em `300 de 300`, piso k4 ≤ mínimo exato em
`300 de 300`.

`node --max-old-space-size=8000 aresta-passo-k4-piso.js medir "20:0.5;40:0.5;60:0.5;100:0.5;100:0.9;150:0.7;200:0.5;200:0.9" <brock200_2> <san200_0.7_1>`:

| grafo | M | grau médio em Γ | piso ruins, uma aresta (/M) | piso arestas em passo ruim, k4 (/M) | piso passos ruins, k4 |
|---|--:|--:|--:|--:|--:|
| G(40, 0.5) | 392 | 21.4 | 207 (0.528) | 22 (0.056) | 4 |
| G(60, 0.5) | 883 | 49.3 | 505 (0.572) | 127 (0.144) | 22 |
| G(100, 0.5) | 2450 | 154.6 | 1557 (0.636) | 664 (0.271) | 111 |
| G(100, 0.9) | 460 | 296.4 | 396 (0.861) | 332 (0.722) | 56 |
| G(200, 0.5) | 10139 | 573.3 | 6939 (0.684) | 3739 (0.369) | 624 |
| G(200, 0.9) | 2088 | 1305.7 | 1874 (0.898) | 1660 (0.795) | 277 |
| brock200_2 | 10024 | 602.4 | 6887 (0.687) | 3750 (0.374) | 625 |
| san200_0.7_1 | 5970 | 1132.0 | 4661 (0.781) | 3352 (0.561) | 559 |

Leitura:

- **O piso de uma aresta por vez ficou mais forte que o do §5c.** Em G(200, 0.5), `0.684` contra `0.498`; em
  G(200, 0.9), `0.898`, perto da receita do §5b (`0.955`). Ali quase não há o que ganhar com ordem.
- **Com 4-cliques, o piso cai, mas não some, e sobe com n.** Em G(n, 0.5): `0.056` (n = 40), `0.144` (60),
  `0.271` (100), `0.369` (200). Nos densos, ao menos `0.795` das arestas caem em passo ruim em G(200, 0.9).
- **Por quê** [juizo]: cada não-aresta está em centenas de quadrados (grau médio em Γ de `573.3` a `1305.7` em
  n = 200), e um passo de 4-clique desfaz só um deles por aresta. O obstáculo deixa de ser o C4 e passa a ser
  "muitos C4 na mesma diagonal", que é o K_{2,3} repetido.
- Os pisos são cotas inferiores, e o verdadeiro mínimo pode ser maior. O mínimo com passos de 4-clique em grafo
  grande não foi medido.

## 5e. Nenhuma janela fixa fecha: K_{2,k−1}, e a ligação com a escada do K4

Contexto trazido pelo Guilherme em chat: o resumo da "escada" de
[[research/labs/clique-maximo-espacos/quatro-cliques-2026-11-03.md]] (seções de 2026-11-08). Lá, a profundidade
d de que cada degrau precisa sobe com n (w–w′: d = 0 falha desde n = 9, d = 1 falha em n = 32), e a afirmação
"para cada profundidade existe um n em que ela falha" está como hipótese.

**Proposição.** Suponha passos que tiram, de uma vez, arestas dentro de um mesmo conjunto de k vértices, com o
número do passo avaliado antes dele, como no §5d. Então K_{2,k−1} não tem ordem sem passo ruim.

*Demonstração.* Em K_{2,k−1}, os vértices 0 e 1 se ligam aos k − 1 vértices de S, e não há outra aresta. Seja σ o
passo que tira 01. Ele cabe no máximo k − 2 vértices de S, então existe x ∈ S fora de σ, e a aresta xy (y ∈ S,
y ≠ x) não está em σ. Como 0x, 0y, 1x, 1y são arestas de G, 0–x–1–y é C4 induzido, e o argumento do §5d vale:

- se xy sai antes de σ, o termo de 01 em σ tem x e y na vizinhança comum, já separados, e σ é ruim;
- se sai depois, o termo de xy no passo dela tem 0 e 1, já separados, e esse passo é ruim. ∎

(k = 2 é o C4 do §5c; k = 4 é o K_{2,3} do §5d, que `aresta-passo-k4.js fecha` achou como contraexemplo.)

Então **nenhuma janela de tamanho fixo fecha todos os grafos**, e a falha já aparece com n = k + 1.

**Ligação com a escada** [juizo]. As duas medem o mesmo fenômeno: uma janela local de tamanho fixo funciona em
grafo pequeno e falha quando n cresce. Mas não são a mesma afirmação:

- a escada pergunta se as listas dos pares em volta **preveem** a mudança de cada par;
- aqui a pergunta é se o número de cada passo é uma **soma de linhas de Pascal**.

A proposição acima prova a versão "número da aresta". A hipótese da escada continua sem prova.

## 5f. Quanto a janela cresce

Pedido do Guilherme: "descubra o quanto essa janela cresce". Script `experimentos/aresta-janela.js`.

**Definição.** A janela w(G) é o menor k tal que existe uma ordem de K_n até G, com passos que tiram arestas F
com |V(F)| ≤ k, em que todo passo é bom. Sempre w(G) ≤ n: um passo só, saindo de K_n, é bom, porque em K_n toda
vizinhança comum é clique. Esse passo é a fórmula de inclusão-exclusão do §3 da nota de remoção. Pelo §5e,
w(G) ≥ s + 2 quando dois não-vizinhos têm, na vizinhança comum, um conjunto independente de tamanho s ≥ 2.

**Janela exata em grafo pequeno** (`node aresta-janela.js pequeno`; n = 4, 5 todos ou 600 primeiros, n = 6, 7
amostra de 600, só grafos com até 9 não-arestas, ou seja, densos):

| n | grafos | janela = piso | janela > piso | distribuição da janela |
|---|--:|--:|--:|---|
| 4 | 64 | 64 | 0 | 2: 61, 4: 3 |
| 5 | 600 | 583 | 17 | 2: 503, 4: 84, 5: 13 |
| 6 | 600 | 483 | 117 | 2: 306, 4: 182, 5: 88, 6: 24 |
| 7 | 600 | 264 | 336 | 2: 139, 4: 135, 5: 99, 6: 128, 7: 99 |

- Janela 2 aconteceu exatamente nos cordais (`61 de 61`, `503 de 503`, `306 de 306`, `139 de 139`).
- Janela 3 não apareceu em nenhum grafo.
- **A fração que só fecha com a janela do grafo inteiro sobe:** `3` de 64 (n = 4), `13` de 600 (n = 5), `24` de
  600 (n = 6), `99` de 600 (n = 7).
- O piso do K_{2,s} fica fraco com n: em n = 7, a janela passou dele em `336` de 600.

**Famílias fixas** (`node aresta-janela.js familias`):

- C4, C5 e C6 têm janela `4`: o ciclo não faz a janela crescer;
- K_{2,2}, K_{2,3} e K_{2,4} têm janela `4`, `5` e `6`, igual ao piso s + 2, que é o grafo inteiro.

**Piso em grafo grande** (`PARES=300 node aresta-janela.js grande "25:0.5;50:0.5;100:0.5;200:0.5;400:0.5;800:0.5;25:0.9;50:0.9;100:0.9;200:0.9;400:0.9;800:0.9;100:0.7;200:0.7;400:0.7" <brock200_2> <san200_0.7_1> <p_hat300-1> <san400_0.7_1>`).
Olha até 300 pares de não-vizinhos, os de maior vizinhança comum. Qualquer par vale como piso, então a amostra
não invalida o piso; só pode deixá-lo mais baixo que o verdadeiro.

| G(n, p) | 25 | 50 | 100 | 200 | 400 | 800 |
|---|--:|--:|--:|--:|--:|--:|
| p = 0.5 | 6 | 8 | 10 | 11 | 13 | 14 |
| p = 0.7 | | | 8 | 9 | 10 | |
| p = 0.9 | 5 | 5 | 6 | 6 | 7 | 7 |

DIMACS: brock200_2 `12`, san200_0.7_1 `11`, p_hat300-1 `18`, san400_0.7_1 `13`.

Leitura:

- **O piso cresce como um logaritmo.** Cada vez que n dobra, ele sobe 1 ou 2 em p = 0.5. O K_{2,s} precisa de um
  conjunto independente dentro da vizinhança comum, e em G(m, p) o maior independente tem cerca de
  2 log_{1/(1−p)} m vértices [relato: resultado clássico de grafos aleatórios, de memória, NÃO LIDO]. Por isso o
  piso sobe devagar e é mais baixo nos densos.
- **A janela verdadeira parece crescer bem mais rápido** [hipotese]. Em n ≤ 7, uma fração crescente dos grafos só
  fecha com a janela do grafo inteiro, e o piso deixa de acertar. Só o piso foi medido em grande.
- **Consequência condicional** [juizo]. Um passo de janela k tira até C(k, 2) arestas, e o número dele tem até
  2^C(k,2) linhas de Pascal. Se toda janela fosse O(log n) e a ordem fosse fácil de achar, a contagem de cliques
  sairia em tempo 2^O(log² n). Isso contrariaria a hipótese do tempo exponencial (ETH), pela qual clique máximo
  não sai em 2^o(n) [relato: de memória, NÃO LIDO]. Então, se a ETH vale, ou a janela de pior caso não é
  O(log n), ou achar a ordem é difícil.

**Nota (mesmo dia):** a premissa da consequência acima, a ETH, tem duas refutações anunciadas e ainda não
verificadas (Anthropic e OpenAI, outubro de 2026). Enquanto não houver veredito, o argumento fica suspenso. Ver
[[research/labs/clique-maximo-espacos/eth-tensores-2026-11-08.md]].

**Resumo:** log n ≲ w(G) ≤ n. O piso logarítmico está provado e medido até n = 800. O teto n é trivial. Os dados
exatos (n ≤ 7) puxam para perto do teto.

## 5g. Número com sinal: a vizinhança multipartida

Pedido do Guilherme ("Sim, testa", sobre deixar o número da aresta ter sinal, como sugere
[[research/labs/clique-maximo-espacos/eth-tensores-2026-11-08.md]] §3.2). Script `experimentos/aresta-multipartida.js`.

**A ideia.** No quadrado travado, a segunda diagonal tem vizinhança comum "clique menos uma aresta", e o número dela
é a soma com sinal (1 + x)^c − x²(1 + x)^(c−2) = (1 + 2x)(1 + x)^(c−2).

**Proposição.** Se S é multipartida completa, com partes de tamanhos s_1, …, s_r (cada parte sem arestas dentro,
toda parte ligada a toda outra), então C(G[S]) = Π (1 + s_i x).

*Demonstração.* Uma clique de S não tem dois vértices da mesma parte, porque eles não se ligam. E qualquer escolha
de no máximo um vértice por parte é clique, porque as partes se ligam todas. Cada parte contribui 1 (fica de fora)
ou s_i·x (um dos seus vértices entra). ∎

Então o número da aresta passa a ser x²·Π(1 + s_i x): a lista dos tamanhos das partes. A linha de Pascal é o caso
em que todas as partes têm tamanho 1. Aresta **boa**, nesta regra, é a que tem vizinhança comum multipartida
completa.

**Resultados:**

- `node aresta-multipartida.js conferir`: produto = polinômio em `1030 de 1030` vizinhanças multipartidas;
  telescópio = força bruta em `144 de 144` grafos (n = 3..11).
- `node aresta-multipartida.js fecha` (todos os grafos rotulados), sem nenhuma ruim:

| n | grafos | fecham com Pascal | fecham com multipartido |
|---|--:|--:|--:|
| 4 | 64 | 61 | 64 |
| 5 | 1024 | 822 | 1024 |
| 6 | 32768 | 18154 | 32678 |

- `node aresta-multipartida.js minimo` (soma do mínimo exato de ruins, 30 grafos por linha): n = 8, p = 0.4 cai
  de `54` para `1`; n = 8, p = 0.6, de `64` para `7`; n = 6 vai a `0` nas três densidades.

**O novo obstáculo.** Um dos 90 grafos de n = 6 que não fecham é `[58,57,56,23,15,7]`. Lido à mão, ele tem duas
trincas {0, 1, 2} e {3, 4, 5}; as arestas tiradas são 02, 12, 35 e 45, isto é, dois caminhos de 3 vértices (P3),
e todas as 9 ligações entre as trincas estão em G.

**Proposição (piso, regra multipartida).** Sejam A e B dois P3 induzidos nas arestas tiradas (a–c–b com ac e bc
tiradas e ab em G), com as 9 ligações entre eles em G. Então, em qualquer ordem, uma das 4 arestas de A ∪ B é ruim.

*Demonstração.* Digamos que B se completa depois de A. Quando a última aresta de B sai, as pontas dela se ligam aos
três vértices de A, que estão então na vizinhança comum. Ali, A já é um P3 de não-arestas, que não é união de
grupos de não-vizinhos. Então a vizinhança não é multipartida. ∎

É o mesmo desenho do quadrado (§5c) um nível acima. O quadrado são **duas arestas soltas** de H ligadas entre si; a
regra de Pascal proíbe qualquer aresta de H na vizinhança comum. Aqui são **dois P3** de H ligados entre si; a regra
multipartida proíbe um P3 de H na vizinhança.

`node aresta-multipartida.js piso-conferir`: piso ≤ mínimo exato em `514 de 514`.
`node aresta-multipartida.js piso "20:0.5;40:0.5;60:0.5;100:0.5;200:0.5;400:0.5;100:0.7;200:0.7;100:0.9;200:0.9;400:0.9" <brock200_2> <san200_0.7_1> <p_hat300-1>`
(empacotamento guloso de pares com arestas disjuntas):

| grafo | M | piso | piso / M |
|---|--:|--:|--:|
| G(20, 0.5) | 94 | 10 | 0.106 |
| G(60, 0.5) | 883 | 186 | 0.211 |
| G(100, 0.5) | 2450 | 579 | 0.236 |
| G(200, 0.5) | 10139 | 2497 | 0.246 |
| G(400, 0.5) | 39898 | 9929 | 0.249 |
| G(400, 0.9) | 7913 | 1974 | 0.249 |
| brock200_2 | 10024 | 2473 | 0.247 |
| p_hat300-1 | 33917 | 5835 | 0.172 |

Leitura:

- **Em grafo pequeno, o número com sinal quase acaba com as ruins.**
- **Em grafo grande, ao menos cerca de um quarto das arestas continua ruim, em qualquer ordem.** Esse piso não pode
  passar de 1/4, porque cada par usa 4 arestas, e ele já está encostado no teto. O mínimo verdadeiro pode ser bem
  maior: na regra de Pascal, o piso por emparelhamento parava em `0.498` e o piso pelo grafo de conflito (§5d)
  subiu para `0.684` no mesmo G(200, 0.5).
- `node aresta-multipartida.js grande …`: o guloso não melhorou com a regra nova em grafo grande (G(100, 0.5):
  `0.899` com Pascal, `0.867` com multipartido; brock200_2: `0.921` e `0.931`). Mas esse guloso já ficava acima
  do mínimo exato em grafo pequeno (§5c), então não decide.
- **Padrão** [hipotese]: cada regra mais larga (clique → multipartida → …) tem como obstáculo dois "proibidos
  mínimos" da regra, ligados entre si, e o obstáculo continua denso em grafo aleatório. Alargar a regra até
  cobrir tudo é exigir que o número da aresta seja o polinômio de um grafo qualquer, que é o problema inteiro. É o
  mesmo desenho da janela (§5f) e da escada do K4.

## 5h. Número por componentes (2026-11-09)

Pedido do Guilherme ("pode seguir com a 1"). Script `experimentos/aresta-componentes.js`.

**A regra.** Ao tirar uv do grafo atual h, seja S = N(u) ∩ N(v). As arestas já tiradas dentro de S partem S em
componentes S_1, …, S_r. Entre componentes diferentes, h tem todas as arestas, então h[S] é a junção dos h[S_i].

**Proposição.** C(h[S]) = Π C(h[S_i]).

*Demonstração.* Uma clique da junção é a união de uma clique de cada parte (vazia permitida), e toda união dessas é
clique, porque as partes se ligam todas. ∎

Então o número da aresta é x²·Π C(h[S_i]):

- **Pascal** é o caso em que toda componente tem 1 vértice;
- **multipartido** (§5g) é o caso em que toda componente é um grupo de vértices soltos.

O custo do número fica no tamanho da maior componente, c_max: uma componente de c vértices é o mesmo problema em
c vértices.

**Conferência.** `node aresta-componentes.js conferir`: produto das componentes = C(vizinhança) em `1319 de 1319`;
telescópio = força bruta em `144 de 144` (n = 3..11).

**Medição por ordem.** `node aresta-componentes.js medir "20:0.5;40:0.5;40:0.9;60:0.5;60:0.9;100:0.5;100:0.9;200:0.5;200:0.9;400:0.9" <brock200_2> <san200_0.7_1> <p_hat300-1>`.
Quatro ordens: aleatória, vizinhança em G crescente, decrescente, e gulosa (menor c_max a cada passo, só n ≤ 60).
Melhor ordem por linha:

| grafo | média de \|S\| | média de c_max | c_max no pior passo | log2 Σ 2^c_max |
|---|--:|--:|--:|--:|
| G(20, 0.5) | 10.6 | 3.8 (gulosa) | 9 | 13.1 |
| G(60, 0.5) | 33.8 | 19.0 (gulosa) | 31 | 37.0 |
| G(100, 0.5) | 57.5 | 46.3 (viz. cresc.) | 83 | 85.1 |
| G(200, 0.5) | 114.2 | 99.2 (viz. cresc.) | 177 | 177.6 |
| G(200, 0.9) | 177.8 | 138.0 (viz. cresc.) | 179 | 183.0 |
| G(400, 0.9) | 359.9 | 310.1 (viz. cresc.) | 368 | 370.3 |
| brock200_2 | 115.1 | 103.3 (viz. cresc.) | 183 | 184.2 |
| p_hat300-1 | 128.9 | 83.7 (viz. cresc.) | 241 | 241.1 |

**Piso para qualquer ordem.** A última aresta e = uv a sair vê o grafo G + e. A vizinhança comum dela é
N_G(u) ∩ N_G(v), e todas as arestas tiradas lá dentro já saíram. Então o pior passo de qualquer ordem tem
c_max ≥ min_e (maior componente de H[N_G(u) ∩ N_G(v)]).

`node aresta-componentes.js piso "20:0.5;40:0.5;60:0.5;100:0.5;200:0.5;400:0.5;800:0.5;40:0.9;100:0.9;200:0.9;400:0.9;800:0.9;100:0.7;200:0.7;400:0.7" <brock200_2> <san200_0.7_1> <p_hat300-1>`:

| G(n, p) | 100 | 200 | 400 | 800 |
|---|--:|--:|--:|--:|
| p = 0.5: piso / mediana / \|S\| médio | 12 / 25 / 25.1 | 24 / 47 / 47.6 | 66 / 100 / 99.5 | 146 / 199 / 198.8 |
| p = 0.9: piso / mediana / \|S\| médio | 70 / 80 / 80.6 | 139 / 158 / 158.4 | 296 / 323 / 323.0 | 601 / 646 / 645.7 |

DIMACS: brock200_2 `28`, san200_0.7_1 `63`, p_hat300-1 `0` (este tem uma não-aresta sem vizinho comum).

Leitura:

- **Em grafo grande, a vizinhança comum é um pedaço só.** A mediana do maior pedaço é praticamente o tamanho
  médio da vizinhança (G(800, 0.5): `199` contra `198.8`). Partir em componentes quase não parte nada.
- **O pior passo, em qualquer ordem, tem um pedaço linear em n,** e a fração cresce: em p = 0.5, piso/n = 24/200,
  66/400, 146/800; em p = 0.9, 601 de 800.
- **Somando o custo 2^c_max sobre as arestas, dá perto de 2^n** nas ordens medidas (G(200, 0.5): `177.6`;
  G(400, 0.9): `370.3`). A ordem gulosa só ajuda em grafo pequeno: G(60, 0.5) cai de `56.9` (aleatória) para
  `37.0`.
- **O que isso quer dizer** [juizo]: em grafo grande, o número da aresta é o mesmo problema na vizinhança comum,
  uma recursão que encolhe só pelo fator |S|/n ≈ p². É a recursão clássica de contar cliques pela vizinhança, e em
  G(n, p) ela custa da ordem de listar as cliques, que já é n^O(log n). Não há ganho sobre listar.

**Fecho da linha "regras mais largas para o número da aresta"** [juizo]: Pascal → multipartido → componentes.
Cada passo destrava mais grafos pequenos, e em grafo grande a vizinhança comum vira um bloco conexo do tamanho de
p²n. A forma compacta do número, que é o objetivo, só existe quando o grafo das arestas tiradas é esparso dentro
das vizinhanças comuns. Em grafo aleatório denso ou médio, isso não acontece.

## 5i. Piso mais forte para a regra multipartida (2026-11-09)

Pedido do Guilherme ("pode seguir para proxima ideia"; item 2 da lista do que faltava testar). O piso do §5g
parava em 1/4 por construção. Script: `experimentos/aresta-multipartida.js`, modos `piso2-conferir` e `piso2`.

**O grafo Γ de novo.** Liga as não-arestas e = uv e f = ab quando u–a–v–b é C4 induzido de G (o mesmo do §5d).
Isso é o mesmo que dizer que f tem as duas pontas em N_G(e). Então o grau d(e) em Γ é o número de não-arestas de G
dentro de N_G(e).

**Proposição (piso por contagem, qualquer ordem).** Seja K(e) o maior número de arestas de um grafo de grupos
(união disjunta de cliques) dentro de H[N_G(e)]. Sejam I as não-arestas boas e B as ruins. Então
Σ_{e∈I} (d(e) − 2K(e)) ≤ Σ_{b∈B} d(b).

*Demonstração.*

- Seja e boa. As vizinhas f de e em Γ tiradas antes de e estão em N_G(e), que fica dentro da vizinhança comum na
  hora de e. Se elas não formassem um grafo de grupos, haveria um P3 induzido ali, e e seria ruim. Então
  antes(e) ≤ K(e).
- Some d(e) = antes(e) + depois(e) sobre I. As parcelas "depois" com a outra ponta em I contam cada aresta de Γ[I]
  uma vez, e cada aresta de Γ[I] é um "antes" da ponta mais tardia: total ≤ Σ_I K. As com a outra ponta em B somam
  no máximo Σ_B d.
- Logo Σ_I d ≤ Σ_I K + Σ_I K + Σ_B d. ∎

O script calcula d(e) exato e usa K(e) ≤ |N_G(e)|·(w(e) − 1)/2, com w(e) a maior clique de H em N_G(e), exata.
Um grafo de grupos com cliques de no máximo w vértices tem grau no máximo w − 1. Depois o script acha o menor |B|
possível, pegando as não-arestas de maior 2d − 2K primeiro.

**Teto deste argumento** [juizo]: com K = 0 e d igual para todas, a desigualdade dá |B| ≥ M/2. Este piso não passa
de 1/2. O do §5g não passava de 1/4.

**Conferência.** `node aresta-multipartida.js piso2-conferir`: piso2 ≤ mínimo exato em `514 de 514`.

**Medição.** `node --max-old-space-size=8000 aresta-multipartida.js piso2 "20:0.5;40:0.5;60:0.5;100:0.5;200:0.5;400:0.5;100:0.7;200:0.7;400:0.7;100:0.9;200:0.9;400:0.9;800:0.9" <brock200_2> <san200_0.7_1> <p_hat300-1>`:

| grafo | M | média d | média K | piso2 ruins | /M | piso do §5g /M |
|---|--:|--:|--:|--:|--:|--:|
| G(100, 0.5) | 2450 | 154.6 | 61.3 | 234 | 0.096 | 0.236 |
| G(200, 0.5) | 10139 | 573.3 | 155.4 | 2248 | 0.222 | 0.246 |
| G(400, 0.5) | 39898 | 2471.8 | 409.9 | 13187 | 0.331 | 0.249 |
| G(200, 0.7) | 6086 | 1386.7 | 245.4 | 2016 | 0.331 | — |
| G(400, 0.7) | 23876 | 5693.0 | 594.9 | 9510 | 0.398 | — |
| G(200, 0.9) | 2088 | 1305.7 | 237.7 | 740 | 0.354 | — |
| G(400, 0.9) | 7913 | 5161.1 | 644.0 | 3232 | 0.408 | 0.249 |
| G(800, 0.9) | 32113 | 20916.3 | 1291.4 | 14539 | 0.453 | — |
| brock200_2 | 10024 | 602.4 | 160.2 | 2334 | 0.233 | 0.247 |
| san200_0.7_1 | 5970 | 1132.0 | 262.5 | 1740 | 0.291 | — |
| p_hat300-1 | 33917 | 131.4 | 61.4 | 332 | 0.010 | 0.172 |

Os de n ≤ 60 em p = 0.5 deram `0`.

Leitura:

- **A partir de n = 400, o piso novo passa de 1/4**: `0.331`, `0.398` e `0.408` nos três G(400, p), e `0.453` em
  G(800, 0.9). Em grafo pequeno, o empacotamento do §5g continua melhor. Vale o maior dos dois.
- **Por que cresce com n** [juizo]: d(e) cresce como |N_G(e)|², e K(e) só como |N_G(e)| vezes a maior clique, que
  cresce devagar. A razão K/d vai a zero, e o piso sobe para 1/2.
- **O que isso responde** [juizo]: em grafo grande, o número com sinal (multipartido) deixa **pelo menos perto de
  metade** das arestas ruins, em qualquer ordem. O ganho dele fica em grafo pequeno, como já dizia o §5g.
- O mínimo verdadeiro pode ser maior que este piso. O guloso do §5g dava `0.867` em G(100, 0.5), e esse buraco
  continua sem medida.

## 5j. As duas juntas: passos de 4-clique com número multipartido (2026-11-09)

Pedido do Guilherme ("pode seguir"; item 3 da lista). Script `experimentos/aresta-passo-k4.js`, modo `juntas`. O
passo de 4-clique do §5d passa a aceitar um termo cuja vizinhança comum é multipartida completa (§5g), e não só
clique.

**Conferência.** Nos passos de 4-clique aleatórios, o termo multipartido = Π(1 + s x) em `1313 de 1313`. O
telescópio com passos de 4-clique continua = força bruta em `96 de 96` (`node aresta-passo-k4.js conferir`).

**Quem fecha** (`node aresta-passo-k4.js juntas`, sem nenhum passo ruim):

| n | grafos | aresta + clique | k4 + clique | aresta + multi | k4 + multi |
|---|--:|--:|--:|--:|--:|
| 5 | todos, 1024 | 822 | 984 | 1024 | 1024 |
| 6 | amostra 3000 | 1667 | 2476 | 2992 | 3000 |
| 7 | amostra 600 | 203 | 358 | 589 | 600 |

**Soma do mínimo de passos ruins** (25 grafos por linha com até 12 não-arestas; 5 em n = 8, p = 0.4):

| n | p | aresta + clique | k4 + clique | aresta + multi | k4 + multi |
|---|---|--:|--:|--:|--:|
| 7 | 0.6 | 28 | 14 | 2 | 0 |
| 7 | 0.8 | 23 | 15 | 5 | 1 |
| 8 | 0.6 | 51 | 23 | 6 | 1 |
| 8 | 0.8 | 35 | 19 | 3 | 1 |

As linhas de n = 6 e as de p = 0.4 ficaram em `0` com k4 + multi.

**O novo obstáculo.** Um dos grafos que não fecham (n = 7, p = 0.8, semente 18) tem as não-arestas
`[[0,5],[1,3],[1,6],[2,5],[4,5]]`. Lido a partir dessa lista: 5 é o centro de uma estrela com folhas 0, 2 e 4 (um
"claw", K_{1,3}), e 3–1–6 é um P3. As folhas se ligam entre si, 3 e 6 se ligam, e todas as ligações entre
{0, 2, 4, 5} e {1, 3, 6} estão em G. Os outros dois casos achados (n = 8) têm um P3 ligado a um pedaço maior: um
caminho de 5 vértices, e um triângulo com duas pontas penduradas.

**Proposição (piso, k4 + multi).** Sejam Y um claw de não-arestas (centro c, folhas ligadas entre si em G) e A um
P3 de não-arestas (x–m–y, xy em G), sem vértice comum e com todas as ligações entre eles em G. Então qualquer ordem
com passos de 4-clique tem um passo ruim.

*Demonstração.* Seja σ o passo em que sai a última das 5 não-arestas. Os termos são avaliados no grafo antes de σ.

- **σ não tem aresta de A.** Então A saiu inteiro antes. σ tem a última aresta g do claw, e o termo de g tem x, m e
  y na vizinhança comum, com A já tirado: um P3 induzido, e o termo não é multipartido.
- **σ tem uma aresta f de A e nenhuma do claw.** O claw saiu inteiro antes, e o termo de f tem na vizinhança comum
  duas arestas do claw com o mesmo centro: um P3 induzido.
- **σ tem f de A e g do claw.** São 4 vértices, então σ tem só essas duas. As outras duas do claw saíram antes, e o
  termo de f (com g ainda presente) vê c e as duas folhas delas: um P3 induzido. ∎

**A escada** [hipotese]. Cada regra tem um obstáculo feito de duas peças proibidas ligadas entre si:

- aresta + clique: duas arestas soltas (C4, §5c);
- k4 + clique: K_{2,3}, isto é, três C4 na mesma diagonal (§5d);
- aresta + multi: dois P3 (§5g);
- k4 + multi: claw + P3, ou P3 + pedaço maior.

Cada alargamento (do número ou do passo) sobe um degrau, e o degrau seguinte continua sendo uma peça pequena, de
5 a 7 vértices, que aparece em grande quantidade em grafo aleatório [juizo]. Juntar as duas regras é o melhor que
o lab já mediu em grafo pequeno (1 passo ruim, ou nenhum, nas linhas acima). Em grafo grande, não foi medido.

## 5k. O mínimo verdadeiro em n = 10 a 20: o piso do grafo de conflito quase acerta (2026-11-09)

Pedido do Guilherme ("pode seguir", item 4 da lista). Regra de Pascal, uma aresta por vez. Script
`experimentos/aresta-minimo-medio.js`.

**A busca.** A* sobre o conjunto de não-arestas já tiradas, com duas ajudas:

- **Cota inferior.** São as pendentes que já são ruins com certeza (há uma f tirada com as duas pontas em N_G(e)),
  mais |resto| − α(Γ[resto]), com α exato. É o piso do §5d aplicado ao que falta.
- **Fecho seguro.** Uma aresta boa agora, que não tem as duas pontas na vizinhança comum de nenhuma pendente, sai
  na hora, sem ramificar. As vizinhanças comuns só encolhem, então ela nunca vai atrapalhar ninguém.

Cota superior: o melhor de 200 gulosos aleatórios. Quando a busca passa de 40 s, devolve o intervalo.

**Conferência.** `node aresta-minimo-medio.js conferir`: A* = busca exata antiga em `387 de 387`, e a cota ≤ mínimo
em `387 de 387`.

**Medição.** `TEMPO_MS=40000 node --max-old-space-size=12000 aresta-minimo-medio.js medir "10:0.5:5;10:0.7:5;…;20:0.7:5" 5000000`.
O processo parou no primeiro grafo de n = 20, que levou `2758435` ms e deu "entre 39 e 41". As linhas de n = 10 a
18 estão completas. Nas 50 linhas de n = 10 a 18, contadas da saída:

- **34 terminaram, e em todas o mínimo exato foi igual ao piso** (a cota no início, M − α(Γ)). Exemplos:
  n = 18, p = 0.7: `26`, `19`, `23`, `28`, `17`; n = 16, p = 0.7: `15`, `23`, `16`, `17`.
- O melhor de 200 gulosos acertou o mínimo em 32 das 34. Nas outras duas, errou por 1 (n = 16 e n = 18, p = 0.7,
  semente 5: `18` contra `17`). O guloso **médio** fica longe: n = 18, p = 0.5, semente 1, `37.4` contra `29`.
- As 16 que não terminaram ficaram com intervalo de largura 1 a 4 (por exemplo, n = 16, p = 0.5, semente 1:
  "entre 17 e 21").

**Teste exaustivo da igualdade.** `node aresta-minimo-medio.js igualdade` compara mínimo exato e M − α(Γ):

| n | grafos | mínimo = M − α(Γ) | maior diferença |
|---|--:|--:|--:|
| 4 | todos, 64 | 64 | 0 |
| 5 | todos, 1024 | 1012 | 1 |
| 6 | todos, 32768 | 31664 | 1 |
| 7 | amostra com M ≤ 16, 400 | 384 | 1 |
| 8 | amostra com M ≤ 16, 336 | 303 | 1 |
| 9 | amostra com M ≤ 16, 34 | 31 | 1 |

Os contraexemplos de n = 5 são o C5 (`[24,20,10,5,3]` e rotações): não há C4, então Γ não tem arestas e o piso dá
0, mas o mínimo é 1 (§2: não cordal).

**Hipótese** [hipotese, **caiu no §5l**: há diferença 2 em n = 8]: o mínimo de ruins é M − α(Γ) ou M − α(Γ) + 1. Quando o grafo não tem buracos longos,
é o primeiro. Testado só até n = 9 por completo e em 34 grafos de n = 10 a 18. Não há prova.

**O que isso quer dizer** [juizo]:

- **O mínimo de números grandes se calcula sem simular ordem nenhuma.** Basta o grafo de conflito Γ: as boas são
  um conjunto independente máximo de Γ, a menos de uma aresta.
- **Achar a melhor ordem vira achar α(Γ),** e α é um problema do mesmo tipo do clique, num grafo com M vértices.
  Isso não barateia nada.
- **A fração em grafo grande já tem medida.** O §5d mediu M − α(Γ) ≥ `0.684`·M em G(200, 0.5). Se a hipótese
  vale, esse é praticamente o mínimo verdadeiro, e o buraco entre piso e guloso que o §5c deixou aberto se fecha
  do lado do piso. O guloso é que era fraco.

## 5l. Tentativa de prova do §5k: o que fechou e o que caiu (2026-11-09)

Pedido do Guilherme ("Sim, segue", sobre provar "mínimo = M − α(Γ), ou + 1").

**Já provado (§5d):** ruins ≥ M − α(Γ), em qualquer ordem.

### O que fechou: a ordem de Pascal só existe em grafo cordal

**Lema.** Seja h cordal e uv uma aresta de h com N_h(u) ∩ N_h(v) clique. Então h − uv é cordal.

*Demonstração.* Suponha um ciclo induzido C, com 4 ou mais vértices, em h − uv.

- Se C não passa por u e v ao mesmo tempo, ele também é induzido em h, o que é absurdo.
- Se passa pelos dois, uv é o único atalho de C em h, e u e v não são vizinhos em C. Ele parte C em dois
  caminhos P1 e P2 de u a v. Cada Pi junto com uv é um ciclo de h, e o único atalho possível dele seria uv, que
  é lado. Então Pi + uv é induzido em h. Como h é cordal, os dois Pi têm 2 arestas.
- Logo C = u–a–v–b, com a e b na vizinhança comum e a, b não vizinhos (C é induzido). Isso contradiz a
  vizinhança comum ser clique. ∎

**Proposição ("só se" do §2).** Se existe ordem de Pascal até G, G é cordal.

*Demonstração.* K_n é cordal. Cada passo bom é a situação do Lema, então cada grafo da sequência é cordal, e G
também. ∎

O "se" também se reduz a um passo só. Para h cordal, o Lema e o C4 u–a–v–b dizem que h − uv é cordal **se e só
se** a vizinhança comum de uv é clique. Então "G cordal ⇒ existe ordem de Pascal" é o mesmo que: entre dois
cordais G ⊊ H, existe uma aresta de H − G que se tira sem sair dos cordais. Isso é o resultado conhecido citado
no §2 [relato: de memória, NÃO LIDO; atribuição não conferida], e o lab conferiu em `392 de 392` cordais. O §2
fica: "só se" provado; "se" condicional a esse resultado. **Atualização 2026-11-13:** o "se" está provado no §5z6.

### O que caiu: "mínimo = M − α(Γ), ou + 1"

A diferença pode ser 2. Script: `node experimentos/aresta-buracos.js buracos` (busca A* de `aresta-minimo-medio.js`, 60 s por grafo).

| grafo | n | M | piso M − α(Γ) | mínimo exato |
|---|--:|--:|--:|--:|
| C5, C6, C7, C8 | 5–8 | 5, 9, 14, 20 | 0 | 1 |
| dois C5 com uma aresta comum | 8 | 19 | 0 | **2** |
| dois C5 com um vértice comum | 9 | 26 | 0 | **2** |
| dois C5 ligados por tudo (junção) | 10 | 10 | 5 | 6 |

Nos ciclos e na junção, a busca terminou (`minimo 1`, `minimo 2`, `minimo 6`). Com um vértice comum, a rodada longa
(`TEMPO_MS=400000 node --max-old-space-size=14000 experimentos/aresta-buracos.js buracos "2C5 com 1 vertice comum,C5 + C6 com 1 vertice comum,2C5 disjuntos"`)
fechou em `entre 2 e 2` (`3089353` estados). C5 + C6 com um vértice comum e dois C5 disjuntos pararam no limite
de memória, em "entre 0 e 2".

Leitura [juizo]: Γ só enxerga C4. Os buracos de 5 ou mais vértices pagam à parte, e dois buracos podem pagar
duas vezes. A forma certa deve ser "M − α(Γ) + um termo de buracos".

**Um candidato para o termo de buracos também caiu.** Testei d_del(G): o menor número de arestas de G a apagar
para G ficar cordal. Fiz `node experimentos/aresta-buracos.js ddel` em todos os grafos de n = 5 e 6, e numa
amostra de n = 7, sempre com M ≤ 14: `34645` grafos.

- "mínimo ≥ d_del" vale em `32991`.
- "mínimo = max(piso, d_del)" vale nos mesmos `32991`.
- Contraexemplo: K_{2,3} (`[28,28,3,3,3]`), com mínimo 1 e d_del 2. O K_{2,3} tem três C4, e apagar uma aresta
  de G não desfaz todos, mas uma única retirada ruim desfaz.

**Estado** [hipotese]: o mínimo é M − α(Γ) + (termo de buracos ≥ 5), e o termo ainda não tem forma. O que está
firme é: piso provado; igualdade em 34 de 34 grafos aleatórios resolvidos de n = 10 a 18 (§5k); diferença 1 em
C5..C8; diferença 2 num grafo de 8 vértices.

## 5m. Componentes separados somam (2026-11-10)

Pergunta do Guilherme: separar os componentes conexos muda o mínimo de ruins?

**Proposição.** Se G = A ⊔ B (nenhuma aresta entre A e B), então mín(G) = mín(A) + mín(B), e o piso também soma.

*Prova.*
- (≤) Primeiro tire os pares cruzados (a_i, b_j) em ordem lexicográfica. Na hora de (a_i, b_j), a vizinhança
  comum é {a_k : k > i} ∪ {b_l : l > j}. Nenhum desses pares foi tirado ainda, então é clique: todo cruzado sai bom.
  Sobra K_A ⊔ K_B. Daí em diante, a vizinhança comum de um par de A fica dentro de A. Então siga a melhor ordem de A
  e depois a melhor de B.
- (≥) Pegue qualquer ordem de G e olhe só os pares de A. Na hora de e ⊂ A, a vizinhança comum na ordem restrita
  é CN_h(e) ∩ A. Se CN_h(e) é clique, o pedaço dela em A também é. Então a ordem restrita tem no máximo as ruins de A
  da ordem de G. O mesmo vale para B.
- Piso: um par cruzado tem N_G = ∅, logo é isolado em Γ. Pares de A só se ligam a pares de A (N_G(e) ⊂ A).
  Assim Γ(G) = Γ(A) ⊔ Γ(B) ⊔ isolados, e M − α soma.

**Teste:** `node experimentos/aresta-buracos.js componentes 300` (TEMPO_MS=20000). Pares aleatórios com A e B de 3 a
5 vértices e n ≤ 9.
- `pares 268 | abertos (limite) 0`.
- mín(A ⊔ B) = mín(A) + mín(B) em `268`.
- O piso soma em `268`.

**Consequências.**
- O caso "2C5 disjuntos" do §5l, que ficou "entre 0 e 2" por memória, tem mínimo 1 + 1 = 2 (C5 tem mínimo 1, §5l).
  Então buracos separados cobram cada um.
- Para a conta, vale resolver cada componente sozinho. A busca exata cresce com 2^M, e os pares cruzados eram a
  maior parte de M nesse caso.
- Não muda o pior caso [juizo]. Para ω, os dois cortes já estão no repo: G partido dá ω = máximo das partes, e
  complemento partido (junção) dá ω = soma (`claims-certas-2026-11-03.md`, P12). O caso aberto é o que nenhum dos
  dois corta: a junção perturbada (mesmo arquivo, M14 e M47). Para as ruins a junção **não** soma: dois C5 ligados
  por tudo têm mínimo 6 (tabela do §5l), e cada C5 sozinho tem 1.

## 5n. Recursão completa: o número da aresta ruim vira o mesmo problema num grafo menor (2026-11-10)

Pedido do Guilherme ("polinômio por aresta", com a separação em pedaços em mente). É o item 3 do §6. Um subagente
(Opus) escreveu e rodou `experimentos/aresta-pascal-recursivo.js`; o arquiteto, em chat, rodou de novo os comandos
citados abaixo e escreveu esta seção.

**A regra R(G).**

1. Ache um grafo cordal H ⊇ G (ordem de eliminação min-fill). De K_n até H, toda aresta sai com número de Pascal.
2. Tire as arestas de H − G, uma a uma. Se a vizinhança comum S é clique, é um termo de Pascal. Se não é, o número
   da aresta é x²·C(h[S]), e C(h[S]) sai de R(h[S]): a mesma regra, no grafo menor.
3. Com a opção `comp`, antes de tudo o grafo é partido pelos pedaços conectados do grafo das **ausentes**, e os
   polinômios se multiplicam (§5h). Não é a separação do §5m, que é por pedaços de G.

Contas: **termos** = linhas de Pascal somadas na árvore toda (o trabalho); **prof** = quantos níveis a recursão
desce (o topo vale 1).

**Conferência.** `node aresta-pascal-recursivo.js conferir`: `R(G) = forca bruta em 139068 de 139068 execucoes`
(todos os grafos rotulados com n ≤ 6 e 900 aleatórios de n = 7 a 12, em 4 variantes).

**Todos os grafos com n = 6** (`node aresta-pascal-recursivo.js todos 6`):

| comp | prof 1 / 2 / 3 | termos, máximo | ruins do topo | fecham em dois níveis |
|---|---|--:|--:|--:|
| não | 18154 / 14599 / 15 | 16 | 16719 | 16704 |
| sim | 19184 / 13584 / 0 | 16 | 15504 | 15504 |

Os 18154 de prof 1 são os cordais do §2. Sem `comp`, o exemplo impresso que pede três níveis é K_{2,2,2}
(ausentes 01, 23, 45). Com `comp`, tudo fecha em dois níveis.

**Grafos aleatórios** (`node aresta-pascal-recursivo.js amostra "26:0.5:20;26:0.9:20"`, médias de 20 grafos):

| n | p | ausentes | cliques | termos sem comp | termos com comp | prof sem / com |
|---|---|--:|--:|--:|--:|---|
| 26 | 0,5 | 160,7 | 852,8 | 3137,4 | 3350,6 | 4,85 / 4,55 |
| 26 | 0,9 | 30,3 | 497108,2 | 4074,2 | 2170,8 | 6,60 / 5,65 |

- Em grafo denso (p = 0,9), a recursão faz muito menos contas que o tamanho da lista de cliques: cada linha de
  Pascal resume muitas cliques.
- Em p = 0,5, faz mais contas que a lista tem cliques.
- [relato: subagente, saídas `rec-amostra*.txt` no scratchpad, não rodadas de novo] até n = 40 a profundidade
  cresce devagar, e os termos crescem mais rápido que o número de cliques em p = 0,5.

**Famílias difíceis** (`TEMPO_MS=20000 LIMITE_TERMOS=50000000 node aresta-pascal-recursivo.js familias`; os
padrões são leitura das linhas, sem prova):

| família | n | cliques | termos sem comp | termos com comp |
|---|--:|--:|--:|--:|
| K_{2,…,2} (ausentes = emparelhamento) | 36 | 387420489 | 262144, prof 18 | 36, prof 1 |
| junção de 7 C5 | 35 | 19487171 | 823543, prof 14 | 49, prof 2 |
| complemento de C_34 (ausentes = um ciclo) | 34 | 12752043 | 490763, prof 11 | 486418, prof 11 |
| complemento de C_41 | 41 | 370248451 | não terminou em 20 s | 7008835, prof 14 |

- **A separação em pedaços das ausentes derruba de exponencial para linear as famílias que são junções.** No
  K_{2,…,2}, os termos sem `comp` dobram a cada par (65536, 131072, 262144 em n = 32, 34, 36); com `comp`, são n.
- **Ela não salva o complemento de um ciclo.** As ausentes formam um ciclo só, que é um pedaço único. Os termos
  sobem de 334879 para 490763 entre n = 33 e 34, e o `comp` quase não muda isso.

**Leitura.**

- A recursão sempre fecha e dá a lista certa nos casos conferidos. O custo não é a profundidade: é o número de
  ramos.
- [juízo] O complemento de um ciclo é o exemplo que ensina mais. O grafo das ausentes ali é dos mais simples que
  há, e mesmo assim a regra explode. Ela olha a forma de G (cordal ou não) e ignora a forma das ausentes. Contar
  conjuntos independentes num ciclo se faz andando pelo ciclo, com custo linear [relato: de memória, NÃO LIDO].
  Então falta à regra um modo de usar ausentes "em forma de árvore ou de ciclo".
- [juízo] Isso não tira o pior caso: há grafos em que nem G nem as ausentes têm forma simples.
- **Precedência** [relato: subagente, de memória, NÃO LIDO]: a identidade do §1 é a recorrência de aresta do
  polinômio de independência do complemento; a separação em pedaços é a regra de junção dos cografos; a contagem
  em cordais por ordem de eliminação é clássica. Nada disso foi buscado. Não reivindicar a recursão como nova.
- Não conferido: acima de n = 12 o polinômio não foi comparado com outro método; só uma completação (min-fill) e
  uma ordem para H − G foram testadas. Estado: exploratório, sem parecer de `revisor-critico`.

## 5o. Descascar árvores e ciclos das ausentes antes (2026-11-10) — migrada

Migrada em 2026-11-10 para [[research/labs/clique-maximo-espacos/forma-das-ausentes/forma-das-ausentes-2026-11-10.md]] (a pedido do Guilherme, conflito com o §5q). O número da seção fica
aqui para as referências continuarem valendo.

## 5q. Usar a forma das ausentes: o andador de fronteira (2026-11-10)

Pedido do Guilherme ("usar forma das ausentes"). É o item 4 do §6. Um subagente (Opus) escreveu e rodou
`experimentos/aresta-pascal-ausentes.js`; o arquiteto, em chat, rodou de novo os comandos citados e escreveu esta
seção.

**Relação com o §5o.** O §5o foi escrito no mesmo dia, em outra sessão, e descasca folhas das ausentes (o caso de
largura 1). Ele aponta a programação dinâmica por largura como o passo seguinte. Esta seção é esse passo: o andador
F abaixo. A mesma outra sessão escreveu em seguida o §5p (mais abaixo no arquivo), que faz a mesma eliminação com outro script, `ausentes-arvore.js`. Os dois scripts não foram comparados linha a linha. O que só esta seção tem: o teto estados ≤ n·cliques, o misto R2 e a medição em Paley.

**A ideia.** Uma clique de G é um grupo sem nenhuma aresta no grafo A das ausentes. Então C(G) se calcula andando
por A.

- **F(A), o andador.** Os vértices saem um a um (ordem min-fill de A). Em cada passo só se guarda a **fronteira**:
  os vértices ainda ligados, por ausentes, ao que já saiu. Para cada escolha permitida na fronteira, guarda-se um
  polinômio. **estados** = soma dos tamanhos dessas tabelas (o trabalho). **largA** = maior fronteira.
- **R2(G), o misto.** Parte pelos pedaços das ausentes; se o pedaço é cordal, Pascal; se 2^largA·n ≤ LIMIAR
  (padrão 1048576), usa F; senão, a recursão do §5n.

**Teto provado para F.** estados ≤ n · (número de cliques de G). *Prova.* São n tabelas. As chaves de cada uma são
grupos distintos sem ausente dentro, e todo grupo assim é uma clique de G. ∎

**Conferência.** `node aresta-pascal-ausentes.js conferir`: `(F e R2) = forca bruta em 312903 de 312903 execucoes`
(todos os grafos rotulados com n ≤ 6 e 900 aleatórios de n = 7 a 12, em 8 limiares). Acima de n = 12, a
conferência é só que R, F e R2 dão o mesmo polinômio em cada linha.

**Todos os grafos com n = 6** (`node aresta-pascal-ausentes.js todos 6`): trabalho médio / máximo de R (§5n, com
`comp`) 9,418 / 16; de F sozinho 14,925 / 31; de R2 com o limiar padrão 11,362 / 25. Em grafo pequeno, R é o mais
barato.

**Famílias** (`TEMPO_MS=20000 node aresta-pascal-ausentes.js familias "complemento de C_n,Paley"`):

| grafo | n | cliques | R (§5n) | F | R2 | largA |
|---|--:|--:|--:|--:|--:|--:|
| complemento de C_38 | 38 | 87403803 | 2231813 | 146 | 146 | 2 |
| complemento de C_60 | 60 | 3461452808002 | não terminou em 20 s | 234 | 234 | 2 |
| Paley P_29 | 29 | 842 | 9841 | 4124 | 7161 | 22 |
| Paley P_53 | 53 | 8322 | 1039839 | 65661 | 132949 | 44 |
| Paley P_73 | 73 | 27230 | não terminou | 321678 | 1288159 | 63 |
| Paley P_97 | 97 | 119602 | não terminou | 1715289 | não terminou | 86 |

- **O complemento do ciclo deixou de explodir.** O trabalho de F sobe 4 a cada vértice nas linhas rodadas (130,
  146, 158 em n = 34, 38, 41).
- **Paley ainda cresce depressa.** Ele é igual ao próprio complemento, então G e as ausentes têm a mesma forma, e
  nenhuma é simples (largA = 86 de 97 vértices). Mas o trabalho de F fica colado ao teto: em P_97 são 1715289
  estados para 119602 cliques, dentro de 97 vezes a lista.
- **O limiar atrapalha.** No Paley, F sozinho é mais barato que R2. A conta 2^largA·n superestima as tabelas,
  porque elas só guardam escolhas sem ausente dentro.
- [relato: subagente, saídas `aus-*.txt` no scratchpad, não rodadas de novo] complemento de árvore fica linear;
  complemento de grade cresce com a largura √n; G(n, 0,5) cresce como o Paley; em grafo denso (p = 0,9) F faz
  milhares de vezes menos estados do que a lista tem cliques.

**Leitura.**

- Com as duas ferramentas, o trabalho é pequeno quando **G ou as ausentes** têm forma simples.
- Quando nenhum dos dois tem, o trabalho medido é da ordem de n vezes o tamanho da lista de cliques, e não 2^n.
  Em Paley e em G(n, 0,5) a lista é curta, e por isso esses casos saem.
- [juízo] O que sobra de difícil é o grafo com **lista enorme e nenhuma forma simples dos dois lados**. Nesse
  caso, F e R ainda resumem muitas cliques por linha (p = 0,9), mas não há garantia nenhuma medida ou provada.
- [juízo] Para o **clique máximo**, e não a lista inteira, o andador faz trabalho de sobra: ele conta todas as
  cliques. Uma versão que guarde só o maior tamanho por estado, e corte estados que não podem ganhar, não foi
  feita.
- **Precedência** [relato: subagente, de memória, NÃO LIDO]: é a contagem de conjuntos independentes por
  programação dinâmica em decomposição em árvore, com custo n·2^(largura de A). Não reivindicar como novo.
- Não conferido: só a ordem min-fill e um critério de limiar; uma semente por tamanho. Estado: exploratório, sem
  parecer de `revisor-critico`.

## 5p. Largura de árvore nas ausentes: a escada cai (2026-11-10) — migrada

Migrada em 2026-11-10 para [[research/labs/clique-maximo-espacos/forma-das-ausentes/forma-das-ausentes-2026-11-10.md]] (a pedido do Guilherme, conflito com o §5q). O número da seção fica
aqui para as referências continuarem valendo.

## 5r. O andador só para o clique máximo, com cortes (2026-11-10)

Pedido do Guilherme ("pode continuar"). É o item 5 do §6. Um subagente (Opus) escreveu e rodou
`experimentos/andador-clique-maximo.js`; o arquiteto, em chat, rodou de novo os comandos citados e escreveu esta
seção.

**O que muda em relação ao §5q.**

- **W0:** o mesmo andador, mas cada estado guarda só o maior tamanho achado, e não o polinômio.
- **W:** W0 com três cortes, cada um ligável sozinho.
  - **DOM (dominância):** o estado X sai se há X′ ⊆ X na mesma tabela com valor(X′) ≥ valor(X) + |X∖X′|. A prova
    está no cabeçalho do script e não passou por revisor.
  - **COTA:** piso n − cob e teto pelo emparelhamento das ausentes (os dois do §7 da nota da zona); o estado que não
    pode passar do piso sai.
  - **COMP:** parte as ausentes em pedaços e descasca folhas antes.
- **Referência:** ramifica-e-corta com cores gulosas (regra MCQ), reescrito no mesmo script.
- **gerados** = estados montados pelo andador. **custo** = conta aproximada de operações, feita para comparar com o
  MCQ. É contabilidade do subagente, não a do §31 de `pior-caso-passos.js`.

**Conferência.** `node andador-clique-maximo.js conferir`: `645606 execucoes em 35867 grafos, todas = forca bruta`
(todos os grafos rotulados com n ≤ 6 e 2000 aleatórios de n = 7 a 14). O controle `W0[mf] gerados = 65661` em
P_53 repete os estados de F no §5q.

**Todos os grafos com n = 6** (`node andador-clique-maximo.js todos 6`), média / máximo:

| | gerados (ou nós) | custo |
|---|---|---|
| W0 | 14,925 / 31 | 85,28 / 222 |
| W com os três cortes | 0,661 / 17 | 90,08 / 274 |
| MCQ | 4,045 / 8 | 59,27 / 125 |

**Aleatórios com n = 60** (`TEMPO_MS=15000 node andador-clique-maximo.js amostra "60:0.5:10;60:0.95:10"`, 10 grafos
por linha, média / máximo):

| p | W0 gerados | só DOM | só COTA | W completo gerados | W completo custo | MCQ custo |
|---|---|---|---|---|---|---|
| 0,5 | 96237,7 / 112294 | 15251,1 / 17685 | 27908,6 / 31297 | 14779,2 / 17634 | 3286839 / 4549100 | 14671 / 18274 |
| 0,95 | 1515,6 / 2902 | 458,2 / 762 | 1385,8 / 2711 | 168,2 / 437 | 29301 / 74731 | 225903 / 1219651 |

**Famílias** (`TEMPO_MS=20000 node andador-clique-maximo.js familias "juncao,Paley"`), custo:

| grafo | n | ω | W0 | W completo | MCQ |
|---|--:|--:|--:|--:|--:|
| junção de 8 C5 | 40 | 16 | 648 | 3340 | 38302884 |
| junção de 30 C5 | 150 | 60 | 2430 | 37275 | não rodou (estourou antes) |
| Paley P_73 | 73 | 5 | 42618774 | 13179433 | 72025 |
| Paley P_109 | 109 | 6 | 587973978 | 142208743 | 406544 |
| Paley P_137 | 137 | 7 | não terminou em 20 s | não terminou | 943852 |

[relato: subagente, saídas `and-*.txt` no scratchpad, não rodadas de novo] nos três grafos de teste DIMACS
(brock200_2, san200_0.7_1, p_hat300-1), W não terminou em 20 s e o MCQ terminou. Os arquivos não estão no
repositório; vieram do scratchpad de outra sessão.

**Leitura.**

- **Os cortes tiram muito, e não bastam.** Em p = 0,5, a dominância sozinha derruba os gerados de 96237,7 para
  15251,1. Mesmo assim, o custo de W fica mais de 200 vezes acima do MCQ nessa linha (3286839 contra 14671).
- **W ganha quando as ausentes têm forma simples.** Na junção de C5 o MCQ gasta 38302884 e W gasta 3340. Em grafo
  quase completo (p = 0,95) W ganha na média e no pior da amostra (74731 contra 1219651).
- **W perde feio quando as ausentes não têm forma.** Paley, p = 0,5 e os DIMACS. Ali as cores do MCQ cortam muito
  mais do que os cortes do andador.
- **A COTA custa caro onde não precisa.** Na junção de C5, W0 gasta 648 e W completo gasta 3340.
- [juízo] O andador não é um algoritmo geral de clique máximo. Ele é uma **peça** para o caso "ausentes de forma
  simples", e esse caso inclui famílias em que o MCQ explode. O passo natural é um misto: medir a largura das
  ausentes do pedaço e escolher entre andador e cores. Não foi feito.
- [juízo] No critério do lab (menos passos no pior caso), o pior caso medido de W é pior que o do MCQ. O ganho é
  cobrir uma família em que o MCQ é exponencial, não baixar o pior caso geral.
- **Precedência** [relato: subagente, de memória, NÃO LIDO]: programação dinâmica de conjunto independente máximo
  por eliminação de vértices, poda por dominância, e MCQ de Tomita–Seki. Não reivindicar como novo.
- Não conferido: fronteira acima de 30 vértices só é checada por W e MCQ darem o mesmo ω; uma semente por linha;
  o custo é aproximado. Estado: exploratório, sem parecer de `revisor-critico`.

## 5s. O misto: cores por fora, andador onde as ausentes ficam finas (2026-11-10)

Pedido do Guilherme ("vamos continuar o experimento"). É o item 6 do §6. O arquiteto escreveu e rodou, em chat,
`experimentos/misto-andador-cores.js`. Para reusar o andador, `andador-clique-maximo.js` ganhou `module.exports`,
não roda modo quando é carregado por `require`, e aceita um piso externo (`o.piso`). As saídas estão no scratchpad
da sessão (`misto-*.txt`). Os DIMACS vieram do scratchpad de outras sessões e não estão no repositório.

**O que é M(τ).** É o MCQ do §5r. Em cada nó, com candidatos P, ele mede a largura gulosa das ausentes A[P]
(menor grau no grafo preenchido). A medição para assim que o menor grau passa de τ. Se a largura cabe em τ, o nó
não ramifica: chama o andador W[DOM+COTA] em A[P], com piso recorde − tam, e fecha o ramo. M(log) usa
τ = ⌊log₂ |P|⌋, para o andador custar perto de |P|·2^τ ≤ |P|². Com `COTA_DENTRO=0`, o andador de dentro roda sem a
COTA.

**Conferência.** `node misto-andador-cores.js conferir`, com e sem `COTA_DENTRO=0`: `294936 execucoes em 36867
grafos`, todas iguais à força bruta. Os grafos são todos os rotulados com n ≤ 6 e 3000 aleatórios com n = 7 a 18.
Os τ testados são 0, 1, 2, 3, 4, 6, 100 e log. Em 154678 execuções o misto trocou para o andador.

**O resultado novo: a união.** O grafo é a união disjunta (em G) de uma junção de t C5 com um pedaço sem forma. Na
raiz, as ausentes ligam os dois pedaços inteiros, então a largura é grande e o andador sozinho não serve. O MCQ
sozinho explode na junção. O misto ramifica uma vez, cai dentro da junção e troca.
`COM_W=1 TAUS=4,log TEMPO_MS=20000 node misto-andador-cores.js familias todas`, custo (ms):

| grafo | n | MCQ | W sozinho (§5r) | M(log) |
|---|--:|--:|--:|--:|
| junção 8 C5 + G(40; 0,5) | 80 | 38304260 (1056) | 17854455 (1094) | 266864 (14) |
| junção 10 C5 + G(40; 0,5) | 90 | estourou em 20 s | 24702650 (1342) | 642156 (21) |
| junção 14 C5 + G(40; 0,5) | 110 | não rodou | 28918655 (1563) | 2633068 (60) |
| junção 6 C5 + Paley P_53 | 83 | 891704 (30) | estourou | 86050 (5) |
| junção 10 C5 + Paley P_53 | 103 | estourou em 20 s | não rodou | 642888 (28) |

Com Paley no lugar do aleatório, o W sozinho estoura já em t = 6. Ele levou 274 s para notar o prazo. O motivo é
que o prazo só é conferido a cada 1024 chamadas, e uma chamada pode ser longa. O misto termina todas as linhas em
menos de 0,1 s.

**Onde o misto empata ou perde.** Mesmo comando, custo, MCQ contra M(log):

| grafo | MCQ | M(log) | razão M(log) ÷ MCQ (node -e, duas casas) |
|---|--:|--:|--:|
| Paley P_109 | 406544 | 693070 | 1,70 |
| Paley P_137 | 943852 | 1510194 | 1,60 |
| G(100; 0,5) | 131017 | 165539 | 1,26 |
| G(140; 0,5) | 385857 | 436521 | 1,13 |
| junção 30 C5 (n = 150) | não rodou | 2010810 | — (W sozinho: 37275) |
| complemento de C_200 | 373505 | 101594 | 0,27 |

DIMACS (`TAUS=4,log`, mesmo prazo), custo MCQ contra M(log): brock200_2 1420604 contra 1555006; brock200_4
26757698 contra 30620674; p_hat300-1 574263 contra 622175; p_hat300-2 71301612 contra 88322018; san200_0.7_1
6570581 contra 14628278. Ou seja, o misto fica entre 1,09 e 2,23 vezes o MCQ (razões de custo por node -e: brock200_2 1,09, san200_0.7_1 2,23). Em san200_0.9_1 o MCQ termina
(139263543, 1,9 s) e o misto estoura em 20 s com qualquer τ, com e sem a COTA de dentro.

**Aleatórios densos** (`amostra`, 10 grafos por linha com n = 60, custo médio / máximo):

| p | MCQ | M(log) | M(16), sem COTA dentro |
|---|---|---|---|
| 0,5 | 14671 / 18274 | 18585 / 24384 | 268081 / 330667 |
| 0,8 | 154804 / 234517 | 334785 / 543338 | 6663529 / 9180542 |
| 0,9 | 272836 / 643526 | 648609 / 1685422 | 2880884 / 6641219 |
| 0,95 | 225903 / 1219651 | 168869 / 655744 | 23668 / 48652 |

As colunas M(log) e M(16) usam `COTA_DENTRO=0`. Com a COTA de dentro ligada, M(log) em p = 0,95 dá 1462389 / 6209876,
ou seja, a COTA piora o misto quase 9 vezes ali. Com n = 100 e p = 0,95, quatro de cinco grafos estouram para todo
τ medido, e o MCQ termina os cinco.

**Leitura.**

- **Na união, o misto termina onde o MCQ estoura.** Com Paley P_53 no pedaço sem forma, o W sozinho também
  estoura (t = 6), e só o misto termina. Com G(40; 0,5), o W sozinho termina (0,6 a 1,7 s), mas custa de 10 a 100
  vezes o misto. O custo de M(log) cresce 16223, 84505, 266864, 642156, 2633068 para t = 4, 6, 8, 10, 14: é
  compatível com polinomial nas linhas medidas, mas 5 pontos não separam polinômio de exponencial de base baixa.
- **Fora disso, M(log) paga um pedágio.** Fica entre 1,09 e 2,23 vezes o MCQ (razões de custo por node -e: brock200_2 1,09, san200_0.7_1 2,23) em Paley, G(n; 0,5) e cinco
  DIMACS. Em G(n; 0,9) e G(n; 0,95) com a COTA de dentro ligada é pior: G(60; 0,9) 665063 contra 217482 (3,06 vezes);
  [relato: revisor, mesmo script, `TAUS=log familias "G(n, 0.9),G(n, 0.95)"`] G(100; 0,9) 104082708 contra 40230317
  (2,59 vezes) e [relato: revisor] G(60; 0,95) 3306817 contra 352180 (9,39 vezes). O pedágio é o teste de largura e as trocas.
- **O pior caso medido do misto é pior que o do MCQ.** São san200_0.9_1 e G(100; 0,95), onde o misto estoura e o
  MCQ termina. [hipótese] Ali há muitas trocas em pedaços de largura média, e cada uma custa caro. [juízo] Falta
  um critério de troca que compare o custo esperado dos dois lados, e não só a largura.
- **Os números DIMACS não são regeneráveis pelo repositório**: os arquivos estão só no scratchpad. Pela §2.4 do
  AGENTS.md, valem como não verificados até os arquivos entrarem no repositório ou a fonte publicada ser citada.
- **Na junção pura, o misto é mais caro que W sozinho** (2010810 contra 37275 em n = 150). [hipótese, não medida]
  A diferença vem da COTA na raiz, que custa O(n²) por passo. [juízo] O misto devia chamar o andador sem a COTA quando a largura é muito
  pequena.
- [juízo] No critério do lab (menos passos no pior caso), o misto não baixa o pior caso geral. O que ele faz é
  fechar uma família em que os dois métodos, cada um sozinho, explodem.
- **Precedência** [NÃO LIDO, de memória]: trocar de ramificação para programação dinâmica quando a largura fica
  pequena é uma ideia conhecida na literatura de algoritmos exatos de conjunto independente máximo (ramificar até
  a largura de árvore cair). Não reivindicar como novo antes de buscar.
- Não conferido: sem parecer de `revisor-critico`; o min-fill dentro do andador não entra no custo (os ms o pegam);
  uma semente por linha nas famílias; τ = log foi escolhido por conta e não foi ajustado.

## 5t. Critério de troca: tirar a COTA de dentro, e a corrida por orçamento (2026-11-10)

Pedido do Guilherme ("Sim, item 7"). É o item 7 do §6. O arquiteto escreveu e rodou em chat. O código está em
`experimentos/misto-andador-cores.js`, e `andador-clique-maximo.js` ganhou um orçamento de custo: `setLimCusto`, e
`confere()` lança `ORC` quando o custo passa do orçamento. As saídas estão no scratchpad (`corrida-*.txt`).

**Duas mudanças.**

- **Andador de dentro sem COTA** (`COTA_DENTRO=0`). Só desliga a COTA dentro das trocas.
- **Corrida, τ = cN.** No primeiro nó em que a largura gulosa de A[P] cabe em N, o misto não escolhe. Ele alterna os
  dois lados, com um orçamento de custo que dobra a cada rodada. Primeiro roda o andador (só DOM) com orçamento b.
  Se estourar, roda o MCQ puro com orçamento b. Se estourar de novo, faz b ← 2b. O b começa em max(256, |P|²). O
  trabalho dos ensaios perdidos entra no custo.
  - Conta: o lado que vence termina com b < 2·min. Cada lado gastou no máximo 2b no total, mais o que passa do
    orçamento antes de ser parado. Então o nó custa no máximo 8·min(andador, MCQ puro), mais o piso |P|², o teste
    de largura e esse excesso.
  - O excesso é de um passo do MCQ (a cor de um nó, O(|P|²)) ou um passo da enumeração do andador. [relato:
    revisor] Na primeira versão, a fase DOM do andador não conferia o orçamento, e o excesso chegou a 2,44·b em
    G(100; 0,95). Isso quebrava a conta. Agora `confere()` roda dentro dos laços da DOM. O min-fill continua sem
    custo; ele só aparece nos ms.
  - Se o andador estoura o limite do Map (RangeError), ele sai da corrida, e o MCQ corre sem orçamento. Esse estouro
    se repete igual a cada rodada, então não adianta tentar de novo.
  - É uma conta na unidade de custo do script, e não em tempo.

**Conferência.** `node misto-andador-cores.js conferir`: `405537 execucoes em 36867 grafos`, todas iguais à força
bruta. Os τ testados são 0, 1, 2, 3, 4, 6, 100, log, c2, c8 e c100. Em 107003 corridas o andador venceu e em 3275 o
MCQ puro venceu, com 913 orçamentos dobrados. Com `ORC0=1` (orçamento inicial 1, para forçar os estouros) também dá
tudo igual, com 623590 orçamentos dobrados. Teste extra (`node extra2.js` no scratchpad, 1500 grafos com n de 19 a
26 contra o MCQ, 9 valores de τ incluindo c4 e c16): `bad 0 tot 13500`.

Nota sobre a revisão do §5s: o teste extra do revisor trocava `COTA_DENTRO` dentro de um laço. Esse valor é lido
quando o script carrega, então o laço não mudava nada. O "com e sem COTA" daquele teste era um só modo. A conferência
completa, com e sem a COTA, é a do `conferir`.

**Tirar a COTA de dentro é a melhora grande.** `COTA_DENTRO=0 TAUS=log,c8,c16,c40 TEMPO_MS=20000 node
misto-andador-cores.js familias todas`, custo de M(log):

| grafo | M(log) com COTA dentro (§5s) | M(log) sem COTA dentro | W sozinho (§5r) |
|---|--:|--:|--:|
| junção 30 C5 (n = 150) | 2010810 | 11640 | 37275 |
| junção 14 C5 + G(40; 0,5) | 2633068 | 58150 | 28918655 |
| junção 10 C5 + Paley P_53 | 642888 | 25716 | estourou |
| complemento de C_200 | 101594 | 26927 | 140204 |

Na união com t = 14, a queda é de 45,28 vezes (razão por `node -e`). Na junção pura, o misto agora custa 0,31 do W
sozinho.

**A corrida limita a perda, mas o limite é largo.** Medido depois do conserto da DOM (saída `corrida-v2.txt`: `COTA_DENTRO=0 TAUS=c16,c40 TEMPO_MS=15000 ... amostra "60:0.95:10;100:0.95:5"` e `TAUS=c40 TEMPO_MS=90000 ... familias DIMACS`). Razões de custo por
`node -e`:

| grafo | MCQ | melhor misto | razão |
|---|--:|--:|--:|
| G(60; 0,95), média / máx. de 10 | 225903 / 1219651 | M(c16) 73710 / 157867 | 0,33 / 0,13 |
| G(100; 0,95), média / máx. de 5 | 60662653 / 89200943 | M(c40) 303438035 / 575781597 | 5,00 / 6,45 |
| san200_0.9_1 | 139263543 (2266 ms) | M(c40) 667161082 (79985 ms) | 4,79 |
| brock200_2 | 1420604 | M(c40) 24926826 | 17,55 |

- Em G(100; 0,95) e san200_0.9_1, **M(c40) é o único misto que termina**. Os outros estouram com qualquer τ. Ele
  fica dentro do 8 da conta, em custo.
- **Em tempo, a conta não vale.** No san200_0.9_1 a razão de ms é 35,30. A unidade de custo conta pouco o trabalho
  do andador: o min-fill, os Map e os BigInt ficam de fora. O andador gasta o orçamento devagar no relógio.
- Em brock200_2 a razão passa de 8 (17,55). Lá houve 1994 corridas, e o piso |P|² e o teste de largura de cada uma
  dominam. A conta vale por nó, mas não soma bem quando há milhares de corridas pequenas.
- Em p = 0,95 com n = 60, a corrida ganha do MCQ: 3,06 vezes na média e 7,73 vezes no máximo (`node -e`).

**M(log) sem COTA dentro, nos grafos difíceis**, razão contra o MCQ (`node -e`): brock200_2 1,09; sanr200_0.7 1,20;
G(60; 0,5) 1,27; Paley P_137 1,46; san200_0.7_1 2,05; G(60; 0,9) 2,38. Ele estoura em G(100; 0,95) e san200_0.9_1.

**Leitura.**

- O que mais pesava no §5s era a COTA de dentro, e não o critério de troca. Sem ela, o misto fecha as famílias
  estruturadas com custo perto do linear nas linhas medidas.
- A corrida dá o que o item 7 pedia nos dois alvos: san200_0.9_1 e G(100; 0,95) terminam, e a união não piora.
  O preço é um fator de até 8 em custo, e bem mais em tempo.
- [juízo] No critério do lab, o pior caso medido do misto continua pior que o do MCQ. A diferença é que agora ela tem
  um limite escrito por nó, em vez de estouro.
- [hipótese] Dar ao andador só uma fração do orçamento, e contar o min-fill no custo, baixaria o 8 e alinharia custo
  com tempo. Não foi testado.
- **Precedência** [NÃO LIDO, de memória]: alternar dois algoritmos com orçamento que dobra é uma técnica conhecida
  (portfólio, ou execução intercalada com reinício). Não é nova.
- Não conferido: sem parecer de `revisor-critico`; DIMACS fora do repositório (não verificados, §2.4); uma semente
  por linha nas famílias.

## 5u. Apertar a corrida: o custo escondido era o teste de largura (2026-11-10)

Pedido do Guilherme ("Sim, item 8"). É o item 8 do §6. O arquiteto escreveu e rodou em chat. Cada mudança é uma
variável de ambiente de `experimentos/misto-andador-cores.js` (o padrão reproduz o §5t). `CONTA_MF=1` em
`andador-clique-maximo.js` põe a ordem de eliminação no custo; desligada, o §5r reproduz. As saídas estão no
scratchpad (`item8-C*.txt`, roteiros `item8*.sh`, calibração `calibra.js`).

**Conferência.** `conferir` com várias combinações (`ORDEM=MA FRAC_A=0.25 PMIN=5 ORD_A=mg CONTA_MF=1 ORC0=1`;
`KAPPA=1 ORD_A=mg CONTA_MF=1 COTA_DENTRO=0`; `KAPPA=0.3 BANCO0=0 ORC0=1 ...`): todas as `405537 execucoes em 36867
grafos` iguais à força bruta. [relato: revisor] A combinação com `BANCO0=0` não exercita a corrida: o banco nunca
deixa o teste passar, e ela tem 0 trocas. O revisor cobriu a corrida com `BANCO0=0.1` e `0.2` (2095 e 1251 trocas) em
um teste próprio de 360 grafos [relato: revisor] com n de 20 a 30 contra o MCQ, sem discordância. `node andador-clique-maximo.js conferir` continua com `645606 execucoes`, todas certas,
e o controle P_53 dá `65661`, IGUAL.

**1. Quanto tempo vale uma unidade de custo.** `CONTA_MF=0|1 node calibra.js mf|mg` (15 grafos densos, n de 40 a
70), nanossegundos por unidade, andador ÷ MCQ: mf 3,69 sem contar a ordem e 3,47 contando; mg 1,84 e 1,70. A unidade
do andador era cara por causa do min-fill, e não por falta de contagem. Trocar a ordem para menor grau (`ORD_A=mg`)
resolve a maior parte. Os tempos são de poucos ms, então a calibração é grosseira.

**2. O custo escondido era o teste de largura.** [relato: campo `larg` da saída de `COTA_DENTRO=0 TAUS=c40,c16,c8
ORDEM=MA ORD_A=mg CONTA_MF=1 ... familias DIMACS brock200_2 p_hat300-1`] Com a corrida c40 no brock200_2, o teste de largura gastou
20860112 de 22399402 unidades (0,93 do total, `node -e`). A causa é que todo pedaço com |P| ≤ 41 passa no teste com
τ = 40, e o teste custa O(|P|² + |P|·τ²) por nó. Exigir |P| ≥ τ + 2 (`PMIN`) não resolve: o brock200_2 ainda fica com
10397021.

**3. O conserto: um banco para o teste.** Com `KAPPA=κ`, cada nó pinta primeiro. O banco recebe κ × o custo da
pintura, e o teste de largura só gasta do banco: se o saldo acaba, o nó não troca e segue ramificando, o que é sempre
correto. O banco começa em n² + n·τ², o preço de um teste inteiro na raiz. Então o total gasto em testes fica ≤
κ·(custo das pinturas) + n² + n·τ² + um passo.
- Com o teste limitado a κ × a pintura do próprio nó, sem banco, a junção de C5 voltou a explodir: na raiz o teste
  custa mais que a pintura, aborta, e o misto nunca troca (junção 8 C5: 71225607 de custo).
- Com o banco começando só em n², a junção volta a vencer, mas G(100; 0,95) e san200_0.9_1 voltam a estourar (o
  teste da raiz com τ = 40 não cabe em n²).

**4. As outras alavancas pedidas.** O MCQ primeiro (`ORDEM=MA`) e meio orçamento para o andador (`FRAC_A=0.5`) mudam
pouco. O MCQ primeiro piora a junção (11640 para 39623 em n = 150) e melhora um pouco os casos em que o MCQ vence.
Nenhum dos dois ataca o teste de largura.

**Configuração final** (C9: `COTA_DENTRO=0 TAUS=c40 ORD_A=mg CONTA_MF=1 KAPPA=1 BANCO0=1`, `sh item8c.sh`). Razão de
custo M ÷ MCQ por `node -e`:

| grafo | MCQ | C9 | razão |
|---|--:|--:|--:|
| junção 30 C5 | não rodou (estoura em t = 14) | 30570 | — |
| junção 14 C5 + G(40; 0,5) | não rodou | 126707 | — |
| Paley P_137 | 943852 | 2116078 | 2,24 |
| G(140; 0,5) | 385857 | 1006436 | 2,61 |
| G(60; 0,5) | 17128 | 157247 | 9,18 |
| G(60; 0,9) | 217482 | 911348 | 4,19 |
| G(100; 0,9) | 40230317 | 117238788 | 2,91 |
| G(60; 0,95), média / máx. de 10 | 225903 / 1219651 | 99671 / 168291 | MCQ ÷ C9: 2,27 / 7,25 |
| G(100; 0,95), média / máx. de 5 | 60662653 / 89200943 | 303441247 / 575785131 | 5,00 / 6,45 |
| brock200_2 | 1420604 | 3076044 | 2,17 |
| brock200_4 | 26757698 | 50753607 | 1,90 |
| p_hat300-1 | 574263 | 1678132 | 2,92 |
| san200_0.9_1 | 139263543 | 530058682 | 3,81 |

- No §5t, brock200_2 ficava em 17,55; agora fica em 2,17. O brock200_4 estourava e agora termina (1,90).
- Nos grafos pequenos sem forma, o banco inicial pesa: G(60; 0,5) fica em 9,18. É o termo aditivo n·τ².
- Em p_hat300-2, san200_0.7_1 e sanr200_0.7, o C9 estourou o prazo de 20 s nesta rodada. Com `TEMPO_MS=60000` (mesma
  configuração, `familias DIMACS`), custo e ms, MCQ contra C9, razões por `node -e`:
  - p_hat300-2: 71301612 contra 137609162 (1,93); 4300 ms contra 40554 ms (9,43).
  - san200_0.7_1: 6570581 contra 13481492 (2,05); 378 ms contra 3400 ms (8,99).
  - sanr200_0.7: 101706950 contra 192026428 (1,89); 6082 ms contra 38747 ms (6,37).
  - Então o estouro é de tempo, e não de custo: em custo o misto fica perto de 2 vezes; em tempo, de 6 a 9 vezes. A
    unidade de custo ainda conta pouco o teste de largura e o andador. A primeira versão desta seção culpava outro
    processo na máquina; o revisor mostrou que isso não tinha comando, e a medição acima desfaz a ideia.
- Em tempo, san200_0.9_1 ficou em 12,06 vezes o MCQ (contra 35,30 no §5t).

**Leitura.**

- O que fazia o misto perder nos DIMACS não era a corrida em si, mas o teste de largura em cada nó. Com o banco, o
  custo fora das corridas fica ≤ custo total do MCQ + κ·pinturas + n² + n·τ² + um passo. [relato: revisor] Isso foi
  conferido em 600 execuções [relato: revisor] (150 grafos com n de 30 a 59), com 0 violações; é medição, não prova. A versão "(1 + κ)
  vezes só as pinturas" é falsa: 51 das 600 execuções [relato: revisor] passam dela, porque o laço dos filhos também custa.
- [juízo] O misto agora tem um limite escrito nas duas partes: o teste custa no máximo κ·pinturas + n² + n·τ² + um passo, e cada
  corrida custa no máximo 8·min. O pior caso medido continua acima do MCQ (até 9,18 vezes, em grafo pequeno), mas não
  explode, e a união e a junção continuam polinomiais nas linhas medidas.
- [hipótese] O termo n·τ² podia ser cobrado só quando a raiz tem chance de passar (por exemplo, pelo menor grau de
  A, que custa O(n²)). Não testado.
- Não conferido: sem parecer de `revisor-critico`; DIMACS fora do repositório (§2.4); uma semente por linha nas
  famílias; a calibração usa poucos ms por grafo.

## 5v. Filtrar o crédito da raiz: ganha nos sem forma, perde a união (2026-11-10)

Pedido do Guilherme ("Sim, item 9"). É o item 9 do §6. O arquiteto escreveu e rodou em chat. As mudanças são
variáveis de ambiente novas de `experimentos/misto-andador-cores.js` (o padrão reproduz o §5u): `ADIADO`, `MMD`,
`RHO`, `RAIZ_COBRA`. As saídas estão no scratchpad desta sessão, que mudou de pasta no meio do trabalho:
`C:\Users\guilh\AppData\Local\Temp\claude\0a824a9529cd4241\4554c4d9-2fe6-495d-b5a2-ea1f64827407\scratchpad`
(`item9-C*.txt`, roteiros `item9*.sh`, `larguras.js`). As cópias dos DIMACS foram para lá.

**Conferência.** `conferir` com `ADIADO=1`, `ADIADO=1 MMD=1`, `ADIADO=1 MMD=1 BANCO0=0.2 KAPPA=3 ORC0=1`,
`RHO=0.5 MMD=1 KAPPA=1 ...` e `RHO=0 MMD=1 KAPPA=0.3 BANCO0=0.2 ORC0=1`: todas as `405537 execucoes em 36867 grafos`
iguais à força bruta, e todas com corridas (a menor tem 155639 trocas).

**1. As cotas baratas não separam os casos na raiz.** `node larguras.js <DIMACS>`, largura das ausentes A na raiz:

| grafo | menor grau | degeneração | MMD+ | largura gulosa |
|---|--:|--:|--:|--:|
| junção 30 C5 | 2 | 2 | 2 | 2 |
| G(60; 0,5) | 20 | 22 | 26 | 48 |
| G(100; 0,95) | 0 | 3 | 10 | 29 |
| san200_0.9_1 | 8 | 14 | 34 | 74 |
| Paley P_137 | 68 | 68 | 68 | 125 |

MMD+ é a eliminação pelo menor grau com contração no vizinho de menor grau; o maior grau visto é cota inferior da
largura de árvore [relato: técnica conhecida, de memória, NÃO LIDO]. Em G(60; 0,5) nenhuma cota passa de τ = 40,
mas a largura gulosa passa (48). Por isso o teste da raiz roda e falha ali, e é ele que custa o 9,18 do §5u.

**2. As variantes.** Todas com `COTA_DENTRO=0 TAUS=c40 ORD_A=mg CONTA_MF=1 KAPPA=1 BANCO0=1`:
- C9: o §5u (banco começa em n² + n·τ²).
- C11 (`ADIADO=1 MMD=1`): o banco começa em n²; um teste só começa se o saldo cobre o preço cheio; MMD+ filtra antes.
- C12: o crédito n·τ² da raiz só entra se MMD+(A) ≤ τ/2; MMD+ filtra cada nó com limite τ; a MMD+ da raiz sai do
  banco. Foi rodado com uma versão anterior do código. Hoje se reproduz com `RHO=0.5 MMD=1 MMD_LIM=tau RAIZ_COBRA=1`:
  `familias "G(n, 0.5),juncao"` dá de novo 37069 e 54060.
- C15 (`RHO=0.5 MMD=1`, o código atual): como C12, mas o filtro de cada nó usa ρ·τ, e a MMD+ da raiz é custo fixo,
  fora do banco.

Custo (razão M ÷ MCQ por `node -e` quando os dois terminam):

| grafo | MCQ | C9 | C11 | C12 | C15 |
|---|--:|--:|--:|--:|--:|
| G(60; 0,5) | 17128 | 157247 (9,18) | 34326 (2,00) | 37069 (2,16) | 41001 (2,39) |
| Paley P_137 | 943852 | 2116078 (2,24) | 1710473 (1,81) | 1961262 (2,08) | 2000841 |
| brock200_2 | 1420604 | 3076044 (2,17) | 2641178 (1,86) | 2659138 (1,87) | 2713562 (1,91) |
| san200_0.9_1 | 139263543 | 530058682 (3,81) | 272441163 (1,96) | 285371114 (2,05) | estourou em 60 s |
| junção 30 C5 (MCQ estoura) | — | 30570 | estoura já em t = 14 | 54060 | 42315 |
| união t = 10 (MCQ estoura) | — | 50551 | estoura | estoura | 6135762 |
| união t = 14 | — | 126707 | não rodou | não rodou | estoura |
| G(100; 0,95), 5 grafos | 60662653 média | 303441247 | 3 de 5 estouram | 303453588 | 303447417 |

**Leitura.**

- **Nenhuma variante ganha em tudo.** C11 e C12 tiram o 9,18 de G(60; 0,5) e deixam os DIMACS e Paley entre 1,81 e
  2,16 vezes o MCQ. Mas perdem a união, que o C9 fecha.
- **Por que a união perde.** Na união, a junção só aparece um nível abaixo da raiz, em pedaços de largura 2. O C9
  troca ali porque tinha a sobra do n·τ² inicial. [relato: revisor, cópia instrumentada `mac2.js` + `t4.js` no
  scratchpad] Nas variantes novas, as causas são duas:
  - C11 (adiado): o preço cheio exigido fica muito acima do saldo. No primeiro nó da junção, em t = 8, o saldo era
    527 e o preço, 52022 [relato: revisor]. O banco nunca chega lá.
  - C12 e C15: a raiz da união tem largura gulosa 42 > 40 e não ganha o crédito. Os nós da junção aparecem logo
    abaixo da raiz com saldo suficiente para um teste de largura 2, mas cada irmão no mesmo nível gasta cerca de
    3 mil. [relato: revisor] Em t = 14, o saldo cai 16143, 13134, 10305, 7254, 4472, 1566 e acaba por volta do sexto irmão.
  - C15 vai um pouco mais longe (t = 8 com 74655, t = 10 com 6135762) e ainda estoura em t = 14.
- **A lição** [juízo]: a regra que para de gastar à toa nos grafos sem forma é a mesma que deixa a união sem saldo.
  Com um banco só, global, as duas metas brigam. [hipótese] Um banco por ramo (cada filho recebe a sua parte), ou
  testar primeiro os nós menores, separaria as duas. Não foi testado.
- **Tempos.** Nas rodadas C14 e C15 o MCQ ficou mais lento (p_hat300-2: 5741 e 5040 ms contra
  2316 ms no C9 da rodada `item9-C9.txt`, razões 2,48 e 2,18 por `node -e`). O san200_0.9_1 do C15 estourou em 60 s nessas condições; em custo, não se
  sabe. As razões de custo das linhas que terminaram não dependem da carga.
- O §5u continua a configuração padrão. As variantes ficam no script, desligadas.
- Não conferido: sem parecer de `revisor-critico`; DIMACS fora do repositório (§2.4); uma semente por linha.

## 5w. Banco por ramo: tira metade do 9,18 sem perder a união (2026-11-10)

Hipótese do Guilherme, item 10 do §6: o §5v perdia a união porque os irmãos gastavam o banco global antes de a junção
aparecer. Com um banco por ramo, cada filho gasta só a sua parte.

**Regra** (`RAMO=1` em `experimentos/misto-andador-cores.js`). Antes de descer no filho i (contando de trás para a
frente, ainda restam no máximo i+1 filhos), o nó entrega ao filho ⌊saldo/(i+1)⌋ e guarda o resto. A sobra do filho
volta ao nó. O dinheiro só muda de mão, e a poda, a corrida e a raiz não criam nem somem saldo [relato: revisor,
leitura do código]. A cota do §5u fica mais frouxa: com um banco só, o saldo nunca passa de um passo abaixo de zero.
Com bolsos separados, cada teste começado com saldo próprio ≥ 0 pode passar um passo. Então o total dos testes ≤ banco
inicial + κ·pinturas + um passo **por teste iniciado**. [juízo] Isso continua limitado, mas não é mais "um passo" só.

**Correção.** `conferir` com `RAMO=1` sobre C9, C11 (`ADIADO=1 MMD=1`) e C15 (`RHO=0.5 MMD=1`): nas três, 405537
execuções em 36867 grafos, todas iguais à força bruta (três comandos `conferir` nesta sessão, mesmo total nas
três; o revisor reproduziu o de C16).

**Medição.** `sh item10.sh` no scratchpad, mesmos alvos do `item9.sh`; saída `item10-C16.txt`, `item10-C17.txt`,
`item10-C18.txt`. Razões por `node razoes.js item9-C9.txt item10-C16.txt`. Base: `COTA_DENTRO=0 TAUS=c40 ORD_A=mg
CONTA_MF=1 KAPPA=1 BANCO0=1`.

- C16 = C9 + `RAMO=1`;
- C17 = C11 + `RAMO=1`;
- C18 = C15 + `RAMO=1`.

| grafo | C9 (§5u) | C16 | C17 | C18 |
|---|--:|--:|--:|--:|
| G(60; 0,5) | 9,18 | 4,22 | 1,31 | 1,40 |
| G(60; 0,5), média de 10 | 9,40 | 4,61 | 1,34 | 1,44 |
| G(100; 0,5) | 3,82 | 2,53 | 1,33 | 1,42 |
| Paley P_137 | 2,24 | 2,03 | 1,46 | 1,65 |
| brock200_2 | 2,17 | 2,07 | 1,31 | 1,36 |
| p_hat300-1 | 2,92 | 2,30 | 1,38 | 1,52 |
| san200_0.9_1 | 3,81 | 1,96 (TEMPO_MS=400000) | 2,97 | 3,99 |
| G(100; 0,95), um grafo | 6,45 | 6,45 | 3,34 | 6,45 |
| junção 30 C5 (MCQ estoura) | 30570 | 30570 | estoura | 42315 |
| união t = 14 (MCQ estoura) | 126707 | 126707 | 66356539 | estoura |

Todas as razões são custo M ÷ custo MCQ da mesma linha. Vêm de `node razoes.js` sobre `item9-C9.txt` e
`item10-C1{6,7,8}.txt`. A linha "média de 10" vem de `node -e` sobre os custos médios da amostra (MCQ 14671). O san200_0.9_1 de C16 estourou em 60 s no `item10.sh` e foi rodado de novo à parte
(`item10-san09.txt`, `RAMO=0` e `RAMO=1` com `TEMPO_MS=400000`).

**Leitura.**

- **C16 ganha ou empata nas linhas da tabela contra C9, em custo.** Fora da tabela, piora pouco em três DIMACS:
  brock200_4 1,90 → 1,94, p_hat300-2 1,93 → 1,96, sanr200_0.7 1,89 → 1,93 [relato: revisor, `razoes.js`]. A união
  e a junção ficam com o mesmo custo (126707 e 30570): o ramo que leva à junção recebe saldo próprio. G(60; 0,5) cai
  de 9,18 para 4,22.
- **C17 e C18 ficam baratos em G(n; 0,5), brock, p_hat e Paley, mas não em tudo.** C18 paga 4,20 em G(60; 0,9),
  3,82 em G(100; 0,9) e 3,99 no san200_0.9_1; C17 paga 2,38 em G(100; 0,9) [relato: revisor, `razoes.js`]. E os dois
  continuam perdendo a união (C17 paga 66356539 em t = 14, C18 estoura). Lá o banco por ramo não basta: no C17 falta o preço cheio, no C18 a raiz fica sem o crédito.
  [juízo] As causas do §5v continuam valendo para eles.
- **O custo não segue o tempo no san200_0.9_1.** Com `RAMO=1` o custo cai de 3,81 para 1,96, mas o tempo sobe de
  10,65 para 26,45 vezes o do MCQ (36584 ms e 78780 ms, por `node -e`). É uma execução por lado, e o MCQ variou
  entre as duas (3434 e 2979 ms); a direção é clara, o número exato tem ruído. O teste de largura é 49% do custo ali
  (larg 134199732 de 273356330). [hipótese] Uma unidade do teste de largura custa mais tempo que uma unidade do
  MCQ, como o §5u já tinha visto para o andador. Sem essa calibração, "ganha em custo" não quer dizer "ganha em
  tempo".
- **O C16 passa a ser o padrão em custo.** O 4,22 de G(60; 0,5) ainda é o pior caso do misto fora de G(100; 0,95).
- Não conferido: sem parecer de `revisor-critico`; DIMACS fora do repositório (§2.4); uma semente por linha.

## 5x. Calibrar o teste de largura: o tempo estava em montar a tabela (2026-11-11)

Item 11 do §6. No §5w, o san200_0.9_1 ficou mais barato em custo e mais lento em tempo. O motivo suspeito era que uma
unidade de custo do teste de largura valia mais tempo do que uma unidade do MCQ.

**1. Medir.** `largAte` passou a guardar o próprio tempo (`tl` em ms nas saídas). `node tempos.js` divide o tempo
pelo custo de cada parte. Com o teste antigo (`Map` + BigInt), C16 do §5w, `item11-V1.txt` e `item11e-V1.txt`: o
teste gasta 95–291 ns por unidade nos DIMACS, e o MCQ 15–33 ns (`item11e-V1.txt`). No san200_0.9_1 o teste é 94%
do tempo do misto.

**2. Onde estava o tempo (indício).** Uma cópia instrumentada no scratchpad (`perfil/`) separou as partes no
brock200_2: 4072 testes, 366 ms no total, 327 ms em **montar a tabela** e 16 ms no laço da eliminação. O revisor
rodou a mesma cópia e obteve 303, 273 e 12 ms [relato: revisor]. Ressalva: a cópia é uma **versão intermediária**
(vetores de 32 bits no laço, montagem ainda quebrando BigInt em bits), não o teste antigo com `Map`, e o relógio
embutido pesa. Então isso é indício, não medida do teste antigo. O que sustenta o conserto é o item 4: a montagem
nova derrubou o tempo. Montar era quebrar cada linha BigInt de A[P] em bits, e isso nunca entrou no custo. Quase todo teste passava do primeiro passo (montaram
4067 de 4072), então pular a montagem quando o 1º passo já reprova (`CEDO`, padrão ligado) quase não ajudou.

**3. O conserto.** `largAte1` faz a mesma conta com vetores de 32 bits:

- A vira palavras uma vez por grafo (`palavras(A)`), e cada linha da tabela é um E de palavras com P.
- Mesma ordem de varredura (índice crescente), mesmo desempate, mesmo custo contado: só o tempo muda. Vale para
  τ ≥ 0, que é todo uso real; com τ < 0 o atalho `CEDO` cobra m unidades e o velho para no grau 0, e os custos
  diferem [relato: revisor, `tau=-1`, 215 contra 220]. Vale para n ≤ 512, limite do `BIT` e do `LOC`.
- `LARG_VELHO=1` volta para o teste antigo.
- O revisor comparou as duas funções direto em 20000 casos aleatórios (n de 1 a 300, bordas 31/32/33/63/64/65/…,
  `ate` finito, `CEDO` ligado e desligado): decisão e custo iguais em todos [relato: revisor, `rev/teste.js`].

Conferência:

- `conferir` com C16 e com `COTA_DENTRO=0`: as duas dão 405537 execuções em 36867 grafos, todas iguais à força bruta.
- `familias` de junção, união, Paley e G(n; 0,5 e 0,9) com o teste novo e com o velho, sem os tempos
  (`semtempo.js`): `diff` vazio (`CUSTOS IGUAIS AO VELHO`).

**4. Resultado.** `sh item11e.sh`, C16 do §5w, novo (`item11e-V0.txt`) contra velho (`item11e-V1.txt`). Razões por
`node tempos.js`.

| grafo | custo M ÷ MCQ | tempo M ÷ MCQ, teste velho | tempo M ÷ MCQ, teste novo | ns/u do teste, novo | ns/u do MCQ |
|---|--:|--:|--:|--:|--:|
| brock200_2 | 2,07 | 4,62 | 1,63 | 21 | 32 |
| brock200_4 | 1,94 | 6,14 | 1,96 | 22 | 23 |
| p_hat300-1 | 2,30 | 5,05 | 1,80 | 20 | 35 |
| p_hat300-2 | 1,96 | 9,00 | 1,83 | 23 | 28 |
| san200_0.7_1 | 1,95 | 9,04 | 2,13 | 23 | 22 |
| sanr200_0.7 | 1,93 | 6,85 | 1,98 | 21 | 22 |
| san200_0.9_1 | 1,96 | 19,73 | 2,72 | 21 | 12 |
| G(100; 0,9) | 1,95 | 14,39 | 2,53 | 50 | 34 |

- Nos DIMACS, a unidade do teste novo custa 20 a 23 ns, a mesma ordem da do MCQ (12 a 35 ns). **O custo agora segue
  o tempo de perto, não exatamente:** o misto leva de 1,63 a 2,72 vezes o tempo do MCQ, contra razão de custo de 1,93
  a 2,30. Nos dois piores (san200_0.9_1 2,72 contra 1,96; G(100; 0,9) 2,53 contra 1,95) o tempo ainda passa do custo.
- **As razões de tempo têm ruído de uns 20% ou mais.** O revisor rodou o brock200_2 de novo duas vezes por lado:
  custo igual (2934113) nas quatro, teste de largura 45–47 ms novo contra 193–206 ms velho, misto 110–117 ms contra
  250–271 ms, mas razão M ÷ MCQ de 1,9 a 2,3, não 1,63 [relato: revisor]. No mesmo `item11e`, o MCQ da linha
  `10 | 90` da união estourou 60 s numa execução e fechou em 25213 ms na outra. Leia as duas casas decimais da tabela
  como ordem de grandeza.
- A união t = 14 termina com o mesmo custo (126707) nos dois testes, mas levou 38 ms no novo contra 15 ms no velho:
  aqui o novo não ganhou, e com tempos tão curtos não dá para separar ruído de diferença. A amostra de 10
  G(60; 0,5) leva 17 ms contra 42 ms do velho (`item11e-V*.txt`, linha `60 | 0.5`).
- Os grafos pequenos (Paley, G(60; ·)) rodam em poucos ms, e lá a razão de tempo é ruído de relógio.

**Negativo, fica registrado.** Cobrar K palavras por grau (`PESO_K=1`, `item11d.txt`) não mexeu no tempo por unidade
(o tempo estava na montagem, não no grau) e fez a união t = 14 estourar em 60 s. Fica desligado. Com `PESO_K=1`
o custo deixa de ser igual ao do teste antigo, que não tem essa opção.

- O teste novo é o padrão. O `CEDO` fica ligado; não muda o custo.
- Não conferido: sem parecer de `revisor-critico`; DIMACS fora do repositório (§2.4); uma execução por lado em
  cada linha de tempo.

## 5y. Os dois piores: o MCQ da corrida retoma, e o teste da raiz ganha teto (2026-11-11)

Item 12 do §6. Os dois piores custos do C16 (§5w) eram 4,22 em G(60; 0,5) e 6,45 em G(100; 0,95).

**Diagnóstico.**

- **G(100; 0,95):** uma corrida só, na raiz, que o MCQ venceu depois de 14 dobras. A cada rodada perdida o MCQ
  **recomeçava do zero**: a soma das tentativas do MCQ dá cerca de 2·b_final, e a do andador outro tanto. Com b_final
  entre o MCQ e o dobro dele, isso dá 4 a 8 vezes o MCQ [conta, §5t].
- **G(60; 0,5):** o teste de largura é 75% do custo (larg 54184 de 72311, `item10-C16.txt`). Limitar só o teste da
  raiz quase não mexe (72311 → 70576, abaixo), então o gasto está nos testes dos filhos.

**Duas chaves novas** em `experimentos/misto-andador-cores.js`:

- `RETOMA=1`: na corrida, o MCQ puro é um gerador (`puroG`). Quando passa do orçamento, ele pausa, e na rodada
  seguinte continua de onde parou. É a mesma árvore e a mesma poda; o recorde que o andador acha no caminho só ajuda.
  Quando o MCQ vence, ele custa um MCQ só. O andador, que recebe b em toda rodada com b dobrando, gasta até cerca de
  2·b_final, ou seja, até cerca do **dobro** do MCQ. No C21, G(100; 0,95): custo 253053244 contra 89200943 do MCQ, e o
  resto (cerca de 1,84 vezes o MCQ) é andador [relato: revisor, `node -e` sobre `item12-C21.txt`].
- `RAIZ_TETO=c`: o teste da raiz gasta no máximo c·n²; o resto do crédito inicial fica para os filhos (repartido pelo
  `RAMO`).

**Correção.** `conferir` (405537 execuções em 36867 grafos, todas iguais à força bruta) com:

- `RETOMA=1`;
- `RETOMA=1 ORC0=1`, que força muitas pausas e retomadas;
- `RETOMA=1 RAIZ_TETO=1` e `=2`;
- `RETOMA=1 RAIZ_TETO=1 PULA=1`.

**Medição.** `sh item12.sh` no scratchpad, mesmos alvos do §5w. Base `COTA_DENTRO=0 TAUS=c40 ORD_A=mg CONTA_MF=1
KAPPA=1 BANCO0=1 RAMO=1`; C16 = base, C21 = base + `RETOMA=1`, C20 = base + `RETOMA=1 RAIZ_TETO=1`. Razões de custo
M ÷ MCQ por `node tempos.js item12-C{16,21,20}.txt`; médias da amostra por `node -e` sobre as linhas `n | p | Q`.

| grafo | C16 (§5w) | C21 | C20 |
|---|--:|--:|--:|
| G(100; 0,95), um grafo | 6,45 | 2,84 | **1,95** |
| G(100; 0,95), média de 5 | 5,00 | 2,42 | **1,95** |
| G(60; 0,9), um grafo | 4,19 | 2,09 | **2,02** |
| G(60; 0,9), média de 10 | 4,61 | 2,37 | **2,00** |
| Paley P_29 | 7,49 | 4,84 | 4,98 |
| G(60; 0,5), um grafo | 4,22 | 4,22 | 4,12 |
| G(60; 0,5), média de 10 | 4,61 | 4,61 | 4,48 |
| DIMACS (7 grafos) | 1,93 a 2,30 | igual | igual |
| junção 30 C5, união t = 14 | 30570, 126707 | igual | igual |

- **C20 ganha ou empata em custo contra C16 em todas as linhas, menos uma:** G(60; 0,95) passa de 76874 para 76991
  (117 unidades, razão 0,22 nos dois). G(100; 0,95) cai de 6,45 para 1,95, e G(60; 0,9) de 4,19 para 2,02. A junção
  30 C5 e a união t = 14 ficam iguais; a união t = 4 cai de 24096 para 17996.
- **O tempo acompanha:** G(100; 0,95) leva 2,84 vezes o tempo do MCQ no C20, contra 5,40 no C16. Nos DIMACS fica entre
  1,54 e 2,57 no C20, e entre 1,70 e 2,66 no C16 (com o ruído do §5x).
- **G(60; 0,5) não foi resolvido:** 4,12 a 4,48. O gasto lá está nos testes de largura dos filhos, que passam.

**Tentativas que não ganharam** (rodadas exploratórias em chat, `familias` sobre junção, união, G(n; 0,5) e
G(n; 0,95), prazo de 30 ou 60 s por execução, sobre C16 [relato: comandos desta sessão, não salvos em arquivo]):

- `RHO=0` (sem o crédito n·τ² da raiz): G(60; 0,5) 41203 (2,41), G(100; 0,95) 174341234 (1,95), mas a união t = 10
  **estoura**. Com `KAPPA=2` a união volta (t = 14: 140006), mas G(60; 0,5) fica em 58112 e G(100; 0,9) piora para
  118166624. Com `KAPPA=4` piora tudo.
- `ORDEM=MA` e `FRAC_A=0.5`: G(100; 0,95) 411945120 e 411950121, com a união mais cara. O `RETOMA` é melhor.
- `PULA=1` (pular o teste quando |P| ≤ τ+1, que sempre aprova): G(60; 0,5) cai para 53424, mas G(100; 0,5) sobe para
  453494 e G(60; 0,9) para 660948. O teste, mesmo abortado, servia de filtro: sem ele, o misto entra em corridas
  pequenas que o MCQ vence com sobra. Fica desligado.

**C20 passa a ser a configuração recomendada** (no código, `RETOMA` e `RAIZ_TETO` continuam desligados por padrão,
para os números das seções anteriores se reproduzirem). O revisor também rodou `conferir` com C20 e com `ORC0=1`:
iguais à força bruta, com o MCQ retomando em 247748 dobras [relato: revisor]. O caminho `semA` (RangeError do
andador com gerador pausado) não é exercitado pela conferência. Não conferido: sem parecer de `revisor-critico`; DIMACS fora do repositório
(§2.4); uma semente por linha nas famílias.

## 5z. G(60; 0,5): teto em todo teste de largura (2026-11-11)

Item 13 do §6. No C20 (§5y), G(60; 0,5) custava 4,12 vezes o MCQ, quase tudo em testes de largura dos filhos.

**Chaves novas** em `experimentos/misto-andador-cores.js` (todas desligadas por padrão):

- `TETO=c`: todo teste de largura gasta no máximo c·|P|² (o `RAIZ_TETO` do §5y estendido a todos os nós). Pedaço
  estreito termina o teste barato e entra na corrida; pedaço largo bate no teto e segue ramificando.
- `PRECO_PULA=c`: com |P| ≤ τ+1 (o teste sempre aprovaria), não roda o teste; entra na corrida só se o banco tem
  c·|P|², e desconta isso do banco.
- `CORTA_FIM=1`: o teste aprova assim que restam ≤ τ+1 vértices (dali em diante todo grau é ≤ τ). Com orçamento
  infinito é a mesma decisão, com menos custo. Com orçamento finito não é: o `return true` vem antes da conferência do
  orçamento, então o teste aprova onde antes abortaria [relato: revisor, leitura da linha 72]. A resposta do clique
  continua certa.
- Se `TETO` e `RAIZ_TETO` estão os dois ligados, vale o `TETO`, também na raiz (nas medições abaixo os dois são 1).

**Correção.** `conferir` (405537 execuções em 36867 grafos, todas iguais à força bruta) com C20 mais cada uma:
`CORTA_FIM=1`, `CORTA_FIM=1 PRECO_PULA=1`, `CORTA_FIM=1 PRECO_PULA=4`, `TETO=2`.

**Medição.** `sh item13.sh` no scratchpad, mesmos alvos do §5y. C20 = §5y; C22 = C20 + `TETO=1`; C23 = C20 +
`PRECO_PULA=4`. Razões de custo M ÷ MCQ por `node tempos.js item13-C{20,22,23}.txt`; médias da amostra por `node -e`.

| grafo | C20 (§5y) | C22 | C23 |
|---|--:|--:|--:|
| G(60; 0,5), um grafo | 4,12 | 2,95 | **1,52** |
| G(60; 0,5), média de 10 | 4,48 | 3,04 | **1,63** |
| G(100; 0,5) | 2,53 | 2,40 | 1,59 |
| G(60; 0,9), média de 10 | 2,00 | 1,99 | 1,71 |
| G(100; 0,95), média de 5 | 1,95 | 1,95 | 1,87 |
| Paley P_29 / P_137 | 4,98 / 2,03 | 2,60 / 2,02 | 2,30 / 1,50 |
| brock200_2 / p_hat300-1 | 2,07 / 2,30 | 2,07 / 2,21 | 1,71 / 1,61 |
| san200_0.9_1 | 1,96 | 1,96 | 1,96 |
| junção 30 C5, união t = 14 | 30570, 126707 | igual | igual |
| união t = 8 (custo) | 42576 | 42576 | 2442822 |
| união t = 10 (custo) | 50551 | 50551 | **1008006** |

**Leitura.**

- **C22 ganha ou empata com C20 em custo nas linhas lidas aqui.** G(60; 0,5) cai de 4,12 para 2,95, e Paley P_29 de
  4,98 para 2,60. A junção e a união ficam com o mesmo custo.
- **C23 vai mais longe nos sem forma e perde nas uniões médias.** G(60; 0,5) cai para 1,52, os DIMACS e Paley ficam
  entre 1,50 e 1,96. Mas a união fica muito mais cara que no C20: t = 6 279966 contra 25104 (11,2 vezes), t = 8
  2442822 contra 42576 (57,4), t = 10 1008006 contra 50551 (19,9). Ainda ganha do MCQ (que custa 38304260 em t = 8 e
  estoura em t = 10), mas perde muito do que o andador dava.
  [juízo] Na união, os pedaços estreitos da junção têm |P| ≤ τ+1; sem o teste, eles só entram na corrida se o banco
  paga 4·|P|², e o banco repartido pelo `RAMO` não paga. O revisor apoiou isso medindo só a união com outros preços:
  com `PRECO_PULA=0.25` e `=1`, t = 8 custa 35659 e t = 10 custa 44362, menos que o C20; com `=4`, volta o
  2442822 e o 1008006 [relato: revisor, `familias "uniao disjunta…"`, prazo de 20 s; o caso `=1` (35659 e 44362)
  reproduzido depois com o mesmo comando]. O preço 4 é o problema, não a
  ideia do porteiro. O efeito de `PRECO_PULA=1` em G(60; 0,5) e nos outros alvos não foi medido (no C23 com preço 1 e
  `CORTA_FIM`, G(60; 0,5) ficou em 53424, mas era outra combinação).
- **`CORTA_FIM` é negativo** (rodada exploratória em chat sobre C20, prazo de 30 s [relato: comandos desta sessão,
  não salvos em arquivo]). O teste barato deixa testes grandes passarem, e abre corridas caras: G(100; 0,95) volta
  de 1,95 para 2,84 (253040091), G(100; 0,5) sobe para 3,29 (431579). O teste caro servia de porteiro sem querer.
- **C22 passa a ser a configuração recomendada.** C23 fica registrada como a melhor nos aleatórios, com a perda na
  união declarada. [hipótese] Para |P| ≤ τ+1, testar com um limiar menor que τ (por exemplo τ' = 8) separaria os
  dois: o pedaço estreito da junção (largura 2) passa barato e entra na corrida, e o pedaço denso de G(60; 0,5) falha
  cedo e não paga corrida. (Testar com τ em |P| ≤ τ+1 sempre aprova, que é o `PULA` do §5y, que perdeu.)
- Não conferido: sem parecer de `revisor-critico`; DIMACS fora do repositório (§2.4); uma semente por linha nas
  famílias.

## 5z2. Teto junto com o porteiro por preço: troca, não ganho (2026-11-11)

Item 14 do §6: medir `TETO=1` com `PRECO_PULA` 1 e 2 em todos os alvos.

**Correção.** `conferir` com C22 + `PRECO_PULA=1` e C22 + `PRECO_PULA=2`: 405537 execuções em 36867 grafos, todas
iguais à força bruta.

**Medição.** `sh item14.sh` no scratchpad. Configurações:

- C22 = §5z;
- C24 = C22 + `PRECO_PULA=1`;
- C25 = C22 + `PRECO_PULA=2`;
- C26 = C20 + `PRECO_PULA=1`, sem o `TETO`.

As duas chaves não se somam. Com |P| ≤ τ+1, o preço decide sozinho e o `TETO` é ignorado. O `TETO` só vale com
|P| > τ+1 [relato: revisor, leitura da linha 177]. Por isso C24 e C26 dão o mesmo custo em G(60; 0,5), na união e em
P_53, e diferem só onde há pedaço grande.

Razões de custo por `node tempos.js item14-C2{2,4,5,6}.txt`; médias da amostra por `node medias.js` (mesma pasta).

| grafo | C22 | C24 | C25 | C26 |
|---|--:|--:|--:|--:|
| G(60; 0,5), média de 10 | 3,04 | 3,30 | **2,56** | 3,30 |
| G(60; 0,5), um grafo | 2,95 | 3,12 | 2,41 | 3,12 |
| G(100; 0,5) | 2,40 | 1,88 | 1,72 | 2,00 |
| G(60; 0,9), média de 10 | 1,99 | 1,37 | 1,33 | 1,70 |
| G(100; 0,95), média de 5 | 1,95 | 1,85 | 1,85 | 1,87 |
| Paley P_53 / P_109 / P_137 | 2,75 / 2,10 / 2,02 | 3,19 / 2,33 / 1,84 | 3,19 / 1,84 / 1,38 | 3,19 / 2,33 / 1,87 |
| DIMACS (7) | 1,93 a 2,21 | 1,57 a 1,96 | 1,53 a 1,96 | 1,66 a 1,96 |
| união t = 10 (custo) | 50551 | **44362** | 513881 | 44362 |
| junção 30 C5, união t = 14 | 30570, 126707 | igual | igual | igual |

**Leitura.**

- **Nenhuma combinação ganha em tudo.** C24 (preço 1) ganha nos DIMACS, nos aleatórios densos e na união t = 10, mas
  perde em G(60; 0,5) (3,04 → 3,30) e em Paley P_53 a P_109. C25 (preço 2) é a melhor **em custo** em G(60; 0,5)
  (2,56), G(100; 0,5), G(60; 0,9) e Paley P_109 e P_137. Mas perde em P_53 (3,19 contra 2,75), e a união t = 10
  fica 10 vezes mais cara que no C22.
- **Em tempo, o G(60; 0,5) diz o contrário.** No grafo único, o tempo M ÷ MCQ é 4,00 no C22, 6,00 no C24, 13,00 no C25
  e 9,00 no C26. O MCQ leva poucos ms ali, então é ruído de relógio em boa parte, mas a vitória do C25 nessa linha
  é só em custo.
- **A meta de G(60; 0,5) perto de 1,5 sem perder a união não foi atingida.** O mais perto sem perder a união é o C22
  (3,04 na média).
- [juízo] O preço não separa "pedaço estreito" de "pedaço denso": os dois têm |P| ≤ τ+1 e pagam o mesmo. O que os
  separa é a largura, e medir a largura é o teste que o preço queria evitar.
- **Recomendação** [juízo]: C22 continua o padrão seguro. C24 é melhor quando os grafos se parecem com os DIMACS.
- Não conferido: sem parecer de `revisor-critico`; DIMACS fora do repositório (§2.4); uma semente por linha nas
  famílias.

## 5z3. Limiar menor nos pedaços pequenos: o primeiro ganho em todas as linhas (2026-11-11)

Item 15 do §6. Com |P| ≤ τ+1, testar a largura com o próprio τ sempre aprova (§5y, `PULA`), e o preço não separa
pedaço estreito de pedaço denso (§5z2). A ideia: testar esses pedaços com um limiar menor τ'.

**Chave nova** `TAU_PEQ=t'` em `experimentos/misto-andador-cores.js` (desligada por padrão). Com |P| ≤ τ+1, o teste
usa o limiar t' em vez de τ, com o mesmo teto c·|P|² do `TETO`. Pedaço estreito (largura ≤ t') passa e entra na
corrida; pedaço denso falha cedo e segue ramificando. Tem precedência sobre `PRECO_PULA` e `PULA`.

**Correção.** `conferir` com C22 + `TAU_PEQ` = 2, 4 e 8: 405537 execuções em 36867 grafos, todas iguais à força
bruta.

**Medição.** `sh item15.sh` (C27 = C22 + `TAU_PEQ=4`, C28 = `8`, C29 = `16`) e `sh item15b.sh` (C30 = `2`), no
scratchpad, mesmos alvos do §5z2. Razões por `node tempos.js` e `node medias.js`; C22 de `item14-C22.txt`.

| grafo | C22 | C29 (16) | C28 (8) | C27 (4) | C30 (2) |
|---|--:|--:|--:|--:|--:|
| G(60; 0,5), um grafo | 2,95 | 2,89 | 2,13 | 1,55 | **1,40** |
| G(60; 0,5), média de 10 | 3,04 | 2,98 | 2,16 | 1,59 | **1,43** |
| G(100; 0,5) | 2,40 | 2,35 | 2,11 | 1,67 | **1,54** |
| G(60; 0,9) | 2,02 | 2,02 | 2,02 | 2,02 | **1,88** |
| Paley P_29 / P_137 | 2,60 / 2,02 | 2,60 / 2,01 | 2,23 / 1,94 | 1,65 / 1,75 | **1,32 / 1,55** |
| DIMACS (7) | 1,93 a 2,21 | 1,93 a 2,08 | 1,63 a 1,96 | 1,52 a 1,96 | **1,51 a 1,96** |
| G(100; 0,95), média de 5 | 1,95 | 1,95 | 1,95 | 1,95 | 1,95 |
| junção 30 C5, união t = 10 e 14 | 30570, 50551, 126707 | igual | igual | igual | igual |

**Leitura.**

- **C27 e C30 ganham ou empatam com C22 em todas as linhas lidas aqui**, e a junção e a união ficam com o mesmo custo.
  É o primeiro ajuste desde o §5u que não troca uma família por outra, **nestes alvos**. Nos alvos, quanto menor o
  limiar, melhor, até 2; fora deles isso cai (abaixo).
- **A meta do item 14 foi atingida:** G(60; 0,5) a 1,40 (1,43 na média de 10), sem perder a união.
- **O limiar 2 está ajustado à junção de C5; o 4 não.** 2 é a largura das ausentes na junção de C5. O revisor montou
  três famílias novas, cada uma unida a G(40; 0,5) como a união do script: junção de t cópias com ausentes = Q3
  (largura 3), = Petersen (largura 4) e = complemento de C7 (largura 4). Mediu C22, C27 e C30, prazo de 20 s
  (`scratchpad/rev2/`, saída copiada em `item15-larg34.txt`):
  - **C27 nunca fica pior que C22** nessas famílias: empata em quase todas, e o complemento de C7 com t = 4 cai de
    38967 para 37203. Ele não ganha nada aqui, só não perde.
  - **C30 perde onde o C27 não perde.** Complemento de C7, t = 6: 6338850 contra 75901 (83,5 vezes). Petersen, t = 4:
    529959 contra 79608 (6,66 vezes). Petersen, t = 3: 46903 contra 35892. O motivo [juízo]: com limiar 2, os pedaços
    de largura 3 ou 4 não passam no teste e não entram na corrida.
  - Contrapartida: C30 resolve o complemento de C7 com t = 14 (13488921), que C22 e C27 não resolvem em 20 s. É uma
    semente só e não muda o quadro.
- **Tempo:** os DIMACS ficam entre 1,95 e 2,57 vezes o tempo do MCQ no C30, sem melhora clara sobre o C22. O ganho
  de custo nos DIMACS é pequeno (até 2,21 → 1,96), e o relógio tem o ruído do §5x.
- **Recomendação:** C27 (`TAU_PEQ=4`) como padrão. Não usar o C30: ele só ganha quando as partes estreitas têm
  largura ≤ 2, e com largura 3 ou 4 chega a 83,5 vezes o custo do C22.
- O "mesmo teto" vale só com `TETO=1`; sem ele, o teste de limiar t' usa o banco inteiro [relato: revisor].
- Não conferido: sem parecer de `revisor-critico`; DIMACS fora do repositório (§2.4); uma semente por linha nas
  famílias, também nas de largura 3 e 4.

## 5z4. Larguras 3 a 8 com três sementes: o τ' = 4 quase não perde, e o misto fica abaixo de 2× o MCQ (2026-11-11)

> **Nota de 2026-11-17 (§5z10):** o padrão do script passou a ser o C31. Para regenerar os números desta seção e das
> seções até o §5z8, acrescente `PERFIL=C27` aos comandos. Do §5r ao §5z3 vale `PERFIL=antigo`, como antes.

Item 16 do §6. Ver se o τ' = 4 do §5z3 (C27) está ajustado à junção de C5, com larguras maiores e mais sementes.

**Famílias.** Medidas com uma cópia do script em `scratchpad/item16/`. Desde o item 17 elas estão em
`experimentos/misto-andador-cores.js` (nomes JA, JB, JC, JK5 a JK8; chave `SEM`). O script do repositório reproduz os
custos da cópia nas 3 sementes, em C22 e C27, em todas as linhas que não estouram o prazo (`semtempo.js` + `diff`,
saídas `item17-C2{2,7}-S{0,1,2}.txt`). Cada família é a junção de t cópias de um grafo F (as ausentes
de cada bloco são F), unida a G(40; 0,5), como a união do script:

- JA, JB e JC, do revisor do §5z3: F = Q3, Petersen e complemento de C7 (largura 3, 4 e 4);
- JK5 a JK8 (novas): F = k-árvore parcial em 2k+4 vértices, isto é, uma k-árvore sorteada da qual cada aresta fica
  com probabilidade 0,6. A largura gulosa medida de F (por `node -e`, função gulosa do `larguras.js`) é de 4 a 8: por
  semente, F_5 dá 4, 5, 4; F_6 dá 6, 5, 5; F_7 dá 7, 7, 6; F_8 dá 8, 8, 8.
- `SEM` = 0, 1, 2 desloca as sementes de F e do G(40; 0,5). A família da união com C5 do script não usa `SEM`: as três
  sementes repetem o mesmo grafo.

**Medição.** `sh item16.sh`: C22 e C27 (`TAU_PEQ=4`), base do §5z, prazo de 10 s. Comparação por
`node item16cmp2.js <scratchpad>`. A família `familias` com nome "uniao" casa **duas** famílias do script: C5 +
G(40; 0,5) e C5 + Paley P_53. Nenhuma usa `SEM`, então entram só com a semente 0. Total: 89 linhas.

Correção desta medição: a primeira versão (`item16cmp.js`) usava só os 6 primeiros caracteres do nome da família.
Ela fundia as duas uniões, contava 3 vezes a mesma instância e chamava de perda uma linha que o C22 nem rodou. O
revisor achou o defeito [relato: revisor, `rev16b.js`], e os números abaixo vêm da versão corrigida.

**C27 contra C22** (custo). C27 é pior em 4 linhas, melhor em 11 e igual em 74.

- As 4 perdas são todas com t = 3 (o menor tamanho): JK6 2,06, 2,44 e 1,22; JK5 2,23. São perdas em custo; em JK6
  t = 3, semente 1, o tempo foi 12 ms contra 13 ms [relato: revisor].
- Os ganhos vêm de C5 + G(40; 0,5) t = 4 (0,88), C5 + Paley t = 4 e 6 (0,64 e 0,92), JC t = 4 (0,92 a 0,95) e JK8
  (0,73 a 0,99). Em JK8 com t = 4 e semente 0, só o C27 termina (33606254); o C22 estoura.
- [juízo] τ' = 4 não está ajustado à junção de C5 do jeito que τ' = 2 estava (§5z3): a pior perda é 2,44, em grafo
  pequeno, contra 83,5 do τ' = 2. O apoio é de 3 sementes.

**O misto contra o MCQ, por família** (C27, mesma saída de `item16cmp2.js`). Razão de tempo só nas linhas com MCQ ≥
100 ms:

| família | linhas | misto < MCQ | misto ≥ MCQ | pior razão de custo | pior razão de tempo | só o misto termina | os dois estouram |
|---|--:|--:|--:|--:|--:|--:|--:|
| C5 + G(40; 0,5) | 5 | 3 | 0 | 0,59 | — | 2 | 0 |
| C5 + Paley P_53 | 4 | 3 | 0 | 0,66 | — | 1 | 0 |
| JA (Q3) | 15 | 3 | 12 | 1,98 | — | 0 | 0 |
| JB (Petersen) | 15 | 9 | 3 | 1,11 | 0,26 | 3 | 0 |
| JC (compl. C7) | 15 | 6 | 0 | 0,63 | 0,10 | 6 | 3 |
| JK5 | 9 | 4 | 5 | 1,96 | 2,87 | 0 | 0 |
| JK6 | 9 | 6 | 1 | 1,95 | 3,00 | 0 | 2 |
| JK7 | 9 | 3 | 5 | 1,97 | 2,94 | 0 | 1 |
| JK8 | 8 | 0 | 4 | 1,89 | 3,01 | 1 | 3 |

- **Em custo, o misto nunca passa de 1,98 vezes o MCQ** nessas 89 linhas. Em tempo chega a 3,01 (JK8). As duas
  cabem na conta da corrida com o MCQ que retoma (§5y): até cerca de 3 vezes o MCQ (ele uma vez, o andador até o
  dobro). Em custo, o andador gastou perto de uma vez o MCQ.
- **Quando ganha, ganha muito:** em 13 linhas só o misto termina em 10 s.
- **Onde perde** (JA, JK5, JK7, JK8): o MCQ já é rápido ali e a corrida paga o andador em vão. As razões ficam
  perto de 2 em todas as larguras, de 3 (JA) a 8. [hipótese] O que decide é o orçamento da corrida, não a largura:
  quando o MCQ vence, a corrida custa perto de 2 vezes, qualquer que seja a largura.
- **Recomendação:** C27 continua o padrão.
- Não conferido: sem parecer de `revisor-critico`; três sementes; prazo de 10 s.
- Para regenerar, da pasta `experimentos`: `env COTA_DENTRO=0 TAUS=c40 ORD_A=mg CONTA_MF=1 KAPPA=1 BANCO0=1 RAMO=1
  RETOMA=1 RAIZ_TETO=1 TETO=1 TEMPO_MS=10000 SEM=<0|1|2> [TAU_PEQ=4] node misto-andador-cores.js familias [relato: parâmetros do item16.sh]
  "JK5,JK6,JK7,JK8,JA,JB,JC,uniao disjunta: juncao t C5"`.
- **Nota de 2026-11-14: o "abaixo de 2 vezes o MCQ" desta seção não é geral.** Vale só nas famílias medidas aqui. Na
  família MV (multipartido completo mais um vértice espia), a razão de custo chega a 35.703 em n = 495 e cresce com
  n. A cota provada é bem mais fraca, e tem um termo de ordem n². Ver [[research/labs/clique-maximo-espacos/misto-precedencia-e-pior-caso-2026-11-13.md]].
- Nota de 2026-11-11 (item 18 do §6): o C27 virou o padrão do script. Para o C22, o comando acima precisa de
  `TAU_PEQ=0` (omitir `TAU_PEQ` agora dá o C27). Os "padrão desligado" do §5r ao §5z3 valem só com `PERFIL=antigo`.

## 5z5. Item 2: ruins da completação cordal numa grade de n e p, com três sementes (2026-11-11)

Pedido do Guilherme ("Item 2 (medir)"). O §5b já tinha medido isto com uma semente só e poucos p. Aqui é a
grade inteira: n = 20, 40, 60, 80, 100, 150, 200; p = 0.1, 0.3, 0.5, 0.7, 0.9; sementes 0, 1, 2.

**Receita:** a mesma do §5b, `experimentos/aresta-ruins-grande.js medir`. A única mudança no script é a chave
`SEM`, que desloca a semente por 1000·SEM. Com `SEM=0`, as linhas G(20; 0,5), G(40; 0,9) e G(100; 0,9) saem iguais
às do §5b. `conferir` continua dando 320 de 320.

**Comando:** `scratchpad/item2.sh` (as 35 combinações × 3 sementes), `scratchpad/item2b.sh` (n = 150 e 200 de novo,
com o método completo, ver abaixo) e `scratchpad/item2agg.js` (melhor regra por semente, depois média e faixa
mín–máx), sobre `scratchpad/completo/` (n ≤ 100 de `item2.sh`, n ≥ 150 de `item2b.sh`). M = não-arestas, F = arestas
de preenchimento, ruins = arestas ruins.

**O método é o mesmo em todo n.** Na primeira versão desta seção, o script usava as duas regras (grau e fill) só
com n ≤ 100, e a ordem gulosa da etapa 2 só com F ≤ 3000. Então n = 150 e 200 saíam com um método pior, e o
revisor mostrou que isso explicava quase todo o salto em p = 0.1 [relato: revisor do item 2]. Agora a chave
`TODAS=1` liga as duas regras e a ordem gulosa em todo n e todo F. A ordem gulosa ganhou uma versão rápida
(`etapa2Rapida`), que só reexamina as arestas que a última retirada pode ter mudado. Conferência (`conferir`): a
rápida dá a mesma lista de ruins que a lenta em 270 de 270 casos (n = 8..40). Controle: com `TODAS=1`, as linhas de
n = 100 saem iguais às de `item2.sh` nas três sementes. Os números antigos de n ≥ 150 estão no histórico.

| grafo | ruins/M | F/M | ruins/F | viz. comum média / n |
|---|---|---|---|---|
| G(20,0.1) | 0.010 (0.006–0.012) | 0.016 | 0.611 | 0.108 |
| G(20,0.5) | 0.439 (0.347–0.489) | 0.456 | 0.965 | 0.480 |
| G(20,0.9) | 0.582 (0.533–0.625) | 0.582 | 1.000 | 0.835 |
| G(60,0.1) | 0.109 (0.101–0.115) | 0.182 | 0.598 | 0.098 |
| G(60,0.5) | 0.697 (0.681–0.708) | 0.704 | 0.991 | 0.518 |
| G(60,0.9) | 0.844 (0.828–0.866) | 0.846 | 0.998 | 0.878 |
| G(100,0.1) | 0.204 (0.165–0.237) | 0.329 | 0.616 | 0.132 |
| G(100,0.3) | 0.653 (0.627–0.688) | 0.683 | 0.957 | 0.378 |
| G(100,0.5) | 0.797 (0.794–0.804) | 0.805 | 0.990 | 0.541 |
| G(100,0.9) | 0.903 (0.902–0.904) | 0.903 | 1.000 | 0.881 |
| G(150,0.1) | 0.304 (0.286–0.330) | 0.458 | 0.664 | 0.158 |
| G(150,0.5) | 0.849 (0.848–0.850) | 0.855 | 0.993 | 0.548 |
| G(200,0.1) | 0.356 (0.353–0.362) | 0.529 | 0.673 | 0.173 |
| G(200,0.3) | 0.781 (0.776–0.788) | 0.799 | 0.977 | 0.408 |
| G(200,0.5) | 0.881 (0.874–0.887) | 0.886 | 0.994 | 0.554 |
| G(200,0.7) | 0.923 (0.918–0.928) | 0.923 | 1.000 | 0.713 |
| G(200,0.9) | 0.946 (0.936–0.955) | 0.946 | 1.000 | 0.892 |

(As 35 linhas, com as faixas de todas as colunas, estão na saída de `item2agg.js` sobre `scratchpad/completo/`.)

**Leitura.**

- **A fração de ruins sobe com n, em todo p.** Por exemplo, em p = 0.5: `0.439` (n = 20), `0.697` (60), `0.797`
  (100), `0.881` (200). As sementes variam: a faixa chega a `0.765–0.815` em G(40; 0,9) e a `0.165–0.237` em
  G(100; 0,1).
- **E sobe com p.** Em n = 200: `0.356` (p = 0.1), `0.781` (0.3), `0.881` (0.5), `0.923` (0.7), `0.946` (0.9).
- **A fração boa (1 − ruins/M) cai com n, de um jeito compatível com potência, e o expoente depende de p.** São só 4 e
  3 pontos por faixa, e nenhuma outra forma foi testada; o expoente ainda deriva um pouco entre as faixas. Inclinação em log-log
  (`scratchpad/item2fit.js` sobre `scratchpad/completo/`, média das sementes), nas faixas n = 40..100 e n = 100..200:
  p = 0.1: `-0,19` e `-0,31`; p = 0.3: `-0,63` e `-0,67`; p = 0.5: `-0,71` e `-0,77`; p = 0.7: `-0,86` e `-0,85`;
  p = 0.9: `-0,83` e `-0,86`. Com o método igual em todo n, as duas faixas ficam perto, menos em p = 0.1. A
  "aceleração em n grande" da primeira versão era do método, não de n. Em n = 200 a fração boa é `0,644`
  (p = 0.1), `0,219` (0.3), `0,119` (0.5), `0,077` (0.7), `0,054` (0.9).
- **Quase todo preenchimento sai ruim** quando p ≥ 0.5 (ruins/F de `0.965` a `1.000` na grade). Em p = 0.1, uma
  parte grande escapa em todo n (ruins/F de `0.584` a `0.673`); em p = 0.3, uma parte menor (de `0.846` a `0.977`).
- **O subproblema não encolhe com n.** A vizinhança comum das ruins é uma fração quase fixa de n, que cresce com p:
  perto de `0.55` em p = 0.5 e de `0.89` em p = 0.9, em n = 200. Em p = 0.1 ela sobe devagar (`0.132`, `0.158`,
  `0.173` em n = 100, 150, 200).
- **Conclusão** [juizo]: o §5b se confirma, com três sementes e na grade inteira. Com p ≥ 0.3, o número de Pascal
  (um inteiro por aresta) cobre uma fração que cai com n (expoente estimado entre `-0,63` e `-0,86`), e o resto pede recursão num grafo de
  tamanho proporcional a n. Em p = 0.1 a queda é lenta (expoente `-0,31` em n = 100..200), e em n = 200 o número de Pascal
  ainda cobre mais da metade. Esta heurística (a melhor de 2 regras × 3 ordens, um teto para a receita, não o mínimo) não escala com
  p ≥ 0.3, até n = 200; com p = 0.1, a medição não decide.

**Não conferido:** sem parecer de `revisor-critico`; só G(n, p); três sementes; n ≤ 200; uma receita só (G′ fixo,
sem a ordem misturada do §5c); o ajuste em log-log tem poucos pontos por faixa (4 e 3).

## 5z6. O "se" do §2: todo grafo cordal tem ordem de Pascal (2026-11-12)

Pedido do Guilherme ("Sim, item 19"). Pelo §5l, basta provar um passo só:

**Teorema.** Sejam G ⊊ H grafos cordais no mesmo conjunto de vértices. Existe uma aresta uv de H − G com
N_H(u) ∩ N_H(v) clique em H.

Com ele, o "se" sai assim. Comece em H = K_n, que é cordal. Tire uma aresta uv de H − G com vizinhança comum
clique. Ela é um passo de Pascal, e pelo Lema do §5l H − uv continua cordal. Repita até chegar em G. ∎

Uma palavra antes: um vértice é **simplicial** quando os vizinhos dele formam uma clique. Todo grafo cordal tem
um vértice simplicial. É o teorema de Dirac (1961), clássico [relato: de memória, NÃO LIDO]. É também o que o
`cordal()` dos scripts deste lab testa.

*Demonstração do Teorema.* É por indução no número n de vértices. Com n ≤ 1, não existe G ⊊ H.

Seja x simplicial em H, e N = N_H(x), que é clique em H.

**Caso 1: x tem uma aresta de H − G, digamos xy.** Então N_H(x) ∩ N_H(y) ⊆ N, que é clique. Pronto.

**Caso 2: nenhuma aresta de H − G toca x.** Então N_G(x) = N. Ponha H′ = H − x, e G* = (G − x) com N completado em
clique. Como N é clique em H, G* ⊆ H′.

*G\* é cordal.* Suponha um ciclo C sem atalho em G*, com 4 ou mais vértices.
- C não tem 3 vértices de N, porque eles seriam vizinhos dois a dois, e um ciclo sem atalho com 4 ou mais
  vértices não tem triângulo.
- Se C tem 2 vértices s, t de N, eles são vizinhos em G*. Então são seguidos em C, senão st seria atalho.
- Com 0 ou 1 vértice de N, todas as arestas de C são de G − x, e C é um ciclo sem atalho de G − x, que é
  cordal. Absurdo.
- Com 2, todas as outras arestas de C são de G, porque tocam no máximo um vértice de N.
- Se st ∈ G, C é um ciclo sem atalho de G − x, que é cordal. Absurdo.
- Se st ∉ G, troque st por s–x–t. Sai um ciclo de G com 5 ou mais vértices, e ele não tem atalho: x só é
  vizinho de N, e em C só s e t estão em N; st ∉ G; e um outro atalho já seria atalho de C em G*. Absurdo,
  porque G é cordal. ∎

*Caso 2a: G\* = H′.* Então toda aresta de H − G está dentro de N, e existe ao menos uma, porque G ≠ H. Tome
qualquer uma, uv ⊆ N, e um w que seja vizinho comum de u e v em H.
- Se w = x ou w ∈ N, tudo bem.
- Se não, w ∉ N ∪ {x}. As arestas wu e wv não estão dentro de N, então estão em G* e, portanto, em G. Então
  u–w–v–x é um ciclo de G com 4 vértices e sem atalho: uv ∉ G, e wx ∉ G porque w ∉ N = N_G(x). Absurdo.
- Logo N_H(u) ∩ N_H(v) ⊆ (N ∪ {x}) − {u, v}, que é clique. Pronto.

*Caso 2b: G\* ⊊ H′.* Os dois são cordais, com n − 1 vértices. Pela indução, existe uv em H′ − G* com
N_{H′}(u) ∩ N_{H′}(v) clique.
- uv ∉ G* ⊇ G − x, então uv ∈ H − G.
- uv não está dentro de N, porque todo par de N está em G*. Então x não é vizinho dos dois, e
  N_H(u) ∩ N_H(v) = N_{H′}(u) ∩ N_{H′}(v), que é clique. Pronto. ∎

**Conferência** (`scratchpad/item19exato.js`): todos os pares G ⊊ H de cordais rotulados com n = 2 a 6 têm a
aresta do Teorema. São `1`, `19`, `611`, `40616` e `5673945` pares, e todos passam. Também foram conferidos
`142403` pares aleatórios com n = 3 a 9 (`scratchpad/item19.js`).

**Estado.** O §2 fica provado nos dois sentidos: **a ordem de Pascal existe se e só se G é cordal**.
- O "só se" está no §5l.
- O "se" está aqui. Ele depende só de "todo cordal tem vértice simplicial" (Dirac), que não foi relido nem
  provado aqui; não depende mais do resultado de Rose, Tarjan e Lueker.

**Precedência:** o Teorema é, até onde se lembra, um resultado de Rose, Tarjan e Lueker sobre retirar uma
aresta de cada vez entre cordais (1976) [relato: de memória, NÃO LIDO; atribuição não conferida]. A prova acima foi escrita aqui e
não foi comparada com a deles. Não se reivindica novidade. **Atualização 2026-11-13:** confirmado no §5z7. O passo é corolário do teorema de Rose, Tarjan
e Lueker (triangulação mínima ⇔ toda aresta de preenchimento é o único atalho de um C4), lido como citado por Eschen e
Wang, não no original.

**Não conferido:** sem parecer de `revisor-critico`.

## 5z7. O que já é conhecido: levantamento de precedência (2026-11-13)

Pedido do Guilherme: *"temos que levantar o que já é conhecido para não ficar redescobrindo a roda"*. Para cada
afirmação desta nota, a tabela diz se ela já aparece na literatura, onde, e **o quanto da fonte foi lido**
(AGENTS.md §2.11). As buscas foram feitas na web em 2026-11-13.

A coluna "estado" tem três valores:
- **conhecida (lida):** o conteúdo foi lido no corpo da fonte;
- **tema tratado (só resumo):** a fonte existe e trata do tema, mas só o resumo foi lido;
- **não achada:** estas buscas não acharam. Isso não quer dizer que não existe.

| afirmação da nota | estado | fonte | leitura |
|---|---|---|---|
| §1 identidade de aresta C(G) = C(G − uv) + x²·C(G[N(u) ∩ N(v)]) | **conhecida (lida), desde 1994** | Hoede & Li, *Clique polynomials and independent set polynomials of graphs*, Discrete Math. 125 (1994) 219–228, Corolário 3.6 ("If M = {e}…"). Reaparece em Teimoori Faal, arXiv:2205.08133 (2022), eq. (6), num parágrafo que cita Hajiabolhassan e Mehrabadi (1998) | Hoede & Li: [LIDO — texto completo, pela camada de texto do PDF do repositório de Twente]. Teimoori Faal: [LIDO — pp. 1–12 de 15] |
| §1 a versão de vértice, e C(G) = I(complemento de G) | **conhecida (lida)** | Hoede & Li (1994), Corolário 3.3 e §2. Eles dizem que os "dependence polynomials" de Fisher e Solow são essencialmente o mesmo polinômio | [LIDO — texto completo] |
| §5d passo com várias arestas por inclusão-exclusão | **parente conhecido, com defeito; a do §5d é a exata** | Hoede & Li (1994), Teorema 3.4 (expansão por um conjunto M de arestas). Ibrahim, arXiv:1910.11196 (2019), dá um contraexemplo (o triângulo com duas arestas em M) e conclui, sem prova, que o teorema só vale se M induz clique. Comparação por comando (`ibrahim-conferir.js`, anexo B de [[research/labs/clique-maximo-espacos/misto-precedencia-e-pior-caso-2026-11-13.md]]): a fórmula do §5d bate com a força bruta em todos os pares (G, M) testados, com G de 3 a 7 vértices; o Teorema 3.4 acerta quando M é uma aresta ou todas as arestas de uma clique, e erra quando V(M) é clique sem M ser a clique inteira. O Corolário 3.6 de Hoede e Li (M emparelhamento) também falha, no K4 com duas arestas disjuntas; Ibrahim não aponta isso | Hoede & Li: [LIDO — texto completo]. Ibrahim: [LIDO — texto completo, pelo subagente] |
| §2 em cordal, C(G) é soma de linhas de Pascal | **conhecida (lida), desde 1994, na forma por vértices** | Hoede & Li (1994), exemplos depois do Corolário 3.3: k-árvores e "generalized clique-trees" (acrescentar vértices ligados a uma clique), C(G) = (1+x)^k + Σ x(1+x)^(k_i). Teimoori Faal, arXiv:2206.02044 (2022), Teorema 2.2: colando cliques máximas ao longo das separadoras, C(G) = Σ (1+x)^(n_i) − Σ (1+x)^(l_j). Nenhum dos dois enuncia a ordem de Pascal por arestas nem o "se e só se" | [LIDO — texto completo, nos dois] |
| §2 a forma por arestas, (1+x)^n − Σ x²(1+x)^(c_e), saindo de K_n | não achada | — | 3 buscas, mais o corpo dos dois artigos acima |
| §5l e §5z6 "a ordem de Pascal existe se e só se G é cordal"; o passo-chave do §5z6 (entre cordais G ⊊ H, alguma aresta de H − G sai e H continua cordal) | **conhecida, como corolário** (enunciado lido; original não) | Rose, Tarjan & Lueker, *Algorithmic aspects of vertex elimination on graphs*, SIAM J. Comput. 5 (1976) 266–283: uma triangulação é mínima se e só se toda aresta de preenchimento é o único atalho de um C4 | [LIDO — relatório técnico de Berkeley UCB/ERL M483 (1974), de Rose e Tarjan, Teoremas 1 e 2 com prova, pelo subagente; a versão de periódico NÃO LIDA]. O Teorema 1 de lá ("F é mínima se e só se, para cada f de F, tirar f deixa o grafo não cordal") dá direto o passo-chave do §5z6 |
| §3 mínimo de ruins ≤ preenchimento mínimo | não achada | — | o preenchimento mínimo é NP-completo: Yannakakis, SIAM J. Alg. Disc. Meth. 2 (1981) 77–79 [tema tratado — só resumo de busca] |
| §5c piso por pares de C4 em conflito, §5k piso M − α(Γ) | **mecanismo conhecido; a cota geral não achada** | O mecanismo ("todo C4 induzido pede uma das duas diagonais") é o da Proposição 2.1 de Cao & Sandeep, *Minimum fill-in: inapproximability and almost tight lower bounds*, arXiv:1606.08141 (2016), usada lá numa redução de cobertura por vértices para preenchimento mínimo. A cota geral "preenchimento mínimo ≥ cobertura por vértices de Γ" não apareceu. Kaplan, Shamir & Tarjan, SIAM J. Comput. 28(5) (1999) 1906–1922, não foi achado aberto (o PDF da SIAM deu 403); Fomin & Villanger, arXiv:1104.2230 (2011), no passo P1 do núcleo do §7, usam o resultado deles: "todo ciclo sem atalho de comprimento ℓ ≥ 4 pede pelo menos ℓ − 3 arestas de preenchimento", aplicado a ciclos com vértices disjuntos. Para C4 isso é a cota por **emparelhamento** de Γ (C4 de vértices disjuntos dão arestas disjuntas de Γ), que é ≤ τ(Γ). Então a versão fraca do piso é conhecida. A desigualdade de um C4 ("uma das duas diagonais entra") está publicada como desigualdade cordal em Bergman e outros, *On the minimum chordal completion polytope*, arXiv:1612.01966, que também provam o lema ℓ − 3. Somadas sobre todos os C4, essas desigualdades são a cobertura por vértices de Γ; o artigo não a nomeia assim | Cao & Sandeep: [LIDO — §2, Redução 1, Proposição 2.1, Lema 2.2]. Fomin & Villanger: [LIDO — §1, §2.1 e §7, passos P1 e P2]. Bergman e outros: [LIDO — Lema 1, desigualdade (I1), Proposições 1 e 2, pelo subagente]. Kaplan, Shamir & Tarjan: NÃO LIDO (SIAM 403, página dos autores 404, HAL negado). 5 buscas, 2 delas do revisor |
| §5b e §5z5 o subproblema das ruins cresce com n em G(n, p) | **coerente com o conhecido** (só resumo) | Lee, Lee & Oum, *Rank-width of random graphs*, J. Graph Theory 70(3) (2012) 339–347: rank-width perto de n/3 com p constante; tree-width linear para p = c/n, c > 1 | [LIDO — abstract] |
| §5o e §5q o andador (programação dinâmica de conjunto independente nas ausentes) | **tema tratado (só resumo)** | Arnborg & Proskurowski, *Linear time algorithms for NP-hard problems restricted to partial k-trees*, Discrete Appl. Math. 23 (1989) 11–24: conjunto independente entre os problemas resolvidos em tempo linear em n e exponencial na largura. Hoede & Li (1994) citam o mesmo artigo para k-árvores | [LIDO — resumo de busca e registro bibliográfico] |
| §5s o misto (ramificar até a largura cair, depois programação dinâmica) | **tema tratado (só resumo)** | Kneis, Mölle, Richter & Rossmanith, SIAM J. Discrete Math. 23 (2009) 407–427 | [LIDO — resumo de busca do abstract da versão de conferência, WG 2005, e não da versão de periódico citada] |
| §5s o mesmo, para clique máximo, com cota de cores por fora e programação dinâmica no complemento por dentro | **peças conhecidas; a combinação não achada** | Levantamento próprio no anexo A de [[research/labs/clique-maximo-espacos/misto-precedencia-e-pior-caso-2026-11-13.md]]: Walteros & Buchanan (2020), Akiba & Iwata (2016), WeGotYouCovered (2019), Fomin, Gaspers, Saurabh & Stepanov (2009), Wang, Yu & Long (2024). Falta comparar o misto com MoMC e CliSAT | corpo lido em 7 fontes, pelo subagente; Kneis e outros e Fomin & Høie não abriram |
| §5t a corrida entre dois algoritmos, com orçamento que dobra | **tema tratado (só resumo)** | Luby, Sinclair & Zuckerman, *Optimal speedup of Las Vegas algorithms*, Inf. Process. Lett. 47 (1993) 173–180; Gomes & Selman, *Algorithm portfolios*, Artif. Intell. 126 (2001) 43–62 (portfólio intercalado num processador). **Nenhum dos dois é a corrida do §5t:** Luby e outros reiniciam um só algoritmo aleatório com uma sequência universal de prazos; Gomes e Selman intercalam algoritmos aleatórios, sem orçamento que dobra | [LIDO — Luby e outros: resumo, §1 e Teoremas 3, 5 e 7; Gomes e Selman: resumo, §1, §4 e §5; pelos subagentes] |
| §5z6 todo cordal tem vértice simplicial | conhecida, de memória | Dirac (1961) | não buscado; [relato: de memória, NÃO LIDO] |

**O que liga Rose, Tarjan e Lueker ao §5z6.** Para H cordal e uma aresta e = uv de H, as três frases dizem o mesmo:
1. e é o único atalho de um C4 em H;
2. H − e não é cordal;
3. N_H(u) ∩ N_H(v) não é clique.

A troca entre 2 e 3 é o Lema do §5l e o C4 u–a–v–b de lá. A troca entre 1 e 3 vale porque o C4 é u–a–v–b, com
a, b ∈ N(u) ∩ N(v) não vizinhos.

Então, se nenhuma aresta de H − G pudesse sair, toda aresta de preenchimento seria o único atalho de um C4, e
H seria uma triangulação mínima de G. Mas G é cordal e G ⊊ H, então o preenchimento vazio já basta, e H não é
mínima. Absurdo.

**Os pisos do §5c e do §5k também valem para o preenchimento mínimo.** Seja M − α(Γ) = τ(Γ), o tamanho da menor
cobertura por vértices de Γ (o grafo do §5d: vértices são as não-arestas de G, e uv ~ ab quando u–a–v–b é C4
induzido de G).

*Demonstração.* Seja F um preenchimento, isto é, G + F é cordal. Para cada C4 induzido u–a–v–b de G, G + F não
tem esse C4 sem atalho, então F contém uv ou ab. Logo F cobre toda aresta de Γ, e |F| ≥ τ(Γ). ∎

Junto com o §5d (com uma aresta por vez) e o §3 (que vale sem condição desde o §5z6): τ(Γ) ≤ mínimo de ruins ≤
preenchimento mínimo. O mecanismo é o da Proposição 2.1 de Cao e Sandeep, e a versão por emparelhamento (C4 de
vértices disjuntos) está em Fomin e Villanger, §7, P1, creditada a Kaplan, Shamir e Tarjan. A forma por cobertura,
τ(Γ), não apareceu nas buscas.

**Leitura** [juizo]:

- **A teoria desta nota já existe, quase toda desde 1994.** São de Hoede e Li:
  - a identidade do §1;
  - a versão de vértice;
  - a expansão por conjuntos de arestas, que é parente do §5d;
  - a soma de linhas de Pascal para grafos montados acrescentando vértices ligados a cliques.
  O "se e só se" do §2 é corolário de Rose, Tarjan e Lueker.
- **O que sobra como forma própria desta nota** é a ordem de Pascal **por arestas**, saindo de K_n, e o seu
  "se e só se" com cordal. Ela é uma releitura do que já se sabe, não um resultado novo de peso.
- **A prova do §5z6 é uma prova independente de um resultado conhecido.** Não é nova.
- **O que não foi achado** é sobre o número de ruins:
  - a cota pelo preenchimento (§3);
  - os pisos por C4 (§5c, §5k);
  - a medição em grande (§5b, §5z5);
  - a montagem do misto para clique máximo.
  As buscas foram poucas, então "não achado" é fraco. Para os pisos, o mecanismo é conhecido (Cao e Sandeep), e o
  texto de Kaplan, Shamir e Tarjan não foi achado aberto.
- **As peças algorítmicas do misto aparecem na literatura uma a uma:** o MCQ, a programação dinâmica por largura,
  ramificar até a largura cair, e a corrida com orçamento que dobra. Mas, menos o MCQ, só pelo resumo. Se houver
  algo novo, é a combinação e a calibração (§5u a §5z4), e isso pede comparação com resolvedores publicados antes
  de qualquer afirmação.

**Vãos de leitura (pendentes), depois da rodada de 2026-11-13 com subagentes:**
- a versão de periódico de Rose, Tarjan e Lueker (o relatório técnico de 1974 foi lido);
- Kaplan, Shamir e Tarjan (1999), para os pisos por C4: o PDF da SIAM deu 403, e é preciso outra via;
- Kneis e outros completo, Fomin e Høie, e Arnborg e Proskurowski completo.

Todos estão atrás de acesso pago ou de bloqueio do site. Fechados nesta rodada: Ibrahim, Chung e Mumford (a grade
tem uma cota trivial de uma diagonal por face), Luby e outros, Gomes e Selman, e o polítopo de Bergman e outros.

**Não conferido:** sem parecer de `revisor-critico`. As linhas "não achada" valem só pelas buscas descritas.

## 5z8. Item 22: o pior caso do misto, com os dois gastos da raiz ligados à pintura (2026-11-14)

Pedido do Guilherme ("Sim, item 22"). O relatório de pior caso
([[research/labs/clique-maximo-espacos/misto-precedencia-e-pior-caso-2026-11-13.md]]) mostrou que o C27 paga dois
termos de ordem |P|² num nó que o MCQ fecha quase de graça: o teto do teste de largura (`TETO`·|P|²) e o orçamento
da primeira rodada da corrida (max(256, |P|²)). Na família MV isso dá razão `35,70` contra o MCQ.

**A mudança.** Duas chaves novas em `experimentos/misto-andador-cores.js`, desligadas por padrão:
- `TETO_PINTA=c`: cada teste de largura gasta no máximo c vezes o custo da **pintura** daquele nó (tem precedência
  sobre `TETO`);
- `B1_PINTA=c`: a primeira rodada da corrida começa com orçamento c vezes a pintura (`B1_PISO` dá um piso; padrão 0).

A pintura é um gasto que o MCQ puro também faz no mesmo nó. Então os dois gastos passam a ser proporcionais a algo
que o MCQ já paga. A família MV entrou no script (`familias MV`).

**Chame de C31 = C27 + `B1_PINTA=4 TETO_PINTA=4`.**

**Medição 1: todas as famílias do script, 61 linhas** (`scratchpad/item22.sh`, `item22b.sh`, comparação por
`scratchpad/item22cmp.js`; prazo de 10 s; razão = custo do misto ÷ custo do MCQ):

| configuração | pior razão | onde | só o misto termina | estoura onde o C27 termina |
|---|--:|---|--:|--:|
| C27 | 35,70 | MV(26,19) | 7 | — |
| `B1_PINTA=1 TETO_PINTA=1` | 1,98 | complemento de C_200 | 0 | 9 |
| `B1_PINTA=1 TETO_PINTA=2` | 2,64 | MV(26,19) | 5 | 4 |
| `B1_PINTA=4 TETO_PINTA=3` | 3,48 | MV(26,19) | 7 | 1 |
| **C31: `B1_PINTA=4 TETO_PINTA=4`** | **4,33** | MV(26,19) | **7** | **0** |
| `B1_PINTA=1 TETO_PINTA=8` | 9,40 | MV(10,10) | 7 | 0 |

A família MV, linha a linha:

| grafo | n | custo MCQ | C27 (razão) | C31 (razão) |
|---|--:|--:|--:|--:|
| MV(10,10) | 101 | 1633 | 21887 (13,40) | 6457 (3,95) |
| MV(15,15) | 226 | 4973 | 103752 (20,86) | 19876 (4,00) |
| MV(20,20) | 401 | 11163 | 318067 (28,49) | 45364 (4,06) |
| MV(26,19) | 495 | 14317 | 511157 (35,70) | 61958 (4,33) |

**Leitura.**

- **É um botão, não um ganho de graça.** Com o teto em 1 vez a pintura, o pior caso cai para perto de 2, mas o
  teste da raiz não termina nas junções, e o misto perde as 7 linhas em que só ele terminava. Com 2, perde 2 dessas
  7. Com 3, mantém as 7, mas estoura numa linha em que o C27 e o MCQ terminam. Com 4, não perde nenhuma das 61.
- **No C31 a razão da MV do script cresce pouco com n:** `3,95`, `4,00`, `4,06`, `4,33`. No C27 ela ia de `13,40` a
  `35,70`.
- **O `4,33` não é o pior caso do C31.** É só a pior das 61 linhas. O revisor achou MV(40,10), com menos partes e
  partes maiores: n = 401, custo do MCQ 11563, custo do C31 55994, razão `4,84` (o coordenador rodou de novo
  `scratchpad/rev/atq.sh "mv:40,10,9"`). Em 10 minutos de busca ele não passou disso, e viu a razão cair para perto de
  1 quando as partes crescem mais e o teste deixa de passar [relato: revisor do item 22]. O que a conta sugere é um
  patamar perto de 1 + `TETO_PINTA`, e não um crescimento com n [hipotese].
- **O C31 contra o C27 nas 61 linhas:** melhor em 29, pior em 18, igual em 8. A maior piora é `1,78` vezes, em
  Paley P_29, um grafo pequeno (custo 6817 contra 3824).
- **Dos dois botões, o do teste é o que decide o pior caso.** Com `TETO_PINTA=4`, trocar `B1_PINTA` de 1 para 4 não
  muda o pior caso, mas melhora as junções (com 1, a junção de 14 C5 custa `2,51` vezes o C27) e piora menos linhas
  contra o C27 (18 em vez de 41). Então o `B1_PINTA` também importa.

**Medição 2: três sementes nas famílias do §5z4** (`scratchpad/item22c.sh`; C27 de `item16-C27-S*.txt`):

| semente | linhas | pior razão C27 | pior razão C31 | C31 melhor / pior / igual | só o misto termina (C27, C31) | maior piora |
|---|--:|--:|--:|---|---|--:|
| 0 | 36 | 1,98 | 1,95 | 21 / 8 / 3 | 7, 7 | 1,19 |
| 1 | 36 | 1,97 | 1,96 | 15 / 12 / 6 | 6, 6 | 1,10 |
| 2 | 35 | 1,98 | 1,97 | 17 / 10 / 5 | 6, 6 | 1,12 |

Na semente 2, uma linha estoura no C31 e termina no C27. O prazo é de relógio (10 s), então isso pode ser da
máquina [hipotese].

**Conferências.**
- `B1_PINTA=4 TETO_PINTA=4 node misto-andador-cores.js conferir`: `405537` execuções, todas iguais à força bruta.
- Sem as chaves, o script não mudou: os custos da semente 1 são iguais aos do item 16 (`item22c.sh`, "regressao").

**O que não está feito.**
- **A cota provada do relatório de pior caso vale para o C27, não para o C31.** Para o C31, a expectativa é uma
  cota sem o termo n² (os dois gastos agora são múltiplos da pintura) [hipotese]. Não foi provada.
- A busca adversarial contra o C31 foi curta (10 minutos, do revisor), e já passou do `4,33`. A MV foi montada para
  enganar o C27; o pior caso do C31 pode ser outro.
- Na tabela de três sementes, o C27 vem das saídas do item 16, e não de uma rodada nova. A regressão "sem as chaves
  nada muda" foi rodada na semente 1 pelo coordenador e em outras 40 linhas pelo revisor [relato: revisor do item 22].
- `B1_PINTA` só age no caminho do C27 (`KAPPA` > 0, sem `ADIADO`). Nos outros dois caminhos a corrida usa o orçamento
  antigo.
- DIMACS não foram medidos nesta rodada.
- Sem parecer de `revisor-critico`. O padrão do script continua sendo o C27.

## 5z9. Item 23: cota do C31 sem termo aditivo, busca adversarial e DIMACS (2026-11-17)

Pedido do Guilherme ("Sim, item 23"). Os trabalhos pesados foram feitos por subagentes: um opus fez a prova e a busca,
um sonnet mediu os DIMACS e um opus fez a revisão adversarial. O coordenador rodou de novo os números principais. Os
arquivos estão em `scratchpad/coord23/` desta sessão; a pasta é temporária, e os comandos e os números ficam aqui.

**Objeto.** O script `experimentos/misto-andador-cores.js` com o sha256 `e52f0cd2…99817ce`, impresso por
`node gera-instr.js`. C31 = C27 + `B1_PINTA=4 TETO_PINTA=4`.

**Cota (prova por leitura do código).** A hipótese é: C31 exato, sem relógio, n ≤ 512, andador exato. Sob ela, para
todo grafo, a prova afirmava:

  custo(misto C31) ≤ 20 · custo(MCQ)

Não sobra termo aditivo. A revisão abaixo corrigiu a constante para 22,82. O C27 tinha 501·MCQ + n² + 1600n (anexo C de
[[research/labs/clique-maximo-espacos/misto-precedencia-e-pior-caso-2026-11-13.md]]).

**Por que o n² sai.** Com `TETO_PINTA`, cada teste de largura gasta no máximo 4·pinta + m + t², sem passar pelo banco
(t = min(τ, m−1)). A corrida começa com orçamento 4·pinta. Cada rodada a mais só acontece se o MCQ da corrida já pagou
o dobro, então as rodadas extras cabem no próprio custo do MCQ naquele nó.

Lemas da prova:
- **herdados do anexo C:** mesma árvore e banco;
- **novos:**
  - piso da pintura (pinta ≥ 2m + F(m));
  - estouro do andador num passo;
  - nó de corrida ≤ (10 + δ + 4ρ) · C_M(u).

O pior caso da conta é m = 42, onde τ salta de 4 para 40: 10 + 4,80 + 4·1,29 = 19,96 (`node constantes.js`). Também
vale a variante 17·MCQ + n² + 1600n.

**Conferência por comando** (`node verifica.js`): 10.000 grafos aleatórios, de n = 6 a n = 90, nas três execuções da
tabela do relatório. Nenhum lema foi violado. O passo do teste chega a 0,998 da cota dele, então essa parte é justa. Um
nó de corrida chega a 9,5·C_M(u), e o estouro do andador usa no máximo 57% da cota dele [relato: subagente da prova].

**Busca adversarial** (razão = custo C31 ÷ custo MCQ):

| busca | maior razão | comando |
|---|--:|---|
| MV(40,10), referência do §5z8 | 4,84 | `node mv.js 40,10` |
| todos os 2.097.152 grafos rotulados de 7 vértices | 6,94 | `node exaustivo.js 7` |
| subida de encosta, n = 9 | 7,17 | `node subida.js 9 0.3 2 4000` |
| **LEQUE2(4x1,5x13; t = 41), n = 114** | **7,67** | `node leque2.js 4x1,5x13 41` |

O coordenador rodou de novo o LEQUE2 depois de regenerar a cópia do script atual (`node gera-instr.js`, mesmo sha256):
MCQ 40840, C31 313272, razão `7.6707`. O C27 no mesmo grafo dá `7.6795`
(`B1_PINTA=0 TETO_PINTA=0 node leque2.js 4x1,5x13 41`). Então esse pior caso não vem das chaves novas. Ele vem do
mecanismo "pinta, testa, o andador perde, o MCQ pinta de novo", repetido em cada filho.

**Leitura.**
- O pior caso medido (7,67; 7,70 na busca do revisor) fica bem abaixo da cota. A constante é grosseira. O subagente da prova palpita que a real
  fica entre 11 e 13 [hipotese].
- No LEQUE2 a razão não cresce com n. Com partes maiores, ela cai: `node leque2.js 5x17 41` dá `3.2095`, rodado pelo
  coordenador. O freio é o banco repartido por `RAMO`: cada filho da raiz recebe ⌊saldo/(i+1)⌋, e o teste aborta.
- Os grafos pequenos (n ≤ 9) já chegam perto de 7. Ali a razão alta é custo fixo sobre um MCQ minúsculo.

**DIMACS** (subagente sonnet, `scratchpad/coord23/dimacs/`, `node comparar.js`):

| instância | n | ω | MCQ | C27 (razão) | C31 (razão) |
|---|--:|--:|--:|--:|--:|
| brock200_2 | 200 | 12 | 1420604 | 2334508 (1,64) | 2308327 (1,62) |
| brock200_4 | 200 | 17 | 26757698 | 44828430 (1,68) | 44776553 (1,67) |
| p_hat300-1 | 300 | 8 | 574263 | 874388 (1,52) | 873689 (1,52) |
| p_hat300-2 | 300 | 25 | 71301612 | 138087592 (1,94) | 138083505 (1,94) |
| san200_0.7_1 | 200 | 30 | 6570581 | 12538088 (1,91) | 12536988 (1,91) |
| san200_0.9_1 | 200 | 70 | 139263543 | 273320729 (1,96) | 273319469 (1,96) |
| sanr200_0.7 | 200 | 18 | 101706950 | 169621334 (1,67) | 169312905 (1,66) |

`comparar.js` imprime "pior C27 1.96 pior C31 1.96 C31 melhor 7 pior 0 igual 0". O C31 é melhor nas 7, mas por muito
pouco. Os 7 ω batem com o MCQ.

**Revisão adversarial (subagente opus): SUSTENTA COM CORREÇÕES.** A forma da cota fica de pé: um fator constante do
MCQ, sem termo aditivo. A constante 20 não fica.

- **D1, que derruba o 20.** O Lema A dizia que, no `DOM` do andador, o gasto entre duas chamadas de `confere()` é no
  máximo 2. É falso. Em `andador-clique-maximo.js`, linha 159, uma entrada que morre no teste contra o vazio não chama
  `confere()`, e várias seguidas formam um bloco só.
  - O coordenador rodou de novo `node gera-gap.js` e `node dom-gap2.js 15 15` (em `coord23/rev-cota/`): "maior bloco
    entre dois confere() = 497", com uma cauda de 121 no fim do laço.
  - Esse caso ainda não passa da conta do relatório. O que cai é a *prova* da cota do estouro.
  - Correção provada: o andador gasta no máximo 2·b_r + ovA + 2 por rodada.
- **D2, folga.** Um teste que aprova estoura o orçamento em no máximo 1 (`node od-aprov.js`: 7924 e 5375 aprovados,
  maior estouro 1) [relato: revisor]. Isso baixa o δ nos nós de corrida.
- **D3, só texto.** O Lema T não cita o ramo `RAIZ_TETO`. O resultado não muda.

**A cota que fica provada, com D1 e D2** (`node constantes3.js`, rodado de novo pelo coordenador: "(c) max = 22.8145 em
m = 136"):

  **custo(misto C31) ≤ 22,82 · custo(MCQ)**

Um esboço mais fino daria 19,67 ("(d) max = 19.6687"). Ele depende de uma desigualdade sobre a tabela do andador que
ninguém provou [hipotese]. A variante com o banco passa de cerca de 17 para cerca de 20·MCQ + n² + 1600n, numa conta à
mão do revisor que não foi conferida.

O revisor também conferiu outros pontos e achou tudo certo [relato: revisor]:
- os números de linha;
- o Lema 1 com as chaves novas;
- o caminho `CEDO`;
- a ordem do andador igual à do teste;
- os Lemas P e C;
- a soma final;
- o verificador, que reproduziu a linha do relatório.

**Busca do revisor.**
- Maior razão: `7.7012`, numa subida a partir do LEQUE2 (n = 114, MCQ 40409, C31 311197). Reproduz com
  `node reroda.js melhor-leque2-4x1_5x13_41-13.json`, rodado de novo pelo coordenador.
- Subida a partir de MV(40,10): 4,91. União e junção com MV: no máximo 5,44.
- LEQUE3, um LEQUE2 com mais vértices para engordar o banco: no máximo 5,95 [relato: revisor].

**Pista aberta, a mais séria.** Em subidas com n ≥ 401 (MV(40,10) e a união com MV), algumas avaliações do C31 passaram
de 10 minutos. Com prazo de 15 s, o C31 estourou em 1, 2 e 5 grafos em que o MCQ terminava [relato: revisor]. Esses
grafos não foram guardados.

Pode ser uma de duas coisas:
- razão alta (e então a cota tem um furo);
- tempo gasto em trabalho que o contador de custo não cobre (e então a cota fala do contador, e não do tempo).

Nenhuma das duas foi medida.

**Decisão sobre o padrão: o C27 continua sendo o padrão do script, por enquanto.**
- O C31 tem cota provada (22,82·MCQ, contra 501·MCQ + n² + 1600n do C27), empata nos DIMACS e é muito melhor na MV.
- Mas a pista acima é justamente o tipo de caso que um padrão não pode ter: estourar onde o MCQ termina.
- Com o item 24 resolvido, o C31 vira o padrão. O C31 continua disponível com `B1_PINTA=4 TETO_PINTA=4`.

**O que não está feito.**
- A busca não cobriu nós profundos, subida a partir de MV(40,10), junções de MV com outras famílias, nem n > 240.
- A constante 22,82 não é justa, e o 19,67 do esboço fino não foi provado.
- A pista dos estouros de tempo com n ≥ 401 (item 24).
- A cota depende da correção do andador e do Lema 1 do anexo C, que não foram reprovados aqui.
- Sem parecer formal de `revisor-critico` pelo fluxo de tarefa.

## 5z10. Item 24: os estouros do C31 com n ≥ 401 não eram furo da cota (2026-11-17)

Pedido do Guilherme ("Sim, item 24"). O trabalho pesado foi feito por um subagente opus, e o coordenador rodou de novo os
números. Arquivos em `scratchpad/coord24/` desta sessão.

**A pergunta.** No §5z9, nas subidas com n ≥ 401, o C31 passava do prazo de 15 s em grafos em que o MCQ terminava. Havia
três explicações possíveis:
- (a) razão de custo alta, que seria um furo na cota;
- (b) trabalho que o contador de custo não cobre;
- (c) outra coisa.

**O que foi feito.** O subagente fez o seguinte [relato: subagente do item 24]:
- repetiu as subidas (`TEMPO_MS=15000 node salva3.js mv 40,10 11 420 6`, a semente 12 e
  `uniaomv "40,10;60;0.5" 16 420`) e guardou os 13 grafos em que o C31 estourava e o MCQ terminava (`est-*.json`);
- guardou mais 2 grafos que travavam sem prazo (`trava-*.json`);
- mediu tudo sem prazo (`node mede.js <grafo>`; tabela por `node tabela.js`).

**Resultado: é (c).** Nos 13 grafos `est-*` da tabela que o coordenador imprimiu com `node tabela.js`:

| | faixa |
|---|---|
| razão de custo C31 ÷ MCQ | 2,0567 a 2,1309 |
| razão de tempo | 1,60 a 2,17 |
| nós do C31 ÷ nós do MCQ | iguais, ±10 nós |
| custo do teste de largura ÷ custo do MCQ inteiro | 1,057 a 1,131 |

Nos 2 grafos que travavam, o próprio MCQ já leva minutos: 252 s e 529 s [relato: subagente do item 24].

Os 13 grafos não são 13 casos independentes. São o resíduo de uma busca que **maximiza** a razão, então "caros para o
MCQ" vale por construção. Além disso, os 4 grafos `est-uniaomv-…-16-{1..4}` são quase o mesmo grafo (razão 2,0762 a
2,0764). Na prática, são cerca de 8 casos distintos [relato: revisor do item 24].

A razão de **tempo** depende da carga da máquina. O subagente rodou 6 processos juntos e mediu de 1,60 a 2,17. O
revisor rodou com menos carga e mediu 2,84 e 2,62 em dois desses grafos [relato: revisor do item 24]. Mesmo assim fica
longe de 22,8145.

**Leitura.**
- A busca sorteia grafos em que o MCQ é caro. Neles, o C31 percorre a mesma árvore e paga em todo nó um teste de largura
  que reprova. Isso dá C31 ≈ MCQ + teste ≈ 2·MCQ, o mesmo patamar dos DIMACS (1,96 no §5z9). Com prazo de 15 s, ele
  estoura quando o MCQ passa de uns 7 a 8 s, mas esse limite depende do relógio.
- Não é furo da cota: 2,13 está longe de 22,8145.
- Não é trabalho escondido: o perfil de CPU (`node --cpu-prof`) põe uns 3 a 5% do tempo fora do contador [relato:
  subagente do item 24].
- Não parece ser coisa do C31. A evidência é de um grafo só. O coordenador rodou de novo o grafo `est-uniaomv-40_10_60_0.5-16-1.json` com `node mede.js`:
  - C31: custo 438634775, contra MCQ 211267451, razão `2.0762`;
  - com `B1_PINTA=0 TETO_PINTA=0` (o C27): o mesmo custo, 438634775.
- O defeito estava na busca. Prazo de relógio não separa (a) de (c). Uma busca futura deve limitar por custo, por exemplo
  23·custo(MCQ). Aí um estouro vira contraexemplo de verdade [juizo].

**Decisão: o C31 é o padrão do script desde 2026-11-17.** O item 24 era a única condição que faltava (§5z9).
- `PERFIL=C27` volta ao C27.
- `PERFIL=antigo` continua voltando aos padrões de antes do §5z3.
- Conferido pelo coordenador:
  - `node misto-andador-cores.js familias MV` dá 6457 em MV(10,10), o número do C31 no §5z8;
  - `PERFIL=C27 node misto-andador-cores.js familias MV` dá 21887, o do C27;
  - `node misto-andador-cores.js conferir`, no padrão novo: "405537 execucoes em 36867 grafos … todas = forca bruta".
- Os comandos de regeneração do §5z4 ao §5z8, e os do relatório de pior caso, agora precisam de `PERFIL=C27`. Há uma
  nota datada no começo do §5z4 e no relatório.
- **O C31 não ganha em todo lugar.** Em `amostra "30:0.5:20"`, o C31 custa 2926 e o C27 custa 2270 (`node
  misto-andador-cores.js amostra "30:0.5:20"` e o mesmo com `PERFIL=C27`). São cerca de 29% a mais. É o mesmo
  padrão das 18 linhas do §5z8 em que o C31 perde para o C27. O padrão foi escolhido pelo pior caso, não pela média.

**O que não está feito.**
- O custo do misto em grafos difíceis para o MCQ continua em cerca de 2 vezes o MCQ. O teste de largura que reprova em
  todo nó é o gasto a cortar, e a cota não fala disso.
- Sem parecer formal de `revisor-critico` pelo fluxo de tarefa.

## 5z11. Item 25: o teste de largura para cedo, e espaça depois de reprovar (C32) (2026-11-17)

Pedido do Guilherme ("Sim, item 25"). Os trabalhos pesados foram feitos por subagentes: um opus propôs e mediu as
regras, e outro opus fez a revisão adversarial. O coordenador rodou de novo os números principais. Os arquivos estão
em `scratchpad/coord25/` desta sessão.

**O que o custo do teste é de fato.** No §5z10 o teste parecia "reprovar em todo nó". Medido, quase todo o gasto vem
de testes com τ = 40 que **param no orçamento**: gastam o crédito inteiro do banco e ainda pagam o estouro do último
passo, de até m + 1600. No est-mv-11-1, isso é 280901209 de 280945014; no p_hat300-2, 92,9% (`MEDE_LACO=1 node
mede.js`) [relato: subagente do item 25]. Em 65.365 testes cujo pai reprovou, só 4 aprovaram (`node mono.js`)
[relato: subagente do item 25].

**Duas chaves novas** em `experimentos/misto-andador-cores.js`:
- **`PARA=1`.** O teste para assim que não pode mais aprovar. Há três cortes:
  - o orçamento é menor que o mínimo que aprovar custa, que é m−1 passos;
  - o orçamento já estourou e ainda faltam 2 ou mais vértices;
  - o preenchimento não cabe.

  A resposta do teste é a mesma, mas ele custa no máximo o orçamento + UK.
- **`RECUO=J`.** A cada teste que não aprova num caminho, o intervalo até o próximo teste nesse caminho dobra, até
  2^J. Esta regra pode pular um teste que aprovaria.

**C32 = C31 + `PARA=1 RECUO=2`. É o padrão do script desde 2026-11-17.** `PERFIL=C31` e `PERFIL=C27` voltam aos
perfis anteriores.

**Medições.**

| grafo | MCQ | C31 | C31 + `PARA` | C32 | comando |
|---|--:|--:|--:|--:|---|
| est-uniaomv-…-16-1 (n = 461) | 211267451 | 438634775 (2,08) | 396571913 (1,88) | 216656349 (**1,03**) | `node mede.js` em coord25 |
| p_hat300-2 | 71301612 | 138083505 (1,94) | — | 91619276 (**1,28**) | idem |

Pior razão contra o MCQ nos 4 grafos `est-*` mais os 7 DIMACS: C31 2,131; `PARA` 1,954; C32 1,558 [relato: subagente
do item 25, `varre.sh` e `tabela.js`].

Todas as famílias do script, 61 linhas, prazo de 10 s (`compara.js`) [relato: subagente do item 25]:

| perfil | pior razão | melhor que o C31 | pior que o C31 | estouro novo |
|---|--:|--:|--:|--:|
| `PARA` | 4,3068 | 22 | 0 | 0 |
| C32 | — | 23 | 1 | 0 |

A linha em que o C32 perde é a JK8 t=4. Lá o C32 custa 1,83 vezes o C31, e ainda assim muito menos que o MCQ: sem
prazo, 54,6 M contra 31,3 M do C31 e 485,8 M do MCQ.

Conferido pelo coordenador:
- `PERFIL=C31 node misto-andador-cores.js familias MV` dá 6457 em MV(10,10), o número do §5z8;
- `PERFIL=C27` dá 21887;
- o C32 dá 6339 em MV(10,10) e 61661 em MV(26,19);
- em `amostra "30:0.5:20"`, o C32 custa 1991, contra 2926 do C31 e 2270 do C27. O C32 desfaz a perda do C31 contra o
  C27 apontada no §5z10.

**Regras rejeitadas** [relato: subagente do item 25]. Pioras de 93 a 888 vezes o C31, e estouros onde o C31 terminava:
- `KAPPA` < 1;
- teto que decai com a profundidade.

As junções JB, JC e JK precisam do crédito do banco para aprovar perto da raiz. Já "pular quando o pai reprovou por
muito" nunca disparou.

**Cota.** A cota de 22,8145·MCQ, sem termo aditivo, continua valendo [relato: subagente e revisor do item 25].
- Muda só o Lema T: teste(x) ≤ max(0, lim) + UK, e um nó que não testa paga 0 de teste.
- O nó sem corrida cai de 9,80 para 5,143.
- O nó de corrida, onde mora o 22,8145, não muda: ali o teste aprovou, e nenhuma das chaves toca em teste que aprova.
- O Lema 1 vale para qualquer conjunto de nós que correm.

Nenhuma regra que só mexe em teste que não aprova consegue baixar o 22,8145.

**Revisão adversarial (opus): APROVA COM CORREÇÕES.**
- **D1, defeito real.** Com `CORTA_FIM=1`, o primeiro corte da `PARA` cortava testes que aprovariam (`env CORTA_FIM=1
  node ver-para.js 4000 7`: 5965 divergências em 51363 casos) [relato: revisor]. O laço aprova em resta = τ+1 sem olhar
  o orçamento. Corrigido no script: com `CORTA_FIM`, o mínimo é m−τ−2 passos, e o corte só age com m > τ+1. No C32
  (`CORTA_FIM` desligado) eram 0 divergências.
- **D2.** O estouro é + UK, e não + 1. Com `PESO_K=1` chega a 2. Comentário corrigido.
- **D3.** As chaves mudam o saldo do banco que irmãos e filhos recebem, e por isso podem mudar quais nós correm. Em 103
  de 3000 grafos o número de corridas mudou, e a `PARA` sozinha chegou a 1,1241 vezes o C31 (`node busca-p.js 3000 6
  60`) [relato: revisor]. Isso não quebra a cota. Comentário corrigido.
- **Busca do revisor** em grafos "camadas", feitos para empurrar o nó estreito para a profundidade em que o `RECUO`
  pula, e em 300 aleatórios. Nenhum caso muito pior que o C31: C32 ÷ C31 ficou entre 0,093 e 1,001. Nenhum acima da
  cota. As versões grandes estouraram o prazo e ficaram inconclusivas [relato: revisor].

**Correção do resultado.** O coordenador rodou de novo:
- `node misto-andador-cores.js conferir`, no padrão C32 já com a correção D1: "405537 execucoes em 36867 grafos … todas
  = forca bruta". As corridas deram 76157 vencidas pelo andador e 34255 pelo MCQ, os mesmos números que o revisor teve
  sem a correção. Com `CORTA_FIM` desligado, a correção não muda nada.
- `CORTA_FIM=1 node misto-andador-cores.js conferir`: também "todas = forca bruta".

**O que não está feito.**
- O pior caso conhecido contra o MCQ continua o LEQUE2, com 7,70. Ele não depende do teste que reprova, e as chaves
  não o mexem.
- O `RECUO` não é "nunca pior" que o C31: a JK8 t=4 fica em 1,83 vezes o C31.
- A constante foi reimpressa pelo coordenador (`node constantes3.js`: "(c) max = 22.8145 em m = 136"), mas a
  montagem dela não foi refeita com o Lema T novo. Aqui vale a leitura dos dois subagentes.
- Sem parecer formal de `revisor-critico` pelo fluxo de tarefa.

## 5z12. Item 26: o LEQUE2 era um corte feito tarde; com o MCQ antes na corrida, a cota cai para 5,2035 (C33) (2026-11-18)

Pedido do Guilherme ("Sim, item 26"). Os trabalhos pesados foram feitos por subagentes: um opus propôs e mediu, e outro
opus fez a revisão adversarial. O coordenador rodou de novo os números principais. Os arquivos estão em
`scratchpad/coord26/` desta sessão.

**O mecanismo.** No LEQUE2(4x1,5x13; t = 41), o MCQ fecha cada filho da raiz no 1º corte do laço:
tam + maior cor ≤ recorde. O misto fazia esse mesmo corte só **depois** do teste de largura e da corrida.

Por filho, o misto gastava, em múltiplos da pintura p = 833 [relato: subagente do item 26, `node mede.js
leque2:4x1,5x13:41`]:

| parcela | custo |
|---|--:|
| pintura | 1p |
| teste | 3,01p |
| andador | 4,00p |
| MCQ da corrida (só uma pintura de novo) | 1p |
| **total** | **≈ 9p** |

**Três chaves novas** em `experimentos/misto-andador-cores.js`, mais uma antiga:
- **`PODA=1`:** faz o 1º corte do MCQ logo depois da pintura. Usa a mesma desigualdade (com empate) e o mesmo recorde.
  Com tam = 0 nunca corta.
- **`REUSA=1`:** a corrida entrega ao MCQ a pintura já feita no nó.
- **`ORDEM=MA`** (já existia): na corrida, o MCQ roda antes do andador em cada rodada.
- **`ADAPTA=1`:** a corrida começa pelo lado que venceu a anterior. Ficou desligada, porque não mexe na cota.

**C33 = C32 + `PODA=1 REUSA=1 ORDEM=MA`. É o padrão do script desde 2026-11-18.** `PERFIL=C32`, `C31` e `C27` voltam
aos perfis anteriores.

**Medições do coordenador.** Comando `node mede.js` em coord26 [o coordenador rodou de novo]:

| grafo | MCQ | C32 | C32 + `PODA` | C33 |
|---|--:|--:|--:|--:|
| LEQUE2(4x1,5x13; 41) | 40840 | 313272 (7,67) | 46392 (**1,14**) | 47115 (1,15) |
| K_400 | 10987800 | 162000 (0,015) | — | 563375 (0,051) |
| aleat(60; 0,08), subida do revisor | 1364 | — | — | 6258 (**4,588**) |

Pelo script do repositório, já com o padrão novo, o coordenador rodou `node misto-andador-cores.js familias MV`:
- MV(10,10) dá 6531;
- MV(26,19) dá 62509, contra MCQ 14317: razão 4,366.

Os perfis antigos ficaram iguais (`PERFIL=C32`, `C31`, `C27` em MV(10,10)):

| perfil | MV(10,10) |
|---|--:|
| C32 | 6339 |
| C31 | 6457 |
| C27 | 21887 |

**Medições do subagente** [relato: subagente do item 26]:
- **Os 11 grafos de comparação** (4 `est-*` e 7 DIMACS): com `PODA`, todos melhoram, e o pior vai de 1,558 para 1,459.
- **As 61 linhas das famílias:** `PODA` melhora 29 linhas e não piora nenhuma.
- **O `ORDEM=MA`** piora de 38 a 44 linhas contra o C32. São junções em que o misto já custa muito menos que o MCQ.

**Cota** (`node constantes4.js`, rodado de novo pelo coordenador):

| perfil | cota (× MCQ) |
|---|--:|
| C32 | 22,8145 |
| C32 + `PODA` | 21,2918 |
| C32 + `PODA` + `REUSA` | 20,3604 |
| C32 + `ORDEM=MA` | 6,4536 |
| **C33** | **5,2035** (m = 136) |

Nenhuma tem termo aditivo. O MA derruba a cota porque o andador só roda depois que o MCQ já gastou o orçamento da
rodada. Com isso, o gasto do andador fica limitado pelo do MCQ naquele nó, e some a parcela "4p + estouro sem
pagador" do AM.

**Revisão adversarial (opus): APROVA COM CORREÇÕES** [relato: revisor do item 26].

O que resistiu:
- A `PODA` está correta.
- O Lema 1 vale com as três chaves.
- "O andador só roda depois que o MCQ gastou b_r" vale na 1ª rodada, na última e quando o andador vence.
- Nada fica sem cobrar com o `REUSA`.
- Uma conta independente, rodada a rodada, dá máximo de 5,1624 (`node rev/cota-indep.js`).
- `conferir` com as chaves: todas iguais à força bruta.
- Verificador por nó com sementes novas: 0 violações.

Correções:
- **R1.** O C33 chega a **3,4776 vezes o C32** no K_400, e não 2,09 como o relatório dizia. É um grafo em que os dois
  ficam muito abaixo do MCQ: 0,051 e 0,015, na tabela acima. A causa é que, com MA, o MCQ gasta cerca de 4,96p antes
  de o andador vencer.
- **R2.** A maior razão contra o MCQ achada é **4,588**, e não 4,1252. O grafo é esparso, e o custo vem do teste de
  largura, não da corrida. Fica abaixo da cota de 5,2035.
- **R3.** Cosmética: a forma do estouro do andador é 2b1 + ovA + 2. O `constantes4.js` já usava o + 2.

**Decisão [juizo].** O critério do autor é o pior caso. O C33 baixa a cota provada de 22,8145 para 5,2035 vezes o MCQ,
e o pior caso conhecido de cerca de 7,7 para 4,588. O preço são pioras de até 3,48 vezes contra o C32 em grafos onde os
dois já ficam muito abaixo do MCQ. A alternativa sem nenhuma piora contra o C32 seria `PODA=1 REUSA=1`, com cota de
20,3604. Fica disponível com `PERFIL=C32 PODA=1 REUSA=1`.

**Correção do resultado.** O coordenador rodou de novo `node misto-andador-cores.js conferir` no padrão C33: "405537
execucoes em 36867 grafos … todas = forca bruta". As corridas deram 338 vencidas pelo andador, 108841 pelo MCQ e 57
dobras, as mesmas contagens que o revisor teve. Com `PERFIL=C32`, as contagens são as do §5z11 (76157 / 34255), então o
C32 não mudou.

**O que não está feito.**
- A distância entre 4,588 (o pior achado) e 5,2035 (a cota).
- A hipótese de que cerca de 5 é o piso de qualquer misto dessa forma, com `TETO_PINTA=4`, não foi provada [hipotese].
- As famílias rodaram com prazo de relógio e a máquina carregada.
- Sem parecer formal de `revisor-critico` pelo fluxo de tarefa.

## 5z13. Item 27: a cota do C33 desce para 5, e uma família chega a 4,966 (2026-11-18)

> **Nota de 2026-11-21 (§5z14):** o domínio do script é n ≤ 511, e não 512 (`cheio(512)` quebra). No domínio real
> o teto desta seção é 4,9845334, e não 4,9845633; a cota de 5 para todo n não muda.

Pedido do Guilherme ("Sim, item 27"). Os trabalhos pesados foram feitos por subagentes: um opus fez a cota e a família,
e outro opus fez a revisão adversarial. O coordenador rodou de novo os números principais. Os arquivos estão em
`scratchpad/coord27/` desta sessão.

**De onde vinha o 5,2035.** O grafo de 4,588 do §5z12 tem quase todo o custo na raiz. Lá a pintura vale p = 1182, o
teste custa 4p + 1 sem aprovar e o laço custa m + 1, o que dá razão 4,805 só na raiz [relato: subagente do item 27,
`node nos.js`]. As desigualdades "teste ≤ 4p + 1" e "laço ≥ m + 1" são justas. O que punha a cota acima de 5 era só o
termo 2·b_r da correção D1 do §5z9, no estouro do andador.

**Lema D1' (prova por leitura do código).** Numa rodada, o andador gasta no máximo 1,5·b_r + ovA + 2,5. A prova tem
três passos:
1. As entradas de `tab_v` que o `DOM` percorre sem chamar `confere()` são folhas distintas da árvore de chamadas de
   `gera`. Cada chamada custa 1.
2. Numa árvore com no máximo 2 filhos por nó, chamadas ≥ 2·folhas − 1. Isso vale mesmo quando o 2º filho é
   condicional, como no código.
3. Logo |tab_v| ≤ (b_r + 1)/2.

O lema vale com o andador em `cota: 0`, que é o modo da corrida do C33 [relato: revisor do item 27].

**A cota nova.** Com o D1', os casos de corrida caem de 5,16243 para 4,76253. A conta é `node rev/cota-m.js 8192`,
rodada de novo pelo coordenador, em m = 136. O nó sem corrida passa a mandar:

  **custo(C33) ≤ 5 · custo(MCQ)**, sem termo aditivo.

O 5 é o supremo de 1 + (4p+1)/(p+m+1), e não é atingido. No domínio do script (n ≤ 512), a pintura é limitada, e o teto
explícito é **4,9845633** ("teto dominio: … razao=4.9845633", mesmo comando). Em m > 512, os casos de corrida ficam em
no máximo 4,29166 (mesmo comando).

**A família de baixo.** A família YPE(L, w, x) tem três partes:
- um independente Y grande;
- um bloco X cujas ausentes são a potência w de um caminho;
- uma espia.

A raiz paga o teste inteiro, 4p + 1, sem aprovar, e o MCQ visita um único filho barato.

| n | 64 | 128 | 256 | 384 | 511 |
|---|---|---|---|---|---|
| YPE, razão | 4,7647 | 4,8874 | 4,9422 | 4,9580 | 4,9651 |

A tabela vem de `node varre2.js n 39` [relato: subagente do item 27]. O coordenador rodou de novo o ponto n = 511
(`node fam2.js 355 39 155 g/ype-355-39-155.json` e depois `node nos.js g/ype-355-39-155.json`): MCQ 68285, C33
339043, razão 4.9651. O revisor rodou os quatro grafos pelo script do repositório (em DIMACS), e os custos bateram
exatamente.

**Maior razão achada: 4,96559.** O revisor achou com a YPE(354, 39, 156) de índices trocados: X com os índices baixos,
Y com os altos. O coordenador rodou de novo pelo script do repositório:

```
node rev/xprim.js 354 39 156 g/xprim-354-39-156.json
node rev/todimacs.js g/xprim-354-39-156.json g/xprim-354-39-156.dimacs
TEMPO_MS=1000000000 node <repo>/misto-andador-cores.js familias DIMACS g/xprim-354-39-156.dimacs
```

Resultado: MCQ 69230, C33 343768, ω = 6, razão 4,96559. Só a ordem dos índices já muda a razão.

Fora do domínio (n > 512), numa cópia com as tabelas aumentadas, a YPE sobe até 4,9725 em n = 1024 e cai depois: 4,9383
em n = 4096 [relato: subagente do item 27]. Com τ = 40 fixo, pagar 4p com n grande exige muitas classes de cor, e o
clique que fecha a raiz fica caro.

**Revisão adversarial (opus): APROVA COM CORREÇÕES** [relato: revisor do item 27].
- O D1' e a conta resistiram. O revisor refez a conta de forma independente: 0 diferenças contra `constantes4.js` em
  m ≤ 512.
- **Correção 1.** A conferência empírica do D1' não testa o limite: `node dom-run.js 13 13` imprime "pior K/((b+1)/2)
  = 0.0000". O lema se apoia só na leitura do código.
- **Correção 2.** O relatório dava o teto como 4,98457. O comando imprime 4.98456, e o valor exato é 4,9845633.
- **Correção 3.** "Em n → ∞ a cota é 5" não tinha comando. Agora tem: `cota-m.js 8192`.

**Onde fica [juizo].**

| | valor |
|---|--:|
| pior caso achado (n ≤ 512) | 4,96559 |
| cota provada no domínio | 4,9845633 |
| cota provada para todo n | 5 (não atingido) |

O intervalo em aberto no domínio é [4,96559; 4,98456]. O patamar não fechou. Pela conta do revisor, a forma YPE não
deve passar de cerca de 4,972 [hipotese].

**O que falta.**
- Fechar o intervalo exige uma de duas coisas:
  - uma família com outro mecanismo, que pague o teste em mais de um nó;
  - ou uma prova que use o que a atual ignora: τ fixo, o custo do clique que fecha o nó, o `RECUO` e a repartição do
    banco.
- Sem parecer formal de `revisor-critico` pelo fluxo de tarefa.
- O script não mudou neste item.

## 5z14. Item 28: a cota do C33 desce para 4,9738939 em n ≤ 511, e o pior grafo chega a 4,9673388 (2026-11-21)

Pedido do Guilherme ("Sim, item 28"). Os trabalhos pesados foram feitos por subagentes: um opus fez a cota e a família,
e outro opus fez a revisão adversarial. O coordenador rodou de novo os números principais. Os arquivos estão em
`scratchpad/coord28/` desta sessão. O pior grafo foi copiado para o repositório.

**O domínio do script é n ≤ 511, e não 512.** Com n = 512, `cheio` quebra com `TypeError` porque `BIT[512]` não
existe [relato: subagente e revisor do item 28; o revisor rodou `familias DIMACS g/dois-512.dimacs`]. No domínio
real, o teto da §5z13 é 4,9845334, e não 4,9845633: `node cota28e.js 511 4.9739` imprime "teto antigo em n=511 …
4.9845334", rodado pelo coordenador.

**As duas coisas acontecem juntas num nó só.** No grafo K_29 ⊔ K_482, a raiz tem, ao mesmo tempo:
- pintura perto da máxima;
- teste que gasta tudo e reprova.

`node nos.js g/dois-511-29.json`, rodado pelo coordenador: pintura 131432, teste 525266, "razao do no 4.981". A razão
do grafo inteiro, porém, é baixa, porque o MCQ precisa achar um clique de 482 vértices [relato: subagente do item 28].

A cota justa tem de olhar a raiz junto com o que ela custa para fechar. Olhar um nó só não basta [juizo].

**Cota nova.** Para n ≤ 511, sem termo aditivo:

  **custo(C33) ≤ 4,9738939 · custo(MCQ)**

`node cota28e.js 511 4.9739`, rodado pelo coordenador, imprime "COTA28 = 4.9738939 … ALVO 4.9739 CERTIFICADO". O
pior ponto da conta é E = 157, K = 19, J = 1, p = 79846.

A prova usa seis lemas novos [relato: subagente do item 28]:
- **Q:** a pintura conta pares de vértices.
- **V:** limita o custo natural do teste pelo número E de vértices eliminados.
- **F:** se a raiz visita J filhos, o recorde é ≥ K − J e as subárvores custam ≥ L(K−J−1), da ordem de k³/6.
- **S1:** um nó que não é a raiz recebe no máximo dinheiro/(m+1) do banco.
- **S2:** nas subárvores, todo nó tem razão ≤ ρ̄ ≤ 4,93871.
- **S3:** conservação do banco, com K5' = 3,96250.

A prova também usa os lemas herdados: Lema 1, T', P e D1'.

A conferência por grafo (`verif28.js`) deu 0 violações em 38 grafos.

**Pior grafo achado: 4,9673388.** Veio de uma subida de encosta do revisor (semente 105, a partir do grafo de 4,9671420
do subagente). A subida não se repete igual, então o grafo está guardado em
`experimentos/grafos-pior-caso/c33-s105.dimacs`, com o sha256 `196dfac3…926f16aa`.

O coordenador rodou de novo a partir dessa pasta:

    TEMPO_MS=1000000000 node ../misto-andador-cores.js familias DIMACS c33-s105.dimacs

Resultado: MCQ 69777, C33 346606, ω = 5. A razão 346606 ÷ 69777 dá 4.9673388.

O subagente tentou pagar o teste inteiro em mais de um nó. Não dá: pelo Lema S1, os filhos da raiz recebem cerca de 1%
do dinheiro que precisariam [relato: subagente do item 28].

**Revisão adversarial (opus): APROVA COM CORREÇÕES** [relato: revisor do item 28].
- O revisor leu os seis lemas contra o código, e todos conferem.
- Ele refez a conta de forma independente, varrendo todos os J e K sem cortes (`node cota-indep.js 4.9739
  511,510,448,256`). O resultado foi 4,9738938, no mesmo ponto da conta.
- Nenhum grafo passou de 4,9739.
- As correções, que não mudam o número:
  - o "custo-base ≥ 7" está certo, mas pelo motivo errado: o 7 vem do laço, e não da pintura;
  - a condição de o andador não estourar (`RangeError`) não estava declarada entre as hipóteses;
  - a frase sobre "um nó de cada vez" estava forte demais, e foi reescrita acima.

**Onde fica [juizo].**

| | n ≤ 511 |
|---|--:|
| pior grafo achado | 4,9673388 |
| cota provada | 4,9738939 |
| distância | 0,0066 |

Patamar não fechado. Segundo o subagente, a folga está no Lema Q: no pior ponto da conta, ele soma três termos de
pintura que nenhuma família realiza ao mesmo tempo [hipotese].

**O que não está feito.**
- Fechar os 0,0066 que sobram.
- Os lemas herdados (Lema 1, T', P, D1') não foram reabertos nesta rodada.
- Sem parecer formal de `revisor-critico` pelo fluxo de tarefa.
- O script não mudou neste item.

## 5z15. Item 21: o misto contra resolvedores publicados (CliSAT, open-mcs) (2026-11-21)

Pedido do Guilherme ("Item 21", e "Sim, pode baixar"). A medição foi feita por um subagente sonnet, e o coordenador rodou
de novo os números principais. Um revisor sonnet aprovou com correções, já aplicadas aqui. Os arquivos estão em `scratchpad/coord21/` e `scratchpad/ext21/` desta sessão.

**O que foi baixado, com o aval do Guilherme.**
- `CliSAT_2025_05_21.exe`, de `github.com/psanse/CliSAT`, pasta `bin`. A licença é Unlicense. Tem 286720 bytes e
  sha256 `20bb631d…` (`ls -la`, `sha256sum`). O código-fonte não é publicado.
- O repositório `github.com/darrenstrash/open-mcs`, com MCQ, MCR e MCS em C++, licença GPL-3.0, 19 MB (`du -sh`).
  Compilou com o g++ 15, com duas mudanças: um `#include <time.h>` e o link `-static` [relato: subagente do item 21].
- O MoMC não tem código público. Não entrou na medição.

**Grafos.** Os 7 DIMACS do §5z9, mais o `c33-s105`, o LEQUE2, a MV(26,19) e o K_400. O ω bateu nos 6 resolvedores e nos
11 grafos (`node tabela.js`, sem "DISCORDA"). Cada par rodou uma vez só.

**Tempo, em segundos** (`node tabela.js` em coord21). Para o CliSAT, a soma é t_par + t_pp + t_search:

| grafo | CliSAT | open-mcs MCQ | open-mcs MCS | MCQ do script (JS) | C33 (JS) |
|---|--:|--:|--:|--:|--:|
| brock200_2 | 0,006 | 0,007 | 0,007 | 0,053 | 0,068 |
| brock200_4 | 0,039 | 0,108 | 0,078 | 0,968 | 1,144 |
| p_hat300-1 | 0,002 | 0,004 | 0,004 | 0,036 | 0,055 |
| p_hat300-2 | 0,006 | 0,025 | 0,010 | 2,905 | 3,644 |
| san200_0.7_1 | 0,001 | 0,006 | 0,004 | 0,239 | 0,285 |
| san200_0.9_1 | 0,003 | 0,563 | 0,146 | 2,626 | 3,326 |
| sanr200_0.7 | 0,092 | 0,331 | 0,181 | 3,302 | 4,008 |

A coluna do CliSAT é com ordem 1 e heurística 0, a melhor das duas configurações testadas.

**Uma comparação que não depende de linguagem, mas com ressalva.** O CliSAT conta "passos", que o `readme.txt` define
como "chamadas recursivas". O script conta nós. **Não são a mesma unidade.** O pré-processamento do CliSAT fica fora
da contagem: K_400, LEQUE2 e MV(26,19) dão 0 passos. Também não se sabe se a raiz conta.

O revisor fez uma calibração em grafos pequenos (`scratchpad/rev21/gen.js`) [relato: revisor do item 21]:

| grafo | passos do CliSAT | nós do script |
|---|--:|--:|
| C5 | 1 | 3 |
| G(30; 0,5) | 7 | 19 |
| G(60; 0,5) | 8 | 111 |
| G(100; 0,5) | 27 | 612 |

O open-mcs não conta nós.

| grafo | passos do CliSAT (ordem 1, heurística 0) | nós do MCQ do script | razão |
|---|--:|--:|--:|
| brock200_2 | 186 | 4091 | 22,0 |
| brock200_4 | 1591 | 61996 | 39,0 |
| p_hat300-1 | 68 | 1821 | 26,8 |
| p_hat300-2 | 62 | 89451 | 1442,8 |
| san200_0.7_1 | 52 | 10086 | 194,0 |
| san200_0.9_1 | 481 | 66269 | 137,8 |
| sanr200_0.7 | 3220 | 233803 | 72,6 |

As razões saem de `node -e` sobre a tabela. O coordenador rodou de novo o CliSAT em brock200_4: "w:17 … t_search: 0.034
#steps: 1591". O C33 tem praticamente os mesmos nós do MCQ do script: em brock200_4, 62001 contra 61996.

**Leitura [juizo].**
- **A busca do CliSAT é bem menor.** O CliSAT faz muito menos chamadas recursivas do que o MCQ do script visita nós,
  nos 7 DIMACS. A direção é firme. O tamanho exato da vantagem (22 a 1443 na tabela) não é medida comparável, por causa
  da ressalva acima. O misto não muda isso: ele percorre a mesma árvore e paga em cima dela, de 1,14 a 1,28 vezes o custo do
  MCQ (tabela do subagente). A cota provada (4,97·MCQ) compara o misto com o MCQ, e não com o estado da arte. O CliSAT
  corta muito mais cedo, com cotas do tipo MaxSAT sobre as cores.
- **A implementação também perde.** Para o algoritmo de mesmo nome, o MCQ do script leva de 4,7 a 10 vezes o tempo do MCQ do
  open-mcs em 5 dos 7 grafos. Em p_hat300-2 e san200_0.7_1 ele leva 116 e 40 vezes. Essa diferença grande sugere que
  as árvores não são iguais, por exemplo na ordem inicial dos vértices. Isso não foi conferido, porque o open-mcs não
  conta nós [hipotese].
- **Os 3 grafos de pior caso do misto (`c33-s105`, LEQUE2, MV) terminam em menos de 25 ms em todos os resolvedores, e o
  K_400 em até 44 ms.** Esses grafos foram feitos para enganar o misto
  contra o MCQ, e não são difíceis para ninguém.

**Consequência para o lab [juizo].** Nestes 7 DIMACS (n ≤ 300, uma rodada cada), o misto não compete com o CliSAT nem com
o open-mcs, e nada aqui sustenta uma afirmação de desempenho dele fora do lab. O que ele tem
de seu é a cota contra o próprio MCQ. Se o objetivo for competir, a base teria de trocar o MCQ por uma cota mais forte,
como a do CliSAT ou a do MoMC, e só depois voltar ao misto.

**O que não está feito.**
- Cada medição rodou uma vez só. O revisor repetiu quatro delas: passos, nós e custo saíram idênticos, e o tempo variou
  de 10 a 20%. Então razões de tempo abaixo de 1,3 estão dentro do ruído [relato: revisor do item 21].
- Os grafos são pequenos: os externos levam no máximo 0,6 s.
- Faltam as instâncias difíceis do CliSAT (a pasta `instances` do repositório), que não foram baixadas.
- Sem MoMC.

## 5z16. Item 29: o misto sobre uma base mais forte (MCS e cota infra-cromática) (2026-11-21)

Pedido do Guilherme ("Trocar a base"). A implementação e a medição foram feitas por um subagente opus. Outro opus fez a
revisão adversarial e aprovou com correções, que já estão aplicadas aqui. O coordenador rodou de novo um grafo. Os
arquivos estão em `scratchpad/coord29/` desta sessão. Nada do script do repositório mudou.

**O que foi implementado** (`bases.js`). As duas bases são conhecidas, não são ideias do autor. As descrições foram
escritas de memória, e os artigos estão NÃO LIDOS:
- **MCS** (Tomita e outros, 2010): ordem inicial por grau mínimo e recoloração (Re-NUMBER), em bitsets.
- **MCS + cota infra-cromática simples.** É da família MaxSAT de Li e Quan (2010) e de San Segundo e outros (2015).
  Um vértice que sobra e forma um trio inconsistente com duas classes não ramifica. Com trios disjuntos, clique ≤
  número de classes − número de trios.
- **O misto** (C33) foi posto em cima das duas, com chaves para ligar e desligar cada parte.

A cópia do MCQ e do C33 dentro de `bases.js` é fiel: `node confere-copia.js` deu "11 de 11 grafos com MCQ e C33 iguais
(nós e custo) ao script do repositório" [relato: subagente do item 29].

**Correção.**
- `node bases.js conferir`, com n ≤ 18: "968409 execucoes … 27 configuracoes: todas = forca bruta".
- A mesma coisa com n de 19 a 30: "954909 execucoes … todas = forca bruta".

O coordenador leu as duas linhas em `conferir.out` e `conferir2.out`. Esses testes quase não exercitam a cota infra: na
primeira rodada ela só tirou 117 vértices. Por isso o revisor testou a infra à parte [relato: revisor do item 29]:
- o invariante da pintura deu 0 falhas em 300000 casos densos (p de 0,6 a 0,95);
- num mutante de controle, o mesmo teste acusou 39 falhas, então ele pega erro de verdade;
- o resolvedor completo bateu com a força bruta em 21000 execuções densas.

**Medição** (`node tabela.js`; 14 grafos, cada um rodado uma vez; ω igual em todas as 11 configurações e no CliSAT):

| grafo | nós MCQ | nós MCS+infra | infra ÷ MCQ | misto sobre infra ÷ infra (custo) | infra ÷ CliSAT (tempo) |
|---|--:|--:|--:|--:|--:|
| brock200_2 | 4091 | 1868 | 0,457 | 1,585 | 13,0 |
| brock200_4 | 61996 | 19690 | 0,318 | 1,366 | 25,7 |
| brock200_1 | 852082 | 92748 | 0,109 | 1,764 | 18,2 |
| p_hat300-1 | 1821 | 977 | 0,537 | 1,665 | 20,9 |
| p_hat300-2 | 89451 | 1687 | 0,019 | 1,420 | 49,1 |
| p_hat300-3 | 29500361 | 159572 | 0,005 | 1,712 | 144,7 |
| san200_0.7_1 | 10086 | 8207 | 0,814 | **0,782** | 156,4 |
| san200_0.9_1 | 66269 | 71 | 0,001 | 1,314 | 5,1 |
| san400_0.7_1 | 201313 | 398856 | **1,981** | 1,434 | 944,8 |
| sanr200_0.7 | 233803 | 60328 | 0,258 | 1,685 | 32,0 |

No p_hat300-3, o MCQ do script leva 860 s e o MCS+infra leva 17 s (tabela 1).

O coordenador rodou de novo o san200_0.7_1 (`node roda.js san200_0.7_1 "infra:LARG=0"` e `"infra"`):
- a base sozinha visitou 8207 nós, com custo 2240368;
- o misto sobre ela visitou 1317 nós, com custo 1752168.

**Leitura [juizo].**
- **A base mais forte encolhe muito a árvore.** Em 9 dos 10 DIMACS da tabela, os nós caem de 0,814 até 0,001 dos do
  MCQ.
- **O san400_0.7_1 piora, mas não é bug.** A causa é a ordem inicial por grau mínimo. O próprio MCQ com essa ordem faz
  662743 nós, contra 201313 na ordem natural. Na ordem natural, o MCS faz 90174 nós e a infra faz 36079 [relato:
  revisor, `rev/ordem-roda.js`]. Na MV(26,19), o excesso também é todo da ordem, e não do Re-NUMBER.
- **O misto sobre a base forte perde em custo em 12 dos 14 grafos.** Ele custa de 1,24 a 1,79 vezes a base. Em tempo, 4
  grafos ficam abaixo de 1, mas o tempo variou até 1,6 vez entre rodadas [relato: revisor].
- **O andador vence poucas corridas.** Na maior parte dos grafos o misto só paga o teste de largura, que custa de 0,19 a
  0,44 do total.
- **O ganho no san200_0.7_1 é novo.** Sobre o MCQ, o C33 custa 1,27 vez mais nesse grafo (§5z15). Sobre a base forte, o
  misto corta a árvore de 8207 para 1317 nós. É o único DIMACS em que isso acontece. O mecanismo não foi estudado.
- **O CliSAT continua muito à frente.** A melhor base leva de 5,1 a 944,8 vezes o tempo dele nestes grafos. A distância
  parece vir de cotas MaxSAT mais completas, e não do andador [hipotese].

**Correções do revisor, já aplicadas.**
- "10 dos 14" era 9 dos 10 DIMACS.
- O mínimo contra os passos do CliSAT é 6,0, e não 8,2.
- O teste de largura custa a partir de 0,19 do total, e não de 0,27.
- O ganho no san200_0.7_1 não "já existia" sobre o MCQ.
- A culpa do Re-NUMBER na MV era falsa.

**O que não está feito.**
- Rodar as bases na ordem natural, que o revisor mediu ser melhor no san400.
- Entender por que o misto ganha no san200_0.7_1 sobre a base forte.
- Ler os artigos: Tomita 2010, Li e Quan 2010, San Segundo 2015. A autoria do IncMaxCLQ ficou sem conferir.
- Cada medição rodou uma vez só.

## 5z17. Item 30: ordem natural e o mecanismo do ganho no san200_0.7_1 (2026-11-21)

Pedido do Guilherme ("Sim, item 30"). O trabalho foi feito por um subagente opus, e a revisão adversarial por outro opus.
O revisor aprovou com correções, que já estão aplicadas aqui. O coordenador rodou de novo os números principais. Os
arquivos estão em `scratchpad/coord30/` (trabalho) e `scratchpad/rev30/` (revisão), desta sessão. Nada do script do
repositório mudou.

**Código.** `bases.js` do item 29 ganhou chaves novas, todas desligadas por padrão:
- `NAT=1`: pula a ordem inicial por grau mínimo, mas mantém o Re-NUMBER e a infra;
- `SEED` (best inicial), `REUSA=0` e `BANCO=0`;
- `CONTRA=1`, em `basesB.js`: mede, fora da conta, quanto a base pura gastaria na mesma subárvore de cada corrida;
- `MEMO=1`, em `rev30/basesM.js`, feito pelo revisor: guarda o resultado de cada conjunto P já resolvido e cobra pc(P)
  por consulta e por gravação.

As conferências contra a força bruta, todas lidas pelo coordenador:
- `node bases.js conferir`: "1936818 execucoes … 54 configuracoes: todas = forca bruta";
- `NMIN=19 NSPAN=12 NA=1500 node bases.js conferir`: "1909818 execucoes … todas = forca bruta";
- `node basesB.js conferir`: "2152020 execucoes … 60 configuracoes: todas = forca bruta";
- `node confM.js` (rev30): "430404 execucoes … 12 configuracoes: todas = forca bruta".

O revisor rodou `node --stack-size=65500 reg.js <11 grafos>`, que deu "77 de 77 iguais em todos os campos" contra o item
29. Com as chaves desligadas, o comportamento não muda [relato: revisor do item 30].

**A. Ordem natural (NAT) contra grau mínimo (GM).** A tabela está em `coord30/tabelaA.md` (`node tabela30.js A`).
O revisor recalculou os resumos direto dos `partes/A*.jsonl` (`node recA.js`) [relato: revisor do item 30].
- **Para a base**, a GM ganha em 9 grafos e a NAT em 4. A média geométrica de NAT ÷ GM é 1,468 (mcs) e 1,322 (infra).
  - A NAT ganha no san400_0.7_1 (0,166 na infra), na mv26-19 e, só pelo custo da própria ordem, no c33-s105 e no K400.
  - A GM ganha por muito no san200_0.9_1, no p_hat300-2 e no brock200_1.
  - O p_hat300-3 na NAT passou de 1200 s e não tem número [relato: subagente do item 30].
- **O misto perde em custo em 12 de 14 grafos (GM) e em 12 de 13 (NAT).** A conclusão do item 29 não muda.
- **No san200_0.7_1, o ganho some na NAT.** O coordenador rodou `node roda.js san200_0.7_1 "infra:LARG=0,NAT=1;infra:NAT=1"`
  e obteve 2737 e 2736 nós. Em `tabelaA.md`, os custos são 3645622 e 5570451: a razão misto ÷ base vai de 0,782 (GM)
  para 1,528 (NAT).

**B. De onde vem o ganho no san200_0.7_1 (infra, GM).** O coordenador rodou de novo
`node --stack-size=65500 mecB.js g/san200_0.7_1.dimacs infra 30`:
- a base sozinha faz 8207 nós, com custo 2240368;
- o misto faz 1317 nós, com custo 1752168;
- o andador vence 9 de 41 corridas, todas na profundidade 7;
- só 1 vitória melhora o best (de 16 para 17);
- ω = 30 sai da base, no último nó, nas duas execuções.

O andador nunca acha o clique grande. Semeando best = ω − 1, a base custa 75866 e o misto 111984. O revisor avisa, porém,
que esse teste não separa os mecanismos: com best = 29, qualquer busca do tipo poda essas subárvores [relato: revisor do
item 30].

Corrida a corrida, com `node --stack-size=65500 mecC.js g/san200_0.7_1.dimacs infra` (o arquivo
`C_san200_07_infra.json` foi lido pelo coordenador):
- nas 9 vitórias, o andador gasta `"custo":95223`;
- a base, na mesma subárvore, gastaria `"cCusto":968576`.

O saldo fecha exatamente: 873353 − 51294 − 333859 = 488200 = 2240368 − 1752168 (`B2.js`, "fecha 0") [relato:
subagente e revisor do item 30].

O revisor conferiu o contrafactual: mesmo best de entrada, estado restaurado e `igualSemContra` = true. Sem a corrida,
a trajetória é a da base, com os mesmos 8207 nós. Não há reordenação de ramos [relato: revisor do item 30].

**O ganho é, na maior parte, subproblema repetido (correção principal do revisor).** As 8 vitórias que não melhoram o
best são só 2 conjuntos P distintos, cada um 4 vezes, idênticos bit a bit (`repete.js`). Daí o revisor fez a base
memoizar P, sem andador. O coordenador rodou de novo, em rev30:

    node --stack-size=65500 basesM.js um ../coord30/g/san200_0.7_1.dimacs infra "LARG=0,MEMO=1"
    node --stack-size=65500 basesM.js um ../coord30/g/san200_0.7_1.dimacs infra "MEMO=1"

Os resultados (`tabM.out`):
- a base com memo faz 987 nós e custa 1178533, ou 0,526 da base. É mais barata que o misto (1752168);
- o misto com memo faz 1005 nós e custa 1519087: sobre a base com memo, ele volta a perder, 1,289;
- no mcs, a memo dá 0,536;
- no san400_0.7_1, a memo dá 0,781 e o misto sobre ela 1,706 (`tabMbig.out`);
- nos outros grafos, a memo quase não poda e custa de 1,004 a 1,131 vez a base.

Pela conta do revisor (`contas.js`), 663918 dos 873353 economizados vêm da 2ª à 4ª ocorrência de subproblemas
idênticos. Sem as repetições, o saldo do misto seria −175718. É aritmética, não execução [relato: revisor do item 30].

**Outras correções do revisor, já aplicadas.**
- A única vitória que melhora o best custa mais que a base: 30131 contra 18260 (`C_rev.json`).
- Nos 18 grafos G(200, p) com clique plantado (`node planta.js 200 p k s`), o efeito não aparece. O misto custa de 1,198 a
  1,629 vez a base na GM. Na NAT, só 9 deles rodaram, com 1,086 a 1,341 [relato: subagente e revisor do item 30].
- No plantado p0.7_k21_s1, ω = 22 porque o vértice 98 caiu adjacente aos 21 plantados (`node planta_chk.js 200 0.7 21 1`).
- O rótulo "custo da ordem GM igual (56 de 56)" de `tabela30.js` compara `custoTot`, e não `custoOrdem`.
- Defeito de ferramenta: o andador lê `CONTA_MF` quando é carregado. Se o `require` vier antes de `bases*.js`, o custo
  muda sem aviso: 48 de 70 contra 77 de 77 (`reg_errado_CONTA_MF.out`). Os scripts de coord30 carregam na ordem certa
  [relato: revisor do item 30].

**Leitura [juizo].**
- A ordem natural não salva o misto. Na média, ela piora a base e o misto.
- O único ganho do misto sobre uma base forte, no san200_0.7_1, vem quase todo de a base resolver de novo os mesmos
  subproblemas. Uma memo simples, sem andador, ganha mais. Com a memo, o misto volta a perder.
- Nada nestes itens dá ao andador um papel na base forte. O que o misto tem de seu continua sendo a cota contra o próprio
  MCQ (§5z14).
- Os P repetidos indicam simetria no san200_0.7_1, por exemplo vértices gêmeos. Isso não foi medido [hipotese].

**O que não está feito.**
- O p_hat300-3 na ordem natural.
- Outros grafos san (san200_0.7_2 etc.), que não estão no scratchpad.
- Medir os gêmeos do san200_0.7_1.
- H3: por que semear ω − 1 encarece a base em alguns grafos.
- Cada célula rodou uma vez. Nós e custo são determinísticos, e o tempo não entra em nenhuma conclusão.

## 5z18. Item 31: gêmeos locais e a poda pelo irmão (2026-11-22)

Pedido do Guilherme ("pode finalizar os itens"). O trabalho foi feito por um subagente opus, e a revisão adversarial por
outro opus. O revisor aprovou com correções, já aplicadas aqui. O coordenador rodou de novo os números principais. Os
arquivos estão em `scratchpad/coord31/` (trabalho) e `scratchpad/rev31/` (revisão), desta sessão. Nada do script do
repositório mudou.

**O san200_0.7_1 não tem simetria nenhuma.** O coordenador rodou `node simetria.js ../coord30/g/san200_0.7_1.dimacs`, e
a saída foi `"gemeosVerd":[]`, `"gemeosFalsos":[]`, `"paresDominancia":0`, `"wlClasses":200` e `"autTrivial":true`.
O 1-WL discreto certifica que o único automorfismo é a identidade. O revisor confirmou isso com outro código
(`sim2.js`), no san200_0.7_1 e no san400_0.7_1 [relato: revisor do item 31].

**Os P repetidos vêm de gêmeos falsos locais.** São dois vértices x e y, não adjacentes, que têm a mesma vizinhança
dentro dos candidatos C daquele ramo, mas não no grafo inteiro.
- Com `locais.js … 7`, 61 das 102 repetições na profundidade 7 são desse tipo. As outras 41 diferem em 2 a 4 vértices e
  não foram analisadas [relato: subagente; o revisor reproduziu byte a byte].
- No grafo inteiro, as vizinhanças de x e y diferem em 41 a 60 vértices [relato: subagente do item 31].
- Exemplo (`exemplo.out`): a busca ramifica 178, depois 127, e chega ao mesmo filho. A subárvore de 14 nós é refeita
  inteira.
- Que isso venha do gerador de Sanchis é hipótese. O gerador não foi lido [hipotese].

**Duas reduções exatas, sem andador** (`basesR.js` e `basesR2.js`):
- **RED (dominância global):** se N(u)∖{v} ⊆ N(v), depois de ramificar v tiram-se v e u de P.
- **IRM (poda pelo irmão):** se P∩N(u) ⊆ P∩N(v) para um irmão v já ramificado, u não ramifica. `IRM_K=1` compara só com
  o irmão anterior.

Exatidão:
- `confR.out` e `confR2.out`, lidos pelo coordenador: "908808 execucoes … 24 configuracoes: todas = forca bruta".
- Força bruta própria do revisor, com um Bron–Kerbosch conferido:
  - `forca_R2.out`: "204000 execucoes, 4000 grafos (n base 19..40 …), 51 configs: todas = BK proprio";
  - `forca2_R2.out`: "30600 execucoes, 600 grafos (n base 41..70 …) … todas = BK proprio".
- Dois mutantes quebrados de propósito falham logo, então o teste pega erro [relato: revisor do item 31].

**Números** (custo ÷ base infra sozinha, ordem GM). O coordenador rodou `basesR2.js um …/san200_0.7_1.dimacs infra`:
- a base: 8207 nós, custo 2240368;
- `LARG=0,IRM=1,IRM_K=1`: 763 nós, custo 1060508;
- `LARG=0,IRM=1`: 749 nós, custo 1146394.

O revisor mediu a sensibilidade à forma de cobrar o custo (`rev31/tabC14.out`). O modelo A é a cobrança do código. Os
modelos B, C e D acrescentam, um por vez: o popcount dos candidatos, |F_v| por teste e a cópia guardada de F_v.

| | IRM1, A | IRM1, C | IRM1, D | memo, A | memo, D |
|---|--:|--:|--:|--:|--:|
| san200_0.7_1 | 0,473 | 0,509 | 0,530 | 0,526 | 0,551 |
| san400_0.7_1 | 0,727 | 0,788 | 0,821 | 0,781 | 0,816 |
| média geométrica dos 14 | 0,934 | 0,977 | 1,009 | 0,989 | — |

As linhas de IRM1 estão em `tabC14.out`, lidas pelo coordenador. As de memo vêm de `M.jsonl` e da §5z17 [relato:
revisor do item 31].

- No san200_0.7_1, a IRM1 vence a memo em qualquer cobrança.
- No san400_0.7_1, com cobrança justa, é empate ou derrota.
- A média 0,934 vem quase toda dos 2 san: em 5 dos 14 grafos a razão é 1,000, e em 7 fica entre 1,009 e 1,024 [relato:
  revisor].
- A RED custa caro: a média é 2,699. Nos grafos sem gêmeos ela não tira nada, e nos grafos com gêmeos a pré-computação
  come o ganho [relato: subagente].
- Somar memo à IRM sempre piorou [relato: subagente].

**Fora da amostra.** O revisor gerou 13 grafos que ninguém tinha olhado: G(n,p), hamming, johnson e uma família de
gêmeos locais (`rev31/tabO.out`, lida pelo coordenador):
- média da IRM1 em 12 grafos: "A=1.006 … C=1.073";
- média da IRM completa: "A=1.142";
- no joh16-2-4, a memo dá 0,602 e a IRM não poda nada. Há P repetidos que não vêm de irmãos.

O `IRM_K=1` foi escolhido olhando o san200_0.7_1. Fora dos san, ele não ganha [juizo].

**H3, fechado.** No san200_0.9_1 e no K400, a base sem semente já faz ω+1 nós. Com best = ω−1 desde o início, T > 0 liga
o Re-NUMBER e a infra em todo nó, e eles não reduzem nós: o Re-NUMBER absorve 2 de 70 vértices no san200_0.9_1 e 0 de
398 no K400. Por isso o custo sobe de 127477 para 265978 e de 11148200 para 43068198 (`sh H3.sh`, reproduzido byte a
byte pelo revisor) [relato: subagente e revisor do item 31].

**Precedência, de memória e NÃO LIDO.** A RED é a regra de dominância de conjunto independente, aplicada no complemento:
Fomin–Grandoni–Kratsch, Akiba–Iwata 2016, KaMIS. A IRM parece dominância entre subproblemas, como uma memo por
inclusão. Nada disso é reivindicável sem leitura, e a suposição é que a regra já exista [juizo].

**Leitura [juizo].**
- A linha "andador / misto sobre base forte" se fecha aqui. O ganho do misto no san200_0.7_1 era subproblema repetido. Ele
  vem de gêmeos locais, e uma regra barata sem andador pega mais.
- Fora dos san, nem a memo nem a IRM ganham em média. O que o san tem de especial é a estrutura do gerador, não algo geral.
- Não abro item novo. As sobras estão abaixo, e nenhuma volta ao andador.

**O que não está feito.**
- A IRM1 sobre o misto C33.
- Uma versão local e barata da RED.
- Ler o gerador de Sanchis e a literatura de dominância (FGK, Akiba–Iwata).
- Os outros san (0.7_2, 0.9_2, 0.9_3), que não estão no scratchpad.
- O joh10-4-4, que estourou 180 s.

## 6. Próximos passos sugeridos

1. ~~Provar o "só se" do §2 para ciclos induzidos de comprimento ≥ 5.~~ Já estava feito no §5l (2026-11-09): o Lema
   de lá vale para ciclo induzido de qualquer comprimento ≥ 4, e a Proposição dá o "só se" para todo G. Visto em
   2026-11-12 (pedido do Guilherme, "Sim, item 1"); o item tinha ficado sem riscar. O que segue aberto é o "se"
   (cordal ⇒ existe ordem de Pascal), condicional a um resultado conhecido que não foi lido (§2, §5l). Fechado depois, no item 19 (§5z6).
2. ~~Medir, em grafos maiores, o número de ruins de uma completação cordal barata (por ordem de eliminação), e
   ver como ele cresce com n e p.~~ Feito no §5b (uma semente) e no §5z5 (grade n × p, três sementes): a fração
   boa cai com n, de forma compatível com potência, com expoente de −0,31 (p = 0.1) a −0,86 (p = 0.9) em n = 100..200, com o mesmo método em todo n.
3. ~~Ver se as arestas ruins também se encaixam em Pascal depois de uma volta de recursão (número de dois níveis).~~
   Feito no §5n.
4. ~~Dar à recursão do §5n um modo de usar a forma das ausentes (árvore, ciclo), que é onde ela explode sem
   precisar.~~ Feito no §5o (descascar) e no §5p (largura), hoje em [[research/labs/clique-maximo-espacos/forma-das-ausentes/forma-das-ausentes-2026-11-10.md]], e no §5q (andador de fronteira).
5. ~~Versão do andador do §5q só para o clique máximo: guardar o maior tamanho por estado, em vez do polinômio, e
   cortar estados que não podem ganhar.~~ Feito no §5r.
6. ~~Misto do §5r: em cada pedaço, medir a largura das ausentes e escolher entre o andador e o ramifica-e-corta com
   cores.~~ Feito no §5s.
7. ~~Critério de troca do §5s por custo esperado (estados do andador ≈ |P|·2^largura contra nós do MCQ, estimados
   pelas cores), e andador sem COTA quando a largura é pequena. Alvo: san200_0.9_1 e G(100; 0,95) sem perder a união.~~
   Feito no §5t, por corrida com orçamento em vez de estimativa.
8. ~~Apertar a corrida do §5t: contar o min-fill e os Map do andador no custo (para custo seguir tempo), dar ao
   andador só uma fração do orçamento, e não correr em pedaço pequeno (o piso |P|² domina em brock200_2).~~ Feito no
   §5u: o custo escondido era o teste de largura, e o banco o limita.
9. ~~Cobrar o termo n·τ² do banco do §5u só quando a raiz pode passar no teste (menor grau de A como filtro), para
   G(60; 0,5) não pagar 9 vezes o MCQ. E rodar de novo os DIMACS do §5u com a máquina livre.~~ Feito no §5v: tira o 9,18, mas perde a união; o §5u fica como padrão.
10. ~~Banco por ramo (cada filho recebe a sua parte do saldo) ou teste dos nós menores primeiro, para o misto ganhar
    em G(60; 0,5) sem deixar a união sem saldo (§5v).~~ Feito no §5w: o banco por ramo leva o 9,18 a 4,22 e mantém
    a união; o "nós menores primeiro" não foi testado.
11. ~~Calibrar a unidade de custo do teste de largura contra o tempo, como o §5u fez com o andador. No san200_0.9_1 o
    custo cai com `RAMO=1` e o tempo sobe (§5w).~~ Feito no §5x: o tempo estava em montar a tabela; com palavras de
    32 bits o custo segue o tempo, e o misto fica entre 1,63 e 2,72 vezes o tempo do MCQ nos DIMACS.
12. ~~Atacar o 4,22 de G(60; 0,5) e o 6,45 de G(100; 0,95), os piores custos do C16 que restam (§5w, §5x).~~ Feito
    no §5y: o MCQ que retoma e o teto do teste da raiz levam G(100; 0,95) a 1,95; G(60; 0,5) fica em 4,12.
13. ~~G(60; 0,5): os testes de largura dos filhos passam e custam caro. Um teste mais barato para quem passa (parar a
    eliminação quando restam ≤ τ+1 vértices, que dali em diante sempre aprova), ou corrida que não refaz o teste.~~
    Feito no §5z: teto c·|P|² em todo teste leva a 2,95 sem perda; o porteiro por preço leva a 1,52, mas perde a
    união t = 8 a 10.
14. ~~Juntar os dois do §5z: medir `TETO=1` com `PRECO_PULA` entre 1 e 2 em todos os alvos (o preço 1 não perde a
    união, pela medição do revisor), e, se não bastar, testar com limiar menor τ' quando |P| ≤ τ+1. Meta: G(60; 0,5)
    perto de 1,5 sem perder a união média.~~ Feito no §5z2: troca, não ganho; a meta não foi atingida.
15. ~~Com |P| ≤ τ+1, testar a largura com limiar menor τ' (por exemplo 8) e teto c·|P|²: o pedaço estreito passa
    barato, e o denso falha cedo (§5z, §5z2).~~ Feito no §5z3: com τ' = 4, G(60; 0,5) cai para 1,55 sem perder nada.
16. ~~Testar o C27 em famílias de largura 3 e 4 (junção de grafos de largura 3 ou 4, unida a um pedaço sem forma),
    para ver se o τ' = 4 do §5z3 não está ajustado à junção de C5.~~ Feito pelo revisor no §5z3: o C27 não perde, o
    C30 perde até 83,5 vezes. Falta: mais sementes, e largura 5 a 8 (o C27 também deve perder lá). Feito no §5z4:
    o C27 perde em 4 de 89 linhas (no máximo 2,44, em t = 3), e o misto nunca passa de 1,98 vezes o MCQ em custo
    (3,01 em tempo).
17. ~~Levar as famílias JA a JK8 e a chave `SEM` do `scratchpad/item16/` para o script do repositório, para que o §5z4
    se regenere sem a cópia.~~ Feito: o script reproduz os custos da cópia (§5z4, "Famílias").
18. ~~Ligar o C27 como padrão em `experimentos/misto-andador-cores.js`.~~ Feito em 2026-11-11 (pedido do Guilherme
    em chat): sem chaves no ambiente, o script roda o C27 (`TAUS=c40` e o resto do §5z3). Chave dada no ambiente
    vence. `PERFIL=antigo` volta aos padrões desligados; **os comandos de regeneração do §5r ao §5z3 precisam dele**,
    porque supõem os padrões antigos. Conferido por `scratchpad/item18.sh`: sem chaves, os custos de `SEM=1` são
    iguais aos do C27 no §5z4 (55 linhas); `PERFIL=antigo` com as chaves do C22 dá os do C22 (55 linhas); `conferir`
    dá 405537 execuções iguais à força bruta nos dois perfis.
19. ~~Fechar o "se" do §2: provar que, entre dois cordais G ⊊ H, alguma aresta de H − G sai sem deixar H − e não
    cordal, ou ler a fonte e citar com profundidade de leitura (§5l).~~ Feito no §5z6: provado por indução, tirando
    um vértice simplicial de H; conferido em todos os pares com n ≤ 6.
20. ~~Fechar os vãos de leitura do §5z7.~~ Feito em parte em 2026-11-13, com subagentes: ver o §5z7 e
    [[research/labs/clique-maximo-espacos/misto-precedencia-e-pior-caso-2026-11-13.md]]. Sobram Kaplan, Shamir e Tarjan; Kneis e outros; Fomin e Høie; Arnborg e
    Proskurowski; e a versão de periódico de Rose, Tarjan e Lueker. Todos pedem acesso por biblioteca.
21. ~~Comparar o misto com resolvedores publicados (MoMC, CliSAT, e um de conjunto independente no complemento) antes
    de qualquer afirmação sobre ele (anexo A da nota acima).~~ Feito em parte no §5z15: CliSAT e open-mcs medidos nos 7 DIMACS; o misto não compete
    (a busca do CliSAT é bem menor, e o JS é mais lento). MoMC sem código público; instâncias difíceis do CliSAT não medidas.
22. ~~Pior caso do misto ([[research/labs/clique-maximo-espacos/misto-precedencia-e-pior-caso-2026-11-13.md]]): o C27 paga dois termos de ordem n² na raiz, e por isso perde
    para o MCQ por um fator que cresce com √n em grafos fáceis para o MCQ. Testar o orçamento da primeira rodada da
    corrida ligado à pintura do nó, em vez de |P|², e medir de novo o MV e as 89 linhas do §5z4.~~ Feito no §5z8: com `B1_PINTA=4 TETO_PINTA=4` (C31), a pior razão das 61 linhas cai de 35,70
    para 4,33, sem perder nenhuma dessas linhas. O revisor achou 4,84 fora delas, em MV(40,10).
23. ~~C31 (§5z8): provar a cota sem o termo n²; fazer busca adversarial contra o C31; medir DIMACS; e só então decidir se
    ele vira o padrão do script.~~ Feito no §5z9: cota provada de 22,82·MCQ sem termo aditivo (o 20 da primeira prova
    caiu na revisão); pior razão achada 7,70; DIMACS empatados. O padrão continua C27 até o item 24.
24. ~~Pista do §5z9: em subidas com n ≥ 401, o C31 estoura o prazo onde o MCQ termina. Guardar esses grafos, medir o
    custo do contador e o tempo, e decidir se é furo da cota ou trabalho que o contador não cobre. Resolvido isso, o
    C31 vira o padrão do script.~~ Feito no §5z10: nem furo nem trabalho escondido; os grafos são caros para o próprio MCQ
    e o C31 custa cerca de 2 vezes ele (o C27 também). O C31 é o padrão desde 2026-11-17 (`PERFIL=C27` volta).
25. ~~Cortar o teste de largura que reprova em todo nó dos grafos difíceis para o MCQ (§5z10): é ele que põe o misto em
    cerca de 2 vezes o MCQ ali e nos DIMACS.~~ Feito no §5z11: `PARA=1 RECUO=2` (C32, padrão desde 2026-11-17); pior razão em
    grafos difíceis e DIMACS de 2,131 para 1,558, cota de 22,8145·MCQ mantida.
26. ~~O pior caso conhecido contra o MCQ é o LEQUE2, com 7,70 (§5z9). Ele vem de "pinta, testa e aprova, o andador perde,
    o MCQ pinta de novo" em cada filho, e não do teste que reprova. Atacar esse mecanismo, ou provar que ~7,7 é o
    patamar.~~ Feito no §5z12: era um corte feito tarde (`PODA`); com `PODA=1 REUSA=1
    ORDEM=MA` (C33, padrão desde 2026-11-18), a cota cai para 5,2035·MCQ e o pior achado é 4,588.
27. ~~Fechar a distância entre 4,588 (pior achado, grafo esparso, custo no teste de largura) e 5,2035 (cota do C33): ou
    achar grafo mais perto da cota, ou apertar a conta.~~ Feito em parte no §5z13: cota 5·MCQ (4,9845633 em n ≤ 512) com o
    Lema D1'; família YPE chega a 4,96559. Intervalo aberto [4,96559; 4,98456].
28. ~~Fechar [4,96559; 4,98456] (§5z13): família que pague o teste inteiro em mais de um nó, ou prova que use τ fixo,
    o custo do clique que fecha o nó, o RECUO e a repartição do banco.~~ Feito em parte no §5z14: cota 4,9738939 em n ≤ 511; pior grafo 4,9673388
    (guardado em `experimentos/grafos-pior-caso/`). Sobram 0,0066. Não abre item novo [juizo]: o retorno caiu muito, e
    fechar pede amarrar as cores ao clique no Lema Q.
29. ~~Trocar a base do misto por uma cota mais forte (pedido do Guilherme, 2026-11-21).~~ Feito no §5z16: MCS e MCS +
    cota infra encolhem a árvore, mas o misto sobre elas perde em custo em 12 de 14 grafos; o CliSAT segue muito à frente.
30. ~~Do §5z16: medir as bases na ordem natural (melhor no san400) e entender por que o misto corta a árvore de 8207 para
    1317 nós no san200_0.7_1 só sobre a base forte.~~ Feito no §5z17: a ordem natural não salva o misto (perde em 12 de
    13), e o ganho no san200_0.7_1 vem quase todo de subproblemas repetidos; uma memo por P, sem andador, ganha mais.
31. ~~Do §5z17: medir se os P repetidos do san200_0.7_1 vêm de vértices gêmeos, e se reduzir gêmeos (ou a memo) ajuda a
    base forte em outros grafos san. Não toca no andador [juizo].~~ Feito no §5z18: os P repetidos vêm de gêmeos falsos locais (o san200_0.7_1 não tem
    simetria); a poda pelo irmão (IRM1) dá 0,473 no san200_0.7_1, mas fora dos san não ganha. Linha do andador fechada [juizo].
