---
id: F-04
title: Ponte Matemática ↔ Ciência da Computação
status: parcial
tags: [fronteira, parcial, simpson, dispersao, gap]
claims: [C-030, C-031, C-032, C-033]
retracted: [C-034]
pasta_legado: legado2/pesquisas/ponte_mat_cs/
---

#parcial #retratado

# F-04: Ponte Matemática ↔ CS (Gap de Circularidade)

## Status: ⚠️ PARCIAL — Simpson resolvido, gap formal permanece

## Resultados Confirmados

- [[C-030]] Paradoxo de Simpson: faixa [0,10M] infla dispersão 3-40×
- [[C-031]] Sub-Poisson a X fixo (>10M) para todo H até 500K
- [[C-032]] Dispersão decresce monotonicamente com H (sem piso)
- [[C-033]] Pair correlation S₂(d): cancelamento par/ímpar 99.8%
- ~~[[C-034]]~~ ❌ disp_min = 1-6/π² — RETRATADO [[R-08]]

## Descobertas-Chave

1. **Paradoxo de Simpson**: A "explosão de dispersão em P₁₁#=2310" era artefato de misturar
   X pequeno (primos densos) com X grande (primos raros). A X fixo, TUDO é sub-Poisson.
2. **Sem piso universal**: Após correção de drift (dispersao_v2.cpp), dispersão decresce
   monotonicamente com H. O "piso 1-6/π²" era confirmation bias sobre dados com drift.
3. **Gap formal**: Provar disp<1 para todo H requer Goldston-Montgomery, que assume RH.

## Programas-Chave
- `test_simpson.cpp` — prova do Paradoxo de Simpson
- `dois_lados_moeda.cpp` — perfil disp(H) a X fixo
- `scaling_law.cpp` — H_min(X) e disp_min(X)
- `dispersao_v2.cpp` — correção de drift que refutou o piso
- `revisao_critica.cpp` — Red Team

## Lições Aprendidas
- §32 do AGENTS.md nasceu aqui: variar parâmetros antes de associar constante
- §33 do AGENTS.md nasceu aqui: Red Team antes de artefatos permanentes
