# Métrica de Pesquisa: Fatoração RSA-4096

## O Alvo

Um número RSA-4096 é o produto de dois primos de ~2048 bits cada:

```
N ≈ 2^4096 ≈ 10^1233
```

Este é um número com **1233 dígitos decimais**. Para contexto, existem apenas ~10⁸⁰ átomos no universo observável.

---

## 1. Custo de uma Operação em Números Gigantes

Para números de 4096 bits, uma simples divisão **não é O(1)**. Cada operação de `N % d` custa:

| Algoritmo de Divisão | Custo por operação (word-ops) |
|---------------------|-------------------------------|
| Schoolbook          | O(n²) ≈ (4096/64)² = 4.096 |
| Karatsuba           | O(n^1.585) ≈ 1.200 |
| FFT (Harvey-Hoeven) | O(n log n) ≈ 800 |

Adotamos **~2¹² = 4.096 operações de 64 bits** por divisão/módulo (schoolbook, conservador).

Um processador moderno executa ~**10⁹ operações de 64 bits/segundo** (~2³⁰ ops/s).

---

## 2. Cálculo para Cada Método

### Parâmetros Fixos
```
N        = 2^4096
√N       = 2^2048
custo/op = 2^12 word-ops
CPU      = 2^30 word-ops/segundo
Idade do Universo = 4.3 × 10¹⁷ s ≈ 2^59 segundos
```

### 2.1 Naive (Trial Division: 2..√N)

```
Iterações = √N = 2^2048
Total ops = 2^2048 × 2^12 = 2^2060 word-ops
Tempo     = 2^2060 / 2^30 = 2^2030 segundos
          = 2^2030 / 2^59 = 2^1971 idades do universo
```

> **Expoente: 2030**

### 2.2 Wheel-6 (6k ± 1)

Testa 2 candidatos por bloco de 6 → fator 1/3:

```
Iterações = 2^2048 / 3 ≈ 2^2046.4
Tempo     = 2^2046.4 × 2^12 / 2^30 = 2^2028.4 segundos
          ≈ 2^1969 idades do universo
```

> **Expoente: 2028**
> Ganho vs Naive: **−2 no expoente** (4× mais rápido)

### 2.3 Wheel-30 (8 coprimos por bloco de 30)

Testa 8 candidatos por bloco de 30 → fator 8/30:

```
Iterações = 2^2048 × (8/30) ≈ 2^2046.1
Tempo     ≈ 2^2028.1 segundos
          ≈ 2^1969 idades do universo
```

> **Expoente: 2028**
> Ganho vs Naive: **−2** (mesma ordem que Wheel-6)

### 2.4 Diofantina Base 6

Assintoticamente equivalente a Wheel-6 (~√N/3), com redução prática de ~30%:

```
Iterações ≈ 2^2048 / 4.3 ≈ 2^2045.9
Tempo     ≈ 2^2027.9 segundos
```

> **Expoente: 2028**
> Ganho vs Naive: **−2** (melhoria nos decimais)

### 2.5 Diofantina Base 30 (Matrioska Completa)

~8 equações × √N/30 iterações cada, com classificação mod 30:

```
Iterações = 8 × 2^2048/30 ≈ 2^2048 / 3.75 ≈ 2^2046.1
Porém: classificação elimina ~25% dos candidatos
Efetivo  ≈ 2^2045.7
Tempo    ≈ 2^2027.7 segundos
```

> **Expoente: 2028**
> Ganho vs Naive: **−2** (com decimal melhor)

---

## 3. Comparação com o Estado da Arte

### 3.1 GNFS (General Number Field Sieve)

O melhor algoritmo clássico conhecido:

```
Complexidade = exp(c × (ln N)^(1/3) × (ln ln N)^(2/3))
onde c ≈ 1.923

Para N = 2^4096:
  ln N    = 4096 × ln 2 ≈ 2839
  ln ln N = ln(2839) ≈ 7.95
  
  expoente = 1.923 × 2839^(1/3) × 7.95^(2/3)
           = 1.923 × 14.16 × 3.99
           = 108.7
  
  Operações ≈ e^108.7 ≈ 2^156.8
  Tempo     = 2^156.8 / 2^30 = 2^126.8 segundos
            ≈ 2^68 idades do universo
```

> **Expoente: 127**

### 3.2 Algoritmo de Shor (Quântico)

```
Complexidade = O(n² log n log log n) onde n = 4096
             ≈ 4096² × 12 × 3.6 ≈ 7.2 × 10⁸ ≈ 2^30
Tempo        ≈ 1 segundo (com computador quântico suficiente)
```

> **Expoente: 0**

---

## 4. O Mapa da Pesquisa

```
Expoente (log₂ segundos)
│
│  2030 ████████████████████████████████████████████████  Naive
│  2028 ██████████████████████████████████████████████▓▓  Wheel-6 / Wheel-30
│  2028 ██████████████████████████████████████████████▒▒  Diofantina-6
│  2028 ██████████████████████████████████████████████░░  Diofantina-30 ← ESTAMOS AQUI
│       │
│       │  ← GAP DE 1901 ORDENS DE MAGNITUDE →
│       │
│   127 ██████▓                                          GNFS (estado da arte)
│       │
│       │  ← GAP DE 127 ORDENS →
│       │
│     0 ▏                                                Shor (quântico)
└──────────────────────────────────────────────────────
```

---

## 5. Definição da Métrica de Pesquisa

### A Métrica: **Expoente de Fatoração (E)**

```
E = log₂(tempo em segundos para fatorar N de b bits)
```

| Método | E (4096 bits) | Classe |
|--------|--------------|--------|
| Naive | 2030 | O(√N) — **Exponencial** |
| Wheel-6 | 2028 | O(√N) — Exponencial |
| Wheel-30 | 2028 | O(√N) — Exponencial |
| Diofantina-6 | 2028 | O(√N) — Exponencial |
| **Diofantina-30** | **2028** | **O(√N) — Exponencial** |
| GNFS | **127** | **L(1/3) — Sub-exponencial** |
| Shor | **0** | **O(n³) — Polinomial** |

### O Objetivo da Pesquisa

> **Reduzir o Expoente E de 2028 para abaixo de 200.**

Isso significa que a pesquisa precisa fazer a transição de:
- **Classe Exponencial** O(√N) = O(2^(b/2)) → E cresce linearmente com b
- Para **Classe Sub-exponencial** L(α) = exp(c × b^α × (ln b)^(1-α)) → E cresce sub-linearmente

### O que cada redução de 1 no expoente significa:

| Redução | Efeito |
|---------|--------|
| −1 | 2× mais rápido |
| −10 | 1.024× mais rápido |
| −20 | ~1.000.000× mais rápido |
| −100 | 10³⁰× mais rápido |
| −1901 | Alcançar o GNFS |

---

## 6. Caminhos Possíveis

### 6.1 Dentro da Classe O(√N) — Ganho Marginal (−1 a −10)

Otimizações como:
- Estender para Base 210 (primorial 2×3×5×7): 48 coprimos, stride 210
- Estender para Base 2310 (2×3×5×7×11): 480 coprimos, stride 2310
- Paralelismo massivo (GPU/FPGA)

**Limite teórico**: mesmo com roda infinita, o ganho máximo é fator constante. O expoente permanece ~2028.

### 6.2 Explorar Estrutura Algébrica — Ganho Potencial (−100 a −1000)

A Matrioska revela que os coeficientes $(C_{30}, C_6, C_2)$ de $p$ e $q$ geram o coeficiente de $N$ via expansão distributiva. Se existir uma forma de:
- Resolver o sistema distributivo via **eliminação gaussiana** sobre as bases primoriais
- Explorar **correlações entre os transbordamentos (carries)** entre bases
- Usar a **estrutura multiplicativa do grupo** (Z/30Z)* para restringir candidatos

Isso poderia potencialmente reduzir a complexidade para algo sub-exponencial.

### 6.3 Abordagem Híbrida com Crivo — O Caminho do GNFS

O GNFS funciona encontrando **relações algébricas** entre números suaves (smooth numbers) sobre uma base de fatores. A decomposição Matrioska poderia potencialmente:
- Gerar candidatos a relações mais eficientemente
- Usar a classificação mod-30 para pré-filtrar o crivo
- Combinar com lattice sieving usando as coordenadas primoriais

---

## 7. Scorecard da Pesquisa

Para cada avanço, registrar:

```
┌──────────────────────────────────────────────────────┐
│  SCORECARD — Fatoração RSA-4096                      │
├────────────────────┬──────────┬───────────────────────┤
│  Marco             │ Expoente │ Status                │
├────────────────────┼──────────┼───────────────────────┤
│  Naive             │   2030   │ ✅ Baseline           │
│  Wheel-6           │   2028   │ ✅ Implementado       │
│  Wheel-30          │   2028   │ ✅ Implementado       │
│  Diofantina-6      │   2028   │ ✅ Validado           │
│  Diofantina-30     │   2028   │ ✅ Validado (atual)   │
│  Base 210          │   2027   │ ⬜ Pendente           │
│  Base 2310         │   2027   │ ⬜ Pendente           │
│  Inversão Distrib. │    ???   │ ⬜ Pesquisa aberta    │
│  Híbrido + Crivo   │    ???   │ ⬜ Pesquisa aberta    │
│  GNFS (referência) │    127   │ 🎯 Meta intermediária │
│  Shor (referência)  │      0   │ 🏁 Meta final        │
└────────────────────┴──────────┴───────────────────────┘
```

> [!IMPORTANT]
> A transição crítica não está em melhorar constantes (−1, −2 no expoente), mas em **mudar a classe de complexidade**. A pesquisa Matrioska precisa encontrar uma forma de explorar a estrutura algébrica dos coeficientes primoriais para reduzir o expoente de crescimento em relação ao tamanho do número.
