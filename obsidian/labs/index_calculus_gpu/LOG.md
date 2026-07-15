# LOG — Lab 21: Index Calculus GPU

---

## 2026-05-30 18:37 — Sessão 1: Criação e Análise do Legado

### Contexto
- Pipeline IC CPU completo existe (Labs 13-20, 32 bits, Cayley Sieve 50× speedup)
- V47 GPU avalia Semaev S₃ a 524M eq/s
- V58 Kangaroo resolveu Puzzle 66 em 96 min
- **Pergunta central**: IC GPU pode competir com Kangaroo para 135-bit?

### Inventário do Legado

Leitura completa de:
- `legado/nova_pesquisa/pesquisas/_labs/lab20/consolidado_sessao_ecdlp.md`
- `legado/nova_pesquisa/pesquisas/_labs/lab20/lab20_validacao_final.md`
- `legado/nova_pesquisa/objetivos/obj_4_ecdlp_curvas/resultados_sessao_ecdlp.md`
- `legado/nova_pesquisa/pesquisas/_labs/lab3/v39_glv_tensor_sieve.cu`
- `obsidian/labs/bitcoin_puzzle/puzzle135/catalogo_tecnico_obj4_ecdlp.md`
- `obsidian/labs/ecdlp_orbit_investigation/README.md` (19 experimentos)
- `obsidian/labs/ecdlp_orbit_investigation/exp19_alternative_paths_report.md`

### Decisões

1. **Track A (GPU Cayley Sieve)**: INICIAR AGORA
   - Lab 20 gasta 98% do tempo em F3 (bitmap) que é embarassingly parallel
   - Portar para CUDA com aritmética 256-bit do V58
   - Curvas supersingulares (n=p+1) para evitar Schoof

2. **Track D (GLV 2D Kangaroo)**: INICIAR APÓS Track A
   - Pode dar speedup √2-√3 adicional independente de IC

3. **Track C (Crossover)**: APÓS implementar A
   - Benchmark empírico IC GPU vs Kangaroo GPU

### Primeiro Experimento: exp01

Objetivo: Portar Lab 20 Cayley Sieve para CUDA
- Usar aritmética Montgomery 256-bit do V58
- Curva supersingular y²=x³+b com p primo ~32-48 bits
- Factor Base B=250-600
- Pair-Sum precomputation na GPU
- Target bitmap em shared memory

Status: ✅ CONCLUÍDO — IC NÃO compete com Kangaroo para Puzzle 135

### Resultado exp01 (Crossover Analysis)

```
 CENÁRIO B: secp256k1 (p ≈ 2^256) com range = 2^134

   Kangaroo (range √R):  2^67 steps
   IC S₅ (p^{1/2}):      2^128 steps
   
   IC é 2^61 = 2×10^18 VEZES PIOR que Kangaroo
```

**Razão**: IC ataca a curva inteira (p ≈ 2^256). Kangaroo ataca apenas o range (R = 2^134).

### Decisão: Redirecionar para GLV 2D Kangaroo

IC GPU tem valor acadêmico (paper), mas NÃO resolve Puzzle 135.
O caminho real é otimizar o Kangaroo:

1. **GLV 2D Kangaroo** (Track D) — speedup √2-√3 → exp02
2. **Pool distribuído V58** — custo linear com N GPUs
3. **Otimização de constantes** — 10-20%

---

## 2026-05-30 18:42 — exp02: GLV 2D Kangaroo (INICIANDO)

### Conceito

A decomposição GLV para secp256k1:
```
k = k₁ + k₂·λ   (mod n)
```
onde λ³ ≡ 1 (mod n) e φ(P) = (β·x, y) = λ·P.

Para Puzzle 135: k < 2^135. Usando lattice reduction (Babai/LLL),
podemos decompor k em k₁, k₂ onde |k₁|, |k₂| < 2^68.

**Ideia**: Em vez de Kangaroo 1D no intervalo [0, 2^134],
fazer Kangaroo 2D no lattice {(k₁, k₂) : |k₁| < 2^68, |k₂| < 2^68}.

Referência: Galbraith-Ruprai (2010) "Using Equivalence Classes to
Accelerate Solving the Discrete Logarithm Problem in a Short Interval"

Status: ✅ CONCLUIDO — GLV 2D NAO ajuda

### Resultado exp02

```
DECOMPOSICAO k = k1 + k2*lambda (mod n) para k de 135 bits:
  |k1|: avg=123.9 bits, max=126 bits
  |k2|: avg=128.3 bits, max=130 bits
  Area 2D: 2^256
  sqrt(Area 2D): 2^128
  Kangaroo 1D:   2^67
  
  2D Kangaroo e' 2^61 PIOR que 1D!
```

**Razao**: A decomposicao GLV para chaves CURTAS (135 bits) EXPANDE os
componentes para ~128 bits cada (os vetores do lattice tem norma ~sqrt(n) ≈ 2^128).
O espaco 2D fica 2^256 >> 2^134 (o range original).

**Dado inesperado**: Para k < 2^128 (96 bits ou menos), k2 = 0! A decomposicao
trivializa — k ja e' menor que os vetores do lattice. Mas isso nao ajuda
para 135 bits.

### Conclusao da Track D

GLV ja esta sendo usado de forma OTIMA no V58:
- canonical x (3 classes equivalentes): sqrt(3) = 1.73x
- negation map: sqrt(2) = 1.41x
- Total: sqrt(6) = 2.45x speedup

Nao existe otimizacao GLV adicional alem disso.

---

## 2026-05-30 18:47 — CONCLUSAO DO LAB 21

### Todos os caminhos testados

| Track | Resultado | Detalhe |
|:-----:|:---------:|---------|
| A | IC GPU | IC ataca p≈2^256, Kangaroo ataca range 2^134. IC e' 2^61x pior |
| D | GLV 2D | Decomposicao EXPANDE para 2^256. 2^61x pior que Kangaroo 1D |

### O que RESTA (caminhos reais)

1. **Pool distribuido** — custo proporcional, motor V58 JA pronto
2. **Otimizar constantes** — 10-30% melhoria (jump table, DP bits, batch K)
3. **GPUs maiores** — RTX 3090, A100, H100 (3-9x por placa)
4. **Aceder a um pool existente** — Collision Protocol, custo ZERO

### O V58 JA E' OTIMO

O motor V58 com Kangaroo + GLV canonical x + Negation Map + Batch Inv K=8
ja implementa TODAS as otimizacoes algoritmicas conhecidas para ECDLP
em range constrainado com secp256k1.

O unico caminho para resolver Puzzle 135 e' ESCALAR (mais GPUs, mais tempo).

