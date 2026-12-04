---
id: research.labs.clique-maximo-espacos.pascal-porcentagem-2026-11-28
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-28
atualizado_em: 2026-11-30
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Não-arestas tirando uma porcentagem da linha de Pascal da aresta

**Autor intelectual:** Guilherme Farias Lima. Pedido dele (2026-11-28): *"usando a linha de pascal do grafo de 7v,
cada aresta remove uma porcentagem da sua aresta vizinha; crie um grafo aleatório, quando encontrar uma não aresta
remova essa porcentagem das arestas vizinhas; quanto de informação fica em cada aresta, comparado com o número de
cliques total"*. Depois: *"precisamos corrigir os erros"*, *"testa com grafo de 10 vértices"* e *"como é feito o
reconhecimento do clique máximo"*. O agente (arquiteto, em chat) escreveu o script, rodou e registrou.

**Estado:** exploratório, sem parecer de `revisor-critico` nem de `revisor-integrador` (`AGENTS.md` §2.5).

**Fonte de todo número:** `experimentos/pascal-porcentagem.js`, Node `v26.7.0`. Cada tabela cita o arquivo
`experimentos/pascal-porcentagem-*.saida.txt` de onde saiu.

## 0. Precedência interna (ler antes)

O centro desta nota **não é novo neste lab**:

- O §1 de [[research/labs/clique-maximo-espacos/aresta-pascal-vizinhanca-2026-11-08.md]] já prova que as cliques
  que contêm a aresta `uv` são `{u,v} ∪ K`, com `K` clique de `G[N(u) ∩ N(v)]`. As Proposições 1 e 2 abaixo são essa
  mesma identidade, lida no grafo final (sem ordem de retirada). A tabela de precedência externa daquela nota
  (linha "§1 identidade de aresta") a atribui a Hoede & Li (1994), Corolário 3.6, lida lá no texto completo; esta
  nota não releu o artigo.
- A R4 é a inclusão-exclusão sobre as arestas ausentes dentro de `N(u) ∩ N(v)`, isto é, a expansão do polinômio de
  independência do complemento. A base `C(G) = I(A; x)` já está em `experimentos/aresta-pascal-ausentes.js`.
- A contagem dupla `c_k = Σ_e L_e[k-2] / C(k,2)` e a leitura do clique máximo pelas "arestas quentes" (§4) são
  contas padrão. Literatura: `[NÃO LIDO]`.

O que fica como medida desta nota: o erro da regra de porcentagem do Guilherme (R1) e de cada correção (R2, R3),
em `G(n,p)` com `n ∈ {7, 10}`.

## 1. Definições

- `L_e[j]` = número de cliques de `G` que contêm a aresta `e = (u,w)` e mais `j` vértices (`j = 0 … n-2`).
- Em `K_n`, `L_e[j] = C(n-2, j)`. Para `n = 7`: `1 5 10 10 5 1`, soma `2^5 = 32`.
- **Informação da aresta** = `soma(L_e) / 2^(n-2)`.
- `N(e)` = vizinhos comuns de `u` e `w`. `m = |N(e)|`.
- **Não-aresta vizinha** de `e`: `(u,v)` ou `(w,v)` faltando. **Distante**: `(x,y)` faltando, com `x, y ∈ N(e)`.
- **Das arestas para o grafo:** `c_0 = 1`, `c_1 = n`, e `c_k = Σ_e L_e[k-2] / C(k,2)` para `k ≥ 2`. Um clique de
  `k` vértices tem `C(k,2)` arestas, e cada uma o conta uma vez no nível `k-2`.

## 2. As quatro regras

| regra | o que faz |
|---|---|
| **R1** (do Guilherme) | começa com `C(n-2, j)`; cada não-aresta vizinha multiplica o nível `j` por `1 - j/(n-2)` |
| **R2** | cada vértice `v ∉ N(e)` sai **uma vez**, com a fração da linha atual `1 - j/m`; depois `m` diminui 1 |
| **R3** | R2 + cada não-aresta distante multiplica o nível `j` por `1 - j(j-1)/(m(m-1))` |
| **R4** | R2 + inclusão-exclusão nas não-arestas distantes: `L_e[j] = Σ_T (-1)^{|T|} C(m - |V(T)|, j - |V(T)|)` |

`T` percorre os subconjuntos das não-arestas distantes de `e`, e `V(T)` é o conjunto das pontas delas.

**Os três erros da R1:**
1. `(u,v)` e `(w,v)` faltando tiram o mesmo vértice `v` duas vezes;
2. a fração `j/(n-2)` é fixa, mas o certo é `j/m`, com `m` diminuindo;
3. as não-arestas distantes também matam cliques, e a R1 não as vê.

A R3 ainda conta duas vezes um clique morto por duas não-arestas distantes. A R4 desconta isso.

## 3. Proposições

**Proposição 1.** Depois da R2, `L_e[j] = C(m, j)`.

*Prova.* `C(a, j) · (1 - j/a) = C(a-1, j)`. A linha começa em `C(n-2, j)`, e cada um dos `n-2-m` vértices fora de
`N(e)` desce um degrau. ∎

**Proposição 2.** A R4 dá o `L_e[j]` exato, e portanto os `c_k` exatos.

*Prova.* As cliques que contêm `e` são `{u,w} ∪ S`, com `S ⊆ N(e)` sem não-aresta distante dentro (identidade do §1
de `aresta-pascal-vizinhanca-2026-11-08.md`). Seja `A_f` o conjunto dos `S` com `|S| = j` que contêm as duas pontas
de `f`. Pela inclusão-exclusão, os `S` fora de todo `A_f` são `Σ_T (-1)^{|T|} |∩_{f∈T} A_f|`, e
`|∩_{f∈T} A_f| = C(m - |V(T)|, j - |V(T)|)`. A passagem para `c_k` é a contagem dupla do §1. ∎

**Proposição 3 (clique máximo).** Seja `ω` o maior `k` com `c_k > 0` (pela R4), e `Q` as arestas com
`L_e[ω-2] > 0`. Os cliques máximos são exatamente os grupos de `ω` vértices com todos os pares em `Q`.

*Prova.* (⇒) Toda aresta de um clique máximo tem `L_e[ω-2] ≥ 1`. (⇐) Arestas de `Q` são arestas de `G`, então `ω`
vértices com todos os pares em `Q` formam um clique de tamanho `ω`. ∎

## 4. Resultados

### 4a. Um grafo de exemplo (`n=7`, `p=0.5`, `seed=1`)

Fonte: `experimentos/pascal-porcentagem-n7-p0.5-s1.saida.txt`. Cinco das 13 arestas (todas no arquivo):

| aresta | R1 | R2 | R3 | R4 | exato |
|---|---|---|---|---|---|
| 0-2 | 11.0% | 6.3% | 6.3% | 6.3% | 6.3% |
| 1-6 | 11.0% | 3.1% | 3.1% | 3.1% | 3.1% |
| 2-3 | 20.0% | 25.0% | 18.8% | 18.8% | 18.8% |
| 2-6 | 30.0% | 25.0% | 16.7% | 15.6% | 15.6% |
| 3-5 | 14.4% | 25.0% | 18.8% | 18.8% | 18.8% |

| k | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | total |
|---|---|---|---|---|---|---|---|---|---|
| `K_7` | 1 | 7 | 21 | 35 | 35 | 21 | 7 | 1 | 128 |
| R1 | 1 | 7 | 13 | 9.5 | 3.5 | 0.6 | 0 | 0 | 34.6 |
| R2 | 1 | 7 | 13 | 8 | 2.8 | 0.4 | 0 | 0 | 32.2 |
| R3 | 1 | 7 | 13 | 8 | 2.1 | 0 | 0 | 0 | 31.1 |
| R4 | 1 | 7 | 13 | 8 | 2 | 0 | 0 | 0 | 31.0 |
| exato | 1 | 7 | 13 | 8 | 2 | 0 | 0 | 0 | 31 |

### 4b. Erro médio do total de cliques, 2000 grafos `G(n,p)` por linha

Erro = `|total da regra − total exato| / total exato`, média nos 2000 grafos. O exato testa os `2^n` subconjuntos.

| n | p | R1 | R2 | R3 | R4 | fonte (`experimentos/`) |
|---|---|---|---|---|---|---|
| 7 | 0.3 | 11.4% | 0.3% | 0.0% | 0.0% | `pascal-porcentagem-n7-p0.3-s3.saida.txt` |
| 7 | 0.5 | 14.4% | 2.4% | 0.2% | 0.0% | `pascal-porcentagem-n7-p0.5-s1.saida.txt` |
| 7 | 0.8 | 13.8% | 9.5% | 0.6% | 0.0% | `pascal-porcentagem-n7-p0.8-s3.saida.txt` |
| 10 | 0.3 | 29.9% | 1.1% | 0.1% | 0.0% | `pascal-porcentagem-n10-p0.3-s3.saida.txt` |
| 10 | 0.5 | 39.9% | 9.1% | 1.0% | 0.0% | `pascal-porcentagem-n10-p0.5-s1.saida.txt` |
| 10 | 0.8 | 46.7% | 35.9% | 2.2% | 0.0% | `pascal-porcentagem-n10-p0.8-s3.saida.txt` |

Erro máximo e desvio médio estão nos mesmos arquivos.

- O erro da R1 cresce com `n`: 11–14% em `n=7`, 30–47% em `n=10`.
- A R2 basta em grafo esparso. Em grafo denso, o que mais pesa são as não-arestas distantes (R2 → R3).
- O 0.0% da R4 nas seis linhas de 2000 grafos confirma a **implementação**. Ele não acrescenta evidência além da Proposição 2,
  porque a R4 é exata por construção.

### 4c. Clique máximo pela Proposição 3

Fonte: bloco "Clique maximo (lido da R4)" dos mesmos seis arquivos. "Erro" = tamanho, quantidade ou vértices
diferentes da força bruta.

| n | p | seed | ω | cliques máximos do exemplo | erros em 2000 grafos |
|---|---|---|---|---|---|
| 7 | 0.3 | 3 | 2 | 7 arestas (sem triângulo) | 0 |
| 7 | 0.5 | 1 | 4 | {2,3,4,5} {2,3,5,6} | 0 |
| 7 | 0.8 | 3 | 6 | {0,1,2,3,5,6} {0,1,2,4,5,6} | 0 |
| 10 | 0.3 | 3 | 4 | {0,2,4,9} | 0 |
| 10 | 0.5 | 1 | 4 | 7 cliques (lista no arquivo) | 0 |
| 10 | 0.8 | 3 | 7 | {0,1,2,4,5,6,9} {0,2,4,5,6,8,9} | 0 |

## 5. Limites

- **Custo.** A R4 percorre os subconjuntos das não-arestas distantes de cada aresta: até `2^{C(m,2)}` termos. É
  exponencial. Achar ω pela Proposição 3 herda esse custo, e o lab já registra que o problema de decisão do clique é
  NP-completo (`lab.md`, "O que este lab NÃO é").
- **R1–R3 não servem para ω.** Deixam valores quebrados (R1 dá 0.6 em `k=5` no §4a, e o exato é 0).
- **Amostra.** Só `n ∈ {7, 10}`, `p ∈ {0.3, 0.5, 0.8}`, `G(n,p)`. Nenhuma família estruturada.

## 6. Pergunta aberta

A R3 erra 0.0–2.2% com um fator por não-aresta distante. Uma correção de segunda ordem (só pares de não-arestas
distantes, como em Bonferroni) talvez feche quase todo o erro com custo polinomial. **Não testado.**

## 7. Como reproduzir

Em `experimentos/`:

```
node pascal-porcentagem.js 7 0.3 3 2000
node pascal-porcentagem.js 7 0.5 1 2000
node pascal-porcentagem.js 7 0.8 3 2000
node pascal-porcentagem.js 10 0.3 3 2000
node pascal-porcentagem.js 10 0.5 1 2000
node pascal-porcentagem.js 10 0.8 3 2000
```

Argumentos: `n`, `p`, `seed`, número de grafos. Gerador `mulberry32`: a mesma seed dá o mesmo grafo. As saídas foram
geradas de novo nesta pasta em 2026-11-28 e são iguais às da primeira execução, fora da linha do comando.

## 8. Quantos passos cada regra dá

Pergunta do Guilherme (2026-11-28): *"quantos passos estamos dando para calcular os cliques do grafo?"*

Script: `experimentos/pascal-porcentagem-passos.js`. Saída: `experimentos/pascal-porcentagem-passos.saida.txt`
(comando na primeira linha dela). **Um passo** = uma consulta de adjacência ou uma conta num nível `j` da linha de
uma aresta. O script conta as iterações dos laços de `pascal-porcentagem.js` por fórmula fechada, sem executá-los.
As duas comparações rodam de verdade:

- **força bruta**: testa os `2^n` subconjuntos (só até `n = 16`);
- **crescer**: gera cada clique uma vez, aumentando por vértices maiores. Ela toca cada clique do grafo, e é o
  piso natural de quem quer a lista inteira.

Média de 100 grafos `G(n,p)` por linha:

| n | p | cliques | crescer | força bruta | R1 | R2 | R3 | R4 | maior R4 |
|---|---|---|---|---|---|---|---|---|---|
| 7 | 0.5 | 23 | 30 | 205 | 485 | 405 | 428 | 457 | 1300 |
| 10 | 0.5 | 53 | 83 | 1994 | 2304 | 1783 | 2021 | 4698 | 140858 |
| 15 | 0.5 | 151 | 271 | 65811 | 13053 | 9338 | 11438 | 1.59e+6 | 9.45e+7 |
| 20 | 0.5 | 347 | 655 | — | 43297 | 29533 | 38860 | 1.45e+11 | 1.43e+13 |
| 25 | 0.5 | 737 | 1412 | — | 108749 | 72662 | 103827 | 3.70e+16 | 2.31e+18 |
| 25 | 0.8 | 27653 | 33889 | — | 71478 | 63551 | 209282 | 3.22e+16 | 1.38e+18 |

(`p = 0.3` e `p = 0.8` para todos os `n` estão no arquivo.)

O que a tabela mostra:

- **R1, R2 e R3 crescem devagar.** Cada aresta olha os outros vértices e faz até `n-1` contas por vértice que
  falta, e a R3 ainda faz até `n-1` contas por não-aresta distante, que podem ser da ordem de `n²`. Isso dá um
  polinômio em `n`: até a ordem de `n^5` na R3, pela dedução (`n²` arestas × `n³` contas). A tabela não mede o
  expoente. Mas elas **erram** (§4b).
- **A R4 explode.** O número de passos dela é `2^d` por aresta, com `d` = não-arestas distantes. Em `n = 25`,
  `p = 0.5`, a média já é `3.70e+16` passos, e a média é puxada pelas arestas com `d` grande ("maior R4").
- **A R4 perde até para a lista simples.** Em todas as 15 linhas do arquivo, "crescer" dá menos passos que a R4. A
  inclusão-exclusão percorre subconjuntos de **não-arestas**, e em grafo médio há muito mais deles do que cliques.
- **A força bruta perde para R1–R3 a partir de `n = 15`**, mas R1–R3 não dão o número certo.

Consequência para a §6: o que falta é uma regra **exata** que fique perto de R3 em passos. A R4 é exata, mas custa
mais que listar os cliques um por um.

## 9. Uma passada pelos pares (aproximada)

Pedido do Guilherme (2026-11-28): *"temos que passar apenas uma vez por cada aresta"*. Escolha dele, depois do
argumento abaixo: a versão **aproximada**, do jeito da R3.

**Por que uma passada exata não é o alvo.** Uma regra com uma passada, pouca conta por par e resposta sempre certa
daria todos os `c_k` em tempo polinomial, e com eles `ω = max{k : c_k > 0}`. O `lab.md` registra que decidir o clique é NP-completo. Então essa regra
provaria P = NP. Este é um argumento, não uma medida: ele diz que uma passada com custo polinomial erra em algum grafo
ou só vale numa família.

**A passada.** Script: `experimentos/pascal-porcentagem-uma-passada.js`. Mesmo formato da parte 1 de
[[research/labs/clique-maximo-espacos/algoritmo-em-construcao.md]]. **O que "uma vez" quer dizer aqui:** o laço de
fora visita cada par uma vez só. Mas cada não-aresta, ao ser visitada, **consulta outros pares** (as arestas `(x,w)`
em (a) e os pares dentro dos vizinhos comuns em (b)). Então um mesmo par é consultado várias vezes no total, e a
coluna "passos / C(n,2)" da saída mostra isso: de `24.4` a `185.7` consultas por par.

```
para cada par {x,y}, uma vez só:            # 1 passo para olhar se é aresta
    se {x,y} falta:
        (a) vizinhas: para cada aresta (x,w), y sai da linha dela;
                      para cada aresta (y,w), x sai da linha dela.
                      cada aresta guarda quem já saiu, então um vértice sai uma vez só.
        (b) distantes: para cada aresta (u,w) com u e w vizinhos de x e de y:
                      d_e += 1;  cnt_e[x] += 1;  cnt_e[y] += 1
leitura final, para cada aresta e:
    m = (n-2) - (quantos saíram)
    R3p:  L[j] = C(m,j) · (1 - j(j-1)/(m(m-1)))^d
    R5:   L[j] = C(m,j) - d·C(m-2,j-2) + s·C(m-3,j-3) + t·C(m-4,j-4), cortado em 0
          s = Σ_v C(cnt[v], 2)  (pares de não-arestas distantes com um vértice em comum)
          t = C(d,2) - s        (pares sem vértice em comum)
    R5m:  o menor dos dois, nível a nível
```

A memória por aresta é a linha, uma máscara de `n` bits e `cnt` (`n` inteiros). Não há lista de subconjuntos. R5 é a
inclusão-exclusão da R4 cortada na segunda ordem, como em Bonferroni (a pergunta aberta da §6).

**Resultado.** Fonte: `experimentos/pascal-porcentagem-uma-passada.saida.txt`. São 200 grafos `G(n,p)` por linha.
"ω certo" quer dizer: o maior `k` com valor `≥ 0.5` é igual ao ω exato. O exato vem de gerar cada clique uma vez.

| n | p | passos | passos / C(n,2) | erro R3p | erro R5 | erro R5m | ω certo R3p | ω certo R5m |
|---|---|---|---|---|---|---|---|---|
| 7 | 0.5 | 556 | 26.5 | 0.2% | 0.2% | 0.0% | 100.0% | 100.0% |
| 10 | 0.5 | 1883 | 41.8 | 1.0% | 2.9% | 0.1% | 93.0% | 99.0% |
| 15 | 0.5 | 7257 | 69.1 | 3.6% | 36.6% | 0.7% | 71.0% | 75.5% |
| 20 | 0.5 | 18580 | 97.8 | 7.1% | 261.2% | 2.3% | 53.5% | 54.0% |
| 25 | 0.5 | 38669 | 128.9 | 11.6% | 1543.3% | 5.1% | 31.5% | 31.5% |
| 25 | 0.8 | 55705 | 185.7 | 16.6% | 34250.0% | 14.8% | 12.0% | 12.0% |

(`p = 0.3` e `p = 0.8` para todos os `n` estão no arquivo.)

O que a tabela mostra:

- **A passada reproduz a R3.** A coluna `R3p=R3?` do arquivo dá `200/200` nas 15 linhas. A R3 cabe numa passada
  pelos pares.
- **É barata.** Em `n = 25`, `p = 0.5`, a média foi `38669` passos. A R4 deu `3.70e+16` (§8). Os dois scripts
  contam passos com modelos um pouco diferentes (a R3 do §8 deu `103827` na mesma linha), então a comparação vale
  pela ordem de grandeza, não pelo valor exato.
- **A segunda ordem sozinha (R5) piora.** Corte de Bonferroni que termina num termo `+` sobra, e em `n = 25`,
  `p = 0.8`, o erro médio passa de `34250%`.
- **O menor dos dois (R5m) é o melhor dos três** em todas as 15 linhas do arquivo.
- **O erro de todos cresce com `n`.** O ω certo da R5m cai de `100%` (`n = 7`) para `12%` (`n = 25`, `p = 0.8`). A
  passada aproximada serve para estimar o total de cliques em grafo pequeno. Para achar ω, ela falha cada vez mais.

## 10. Todas as formas de montar a linha depois da passada

Pedido do Guilherme (2026-11-29): *"levante todas as formas de fazer isso, depois teste uma por uma, para resolver o
erro"*.

**A pergunta, escrita de um jeito só.** Depois da passada, cada aresta sabe `m`, `d`, `cnt` e, se quiser guardar, a
lista das suas não-arestas distantes. O `L[j]` certo é o número de `j`-subconjuntos `S` dos vizinhos comuns sem par
distante dentro. Sorteie `S` entre os `C(m,j)` e seja `X` o número de pares distantes dentro dele. Então
`L[j] = C(m,j) · P(X = 0)`, e toda forma é um jeito de estimar `P(X = 0)`. A passada dá os dois primeiros momentos
fatoriais de `X` sem custo extra:

- `E[X] = d·q2`, com `q2 = j(j-1)/(m(m-1))`;
- `E[X(X-1)] = 2(s·q3 + t·q4)`, com `q3 = q2·(j-2)/(m-2)`, `q4 = q3·(j-3)/(m-3)`, `s` e `t` como no §9.

**As formas levantadas.** Script: `experimentos/pascal-porcentagem-formas.js`. Bonferroni, Poisson, cumulantes e
modelo de configuração são técnicas da literatura de probabilidade e grafos aleatórios, usadas aqui sem leitura nesta
sessão `[NÃO LIDO]`.

| forma | `P(X=0)` estimado por | o que a aresta guarda a mais |
|---|---|---|
| F1 | `(1 - q2)^d` (a R3: pares independentes) | nada |
| F2 | `1 - E[X]` (Bonferroni 1ª ordem: cota de baixo) | nada |
| F3 | `1 - E[X] + E[X(X-1)]/2` (Bonferroni 2ª ordem: cota de cima; é a R5) | `cnt` |
| F4 | menor entre F1 e F3 (a R5m) | `cnt` |
| F5 | `exp(-E[X])` (Poisson) | nada |
| F6 | `exp(-κ1 + κ2/2)`, `κ1 = E[X]`, `κ2 = E[X(X-1)] - E[X]²` (cumulantes fatoriais até a 2ª ordem) | `cnt` |
| F7 | F6 presa entre F2 e F3 (as duas cotas de Bonferroni valem sempre) | `cnt` |
| F8 | níveis baixos exatos, F7 acima: `j ≤ 2` por F2 (exata ali); `j = 3` por `C(m,3) - d(m-2) + s - tri` | `cnt` e a lista |
| F9 | modelo de configuração: `S` com soma de graus `D_S` recebe `exp(-D_S(D_S-1)/(2(2d-1)))`, somado por programação dinâmica | `cnt` |
| F10 | exata (inclusão-exclusão da R4) se `d ≤ 12`, senão F1 | a lista |
| F11 | exata se `d ≤ 12`, senão F8 | a lista |

`tri` = triângulos de não-arestas distantes. Em F10 e F11, uma aresta custa no máximo `2^12·(m+1)` termos, então a
leitura final tem custo limitado por uma constante vezes `m` por aresta. Elas só são exatas nas arestas com
`d ≤ 12`. Os custos de F8, F9 e F11 são estimados por fórmula no script, não contados laço a laço.

**Conferência do nível `j = 3` de F8.** Comando: `node experimentos/pascal-porcentagem-conferir-j3.js`. Saída (`experimentos/pascal-porcentagem-conferir-j3.saida.txt`): `nivel j=3: formula certa em 10658 de 10658 arestas` (300 grafos com `n = 12`).
Prova curta: um `S` de 3 vértices tem 0, 1, 2 ou 3 pares distantes dentro. Pela inclusão-exclusão, o número sem
nenhum é `C(m,3) - d(m-2) + s - tri`. Cada par distante está em `m-2` trios, cada par de distantes com vértice em
comum está em um trio, e cada triângulo de distantes é um trio. ∎

**Resultado.** Fonte: `experimentos/pascal-porcentagem-formas.saida.txt`. São 100 grafos `G(n,p)` por linha,
`n ∈ {7, 10, 15, 20, 25}` e `p ∈ {0.3, 0.5, 0.8}`. Resumo (média das 15 linhas, último bloco do arquivo):

| forma | erro médio do total | ω certo |
|---|---|---|
| F1 (R3) | 4.3% | 70.0% |
| F2 | 8.9% | 66.3% |
| F3 (R5) | 153.0% | 38.7% |
| F4 (R5m) | 2.4% | 72.8% |
| F5 | 6.6% | 50.7% |
| F6 | 2.1% | 68.9% |
| F7 | 1.1% | 74.9% |
| F8 | 0.8% | 77.5% |
| F9 | 3.3% | 50.3% |
| F10 | 2.3% | 82.9% |
| **F11** | **0.5%** | **86.7%** |

**Como ler um erro acima de 100%.** O erro é `|estimado − exato| / exato`. Contar a menos para em 100% (estimar
zero), mas contar a mais não tem teto: estimar 2.5 vezes o exato dá 150%. O 153.0% da F3 é a **média das 15 linhas**,
e a média é puxada pelas linhas densas. No arquivo, a F3 erra 0.0% em `n = 7, p = 0.3`, 75.6% em `n = 15, p = 0.8`,
405.6% em `n = 20, p = 0.8` e 1644.0% em `n = 25, p = 0.8`. A causa é a direção da cota: a 2ª ordem de Bonferroni é
cota **de cima**. Nos níveis altos de uma aresta com muitas não-arestas distantes, o termo `+E[X(X-1)]/2` passa o
`−E[X]`, a estimativa de `P(X=0)` passa de 1, e o corte em `C(m,j)` conta aquele nível como se não houvesse nenhuma
não-aresta. A média de porcentagens mistura linhas fáceis e difíceis; para comparar formas, a tabela por linha acima
diz mais que o resumo.

Linhas de `p = 0.5` e `p = 0.8` para F1, F8 e F11 (erro médio · ω certo · passos médios):

| n | p | arestas com `d ≤ 12` | F1 | F8 | F11 |
|---|---|---|---|---|---|
| 15 | 0.5 | 99.3% | 3.7% · 72.0% · 5644 | 0.1% · 97.0% · 6709 | 0.0% · 100.0% · 28265 |
| 15 | 0.8 | 94.6% | 5.7% · 45.0% · 9214 | 1.9% · 40.0% · 18872 | 0.3% · 88.0% · 325666 |
| 20 | 0.5 | 93.9% | 7.1% · 50.0% · 14538 | 0.3% · 59.0% · 19604 | 0.1% · 91.0% · 150952 |
| 20 | 0.8 | 53.7% | 12.1% · 24.0% · 25437 | 3.8% · 23.0% · 71948 | 2.7% · 31.0% · 1.17e+6 |
| 25 | 0.5 | 80.5% | 11.6% · 34.0% · 30813 | 0.6% · 45.0% · 48204 | 0.3% · 75.0% · 462002 |
| 25 | 0.8 | 14.0% | 16.4% · 12.0% · 57120 | 4.8% · 15.0% · 213628 | 4.6% · 15.0% · 951968 |

O que a medida mostra:

- **Ganha quem usa mais do que a passada já sabe.** As formas sem memória extra (F1, F2, F5) ficam entre 4.3% e
  8.9%. Com `cnt` (F6, F7), caem para 2.1% e 1.1%. Com a lista e os níveis baixos exatos (F8), caem para 0.8%.
  Isso vale para o **total**. Para ω, a média esconde linhas ruins: F8 acerta ω menos que F1 em `n = 15, p = 0.8`
  (40.0% contra 45.0%) e em `n = 20, p = 0.8` (23.0% contra 24.0%). A média de "ω certo" também mistura as linhas de
  `n = 7` e `n = 10`, em que quase todas as formas ficam perto de 100%.
- **Prender entre as cotas de Bonferroni ajudou nas 15 linhas medidas.** F7 tem menos erro que F6 no resumo
  (1.1% contra 2.1%).
- **O erro que sobra está no grafo denso.** Em `n = 25`, `p = 0.8`, só 14.0% das arestas têm `d ≤ 12`. Ali até F11
  erra 4.6% e acerta ω em 15.0% dos grafos.
- **ω é mais difícil que o total.** Em `n = 25`, `p = 0.5`, F8 erra 0.6% no total mas acerta ω em 45.0%. O topo
  tem poucos cliques, espalhados em frações pelas arestas, e o corte `0.5` erra quando a fração cai perto dele.
- **Custo.** F11 gasta mais que F8 (`951968` contra `213628` passos em `n = 25`, `p = 0.8`) e quase não ganha onde
  o grafo é denso.

**O que fica aberto.** Para tirar o erro do grafo denso, a próxima forma é deixar mais níveis exatos: `j = 4` exato
pede contar, dentro dos vizinhos comuns, os padrões de não-arestas com até 4 vértices. É polinomial para cada nível
fixo, e é a mesma escada de níveis do objeto deste lab (`lab.md`). Não testado.
(Testado no §11.)

## 11. Nível 4 exato

Pedido do Guilherme (2026-11-29): *"deixar o nível 4 exato também"*.

**A fórmula.** Seja `H` o grafo das não-arestas distantes de uma aresta (vértices = os `m` vizinhos comuns). `L[4]`
é o número de 4-subconjuntos sem aresta de `H` dentro. Pela inclusão-exclusão sobre os conjuntos `F` de arestas de
`H` com `|V(F)| ≤ 4`, agrupados pela forma de `F`:

```
L[4] = C(m,4) − d·C(m−2,2) + s·(m−3) + t − tri·(m−3) − estrela3 − P4 + C4 + pata − diamante + K4
```

Cada termo conta **subgrafos** de `H` (não induzidos) daquela forma. Uma forma com 3 vértices entra com `(m−3)`
escolhas do quarto vértice, e uma com 4 vértices entra com 1. O sinal é `(−1)^{número de arestas}`:

| forma de `F` | arestas | conta |
|---|---|---|
| uma aresta | 1 | `d` |
| duas com vértice comum / disjuntas | 2 | `s = Σ C(g_v,2)` / `t = C(d,2) − s` |
| triângulo / estrela de 3 / caminho de 3 arestas | 3 | `tri` / `Σ C(g_v,3)` / `Σ_{(b,c)∈H} (g_b−1)(g_c−1) − 3·tri` |
| ciclo de 4 / pata (triângulo + pendente) | 4 | `Σ_{pares} C(codeg,2) / 2` / `Σ_{tri} Σ_{v∈tri} (g_v − 2)` |
| diamante (K4 sem uma aresta) | 5 | `Σ_{(a,b)∈H} C(codeg(a,b),2)` |
| K4 | 6 | contado a partir dos triângulos |

`g_v` = grau de `v` em `H`, e `codeg` = vizinhos comuns em `H`. As contas andam sobre a lista de **não-arestas**, então
o custo depende de `d`, e não de `C(m,4)`. No grafo denso, `d` é pequeno perto de `C(m,2)`.

**Conferência.** `node experimentos/pascal-porcentagem-nivel4.js` compara a fórmula com a contagem direta dos
4-cliques dentro dos vizinhos comuns. Saída (`experimentos/pascal-porcentagem-nivel4.saida.txt`): `nivel j=4: formula
certa em 17333 de 17333 arestas (300 grafos, n em {12,14,16}, p em {0.3,0.5,0.8,0.9})`. Esse primeiro teste quase
só produz `H` esparso, porque em `G(n,p)` com `n ≤ 16` os vizinhos comuns são poucos. O revisor pediu um teste com `H`
denso, e o mesmo script tem um segundo teste que sorteia `H` direto. Saída: `nivel j=4, H sorteado direto: formula
certa em 3000 de 3000 casos (m de 4 a 16, densidade de H em [0,1])`.

**As formas novas** (em `experimentos/pascal-porcentagem-formas.js`):

- **F12:** níveis `j ≤ 4` exatos. De `j = 5` para cima, usa F7 limitada pela cadeia `j·L[j] ≤ (m−j+1)·L[j−1]`. A
  cadeia vale sempre: cada `j`-clique tem `j` sub-cliques de tamanho `j−1`, e cada uma delas cresce no máximo
  `m−j+1` vezes. Se um nível dá 0, todos acima dão 0.
- **F13:** como F12, mas a F7 de `j ≥ 5` é multiplicada pela razão `exato / F7` medida no nível 4 da própria aresta.
- **F14 / F15:** exata quando `d ≤ 12`, senão F12 / F13.

**Resultado.** Fonte: `experimentos/pascal-porcentagem-formas.saida.txt`, rodado de novo com as mesmas seeds. As
linhas de F1 a F11 saíram iguais às da rodada do §10 (`diff` das linhas `F1`–`F11` contra a cópia anterior: sem
diferença). É uma seed só (`seed = 1`). Os **passos** vêm do modelo de custo do script: a passada contada laço a laço,
mais uma fórmula para a leitura final de cada forma. Não é tempo medido, e para F12–F15 o modelo conta por baixo
(as chamadas de `C(a,b)` e parte do laço de pares do `C4` não entram).

Resumo (média das 15 linhas):

| forma | erro médio do total | ω certo |
|---|---|---|
| F8 | 0.8% | 77.5% |
| F11 | 0.5% | 86.7% |
| F12 | 0.5% | 83.1% |
| F13 | 0.4% | 84.4% |
| F14 | 0.4% | 88.3% |
| **F15** | **0.3%** | **89.1%** |

Linhas de `n = 20` e `n = 25` (erro médio · ω certo · passos médios):

| n | p | F8 | F11 | F13 | F15 |
|---|---|---|---|---|---|
| 20 | 0.5 | 0.3% · 59.0% · 19604 | 0.1% · 91.0% · 150952 | 0.0% · 99.0% · 25347 | 0.0% · 100.0% · 156695 |
| 20 | 0.8 | 3.8% · 23.0% · 71948 | 2.7% · 31.0% · 1.17e+6 | 1.9% · 23.0% · 106244 | 1.3% · 33.0% · 1.20e+6 |
| 25 | 0.5 | 0.6% · 45.0% · 48204 | 0.3% · 75.0% · 462002 | 0.0% · 89.0% · 67604 | 0.0% · 95.0% · 481402 |
| 25 | 0.8 | 4.8% · 15.0% · 213628 | 4.6% · 15.0% · 951968 | 3.0% · 15.0% · 330445 | 2.9% · 15.0% · 1.07e+6 |

O que a medida mostra:

- **O nível 4 exato tira erro do total em todas as quatro linhas acima.** Em `n = 25`, `p = 0.8`, o erro cai de 4.8%
  (F8) para 3.0% (F13).
- **Em `p = 0.5`, F13 ganha da F11 gastando menos passos (pelo modelo).** Em `n = 25`, `p = 0.5`, F13 acerta ω em
  89.0% com `67604` passos, e F11 acerta em 75.0% com `462002`. **Em `p = 0.8` não:** em `n = 20`, F11 acerta ω em
  31.0% e F13 em 23.0%.
- **Calibrar pelo nível 4 (F13) deu pouco a mais que só a cadeia (F12)** no resumo: 0.4% contra 0.5% de erro, e 84.4%
  contra 83.1% de ω. A diferença de erro está no arredondamento, com uma seed só. F12 sozinha não supera a F11 em ω
  (83.1% contra 86.7%).
- **No grafo denso, ω não melhorou.** Em `n = 25`, `p = 0.8`, as formas F8 a F15 acertam ω em 15.0%. O erro do total caiu,
  mas o topo continua errado. O pedido era tirar o erro do grafo denso: o total melhorou, e ω não.

**Por que ω não melhora no denso (leitura, não medida).** ω está nos níveis de cima. O nível 4 exato corrige `j ≤ 4`
de cada aresta (cliques até 6 vértices), mas o erro de ω mora em `j = ω − 2`. Quando ω passa de 6, o topo ainda vem de
F7. Para atacar ω, o que conta é ter exato **o nível do topo**, não os de baixo. Não testado.

## 12. Nível do topo exato

Pedido do Guilherme (2026-11-29): *"deixe o nível do topo exato também"*.

**O que é o topo de uma aresta.** É o maior `j` com `L[j] > 0`: o maior clique que contém a aresta tem `j + 2`
vértices. Com `H` = grafo das não-arestas distantes (como no §11), um `j`-subconjunto sem aresta de `H` dentro é um
**conjunto independente** de `H`. Então:

- topo `T = α(H)`, o tamanho do maior conjunto independente de `H`;
- `L[T]` = quantos conjuntos independentes de `H` têm tamanho `α(H)`.

**Como calcular.** Script: `experimentos/pascal-porcentagem-topo.js`. Os vértices sem não-aresta entram sempre. No
resto, escolhe-se um vértice `v` de maior grau em `H` e ramifica-se: ou `v` fica de fora (tira `v`), ou `v` entra
(tira `v` e os vizinhos dele em `H`). Os dois ramos não têm conjunto em comum, então, quando dão o mesmo tamanho, as
contagens somam. Cada ramo tira pelo menos uma não-aresta do jogo, então o tamanho da árvore depende das
**não-arestas**, e não de `m`. O script **não** separa `H` em componentes: um `H` com muitas partes soltas é
ramificado inteiro, quando poderia ser resolvido parte por parte. Ramificar no vértice de maior grau para achar o maior conjunto independente é técnica
clássica de algoritmos exatos `[NÃO LIDO]`.

**Conferência.** `node experimentos/pascal-porcentagem-topo.js` compara `T` e `L[T]` com a contagem direta dos
cliques dentro dos vizinhos comuns. Saída (`experimentos/pascal-porcentagem-topo.saida.txt`):

- `topo exato, arestas de G(n,p): certo em 34276 de 34276 arestas (300 grafos, n em {14,18,22}, p em {0.5,0.7,0.8,0.9})`;
- `topo exato, H sorteado direto: certo em 3000 de 3000 casos (m de 1 a 18, densidade de H em [0,1])`.

**As formas novas** (em `experimentos/pascal-porcentagem-formas.js`):

- **F16:** F13 com o topo exato. Acima de `T`, tudo é 0. `L[T]` é exato. Os níveis de 5 a `T − 1` ficam com o valor da
  F13, mas nunca abaixo de dois pisos que valem sempre:
  - `L[j] ≥ C(T, j)`, porque os `j`-subconjuntos de um clique do topo são cliques;
  - `L[j−1] ≥ j·L[j] / (m − j + 1)`, a mesma cadeia do §11 lida de cima para baixo.
- **F17:** exata quando `d ≤ 12`, senão F16.

**Por que ω fica exato.** Em F16, cada aresta tem o seu topo exato e zero acima dele. Então o maior `k` com `c_k > 0`
é o maior `T + 2` entre as arestas, que é ω. E `c_ω` sai exato, porque soma só valores `L[T]` exatos. Isto é por
construção. O teste abaixo confirma a implementação, mas não acrescenta evidência além do argumento.

**Resultado.** Fonte: `experimentos/pascal-porcentagem-formas.saida.txt`, rodado de novo com as mesmas seeds (`seed =
1`). As linhas de F1 a F15 saíram iguais às da rodada do §11 (`diff` das linhas `F1`–`F15` contra
`git show eb26e188:<este arquivo>`: sem diferença). Passos
vêm do modelo de custo do script (§11).

Resumo (média das 15 linhas):

| forma | erro médio do total | ω certo |
|---|---|---|
| F13 | 0.4% | 84.4% |
| F15 | 0.3% | 89.1% |
| **F16** | **0.3%** | **100.0%** |
| **F17** | **0.2%** | **100.0%** |

A F16 deu `100.0%` de ω certo **em cada uma das 15 linhas** do arquivo, e não só na média.

Linhas de `p = 0.8` (erro médio · ω certo · passos médios):

| n | F13 | F15 | F16 | F17 |
|---|---|---|---|---|
| 15 | 0.9% · 43.0% · 25844 | 0.1% · 93.0% · 332638 | 0.3% · 100.0% · 34638 | 0.0% · 100.0% · 341432 |
| 20 | 1.9% · 23.0% · 106244 | 1.3% · 33.0% · 1.20e+6 | 1.3% · 100.0% · 140121 | 0.9% · 100.0% · 1.23e+6 |
| 25 | 3.0% · 15.0% · 330445 | 2.9% · 15.0% · 1.07e+6 | 2.6% · 100.0% · 459333 | 2.5% · 100.0% · 1.20e+6 |

O que a medida mostra:

- **ω saiu certo nas 15 linhas (`n ≤ 25`, `G(n,p)`), como a construção prevê.** Em `n = 25`, `p = 0.8`, o acerto de
  ω foi de 15.0% (F13) para 100.0% (F16).
- **Custo do topo exato nestes tamanhos.** Em `n = 25`, `p = 0.8`, F16 gastou `459333` passos e F13 gastou `330445`,
  pelo modelo de custo do script.
- **O total ainda erra no denso.** F16 erra 2.6% em `n = 25`, `p = 0.8`. Hipótese: o erro que sobra está nos níveis
  do **meio** (de 5 a `T − 1`), os únicos que ainda vêm de estimativa. O erro não foi medido nível a nível.

**Limite (sem rodeio).** Calcular o topo exato de cada aresta **é** resolver o clique máximo dentro dos vizinhos comuns
dela. No pior caso, a árvore de ramificação cresce exponencialmente com o número de não-arestas distantes, porque
decidir o clique é NP-completo (`lab.md`). Nestes grafos (`n ≤ 25`, `G(n,p)`) ela foi pequena. Isso é uma medida sobre
estes grafos, não uma cota. O revisor adversarial montou, fora do repositório, um `H` esparso com `m = 60` e 113
não-arestas. Ali a ramificação abriu 4.420.631 nós `[relato: revisor adversarial, teste no scratchpad da sessão]`, e
separar em componentes resolveria esse caso. O lab já tem um algoritmo exato de ω (a escada:
`grep -n "algoritmo exato" estado-do-lab-2026-11-24.md` acha a linha 29). **Pendência:** comparar F16 com a escada.


## 13. Níveis do meio exatos: a linha inteira exata

Pedido do Guilherme (2026-11-29): *"deixe os níveis do meio exatos também"*.

**O que muda.** Com todos os níveis exatos, a linha da aresta é o polinômio de independência de `H`:
`L(x) = I(H; x) = Σ_j L[j]·x^j`. No lab, `C(G) = I(complemento de G; x)` já é a base de
`experimentos/aresta-pascal-ausentes.js` (linha 10 do cabeçalho). Aqui é o mesmo polinômio, só que dentro dos vizinhos
comuns de cada aresta.

**Como calcular.** Script: `experimentos/pascal-porcentagem-meio.js`.

- Os vértices sem não-aresta entram como `(1+x)^isolados`, uma linha de Pascal.
- Se `H` se parte em componentes, multiplicam-se os polinômios das partes. Isso conserta o caso ruim do §12.
- Numa parte sem aresta, o polinômio é `(1+x)^tamanho`. Senão, ramifica-se no vértice `v` de maior grau:
  `I(H) = I(H − v) + x·I(H − v − vizinhos de v)`.
- Guarda-se na memória o resultado de cada conjunto de vértices já visto, dentro da mesma aresta.

O topo do §12 vem junto: é o grau do polinômio, e `L[topo]` é o coeficiente de cima.

**Conferência.** `node experimentos/pascal-porcentagem-meio.js` compara a linha inteira com a contagem direta dos
cliques dentro dos vizinhos comuns. Saída (`experimentos/pascal-porcentagem-meio.saida.txt`; o tempo em ms foi tirado da
saída gravada, porque muda a cada execução):

- `linha inteira exata, arestas de G(n,p): certa em 34670 de 34670 arestas (300 grafos, n em {14,18,22}, p em {0.5,0.7,0.8,0.9})`;
- `linha inteira exata, H sorteado direto: certa em 3000 de 3000 casos (m de 1 a 18, densidade de H em [0,1])`;
- `H esparso com m=60 e 113 nao-arestas: 12601 nos, topo=29`. É um caso do mesmo tipo que o revisor montou no §12 (lá,
  sem componentes, 4.420.631 nós `[relato: revisor]`). Não é o mesmo grafo, então os dois números não são comparáveis
  um a um.

**A forma nova.** F18 = linha inteira exata, em `experimentos/pascal-porcentagem-formas.js`. A rodada também passou a
mostrar, no cabeçalho de cada bloco, os passos de **LISTA**: o exato de referência, que gera cada clique uma vez. Conta
1 passo por consulta de adjacência e 1 por clique visitado. A primeira versão contava só as consultas, e o revisor
adversarial pediu as visitas também; a tabela abaixo já é da contagem corrigida. F18 é exata em `Number` (sem BigInt):
os coeficientes ficam certos enquanto não passam de `2^53`, o que vale com folga para `m ≤ 52`.

**Resultado.** Fonte: `experimentos/pascal-porcentagem-formas.saida.txt`, mesmas seeds (`seed = 1`). As linhas de F1 a
F17 saíram iguais às da rodada do §12 (`diff` das linhas `F1`–`F17` contra `git show addfb531:<este arquivo>`: sem
diferença).

- **F18 deu 0.0% de erro médio e 0.0% de erro máximo em cada uma das 15 linhas, e ω certo em 100.0%.** Isso é por
  construção, e o teste confirma a implementação.
- **F18 gastou menos passos que F16 em todas as 15 linhas, e menos que F13 em 12 das 15.** Nas 3 restantes (`n = 7`,
  `p = 0.3` e `0.5`; `n = 10`, `p = 0.3`) F18 passa F13 por 1 a 3 passos. Em `n = 25`, `p = 0.8`: F18 `227532`,
  F16 `459333`, F13 `330445`.

Passos médios, F18 · LISTA:

| n | p = 0.3 | p = 0.5 | p = 0.8 |
|---|---|---|---|
| 7 | 417 · 38 | 473 · 52 | 804 · 110 |
| 10 | 1383 · 83 | 1723 · 135 | 3291 · 457 |
| 15 | 5141 · 207 | 7153 · 421 | 18039 · 3182 |
| 20 | 12934 · 409 | 20132 · 1001 | 70691 · 12895 |
| 25 | 26656 · 732 | 47808 · 2147 | 227532 · 61541 |

**LISTA gastou menos que F18 em todas as 15 linhas.** A razão F18/LISTA vai de 3.7 (`n = 25`, `p = 0.8`) a 36.4
(`n = 25`, `p = 0.3`). Ela **cai** quando o grafo fica denso: em `n = 25`, sai de 36.4 (`p = 0.3`) e 22.3 (`p = 0.5`)
para 3.7 (`p = 0.8`). Os dois modelos de custo ainda não são iguais: F18 conta a passada mais a leitura final, e LISTA
conta consultas e visitas.

**Por que a linha exata perde para a lista (dedução).** Cada clique de `k` vértices aparece na linha de **cada uma** das
suas `C(k,2)` arestas. Então, somando as linhas, cada clique é contado `C(k,2)` vezes, e a lista conta cada um uma vez.
Além disso, a passada pelos pares custa da ordem de `n³` mesmo num grafo com poucos cliques. Contar pela aresta repete
trabalho que a contagem global (`aresta-pascal-ausentes.js`, um polinômio só para o grafo inteiro) não repete.

**Onde isto deixa a linha do §1 ao §13.**

- Exata em todos os níveis, a regra de porcentagem do Guilherme vira um contador exato de cliques. Ela dá o número por
  tamanho, ω e quantos cliques máximos existem.
- Ela fica mais cara que listar os cliques, porque cada clique é contado uma vez por aresta.
- O que a linha da aresta guarda de próprio é a **informação local**: quanto de cada tamanho passa por cada aresta.
  Isso é o que o Guilherme perguntou no início ("quanto de informação fica em cada aresta"), e agora sai exato.
- Para **achar** ω mais rápido, o lugar da comparação é a escada do lab (pendência do §12), não a lista.

## 14. Mais barato que a lista

Pedido do Guilherme (2026-11-29): *"agora deixe mais barato que a lista"*.

Script: `experimentos/pascal-porcentagem-barato.js`. Saídas:

- `experimentos/pascal-porcentagem-barato.saida.txt` (tabela principal);
- `experimentos/pascal-porcentagem-barato-exaustivo.saida.txt` (todos os grafos pequenos);
- `experimentos/pascal-porcentagem-barato-denso.saida.txt` (`n = 30, 40`).

Os grafos são os mesmos de `pascal-porcentagem-formas.js`: mesmo gerador, mesma semente por linha. A LISTA é cópia de
`exato()` de lá, com o mesmo custo, e os passos dela batem com a tabela do §13.

### 14a. O que estava caro

Pelo §13, havia dois desperdícios.

1. A linha inteira conta cada clique de `k` vértices em `C(k,2)` arestas.
2. A passada do §9 varre todo par ausente contra todo vértice.

### 14b. F19: a mesma ideia, sem repetir clique

- **Cada clique é contado numa aresta só: a primeira dele**, a dos seus dois menores vértices `u < w`.
- A linha dessa aresta é `R_e[j]` = cliques `{u, w}` + `j` vértices de `P`. `P` são os vizinhos comuns de `u` e `w`
  maiores que `w`.
- Somando, `c_{j+2} = Σ_e R_e[j]`, sem dividir. Se o grafo tem aresta, `ω = 2 + o maior grau de R_e`; sem aresta,
  `ω = 1` (ou `0` sem vértice), e o código trata esse caso à parte.
- Em `K_n`, com vértices numerados de `0` a `n−1`, `R_{(u,w)}[j] = C(n−1−w, j)`: também é uma linha de Pascal, só que
  mais curta.
- F19 não monta a linha inteira `L_e` do §13. Monta a fatia `R_e` de cada aresta, e as fatias somam o total.

**A conta dentro de P é feita por folhas de Pascal.** Toma-se `p`, o primeiro vértice de `S`, e leem-se os ausentes de
`p` em `S`.

- **Passo PIVÔ**, quando `p` tem no máximo 1 ausente em `S`. Todo clique de `S` cai em um caso só.
  - **(a)** O clique não usa ausente de `p`. Então vive em `{p}` + os vizinhos de `p`. Como `p` entra ou não, isso dá
    um fator `(1+x)`. `p` vira **pivô**: soma 1 no expoente da linha de Pascal e não abre galho.
  - **(b)** O clique usa o ausente `v`. Então `v` fica **preso**, e o resto vive nos vizinhos de `v` em `S`, sem `p`.
- **Passo LISTA**, quando `p` tem 2 ausentes ou mais. É o mesmo passo da lista: ou `p` fica preso (e o resto vive nos
  vizinhos de `p`), ou `p` sai.
- **Folha.** Quando `S` esvazia, a folha vale `x^presos · (1+x)^pivôs`: **uma linha de Pascal deslocada**. Ela é somada
  inteira em `c`, ao custo do seu comprimento. Não há polinômio para multiplicar.

Os dois primeiros níveis (vértice e aresta) são feitos como na LISTA, com as mesmas consultas.

**Custo.** O modelo é o mesmo da LISTA:

- 1 passo por consulta de adjacência;
- 1 passo por coeficiente escrito numa folha (na LISTA, 1 por clique visitado).

### 14c. Proposição: F19 nunca gasta mais que a LISTA

**Proposição.** Para todo grafo e toda ordem dos vértices, `passos(F19) ≤ passos(LISTA)` no modelo acima.

**Prova.** Notação:

- `S` é um conjunto de candidatos, em ordem, com `s = |S|`.
- `κ(S)` é o número de cliques de `S`, contando o vazio.
- Para um clique `K ⊆ S`, `cand_S(K)` são os vértices de `S` depois do maior de `K` e ligados a todo `K`. Vale
  `cand_S(∅) = S`.
- O custo da LISTA abaixo de um clique com candidatos `S` é `Λ(S) = Σ_{K clique de S} [1 + C(|cand_S(K)|, 2)]`. É uma
  visita mais as consultas entre os candidatos.
- `χ(S) = Λ(S) − κ(S)` é só a parte das consultas.

Dois fatos.

- **(L1)** Sejam `p` o primeiro de `S`, `S' = S − p` e `N` os vizinhos de `p` em `S`. Então
  `Λ(S) = Λ(S') + Λ(N) + (s − 1)` e `κ(S) = κ(S') + κ(N)`. Os cliques sem `p` têm os mesmos candidatos em `S` e em
  `S'`, menos o vazio, que ganha `C(s,2) − C(s−1,2) = s − 1`. Os cliques com `p` são `p` + um clique de `N`, com os
  candidatos que esse clique tem em `N`.
- **(L2)** Se `T ⊆ T'`, na mesma ordem, então `χ(T) ≤ χ(T')`. Todo clique de `T` é clique de `T'`, e
  `cand_T(K) ⊆ cand_T'(K)`.

`Φ(S, q)` é o custo de F19 num conjunto `S` com `q` pivôs:

- `Φ = q + 1` se `S` é vazio (a folha);
- `Φ = (s−1) + Φ(N, q) + Φ(S', q)` no passo LISTA;
- `Φ = (s−1) + Φ(S', q+1)` no pivô sem ausente, porque aí `N = S'`;
- `Φ = (s−1) + Φ(N, q+1) + (s−2) + Φ(C, q)` no pivô com um ausente `v`. Aqui `C` são os vizinhos de `v` em `S − p`,
  e `C ⊆ N`.

A afirmação é `Φ(S, q) ≤ Λ(S) + q·κ(S)`, provada por indução em `s`.

- **Vazio:** `q + 1 = Λ(∅) + q·κ(∅)`.
- **Passo LISTA:** some as hipóteses de `N` e de `S'` e use (L1).
- **Pivô sem ausente.** Pela hipótese, `Φ ≤ (s−1) + Λ(S') + (q+1)κ(S')`. Por (L1), com `N = S'`, o alvo é
  `(s−1) + 2Λ(S') + 2q·κ(S')`. A folga é `χ(S') + q·κ(S') ≥ 0`.
- **Pivô com um ausente `v`.** Aqui `S' = N + v` e `κ(S') = κ(N) + κ(C)`. Pela hipótese e por (L1), basta mostrar
  `Λ(S') ≥ (s−2) + κ(N) + Λ(C)`.
  - Os cliques de `S'` sem `v` são os de `N`, com candidatos que só crescem. O vazio ganha
    `C(s−1,2) − C(s−2,2) = s−2`.
  - Os cliques com `v` são `κ(C)`, e cada termo vale pelo menos 1.
  - Então `Λ(S') ≥ Λ(N) + (s−2) + κ(C) = κ(N) + χ(N) + (s−2) + κ(C)`.
  - Por (L2), `χ(N) ≥ χ(C)`. Logo `Λ(S') ≥ κ(N) + (s−2) + Λ(C)`.

No topo, as visitas aos vértices e as consultas dos dois primeiros níveis são iguais nos dois métodos. A visita a cada
aresta não entra no topo: na LISTA ela é o termo do clique vazio de `Λ(P_e)`, e em F19 é o coeficiente `R_e[0]` das
folhas. Em cada aresta `e`, a LISTA gasta `Λ(P_e)` e F19 gasta `Φ(P_e, 0) ≤ Λ(P_e)`. ∎

**Esta prova precisa do limite de 1 ausente.** Com 2 ausentes ou mais, o pivô refaz consultas, e o último caso não
fecha. A versão que **sempre** usa o pivô (F19-piv) passou da LISTA em 2 grafos (§14d).

### 14d. Resultado

**Tabela principal** (`pascal-porcentagem-barato.saida.txt`, `seed = 1`, 100 grafos por linha). Passos médios:

| n | p | LISTA | F19-poli | F19-piv | F19 | LISTA/F19 | pior F19/LISTA num grafo |
|---|---|---|---|---|---|---|---|
| 7 | 0.3 | 38 | 39 | 38 | 38 | 1.00 | 1.000 |
| 7 | 0.5 | 52 | 57 | 51 | 51 | 1.01 | 1.000 |
| 7 | 0.8 | 110 | 145 | 98 | 98 | 1.13 | 1.000 |
| 10 | 0.3 | 83 | 88 | 83 | 83 | 1.00 | 1.000 |
| 10 | 0.5 | 135 | 178 | 132 | 132 | 1.03 | 1.000 |
| 10 | 0.8 | 457 | 575 | 334 | 330 | 1.39 | 0.971 |
| 15 | 0.3 | 207 | 232 | 207 | 207 | 1.00 | 1.000 |
| 15 | 0.5 | 421 | 713 | 402 | 399 | 1.05 | 0.997 |
| 15 | 0.8 | 3182 | 2801 | 1595 | 1539 | 2.07 | 0.764 |
| 20 | 0.3 | 409 | 481 | 406 | 406 | 1.01 | 1.000 |
| 20 | 0.5 | 1001 | 2049 | 927 | 920 | 1.09 | 0.988 |
| 20 | 0.8 | 12895 | 9911 | 5407 | 5231 | 2.47 | 0.708 |
| 25 | 0.3 | 732 | 992 | 724 | 724 | 1.01 | 1.000 |
| 25 | 0.5 | 2147 | 5212 | 1916 | 1906 | 1.13 | 0.961 |
| 25 | 0.8 | 61541 | 30404 | 18587 | 17574 | 3.50 | 0.525 |

As três versões:

- **F19-poli** foi a 1ª tentativa: o polinômio do §13 sobre `P`, com memória comum a todas as arestas. Era exata, mas a
  média passou da LISTA em 12 das 15 linhas, porque paga para multiplicar polinômios. Na tabela, são as linhas em que
  F19-poli > LISTA. O custo de F19-poli é contado de um jeito mais fino: ele cobra também cada vértice lido nas
  varreduras de grau, de pedaços e de chave da memória. Então a comparação de F19-poli com F19 mistura dois modelos
  próximos, mas não iguais. Só F19 e LISTA estão no mesmo modelo exato da proposição.
- **F19-piv** usa o pivô sempre.
- **F19**, a que fica, usa o pivô só com no máximo 1 ausente.

O que a tabela mostra:

- **As três foram exatas nas 1500 contagens**: `c_k` inteiro igual ao da LISTA. F19 acertou ω em 100/100 em cada linha.
- **F19 gastou mais que a LISTA em 0 de 1500 grafos**, e a média ficou abaixo nas 15 linhas.
- **Nos grafos esparsos o ganho é quase nada.** Com `p = 0.3`, a razão fica entre 1.00 e 1.01. Ali o custo está quase
  todo nos dois primeiros níveis, e eles são iguais nos dois métodos. A proposição dá `≤`, não `<`.
- **Nos grafos densos o ganho cresce com `n`.** Com `p = 0.8`, a razão vai de 1.13 (`n = 7`) a 3.50 (`n = 25`).

**Todos os grafos pequenos** (`pascal-porcentagem-barato-exaustivo.saida.txt`): todo grafo rotulado de 1 a 7 vértices,
em ordem natural, `2131019` grafos.

- Contagens erradas: `0`.
- F19 ficou acima da LISTA em `0` grafos, com pior razão `1.0000`. Bate com a proposição.
- F19-piv ficou acima da LISTA em `2` grafos, com pior razão `1.0101`. O pior grafo tem `n = 7` e ausentes
  `{2,4},{2,5},{2,6},{3,5},{3,6},{5,6}`, com vértices numerados de `0` a `6`: LISTA `99`, F19-piv `100`. Nele o
  vértice `2` tem 3 ausentes.

**Denso e maior** (`pascal-porcentagem-barato-denso.saida.txt`, `seed = 2`, 20 grafos por linha):

| n | p | LISTA | F19-poli | F19 | LISTA/F19 |
|---|---|---|---|---|---|
| 30 | 0.5 | 3902 | 11611 | 3456 | 1.13 |
| 30 | 0.8 | 163374 | 87583 | 48451 | 3.37 |
| 30 | 0.9 | 3253817 | 67445 | 114761 | 28.35 |
| 40 | 0.5 | 11813 | 40380 | 9912 | 1.19 |
| 40 | 0.8 | 1379734 | 483694 | 314943 | 4.38 |
| 40 | 0.9 | 85467319 | 379420 | 1341284 | 63.72 |

- F19 gastou mais que a LISTA em `0` de `120` grafos.
- **Com `p = 0.9`, F19-poli gastou menos que F19**, por exemplo `379420` contra `1341284` em `n = 40`. Com poucos
  ausentes, a memória e as componentes do polinômio rendem mais que as folhas. Os modelos de custo das duas não são
  iguais (§14d, legenda), mas a diferença medida é grande. F19-poli não tem a garantia da proposição: ela passou da
  LISTA nas linhas esparsas da tabela principal e também com `p = 0.5` aqui.
- Com `n = 40` e `p = 0.8`, F19-piv (`298665`) gastou menos que F19 (`314943`). O limite de 1 ausente compra a garantia,
  e às vezes isso custa um pouco.

### 14e. Precedência (ler antes de reivindicar)

**A árvore de folhas de Pascal com pivô já está publicada.** É a SCT (*succinct clique tree*) de Jain e Seshadhri, *"The
Power of Pivoting for Exact Clique Counting"*, WSDM 2020, arXiv 2001.06784. [LIDO — abstract, §1 a §4 e o começo do §5,
na versão HTML v1. O resto do §5 e os §6 e §7 não foram lidos.]

- No Algoritmo 1, o pivô é o vértice de **maior grau** em `S`.
- Há um galho do pivô e um galho por ausente, com `v_1..v_{i−1}` excluídos. É o passo PIVÔ desta seção.
- Uma folha com `h` presos e `q` pivôs dá `C(q, k−h)` cliques de tamanho `k`.
- No topo, a SCT usa a orientação por degeneração.
- O artigo também conta por vértice e por aresta.

**F19-piv é a SCT com pivô = primeiro vértice, em ordem natural.**

Duas coisas que não achei **nas seções lidas**:

- a regra de usar o pivô só com no máximo 1 ausente;
- uma garantia de nunca gastar mais que listar. O texto lido dá uma cota de tempo pelo tamanho da SCT e diz que ela é
  menor que as árvores de recursão com degeneração.

Como o resto do artigo não foi lido, esta nota não afirma que ele não traz essas coisas.

**A ligação com a hipótese do Guilherme.** A linha de Pascal da aresta em `K_n` é o caso em que **todo** vértice é pivô.
Cada ausente tira desse Pascal a parte que quebra. O que sobra são linhas de Pascal menores e deslocadas. É a ideia do
§1 ("a não-aresta tira uma parte da linha"), agora exata e sem repetir clique.

### 14f. Limites

- **O custo é o do modelo de passos** (consulta, visita, coeficiente), e a garantia vale nesse modelo. Não medi tempo de
  relógio, memória nem cópia de listas.
- **A ordem dos vértices é a natural.** Não testei a ordem por degeneração, que a SCT usa no topo.
- **Só testei G(n,p) com seeds 1 e 2, mais todos os grafos de até 7 vértices.** Não testei grafos estruturados (DIMACS,
  por exemplo).
- **Precisão.** Os coeficientes são `Number` e ficam exatos enquanto estão abaixo de `2^53`. Nestes testes as contagens
  de F19 bateram, inteiras, com as da LISTA.
- **F19 não dá a linha inteira `L_e` de cada aresta, só a fatia `R_e`.** Para a pergunta do §1 ("quanto passa por cada
  aresta"), ainda é preciso o F18 do §13, que custa mais que a lista. O §15 monta essa linha inteira mais barato.

## 15. A linha inteira, mais barata que a lista

Pedido do Guilherme (2026-11-29): *"agora deixe a linha inteira da aresta mais barata que a lista"*.

Script: `experimentos/pascal-porcentagem-linha-barata.js`. Saídas:

- `experimentos/pascal-porcentagem-linha-barata.saida.txt` (tabela principal, `seed = 1`, 100 grafos por linha);
- `experimentos/pascal-porcentagem-linha-barata-exaustivo.saida.txt` (todos os grafos de até 7 vértices);
- `experimentos/pascal-porcentagem-linha-barata-denso.saida.txt` (`n = 30, 40`, `seed = 2`, 20 grafos por linha);
- `experimentos/pascal-porcentagem-linha-barata-partes.saida.txt` (o custo separado em consultas e escritas), gerada por
  `node pascal-porcentagem-linha-barata.js partes 7,10,15,20,25 0.3,0.5,0.8 100 1`.

Os grafos são os mesmos do §13 e do §14: mesmo gerador, mesma semente por linha.

### 15a. Duas listas, porque a pergunta mudou

A LISTA do §13 e do §14 só dá o total `c_k`. Ela **não dá** a linha de cada aresta. Então há duas comparações.

- **LISTA**: a mesma do §14. Custa 1 por consulta e 1 por clique visitado.
- **LISTA-linha**: a lista que entrega **a mesma coisa** que a linha inteira. Cada clique visitado soma 1 na linha de
  cada uma das suas `C(k,2)` arestas. Custo = LISTA + `Σ_K C(|K|,2)`.

A comparação justa para a linha inteira é contra a LISTA-linha. A comparação com a LISTA, que entrega menos, também
está nas tabelas.

### 15b. F20: a árvore do §14, e cada folha avisa as suas arestas

- A raiz é cada vértice `u`, com `H = [u]` e `S = N+(u)`, os vizinhos maiores que `u`. Cada clique cai na raiz do seu
  menor vértice.
- Dentro de `S`, a árvore é a de F19 (§14b): pivô só com no máximo 1 ausente; senão, o passo LISTA.
- Cada clique de 2 ou mais vértices cai em **uma folha** `(H, Q)`: `H` presos, `Q` pivôs. A folha guarda os cliques
  `H ∪ Q'`, para todo `Q' ⊆ Q`.
- A folha avisa cada aresta de `H ∪ Q` com **uma linha de Pascal deslocada**, `x^s (1+x)^b`:
  - os dois pontos em `H`: `x^(h−2) (1+x)^q`;
  - um ponto em `H` e outro em `Q`: `x^(h−1) (1+x)^(q−1)`;
  - os dois pontos em `Q`: `x^h (1+x)^(q−2)`.
  - Em palavras: `b` é o número de pivôs fora da aresta, e a aresta está em `2^b` cliques da folha.
- **Como a folha escreve.**
  - Com `b = 0` ou `1`, soma direto na linha, ao custo de `b + 1`.
  - Com `b ≥ 2`, soma 1 num contador `(s, b)` daquela aresta.
  - No fim, cada aresta converte os seus contadores. O custo é o menor entre expandir cada contador (`b + 1` cada) e
    Horner em `b`. O código sempre roda Horner e cobra o menor dos dois. Isso vale como modelo: o algoritmo sabe os
    contadores antes de escolher.

**F20-grau** é a mesma coisa com a árvore SCT de Jain e Seshadhri. O pivô é o vértice de maior grau em `S`, e cada nó
lê todos os pares de `S`, como um nó da LISTA lê os pares dos candidatos. Ela não tem garantia.

### 15c. Proposição: F20 nunca gasta mais que a LISTA-linha

**Proposição.** Para todo grafo e toda ordem dos vértices,
`passos(F20) ≤ passos(LISTA-linha) − Σ_folhas (q + 1)`, no modelo do §14. Como `q + 1 ≥ 1`, em particular
`passos(F20) ≤ passos(LISTA-linha) − (número de folhas)`.

**Prova.** Usa `Λ` e a afirmação `Φ(S, 0) ≤ Λ(S)` do §14c.

1. **LISTA = `C(n,2) + Σ_u Λ(N+(u))`.**
   - Somadas sobre todos os `u`, as visitas aos vértices e as consultas de cada `u` contra os vértices maiores dão
     `n + C(n,2)`.
   - Abaixo de `u`, a LISTA gasta `Λ(N+(u)) − 1`. O termo do clique vazio de `Λ` é `1 + C(s,2)`: as consultas do nível
     de baixo, mais 1, que é a visita a `u`, já contada.
2. **As consultas de F20.** Em cada `S = N+(u)`, a árvore de F20 é a de F19. O custo `Φ` do §14c conta as consultas
   mais `q + 1` por folha. Então as consultas de F20 em `S` são no máximo `Λ(S) − Σ_folhas (q + 1)`.
3. **Uma folha, uma aresta.** Seja `b` o número de pivôs fora da aresta. A aresta está em `2^b` cliques da folha, e
   F20 gasta no máximo `2^b`.
   - `b = 0` ou `1`: gasta `b + 1 ≤ 2^b`.
   - `b ≥ 2`: gasta 1 no contador, mais no máximo `b + 1` na conversão. A conversão cobra o menor entre os dois jeitos,
     e expandir custa no máximo `b + 1` por soma feita no contador. Total `b + 2 ≤ 2^b`.
4. **Somando.**
   - Contar os pares (clique da folha, aresta dele) de dois jeitos dá
     `Σ_{arestas da folha} 2^b = Σ_{cliques da folha} C(|K|,2)`.
   - Cada clique de 2 ou mais vértices está em uma folha só.
   - Uma folha com 1 vértice (`h = 1`, `q = 0`) não tem aresta e não custa nada.
   - Então `F20 ≤ C(n,2) + Σ_u Λ(N+(u)) − Σ_folhas (q + 1) + Σ_K C(|K|,2) = LISTA-linha − Σ_folhas (q + 1)`. ∎

### 15d. Resultado

**Tabela principal** (`pascal-porcentagem-linha-barata.saida.txt`). Passos médios:

| n | p | LISTA | LISTA-linha | F20 | F20-grau | saída | LISTA-linha/F20 | pior F20/LISTA-linha | F20 < LISTA |
|---|---|---|---|---|---|---|---|---|---|
| 7 | 0.3 | 38 | 47 | 33 | 33 | 9 | 1.43 | 0.738 | 95/100 |
| 7 | 0.5 | 52 | 77 | 54 | 56 | 20 | 1.42 | 0.737 | 46/100 |
| 7 | 0.8 | 110 | 259 | 169 | 182 | 60 | 1.53 | 0.762 | 1/100 |
| 10 | 0.3 | 83 | 108 | 80 | 81 | 22 | 1.34 | 0.761 | 76/100 |
| 10 | 0.5 | 135 | 230 | 170 | 178 | 56 | 1.36 | 0.778 | 3/100 |
| 10 | 0.8 | 457 | 1506 | 698 | 766 | 175 | 2.16 | 0.773 | 0/100 |
| 15 | 0.3 | 207 | 278 | 217 | 222 | 57 | 1.28 | 0.798 | 30/100 |
| 15 | 0.5 | 421 | 802 | 606 | 632 | 159 | 1.32 | 0.805 | 0/100 |
| 15 | 0.8 | 3182 | 15922 | 3922 | 4171 | 555 | 4.06 | 0.543 | 10/100 |
| 20 | 0.3 | 409 | 574 | 459 | 472 | 116 | 1.25 | 0.817 | 0/100 |
| 20 | 0.5 | 1001 | 2134 | 1590 | 1622 | 327 | 1.34 | 0.823 | 0/100 |
| 20 | 0.8 | 12895 | 78184 | 13895 | 13462 | 1130 | 5.63 | 0.493 | 26/100 |
| 25 | 0.3 | 732 | 1082 | 879 | 904 | 208 | 1.23 | 0.832 | 0/100 |
| 25 | 0.5 | 2147 | 5095 | 3645 | 3607 | 582 | 1.40 | 0.814 | 0/100 |
| 25 | 0.8 | 61541 | 489803 | 47293 | 41109 | 2147 | 10.36 | 0.290 | 69/100 |

`saída` é o número de coeficientes não nulos das linhas, o que tem de ser escrito no fim.

- **As linhas de F20 e de F20-grau saíram iguais, aresta por aresta, às montadas pela LISTA nos 1500 grafos.**
- **Contra a LISTA-linha:** F20 gastou mais em `0` de `1500` grafos. A pior razão num grafo foi `0.832`. A média
  ficou entre 1.23 e 10.36 vezes mais barata, e a vantagem cresce no denso.
- **Contra a LISTA, que só dá o total:** a média de F20 ficou abaixo em 3 das 15 linhas: (`n = 7`, `p = 0.3`),
  (`n = 10`, `p = 0.3`) e (`n = 25`, `p = 0.8`). F20-grau também ficou abaixo em 3 das 15, as mesmas.

**Todos os grafos pequenos** (`pascal-porcentagem-linha-barata-exaustivo.saida.txt`): todo grafo rotulado de 1 a 7
vértices, em ordem natural, `2131019` grafos.

- Linhas erradas: `0`.
- F20 acima da LISTA-linha: `0` grafos, com pior razão `0.7636`. F20-grau acima: `0`, com pior razão `0.8471`.
- F20 abaixo da LISTA: `1020348` grafos. F20-grau abaixo: `877392`.

**Denso e maior** (`pascal-porcentagem-linha-barata-denso.saida.txt`). Aqui a referência aresta por aresta, que monta
cada clique, fica lenta demais. A conferência foi esta: F20 igual a F20-grau aresta por aresta, e a soma das linhas no
nível `j` igual a `c_{j+2}·C(j+2,2)` da LISTA. Passou nos 120 grafos. Esta conferência é **mais fraca** que a de
`n ≤ 25`: F20 e F20-grau escrevem pelo mesmo código de folha, e um erro que preserve a soma por nível passaria.

| n | p | LISTA | LISTA-linha | F20 | F20-grau | saída | F20 < LISTA |
|---|---|---|---|---|---|---|---|
| 30 | 0.5 | 3902 | 9613 | 6969 | 6718 | 888 | 0/20 |
| 30 | 0.8 | 163374 | 1375562 | 141251 | 101968 | 3278 | 13/20 |
| 30 | 0.9 | 3253817 | 57126692 | 276006 | 220414 | 5589 | 20/20 |
| 40 | 0.5 | 11813 | 34412 | 22655 | 20521 | 1862 | 0/20 |
| 40 | 0.8 | 1379734 | 14987249 | 1003632 | 519686 | 6945 | 16/20 |
| 40 | 0.9 | 85467319 | 2184607054 | 4003490 | 2112802 | 12008 | 20/20 |

- F20 acima da LISTA-linha: `0` de `120` grafos.
- Com `n = 40` e `p = 0.9`, F20 gastou `4003490` e a LISTA, que só dá o total, `85467319`.

### 15e. Por que a linha inteira ainda perde da LISTA no esparso e no meio

Saída: `pascal-porcentagem-linha-barata-partes.saida.txt`. Ela separa o custo em consultas e escritas.

| n | p | LISTA: consultas | LISTA: visitas | F20: consultas | F20: escritas |
|---|---|---|---|---|---|
| 15 | 0.5 | 271 | 150 | 246 | 360 |
| 25 | 0.3 | 542 | 191 | 531 | 348 |
| 25 | 0.5 | 1412 | 736 | 1238 | 2407 |
| 25 | 0.8 | 33889 | 27652 | 8467 | 38826 |

- **Nas 15 linhas da tabela, F20 fez no máximo as consultas da LISTA.** Isso é medido, não provado: a proposição do
  §14c junta consultas e escritas.
- **As escritas é que pesam.** F20 escreveu mais que a LISTA visitou em 13 das 15 linhas. Só ficou abaixo em
  (`n = 7`, `p = 0.3`) e (`n = 10`, `p = 0.3`).
- **A dedução.** A LISTA escreve 1 número por clique, no `c_k` dele. A linha inteira tem de levar cada clique até cada
  uma das suas `C(k,2)` arestas. A folha de Pascal junta `2^b` cliques em `b + 1` escritas por aresta, e isso só rende
  com muitos pivôs. Muitos pivôs só aparecem no grafo denso. No esparso e no meio, as folhas têm poucos pivôs, e cada
  clique custa perto de uma escrita por aresta.
- **No denso, a conta vira.** A economia de consultas passa o excesso de escritas. Em `n = 25`, `p = 0.8`, F20 fez
  `8467` consultas, contra `33889` da LISTA.

### 15f. O que testei e não ficou

Scripts de rascunho, fora do repositório, com 50 grafos por linha e as mesmas sementes. Nada daqui se reproduz pelo
repositório [relato: rascunho desta sessão, não guardado].

- **Folha que soma o polinômio inteiro em cada aresta**, sem contador. No denso ficou bem mais cara que F20.
- **Cada nó devolve o polinômio da subárvore**, e a aresta recebe quando o segundo ponto entra. Ficou mais cara que F20
  em todas as linhas medidas, porque soma polinômio em todo nó.
- **Cada nó devolve um histograma `(h, q) → folhas`**, e a aresta recebe o histograma de uma vez. Ficou mais cara que
  F20-grau em quase todas as linhas, porque as subárvores do esparso e do meio são pequenas, e o histograma não junta
  quase nada.

### 15g. Precedência

O §14e registra, das seções lidas de Jain e Seshadhri (2020), que o artigo também conta por vértice e por aresta. Então
repartir as folhas da SCT pelas arestas é, muito provavelmente, o que o artigo já faz.
[LIDO — abstract, §1 a §4 e o começo do §5; a parte da contagem por aresta não foi lida em detalhe.]
Pendência: `OP-1032`.

Duas coisas que não achei nas seções lidas:

- a cota `F20 ≤ LISTA-linha − (número de folhas)` com a árvore de pivô limitado a 1 ausente;
- o jeito de escrever por `b` (direto até 1, contador a partir de 2).

O resto do artigo não foi lido. Então esta nota não afirma que ele não traz essas coisas.

### 15h. Limites

- **O modelo de custo é o do §14.** Não medi tempo de relógio nem memória. Os contadores por aresta ocupam memória que
  a LISTA não ocupa.
- **A ordem dos vértices é a natural** nas tabelas. Os grafos são `G(n,p)` com seeds 1 e 2, mais todos os de até 7
  vértices. O revisor adversarial testou mais grafos, com o script `revisor15.js`, que ficou no rascunho da sessão e
  não está no repositório. Rodei de novo: `{"n":4420,"bad":0,"viol":0,"consMais":0}`, ou seja, 4420 execuções (cada
  grafo rodou com as duas árvores), 0 linhas erradas, 0 violações da cota e 0 casos com mais consultas que a LISTA. Os grafos
  são estruturados (completo, ciclo, roda, multipartido, união de cliques e outros), `G(n,p)` com seed 777 em quatro
  ordens, e `n` até 30. Fonte não regenerável pelo repositório [relato: `revisor15.js`, rascunho da sessão].
- **Contra a LISTA, que só dá o total, F20 só ganha no denso** e em grafos bem pequenos e esparsos. A proposição é
  contra a LISTA-linha. O esparso contra a LISTA de sempre foi atacado depois, no §16 (F21), no §17 (modelo estrito,
  F22) e no §18 (muitos triângulos, F23).
- **F20 ainda está longe da saída.** Em `n = 40`, `p = 0.9`, a saída tem `12008` coeficientes, e F20 gastou `4003490`.
  Ninguém mostrou quanto mais barato dá para ir. O §18 tem a medida mais próxima, no modelo estrito e na ordem de grau:
  F23 gasta `189086` em `G(25, 0.9)`, com saída de `3331`.
- **Precisão.** `Number`, exato abaixo de `2^53`. Até `n = 25` as linhas bateram com a referência, inteiras.

## 16. A linha inteira contra a lista no esparso

Pedido do Guilherme (2026-11-29): *"agora deixe mais barata que a lista também no esparso"*.

Script: `experimentos/pascal-porcentagem-linha-esparso.js`. Saídas:

- `experimentos/pascal-porcentagem-linha-esparso.saida.txt` (tabela principal, `seed = 1`, 100 grafos por linha);
- `experimentos/pascal-porcentagem-linha-esparso-exaustivo.saida.txt` (todos os grafos de até 7 vértices);
- `experimentos/pascal-porcentagem-linha-esparso-maior.saida.txt`, gerada por
  `node pascal-porcentagem-linha-esparso.js 30,40,60 0.1,0.2,0.3 20 2`.

A comparação é contra a **LISTA** que só dá o total, a mesma do §14. É a comparação que F20 perdia no esparso.

**Resumo.**

- Contra a LISTA em ordem natural, a de sempre, F21 ficou abaixo na média de toda linha esparsa testada.
- Mas uma parte do ganho vem de F21 escolher uma ordem de vértices melhor.
- Contra a LISTA rodada na **mesma** ordem, F21 só ganha quando a resposta tem menos números do que a LISTA visita.
  Com `p = 0.3` e `n ≥ 20` isso não acontece, e F21 perde.

### 16a. Onde F20 perdia

Pelo §15e, com 25 vértices e `p = 0.3`, F20 faz quase as mesmas consultas da LISTA: `531` contra `542`. Mas escreve
`348` números, e a LISTA visita `191` cliques. As consultas e as escritas são partes diferentes do custo. Nesta linha
as consultas empatam, e a diferença está toda nas escritas.

### 16b. F21: duas mudanças

1. **Os níveis 0, 1 e 2 não passam por folha.**
   - Cada consulta do 2º nível que acha um triângulo **anota** a descoberta nas 3 arestas dele.
   - Cada consulta do 3º nível que acha um K4 anota nas 6 arestas.
   - No fim, cada aresta escreve `L[0] = 1`, `L[1]` e `L[2]`, uma vez cada. As escritas desses níveis ficam iguais ao
     tamanho da resposta nesses níveis.
   - Os cliques de 5 ou mais vértices continuam pela árvore de F19 e pelas folhas de Pascal do §15, só com os termos
     desse tamanho. As folhas escrevem os coeficientes direto, sem o contador `(s,b)` e o Horner de F20, então a
     cota do §15c não vale para F21.
2. **A ordem dos vértices.**
   - Depois do 1º nível, F21 compara duas ordens: a natural e a de grau crescente.
   - Fica com a que tem menos pares a consultar no 2º nível, `Σ_u C(d+(u), 2)`.
   - Na ordem escolhida, as consultas dos três primeiros níveis são exatamente as da LISTA naquela ordem.

**O que o modelo do §14 não cobra, e F21 usa.**

- **Anotar** não é consulta nem escrita de coeficiente. É o mesmo tipo de passo da LISTA ao guardar o vértice achado
  na lista do filho (`novo.push`), que o modelo nunca cobrou. A diferença é a quantidade: a LISTA guarda 1 por sucesso,
  e F21 anota até 3 (triângulo) ou 6 (K4).
- **Ordenar e escolher a ordem.** A escolha lê as adjacências que o 1º nível já leu: a matriz é simétrica, e o 1º
  nível lê todo par uma vez. Ordenar e somar `C(d+, 2)` não é consulta nem escrita.
  - A tabela mostra `F21+n`, que cobra `n` quando F21 troca a ordem.
  - Isso é otimista: uma ordenação por comparação custa da ordem de `n log n`.
- **As visitas aos vértices.** A LISTA paga 1 por vértice, `n` ao todo. A linha por aresta não precisa disso, e F21 não
  paga. Isso conta a favor de F21 em toda comparação abaixo.

Por isso a tabela mostra estes custos:

- o modelo do §14, contra a LISTA em ordem natural;
- `F21+n`;
- o **modelo estrito**: 1 também por anotação e por vértice guardado em lista, nos dois métodos;
- **LISTA-mesma**: a LISTA rodada na mesma ordem que F21 escolheu, sem cobrar a ordenação de nenhum dos dois. É a
  comparação que separa o ganho da ordem do ganho da contagem. Ela foi pedida pelo revisor adversarial.

### 16c. Resultado

**Tabela principal** (`pascal-porcentagem-linha-esparso.saida.txt`), linhas esparsas. Passos médios.

| n | p | LISTA | F21 | F21+n | F21 < LISTA | estrito: LISTA · F21 | LISTA-mesma | F21 < LISTA-mesma | visitas | saída |
|---|---|---|---|---|---|---|---|---|---|---|
| 7 | 0.1 | 30 | 23 | 25 | 100/100 | 33 · 26 | 30 | 100/100 | 9 | 2 |
| 7 | 0.2 | 34 | 26 | 30 | 100/100 | 38 · 31 | 33 | 100/100 | 11 | 5 |
| 7 | 0.3 | 38 | 31 | 35 | 98/100 | 46 · 41 | 37 | 97/100 | 14 | 9 |
| 10 | 0.1 | 61 | 50 | 55 | 100/100 | 65 · 55 | 60 | 100/100 | 14 | 5 |
| 10 | 0.2 | 70 | 58 | 66 | 100/100 | 79 · 70 | 67 | 100/100 | 20 | 11 |
| 10 | 0.3 | 83 | 73 | 82 | 100/100 | 100 · 101 | 79 | 91/100 | 27 | 22 |
| 15 | 0.1 | 137 | 120 | 133 | 100/100 | 149 · 134 | 134 | 100/100 | 27 | 13 |
| 15 | 0.2 | 163 | 144 | 159 | 100/100 | 187 · 179 | 154 | 99/100 | 39 | 29 |
| 15 | 0.3 | 207 | 190 | 205 | 97/100 | 251 · 273 | 192 | 66/100 | 59 | 57 |
| 20 | 0.1 | 244 | 219 | 239 | 100/100 | 265 · 244 | 237 | 100/100 | 41 | 23 |
| 20 | 0.2 | 306 | 280 | 300 | 100/100 | 354 · 357 | 288 | 91/100 | 68 | 60 |
| 20 | 0.3 | 409 | 386 | 406 | 95/100 | 498 · 583 | 379 | 12/100 | 110 | 116 |
| 25 | 0.1 | 381 | 349 | 374 | 100/100 | 414 · 389 | 370 | 100/100 | 58 | 37 |
| 25 | 0.2 | 490 | 454 | 479 | 100/100 | 565 · 583 | 459 | 77/100 | 100 | 95 |
| 25 | 0.3 | 732 | 688 | 713 | 96/100 | 898 · 1110 | 671 | 0/100 | 191 | 208 |

`visitas` são as visitas da LISTA, 1 por clique, contando os vértices. `saída` é o número de coeficientes não nulos das
linhas.

**Maior** (`pascal-porcentagem-linha-esparso-maior.saida.txt`, 20 grafos por linha):

| n | p | LISTA | F21 | F21 < LISTA | LISTA-mesma | F21 < LISTA-mesma | visitas | saída |
|---|---|---|---|---|---|---|---|---|
| 30 | 0.1 | 562 | 519 | 20/20 | 541 | 20/20 | 81 | 59 |
| 30 | 0.2 | 736 | 689 | 20/20 | 687 | 6/20 | 144 | 146 |
| 30 | 0.3 | 1197 | 1129 | 20/20 | 1099 | 0/20 | 308 | 335 |
| 40 | 0.1 | 1014 | 947 | 20/20 | 972 | 20/20 | 129 | 103 |
| 40 | 0.2 | 1531 | 1424 | 20/20 | 1396 | 0/20 | 292 | 320 |
| 40 | 0.3 | 2534 | 2340 | 20/20 | 2300 | 0/20 | 628 | 649 |
| 60 | 0.1 | 2375 | 2256 | 20/20 | 2270 | 18/20 | 270 | 256 |
| 60 | 0.2 | 4008 | 3748 | 20/20 | 3674 | 0/20 | 717 | 792 |
| 60 | 0.3 | 7995 | 7136 | 20/20 | 7233 | 19/20 | 1884 | 1663 |

**Todos os grafos pequenos** (`pascal-porcentagem-linha-esparso-exaustivo.saida.txt`): `2131019` grafos de 1 a 7
vértices, todas as densidades juntas.

- Linhas erradas: `0`.
- Contra a LISTA em ordem natural: F21 abaixo em `1855346`, igual em `74694`, acima em `200979`. O pior caso é o `K_7`:
  LISTA `247`, F21 `388`.
- Contra a LISTA na mesma ordem: F21 abaixo em `1499625`.
- Cobrando `n`: abaixo em `746850`. Modelo estrito: abaixo em `524925`.

**Exatidão.**

- As linhas de F21 saíram iguais às montadas pela LISTA, aresta por aresta, nos 2500 grafos da tabela principal (que
  inclui `p = 0.5` e `0.8`) e nos 180 da maior.
- O revisor adversarial testou mais grafos, de outros tipos, e não achou erro [relato: revisor adversarial, script
  `revisor16.js` no rascunho da sessão; G(n,p) com outras seeds, grau médio fixo, e estruturados como completo, ciclo,
  roda, multipartido e união de cliques; não reexecutado por mim].

### 16d. O que isto mostra

**1. Contra a LISTA de sempre, F21 ganha no esparso.** A média ficou abaixo nas 15 linhas da tabela principal e nas 9
da maior. A razão LISTA/F21 vai de `1.053` a `1.304`.

**2. Esse ganho não se sustenta numa comparação justa.**

- **Na mesma ordem**, a LISTA também fica mais barata. Com `p = 0.3`, F21 perde dela a partir de `n = 20`: `12/100`
  grafos abaixo em `n = 20`, `0/100` em `n = 25`, `0/20` em `n = 30` e `40`. Com `p = 0.2`, perde a partir de
  `n = 30`.
- **No modelo estrito**, F21 perde com `p = 0.3` em toda linha com `n ≥ 10`.
- **Cobrando a ordenação**, o ganho fica pequeno: em `n = 10`, `p = 0.3`, `F21+n` fica em `82` contra `83`. E `n` é
  uma cobrança otimista.

**3. Por que, e por que isto não é só um defeito de F21.**

- Na mesma ordem, F21 e a LISTA fazem as mesmas consultas até o 3º nível.
- Nos níveis 0, 1 e 2, F21 escreve exatamente a resposta: um número por coeficiente não nulo.
- Então, enquanto não há clique de 5 vértices, a diferença entre as duas é quase só **saída menos visitas**. As colunas
  `visitas` e `saída` mostram isso: F21 ganha da LISTA-mesma nas linhas em que a saída é menor que as visitas, e perde
  nas linhas em que é maior.
  - Exemplo: com `n = 25` e `p = 0.3`, a saída é `208` e as visitas `191`. F21 ficou abaixo em `0/100`.
  - A exceção que confirma: com `n = 60` e `p = 0.3`, a saída cai para `1663`, abaixo das visitas `1884`, e F21 volta a
    ganhar em `19/20`.
- **A barreira** (dedução): qualquer método que faça as consultas da LISTA e escreva cada coeficiente da resposta pelo
  menos uma vez custa pelo menos `consultas da LISTA + saída`. A LISTA custa `consultas + visitas`. Quando a saída passa
  das visitas, nenhum método desse tipo ganha. Para ganhar ali, é preciso **consultar menos** que a LISTA na mesma
  ordem, e não só escrever melhor.

**4. Onde está, então, a resposta ao pedido.**

- No modelo do lab e contra a LISTA de sempre: sim, mais barata também no esparso.
- Contra a LISTA na mesma ordem: só quando a resposta é menor que o número de cliques. Em `G(n,p)` isso valeu com
  `p = 0.1` e, para `n ≤ 25`, com `p = 0.2`.
- No esparso com triângulos demais (`p = 0.3`, `n` de 20 a 40), a própria resposta é maior do que o que a LISTA
  escreve, e falta uma ideia que consulte menos.

### 16e. Precedência

Ordenar os vértices por grau para listar triângulos com menos consultas é o ingrediente clássico da listagem de
triângulos, por exemplo Chiba e Nishizeki, 1985.
[NÃO LIDO nesta sessão — citado de memória; conferir a referência antes de usar.]
Pelo relato do revisor, a ordem e a análise de lá não são as mesmas de F21 [relato: revisor adversarial; não
conferido]. Então esta nota não diz que F21 é aquele algoritmo, só que usa o mesmo ingrediente.

Anotar cada triângulo nas suas arestas é o jeito comum de contar triângulos por aresta [juízo]. Nenhuma das duas
mudanças é nova. O que esta seção traz é a medida no modelo do lab, mais a barreira do §16d.3.

### 16f. Limites

- **O ganho contra a LISTA de sempre depende do modelo e da ordem.** Os detalhes estão no §16d.2.
- **A barreira do §16d.3 vale para métodos que fazem as consultas da LISTA.** Ela não diz nada sobre métodos que
  consultam menos.
- **Duas ordens só.** F21 escolhe entre a natural e a de grau crescente. Não guardei medida da ordem por degeneração
  [relato: rascunho desta sessão, não guardado: ela reduz mais as consultas, mas custa mais para calcular se o
  cálculo for cobrado].
- **Só `G(n,p)`** nas tabelas, com seeds 1 e 2, e todos os grafos de até 7 vértices. Os outros tipos são o relato do
  revisor (§16c).
- **F21 e F20 são para regimes diferentes.** F21 perde no denso: com `p = 0.8` e `n = 25`, gasta `119252`, e a LISTA
  `61541`. Não juntei os dois numa regra que escolha pela densidade.

## 17. A linha inteira contra a lista no modelo estrito

Pedido do Guilherme (2026-11-29): *"agora deixe mais barata também no modelo estrito"*.

**Resumo.** F22 entrega a linha inteira de toda aresta e é mais barata que a LISTA no modelo estrito sempre que o
grafo tem poucos triângulos: com `p = 0.1` em todo `n` de 7 a 40, e em `n = 200` com `p` até `0.04`. Ela
perde quando há muitos triângulos. Sem K4, a diferença é uma conta fechada, conferida em todo grafo de até 7
vértices: `F22 − LISTA = T + comP − n`. Aqui `T` é o número de triângulos e `comP` é o número de arestas `(a,b)` que
são o par menor de algum triângulo. Então F22 ganha exatamente quando `T + comP < n`. Com muitos triângulos isso
não se conserta dentro deste tipo de método [juízo, §17d]. O §18 mostra que se conserta em parte quando os triângulos
vêm em cliques grandes, com a árvore de Pascal (F23).

### 17a. O modelo estrito

É o do §16b, cobrando tudo nos dois métodos:

- **LISTA:** 1 por consulta de adjacência, 1 por clique visitado (vértices incluídos) e 1 por vértice guardado em
  lista.
- **F22:** 1 por consulta, 1 por vértice guardado, 1 por coeficiente escrito ou somado e 1 por soma num contador
  local.

As duas rodam na mesma ordem: a natural, e de novo as duas na de grau crescente. A ordenação não é cobrada de
nenhuma, porque é a mesma nas duas. As cópias do contexto (`[...K,v]` na LISTA; `[...H,p]`, `[...Q,p]` e o `Set`
na árvore de F22) não são cobradas em nenhuma das duas. A única cópia cobrada é `S.slice(1)` de F22. Isso só toca
cliques de 5 ou mais, fora da proposição do §17d. A LISTA não escreve linha nenhuma, só visita; F22 escreve as linhas e paga
cada coeficiente.

### 17b. O que F22 muda em relação a F21

Lendo o custo de F21 no estrito, ela pagava por triângulo um vértice guardado mais três anotações, e por K4 um
guardado mais seis anotações. F22 corta o que dá (`experimentos/pascal-porcentagem-linha-estrito.js`):

1. **Primeiro nível.** Consulta, guarda o vizinho e escreve `L_e[0] = 1`. São 2 por aresta, como a LISTA, que
   guarda o vizinho e visita a aresta.
2. **Triângulo `{a<b<c}`.** Guarda `c` em `P_ab`, que é preciso para achar os K4, e soma 1 em `L_ac[1]` e em
   `L_bc[1]`. A aresta `(a,b)` recebe `|P_ab|` uma vez só, no fim do laço. Isso dá 3 por triângulo, mais 1 por
   aresta com `P_ab` não vazio.
3. **K4 `{a,b,y,d}`.** Guarda `d` em `P_aby` e soma 1 no `L[2]` das 5 arestas que não são `(a,b)`. Essa recebe a
   soma uma vez só, e a soma no contador local também é cobrada.
4. **Cinco ou mais.** É a árvore de F19 com folhas de Pascal, só com os termos de grau ≥ 3, como em F21 (escrita direta,
   sem o contador e o Horner de F20). Tudo é
   cobrado: consulta, vértice guardado em `Nq` ou em `aus`, a cópia de `S` sem o pivô e cada coeficiente.

### 17c. Medida

As linhas saíram exatas em todos os grafos de todas as tabelas, nas duas ordens, contra as linhas que a LISTA
monta (`todas as linhas exatas ...: sim` nas três saídas abaixo).

**Todo grafo rotulado de 1 a 7 vértices** (`node experimentos/pascal-porcentagem-linha-estrito.js exaustivo 7`,
saída `experimentos/pascal-porcentagem-linha-estrito-exaustivo.saida.txt`), em `2131019` grafos:

| conferência | resultado |
|---|---|
| linhas erradas | 0 |
| identidade `F22 − LISTA = T + comP − n`, nos `1515255` grafos sem K4 | 0 violações |
| F22 abaixo / igual / acima da LISTA | `1022495` / `92910` / `1015614` |
| pior razão F22/LISTA | `2.0381`, no `K_7` (`748` contra `367`) |

**`G(n,p)`, média de 100 grafos, seed 1** (`node experimentos/pascal-porcentagem-linha-estrito.js`, saída
`experimentos/pascal-porcentagem-linha-estrito.saida.txt`). `<L` é quantos dos 100 grafos ficaram abaixo da LISTA.

| n | p | LISTA nat | F22 nat | <L | LISTA grau | F22 grau | <L | T | K4 | comP |
|---|---|---|---|---|---|---|---|---|---|---|
| 7 | 0.1 | 33 | 26 | 100 | 33 | 26 | 100 | 0 | 0 | 0 |
| 7 | 0.3 | 46 | 40 | 95 | 44 | 39 | 95 | 1 | 0 | 1 |
| 10 | 0.2 | 79 | 71 | 99 | 77 | 68 | 99 | 1 | 0 | 1 |
| 10 | 0.3 | 100 | 97 | 77 | 95 | 93 | 74 | 3 | 0 | 3 |
| 15 | 0.1 | 149 | 135 | 99 | 146 | 132 | 99 | 1 | 0 | 1 |
| 15 | 0.2 | 187 | 179 | 92 | 178 | 171 | 92 | 3 | 0 | 3 |
| 15 | 0.3 | 251 | 261 | 30 | 236 | 247 | 29 | 12 | 1 | 9 |
| 20 | 0.1 | 265 | 247 | 100 | 258 | 241 | 100 | 1 | 0 | 1 |
| 20 | 0.2 | 354 | 352 | 61 | 335 | 335 | 56 | 9 | 0 | 8 |
| 20 | 0.3 | 498 | 548 | 0 | 469 | 521 | 0 | 30 | 3 | 22 |
| 25 | 0.1 | 414 | 394 | 100 | 403 | 383 | 100 | 2 | 0 | 2 |
| 25 | 0.2 | 565 | 574 | 31 | 535 | 545 | 31 | 16 | 1 | 14 |
| 25 | 0.3 | 898 | 1040 | 0 | 837 | 984 | 0 | 65 | 10 | 42 |
| 25 | 0.5 | 2858 | 4817 | 0 | 2634 | 4581 | 0 | 290 | 204 | 108 |

A saída tem também `p = 0.5` para `n = 7` a `20`, onde F22 perde em todo `n ≥ 10`, e as linhas que esta tabela omite.

**Maiores, média de 20 grafos, seed 2** (`node experimentos/pascal-porcentagem-linha-estrito.js 30,40,60
0.1,0.2,0.3 20 2`, saída `experimentos/pascal-porcentagem-linha-estrito-maior.saida.txt`):

| n | p | LISTA nat | F22 nat | <L | T | comP |
|---|---|---|---|---|---|---|
| 30 | 0.1 | 613 | 593 | 20 | 5 | 5 |
| 40 | 0.1 | 1102 | 1080 | 20 | 9 | 8 |
| 60 | 0.1 | 2585 | 2590 | 8 | 33 | 29 |
| 40 | 0.2 | 1784 | 1932 | 0 | 85 | 60 |
| 60 | 0.3 | 9819 | 13172 | 0 | 920 | 365 |

**Grau médio fixo, média de 20 grafos, seed 3** (`node experimentos/pascal-porcentagem-linha-estrito.js 50,100,200
0.02,0.04,0.06 20 3`, saída `experimentos/pascal-porcentagem-linha-estrito-grau-fixo.saida.txt`):

| n | p | LISTA nat | F22 nat | <L | T | comP |
|---|---|---|---|---|---|---|
| 50 | 0.06 | 1508 | 1466 | 20 | 4 | 4 |
| 100 | 0.04 | 5722 | 5640 | 20 | 9 | 9 |
| 100 | 0.06 | 6260 | 6224 | 20 | 33 | 30 |
| 200 | 0.02 | 21419 | 21241 | 20 | 11 | 10 |
| 200 | 0.04 | 23904 | 23862 | 19 | 82 | 76 |
| 200 | 0.06 | 27789 | 28128 | 0 | 281 | 238 |

Na ordem de grau crescente os números das duas caem juntos. O lado que ganha na média só muda numa linha: em
`n = 20, p = 0.2`, F22 fica abaixo na ordem natural (`352` contra `354`) e empata na de grau (`335` contra `335`).

### 17d. Por que a conta é `T + comP − n`, e por que não dá para fazer muito melhor assim

**Proposição (grafo sem K4, mesma ordem nas duas).** `F22 − LISTA = T + comP − n`.

*Prova.* As consultas são as mesmas nas duas.

- No topo, as duas consultam todo par: `C(n,2)`.
- Na aresta `(a,b)`, a LISTA consulta `b` contra os candidatos depois dele em `N+(a)`, e F22 faz o mesmo laço.
- No triângulo `{a,b,c}`, a LISTA consulta `c` contra os elementos de `P_ab` depois dele, e F22 faz o mesmo laço
  no 3º nível.
- Sem K4, todo `P_aby` sai vazio. Então a LISTA não visita K4 nem consulta dentro dele, e F22 não entra na árvore.

O resto, contado pelo código:

- **LISTA:** visita `n + m + T` cliques e guarda `m + T` vértices, um por sucesso. Total: `C(n,2) + n + 2m + 2T`.
- **F22:** guarda `m` vizinhos e escreve `m` vezes `L[0]`. Por triângulo, guarda 1 e soma 2. Por aresta com
  `P_ab` não vazio, soma 1. Total: `C(n,2) + 2m + 3T + comP`.

A diferença é `T + comP − n`. ∎

O exaustivo confere a conta em todos os `1515255` grafos sem K4 de até 7 vértices, com 0 violações (§17c). O revisor também a conferiu, sem violação, em grafos maiores sem K4: árvore,
ciclo, bipartido completo, `K_{5,5,5}` e `1629` grafos aleatórios com `n` de 8 a 32. O script é `scratchpad/t.js`
do revisor, rerodado pelo arquiteto em 2026-11-30 com a saída `random sem K4 1629 viol 0`. Ele não foi guardado no
lab. Como
`comP ≤ T`, F22 ganha quando `2T < n`, e pode ganhar até `T + comP = n − 1`.

**Leitura.** F22 economiza `n` porque não visita vértices: a linha de uma aresta não precisa do clique de um vértice
só. Por outro lado, paga 1 a mais por triângulo e 1 por aresta que é o par menor de um triângulo.

- **Com grau médio fixo** (`p = d/n`), `T` fica limitado quando `n` cresce [hipótese: a média de triângulos em
  `G(n,d/n)` tende a `d³/6`, de memória, não deduzida aqui]. Então F22 ganha para `n` grande. A tabela de grau
  fixo vai nessa direção: em `n = 200`, ganha com `p = 0.02` e `0.04`, e perde com `p = 0.06`, onde
  `T + comP = 281 + 238 > 200`.
- **Com `p` fixo e moderado** (medido de 0.2 a 0.5), `T` cresce como `n³` e F22 perde para `n` grande. No denso a
  conta do §17d não vale, porque aparecem K5 e maiores, que vão para a árvore de Pascal. Em `G(n, 0.9)` na ordem de
  grau, F22 fica abaixo da LISTA: `134380` contra `155705` em `n = 20`, mas não em `n = 15` (`20068` contra `11542`)
  (`experimentos/pascal-porcentagem-linha-triangulos.saida.txt`).

**Com K4 é pior.** Por K4, a LISTA paga 2 (guardar e visitar). F22 paga 6 (guardar e somar em 5 arestas), mais 1 no
contador local e 1 por `(a,b)` com K4. Não deduzi a conta fechada com K4, só a medi. O pior caso é o `K_7`, com razão
`2.0381`.

**Por que não dá para fazer muito melhor assim [juízo, com o argumento abaixo; não é teorema].** Um triângulo
entra em três coeficientes `L_e[1]`, um por aresta. Num método que acha cada triângulo por uma consulta e paga 1
por unidade escrita (num coeficiente ou num vértice guardado), cada triângulo custa pelo menos 3 unidades além
da consulta:

- uma delas pode ser o vértice guardado na lista do par menor, cujo tamanho vira o coeficiente daquela aresta de
  uma vez só;
- as outras duas caem em coeficientes de arestas diferentes, e somar o tamanho de uma lista só serve a uma
  aresta.

A terceira unidade é o vértice guardado, que não é coeficiente. Então o argumento vale para o método que guarda
`c` para achar os K4, não para qualquer enumerativo. Contar só os coeficientes não basta: num grafo livro (aresta
`ab` e `t` vizinhos comuns) há `2t + 1` coeficientes `L[1]` não nulos, cerca de 2 por triângulo [relato: revisor
adversarial de 2026-11-30].

A LISTA paga 2 por triângulo. Pela mesma conta, um clique de `k` vértices pede `C(k,2)` unidades na linha e 2
na LISTA. Só sai disso o método que escreve muitos cliques de uma vez, como a folha de Pascal de F19 e F20, em
que um coeficiente binomial conta vários cliques numa escrita. Isso só rende quando `S` é quase clique, que é o
denso (§15), não o esparso.

Testei, em rascunho desta sessão, guardar `a` na lista de `(b,c)` em vez de `c` na de `(a,b)`, e inverter a ordem
dos laços. Os dois só trocam qual papel do triângulo fica agregado: continuam 3 por triângulo [relato: rascunho
de raciocínio, não guardado como script].

### 17e. Resposta ao pedido

- **Sim, no modelo estrito:** com poucos triângulos (`T + comP < n`, exato sem K4), o que inclui `p = 0.1` em
  todo `n` medido até 40 e `n = 200` com `p` até `0.04`.
- **Não:** com `p = 0.3` e `n ≥ 15`, com `p = 0.2` e `n ≥ 25`, e com `p = 0.5` (na média, em todo `n` medido). O
  denso de verdade (`p = 0.9`) fica para o §18, onde F23 fica abaixo, e F22 também em `n = 20` e `25` na ordem de grau. Ali a linha tem que pagar cada
  triângulo em três arestas, e a LISTA paga em dois passos. Ficar abaixo exigiria um método que escreva vários
  triângulos por passo no esparso, e eu não tenho um.
- **Contra F21 no estrito, comparando quase na mesma ordem.** F21 escolhe a ordem. Nas linhas abaixo ela trocou
  para a de grau crescente em todos os grafos, menos em `n = 20, p = 0.1`, onde trocou em 97 de 100 (coluna `reord` de
  `experimentos/pascal-porcentagem-linha-esparso.saida.txt` e `-maior.saida.txt`). Nessas linhas, F22 na ordem de
  grau gasta menos que `F21-estr`:
  - `n = 20`: `241`, `335` e `521` contra `244`, `357` e `583`, com `p = 0.1`, `0.2` e `0.3`;
  - `n = 60, p = 0.1`: `2486` contra `2567`.

  Na ordem natural, F22 **não** bate `F21-estr` com `p = 0.1`: por exemplo, `394` contra `389` em `n = 25`. A
  coluna `F21-estr` está na ordem que F21 escolheu, e a natural é pior que ela.

### 17f. Limites

- **A proposição só vale sem K4.** Com K4, só há medida.
- **O argumento do §17d é um juízo sobre métodos enumerativos.** Ele não exclui um método que conte triângulos por
  aresta sem tocar cada um, como em multiplicação de matrizes. Num modelo que cobra consulta, esse método não foi
  tentado.
- **Só `G(n,p)` nas tabelas,** com seeds 1, 2 e 3, e todos os grafos de até 7 vértices.
- **A LISTA não escreve a linha.** Comparar com a LISTA-linha do §15 daria vantagem a F22. A comparação daqui é a
  mais dura das que o lab tem.
- **O §18 continua daqui:** muitos triângulos, com F23.

## 18. A linha inteira com muitos triângulos, no modelo estrito

Pedido do Guilherme (2026-11-30): *"agora deixe mais barata também com muitos triângulos"*.

**Resumo.** O pedido foi cumprido em parte. Na ordem de grau crescente (a mesma nas duas, sem cobrança), F23
fica abaixo da LISTA estrita, na média, em:

- `G(n, 0.9)` de `n = 15` a `25`;
- grafos geométricos `n = 50, r = 0.3`; `n = 70, r = 0.2` e `0.3`; e `n = 100, r = 0.2`.

Nos grafos com mais triângulos a folga é grande: `189086` contra `721607` em `G(25, 0.9)`, e `32689` contra `114096`
no geométrico `n = 70, r = 0.3`.

Em `G(n, p)` com `p` de 0.3 a 0.7, nem F22, nem F23, nem o melhor dos dois escolhido por vértice ficam abaixo,
em nenhuma linha medida. Na ordem natural o ganho encolhe (§18c.3).

### 18a. F23

Script: `experimentos/pascal-porcentagem-linha-triangulos.js`. F23 usa a árvore de F19 (§14) para os cliques de
menor vértice `a`. O pivô é o primeiro vértice de `S`, usado só com até 1 ausente. As folhas de Pascal
`x^h (1+x)^q` avisam cada aresta delas, como em F20 (§15), mas com escrita direta dos `b+1` coeficientes, sem o
contador `(s,b)` e o Horner de F20. Por isso a cota do §15c não vale para F23. O grau 0 já vem do 1º nível.

O que é cobrado (modelo estrito do §17a, nas duas):

- 1 por consulta;
- 1 por vértice guardado: os sucessos e só o primeiro ausente;
- 1 por coeficiente escrito.

O passo da LISTA lê `S` a partir do índice seguinte, sem cópia.

**A árvore de F23 cobra menos que a de F22.** A árvore de F22 (para cinco ou mais, §17b.4) guarda todo ausente e
paga a cópia de `S` sem o pivô; a de F23 guarda só o primeiro ausente e não copia. Para a comparação F23 × F22 sob a
mesma cobrança, a variável `F23_COMO_F22=1` faz F23 cobrar como F22 (saída
`experimentos/pascal-porcentagem-linha-triangulos-como-f22.saida.txt`, comando `F23_COMO_F22=1 node
experimentos/pascal-porcentagem-linha-triangulos.js`). Os mesmos ganhos de F23 sobre a LISTA na ordem de grau se
mantêm nela, por exemplo `190075` contra `721607` em `G(25, 0.9)`.
 A tabela de Pascal (linhas 0 a 64) é uma constante que
não depende do grafo, e não é cobrada. Cada coeficiente dela somado numa linha é cobrado. A LISTA monta as linhas de
referência sem pagar os `C(k,2)` incrementos por clique (§17a), o que joga a favor dela.

**JUN** é uma variante de F23: cada nó soma o polinômio das folhas abaixo, e cada aresta recebe essa soma de uma vez,
no nó em que entra o seu vértice mais tardio. As somas entre nós, as divisões por `(1+x)` e a cópia de uma linha da
tabela antes de alterá-la são cobradas. JUN foi o primeiro F23 desta seção. Na revisão, rodando as duas nos mesmos
grafos, JUN saiu pior que a versão por folha em todas as linhas das tabelas `G(n,p)` e geométricas. Por isso F23
passou a ser a versão por folha, e JUN ficou como coluna. Nos grafos montados do §18b, JUN ganha em alguns casos.

**ORAC** é o menor custo entre F22 e F23 em cada vértice, medido rodando os dois. Não é método: é o teto de
qualquer regra que escolha entre os dois por vértice.

### 18b. Medida

As linhas saíram exatas em todos os grafos de todas as tabelas: F22 e F23 nas duas ordens, e JUN na ordem de grau
nas tabelas e na natural nos grafos montados e no exaustivo (`todas as linhas exatas ...: sim`). Os grafos daqui não
são os do §17: o script sorteia com outra semente por linha (`seed·1000 + n`) e 30 grafos. Então uma mesma célula,
como `G(25, 0.3)`, tem números diferentes nas duas seções. Nas tabelas abaixo:

- `vis` são os cliques que a LISTA visita;
- `saída` são os coeficientes não nulos das linhas;
- `<L` é quantos grafos F23 deixa abaixo da LISTA, na mesma ordem.

**Tabela principal, 30 grafos por linha, seed 1, ordem de grau crescente** (`node
experimentos/pascal-porcentagem-linha-triangulos.js`, saída `experimentos/pascal-porcentagem-linha-triangulos.saida.txt`;
a saída tem também a ordem natural):

| caso | T | vis | saída | LISTA | F22 | F23 | ORAC | JUN | <L |
|---|---|---|---|---|---|---|---|---|---|
| `G(25, 0.3)` | 57 | 178 | 194 | 796 | 917 | 937 | 897 | 1230 | 0 |
| `G(20, 0.5)` | 142 | 350 | 330 | 1230 | 1963 | 1688 | 1674 | 2311 | 0 |
| `G(25, 0.5)` | 273 | 676 | 557 | 2439 | 4129 | 3544 | 3520 | 4717 | 0 |
| `G(20, 0.7)` | 387 | 1712 | 740 | 5464 | 12262 | 7446 | 7445 | 9487 | 0 |
| `G(25, 0.7)` | 766 | 4567 | 1308 | 14751 | 34343 | 21755 | 21755 | 26215 | 0 |
| `G(15, 0.9)` | 322 | 3832 | 771 | 11542 | 20068 | 7001 | 7001 | 8928 | 24 |
| `G(20, 0.9)` | 857 | 51781 | 1921 | 155705 | 134380 | 42639 | 42639 | 49752 | 29 |
| `G(25, 0.9)` | 1666 | 239408 | 3331 | 721607 | 494921 | 189086 | 189086 | 204388 | 30 |
| geom. `n=30, r=0.2` | 29 | 117 | 121 | 687 | 775 | 717 | 714 | 868 | 4 |
| geom. `n=30, r=0.3` | 142 | 499 | 438 | 1802 | 3151 | 1845 | 1842 | 2495 | 8 |
| geom. `n=50, r=0.2` | 148 | 515 | 494 | 2569 | 3714 | 2649 | 2643 | 3342 | 5 |
| geom. `n=50, r=0.3` | 624 | 4531 | 1681 | 14649 | 24831 | 9166 | 9163 | 12108 | 24 |
| geom. `n=70, r=0.2` | 390 | 2313 | 1186 | 9074 | 12563 | 6567 | 6557 | 8373 | 10 |
| geom. `n=70, r=0.3` | 1704 | 37244 | 4231 | 114096 | 113408 | 32689 | 32688 | 42387 | 30 |

O grafo geométrico tem `n` pontos sorteados no quadrado unitário, com aresta quando a distância é menor que `r`. Foi
escolhido porque tem muitos triângulos com poucas arestas.

**Geométricos maiores, 10 grafos, seed 2, ordem de grau** (`node experimentos/pascal-porcentagem-linha-triangulos.js
geom 100 0.1,0.15,0.2 10 2`, saída `experimentos/pascal-porcentagem-linha-triangulos-geom.saida.txt`):

| caso | T | vis | saída | LISTA | F22 | F23 | ORAC | JUN | <L |
|---|---|---|---|---|---|---|---|---|---|
| geom. `n=100, r=0.1` | 81 | 362 | 356 | 5706 | 5973 | 5749 | 5742 | 6175 | 0 |
| geom. `n=100, r=0.15` | 402 | 1362 | 1265 | 8655 | 12027 | 8997 | 8980 | 10880 | 2 |
| geom. `n=100, r=0.2` | 1199 | 6991 | 3195 | 25845 | 46085 | 21585 | 21577 | 27524 | 9 |

**Grafos montados, ordem natural** (`node experimentos/pascal-porcentagem-linha-triangulos.js estruturados`, saída
`experimentos/pascal-porcentagem-linha-triangulos-estruturados.saida.txt`; linhas exatas em todos):

| grafo | LISTA | F22 | F23 | JUN |
|---|---|---|---|---|
| `K12` | 12261 | 15698 | 2783 | 3674 |
| `K16` | 196573 | 83422 | 8620 | 10875 |
| `K20` | 3145685 | 307782 | 20805 | 25384 |
| `K10 + K10` | 6198 | 11118 | 2830 | 3808 |
| `K8 + K8 + K8` | 2439 | 4878 | 1914 | 2607 |
| quatro `K5` disjuntos | 482 | 670 | 530 | 706 |
| `K16` menos emparelhamento | 22928 | 71152 | 42624 | 31134 |
| `K20` menos emparelhamento | 206628 | 655920 | 345554 | 192812 |
| multipartido `4x4` | 2190 | 3908 | 4034 | 4714 |
| multipartido `3x6` | 13040 | 37320 | 32001 | 29246 |

**Todo grafo de 1 a 7 vértices, ordem natural** (`node experimentos/pascal-porcentagem-linha-triangulos.js exaustivo 7`,
saída `experimentos/pascal-porcentagem-linha-triangulos-exaustivo.saida.txt`). São `2131019` grafos, com 0 linhas
erradas em F22, F23 e JUN. F23 fica abaixo da LISTA em `546946`, igual em `148789` e acima em `1435284`.

### 18c. O que as tabelas dizem

1. **Onde F23 ganha** (ordem de grau, média). Em `G(n, 0.9)` e nos geométricos `n=50, r=0.3`, `n=70` e
   `n=100, r=0.2`, a razão F23/LISTA cai à medida que os triângulos aumentam: `0.61`, `0.27` e `0.26` em `G(n, 0.9)`
   com `n = 15, 20, 25`. São as razões de `7001/11542`, `42639/155705` e `189086/721607`. Nessas linhas `vis` é de
   cerca de 2 a 72 vezes `saída`, por exemplo `2313/1186` e `239408/3331`. A LISTA paga por clique visitado, e F23 paga por
   folha. Uma folha com `q` pivôs conta `2^q` cliques.
2. **Por que, e o limite da explicação.** O argumento acima (pivô com até 1 ausente, cliques contados em bloco) é
   leitura da regra da árvore [juízo]. Não medi a fração de nós pivô nem ω, então a divisão entre "triângulos em
   cliques grandes" e "triângulos espalhados" é feita pelo resultado, não por uma medida independente.

   Os grafos montados mostram que vizinhança densa não basta. `K_n` menos um emparelhamento tem densidade alta e,
   por construção, cada vértice tem um único não vizinho (então cada pivô tem no máximo 1 ausente). Mesmo assim F23
   perde: `42624` contra `22928` em `K16` menos emparelhamento. Ali JUN ganha da
   LISTA só em `K20` menos emparelhamento (`192812` contra `206628`).
3. **A ordem importa.** Na ordem natural, F23 ainda fica abaixo na média em `G(n, 0.9)` (por exemplo `289420` contra
   `742124` em `n = 25`) e nos geométricos `n=50, r=0.3`, `n=70, r=0.2` e `n=70, r=0.3`. Ela perde em
   `n=100, r=0.2` (`29064` contra `26897`). Com a cobrança da árvore de F22, F23 também perde na média na ordem natural
   em `n=50, r=0.3` (`15712` contra `15412`, saída `-como-f22`). A ordenação não é cobrada de nenhum dos três (§17a).
4. **Onde ninguém ganha.** Em `G(n, p)` com `p` de 0.3 a 0.7, o ORAC fica acima da LISTA em toda linha, por exemplo
   `3520` contra `2439` em `G(25, 0.5)` e `21755` contra `14751` em `G(25, 0.7)`. Nenhuma regra por vértice entre
   F22 e F23 chega lá. Nos geométricos de grau baixo (`n=30`; `n=50, r=0.2`; `n=100, r=0.1` e `0.15`), F23 fica perto da
   LISTA, mas acima na média.
5. **F23 contra F22.** Na ordem de grau, F23 gasta menos que F22 em toda linha de `G(n, p)` com `p ≥ 0.5` e em todo
   geométrico. Com `p = 0.3`, F22 ganha (`917` contra `937` em `n = 25`). Isso vale também com a mesma cobrança da
   árvore (`-como-f22`): em `G(25, 0.5)`, `3977` contra `4129`. Na ordem natural, com `p = 0.5`, F22 ganha de F23 sob a
   mesma cobrança: `813` contra `879` em `n = 15`.
6. **Grafos pequenos.** No exaustivo de até 7 vértices, F23 fica abaixo ou igual à LISTA em `695735` de `2131019`
  . Os grafos pequenos raramente têm cliques grandes, mas a folha de Pascal já conta em bloco os cliques de 3 e 4
   vértices que neles aparecem [juízo].

### 18d. Por que o meio-denso não cede

Por clique visitado, a LISTA paga pelo menos 2 (guardar e visitar) mais as consultas. Nas tabelas, a LISTA estrita
dividida por `vis` vai de `3.0` (`721607/239408`) a `4.5` (`796/178`) nas linhas de `G(n,p)`, e chega a `15.8` no geométrico `n=100, r=0.1` (`5706/362`), onde as
`C(n,2) = 4950` consultas do topo são 87% do custo da LISTA (`4950/5706`, conta). A linha inteira põe cada clique de `k` vértices
em `C(k,2)` coeficientes.

- Um método que credita clique por clique paga pelo menos uma unidade por aresta do clique, menos o que agregar por
  tamanho de lista, como o `|P_ab|` de F22.
- A saída é creditar vários cliques numa escrita. É o que a folha de Pascal faz: uma folha com `q` pivôs conta `2^q`
  cliques por `q+1` coeficientes por aresta. Isso pede `q` grande.
- Em `G(n, p)` com `p ≤ 0.7`, o pivô com até 1 ausente é raro [juízo, a partir da regra do pivô; não medido]. Sem
  pivô, F23 faz o passo da LISTA e paga a escrita da folha a mais.

Isso é juízo sobre esta família de métodos, não teorema. Um método que ache estrutura de bloco em vizinhança de
densidade média (por exemplo pivô com 2 ou mais ausentes e inclusão–exclusão sobre eles) não foi tentado. Fica
registrado como `OP-1039`.

**Outras duas ideias foram tentadas e descartadas** [relato: rascunho desta sessão, arquivos de rascunho
`f23.js` e `f26.js`, não guardados no lab; o nome `f23.js` é do rascunho e não tem relação com F23]:

- **Escolher, em cada aresta, a lista menor para varrer** no 2º e no 3º nível. Em `G(n, p)` as listas têm o mesmo
  tamanho esperado, e a comparação de tamanhos custou mais do que economizou.
- **Regra legítima por vértice** (testar o primeiro pivô e escolher o modo). O rascunho saiu com linhas erradas e
  não foi consertado: ali o ORAC é o teto, e no meio-denso nem ele fica abaixo da LISTA.

### 18e. Resposta ao pedido

- **Sim, na ordem de grau,** em grafos com muitos triângulos arrumados em cliques grandes [a
  caracterização é juízo: ω e a fração de nós pivô não foram medidos, §18c.2]:
  - `G(n, 0.9)`: abaixo em 24, 29 e 30 de 30 com `n = 15, 20, 25`;
  - geométricos `n = 50, r = 0.3` e `n = 70, r = 0.3`: 24 e 30 de 30;
  - `n = 100, r = 0.2`: 9 de 10;
  - `n = 70, r = 0.2`: na média, com 10 de 30.

  Na ordem natural, vale para `G(n, 0.9)` e para os geométricos `n = 50, r = 0.3` e `n = 70`.
- **Não** em `G(n, p)` com `p` de 0.3 a 0.7, onde os triângulos vêm espalhados. Também não em `K_n` menos
  emparelhamento, que é denso mas não tem a estrutura que a folha conta. Ali nem o melhor dos dois métodos por
  vértice fica abaixo, e falta uma ideia (`OP-1039`).

### 18f. Limites

- **Seeds 1 e 2, médias de 30 e 10 grafos.** Os tipos são `G(n,p)`, geométrico no quadrado e dez grafos montados.
  Não medi grafos de mundo pequeno nem de comunidades.
- **Não há prova de custo para F23.** As linhas exatas são conferidas por igualdade com as da LISTA, não por
  demonstração.
- **A ordem de grau não é cobrada** de nenhum dos métodos, como no §17. Ela muda o resultado no geométrico
  `n = 100, r = 0.2`.
- **ω e a fração de nós pivô não foram medidas.** A explicação do §18c.2 e do §18d é juízo.
