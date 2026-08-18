# Wave Matrix Sieve — Documentação Completa

## 1. Origem da Ideia

O Wave Matrix Sieve nasceu da observação de que números primos podem ser representados
como **funções de onda discretas** (Séries de Fourier finitas), onde cada primo P gera
uma onda periódica que atinge amplitude 1 nos seus múltiplos e 0 nos demais inteiros.

A fórmula contínua da onda de um primo P é:

```
f_P(x) = (1/P) × Σ cos(2πkx/P)    para k = 0, 1, ..., P-1
```

Essa série de Fourier finita possui a propriedade de **interferência destrutiva perfeita**:
nos inteiros que NÃO são múltiplos de P, os harmônicos se cancelam exatamente, produzindo
zero. Nos múltiplos, todos os harmônicos se alinham construtivamente, produzindo 1.

### Da Onda Contínua à Matriz Booleana

Quando discretizamos essa onda nos inteiros e a convertemos para booleana (1 → composto,
0 → sobrevivente), cada primo P gera uma **linha na matriz**:

```
         x=1  2  3  4  5  6  7  8  9  10  11  12  13
P(2)  =  [ 0, 1, 0, 1, 0, 1, 0, 1, 0,  1,  0,  1,  0 ]
P(3)  =  [ 0, 0, 1, 0, 0, 1, 0, 0, 1,  0,  0,  1,  0 ]
P(5)  =  [ 0, 0, 0, 0, 1, 0, 0, 0, 0,  1,  0,  0,  0 ]
```

A **multiplicação da matriz** (OR das linhas, ou equivalentemente, AND dos complementos)
produz um vetor resultante onde os zeros indicam números que **nenhuma onda atingiu** —
ou seja, os candidatos a primo:

```
Y = OR(linhas) = [ 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1, 0 ]
                                       ^               ^       ^
                                       7              11      13 → PRIMOS
```

### Do Conceito à Implementação

O insight computacional é que essa "multiplicação de matriz" pode ser feita em hardware
de forma extremamente eficiente usando operações AND bit a bit sobre padrões
pré-computados. A arquitetura Spoke-Bit já faz isso com padrões individuais (1 AND por
primo). O Wave Matrix Sieve vai além: **combina múltiplos padrões em um único
mega-padrão**, reduzindo o número de passes AND por segmento.

---

## 2. Arquitetura

### 2.1 Base: Spoke-Bit Mod 30

O Wave Matrix Sieve herda a decomposição mod 30 da arquitetura Spoke-Bit:

- Todo inteiro N pode ser escrito como `N = 30K + O`, onde `O ∈ {1,7,11,13,17,19,23,29}`
- Isso gera 8 "spokes" independentes, cada um sievado em paralelo via OpenMP
- Dentro de cada spoke, cada candidato ocupa exatamente 1 bit (bit-packing)
- Segmentos de 32KB (262.144 bits) cabem na cache L1

### 2.2 Camadas de Filtragem (Cascata de AND)

O sieve processa cada segmento em 4 camadas, do mais eficiente ao mais granular:

```
┌─────────────────────────────────────────────────────────────┐
│  CAMADA 1: PS3 Init (memcpy)                                │
│  Primos: {7, 11, 13}                                        │
│  Padrão: LCM(7,11,13) = 1.001 bytes                         │
│  Método: memcpy direto no segmento (sem loop AND)            │
│  Compostos eliminados: ~53.6% dos candidatos                 │
├─────────────────────────────────────────────────────────────┤
│  CAMADA 2: Mega-Tile (1 AND combinado)           ← NOVO!    │
│  Primos: {17, 19, 23}                                        │
│  Padrão: LCM(17,19,23) = 7.429 bytes                        │
│  Método: 1 único tile+AND (em vez de 3 separados)            │
│  Compostos eliminados: ~14.5% dos restantes                  │
├─────────────────────────────────────────────────────────────┤
│  CAMADA 3: Tile+AND Individual                               │
│  Primos: {29, 31, 37, 41, 43, 47, 53, 59, 61, 67,           │
│           71, 73, 79, 83, 89, 97}                            │
│  Padrão: P bytes cada (individual)                           │
│  Método: tile+AND escalar (auto-vetorizável pelo GCC)        │
│  Compostos eliminados: ~14.8% dos restantes                  │
├─────────────────────────────────────────────────────────────┤
│  CAMADA 4: Sieve Escalar Clássico                            │
│  Primos: {> 97}                                              │
│  Método: loop rk += P com bit-clearing individual            │
│  Compostos eliminados: restante até √N                       │
└─────────────────────────────────────────────────────────────┘
```

### 2.3 O Mega-Tile: Fusão de Padrões via AND

O diferencial do Wave Matrix Sieve é a **Camada 2**. Em vez de aplicar 3 operações
tile+AND separadas para os primos 17, 19 e 23, o algoritmo pré-computa um único padrão
combinado:

```c
// Construir padrões individuais
uint8_t patA[17];  // Padrão do primo 17
uint8_t patB[19];  // Padrão do primo 19
uint8_t patC[23];  // Padrão do primo 23

// Fusão: mega-padrão = AND(patA tiled, patB tiled, patC tiled)
// Tamanho = LCM(17, 19, 23) = 7.429 bytes
uint8_t megaPat[7429];
for (int i = 0; i < 7429; i++)
    megaPat[i] = patA[i % 17] & patB[i % 19] & patC[i % 23];
```

**Resultado**: o mega-padrão de 7.429 bytes codifica a interferência combinada dos
três primos simultaneamente. Cada byte do segmento recebe um único AND em vez de três.

### 2.4 Trade-offs de Cache

| Abordagem | Passes AND/seg | Bytes do padrão | Cache pressure |
|-----------|---------------|-----------------|----------------|
| V7 (3 tiles separados) | 3 | 17 + 19 + 23 = 59 bytes | Mínima (L1) |
| Wave Matrix (mega-tile) | 1 | 7.429 bytes | Moderada (~23% da L1) |

O mega-tile de 7.429 bytes ocupa ~23% da L1 de 32KB. Isso é aceitável porque:
- O segmento de 32KB + o mega-tile = ~39KB, que cabe na L1 dos P-cores (48KB)
- Nos E-cores (32KB L1D), há alguma pressão, mas a redução de 3→1 passes compensa

---

## 3. Fundamentação Matemática

### 3.1 Série de Fourier da Função Indicadora de Múltiplos

A função indicadora de múltiplos de P sobre os inteiros é:

```
χ_P(n) = { 1 se P | n,  0 caso contrário }
```

Sua representação como série de Fourier finita (sobre Z/PZ) é:

```
χ_P(n) = (1/P) × Σ_{k=0}^{P-1} e^{2πikn/P} = (1/P) × Σ_{k=0}^{P-1} cos(2πkn/P)
```

A parte imaginária se cancela por simetria. Para inteiros n:
- Se P | n: todos os P termos valem 1, soma = P, dividido por P = **1**
- Se P ∤ n: é uma soma de raízes da unidade sobre um subgrupo próprio, = **0**

Isso é uma consequência direta da ortogonalidade de caracteres em Z/PZ.

### 3.2 Da Soma à Multiplicação (Domínio Booleano)

No domínio contínuo, a soma das ondas detecta compostos (amplitude > 0) e primos
(amplitude = 0). No domínio booleano, isso se traduz em:

```
sobrevivente(n) = ∏_{P ativo} (1 - χ_P(n))
```

Que em bits é equivalente a:

```
bit(n) = AND de todos os padrões complementados
```

### 3.3 Periodicidade e LCM

O padrão de bits de um primo P no spoke O tem período exatamente P bytes (8P bits),
pois `gcd(P, 8) = 1` para todo primo P > 5 (já que P é ímpar e não múltiplo de 4).

Quando combinamos dois padrões de tamanhos P₁ e P₂ (coprimos, pois ambos são primos),
o padrão resultante tem período `LCM(P₁, P₂) = P₁ × P₂`.

Para três primos coprimos: `LCM(17, 19, 23) = 17 × 19 × 23 = 7.429`

### 3.4 Fórmula K_start (Posição do Primeiro Hit)

Para um primo P no spoke com offset O, o primeiro múltiplo de P que cai nesse spoke
é calculado pela fórmula:

```
K_start = (P × (30 × K_q + O_q) - O) / 30
```

Onde `O_q` é o offset tal que `(P_mod30 × O_q) mod 30 = O_alvo`, e `K_q` é ajustado
para garantir que o produto seja ≥ P².

---

## 4. Resultados do Benchmark

### 4.1 Configuração

- **CPU**: 13th Gen Intel Core i5-13420H (8 cores, 12 threads)
- **L1D**: 48KB (P-cores) / 32KB (E-cores)
- **Compilador**: GCC (MSYS2 MinGW64), flags `-O3 -march=native -fopenmp`
- **Primesieve**: Compilado do source com `-O3 -march=native`
- **Threads**: 12 (ambos os lados)

### 4.2 Validação

Todos os três algoritmos produziram resultados idênticos em todas as escalas,
correspondendo exatamente aos valores de referência OEIS A006880:

| N | π(N) Referência | Spoke-Bit V7 | Wave Matrix | Primesieve |
|---|-----------------|--------------|-------------|------------|
| 10M | 664.579 | ✅ 664.579 | ✅ 664.579 | ✅ 664.579 |
| 1B | 50.847.534 | ✅ OK | ✅ OK | ✅ OK |
| 10B | 455.052.511 | ✅ OK | ✅ OK | ✅ OK |
| 100B | 4.118.054.813 | ✅ OK | ✅ OK | ✅ OK |

### 4.3 Performance

| Escala | Spoke-Bit V7 | Wave Matrix | Primesieve | WM/PS | SB/PS |
|--------|-------------|-------------|------------|-------|-------|
| 1B | 0.050s | 0.077s | 0.024s | 3.20x | 2.08x |
| 10B | 0.474s | **0.444s** | 0.245s | 1.81x | 1.94x |
| 100B | 5.629s | **5.114s** | 3.438s | 1.49x | 1.64x |

### 4.4 Análise

1. **Wave Matrix supera Spoke-Bit V7 em escalas ≥ 10B**:
   - 10B: 6.3% mais rápido (0.444s vs 0.474s)
   - 100B: 9.1% mais rápido (5.114s vs 5.629s)

2. **Na escala 1B, Wave Matrix é mais lento** (0.077s vs 0.050s):
   O overhead de setup do mega-tile de 7.429 bytes e o custo fixo de tiling
   um padrão maior domina quando há poucos segmentos. O benefício só se
   materializa quando o número de segmentos é grande o suficiente para
   amortizar esse custo.

3. **Tendência de convergência com a escala**: A razão WM/PS melhora
   progressivamente (3.20x → 1.81x → 1.49x), sugerindo que em escalas
   maiores (1T+), o Wave Matrix continuará a se aproximar do primesieve.

4. **Gap para o primesieve**: O primesieve (Kim Walisch) utiliza AVX2/SIMD
   para popcount e sieving, além de heurísticas de cache sofisticadas
   desenvolvidas ao longo de mais de 10 anos. O gap de ~1.5x é significativo
   mas não intransponível.

---

## 5. Comparação Estrutural: V7 vs Wave Matrix

```
                    Spoke-Bit V7                    Wave Matrix Sieve
                    ────────────                    ─────────────────
Camada 1:     {7,11,13} → 1001B (memcpy)     {7,11,13} → 1001B (memcpy)
                         IGUAL                            IGUAL

Camada 2:     {17} → 17B tile+AND            {17,19,23} → 7429B tile+AND
              {19} → 19B tile+AND                    (1 passe combinado)
              {23} → 23B tile+AND
              (3 passes separados)
                    ↓                                     ↓
              3 × 32KB AND = 96KB ops          1 × 32KB AND = 32KB ops
              REDUÇÃO: 3x menos passes AND

Camada 3:     {29..97} → tiles individuais   {29..97} → tiles individuais
                         IGUAL                            IGUAL

Camada 4:     {>97} → sieve escalar          {>97} → sieve escalar
                         IGUAL                            IGUAL
```

A diferença está concentrada na **Camada 2**: trocar 3 passes AND por 1 passe AND.
Cada passe AND percorre todos os 32KB do segmento, então a economia é de ~64KB
de leitura+escrita por segmento, por spoke, por iteração.

---

## 6. Possíveis Extensões

### 6.1 Mega-Tile Expandido

Adicionar o primo 29 ao mega-tile:
- LCM(17, 19, 23, 29) = 215.441 bytes (~210KB)
- **Excede a L1 de 32KB** → causaria cache thrashing
- Não recomendado para esta CPU

Adicionar apenas {29, 31} como segundo mega-tile:
- LCM(29, 31) = 899 bytes → cabe facilmente na L1
- Reduziria mais 2 passes AND para 1
- **Candidato viável para benchmark futuro**

### 6.2 SIMD (AVX2) para o AND

O loop de tile+AND atualmente é escalar (auto-vetorizável pelo GCC com `-O3`).
Uma implementação explícita com AVX2 (`_mm256_and_si256`) processaria 32 bytes
por instrução em vez de 1, potencialmente reduzindo o gap para o primesieve.

Referência: Muła, Kurz, Lemire, "Faster Population Counts Using AVX2 Instructions",
arXiv:1611.07612, 2018.

### 6.3 Mega-Tile Dinâmico (Adaptativo)

Em vez de fixar os primos do mega-tile em compilação, permitir que o algoritmo
escolha dinamicamente quais primos agrupar com base no tamanho da L1 detectada
em runtime:

```c
int budget = L1_SIZE - SEG_BYTES;  // Espaço livre na L1
// Agrupar primos enquanto LCM caber no budget
```

---

## 7. Código-Fonte

### Arquivos

| Arquivo | Descrição |
|---------|-----------|
| `wave_matrix_sieve.c` | Implementação isolada do algoritmo Wave Matrix |
| `benchmark_v8_wave.c` | Benchmark comparativo (V7 + Wave Matrix + Primesieve) |

### Compilação

```bash
# Configurar PATH do GCC (MSYS2 MinGW64)
$env:PATH = "C:\msys64\mingw64\bin;" + $env:PATH

# Compilar benchmark
gcc -O3 -march=native -fopenmp -o benchmark_v8_wave.exe benchmark_v8_wave.c -lm

# Executar
./benchmark_v8_wave.exe
```

### Dependências

- GCC com suporte a OpenMP
- Primesieve compilado do source em `primesieve_src/primesieve.exe`

---

## 8. Conexão com a Visualização (ondas_primos.html)

O visualizador web em `public/ondas_primos.html` permite observar o fenômeno
que fundamenta este algoritmo:

1. **Ative os primos 2, 3, 5** no painel lateral
2. **Modo "Onda Composta (Soma)"** mostra a interferência das séries de Fourier
3. Observe que nos inteiros **7, 11, 13, 17, 19, 23...** a onda composta
   cruza exatamente o zero → esses são os sobreviventes do crivo
4. O botão **"Colapsar Próximo Primo"** demonstra a descoberta algorítmica:
   busca o primeiro X onde Y=0 e ativa a onda correspondente

O Wave Matrix Sieve é a tradução computacional otimizada desse fenômeno visual:
cada "onda" vira um padrão de bits, a "soma" vira um AND em cascata, e os "zeros"
são os bits que sobrevivem → os primos.

---

## 9. Análise Assintótica do Wave Matrix Sieve

### 9.1 Parâmetros

| Símbolo | Significado | Valor típico |
|---------|-------------|-------------|
| N | Limite superior do crivo | variável |
| S | Bits por segmento (SEG_BITS) | 262.144 |
| B | Bytes por segmento (S/8) | 32.768 |
| n_seg | Nº de segmentos por spoke = N/(30×S) | N/7.864.320 |
| π(√N) | Nº de primos até √N (usados no sieve) | ~2√N/ln(√N) |

### 9.2 Custo por Camada (por segmento, por spoke)

**Camada 1 — PS3 Init (memcpy de 1001 bytes):**

O segmento é preenchido copiando o padrão base de 1001 bytes via `memcpy`.
O custo é proporcional ao tamanho do segmento:

```
C₁ = O(B) = O(S/8)   por segmento
```

**Camada 2 — Mega-Tile AND ({17,19,23} = 7429 bytes):**

Um único passe de tile+AND sobre o segmento inteiro. O padrão de 7429 bytes
é repetido ciclicamente e AND-ado com cada byte do segmento:

```
C₂ = O(B) = O(S/8)   por segmento
```

Sem o mega-tile (V7), seriam 3 passes:
```
C₂_v7 = 3 × O(B) = O(3B)   por segmento
```

**Camada 3 — Tile+AND Individual ({29..97}, 16 primos):**

16 passes de tile+AND, cada um percorrendo o segmento inteiro:

```
C₃ = 16 × O(B) = O(16B)   por segmento
```

**Camada 4 — Sieve Escalar ({p > 97 até √N}):**

Para cada primo p, o número de hits no segmento é S/p. Total de operações
de bit-clearing por segmento:

```
C₄ = Σ_{p>97}^{√N} ⌈S/p⌉   por segmento
```

**Camada 5 — Popcount:**

Percorre o segmento contando bits com `__builtin_popcountll` (8 bytes por vez):

```
C₅ = O(B/8) = O(S/64)   por segmento
```

### 9.3 Custo Total

O custo total é a soma sobre todos os segmentos (n_seg) e todos os 8 spokes:

```
T(N) = 8 × n_seg × (C₁ + C₂ + C₃ + C₄ + C₅)
```

As camadas 1, 2, 3 e 5 são todas O(B) por segmento. Somadas:

```
C_fixo = (1 + 1 + 16 + 1) × B = 19B   por segmento
```

Total das camadas fixas:

```
T_fixo = 8 × (N/(30S)) × 19B = 8 × (N/(30S)) × 19(S/8) = 19N/30 ≈ 0.633N
```

Ou seja: **O(N)** — custo linear, independente da distribuição dos primos.

A Camada 4 é onde está o custo não-trivial. Total sobre todos os segmentos:

```
T₄ = 8 × Σ_{p>97}^{√N} (N / (30p))
   = (8N/30) × Σ_{p>97}^{√N} (1/p)
```

Pelo **Segundo Teorema de Mertens** (1874):

```
Σ_{p≤x} 1/p = ln(ln(x)) + M + O(1/ln(x))
```

onde M ≈ 0.2615 é a constante de Meissel-Mertens.

Portanto:

```
Σ_{p>97}^{√N} 1/p = ln(ln(√N)) - ln(ln(97)) + O(...)
                   = ln(½ ln(N)) - ln(ln(97)) + O(...)
                   ≈ ln(ln(N)) - ln(2) - ln(ln(97))
```

Combinando:

```
T₄ = (4N/15) × [ln(ln(N)) - constante]
```

### 9.4 Complexidade Final

```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│   T_WaveMatrix(N) = O( N × ln(ln(N)) )                 │
│                                                         │
│   Mesma classe assintótica do Crivo de Eratóstenes.     │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

A contribuição das camadas 1-3 e 5 é absorvida pelo O(N) que já está contido
em O(N ln ln N). O termo dominante vem da Camada 4 (sieve escalar dos primos
maiores que 97).

### 9.5 Comparação V7 vs Wave Matrix (Constantes)

Embora ambos sejam O(N ln ln N), as constantes diferem nas camadas de tile:

| Métrica | Spoke-Bit V7 | Wave Matrix |
|---------|-------------|-------------|
| Passes AND (Camada 2) | 3 × B = 98.304 bytes/seg | 1 × B = 32.768 bytes/seg |
| Passes AND (Camada 3) | 16 × B | 16 × B |
| Total bytes AND/seg | 19 × B = 622.592 | 17 × B = 557.056 |
| **Redução** | — | **10.5% menos bytes AND por segmento** |

Para N = 100B (100.000.000.000):
- Número de segmentos por spoke: ~12.722
- Total de segmentos: ~101.776
- Bytes AND economizados: 101.776 × 2 × 32.768 = **~6.3 GB de operações AND eliminadas**

Essa economia de ~6.3GB de operações de memória explica os ~9% de ganho observado
no benchmark a 100B.

### 9.6 Complexidade de Espaço

```
Espaço = O(√N + S)
       = O(√N)   (dominado pela lista de primos até √N)
```

| Componente | Tamanho |
|-----------|---------|
| Segmento (por thread) | 32 KB |
| Padrão PS3 | 1.001 bytes |
| Mega-tile {17,19,23} | 7.429 bytes |
| 16 tiles individuais | Σ P ≈ 1.002 bytes |
| Array de tratores | ~π(√N) × 16 bytes |
| **Total por thread** | **~41 KB + O(√N)** |

---

## 10. Comparação Estrutural com o Primesieve

### 10.1 O que é o Primesieve

O primesieve (Kim Walisch, github.com/kimwalisch/primesieve, licença BSD) é
considerado o crivo de Eratóstenes segmentado mais rápido do mundo. É o
benchmark de referência da comunidade de teoria dos números computacional.

### 10.2 Complexidade Assintótica

```
┌────────────────────────────────────────────────────────────┐
│  Primesieve:    O( N × ln(ln(N)) )     ← mesma classe     │
│  Wave Matrix:   O( N × ln(ln(N)) )     ← mesma classe     │
│                                                            │
│  Ambos são implementações do Crivo de Eratóstenes          │
│  segmentado com wheel mod 30. A diferença está nas         │
│  constantes multiplicativas, não na classe assintótica.    │
└────────────────────────────────────────────────────────────┘
```

### 10.3 Diferenças nas Constantes (Microarquitetura)

| Aspecto | Primesieve | Wave Matrix |
|---------|-----------|-------------|
| **Wheel** | mod 30 (8 spokes) | mod 30 (8 spokes) |
| **Segmento** | L1-sized (~32KB) | L1-sized (32KB) |
| **Pre-sieve** | Padrão combinado dos pequenos primos | PS3 {7,11,13} + mega-tile {17,19,23} |
| **Sieve loop** | Unrolled, SIMD-aware | Escalar (auto-vet. pelo GCC) |
| **Popcount** | `__builtin_popcountll` + AVX2 | `__builtin_popcountll` |
| **Bucket sieve** | Sim (primos > S) | Não (loop simples rk+=P) |
| **SIMD explícito** | AVX2 para AND e popcount | Não |
| **Paralelismo** | Segmentos em paralelo | Spokes em paralelo (OMP) |

### 10.4 Onde o Primesieve Ganha

**1. SIMD (AVX2/SSE2):**
O primesieve usa instruções SIMD que processam 32 bytes por ciclo no AND e no
popcount. O Wave Matrix faz o mesmo com loops escalares de 1 byte, dependendo
do auto-vectorizer do GCC. Diferença estimada: **2-4x** no throughput de
memória das camadas de tile+AND.

Referência: Muła, Kurz, Lemire, "Faster Population Counts Using AVX2
Instructions", arXiv:1611.07612, 2018.

**2. Bucket Sieve:**
Para primos p > S (que saltam segmentos inteiros), o primesieve usa uma
estrutura de bucket list que evita iterar sobre primos que não têm hits no
segmento atual. O Wave Matrix (na versão atual) percorre todos os tratores
a cada segmento, fazendo um `if (vk > khi) continue` — O(π(√N)) comparações
por segmento mesmo quando a maioria não contribui.

**3. Loop Unrolling:**
O primesieve desenrola manualmente os loops de sieving dos primos pequenos
(onde há muitos hits por segmento), minimizando o overhead de branch prediction.
O Wave Matrix delega isso ao compilador via `-O3`.

**4. Paralelismo por Segmento:**
O primesieve divide os segmentos entre threads, permitindo que cada thread
processe ranges não-contíguos de N. O Wave Matrix divide os 8 spokes entre
threads, limitando o paralelismo efetivo a 8 threads mesmo com mais cores
disponíveis.

### 10.5 Onde o Wave Matrix tem Potencial

**1. Mega-Tile (redução de passes):**
O conceito de pré-computar a interferência combinada de múltiplos primos em
um único padrão não está implementado no primesieve (que usa pre-sieve
apenas para os menores). Se o Wave Matrix implementar mega-tiles com SIMD,
o custo das camadas 2-3 cairia significativamente.

**2. Simplicidade de paralelismo:**
A decomposição em 8 spokes independentes é trivialmente paralela sem
sincronização. O primesieve precisa de coordenação entre threads para
segmentos adjacentes.

### 10.6 Tabela Resumo de Complexidade

| Métrica | Primesieve | Wave Matrix | Nota |
|---------|-----------|-------------|------|
| Tempo | O(N ln ln N) | O(N ln ln N) | Mesma classe |
| Espaço | O(√N) | O(√N) | Mesma classe |
| Constante tempo (empírica) | ~1.0x | ~1.49x | WM é 49% mais lento a 100B |
| Throughput (primos/s a 100B) | ~1.2 × 10⁹ | ~0.8 × 10⁹ | |
| Paralelismo máximo | #cores | 8 (spokes) | Primesieve escala melhor |
| SIMD | AVX2 explícito | Auto-vet. GCC | Primesieve ~3x vantagem |

### 10.7 Projeção: O que Falta para Fechar o Gap

Para o Wave Matrix atingir paridade com o primesieve, as seguintes otimizações
seriam necessárias (em ordem de impacto estimado):

1. **SIMD explícito nos tile+AND** → estimativa: -30% no tempo total
2. **Bucket sieve para primos > S** → estimativa: -10% na escala 100B+
3. **Paralelismo por segmento** (em vez de por spoke) → escalabilidade > 8 threads
4. **Loop unrolling nos primos médios** → estimativa: -5%

Combinadas, essas otimizações poderiam reduzir a razão de 1.49x para ~0.9-1.1x,
colocando o Wave Matrix na faixa de competição direta com o primesieve.

---

## 11. Resumo

O Wave Matrix Sieve representa uma evolução incremental mas mensurável sobre o
Spoke-Bit V7, alcançando **~9% de ganho na escala 100B** ao fundir padrões de
múltiplos primos em mega-tiles combinados. O conceito de tratar cada primo como
uma "linha de matriz" cujos padrões periódicos podem ser pré-multiplicados (AND)
abre caminho para otimizações futuras baseadas em SIMD e agrupamento dinâmico
adaptativo ao tamanho da cache.

Assintoticamente, o Wave Matrix pertence à mesma classe **O(N ln ln N)** do
primesieve e de todo crivo de Eratóstenes segmentado. A diferença de ~1.5x
observada nos benchmarks é inteiramente atribuível a constantes de implementação
(SIMD, bucket sieve, loop unrolling) — não a uma diferença algorítmica fundamental.
