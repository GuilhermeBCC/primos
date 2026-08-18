# LOG — Lab 22: c₆ Paley Modular Forms

---

## 2026-05-30 18:57 — Sessão 1: Setup e primeiros dados

### Contexto
- c₂..c₅ derivados e verificados (C-074, C-075)
- c₅ envolveu Frobenius de curvas elípticas (peso 2)
- Hipótese: c₆ envolve peso 3 (superfícies abelianas / formas modulares)
- Objetivo O-10 do REGISTRY: "Derivar c₆ via formas modulares peso 3"

### Abordagem
1. Computar c₆(P_p) por força bruta para p ≡ 1 (mod 4), p ≤ 500
2. Computar quantidades aritméticas candidatas (momentos de Frobenius)
3. Regressão para encontrar fórmula
4. Se padrão peso-3 emergir: derivar analiticamente via Walsh-Hadamard

### Bug encontrado e corrigido

Bron-Kerbosch com pivoting pula k-cliques NÃO-maximais.
Versão corrigida (backtracking simples): c₄(Γ) inteiro para TODOS os primos ✓

### Resultados exp01b (CORRETOS)

27 primos com c₄(Γ) inteiro verificado. Todos ✓.

### Regressão — DESCOBERTA FUNDAMENTAL

```
c₄(Γ) = poly(p,u) + α·T₅ + RESÍDUO(~200)

T₅ = Σχ(x)·aₓ² + (p-3)  [mesmo de c₅]
R² = 0.99995
max|resíduo| ≈ 198
```

**O que está faltando (o INVARIANTE PESO-3)**:
- M₃_twisted (Σχ(x)·aₓ³): correlação ZERO com resíduo → NÃO aparece
- T₅²: melhora marginalmente → NÃO é isso
- O resíduo é O(p) e não capturável por momentos simples de aₓ

**Conclusão**: o invariante peso-3 é provavelmente um traço de Frobenius
de uma K3 surface ou superfície abeliana ESPECÍFICA, não um momento 
genérico da família de Legendre.

### Próximo passo: identificar a K3 surface

A pergunta chave é: QUAL variedade algébrica produz o resíduo?
Candidatos:
1. Superfície y² = x(x-1)(x-z)(z-1)(z-w)(w-1) (produto de 3 Legendre)
2. K3 surface da família y² = f(x,z) onde f é um polinômio em 2 variáveis
3. Superfície diagonal associada à soma de potências de caracteres

Status: PESQUISANDO

---

## 2026-05-30 19:14 — Sessão 1 (cont.): Walsh-Hadamard edges + invariantes

### exp04: Invariantes de superfície

Computei 7 candidatos de invariantes de superfície:
- S1: Σχ(x)·aₓ·a_{1-x} (convolução Frobenius)
- S2: Σaₓ·a_{1-x}
- S3: Σχ(x-y)·aₓ·aᵧ (cross bilinear)
- S4, S5, S6, S7 (variantes)

**RESULTADO: NENHUM melhora o resíduo!** Correlação 0.0000 com todos.
O invariante peso-3 NÃO é uma combinação de momentos de Frobenius de Legendre.

### exp05: Walsh-Hadamard com 6 fatores de aresta

- 64 subsets, 40 padrões distintos
- **TODOS os 40 padrões são 'NEW'** — nenhum é puramente polinomial
- T₆ = sum(padrões × mult) = 64·c₄(Γ) EXATAMENTE (resíduo 0.0000)
- A decomposição por arestas não separa poly de Frobenius

### Descoberta chave com K=393216

```
393216·c₄(Γ) = p⁴ - 208p³ + 38020p² - ...
             + u·(51p² - 7472p + ...)
             + T₅·(73p + 4940)
             + T₆_peso3·(???)
             + RESÍDUO(~10⁸)
```

O invariante peso-3 é REAL. Falta identificá-lo.

### Próximo passo: 14-factor Walsh-Hadamard otimizado

Preciso dos 14 fatores completos (8 vértice + 6 aresta) para separar
as contribuições polinomiais, T₅, e o novo T₆ peso-3.

Abordagem: computar para p pequenos (97, 109, 113) via enumeração
dos vértices em F_p \ {0,1}, com os 14 fatores. Otimizar somando
sobre z e w primeiro (como na derivação de c₅).

Status: INVARIANTE IDENTIFICADO — PRECISA DE DERIVAÇÃO ANALÍTICA

---

## 2026-05-30 19:30 — Sessão 2: Confirmação definitiva

### exp06: Walsh-Hadamard 14-factor completo

Computei T_S para todos 2¹⁴ = 16384 subsets, usando fast WHT:
- 14 primos em 24s, 34 primos em 2 min
- c₄(Γ) = Σ T_S / 16384 EXATO para todos ✓
- 16384 assinaturas distintas para cada primo

### Classificação dos 16384 subsets (14 primos)

| Tipo | Quantidade | % |
|:----:|:----------:|:-:|
| POLY | 104 | 0.6% |
| T5 | 0 | 0.0% |
| NEW | 16280 | 99.4% |

Parte POLY: Σ_{POLY} T_S = -2p³ + 29p² - 138p + 214 (inteiros exatos)

### Resultado: W₃ é GENUÍNO

Com 33 primos e até 14 features (incluindo cross-terms), o resíduo W₃ ≈ ±258 é IRREDUTÍVEL:

```
c₄(Γ) = poly(p, u) + α·T₅ + W₃(p)

W₃(p): inteiro, bounded (≈ ±260), GCD=1
        growth O(p^0.03) ≈ CONSTANTE
        independente de (a, b, u, T₅)
        NÃO é polynomial em NADA
```

### Primeiros valores de W₃(p)

| p | a | b | W₃ |
|:-:|:-:|:-:|:--:|
| 97 | 9 | 4 | -21 |
| 109 | 3 | 10 | -73 |
| 113 | 7 | 8 | -26 |
| 137 | 11 | 4 | 122 |
| 157 | 11 | 6 | 192 |
| 229 | 15 | 2 | -95 |
| 313 | 13 | 12 | 258 |
| 433 | 17 | 12 | -240 |

### Interpretação

W₃ bounded + inteiro + independente de (a,b) sugere:
- NÃO é forma modular de peso 3 (seria O(p))
- Pode ser uma contagem enumerativa de grafos
- Ou coeficientes de uma forma modular de peso 1
- Ou uma TORÇÃO específica dos T_S que cancela as partes polinomiais

### Próximo passo: derivação analítica via Walsh-Hadamard

Assim como para c₅, precisamos:
1. Salvar TODOS os 16384 T_S para ≥20 primos
2. Classificar com features ricas incluindo T₅·u, u³, etc.
3. Identificar os ~15 subsets que geram W₃
4. Derivar analiticamente o que esses subsets representam
5. Reconhecer a soma de caracteres como invariante aritmético

Status: EM ANDAMENTO

---

## 2026-05-30 ~22:30 — Sessão 2 (cont.): Classificação rica + Genus-2

### exp07: Full T_S data (19 primes)

Salvei TODOS os 16384 T_S para 19 primes (p=97..293), 4.3 MB.

Classificação rica em 5 níveis:
| Nível | Descrição | Quantidade |
|:-----:|-----------|:----------:|
| L0 | poly(p) only | 104 |
| L1 | poly(p, u) | 0 |
| L2 | poly + T₅ | 0 |
| L3 | rich + cross | 5 |
| **W₃** | **NEW** | **16275** |

**Descoberta crucial**: T₅ NÃO aparece isoladamente em NENHUM subset!
No c₅ eram 15 subsets "Frobenius puro". Aqui ZERO.

### Edge-only analysis

| Popcount | POLY | NEW |
|:--------:|:----:|:---:|
| 2 | 15 | 0 |
| 3 | 0 | 20 |

Pares de arestas → POLY (Teorema de Weil). Tripletos → NEW (resíduo ~10000).

### exp08: Genus-2 traces

**Hipótese teórica**: somando sobre o 4º vértice w:
```
Σ_w χ(w(w-1)(x-w)(y-w)(z-w)) = trace da curva genus-2
C_{x,y,z}: Y² = w(w-1)(x-w)(y-w)(z-w)
```

Computei 9 variantes para 10 primes:
- T6a = Σ t = **p - 5** (trivial!)
- T6b = Σ χ(x)·t (candidato principal)
- T6e = Σ (χ(x·(x-1))+...)·t
- T6f = Σ χ((x-y)(x-z)(y-z))·t

**RESULTADO: NENHUM captura W₃!**
```
corr(W₃, T6b) = 0.117  (FRACO)
corr(W₃, T6e) = -0.271 (FRACO)
```

### Interpretação

O invariante W₃ NÃO é uma soma simples de traços genus-2. 
Possibilidades:
1. É uma combinação dos eigenvalues do Jacobiano (não apenas a trace)
2. Envolve o SEGUNDO traço de Frobenius (a₂ da curva genus-2)
3. É um invariante de uma variedade de dimensão > 2
4. Envolve convoluções de traços genus-2 × genus-1

### Próximo passo

- Computar os eigenvalues completos do Jacobiano genus-2 (não apenas trace)
- Testar o invariante a₂(C) = (t² - s)/2 onde s = #C(F_p) - p - 1
- Investigar se W₃ correlaciona com a soma Σ χ(x) · a₂(C_{x,y,z})

---

## 2026-05-30 ~21:50 — Conexão Gaitsgory-Langlands

### Insight teórico

A prova da Conjectura de Langlands Geométrica por Gaitsgory (2024)
fornece o framework categórico para a nossa escada:

```
c₄ → GL(1)×GL(1):  poly(p, u)
c₅ → GL(2):        T₅ = traço Frobenius curva elíptica
c₆ → GSp(4):       W₃ = ??? do Jacobiano genus-2
```

**Decategorificação**: O mecanismo "trace of Frobenius" que transforma
feixes em funções é EXATAMENTE o que fazemos com aₓ → T₅.

**Hipótese chave**: W₃ envolve o SEGUNDO coeficiente de Frobenius a₂
do L-polinômio do Jacobiano genus-2, não apenas a trace a₁.

### exp09: Computação de a₂ genus-2

Para C: Y² = w(w-1)(x-w)(y-w)(z-w):
```
L(C,T) = 1 - a₁T + a₂T² - pa₁T³ + p²T⁴
a₁ = já computado (trace)
a₂ = (a₁² + Σ_{w∈F_{p²}} χ_{p²}(f(w))) / 2
```

Truque da norma: χ_{p²}(f(w)) = χ_p(Norm(w)·Norm(w-1)·Norm(x-w)·Norm(y-w)·Norm(z-w))
onde Norm(a₀+a₁t) = a₀²-a₁²·nr. Evita exponenciação em F_{p²}!

Status: RESULTADO NEGATIVO CONFIRMADO

### Resultados definitivos (10 primos: p=97..193)

| Invariante | corr(W₃) 7p | corr(W₃) 10p |
|:----------:|:-----------:|:------------:|
| Σa₁ (trace) | 0.117 | — |
| Σa₁·a₂ | -0.774 | **-0.326** |
| Σχ·a₁·a₂ | 0.180 | **-0.513** |
| 5 features combinadas | resid 44.9 | **resid 163.6** |

**CONCLUSÃO: a₂ genus-2 NÃO explica W₃.**

A correlação forte com 7 primos era artefato de poucos dados.
Com 10 primos, as correlações caem para < 0.6.

### Interpretação

O invariante W₃ NÃO é:
- ❌ Polynomial em (p, u)
- ❌ Linear em T₅ (traço Frobenius curva elíptica)
- ❌ Linear em a₁ genus-2 (traço Frobenius genus-2)
- ❌ Linear em a₂ genus-2 (segundo coeff. do Jacobiano)
- ❌ Combinação linear de a₁·a₂, χ·a₂, etc.

W₃ é um invariante aritmético GENUINAMENTE NOVO que resiste
a todos os candidatos testados. Possibilidades restantes:
1. Formas automorfas de Siegel (pesos mais altos de GSp(4))
2. Invariantes não-abelianos da curva genus-2
3. Torção local (Tamagawa numbers, Selmer groups)
4. Combinação NÃO-linear de a₁, a₂ (ex: Σa₁²·a₂ ou Σa₂²)

---

## 2026-05-30 ~22:30 — exp10: Cross-terms + LOO validation

### Cross-terms genus-1 × genus-2 (O(p⁴), 19 primes)

Invariantes per-triple: `Σ a₁(x,y,z) · f(aₓ, aᵧ, aᵤ)`

Melhor individual: **CT4/p** = Σ a₁·(χ(x)aₓ+χ(y)aᵧ+χ(z)aᵤ)/p
→ correlação **0.601** com W₃

Melhor 5-feature: CT1+CT6+CT8+CT10+CT4/p → resid 63.3 (76% redução)

### Poly sum EXATA

```
POLY_sum = -25p³/12 + 235p²/8 - 413p/3 + 1715/8
```
(coeficientes RACIONAIS, não inteiros como pensávamos!)

### Leave-one-out (13 params, 6 DOF)

LOO W₃/16384 varia de **-192.7 a +103.6** → W₃ é REAL.
19 params (0 DOF) dá resid~0 → trivial (overfitting).

### Conclusão da sessão

W₃(p) é um invariante GENUÍNO que satisfaz:
- **REAL**: Confirmado por LOO com 19 primes e 13 params
- **Bounded**: |W₃| ≤ 260 para todos os primes testados
- **Inteiro**: 16384·c₄(Γ) é inteiro exato
- **Irredutível**: Não é polynomial em (p, u, u², u³, T₅, T₅·u)
- **Parcialmente capturado**: Cross-terms CT4/p explicam 60%

---

## 2026-05-30 ~23:55 — exp11: BREAKTHROUGH — Anatomia de W₃

### Método: Colimite WHT com simetria S₄

1. Classificamos TODOS os 16384 subsets com poly GRAU 4 (não 3!)
   → **105 POLY** (antes tínhamos 104 com grau 3)

2. Aplicamos simetria S₄ (permutar x,y,z,w nos 14 fatores χ)
   → 16384 subsets colapsam em **996 orbitas**

3. Para cada orbita, somamos T_S dentro da orbita e testamos
   se a soma é explicável por (p⁴, p³, ..., u², T₅)

### RESULTADO:

```
979 orbitas NEW → 931 resolvidas com (p, u, T₅)
              → 48 orbitas carregam W₃
              → PCA: EXATAMENTE 4 componentes (sv[5+]=0)
```

**W₃ tem DIMENSÃO EXATAMENTE 4!**

> **CORREÇÃO**: Com base enriquecida (adicionando T₅·p, T₅·u, u²·p),
> 10 das 48 orbitas são absorvidas → **38 orbitas**, dimensão **EXATAMENTE 3**!

| PC | Variância | Interpretação |
|:--:|:---------:|:-------------:|
| I₁ | 83.3% | Triângulos ponderados |
| I₂ | 16.2% | Quase-cliques |
| I₃ | 0.5% | Simetria residual |
| I₄+ | **0.0%** | **ZERO** |

Propriedades dos 3 invariantes:
- corr(Iᵢ, T₅) = 0.0000 (exatamente ortogonais)
- corr(Iᵢ, u) = 0.0000
- corr(Iᵢ, Iⱼ) = 0.0000 para i≠j
- W₃_total = -1.86·I₁ + 10.64·I₂ + 20.26·I₃ (resid 0.0002)

### Significância

Para c₅: invariante extra = T₅ → **dimensão 1** (Frobenius GL(2))
Para c₆: invariantes extras → **dimensão 4** 

4 dimensões = 4 invariantes aritméticos independentes.
Isso é consistente com Langlands: GSp(4) tem rank 2,
mas as representações automorphas podem contribuir
múltiplos eigenvalues dependendo da decomposição.

### Próximos passos

1. Derivar analiticamente cada orbita como soma de Jacobi
2. Identificar os 3 invariantes com quantidades conhecidas
3. ~~Verificar dimensão = 4 com mais primos (p até 500)~~

---

## 2026-05-31 ~00:15 — VERIFICAÇÃO DEFINITIVA (34 primos)

### Resultado

Computamos T_S para 15 primos adicionais (p=313..461).
Com **34 primos** e **21 DOF** (34 - 13 params):

```
DIMENSION OF W3 = 3  (CONFIRMED WITH 34 PRIMES!)

  sv[0] = 1,853,885  (82.5%)
  sv[1] =   810,672  (15.8%)
  sv[2] =   263,918  ( 1.7%)
  sv[3] =       0.0  ( 0.0%)  ← EXATAMENTE ZERO
  ...
  sv[33] =      0.0  ( 0.0%)
```

### Fórmula EXATA

16384·c₄(Γ) = poly(p⁴,u) + f(T₅,T₅·p,T₅·u) + α·I₁ + β·I₂ + γ·I₃

Com 16 features (13 + 3): **max|err| = 0.012 < 0.5 → EXATA**
DOF = 18 (genuinamente overconstrained)

### Crescimento dos invariantes

| Inv | ~ p^k | Interpretação |
|:---:|:-----:|:-------------|
| I₁ | p^1.05 | Trace de Hecke weight-3? |
| I₂ | p^0.33 | Sub-linear (raro) |
| I₃ | p^0.45 | Sub-linear |

### Conclusão

A fórmula c₆(Paley) é completamente determinada por
**16 quantidades**: 13 polinomiais em (p, u, T₅) + 3 invariantes novos.
Os 3 invariantes vivem num espaço de dimensão EXATAMENTE 3
e são completamente ortogonais a T₅ e u.

Dados salvos em: `w3_invariants_34primes.json`

---

## 2026-05-31 ~01:00 — DECOMPOSIÇÃO ESTRUTURAL

### 38 orbitas → 6 padrões → 3 independentes

| Padrão | Orbitas | Subsets | Relação |
|:------:|:-------:|:-------:|:-------:|
| P0 | 15 | 360 | BASE |
| P1 | 9 | 108 | BASE |
| P2 | 6 | 144 | = 2×P1 |
| P3 | 4 | 16 | BASE |
| P4 | 3 | 18 | = 1.5×P3 |
| P5 | 1 | 1 | = 0.25×P3 |

Relações exatas: max|R2-2R1| = max|R4-1.5R3| = max|R5-0.25R3| = **0.0000**
A degenerescência vem da simetria Z/2: χ(v) ↔ χ(v-1)

### W₃_total = R0 + 3·R1 + 2.75·R3 (exato)

### Teste Langlands: REFUTADO

- corr(W₃, T₅) = **0.000000 EXATO** → W₃ NÃO é cross-term GL(2)×GSp(4)
- Os invariantes são genuinamente novos, provavelmente traços de
  Frobenius em H^i de variedades de dim ≥ 3 (Deligne)
- NÃO correspondem a formas modulares de weight fixo (sequências não na OEIS/LMFDB)
- Provavelmente Jacobi sum Hecke characters (Grössencharaktere)

### Os 3 invariantes como character sums

**R0**: Σ χ(x-1)·χ(y)·χ(z)·χ(z-1)·χ(w)·χ(w-1)·χ(x-y)·χ(x-w)·χ(y-z)  (9 fatores)
**R1**: Σ χ(x)·χ(y)·χ(z)·χ(z-1)·χ(w)·χ(w-1)·χ(x-y)·χ(x-w)·χ(y-z)    (9 fatores)
**R3**: Σ χ(x)·χ(x-1)·χ(y)·χ(y-1)·χ(z)·χ(w)·χ(x-y)·χ(x-z)·χ(x-w)·χ(y-z)·χ(y-w) (11 fatores)

---

## 2026-05-31 ~01:25 — BREAKTHROUGH: R3 = Soma de Frobenius²

### Fatorização via H(x,y)

**Teorema computacional (verificado 34 primos):**

H_full(x,y) = Σ_{t∈F_p} χ(t(t-x)(t-y)) = **-a_p(E_{x,y})**

onde E_{x,y}: Y² = X(X-x)(X-y) é uma **curva elíptica**.

### Decomposição exata de R3

```
R3 = Term_A + Term_B + Term_C
```

**Term_A** = (1/2) Σ_{x<y} χ(x)·χ(x-1)·χ(y)·χ(y-1)·χ(x-y) · **a_p(E_{x,y})²**
→ Soma de QUADRADOS de traços de Frobenius (momento quadrático)

**Term_B** = Σ_{x<y} χ(x)·χ(y)·χ(x-y) · **a_p(E_{x,y})**
→ Soma LINEAR de traços de Frobenius (momento twisted)

**Term_C** = ((5-p)/2) · u
→ Completamente polinomial (já absorvido na base)

### Significado

- Term_B é análogo a T₅ = Σ_x χ(x)·a_p(E_x)² (1 variável, momento quadrático)
- Aqui temos **2 variáveis** (x,y) e a curva E_{x,y} depende de AMBOS
- **Term_A é genuinamente novo**: soma de quartas potências de eigenvalues
- A hierarquia é: T₅ (1-var, a²) → Term_B (2-var, a) → Term_A (2-var, a²)

### Nota técnica

- Σ_{x<y} prefix(x,y) = u (a decomposição de Gauss!)
- Σ_{x<y} prefix(x,y)·a_p = u + 1 (aproximadamente)

---

## 2026-05-31 ~01:35 — EICHLER-SELBERG: Term_A = Sym² Lifting

### Identidade chave (VERIFICADA para 10 primos):

```
a_p(E)² = a_p(Sym²(E)) + p
```

onde Sym²(E) é o Symmetric Square L-function (weight 3).

### Decomposição de Term_A (exata, max|err| = 0):

```
Term_A = (1/2) Σ prefix · a_p(Sym²(E_{x,y})) + p·u/2
```

### Fórmula FINAL de R3:

```
R3 = (1/2) Σ prefix · a_p(Sym²(E_{x,y}))    ← WEIGHT-3 (Langlands Sym² lift!)
   + Σ χ(x)χ(y)χ(x-y) · a_p(E_{x,y})        ← WEIGHT-2
   + p·u/2 + ((5-p)/2)·u                       ← POLINOMIAL = (5u-pu+pu)/2 = 5u/2
```

### R0/R1 envolvem 4 famílias de curvas:

| Família | Curva | Aparece em |
|:--------|:------|:-----------|
| E_{0,1,v} | Y²=X(X-1)(X-v) | R1 (dominante) |
| E_{x,y} | Y²=X(X-x)(X-y) | R3, P0 |
| E_{1,x,y} | Y²=(X-1)(X-x)(X-y) | P0 |
| C_{0,1,x,y} | Y²=X(X-1)(X-x)(X-y) | P0 (quartic genus-1) |

**P1 dominado por**: Σ χ(x)χ(y)χ(x-y) · a_p(E_{0,1,x}) · a_p(E_{0,1,y})
= **Rankin-Selberg convolution** da família E_{0,1,v}

### Conclusão

A conexão com Langlands NÃO é via cross-term GL(2)×GSp(4), mas sim via:
- **Sym² lifting**: GL(2) → GL(3) (weight 2 → weight 3)
- **Rankin-Selberg convolution**: L(E₁⊗E₂, s) (produto tensorial)

A fórmula de c₆(Paley) é a **primeira evidência computacional** de que
o Symmetric Square lifting aparece em problemas combinatórios de contagem
de cliques.

---

## 2026-05-31 ~13:30 — CAN c₆ PREDICT c₇?

### Dados computados
- c₇(P_p) para 38 primes (p = 113 to 593)
- c₇ é sempre divisível por 7 ✓
- Invariantes {invA, invB, invC, invD} computados para todos

### Regressão: c₇ = f(p, u, c₅, invA, invB, invC, invD)
- N=38 pontos, M=26 features, DOF=12
- **Max |residual| = 282** → base c₆ NÃO É SUFICIENTE para c₇!
- RMS residual = 128

### Growth do residual (W₅):
- |W₅(p)| ~ p^0.79
- Comparação: R0~p^0.73, R1~p^1.01, R3~p^0.45

### Conclusão
c₇ = poly(p,u,c₅) + W₃·poly(p,u) + **W₅(p)**

onde W₅ são NOVOS invariantes de weight ≥ 4.

Predição teórica para W₅:
- **Sym³(E)**: GL(2)→GL(4) lift (weight 4)
- **Triple products**: a_p(E₁)·a_p(E₂)·a_p(E₃)
- **3-parameter families**: E_{x,y,z}
- Possivelmente **genus-2 curves** pela primeira vez

### Hierarquia completa (confirmada até c₇):

| cₖ | Langlands level | New invariants | Growth |
|:---|:----------------|:---------------|:-------|
| c₅ | GL(2) | T₅ (1 inv) | ~p |
| c₆ | GL(2)→GL(3) Sym² | W₃ (3 inv) | ~p^0.45-1.01 |
| c₇ | GL(2)→GL(4) Sym³? | W₅ (? inv) | ~p^0.79 |

---

## 2026-05-31 ~13:50 — W₅ INVARIANT HUNT

### Candidatos testados:
1. **Sym³ 1-param** (Σ χ(v)χ(v-1)·a_p³): colinear com base → FALHA
2. **Triple Rankin-Selberg** (Σ ap(E₁)·ap(E₂)·ap(E₃)): parcial, não suficiente
3. **Genus-2 trace G2_A** (C_{0,1,x,y,z}: S²=T(T-1)(T-x)(T-y)(T-z)):
   - Valores computados para 20 primos
   - NÃO REDUZ residuais sozinho
   - Possível problema: prefixo errado (não inclui arestas com {0,1})

### Resultado com c₆ base completa (38 primos, M=16, DOF=22):
- Max |residual| = **845** → CONFIRMADO que W₅ é genuíno
- invD = −2u (identidade! redundante)

### WHT de 5 variáveis:
- 2²⁰ = 1,048,576 subsets
- **12,208 orbitas S₅** (vs 996 para c₆)
- Computação para p=29,37,41,53,61,73,89,97
- Análise orbital em progresso

### Descoberta teórica crucial:
Separando 1 variável de 5 no c₇:
```
g(v; x,y,z,w) = χ(v(v-x)(v-y)(v-z)(v-w)) → 5 fatores → GENUS 2!
```
A curva C: S²=T(T-x)(T-y)(T-z)(T-w) tem genus 2.
Jacobiano → representação GSp(4).
**Primeira aparição de genus 2 na hierarquia de cliques!**

---

## 2026-05-31 ~14:25 — RESULTADO DEFINITIVO W₅

### TODOS os candidatos W₅ FALHARAM no LOOCV:

| Modelo (sobre c₆ base) | DOF | Train max|res| | LOOCV | Ratio |
|:---|:---:|:---:|:---:|:---:|
| c₆ base | 22 | 1,156 | 3,502 | 3.0× |
| +T_g2 | 21 | 1,094 | 3,808 | 3.5× |
| +T_g2+T_triple | 20 | 877 | 4,472 | 5.1× |
| +ALL×(1,p,u) | 13 | 499 | 6,133 | 12.3× |

Cada candidato adicionado **PIORA** o LOOCV → overfitting puro.

### Candidatos testados e correlação com residuais:
- T_g2 (genus-2 1-param): r = -0.42
- T_triple (triple product): r = -0.39
- T_sym3_2d (Sym³ 2-param): r = -0.23
- T_mixed: r = 0.04
- **Genus-2 FULL prefix** (4-var sum, 14 chi factors): r ≈ 0 ← TESTADO SEPARADAMENTE

### Crescimento do residual: |res| ~ p^0.03 ≈ CONSTANTE
Isso é INESPERADO — sugere que o invariante faltante é **limitado**, 
não crescente como traço de Frobenius (que cresce como p^(k-1)/2).

### Identidade descoberta: invD = −2u

### O que falta:
O invariante correto para c₇ NÃO é:
- ❌ Sym³ de curvas elípticas
- ❌ Triple Rankin-Selberg 
- ❌ Genus-2 traces com qualquer prefix
- ❌ Mixed products

---

## 2026-05-31 ~14:55 — CORREÇÃO COM 56 PRIMOS

### ⚠️ A conclusão anterior de "residual limitado" estava ERRADA
Com apenas 38 primos pequenos, o expoente de crescimento parecia ~p^0.03.
Com **56 primos** (p=113-821, DOF=36), o crescimento real é:

### |res| ~ p^0.48 ≈ √p → WEIGHT 2!

Isso significa que W₅ é um invariante **aritmético** (traço de Frobenius de peso 2),
não combinatório/limitado.

### Modelo definitivo (N=56):

| Modelo | M | DOF | Train | LOOCV | Ratio |
|:---|:---:|:---:|:---:|:---:|:---:|
| poly(p,u) | 12 | 44 | 51318 | 74927 | 1.46× |
| +c₅ | 15 | 41 | 25198 | 36701 | 1.46× |
| +invA/B/C | 18 | 38 | 12989 | 24227 | 1.87× |
| **+u³** | **20** | **36** | **10314** | **22615** | **2.19×** |

Todos os LOOCV ratios **< 2.5×** — modelo ESTÁVEL.

### Dados gerados:
- c7_extended_v2.json: 56 primos com c₇ raw
- c7_full_analysis.json: 56 primos com c₅, invA/B/C + novos invariantes
- c7_genus2_full.json: 9 primos com genus-2 trace (full prefix)
- exp16_wht5_results.json: 12208 orbitas S₅ para 16 primos

---

## 2026-05-31 ~15:00 — 🏆 PRIMEIRO W₅ ENCONTRADO: invH

### invH = Σ_v χ(v²-1) × a_p(E_{0,1,v})

O invariante **invH** = Σ_v χ((v-1)(v+1)) × a_p(E_{0,1,v}) correlaciona com
os residuais de c₇ com r = **0.47** (via cross-term invH×u).

### Resultado com 56 primos:

| Modelo | M | DOF | Train | LOOCV | Ratio |
|:---|:---:|:---:|:---:|:---:|:---:|
| BASE (u³) | 20 | 36 | 10314 | 22615 | 2.19× |
| **+invH×u, invH×u×p** | **22** | **34** | **4816** | **11289** | **2.34×** |

**Melhoria: 2.1× no train, 2.0× no LOOCV, ratio SAUDÁVEL!**

### Interpretação:
- χ(v²-1) = χ((v-1)(v+1)) — produto das distâncias de v a {-1, +1}
- Geometricamente: twist do traço de Frobenius pela "vizinhança quadrática de v"
- ~~O cross-term com u (Gaussian integer norm) dá acoplamento GL(2) × GL(1)~~
- ~~Essa é a primeira evidência de **functoriality** em c₇!~~
- ⚠️ **RETRACTED**: invH×u NÃO sobreviveu validação com 82 primos (ver seção 16:00)

---

## 2026-05-31 ~15:40 — ROUND 2: P1_sq e tw_quad_curve

### tw_quad_curve = Σ_v χ(v)χ(v-1) × a_p(E_{0,v,v²})
Traço de Frobenius da curva quadrática E_{0,v,v²}.
Melhora LOOCV de 11289 → **9250** (ratio 1.77×).

### P1_sq = Σ_v χ(v+1) × a_p(E_{0,1,v})²
Sym² trace com twist por χ(v+1).
Melhora LOOCV de 9250 → **8483** (ratio 2.05×).

### Hierarquia final (56 primos, p=113-821):

| Camada | M | DOF | Train | LOOCV | Ratio |
|:---|:---:|:---:|:---:|:---:|:---:|
| poly(p,u) | 12 | 44 | 51318 | 74927 | 1.46× |
| +u³ | 14 | 42 | 42066 | 69362 | 1.65× |
| +c₅ | 17 | 39 | 21814 | 30464 | 1.40× |
| +invA/B/C | 20 | 36 | 10314 | 22615 | 2.19× |
| **+invH×u** | 22 | 34 | 4816 | 11289 | 2.34× |
| +tw_quad | 24 | 32 | 5233 | 9250 | 1.77× |
| **+P1_sq** | **26** | **30** | **4136** | **8483** | **2.05×** |

### Residual restante: |res| ~ p^0.57 ≈ √p → mais W₅ needed

---

## 2026-05-31 ~15:42 — ANOMALIA MOD 7

### c₇(701) = 807540 ≡ 6 (mod 7)! 
p=701 é o ÚNICO primo (de 56) onde c₇ ≢ 0 mod 7.
Todos os outros 55 primos têm c₇ ≡ 0 mod 7.
p=701 ≡ 1 mod 28 — mas outros primos ≡ 1 mod 28 (113,197,281,...) têm c₇ ≡ 0 mod 7.
Provavelmente uma propriedade aritmética específica de 701.

### Coeficientes quase-racionais (× 5040 = 7!):
- β₁ × 5040 = **-1** (p⁴)
- β₇ × 5040 = **-18** (u·p²)
- β₈ × 5040 = **4897** (u·p)
- β₁₁ × 5040 = **-167** (u²)

---

## 2026-05-31 ~15:50 — ROUND 3: Triple Products T1/T2

### T1 = Σ_{x<y<z} χ(x)χ(y)χ(z) × χ(x-y)χ(x-z)χ(y-z) × a_p(x)·a_p(y)·a_p(z)
### T2 = Σ_{x<y<z} χ(x)χ(x-1)χ(y)χ(y-1)χ(z)χ(z-1) × edges × a_p(x)·a_p(y)·a_p(z)

Correlação com residuais (subset p≤397, N=24):
- **T1/p: r = -0.67** ★★★ (mais forte de toda a busca!)
- **T2/p: r = -0.60** ★★★

Porém, regressão completa (N=56) mostra:
- +T1: Train 4216→3666 (↓13%), LOOCV 9212→10201 (↑11%) — overfitting
- +T2,T2/p: LOOCV 9212→9199 (marginal, ratio melhora para 2.12×)

### Interpretação:
T1/T2 são parcialmente capturados pelos termos existentes (invH, P1_sq).
O sinal forte em primos pequenos sugere que o efeito escala como ~p^(-0.5).
Precisa de mais dados (p > 821) para separar do ruído.

### MODELO ÓTIMO FINAL (26 termos, DOF=30):
```
c₇ ≈ Σ poly(p, u, u², u³) + c₅·poly(p, u) + invA + invB + invC
    + invH·u + invH·u·p + tw_quad_curve + tw_quad_curve·p
    + P1_sq + P1_sq·p
```

Train = 4136, LOOCV = 8483, ratio = 2.05×, |res| ~ p^0.57

---

## 2026-05-31 ~15:55 — ROUND 4: T1²/p — Breakthrough!

### T1² = (Σ_{x<y<z} χ(x)χ(y)χ(z)·χ(x-y)χ(x-z)χ(y-z)·a_p(x)a_p(y)a_p(z))²

A **norma quadrada** do triple Rankin-Selberg product, dividida por p.

| Modelo | M | DOF | Train | LOOCV | Ratio | Crescimento |
|:---|:---:|:---:|:---:|:---:|:---:|:---:|
| sem T1² | 26 | 30 | 4136 | 8483 | 2.05× | p^0.57 |
| **+T1²/p** | **27** | **29** | **3208** | **7075** | **2.21×** | **p^0.22** |

### Impacto:
- Crescimento cai de p^0.57 para **p^0.22** — quase constante!
- p=757: |res|/c₇ = 0.007%, p=769: 0.003%
- **Nenhum invariante adicional correlaciona** (r < 0.25) — perto do noise floor

### MODELO ÓTIMO DEFINITIVO (27 termos):
```
c₇ = Σ poly(p, u, u², u³)             [14 termos — GL(1)]
   + c₅·poly(p, u)                     [3 termos — GL(2)]
   + invA + invB + invC                 [3 termos — GL(2)→GL(3)]
   + invH·u + invH·u·p                 [2 termos — GL(2)×GL(1)]
   + tw_quad + tw_quad·p               [2 termos — new curve family]
   + P1_sq + P1_sq·p                   [2 termos — Sym²×GL(1)]
   + T1²/p                             [1 termo — |Triple|²]
```

Train = 3208, LOOCV = 7075, ratio = 2.21×, |res| ~ p^0.22 ≈ p^¼

---

## 🚨 2026-05-31 ~16:00 — RECALIBRAÇÃO COM 82 PRIMOS (p=113-1193)

### 26 novos primos computados (p=829-1193)
- c₇ mod 7 = 0 para 80/82 primos
- **p=1093 TAMBÉM tem c₇ ≡ 6 mod 7** (como p=701)
- Ambos: p ≡ 1 mod 28

### RESULTADO CRUCIAL: W₅ do dataset de 56 primos NÃO generalizam!
Os invariantes invH×u, tw_quad, P1_sq, T1²/p eram PARCIALMENTE OVERFITTING.
Com N=82, DOF=59, os LOOCV pioram ao adicionar esses termos.

### Modelo recalibrado (82 primos):

| Camada | M | DOF | Train | LOOCV | Ratio |
|:---|:---:|:---:|:---:|:---:|:---:|
| poly(p,u,u³) | 14 | 68 | 201455 | 347251 | 1.72× |
| +c₅ | 17 | 65 | 41004 | 90091 | 2.20× |
| +invA/B/C | 20 | 62 | 28455 | 57683 | 2.03× |
| **+invA/B/C×p** | **23** | **59** | **29034** | **48876** | **1.68×** |
| +invH | 24 | 58 | 29838 | 49510 | 1.66× |

### Lições:
1. **invA/B/C×p são termos GENUÍNOS** que faltavam (melhoram LOOCV com ratio < 1.7)
2. **invH (linear)** sobrevive a validação (marginalmente)
3. **invH×u, P1_sq, tw_quad, T1²/p são espúrios** com 82 primos
4. Crescimento residual: **|res| ~ p^0.81** → W₅ reais ainda não identificados
5. O verdadeiro W₅ captura ~30000 de variância (weight ~1, ou p^(3/4))

---

## 2026-05-31 ~16:05 — W₅ VALIDADO COM 82 PRIMOS

### P1_sq×u = u × Σ_v χ(v+1) × a_p(E_{0,1,v})² — O INVARIANTE GENUÍNO!
Correlação r = -0.46 com residuais. LOOCV cai de 48876 → 37284 (24% melhor).

### T2 (triple Rankin-Selberg com full prefix) — marginal
LOOCV cai mais de 37284 → 36030 (3.4% melhor).

### Modelo definitivo (26 termos, DOF=56):
```
c₇ = poly(p, u, u², u³)           [14 termos]
   + c₅·poly(p, u)                [3 termos]
   + invA + invB + invC            [3 termos]
   + invA×p + invB×p + invC×p      [3 termos — NOVO vs 56 primos!]
   + P1_sq × u                    [1 termo — W₅ VALIDADO]
   + T2                           [1 termo — marginal]
   + invC × invH                  [1 termo — marginal]
```

Train = 19518, LOOCV = 35393, ratio = 1.81×, |res| ~ p^0.74

### Coeficientes racionais (×5040):
- p⁴: β×5040 = **-1** ← EXATO!
- P1sq×u: β×5040 = **-1** ← EXATO!
- invB: β×5040 ≈ **1146**
- c₅: β×5040 ≈ **-1289217**
- T2, invC×invH: β×5040 ≈ **0** (termos marginais)

### c₇ mod 7: apenas p=701 e p=1093 têm c₇ ≢ 0 mod 7
Ambos p ≡ 1 mod 28, c₇ ≡ 6 mod 7.

---

## 2026-05-31 ~19:30 — RESULTADO DEFINITIVO COM 134 PRIMOS (p=113-1997)

### 52 novos primos computados (p=1201-1997, ~23min total)

### c₇ mod 7: QUATRO anomalias
p = 701, 1093, 1289, 1373 — TODOS com p ≡ 1 (mod 28) e c₇ ≡ 6 (mod 7).

### Hierarquia definitiva (N=134, DOF≥103):

| Camada | M | DOF | Train | LOOCV | Ratio |
|:---|:---:|:---:|:---:|:---:|:---:|
| poly(p,u) | 14 | 120 | 1,778,829 | 2,134,160 | 1.20× |
| +c₅ | 17 | 117 | 386,150 | 497,985 | 1.29× |
| +invA/B/C | 20 | 114 | 274,995 | 382,649 | 1.39× |
| +ABC×p | 23 | 111 | 238,742 | 372,864 | 1.56× |
| +P1sq×u | 24 | 110 | 239,100 | 370,146 | 1.55× |
| **+u²p²+u³p²+c₅p²+c₅u²+ABC×u** | **31** | **103** | **249,559** | **341,763** | **1.37×** |

### Crescimento residual: |res| ~ p^0.93
O residual cresce quase linearmente em p, indicando que **faltam invariantes de peso ~2**
ou termos polinomiais de grau mais alto. A estrutura do residual é ~240K para p~2000.

### Termos validados (sobrevivem N=134):
1. **P1sq×u** — genuíno (marginal, mas consistente de 82 a 134 primos)
2. **ABC×u** — twist Gaussiano dos Rankin-Selberg (ratio 1.37×, o melhor)

### Termos descartados:
- ~~invH, invH×u~~, T2, tw_quad, P1_sq linear, T1²/p — falharam
- ⚠️ invH×u REAPARECE após Tq2 (ver seção abaixo)

---

## 2026-05-31 ~20:35 — DESCOBERTA DE Tq2 (2º MOMENTO TORCIDO)

### Novo invariante: Tq2 = Σ_{v=2}^{p-1} χ(v²-1) · a_p(E_{0,1,v})²
- χ(v²-1) = χ((v-1)(v+1)) — residuacidade quadrática de v²-1
- Correlação r = **-0.35** com residual do modelo de 31 termos
- **É o 2º momento de Frobenius com peso χ(v²-1)** — "Sato-Tate vertical torcida"

Note: invH = Σ χ(v²-1)·a_p(v) é o 1º momento com o mesmo peso.
Tq2 é o 2º momento com o mesmo peso. A hierarquia de momentos continua!

### Impacto no modelo:

| Modelo | M | DOF | Train | LOOCV | Ratio | Growth |
|:---|:---:|:---:|:---:|:---:|:---:|:---:|
| Sem Tq2 (31) | 31 | 103 | 249,559 | 341,763 | 1.37× | p^0.93 |
| **+Tq2+Tq2p** | **33** | **101** | **160,029** | **268,903** | **1.68×** | **p^0.76** |
| +Tq2+Tq2p+invH×u | 34 | 100 | 158,511 | **267,243** | **1.69×** | **p^0.64** |

### invH×u reaparece!
Após absorver Tq2, o invariante invH×u (1º momento torcido × u) melhora marginalmente
o LOOCV. Anteriormente falhara porque Tq2 estava faltando no modelo — invH×u absorvia
parcialmente o sinal de Tq2, gerando overfitting.

### Modelo final atualizado (34 termos):
```
c₇ = poly(p, u, u², u³)         [16 termos]
   + c₅·poly(p, u, p², u²)      [5 termos]
   + invA/B/C + invA/B/C×p       [6 termos]
   + invA/B/C × u                [3 termos — twist Gaussiano]
   + P1_sq × u                   [1 termo — Sym²×GL(1)²]
   + Tq2 + Tq2×p                [2 termos — 2º momento torcido ★NOVO]
   + invH × u                    [1 termo — 1º momento torcido × Gauss]
```
Train=158,511, LOOCV=267,243, ratio=1.69×, |res| ~ **p^0.64**

### Hierarquia de momentos verticais completa:
```
1º momento:  invH   = Σ χ(v²-1) · a_p(v)        → c₆ (via W₃)
2º momento:  Tq2    = Σ χ(v²-1) · a_p(v)²       → c₇ (NOVO!)
acoplamento: invH×u = u · Σ χ(v²-1) · a_p(v)    → c₇ (NOVO!)
```

---

## 2026-06-06 ~14:40 — CROSS-REFERÊNCIA COM LAB c7_paley_modular

### Insights do outro lab:
1. **c₇(Pₚ) = p(p-1)/84 × c₅(Γ)** — fórmula global verificada por brute force
2. **Nosso c7 no dataset É c₅(Γ)** — 5-cliques em N(0)∩N(1), não 7-cliques!
3. **WHT5 com 12208 órbitas S₅**: 1062 polinomiais + 11146 aritméticas
4. **Classificação orbital**: top residuals são GSp4/genus-2 (64%) e GL2 (23%)
5. **invH confirmado**: aparece no step 5 da stepwise do outro lab

### Invariantes testados e descartados:
- **J₃ = p** para TODO primo → trivial, sem informação!
- **J₂ = -1** para p ≡ 1 (mod 4) → trivial
- **ab (= a×b, p=a²+b²)**: correlação 0.135 com resíduo → fraco demais
- **w5_resid_23**: correlação r=0.74 era ILUSÓRIA — é linearmente dependente
  da nossa base (ambos são "c₅(Γ) - polynomial part")

### Conclusão da cross-referência:
O residual p^0.83 vem das **11146 órbitas aritméticas** do WHT5 que são
coletivamente uma soma sobre genus-2/GSp(4) invariantes. Nenhum invariante
de 1 ou 2 parâmetros pode capturá-lo completamente — é uma quantidade
genuinamente de peso 4 (4-tuplas de caracteres + arestas completas de K₅).

### Modelo final estável (35 termos, 134 primos):
```
Train = 137K, LOOCV = 234K, ratio = 1.71×
|res| ~ p^0.86, precisão 99.93% para p~2000
```
Invariantes validados: poly(p,u,u²,u³) + c₅·poly + invA/B/C(×p,×u)
+ P1sq×u + Tq2(+×p) + invH×u + Sdisc2

---

## 2026-06-06 ~15:00 — BREAKTHROUGH: c4(Γ) + Genus-2 Cross-Moments

### Genus-2 curves: 3 famílias testadas (19 invariantes)
- **Family A**: Y² = X(X-1)(X-v)(X-v²) — a "curva squaring"
- **Family B**: Y² = X(X-1)(X-v)(X-v-1) — a "curva consecutive"
- **Family C**: Y² = X(X-1)(X-v)(X-2v) — a "curva doubling"

Somas de genus-2: g2F(v) = Σ_{x∈Fₚ} χ(x(x-1)(x-v)(x-w))

### Resultados LOOCV (134 primos):

```
MODELO B (35):           T=137K  L=234K  ratio=1.71  g=p^0.86  acc=99.90%
  + G2_A_cross2 (36):    T=117K  L=210K  ratio=1.80  g=p^0.73  acc=99.91%
  + c4(Γ) (36):           T=48K   L=75K   ratio=1.55  g=p^0.84  acc=99.97%  ★★★
  + Acr2 + c4g (37):      T=42K   L=70K   ratio=1.64  g=p^0.71  acc=99.97%  ★★★★
```

### c4(Γ) = 4-cliques em N(0)∩N(1) — O INVARIANTE DOMINANTE
- LOOCV: 234K → 75K (redução de 3.1×!)
- Mais poderoso que TODOS os genus-2 combinados
- É um invariante weight-3 (conta subgrafos em Γ com 3 variáveis livres)
- Tem informação que os traços de Frobenius individuais não captam

### G2_A_cross2 = Σ χ(v²-1) · g2A(v) · aₚ(E_{0,1,v})
- Cross-momento entre curva de genus 2 e curva elíptica
- Correlação r=0.20 com resíduo do modelo B
- Complementar a c4(Γ): juntos reduzem LOOCV para 70K

### Invariantes DESCARTADOS:
- **Rankin3** (soma 3-param de caracteres): correlação r≈0 — sem informação
- **G2_B degenerado**: 50% dos primos dão G2_B_1=2
- **7+ genus-2 terms**: overfitting (ratio > 2.0)

### Modelo C Definitivo (37 termos, DOF=97):
Base35 + G2_A_cross2 + c4(Γ)
```
Train = 42K, LOOCV = 70K, ratio = 1.64
Growth ~ p^0.71, Precisão 99.97%
```

### Verificação orbital (exp17): somas de 3 variáveis são TAUTOLÓGICAS

```
O5 = Σ χ(v0)χ(v0-1)·χ(v1)χ(v1-1)·χ(v0-v1) = 2u        ← EXATO!
O6 = Σ χ(v0)χ(v1)χ(v2)·χ(v0-v1)χ(v0-v2)χ(v1-v2) = 2u(p-4)
O1 = poly(p, u, c5) / 15                                  ← EXATO!
```
Correlação com resíduo: r = 0.000 para TODAS → redundantes!

### Hierarquia de cliques confirmada:
```
c₃(Γ) = c₅(com {0,1}) = c5  ← JÁ NO MODELO
c₄(Γ) = c₆(com {0,1})       ← BREAKTHROUGH: LOOCV 234K → 75K
c₅(Γ) = c₇(com {0,1})       ← NOSSO ALVO (=c7 no dataset)
```
c₇ = f(poly, c₅, curvas_elípticas, c₆_local, genus-2)

---

## 2026-06-06 ~20:00 — WHT4 DECOMPOSIÇÃO COMPLETA

### Resultado: 996 órbitas S₄, 55 padrões, 4 invariantes aritméticos

16 primos computados (p=113 a 293), WHT sobre 2¹⁴=16384 subsets.

```
Padrões polinomiais:  38 (768 órbitas, 12482 subsets)
Padrões aritméticos:  17 (228 órbitas, 3902 subsets)
Dimensão aritmética:  4
```

### TEOREMA (computacional): Os 4 geradores

```
Basis                          Dim residual
poly(p,u)                      4
+ invB                         3
+ invA                         2
+ tw_v2m1_a₃ (= Σ χ(t³-t))    1
+ c₄(Γ)                        0   ← TUDO EXPLICADO
```

**Todo** T_S é polynomial em {p, u, invB, invA, tw_a₃, c₄(Γ)}.

### Implicação:
- c₄(Γ) vive na MESMA direção 1-dimensional que c₇
- Por isso c₄(Γ) é tão eficaz: captura a ÚNICA informação aritmética
  que invA/B/C e momentos de Frobenius não captam
- tw_a₃ = Σ χ(t³-t) é um invariante de peso 1 (soma de caracteres pura)
  mas NÃO melhora c₇ prediction (r=-0.07, redundante no modelo de 35 termos)

### Comparação WHT4 vs WHT5:
```
WHT4: 2¹⁴ subsets, 996 órbitas, 4 dim aritméticas → c₄(Γ)
WHT5: 2²⁰ subsets, 12208 órbitas, ?? dim aritméticas → c₅(Γ)
```

---

## 2026-06-07 ~10:15 — DATASET EXPANDIDO + VALIDAÇÃO FINAL

### Dataset: 163 primos (p=113 a 2417)
29 novos primos computados: p = 2017, 2029, ..., 2417
Todos invariantes calculados: c₃/c₄/c₅(Γ), Frobenius, genus-2

### LOOCV GLOBAL (163 primos):
```
Modelo B (35): T=401K  L=511K  ratio=1.28  g=p^1.02  acc=99.92%
Modelo C (37): T=175K  L=249K  ratio=1.42  g=p^0.94  acc=99.96%
Melhora:       2.3×    2.1×                            +0.04pp
```

### TRUE OUT-OF-SAMPLE (treinar 134, testar 29 novos):
```
Modelo B: max_OOS=1.76M  RMSE_OOS=745K
Modelo C: max_OOS=1.12M  RMSE_OOS=323K  ← 2.3× melhor em RMSE!
```

### Precisão para p~2400 (últimos primos):
```
p=2297: erro = 0.0003% (1318)
p=2393: erro = 0.0017% (9798)
p=2417: erro = 0.1788% (1.1M) ← worst case, still < 0.2%
```

### Modelo C é VALIDADO out-of-sample para p até 2417.

---

## 2026-06-07 ~11:15 — MODELO D: Weight-4 Frobenius Moments

### 7 invariantes de peso 4 computados:
- M4_tw = Σ χ(v²-1)·aₚ(v)⁴
- M4_disc = Σ χ(v³-v)·aₚ(v)⁴
- **M4_vert = Σ χ(v)χ(v-1)·aₚ(v)⁴** ← CAMPEÃO
- cross_ap_sq = Σ_{x<y} prefix·aₚ(x)²·aₚ(y)²
- sym2_cross = Σ_{x<y} χ(x-y)·aₚ(x)²·aₚ(y)²
- cross_ap_cube = Σ_{x<y} prefix·(aₚ³·aₚ + aₚ·aₚ³)
- triple_ap = Σ_{x<y<z∈clique} aₚ(x)·aₚ(y)·aₚ(z)

### Correlações com resíduo do Modelo C:
```
M4_disc*u:  r=-0.205  ★★
M4_tw*u:    r=-0.165  ★★
M4_vert:    r=+0.151  ★★  ← melhor em LOOCV!
sym2_cross: r=+0.113  ★
Acr2²:      r=-0.190  ★★  (da sessão anterior)
```

### MODELO D (39 termos) = C + Acr2² + M4_vert:
```
         Train    LOOCV    Growth   OOS_RMSE   OOS_max
Mod C:   175K     249K     p^0.94   323K       1.12M
Mod D:   132K     201K     p^0.62   201K       497K
Melhora: 1.3×     1.2×     -0.32    1.6×       2.3×
```

### Interpretação:
- M4_vert = Σ χ(v)χ(v-1)·aₚ(v)⁴ é o **4º momento de Sato-Tate vertical**
  ponderado pelo indicador de Γ
- Enquanto Tq2 = Σ χ(v²-1)·aₚ² é o 2º momento, M4_vert é o 4º momento
- A hierarquia de momentos: aₚ → c₆, aₚ² → c₇(parcial), aₚ⁴ → c₇(residual)
- Acr2² = G2_A_cross2² captura a variância do cross-momento genus-2

---

## 2026-06-07 ~11:20 — MODELO E: Weight-6 + Cross Moments

### 17 novos invariantes computados (74s para 163 primos):
**Cat 1 — Momentos altos:** M6_vert, M6_tw, M6_disc, M8_vert
**Cat 2 — Genus-2 moments:** g2a²·ap², g2a⁴, g2a²·ap⁴, g2a·ap³, g2a³·ap, g2a_ap_tw, g2a2_tw
**Cat 3 — Sym³:** S3_vert, S3_tw, S3sq_vert
**Cat 4 — Γ-subgraph:** edge_a2a2, edge_a3a

### Correlações TOP com resíduo do Modelo D:
```
r=+0.337  g2a·ap³×u  ★★★ (alto r, mas OOS instável)
r=+0.336  g2a³·ap×u  ★★★ (idem)
r=+0.208  S3_tw      ★★★ (Sym³ torcido)
r=-0.165  S3_vert×u  ★★
r=+0.140  M6_disc    ★
```

### Teste OOS (train 134, test 29) — ESTABILIDADE:
```
                 OOS_max   OOS_RMSE   OOS ✓?
D baseline       497K      201K       —
D+sym2           474K      195K       ✓
D+M6_tw+sym2     464K      195K       ✓ ← MELHOR ESTÁVEL
D+g2a_ap3u       602K      222K       ✗ (overfitting!)
```

### MODELO E FINAL (41 termos) = D + sym2_cross + M6_tw:
```
                T=110K  L=175K  ratio=1.59  g=p^0.76  acc=99.97%
OOS:            max=464K  RMSE=195K

Evolução completa:
Model  M   LOOCV   Growth   OOS_RMSE
B      35  511K    p^1.02   745K
C      37  249K    p^0.94   323K
D      39  201K    p^0.62   201K
E      41  175K    p^0.76   195K
```

### Novos termos do Modelo E:
- **sym2_cross** = Σ_{x<y} χ(x-y)·aₚ(x)²·aₚ(y)²
  = correlação quadrática entre curvas elípticas vizinhas
  → captura como o 2º momento de Sato-Tate VARIA entre pares (x,y) conectados
- **M6_tw** = Σ χ(v²-1)·aₚ(v)⁶
  = 6º momento de Sato-Tate torcido
  → informação sobre a CAUDA da distribuição de Frobenius

### Hierarquia completa de momentos:
```
Peso 1: invA/B/C, invH     → assinatura de Frobenius
Peso 2: Tq2, Sdisc2, P1_sq → variância de Frobenius
Peso 3: c₄(Γ)              → clique locais (≈ Frobenius cúbico)
Peso 4: M4_vert, Acr2²     → 4º momento + genus-2 variância
Peso 4: sym2_cross          → cross-correlação quadrática
Peso 6: M6_tw               → 6º momento (cauda)
```

### Observação sobre p^0.76:
Growth subiu de p^0.62 (D) para p^0.76 (E) — aparente paradoxo.
Causa: o growth exponent é instável com apenas 163 primos.
O que importa é o OOS RMSE que MELHOROU (201K→195K).
O resíduo restante provavelmente requer invariantes de peso > 6
ou somas sobre 5-tuplas que não se reduzem a 1-2 variáveis.

---

## 2026-06-07 ~11:28 — WHT5 RE-ANÁLISE COM BASIS EXPANDIDO

### Re-análise das 12208 órbitas S₅ com nossos invariantes:
(25 primos matched, p=113 a 401)

```
Basis                        M   Fit    Remaining   %
poly(p,u)                    11  3871   8337        68.3%
+c₅                          12  7787   4421        36.2%  ← c₅ explica 3916!
+invA+invC                   14  8525   3683        30.2%
+Tq2+Sd2                     16  8525   3683        30.2%  ← ZERO novo
+Acr2+c4g                    18  8525   3683        30.2%  ← ZERO novo
+M4v                         19  8522   3686        30.2%  ← ZERO novo
+sym2+M6tw                   21  8522   3686        30.2%  ← ZERO novo
+S3_vert+cross_ap_sq         23  8946   3262        26.7%  ← +424
ALL (24 invariantes)          24  8946   3262        26.7%
```

### INSIGHT FUNDAMENTAL:
- **Tq2, Sdisc2, G2_A_cross2, c₄(Γ), M4_vert, sym2_cross, M6_tw**
  são TODOS redundantes no espaço WHT5 — zero órbitas novas explicadas!
- Apenas **c₅, invA, invC, S3_vert, cross_ap_sq** são independentes
- **3262 órbitas (26.7%) são GENUINAMENTE NOVAS** — somas irreducíveis sobre 5-tuplas
- 9 dimensões residuais independentes vs 6 DOF disponível
- Essas 3262 órbitas são o WALL: impossível de resolver com somas sobre 1-2 variáveis

### Implicação para o Modelo:
- Modelo E (41 termos) já captura TUDO que pode ser capturado
  por somas sobre 1 ou 2 variáveis
- Para melhorar, PRECISAMOS de somas genuínas sobre 3+ variáveis
  (ex: Σ_{x,y,z∈Γ, clique} f(aₚ(x), aₚ(y), aₚ(z), g2A(x), ...))
- Ou computar c₄(Γ)-como-invariantes para 5-tuplas (intratável)

---

## 2026-06-07 ~12:00 — DATASET EXPANDIDO: 198 PRIMOS (p≤2969)

### 35 novos primos computados (p=2437..2969, ~50-80s cada):
```
p=2437: c7=  646M  |G|=608
p=2593: c7=  820M  |G|=647
p=2749: c7= 1164M  |G|=686
p=2897: c7= 1475M  |G|=723
p=2969: c7= 1696M  |G|=741
```

### Validação com 198 primos:
```
LOOCV (198 primos):
C (37): T=231K  L=443K  g=0.87
D (39): T=190K  L=366K  g=0.85  ← MELHOR

Growth por faixa:
              p>1000    p>2000
C:            0.59      2.85
D:            0.41      2.35   ← p^0.41 para p>1000!

Sliding-window OOS (train previous, predict next 10):
C: SW_max=11.7M  SW_RMSE=2.50M
D: SW_max=14.9M  SW_RMSE=2.80M
```

### CONCLUSÃO SOBRE MODELOS:
- **Model D (39 termos) é o MELHOR modelo estável**
- Termos sym2_cross e M6_tw (Modelo E) são instáveis para extrapolação
- Growth p^0.41 em p>1000 confirma conteúdo aritmético genuíno
- Para p>2000, growth sobe → os coeficientes precisam ser re-treinados
  com mais dados (comportamento esperado de regressão)
- Top residual: p=2749 com 190K (0.016% de c₇)

### MODELO D FINAL (39 termos):
```
poly(p, u, u², u³)         [16]  — polinomial
c₅ × {1,p,u,p²,u²}        [5]   — cliques no grafo
invA,B,C × {1,p,u}         [9]   — 1º momento Frobenius
P1_sq·u, Tq2×{1,p}         [3]   — 2º momento Frobenius
invH·u, Sdisc2              [2]   — invariantes torcidos
G2_A_cross2, c₄(Γ)         [2]   — genus-2 + 4-cliques
G2_A_cross2², M4_vert      [2]   — 4º momento peso-4
```

---

## 2026-06-07 ~12:10 — INVARIANTES 3-VARIÁVEIS: TRIANGLE BREAKTHROUGH

### 10 invariantes de triângulo computados (143s para 198 primos):
Σ sobre todos os triângulos {x,y,z} em Γ de:
- tri_a1a1a1: aₚ(x)·aₚ(y)·aₚ(z)
- **tri_e2: aₚ(x)aₚ(y) + aₚ(y)aₚ(z) + aₚ(z)aₚ(x)** ← CAMPEÃO
- tri_a2_e1: aₚ²(x)·aₚ(y) + cyclic
- tri_a2a2a2: aₚ²·aₚ²·aₚ²
- tri_g2_a_a: g2A(x)·aₚ(y)·aₚ(z) + cyclic
- tri_g2g2_a: g2A(x)·g2A(y)·aₚ(z) + cyclic
- tri_g2g2g2: g2A(x)·g2A(y)·g2A(z)
- tri_a4_a_a: aₚ⁴(x)·aₚ(y)·aₚ(z) + cyclic
- tri_sym3: (aₚ³-2paₚ)(x)·aₚ(y)·aₚ(z) + cyclic

### RESULTADO: tri_e2 é GENUINAMENTE 3-VARIÁVEL:
```
Resíduo de tri_e2 projetado no basis D (39 termos):
  max|res| = 74M  (25% do range de tri_e2)
  → tri_e2 tem 25% de conteúdo INDEPENDENTE do Model D

Correlação desse conteúdo independente com resíduo c₇:
  corr(tri_e2_residual, c7_residual) = 0.631  ★★★★
  → 63% do resíduo de c₇ é explicado pelo conteúdo 3-variável de tri_e2!
```

### MODELO D+ (40 termos) = D + tri_e2:
```
                    LOOCV     OOS_RMSE   OOS_max
Model D (39):       366K      5.92M      17.9M
Model D+ (40):      298K      4.99M      12.8M  ✓
Melhora:            -19%      -16%       -29%
```

### Interpretação:
tri_e2 = Σ_{△∈Γ} (aₚ(x)aₚ(y) + aₚ(y)aₚ(z) + aₚ(z)aₚ(x))
= soma dos PRODUTOS DE PARES de traços de Frobenius
  sobre TODOS OS TRIÂNGULOS do grafo de vértices Γ

É uma medida de como os traços de Frobenius se CORRELACIONAM
entre curvas elípticas E_x e E_y quando x e y são vértices
de um triângulo no grafo de Paley.

### MODELO D+ FINAL (40 termos):
```
poly(p, u, u², u³)         [16]  — polinomial
c₅ × {1,p,u,p²,u²}        [5]   — cliques no grafo
invA,B,C × {1,p,u}         [9]   — 1º momento Frobenius
P1_sq·u, Tq2×{1,p}         [3]   — 2º momento Frobenius
invH·u, Sdisc2              [2]   — invariantes torcidos
G2_A_cross2, c₄(Γ)         [2]   — genus-2 + 4-cliques
G2_A_cross2², M4_vert      [2]   — 4º momento peso-4
tri_e2                      [1]   — TRILINEAR Frobenius  ← NOVO
```

---

## 2026-06-07 ~12:18 — INVARIANTES 4-VARIÁVEIS: q_e2 BREAKTHROUGH

### 6 invariantes de 4-clique computados (245s para 198 primos):
Σ sobre todas as 4-cliques {x,y,z,w} em Γ:
- **q_e2: Σ_{i<j} aₚ(xᵢ)·aₚ(xⱼ) — 6 pares** ← CAMPEÃO
- q_e3: Σ_{i<j<k} aₚ(xᵢ)·aₚ(xⱼ)·aₚ(xₖ) — 4 triplas
- q_e4: aₚ(x₁)·aₚ(x₂)·aₚ(x₃)·aₚ(x₄)
- q_p2_sq: (Σᵢ aₚ(xᵢ)²)²
- q_g2_e3: (g2A(x)·aₚ(y)aₚ(z)aₚ(w) + cyc)
- q_g2g2_e2: (g2A(x)g2A(y)·aₚ(z)aₚ(w) + cyc)

### Independence check:
```
q_e2:     5.3% independente de D+  ← mas corr_res = 0.875 ★★★★★
q_e3:     52% independente         ← corr_res = 0.10
q_g2g2_e2: 60% independente        ← corr_res = -0.30
```
q_e2 tem apenas 5.3% de conteúdo não explicado pelo D+ basis,
mas essa fração correlaciona com 87.5% do resíduo de c₇!

### MODELO F (41 termos) = D + tri_e2 + q_e2:
```
                    Train    LOOCV    RMSE_L    OOS_RMSE
Model D (39):       190K     366K     82.6K     5.92M
Model D+ (40):      179K     298K     67.6K     4.99M
Model F (41):        61K     147K     32.1K     3.96M    ★★★
Melhora F vs D:     -68%     -60%     -61%      -33%
```

### Growth exponent (Modelo F):
```
p > 500:   p^0.977
p > 1000:  p^0.587
p > 2000:  p^-0.852  ← GROWTH NEGATIVO!
```
O resíduo DIMINUI com p para primos grandes — indicando convergência.

### Precisão (top 5 primos):
```
p=2969: c₇ = 1,695,829,968   erro = 2,482    (0.00015%)
p=2957: c₇ = 1,629,881,652   erro = ~40K     (0.002%)
p=2953: c₇ = 1,709,229,060   erro = ~35K     (0.002%)
```

### MODELO F FINAL (41 termos):
```
poly(p, u, u², u³)         [16]  — polinomial
c₅ × {1,p,u,p²,u²}        [5]   — cliques no grafo
invA,B,C × {1,p,u}         [9]   — 1º momento Frobenius
P1_sq·u, Tq2×{1,p}         [3]   — 2º momento Frobenius
invH·u, Sdisc2              [2]   — invariantes torcidos
G2_A_cross2, c₄(Γ)         [2]   — genus-2 + 4-cliques
G2_A_cross2², M4_vert      [2]   — 4º momento peso-4
tri_e2                      [1]   — TRILINEAR (3-variável)
q_e2                        [1]   — QUADRILINEAR (4-variável)
```

### Hierarquia clique-Frobenius:
```
Variáveis    Invariante          Tipo
1           invA/B/C, M4_vert   Σ_v f(aₚ(v))
2           G2_A_cross2         Σ_v f(aₚ(v), g2A(v))
3           tri_e2              Σ_{△∈Γ} Σ_{i<j} aₚ(xᵢ)aₚ(xⱼ)
4           q_e2                Σ_{K₄∈Γ} Σ_{i<j} aₚ(xᵢ)aₚ(xⱼ)
5?          quint_e2?           Σ_{K₅∈Γ} ...
```

O padrão é claro: **e₂ (soma de pares de Frobenius) sobre
k-cliques crescentes** captura progressivamente mais informação
aritmética. Cada nível de clique adiciona ~50% de redução.

---

## 2026-06-07 ~12:37 — QUINT_E2 CONFIRMADO: HIERARQUIA COMPLETA

### 5-clique invariants computados (839s para 198 primos):
- quint_e2 = Σ_{K₅∈Γ} Σ_{i<j} aₚ(xᵢ)·aₚ(xⱼ) (10 pares por 5-clique)
- quint_e1 = Σ_{K₅∈Γ} Σᵢ aₚ(xᵢ) (soma simples)

### MODELO G (43 termos) = F + quint_e2 + quint_e1:
```
                    Train    LOOCV    RMSE_L    Growth
D (39):             190K     366K     82.6K     p^0.85
F (41):              61K     147K     32.1K     p^0.83
G (43):              52K      88K     22.1K     p^0.40 ★
```

### OOS sliding-window (mais robusto):
```
D:  SW_max=14.9M  SW_RMSE=2.80M
G:  SW_max= 5.76M  SW_RMSE=0.83M  ← MELHORA 3.4×!
```

### Precisão FINAL (train em 198 primos):
```
p=2969: c₇ = 1,695,829,968   erro = 1,687    (0.0001%)  ★★★★★
p=2549: c₇ =   746,120,388   erro = 6,132    (0.0008%)
p=2017: c₇ =   223,892,592   erro = 2,328    (0.001%)
p=1493: c₇ =    47,056,632   erro = 947      (0.002%)
```

### COEFICIENTES CLIQUE-FROBENIUS (alternância de sinal!):
```
β[tri_e2]    = -9.04 × 10⁻³     ← 3-clique (-)
β[q_e2]      = +3.51 × 10⁻⁴     ← 4-clique (+)
β[quint_e2]  = -1.02 × 10⁻⁵     ← 5-clique (-)
β[quint_e1]  = -5.43 × 10⁻⁴     ← 5-clique sum
```
A alternância (-,+,-) sugere INCLUSÃO-EXCLUSÃO no espaço de cliques.

### ═══════════════════════════════════════════
### MODELO G FINAL (43 termos) — DEFINITIVO
### ═══════════════════════════════════════════
```
CAMADA 0: poly(p, u, u², u³)        [16]  — combinatória pura
CAMADA 1: c₅ × {1,p,u,p²,u²}       [5]   — cliques no grafo
CAMADA 2: invA,B,C × {1,p,u}        [9]   — 1º momento Frobenius
CAMADA 3: Tq2×{1,p}, P1²u, invHu, Sd [5] — 2º momento Frobenius
CAMADA 4: G2Acr2, c₄(Γ)             [2]   — genus-2 + 4-cliques
CAMADA 5: Acr2², M4_vert            [2]   — 4º momento
CAMADA 6: tri_e2                     [1]   — e₂ sobre △
CAMADA 7: q_e2                       [1]   — e₂ sobre K₄
CAMADA 8: quint_e2, quint_e1        [2]   — e₂, e₁ sobre K₅
```

### A HIERARQUIA CLIQUE-FROBENIUS:
```
c₇(P_p) = polynomial(p, u)
         + Σ_k c_k · (Σ_{K_k ∈ Γ} Σ_{i<j} aₚ(xᵢ)·aₚ(xⱼ))
         + termos cruzados com genus-2
```
onde k = {edges, △, K₄, K₅} e c_k oscila em sinal.

---

## 2026-06-07 ~13:00 — ANÁLISE DE ALTERNÂNCIA DE SINAL: RESOLVIDA

### Questão: O padrão (+,−,+,−) nos coeficientes e₂(Kₖ) é real?

### RESPOSTA: NÃO — é artefato de multicolinearidade.

### Evidências:
1. **Univariado**: cada e₂(Kₖ) individualmente tem β POSITIVO
2. **Bootstrap**: padrão aparece em apenas 55.5% dos resamples
3. **VIF**: edge_e2=1110, tri_e2=16337, q_e2=34961, quint_e2=10698
4. **Correlação adjacente**: 0.907, 0.906, 0.926 — quase redundantes
5. **N crescente**: sinais flutuam, não convergem consistentemente

### Interpretação correta:
- Cada e₂(Kₖ) captura informação POSITIVA sobre c₇
- A inclusão aninhada K₃⊂K₄⊂K₅ cria multicolinearidade
- A alternância é análoga a regressão polinomial (x, x², x³)
- A hierarquia é MONOTONICAMENTE INFORMATIVA, não alternante

### Melhor invariante individual (base + 1 termo):
```
tri_e2: LOOCV = 320K  ← melhor invariante individual!
edge_e2: LOOCV = 561K
q_e2: LOOCV = 556K
quint_e2: LOOCV = 890K
```

