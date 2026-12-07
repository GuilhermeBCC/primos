---
id: research.labs.clique-maximo-espacos.uniao-cliques-log-2026-12-02
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-02
atualizado_em: 2026-12-02
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# União de cliques: k* = Θ(log n)

Pedido do Guilherme (2026-12-02): fechar a união de cliques, que estava aberta em
[[research/labs/clique-maximo-espacos/cobertura-melhor-2026-12-01.md]] entre "logarítmica" e "só sublinear".

Notação: G_t é a união disjunta de t cliques de tamanho s = 4, com n = 4t vértices. k* é o menor número de primos pequenos
da codificação A1, sobre todas as colorações e todas as coberturas.

Fonte: `node experimentos/exato-abertas.js 1 uniao` (Node v26.7.0, cerca de 3 s).

## 1. Piso

**Proposição.** k*(G_t) ≥ max(12, B(t)) para t ≥ 4, com B(t) = min{k : C(2k+2, k+1) ≥ t}.
- **12:** valor exato em t = 4, fechado em `cobertura-melhor.js` (piso |F| − ν = 16 − 4 igual à construção). k* não cresce
  ao passar para um subgrafo induzido, e G_4 é subgrafo induzido de G_t.
- **B(t):** uma aresta em cada clique forma um emparelhamento induzido de tamanho t, e vale a proposição da §2 de
  [[research/labs/clique-maximo-espacos/exato-abertas-2026-12-01.md]] (teorema dos dois conjuntos de Bollobás
  `[NÃO LIDO — de memória]`). B(t) cresce como ½·log₂ t.
- O termo B(t) só passa de 12 quando t > C(26, 13) = 10400600 (calculado com `node -e` pela fórmula do binomial,
  produto de razões arredondado; o script lista B(t) até t = 1024, onde vale 6). Em todo t alcançável, o piso é o 12. A forma logarítmica do piso é só assintótica.

**Nota (2026-12-07, de [[research/labs/clique-maximo-espacos/teto-degeneracao-2026-12-07.md]] §3).** Com o Teorema 1.1
de Alon 1986 `[LIDO — texto completo]`, o termo B(t) do piso melhora para ⌈log₂ t⌉ (Corolário 1.2, via tK_2 induzido), sem Bollobás: o piso passa
de 12 quando t > 2^12 = 4096, e não só depois de C(26,13).

## 2. Teto

**Proposição.** k*(G_t) ≤ ⌊s²·ln(C(t,2)·s(s−1))⌋ + 1, com s = 4.

**Argumento.**
- Cores: as s funções constantes. A classe a é {(i, a) : i ∈ [t]}, um vértice por clique, então é independente. Ela
  cobre todo par ((i,a),(j,a)).
- Primos pequenos: funções f: [t] → [s] sorteadas uniformemente; o conjunto {(i, f(i))} também tem um vértice por clique e
  é independente.
- Falta cobrir os pares ((i,a),(j,b)) com i < j e a ≠ b, que são C(t,2)·s(s−1). Cada um cai num sorteio com
  probabilidade 1/s².
- Com R sorteios, o número esperado de pares descobertos é ≤ C(t,2)·s(s−1)·(1 − 1/s²)^R < 1 quando
  R > s²·ln(C(t,2)·s(s−1)), porque −ln(1 − x) ≥ x. Então existe uma escolha de R funções que cobre tudo.
- Esse teto é O(s² log t), isto é, O(log n) para s fixo.

## 3. Medido

| t | n | piso | B(t) | sorteios até cobrir | sorteios/log₂ t | teto provado R | tentativas com R sorteios que cobrem | exata |
|---|---|---|---|---|---|---|---|---|
| 4 | 16 | 12 | 1 | 72 | 36.0 | 69 | 10/20 | true |
| 8 | 32 | 12 | 2 | 112 | 37.3 | 94 | 12/20 | true |
| 16 | 64 | 12 | 2 | 109 | 27.3 | 117 | 7/20 | true |
| 32 | 128 | 12 | 3 | 155 | 31.0 | 140 | 6/20 | true |
| 64 | 256 | 12 | 3 | 181 | 30.2 | 162 | 5/20 | true |
| 128 | 512 | 12 | 4 | 164 | 23.4 | 184 | 7/20 | — |
| 256 | 1024 | 12 | 5 | 207 | 25.9 | 207 | 8/20 | — |
| 1024 | 4096 | 12 | 6 | 237 | 23.7 | 251 | 5/5 | — |

- "Sorteios até cobrir" é uma sequência sorteada até cobrir todos os pares, com a cobertura conferida par a par. Ela pode
  passar do teto (t = 8, 32, 64): o teto garante que **existe** uma escolha com R sorteios, não que toda sequência cubra
  com R.
- A coluna das tentativas confere isso. Em cada t, pelo menos uma tentativa com exatamente R sorteios cobriu tudo, e as
  que falharam deixaram no máximo 4 pares descobertos.
- "Exata" é a codificação em inteiros (4 primos grandes + os primos pequenos), conferida par a par pelo mdc, em n ≤ 256.
- A construção gulosa (arranjo linha a linha) já tinha dado 97 primos pequenos em t = 96 (tabela da união em
  [[research/labs/clique-maximo-espacos/cobertura-melhor-2026-12-01.md]]). Em t = 96 não houve sorteio. O teto provado ali
  é 175 (`node -e` com a fórmula da §2), e os sorteios vizinhos foram 181 (t = 64) e 164 (t = 128). A constante do teto
  provado é ruim; a forma não.

## Leitura

1. **Fechada por prova: k*(G_t) = Θ(log n) para s fixo.** Piso B(t) ~ ½·log₂ t (§1, apoiado no teorema de Bollobás
   `[NÃO LIDO — de memória]`) e teto O(s² log t) (§2). A pergunta
   aberta em `cobertura-melhor-2026-12-01.md` ("barata, com crescimento logarítmico, ou só sublinear?") tem resposta:
   logarítmica.
2. **Barata só no sentido assintótico.** A programação dinâmica fica em 2^O(log n) = n^O(1), polinomial com expoente
   grande: o teto 16·ln(C(t,2)·12) dá 2^R da ordem de t^22 ou mais. Na prática, o piso alcançável
   é 12 e os tetos ficam entre 97 (guloso, t = 96) e cerca de 250 (sorteio, t = 1024). É o mesmo quadro de grade e ciclo em
   `exato-abertas-2026-12-01.md`.
3. `[juízo]` Com isto, as classes estruturadas com α grande (grade, ciclo, união de cliques) caem todas em Θ(log n). O
   bipartido aleatório fica em Θ(n), pelo esboço (sem prova formal escrita) de [[research/labs/clique-maximo-espacos/bipartido-contagem-2026-12-01.md]].
   A linha divisória parece ser a "aleatoriedade densa" do complemento, não o α.

## Precedência

- O teto é o argumento probabilístico padrão para arranjos de cobertura de força 2, cujo tamanho ótimo é Θ(log t) para
  alfabeto fixo `[NÃO LIDO — de memória: arranjos de cobertura; para alfabeto 2, Kleitman–Spencer e Katona; para alfabeto
  v, Gargano–Körner–Vaccaro]`. Aqui só entra a adaptação às cores (as funções constantes cobrem os pares com a = b).
- **O enunciado Θ(log t) para pares cobertos por funções [t] → [s] é essencialmente conhecido.** O aporte daqui é a
  tradução para k* da codificação A1 e o uso do piso de Bollobás, que é do tipo Rényi/Katona `[NÃO LIDO — de memória]`.
  Não reivindicar como novo.
- O piso por emparelhamento induzido é o da §2 de `exato-abertas-2026-12-01.md`.
