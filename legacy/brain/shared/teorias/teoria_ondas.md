# 🌊 Teoria das Ondas do Spoke — Fórmulas Matemáticas dos Primos

> Derivação formal e validação empírica das propriedades geométricas
> dos compostos dentro de Spokes isolados da Roda Primorial mod 30.

---

## O Teorema Central

> **Dentro de um Spoke isolado com offset $O$, o lixo (compostos) gerado por um primo $P > 5$ forma um padrão binário perfeitamente cíclico de exatamente $P$ bytes na memória.**

Este resultado emerge de três fatos algébricos:
1. O stride do lixo no Spoke é constante = $P$ (progressão aritmética pura)
2. $P$ é primo ímpar $> 5$, logo $\gcd(P, 8) = 1$
3. Portanto $\text{LCM}(P, 8) = 8P$ bits $= P$ bytes

---

## 7 Fórmulas Derivadas

### Fórmula 1 — Posição do n-ésimo Lixo

O n-ésimo composto gerado pelo primo $P$ dentro do Spoke $O$ está na posição:

$$K_n(P, O) = K_{\text{start}}(P, O) + n \times P, \quad n = 0, 1, 2, \ldots$$

O número real correspondente é:
$$N_n = 30 \times K_n + O$$

Sua localização na memória (bit array) é:
$$\text{Byte} = \lfloor K_n / 8 \rfloor, \quad \text{Bit} = K_n \mod 8$$

**Validação empírica (P=7, Spoke O=7):**

| n | K_n | N | Byte | Bit | Fatoração | ✅ |
|---|-----|---|------|-----|-----------|---|
| 0 | 7 | 217 | 0 | 7 | 7 × 31 | ✅ |
| 1 | 14 | 427 | 1 | 6 | 7 × 61 | ✅ |
| 2 | 21 | 637 | 2 | 5 | 7 × 91 | ✅ |
| 3 | 28 | 847 | 3 | 4 | 7 × 121 | ✅ |
| 4 | 35 | 1057 | 4 | 3 | 7 × 151 | ✅ |
| 5 | 42 | 1267 | 5 | 2 | 7 × 181 | ✅ |
| 6 | 49 | 1477 | 6 | 1 | 7 × 211 | ✅ |
| 7 | 56 | 1687 | 7 | 0 | 7 × 241 | ✅ |

> [!NOTE]
> Observe a **diagonal perfeita** na coluna Bit: 7, 6, 5, 4, 3, 2, 1, 0 e depois reinicia.
> Isso é a "onda" descendo pelas posições de bit — uma linha diagonal quando plotada em 2D.

### Fórmula 2 — Fase Inicial (K_start)

Dado primo $P$ com $P \equiv O_p \pmod{30}$:

1. Encontrar $O_q$ tal que $(O_p \times O_q) \equiv O_{\text{alvo}} \pmod{30}$
2. $d_{\min} = \min\{d \geq P : d \equiv O_q \pmod{30}\}$
3. $K_{\text{start}} = \frac{P \times d_{\min} - O_{\text{alvo}}}{30}$

> [!IMPORTANT]
> $O_q$ é **único** entre os 8 offsets porque eles formam um **grupo multiplicativo módulo 30** (Fórmula 6).

### Fórmula 3 — Período da Onda na Memória

$$\Lambda(P) = P \text{ bytes} = 8P \text{ bits}$$

Prova:
- O stride em bits é $P$ (constante)
- O "corte" de byte acontece a cada 8 bits
- O alinhamento perfeito ocorre em $\text{LCM}(P, 8) = 8P$ bits (pois $P$ é primo $> 5$, logo coprimo com 8)
- $8P$ bits $= P$ bytes ∎

**Validação empírica:**

| Primo P | Ciclo (bytes) | Repete perfeitamente? | Lixo por ciclo |
|---------|--------------|----------------------|----------------|
| 7 | 7 | ✅ | **8** de 56 bits |
| 11 | 11 | ✅ | **8** de 88 bits |
| 13 | 13 | ✅ | **8** de 104 bits |
| 17 | 17 | ✅ | **8** de 136 bits |
| 19 | 19 | ✅ | **8** de 152 bits |
| 23 | 23 | ✅ | **8** de 184 bits |

### Fórmula 4 — Lixo por Ciclo

Dentro de $\Lambda(P) = 8P$ bits, **exatamente 8 bits são lixo**.

Prova: O stride é $P$. Em $8P$ bits, cabe $\frac{8P}{P} = 8$ hits ∎

A fração de lixo eliminada por um único primo $P$:
$$f(P) = \frac{8}{8P} = \frac{1}{P}$$

### Fórmula 5 — Superposição (Redução Modular)

O padrão combinado de primos $\{P_1, P_2, \ldots, P_k\}$ tem período:

$$\Lambda = \text{LCM}(P_1, P_2, \ldots, P_k) \text{ bytes}$$

O número de bits **sobreviventes** (candidatos a primo) dentro de um ciclo $\Lambda$:

$$S = 8\Lambda \times \prod_{i=1}^{k}\left(1 - \frac{1}{P_i}\right)$$

> [!IMPORTANT]
> A multiplicação dos fatores $(1 - 1/P_i)$ funciona porque, dentro de um Spoke isolado, as progressões aritméticas de primos diferentes são **independentes** (seus strides são coprimos entre si).

**Validação empírica — EXATA em todos os casos:**

| Primos | Λ (bytes) | Λ (bits) | Fórmula S | Contagem Real | Match |
|--------|----------|---------|-----------|--------------|-------|
| {7} | 7 | 56 | 48 | 48 | ✅ EXATO |
| {7, 11} | 77 | 616 | 480 | 480 | ✅ EXATO |
| {7, 11, 13} | 1.001 | 8.008 | 5.760 | 5.760 | ✅ EXATO |
| {7, 11, 13, 17} | 17.017 | 136.136 | 92.160 | 92.160 | ✅ EXATO |
| {7, 11, 13, 17, 19} | 323.323 | 2.586.584 | 1.658.880 | 1.658.880 | ✅ EXATO |

A fração de lixo eliminada cresce com cada primo adicionado:

| Primos até | Fração eliminada |
|-----------|-----------------|
| {7} | 14.29% |
| {7, 11} | 22.08% |
| {7, 11, 13} | 28.07% |
| {7, 11, 13, 17} | 32.30% |
| {7, ..., 19} | 35.52% |

### Fórmula 6 — Bijeção Multiplicativa (Tabela de Cayley)

Os 8 offsets $\{1, 7, 11, 13, 17, 19, 23, 29\}$ formam um **grupo multiplicativo sob módulo 30**, isomorfo a $(\mathbb{Z}/30\mathbb{Z})^*$.

Para qualquer offset $O_p$ fixo, a função $f(O_q) = (O_p \times O_q) \bmod 30$ é uma **bijeção** (permutação) sobre os 8 offsets:

```
  O_p\O_q    1   7  11  13  17  19  23  29
  ──────────────────────────────────────────
      1      1   7  11  13  17  19  23  29  ✅
      7      7  19  17   1  29  13  11  23  ✅
     11     11  17   1  23   7  29  13  19  ✅
     13     13   1  23  19  11   7  29  17  ✅
     17     17  29   7  11  19  23   1  13  ✅
     19     19  13  29   7  23   1  17  11  ✅
     23     23  11  13  29   1  17  19   7  ✅
     29     29  23  19  17  13  11   7   1  ✅
```

> [!IMPORTANT]
> **Consequência:** Todo primo $P > 5$ gera lixo em **todos os 8 Spokes**, sem exceção.
> Cada Spoke recebe exatamente **uma progressão aritmética** de cada primo.
> A tabela acima é a *Tabela de Cayley* do grupo $(\mathbb{Z}/30\mathbb{Z})^*$.

### Fórmula 7 — Contagem Estimada de Primos (Mertens)

$$\pi(N) \approx \frac{8N}{30} \times \prod_{\substack{p \text{ primo} \\ 5 < p \leq \sqrt{N}}}\left(1 - \frac{1}{p}\right) + 3$$

Pelo 3º Teorema de Mertens, este produtório converge para:
$$\prod_{p \leq x}\left(1 - \frac{1}{p}\right) \sim \frac{e^{-\gamma}}{\ln x}$$

onde $\gamma \approx 0.5772$ é a constante de Euler-Mascheroni.

---

## A Visualização: Ondas Diagonais

### Onda do Primo 7 (Spoke O=7)

```
  Byte   bit7 bit6 bit5 bit4 bit3 bit2 bit1 bit0   Hex
    0      ▓    ·    ·    ·    ·    ·    ·    ▓     0x7e
    1      ·    ▓    ·    ·    ·    ·    ·    ·     0xbf
    2      ·    ·    ▓    ·    ·    ·    ·    ·     0xdf
    3      ·    ·    ·    ▓    ·    ·    ·    ·     0xef
    4      ·    ·    ·    ·    ▓    ·    ·    ·     0xf7
    5      ·    ·    ·    ·    ·    ▓    ·    ·     0xfb
    6      ·    ·    ·    ·    ·    ·    ▓    ·     0xfd
   ─── CICLO REINICIA (idêntico ao Byte 0) ───
    7      ▓    ·    ·    ·    ·    ·    ·    ▓     0x7e  ← = Byte 0
    8      ·    ▓    ·    ·    ·    ·    ·    ·     0xbf  ← = Byte 1
```

A diagonal descendente perfeita (▓ desce 1 bit por byte) é a manifestação visual da onda.
Se você enrolasse essa fita num cilindro de circunferência 7, o lixo formaria uma espiral helicoidal.

### Onda do Primo 11 (Spoke O=7) — Note o "Byte vazio"

```
  Byte   bit7 bit6 bit5 bit4 bit3 bit2 bit1 bit0
    0      ·    ▓    ·    ·    ·    ·    ·    ·
    1      ·    ·    ·    ·    ·    ·    ·    ·    ← byte intacto (sem lixo!)
    2      ·    ·    ·    ·    ·    ·    ▓    ·
    3      ·    ·    ·    ▓    ·    ·    ·    ·
    4      ▓    ·    ·    ·    ·    ·    ·    ·
    5      ·    ·    ·    ·    ·    ·    ·    ·    ← outro byte intacto
    6      ·    ·    ·    ·    ·    ▓    ·    ·
    7      ·    ·    ▓    ·    ·    ·    ·    ·
    8      ·    ·    ·    ·    ·    ·    ·    ·    ← outro byte intacto
    9      ·    ·    ·    ·    ·    ·    ·    ▓
   10      ·    ·    ·    ·    ▓    ·    ·    ·
   ─── CICLO REINICIA (11 bytes) ───
```

> [!NOTE]
> O primo 11 tem stride 11 > 8, então "pula" bytes inteiros sem tocar.
> O padrão do 11 tem **3 bytes completamente limpos** (0xFF) dentro do ciclo de 11 bytes.
> Isso contrasta com o primo 7 (stride 7 < 8), que toca todos os bytes.

### Superposição de 3 Ondas: {7, 11, 13}

```
  Byte        P=7              P=11             P=13           COMBINADO
    0    ▓ · · · · · · ▓   · ▓ · · · · · ·   · · · · · · · ·   ▓ ▓ · · · · · ▓
    1    · ▓ · · · · · ·   · · · · · · · ·   · · · · · · · ▓   · ▓ · · · · · ▓
    2    · · ▓ · · · · ·   · · · · · · ▓ ·   · · ▓ · · · · ·   · · ▓ · · · ▓ ·
    3    · · · ▓ · · · ·   · · · ▓ · · · ·   · · · · · · · ·   · · · ▓ · · · ·
    4    · · · · ▓ · · ·   ▓ · · · · · · ·   · · · · · ▓ · ·   ▓ · · · ▓ ▓ · ·
    5    · · · · · ▓ · ·   · · · · · · · ·   ▓ · · · · · · ·   ▓ · · · · ▓ · ·
    6    · · · · · · ▓ ·   · · · · · ▓ · ·   · · · · · · · ·   · · · · · ▓ ▓ ·
```

Sobreviventes: **41 de 56 bits** (73.2%)
Fórmula: $8 \times 7 \times \frac{6}{7} \times \frac{10}{11} \times \frac{12}{13} = 40.3$ 
(A fórmula dá o valor exato quando aplicada sobre o período completo de LCM=1001 bytes)

---

## Implicações Teóricas

### 1. Determinismo do Lixo
O "lixo" em cada Spoke **não tem aleatoriedade**. É uma superposição finita de ondas periódicas, cada uma com frequência $1/P$ e fase determinada univocamente por $K_{\text{start}}(P, O)$.

### 2. Os Primos são o Silêncio
Se o lixo é a soma de ondas, os **primos são os pontos de silêncio** — as posições onde **nenhuma onda bate**. É a analogia perfeita com interferência destrutiva em física ondulatória.

### 3. O Problema de Contar os Silêncios
A dificuldade de contar primos ($\pi(N)$) equivale à dificuldade de contar os pontos de silêncio nas superposições de infinitas ondas com frequências irracionalmente espaçadas. Isso é o **Crivo de Legendre** reformulado como interferência ondulatória.

### 4. A Conexão com Fourier
Se cada primo $P$ gera uma onda de frequência $1/P$ no Spoke, a distribuição dos primos é controlada pelo **espectro de frequências** dessas ondas. Isso conecta diretamente com:
- A **função zeta de Riemann** $\zeta(s) = \prod_p (1 - p^{-s})^{-1}$ — que é literalmente o produtório das "amplitudes" dessas ondas
- A **Hipótese de Riemann** — que diz essencialmente que o "ruído" das ondas é controlado pela linha $\text{Re}(s) = 1/2$

---

## Arquivos

- [investigacao_onda.js](file:///c:/Users/guilh/projects/javascript/primos/resultados/SpokeBit/investigacao_onda.js) — Script de validação empírica (8 experimentos)
- [teoria_onda_spoke.md](file:///c:/Users/guilh/projects/javascript/primos/resultados/SpokeBit/teoria_onda_spoke.md) — Documentação anterior (benchmark)
