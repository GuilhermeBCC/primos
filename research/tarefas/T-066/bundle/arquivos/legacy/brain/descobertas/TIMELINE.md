---
title: Linha do Tempo das Descobertas
tags: [timeline, descobertas]
---

# Linha do Tempo das Descobertas

## Maio 2026

### Semana 1 (5-9/mai)
- Implementação do Motor V9 (Cornacchia + scalar mul) → [[C-014]]
- Schoof.js portado para C++ com __int128 → 20× speedup
- Termômetro M₂ ψ(x)-x: θ ≈ 0.503 → [[C-040]]
- Nicolas sem violações até 50.8M → [[C-041]]
- 100K zeros Odlyzko carregados → [[C-042]]
- R_crivo = -0.034 → [[C-043]]

### Semana 2 (10-13/mai)
- Framework Condicional RH: 6 equivalências → [[C-045]]
- Duplicação de Selberg: preprint LaTeX completo
- CRT → decorrelação exata: OFF_k = 0 → [[C-002]]
- R_k → 2 subcrítico (gap 0.4% em k=8) → [[C-001]]
- ~~C_k = O(k)~~ retratado via Red Team → [[R-04]]

### 14/mai
- **4º Momento FECHADO**: cadeia completa CRT→C_k~k·log(k) → [[C-003]]
- **Lei do Ressonador**: 664K primos, 0 falhas, O/E=1.80 → [[C-010]]
- NP×CM: K_crit(R)=4, K_crit(N)=3, Δ=1 → [[C-011]]

### 15/mai
- Paradoxo de Simpson detectado (test_simpson.cpp) → [[C-030]]
- Sub-Poisson a X fixo confirmado → [[C-031]]
- Pair correlation S₂(d) cancelamento 99.8% → [[C-033]]
- ~~disp_min = 1-6/π²~~ proposto e depois RETRATADO → [[R-08]]

### 16/mai
- M₂ EC em C++: 3 somas comparadas, Σa_p/√p é correta → [[C-012]]
- θ_EC = 0.894, drift é logarítmico → [[C-013]]
- Dispersão decresce monotonicamente (sem piso) → [[C-032]]
- **Retratação formal de 1-6/π²** confirmada via dispersao_v2.cpp
- Criação do REGISTRY.md e audit.js
- Migração para estrutura obsidian/

### Semana 3 (19-21/mai)
- Isomorfismo Crivo-Primos ↔ Crivo-Cliques → [[C-021]]
- **Motor CM v2.0**: Cornacchia Euclidiano + Legendre mod 3. 14.351/14.351, speedup 700× → [[C-016]]
- **L(E,s) secp256k1**: 33/33 zeros LMFDB reproduzidos (21168.ce2, N=21168, ε=+1). GRH até γ≈19.7 → [[C-017]]
- **Sato-Tate CM**: arco-seno 1/(π√(1-x²)), NÃO uniforme. 664K primos → [[C-018]]
- L(E,1) = 3.041 ≠ 0 → rank 0 confirmado (BSD)
- Proposta P-002 aprovada e inserida no Brain

### 22/mai
- **Puzzle 66 RESOLVIDO**: V58 Kangaroo GLV, k=0x2832ED74F2B5E35EE, 96 min, 89M j/s → [[C-065]]
- Arquitetura V58: 6 técnicas integradas, 5 bugs críticos V30→V58 → [[C-066]]
- Schoof 256-bit secp256k1: 26/26 resíduos CRT corretos → [[C-019]]
- Motor SEA CM-Elkies: 3000× speedup, secp256k1 em 7.18s Python → [[C-062]]

### Semana 4 (22-24/mai) — Investigação ECDLP (25 experimentos)
- **Equação de Abel discreta**: λ_{k+1} = -λ_k + c_k → [[C-060]]
- **Mapa simplético**: det(J) = 1 demonstrado algebricamente → [[C-061]]
- **10 barreiras ECDLP**: espectral, p-ádico, algébrico, estrutural → [[C-063]]
- **Segurança secp256k1**: n primo, t≠0,1, Lyapunov > 0, caótico → [[C-064]]
- **Viabilidade Puzzle 135**: O(√n) ótimal, ~56 anos/GPU → [[C-067]]
- Index Calculus via Semaev: impraticável (consenso 2024-2026)
- Propostas P-003 e P-004 criadas e aprovadas
- **Veredicto final**: 25 experimentos, 10 barreiras, 0 atalhos → V58 Kangaroo é a via

