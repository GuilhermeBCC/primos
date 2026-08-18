# Consolidado Geral — Todas as Pesquisas
## Pesquisa de Guilherme Farias Lima — Maio 2026

> **10 projetos** | **86+ programas** | **Escalas 10⁶–10¹⁸** | **3 retratações honestas**

---

## Índice

1. [Motor Binário](#1-motor-binário)
2. [Ponte Matemática ↔ Computação](#2-ponte-matemática--computação)
3. [Contadores Primoriais](#3-contadores-primoriais)
4. [Relação Quadrado-Primo](#4-relação-quadrado-primo)
5. [Primos Gaps (Bacias CRT)](#5-primos-gaps-bacias-crt)
6. [Teoria RH](#6-teoria-rh)
7. [Domínios Primoriais Amplos](#7-domínios-primoriais-amplos)
8. [Teoria Unificada](#8-teoria-unificada)
9. [Teorias (Contribuições Originais)](#9-teorias-contribuições-originais)
10. [Labs (Criptografia CUDA)](#10-labs-criptografia-cuda)
11. [Retratações e Erratas](#retratações-e-erratas)
12. [Mapa de Conexões](#mapa-de-conexões)

---

## 1. Motor Binário

**Status:** MADURO | **Conexão à fita:** ✅

### Resumo
Arquitetura Spoke-Bit com clonagem fractal via `memcpy+AND`. Crivo primorial mod 30 otimizado para cache L1.

### Resultados-chave

| Resultado | Valor | Verificação |
|-----------|-------|-------------|
| Performance em 10¹¹ | **4.78s** | 1.60× primesieve |
| ZQ4 Mertens via popcount | **15 dígitos** de precisão | ∏(1-1/p) exato |
| φ(P_k#)/φ(P_{k-1}#) = P-1 | **EXATO** em todos os níveis | Inteiro, sem float |
| Entropia Shannon → 1.0 | Convergência monotônica | PNT codificado em bits |
| γ medível via popcount | Erro rel. 40.4%→0.75% (abs. 0.233→0.0043) | Sem aritmética float |

### Inovações
- **Regra de Ouro:** Não clonar primesieve — diferencial é a arquitetura de 3 engrenagens binárias
- **Fita = Produto de Euler:** `popcount(fita) = φ(P#)` com precisão de máquina
- **Ponte bidirecional CS↔Mat:** 16 traduções verificadas entre operações de hardware e constantes analíticas
- **Mertens prevê popcount:** Previsão de carga de memória com 8-10% de erro antes de executar o crivo

### Documentos principais
- `motor_primorial_v1.md`, `motor_primorial_v2.md`
- `resultado_zq4_mertens.md`, `resultado_ponte_mat_cs.md`

---

## 2. Ponte Matemática ↔ Computação

**Status:** ATIVO (projeto principal) | **Conexão à fita:** ✅

### Resumo
24 programas C++, 100.000 zeros da zeta, 6 equivalências de RH testadas, ~100M valores verificados.

### Resultados Tier 1 (Verificações Exatas)

| Teste | Resultado | Escala |
|-------|-----------|--------|
| Nicolas Inequality | **Zero violações** em 50.847.533 primos | 10⁹ |
| Robin Inequality | **Zero violações** acima de 5040 | 10⁸ |
| Li Criterion λ_n > 0 | **Todos positivos** n=1..100 | 100K zeros |
| |(ψ-x)/√x| limitado | **≤ 0.457** | 10¹¹ |
| Fórmula Explícita | Resíduo/√x = **0.003** com 100K zeros | 10⁶ |
| Re=0.5 vs Re=0.6 | **Re=0.5 vence 7/7**, vantagem até 1286× | 10⁷ |

### Resultados Tier 2 (Padrões Observados)

| Descoberta | Valor | Status |
|------------|-------|--------|
| var/mean² sub-Poissoniano | 0.970 - 4.43/ln(x) | ✅ Original |
| Decomposição R_roda/R_crivo | Roda 65-70%, Crivo 30-35% | ✅ Original |
| R_crivo < 0 (todas escalas) | -0.090 (mod6) a -0.035 (mod2310) | ✅ Original |
| Autocorrelação negativa gaps | -2.9% (10⁹) a -1.3% (10¹⁸) | ✅ Original |
| Lemke-Oliver mod 30 | Deficiência decai ~C/ln(x) | ✅ Confirmação |
| R = Σ(1/q) + ε_aritmético | RMSE = 0.022 | ✅ |
| Chebyshev bias 7 corridas | mod 3: 0 crossovers | ✅ |

### Resultado Negativo (CLT → RH: FALHOU ❌)
STRONG ratio cresce 10× de 10⁷ a 10¹¹. Propriedades locais (variância dos gaps) ≠ propriedades globais (flutuação de π-li). A ponte CLT não funciona porque π(x) não é um random walk.

### Inovações
1. **Decomposição R_roda/R_crivo** — separação inédita da regularidade sub-Poissoniana
2. **Assinatura de crivo irredutível** — R_crivo converge para constante negativa
3. **Resultado negativo CLT→RH** — demonstração computacional publicável
4. **Autocorrelação negativa dos gaps** — gaps consecutivos se repelem

### Documentos principais
- `revisao_completa.md`, `17_fatos.md`, `roadmap_rh.md`
- `conservacao_julia_primorial.md`, `medida_zero.md`, `julia_squarefree.md`

---

## 3. Contadores Primoriais

**Status:** CONECTADO | **Conexão à fita:** ✅

### Resumo
Odômetros primorial, hiperplanos modulares. Framework de coordenadas primoriais para análise de distribuição.

### Resultados-chave

| Resultado | Valor |
|-----------|-------|
| Entropia Shannon por volta (roda 210) | ~3.7 bits |
| Tuplas vivas uniformes | CV = 1.6% |
| var/mean² sub-Poissoniano | = restrição de hiperplanos |
| Cascata: cada camada elimina 1/p_{k+1} | Identidade telescópica |
| Bootstrap auto-suficiente | √(P_{k+1}#) < P_k# |

### Inovações
- Framework de hiperplanos modulares para explicar regularidade sub-Poissoniana
- Odômetro primorial como sistema de coordenadas para primalidade
- 6 caminhos de investigação catalogados (C1-C6)

### Documentos principais
- `caminhos_investigacao.md`, `LOG_PESQUISA.md`

---

## 4. Relação Quadrado-Primo

**Status:** CONECTADO | **Conexão à fita:** ✅

### Resumo
18 fatos experimentais, 16 provas computacionais (P3-P18), 10 scripts Python. Conexão formal entre distribuição de primos e background squarefree 6/π².

### Resultados-chave

| Prova | Resultado |
|-------|-----------|
| P3: 6/π² converge | ✅ Erro 10⁻⁶ |
| P7: Primos = camada ω=1 do sqfree | 10.93% |
| P9: Modelo restrições modulares | **99.9% preciso em 10⁹** |
| P11: R_sq/n = ∏(1-2/p²) | ≠ (6/π²)² — ANTI-CORRELAÇÃO |
| P13: Primos nas bordas de runs não-sqfree | **1.48×** excesso |
| P14: Fragilidade prediz sqfree | **1.53×** |
| P15: C₂ = (16/π²) × ∏R(p) | 6/π² dentro de C₂ |
| P10: Espectro de μ² | Dominado por freq 1/p² |
| P17-P18: Invisibilidade | ω e vazio primorial invisíveis a R_sq |

### Cadeia Causal
```
6/π² existe → Primos = camada ω=1 → Indistinguíveis em resíduos mod →
Gaps forçam deficiência sqfree (CAUSAL) → Selberg opera no sqfree →
Inversão: primos nas bordas → Ponte CRT → C₂ contém 6/π² →
Anti-correlação → Espectro 1/p² → Invisibilidade
```

### Inovações
- Causalidade: gaps entre primos **forçam** deficiência squarefree (P9-deep)
- Primos são indistinguíveis de compostos sqfree em domínios modulares (P5, P8)
- C₂ = (16/π²) × ∏R(p) — decomposição algebricamente exata (P15)

### Documentos principais
- `revisao_final.md`, `constante_quadratica_6_pi2.md`, `relacao_quadrado_primo.md`

---

## 5. Primos Gaps (Bacias CRT)

**Status:** CONECTADO | **Conexão à fita:** ✅

### Resumo
Construção de intervalos compostos via otimização de fases modulares e CRT. 10 experimentos, 4 grupos de controle, solver CP-SAT.

### Resultados-chave

| Experimento | Resultado |
|-------------|-----------|
| B=97, K=200: Cobertura CRT | 420 compostos consecutivos (Ac=109.5%) |
| K_crit(97) | ≥ 257 (confirmado por CP-SAT) |
| Escada causal | U < B < A < C < D |
| Basin-Driven (Grupo D) | Gap=1726, Ac=**762.5%** |
| D2 (ponderado) vs D | Gap mediano +8.5% |
| Regime supercrítico B=307 | Gap mediano D=716, C=670, A=567, B=541, U=487 |

### Inovações
1. **Separação viabilidade/robustez/elasticidade** — 3 propriedades distintas de coberturas modulares
2. **Efeito Elástico da Redundância** — robustez interna pode comprimir a bacia lateral
3. **Basin-Driven Annealing** — otimização lateral produz gaps 8.6× maiores que a janela
4. **Conexão formal Jacobsthal** — framework experimental para função de Jacobsthal
5. **Energia D2 ponderada** — melhor compromisso proximidade/cobertura

### Documentos principais
- `Bacias Compostas Induzidas por CRT.md`

---

## 6. Teoria RH

**Status:** CONECTADO | **Conexão à fita:** ✅

### Resumo
23 documentos teóricos. Framework "Primorial Dilation" conectando crivo primorial à física quântica e RH. Artigo consolidado com verificação experimental.

### Resultados-chave

| Resultado | Verificação |
|-----------|-------------|
| β = 1 + 1/T_EQ (Mapeamento Gás↔Elevação) | ✅ 7/7 saltos, 4 casas decimais |
| Duplicação Berry-Keating γ→2γ | ✅ 19/19 pontos, ratio=2.0000 |
| SNR crescente (arrefecimento) | ✅ 11/11 sementes |
| N^σ ≤ √N·ln N (Teorema Condicional) | ✅ 10/10 testes |
| GUE 30×0 Poisson (pair correlation) | ✅ 663.578 gaps |
| CV → 1.0 (Gallagher) até 10¹³ | ✅ 0.42→0.91 monotônico |
| Level Repulsion s<0.1 | Zero gaps em 663K |
| Number Variance Real/Poisson | ≈ 0.44 (56% mais regular) |
| Termômetro Espectral M₂ | θ=0.493±0.012 (RH: 0.5) |
| Cascata multiplicativa I_k→1 | Convergência verificada |

### Validação Crítica (Teoria Unificada)
- **Duplicação Espectral (Selberg):** ⭐⭐⭐⭐⭐ — Melhor peça, publicável
- **Cadeia RH ⟺ s_c=2:** ⭐⭐⭐⭐ — Sólida como framework condicional
- **Termodinâmica Fraccional:** ⭐⭐⭐⭐ — Excelente fenomenologia
- **De Bruijn-Newman:** ⭐⭐⭐⭐ — Ponte conceitual forte
- **Mistério π²:** ⭐⭐⭐⭐ — Insight geométrico genuíno
- **ζ(3) e Semi-Primos:** ⭐⭐⭐⭐ — Insight original sobre hierarquia ζ(k)

### Gap de circularidade (honestidade)
O Lema da Rigidez assume implicitamente RH. Para prova incondicional, é necessário provar — sem usar RH — que o CRT restringe a variância de ψ(X) a o(X^σ) para todo σ > 1/2.

### Inovações
1. **Mapeamento Gás Primónico ↔ Elevação Quadrática** verificado a 4 casas decimais
2. **Fórmula pura ΔΨ(x)** com duplicação Berry-Keating
3. **Termômetro Espectral M₂** mede θ=0.493±0.012
4. **Large Sieve:** ε primoriais 100× > ε primos
5. **5 identidades puras dos primos** (sem roda)

### Documentos principais
- `artigo_final_primorial_dilation.md`, `compilado_descobertas_rh.md`
- `rh_termometro_espectral.md`, `rh_large_sieve_tensorial.md`
- `sprint1_resultados_verificacao.md`

---

## 7. Domínios Primoriais Amplos

**Status:** PARCIALMENTE CONECTADO

### Resumo
Investigação de domínios intrínsecos Q2310/Q30030 como "roda natural" dos contadores primoriais. 30+ documentos organizados em 5 blocos temáticos.

### Resultados-chave

| Resultado | Valor |
|-----------|-------|
| R_crivo em Q2310 | Absorve 84% da regularidade |
| Fundo squarefree 6/π² | Validado como background natural |
| Resposta quadrática p² | Validada por restrições modulares |
| Residual corrigido p² | Sinal dos primos mensurável |
| Hierarquia Q210→Q2310→Q30030 | Contraste e estabilidade medidos |
| Fronteira cofactor M2310/M30030 | Controle quadrático ótimo |

### Inovações
- Separação fundo squarefree vs cofactor vs controles
- Classes candidatas de Q2310 abertas como "lupa" em Q30030
- Residual p² condicionado por densidade local

### Documentos principais
- `INDICE_PESQUISA.md`, `PESQUISA.md`
- 30+ documentos em `documentos/` organizados por bloco

---

## 8. Teoria Unificada

**Status:** META-ANÁLISE

### Resumo
3 documentos de validação cruzada e análise de aderência do framework global.

### Resultados-chave
- Validação do compilado RH: 6 descobertas avaliadas, 4-5 publicáveis
- Análise de aderência: framework coerente com gap de circularidade identificado
- Análise gap-rigidez: separação entre framework condicional e prova incondicional

### Documentos
- `validacao_compilado_rh.md`, `analise_aderencia_framework.md`, `analise_gap_rigidez.md`

---

## 9. Teorias (Contribuições Originais)

**Status:** REGISTRO CONSOLIDADO

### Resumo
13 contribuições originais catalogadas (C01-C13), 7 documentos teóricos.

### Contribuições por prioridade

| Prioridade | Contribuições | Foco |
|------------|--------------|------|
| 1ª | C03, C04, C05, C06 | Base operacional: domínios, zona segura, bootstrap, translação |
| 2ª | C01, C02, C08, C12 | Base estrutural: DNA primorial, portais, fatoração |
| 3ª | C07, C10, **C13** | Ponte teórica: filtro/anti-filtro, vazio, fita como objeto fundamental |
| 4ª | C09, C11 | Registros estratégicos |

### Destaques
- **C13 (Fita como Objeto Fundamental):** Inversão do PNT — fita é o objeto exato, PNT é a sombra assintótica
- **C07 (Filtro × Anti-filtro = 1):** Cascata primorial × série geométrica
- **C02 (Portais de conjugação):** 6 pares mod 30 para fatoração de compostos 30k+1

### Documentos
- `contribuicoes_originais_v1.md`, `fita_binaria_objeto_fundamental_v1.md`
- `serie_geometrica_primorial_v3.md`, `dominios_primoriais_v2.md`

---

## 10. Labs (Criptografia CUDA)

**Status:** EXPERIMENTAL

### Resumo
12 motores GPU (V30-V49) para ECDLP e RSA. Aritmética 256-bit nativa em CUDA sobre secp256k1.

### Resultados-chave

| Motor | Resultado | Tempo |
|-------|-----------|-------|
| V30 Batch (Kangaroo) | Puzzle 45 resolvido | **7s** |
| V32 (RSA) | RSA-128 fatorado | ✅ |
| V45 (Kangaroo Ultimate) | 53.3M jumps/s, K=1.23B | **0s** |
| V47 (Semaev S_3) | K=28B, Peneira 11.6B eq/s | **30s** (Puzzle 45) |
| **V49 (BSGS Hash)** | **Puzzle 44: 5s** | **Determinístico** |

### Inovações
1. **Spoke-Bit Tensor Herd** — 16.7M kangaroos via decomposição mixed-radix primorial
2. **Peneira Algébrica de Subespaço O(N/P)** — filtro CRT mod 30030 → 11.6B eq/s
3. **Hash Table GPU Cuckoo** — insert + lookup O(1), 64-bit fingerprint
4. **Sign-Ambiguity Resolution** — teste K = giant·M ± baby

### Documentos
- `catalogo_tecnico_obj4_ecdlp.md`, `rank_algoritmos_puzzles.md`

---

## Retratações e Erratas

> [!CAUTION]
> 3 resultados formalmente retratados por honestidade científica.

| Afirmação Retratada | Motivo |
|---------------------|--------|
| "δ>0 é viés de seleção" | δ_seleção = 0 exato; viés é floor() + p ímpar |
| "Conjectura: δ→0 ⟹ Cramér" | δ→0 é trivial (convergência floor) |
| "CLT → |π-li| bounded → RH" | π-li dominado por zeros da zeta, não por CLT |

| Errata | Correção |
|--------|----------|
| R_crivo = -0.034 "universal" | Depende da roda: -0.090 (mod6) a -0.035 (mod2310) |
| "Assinatura computacional da RH" | Origem provável: Hardy-Littlewood, não zeros da zeta |
| "5.38M primos em 10¹²" | Fabricado — correto: 3.62M |

---

## Mapa de Conexões

```
MOTOR BINÁRIO ──→ PONTE MAT↔CS ──→ CONTADORES PRIMORIAIS
     │                  │                    │
     │                  ├──→ RELAÇÃO QUADRADO-PRIMO
     │                  │
     │                  ├──→ PRIMOS GAPS (Bacias CRT)
     │                  │
     │                  └──→ CHEBYSHEV BIAS
     │
     └──→ LABS (CUDA)
     
TEORIA RH ←─── PONTE MAT↔CS
DOMÍNIOS AMPLOS ←─── PONTE MAT↔CS
TEORIA UNIFICADA ←── (meta-análise de todos)
TEORIAS ←── (contribuições originais consolidadas)
```

---

## Inventário Global

| Métrica | Valor |
|---------|-------|
| Projetos ativos | **10** |
| Projetos conectados à fita | **7** |
| Programas C++/JS/CUDA | **86+** |
| Documentos teóricos | **60+** |
| Escalas validadas | **10⁶ — 10¹⁸** |
| Zeros da zeta utilizados | **100.000** |
| Primos verificados (Nicolas) | **50.847.533** |
| Equivalências RH testadas | **6** (todas passaram) |
| Resultados retratados | **3** |
| Motores GPU | **12** (V30-V49) |

---

## Próximos Passos (por impacto)

| # | Ação | Impacto |
|---|------|---------|
| 1 | Character sums multiplicativas | 🔴 Alto |
| 2 | SNR fraccional | 🔴 Alto |
| 3 | Preprint formal (cascata + R_crivo + CRT) | 🟡 Médio |
| 4 | Dashboard unificado | 🟢 Baixo |
| 5 | Motor binário → escalabilidade 10¹² | 🟢 Baixo |

---

> **Estado geral:** A Hipótese de Riemann é consistente com todos os dados computacionais até 10¹⁸. 6 equivalências verificadas sem violações. O framework Primorial Dilation é coerente com um gap de circularidade honestamente identificado. 3 resultados retratados demonstram integridade científica.
