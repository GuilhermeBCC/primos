# Lab 21: Index Calculus GPU — Fusão Cayley Sieve + Semaev CUDA

> **Criado**: 30 Mai 2026
> **Objetivo**: Escalar o pipeline IC de 32 bits (Lab 20 CPU) para 64+ bits via GPU
> **Dependências**: Lab 20 (Cayley Sieve), V47 (Semaev S₃ GPU), V58 (Kangaroo GLV)
> **Meta final**: Determinar se IC GPU pode competir com Kangaroo para Puzzle 135

---

## Contexto

### O que já existe

| Motor | Plataforma | Bits | Técnica | Throughput |
|-------|:----------:|:----:|---------|:----------:|
| Lab 20 | CPU (C) | 32 | Cayley Sieve + IC S₄ | 14s total |
| V47 | GPU (CUDA) | — | Semaev S₃ evaluator | **524M eq/s** |
| V58 | GPU (CUDA) | 66 | Kangaroo + GLV + Batch | **89M j/s** |

### Análise de Complexidade

| Método | Complexidade | Para p≈2^256, range 2^134 | Steps |
|--------|:-----------:|:------------------------:|:-----:|
| Kangaroo (range) | O(√R) | R = 2^134 | **2^67** |
| IC S₃ (2 termos) | O(p) | p ≈ 2^256 | 2^256 |
| IC S₄ (3 termos) | O(p^{2/3}) | p ≈ 2^256 | 2^170 |
| IC S₅ (4 termos) | O(p^{1/2}) | p ≈ 2^256 | 2^128 |

> [!WARNING]
> Para secp256k1 (p ≈ 2^256), IC S₅ requer ~2^128 operações vs Kangaroo ~2^67.
> IC puro NÃO compete com Kangaroo neste regime.
> O valor deste lab é explorar **abordagens híbridas** e **curvas menores**.

### Perguntas de Pesquisa

1. **P1**: Qual é o crossover real (em bits) onde IC S₄ GPU supera Kangaroo?
2. **P2**: A GPU pode escalar Lab 20 de 32 para 48/64 bits?
3. **P3**: Existe um híbrido IC+Kangaroo que explora ambas vantagens?
4. **P4**: A decomposição GLV 2D (135→2×68) melhora o Kangaroo?

---

## Tracks de Pesquisa

### Track A: GPU Cayley Sieve (Lab 20 → CUDA)

Portar a Fase 3 (bitmap precomputation) do Lab 20 para GPU.
O Lab 20 gasta 98% do tempo em F3 que é "embarrassingly parallel".

**Entrada**: Lab 20 Cayley Sieve (C/CPU)
**Saída**: `lab21_cayley_gpu.cu`
**Meta**: Resolver 48-bit em <60s

### Track B: IC S₅ Completo

O Lab 17 tentou S₅ mas parou por custo B² por ponto.
Reformular usando o bitmap do Cayley Sieve para eliminar o gargalo.

**Entrada**: Lab 17 S₅ + Lab 20 Cayley
**Saída**: `lab21_s5_cayley.cu`
**Meta**: Prob B⁴/n por ponto — resolver 48-bit em <10s

### Track C: Crossover IC vs Kangaroo

Benchmark empírico: para cada tamanho de bits (32, 36, 40, 44, 48, 52, 56, 60, 64),
medir tempo real do IC GPU vs Kangaroo GPU.

**Saída**: Tabela de crossover + gráfico
**Pergunta**: Existe um crossover? Se sim, a que nível de bits?

### Track D: GLV 2D Kangaroo

Decompor k = k₁ + k₂·λ onde k₁,k₂ são ~68-bit cada.
Em vez de Kangaroo 1D em 2^134, fazer Kangaroo 2D em 2^68 × 2^68.

**Entrada**: V58 Kangaroo + V39 GLV
**Saída**: `lab21_glv_2d_kangaroo.cu`
**Meta**: Speedup teórico √2-√3 adicional sobre V58

---

## Arquivos

| Arquivo | Descrição |
|---------|-----------|
| `README.md` | Este arquivo |
| `LOG.md` | Log de trabalho cronológico |
| `exp01_cayley_gpu.cu` | Track A: Cayley Sieve em CUDA |
| `exp02_crossover.py` | Track C: Benchmark IC vs Kangaroo |
| `exp03_glv_2d.cu` | Track D: GLV 2D Kangaroo |

## Código-Fonte do Legado

| Arquivo | Localização |
|---------|-------------|
| Lab 20 Cayley Sieve | `legado/nova_pesquisa/shared/algoritmos/em_validacao_2/lab20_cayley_sieve.c` |
| Lab 17 Semaev S₅ | `legado/nova_pesquisa/shared/algoritmos/em_validacao_2/lab17_semaev_s5.c` |
| V47 Semaev GPU | `legado/nova_pesquisa/pesquisas/_labs/lab3/` |
| V58 Kangaroo | `obsidian/brain/propostas/P-004_motor_v58_estado_atual/v58_kangaroo_glv.cu` |
