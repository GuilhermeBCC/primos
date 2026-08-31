---
id: CCL-mapa-tecnico
tipo_documento: operacao.log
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
> - **origem legada:** `obsidian/brain/concluidas/motor_binario/mapa_tecnico.md`
> - **digest da origem:** `23fab179fba66901…`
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
> - **verificação pendente:** documento processual/de governança — não carrega afirmação científica testável; classificação aqui é só para consistência de schema

---
# Mapa Técnico Completo — Motor Primorial V1

> **Objetivo deste documento:** Registrar TUDO que foi tentado, separar o que é território do primesieve do que é pesquisa original, e garantir que sessões futuras não repitam o desvio da noite de 07-08/mai/2026.

---

## 1. A Visão Original (O que NÓS somos)

A pesquisa parte de uma premissa completamente diferente do primesieve:

### A Máquina Binária de 3 Engrenagens

```
Engrenagem 1: RODA DE DOMÍNIO PRIMORIAL (a Fita / o Terreno)
├── Molde estático de 720 bytes (P₆ = 30030, φ = 5760 bits)
├── Clonado via memcpy numa janela de 32KB
└── Zero aritmética — apenas cópia bruta de memória

Engrenagem 2: RODA FIXA (a Frequência / o Carimbo)
├── Cada primo p tem um padrão binário periódico de p bytes
├── Projetado sobre a fita como máscara AND cíclica
└── Eliminação por sobreposição, NÃO por cálculo de posição

Engrenagem 3: RODA DE ELEVAÇÃO QUADRÁTICA (o Gatilho / o Atraso)
├── O primo p só começa a carimbar a partir de p²
├── É uma embreagem de delay no stream
└── Antes de p², a engrenagem 2 gira em falso
```

### Princípios fundamentais

1. **100% binário** — sem aritmética decimal no hot loop
2. **Fractal em streaming** — não precisa da roda inteira, apenas janelas
3. **Clonagem do domínio anterior** — P*k é P*{k-1} clonado p_k vezes, depois crivado
4. **Escalar domínios** — subir de P₃→P₄→P₅→P₆ por expansão geométrica

### O diferencial

- O primesieve usa mod 30 com Duff's device e gaps aritméticos
- O Motor Primorial usa **domínios primoriais crescentes** com **projeção de máscaras binárias**
- A pergunta de pesquisa é: "Como a estrutura fractal dos domínios primoriais pode ser explorada para gerar primos sem nenhuma operação aritmética?"

---

## 2. O que o primesieve FAZ (Território deles — NÃO CLONAR)

> [!CAUTION]
> Qualquer implementação que use as técnicas abaixo está CLONANDO o primesieve. Não é pesquisa original.

| Técnica                      | Descrição                                     | Por que NÃO usar                   |
| ---------------------------- | --------------------------------------------- | ---------------------------------- |
| Roda mod 30                  | 8 resíduos, 1 byte por ciclo                  | É a base exata do primesieve       |
| Duff's device                | switch/case com 8 funções crossOff por classe | Técnica proprietária do primesieve |
| `sieve[i] &= BIT_CONST`      | Apagamento com constante compilada            | Consequência direta do mod 30      |
| `sievingPrime = p/30`        | Estado de 8 bytes por primo                   | Layout de dados do primesieve      |
| `multipleIndex + wheelIndex` | 23+23+6 bits empacotados                      | Estrutura exata do primesieve      |
| Sub-segmentação L1/L2        | EratSmall em L1, EratMedium em L2             | Arquitetura de cache do primesieve |

---

## 3. Inventário Completo de Provas (56 arquivos)

### Fase 0: Fundações (JavaScript)

| Prova | Arquivo               | O que testou                         | Resultado                    |
| ----- | --------------------- | ------------------------------------ | ---------------------------- |
| 1     | `prova_1_cristal.js`  | Construção da roda P₆ em JS          | φ(30030) = 5760 ✓            |
| 2     | `prova_2_pouso.js`    | Cálculo modular do pouso (bit-index) | 0.013ms vs 246ms força bruta |
| 3     | `prova_3_carimbos.js` | Projeção de máscaras binárias AND    | Conceito validado            |
| 4     | `prova_4_fisica.js`   | Validação de Mertens e 6/π²          | Erro < 0.001%                |
| 5     | `prova_5_motor_v1.js` | Motor completo em JS                 | Correto até 10⁸              |

### Fase 1: Migração C++ e Roda Primorial

| Prova | Arquivo                          | O que testou                   | Resultado                     |
| ----- | -------------------------------- | ------------------------------ | ----------------------------- |
| 6     | `prova_6_motor_v1.cpp`           | Port direto de JS→C++          | Funcional                     |
| 7     | `prova_7_hardware_profile.cpp`   | Profile do hardware (L1/L2/L3) | i5-13420H: L1=48KB, L2=1.25MB |
| 8     | `prova_8_adaptativo.cpp`         | Ciclos por janela adaptativo   | 45 ciclos ≈ 32KB              |
| 9     | `prova_9_espectro.cpp`           | Teste de espectro de janelas   | Confirmou 32KB ótimo          |
| 10    | `prova_10_suite_validacao.cpp`   | Suite de validação completa    | OK até 10⁸                    |
| 11    | `prova_11_benchmark_oficial.cpp` | Benchmark oficial 10⁹          | ~3.6s single-thread           |

### Fase 2: Otimização da Roda (P₃ vs P₄ vs P₅ vs P₆)

| Prova | Arquivo                          | O que testou         | Resultado                            |
| ----- | -------------------------------- | -------------------- | ------------------------------------ |
| 12    | `prova_12_motor_p6_unrolled.cpp` | P₆(30030) com unroll | Lento — tabela de 30030 entries      |
| 13    | `prova_13_motor_p4_unrolled.cpp` | P₄(210) com unroll   | **Muito mais rápido**                |
| 14    | `prova_14_wheel_duel.cpp`        | Duelo P₃ vs P₄ vs P₅ | **P₄ vence** (curva em U confirmada) |

> [!IMPORTANT]
> **Descoberta Fase 2:** A roda ótima NÃO é a de maior compressão, mas a que equilibra tamanho de LUT vs cache misses. P₄=210 venceu P₆=30030.

### Fase 3: Paralelismo e Tuning

| Prova | Arquivo                             | O que testou              | Resultado                 |
| ----- | ----------------------------------- | ------------------------- | ------------------------- |
| 15    | `prova_15_motor_p4_omp.cpp`         | OpenMP 12 threads         | 0.588s em 10¹⁰            |
| 15b   | `prova_15b_motor_p4_omp_tuning.cpp` | Tuning de schedule        | dynamic,1 venceu          |
| 16    | `prova_16_duelo_final.cpp`          | Duelo final vs primesieve | Motor: 0.588s, PS: 0.231s |
| 17    | `prova_17_hotloop_tuning.cpp`       | Micro-unroll do hot loop  | Unroll 8x melhorou 21.7%  |

### Fase 4: Bucket Sieve e Regimes (INÍCIO DO DESVIO)

> [!WARNING]
> A partir daqui, a pesquisa começou a perseguir o benchmark do primesieve em vez de explorar a arquitetura binária original.

| Prova | Arquivo                          | O que testou                | Resultado               | Território                 |
| ----- | -------------------------------- | --------------------------- | ----------------------- | -------------------------- |
| 18    | `prova_18_bucket_sieve.cpp`      | Bucket sieve com vector     | 14.22s 10¹¹             | ⚠️ Técnica do primesieve   |
| 19    | `prova_19_bucket_pool.cpp`       | Memory pool fixo            | 11.89s 10¹¹ (+19.5%)    | ⚠️ Técnica do primesieve   |
| 20    | `prova_20_profiling.cpp`         | Perfilamento por regime     | Small=5.6s, Bucket=5.0s | ✅ Diagnóstico útil        |
| 21    | `prova_21_bucket_class_gaps.cpp` | Bucket com gaps por classe  | 6.35s 10¹¹              | ⚠️ Inspirado no primesieve |
| 22    | `prova_22_bitmasks.cpp`          | 3 regimes: mask+flat+bucket | 5.44s 10¹¹              | ⚠️ Arquitetura mista       |
| 23    | `prova_23_medium_tuning.cpp`     | Threshold tuning + prefetch | 4.96s 10¹¹              | ⚠️ Cache tuning genérico   |

### Fase 5: A Noite Perdida (07-08/mai/2026)

| Prova | Arquivo                         | O que testou                   | Resultado          | Território                 |
| ----- | ------------------------------- | ------------------------------ | ------------------ | -------------------------- |
| 24    | `prova_24_compact_medium.cpp`   | PrimeState 12 bytes (compacto) | 4.89s ≈ igual      | ❌ Não melhorou            |
| 24b   | `prova_24b_threshold_sweep.cpp` | Sweep de threshold bucket      | **4.78s** (melhor) | ⚠️ Tuning puro             |
| 24c   | `prova_24c_shared_pool.cpp`     | Gaps em pool compartilhado     | 5.18s (pior)       | ❌ Regressão               |
| 25    | `prova_25_parallel_strikes.cpp` | Prefix sums para ILP           | 4.91s (pior)       | ❌ Regressão               |
| 25b   | `prova_25b_mod30.cpp`           | **REWRITE MOD 30**             | Bugs, abandonado   | ❌ **CLONE DO PRIMESIEVE** |

---

## 4. Progressão de Performance (10¹¹)

| Fase       | Wall      | Ratio vs primesieve | Técnica dominante      |
| ---------- | --------- | ------------------: | ---------------------- |
| 18         | 14.22s    |               4.77x | Bucket bruto           |
| 19         | 11.90s    |               3.99x | Memory pool            |
| 20         | —         |                   — | Perfilamento           |
| 21         | 6.35s     |               2.13x | Bucket por classe      |
| 22         | 5.44s     |               1.83x | 3 regimes              |
| 23         | 4.96s     |               1.66x | Threshold tuning       |
| **24b**    | **4.78s** |           **1.60x** | Threshold sweep seg/16 |
| primesieve | 2.98s     |               1.00x | Mod 30 + Duff's        |

> [!NOTE]
> O gap restante de 1.60x é **arquitetural** (mod 210 + shift variável vs mod 30 + constante compilada). Nenhuma micro-otimização sobre a representação atual pode fechar esse gap. E NÃO DEVEMOS tentar fechá-lo — isso seria clonar o primesieve.

---

## 5. O que aprendemos de VÁLIDO (para o artigo)

### Descobertas publicáveis

1. **Curva em U das rodas**: P₄(210) > P₃(30) > P₅(2310) > P₆(30030) em performance real
2. **A roda ótima é ditada pela física do cache**, não pela compressão matemática
3. **Três regimes emergem naturalmente**: bitmask (<113), flat-loop (113-16K), bucket (>16K)
4. **O working set do Medium Loop tem sweet spot em ~450KB** (L2 parcial)
5. **Bucket autocontido com gaps globais**: 3.5x melhor que bucket com vector
6. **Micro-unroll 8x**: ganho de 21.7% no hot loop
7. **Prefetch NÃO ajuda** para padrões irregulares de sieve
8. **Parallel strikes (prefix sums) NÃO ajudam** — o OOO engine já faz melhor

### Descobertas que NÃO são nossas

- Bucket sieve (Kim Walisch, 2010)
- Duff's device para crossOff (primesieve)
- Segmentação L1/L2 (Bays & Hudson, 1977)
- Roda mod 30 com 8 bits/byte (todos os crivos modernos)

---

## 6. O que FALTA fazer (Pesquisa Original)

> [!TIP]
> Todas estas linhas de pesquisa são DIFERENTES do primesieve. São o diferencial do Motor Primorial.

### 6.1 Motor Binário Puro (A Máquina de 3 Engrenagens)

- Implementar clonagem fractal em streaming: P₃→P₄→P₅→P₆ por expansão
- Eliminar TODA aritmética do hot loop
- Usar APENAS memcpy + AND de máscaras
- Benchmark: quantos ns/bit para a operação AND pura?

### 6.2 Matriz Bidimensional (Giro × Casa)

- Representar a roda como matriz 2D
- Compostos = diagonais nessa matriz
- Testar se diagonais binárias são mais rápidas que gaps aritméticos

### 6.3 Escalabilidade Fractal dos Domínios

- Quanto custa subir de P₄→P₅→P₆ no streaming?
- O lixo de 14.28% (clonagem P₃→P₄) pode ser eliminado mais rápido que o crivo?
- A constante de Mertens e⁻ᵞ pode ser usada para prever memória?

### 6.4 Pre-sieving por Projeção de Padrão

- Em vez de iterar por cada primo pequeno, projetar o padrão combinado
- Tile AND de múltiplos primos (ex: padrão 7×11×13 = 1001 bytes, projetado via memcpy)
- Isso é o que a Prova 3 (carimbos) já validou conceitualmente

---

## 7. Regra de Ouro para Sessões Futuras

```
┌─────────────────────────────────────────────────────┐
│  SE a otimização envolve:                           │
│    - Trocar para mod 30                             │
│    - Usar sievingPrime = p/30                       │
│    - Implementar Duff's device                      │
│    - Copiar estruturas do EratSmall/EratMedium      │
│    - Calcular gaps com p_q * mult + corr            │
│                                                     │
│  ENTÃO: PARAR. Estamos clonando o primesieve.       │
│                                                     │
│  EM VEZ DISSO, perguntar:                           │
│    "Isso pode ser feito com memcpy + AND binário?"  │
│    "Isso explora a estrutura fractal do primorial?" │
│    "Isso é diferente do que o primesieve já faz?"   │
└─────────────────────────────────────────────────────┘
```
