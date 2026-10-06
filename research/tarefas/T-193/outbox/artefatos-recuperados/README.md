# Objetivo 5 — Física e Termodinâmica dos Primos

> **Pergunta central:** A distribuição dos primos obedece leis análogas às da física? A fita binária primorial é uma simulação física?

---

## Status: 🟢 MADURO — Modelo empírico com 16 traduções verificadas, 4 leis termodinâmicas

---

## Resultados Principais

### 4 Leis Termodinâmicas dos Primos

| Lei | Formulação | Status |
|:---:|-----------|:------:|
| 1ª | Entropia H ~ ln(ln X)/ln X → 0 (primos ficam raros) | ✅ Verificado |
| 2ª | Temperatura T ~ ln X · ln(ln X) → ∞ (extraí-los custa mais) | ✅ Verificado |
| 3ª | Dualidade: arrefecimento estatístico + aquecimento computacional | ✅ Formalizado |
| 4ª | H·T ~ (ln ln X)² — quase constante cosmológica aritmética | ✅ Corrigido (R-12; era ³) |

### Horizonte de Eventos Primorial

- Elevação $X → X²$ define horizonte maximal ($a ≤ 2$, provado via Bertrand)
- Lei de Bekenstein: $I(X) = S²/(2\ln S)$ — lei de área com correção logarítmica (= PNT)
- Conexão Berry-Keating: $X → X²$ é dilatação discreta ($\ln X → 2\ln X$)

### Fita Binária como Objeto Fundamental (C13)

| # | Tradução verificada | Fita | Teoria |
|---|-------------------|------|--------|
| 1 | π(x) | popcount(sieve) | PNT |
| 2 | ∏(1-1/p) | sieve &= mask (AND) | Mertens |
| 3 | e^(-γ)/ln(x) | popcount/(len×30) | Convergência |
| 4 | γ | -ln(popcount/total) - ln(ln(P)) | Euler-Mascheroni |
| 5 | θ(x) = Σ ln(p) | Σ ln(posição dos bits 1) | Chebyshev |
| 6 | H(fita) → 1.0 | PNT codificado em entropia | Shannon |

**γ medível via popcount**: o erro **relativo** do estimador de γ decresce de 40.4% (P=7) a 0.75% (P=997) — equivalente ao erro **absoluto** |γ̂−γ| de 0.233 a 0.0043 — com erro×ln(P) → 0. *(Antes rotulado "23%→0.43%", que eram os valores absolutos escritos como %. Ver Proposta P-015.)*

### 5 Pontes para a Física

| Ponte | Física | Primos |
|-------|--------|--------|
| Gás Primónico | Z(β) = ζ(β) | T = mapeamento direto |
| Montgomery-Odlyzko | Zeros ζ = GUE | Intrusos = ondas periódicas |
| **Berry-Keating** | **H = xp** | **X → X² = dilatação discreta** |
| Bekenstein | I ∝ R² | I = S²/(2 ln S) |
| Hawking | T do horizonte | T ~ ln X · ln(ln X) |

### Limitações Honestas

- Modelo é **estritamente heurístico-físico**: descreve o comportamento com precisão mas não constitui derivação aritmética estrita
- "Gás de Primon" é analogia formal (Julia-Spector), não identidade

---

## Pesquisas Conectadas (Atualizadas)

| Pesquisa | Contribuição |
|----------|-------------|
| **Motor Binário (C13)** | Fita = objeto fundamental, 16 traduções PNT↔fita |
| **Ponte Mat↔CS** | 24 programas, 100K zeros, dualidade filtro×anti-filtro |
| **Teoria Unificada** | Fases (Hagedorn→Líquido→Vítreo→Cristal), Λ=0 ↔ binariedade |
| **Coordenadas Primoriais** | Entropia decai harmonicamente ~1/p por nível |

---

## Estrutura de Pastas

```
obj_5_fisica_termodinamica/
├── README.md              ← este arquivo
├── codigos/
│   └── avalanche/         ← Modelo de avalanche
└── analises/
    ├── teoria_avalanche_analitica.md     ← Teoria completa
    ├── elevacao_quadratica_deep_dive.md  ← Estudo profundo de p²
    ├── respostas_5_perguntas_elevacao.md ← 5 perguntas respondidas
    └── horizonte_eventos_primos.md      ← Analogia horizonte de eventos
```

## Conexões
- **concluidas/motor_binario/** → RESUMO.md (C13, 16 traduções)
- **concluidas/teoria_unificada/** → RESUMO.md (4 fases, Λ=0)
- **pesquisas/ponte_mat_cs/** → RESUMO.md (24 programas, 5 lições)
- **obj_1:** A fita binária do Motor Primorial é o objeto físico
- **obj_6:** RH é a "equação de estado" do sistema
