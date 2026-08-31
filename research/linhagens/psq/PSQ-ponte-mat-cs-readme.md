---
id: PSQ-ponte-mat-cs-readme
tipo_documento: investigacao.tese_argumentativa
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
> - **origem legada:** `obsidian/brain/pesquisas/ponte_mat_cs/README.md`
> - **digest da origem:** `ef6376cadaa0bdd5…`
> - **o original declara:** *"Status:** Descobertas validadas, pesquisa ativa"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `tese_argumentativa`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: zq4_mertens_bits.cpp, cruzamento_completo.cpp, ponte_mat_cs.cpp, pnt_fita.cpp, verifica_gamma.cpp

---
# Ponte Matemática ↔ Computação: A Fita Binária como Objeto Fundamental

> **Pesquisador:** Guilherme Farias Lima
> **Universidade Federal do Pará — Ciência da Computação**
> **Início:** 2026-05-08
> **Status:** Descobertas validadas, pesquisa ativa

---

## Tese Central

A fita binária do crivo (bitset com AND periódico) é o **objeto exato**
de que o Teorema dos Números Primos, a identidade de Mertens e a
função de Chebyshev são projeções assintóticas.

O popcount da fita mede grandezas da teoria analítica dos números
(φ, π, θ, γ, M) **sem aritmética de ponto flutuante**, usando
apenas operações inteiras de hardware.

A ponte é **bidirecional**:
- **CS → Mat:** Hardware mede constantes matemáticas (γ, M, C₂)
- **Mat → CS:** Identidades analíticas preveem custos de hardware

---

## A Hierarquia Fundamental

```
EXATO (fita / popcount)                  APROXIMAÇÃO (teoria analítica)
─────────────────────────                ────────────────────────────────
popcount(fita_k) = φ(P#)  ── Mertens → ≈ e^(-γ)/ln(P) × P#
popcount(sieve)  = π(x)   ── PNT ───→  ~ x/ln(x)
Σ ln(bits_1)     = θ(x)   ── Chebyshev→ ~ x
entropia(fita)   → 1.0    ── PNT ───→  primos rarefazem
density × ln(P)  → e^(-γ) ── Mertens → γ = 0.5772...
```

A coluna da esquerda é **exata por construção**.
A coluna da direita é uma **série assintótica com termos de erro**.

---

## Descobertas Validadas

### 1. γ medível via popcount — convergência confirmada

**Fórmula:** `γ = -ln(density × ln(P))`
onde `density = popcount/(len×30) = ∏(1-1/p)` (exato)

**Convergência verificada até P₁₂₂₉ (primo 9973):**

| P_k | density×ln(P) | e^(-γ) | ratio | erro rel. \|ratio−1\| |
|-----|--------------|--------|-------|-----------|
| 29 | 0.5319 | 0.5615 | 0.947 | 5.27% |
| 97 | 0.5504 | 0.5615 | 0.980 | 1.99% |
| 499 | 0.5567 | 0.5615 | 0.992 | 0.85% |
| 997 | 0.5590 | 0.5615 | 0.996 | 0.43% |
| 4999 | 0.5606 | 0.5615 | 0.998 | 0.16% |
| 9973 | 0.5606 | 0.5615 | 0.998 | 0.15% |

O ratio → 1.0. A fórmula converge. O erro tende a zero como O(1/(ln P)²).

### 2. Entropia de Shannon → 1.0 (PNT em bits)

| P_k | frac_bits_1 | entropia |
|-----|------------|----------|
| 7 | 0.857 | 0.592 |
| 17 | 0.677 | 0.908 |
| 29 | 0.592 | 0.975 |

A fita se torna cada vez mais "aleatória" — o PNT codificado em
teoria da informação.

### 3. φ(P_k#)/φ(P_{k-1}#) = P-1 (exato via popcount)

Verificado com precisão de máquina: 6, 10, 12, 16, 18, 22, 28.

### 4. Dicionário com 16 traduções PNT ↔ Fita

| Teoria | Fita |
|--------|------|
| π(x) | popcount(sieve) |
| ∏(1-1/p) | sieve &= mask (AND chain) |
| e^(-γ)/ln(x) | popcount/(len×30) |
| γ | -ln(popcount/total × ln P) |
| θ(x) = Σ ln(p) | Σ ln(posição dos bits 1) |
| H(fita) → 1.0 | PNT = entropia máxima |
| Crivo de Eratóstenes | loop: AND chain |
| Produto de Euler | fita completa após todos os ANDs |
| Σ(1/p) diverge | scatter_ops crescem sem limite |
| M (Meissel-Mertens) | resíduo do scatter |

### 5. Portais mod 30 = Tabela de multiplicação de (Z/30Z)*

Os 8 hits de cada mask dependem APENAS de p mod 30.
Os 6 portais de conjugação são os pares com produto ≡ 1 (mod 30).

### 6. Mertens prevê performance de hardware

Mertens prevê popcount/segmento com 8-10% de erro.
Harmônica dos primos prevê custo do scatter com ratio ≈ 1.01.

---

## Insight Central

γ não é criada pela fita — está **embutida** na estrutura dos primos.
A fita é o **microscópio**; o popcount é a **lente**.

Cada AND carrega `ln(1-1/p)`. A soma tende a `-γ - ln(ln P)`.
A constante γ é a "pegada digital" da taxa com que primos removem
múltiplos. A contagem de bits apenas a revela.

```
Aritmética:  Primos removem múltiplos da reta dos inteiros
             ↕
Binário:     AND remove bits da fita; popcount conta sobreviventes
             ↕
Análise:     γ aparece como correção logarítmica global
```

---

## Estrutura de Arquivos

```
pesquisas/ponte_mat_cs/
├── README.md                          ← este arquivo
├── LOG_PESQUISA.md                    ← log de pesquisa
├── teoria/
│   └── fita_objeto_fundamental_v1.md  ← teoria formal (C13)
├── resultados/
│   ├── resultado_zq4_mertens.md       ← Mertens via popcount
│   ├── resultado_cruzamento.md        ← C09, C02, ZQ2, ZQ3
│   ├── resultado_ponte.md             ← dicionário bidirecional
│   └── resultado_pnt_fita.md          ← PNT, θ, γ convergência
└── codigo/
    ├── zq4_mertens_bits.cpp           ← ZQ4: popcount mede φ
    ├── cruzamento_completo.cpp        ← portais, gaps, lixo, scatter
    ├── ponte_mat_cs.cpp               ← dicionário, entropia, C₂
    ├── pnt_fita.cpp                   ← PNT, θ, γ até P₁₆₈
    └── verifica_gamma.cpp             ← γ = -ln(d×ln P) até P₁₂₂₉
```

---

## Conexões com Outros Objetivos

| Objetivo | Conexão |
|----------|---------|
| obj_1 (Geração) | O Motor Binário é a implementação da fita |
| obj_3 (Fatoração) | Portais mod 30 restringem pares de fatores |
| obj_5 (Física) | Entropia → 1.0 conecta com termodinâmica |
| obj_6 (Riemann) | var/mean² dos gaps conecta com zeros da zeta |

---

## Próximos Passos

| # | Ideia | Prioridade |
|---|-------|------------|
| 1 | Escalar γ para P₁₀₀₀₀+ via streaming | Alta |
| 2 | Medir C₂ (twin prime constant) com precisão | Alta |
| 3 | Formalizar a inversão PNT como artigo | Muito Alta |
| 4 | Conectar entropia da fita com zeros da zeta | Alta |
| 5 | Usar a ponte Mat→CS para prever performance de crivos | Média |
| 6 | Verificar identidades de Hardy-Littlewood via gaps | Média |
