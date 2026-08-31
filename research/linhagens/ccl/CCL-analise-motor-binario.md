---
id: CCL-analise-motor-binario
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
> - **origem legada:** `obsidian/brain/concluidas/motor_binario/analise_motor_binario.md`
> - **digest da origem:** `ad05e11620a75b65…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `observacao`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** corpo cita 8 artefatos distintos — provável documento de índice/agregação, não claim único; releitura por seção é necessária antes de classificar sub-afirmações

---
# Motor Binário Puro — Descobertas e Significado

> **Data:** 2026-05-08 | **Versões:** v1 → v7 | **Validado até:** 10¹⁰

---

## 1. A Técnica: Carimbos Binários Precomputados

### O que é
Para cada primo p coprimo a 30, seus compostos dentro de um período de p ciclos
da roda mod 30 formam um **padrão binário fixo de exatamente p bytes** com
exatamente **8 bits zerados** (um por classe de resíduo).

```
Primo 7: mask = [FE FF FF FF FF FF BF] (7 bytes, 8 bits limpos)
                  ^                 ^
                  7×1=7            7×23=161
```

Este padrão é **periódico, determinístico e imutável**. Ele NÃO depende do
intervalo sendo crivado — depende apenas do primo p.

### Como se aplica
Em vez de calcular "onde p aterrissa" (aritmética), simplesmente **colamos**
a mask repetidamente sobre a fita de bits com AND:

```
sieve:  [FF FF FF FF FF FF FF FF FF FF FF FF FF FF ...]
mask_7: [FE FF FF FF FF FF BF]  ← repete infinitamente
result: [FE FF FF FF FF FF BF FE FF FF FF FF FF BF ...]
```

Isso é **memcpy + AND**. Zero multiplicação. Zero divisão. Zero branches.

---

## 2. Inovações Técnicas Desenvolvidas

### 2.1 Dois Regimes de Aplicação (v2)
- **Tile AND** (p ≤ 50): cola a mask inteira repetidamente. Branch-free, sequencial.
- **Scatter 8-hits** (p > 50): apenas 8 operações por período (uma por resíduo).
- **Descoberta:** O crossover ótimo está em p ≈ 50. Abaixo disso, o tile é mais
  rápido mesmo desperdiçando bytes. Acima, o scatter evita trabalho desnecessário.

### 2.2 Fusão de Masks (v3)
- Masks de vários primos podem ser **AND-adas numa única super-mask**.
- LCM(7,11,13,17) = 17.017 bytes → **1 tile elimina 4 primos de uma vez**.
- Ganho: tile 4x mais rápido (0.043s → 0.010s).

### 2.3 Pre-Sieving por Projeção (v5)
- A super-mask fundida se torna a **fita-mestre**: o estado inicial do sieve.
- Em vez de `memset(0xFF) + tile(group_A) + tile(group_B)`,
  faz-se `memcpy(fita_mestre)` — uma operação.
- **Insight:** Os primos pequenos não "fazem trabalho" — eles definem a
  **geometria do espaço de candidatos**.

### 2.4 Arquitetura de 4 Camadas (v7)
```
Camada 1: Presieve {7,11,13,17}     → memcpy de 17KB (L1)
Camada 2: Fused tile {19,23,29}     → AND de 12.7KB mask
Camada 3: Individual tile {31..97}  → AND de p bytes cada
Camada 4: Scatter {>97}             → 8 hits por período
```

---

## 3. O que isso revela sobre os primos

### 3.1 Os compostos são padrões periódicos — não eventos aleatórios

A mask de um primo p é **completamente determinística**. Os compostos de p
não "aparecem aleatoriamente" — eles formam um padrão fixo de período p
no domínio da roda. Isso confirma que:

> **Cada primo gera uma frequência. A distribuição de primos é a interferência
> destrutiva de todas essas frequências.**

A fita binária é literalmente um **espectro de interferência**:
- Cada primo p remove uma "frequência" de período p
- Os primos sobreviventes são os pontos onde **nenhuma frequência cancela**

### 3.2 A densidade dos compostos por mask é universal: 8/p

Para qualquer primo p > 5, sua mask de p bytes contém exatamente 8 bits limpos
(num total de 8p bits). A fração de bits eliminados é sempre:

```
    8     1         φ(30)
   ── = ── × ───────────
   8p    p     30/φ(30)
```

Isso é o **Mertens em ação**: cada primo remove uma fração 1/p dos candidatos
restantes. A constante φ(30)/30 = 8/30 conecta diretamente à fração de
sobreviventes da roda mod 30.

### 3.3 A fusão de masks é a PRÓPRIA escalada primorial

Quando fundimos masks de {7,11,13,17}:
- mask_7: 7 bytes, 8 bits limpos
- mask_7_11: 77 bytes, 8×(77/7 + 77/11 - 77/77) = 8×(11+7-1) = **136** bits limpos
- mask_7_11_13: 1001 bytes, ...
- mask_7_11_13_17: 17017 bytes = **a própria roda P₄(210) em domínio mod 30**

A fusão de masks **IS** a construção do domínio primorial.
Cada fusão sobe um andar na torre P₃ → P₄ → P₅ → ...

Isso significa que o Motor Binário está **literalmente construindo rodas
primoriais via operações AND**, sem saber que está fazendo isso.

### 3.4 O limite L1 como "horizonte de eventos" computacional

A fita-mestre ótima (17.017 bytes) cabe no L1 cache (32-48KB).
A próxima escalada (×19 = 323KB) já vive no L2.
A seguinte (×23 = 7.4MB) no L3.
A seguinte (×29 = 206MB) na RAM.

Cada escalada atravessa um **horizonte de cache**:
```
P₄  = LCM(7..17)  = 17KB   → L1 (latência ~4 ciclos)
P₅' = LCM(7..19)  = 323KB  → L2 (latência ~12 ciclos)
P₆' = LCM(7..23)  = 7.4MB  → L3 (latência ~40 ciclos)
P₇' = LCM(7..29)  = 206MB  → RAM (latência ~200 ciclos)
```

A performance DEGRADA a cada horizonte:
```
17KB presieve: 0.159s
323KB presieve: 0.180s (+13%)
7.4MB presieve: 0.259s (+62%)
206MB presieve: 3.99s  (+2400%)
```

Os primos "se escondem" atrás de horizontes cada vez mais caros de acessar.
Isso é análogo ao **horizonte de eventos** na física:
a informação sobre primos grandes está "presa" em estruturas de cache
cada vez mais distantes.

### 3.5 O scatter como limite fundamental: Σ(1/p) diverge

O scatter custa O(seg_size × Σ 1/p) para p de threshold até √N.
Pela divergência da série harmônica dos primos:

```
Σ(1/p) ~ ln(ln(N)) → ∞
```

Isso significa que **nenhum crivo segmentado pode evitar custo crescente**
com N. O tempo por número crivado cresce como ln(ln(N)) — lentamente,
mas sem limite.

O primesieve e o Motor Binário enfrentam a MESMA barreira. A diferença de 2x
é na constante, não no expoente.

### 3.6 Os primos como "sobreviventes" de um filtro AND

A visão do Motor Binário é que a geração de primos é um **processo de
filtragem binária**:

1. Começar com todos 1s (todos são candidatos)
2. Aplicar mask do primo 7 (AND) → eliminar compostos de 7
3. Aplicar mask do primo 11 (AND) → eliminar compostos de 11
4. ... continuar até √N

Os primos são os bits que **sobrevivem a TODAS as masks**. São os pontos
do espectro que nenhuma frequência cancela.

Isso conecta diretamente à definição via **produto de Euler**:

```
Π(1 - 1/p) = Π(mask_p / period_p) = fração de sobreviventes
```

O Motor Binário é a **implementação literal do produto de Euler** como
sequência de operações AND sobre fitas de bits.

---

## 4. Resultados Empíricos Consolidados

### Performance (i5-13420H, best-of-3)

| Motor | 10⁹ ST | 10¹⁰ ST | 10¹⁰ 12T |
|-------|--------|---------|----------|
| v1 (tile-only) | 2.63s | 154.7s | — |
| v2 (tile+scatter) | 0.199s | 3.09s | 0.548s |
| v3 (fused) | 0.139s | 2.40s | 0.390s |
| v5 (presieve) | 0.159s | 2.55s | 0.414s |
| **v7 (best-of-breed)** | **0.161s** | **2.55s** | **0.468s** |
| primesieve | 0.082s | 1.10s | 0.280s |

### Breakdown (v7, 10⁹ ST)

| Camada | Tempo | % Total |
|--------|-------|---------|
| Clone (presieve) | 0.001s | <1% |
| Tile (fused+indiv) | 0.034s | 21% |
| Scatter | 0.124s | 77% |
| **Total** | **0.161s** | 100% |

### Técnicas que NÃO funcionaram

| Técnica | Resultado | Insight |
|---------|-----------|---------|
| Tile-only (v1) | 60x mais lento | O(seg_size) por primo é desperdício para primos grandes |
| Presieve ≥23 (7MB+) | +62% mais lento | Horizonte L3 é caro demais |
| scatter_const via template (v6) | +70% mais lento | Function pointer impede inlining |
| Threshold > 200 | Curva em U | Tile de p bytes > scatter de 8 hits para p grande |

---

## 5. Arquivos

| Arquivo | Descrição |
|---------|-----------|
| `codigo/scratch/motor_binario_puro.cpp` | v1: tile-only (prova de conceito) |
| `codigo/scratch/motor_binario_v2.cpp` | v2: tile + scatter (primeira versão funcional) |
| `codigo/scratch/motor_binario_v3.cpp` | v3: fused masks + u64 tile |
| `codigo/scratch/motor_binario_v4.cpp` | v4: threshold sweep |
| `codigo/scratch/motor_binario_v5.cpp` | v5: pre-sieving por projeção |
| `codigo/scratch/motor_binario_v6.cpp` | v6: scatter_const template (❌ fracassou) |
| `codigo/scratch/motor_binario_v7.cpp` | v7: best-of-breed (melhor resultado) |
| `codigo/scratch/motor_binario_duelo.cpp` | Benchmark direto vs primesieve |

---

## 6. Conclusão

O Motor Binário Puro demonstra que:

1. **É possível construir um crivo competitivo usando apenas AND e memcpy** —
   sem aritmética no hot loop para primos pequenos.

2. **A fusão de masks é a escalada primorial expressa em operações binárias** —
   cada AND sobe um andar na torre P_k.

3. **O limite de performance é o scatter (Σ1/p), não a arquitetura** —
   o mesmo limite que o primesieve enfrenta.

4. **A hierarquia de cache impõe "horizontes" naturais** aos domínios primoriais,
   criando uma analogia com horizontes de eventos na física.

5. **Os primos são os sobreviventes de um filtro AND infinito** — a implementação
   literal do produto de Euler como sequência de operações binárias.
