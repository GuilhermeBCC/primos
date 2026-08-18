---
id: O-04
title: ECDLP e Curvas Elípticas
status: ativa
tags: [objetivo, ecdlp, secp256k1, bitcoin, kangaroo, schoof]
fronteiras: [F-02, F-03]
pasta_legado: legado2/objetivos/obj_4_ecdlp_curvas/
---

# O-04: ECDLP e Curvas Elípticas

> A estrutura primorial pode atacar o problema do logaritmo discreto em curvas elípticas? Como entender a aritmética das curvas CM?

## Status: 🟢 ATIVA — dois subprojetos

### 4A: Puzzle Bitcoin (Kangaroo)
- Motor Kangaroo V55 para puzzle 135-bit
- Validação em puzzle 66-bit concluída
- Labs: `labs/puzzle66.md`, `labs/puzzle135.md`

### 4B: Aritmética CM (pesquisa teórica)
- [[F-02]] Curvas Elípticas & CM — Lei do Ressonador
- [[F-03]] NP × Bacias CRT — transição SAT→UNSAT
- Schoof O(log⁵p) nativo C++
- Preprint CM Resonance pronto
