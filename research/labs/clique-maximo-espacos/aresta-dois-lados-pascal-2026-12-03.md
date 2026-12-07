---
id: research.labs.clique-maximo-espacos.aresta-dois-lados-pascal-2026-12-03
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-03
atualizado_em: 2026-12-07
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# A aresta e a não-aresta indo para a direita na linha de Pascal: os dois lados de cada par

**Autor intelectual:** Guilherme Farias Lima. Pedido dele em chat (2026-12-03): *"grafos possuem uma simetria (linha
da tabela de pascal); para grafos aleatórios essa simetria se desloca para V - 2, por causa das arestas que são
removidas, por causa da teoria de ramsey, o que acontece de um lado afeta o outro; partindo que vc sabe todos ids das
arestas, faça um estudo de como essa aresta vai afetando os outros cliques (indo para direita na tabela de pascal)
tanto para uma aresta quanto para uma não aresta"*. O agente (arquiteto, em chat) escreveu o script, rodou e registrou.

**Estado:** exploratório, sem parecer de `revisor-critico` nem de `revisor-integrador` (`AGENTS.md` §2.5).

**Fonte de todo número:** `experimentos/aresta-dois-lados-pascal.js`, Node `v26.7.0`, saída inteira em
`experimentos/aresta-dois-lados-pascal.saida.txt` (comando: `node aresta-dois-lados-pascal.js`, sementes fixas no
código). Cada tabela abaixo diz de que seção (S0–S4) da saída ela saiu.

## 0. Precedência (ler antes)

**Interna.** O centro desta nota já está no lab:

- A regra da troca: trocar o par `uv` muda os `k`-cliques pelos `(k-2)`-cliques dos vizinhos comuns e os `k`-independentes
  pelos `(k-2)`-independentes dos não-vizinhos comuns. Está provada e conferida no §1 de
  [[research/labs/clique-maximo-espacos/relatorio-2026-10-29.md]] (`teste-delta.js`, `casos=1993 erros=0`).
- A linha de Pascal da aresta, `L_e[j]`, com `L_e[j] = C(n-2, j)` em `K_n`, está em
  [[research/labs/clique-maximo-espacos/pascal-porcentagem-2026-11-28.md]] §1.
- O caso `k=3` dos dois lados (Goodman) foi conferido em `teste-goodman.js` (mesmo relatório, §1).

**Externa.**

- Identidade da aresta: Hoede & Li (1994), Corolário 3.6, como a fronteira do lab registra (§5 de
  [[research/labs/clique-maximo-espacos/fronteira.md]]). Esta nota não releu o artigo.
- Goodman (1959) é o caso `k=3` da conta dos dois lados `[NÃO LIDO — citado de memória, como em relatorio-2026-10-29]`.
- A pergunta "quantos `K_k` monocromáticos no mínimo" é o **problema da multiplicidade de Ramsey**. Uma busca padrão
  em 2026-12-03 devolveu, só por resultados de busca `[NÃO LIDO — só resultados de busca]`:
  - para `K_4`, a constante está entre `0.0287` (Nieß, [arXiv:1207.4714](https://arxiv.org/abs/1207.4714)) e cerca de
    `0.0303` (construção de Thomason), e o valor exato é aberto;
  - Parczyk, Pokutta, Spiegel e Szabó ([arXiv:2206.04036](https://arxiv.org/abs/2206.04036)) melhoraram a cota de cima.

O que esta nota acrescenta ao lab:

- as **três classes** em que cada par divide os outros `V-2` vértices;
- as duas linhas de cada par medidas **lado a lado**, ao longo de `k`, para aresta e para não-aresta;
- o teste da simetria de Pascal em `G(n,p)`, em Paley(29) e num clique plantado;
- a descida de Ramsey vista nível a nível.

## 1. Definições

- **Id do par:** a posição de `{u,v}` na ordem lexicográfica dos `C(n,2)` pares (`0-1` é o id 0, `0-2` é o id 1, ...).
  Todo par tem id, seja ele aresta ou não.
- **As três classes de um par.** Os `n-2` vértices fora de `{u,v}` se dividem em:
  - `a` **vizinhos comuns**: ligados a `u` e a `v`. Só servem aos cliques que passam por `uv`;
  - `b` **não-vizinhos comuns**: soltos de `u` e de `v`. Só servem aos conjuntos independentes que passam por `uv`;
  - `s` **divididos**: ligados a exatamente um dos dois. Não servem a nenhum dos lados.
- **Linha da aresta do par:** `A[j]` = número de cliques de `G` com `j` vértices, todos entre os `a`.
- **Linha da não-aresta do par:** `B[j]` = número de cliques do complemento com `j` vértices, todos entre os `b`.
- `j` é quantos vértices entram **além** de `u` e `v`, então o nível do grafo é `k = j + 2`. "Ir para a direita" é
  subir `j`.
- **Real e potencial.**
  - Se `uv` é aresta, `A` é **real**: `A[j]` cliques de tamanho `j+2` passam por `uv` agora. `B` é **potencial**: são os
    independentes que nasceriam se `uv` saísse.
  - Se `uv` é não-aresta, é o contrário: `B` é real e `A` é potencial.

## 2. Proposições

**Proposição 1 (a troca).** Trocar `uv` muda `c_k` por `∓A[k-2]` e `i_k` por `±B[k-2]`, com o sinal de cima quando
`uv` é aresta. Todo clique e todo independente que não contém `{u,v}` fica igual.

*Prova.* É o §1 de `relatorio-2026-10-29.md`. ∎

**Proposição 2 (os dois lados disputam os mesmos `V-2`).**
- `a + b + s = n - 2`, `A[j] ≤ C(a, j)` e `B[j] ≤ C(b, j)`.
- Em `K_n`: `a = n-2`, `b = s = 0` e `A[j] = C(n-2, j)`.

*Prova.* As três classes são disjuntas e cobrem os `n-2` vértices: um vértice é ligado a `u` e a `v`, aos dois não, ou
a só um deles. `A[j]` conta subconjuntos de tamanho `j` dos `a`, então `A[j] ≤ C(a, j)`. O mesmo vale para `B`. ∎

Leitura: um vértice que ajuda a linha da aresta **não pode** ajudar a linha da não-aresta do mesmo par. Pela
identidade de Vandermonde, a linha `V-2` de Pascal do par se reparte nas três classes:
`C(n-2, j) = Σ C(a, i)·C(b, l)·C(s, j-i-l)`.

**Proposição 3 (o potencial das não-arestas).** `Σ_{uv não-aresta} A[k-2]` é o número de conjuntos de `k` vértices
aos quais falta exatamente um par.

*Prova.* Um desses conjuntos contém as duas pontas `u, v` do par que falta. Os outros `k-2` vértices são ligados a
`u`, a `v` e entre si, então formam um clique de `k-2` vértices entre os `a` de `uv`. A volta é igual. ∎

**Proposição 4 (no aleatório, a linha não sabe se o par é aresta).** Em `G(n,p)`, `A` e `B` de um par não dependem do
sorteio de `uv`. Além disso:
- `E[A[j]] = C(n-2, j) · p^(2j + C(j,2))`;
- `E[B[j]] = C(n-2, j) · q^(2j + C(j,2))`, com `q = 1-p`.

*Prova.* `A` e `B` dependem só dos pares que não são `uv`, e em `G(n,p)` os pares são sorteados de forma independente.
Um conjunto de `j` vértices conta em `A` quando os `2j` pares até `u` e até `v` e os `C(j,2)` pares internos estão
todos presentes. Isso tem probabilidade `p^(2j+C(j,2))`, e são `C(n-2, j)` conjuntos. Para `B`, troque `p` por `q`. ∎

**Corolário (o passo para a direita).** A razão entre dois níveis seguidos da linha esperada é
`E[A[j+1]] / E[A[j]] = (n-2-j)/(j+1) · p^(j+2)`.
- O primeiro fator é o passo de Pascal da linha `V-2`.
- O segundo é o **custo** do passo: o vértice novo precisa se ligar a `u`, a `v` e aos `j` que já estão.
- Esse custo cresce com `j`. Por isso a linha é cortada cada vez mais forte à direita.

## 3. Resultados

### 3a. Um grafo com os ids (S0)

`G(10, 0.5)`, semente 7, com `c_k = 1 10 24 18 4` (então `ω = 4`) e `i_k = 1 10 21 11`. A saída tem os 45 pares;
alguns deles:

| id | par | tipo | a | b | s | A[j], j=0.. | B[j], j=0.. | leitura |
|---|---|---|---|---|---|---|---|---|
| 6 | 0-7 | aresta | 3 | 4 | 1 | 1 3 2 | 1 4 3 | tirar 0-7 mata 3 triângulos e 2 `K_4`, e cria 4 trios e 3 quartetos independentes |
| 15 | 1-8 | aresta | 4 | 0 | 4 | 1 4 1 | 1 | tirar 1-8 mata 4 triângulos e 1 `K_4`, e não cria nenhum independente novo |
| 8 | 0-9 | não-aresta | 4 | 2 | 2 | 1 4 4 1 | 1 2 | pôr 0-9 cria 4 triângulos, 4 `K_4` e **1 `K_5`** (`ω` sobe para 5), e mata 2 trios independentes |
| 13 | 1-6 | não-aresta | 4 | 1 | 3 | 1 4 4 1 | 1 1 | o mesmo `K_5` em potencial, com outro par |

As não-arestas de ids 8, 13 e 21 têm o `A` mais longo do grafo: o maior clique **em potencial** passa por pares que
faltam.

### 3b. Conferências exatas (S1)

60 grafos, com `n` de 8 a 16 e `p ∈ {0.3, 0.5, 0.7, 0.9}`, deram 4115 pares e **zero erros** em cada teste:

| teste | erros |
|---|---|
| contagem dupla `Σ_arestas A[k-2] = C(k,2)·c_k` e `Σ_não-arestas B[k-2] = C(k,2)·i_k` | 0 |
| troca recontada do zero (Prop. 1), em todo par e todo `k` | 0 |
| quase-cliques por força bruta, `n ≤ 16` (Prop. 3) | 0 |
| `a + b + s = n - 2`, `A[j] ≤ C(a,j)`, `B[j] ≤ C(b,j)` (Prop. 2) | 0 |

As provas da §2 já dão esses resultados. O zero confirma a **implementação**, não acrescenta evidência.

### 3c. A simetria de Pascal, e para onde ela vai (S2/S3)

Em cada tabela, `pico` é o `j` do maior valor da linha e `alcance` é o último `j` com valor positivo, os dois em média
sobre os pares. Lembre que `k = j + 2`.

**Controle `K_12`:** a linha do par é a linha 10 de Pascal, `1 10 45 120 210 252 ...` [relato: linha `Pascal` do controle K_n em S2/S3 da saída]. Ela é simétrica, com pico em
`j = 5 = (V-2)/2`, isto é, `k = V/2 + 1 = 7`. A linha do grafo inteiro, `C(12, k)`, tem o eixo em `k = 6`. **O eixo
do par fica um nível à direita do eixo do grafo, e a linha do par tem 2 vértices a menos.** Esse é o "V-2" do pedido,
no grafo completo.

**`G(24, p)`, 10 grafos por linha:**

| p | tipo | média a | média b | média s | pico A | alcance A | pico B | alcance B |
|---|---|---|---|---|---|---|---|---|
| 0.3 | aresta | 2.12 | 10.49 | 9.39 | 0.65 | 1.35 | 2.75 | 5.02 |
| 0.3 | não-aresta | 2.13 | 10.36 | 9.51 | 0.66 | 1.33 | 2.73 | 4.96 |
| 0.5 | aresta | 5.56 | 5.43 | 11.01 | 1.52 | 2.79 | 1.48 | 2.69 |
| 0.5 | não-aresta | 5.59 | 5.37 | 11.04 | 1.53 | 2.82 | 1.44 | 2.69 |
| 0.7 | aresta | 11.09 | 1.83 | 9.08 | 2.97 | 5.56 | 0.57 | 1.14 |
| 0.7 | não-aresta | 11.21 | 1.76 | 9.04 | 3.01 | 5.55 | 0.54 | 1.15 |
| 0.9 | aresta | 17.96 | 0.21 | 3.83 | 6.17 | 11.42 | 0.02 | 0.19 |
| 0.9 | não-aresta | 17.90 | 0.26 | 3.84 | 6.14 | 11.42 | 0.02 | 0.24 |

O pico de Pascal da linha `V-2 = 22` seria `j = 11`.

Linha média de `A` das arestas para `p = 0.5`, contra a esperança da Prop. 4 e contra Pascal:

| j | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| A médio (arestas) | 1 | 5.56 | 7.26 | 2.94 | 0.33 |
| E[A] | 1 | 5.50 | 7.22 | 3.01 | 0.45 |
| Pascal C(22, j) | 1 | 22 | 231 | 1540 | 7315 |
| A / Pascal | 1 | 0.2528 | 0.0314 | 0.0019 | 0.0000 |
| A[j+1] / A[j] | 5.562 | 1.306 | 0.405 | 0.114 | — |

O passo de `j=1` para `j=2` previsto pelo corolário é `(21/2) · 0.5³ = 1.3125`, e o medido é `1.306`.

**O que a tabela mostra:**

1. **A simetria da linha morre no aleatório.**
   - A linha do par deixa de ser simétrica: o pico sai de `j = 11` e vai para `j ≈ 1.5` em `p = 0.5`, e para `j ≈ 6.2`
     em `p = 0.9`.
   - A fração que sobra de Pascal (`A/Pascal`) cai como `p^(2j + C(j,2))`, mais rápido que exponencial: cada passo para
     a direita custa `p^(j+2)`.
   - A aresta "afeta" pouco os cliques grandes. Quase todo o efeito dela fica nos primeiros 2 a 3 níveis à direita, com
     `p ≤ 0.7`.
2. **Aresta e não-aresta têm a mesma linha no aleatório** (Prop. 4).
   - As duas linhas da tabela batem dentro da flutuação: `a` deu 5.56 contra 5.59, e o alcance de `A`, 2.79 contra 2.82,
     em `p = 0.5`.
   - Em `G(n,p)`, **ser aresta não muda a linha**. Muda só se ela é real ou potencial.
3. **A simetria que sobrevive é entre os lados, não dentro da linha.**
   - Em `p = 0.5` as esperanças de `A` e de `B` são iguais (Prop. 4 com `p = q`).
   - Com `p ≠ 0.5`, um lado cresce na proporção em que o outro encolhe. Por exemplo, `A` de `p = 0.3` tem a mesma
     esperança que `B` de `p = 0.7`.
4. **"O que acontece de um lado afeta o outro"** aparece, por par, como `cov(a, b) < 0`:

   | p | cov(a,b) medida | conta multinomial `-(n-2)p²q²` |
   |---|---|---|
   | 0.3 | -0.880 | -0.970 |
   | 0.5 | -1.258 | -1.375 |
   | 0.7 | -0.662 | -0.970 |
   | 0.9 | -0.140 | -0.178 |

   - O sinal e a ordem de grandeza batem com a conta multinomial, que trata um par sozinho.
   - A medida junta pares do mesmo grafo, que não são independentes. A diferença em `p = 0.7` (-0.662 contra -0.970)
     **não foi explicada** e não foi testada com mais grafos.
5. **Flutuação.**
   - As médias de 10 grafos ficam longe da esperança em alguns níveis. Em `p = 0.3`, `B[3]` médio deu 52.50 contra
     62.14; em `p = 0.7`, `A[3]` deu 69.68 contra 62.14.
   - `Σ_arestas A[k-2] = C(k,2)·c_k` faz a média depender da contagem de cliques do grafo inteiro, que varia muito entre
     grafos.
   - A Prop. 4 é exata. A diferença é de amostra, mas isso não foi testado com mais grafos `[juízo]`.

### 3d. Estrutura: quando aresta e não-aresta deixam de ser iguais (S2/S3)

**Paley(29)** (exato, um grafo):

| tipo | a | b | s | A | B |
|---|---|---|---|---|---|
| aresta (203 pares) | 6 | 7 | 14 | 1 6 6 0 | 1 7 9 2 |
| não-aresta (203 pares) | 7 | 6 | 14 | 1 7 9 2 | 1 6 6 0 |

- Os `a` medidos, 6 na aresta e 7 na não-aresta, são os parâmetros `λ = (q-5)/4` e `μ = (q-1)/4` do grafo
  fortemente regular de Paley para `q = 29`.
- **A linha `B` da aresta é a linha `A` da não-aresta, e vice-versa:** o grafo é autocomplementar. A troca de lados
  é exata, par a par.
- No Paley, **a aresta carrega menos clique que a não-aresta**. A aresta alcança `j = 2` (`k = 4 = ω`). A não-aresta,
  se entrasse, criaria 2 cliques `K_5`.
- Em todo par e em todo nível, o lado real é menor ou igual ao potencial: aresta com `A ≤ B` e não-aresta com
  `B ≤ A`. Pela Prop. 1, então, **nenhuma troca de um só par baixa os monocromáticos `K_3`, `K_4` ou `K_5` do
  Paley(29)**. Isso foi lido das duas linhas acima. A saída dá médias, mas o pico e o alcance médios são inteiros (S2/S3), o que é
  coerente com todos os pares do mesmo tipo terem a mesma linha; não foi impresso par a par.

**Clique plantado** (`G(30, 0.5)` com os vértices 0 a 9 formando um clique, 5 grafos):

| tipo | a | alcance A | A[4] | A[6] |
|---|---|---|---|---|
| aresta | 9.46 | 5.10 | 34.11 | 8.13 |
| não-aresta | 8.53 | 4.43 | 14.18 | 1.44 |

Com estrutura, a linha da aresta vai mais longe para a direita: no nível `j = 6` ela tem 5,6 vezes o valor da linha
da não-aresta.
- **No aleatório**, o id do par diz se ele é aresta, mas a linha dele não depende disso.
- **No grafo com estrutura**, as linhas de arestas e de não-arestas se separam, e é dessa separação que vem a
  informação.

### 3e. Ramsey nível a nível (S4)

A descida parte de `G(n, 1/2)` e repete o passo: troca o par cuja troca mais baixa os `K_k` monocromáticos
(`c_k + i_k`) de um nível alvo. Pela Prop. 1, a queda que a troca dá é `A[k-2] - B[k-2]` para uma aresta e
`B[k-2] - A[k-2]` para uma não-aresta. A descida para quando nenhum par baixa mais. São 5 grafos por linha.

**Monocromáticos por nível, média de 5 grafos:**

| n | alvo | quando | k=3 | k=4 | k=5 | k=6 |
|---|---|---|---|---|---|---|
| 18 | — | antes | 197.8 | 84.8 | 12.4 | 0.4 |
| 18 | `K_3` | depois | **168** | 40.8 | 1.2 | 0 |
| 18 | `K_4` | depois | 168.6 | 21.2 | 0 | 0 |
| 24 | — | antes | 513.4 | 345.2 | 83.2 | 5.2 |
| 24 | `K_4` | depois | 440.2 | 134.6 | 1.4 | 0 |
| 24 | `K_5` | depois | 464 | 200.4 | 0.4 | 0 |

**Pares estáveis no fim da descida**, isto é, pares cuja troca não baixa os monocromáticos daquele nível:

| n | alvo | k=3 | k=4 | k=5 |
|---|---|---|---|---|
| 18 | `K_3` | 100% / 100% | 82.9% / 86.2% | 93.4% / 93.5% |
| 18 | `K_4` | 96.4% / 100% | 100% / 100% | 100% / 100% |
| 24 | `K_4` | 99.3% / 100% | 100% / 100% | 95.8% / 100% |
| 24 | `K_5` | 70.7% / 68.3% | 72.8% / 69.8% | 100% / 100% |

Em cada célula, o primeiro número é das arestas e o segundo, das não-arestas.

**Controle de Goodman.** O mínimo de triângulos monocromáticos para `n` par é `n(n-2)(n-4)/24`. Isso dá 168 para
`n = 18` e 440 para `n = 24`; a conta é de `node -e` nesta sessão, que conferiu também `C(n,3) − n·d₁·d₂/2`. A descida
com alvo `K_3` chegou a 168 em média em `n = 18`. Como 168 é o mínimo, **os 5 grafos chegaram ao mínimo de Goodman**.

**O que a tabela mostra:**

1. **Equilibrar um nível arrasta os vizinhos.**
   - Mirar `K_4` deixa os níveis 3 e 5 quase estáveis (95,8% a 100%).
   - Mirar `K_5` deixa os níveis 3 e 4 só cerca de 70% estáveis [juízo: arredonda os 68,3% a 72,8% da tabela].
   - Ir para a direita na linha propaga o equilíbrio. Ir para a esquerda, a partir de um nível alto, propaga menos.
2. **A descida derruba os monocromáticos abaixo do aleatório,** mas não chega no melhor conhecido.
   - `K_4` em `n = 18` caiu de 84,8 para 21,2. O aleatório esperado é `2·C(18,4)·2^-6 = 95,6`.
   - O mínimo conhecido para `n = 18` seria 9 (Piwakowski–Radziszowski) `[NÃO LIDO — só resultado de busca]`, então a
     descida por um só par fica presa em mínimos locais.

## 4. Resposta ao pedido

- **"Grafos possuem uma simetria (linha de Pascal)".**
  - Em `K_n`, a linha do grafo é `C(n, k)`, com eixo em `n/2`.
  - Cada par tem a sua própria linha, `C(n-2, j)`: a linha `V-2`, com eixo em `k = V/2 + 1` (Prop. 2, controle da §3c).
- **"No aleatório se desloca para V-2".**
  - O que se mede é que a linha de cada par vive dentro dos `V-2` vértices restantes, e só dentro dos `a` vizinhos
    comuns.
  - A simetria **dentro** da linha não sobrevive. O pico vai para `j ≈ 1.5` em `p = 1/2` (§3c), e cada passo para a
    direita custa `p^(j+2)` (corolário da Prop. 4).
- **"O que acontece de um lado afeta o outro".**
  - É exato par a par. Os `V-2` vértices são disputados: o que serve ao lado da aresta (`a`) não serve ao lado da
    não-aresta (`b`). A Prop. 2 dá isso, e `cov(a, b) < 0` mede.
  - Trocar o par move as duas linhas ao mesmo tempo, em sentidos opostos (Prop. 1).
  - A simetria que fica é **entre os lados**: `A` em `p` vale o mesmo que `B` em `1-p`. Em Paley ela é exata.
- **"Aresta e não-aresta".**
  - No aleatório, as duas têm a **mesma linha** (Prop. 4). A diferença é só real contra potencial.
  - A não-aresta carrega o **clique em potencial**: no exemplo da §3a, o `K_5` que ainda não existe aparece só nas
    linhas de não-arestas.
  - Em grafo com estrutura, as linhas se separam. No clique plantado a aresta vai mais longe (§3d); no Paley, a
    não-aresta.

## 5. Fronteira: o que isto move

- **Instrumento, não avanço** (`AGENTS.md` §2.13). Nada aqui move um número da §1 de
  [[research/labs/clique-maximo-espacos/fronteira.md]]: os tetos de C500.9, C1000.9 e C2000.9.
- **A ponte possível com o alvo do lab** `[hipótese]`:
  - a linha `A` de uma aresta é o que o teto de theta por aresta tenta limitar
    (`theta-escala-2026-12-03.md`);
  - o alcance de `A` é `ω(G[vizinhos comuns])`;
  - esta nota não testou nada em C1000.9.
- **Fronteira externa mais perto da pergunta "um lado afeta o outro"**: a multiplicidade de Ramsey de `K_4`, que é
  aberta entre 0,0287 e cerca de 0,0303 (§0, `[NÃO LIDO]`).
  - As linhas `A` e `B` são o gradiente exato da troca de um par, para todo nível de uma vez.
  - Isso não basta para mover a constante assintótica: a descida de um par fica presa em `n = 18` (§3e).
  - Abrir essa linha exige `fronteira.md` própria, com delta e prazo. Fica registrado como oportunidade, não como linha
    aberta.

## 6. Limites

- `n ≤ 30`, com máscara de 32 bits. As linhas são contadas listando cliques, o que custa exponencial no pior caso
  (`relatorio-2026-10-29.md` §2).
- As médias de `G(n,p)` usam 10 grafos por `p`, e as do plantado e da descida, 5. A flutuação entre grafos é grande
  (§3c, item 5).
- A estabilidade do Paley(29) foi lida para um só primo. Ela não foi conferida em outros Paley.
- A descida é gulosa, de um par por vez, e não é comparada a nenhum método publicado.

## 7. Como reproduzir

```bash
cd research/labs/clique-maximo-espacos/experimentos
node aresta-dois-lados-pascal.js > aresta-dois-lados-pascal.saida.txt
```

Roda em menos de 1 s, pelo `time` desta sessão (`real 0m0.825s`).

## 8. Cruzar, num vértice, as arestas contra as não-arestas (2026-12-07)

**Pergunta do Guilherme em chat (2026-12-07):** *"qual a conclusão do efeito da aresta? qual o resultado de cruzar os
resultados das arestas de um vértice contra as não arestas?"*

**Fonte de todo número desta seção:** `experimentos/aresta-dois-lados-vertice.js`, Node `v26.7.0`, saída em
`experimentos/aresta-dois-lados-vertice.saida.txt` (comando `node aresta-dois-lados-vertice.js`, sementes fixas).
As seções da saída são V1 a V4.

### 8a. Definições

Para cada vértice `v`, some as linhas dos `n-1` pares que tocam `v`:

- `RA(v)[j]` = soma de `A_vw[j]` nas **arestas** `vw`: os cliques **reais** que passam por `v`;
- `PA(v)[j]` = soma de `A_vw[j]` nas **não-arestas** `vw`: os cliques **em potencial** por `v`;
- `RB`, `PB`: o mesmo para os conjuntos independentes;
- o cruzamento é a **média por par**: `RA/d` (por aresta de `v`) contra `PA/(n-1-d)` (por não-aresta de `v`), com
  `d` o grau de `v`.

### 8b. Proposições

**Proposição 5.** `RA(v)[j] = (j+1)·c_{j+1}(G[N(v)])`. Somadas, as arestas de `v` dão a linha de cliques da
vizinhança de `v`: é a linha de Pascal do vértice, de tamanho `V-1`.

*Prova.* Um clique com `v` e mais `j+1` vértices aparece em `A_vw[j]` uma vez para cada um dos seus `j+1` vértices
`w ≠ v`. ∎

**Proposição 6.** `PA(v)[j]` é o número de conjuntos de `j+2` vértices que contêm `v` e aos quais falta exatamente um
par, sendo que esse par toca `v`.

*Prova.* É a Prop. 3 restrita aos pares que tocam `v`. ∎

**Proposição 7 (o viés de uma vaga).** Em `G(n,p)`, dado o grau `d` de `v`:
- `E[A_vw[j]] = C(d-1, j)·p^(j + C(j,2))` quando `vw` é aresta;
- `E[A_vw[j]] = C(d, j)·p^(j + C(j,2))` quando `vw` é não-aresta;
- a razão entre as duas é `(d-j)/d`.

*Prova.* Os vizinhos comuns de `v` e `w` estão em `N(v) \ {w}`. Na aresta, `w` ocupa uma das `d` vagas de `N(v)`, e
sobram `d-1` candidatos; na não-aresta sobram os `d`. Cada `j`-conjunto de candidatos entra quando os seus `j` pares
até `w` estão presentes (probabilidade `p^j`) e ele é clique (probabilidade `p^C(j,2)`). ∎

Isto **não** contradiz a Prop. 4. Lá o par está sozinho e o seu vizinho comum é procurado entre os `n-2`; aqui o grau
de `v` está fixo.

**Proposição 8 (uma aresta nova sobe no máximo um degrau).** Seja `rA + 2` o maior clique com `v`, e `pA + 2` o maior
clique com `v` que nasce de uma aresta nova em `v`. Então `pA ≤ rA + 1`.

*Prova.* Um clique que contém a aresta nova `vw`, sem o vértice `w`, é um clique com `v` que já existia. ∎

### 8c. Conferências exatas (V1)

Foram 440 vértices de 40 grafos (sementes 1 a 40 no laço do V1, linha 61 do script), com `n` de 8 a 14. Deram **0 erros** em cada teste:
- a Prop. 5;
- a mesma conta no complemento;
- a Prop. 6 por força bruta.

### 8d. O cruzamento no grafo aleatório (V2)

`G(24, p)`, 10 grafos. "Razão" é a média por aresta dividida pela média por não-aresta, e "prevista" é
`Σ_v C(d-1, j) / Σ_v C(d, j)` (Prop. 7).

| p | j (k) | média por aresta | média por não-aresta | razão medida | razão prevista | corr(RA/d, PA/(n-1-d)) |
|---|---|---|---|---|---|---|
| 0.5 | 1 (3) | 5.15 | 5.72 | 0.900 | 0.913 | 0.823 |
| 0.5 | 2 (4) | 6.22 | 7.68 | 0.811 | 0.833 | 0.849 |
| 0.5 | 3 (5) | 2.43 | 3.23 | 0.753 | 0.759 | 0.844 |
| 0.9 | 4 (6) | 1661.75 | 2084.04 | 0.797 | 0.808 | 0.610 |
| 0.9 | 8 (10) | 2483.46 | 4169.65 | 0.596 | 0.622 | 0.567 |

**O que a tabela mostra:**

1. **No aleatório, a não-aresta de um vértice sempre parece mais rica que a aresta.** Isso não é informação: é a vaga
   que o próprio `w` ocupa. A Prop. 7 prevê a razão com erro entre 0.006 e 0.026 nas cinco linhas (diferenças por `node -e` sobre a tabela: 0.013, 0.022, 0.006, 0.011, 0.026).
   - A medida ficou **abaixo** da prevista nas cinco. O resto não foi explicado `[hipótese: a Prop. 7 fixa só o grau, e
     a densidade de dentro de N(v) varia entre os vértices]`.
2. **As duas médias andam juntas** (correlação de 0.567 a 0.849). Os dois lados medem a mesma coisa: quão denso é
   `N(v)` por dentro.
3. **A diferença quase não depende do grau:** a correlação com o grau vai de -0.239 a 0.024. A Prop. 7 já tira o grau
   do cruzamento.

### 8e. O cruzamento com estrutura (V3)

**Paley(29).** Todos os vértices têm as mesmas linhas, como o script conferiu (`true`).

| j | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| média por aresta | 1 | 6 | 6 | 0 |
| média por não-aresta | 1 | 7 | 9 | 2 |

Em todos os níveis, a não-aresta passa a aresta. O cruzamento não separa nenhum vértice de outro.

**Clique plantado** de 10 vértices **sorteados** em `G(30, 0.5)`, 20 grafos. Sortear os vértices impede que o id
entregue a resposta. Cada placar ordena os vértices, e a tabela diz o quanto ele acha os vértices do clique:
- `AUC` é a probabilidade de um vértice do clique ficar acima de um de fora (0.5 é o acaso);
- `top10` é a fração do clique entre os 10 primeiros.

| j (k) | grau | RA[j] (só arestas) | PA[j] (só não-arestas) | RA/d − PA/(n−1−d) (cruzado) | RA[j] − PA[j] |
|---|---|---|---|---|---|
| 2 (4) | 0.892 / 0.750 | 0.978 / 0.920 | 0.482 / 0.240 | **0.988** / 0.915 | 0.981 / **0.935** |
| 3 (5) | 0.892 / 0.750 | 0.991 / 0.950 | 0.683 / 0.420 | **0.995** / **0.970** | 0.991 / 0.955 |
| 4 (6) | 0.892 / 0.750 | 0.995 / 0.970 | 0.734 / 0.500 | **0.997** / **0.975** | 0.996 / 0.970 |
| 5 (7) | 0.892 / 0.750 | 0.997 / 0.980 | 0.750 / 0.520 | **0.998** / **0.980** | 0.997 / **0.980** |
| 6 (8) | 0.892 / 0.750 | 0.997 / 0.980 | 0.750 / 0.555 | **0.999** / 0.975 | 0.997 / **0.980** |

Em cada célula, o primeiro número é a AUC e o segundo, o top10.

1. **A informação está no lado real.** `RA` sozinho já passa o grau: 0.978 contra 0.892 de AUC em `j = 2`, e sobe
   para a direita.
2. **O lado potencial sozinho quase não acha o clique:** AUC de 0.482 a 0.750.
3. **Cruzar ajuda pouco.** O cruzado tem a maior AUC em todos os níveis, mas o ganho sobre `RA` sozinho vai de 0.001 a
   0.010. No top10, o cruzado e `RA − PA` se alternam.
   - Serve como **régua**: a não-aresta mede o fundo (a densidade de `N(v)`), e a aresta mede o que passa do fundo.
   - Com 20 grafos, diferenças dessa ordem não estão separadas da flutuação `[juízo]`.

### 8f. Uma aresta nova num vértice (V4)

Contagens de vértices pela Prop. 8 (`pA − rA` vai de −15 a 1):

| grafo | vértices | num clique máximo | uma aresta nova sobe o maior clique de v | uma aresta nova em v sobe ω |
|---|---|---|---|---|
| G(24, 0.5), 10 grafos | 240 | 151 | 168 | 83 |
| G(24, 0.9), 10 grafos | 240 | 181 | 140 | 81 |
| plantado G(30, 0.5) + K10, 20 grafos | 600 | 208 | 370 | 14 |
| Paley(29) | 29 | 29 | 29 | 29 |

- O histograma de `pA − rA` nunca passa de 1, como a Prop. 8 garante.
- No aleatório, em 83 dos 240 vértices uma única aresta nova aumenta `ω`. O máximo do aleatório é frágil: muitos
  vértices estão a uma aresta de um clique maior.
- No plantado isso cai para 14 de 600. O clique plantado está longe do resto, e uma aresta só não o alcança.
- No Paley(29), **toda** não-aresta, em todo vértice, cria um `K_5`.

### 8g. Conclusão

**Sobre o efeito da aresta** (§2 a §4 e §8):

1. Em cada nível `k`, o efeito de uma aresta é exatamente o número de cliques de `k-2` vértices nos vizinhos comuns
   (Prop. 1).
2. Esse efeito some depressa para a direita: cada passo custa `p^(j+2)`, e quase todo ele fica nos 2 ou 3 níveis
   seguintes (§3c).
3. O lado da aresta e o lado da não-aresta disputam os mesmos `V-2` vértices (Prop. 2).

**Sobre o cruzamento no vértice:**

1. Somadas, as arestas de `v` dão a linha de Pascal de `v` (Prop. 5).
2. Somadas, as não-arestas de `v` dão os quase-cliques de `v` (Prop. 6).
3. No aleatório, o cruzamento só mostra a vaga que `w` ocupa (Prop. 7) e a densidade de `N(v)`, que os dois lados
   compartilham.
4. Com estrutura, quem acha o clique é o lado real. A não-aresta serve de régua, e cruzar ganha de 0.001 a 0.010 de AUC.

**Para o alvo do lab** `[juízo]`: o cruzamento por vértice é instrumento.
- Ele não substitui o teto de theta por aresta da fronteira.
- O alcance da linha `A` de cada aresta continua sendo `ω` da vizinhança comum, que é a conta cara.

### 8h. Limites

- `n ≤ 30`, e médias de 10 ou 20 grafos.
- O plantado tem um único clique de 10 vértices em densidade 0.5, que é um caso fácil. A AUC não foi medida em
  instâncias DIMACS.
- A diferença entre a razão medida e a prevista na §8d não foi explicada.

### 8i. Como reproduzir

```bash
cd research/labs/clique-maximo-espacos/experimentos
node aresta-dois-lados-vertice.js > aresta-dois-lados-vertice.saida.txt
```

Roda em cerca de 1,5 s, pelo `time` desta sessão (`real 0m1.506s`).
