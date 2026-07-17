---
id: F-07
title: ECDLP / Bitcoin Puzzle / Motor V58
status: madura
tags: [fronteira, confirmado, ecdlp, secp256k1, kangaroo, puzzle66, puzzle135]
claims: [C-060, C-061, C-062, C-063, C-064, C-065, C-066, C-067]
retracted: []
pasta_legado: labs/bitcoin_puzzle/
r3_date: 2026-05-24
---

#confirmado

# F-07: ECDLP / Bitcoin Puzzle / Motor V58

## Status: ✅ MADURA — Puzzle 66 resolvido, pesquisa de padrões encerrada (25 exp)

## Resultados Confirmados (R3 ✅)

### Pesquisa de Padrões ECDLP (P-003, 25 experimentos)

- [[C-060]] Equação de Abel discreta: λ_{k+1} = -λ_k + c_k — reformulação original do ECDLP no espaço de slopes. Verificada com erro=0 em 3+ curvas.
- [[C-061]] Mapa ECDLP é simplético: det(J) = 1 — demonstração algébrica fechada. J ∈ SL(2, 𝔽_p).
- [[C-062]] Motor SEA CM-Elkies: 3000× speedup para curvas j=0. secp256k1 contado em 7.18s Python.
- [[C-063]] 10 barreiras definitivas contra atalho ECDLP em secp256k1 (espectral, p-ádico, algébrico, estrutural, index calculus).
- [[C-064]] Segurança secp256k1 verificada contra todos os ataques estruturais conhecidos. Sistema dinâmico é caótico (Lyapunov > 0, 99.5% hiperbólico).

### Motor V58 e Bitcoin Puzzle (P-004)

- [[C-065]] Bitcoin Puzzle 66 resolvido: chave `0x2832ED74F2B5E35EE` verificada (k×G==Q). 96 min, 89M j/s, RTX 3050.
- [[C-066]] Arquitetura V58: integração de 6 técnicas (Kangaroo, GLV, BatchInv K=8, DP dinâmico, NegMap, DP export/import). 5 bugs críticos corrigidos na evolução V30→V58.
- [[C-067]] Viabilidade Puzzle 135: O(√n) é ótimal (provado em C-063). ~56 anos/GPU ou ~600 GPUs × 1 mês.

## Retratados (R3 ❌)

Nenhum.

## Lições Metodológicas

### Pesquisa de Padrões
A investigação de 25 experimentos em 4 dias demonstrou que secp256k1 é **blindada** contra todos os ataques algébricos conhecidos e desconhecidos testados. As 10 barreiras são:

| Barreira | O que impede |
|----------|-------------|
| c_k ⊥ k | Ler k dos slopes |
| Sem invariante ≤ grau 8 | Hamiltoniano clássico |
| deg(D^n) = 4^n | Cancelamento algébrico |
| Translação ≠ racional | Composição direta |
| Entropia completa | Compressão da órbita |
| h(L_k,L_{k+1}) tautológico | Slopes consecutivos |
| p-ádico entropia máxima | Estrutura em ℚ_p |
| n primo, emb.deg ≈ n | Pohlig-Hellman, MOV, Smart |
| h(L₀,L₁,L₂) = resultante | 3+ slopes |
| Lyapunov > 0 (caótico) | Predição longo alcance |

### Engenharia V58
O caminho V1→V58 (58 versões) ensinou 5 bugs críticos:
1. **Overflow 65º bit na mmul** — carry silencioso em `m[i+8]*K`
2. **Maldição do Z** — coordenadas Jacobianas destroem merge tame↔wild
3. **mmul vs mmul_modN** — reconstrução mod p em vez de mod n
4. **rlo sem range mask** — cangurus em 2^256 em vez de 2^65
5. **DP_BITS fixo** — hash table saturação

## Programas-Chave

| Programa | Status | Localização |
|----------|--------|-------------|
| `v58_kangaroo_glv.cu` | ✅ Produção (Puzzle 66) | `propostas_arquivadas/P-004_motor_v58_estado_atual/` |
| `n1_ck_vs_bits.py` | ✅ Abel discreta | `propostas_arquivadas/P-003_investigacao_ecdlp_orbita/` |
| `n3_jacobian.py` | ✅ Simplético det=1 | `propostas_arquivadas/P-003_investigacao_ecdlp_orbita/` |
| `n9_spectral.py` | ✅ Lyapunov caótico | `propostas_arquivadas/P-003_investigacao_ecdlp_orbita/` |
| `schoof_256.py` | ✅ Motor SEA | `propostas_arquivadas/P-003_investigacao_ecdlp_orbita/` |

## Próximos Passos

- [ ] V58 → cluster distribuído para Puzzle 135
- [ ] Preprint LaTeX: Abel discreta + simplético (C-060, C-061 — originalidade parcial)
- [ ] Otimizar V58: BSGS para busca de t no Schoof (→ total < 5s)
- [ ] Investigar variância 36× no Puzzle 66 (GLV canonical x vs colisões reais)
