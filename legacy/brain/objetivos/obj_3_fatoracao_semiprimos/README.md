# Objetivo 3 — Fatoração de Semiprimos

> **Pergunta central:** A decomposição primorial e a conjugação de resíduos podem acelerar a fatoração de N = p × q (RSA)?

---

## Status: ✅ ALCANÇADO — 707× sobre Fermat, eficaz em chaves RSA específicas

---

## Resultados Principais

### Benchmark Oficial (Alvo RSA 39 dígitos, 100M iterações)

| Motor | Base Primorial | Tempo | Aceleração |
|-------|---------------|:-----:|:----------:|
| Fermat Clássico (baseline) | — | 16.267s | 1× |
| Híbrido Primorial | P₅# (30030) | 0.436s | 37× |
| **CRT Paralelo OMP** | **P₉# (3.2B)** | **0.023s** | **707×** |
| **Torus V32 (GPU)** | **P₇# (510510)** | **0.004s** | **4067×** |

### vs Estado da Arte

| Motor | Tempo | vs YAFU |
|-------|:-----:|:-------:|
| YAFU (referência) | 0.044s | 1× |
| **Torus V32 (GPU)** | **0.004s** | **11× superior** |
| **CRT Paralelo OMP** | **0.023s** | **1.9× superior** |

### Limitações Honestas

- O ataque baseia-se fortemente na **vizinhança topológica da raiz quadrada**
- Eficaz contra chaves RSA **mal formatadas** (P e Q próximos)
- Para chaves modernas (P e Q distantes e caóticos), a redução sub-exponencial **não é suficiente** para 2048-bits sem clusters massivos
- Complexidade: QS-Primorial V3 atinge L_N[1/2, 1] (sub-exponencial), vs GNFS L_N[1/3, c]

---

## Pesquisas Conectadas (Atualizadas)

| Pesquisa | Contribuição |
|----------|-------------|
| **Motor Binário** | Masks binárias codificam restrições de fatoração (portais mod 30) |
| **Relação Quadrado-Primo** | C₂ = (16/π²) × ∏R(p) — 6/π² dentro de Hardy-Littlewood |
| **Teorias (C02, C12)** | Portais de conjugação mod 30 + restrições por alinhamento de coordenadas |
| **Complexidade NP** | K_crit ≈ 0.43 × π(B)² — escala quadrática da muralha SAT |
| **Bacias Compostas CRT** | Basin-Driven Annealing: gaps reais de 1726 compostos consecutivos |

### Conexão Motor Binário ↔ Fatoração

As **masks binárias** do Motor Binário dependem APENAS de p mod 30 — é a **tabela de multiplicação de (Z/30Z)***, a mesma estrutura usada pela Diofantina-30.

| Motor Binário (Geração) | Diofantina-30 (Fatoração) |
|--------------------------|--------------------------|
| mask de primo p tem 8 hits | N mod 30 determina 8 pares (Op,Oq) |
| 6 portais: produto ≡ 1 | 6 portais: (a mod 30)(b mod 30) ≡ 1 |
| AND = eliminar compostos | Classificação = eliminar pares impossíveis |

---

## Estrutura de Pastas

```
obj_3_fatoracao_semiprimos/
├── README.md              ← este arquivo
├── codigos/
│   ├── fatoracao/         ← fator.c, fator_v2.c
│   └── fatorador_hibrido/ ← fatorador_crt_omp.c (707× Fermat)
├── analises/
│   ├── documentacao_fatorador_hibrido.md
│   ├── metrica_rsa4096.md
│   └── semi_prime_coefficients.md
└── resultados/
```

## Conexões
- **concluidas/motor_binario/** → RESUMO.md (portais, masks, 6 conjugações)
- **concluidas/relacao_quadrado_primo/** → RESUMO.md (C₂ decomposição)
- **pesquisas/complexidade_np_bacias_crt/** → RESUMO.md (transição de fase NP)
- **pesquisas/primos_gaps/** → RESUMO.md (bacias compostas, amplificação 762%)
- **obj_2:** Verificação rápida valida os fatores encontrados
- **obj_4:** ECDLP é complementar
