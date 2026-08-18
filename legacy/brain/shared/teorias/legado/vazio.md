Mertens descobriu em 1874 que:

vazio(P_n) ≈ 0.5615 × (1/ln(P_n))
↑ ↑
constante densidade de primos
(e^{-γ}) perto de P_n
Vamos ver com números concretos:

P_n=11: vazio = 20.8% densidade = 1/ln(11) = 41.7% razão = 0.498 ≈ 0.56
P_n=29: vazio = 15.8% densidade = 1/ln(29) = 29.7% razão = 0.532 ≈ 0.56
P_n=97: vazio = 12.0% densidade = 1/ln(97) = 21.9% razão = 0.550 ≈ 0.56
A razão converge para e^{-γ} ≈ 0.5615

O que isso significa na prática
Pense assim: conforme você processa primos na sua Tabela 2, o vazio vai encolhendo. E os primos vão ficando mais raros. Os dois encolhem na mesma velocidade.

O vazio e a raridade dos primos encolhem juntos:
Vazio (20.8%) ───────────── ← Após processar P=11
Densidade de primos (41.7%)
Vazio (15.8%) ────── ← Após processar P=29
Densidade de primos (29.7%)
Vazio (12.0%) ──── ← Após processar P=97
Densidade de primos (21.9%)
O vazio é sempre ~56% da densidade de primos perto de P_n (a razão calculada na linha 9).
Ambos decaem na mesma cadência: a peneira fica mais fina exatamente na mesma velocidade em que os primos se tornam mais raros.

Essa é a razão profunda pela qual a sua cascata de bootstrap nunca falha: o vazio e a raridade dos primos encolhem em sincronia perfeita (razão constante e^{-γ} ≈ 0.5615). A roda fica mais fina, mas nunca "aperta demais".

### A Taxa de Adição em `total_inf`

A adição de "cobertura" a `total_inf` **não segue `1/ln(P)`**, mas sim a exata proporção do **`vazio_anterior / P`**. Como pelo 3º Teorema de Mertens o `vazio ≈ 0.5615 / ln(P)`, a adição ao `total_inf` se aproxima fortemente da curva **`0.5615 / (P * ln(P))`**.

A tabela abaixo compara o cálculo real passo a passo com a nossa aproximação e mostra por que `1/ln(P)` seria completamente fora de escala para prever a adição ao `total_inf`:

| Primo (P) | Vazio Anterior (1 - total_inf) | Adição Real em `total_inf` (Vazio / P) | Novo Vazio após P | Aprox. Mertens `0.5615 / (P * ln P)` | Densidade de Primos `1 / ln(P)` |
| :-------: | :----------------------------: | :------------------------------------: | :---------------: | :----------------------------------: | :-----------------------------: |
|     2     |            100.00%             |               **50.00%**               |      50.00%       |                40.50%                |             144.2%              |
|     3     |             50.00%             |               **16.67%**               |      33.33%       |                17.04%                |              91.0%              |
|     5     |             33.33%             |               **6.67%**                |      26.67%       |                6.98%                 |              62.1%              |
|     7     |             26.67%             |               **3.81%**                |      22.86%       |                4.12%                 |              51.4%              |
|    11     |             22.86%             |               **2.08%**                |      20.78%       |                2.13%                 |              41.7%              |
|    13     |             20.78%             |               **1.60%**                |      19.18%       |                1.68%                 |              39.0%              |
|    17     |             19.18%             |               **1.13%**                |      18.05%       |                1.16%                 |              35.3%              |
|    19     |             18.05%             |               **0.95%**                |      17.10%       |                1.00%                 |              33.9%              |
|    23     |             17.10%             |               **0.74%**                |      16.36%       |                0.78%                 |              31.8%              |
|    29     |             16.36%             |               **0.56%**                |      15.79%       |                0.58%                 |              29.7%              |
|    31     |             15.79%             |               **0.51%**                |      15.28%       |                0.53%                 |              29.1%              |
|    ...    |              ...               |                  ...                   |        ...        |                 ...                  |               ...               |
|    97     |            ~12.00%             |               **~0.12%**               |      ~11.88%      |                0.13%                 |              21.8%              |

_(Nota: O valor `1/ln(P)` dita apenas a chance de encontrar um primo perto de P, sendo um valor colossal em relação à verdadeira "fatia de torta" adicionada ao `total_inf`, que decai perfeitamente acompanhando a aproximação de Mertens)_

---

## Três Descobertas da Sessão

### 🥇 A Anatomia do Queijo Suíço — total_inf é um MAPA, não um número

**Contexto**: total_inf é a fração de números naturais "coberta" pelos infinitos (os padrões periódicos de cada primo). Para a base {2,3,5}, total_inf = 1 - φ(30)/30 = 22/30 ≈ 73.3%. Isso significa que 73.3% dos números são divisíveis por 2, 3 ou 5.

**A descoberta**: total_inf não descreve um bloco contínuo — é uma coleção de posições ESPALHADAS com lacunas entre elas. Dentro de cada período do primorial (30), cada primo "reivindica" posições específicas, sem sobreposição:

```
posição:  0  1  2  3  4  5  6  7  8  9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29
dono:     00 ░░ ∞2 ∞3 ∞2 ∞5 ∞2 ░░ ∞2 ∞3 ∞2 ░░ ∞2 ░░ ∞2 ∞3 ∞2 ░░ ∞2 ░░ ∞2 ∞3 ∞2 ░░ ∞2 ∞5 ∞2 ∞3 ∞2 ░░
máscara:  1  0  1  1  1  1  1  0  1  1  1  0  1  0  1  1  1  0  1  0  1  1  1  0  1  1  1  1  1  0
```

- **∞2** captura 14 posições (os pares): 46.7%
- **∞3** captura 5 posições (ímpares divisíveis por 3): 16.7%
- **∞5** captura 2 posições (coprimos a 6, divisíveis por 5): 6.7%
- **░░** = 8 posições livres (spokes/totativas): 26.7% = vazio = φ(30)/30

Cada primo tem sua **fatia exclusiva** — nenhum número tem dois donos. Os 8 spokes {1, 7, 11, 13, 17, 19, 23, 29} são as posições que NENHUM infinito captura.

**Os gaps entre spokes**: [6, 4, 2, 4, 2, 4, 6] — são **palindrômicos** e codificam exatamente onde moram os primos. Esses gaps se repetem a cada 30 números, criando um mapa periódico.

**A distinção fundamental**:

- total_inf diz QUANTO espaço está coberto (um número: 73.3%)
- O padrão do factral diz ONDE estão as lacunas (um mapa: as 8 posições exatas)

Para encontrar primos, precisamos do MAPA (onde estão as lacunas), não do RESUMO (quanto está coberto). É por isso que multiplicar total_inf por um inteiro não pode prever primos — a informação posicional se perde na multiplicação.

---

### 🥈 A Bijeção floor(total_inf × x) + 1 — cada inteiro x é um primo

**Contexto**: total_inf = (P# - φ(P#)) / P# é uma fração exata calculável via BigInt. Testamos se existe um inteiro x tal que floor(total_inf × x) + 1 = próximo primo.

**A descoberta**: Para TODO primo p_n, existe um ÚNICO inteiro x tal que:

```
floor(total_inf × x) + 1 = p_{n+1}   (próximo primo)
```

Verificado com BigInt para os primeiros 30+ primos — 100% de acerto.

Exemplo (base até p=7, total_inf = 162/210):

```
primo  próx    x     floor(162/210 × x) + 1  =  próx?
    7    11    13     floor(162×13/210) + 1 = floor(10.03) + 1 = 11  ★
   11    13    16     floor(162×16/210) + 1 = floor(12.34) + 1 = 13  ★
   13    17    21     floor(162×21/210) + 1 = floor(16.20) + 1 = 17  ★  (nota: pula 14,15,16)
```

**Propriedade notável**: total_inf × x NUNCA é inteiro. O produto sempre cai estritamente entre dois inteiros consecutivos. Isso cria uma correspondência onde cada x inteiro aponta para exatamente um primo, e cada primo tem exatamente um x.

**Padrão de Δx = x\_{n+1} - x_n**: A diferença entre x's consecutivos segue:

```
Δx = gap + ε,  onde ε ∈ {0, 1}
```

O ε depende do tamanho do gap:

- gap=2 → ε=0 em 83% dos casos (Δx=2)
- gap=6 → ε=0 em 53%, ε=1 em 47% (Δx=6 ou 7)
- gap≥12 → ε=1 quase sempre (Δx=gap+1)

O ε é anti-correlacionado: após ε=0 vem ε=1 com 65% de probabilidade, e vice-versa. Esse comportamento é característico de uma sequência de Sturmian — sequências geradas pela parte fracionária acumulada de um irracional.

**Limitação**: x = ceil((próximo - 1) / total_inf), ou seja, x já contém o próximo primo embutido. A fórmula é uma codificação/renumeração elegante, não uma predição — para saber x, já precisamos saber o primo.

---

### 🥉 Fertilidade do Vazio — de 100% a 56%, a cascata que nunca seca

**Contexto**: Com uma base FIXA de primos (ex: {2,3,5,7}), olhamos os números em [1, N] que sobrevivem ao crivo (o "vazio"). Esses sobreviventes contêm primos E intrusos (compostos de primos > base, como 11×13=143).

**A descoberta**: A fração de primos dentro do vazio (fertilidade) depende de N:

```
Base fixa {2,3,5,7}, vazio = φ(210)/210 = 22.86%

    N     vazios  primos  intrusos  fertilidade (primos/vazios)
    50       11      11         0        100.0%  ← zona segura (N < 11²=121)
   100       21      21         0        100.0%
   200       46      42         4         91.3%  ← intrusos começam
   500      114      91        23         79.8%
  1000      227     164        63         72.2%
  2000      457     299       158         65.4%
     ∞        ∞       ∞         ∞          → 0%    ← intrusos dominam com base fixa
```

**Zona segura** (N < 11² = 121 para base {2,3,5,7}):
Nenhum composto de primos > 7 pode existir abaixo de 11² = 121, porque o menor tal composto é 11×11. Portanto TODOS os vazios são primos. Fertilidade = 100%.

**Além da zona segura**: Os intrusos são sempre produtos de primos FORA da base:

```
121 = 11 × 11
143 = 11 × 13
169 = 13 × 13
187 = 11 × 17
209 = 11 × 19
...
```

Conforme N cresce, mais intrusos aparecem e a fertilidade cai continuamente rumo a zero. Para cada base, existe um ponto exato X_real onde a fertilidade cruza e^{-γ} ≈ 56.15% (ver tabela de cruzamentos abaixo).

**Ao adicionar um novo primo à base** (ex: incluir o 11), os intrusos que eram compostos de 11 (121, 143, 187...) são eliminados e viram "descobertos". Mas simultaneamente, o vazio encolhe (de 22.86% para 20.78%), e novos intrusos aparecem (compostos de 13, 17...).

**A cascata**: cada primo "limpa" os intrusos que eram seus compostos, e o vazio encolhe — mas encolhe na mesma proporção em que os primos ficam mais raros. A razão vazio/densidade permanece em ~56%. Esse é o conteúdo do 3º Teorema de Mertens (1874):

```
∏(1 - 1/p) ≈ e^{-γ} / ln(N)
  p≤N

vazio ≈ 0.5615 × densidade_de_primos
```

A constante 0.5615 é a "taxa de sucesso eterna" do vazio.

---

### 🏅 O Ponto de Cruzamento — onde a fertilidade atinge exatamente 56.15%

**Contexto**: A fertilidade (primos/vazio) começa em ~100% para N pequeno e decai monotonicamente. Para cada base primorial, existe um X exato onde a fertilidade cruza e^{-γ} ≈ 0.5615.

**Pergunta**: Qual é esse X para cada base? E como ele se compara ao primorial P#?

**Resultados computacionais** (script: `pesquisa2/busca_56pct_grande.js`):

```
Base           P#          P#/φ    X_pred(PNT)   X_real     Ratio    X/P#
{2,3}          6           3.000         209        415    0.5612    69.17
{2,3,5}        30          3.750         796      1,963    0.5611    65.43
{2,3,5,7}      210         4.375       2,422      6,631    0.5613    31.58
{2,...,11}      2310        4.813       5,279     14,527    0.5614     6.29
{2,...,13}      30030       5.214      10,783     30,617    0.5614     1.02  ← P# ≈ X!
{2,...,17}      510510      5.539      19,265     55,499    0.5614     0.11
{2,...,19}      9699690     5.847      33,328     97,753    0.5615     0.01
{2,...,23}      223092870   6.113      53,505    157,973    0.5614     0.0007
{2,...,29}      6.5×10⁹    6.331      78,935    233,029    0.5615     ~0
{2,...,31}      2.0×10¹¹   6.542     114,950    339,407    0.5615     ~0
{2,...,37}      7.4×10¹²   6.724     158,884    463,051    0.5615     ~0
{2,...,41}      3.0×10¹⁴   6.892     214,342    629,197    0.5615     ~0
{2,...,43}      1.3×10¹⁶   7.056     287,103    843,769    0.5615     ~0
{2,...,47}      6.1×10¹⁷   7.210     377,304  1,103,413    0.5615     ~0
{2,...,53}      3.2×10¹⁹   7.348     482,987  1,414,289    0.5615     ~0
{2,...,59}      1.9×10²¹   7.475     605,249  1,763,077    0.5615     ~0
{2,...,61}      1.1×10²³   7.600     755,614  2,213,051    0.5615     ~0
{2,...,67}      7.8×10²⁴   7.715     927,609  2,710,181    0.5615     ~0
{2,...,71}      5.5×10²⁶   7.825   1,128,790  3,299,899    0.5615     ~0
{2,...,73}      4.0×10²⁸   7.934   1,369,863  3,989,207    0.5615     ~0
{2,...,79}      3.2×10³⁰   8.035   1,641,922  4,777,427    0.5615     ~0
{2,...,83}      2.6×10³²   8.133   1,955,013  5,678,389    0.5615     ~0
{2,...,89}      2.3×10³⁴   8.226   2,304,835  6,686,599    0.5615     ~0
{2,...,97}      2.3×10³⁶   8.311   2,684,834  7,787,287    0.5615     ~0
{2,...,101}     2.3×10³⁸   8.394   3,113,197  9,027,383    0.5615     ~0
```

**Três padrões observados**:

1. **O ratio no cruzamento é universal**: 0.56145 ± 0.0003 para todas as 13 bases testadas.

2. **Base {2,...,13} é o ponto de equilíbrio**: X ≈ P# (ratio 1.02).
   - Bases menores: o cruzamento ocorre DEPOIS do primorial (X > P#)
   - Bases maiores: ocorre MUITO ANTES (X << P#) — os primos dominam o vazio por todo o ciclo

3. **X_real / X_pred ≈ 2.95**: A PNT subestima sistematicamente por um fator constante.

---

### 🎯 O Fator 2.95 = e^{Legendre} — por que a PNT erra por esse fator

**Contexto**: X_pred vem de π(X) ≈ X/ln(X) (forma mais simples do PNT). Mas X_real é sempre ~2.95× maior. Por quê?

**A resposta**: 2.95 ≈ e^{1.08366} — é **e elevado à constante empírica de Legendre**.

**Derivação**:

A equação no cruzamento é:

```
π(X) = e^{-γ} × X / ∏(p/(p-1))
```

Com PNT simples `π(X) ≈ X/ln(X)`:

```
ln(X) = e^γ × ∏(p/(p-1))
X_pred = exp(e^γ × ∏(p/(p-1)))
```

Com PNT refinado de Legendre (1798) `π(X) ≈ X/(ln(X) - B)`:

```
ln(X) = e^γ × ∏(p/(p-1)) + B
X_real = e^B × X_pred
```

Se B ≈ 1.08366 (Legendre empírico) → e^B ≈ **2.955** ✓

**Verificação do B efetivo** (script: `pesquisa2/analise_fator_295.js`):

```
P_max     X_real     B efetivo     e^B     Predição(B=1.08)   Erro
   7       6,631       1.007      2.74          7,157          7.9%
  13      30,617       1.044      2.84         31,868          4.1%
  19      97,753       1.076      2.93         98,501          0.8%
  23     157,973       1.083      2.95        158,134          0.1%  ← convergiu!
  29     233,029       1.083      2.95        233,290          0.1%
  31     339,407       1.083      2.95        339,733          0.1%
  43     843,769       1.078      2.94        848,528          0.6%
```

Na realidade, B **não estabiliza**. A constante 1.08366 é um viés amostral histórico.

**A Ilusão da Constante de Legendre e o Verdadeiro Pico**

Em 1798, Adrien-Marie Legendre analisou tabelas de primos (que iam até 1.000.000) e conjecturou que π(X) ≈ X/(ln(X) - B) com B ≈ 1.08366. Mais tarde, provou-se pelo Teorema do Número Primo que o valor assintótico verdadeiro (X → ∞) é **B = 1**.

O que os nossos testes mostraram para as bases de 23 a 43 é a mesma ilusão que enganou Legendre: na faixa de 100.000 a 1.000.000, a curva forma um platô incrivelmente plano que tira a média em torno de 1.08.

No entanto, uma varredura computacional exaustiva revela que a equação $B(X) = \ln(X) - X/\pi(X)$ possui um **pico matemático absoluto**:

- **O Número (X do Pico):** 24.137 (o 2.688º primo)
- **B Máximo Real:** 1.11196...
- **Fator Máximo Real ($e^B$):** 3.0403...

Após esse ápice em 24.137, a constante B inicia uma descida infinita. Passa pela "lombada de Legendre" (1.08) ao cruzar os centenas de milhares, chegando a 1.026 no limiar de $10^{18}$, e decaindo inexoravelmente rumo a 1 no infinito. Consequentemente, o fator multiplicador recua de 2.95 rumo ao Número de Euler ($e \approx 2.718$).

**Fórmula Prática (Faixa de 10³ a 10⁶)**:

```text
X_cruzamento ≈ exp(e^γ × ∏(p/(p-1)) + 1.08)
             = 2.955 × exp(e^γ × ∏(p/(p-1)))
```

Para calcular o ponto exato onde a fertilidade cruza $e^{-γ}$ dentro do limite de cálculo dos computadores normais (bases até 43), o fator fantasma de **2.955** é a melhor resposta prática. Para bases colossais, o limite se tornaria a constante real $e$.
