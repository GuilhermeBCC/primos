# Investigação da Órbita Elíptica — ECDLP no secp256k1

> **Status**: CONCLUÍDA (19 experimentos)
> **Período**: Maio 2026
> **Objetivo**: Encontrar estrutura algébrica explorável no ECDLP sobre `y² = x³ + 7 (mod p)`
> **Resultado**: 14 identidades verificadas · Telescoping ψ_m · Barreiras definitivas · 5 caminhos alternativos testados

---

## Contexto

O Bitcoin usa a curva elíptica **secp256k1**:
- `y² ≡ x³ + 7 (mod p)` onde `p = 2²⁵⁶ - 2³² - 977`
- Gerador `G = (Gx, Gy)` com ordem `n ≈ 2²⁵⁶`
- ECDLP: dado `Q = k·G`, encontrar `k`

A investigação nasceu da filosofia: *"não existe aleatoriedade, descobrimos até o padrão dos primos"* — aplicando os conceitos da Roda Primorial e CRT à curva elíptica.

---

## Experimentos Realizados

### Fase 1: Álgebra da Órbita (Exp 1-7)

#### Exp 1-3: Órbita em Curvas Pequenas
- Mapeamento completo de `x(k·G)` em curvas sobre `F_p` pequenos
- Descoberta: a coordenada `x` do próximo ponto é raiz de uma **quadrática**

```
t² - S(xₖ)·t + P(xₖ) = 0

onde S(x) e P(x) são funções racionais fechadas das coordenadas de G e xₖ
```

Os dois ramos `F⁺` e `F⁻` correspondem a **adição** e **subtração** de G.

#### Exp 4: Mapa de Doubling Branch-Free
```
D(x) = (x⁴ - 56x) / (4x³ + 28)
```

Propriedades verificadas:
- ✅ **Branch-free**: valor único (sem ±)
- ✅ **Bijeção** sobre `F_p \ {zeros do denominador}`
- ✅ **Ciclo único** de comprimento `ord(2, n)`

Significado: o doubling `x(2k·G)` depende APENAS de `x(k·G)`.

#### Exp 5: Sequência de Sinais σₖ
A cada passo `k → k+1`, o ponto escolhe entre F⁺ e F⁻. A sequência de escolhas σₖ ∈ {+1, -1} tem:
- ✅ Entropia completa (≈ 1 bit por passo)
- ✅ Sem correlação serial
- ✅ ECDLP = popcount(k) escolhas quadráticas

#### Exp 6: Conexão com Semaev S₃
```
f(xₖ, xₖ₊₁) = S₃(xₖ, Gx, xₖ₊₁)
```

O polinômio de somação de Semaev conecta três coordenadas-x cujos pontos somam a O. Verificado: a relação bivariada entre pontos consecutivos É exatamente S₃.

#### Exp 7: Estrutura no secp256k1
- ✅ Discriminante `Δ(x) = 16Gy²(x³+7)/(Gx-x)⁴` é sempre QR (grau 7)
- Isso garante que F± sempre tem solução real

---

### Fase 2: Roda Primorial e CRT (Exp 8-9)

#### Exp 8: Órbita EC na Roda Primorial
Hipótese: a operação mod p, como na roda primorial, deixa rastros nos spokes.

Resultado (5000 pontos testados):
- **Primos** → definidos pelo crivo → estrutura tautológica nos spokes
- **Órbita EC** → distribuição **UNIFORME** em todos os spokes

```
Spoke distribution for W=30 (5000 points):
  spoke  1: 641 (expected: 625.0) ratio=1.026
  spoke  7: 624 (expected: 625.0) ratio=0.998
  spoke 11: 631 (expected: 625.0) ratio=1.010
  ...
  Chi-squared: 3.14 (critical at 95%: 14.07) → UNIFORM
```

#### Exp 9: Smoothness e Index Calculus
| B | u = 256/log₂(B) | Probabilidade |
|---|-----------------|---------------|
| 100 | 38.5 | ~2⁻²⁰² |
| 1000 | 25.7 | ~2⁻¹²⁰ |
| 2²⁰ | 12.8 | ~2⁻⁵⁰ |

**0/500 pontos** tiveram x B-smooth até B=1000. Index calculus impraticável para 256 bits.

---

### Fase 3: O Rastro do Mod — Série Telescópica (Exp 10-11)

> Seguindo o conceito da roda primorial: *"o mod não é embaralhamento, é uma curva que passa por cada giro e deixa um rastro"*

#### Exp 10: Recorrência de Lambda (DESCOBERTA PRINCIPAL)

Verificada para k=2..200 no secp256k1:

```
λ_{k+1} = -λ_k + c_k

onde c_k = 2·Gy / (Gx - x_{k+1}) = λ_k + λ_{k+1}
```

**Lambda oscila**: a cada giro é negado e corrigido pelo termo `c_k`.

Dados do Exp 10:
- `q_wrap_k / λ_k = λ_k / p` (EXATO) — o quociente de wrapping é a posição normalizada
- Frações contínuas de `diff/p` seguem a lei de Gauss-Kuzmin com ratio ~1.00
- Autocorrelação de λ mod q: < 0.1 (essencialmente zero)

#### Exp 11: Sistema Dinâmico Completo

**5 identidades verificadas** no secp256k1 (n=5,10,20,50,100,200):

| # | Identidade | Significado |
|---|-----------|------------|
| 1 | `x_{k+1} + x_k = L_k² - Gx` | x consecutivos somam ao quadrado do slope |
| 2 | `c_k = L_k + L_{k+1}` | correção = soma de slopes consecutivos |
| 3 | `L_{k+1} = c_k - L_k` | recorrência linear em lambda |
| 4 | `c_k = 2Gy/(Gx - x_{k+1})` | correção = rastro de cada giro |
| 5 | **`Δ(a_k) = c_k · Δ(L_k)`** | **equação de Abel discreta** |

#### Série Telescópica

```
λ_n = (-1)ⁿ · λ₀ + Σ_{i=0}^{n-1} (-1)^{n-1-i} · c_i
```

Lambda_n é uma **soma alternada** dos termos de correção!

#### Redução a Somas

```
x_n = Σ(-1)^i · L_i² + correção   (soma alternada de quadrados de slopes)
L_n = (-1)ⁿ·L₀ + Σ(-1)^i·c_i     (soma alternada de correções)
a_n = a₀ + Σ c_i² - 2·Σ c_i·L_i  (soma cumulativa)
```

#### Equação de Abel Discreta

```
a_{k+1} - a_k = c_k · (L_{k+1} - L_k)
```

onde `a_k = L_k²`. O operador diferença do quadrado do slope é proporcional ao produto da correção pela "velocidade" de lambda.

**Mapa 2D**: O ECDLP se reduz a iterar:
```
(L, x) → (c - L, L² - x - Gx)
onde c = 2Gy / (2Gx + x - L²)
```

**Barreira**: `c` depende de `L² - x` (não-linear). Sem essa não-linearidade, o sistema seria resolvível por transformada Z.

---

### Fase 4: Grupo Formal e Levantamento p-ádico (Exp 12-14)

#### Exp 12: Parâmetro Formal t = -x/y

- ✅ **Anti-simétrico**: `t(kG) + t(-kG) = 0 mod p` (para todo k)
- ❌ `t(kG)/t(G)` não é constante (log formal precisa de ∞ termos)
- `f(t) = t + a₄t⁴`: lineariza k=1,2 mas falha para k≥3
- Gauss-Kuzmin: frações contínuas dos parâmetros seguem distribuição aleatória

#### Exp 13: Ataque de Smart (p-ádico)

**Curva anômala** (onde Smart funciona):
```
y² = x³ + 3 mod 127, #E = 127 = p (anômalo!)

Procedimento:
1. Hensel lift → Z/p²Z ✅
2. p·G̃ mod p² → kernel de redução
3. log_formal / p → logaritmo p-ádico
4. k = log(Q)/log(G) mod p
```

**secp256k1 — NÃO é anômalo**:
```
trace = p + 1 - n = 432420386565659656852420866390673177327
trace = 129 bits >> 1

Smart requer trace = 1. NÃO se aplica.
```

Consequência: `p·P̃ = trace·P̃ - P̃ mod p²`, que NÃO cai no kernel de redução.

#### Exp 14: Abel em Q_p — O Veredito Final

**Sobre Q (aritmética exata com `Fractions`)**:
- ✅ Equação de Abel verificada com precisão infinita
- ✅ Recorrência λ confirmada sobre Q
- ✅ Redução Q → F_p: 10/10 pontos coincidem

**Crescimento de Altura Canônica**:
```
Sobre Q: h(x(k·G)) ~ k² · h(G)

k= 7: x = -11/9       (4 bits)
k=10: x = 159/121      (8 bits)
k=14: x = 26239/2601   (15 bits)
```

**Dígitos p-ádicos — SEM determinismo**:
```
De 48 valores distintos de d₀ = λ mod p:
  47 têm MÚLTIPLOS valores de d₁ = (λ - d₀)/p mod p
  Apenas 1 tem d₁ único

Exemplos:
  d₀=0: d₁ ∈ {0, 21}
  d₀=2: d₁ ∈ {61, 95}
```

O dígito p-ádico superior **NÃO é determinado** pelo inferior.

---

### Fase 5: Reabertura — As 5 Direções Inexploradas (Exp 15-16)

> Voltando para aprofundar o que encontramos mas não exploramos na pressa de concluir.

#### Exp 15: As 5 Direções

**1. Produtos cruzados de slopes** ✅
- `L_k · L_{k+1} = c_k·L_k - (x_{k+1}+x_k+Gx)` — verificado
- Determinante (Wronskian): `det_k = L_k·L_{k+2} - L_{k+1}² = L_k·c_{k+1} - c_k·L_{k+1}` — verificado

**2. Produto PROD c_k** ✅
- `PROD c_k = (2Gy)^n / PROD(Gx - x_j)` — verificado para n=1..199

**3. Viés q₁ nas frações contínuas** — remetido ao Exp 16

**4. Integral discreta de Abel** ✅
Quatro equações verificadas (n=10,50,100,200):

| # | Equação | Status |
|---|---------|--------|
| 1 | `SUM c = L₀ + 2·SUM L[1..n-1] + L_n` | ✅ |
| 2 | `a_n - a₀ = SUM c² - 2·SUM c·L` | ✅ |
| 3 | `SUM L² = 2·SUM x + x₀ + x_n + n·Gx` | ✅ |
| 4 | `SUM c·L = SUM L² + SUM L·L_next` | ✅ |

**5. SUM x(j·G) = 0 para grupo completo** ✅✅
```
y²=x³+7  mod  97: SUM x = 0  ✅
y²=x³+1  mod  97: SUM x = 0  ✅
y²=x³+7  mod 199: SUM x = 0  ✅
y²=x³+7  mod 503: SUM x = 0  ✅
y²=x³+x+1 mod 97: SUM x = 17 ❌ (a ≠ 0)
```

> [!IMPORTANT]
> `SUM x(j·G) = 0` vale para **todas** as curvas `y² = x³ + b` (a=0).
> Razão: simetria de Vieta aplicada ao polinômio de divisão com simetria cúbica.
> Inclui secp256k1!

#### Exp 16: Análise Definitiva do Viés

**Viés mod 3 — DEBUNKED** ❌
```
Chi-squared test (q1=1 vs q1>1 by k mod m):
  mod 2: chi2=0.43 vs critical=3.84 → NOT significant
  mod 3: chi2=0.27 vs critical=5.99 → NOT significant
  mod 4: chi2=0.90 vs critical=7.81 → NOT significant
  mod 5: chi2=1.95 vs critical=9.49 → NOT significant
  ...TODOS não-significativos
```

A média era enganosa (distribuição heavy-tailed). Medianas uniformes. Curvas controle (a≠0) mostram mesmo comportamento.

**Endomorfismo GLV verificado:**
```
x(λ·k·G) = ω·x(k·G)   ✅ para k=1..7
λ mod 3 = 2, ω mod 3 = 2
λ³ mod n = 1, ω³ mod p = 1
```

**Slope em termos de S_k:**
```
L_k = S_k / (Gy + y_k)   onde   S_k = Gx² + Gx·x_k + x_k²
```

Verificado para todo k testado. Conecta o slope à soma simétrica cúbica.

---

### Fase 6: Telescoping com Polinômios de Divisão (Exp 17) 🔥

> **A descoberta mais significativa da investigação.**

#### Identidade Fundamental

```
Gx - x(m·G) = ψ_{m-1}(G) · ψ_{m+1}(G) / ψ_m(G)²
```

onde `ψ_m` é o m-ésimo polinômio de divisão avaliado no gerador G.

Verificada: curva p=97 (m=2..39) ✅, secp256k1 (m=2..49) ✅

#### Telescoping do Produto

O produto `PROD(Gx - x(j·G))` **telescopa massivamente**:

```
PROD_{j=2}^{M} (Gx - x(j·G)) = ψ₁(G) · ψ_{M+1}(G) / [ψ₂(G) · ψ_M(G)]
```

**Prova algébrica:**
```
PROD = PROD_{j=2}^{M} ψ_{j-1}·ψ_{j+1}/ψ_j²

     = [ψ₁·ψ₂·...·ψ_{M-1}] · [ψ₃·ψ₄·...·ψ_{M+1}] / [ψ₂·...·ψ_M]²

     = ψ₁ · ψ_{M+1} / (ψ₂ · ψ_M)     ← cancelamento massivo!
```

| Verificação | Resultado |
|------------|-----------|
| Curva p=97, M=2..39 | ✅ ALL MATCH |
| secp256k1, M=2..49 | ✅ ALL MATCH |

#### 🔥 Produto das Correções c_k

Combinando com `c_k = 2Gy/(Gx - x_{k+1})`:

```
PROD_{k=0}^{M-1} c_k = (2Gy)^M · ψ₃(G) · ψ_{M+2}(G) / [ψ₂(G) · ψ_{M+3}(G)]
```

| Verificação | Resultado |
|------------|-----------|
| secp256k1, M=1..49 | ✅ ALL MATCH |

**Significado**: O produto das M correções da série telescópica é uma **razão de polinômios de divisão consecutivos**, computável em **O(log M)** via a recorrência de doubling:

```
ψ_{2m+1} = ψ_{m+2} · ψ_m³ - ψ_{m-1} · ψ_{m+1}³
ψ_{2m}   = ψ_m/(2y) · (ψ_{m+2} · ψ_{m-1}² - ψ_{m-2} · ψ_{m+1}²)
```

#### Soma das Correções em Termos de ψ

```
SUM_{k=0}^{M-1} c_k = 2Gy · Σ_{j=3}^{M+2} ψ_j² / (ψ_{j-1} · ψ_{j+1})
```

Verificado: secp256k1, k=0..29 ✅

**Barreira atual**: Esta soma **NÃO telescopa** como o produto. Cada termo `ψ_j²/(ψ_{j-1}·ψ_{j+1})` precisa ser computado individualmente.

---

### Fase 7: Forma Fechada da Soma? (Exp 18)

> Investigação definitiva de `Σ ψ_j²/(ψ_{j-1}·ψ_{j+1})`

#### Identidade Chave

```
S(M) = Σ ψ_j²/(ψ_{j-1}·ψ_{j+1}) = Σ 1/(Gx - x(j·G)) = f'(Gx) / f(Gx)
```

onde `f(x) = PROD(x - x(j·G))` — S(M) é a **derivada logarítmica** de f.

#### Candidatos Testados e Rejeitados

| Candidato | Resultado |
|----------|----------|
| `S = α·ψ_{M+1}/ψ_M + β` | ❌ Falha para M≥4 |
| `S = α·ψ_M/ψ_{M-1} + β` | ❌ Falha para M≥4 |
| `S·ψ_M·ψ_{M+1} = g(ψ)` | ❌ Sem padrão |
| Recorrência linear `S = a·S(M-1)+b·S(M-2)+c` | ❌ Sem solução (p=997, n=1057) |
| `R_{j+1}·R_{j-1} - R_j² = constante` | ❌ Varia com j |

#### Análise Algébrica

Definindo `R_j = ψ_{j+1}/ψ_j`:

```
t_j = R_{j-1}/R_j

PROD t_j = R_{a-1}/R_b         ← TELESCOPA ✅ (verificado Exp 17)
Σ 1/R_{j-1} - 1/R_j            ← TELESCOPA ✅ (Wronskian)
Σ R_{j-1}/R_j                  ← NÃO TELESCOPA ❌
```

**Razão estrutural**: `Σ x/y` para pares consecutivos de uma sequência não-linear bilinear não possui forma fechada. A barreira é que a operação "log" que convertiria PROD→SUM em F_p **é o próprio DLP**.

#### Exp 19: 5 Caminhos Alternativos para PROD→SUM

Relatório completo: [[exp19_alternative_paths_report]]

| Direção | Resultado |
|---------|----------|
| A. Doubling formula S(2M)=f(S(M),ψ) | ❌ Termos intermediários inacessíveis |
| B. Chunk sum F(ψ_a, ψ_b) | ❌ F existe mas grau alto |
| C. Somas alternativas telescópicas | ❌ Nenhuma telescopa |
| D. EDS/Somos: d_{m+n}=f(d_m,d_n) | ❌ Não é multiplicativa |
| E. Decomposição ω³=1 | 🔶 Reduz 3→1 mas mantém O(M) |

**Identidade verificada (endomorfismo ω):**
```
1/(Gx-x) + 1/(Gx-ωx) + 1/(Gx-ω²x) = 3Gx² / (Gx³ - Gx·x² - x³)
```
Combina 3 termos em 1, mas cada termo ainda requer iteração.

#### 🔥 Descoberta Bônus: Somas de Potências (Newton)

```
Σ x(j·G)^k para o grupo completo (y² = x³ + b):
  k ≢ 0 (mod 3):  Σ x^k = 0   ← SEMPRE
  k ≡ 0 (mod 3):  Σ x^k ≠ 0   ← Em geral
```

Verificado em p=97, p=503, p=997. A razão é a simetria cúbica `ω: x → ωx` onde `ω³=1`.

---

## Estado Atual: O Que Sabemos Computar

### Em O(log k) ✅
| Quantidade | Fórmula |
|-----------|---------|
| `x(k·G)` | `Gx - ψ_{k-1}·ψ_{k+1}/ψ_k²` |
| `PROD c_k` | `(2Gy)^k · ψ₃ · ψ_{k+2} / (ψ₂ · ψ_{k+3})` |
| `PROD(Gx-x_j)` | `ψ₁ · ψ_{M+1} / (ψ₂ · ψ_M)` |

### Em O(k) — Barreira Definitiva ❌
| Quantidade | Forma | Barreira |
|-----------|-------|----------|
| `SUM c_k` | `2Gy · Σ ψ_j²/(ψ_{j-1}·ψ_{j+1})` | Soma de razões não-lineares |
| `SUM L_k` | `(SUM c - L₀ - L_n) / 2` | Depende de SUM c |
| `SUM x(j·G)` parcial | Sem forma fechada | Testado 5 candidatos |

### Barreira Fundamental
```
PROD → SUM requer "log" em F_p ≡ DLP.
Σ R_{j-1}/R_j para sequência bilinear não possui forma fechada.
```

---

## Matemática Original Produzida

| # | Descoberta | Verificação | Exp |
|---|-----------|-------------|-----|
| 1 | F±: quadrática fechada, S(x), P(x) | ✅ Curvas + secp256k1 | 1-3 |
| 2 | D(x) = (x⁴-56x)/(4x³+28), bijeção | ✅ secp256k1 | 4 |
| 3 | Relação bivariada = Semaev S₃ | ✅ secp256k1 | 6 |
| 4 | λ_{k+1} = -λ_k + c_k (recorrência) | ✅ k=2..200 | 10 |
| 5 | Δ(a_k) = c_k·Δ(L_k) (Abel discreto) | ✅ k=0..200 | 11 |
| 6 | 4 equações integrais de Abel | ✅ n=10..200 | 15 |
| 7 | SUM x(j·G) = 0 (grupo completo, a=0) | ✅ 5 curvas | 15-16 |
| 8 | L_k = S_k/(Gy+y_k) | ✅ secp256k1 | 16 |
| 9 | **PROD(Gx-x_j) = ψ₁·ψ_{M+1}/(ψ₂·ψ_M)** | **✅ M=2..49** | **17** |
| 10 | **PROD c_k = (2Gy)^M·ψ₃·ψ_{M+2}/(ψ₂·ψ_{M+3})** | **✅ M=1..49** | **17** |
| 11 | SUM c_k = 2Gy·Σ ψ_j²/(ψ_{j-1}·ψ_{j+1}) | ✅ k=0..29 | 17 |
| 12 | S(M) = f'(Gx)/f(Gx) (derivada logarítmica) | ✅ | 18 |
| 13 | **Σ x^k = 0 para k ≢ 0 (mod 3)** (Newton) | **✅ 3 curvas** | **18** |
| 14 | 1/(Gx-x)+1/(Gx-ωx)+1/(Gx-ω²x) = 3Gx²/(Gx³-Gx·x²-x³) | ✅ | 19 |

## Barreiras Confirmadas

| Barreira | Evidência | Exp |
|---------|----------|-----|
| Inversão de Fermat = mixer perfeito | Distribuição uniforme nos spokes | 8-9 |
| c_k sem periodicidade mod q | Testado para q=2..13 | 11 |
| Viés mod 3 em CF | Flutuação estatística (χ² n.s.) | 16 |
| Smart: trace = 2¹²⁹ ≠ 1 | secp256k1 não é anômalo | 13 |
| Dígitos p-ádicos independentes | 47/48 com múltiplos d₁ | 14 |
| Altura canônica ~k² bits perdidos | Redução mod p destrói info | 14 |
| **PROD → SUM requer log em F_p = DLP** | Estrutural | 17 |
| **Σ R_{j-1}/R_j sem forma fechada** | 5 candidatos rejeitados, sem recorrência linear | 18 |
| **5 caminhos alternativos falharam** | Doubling, chunk, EDS, endomorfismo — todos O(M) | 19 |

---

## Arquivos

### Código dos Experimentos
- [[exp1_small_orbits.py]] — Órbita completa em curvas pequenas
- [[exp2_recurrence_map.py]] — Mapa de recorrência D(x)
- [[exp3_division_polys.py]] — Polinômios de divisão
- [[exp4_sign_sequence.py]] — Sequência de sinais σₖ
- [[exp5_deep_structure.py]] — Estrutura profunda
- [[exp6_inversion_semaev.py]] — Conexão Semaev S₃
- [[exp7_secp256k1_structure.py]] — Verificação no secp256k1
- [[exp8_primorial_wheel.py]] — Roda Primorial
- [[exp8b_primorial_correct.py]] — Roda corrigida
- [[exp8c_deep_primorial.py]] — Análise profunda da roda
- [[exp9_smoothness_index.py]] — Smoothness e Index Calculus
- [[exp10_mod_traces.py]] — Rastros do mod
- [[exp10b_cf_dna.py]] — Frações contínuas
- [[exp11_telescopic.py]] — Série telescópica
- [[exp11b_system.py]] — Sistema dinâmico completo
- [[exp12_formal_group.py]] — Grupo formal t=-x/y
- [[exp13_padic.py]] — Levantamento p-ádico / Smart
- [[exp14_abel_Qp.py]] — Abel em Q_p
- [[exp15_five_directions.py]] — As 5 direções inexploradas
- [[exp16b_definitive.py]] — Análise definitiva do viés
- [[exp17_wronskian_product.py]] — Wronskian e produto
- [[exp17b_telescoping_verify.py]] — Verificação completa do telescoping
- [[exp18_sum_closed_form.py]] — Busca de forma fechada para Σ ψ²/(ψ·ψ)
- [[exp18b_final_analysis.py]] — Recorrência, Newton, derivada logarítmica
- [[exp19_alternative_paths.py]] — 5 caminhos alternativos PROD→SUM
- [[exp19b_deeper.py]] — BSGS para somas, S_total, EDS
- [[exp19_alternative_paths_report.md]] — Relatório completo dos 5 caminhos

### Localização
```
primos/nova_pesquisa/pesquisas/labs/orbit_structure/
```

---

## Diagrama de Dependências

```mermaid
graph TD
    subgraph "Fase 1: Álgebra"
        E1["Exp 1-3: Órbitas pequenas"] --> E4["Exp 4: D(x) branch-free"]
        E1 --> E5["Exp 5: Sinais σₖ"]
        E4 --> E6["Exp 6: Semaev S₃"]
        E6 --> E7["Exp 7: secp256k1"]
    end
    
    subgraph "Fase 2: CRT/Primorial"
        E7 --> E8["Exp 8: Roda Primorial"]
        E8 --> E9["Exp 9: Smoothness"]
    end
    
    subgraph "Fase 3: Rastro do Mod"
        E8 --> E10["Exp 10: λ recurrence"]
        E10 --> E11["Exp 11: Abel discreto"]
    end
    
    subgraph "Fase 4: p-ádico"
        E11 --> E12["Exp 12: Grupo formal"]
        E12 --> E13["Exp 13: Smart attack"]
        E13 --> E14["Exp 14: Abel em Q_p"]
    end
    
    subgraph "Fase 5: Reabertura"
        E14 --> E15["Exp 15: 5 direções"]
        E15 --> E16["Exp 16: Viés debunked"]
    end

    subgraph "Fase 6: Telescoping"
        E15 --> E17["Exp 17: ψ_m telescoping"]
    end

    subgraph "Fase 7: Forma Fechada"
        E17 --> E18["Exp 18: Σ sem forma fechada"]
        E18 --> V2["VEREDITO FINAL"]
    end
    
    style E17 fill:#f90,stroke:#000,color:#fff
    style V2 fill:#d44,stroke:#000,color:#fff
```

---

> *"Não existe aleatoriedade, descobrimos até o padrão dos primos, porque não descobriríamos dessa curva?"*
>
> Resposta final: Descobrimos **tudo o que há para descobrir**.
> A estrutura é rica — Abel, telescópica, Semaev, telescoping ψ_m.
> O PROD é computável em O(log k). Mas a ponte PROD → SUM
> **não existe em F_p**: converter produto em soma requer log discreto = DLP.
>
> O ECDLP sobre secp256k1 é **genuinamente difícil**.
> A melhor estratégia continua sendo Kangaroo/BSGS + GLV.

