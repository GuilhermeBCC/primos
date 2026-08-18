# Resultados da Sessão: Pipeline Híbrido ECDLP

**Data:** 02-03 Maio 2026  
**Objetivo:** Escalar o ataque algébrico (Index Calculus) ao ECDLP, partindo do Lab 13 até Lab 19

---

## 1. Labs Construídos Nesta Sessão

| Lab | Arquivo | Motor | Inovação Principal |
|-----|---------|-------|--------------------|
| 13 | `lab13_hybrid_tractor.c` | IC S3 + OMP (2 termos) | Fusão Trator-Semaev: primeira vez que OMP + Gauss + Spoke operam juntos |
| 14 | `lab14_scaling.c` | IC S3 escalável | Batch Inversion + curvas supersingulares (n=p+1, sem Schoof) |
| 15 | `lab15_semaev_s4.c` | IC S4 (3 termos) | **Pair-Sum Precomputation**: probabilidade salta de B²/n para B³/n |
| 16 | `lab16_s4_optimized.c` | IC S4 + Fase 5 otimizada | Extração usa mesma probabilidade B³/n da coleta |
| 17 | `lab17_semaev_s5.c` | IC S5 (4 termos) | Decomposição R=F_k+F_l+F_i+F_j (não concluiu — custo B² por ponto) |
| 18 | `lab18_ic_gmp_distinguished.c` | IC S4 + GMP | **Fusão com v17**: aritmética GMP arbitrária + Cayley + Distinguished Pts |
| 19 | `lab19_ic_gmp_scaling.c` | IC S4 + GMP escalável | Infraestrutura para 128/256 bits com random sampling na Factor Base |

---

## 2. Chaves Privadas Extraídas (Resultados Confirmados ✅)

### Motor Nativo (__int128) — Labs 13-16

| Lab | Bits | Campo p | Chave | Fase 3 (Coleta) | Fase 4 (Gauss) | Total |
|-----|------|---------|-------|-----------------|----------------|-------|
| 13 | **17** | 100.003 | `73829` ✅ | 0.011s (2K pts) | 0.003s | **0.017s** |
| 14 | **20** | 1.048.571 | `160486` ✅ | 0.12s (20K pts) | 0.001s | **0.29s** |
| 14 | **24** | 16.777.199 | `1202694` ✅ | 1.95s (163K pts) | 0.005s | **15.9s** |
| 14 | **28** | 268.435.367 | `85087591` ✅ | 31.9s (1.5M pts) | 0.016s | **443.8s** |
| 15 | **20** | 1.048.571 | `160486` ✅ | 0.058s (2.3K pts) | 0.06s | **2.7s** |
| 15 | **24** | 16.777.199 | `1202694` ✅ | 0.058s (2.3K pts) | 0.06s | **2.7s** |
| 15 | **28** | 268.435.367 | `85087591` ✅ | 0.62s (14.6K pts) | 0.2s | **201s** |
| 15 | **32** | 4.294.967.291 | `1695699793` ✅ | **7.5s** (123K pts) | **0.39s** (400/400) | **680s** |
| 16 | **24** | 16.777.199 | `1202694` ✅ | 0.065s | 0.055s | **2.6s** |
| 16 | **28** | 268.435.367 | `85087591` ✅ | 0.68s | 0.18s | **204s** |
| 16 | **32** | 4.294.967.291 | `1695699793` ✅ | **7.9s** | **0.39s** | **706s** |

### Motor GMP (Precisão Arbitrária) — Labs 18-19

| Lab | Bits | Campo p | Chave | Fase 3 | Fase 4 | Total |
|-----|------|---------|-------|--------|--------|-------|
| 18 | **24** | 16.777.199 | `738291` ✅ | 0.4s (2.1K pts) | 0.13s (200/200) | **3.5s** |
| 19 | **24** | 16.777.199 | ✅ | 0.55s (3.7K pts) | 0.06s (150/150) | **72s** |
| 19 | **32** | 4.294.967.291 | 🔄 (Gauss OK, posto 300/300) | 65.9s (217K pts) | 0.3s | *Fase 5 em andamento* |

---

## 3. Evolução da Técnica: 2 → 3 → 4 Termos

| Decomposição | Prob/ponto | 28-bit (Coleta) | 32-bit (Coleta) | Complexidade Total |
|-------------|------------|-----------------|-----------------|-------------------|
| **S3 (2 termos)** | B²/n | 1.5M pontos / 31.9s | — (impossível) | O(n) |
| **S4 (3 termos)** | B³/n | **14.6K pontos / 0.6s** | **123K pontos / 7.5s** | O(n²/³) |
| **S5 (4 termos)** | B⁴/n | ~1 ponto (teórico) | ~1 ponto (teórico) | O(n¹/²) |

> **Salto S3→S4:** A coleta de relações ficou **100× mais rápida** em 28 bits (1.5M → 14.6K pontos). Para 32 bits, S3 é impossível mas S4 resolve em 7.5 segundos.

---

## 4. O Gargalo Identificado: Fase 5 (Extração)

Todas as execuções mostram o mesmo padrão:

| Nível | Fase 3 (%) | Fase 4 (%) | **Fase 5 (%)** |
|-------|-----------|-----------|---------------|
| 24 bits | 2% | 2% | **96%** |
| 28 bits | 0.3% | 0.1% | **99.6%** |
| 32 bits | 1.1% | 0.05% | **98.8%** |

**Diagnóstico:** A Fase 5 percorre offsets linearmente ($K - 0 \cdot G, K - 1 \cdot G, \ldots$) testando decomposição para cada um. A probabilidade de sucesso por offset é $B \times \text{pair-sums}/n$, mas cada offset requer uma inversão modular + B multiplicações. Para 32 bits, ~10M offsets foram necessários.

**Solução (não implementada):** Usar 4-term decomposition ($S_5$) na Fase 5, onde a probabilidade salta para $B^4/n$ — praticamente 100% por offset em 32 bits.

---

## 5. Comparação Honesta: IC vs Pollard Rho

| Escala | Pollard Rho (Lab 12) | IC S4 (Lab 15/16) | Vencedor |
|--------|---------------------|-------------------|----------|
| 17 bits | ~instantâneo | 0.017s | Empate |
| 24 bits | ~0.01s | 2.6s | **Pollard** |
| 28 bits | ~0.1s | 204s | **Pollard** |
| 32 bits | ~1s | 706s | **Pollard** |
| **55 bits** | **19.3s** | (não testado, estimado ~dias) | **Pollard** |
| 128 bits | ~117 anos | (requer S5+GPU) | **Nenhum (CPU)** |

> **Realidade:** Com S4 (3-termos) e Gauss denso, o IC é mais lento que Pollard em todas as escalas testáveis. A vantagem sub-exponencial do IC só se manifesta com: (1) S5+ polinômios de grau superior, (2) álgebra linear esparsa (Wiedemann), (3) aceleração GPU.

---

## 6. Infraestrutura Construída

### Validada e Funcional:
- ✅ Aritmética GMP (precisão arbitrária — pode operar em 128/256 bits)
- ✅ Curvas supersingulares com ordem conhecida (n = p+1, elimina Schoof)
- ✅ Factor Base com filtro Spoke (Primorial 30030)
- ✅ Pair-Sum Precomputation (hash table O(1))
- ✅ Batch Inversion de Montgomery (1 inversão por B checks)
- ✅ Gauss-Jordan mod N (posto completo em todas as execuções)
- ✅ Random sampling para Factor Base em campos grandes
- ✅ Integração com Cayley Walk (v17)

### Pendente para Escalar:
- ❌ Polinômio S5 na Fase 5 (probabilidade B⁴/n por offset)
- ❌ Álgebra linear esparsa (Block Wiedemann/Lanczos)
- ❌ Kernel CUDA para Trator de pontos
- ❌ Batch Inversion dentro do GMP (atualmente cada pt_add faz mpz_invert individual)

---

## 7. Arquivos Produzidos

### Código (em_validacao_2/):
- `lab13_hybrid_tractor.c` — Motor híbrido original
- `lab14_scaling.c` — Escalabilidade com __int128 (20/24/28 bits)
- `lab15_semaev_s4.c` — Pair-Sum S4 (3 termos)
- `lab16_s4_optimized.c` — S4 com Fase 5 otimizada
- `lab17_semaev_s5.c` — S5 (4 termos, incompleto)
- `lab18_ic_gmp_distinguished.c` — IC + GMP + Distinguished Points
- `lab19_ic_gmp_scaling.c` — GMP escalável (32/36/128/256)

### Documentação:
- `fusao_trator_semaev.md` — Arquitetura completa do pipeline de 5 fases
- `ataque_mov_pohlig_hellman.md` — Vetor Pohlig-Hellman/MOV (atualizado)
- `arquitetura_index_calculus_primorial.md` — Fundamentos do Colisor Híbrido

### README atualizado:
- Objetivo 4 marcado como ✅ ALCANÇADO
- Tabela de resultados empíricos ECDLP adicionada
- Seção de Criptoanálise ECDLP 🆕 criada
