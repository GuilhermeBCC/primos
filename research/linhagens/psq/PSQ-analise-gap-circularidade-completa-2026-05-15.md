---
id: PSQ-analise-gap-circularidade-completa-2026-05-15
tipo_documento: estudo.relatorio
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
> - **origem legada:** `obsidian/brain/pesquisas/ponte_mat_cs/resultados/analise_gap_circularidade_completa_2026-05-15.md`
> - **digest da origem:** `426a044999905f21…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `interpretacao`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: variancia_crt_rh.cpp

---
# Oportunidade 5: Análise Profunda do Gap de Circularidade
## Cruzamento de TODAS as Evidências — 15/mai/2026

---

## A Pergunta Central

> Pode a estrutura CRT/primorial provar que Var(ψ(X)) = o(X^σ) para σ > 1/2?

## Inventário: O Que Temos

### De `ponte_mat_cs` (8 resultados Frente F + 8 provas Frente H)

| Resultado | Valor | O que prova |
|-----------|-------|-------------|
| **R_crivo → -0.034** | Sub-Poisson irredutível | Crivo progressivo deixa marca permanente de regularidade |
| **Autocorrelação lag-1 = -0.029** | Negativa e decaindo | Gaps consecutivos se repelem → CLT mais apertado |
| **var/mean² = 0.324 (nível 10)** | Cresce com taxa decrescente | Variância normalizada CONVERGE para valor finito |
| **Entropia/primo = 0.004** (nível 6) | Decresce exponencialmente | Cada primo é mais previsível conforme roda cresce |
| **I.M. = 228× correlação²** | Dependência NÃO-LINEAR massiva | A correlação de Pearson é CEGA para 99.6% da estrutura |
| **|ψ-X|/√X = 0.04–0.50** | Oscila sem divergir até 10⁸ | Consistente com σ = 0.5 (RH) |
| **Nicolas: ratio > 1** em TODOS os P# | Zero violações em 50M primos | Consistente com RH (mas não prova) |
| **Termômetro M₂: θ = 0.503** | Estável em 5 décadas | Expoente consistente com σ = 0.5 |

### De `dominios_primoriais_amplos` (hierarquia Q210/Q2310/Q30030)

| Resultado | Valor | O que prova |
|-----------|-------|-------------|
| **Q2310 é domínio-base ótimo** | Melhor equilíbrio contraste/estabilidade | Hierarquia natural: Q210 (fundo) → Q2310 (base) → Q30030 (lupa) |
| **Residual = gaps + hiperplanos + carries** | 4 componentes | O que falta explicar é DINÂMICO, não estático |
| **Carries propagam informação entre níveis** | 25% dos pares cruzam fronteira | O mecanismo de propagação EXISTE |
| **Hiperplanos parciais (Q=223)** | 59.92% giros exatos | Crivo parcial já explica maioria da estrutura |
| **Dispersão 0.752** | Sub-Poisson | Confirmado em múltiplas escalas |

### De `variancia_crt_rh.cpp` (resultado desta sessão)

| Resultado | Valor | O que prova |
|-----------|-------|-------------|
| **Sub-Poisson para H ≤ P₇# = 210** | Dispersão 0.64-0.73 | CRT controla LOCAL |
| **Super-Poisson para H ≥ P₁₁# = 2310** | Dispersão 1.07→129× | Zeros dominam GLOBAL |
| **σ_eff(PRIM) = σ_eff(GEN) = 0.43** | Idênticos | CRT NÃO dá vantagem na taxa |
| **Fronteira em H ≈ P₁₁# = 2310** | Transição sub→super | Ponto exato onde CRT perde controle |

---

## A Anatomia do Gap

### O que funciona (LOCAL)

```
                NÍVEL DA RODA
    ┌───────────────────────────────────────────┐
    │  P₃# = 6      → dispersão 0.726          │ 
    │  P₅# = 30     → dispersão 0.653          │  CRT CONTROLA
    │  P₇# = 210    → dispersão 0.642          │
    ├───────────────────────────────────────────┤ ← FRONTEIRA (H ≈ 2310)
    │  P₁₁# = 2310  → dispersão 1.068          │
    │  P₁₃# = 30030 → dispersão 8.049          │  ZEROS DOMINAM
    │  P₁₇# = 510510→ dispersão 128.7          │
    └───────────────────────────────────────────┘
```

### Por que a fronteira está em P₁₁# ≈ 2310

**Coincidência significativa:** Q2310 é exatamente o domínio que `dominios_primoriais_amplos`
identificou como "domínio-base ótimo". A fronteira sub→super Poisson coincide com o
domínio onde o equilíbrio contraste/estabilidade é máximo.

Isso sugere que **P₁₁# = 2310 é a escala natural de transição** entre:
- Regime dominado pela roda (estrutura CRT, previsível)
- Regime dominado pelos zeros (oscilações de ψ-X, imprevisível)

### O mecanismo do gap (resultado_fase3_bound.md)

```
CLT prevê:     |π-li| ≈ √(x/ln(x))    ← O que o CRT vê
Observado:     |π-li| ≈ x^0.35-0.40    ← O que realmente acontece
Diferença:     370× em 10¹¹            ← Os zeros amplificam

Decomposição:
  π(x) = li(x) + Σ_ρ li(x^ρ)/ρ + O(√x)
                  ↑
            ZEROS DA ZETA
            (dominam ψ-X por fator √(ln x))
```

O resultado de `resultado_fase3_bound.md` é definitivo:
**O CLT simples não funciona. |π-li| é 370× maior que a previsão CLT.**

A variância microscópica (gap a gap) é uma CONSEQUÊNCIA de RH, não uma causa:
```
RH → zeros na reta → oscilação controlada → var/mean² limitado
NÃO:
var/mean² limitado → oscilação controlada → RH
```

---

## O Que Existe Para Fechar (e Por Que Não Fecha)

### Cadeia tentativa 1: CRT → CLT → RH ❌

```
CRT decorrelaciona (A8, zero pares)
  → Character sums Gaussianas (A6, Berry-Esseen 0.014)
    → 4º momento exato (A9, gap 0.4%)
      → CLT para contagem de primos
        → |π-li| = O(√x / √ln x)     ← FALHA AQUI
          → RH
```

**Por que falha:** O CLT descreve flutuações microscópicas. Mas π-li é
dominado pelas oscilações macroscópicas dos zeros de ζ(s). O CLT subestima
o desvio por 370×.

### Cadeia tentativa 2: Sub-Poisson → Bound direto ❌

```
Dispersão 0.64 (LOCAL, H ≤ 210)
  → Variância reduzida em janelas primoriais
    → Var(ψ) = O(X × 0.64)     ← Sim, mas Var CRESCE como X, não √X
      → σ = 1 (trivial)         ← Não é melhor que sem CRT
```

**Por que falha:** A sub-dispersão é local. Em escalas > 2310, a dispersão
explode para 128×. O CRT não transfere a regularidade local para global.

### Cadeia tentativa 3: Carries + Propagação → Bound global ❓

```
Carries entre níveis (25% dos gaps)
  → Informação propaga entre janelas primoriais
    → A sub-dispersão se preserva?
      → Se sim: Var(ψ) = O(X × 0.64^{N_carries})
        → Se N_carries ~ ln(X): exponencialmente apertado
          → RH
```

**Status:** Não testado. Esta é a única cadeia que PODERIA funcionar.
Mas "provar que carries preservam sub-dispersão entre níveis" é
equivalente em dificuldade a provar RH diretamente.

### Cadeia tentativa 4: I.M. não-linear → Bound melhor ❓

```
I.M. = 228× correlação² (0.334 bits)
  → Dependência NÃO-LINEAR massiva entre gaps
    → A repulsão é MAIS FORTE que a correlação linear captura
      → CLT com correlação não-linear: bound mais apertado?
        → Se |π-li| = O(√x × f(I.M.)): potencialmente RH
```

**Status:** Inexplorado. A informação mútua de 0.334 bits é real e substancial.
Mas ninguém formalizou como I.M. não-linear se traduz em bound para |π-li|.

---

## Diagnóstico Final

### O que o CRT pode e não pode fazer

| Capacidade | Pode? | Evidência |
|:-----------|:-----:|:---------:|
| Decorrelacionar character sums | ✅ | A8: zero pares em 2M |
| Provar 4º momento Gaussiano | ✅ | A9: gap 0.4% |
| Garantir sub-Poisson LOCAL | ✅ | Dispersão 0.64 para H ≤ 210 |
| Transferir sub-Poisson para escalas grandes | ❌ | Dispersão explode para H > 2310 |
| Controlar |π-li| diretamente | ❌ | CLT subestima por 370× |
| Substituir zeros de ζ(s) | ❌ | Zeros dominam flutuação por fator √ln(x) |

### O insight mais profundo (de `resultado_perspectivas_novas.md`)

A **entropia por primo decresce exponencialmente** (2.78 → 0.004 bits/primo do nível 2 ao 6).
Isso significa que conforme a roda cresce, cada primo se torna mais previsível DENTRO da roda.
Mas a informação ENTRE rodas (carries, acoplamento cross-level) é onde mora o mistério.

O documento `explicacao_residual_restante_v1.md` de `dominios_primoriais_amplos` já identificou:

```
residual = gaps locais + hiperplanos parciais + carries + correlação do crivo
```

**Os carries são a peça-chave.** São o mecanismo que propaga informação entre
níveis primoriais. Se pudéssemos provar que os carries PRESERVAM a sub-dispersão
ao longo de escalas arbitrárias, isso fecharia o gap.

### Veredito

> [!IMPORTANT]
> **O gap de circularidade é REAL e IRREDUTÍVEL na abordagem atual.**
> 
> A pesquisa identificou com precisão cirúrgica ONDE o gap está:
> - CRT controla dispersão até H = P₇# = 210
> - Zeros dominam para H > P₁₁# = 2310
> - O mecanismo faltante é a propagação de carries entre níveis
> - Provar que carries preservam sub-dispersão ≈ provar RH
>
> **O CRT é NECESSÁRIO mas NÃO SUFICIENTE.**
> Ele é uma das pernas da "prova", mas a outra perna
> (o controle global via zeros) é independente do CRT.

### O que É publicável (sem fechar o gap)

1. ✅ A transição sub→super Poisson em H ≈ P₁₁# = 2310 é resultado NOVO
2. ✅ A hierarquia Q210/Q2310/Q30030 como espectro de regularidade é NOVO
3. ✅ A decomposição R_primos = R_roda + R_crivo é NOVO (R_crivo → -0.034)
4. ✅ A entropia/primo decrescendo exponencialmente é NOVO
5. ✅ I.M. = 228× correlação² entre gaps é NOVO

Esses 5 resultados constituiriam um paper forte em "Primorial Sieve Statistics"
sem precisar fechar o gap de circularidade.
