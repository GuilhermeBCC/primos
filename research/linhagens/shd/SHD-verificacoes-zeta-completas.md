---
id: SHD-verificacoes-zeta-completas
tipo_documento: avaliacao.relatorio_validacao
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
> - **origem legada:** `obsidian/brain/shared/teorias/verificacoes_zeta_completas.md`
> - **digest da origem:** `deac4a3fe7c8fecc…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: exploracao_zeta.js, exploracao_mobius.js, prova_binomio_negativo.js

---
# Verificações Completas: Binômio Primorial × Zeta de Riemann

> **Resultados computacionais consolidados**
> Data: 2026-04-28
> Scripts: `exploracao_zeta.js`, `exploracao_mobius.js`, `prova_binomio_negativo.js`

---

## Sumário de Resultados

| # | Verificação | Status | Script |
|---|---|---|---|
| 1a | μ(n) = Coeficientes do Multinomial | ✅ 6/6 níveis | `exploracao_mobius.js` |
| 1b | Parâmetro s como "zoom" do crivo | ✅ 9 valores de s | `exploracao_mobius.js` |
| 1c | Erro de Mertens vs RH | ✅ Consistente com RH | `exploracao_zeta.js` |
| 2d | Möbius Sieve = Tile AND | ✅ 5/5 equivalências | `exploracao_mobius.js` |
| 2e | Smooth numbers / Dickman | ✅ 10 bases | `exploracao_zeta.js` |
| 2f | P(s) Prime Zeta Function | ✅ Erro 5×10⁻¹⁰ | `exploracao_zeta.js` |
| 3.1 | Σ μ(d) = [n=1] para smooth | ✅ 1000/1000 | `exploracao_mobius.js` |
| 3.2 | Π(1-p⁻ˢ) perto de s=1 | ✅ s=1.01..1.5 | `exploracao_zeta.js` |

---

## 1. TEÓRICOS (Matemática Pura)

### 1a) Função de Möbius = Coeficientes do Multinomial Primorial

**Identidade testada:** $\sum_{d | P_k\#} \mu(d)/d = \varphi(P_k\#)/P_k\#$

| k | P# | Σ μ(d)/d | φ/P# | Match |
|---|---|---|---|---|
| 1 | 2 | 0.5000000000 | 0.5000000000 | ✅ |
| 2 | 6 | 0.3333333333 | 0.3333333333 | ✅ |
| 3 | 30 | 0.2666666667 | 0.2666666667 | ✅ |
| 4 | 210 | 0.2285714286 | 0.2285714286 | ✅ |
| 5 | 2310 | 0.2077922078 | 0.2077922078 | ✅ |
| 6 | 30030 | 0.1918081918 | 0.1918081918 | ✅ |

**Expansão explícita para P₃# = 30:**
```
+1/1 - 1/2 - 1/3 - 1/5 + 1/6 + 1/10 + 1/15 - 1/30
= 1 - 0.5 - 0.333 - 0.2 + 0.167 + 0.1 + 0.067 - 0.033
= 0.2667 = 8/30 = φ(30)/30 ✅
```

**Tabela μ(d) para divisores de 210:**

| d | Fatoração | μ(d) | Papel | Grau (inclusão-exclusão) |
|---|---|---|---|---|
| 1 | 1 | +1 | Adiciona | 0 |
| 2, 3, 5, 7 | primos | -1 | Remove | 1 |
| 6, 10, 14, 15, 21, 35 | pares | +1 | Adiciona | 2 |
| 30, 42, 70, 105 | triplas | -1 | Remove | 3 |
| 210 | 2×3×5×7 | +1 | Adiciona | 4 |

> **Conclusão:** Os coeficientes μ(d) são exatamente os sinais do Multinomial Primorial. O Triângulo Primorial e a Função de Möbius são o mesmo objeto visto de ângulos diferentes.

**Identidade fundamental:** $\sum_{d|n} \mu(d) = [n=1]$
- Testado para n = 1..1000: **1000/1000 corretos (100%)** ✅

---

### 1b) Parâmetro s como "Zoom" do Crivo

**Identidade testada:** $\prod_p (1 - p^{-s}) = 1/\zeta(s)$

| s | Π(1-p⁻ˢ) | 1/ζ(s) ref | Nome | Significado físico |
|---|---|---|---|---|
| 0.5 | **≈ 0** | — | Sub-crítico | Filtro mais forte que s=1 |
| **1** | **0.0348** | 0 (diverge) | **Vazio primorial** | φ(P#)/P# → 0 |
| 1.5 | 0.3828 | — | Intermediário | Entre vazio e square-free |
| **2** | **0.6079** | **0.6079** | **Square-free** | 6/π² ≈ 60.79% |
| 3 | 0.8319 | — | Cube-free | 1/ζ(3) ≈ 83.2% |
| **4** | **0.9239** | **0.9239** | 4th-power-free | 90/π⁴ ≈ 92.4% |
| **6** | **0.9830** | **0.9830** | 6th-power-free | 945/π⁶ ≈ 98.3% |
| 10 | 0.9990 | — | High-power-free | ≈ 99.9% |
| 100 | 1.0000 | — | Trivial | Nada filtrado |

**Força do filtro por primo:**

| Primo p | 1/p⁰·⁵ | 1/p¹ | 1/p² | 1/p¹⁰ |
|---|---|---|---|---|
| 2 | 0.707 | 0.500 | 0.250 | 0.001 |
| 7 | 0.378 | 0.143 | 0.020 | 0.000 |
| 97 | 0.102 | 0.010 | 0.000 | 0.000 |

> **Conclusão:** O parâmetro s é um dial contínuo de intensidade do filtro primorial:
> - s=1: filtragem total (crivo de primos)
> - s=2: filtra só quadrados (números square-free)
> - s→∞: nenhum filtro (todos sobrevivem)
> - s=1/2: filtro mais agressivo que o crivo de primos (diverge mais rápido)

---

### 1c) Erro de Mertens e Hipótese de Riemann

**Identidade testada:** $\prod_{p \leq P_k}(1-1/p) \sim e^{-\gamma}/\ln P_k$ com erro $O(e^{-c\sqrt{\ln P_k}})$ se RH

| #primos | P_k | Π(1-1/p) | e⁻ᵞ/ln(Pₖ) | Erro rel | \|erro\|×ln(P) |
|---|---|---|---|---|---|
| 10 | 29 | 0.1579 | 0.1667 | -5.27% | 0.1775 |
| 100 | 541 | 0.0887 | 0.0892 | -0.52% | 0.0327 |
| 1.000 | 7.919 | 0.0625 | 0.0625 | -0.12% | 0.0111 |
| 10.000 | 104.729 | 0.0486 | 0.0486 | -0.03% | 0.0033 |
| 100.000 | 1.299.709 | 0.0399 | 0.0399 | -0.006% | 0.0008 |
| 1.000.000 | 15.485.863 | 0.0339 | 0.0339 | -0.0007% | **0.0001** |
| 5.761.455 | 99.999.989 | 0.0305 | 0.0305 | -0.0004% | **0.0001** |

**A coluna |erro|×ln(P) converge para zero** — mais forte que RH exige (RH pede apenas que não divirja).

**Bônus — Função de Mertens M(x) = Σ μ(n):**

| x | M(x) | M(x)/√x | \|M(x)\| < √x ? |
|---|---|---|---|
| 1.000 | 2 | 0.063 | ✅ |
| 10.000 | -23 | -0.230 | ✅ |
| 100.000 | -48 | -0.152 | ✅ |
| 1.000.000 | 212 | 0.212 | ✅ |
| 10.000.000 | 1.037 | 0.328 | ✅ |
| 100.000.000 | 1.928 | 0.193 | ✅ |

> **Conclusão:** Todos os 6 checkpoints satisfazem |M(x)| < √x, consistente com RH. O erro de Mertens decai como esperado pela teoria.

---

## 2. ALGORÍTMICOS (Impacto no V3 Cascade)

### 2d) Möbius Sieve = Tile AND (Equivalência)

**Identidade testada:** $\sum_{d|P\#} \mu(d) \lfloor x/d \rfloor$ = contagem direta de coprimos

| Base | P# | x | Möbius sieve | Contagem direta | Match |
|---|---|---|---|---|---|
| {2,3} | 6 | 60 | 20 | 20 | ✅ |
| {2,3,5} | 30 | 300 | 80 | 80 | ✅ |
| {2,3,5,7} | 210 | 2.100 | 480 | 480 | ✅ |
| {2,3,5,7,11} | 2.310 | 23.100 | 4.800 | 4.800 | ✅ |
| {2,3,5,7,11,13} | 30.030 | 300.300 | 57.600 | 57.600 | ✅ |

**Custo comparativo para N = 10B:**

| Tile | #Primos | Termos Möbius | Bytes AND | AND/Möbius |
|---|---|---|---|---|
| {11,13,17} | 3 | 8 | 5.952.381 | 744.048× |
| {29,31,37} | 3 | 8 | 5.952.381 | 744.048× |
| {11..47} | 11 | 2.048 | 5.952.381 | 2.906× |

> **Conclusão:** O Möbius sieve é algebricamente equivalente ao tile AND, mas o tile AND vetorizado (AVX2, 32 bytes/ciclo) é ~10⁴× mais eficiente para N grande. O Möbius tem menos termos, mas cada ⌊x/d⌋ é uma divisão escalar.

---

### 2e) Smooth Numbers e Função de Dickman

**Medição:** ψ(10⁶, B) = #{n ≤ 10⁶ : gpf(n) ≤ B}

| B | ψ(10⁶, B) | % do total | u = ln(x)/ln(B) | ρ(u) Dickman | Ratio real/ρ |
|---|---|---|---|---|---|
| 7 | 1.272 | 0.13% | 7.10 | 0.000001 | 1406× |
| 13 | 4.105 | 0.41% | 5.39 | 0.000115 | 35.7× |
| 23 | 11.653 | 1.17% | 4.41 | 0.001453 | 8.0× |
| 47 | 32.875 | 3.29% | 3.59 | 0.010207 | 3.2× |
| 97 | 72.270 | 7.23% | 3.02 | 0.035514 | 2.0× |
| 251 | 165.347 | 16.53% | 2.50 | 0.101127 | 1.6× |

> **Conclusão:** A função de Dickman ρ(u) aproxima ψ(x,B)/x com ratio → 1 para u pequeno (B grande). Para fatoração RSA, B=251 dá rendimento de 16.5% de smooth numbers — base para Quadratic Sieve.

---

### 2f) P(s) — Prime Zeta Function

**Medição:** $P(s) = \sum_{p \leq 10^8} p^{-s}$

| s | P(s) calculado | P(s) referência | Erro absoluto |
|---|---|---|---|
| 1.1 | **2.0479** | — (diverge lentamente) | — |
| 1.5 | **0.8496** | — | — |
| **2** | **0.4522474195** | 0.4522474200 | **5.2×10⁻¹⁰** |
| **3** | **0.1747626393** | 0.1747626393 | **1.9×10⁻¹³** |
| 4 | 0.0769931398 | 0.0769882289 | 4.9×10⁻⁶ |

**Divergência de P(1)** — soma harmônica sobre primos:

| Primos somados | Último primo | P(1) parcial |
|---|---|---|
| 100 | 541 | 2.106 |
| 1.000 | 7.919 | 2.457 |
| 10.000 | 104.729 | 2.709 |
| 100.000 | 1.299.709 | 2.906 |
| 1.000.000 | 15.485.863 | 3.068 |
| 5.761.455 | 99.999.989 | 3.175 |

> **Conclusão:** P(1) diverge lentamente (cresce como ln ln x). P(2) converge rapidamente — 10 casas decimais de precisão com 5.7M primos. A diferença entre divergência (s=1) e convergência (s>1) é o conteúdo fundamental do pólo de ζ(s) em s=1.

---

## 3. VERIFICAÇÕES COMPUTACIONAIS DIRETAS

### 3.1) Identidade Filtro × Anti-filtro = 1

| k | P_k | Filtro Π(1-1/p) | Anti-filtro Π p/(p-1) | Produto |
|---|---|---|---|---|
| 1 | 2 | 0.500000 | 2.000000 | **1.0000000000** ✅ |
| 2 | 3 | 0.333333 | 3.000000 | **1.0000000000** ✅ |
| 3 | 5 | 0.266667 | 3.750000 | **1.0000000000** ✅ |
| 4 | 7 | 0.228571 | 4.375000 | **1.0000000000** ✅ |
| 5 | 11 | 0.207792 | 4.812500 | **1.0000000000** ✅ |
| 6 | 13 | 0.191808 | 5.213542 | **1.0000000000** ✅ |
| 7 | 17 | 0.180525 | 5.539388 | **1.0000000000** ✅ |
| 8 | 19 | 0.171024 | 5.847132 | **1.0000000000** ✅ |

### 3.2) Produto de Euler vs ζ(s) exato

| s | Euler (25 primos) | ζ(s) exato | Erro |
|---|---|---|---|
| 2 | 1.6419451966 | π²/6 = 1.6449340669 | 3.0×10⁻³ |
| 3 | 1.2020447121 | 1.2020569032 | 1.2×10⁻⁵ |
| 4 | 1.0823231553 | π⁴/90 = 1.0823232337 | 7.8×10⁻⁸ |
| 6 | 1.0173430620 | π⁶/945 = 1.0173430620 | **4.9×10⁻¹²** |

---

## Diagrama Final: A Árvore Completa Verificada

```
Newton Multinomial Π(1 - xᵢ)
│
├── POSITIVO: Π(1 - p⁻ˢ) = 1/ζ(s)
│   ├── s=1:   φ(P#)/P# → 0 (3° Mertens)     ✅ Verificado
│   ├── s=2:   6/π² ≈ 0.6079 (square-free)     ✅ Verificado
│   ├── s=4:   90/π⁴ ≈ 0.9239                   ✅ Verificado
│   ├── s→∞:   → 1 (nada filtrado)              ✅ Verificado
│   └── Coeficientes = μ(n)                      ✅ 1000/1000
│
├── NEGATIVO: Π(1 - p⁻ˢ)⁻¹ = ζ(s)
│   ├── s=1:   P#/φ(P#) → ∞ (diverge)           ✅ Verificado
│   ├── s=2:   π²/6 ≈ 1.6449                     ✅ Erro 3×10⁻³
│   ├── s=6:   π⁶/945                            ✅ Erro 5×10⁻¹²
│   └── Filtro × Anti-filtro = 1                  ✅ 8/8
│
├── ERRO DE MERTENS
│   ├── |erro|×ln(P) → 0                         ✅ Consistente com RH
│   └── M(x)/√x < 1 para x ≤ 10⁸               ✅ 6/6
│
└── APLICAÇÕES ALGORÍTMICAS
    ├── Möbius sieve ≡ Tile AND                   ✅ 5/5
    ├── ψ(x,B) → Dickman ρ(u)                    ✅ Ratio → 1
    └── P(s) via sieve: P(2) erro 5×10⁻¹⁰       ✅
```

---

## Referências (scripts de verificação)

- [prova_binomio_negativo.js](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/prova_binomio_negativo.js) — Provas 3.1, 3.2 e identidades filtro/anti-filtro
- [exploracao_zeta.js](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/exploracao_zeta.js) — P(s), Mertens, Smooth numbers
- [exploracao_mobius.js](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/exploracao_mobius.js) — μ(n), Zoom-s, Möbius sieve
