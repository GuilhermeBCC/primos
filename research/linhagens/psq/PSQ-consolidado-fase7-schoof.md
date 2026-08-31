---
id: PSQ-consolidado-fase7-schoof
tipo_documento: evidencia.dossie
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
> - **origem legada:** `obsidian/brain/pesquisas/primos_curva_eliptica/CONSOLIDADO_FASE7_SCHOOF.md`
> - **digest da origem:** `55ca0a202e68e01a…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `resultado_computacional`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: schoof_fast.cpp, m2_generic_run.cpp, bench_generic.cpp

---
# C-014, C-015: Consolidado Fase 7+: Motor Schoof C++ & Análise Espectral
> Documento base para o motor Schoof puro e validação Sato-Tate em genéricas.

**Data:** 2026-05-17 | **Status R3:** Aprovado parcialmente
**Lab de origem:** `obsidian/labs/curvas_elipticas_schoof/`

---

## Descobertas Promovidas (R3 ✅)

### 1. Motor Schoof C++ Nativo (__int128)

**Arquivo:** `labs/curvas_elipticas_schoof/codigo/schoof_fast.cpp`

Implementação completa do algoritmo de Schoof em C++17 sem dependência externa:
- Aritmética polinomial em `F_p[x]` via struct `Poly` + `__int128`
- Equação de Frobenius resolvida no anel quociente `F_p[x]/ψ_ℓ(x)`
- CRT (Teorema Chinês dos Restos) para reconstituição de `a_p`

**Performance validada:**

| Escala p | Tempo/primo (CM, a=0) | Tempo/primo (genérica, a≠0) | Ratio |
|----------|----------------------|---------------------------|-------|
| ~10³     | 0.5 ms               | 1.8 ms                    | 3.4×  |
| ~10⁴     | 1.7 ms               | 8.2 ms                    | 4.9×  |
| ~10⁵     | 1.7 ms               | 8.1 ms                    | 4.7×  |

Speedup vs JavaScript BigInt: **~19×** em primos de 10¹⁰.

### 2. Bug ψ₄ — Descoberta e Correção

No polinômio de divisão ψ₄, os coeficientes de x⁴ e x⁵ estavam invertidos.
Para curvas com `a=0` (como secp256k1), esses termos são ambos zero, mascarando o bug.
Para `a≠0`, gerava erros silenciosos com fallback para brute-force.

**Antes:** 100% fallback para curvas genéricas.
**Depois:** 0% fallback, determinismo total.

### 3. Degenerescência p < 200

Schoof entra em loop infinito para primos < 200 com curvas genéricas (a≠0).
Causa: polinômios de divisão ψ_ℓ colapsam quando p < ℓ².
**Solução:** Brute-force direto para p < 200 (custo desprezível: O(p) com p < 200).

### 4. Validação Empírica — CM vs Genérica em Escala 10¹⁰

| Curva | Tipo | Primos | Resultado |
|-------|------|--------|-----------|
| y²=x³+7 (secp256k1) | CM, D=-3 | 300 em ~10¹⁰ | Ressonância primorial confirmada |
| y²=x³+3x+5 | Genérica | 50 em ~10¹⁰ | R(q) ≈ 1.0 (Sato-Tate) |

Confirma em escala profunda que o filtro primorial é exclusivo de curvas CM.

### 5. M₂ em Curva Genérica — 41.536 Primos

Motor Schoof processou todos os primos até 500.000 em **~9 min**.

Três normalizações testadas:

| Soma | Fórmula | θ_eff | Interpretação |
|------|---------|-------|---------------|
| ψ_E  | Σ a_p·log(p) | 1.491 | Esperado: zeros de L(E,s) em Re=1 |
| S₂   | Σ a_p/√p (detrend linear) | 0.740 | Variância trivial O(X/ln X) |
| S₁   | Σ a_p·log(p)/p (convergente) | 0.363 | ❌ RETRATADO — artefato de detrending |

---

## Claims Retratadas (R3 ❌)

### θ_S1 = 0.363 NÃO é evidência de GRH

O resíduo S₁(X) - S₁(X_max) é uma soma de cauda que decai por construção,
não por efeito espectral. Qualquer soma convergente subtraída do seu valor
final exibiria o mesmo padrão decrescente na tabela M₂.

### θ valores NÃO provam/refutam GRH para L(E,s)

O M₂ funciona para ζ(s) porque ψ(X)-X tem drift EXATO. Para L(E,s),
não existe expressão fechada equivalente. As medições de θ refletem
ruído de random walk, não estrutura dos zeros.

---

## Lição Metodológica

O termômetro espectral M₂ **não se porta diretamente** de ζ(s) para L(E,s):

1. **ζ(s):** Linha crítica Re=1/2. ψ(X)-X tem drift exato = X. Resíduo O(X^{1/2}).
2. **L(E,s):** Linha crítica Re=1. Nenhuma das somas testadas produz drift exato
   subtraível. O resíduo é dominado por ruído/artefatos.

**Para probar GRH em L(E,s)**, o caminho correto é:
- Calcular zeros de L(E,s) diretamente (via fórmula explícita ou FFT)
- Ou verificar que todos os zeros computados têm Re=1 exato

---

## Arquivos Chave

| Arquivo | Localização |
|---------|-------------|
| Motor Schoof (produção) | [[schoof_fast.cpp]] |
| M₂ genérico (3 somas) | [[m2_generic_run.cpp]] |
| Benchmark gen vs CM | [[bench_generic.cpp]] |
| R3 completa | [[R3_REVIEW.md]] |
