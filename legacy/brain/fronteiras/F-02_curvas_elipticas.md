---
id: F-02
title: Curvas Elípticas & Complex Multiplication
status: madura
tags: [fronteira, confirmado, preprint, cm, secp256k1]
claims: [C-010, C-011, C-014, C-015]
retracted: [C-012, C-013]
pasta_legado: legado2/pesquisas/primos_curva_eliptica/
r3_date: 2026-05-17
---

#confirmado #retratado

# F-02: Curvas Elípticas & CM

## Status: ✅ MADURA — Motor Schoof funcional, M₂ portabilidade refutada

## Resultados Confirmados (R3 ✅)

- [[C-010]] Lei do Ressonador: (-D/q)=+1 → excesso ~1.80, (-D/q)=-1 → supressão ~0.69
- [[C-011]] K_crit(R)=4, K_crit(N)=3, Δ=1 universal (NP×CM transition)
- [[C-014]] Schoof puro O(log⁵p) — C++ nativo __int128, 0 fallback, bug ψ₄ corrigido
- [[C-015]] Sato-Tate: genéricas → semicírculo, CM → distorção. Validado 10¹⁰.

## Retratados (R3 ❌)

- ~~[[C-012]]~~ "Σa_p/√p é a soma correta para M₂ EC" — RETRATADO.
  Nenhuma das 3 normalizações testadas produz drift exato subtraível.
  O M₂ não transfere de ζ(s) para L(E,s) sem calcular zeros diretamente.
- ~~[[C-013]]~~ "θ_EC = 0.894 mede GRH" — RETRATADO.
  Valor reflete variância trivial de random walk, não estrutura espectral.

## Lição Metodológica Fundamental

O termômetro M₂ funciona para ζ(s) porque:
1. ψ(X) - X é um drift EXATO subtraível
2. O resíduo O(X^{1/2+ε}) é o sinal GRH direto

Para L(E,s), isso NÃO funciona porque:
1. A linha crítica é Re(s)=1, não 1/2
2. Não existe expressão fechada para o drift
3. As 3 somas testadas (Σa_p·log(p), Σa_p/√p, Σa_p·log(p)/p) todas
   medem ruído trivial, não estrutura dos zeros

**Para probar GRH em L(E,s):** calcular zeros diretamente via fórmula
explícita ou FFT sobre séries de Dirichlet.

## Descobertas Técnicas

1. **Motor Schoof C++**: 17ms/primo em 10¹⁰ (CM), 8ms/primo em 10⁵ (genérica)
2. **Bug ψ₄**: Coeficientes x⁴,x⁵ invertidos. Invisível quando a=0.
3. **Degenerescência p<200**: Schoof genérico trava. Fix: brute-force fallback.
4. **Lei do Ressonador**: Universal sobre 8 discriminantes, class number 1-4.
5. **Curva genérica (y²=x³+3x+5)**: 41.536 primos em 9min, Sato-Tate confirmado.

## Programas-Chave

| Programa | Status | Localização |
|----------|--------|-------------|
| `schoof_fast.cpp` | ✅ Produção | `labs/curvas_elipticas_schoof/codigo/` |
| `m2_generic_run.cpp` | ✅ 3 somas comparadas | `labs/curvas_elipticas_schoof/codigo/` |
| `bench_generic.cpp` | ✅ Benchmark CM vs gen | `labs/curvas_elipticas_schoof/codigo/` |
| `schoof.js` | ✅ Referência JS | `labs/curvas_elipticas_schoof/` |

## Próximos Passos (revistos pós-R3)

- [ ] Calcular zeros de L(E,s) diretamente para y²=x³+3x+5
- [ ] Verificar Re(ρ)=1 para os primeiros N zeros
- [ ] Submeter preprint CM Resonance (Lei do Ressonador é sólida)
- [ ] ~~M₂ com detrend logarítmico~~ → abordagem abandonada
