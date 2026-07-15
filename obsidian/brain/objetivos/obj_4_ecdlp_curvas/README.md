# Objetivo 4 — ECDLP e Curvas Elípticas

> **Pergunta central:** A estrutura primorial pode ser usada para atacar o problema do logaritmo discreto em curvas elípticas e para entender a aritmética das curvas CM?

---

## Status: ✅ PARCIALMENTE ALCANÇADO — Puzzles 45 e 66 quebrados, Schoof em progresso

---

## Resultados Principais

### Bitcoin Puzzles Quebrados

| Puzzle | Motor | Tempo Real | Velocidade |
|:------:|-------|:----------:|:----------:|
| **45-bit** | V45 Kangaroo Tensor GPU | **7s** | 21.0M j/s |
| **45-bit** | V47 Elevação Cúbica CRT | **30s** | 11.6B eq/s |
| **66-bit** | V30 Kangaroo Batch_Inv | **245s** (~4 min) | 🥇 Vencedor |

### Curvas Elípticas CM (Frente B) — Descobertas

| # | Descoberta | Verificação |
|---|------------|:-----------:|
| B1 | **Bifurcação mod 3**: p≡2(mod 3) ⟹ a_p=0 (100%) | 329/329 ✅ |
| B2 | **Decomposição de Eisenstein**: p = s²+st+t² | 329/329 ✅ |
| B3 | **3 vias de \|a_p\|**: {2s+t, s+2t, t-s} | 329/329 ✅ |
| B4 | **Lei do Ressonador**: q\|N_p com excesso ⟺ (d/q)=+1 | 16 discs ✅ |
| B5 | **Universalidade**: filtro depende SÓ do discriminante | 8 discs h>1 ✅ |
| B6 | L(E,1) ≈ 1.53 ≠ 0 → rank 0 (BSD) | 78.498 primos ✅ |

### Schoof.js — Em Progresso

- Aritmética em Fp[x]/(ψ_ℓ) **pronta** (PolyFp, addPoints, dblPoint, mulPoint)
- Para ℓ≥3: **fallback para calcAp direto** — anula a vantagem O(log⁵ p)
- Equação de Frobenius φ²(P) + [q mod ℓ]P = [t]φ(P) **NÃO verificada** no anel quociente
- **Próximo passo crítico**: implementar verificação de Frobenius genuína

### Limitações Honestas (135-bit)

- Motor V56 Kangaroo: 20M+ j/s, mas escala de 135 bits é computacionalmente colossal
- Uma única RTX 3050 **não é viável** sem cluster distribuído
- O que existe é um **blueprint determinístico**, mas requer hardware exponencial

---

## Componentes GPU Validados (Reutilizáveis)

| Componente | Performance |
|------------|:----------:|
| `mmul` mod p (256-bit secp256k1) | Core aritmético |
| Batch Inversion Montgomery (K=32) | 53.3M j/s |
| Negation Map (paridade Y) | Dobra cobertura |
| Spoke-Bit Tensor Init | ~2s para 6M pontos |
| Semaev S₃ GPU (sem coord Y) | **524M eq/s** |
| Hash Table GPU Cuckoo (64-bit) | O(1) insert+lookup |

---

## Pesquisas Conectadas (Atualizadas)

| Pesquisa | Pasta | Contribuição |
|----------|-------|-------------|
| **Curvas Elípticas CM** | `pesquisas/primos_curva_eliptica/` | Bifurcação mod 3, Eisenstein, Schoof |
| **Teoria Unificada** | `concluidas/teoria_unificada/` | Duplicação Selberg, hierarquia ζ(k) |
| **Padrões Não-Lineares** | `concluidas/padroes_nao_lineares/` | I.M. 228× > correlação² |

---

## Estrutura de Pastas

```
obj_4_ecdlp_curvas/
├── README.md              ← este arquivo
├── codigos/
│   └── curvas_elipticas/  ← ECM, ECDLP, Kangaroo, Semaev
├── analises/
│   └── arquitetura_motores_v30_v32.md
├── resultados_sessao_ecdlp.md
└── visualizacoes/
    └── visualizacao_erro_analitico.html
```

## Conexões
- **pesquisas/primos_curva_eliptica/** → RESUMO.md (8 descobertas, Schoof pendente)
- **obj_3:** Complementar à fatoração RSA
- **obj_6:** Zeros de L(E,s) ↔ técnicas de Termômetro M₂
