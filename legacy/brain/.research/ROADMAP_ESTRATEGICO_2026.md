# Roadmap Estratégico — Próximos Passos
## Pesquisa de Guilherme Farias Lima
## Análise cruzada de 8 frentes, 120+ resultados

---

## I. Análise de Oportunidades (Cross-Pollination)

### 🔗 Conexões Inexploradas entre Frentes

```mermaid
graph LR
    A["Frente A\nC_k~k log k"] -->|"CRT decorrelação\nfundamenta"| E["Frente E\n6 teoremas"]
    A -->|"C_k atualiza\nF6"| F["Frente F\n8 Red Team"]
    B["Frente B\nRessonador CM"] -->|"Filtro (d/q)=+1\nmesmo CRT"| A
    C["Frente C\nNP/SAT Z₂"] -->|"K_crit~π²\nmesmo Jacobsthal"| G["Frente G\nBasin-Driven"]
    H["Frente H\nTeoria RH"] -->|"Weil 0.00%\nvalida"| F
    B -.->|"❌ FALTA\nzeros L(E,s)"| H
    A -.->|"❌ FALTA\n4º momento"| H
    E -.->|"❌ FALTA\nhiperplanos→variância"| H
```

### 🎯 5 Oportunidades Identificadas

#### Oportunidade 1: **Fechar o 4º Momento via Hiperplanos (A×E→H)**
- **O que temos:** Decorrelação CRT exata (A8), 6 teoremas de hiperplanos (E12), ratio 1.90 vs 2.00
- **O que falta:** Provar que os termos off-diagonal de ordem 4 são $O(1/k)$
- **Como:** Usar o Teorema T2 (compostos = hiperplanos lineares) para contar exatamente quantos 4-tuplas $(χ_1,χ_2,χ_3,χ_4)$ satisfazem $χ_1χ_2 = χ_3χ_4$ no grupo $(\mathbb{Z}/P_k\#\mathbb{Z})^*$
- **Impacto:** 🔴 EXTREMO — fecha a cadeia A e torna o preprint principal bulletproof
- **Esforço:** ~1 sessão (caminho claro)

#### Oportunidade 2: **Zeros de L(E,s) × Termômetro M₂ (B×F)**
- **O que temos:** 9 zeros candidatos de L(E,s) em Re(s)=1 (B9), M₂ calibrado a θ=0.503 (F1)
- **O que falta:** Aplicar M₂ à função-L elíptica e comparar θ_EC vs θ_Riemann
- **Como:** Portar `m2_estendido.cpp` para aceitar dados de `funcao_L.cpp` como input
- **Impacto:** 🟡 ALTO — se θ_EC ≈ 0.5 também, temos evidência de universalidade GRH
- **Esforço:** ~1 sessão

#### Oportunidade 3: **Transição NP × Ressonador CM (C×B)**
- **O que temos:** K_crit ≈ 0.43·π(B)² com simetria Z₂ (C4), filtro CM por (d/q) (B5)
- **O que falta:** Testar se curvas CM com disc = -3 (secp256k1) exibem transição de fase na factorabilidade de $\#E(\mathbb{F}_p)$
- **Como:** Para cada B, contar quantos p ≤ B têm $\#E(\mathbb{F}_p)$ divisível por q (SAT) vs não (UNSAT)
- **Impacto:** 🟡 ALTO — conectaria teoria dos números + complexidade + curvas elípticas num único framework
- **Esforço:** ~2 sessões

#### Oportunidade 4: **Duplicação Selberg como Paper Independente (F+H)**
- **O que temos:** Duplicação espectral verificada a 0.00% (F7), avaliada ⭐⭐⭐⭐⭐ (H2)
- **O que falta:** Empacotar como artigo curto e elegante (5-8 páginas)
- **Como:** Extrair o núcleo de `resultado_selberg_trace.md` + `duplicacao_final.cpp` + Weil W₀
- **Impacto:** 🟡 ALTO — seria o 5º preprint, e o mais publicável segundo o peer review
- **Esforço:** ~1 sessão

#### Oportunidade 5: **Variância CRT → Gap de Circularidade (E×H)**
- **O que temos:** Hiperplanos lineares provados (E7), cascata exata (E12), gap circular (H1)
- **O que falta:** O gap é: provar que CRT restringe $\text{Var}(\psi(X))$ a $o(X^\sigma)$ para $\sigma > 1/2$
- **Como:** Usar a subdispersão 0.752 (E11) + var/mean² sub-Poissoniano (F) como evidência de que a variância é controlada pelo CRT. Formalizar usando a contagem exata de hiperplanos.
- **Impacto:** 🔴 EXTREMO — se funcionar, fecha o gap de circularidade (≈ prova de RH)
- **Esforço:** Desconhecido (alto risco, alta recompensa). Provavelmente requer insight novo.

---

## II. Prioridades Ranqueadas

### Tier 1: SUBMETER (esta semana)

| #  | Ação | Frente | Bloqueador | Esforço |
|:--:|------|:------:|------------|:-------:|
| 1  | **Submeter preprint principal ao arXiv** | A | Figuras + revisão inglês | 1 sessão |
| 2  | **Submeter preprint CM Resonance** | B | PDF já pronto, falta abstract arXiv | 30 min |
| 3  | **Fechar 4º momento** (Oportunidade 1) | A×E | Contagem 4-tuplas em $(\mathbb{Z}/P_k\#)^*$ | 1 sessão |

### Tier 2: PUBLICAR (próximas 2 semanas)

| #  | Ação | Frente | Pré-requisito | Esforço |
|:--:|------|:------:|---------------|:-------:|
| 4  | **Completar NP/SAT com B>97** (B=101,103,107,109) | C | CP-SAT ou enumerador C | 1 sessão |
| 5  | **Paper Selberg Duplication** (Oportunidade 4) | F+H | Extrair e polir | 1 sessão |
| 6  | **Figuras de alta fidelidade** (todos os preprints) | ALL | matplotlib/pgfplots | 1 sessão |
| 7  | **Sincronizar preprint PT-BR** | A | Preprint EN final | 30 min |

### Tier 3: EXPLORAR (próximo mês)

| #  | Ação | Frente | Risco | Esforço |
|:--:|------|:------:|:-----:|:-------:|
| 8  | **M₂ para L(E,s)** (Oportunidade 2) | B×F | Baixo | 1 sessão |
| 9  | **Transição NP × CM** (Oportunidade 3) | C×B | Médio | 2 sessões |
| 10 | **Repositório GitHub público** | ALL | Zero | 1 sessão |
| 11 | **Variância CRT** (Oportunidade 5) | E×H | 🔴 Alto | ?? |

### Tier 4: MATURAR (quando possível)

| #  | Ação | Frente | Notas |
|:--:|------|:------:|-------|
| 12 | Puzzle 135 — V56 CUDA | D | Depende de validação Puzzle 40 |
| 13 | Dashboard unificado | ALL | Baixa prioridade |
| 14 | Motor binário escalabilidade 10¹² | G | Maduro, sem urgência |
| 15 | M₂ com controle AR(1) correlacionado | F | Resolver limitação marginal |

---

## III. Mapa de Publicações

```
     Semana 1 (15-21 mai)          Semana 2 (22-28 mai)         Semana 3+ (jun)
     ─────────────────────         ─────────────────────        ──────────────────
     
     ┌───────────────────┐         ┌───────────────────┐        ┌──────────────────┐
     │ 📄 Preprint A     │──arXiv──│ 📄 Preprint B     │─arXiv──│ 📄 Paper Selberg │
     │ Unif. Tensorial   │         │ CM Resonance      │        │ (5-8 págs)       │
     │ math.NT + math.CO │         │ math.NT           │        │ math.NT          │
     └────────┬──────────┘         └───────────────────┘        └──────────────────┘
              │                    ┌───────────────────┐        ┌──────────────────┐
              │ (4º momento)       │ 📄 Preprint C     │─arXiv──│ 📄 Preprint E    │
              └────────────────────│ NP/SAT Z₂        │        │ Coord. Primoriais│
                                   │ cs.CC             │        │ math.NT          │
                                   └───────────────────┘        └──────────────────┘
```

> [!TIP]
> **Estratégia de submissão arXiv:**
> - Preprints A e B vão para `math.NT` (primary) + `math.CO` (secondary)
> - Preprint C vai para `cs.CC` (primary) + `math.CO` (secondary)
> - Paper Selberg vai para `math.NT` (primary) + `math.SP` (secondary)
> - Cross-list todos em `math-ph` se a conexão com física estatística for forte

---

## IV. Riscos e Mitigações

| Risco | Probabilidade | Impacto | Mitigação |
|-------|:------------:|:-------:|-----------|
| 4º momento não fecha em 1 sessão | 30% | Alto | Publicar como "conjectura forte" com evidência 1.90±0.04 |
| Referee rejeita circularidade na Teoria RH | 60% | Médio | Já identificado; apresentar como framework condicional |
| B>97 no NP/SAT demora dias | 40% | Baixo | Enumerador C otimizado já existe (6.5B configs em 60s) |
| Zeros de L(E,s) não são robustos | 50% | Baixo | Resultado B9 é secundário; remover se necessário |
| GitHub expõe código antes de publicação | 20% | Médio | Submeter arXiv ANTES de abrir o repo |

---

## V. Métricas de Sucesso (checkpoint 31/mai)

| Métrica | Meta |
|---------|:----:|
| Preprints submetidos ao arXiv | ≥ 2 |
| 4º momento gap | ≤ 4% (de 8%) |
| Figuras de alta fidelidade | ≥ 6 |
| Preprint PT-BR sincronizado | ✅ |
| GitHub público | ✅ |
| Novas conexões cross-front exploradas | ≥ 1 |

---

## VI. A Grande Visão

```
                    ┌─────────────────────────────────┐
                    │    TEORIA UNIFICADA PRIMORIAL    │
                    │                                 │
                    │  "Os inteiros vivem numa base    │
                    │   mista primorial onde o CRT     │
                    │   governa tudo: uniformidade,    │
                    │   ressonância, complexidade."    │
                    └────────────────┬────────────────┘
                                    │
              ┌─────────────────────┼─────────────────────┐
              │                     │                     │
              ▼                     ▼                     ▼
    ┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐
    │   UNIFORMIDADE   │  │   RESSONÂNCIA    │  │  COMPLEXIDADE    │
    │                  │  │                  │  │                  │
    │ Primos se        │  │ CM discriminante │  │ Cobertura modular│
    │ distribuem       │  │ filtra ordens    │  │ atinge Muralha   │
    │ uniformemente    │  │ de grupo via     │  │ NP no limite de  │
    │ em spokes        │  │ reciprocidade    │  │ Jacobsthal       │
    │ (C_k ~ k log k)  │  │ quadrática       │  │ (K~0.43·π²)     │
    │                  │  │                  │  │                  │
    │ A + E + F + H    │  │ B                │  │ C + G            │
    └──────────────────┘  └──────────────────┘  └──────────────────┘
              │                     │                     │
              └─────────────────────┼─────────────────────┘
                                    │
                                    ▼
                    ┌─────────────────────────────────┐
                    │     O CRT É O UNIFICADOR        │
                    │                                 │
                    │  Decorrelação → CLT → C_k       │
                    │  (d/q)=+1 → amplificação        │
                    │  Hiperplanos → Z₂ → UNSAT       │
                    │                                 │
                    │  Três faces do mesmo diamante.  │
                    └─────────────────────────────────┘
```

> [!IMPORTANT]
> **O insight central desta análise:** As 8 frentes não são projetos independentes —
> são **três manifestações do mesmo fenômeno** (o CRT como organizador universal):
> 1. **Uniformidade** = CRT decorrelaciona (Frentes A, E, F, H)
> 2. **Ressonância** = CRT filtra (Frente B)
> 3. **Complexidade** = CRT esgota (Frentes C, G)
>
> O próximo salto é unificar essas três perspectivas num único artigo de survey.
