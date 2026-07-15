# Impacto do Triângulo/Binômio Primorial nos Algoritmos

> **Análise de Otimização — SpokeBit, SpokeBitCascata, WaveMatrix**
> 2026-04-26

---

## Inventário: O Que Temos

### Algoritmos Atuais

| Algoritmo | Arquivo | Arquitetura | Base | Paralelismo |
|---|---|---|---|---|
| **SpokeBit V5** | `v5_omp_tractors.c` | Wheel 210 + LUT tile {11,13,17} + Tractors | 48 spokes | OMP sobre spokes |
| **SpokeBitCascata V2** | `SpokeBitCascataV2.c` | Wheel 210 + Multi-tile (5 tiles, 11-47) + Tractors | 48 spokes | OMP sobre spokes |
| **WaveMatrix V10** | `v10_ultimate.c` | Wheel 30 + PS3+PS4 patterns + SIMD wave matrices + AVX2 | 8 spokes | OMP sobre spokes |

### Descobertas Teóricas Relevantes

| # | Descoberta | Fórmula |
|---|---|---|
| D1 | Coeficiente proibido algébrico | $j_{\text{morto}} \equiv -s \cdot (P_k\#)^{-1} \pmod{P_{k+1}}$ |
| D2 | Distribuição uniforme dos proibidos | Cada $j \in \{0,...,P-1\}$ mata $\varphi/P$ spokes |
| D3 | Soma perfeita dos spokes | $\sum s = \varphi(P\#) \times P\#/2$ |
| D4 | Simetria espelho 100% | $s \leftrightarrow P\# - s$ pareados |
| D5 | Função geradora = Produto de Euler | $G_k(x) = \prod F_j(x)$ |
| D6 | Binômio Primorial = Multinomial | $\prod(1-1/p_i)$ com $2^k$ termos |
| D7 | Convolução = Goldbach no vazio | $R(P\#) = \varphi(P\#)$ |
| D8 | Cascata construtiva | $\mathcal{P}_{k+1} = \text{replicar}(\mathcal{P}_k) - \text{mortos}$ |

---

## 1. SpokeBit V5 — Impactos

### 1.1. Estado Atual

```
Fase 1: LUT tile {11,13,17} → LCM=2431, preenche segmento com OR
Fase 2: Tractors (stride sieve) para primos ≥ 19
Fase 3: Popcount
```

O `build_wheel210()` constrói os 48 spokes **iterativamente** (3 loops aninhados). Cada loop faz:
```c
kl = ((int64_t)((-S % p) + p) * inv) % p;  // j proibido
for (k = 0; k < p; k++) if (k != kl) ns[nc++] = S + k * primorial;
```

### 1.2. Otimização D1: Construção Algébrica Direta dos Spokes

A fórmula do $j$ proibido é **exatamente** o que o código já calcula em `build_wheel210`:

$$j_{\text{morto}} = (-S \bmod p) \times (P_k\#)^{-1} \bmod p$$

**Mas o código recalcula isso para cada tile LUT separadamente.** Com D1, podemos:

```c
// ANTES: build_tile_lut faz loop para marcar posições
for (k = start; k < lcm; k += p) tmp[k] = 1;  // O(lcm/p) por primo

// DEPOIS: cálculo direto do offset via j_proibido
int j_dead = ((-S % p + p) * mod_inv(P_WHEEL % p, p)) % p;
// j_dead dá a ÚNICA posição que mata, e o LUT segue o padrão mod p
```

> [!TIP]
> **Ganho:** Não muda a complexidade assintótica (LUT build é $O(1)$ amortizado), mas simplifica o código e permite pre-computar todos os j-proibidos numa tabela `int forbidden[48][13]` (48 spokes × 13 primos de tile).

### 1.3. Otimização D4: Simetria Espelho nos Spokes

Os 48 spokes formam **24 pares** $(s, 210-s)$. Os tractors de um spoke $s$ e seu espelho $210-s$ têm uma relação:

$$k_{\text{start}}(p, s) + k_{\text{start}}(p, 210-s) \equiv \text{constante} \pmod{p}$$

**Impacto:** Pode-se computar os tractors de apenas 24 spokes e derivar os outros 24 por simetria, **cortando pela metade** o custo de setup dos tractors.

```c
// Para spoke s e seu espelho 210-s:
// kf_mirror = (algo_simples - kf_original) % p
// Economia: 50% das chamadas a mod_inv no tractor setup
```

### 1.4. Otimização D2: Balanceamento de Carga OMP

A descoberta de que os j-proibidos se distribuem uniformemente garante que **todos os spokes têm aproximadamente a mesma carga de trabalho**. Isso valida o `schedule(dynamic)` mas sugere que `schedule(static)` seria igualmente eficiente (e sem overhead de scheduling).

> [!IMPORTANT]
> **Ação concreta:** Trocar `schedule(dynamic)` por `schedule(static)` no V5 — deve economizar overhead de sincronização sem desbalancear.

---

## 2. SpokeBitCascata V2 — Impactos

### 2.1. Estado Atual

```
5 Tiles: A={11,13,17} B={19,23} C={29,31} D={37,41} E={43,47}
Cada tile é um LUT de tamanho LCM(primos do tile)
Segmento: OR de todos os tiles + stride sieve para primos > 47
```

### 2.2. Otimização D5: Tiles como Fatores do Produto de Euler

A função geradora $G_k(x) = \prod F_j(x)$ diz que **a ordem de aplicação dos tiles não importa** (multiplicação é comutativa). Mas a **agrupação** importa para performance.

O tile atual agrupa por LCM mínimo:
```
A: LCM(11,13,17) = 2431
B: LCM(19,23)    = 437
C: LCM(29,31)    = 899
D: LCM(37,41)    = 1517
E: LCM(43,47)    = 2021
```

**Otimização via D6 (Multinomial):** A expansão $\prod(1-1/p)$ mostra que tiles maiores eliminam mais candidatos nas fases iniciais. O tile A elimina $1 - (1-1/11)(1-1/13)(1-1/17) = 35.1\%$ dos bits. Se colocarmos A primeiro (já é o caso), o custo dos tiles seguintes opera sobre **64.9%** dos bits restantes.

| Tile | Primos | Eliminação individual | Acumulada |
|---|---|---|---|
| A | {11,13,17} | 35.1% | 35.1% |
| B | {19,23} | 13.6% | 43.9% |
| C | {29,31} | 9.6% | 49.3% |
| D | {37,41} | 7.3% | 53.0% |
| E | {43,47} | 5.6% | 55.6% |

> A cascata confirma: **tile A sozinho** já elimina mais de 1/3 dos candidatos. Os tiles B-E juntos eliminam apenas mais 20.5%. A lei dos retornos decrescentes é exatamente o Multinomial de Newton em ação.

### 2.3. Otimização D8: Cascata Construtiva ao Invés de Destrutiva

O código atual é **destrutivo**: inicializa seg com 0xFF e faz OR para marcar compostos. A cascata sugere uma abordagem **construtiva**:

```
ATUAL (destrutivo):
  seg = 0xFF...
  seg |= tile_A    // marca compostos de 11,13,17
  seg |= tile_B    // marca compostos de 19,23
  ...
  seg |= tractors  // marca compostos de 53+

ALTERNATIVA (construtivo):
  seg = tile_A     // começa com máscara de 11,13,17
  seg &= tile_B    // filtra por 19,23 (AND, não OR)
  ...
  seg &= tractors  // filtra por 53+
```

> [!WARNING]
> O WaveMatrix V10 **já usa AND** na projeção! A Cascata V2 usa OR (bit=1 = composto). A mudança de OR→AND (bit=1 = candidato vivo) é a diferença entre as duas arquiteturas. Unificar para AND permitiria reusar os tiles AVX2 do WaveMatrix.

### 2.4. Otimização D3: Predição Exata de Primos por Segmento

A soma perfeita $\sum s = \varphi \cdot P\#/2$ implica que a **distribuição esperada de primos por segmento** é previsível:

$$\text{primos\_no\_segmento} \approx \frac{\text{segmento\_bits}}{\ln(N_{\text{centro}})} \times \frac{\varphi(P\#)}{P\#}$$

Isso permite **pré-alocar buffers** de saída com precisão, eliminando realocações dinâmicas.

---

## 3. WaveMatrix V10 — Impactos

### 3.1. Estado Atual

```
Camada 1:  PS3 {7,11,13} → padrão 1001 bytes, memcpy tilado
Camada 1b: PS4 {17,19,23} → padrão 7429 bytes, tile+AND AVX2
Camada 2:  Wave matrices para 29..251, projeção AND AVX2
Camada 3:  Tractors escalares para > 251
Popcount:  AVX2 com lookup table
```

### 3.2. Otimização D5: Projeção Fatorada (Euler Product → Matrix Product)

A função geradora $G_k(x) = \prod F_j(x)$ se traduz diretamente na arquitetura WaveMatrix:

**Cada wave matrix É um fator $F_j(x)$ avaliado em bits.**

A projeção `AND` de todas as matrices é o **produto de Euler finitizado em hardware**:

$$\text{seg} = \text{PS3} \wedge \text{PS4} \wedge \text{Wave}_{29} \wedge \text{Wave}_{31} \wedge \cdots \wedge \text{Wave}_{251}$$

$$= \prod_{p \leq 251} F_p \quad \text{(em aritmética bitwise)}$$

> **O WaveMatrix já implementa o produto de Euler!** Cada `_mm256_and_si256` é uma multiplicação no anel booleano. Isso confirma que a arquitetura está no caminho correto.

### 3.3. Otimização D5 + D6: Agrupamento Ótimo de Fatores

A expansão multinomial mostra que agrupar primos em tiles é equivalente a **fatorar o produto de Euler em sub-produtos**:

$$\prod_{p \leq 251} F_p = \underbrace{(F_7 \cdot F_{11} \cdot F_{13})}_{\text{PS3}} \times \underbrace{(F_{17} \cdot F_{19} \cdot F_{23})}_{\text{PS4}} \times \underbrace{\prod_{p=29}^{251} F_p}_{\text{SIMD}}$$

O agrupamento ótimo minimiza o LCM total (para caber na L1) enquanto maximiza a eliminação por AND.

**Proposta: PS5 = {29, 31, 37}** como tile adicional:
```
LCM(29,31,37) = 33263 bytes ≈ 32.5 KB
Eliminação adicional: 1-(28/29)(30/31)(36/37) = 11.4%
```

Isso caberia na L1 (48KB) e eliminaria 11.4% dos candidatos **antes** da camada SIMD, reduzindo o número de AND operations por 11.4%.

### 3.4. Otimização D4: Simetria Espelho — 4 spokes ao invés de 8

Os 8 spokes de base 30 formam **4 pares espelho**: (1,29), (7,23), (11,19), (13,17).

Para cada par $(s, 30-s)$, a wave matrix de $30-s$ é uma **reflexão** da de $s$:

$$\text{Wave}(p, 30-s, k) = \text{Wave}(p, s, \text{maxK} - k)$$

**Impacto:** Pode-se construir wave matrices para apenas 4 spokes e derivar as outras 4 por reflexão. Isso corta:
- Memória de wave matrices pela metade
- Tempo de `build_wave_matrix()` pela metade
- O setup total de ~50 wave matrices (50 primos × 8 spokes) para ~25

### 3.5. Otimização D1: calc_kstart Simplificado

A função `calc_kstart()` faz um loop sobre 8 offsets para encontrar $O_q$:
```c
for (int j = 0; j < 8; j++)
    if ((Pm * offsets_g[j]) % 30 == O_alvo) { Oq = offsets_g[j]; break; }
```

Com D1 (inverso modular), isso se resolve diretamente:
```c
// O_q = O_alvo * mod_inv(Pm, 30)  (se coprimo a 30)
Oq = (O_alvo * mod_inv(Pm, 30)) % 30;
```

Eliminando o loop de busca.

---

## 4. Arquitetura Unificada Proposta: V3 Cascade

### 4.1. A Fusão

Combinar as melhores ideias dos três algoritmos numa arquitetura unificada:

```
┌─────────────────────────────────────────────────────┐
│              V3 CASCADE ARCHITECTURE                │
├─────────────────────────────────────────────────────┤
│                                                     │
│  Base: Wheel 210 (48 spokes)        [do SpokeBit]  │
│                                                     │
│  Camada 1: Multi-tile AND (11-47)   [da Cascata V2] │
│    Tile A: {11,13,17} LCM=2431                      │
│    Tile B: {19,23}    LCM=437                       │
│    Tile C: {29,31}    LCM=899                       │
│    Tile D: {37,41}    LCM=1517                      │
│    Tile E: {43,47}    LCM=2021                      │
│    → Projeção AND AVX2         [do WaveMatrix V10]  │
│                                                     │
│  Camada 2: Wave SIMD (53-251)  [do WaveMatrix V10]  │
│    → build apenas 24 spokes    [D4: simetria]       │
│    → calc_kstart algébrico     [D1: inverso mod]    │
│                                                     │
│  Camada 3: Tractors (>251)     [do SpokeBit V5]     │
│    → setup via 24 spokes       [D4: simetria]       │
│    → schedule(static)          [D2: uniformidade]   │
│                                                     │
│  Contagem: AVX2 popcount       [do WaveMatrix V10]  │
│                                                     │
│  Paralelismo: OMP sobre 48 spokes [do SpokeBit V5]  │
│                                                     │
└─────────────────────────────────────────────────────┘
```

### 4.2. Ganhos Estimados

| Otimização | Fonte | Ganho Estimado |
|---|---|---|
| Multi-tile 11-47 (AND) | Cascata V2 + WaveMatrix | ~55% candidatos eliminados antes dos tractors |
| Wave SIMD 53-251 | WaveMatrix V10 | ~25% dos candidatos restantes |
| Simetria espelho (24 spokes) | D4 | ~50% redução em setup |
| Static scheduling | D2 | ~2-5% redução em overhead OMP |
| calc_kstart algébrico | D1 | Menor, mas código mais limpo |
| AVX2 popcount | WaveMatrix V10 | ~30% mais rápido que popcnt escalar |
| Base 210 vs Base 30 | SpokeBit | 6× menos spokes a processar |

### 4.3. Complexidade Final

$$W_{\text{V3}} = \underbrace{\frac{N}{210} \times 48}_{\text{candidatos}} \times \underbrace{\left(1 - 0.556\right)}_{\text{pós-tiles}} \times \underbrace{\left(1 - 0.25\right)}_{\text{pós-wave}} \times \underbrace{\frac{1}{p_{\text{médio}}}}_{\text{tractors}}$$

O produto de eliminação das camadas 1+2 remove ~67% dos candidatos **antes** que os tractors toquem um único bit. Cada camada adicional (tile ou wave) é um fator no produto de Euler — e a cascata garante que o custo marginal diminui a cada fator adicionado.

---

## 5. Resumo das Ações

| # | Ação | Algoritmo | Dificuldade | Impacto |
|---|---|---|---|---|
| 1 | Simetria espelho (24 spokes) | Todos | Média | **Alto** — 50% menos setup |
| 2 | Tiles AND ao invés de OR | Cascata V2 | Média | **Alto** — unifica com WaveMatrix |
| 3 | Wave SIMD 53-251 na Cascata | Cascata V2 | Alta | **Alto** — elimina 25% pré-tractor |
| 4 | PS5 {29,31,37} tile | WaveMatrix | Baixa | **Médio** — 11.4% menos AND ops |
| 5 | `schedule(static)` | Todos | Trivial | **Baixo** — 2-5% OMP overhead |
| 6 | calc_kstart algébrico | WaveMatrix | Trivial | **Baixo** — código mais limpo |
| 7 | Tabela forbidden[48][13] | Cascata V2 | Baixa | **Baixo** — elimina loops |
| 8 | Arquitetura V3 unificada | Novo | Alta | **Máximo** — combina o melhor de tudo |

> [!IMPORTANT]
> A otimização #1 (simetria espelho) é a mais impactante com menor risco. É uma consequência **direta** do Triângulo Primorial ($s \leftrightarrow P\# - s$, 100% cobertura) e se aplica a todos os três algoritmos sem mudança de arquitetura.

---

## Referências

- [v5_omp_tractors.c](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/algoritmos/spokebit/v5_omp_tractors.c) — SpokeBit V5
- [SpokeBitCascataV2.c](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/algoritmos/spokebit/SpokeBitCascataV2.c) — Cascata V2
- [v10_ultimate.c](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/algoritmos/wavematrix/v10_ultimate.c) — WaveMatrix V10
- [triangulo_primorial.md](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/teorias/descobertas/triangulo_primorial.md) — Triângulo Primorial
- [binomio_primorial.md](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/teorias/descobertas/binomio_primorial.md) — Binômio Primorial
