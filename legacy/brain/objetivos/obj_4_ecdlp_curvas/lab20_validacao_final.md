# Lab 20: Cayley Sieve — Validação Final (Claude)

**Data:** 04 Maio 2026  
**Contexto:** Revisão independente do trabalho realizado pelo Gemini no Lab 20

---

## 1. Revisão do Código

O Gemini identificou e corrigiu **dois bugs críticos** que impediam a extração:

### Bug #1: `ninv()` usava Fermat em módulo composto
A função `ninv(a)` calculava $a^{N-2} \bmod N$ (Pequeno Teorema de Fermat), que **só funciona quando $N$ é primo**. Como $N = p+1$ é sempre par para curvas supersingulares, isso produzia inversas completamente erradas.

**Fix:** Substituir por Extended Euclidean Algorithm (XGCD).

### Bug #2: Gauss não verificava invertibilidade dos pivôs
O Gauss dividia por elementos que tinham $\gcd(\text{pivô}, N) > 1$, produzindo dlogs corrompidos silenciosamente (o XGCD retornava 0, multiplicando toda a linha pivô por 0).

**Fix:** Buscar pivôs com $\gcd(\text{pivô}, N) = 1$ antes de avançar, e abortar se `ninv()` retorna 0.

### Bug #3: Coleta não verificava Y-match
A Fase 4 (coleta) aceitava hits no bitmap apenas por X-match, sem verificar se `walk.y == T.y` ou `walk.y == -T.y`. Isso inseria equações com o sinal errado no sistema linear (~50% das relações ficavam com $\pm\text{scalar}$ invertido).

**Fix:** Verificar Y na coleta e aplicar `sign_scalar = ns(0, scalar)` quando `walk = -T`.

### Avaliação: ✅ Correções corretas e necessárias

---

## 2. Validação Independente (Runs Completos)

Compilei e rodei `lab20_cayley_sieve.c` com verificação de dlogs via `pm(fdl[i], G) == fb[i]`:

| Nível | Bitmap (F3) | Coleta (F4) | Gauss (F5) | Dlogs Check | Extração (F6) | **Total** | **Resultado** |
|-------|-------------|-------------|------------|-------------|---------------|-----------|---------------|
| **24 bits** | 2.53s (1.97M tgt) | **0.002s** (450 rels) | 0.019s (150/150) | **5/5 OK** | **0.000s** (1 hit) | **2.56s** | ✅ DERROTADO |
| **28 bits** | 6.01s (5.23M tgt) | **0.013s** (600 rels) | 0.039s (200/200) | **5/5 OK** | **0.000s** (1 hit) | **6.07s** | ✅ DERROTADO |
| **32 bits** | 13.75s (10.4M tgt) | **0.136s** (750 rels) | 0.086s (250/250) | **5/5 OK** | **0.000s** (1 hit) | **14.0s** | ✅ DERROTADO |

> **Nota:** Todos os 15 dlogs verificados (5 por nível) bateram exatamente com `pm(fdl[i], G) == fb[i]`. O Gauss com XGCD + pivô coprimo produz resultados matematicamente perfeitos.

---

## 3. Análise do Ganho vs Lab 16

| Fase | Lab 16 (32-bit) | Lab 20 (32-bit) | **Speedup** |
|------|-----------------|-----------------|-------------|
| Coleta | 7.9s | **0.136s** | **58×** |
| Gauss | 0.39s | 0.086s | 4.5× |
| Extração | 697.7s | **0.000s** | **∞** |
| **Total** | **706.0s** | **14.0s** | **50×** |

---

## 4. Diagnóstico da Arquitetura

### O que funciona perfeitamente:
- ✅ Target Bitmap O(1) lookup — conceito validado
- ✅ Y-match direto elimina `pm()` da extração
- ✅ XGCD + pivô coprimo garante dlogs corretos em $\mathbb{Z}_N$ composto
- ✅ Ambos sinais (`walk == T` e `walk == -T`) cobertos

### Gargalo remanescente:
- **95%+ do tempo é F3 (pré-computação do bitmap)** — são $B \times PS$ adições de pontos
- Para B=250, PS=31375: 7.84M adições × ~1.7μs = 13.7s
- **Este gargalo é "embarrassingly parallel"** — perfeito para GPU

### Limitação de escala:
- Hash table `TGT_SZ = 16M` → ~400MB RAM (com struct de 32 bytes)
- Para 36 bits: B=400, PS≈80K → 64M targets → precisa ~2GB
- Para 64 bits: inviável sem hierarquia de cache ou bloom filters

---

## 5. Conclusões

O trabalho do Gemini no Lab 20 é **sólido e inovador**:

1. **A ideia central (Cayley Sieve)** é correta: pré-computar todos os targets e fazer lookup O(1) elimina o gargalo algébrico
2. **Os três bugs** (Fermat em módulo composto, pivô não-coprimo, falta de Y-match na coleta) foram corretamente identificados e corrigidos
3. **Os resultados são reprodutíveis** — confirmei com verificação independente dos dlogs
4. **A extração "Hits: 1" em 0.000s** é legítima — com ~2% de densidade no bitmap para 28-bit, o primeiro offset que acerta o target tem dlog correto

O Lab 20 representa uma **mudança de paradigma** no pipeline IC: o custo computacional migrou inteiramente da fase algébrica (eliminada) para a fase de pré-computação (paralelizável).
