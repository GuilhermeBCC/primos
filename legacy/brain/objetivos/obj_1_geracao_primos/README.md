# Objetivo 1 — Geração de Primos

> **Pergunta central:** Como gerar primos de forma eficiente usando a estrutura fractal dos domínios primoriais, sem recorrer às técnicas do primesieve?

---

## Status: ✅ ALCANÇADO — Superou o primesieve em escalas de 2T–5T

---

## Resultados Principais

### Benchmark Atual (best-of-5, 12 threads, -O3 -march=native -mavx2 -fopenmp)

**5T (5×10¹²) — π(5T) = 177.291.661.649**

| Algoritmo | Melhor | vs Primesieve |
|-----------|--------|:-------------:|
| 🥇 **WaveBitCayleyFusion** | **191.48s** | **0.72× 🏆🏆** |
| SpokeBitElevationFrac (Monolítico) | 198.01s | **0.74× 🏆** |
| SpokeBitElevationFracV3 (Janela) | 252.83s | **0.95× 🏆** |
| Primesieve (Referência) | 267.12s | 1.00× |

**10T — Onde o primesieve retoma a liderança:**

| Algoritmo | Melhor | vs PS |
|-----------|--------|:-----:|
| 🥇 Primesieve | **430.74s** | 1.00× |
| WaveBitCayleyFusion | 438.84s | 1.02× |

> **Crossover híbrido em 15T:** Roda 510510 (V2) supera Roda 30030 (V11) acima de ~12T. Motor Híbrido Definitivo: V11 para ≤12T, V2 para ≥15T.

### Motor Primorial (Pesquisa Original)

| Resultado | Valor |
|-----------|-------|
| Motor V1: melhor tempo em 10¹¹ | **4.78s** (1.60× PS, 12T) |
| Motor Binário v3 (tile+scatter) | **0.139s** em 10⁹ ST (1.70× PS) |
| Contagem π(10¹¹) | 4.118.054.813 ✅ |
| **popcount(fita) = φ(P#)** | 15 dígitos de precisão ✅ |
| **γ via popcount** | erro rel. 0.75% (abs. \|γ̂−γ\|=0.0043) em P₁₆₈=997 ✅ |
| **Entropia → 1.0** | PNT codificado em bits ✅ |
| **16 traduções PNT↔fita** | Dicionário bidirecional Mat↔CS ✅ |

---

## Pesquisas Conectadas (Atualizadas)

| Pesquisa | Pasta | Contribuição para Obj 1 |
|----------|-------|------------------------|
| **Motor Binário** | `concluidas/motor_binario/` | Arquitetura de 3 engrenagens, fita como objeto fundamental |
| **Coordenadas Primoriais** | `concluidas/coordenadas_primoriais/` | 58 resultados, 6 teoremas, linguagem unificadora |
| **Teorias** | `shared/teorias/` | 13 contribuições (C01-C13), incluindo C13 (fita=PNT) |
| **Uniformidade Tensorial** | `pesquisas/uniformidade_tensorial_vaughan/` | C_k = O(k log k), preprint v1.0 pronto |

---

## Técnicas Tentadas

### ✅ FUNCIONOU (manter)
| Técnica | Ganho |
|---------|-------|
| Roda P₄(210) em vez de P₆(30030) | 2x+ — curva em U |
| Unroll 8x do hot loop | +21.7% |
| OpenMP schedule(dynamic,1) | 6.14x em 12T |
| Bitmask para primos < 113 | Significativo |
| Bucket autocontido por classe | 3.5x vs vector |
| **Tile AND (p≤50)** | Zero aritmética, SIMD-friendly |
| **Scatter 8-hits (p>50)** | Domina 77% do tempo |
| **Masks fundidas {7,11,13,17}** | Tile 4× mais rápido |
| **Avalanche Cayley (V11)** | 0.71× PS em 5T 🏆🏆 |

### ❌ NÃO FUNCIONOU (não repetir)
| Técnica | Motivo |
|---------|--------|
| Motor Binário v6 (scatter_const) | +70% mais lento — call indireto |
| Roda P₆(30030) / P₅(2310) | Curva em U — mais lentas que P₄ |
| Prefetch | Neutro/pior em padrões irregulares |
| **Trocar para mod 30** | **CLONE DO PRIMESIEVE** |

### ⚠️ TERRITÓRIO DO PRIMESIEVE (nunca clonar)
- Roda mod 30 com 8 bits/byte
- Duff's device por classe
- `sieve[i] &= BIT_CONST`
- Sub-segmentação L1/L2

---

## Estrutura de Pastas

```
obj_1_geracao_primos/
├── README.md              ← este arquivo
├── LOG_PESQUISA.md        ← 71KB de registro detalhado
├── codigos/
│   ├── spokebit/          ← SpokeBit v5-v8, ElevationFrac
│   ├── cayley/            ← WaveBitCayleyFusion v11, v2
│   ├── wavebit/           ← WaveBit variantes
│   └── presieve/          ← Pre-sieve combinatorial
├── analises/
├── resultados/
├── scripts/               ← Scripts de benchmark
└── validacoes/
```

## Conexões
- **concluidas/motor_binario/** → RESUMO.md (10 descobertas, fita=PNT)
- **pesquisas/uniformidade_tensorial_vaughan/** → RESUMO.md (cadeia C_k, preprint)
- **obj_2:** CRT bitmap alimenta o Motor Primorial
- **obj_6:** Fita binária = evidência computacional para RH
