---
id: SHD-odometro-segmentado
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
> - **origem legada:** `obsidian/brain/shared/algoritmos/odometro_segmentado.md`
> - **digest da origem:** `78a3e13b43078436…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `interpretacao`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `referencia_primaria`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: benchmark_odometro_segmentado.js

---
# Odômetro Segmentado com Cache L1

## Visão Geral

O Odômetro Segmentado é a evolução do algoritmo original da Tabela 4, combinando três técnicas:

1. **Roda Primorial 30030** — elimina 80.8% dos candidatos antes de começar
2. **Segmentação L1** — processa em blocos de 32KB que cabem no cache do processador
3. **Marcação por multiplicação** — identifica compostos via `c × d`, sem divisão

```
Resultado: 5.761.455 primos até 100 milhões em 0.236 segundos
Validação: 100% exato contra gabarito (Crivo de Eratóstenes)
```

---

## Arquitetura do Algoritmo

```
┌─────────────────────────────────────────────────────────┐
│              ODÔMETRO SEGMENTADO                        │
│                                                         │
│  ┌──────────────┐   ┌──────────────┐   ┌─────────────┐ │
│  │  Roda 30030   │   │ Segmentação  │   │ Marcação    │ │
│  │  5760 offsets │   │ Blocos 32KB  │   │ c × d       │ │
│  │  + 5760 gaps  │──▶│ Cache L1     │──▶│ Sem divisão │ │
│  │  (constante)  │   │ ~3050 blocos │   │ Gap-based   │ │
│  └──────────────┘   └──────────────┘   └─────────────┘ │
│          │                   │                  │        │
│          ▼                   ▼                  ▼        │
│     Pré-computação      Processamento       Coleta      │
│     (uma vez)           (por segmento)      (primos)    │
└─────────────────────────────────────────────────────────┘
```

---

## Fase 0: Pré-computação da Roda (executada uma única vez)

### 0.1 — Escolha das Raízes

```javascript
const RAIZES = [2, 3, 5, 7, 11, 13];
```

Os primeiros 6 primos consecutivos. São primos **por definição** — não precisam ser testados.

### 0.2 — Cálculo do Primorial

```javascript
let primorial = 1;
RAIZES.forEach(r => primorial *= r);
// primorial = 2 × 3 × 5 × 7 × 11 × 13 = 30.030
```

Este número define o **tamanho do ciclo** da roda. Após 30.030 números, o padrão de candidatos se repete identicamente.

### 0.3 — Identificação dos Offsets Coprimos

Dos 30.030 números em cada ciclo, encontramos quais são coprimos com o primorial (não divisíveis por nenhuma raiz):

```javascript
const offsets = [];
for (let i = 1; i < primorial; i += 2) {       // começa em 1, pula pares
    let coprimo = true;
    for (const r of RAIZES) {
        if (i % r === 0) { coprimo = false; break; }
    }
    if (coprimo) offsets.push(i);
}
// Resultado: 5.760 offsets
```

**Este é o ÚNICO ponto do algoritmo que usa o operador `%` (módulo/divisão)**. É executado apenas 30.030 vezes — custo constante, independente do limite.

Exemplo dos primeiros offsets:
```
[1, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, ...]
```

Significado: em cada bloco de 30.030 números, apenas as posições listadas acima podem conter primos. As outras 24.270 posições são **garantidamente compostas**.

### 0.4 — Cálculo dos Gaps (distâncias entre candidatos consecutivos)

Esta é a inovação chave do Odômetro Segmentado versus o original. Em vez de manter uma lista de offsets e escaneá-la, pré-computamos as **distâncias entre candidatos consecutivos**:

```javascript
const gaps = new Uint16Array(numOffsets);   // 5760 gaps
for (let i = 0; i < numOffsets - 1; i++) {
    gaps[i] = offsets[i + 1] - offsets[i];
}
// Último gap: distância do último offset ao primeiro do próximo ciclo
gaps[numOffsets - 1] = primorial + offsets[0] - offsets[numOffsets - 1];
```

Exemplo dos primeiros gaps:
```
offsets: [1,  17,  19,  23,  29,  31, ...]
gaps:    [16,  2,   4,   6,   2,   6, ...]
         │    │    │    │    │    │
         │    │    │    │    │    └─ 31 + 6 = 37 (próximo candidato)
         │    │    │    │    └─ 29 + 2 = 31 (próximo candidato)
         │    │    │    └─ 23 + 6 = 29 (próximo candidato)
         │    │    └─ 19 + 4 = 23 (próximo candidato)
         │    └─ 17 + 2 = 19 (próximo candidato)
         └─ 1 + 16 = 17 (próximo candidato)
```

Com os gaps, avançar de um candidato ao próximo custa **uma única soma**: `d += gaps[gi]`.

Sem os gaps (versão v1), era necessário escanear 5.760 offsets para encontrar candidatos num intervalo — **93% do trabalho era desperdiçado** em `continue`. Foi isso que tornou a v1 22x mais lenta que a v2.

---

## Fase 1: Descoberta dos Primos Pequenos

Precisamos de todos os primos até √100.000.000 ≈ 10.000 para usar como "marcadores" no crivo. Estes são obtidos via um crivo simples (não segmentado):

```javascript
const sqrtLimit = Math.sqrt(limit) | 0;      // 10.000
const smComp = new Uint8Array(sqrtLimit + 1);
const smPrimes = [];
for (let p = 2; p <= sqrtLimit; p++) {
    if (!smComp[p]) {
        if (!raizSet.has(p)) smPrimes.push(p); // só pós-raiz (> 13)
        for (let j = p * p; j <= sqrtLimit; j += p) smComp[j] = 1;
    }
}
// Resultado: 1.223 primos entre 17 e 9.973
```

**Por que excluímos as raízes (2, 3, 5, 7, 11, 13)?**

A roda já garantiu que nenhum candidato é divisível por elas. Então não precisamos usar as raízes para marcar compostos — esse trabalho já está feito pela geometria da roda.

---

## Fase 2: Inicialização das Posições (ponteiros `d` persistentes)

Para cada primo pequeno `c`, mantemos um ponteiro `(d, gapIndex)` que rastreia onde estamos na sequência de candidatos:

```javascript
const nextD  = new Float64Array(numSmall);  // valor de d
const nextGI = new Int32Array(numSmall);    // índice do gap atual

for (let pi = 0; pi < numSmall; pi++) {
    const c = smPrimes[pi];
    // Encontrar primeiro candidato da roda >= c
    const k = (c / primorial) | 0;
    const rem = c - k * primorial;
    let gi = 0;
    while (gi < numOffsets && offsets[gi] < rem) gi++;
    if (gi >= numOffsets) {
        nextD[pi]  = (k + 1) * primorial + offsets[0];
        nextGI[pi] = 0;
    } else {
        nextD[pi]  = k * primorial + offsets[gi];
        nextGI[pi] = gi;
    }
}
```

**Por que manter ponteiros persistentes?**

Sem eles, cada segmento teria que recalcular onde cada primo `c` começa a marcar — retrabalho desnecessário. Com ponteiros persistentes, ao terminar um segmento, `d` já aponta para o próximo candidato a ser multiplicado no segmento seguinte.

```
Segmento 1:  c=17, d avança de 17 até ~1927  → salva d=1931, gi=...
Segmento 2:  c=17, retoma de d=1931           → sem retrabalho
Segmento 3:  ...
```

---

## Fase 3: Processamento Segmentado (o loop principal)

Para cada segmento de 32KB (32.768 números):

```javascript
for (let lo = 0; lo <= limit; lo += SEG) {
    const hi = Math.min(lo + SEG - 1, limit);
    seg.fill(0, 0, hi - lo + 1);       // limpar segmento

    // 3a. Marcar compostos
    // 3b. Coletar primos
}
```

Para 100 milhões, são **~3.052 segmentos**.

### 3a — Marcação de Compostos por Multiplicação

Para cada primo pequeno `c`:

```javascript
for (let pi = 0; pi < numSmall; pi++) {
    const c = smPrimes[pi];

    let d  = nextD[pi];     // retomar de onde parou
    let gi = nextGI[pi];

    // Se c × d > hi, este primo não marca nada neste segmento
    if (c * d > hi) continue;

    // Avançar d até c × d ≥ lo (caso d tenha ficado para trás)
    while (c * d < lo) {
        d += gaps[gi];                              // SOMA
        gi = gi + 1 < numOffsets ? gi + 1 : 0;      // avança gap index
    }

    // Marcar todos os compostos c × d dentro do segmento
    while (c * d <= hi) {
        seg[c * d - lo] = 1;                        // MULTIPLICAÇÃO PURA
        d += gaps[gi];                              // SOMA (avança d)
        gi = gi + 1 < numOffsets ? gi + 1 : 0;
    }

    // Salvar para o próximo segmento
    nextD[pi]  = d;
    nextGI[pi] = gi;
}
```

**O que acontece em cada iteração do while interno:**

```
1. seg[c * d - lo] = 1    →  marca c×d como composto (MULTIPLICAÇÃO)
2. d += gaps[gi]           →  d pula para o próximo candidato da roda (SOMA)
3. gi = (gi + 1) % N       →  avança para o próximo gap (incremento)
```

**Operações usadas:** multiplicação (`c * d`), soma (`d + gap`), comparação, escrita em array.
**Operações NÃO usadas:** divisão, módulo (`%`), teste de primalidade.

### Exemplo visual de marcação

Primo `c = 17`, segmento [0, 32767]:

```
d = 17  → marca 17×17 = 289    (composto: 289 = 17²)
d = 19  → marca 17×19 = 323    (composto: 323 = 17×19)
d = 23  → marca 17×23 = 391    (composto: 391 = 17×23)
d = 29  → marca 17×29 = 493    (composto: 493 = 17×29)
...
d = 1927 → marca 17×1927 = 32759  (último neste segmento)
d = 1931 → 17×1931 = 32827 > 32767  → PARA, salva d=1931 para segmento 2
```

**Por que `d ≥ c`?**

Se `d < c`, o produto `c × d` já foi marcado quando processamos o primo `d` (que é menor, portanto processado antes) com `d' = c`. Ou seja, `d × c = c × d` — mesmo composto, diferente ordem. A restrição `d ≥ c` evita marcar duas vezes.

### 3b — Coleta de Primos

Após marcar todos os compostos, percorremos as posições de candidatos da roda dentro do segmento:

```javascript
// Encontrar primeiro candidato da roda neste segmento
const startN = Math.max(lo, maxRaiz + 1);
const kStart = (startN / primorial) | 0;
const remStart = startN - kStart * primorial;
let gi = 0;
while (gi < numOffsets && offsets[gi] < remStart) gi++;
let N = (gi >= numOffsets)
    ? (kStart + 1) * primorial + offsets[0]
    : kStart * primorial + offsets[gi];
if (gi >= numOffsets) gi = 0;

// Iterar por candidatos usando gaps
while (N <= hi) {
    if (N >= lo && !seg[N - lo]) {
        primes.push(N);         // NÃO marcado = PRIMO
    }
    N += gaps[gi];              // SOMA: próximo candidato
    gi = gi + 1 < numOffsets ? gi + 1 : 0;
}
```

A coleta também usa gap-based stepping — sem escanear offsets, sem divisão.

---

## Por que o cache L1 importa?

O processador tem hierarquia de memória com velocidades muito diferentes:

```
┌──────────────┐
│ Registradores │  ~0.3 ns   (instantâneo)
├──────────────┤
│  Cache L1     │  ~1 ns     ← segmento de 32KB cabe AQUI
├──────────────┤
│  Cache L2     │  ~4 ns
├──────────────┤
│  Cache L3     │  ~12 ns
├──────────────┤
│  RAM (DRAM)   │  ~60 ns    ← array de 100MB vive AQUI
└──────────────┘
```

O Odômetro original usa `Uint8Array(100_000_001)` = **100MB** de RAM. Cada acesso a `isComposite[c*d]` tem alta probabilidade de **cache miss** (os endereços `c*d` saltam aleatoriamente pelo array de 100MB).

O Odômetro Segmentado usa `Uint8Array(32768)` = **32KB**. Este array inteiro cabe no cache L1. Cada acesso a `seg[c*d - lo]` é um **cache hit** com ~1ns de latência.

**Resultado:** 3x de speedup só pela segmentação (0.707s → 0.236s).

---

## Comparação: Como cada algoritmo processa o primo c = 17

### Eratóstenes Naive
```
Marca: 289, 306, 323, 340, 357, 374, 391, 408, ...
       ↑    ↑    ↑    ↑    ↑    ↑    ↑    ↑
       todos os múltiplos de 17 (pares incluídos!)
Loop:  j += 17  (soma fixa)
Cache: Acessos saltam por array de 100MB → cache miss
```

### Segmentado odds-only
```
Marca: 289, 323, 357, 391, 425, 459, ...
       ↑    ↑    ↑    ↑    ↑    ↑
       apenas múltiplos ÍMPARES de 17 (50% eliminado)
Loop:  j += 17  no half-index space (soma fixa)
Cache: Segmento de 32KB → cache hit ✓
```

### Odômetro Segmentado
```
Marca: 289, 323, 391, 493, 527, 529, ...
       ↑    ↑    ↑    ↑    ↑    ↑
       apenas múltiplos que são CANDIDATOS DA RODA (80.8% eliminado)
Loop:  d += gaps[gi]  (soma variável: 2, 4, 6, 2, 6, ...)
       seg[17 * d - lo] = 1  (multiplicação)
Cache: Segmento de 32KB → cache hit ✓
```

| Métrica | Eratóstenes | Odds-only | Odômetro Seg. |
|---------|-------------|-----------|---------------|
| Múltiplos marcados | 100% | 50% | **19.2%** |
| Operação por passo | `j += 17` | `j += 17` | `d += gap; c*d` |
| Cache-friendly | ✗ | ✓ | ✓ |
| Custo por passo | 1 soma | 1 soma | 1 soma + 1 mult |

O Odômetro marca **5x menos compostos**, mas cada marcação custa **~2x mais** (multiplicação + gap lookup). Resultado líquido: **~2.5x menos trabalho total**, mas o overhead de JavaScript reduz a vantagem prática.

---

## Contabilidade de operações (100 milhões)

### Odds-only segmentado
```
Primos pequenos:        1.229 (3 a 9973, todos ímpares)
Múltiplos por primo:    ~limit / (2 * p)  (half-index)
Total de marcações:     ~sum(50M / p) ≈ 116M marcações
Custo por marcação:     1 soma + 1 escrita
Total de operações:     ~232M
```

### Odômetro Segmentado
```
Primos pequenos:        1.223 (17 a 9973, pós-raiz)
Múltiplos por primo:    ~limit * φ(M)/M / p  (apenas candidatos)
Total de marcações:     ~sum(19.2M / p) ≈ 48M marcações
Custo por marcação:     1 mult + 1 soma + 1 escrita + 1 inc
Total de operações:     ~192M
```

| | Odds-only | Odômetro |
|---|---|---|
| Marcações | ~116M | **~48M** |
| Ops por marcação | 2 | 4 |
| Total ops | ~232M | ~192M |
| Overhead JS/cache | Menor (loop simples) | Maior (multiplicação) |

O Odômetro faz **menos trabalho teórico**, mas o loop interno é mais complexo para o JIT compiler otimizar. É por isso que o odds-only ainda vence por 14% na prática.

---

## Resultados do Benchmark

```
🥇  0.207s  (1.00x)  Segmentado odds-only
🥈  0.236s  (1.14x)  ★ Odômetro Segmentado
🥉  0.288s  (1.40x)  Segmentado + Roda 30030 aditivo
4º  0.707s  (3.42x)  Odômetro original (sem cache)
5º  1.008s  (4.88x)  Eratóstenes Naive
```

### Evolução do Odômetro

| Versão | Tempo | Melhoria |
|--------|------:|---------|
| Original (sem cache, array 100MB) | 0.707s | baseline |
| Segmentado v1 (scan de 5760 offsets) | 6.041s | ✗ piorou! |
| **Segmentado v2 (gap-based stepping)** | **0.236s** | **3x mais rápido** |

A v1 foi um desastre porque escaneava 5.760 offsets para encontrar candidatos num intervalo pequeno (93% desperdiçado). A v2 corrigiu isso com gap-based stepping — zero iterações desperdiçadas.

---

## Onde aparece divisão no código

| Fase | Usa `/` ou `%`? | Quantidade | Propósito |
|------|:-:|---|---|
| Construção da roda | Sim (`%`) | 30.030 vezes | Encontrar offsets coprimos |
| Descoberta de primos pequenos | Sim (crivo) | ~10.000 | Crivo simples até √N |
| Inicialização de ponteiros | Sim (`/` inteiro) | 1.223 vezes | Encontrar primeiro d ≥ c |
| **Marcação de compostos** | **Não** | **~48M vezes** | `seg[c * d - lo] = 1` |
| **Avanço de d** | **Não** | **~48M vezes** | `d += gaps[gi]` |
| **Coleta de primos** | **Não** | **~19M vezes** | `N += gaps[gi]` |
| Cálculo de kStart (coleta) | Sim (`/` inteiro) | ~3.052 vezes | Início do segmento |

O loop principal — que faz 48 milhões de marcações e 19 milhões de verificações — opera **exclusivamente por soma e multiplicação**.

---

## Arquivo de implementação

[benchmark_odometro_segmentado.js](./benchmark_odometro_segmentado.js)
