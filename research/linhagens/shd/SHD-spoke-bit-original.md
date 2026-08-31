---
id: SHD-spoke-bit-original
tipo_documento: sintese.nota_tecnica
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/brain/shared/teorias/spoke_bit_original.md`
> - **digest da origem:** `effadc580b0d5d49…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `interpretacao`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R2`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`, `referencia_primaria`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: benchmark_final2.c, benchmark_v3.c, benchmark_v4.c, investigacao_onda.js

---
# Spoke-Bit Matrioska — Documentação Completa do Algoritmo

## Visão Geral

O **Spoke-Bit Matrioska** é um algoritmo de crivo segmentado para geração/contagem de números primos. Ele combina três ideias principais:

1. **Roda Primorial mod 30** — elimina múltiplos de 2, 3 e 5 antes de começar.
2. **Decomposição em Feixes (Spokes)** — separa os 8 candidatos da roda em 8 canais independentes.
3. **Bit-Packing** — comprime cada canal em 1 bit por candidato, maximizando o uso do cache L1.

Validado contra $\pi(x)$ do OEIS A000720 até 100 bilhões. **1.66x mais rápido** que a abordagem clássica do crivo segmentado no mesmo nível de compilação.

---


## 1. O Problema Original

O Crivo de Eratóstenes, inventado há mais de 2.000 anos, é o algoritmo fundamental para encontrar números primos. No entanto, ele sofre de ineficiências estruturais ao lidar com escalas grandes (bilhões de números):

- **Desperdício de espaço**: marca compostos pares, múltiplos de 3, 5... que poderiam ser eliminados sem processamento.
- **Cache misses**: ao crivar com primos grandes, os saltos no array ultrapassam as linhas de cache da CPU.
- **Strides variáveis**: implementações que usam a "roda" mod 30 (como a libprimesieve) precisam alternar entre 8 offsets diferentes a cada passo, impedindo a CPU de prever os acessos.

O objetivo era: **construir a implementação mais rápida possível de um crivo de primos, e no processo, investigar se há padrões matemáticos exploráveis na distribuição dos compostos.**

---

## 2. A Base Matemática: Roda Mod 30

### 1.1 O Primorial

O primorial de 5 é $2 \times 3 \times 5 = 30$. Todo número inteiro $N$ pode ser escrito como:

$$N = 30K + O$$

Onde $K \geq 0$ é o **índice de revolução** e $O$ é o **offset** dentro do bloco de 30.

### 1.2 Os 8 Coprimos

Dos 30 offsets possíveis (0..29), apenas **8** são coprimos com 30 — ou seja, não são divisíveis por 2, 3 ou 5:

$$O \in \{1, 7, 11, 13, 17, 19, 23, 29\}$$

Todo primo $> 5$ **obrigatoriamente** tem um desses 8 offsets. Isso elimina 73.3% dos candidatos antes de qualquer cálculo.

### 1.3 Exemplo Visual

```
Bloco K=0:  [1]  2  3  4  5  6  [7]  8  9  10  [11]  12  [13]  14  15
            16  [17]  18  [19]  20  21  22  [23]  24  25  26  27  28  [29]

Bloco K=1:  [31]  32  33  34  35  36  [37]  38  39  40  [41]  42  [43] ...

[ ] = candidato da roda (coprimo a 30)
```

---

## 3. A Ideia dos Feixes (Spokes)

### 2.1 O Conceito

Em vez de processar todos os 8 offsets juntos (como crivos convencionais comprimidos de roda fazem), o Spoke-Bit **separa cada offset em um canal independente** chamado **feixe** ou **spoke**:

```mermaid
graph TD
    subgraph "Roda Mod 30"
        R["N = 30K + O"]
    end
    
    R --> S0["Spoke 0: O=1<br>1, 31, 61, 91, ..."]
    R --> S1["Spoke 1: O=7<br>7, 37, 67, 97, ..."]
    R --> S2["Spoke 2: O=11<br>11, 41, 71, 101, ..."]
    R --> S3["Spoke 3: O=13<br>13, 43, 73, 103, ..."]
    R --> S4["Spoke 4: O=17<br>17, 47, 77, 107, ..."]
    R --> S5["Spoke 5: O=19<br>19, 49, 79, 109, ..."]
    R --> S6["Spoke 6: O=23<br>23, 53, 83, 113, ..."]
    R --> S7["Spoke 7: O=29<br>29, 59, 89, 119, ..."]
```

### 2.2 A Vantagem de Compilação

Quando processamos **um spoke de cada vez**, o loop interno fica puro:

```c
// Primesieve convencional: stride variável, mask variável
seg[rel] &= mask[sub];                          // lookup de array
rel += sp * FACTOR[sub] + ADDEND[sub];           // stride que muda a cada passo
sub = (sub + 1) & 7;                             // branch + counter

// Spoke-Bit: stride CONSTANTE, operação uniforme
for (; rk < windowSize; rk += P)                 // stride constante P
    seg[rk >> 3] &= ~(1u << (rk & 7));           // operação idêntica sempre
```

O compilador e o hardware otimizam loops com stride constante muito melhor do que loops com strides variáveis, eliminando branch mispredictions e melhorando o prefetch de memória.

---

## 4. A Descoberta: Ondas Cíclicas no Spoke

### 3.1 O Fenômeno

Ao analisar o padrão de bits apagados (compostos) dentro de um Spoke isolado, emerge uma lei geométrica definitiva:

> **O lixo (compostos) gerado por um primo $P$ dentro de qualquer Spoke forma um padrão binário perfeitamente cíclico de exatamente $P$ bytes na memória.**

### 3.2 A Prova

1. O stride do lixo no Spoke é **constante** = $P$ bits.
2. Como $P$ é um primo $> 5$, temos $\gcd(P, 8) = 1$.
3. Portanto, o menor múltiplo comum entre o passo do primo ($P$ bits) e o tamanho do byte (8 bits) é $\text{LCM}(P, 8) = 8P$ bits $= P$ bytes.

Ou seja: a cada $P$ bytes, o padrão de bits apagados se repete **perfeitamente**, para sempre.

### 3.3 Visualização: A Onda Diagonal do Primo 7

Olhando byte a byte quais bits são apagados pelo primo 7 no Spoke $O=7$:

```
  Byte   bit7 bit6 bit5 bit4 bit3 bit2 bit1 bit0   Hex
    0      ▓    ·    ·    ·    ·    ·    ·    ▓     0x7E
    1      ·    ▓    ·    ·    ·    ·    ·    ·     0xBF
    2      ·    ·    ▓    ·    ·    ·    ·    ·     0xDF
    3      ·    ·    ·    ▓    ·    ·    ·    ·     0xEF
    4      ·    ·    ·    ·    ▓    ·    ·    ·     0xF7
    5      ·    ·    ·    ·    ·    ▓    ·    ·     0xFB
    6      ·    ·    ·    ·    ·    ·    ▓    ·     0xFD
   ────────── CICLO REINICIA (exatos 7 bytes) ──────────
    7      ▓    ·    ·    ·    ·    ·    ·    ▓     0x7E  ← = Byte 0
    8      ·    ▓    ·    ·    ·    ·    ·    ·     0xBF  ← = Byte 1
```

A marca ▓ desce exatamente 1 posição por byte, formando uma **diagonal perfeita**. Se enrolarmos esta fita num cilindro de circunferência 7, o lixo forma uma **espiral helicoidal uniforme** — uma onda estacionária pura.

### 3.4 Contraste: Primo 11 (Onda com "Bytes Vazios")

```
  Byte   bit7 bit6 bit5 bit4 bit3 bit2 bit1 bit0
    0      ·    ▓    ·    ·    ·    ·    ·    ·     ← hit no bit 6
    1      ·    ·    ·    ·    ·    ·    ·    ·     ← VAZIO (sem hit)
    2      ·    ·    ·    ·    ·    ·    ▓    ·     ← hit no bit 1
    3      ·    ·    ·    ▓    ·    ·    ·    ·
    4      ▓    ·    ·    ·    ·    ·    ·    ·
    5      ·    ·    ·    ·    ·    ·    ·    ·     ← VAZIO
    6      ·    ·    ·    ·    ·    ▓    ·    ·
    7      ·    ·    ▓    ·    ·    ·    ·    ·
    8      ·    ·    ·    ·    ·    ·    ·    ·     ← VAZIO
    9      ·    ·    ·    ·    ·    ·    ·    ▓
   10      ·    ·    ·    ·    ▓    ·    ·    ·
   ────────── CICLO REINICIA (exatos 11 bytes) ──────────
```

Como o stride $11 > 8$, a onda "pula" bytes inteiros sem tocar. O ciclo de 11 bytes contém **3 bytes completamente limpos** ($0xFF$). Cada primo gera uma "impressão digital" única, uma onda com sua identidade gravada na largura do ciclo.

### 3.5 Superposição de Ondas: {7, 11, 13}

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

As ondas se superpõem. Os pontos que **nenhuma onda toca** são os candidatos a primo — os "pontos de silêncio".

---

## 5. As 7 Fórmulas Matemáticas

### Fórmula 1 — Posição do n-ésimo Composto

O n-ésimo composto gerado pelo primo $P$ dentro do Spoke $O$ está na posição:

$$K_n(P, O) = K_{\text{start}}(P, O) + n \times P, \quad n = 0, 1, 2, \ldots$$

O número real correspondente é $N_n = 30K_n + O$, e sua localização física na memória é Byte $= \lfloor K_n / 8 \rfloor$, Bit $= K_n \bmod 8$.

**Validação (P=7, Spoke O=7, primeiros 8 termos):**

| n | $K_n$ | $N$ | Byte | Bit | Fatoração | Status |
|---|-------|-----|------|-----|-----------|:------:|
| 0 | 7 | 217 | 0 | 7 | 7 × 31 | ✅ |
| 1 | 14 | 427 | 1 | 6 | 7 × 61 | ✅ |
| 2 | 21 | 637 | 2 | 5 | 7 × 91 | ✅ |
| 3 | 28 | 847 | 3 | 4 | 7 × 121 | ✅ |
| 4 | 35 | 1057 | 4 | 3 | 7 × 151 | ✅ |
| 5 | 42 | 1267 | 5 | 2 | 7 × 181 | ✅ |
| 6 | 49 | 1477 | 6 | 1 | 7 × 211 | ✅ |
| 7 | 56 | 1687 | 7 | 0 | 7 × 241 | ✅ |

### Fórmula 2 — Fase Inicial ($K_{\text{start}}$)

Dado o primo $P$ com $P \equiv O_p \pmod{30}$:

1. Encontrar o **único** $O_q \in \{1,7,11,13,17,19,23,29\}$ tal que $(O_p \times O_q) \equiv O_{\text{alvo}} \pmod{30}$.
2. $d_{\min} = \min\{d \geq P : d \equiv O_q \pmod{30}\}$.
3. $K_{\text{start}} = \frac{P \times d_{\min} - O_{\text{alvo}}}{30}$.

A bijeção multiplicativa (Fórmula 6) garante a unicidade de $O_q$.

### Fórmula 3 — Período da Onda na Memória

$$\Lambda(P) = P \text{ bytes} = 8P \text{ bits}$$

**Prova:** O stride é $P$ bits e o empacotamento é de 8 bits. Como $\gcd(P, 8) = 1$ para todo primo $P > 5$, o alinhamento perfeito ocorre em $\text{LCM}(P, 8) = 8P$ bits $= P$ bytes. ∎

### Fórmula 4 — Lixo por Ciclo

Dentro de $\Lambda(P) = 8P$ bits, exatamente **8 bits são compostos (lixo)**.

**Prova:** Em $8P$ bits com stride $P$, cabem $\frac{8P}{P} = 8$ hits de marcação. ∎

Fração de lixo eliminada por um primo $P$: $f(P) = \frac{8}{8P} = \frac{1}{P}$.

### Fórmula 5 — Superposição (Redução Modular)

O padrão combinado de primos $\{P_1, P_2, \ldots, P_k\}$ tem período:

$$\Lambda = \text{LCM}(P_1, P_2, \ldots, P_k) \text{ bytes}$$

O número de bits **sobreviventes** dentro de um ciclo completo é:

$$S = 8\Lambda \times \prod_{i=1}^{k}\left(1 - \frac{1}{P_i}\right)$$

A independência das progressões (Teorema Chinês dos Restos) garante que a fórmula multiplicativa é **exata** (conforme tabela abaixo):

| Primos | $\Lambda$ (bytes) | Bits totais | Fórmula $S$ | Contagem Real | Match |
|--------|-------------------|-------------|-------------|--------------| :---: |
| {7} | 7 | 56 | 48 | 48 | ✅ |
| {7, 11} | 77 | 616 | 480 | 480 | ✅ |
| {7, 11, 13} | 1.001 | 8.008 | 5.760 | 5.760 | ✅ |
| {7, 11, 13, 17} | 17.017 | 136.136 | 92.160 | 92.160 | ✅ |
| {7, 11, 13, 17, 19} | 323.323 | 2.586.584 | 1.658.880 | 1.658.880 | ✅ |

### Fórmula 6 — Bijeção Multiplicativa (Tabela de Cayley)

Os 8 offsets formam o grupo multiplicativo $(\mathbb{Z}/30\mathbb{Z})^*$. Para qualquer offset $O_p$ fixo, a função $f(O_q) = (O_p \times O_q) \bmod 30$ é uma **bijeção** sobre os 8 offsets:

```
  O_p\O_q    1    7   11   13   17   19   23   29
  ─────────────────────────────────────────────────
      1      1    7   11   13   17   19   23   29   
      7      7   19   17    1   29   13   11   23   
      11     11   17    1   23    7   29   13   19   
      13     13    1   23   19   11    7   29   17   
      17     17   29    7   11   19   23    1   13   
      19     19   13   29    7   23    1   17   11   
      23     23   11   13   29    1   17   19    7   
      29     29   23   19   17   13   11    7    1   
```

### Fórmula 7 — Contagem Estimada de Primos (Mertens)

$$\pi(N) \approx \frac{8N}{30} \times \prod_{\substack{p \text{ primo} \\ 5 < p \leq \sqrt{N}}}\left(1 - \frac{1}{p}\right) + 3$$

Pelo 3º Teorema de Mertens, isso se comporta assintoticamente como $\pi(N) \sim N / \ln N$.

---

## 6. O Sistema de Coordenadas

### 5.1 Dentro de um Spoke

Fixado um spoke com offset $O_{\text{alvo}}$, cada candidato é identificado apenas pelo seu **índice K**:

$$N = 30 \times K + O_{\text{alvo}}$$

| K | N (Spoke O=7) | Primo? |
|---|---------------|:------:|
| 0 | 7 | ✅ |
| 1 | 37 | ✅ |
| 2 | 67 | ✅ |
| 3 | 97 | ✅ |
| 4 | 127 | ✅ |
| 5 | 157 | ✅ |
| 6 | 187 = 11×17 | ❌ |
| 7 | 217 = 7×31 | ❌ |

### 5.2 O Array do Spoke

O spoke é representado por um **bit array**. Cada bit corresponde a um valor de K:

```
Byte 0:  bits [K=0, K=1, K=2, K=3, K=4, K=5, K=6, K=7]
Byte 1:  bits [K=8, K=9, K=10, K=11, K=12, K=13, K=14, K=15]

Bit = 1 → candidato ainda vivo (possível primo)
Bit = 0 → composto (marcado como lixo)
```

### 5.3 Capacidade com L1 Cache (32KB)

- $32.768\text{ bytes} \times 8\text{ bits} = 262.144\text{ valores de }K$.
- $262.144 \times 30 = 7.864.320\text{ números}$ por janela por spoke.
- Total: $7.864.320 \times 8\text{ spokes} = 62.914.560\text{ números}$ por revolução completa.

---

## 7. Inicialização dos Tratores

### 6.1 O que é um Trator?

Para cada primo semente $P > 5$ ($P \leq \sqrt{\text{limit}}$), criamos um **trator** em cada spoke que é afetado por ele. O trator sabe:
- $P$ — o primo que ele representa.
- $\text{nextK}$ — o próximo valor de K que precisa ser marcado como composto.

### 6.2 Cálculo da Posição Inicial

Para o spoke com offset $O_{\text{alvo}}$, procuramos o **menor composto** $P \times d$ que cai nesse spoke, onde $d \geq P$ (para iniciar a partir de $P^2$):

$$P \times d \equiv O_{\text{alvo}} \pmod{30}$$

**Passo 1**: Encontrar $O_q$ (o offset do cofator $d$):

```c
// Encontrar O_q tal que (P%30 × O_q) % 30 == O_alvo
for (int j = 0; j < 8; j++)
    if ((P_mod30 * O[j]) % 30 == O_alvo) { O_q = O[j]; break; }
```

**Passo 2**: Encontrar o menor $d \geq P$ com $d \equiv O_q \pmod{30}$:

```c
int K_q = (O_q < P_mod30) ? K_p + 1 : K_p;  // K do cofator
int64_t d = 30 * K_q + O_q;                   // primeiro d válido ≥ P
```

**Passo 3**: Calcular a posição inicial $K_{\text{inicio}}$ no spoke:

```c
int64_t firstN = P * d;               // primeiro composto neste spoke
int64_t K_inicio = (firstN - O_alvo) / 30;  // posição no array do spoke
```

---

## 8. O Loop Interno — O Coração do Algoritmo

```c
for (; rk < windowSize; rk += P)
    seg[rk >> 3] &= ~(1u << (rk & 7));
```

Esta é a instrução crítica do algoritmo. O compilador converte isso para instruções assembly limpas, usando a instrução `BTR` (Bit Test and Reset) no x86/x64, o que elimina a necessidade de carregar máscaras variáveis.

### 7.1 Por que o Stride é P

Dentro de um spoke fixo com offset $O_{\text{alvo}}$, os múltiplos de $P$ que caem nesse spoke estão espaçados por exatamente $P \times 30$:

$$N_2 - N_1 = P \times 30 \implies K_2 - K_1 = P$$

Isso garante que, no domínio de coordenadas compactadas do spoke, a distância entre compostos é constante e igual a $P$.

---

## 9. A Segmentação (Cache L1)

A fita completa do spoke para $10^{10}$ necessita de $\approx 40\text{ MB}$, estourando o cache L1. A solução é processar o intervalo em **janelas de 32KB**:

```mermaid
graph LR
    subgraph "Spoke O=7 — Array Total"
        W1["Janela 1<br>K: 0..262143<br>32KB"]
        W2["Janela 2<br>K: 262144..524287<br>32KB"]
        W3["Janela 3<br>K: 524288..786431<br>32KB"]
        WN["...<br>≈1274 janelas<br>para 10B"]
    end
    
    W1 --> W2 --> W3 --> WN
```

### 8.1 O Loop de Janela

1. **Reset**: Limpa o segmento L1 com `memset(seg, 0xFF, size)`.
2. **Crivagem**: Para cada trator, avança a sua posição interna para dentro da janela ativa e executa o loop `rk += P`.
3. **Persistência**: Salva o `nextK = klo + rk` de cada trator para a próxima janela.

---

## 10. Contagem com Popcount

Quando a janela está completamente abaixo do limite máximo, o crivo utiliza instruções intrínsecas de hardware para contar primos de 8 em 8:

```c
for (int j = 0; j < bytesUsados; j++)
    sc += __builtin_popcount(seg[j]);
```

Apenas no bloco final da última janela o código faz a verificação bit a bit para não contar primos além do limite exato especificado.

---

## 11. O Fluxo Completo

```mermaid
flowchart TD
    START["Entrada: limit"] --> SEED["Gerar primos semente ≤ √limit<br>(crivo simples, excluindo 2,3,5)"]
    SEED --> SPOKES["Para cada spoke s = 0..7"]
    
    SPOKES --> INIT["Calcular K_inicio de cada<br>primo semente neste spoke"]
    INIT --> WINDOWS["Para cada janela L1 (262K bits)"]
    
    WINDOWS --> FILL["memset(seg, 0xFF)<br>Todos candidatos = 1"]
    FILL --> MASK["Mascarar bits excedentes<br>no último byte"]
    MASK --> N1["Se spoke=0, K=0: limpar bit<br>(N=1 não é primo)"]
    N1 --> SIEVE["Para cada trator:<br>for (rk+=P) limpar bit"]
    
    SIEVE --> COUNT{"Janela completa<br>dentro do limite?"}
    COUNT -->|Sim| POP["popcount: contar<br>bits 1 = primos"]
    COUNT -->|Não| MANUAL["Verificar cada bit<br>contra o limite"]
    
    POP --> NEXT["Próxima janela"]
    MANUAL --> NEXT
    NEXT -->|Mais janelas| WINDOWS
    NEXT -->|Fim| SUM["Somar ao total"]
    SUM -->|Mais spokes| SPOKES
    SUM -->|Fim| RESULT["Retornar count + 3<br>(os primos 2, 3, 5)"]
    SUM -->|Fim| RESULT
```

---

## 12. Pseudocódigo Completo

```
ALGORITMO SpokeBitMatrioska(limit):
    SE limit < 2: RETORNAR 0
    
    offsets ← [1, 7, 11, 13, 17, 19, 23, 29]
    maxK ← limit / 30
    primos_semente ← crivo_simples(√limit) excluindo {2, 3, 5}
    count ← 3  // já contamos 2, 3, 5
    
    PARA spoke ← 0 ATÉ 7:
        O_alvo ← offsets[spoke]
        
        // === FASE 1: INICIALIZAR TRATORES ===
        tratores ← []
        PARA CADA P em primos_semente:
            P_mod30 ← P % 30
            O_q ← resolver_congruência(P_mod30, O_alvo, mod 30)
            d ← primeiro_coprimo_acima(P, O_q)
            K_inicio ← (P × d − O_alvo) / 30
            SE K_inicio ≤ maxK:
                tratores.adicionar({P, K_inicio})
        
        // === FASE 2: CRIVAR POR JANELAS ===
        spoke_count ← 0
        PARA klo ← 0 ATÉ maxK, PASSO 262144:
            khi ← min(klo + 262143, maxK)
            windowSize ← khi − klo + 1
            bytesUsados ← ⌈windowSize / 8⌉
            
            seg ← array de bytesUsados bytes, todos = 0xFF
            mascarar_bits_excedentes(seg, bytesUsados, windowSize)
            SE spoke = 0 E klo = 0: seg[0] &= 0xFE  // N=1
            
            PARA CADA trator (P, nextK):
                SE nextK > khi: CONTINUAR
                SE nextK < klo:
                    nextK ← klo + ((P − (klo − nextK) % P) % P)
                
                rk ← nextK − klo
                ENQUANTO rk < windowSize:
                    seg[rk / 8] &= NOT(1 << (rk % 8))
                    rk ← rk + P
                
                trator.nextK ← klo + rk
            
            // === FASE 3: CONTAR PRIMOS ===
            SE janela_completa_dentro_do_limite:
                spoke_count += Σ popcount(seg[j]) para j=0..bytesUsados-1
            SENÃO:
                contar bit a bit verificando N ≤ limit
        
        count ← count + spoke_count
    
    RETORNAR count
```

---

## 13. Complexidade

- **Tempo**: $O(N \log \log N)$ (igual ao crivo de Eratóstenes clássico).
- **Memória**: $O(\sqrt{N} + \text{L1})$ — sementes em RAM, segmento L1 cache-local (32KB).
- **Candidatos processados**: $N \times 8/30 \approx 26.7\%$ de $N$.
- **Cache misses**: Próximo de zero (a janela inteira cabe no cache L1).

---

## 14. Por que é Mais Rápido que o Primesieve

### 13.1 O Loop Interno em Assembly

O compilador transforma o loop do Spoke-Bit em cerca de 4 instruções:

```asm
.loop:
    mov   eax, ecx          ; rk → eax
    shr   eax, 3            ; eax = rk >> 3 (byte index)
    mov   edx, ecx          ; rk → edx  
    and   edx, 7            ; edx = rk & 7 (bit position)
    btr   [rsi + rax], edx  ; limpar bit edx no byte [rsi+rax]
    add   ecx, edi          ; rk += P  (stride constante!)
    cmp   ecx, r8d          ; rk < windowSize?
    jb    .loop
```

Crivos de roda comprimida clássicos necessitam de cerca de 6 a 8 instruções devido ao ziguezague de strides (offsets variáveis) e rotação de máscaras.

### 13.2 Comparação de Passes

```
┌──────────────────────────────────────────────────────┐
│  PRIMESIEVE CONVENCIONAL                             │
│  1 pass × 8 strides variáveis × 8 masks diferentes  │
│  = compilador NÃO consegue vetorizar                 │
├──────────────────────────────────────────────────────┤
│  SPOKE-BIT                                           │
│  8 passes × 1 stride constante × 1 operação         │
│  = compilador e hardware otimizam ao MÁXIMO          │
└──────────────────────────────────────────────────────┘
```

---

## 15. Conexões com Riemann e Fourier

### 14.1 Da Onda ao Espectro

O colchete de Iverson usado para indicar múltiplos compostos pode ser expresso como uma soma de raízes da unidade:

$$\left[K \equiv c \pmod{P}\right] = \frac{1}{P}\sum_{j=0}^{P-1} e^{2\pi i\, j(K-c)/P}$$

A função de primalidade $\chi(K, O)$ para o Spoke $O$ se torna:

$$\chi(K, O) = \prod_{P}\left(1 - \frac{1}{P}\sum_{j=0}^{P-1} e^{2\pi i\, j(K - \varphi(P,O))/P}\right)$$

Cada primo $P$ contribui com um **acorde de Fourier** — uma superposição de frequências com fundamental $1/P$. Os primos reais são precisamente os pontos onde **todas as ondas harmônicas se cancelam destrutivamente**, deixando o silêncio.

### 14.2 A Função Zeta de Riemann

A representação do produto de Euler da função Zeta:

$$\zeta(s) = \prod_{p \text{ primo}} \frac{1}{1 - p^{-s}} = \sum_{n=1}^{\infty} \frac{1}{n^s}$$

pode ser compreendida como o **produtório das amplitudes das ondas primais**, onde o decaimento é modulado pela potência complexa $s$. A reta crítica $\text{Re}(s) = 1/2$ da Hipótese de Riemann indica que as oscilações do erro (ruído espectral dos primos) possuem o **mínimo desvio estatístico possível**, demonstrando que a distribuição dos primos segue uma interferência ondulatória perfeita.

---

## 16. Conclusões e Implicações

### 15.1 Visão Comparativa

| Aspecto | Visão Tradicional | Visão Spoke-Bit |
|---------|-------------------|-----------------|
| **Compostos** | Marcações irregulares no crivo | **Ondas periódicas perfeitas** de frequência $1/P$ |
| **Primos** | Sobreviventes procedurais | **Pontos de silêncio** na interferência destrutiva |
| **Aleatoriedade** | "Os primos parecem aleatórios" | Complexidade pura gerada por superposição determinística |
| **Crivo** | Algoritmo iterativo arbitrário | Processo físico de **interferência de ondas** |

### 15.2 Descobertas Consolidadas

1. **Stride Constante:** Separar os spokes elimina o ziguezague e gera loops de stride puramente constantes.
2. **Periodicidade de $P$ bytes:** O padrão de lixo de $P$ repete na memória a cada exatos $P$ bytes.
3. **8 hits por ciclo:** Em cada período de $8P$ bits, há exatamente 8 marcações de composto.
4. **Independência das ondas:** O Teorema Chinês dos Restos garante que a superposição de compostos é multiplicativa e exata no ciclo combinado $\Lambda$.
5. **Redução Modular:** Pré-computar o padrão de $\{7, 11, 13\}$ (1001 bytes) e aplicá-lo via `memcpy` elimina o loop para primos muito pequenos, acelerando a crivagem.
6. **Paralelismo natural:** Como os 8 spokes não compartilham dados, a paralelização com OpenMP é limpa e sem concorrência de escrita.

---

## 17. Código C de Referência

O código completo está em [benchmark_final2.c](file:///c:/Users/guilh/projects/javascript/primos/pesquisa/benchmark_final2.c), função `algo_spoke_bit` (linhas 383-451).

Compilação recomendada:
```bash
gcc -O3 -march=native -static -o bf.exe benchmark_final2.c -lm
```

---

## 18. Trabalhos Futuros

1. **Pre-sieve SIMD**: Otimizar a cópia do padrão pré-computado $\{7,11,13\}$ usando registradores AVX2/AVX-512.
2. **Bucket Sieve**: Para primos maiores que a janela, aplicar a técnica de buckets para evitar o custo de testar tratores inativos.
3. **Multi-threading por Spokes**: Dividir os 8 spokes entre threads independentes para obter escalabilidade linear perfeita.

---

## 19. Apêndices

### 19.1 Compilação e Execução de Benchmarks Históricos

Para replicar as medições de desempenho relatadas nos testes originais, utilize os seguintes comandos no terminal:

```bash
# Benchmark V3 (Comparação de Redução Modular)
gcc -O3 -march=native -fopenmp -o bv3.exe benchmark_v3.c -lm
./bv3.exe

# Benchmark V4 (Spoke-Bit vs Primesieve)
gcc -O3 -march=native -o bv4.exe benchmark_v4.c -lm
./bv4.exe

# Investigação da teoria de ondas nos Spokes
node investigacao_onda.js
```

### 19.2 Referências Teóricas e Conexões

- **Crivo de Eratóstenes:** O algoritmo de peneira de primos clássico (~240 a.C.).
- **Função Totiente de Euler:** $\varphi(30) = 8$ define as coprimas e os 8 spokes.
- **Teorema Chinês dos Restos (CRT):** Garante a periodicidade e a independência das progressões aritméticas dos resíduos.
- **3º Teorema de Mertens:** Estabelece a densidade assintótica dos coprimos como $\prod(1-1/p) \sim e^{-\gamma}/\ln x$.
- **Função Zeta de Riemann:** $\zeta(s) = \prod_p(1-p^{-s})^{-1}$ liga os primos às frequências complexas oscilatórias.
- **Teste AKS (Agrawal-Kayal-Saxena):** Inspiração teórica para a redução modular em universos cíclicos de congruência.
- **libprimesieve (Kim Walisch):** A implementação em C++ de referência para crivos segmentados rápidos.
