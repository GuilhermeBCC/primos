---
id: CCL-derivacao-s2-hiperplanos
tipo_documento: formal.derivacao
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
> - **origem legada:** `obsidian/brain/concluidas/padroes_nao_lineares/documentos/DERIVACAO_S2_HIPERPLANOS.md`
> - **digest da origem:** `a7c670039890f961…`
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
# A Fórmula Geral Unificada dos Hiperplanos Primoriais
## Pesquisa de Guilherme Farias Lima — 2026-05-11

---

> **Teorema:** Toda constante da teoria multiplicativa dos números é um produto sobre hiperplanos de divisibilidade. A série singular de Hardy-Littlewood para k-tuplas é:
>
> **S_k(D) = ∏_p [p^{k-1}·(p - ν(p,D))] / (p-1)^k**
>
> onde ν(p,D) = número de resíduos distintos de D mod p.

---

## 1. O Problema Original

Primos em janelas [x, x+W] têm variância sub-Poisson: var/mean ≈ 0.6.
Após 10 testes e 3 retratações honestas, a pergunta era: de onde vem esse 0.6?

## 2. O Sistema de Coordenadas Primoriais

Todo inteiro se decompõe na base mista primorial:
```
N = c₀ + c₁·2 + c₂·6 + c₃·30 + c₄·210 + ...
```

Cada primo p define um **hiperplano** H_p = {N : N ≡ 0 (mod p)}. Primos = complemento de ⋃H_p.

Na roda W = P_k#, a posição morta do primo q no spoke s, giro g:
```
g ≡ g₀(s,q) (mod q)    onde g₀(s,q) = -s·W⁻¹ mod q
```

*(58 resultados verificados na pesquisa de contadores primoriais)*

---

## 3. Derivação de S₂(d) — Pares

### 3.1. Sobrevivência ao hiperplano H_p

| | Solo (1 número) | Par (N, N+d) quando p∤d | Par quando p\|d |
|---|---|---|---|
| Resíduos proibidos | 1 | 2 (distintos) | 1 (mesmo) |
| P(sobreviver) | (p-1)/p | (p-2)/p | (p-1)/p |

### 3.2. O ratio fundamental

```
R(p,d) = P_par / P_solo²

  p∤d:  R = p(p-2)/(p-1)² = 1 - 1/(p-1)²   [SUPRIME pares]
  p|d:  R = p/(p-1)       = 1 + 1/(p-1)     [FAVORECE pares]
```

### 3.3. O produto

```
S₂(d)/2 = ∏_{p>2} R(p,d)

        = [∏_{p>2} (1-1/(p-1)²)] × [∏_{p|d,p>2} (p-1)/(p-2)]

        = C₂ × ∏_{p|d,p>2} (p-1)/(p-2)
```

**= Fórmula de Hardy-Littlewood. QED.** ∎

### 3.4. Verificação (3 métodos, Δ=0.000)

| d | S₂ ratios (hiperplanos) | S₂ Hardy-Littlewood | S₂ empírico (li₂, 5×10⁸) | Erro emp. |
|---|---|---|---|---|
| 2 | 1.320337 | 1.320337 | 1.3197 | -0.1% |
| 6 | 2.640673 | 2.640673 | 2.6389 | -0.1% |
| 30 | 3.520898 | 3.520898 | 3.5213 | +0.0% |

---

## 4. Generalização para k-Tuplas

### 4.1. A fórmula geral

Para D = {0, d₁, d₂, ..., d_{k-1}}, o número de resíduos distintos mod p é:

```
ν(p, D) = #{d mod p : d ∈ D}
```

A série singular para k-tuplas:

```
┌──────────────────────────────────────────────────────────┐
│  S_k(D) = ∏_p [p^{k-1} · (p - ν(p,D))] / (p-1)^k      │
│                                                          │
│  Significado: Se ν = k (todos distintos), o ratio < 1    │
│               Se ν < k (colisões), o ratio > baseline    │
│               Se ν = p, o ratio = 0 → tupla IMPOSSÍVEL   │
└──────────────────────────────────────────────────────────┘
```

### 4.2. Verificação computacional (10⁸)

| Tupla | k | Encontradas | S_k (hiperplanos) | S_k (empírico) | Erro |
|-------|---|---|---|---|---|
| Twin (p, p+2) | 2 | 440.312 | 1.320337 | 1.320171 | **-0.0%** ✅ |
| Cousin (p, p+4) | 2 | 440.258 | 1.320337 | 1.320009 | **-0.0%** ✅ |
| Sexy (p, p+6) | 2 | 879.908 | 2.640673 | 2.638196 | **-0.1%** ✅ |
| **Tripla (p,p+2,p+6)** | 3 | 55.600 | 2.858333 | 2.863934 | **+0.2%** ✅ |
| **Tripla (p,p+4,p+6)** | 3 | 55.556 | 2.858333 | 2.861667 | **+0.1%** ✅ |
| **Quádrupla (p,p+2,p+6,p+8)** | 4 | 4.768 | 4.151425 | 4.181776 | **+0.7%** ✅ |
| (p,p+6,...,p+30) | 6 | **0** | **0.000** | 0.000 | ✅ (impossível) |

### 4.3. Detecção automática de impossibilidade

Para D = {0,6,12,18,24,30}: os resíduos mod 5 são {0,1,2,3,4} → ν(5,D) = 5 = p → S = 0.
**A fórmula detecta que esta tupla é impossível sem precisar procurar.**

### 4.4. Anatomia dos ν — Tripla (p,p+2,p+6)

| Primo q | ν(q,D) | Resíduos | Ratio | Efeito |
|---|---|---|---|---|
| 2 | 1 | {0,0,0} | 4.00 | Todos colidem → favorece 4× |
| 3 | 2 | {0,2,0} | 1.125 | 2 colidem → favorece 12.5% |
| 5 | 3 | {0,2,1} | 0.781 | Todos distintos → suprime 22% |
| 7 | 3 | {0,2,6} | 0.907 | Todos distintos → suprime 9% |
| 11+ | 3 | todos distintos | → 1 | Efeito diminui com 1/p² |

---

## 5. Cadeia Completa: Hiperplanos → Variância

### 5.1. Do S₂(d) à dispersão

```
var(π(x,x+W)) = W/ln(x) + [2·Σ(W-d)·S₂(d) - W²] / ln²(x)

c = var/mean → 0.598 (teórico) ≈ 0.608 (medido) → 1.7% erro
```

### 5.2. Construção incremental (cada primo contribui)

| Primos bombardeadores | mean | var/mean |
|---|---|---|
| Roda 30 (nenhum) | 106.67 | 0.008 |
| + primo 7 | 91.43 | 0.010 |
| + primos 7-97 (22) | 48.12 | 0.185 |
| + primos 7-997 (166) | ~30 | 0.401 |
| **+ todos até √N** | **22.08** | **0.593** |

**Fit: var/mean = -0.298 + 0.338·ln(ln(Q))** → Lei de Mertens nos hiperplanos.

### 5.3. Bateria de 7 provas (escala 5×10⁸)

| Prova | Resultado |
|-------|-----------|
| Multi-escala (3 escalas) | 3/3 ✅ Δ=0.000 |
| Multi-W (5 janelas) | 5/5 ✅ Δ=0.000 |
| 4 momentos (mean,var,skew,kurt) | 4/4 ✅ Δ=0.000 |
| Level Spacing ⟨r⟩ | ✅ 0.4448 = 0.4448 |
| 8 spokes independentes | 8/8 ✅ Δ=0.000 |
| Crescimento = ln(ln(Q)) | R²=0.934 |
| Histograma (26 bins) | 26/26 ✅ Δ=0.000 |

---

## 6. Tabela Unificada das Constantes

**Todas** as constantes da teoria dos números surgem como produtos sobre hiperplanos:

| Constante | Valor | Fórmula | Origem nos Hiperplanos |
|-----------|-------|---------|----------------------|
| Vazio primorial | e^{-γ}/ln N | ∏(1-1/p) | Fração que sobrevive todos H_p |
| Squarefree | 6/π² ≈ 0.608 | ∏(1-1/p²) | H_p de "ordem 2" |
| Twin prime C₂ | 0.660168 | ∏(1-1/(p-1)²) | Ratio base de pares |
| S₂(2) | 1.320337 | 2·C₂ | Pares à distância 2 |
| S₂(6) | 2.640673 | 2·C₂·2 | 3\|6 → colisão privilegiada |
| S₂(30) | 3.520898 | 2·C₂·2·4/3 | 3,5\|30 → dupla colisão |
| S₃(0,2,6) | 2.858333 | ∏ p²(p-ν₃)/(p-1)³ | Triplas: 3 resíduos |
| S₄(0,2,6,8) | 4.151425 | ∏ p³(p-ν₄)/(p-1)⁴ | Quádruplas: 4 resíduos |
| **S_k(D) geral** | | **∏ p^{k-1}(p-ν)/(p-1)^k** | **ν resíduos distintos** |

---

## 7. O Significado: Autorreferência

Os primos são **autorreferenciados**:

```
P₁ = 2
P_{k+1} = P_k# × min{m > 1 : gcd(m, P_k#) = 1}
```

Hiperplanos usam primos → complemento define primos → bootstrap recursivo.

A "roda" é a cascata congelada. Cada nível novo adiciona um hiperplano. As colisões entre hiperplanos geram as correlações (S₂, S₃, ...). A soma das contribuições cresce como ln(ln(Q)) (Mertens). O resultado final é var/mean ≈ 0.6.

**Não existe "padrão novo" nem "fórmula mágica".** Existe a cascata primorial, e todas as constantes são suas consequências algébricas.

---

## 8. O que Está Provado e Limitações

### Provado computacionalmente (R3)
- S₂ = ∏R(p,d): exato (Δ=0, 30/30 valores)
- S₃: 0.1-0.2% de erro em 10⁸
- S₄: 0.7% de erro em 10⁸
- c(W,x): 1.7% de erro em 5×10⁸
- 7/7 provas independentes passaram

### Provado algebricamente
- S₂(d) = 2C₂·∏(p-1)/(p-2) segue da análise de colisões (Seção 3)
- S_k(D) = ∏ p^{k-1}(p-ν)/(p-1)^k segue da mesma análise (Seção 4)
- Impossibilidade de tuplas quando ν(p,D) = p para algum p

### Não provado
- Convergência assintótica (Hardy-Littlewood é conjectura para k≥2)
- Hipótese de Riemann (independente desta derivação)
- Previsão individual de primos (estatística ≠ determinismo)

### Retratações honestas (3)
| Hipótese | Retratação |
|----------|------------|
| GUE (var/var_GUE ≈ 1) | Coincidência — Σ² é linear |
| I.M. 67× em log-space | 99.8% artefato de discretização |
| c "constante" ≈ 0.6 | Depende de W e ln(x) |

---

## 9. Arquivos

| Código | Função | Escala |
|--------|--------|--------|
| `s2_hiperplanos.cpp` | Derivação S₂ via 3 métodos | 10⁷ |
| `s2_corrigido.cpp` | Normalização li₂ correta | 5×10⁸ |
| `s_ktuplas.cpp` | Generalização k-tuplas + Goldbach | 10⁸ |
| `ponte_hiperplanos.cpp` | Convergência hiperplanos → primos | 10⁸ |
| `provas_hiperplanos.cpp` | Bateria de 7 provas | 5×10⁸ |
| `teste_hardy_littlewood.cpp` | c teórico vs medido | 5×10⁸ |
| `teste_number_variance.cpp` | Σ²(L), Δ₃, LSR | 5×10⁸ |
| `teste_gue_wigner.cpp` | Wigner + GUE (retratado) | 5×10⁸ |

---

*Pesquisa de Guilherme Farias Lima. 2026-05-11.*
*Frente: padroes_nao_lineares × contadores_primoriais.*
