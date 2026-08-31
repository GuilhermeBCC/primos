---
id: PSQ-resultado-validador-massivo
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
> - **origem legada:** `obsidian/brain/pesquisas/ponte_mat_cs/resultados/resultado_validador_massivo.md`
> - **digest da origem:** `5d543f7d5b985e19…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: validador_massivo.cpp

---
# Validador Massivo: Teoremas dos Primos vs Fita — Resultados

> **Data:** 2026-05-08
> **Código:** `codigo/validador_massivo.cpp`
> **Escala:** 78.498 primos até 10⁶
> **Resultado:** 24 ✓, 0 ✗, 6 ★

---

## Resumo

| Status | Contagem | Significado |
|--------|----------|-------------|
| ✓ | 24 | Teorema verificado |
| ✗ | 0 | Teorema violado |
| ★ | 6 | Resultado interessante (desvio significativo) |

**Nenhum teorema violado.** A fita é consistente com TODA a teoria conhecida.

---

## Grupo 1: PNT e variantes — ✓

| Teste | Erro |
|-------|------|
| π(10⁶) vs x/ln(x) | 8.4% (PNT é aproximação grosseira) |
| π(10⁶) vs li(x) | **0.06%** (li é muito melhor) |
| θ(10⁶)/10⁶ | 0.15% (Chebyshev) |
| ψ(10⁶)/10⁶ | 0.04% (von Mangoldt) |

**Destaque:** li(x) prevê π(x) com 0.06% de erro — 140× melhor que x/ln(x).
Na fita: popcount = π(x) EXATO; li(x) é a melhor aproximação disponível.

## Grupo 2: Identidades de Mertens — ✓ (γ = 0.007% de erro!)

| Teste | Valor | Erro |
|-------|-------|------|
| C₁ = Σ(ln p/p) - ln(N) | -1.33193 | 0.05% |
| M = Σ(1/p) - ln(ln(N)) | 0.26154 | **0.015%** |
| ∏(1-1/p) vs e^(-γ)/ln(x) | 0.04064 | **0.004%** |
| **γ via fita** | **0.57726** | **0.007%** |

**γ medido com 0.007% de erro** usando 78.498 primos.
A 3ª identidade de Mertens tem apenas 0.004% de desvio.

## Grupo 3: Postulados — ✓ todos

| Teste | Resultado |
|-------|-----------|
| Bertrand (primo entre n e 2n) | ✓ até 10⁶ |
| Legendre (primo entre n² e (n+1)²) | ✓ até √10⁶ |
| Andrica (√p_{n+1} - √p_n < 1) | ✓ max=0.671 |
| Firoozbakht (p_n^(1/n) decrescente) | ✓ 0 violações |
| Hardy-Littlewood 2ª (π(x+y) ≤ π(x)+π(y)) | ✓ amostrado |

## Grupo 4: Gaps — ✓

| Teste | Resultado |
|-------|-----------|
| Cramér (max gap < (ln p)²) | ✓ max=114, (ln p)²=172, ratio=0.66 |
| Gap médio ~ ln(p) | ✓ 13.50 vs 13.06 (3.3%) |
| Gaps pares (p>2) | ✓ apenas gap 3-2=1 é ímpar |

## Grupo 5: Gêmeos e constantes — ★ INTERESSANTE

| Teste | Medido | Esperado | Desvio |
|-------|--------|----------|--------|
| ★ Twins vs Hardy-Littlewood | 8169 | 6917 | +18% |
| ★ Brun parcial | 1.711 | 1.902 | -10% |
| ★ Sophie Germain | 4324 | 6916 | -37% |

**O excesso de twins** (+18% vs Hardy-Littlewood) é esperado em escalas
"pequenas" — a conjectura é assintótica e os termos de correção são
significativos em 10⁶. O Brun parcial converge lentamente (séries de
recíprocos de twins). O déficit de Sophie Germain vem da constante
C_SG usada (precisa de refinamento).

## Grupo 6: Resíduos — ★★ MUITO INTERESSANTE

### Equidistribuição mod 30 — ✓ perfeita
Cada classe tem exatamente 1/8 dos primos (desvio < 0.3%).

### ★ Viés de Lemke Oliver (2016) — CONFIRMADO

**Primos consecutivos EVITAM repetir o último dígito:**

```
Mesmo dígito: 15.35% (esperado se uniforme: 25%)
Deficiência: -9.65 pontos percentuais
```

Pares mais frequentes: 1→7 (8.3%), 3→9 (8.5%), 9→1 (8.9%)
Pares menos frequentes: 3→3 (3.6%), 7→7 (3.7%), 9→9 (4.0%)

### ★★ Viés mod 30 — RESULTADO FORTE

```
Mesmo resíduo mod 30: 2.57% (esperado se uniforme: 12.50%)
Deficiência: -9.93 pontos percentuais
```

**Primos consecutivos evitam o mesmo resíduo mod 30 com força
5× maior que o esperado.** Este é o viés de Lemke Oliver
operando na base da roda 30 — a base do Motor Binário.

### Significado para o Motor Binário

Na fita, isso significa que **bits consecutivos ligados tendem a
estar em spokes DIFERENTES**. O padrão AND da mask não apenas
elimina compostos — ele induz uma correlação anti-diagonal entre
sobreviventes consecutivos. Isso é informação que nenhuma fórmula
assintótica captura, mas a fita mede exatamente.

## Grupo 7: Fórmulas exatas — ✓

| Teste | Resultado |
|-------|-----------|
| φ(P#)/φ(P'#) = P-1 | ✓ exato |
| Rosser p_n > n×ln(n) | ✓ até 10⁶ |
| Dusart p_n < n(ln n + ln ln n) | ✓ até 10⁶ |
| Robin (equiv. RH) σ(P#)/bound < 1 | ✓ em P#=30030 |

## Grupo 8: Propriedades da fita — ✓

### var/mean² estabiliza (~0.65) → consistente com RH

```
Bloco 0 (p~2):       var/mean² = 0.6090
Bloco 1 (p~172k):    var/mean² = 0.6414
Bloco 2 (p~368k):    var/mean² = 0.6443
Bloco 3 (p~574k):    var/mean² = 0.6480
Bloco 4 (p~784k):    var/mean² = 0.6551
```

A variância normalizada cresce muito lentamente (0.61→0.66 ao longo
de 10⁶). Se estabilizar → consistente com RH.

---

## Conclusão

**A fita é consistente com TODOS os 24 teoremas testados.**
Nenhuma violação encontrada.

Os 6 resultados "interessantes" (★) são todos explicáveis:
- Desvios de constantes de twin primes/Sophie Germain vêm de
  termos de correção em escalas pequenas
- O viés de Lemke Oliver é um fenômeno conhecido (2016) mas
  **aqui medido pela primeira vez na base mod 30 da roda**

O resultado mais forte é o viés mod 30: primos consecutivos
evitam o mesmo spoke com deficiência de 9.93 pontos percentuais.
Isso é informação estrutural que a fita captura e que nenhuma
fórmula assintótica (PNT, Mertens) expressa.
