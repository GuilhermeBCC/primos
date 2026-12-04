---
id: research.labs.clique-maximo-espacos.zona-intermediaria-2026-11-07
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-07
atualizado_em: 2026-12-03
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Zona intermediária: os cliques que somem de G ao remover aresta

**Autor intelectual:** Guilherme Farias Lima. Ideia dele: ao remover uma aresta, os grupos que deixam de ser
clique (1 3 3 1 com n = 5, P4 de [[research/labs/clique-maximo-espacos/claims-certas-2026-11-03.md]]) não
somem. Eles ficam numa área intermediária, e é dali que saem os próximos cliques do grafo ao contrário (o
complemento). O agente (arquiteto, em chat) escreveu o script, rodou e registrou.

**Estado:** exploratório, sem parecer de `revisor-critico` nem de `revisor-integrador` (`AGENTS.md` §2.5).

**Precedência interna.** `grep -n -i -E "intermedi|ramsey|zona|meio-termo|misto"` nos `.md` do lab não achou
a ideia de zona intermediária; achou só a citação de Ramsey em `claims-certas-2026-11-03.md` l. 110.

## Como reproduzir

Em `experimentos/`, com Node `v26.7.0`: `node zona-intermediaria.js`.

## Definição

Para um grupo S com k ≥ 2 vértices, conte as ausentes dentro de S, a(S), de 0 a C(k,2).

- **G:** a(S) = 0, S é clique de G;
- **complemento:** a(S) = C(k,2), S é clique do complemento;
- **meio:** o resto.

Uma remoção muda um par só, então a(S) sobe no máximo 1 por passo.

## 1. Caminho de K5 até o vazio (ordem AB, AC, AD, …, DE)

Saída de `node zona-intermediaria.js`, colunas G/meio/complemento:

| passo | removida | k=2 | k=3 | k=4 | k=5 |
|--:|---|---|---|---|---|
| 0 | — | 10/0/0 | 10/0/0 | 5/0/0 | 1/0/0 |
| 1 | AB | 9/0/1 | 7/3/0 | 2/3/0 | 0/1/0 |
| 2 | AC | 8/0/2 | 5/5/0 | 1/4/0 | 0/1/0 |
| 5 | BC | 5/0/5 | 2/7/1 | 0/5/0 | 0/1/0 |
| 8 | CD | 2/0/8 | 0/5/5 | 0/4/1 | 0/1/0 |
| 10 | DE | 0/0/10 | 0/0/10 | 0/0/5 | 0/0/1 |

No passo 1, os 3 + 3 + 1 de P4 aparecem no meio (k = 3, 4, 5); o grupo de tamanho 2 (o par AB) pula direto
para o complemento.

## 2. Conferência exaustiva

| n | grafos | novos cliques do complemento (k ≥ 3) | falhas | menor nº de trios fora do meio |
|--:|--:|--:|--:|--:|
| 5 | 1024 | 4330 | 0 | 0 |
| 6 | 32768 | 293775 | 0 | 2 |

**Proposição (prova).** Todo grupo com k ≥ 3 que vira clique do complemento numa remoção estava no meio no
passo anterior, com exatamente C(k,2) − 1 ausentes. *Prova.* A remoção muda um par; a(S) passa de
C(k,2) − 1 para C(k,2). Como C(k,2) ≥ 3, o valor anterior não é 0. ∎ A coluna "falhas = 0" confere a prova.

## 3. Leitura

- A ideia do Guilherme vale como enunciada: a fila dos próximos cliques do complemento é a camada do meio
  com C(k,2) − 1 ausentes. Simetricamente, a camada com 1 ausente é a dos grupos que voltam a ser clique de
  G se uma aresta voltar.
- **O meio não engole tudo.** Com n = 6, todo grafo deixa pelo menos 2 trios fora do meio (clique de G ou
  do complemento). Com n = 5, existe grafo com 0. É o número de Ramsey R(3,3) = 6 e a contagem de Goodman
  [relato: de memória, NÃO LIDO]; aqui só o valor 2 foi medido.
- [juízo] Para o clique máximo, a pergunta útil é inversa: ω(G) é o maior k com algum grupo na zona G. A
  zona intermediária diz de onde os cliques saíram, não onde está o maior que restou. Não mede custo no
  pior caso.

## 4. A zona cinzenta como poda no BK (acréscimo de 2026-11-07)

**Pedido do Guilherme.** Medir se registrar a zona cinzenta ajuda, com os algoritmos que o lab já usa.

**O que foi testado.** O mesmo BK com pivô de `experimentos/bk-poda-teto.js`, com a mesma unidade de passo,
trocando só a poda. Script: `experimentos/zona-cinzenta-poda.js`.

- **zona:** usa só o número da zona cinzenta do grupo P de candidatos: a = ausentes dentro de P, D = maior
  número de ausentes num vértice de P. Cada vértice tirado cobre no máximo D ausentes, então
  ω(P) ≤ |P| − ⌈a/D⌉ (prova em uma linha).
- **cores:** a poda de referência do lab. **emp:** o corte por emparelhamento de
  [[research/labs/clique-maximo-espacos/arestas-ausentes-2026-10-29.md]]. **pc:** só |P|.
- **cores+zona:** o menor dos dois tetos, pagando os dois.

**Saída** (MÁXIMO de passos sobre os grafos, o critério do lab; nós = nós que passaram pela poda):

| comando | pc | cores | zona | emp | cores+zona |
|---|--:|--:|--:|--:|--:|
| `todos 7` (2097152 grafos), passos | 48 | 64 | 64 | 66 | 92 |
| `amostra 20 300`, passos | 425 | 341 | 555 | 497 | 518 |
| `denso 24 300`, passos | 3111 | 1965 | 3045 | 2257 | 2735 |
| `denso 30 300`, passos | 10502 | **4594** | 9003 | 4867 | 6077 |
| `denso 30 300`, nós | 1092 | 149 | 258 | 210 | **112** |
| `amostra 30 300`, passos | 1066 | **923** | 1270 | 1040 | 1449 |
| `kmenosemp 22` (K_22 − emparelhamento), passos | 12261 | 397 | 397 | **276** | 639 |

Teto do grafo inteiro, zona menor que cores: 17227 de 2097152 grafos com n = 7; 0 de 300 em cada amostra
com n = 20, 24 e 30; 0 de 1 em K_22 − emparelhamento.

**Leitura.**

- **Sozinha, a zona cinzenta não ajuda.** Ela perde para as cores no máximo de passos em toda amostra
  aleatória, e só empata em K_22 − emparelhamento.
- **Junto com as cores, ela corta nós, mas custa mais passos.** Em `denso 30`, o máximo de nós cai de 149 para
  112, e o máximo de passos sobe de 4594 para 6077. [juízo] Fazer a conta da zona custa mais do que os nós
  que ela poupa.
- [juízo] O motivo provável é que o número a(P) é um só. Ele não diz **onde** estão as ausentes, e o teto
  precisa disso. As cores e o emparelhamento olham a posição.

## 5. Todas as remoções a partir de K5 (e K6), contagem atualizada (acréscimo de 2026-11-07)

**Pedido do Guilherme.** Fazer todas as remoções possíveis de arestas a partir de K5, mantendo atualizada a
contagem de grupos em cada zona, inclusive a cinzenta, e analisar o que a zona cinzenta informa.

**Como.** `node experimentos/zona-cinzenta-k5.js 5` (e `6`). Cada grupo S guarda a(S). Remover uv soma 1 só
nos grupos que contêm u e v. O script percorre todos os grafos a partir de K_n, cada um alcançado por uma
remoção, atualizando só esses grupos, e confere contra a contagem direta. O que se guarda por grafo é o
histograma h[k][a]: quantos grupos de tamanho k têm a ausentes. Zona cinzenta = 0 < a < C(k,2), k ≥ 3.

**Percurso.**

| n | grafos | atualizações | grupos por remoção | falhas contra contagem direta | classes |
|--:|--:|--:|--:|--:|--:|
| 5 | 1024 | 8184 | 8 | 0 | 34 |
| 6 | 32768 | 524272 | 16 | 0 | 156 |

A tabela das 34 classes com n = 5 (G, cinzenta e complemento por k) sai na mesma execução.

**O que a zona cinzenta determina** (DETERMINA: quantas chaves diferentes, e quantas apontam para mais de
uma resposta):

| chave → resposta | n=5 chaves / ambíguas | n=6 chaves / ambíguas |
|---|---|---|
| cinzenta inteira → ω | 33 / 1 | 155 / 1 |
| cinzenta inteira → classe de isomorfismo | 33 / 1 | 155 / 1 |
| só a camada k = 3 da cinzenta → ω | 18 / 8 | 95 / 18 |
| só a = 1, em cada k → ω | 17 / 6 | 67 / 19 |
| só o número de ausentes → ω | 11 / 6 | 16 / 11 |
| ausentes + cinzenta k = 3 → ω | 32 / 0 | 112 / 4 |
| zona G + complemento + ausentes → cinzenta | 32 / 2 | 122 / 26 |

A única ambiguidade da cinzenta inteira, nos dois n, é K_n contra o grafo vazio: os dois têm a zona
cinzenta vazia (ω = 5 e 1; 6 e 1).

**Leis conferidas.**

- **Soma linear:** em cada camada k, a soma de a(S) = (ausentes)·C(n−2, k−2). Falhas: 0 em 3072 (n = 5) e
  0 em 131072 (n = 6). É P5 de [[research/labs/clique-maximo-espacos/claims-certas-2026-11-03.md]] somado.
- **Piso pela camada a = 1:** se um grupo de k vértices tem só 1 ausente, tirar uma ponta deixa clique, então
  ω ≥ k − 1. Falhas: 0. O piso acerta ω em 638 de 1024 grafos (n = 5) e em 20731 de 32768 (n = 6).

**Leitura.**

- **A zona cinzenta guarda o grafo inteiro**, a menos de isomorfismo, com n = 5 e 6. Dela sai ω, sai a zona G,
  sai a classe. Só não distingue K_n do vazio. [relato: parece com a reconstrução de grafos por contagem de
  subgrafos, de memória, NÃO LIDO]
- **Ela carrega informação que G e complemento não têm:** com n = 6, saber as zonas G e complemento e o número
  de ausentes deixa 26 chaves com mais de uma zona cinzenta possível.
- **O preço é o tamanho.** A cinzenta inteira tem um número por grupo: 2^n grupos. Cada remoção mexe em 2^(n−2)
  deles (8 com n = 5, 16 com n = 6, medido). Os pedaços pequenos (só k = 3, ou só a = 1) já ficam ambíguos
  com n = 6.
- [juízo] Então a zona cinzenta não é atalho. Ela contém a resposta porque contém tudo. O que interessa para
  o algoritmo é achar um pedaço **polinomial** dela que ainda decida ω. Com n = 6, "ausentes + camada k = 3"
  já falha em 4 chaves.

## 6. Pedaços polinomiais da zona cinzenta (acréscimo de 2026-11-08)

**Pedido do Guilherme.** Seguir da §5: procurar um pedaço polinomial da zona cinzenta que ainda decida ω.

**Como.** `node experimentos/zona-cinzenta-fatias.js 6` e `7` (todos os grafos); `8 2000000` e `9 1000000`
(amostras com densidade sorteada por grafo). **Fatia k** = o histograma h[k][a] dos grupos de tamanho k:
C(n,k) grupos, polinomial com k fixo.

**Relação conferida.** A fatia k = 3 inteira é função de três números das ausentes: quantas são (m), a soma
de C(d,2) sobre os graus delas, e quantos triângulos elas formam. `RELACAO … falhas=0` em todos os n. A
camada k = 3 não traz nada além disso.

**Os 4 casos ambíguos da §5** (n = 6, mesma fatia k = 3, ω diferente), da saída:

| m | ω = 4 (ausentes) | ω = 3 (ausentes) |
|--:|---|---|
| 4 | AE,AF,BC,BD | AB,AF,BE,CD |
| 5 | AC,AE,AF,BC,BD | AB,AC,AF,BE,CD |
| 6 | AC,AD,AF,BC,BD,BE | AB,AD,AF,BC,BE,CD |
| 7 | AB,AC,AD,AF,BC,BD,BE | AB,AC,AD,AE,AF,BE,CD |

No primeiro par, as ausentes formam duas "cerejas" (A–E,F e B–C,D, cobertura 2) contra um caminho F–A–B–E mais
a solta CD (cobertura 3). Mesmos graus, mesmos triângulos (zero), cobertura diferente.

**Resultado** (ambíguas = chaves que apontam para mais de um ω; "além" = grafos com ω maior que o tamanho que a
fatia enxerga, e quantos deles a fatia ainda decide):

| fatias | n=6 (todos) | n=7 (todos) | n=8 (amostra) | n=9 (amostra) |
|---|---|---|---|---|
| k = 3 inteira: ambíguas | 4 | 51 | 372 | 1331 |
| k = 3: além (ω > 3), decididos | 4332 / 5142 | 352108 / 610555 | 474476 / 975154 | 157697 / 533941 |
| k = 3 + 4: ambíguas | 0 | 0 | 8 | 654 |
| k = 3 + 4: além (ω > 4), decididos | 172 / 172 | 34308 / 34308 | 590928 / 596183 | 329140 / 347044 |
| k = 3 + 4 + 5: ambíguas | 0 | 0 | 0 | 0 |

Os tipos de confusão: k = 3 confunde "3 ou 4" e "4 ou 5" (n = 6, 7); k = 3 + 4 confunde "4 ou 5" (n = 8) e
"4 ou 5", "5 ou 6" (n = 9). Ela nunca confunde dois valores abaixo do tamanho que enxerga, porque h[k][0] > 0
diz direto se ω ≥ k.

**Leitura.**

- **A zona cinzenta de tamanho k prevê parte dos cliques maiores que k**, por contagem: com n = 7, a fatia
  k = 3 decide ω em 352108 dos 610555 grafos com ω > 3. É a ideia do Guilherme vista em número: o meio diz
  algo sobre os próximos cliques.
- **Mas a previsão piora quando n cresce.** Para k = 3 + 4, a fatia decide todos os grafos além dela com
  n = 6 e 7, e deixa de decidir uma parte com n = 8 e 9 (ver tabela). Com amostra, o "decidido" é otimista:
  uma chave vista uma vez só parece decidida. Os números de n = 8 e 9 são teto, não medida exata.
- [juízo] Uma fatia de tamanho fixo se calcula em tempo polinomial. Se alguma decidisse ω para todo n, o clique
  máximo seria resolvido por consulta a uma tabela. A tabela cresceria com n, então isso sozinho não daria
  algoritmo. O sinal medido aponta para o lado oposto: o tamanho da fatia necessária cresce com n.
- **Próximo passo possível:** os pares ambíguos têm mesmos números e coberturas diferentes. A informação que
  falta é **onde** as ausentes estão (cobertura), não quantas. É o mesmo diagnóstico da §4.

## 7. Fatia + "onde estão as ausentes" (acréscimo de 2026-11-08)

**Pedido do Guilherme.** Seguir a §6: juntar à fatia um número que diga onde as ausentes estão.

**Os dois números** (os dois em tempo polinomial; mesmo script, mesmos comandos da §6):

- **cobertura gulosa:** tirar sempre o vértice com mais ausentes restantes, até acabar. O que sobra é clique,
  então ω ≥ n − cob.
- **emparelhamento guloso:** pares ausentes sem vértice em comum, escolhidos em ordem. Cada um custa um vértice
  da cobertura, então ω ≤ n − emp.

O script para com erro se algum grafo violar os dois limites; não parou.

**Resultado.** "Decide" = todas as chaves iguais dão o mesmo ω (consulta a uma tabela). "Regra" = a conta direta
ω = n − cob.

| o que se olha | n=6 (todos) | n=7 (todos) | n=8 (amostra) | n=9 (amostra) |
|---|--:|--:|--:|--:|
| regra n − cob acerta | 31176 / 32768 | 1954080 / 2097152 | 1899961 / 2000000 | 932686 / 1000000 |
| cob = emp (ω provado) | 13475 | 386789 | 595951 | 240065 |
| fatia 3 sozinha, decide | 30896 | 1474439 | 1329866 | 531029 |
| fatia 3 + cob, decide | 32768 (todos) | 2034947 | 1836291 | 840641 |
| fatia 3 + cob + emp, decide | 32768 (todos) | 2036700 | 1849447 | 857103 |
| fatias 3 + 4, decide | 32768 (todos) | 2097152 (todos) | 1986690 | 969123 |
| fatias 3 + 4 + cob + emp, decide | 32768 (todos) | 2097152 (todos) | 1995768 | 988820 |
| fatia 3 + cob: chaves ambíguas | 0 | 10 | 150 | 714 |

Com amostra (n = 8, 9), "decide" é otimista: uma chave vista uma vez parece decidida.

**Leitura.**

- **A cobertura gulosa conserta os 4 casos da §6.** Com n = 6, fatia 3 + cobertura decide ω em todos os
  32768 grafos. Era o que a §6 apontava: faltava saber onde estavam as ausentes.
- **Mas a cobertura sozinha já faz quase todo o trabalho.** A regra n − cob acerta 93% a 95% dos grafos em
  todos os n. Juntar a fatia 3 ajuda com n = 6 e 7. Com n = 8 e 9, a consulta "fatia 3 + cob" decide **menos**
  grafos que a regra sozinha (1836291 contra 1899961; 840641 contra 932686). As duas medidas não são a mesma
  conta: a consulta exige que a chave inteira concorde.
- **Ninguém fecha todo n.** Com 9 vértices, até fatias 3 + 4 + cob + emp deixam 340 chaves ambíguas.
- [juízo] O padrão se repete desde a §4: cada número polinomial novo empurra a falha para um n um pouco maior,
  e não a elimina. O pior caso não foi medido aqui: a tabela diz em quantos grafos acerta, não quanto erra no
  pior grafo.

## 8. Pior caso da cobertura gulosa (acréscimo de 2026-11-08)

**Pedido do Guilherme.** Seguir a §7: medir quanto a cobertura gulosa erra no pior grafo, que é o critério do
lab.

**Como.** `node experimentos/cobertura-gulosa-pior-caso.js todos 6`, `todos 7` e `familia 200`. Erro =
cob − τ, onde τ = n − ω (a menor cobertura das ausentes).

**Todos os grafos pequenos:**

| n | grafos | erro 0 | erro 1 | erro 2 |
|--:|--:|--:|--:|--:|
| 6 | 32768 | 31176 | 1592 | — |
| 7 | 2097152 | 1954080 | 143012 | 60 |

Primeiro grafo com erro 2 (n = 7): ausentes AB,AD,AE,BF,BG,CD,CE,DG,EF; τ = 3, cob = 5.

**Família montada para enganar.** Ausentes = grafo bipartido: um lado L com k vértices; o outro lado é a união
de blocos R_i (i = 2..k), cada bloco com ⌊k/i⌋ vértices, cada vértice ligado a i vértices de L sem repetir
dentro do bloco. O empate do guloso vai para R (índices menores). Como as ausentes são bipartidas, τ é o
emparelhamento máximo [relato: teorema de König, de memória, NÃO LIDO], calculado no script por caminhos
aumentantes. A ideia da família é a construção clássica contra o guloso de cobertura [relato: de memória, NÃO
LIDO].

| k | n | ω real | ω pela regra n − cob | erro | cob/τ |
|--:|--:|--:|--:|--:|--:|
| 5 | 10 | 5 | 5 | 0 | 1.000 |
| 6 | 14 | 8 | 6 | 2 | 1.333 |
| 12 | 35 | 23 | 12 | 11 | 1.917 |
| 25 | 87 | 62 | 25 | 37 | 2.480 |
| 50 | 207 | 157 | 50 | 107 | 3.140 |
| 100 | 482 | 382 | 100 | 282 | 3.820 |
| 200 | 1098 | 898 | 200 | 698 | 4.490 |

**Leitura.**

- **No pior caso, a cobertura gulosa erra muito.** Com 1098 vértices, o clique real tem 898 e a regra diz 200.
  O erro cresce sem parar com k, e a razão cob/τ também (1.333 → 4.490 na tabela). [relato: a razão do guloso é
  da ordem de ln k na literatura, de memória, NÃO LIDO]
- **Os 93% a 95% de acerto da §7 eram média, não pior caso.** Os grafos pequenos e aleatórios escondem o erro:
  com n = 7, só 60 de 2097152 grafos têm erro 2.
- **O grafo que engana é denso e simples.** As ausentes não têm nem triângulo (bipartidas). Então a fatia 3 da
  zona cinzenta vê ausentes sem triângulo e não ajuda a desconfiar [juízo: não medido nesta família].
- O empate foi montado a favor do adversário. Com outro desempate o erro pode mudar; não foi medido.
- [juízo] A regra da §7 não serve como algoritmo pelo critério do lab. Ela serve como piso: ω ≥ n − cob
  continua valendo sempre, só fica longe do valor real.

## 9. Prever o que muda antes de remover a aresta (acréscimo de 2026-11-08)

**Pedido do Guilherme.** Uma forma de saber exatamente o que vai entrar na zona cinzenta e no grafo oposto
antes de remover uma aresta de G.

**A regra** (olha só G antes da remoção). Para a aresta uv:

- **C** = vizinhos comuns de u e v; **M** = vértices ligados a nenhum dos dois (fora u e v).
- **G → cinzenta**, tamanho k ≥ 3: os grupos uv + T, com T clique de tamanho k − 2 dentro de C.
- **cinzenta → oposto**, tamanho k ≥ 3: os grupos uv + T, com T sem nenhuma aresta (conjunto independente) de
  tamanho k − 2 dentro de M.
- **G → oposto direto:** só o par uv.
- **cinzenta → cinzenta:** todo outro uv + T sobe de a para a + 1.

**Prova.** Os grupos que mudam são os que contêm u e v: S = uv + T. Antes da remoção,
a(S) = a(T) + |T fora de N(u)| + |T fora de N(v)|, porque uv é aresta. Então a(S) = 0 só se a(T) = 0 e T está em
N(u) e em N(v): T é clique dentro de C. E a(S) = C(k,2) − 1 (só falta uv para tudo ser ausente) só se T não tem
aresta e nenhum vértice de T é vizinho de u ou de v: T é independente dentro de M. A remoção soma 1 em a(S). ∎

**Conferência** (`node experimentos/remocao-previsao-zonas.js …`): compara a previsão com a contagem feita
antes e depois, por tamanho e por número de ausentes (o histograma inteiro).

| comando | grafos | remoções testadas | falhas |
|---|--:|--:|--:|
| `todos 5` | 1024 | 5120 | 0 |
| `todos 6` | 32768 | 245760 | 0 |
| `amostra 7 50000` | 50000 | 528043 | 0 |
| `amostra 9 5000` | 5000 | 91406 | 0 |

**Exemplos** (`node experimentos/remocao-previsao-zonas.js exemplo`):

- K5, remove AB: C = CDE, M vazio. G → cinzenta: 3, 3, 1 (k = 3, 4, 5); nada vai para o oposto além do par AB.
  São os 1 3 3 1 de P4: os cliques de C = {C,D,E}.
- 6 vértices com ausentes AC, BC, AD, BD, CD; remove AB: C = EF, M = CD. G → cinzenta: 2 (k = 3) e 1 (k = 4).
  Cinzenta → oposto: 2 (ABC, ABD) e 1 (ABCD).

**Leitura.**

- **A remoção de uma aresta divide o problema em dois pedaços:** o que sai de G é ditado pelos **cliques** de C, e
  o que entra no oposto é ditado pelos **independentes** de M (cliques do complemento de M). O resto da zona
  cinzenta só anda um passo.
- **Com tamanho fixo, é barato.** k = 3: |C| e |M|. k = 4: arestas dentro de C e não-arestas dentro de M. Com k
  fixo, é polinomial.
- **Prever tudo custa o mesmo problema.** Saber até que tamanho o que sai de G vai é saber o maior clique de C, e
  C pode ter até n − 2 vértices. Em K_n, a lista exata do que muda tem 2^(n−2) grupos (8 em K5, no exemplo). É o
  tamanho da resposta, então listar não fica mais barato que isso [juízo, por dedução].
- [juízo] O ganho possível está no tamanho: C e M juntos têm no máximo n − 2 vértices, e não se sobrepõem. Se
  houver um jeito de escolher a aresta para que C e M fiquem pequenos, a pergunta encolhe. Não foi medido.

## 10. A zona cinzenta em linguagem de polinômio, e o piso de Moon–Moser (acréscimo de 2026-11-10)

**Pedido do Guilherme.** Juntar a pesquisa da zona cinzenta à dos polinômios e ver onde os polinômios ajudam a
achar o clique máximo. Dois subagentes (Opus) escreveram e rodaram os scripts; o arquiteto, em chat, refez
`node zona-cinzenta-i7-ponte.js 5 5` e `node piso-moon-moser.js todos 6`, releu as provas e escreveu esta seção.

### 10a. A zona cinzenta é o polinômio I7 (reindexação)

O I7 do consolidado ([[research/labs/clique-maximo-espacos/polinomio-de-cliques-consolidado-2026-11-09.md]], §5)
é Σ_S x^|S| y^e(S), com e(S) = arestas dentro de S. Como e(S) = C(k,2) − a(S), vale
h[k][a] = coeficiente de x^k y^(C(k,2)−a) do I7, para k ≥ 2. **Isso vale por definição**: não é resultado.

- A ponta a = 0 é o polinômio de cliques (a linha de Pascal). A ponta a = C(k,2) é o do complemento. O meio é a
  zona cinzenta.
- Conferência de código (dois cálculos independentes): `node experimentos/zona-cinzenta-i7-ponte.js 7 7`, todos
  os grafos rotulados com n = 5, 6 e 7: 0 falhas em 24576, 1310720 e 130023424 células.
- Consequência: tudo que o consolidado mediu do I7 vale para a zona cinzenta inteira. Em especial, ela não separa
  todos os grafos a partir de n = 7 (§5 do consolidado), e não decide "conexo" (n = 9) nem "bipartido" (n = 8)
  (§6e e §6j do consolidado).

### 10b. A regra de remoção de aresta para a tabela inteira

Seja uv aresta de G, H = G − uv e R = V∖{u, v}.

- **(R1)** I7(G) − I7(H) = (y − 1)·x²·Σ_{T⊆R} x^|T|·y^(e(T) + |N(u)∩T| + |N(v)∩T|).
- **(R2)** I7(G) − I7(H) = (y − 1)·[I7(H) − I7(H−u) − I7(H−v) + I7(H−u−v)].

*Prova.* Só os grupos S = {u, v} ∪ T mudam, e neles e(S) cai 1. A diferença é Σ x^|S|(y^e_G(S) − y^(e_G(S)−1)),
com e_G(S) = 1 + e(T) + |N(u)∩T| + |N(v)∩T|: é (R1). Para (R2), a soma de x^|S| y^e_H(S) sobre S ⊇ {u, v} é, por
inclusão–exclusão, o colchete; e y^e_G(S) = y·y^e_H(S). ∎

- Conferido em todas as remoções de todos os grafos até n = 7 (5120, 245760 e 22020096 remoções), 0 falhas em (R1)
  e em (R2). Mesmo comando.
- **(R1) é a regra da §9 escrita como polinômio**: a fórmula de a(S) na prova da §9 é a mesma conta. O que é novo
  aqui é a forma (R2) e o que segue.
- **A regra não é local.** No polinômio de cliques, a diferença só olha G[N(u)∩N(v)] (§1 do consolidado). Na
  tabela inteira, não: com n = 3 e uv = AB, G1 = {AB} e G2 = {AB, AC} têm os mesmos vizinhos comuns (nenhum) e
  diferenças distintas, (y−1)x²(1+x) e (y−1)x²(1+xy). Saber também quantos vértices são vizinhos de um só e de
  nenhum ainda não basta (exemplo com n = 5 na saída, linhas "(c)"). Por (R1), o que basta é G − u − v inteiro, com
  cada vértice marcado como comum, de um só, ou de nenhum.
- As duas pontas de (R1) são as duas metades da §9: a potência mais alta de y em cada x^k vem dos cliques dentro de
  C (vizinhos comuns), e a mais baixa, dos independentes dentro de M. [leitura da fórmula; não foi rodada à parte]

### 10c. Piso de ω pelos coeficientes baixos (Moon–Moser)

Desigualdade usada: c_{j+1}/c_j ≥ (j²·c_j/c_{j−1} − n)/(j² − 1), quando c_j > 0. Fonte: Bollobás & Nikiforov,
"Large joints in graphs", arXiv:1001.2073 [LIDO — pp. 1–4, Fact 2], que a atribui a Moon e Moser; a passagem do
Fact 2 (s = j−1, t = j) para esta forma é álgebra feita aqui, e o arquiteto a refez à mão. Os artigos originais
não foram lidos. Se o lado direito é positivo, existe clique de tamanho j + 1.

Fonte dos números: `node experimentos/piso-moon-moser.js todos 6|7`, `amostra <n> 200000` (n = 8..12) e
`densa <n> 20000` (n = 12..16, densidade em [0,70; 0,95)). Frações exatas em BigInt. O script para se algum piso
passar de ω; não parou. Cada célula: grafos em que o piso acerta ω / pior folga ω − piso.

| conjunto | MM2 (só n, m) | MM3 (+ t) | MM4 (+ q) | n − cob (§7) | max(MM4, n − cob) |
|---|---|---|---|---|---|
| n = 6, todos (32768) | 7542 / 2 | 29012 / 1 | 32768 / 0 | 31176 / 1 | 32768 / 0 |
| n = 7, todos (2097152) | 218625 / 3 | 1548191 / 2 | 2079582 / 1 | 1954080 / 2 | 2097152 / 0 |
| n = 12, amostra 200000 | 38571 / 5 | 83094 / 4 | 119344 / 3 | 175898 / 2 | 187666 / 2 |
| n = 16, densa 20000 | 18 / 6 | 18 / 5 | 53 / 5 | 15964 / 3 | 15964 / 3 |

- MM2 é igual à cota de Turán ⌈n²/(n² − 2m)⌉ em todos os grafos rodados (contador "MM2 != Turan: 0").
- Controle: os acertos de n − cob com n = 6 e 7 repetem os da §7.
- Com n = 7, MM4 é melhor que n − cob em 143072 grafos, e o máximo dos dois acerta ω em todos. Parte disso é efeito
  de n pequeno: q > 0 já dá ω ≥ 4.
- No regime denso, o ganho some: com n = 16, MM4 não melhora n − cob em nenhum dos 20000 grafos.
- Os piores casos do piso polinomial são "clique grande menos uma estrela" (exemplo da saída, n = 10, ausentes
  CG, DG, FG, GH, GI: ω = 9, MM2 = 5). As ausentes estão todas num vértice, e a contagem não vê isso.
- Com amostra (n ≥ 8), a pior folga medida é só um limite inferior da pior folga real.
- Não rodado: a família adversária da §8 contra MM3 e MM4.

### 10d. Leitura

- **O polinômio é a linguagem certa para a zona cinzenta, e não um atalho.** Ele junta as zonas G, cinzenta e
  oposto numa tabela só (I7) e dá a regra de remoção numa linha. Mas a tabela custa 2^n, e a regra de remoção
  precisa do grafo inteiro fora de u e v.
- **Como piso de ω, os coeficientes baixos perdem para a cobertura gulosa**, na média e na pior folga, em todos os
  conjuntos rodados com n ≥ 8. Ajudam como segundo palpite em grafo pequeno ou pouco denso.
- [juízo] O motivo é o mesmo das §6 e §7: o polinômio conta **quantos** grupos há de cada tipo, e o que falta é
  **onde** as ausentes estão. A parte do polinômio que guarda o lugar é a regra por aresta do §1 do consolidado
  (P(G) − P(G − uv) = x²·P(G[N(u)∩N(v)])), que é a linha do número por aresta do lab.
- Não mede custo no pior caso. Estado: exploratório, sem parecer de `revisor-critico`.

## 11. A zona cinzenta sai em tempo polinomial? E dá o clique máximo? (acréscimo de 2026-12-03)

**Pedido do Guilherme.** "A zona cinzenta pode ser encontrada em tempo polinomial? Verifique se pela zona cinzenta
temos como encontrar o clique máximo nos grafos."

**Posição na fronteira** (`AGENTS.md` §2.13): instrumento. Não move nenhum número da §1 de
[[research/labs/clique-maximo-espacos/fronteira.md]]. A identidade de aresta usada na §11c é de Hoede & Li (1994),
já registrada como conhecida na §5 de `fronteira.md`.

Script: `experimentos/zona-cinzenta-clique.js` (Node `v26.7.0`).

### 11a. A lista inteira não cabe em tempo polinomial

A zona cinzenta é uma lista de grupos, e a lista é exponencialmente grande. Saída de `familia 20` e
`amostra n 100`:

| grafo | grupos da zona cinzenta (k ≥ 3) | grupos ao todo (2^n) |
|---|--:|--:|
| K_20 − emparelhamento perfeito | 989517 | 1048576 |
| G(20, 1/2), o maior de 100 | 1047993 | 1048576 |

Escrever a lista já leva esse número de passos. Em K_n − emparelhamento, a lista cresce cerca de 4 vezes a cada
2 vértices (776, 3361, 14190, 58967, 242452, 989517 de n = 10 a 20).

### 11b. Nem um único número da zona cinzenta sai em tempo polinomial (se P ≠ NP)

**Proposição.** Calcular g_K(G) = número de grupos de tamanho K na zona cinzenta, com K dado na entrada, é pelo
menos tão difícil quanto decidir se G tem clique de tamanho k.

*Prova.* Dado G com n vértices e k, monte G' = G ligado a K_t, com t = n − k + 1: t vértices novos, ligados entre si
e a todos os vértices de G. Um grupo sem aresta em G' tem no máximo n vértices (os novos veem todo mundo), e
n < k + t. Então, na camada K = k + t, nenhum grupo é todo ausente, e
g_K(G') = C(n + t, K) − (cliques de tamanho K em G'). Um clique de tamanho K em G' é um clique de G com pelo menos
k vértices junto com vértices novos. Logo g_K(G') = C(n + t, K) **se e só se** G não tem clique de tamanho k. G' tem
2n − k + 1 vértices, então a montagem é polinomial. ∎

- Conferido em todos os grafos e todo k (`node experimentos/zona-cinzenta-clique.js reducao 4|5|6`): 192, 4096 e
  163840 testes, 0 falhas.
- Clique de tamanho k é NP-completo [relato: Karp 1972, de memória, NÃO LIDO]. Então um algoritmo polinomial para
  g_K daria P = NP.
- **Com K fixo, é polinomial:** basta olhar os C(n, K) grupos, cerca de n^K passos. É o que as §6 e §7 usaram.

### 11c. A zona cinzenta dá o clique máximo, mas não de graça

A regra da §9 diz o que sai de G ao tirar a aresta uv: os grupos uv + (clique dentro de C = N(u) ∩ N(v)). Isso dá
uma recursão para ω:

ω(G) = max( ω(G − uv), 2 + ω(G[C]) ).

Todo clique ou não tem u e v juntos (está em G − uv), ou é uv mais um clique de C. Esta é a identidade de aresta de
Hoede & Li (1994) usada como algoritmo. A aresta escolhida é a de menor C (a ideia da §9: deixar C pequeno).

O script confere o ω da recursão contra o Bron–Kerbosch com pivô em cada grafo e para com erro se discordarem; não
parou. Nós da árvore de busca (MÁXIMO, e média entre parênteses):

| conjunto | zona cinzenta | zona cinzenta + poda | Bron–Kerbosch |
|---|---|---|---|
| todos, n = 6 (32768) | 29 (16.0) | 29 (16.0) | 15 (9.0) |
| todos, n = 7 (2097152) | 41 (22.0) | 41 (22.0) | 19 (11.5) |
| G(12, 1/2), 100 grafos | 91 (66.9) | 87 (66.8) | 45 (31.2) |
| G(16, 1/2), 100 grafos | 157 (122.8) | 151 (121.8) | 86 (62.5) |
| G(20, 1/2), 100 grafos | 325 (206.3) | 275 (195.1) | 159 (109.5) |


K_n − emparelhamento perfeito (`familia 20`), nós da árvore:

| n | ω | zona cinzenta | Bron–Kerbosch |
|--:|--:|--:|--:|
| 10 | 5 | 167 | 63 |
| 14 | 7 | 1007 | 255 |
| 20 | 10 | 13055 | 2047 |

**Leitura.**

- **Sim, a zona cinzenta acha o clique máximo:** a recursão acertou ω em todo grafo rodado.
- **Não, não em tempo polinomial:** em K_n − emparelhamento, os nós crescem cerca de 2,3 vezes a cada 2 vértices
  (5631 → 13055 de n = 18 a 20). O BK cresce 2 vezes (1023 → 2047). Os dois são exponenciais, e a recursão da zona
  cinzenta é a mais cara nos dois critérios: pior caso e média.
- A poda simples (|base| + |V| ≤ melhor) quase não muda nada: K_n − emparelhamento ficou igual.
- [juízo] O motivo é o mesmo das §4 e §6: o ramo ω(G − uv) mantém todos os vértices e tira uma aresta só, então a
  árvore desce devagar. O BK ramifica por vértice e encolhe o grafo mais rápido. A §11b diz que nenhuma
  reorganização da zona cinzenta escapa disso no pior caso, a menos que P = NP.
- Estado: exploratório, sem parecer de `revisor-critico`.

## 12. Hipóteses para achar a zona cinzenta em tempo polinomial (acréscimo de 2026-12-03)

**Pedido do Guilherme.** "Busque maneira de encontrar a zona cinzenta em tempo polinomial, levante hipóteses."

**Posição na fronteira** (`AGENTS.md` §2.13): instrumento. Não move número da §1 de
[[research/labs/clique-maximo-espacos/fronteira.md]].

**Limite que vale para todas.** Pela §11b, um algoritmo polinomial para todo grafo daria P = NP. Então cada hipótese
abaixo troca a pergunta: ou restringe a classe de grafos, ou troca "contar exato" por outra coisa.

**Precedente achado depois da §11b.** Jerrum & Meeks, arXiv:1310.6524, Teorema 3.5: contar subgrafos induzidos de k
vértices cujo número de arestas cai em o(k²) intervalos é #W[1]-completo. A zona cinzenta é um intervalo só (de 1 a
C(k,2) − 1 arestas). `[NÃO LIDO — só resultado de busca]`. Registrado como `OP-1058` (defeito: a busca externa veio
depois do primeiro experimento).

**A conta que organiza tudo.** Para k ≥ 3, g_k = C(n,k) − c_k(G) − c_k(Ḡ), onde c_k(G) conta os cliques de G e
c_k(Ḡ) conta os grupos todos ausentes. Toda hipótese abaixo é um jeito de calcular c_k(G) e c_k(Ḡ) depressa.

Script: `experimentos/zona-cinzenta-hipoteses.js` (Node `v26.7.0`).

| | hipótese | como testei | resultado | estado |
|---|---|---|---|---|
| H1 | **Simetria.** O conjunto cinzento de G é o mesmo de Ḡ; o número de ausentes troca a por C(k,2) − a. | `simetria 5`, `simetria 6`: todo grupo de todo grafo | 16384 e 1376256 grupos, 0 falhas | **provada** (abaixo) |
| H2 | **Amostragem.** Sortear grupos estima g_k com erro relativo pequeno, em tempo polinomial. | `amostragem 40 100000`, G(40, 1/2) | erro relativo 1.50e-6 na camada k = ω = 7 | **vale, mas não serve para ω** |
| H3 | **Largura de árvore pequena.** Se G (ou Ḡ, por H1) é árvore, g_k sai por programação dinâmica. | `arvore 10…2000`; força bruta em G e Ḡ até n = 18 | 0 falhas; n = 2000 em 321 ms | **vale para árvore**; largura p geral pela literatura |
| H4 | **Poucas ausentes no lugar certo.** Se as ausentes têm cobertura τ pequena, g_k sai em 4^τ · poli. | `cobertura` com τ plantado; força bruta até n = 20 | 0 falhas; n = 1600, cobertura 8, em 27961 ms | **vale** (prova abaixo) |
| H5 | **Grafo esparso basta.** Grau máximo pequeno em G deixaria g_k fácil. | literatura | contar independentes de tamanho dado segue #P-completo com grau máximo 3 `[NÃO LIDO — só resultado de busca]` | **cai** |
| H6 | **Cordais.** Se G é cordal, c_k(G) sai pela ordem de eliminação, e independentes por tamanho também. | não testada | c_k: Hoede–Li e RTL, já no lab; independentes em cordais `[relato: de memória, NÃO LIDO]` | **aberta** |
| H7 | **A soma pode ser fácil sem as partes.** g_k só pede c_k(G) + c_k(Ḡ). Existe classe em que a soma é fácil e cada parte é difícil? | não testada | — | **aberta**; se existir, é a única em que a zona cinzenta sai fácil e o clique não |

**Provas curtas.**

- *H1.* Em Ḡ, cada par ausente de G vira aresta e vice-versa, então a_Ḡ(S) = C(k,2) − a_G(S). A condição
  0 < a < C(k,2) não muda. ∎ Consequência: **o conjunto cinzento sozinho não separa G de Ḡ**, e ω(G) e ω(Ḡ) costumam
  ser diferentes. Para tirar ω, é preciso também o número de ausentes de cada grupo, como na §5. É por isso que a
  §5 achou K_n e o vazio com a mesma zona cinzenta: os dois são complementos.
- *H4.* Seja C uma cobertura das ausentes H (no script, as pontas de um emparelhamento maximal: no máximo 2τ
  vértices) e R = o resto. R não tem ausente dentro. Um clique de G é S ∪ T, com S ⊆ C sem ausente dentro e T ⊆ R
  sem ausente para S; então c_k(G) = Σ_S C(|R livre de S|, k − |S|). Um grupo todo ausente tem no máximo um vértice
  em R; então c_k(Ḡ) se conta pelos subconjuntos de C. Os dois somam 2^|C| ≤ 4^τ termos de custo polinomial. ∎

**Amostragem (H2), a saída inteira de `amostragem 40 100000`** (G(40, 1/2), ω = 7):

| k | C(40,k) | cliques | grupos todo ausentes | g_k exato | g_k estimado | erro relativo | cliques vistos na amostra |
|--:|--:|--:|--:|--:|--:|--:|--:|
| 3 | 9880 | 1162 | 1336 | 7382 | 7.392315e3 | 1.40e-3 | 11705 |
| 6 | 3838380 | 102 | 226 | 3838052 | 3.838073e6 | 5.45e-6 | 2 |
| 7 | 18643560 | 8 | 20 | 18643532 | 1.864356e7 | 1.50e-6 | 0 |
| 8 | 76904685 | 0 | 0 | 76904685 | 7.690469e7 | 0 | 0 |

A amostra acerta g_7 com erro de 1.5 em um milhão e não vê nenhum dos 8 cliques de tamanho 7. O que decide ω mora no
que **não** é cinzento, e é uma fração de cerca de 4 em 10 milhões da camada.

**Leitura.**

- **Onde a zona cinzenta sai em tempo polinomial**, medido ou provado aqui: camada de tamanho fixo (§6), árvores e
  seus complementos (H3), ausentes com cobertura τ = O(log n) (H4, que dá 4^τ = poli). Pela literatura: largura de
  árvore p, em O(2^p · p · n³) para independentes por tamanho (Wan, Tu, Zhang e Li, *Appl. Math. Comput.* 332, 2018)
  `[NÃO LIDO — só resultado de busca]`.
- **Em todas essas classes o clique máximo já é fácil.** Em H4, ω = n − τ e τ sai em 2^τ · poli. Em H3, ω ≤ 2.
- [juízo] O padrão: achar a zona cinzenta depressa exige saber c_k(G) depressa, e isso já resolve o clique. A
  única saída que sobra é H7, uma classe em que a soma c_k(G) + c_k(Ḡ) é fácil e cada parcela não. Não foi achada
  nem descartada.
- Estado: exploratório, sem parecer de `revisor-critico`.
