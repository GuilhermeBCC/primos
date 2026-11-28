---
id: pascal-cliques.relatorio
tipo_documento: evidencia.resultado_processado
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-28
atualizado_em: 2026-11-28
tipo_enunciado: hipotese
estado_epistemico: em_teste
---

# Linha de Pascal nas arestas e contagem de cliques

**Estado:** resultado experimental + duas proposições com prova curta (§4). Não passou pela
barra de evidência (`AGENTS.md` §2.5): não há parecer do `revisor-critico` nem do
`revisor-integrador`. Nada aqui é descoberta.

**Fonte de todo número:** `pascal-cliques/pascal_cliques.js`, rodado com Node `v26.7.0`
(`saidas/ambiente.txt`). Cada tabela cita o arquivo em `saidas/` de onde saiu.

---

## 1. A hipótese do Guilherme

No grafo completo `K_n`, os cliques seguem a linha `n` de Pascal (para `n=7`:
`1 7 21 35 35 21 7 1`, total `2^7 = 128`).

A hipótese do Guilherme: cada aresta carrega uma parte dessa informação, como uma linha de
Pascal própria. Cada **não-aresta** tira uma porcentagem das arestas vizinhas. O que sobra
nas arestas deve dizer quantos cliques o grafo tem.

## 2. Definições

- `G` = grafo com `n` vértices. `e = (u,w)` = aresta de `G`.
- **Linha da aresta** `L_e[j]` = número de cliques de `G` que contêm `u` e `w` e mais `j`
  vértices (`j = 0 … n-2`).
- Em `K_n`, `L_e[j] = C(n-2, j)`. Para `n=7`: `1 5 10 10 5 1`, soma `2^5 = 32`.
- **Informação da aresta** = `soma(L_e) / 2^(n-2)`: fração dos cliques de `K_n` que a aresta
  ainda carrega.
- `N(e)` = vizinhos comuns de `u` e `w`. `m = |N(e)|`.
- **Não-aresta vizinha** de `e`: `(u,v)` ou `(w,v)` faltando.
- **Não-aresta distante** de `e`: `(x,y)` faltando, com `x` e `y` em `N(e)`.
- **Das arestas para o grafo:** `c_0 = 1`, `c_1 = n` e, para `k ≥ 2`,
  `c_k = (1 / C(k,2)) · Σ_e L_e[k-2]`. Motivo: um clique de `k` vértices tem `C(k,2)`
  arestas, e cada uma conta esse clique uma vez, no nível `k-2`.

## 3. As quatro regras

| regra | o que faz |
|---|---|
| **R1** (original) | começa com `C(n-2, j)`. Cada não-aresta vizinha multiplica o nível `j` por `1 - j/(n-2)` |
| **R2** | cada vértice `v ∉ N(e)` sai **uma vez**, com a fração da linha **atual**: `1 - j/m`, e depois `m` diminui 1 |
| **R3** | R2 + cada não-aresta distante multiplica o nível `j` por `1 - j(j-1)/(m(m-1))` |
| **R4** | R2 + inclusão-exclusão sobre as não-arestas distantes: `L_e[j] = Σ_T (-1)^{|T|} C(m - |V(T)|, j - |V(T)|)` |

Na R4, `T` percorre os subconjuntos das não-arestas distantes de `e`, e `V(T)` é o conjunto
das pontas dessas não-arestas.

**Os três erros da R1:**
1. Se `(u,v)` e `(w,v)` faltam, as duas tiram o mesmo vértice `v`. A R1 tira duas vezes.
2. A fração `j/(n-2)` é fixa. O certo é `j/m`, com `m` diminuindo a cada vértice que sai.
3. A R1 ignora as não-arestas distantes, que também matam cliques.

A R3 corrige 1, 2 e 3, mas conta duas vezes um clique morto por duas não-arestas distantes.
A R4 corrige isso também.

## 4. Proposições

**Proposição 1 (R2 dá a linha de Pascal dos vizinhos comuns).** Depois da R2,
`L_e[j] = C(m, j)`.

*Prova.* Vale `C(a, j) · (1 - j/a) = C(a-1, j)`, porque `C(a,j)(a-j)/a = C(a-1,j)`.
A linha começa em `C(n-2, j)`. Cada um dos `n-2-m` vértices fora de `N(e)` aplica essa
identidade uma vez e desce a linha um degrau. No fim ela está em `C(m, j)`. ∎

**Proposição 2 (R4 é exata).** Depois da R4, `L_e[j]` é exatamente o número de cliques de `G`
que contêm `e` e mais `j` vértices. Então os `c_k` da R4 são os números exatos de cliques.

*Prova.* Um clique que contém `e` é `{u,w} ∪ S`, com `S ⊆ N(e)` e nenhuma não-aresta
distante dentro de `S`. Seja `A_f` o conjunto dos `S` com `|S| = j` que contêm as duas
pontas da não-aresta `f`. Pela inclusão-exclusão, o número de `S` fora de todos os `A_f` é
`Σ_T (-1)^{|T|} |∩_{f∈T} A_f|`. E `|∩_{f∈T} A_f| = C(m - |V(T)|, j - |V(T)|)`: os vértices
de `V(T)` já estão em `S`, e escolhem-se os outros entre os `m - |V(T)|` restantes. Isso dá
a fórmula da R4. A passagem para `c_k` é a contagem dupla da §2. ∎

**Proposição 3 (clique máximo pelas linhas).** Seja `ω` o maior `k` com `c_k > 0` (pela R4).
Seja `Q` o conjunto das arestas com `L_e[ω-2] > 0` ("arestas quentes"). Então os cliques
máximos de `G` são exatamente os grupos de `ω` vértices em que todo par é aresta quente.

*Prova.* (⇒) Num clique máximo, cada aresta está nele, então `L_e[ω-2] ≥ 1` e a aresta é
quente. (⇐) Arestas quentes são arestas de `G`. Então `ω` vértices com todos os pares quentes
formam um clique de `G` de tamanho `ω`, que é o máximo. ∎

## 5. Resultados

### 5.1 Um grafo de exemplo (`n=7`, `p=0.5`, `seed=1`)

Fonte: `saidas/n7_p0.5_seed1.txt`.

Informação que sobra em cada aresta (fração dos 32 cliques de `K_7`):

| aresta | R1 | R2 | R3 | R4 | exato |
|---|---|---|---|---|---|
| 0-2 | 11.0% | 6.3% | 6.3% | 6.3% | 6.3% |
| 1-6 | 11.0% | 3.1% | 3.1% | 3.1% | 3.1% |
| 2-3 | 20.0% | 25.0% | 18.8% | 18.8% | 18.8% |
| 2-6 | 30.0% | 25.0% | 16.7% | 15.6% | 15.6% |
| 3-5 | 14.4% | 25.0% | 18.8% | 18.8% | 18.8% |

(As 13 arestas estão no arquivo; acima, 5 delas.)

Cliques por tamanho `k`:

| k | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | total |
|---|---|---|---|---|---|---|---|---|---|
| `K_7` | 1 | 7 | 21 | 35 | 35 | 21 | 7 | 1 | 128 |
| R1 | 1 | 7 | 13 | 9.5 | 3.5 | 0.6 | 0 | 0 | 34.6 |
| R2 | 1 | 7 | 13 | 8 | 2.8 | 0.4 | 0 | 0 | 32.2 |
| R3 | 1 | 7 | 13 | 8 | 2.1 | 0 | 0 | 0 | 31.1 |
| R4 | 1 | 7 | 13 | 8 | 2 | 0 | 0 | 0 | **31.0** |
| exato | 1 | 7 | 13 | 8 | 2 | 0 | 0 | 0 | **31** |

### 5.2 Erro médio do total de cliques em 2000 grafos aleatórios

Grafo aleatório `G(n,p)`: cada aresta existe com probabilidade `p`. "Erro" =
`|total da regra − total exato| / total exato`, média nos 2000 grafos. O exato é contado
testando os `2^n` subconjuntos de vértices.

| n | p | R1 | R2 | R3 | R4 | fonte |
|---|---|---|---|---|---|---|
| 7 | 0.3 | 11.4% | 0.3% | 0.0% | **0.0%** | `saidas/n7_p0.3_seed3.txt` |
| 7 | 0.5 | 14.4% | 2.4% | 0.2% | **0.0%** | `saidas/n7_p0.5_seed1.txt` |
| 7 | 0.8 | 13.8% | 9.5% | 0.6% | **0.0%** | `saidas/n7_p0.8_seed3.txt` |
| 10 | 0.3 | 29.9% | 1.1% | 0.1% | **0.0%** | `saidas/n10_p0.3_seed3.txt` |
| 10 | 0.5 | 39.9% | 9.1% | 1.0% | **0.0%** | `saidas/n10_p0.5_seed1.txt` |
| 10 | 0.8 | 46.7% | 35.9% | 2.2% | **0.0%** | `saidas/n10_p0.8_seed3.txt` |

O erro máximo e o desvio médio (em cliques) de cada regra estão nos mesmos arquivos.

O que a tabela mostra:
- O erro da R1 cresce com `n`: de 11–14% (`n=7`) para 30–47% (`n=10`).
- A R2 basta em grafo esparso (`p=0.3`). Em grafo denso (`p=0.8`) ela não basta.
- O que mais pesa no grafo denso são as não-arestas distantes (R2 → R3).
- A R4 deu 0.0% em todas as 12 000 execuções, como a Proposição 2 prevê.

### 5.3 Clique máximo

Fonte: os mesmos seis arquivos, bloco "Clique maximo (lido da R4)".

| n | p | seed | ω | cliques máximos encontrados | erros em 2000 grafos |
|---|---|---|---|---|---|
| 7 | 0.3 | 3 | 2 | 7 (o grafo não tem triângulo) | 0 |
| 7 | 0.5 | 1 | 4 | {2,3,4,5} {2,3,5,6} | 0 |
| 7 | 0.8 | 3 | 6 | {0,1,2,3,5,6} {0,1,2,4,5,6} | 0 |
| 10 | 0.3 | 3 | 4 | {0,2,4,9} | 0 |
| 10 | 0.5 | 1 | 4 | 7 cliques (lista no arquivo) | 0 |
| 10 | 0.8 | 3 | 7 | {0,1,2,4,5,6,9} {0,2,4,5,6,8,9} | 0 |

"Erro" quer dizer: tamanho errado, quantidade errada, ou um grupo que não é clique de verdade.
O script confere as três coisas contra a contagem exata.

## 6. Limites (o que este resultado **não** diz)

- **Custo.** A R4 percorre todos os subconjuntos das não-arestas distantes de cada aresta:
  até `2^{C(m,2)}` termos por aresta. É exponencial. Contar cliques é #P-difícil e achar o
  clique máximo é NP-difícil. Nada aqui sugere um método polinomial.
- **Leitura de R4.** A Proposição 2 mostra que a R4 é uma inclusão-exclusão escrita com
  números de Pascal. Ela é exata por construção. Por isso o 0.0% da §5.2 confirma a
  implementação, e não acrescenta evidência à hipótese além da prova.
- **R1–R3 são aproximações.** Elas não dão o clique máximo com segurança: deixam valores
  quebrados (ex.: R1 dá 0.6 em `k=5` na §5.1, e o exato é 0).
- **Amostra.** Só `n ∈ {7, 10}`, `p ∈ {0.3, 0.5, 0.8}`, 2000 grafos `G(n,p)` por caso.
  Não foi testado em grafos estruturados (ex.: DIMACS).

## 7. Pergunta aberta

A R3 erra 0.0–2.2% e custa pouco: um fator por não-aresta distante. Uma correção de segunda
ordem (só pares de não-arestas distantes) talvez feche quase todo o erro com custo
polinomial. Isso não foi testado.

## 8. Como reproduzir

Na pasta `pascal-cliques/`:

```bash
node pascal_cliques.js 7 0.3 3 2000
node pascal_cliques.js 7 0.5 1 2000
node pascal_cliques.js 7 0.8 3 2000
node pascal_cliques.js 10 0.3 3 2000
node pascal_cliques.js 10 0.5 1 2000
node pascal_cliques.js 10 0.8 3 2000
```

Argumentos: `n`, `p`, `seed`, número de grafos aleatórios. O gerador é `mulberry32`, então a
mesma seed dá o mesmo grafo.
