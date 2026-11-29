---
id: research.labs.clique-maximo-espacos.pascal-porcentagem-2026-11-28
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-28
atualizado_em: 2026-11-28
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
