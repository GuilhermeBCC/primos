---
id: CCL-resultado-100k-zeros
tipo_documento: avaliacao.relatorio_validacao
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
> - **origem legada:** `obsidian/brain/concluidas/padroes_nao_lineares/resultados/resultado_100k_zeros.md`
> - **digest da origem:** `7975e01825eab180…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R3`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: amp_100k_zeros.cpp

---
# Resultado: 100.000 Zeros de Odlyzko — Teste Definitivo
## Pesquisa de Guilherme Farias Lima
## Data: 2026-05-13 | Escala: 5×10⁸ | Nível: R3

---

## 🔴 RESULTADO PRINCIPAL: DETECÇÃO DE PRIMOS EM [1001,2000]

> [!IMPORTANT]
> **Com 100K zeros, a fórmula explícita detecta TODOS os 135 primos em [1001,2000]
> com 96.4% de precisão (apenas 5 falsos positivos).**
>
> | Região | K=30 Prec/Rec | K=10K Prec/Rec | K=100K Prec/Rec |
> |--------|---------------|----------------|-----------------|
> | [101,300] | 31%/68% | 84%/100% | **84%/100%** |
> | [501,1000] | 20%/27% | 92%/100% | **92%/100%** |
> | **[1001,2000]** | **17%/23%** | **68%/100%** | **96%/100%** |
>
> O salto de 68% para 96% de precisão em [1001,2000] mostra que os zeros
> 10001-100000 resolvem primos que os primeiros 10000 não conseguem.

---

## Teste 1: Amp×γ — Válido até γ~500, limitação de resolução acima

| Zero # | γ | Amp×γ | Status |
|--------|---|-------|--------|
| 1 | 14.1 | 9901 | ✅ |
| 10 | 49.8 | 10554 | ✅ |
| 50 | 143.1 | 9955 | ✅ |
| 100 | 236.5 | 10247 | ✅ |
| 500 | 811.2 | 10020 | ✅ |
| 1000 | 1419 | 18033 | ⚠️ Resolução |
| 5000+ | — | — | ❌ Artefato DFT |

**Para γ ∈ [14, 811]: Amp×γ = 10100 ± 500 (5% variação) — excelente.**

> [!WARNING]
> Para γ > 1000, a DFT com ns=10000 amostras não tem resolução espectral
> suficiente. O espaçamento médio entre zeros δγ ≈ 2π/ln(γ/(2πe)) cai
> abaixo de Δγ_DFT ≈ 2π/(ns×ds) ≈ 1.0. Zeros próximos se misturam,
> inflando artificialmente a "amplitude". Não é violação de RH —
> é limitação do método. Precisaria de ns=10⁶+ amostras ou FFT.

---

## Teste 2: θ(x) — 100K zeros ≈ 10K zeros para x > 10⁵

| x | K=30 | K=10K | K=100K |
|---|------|-------|--------|
| 10³ | +3.91% | +4.23% | +4.23% |
| 10⁶ | +0.125% | +0.110% | **+0.111%** |
| 10⁸ | +0.011% | +0.011% | **+0.011%** |

Para x grande (> 10⁵), K=10K e K=100K dão resultados idênticos.
Os zeros > γ₁₀₀₀₀ contribuem < 0.001% para θ(x) em x=10⁸.

|θ-θ_K|/√x ≈ **1.05 ± 0.06** para K=100K — ligeiramente melhor que K=10K (1.1±0.1).

---

## Teste 4: N(T) — Fórmula de contagem perfeita

| N | γ_N | N(T) teórico | Erro |
|---|-----|-------------|------|
| 100 | 236.5 | 99.8 | -0.19% |
| 1000 | 1419 | 999.4 | -0.06% |
| 10000 | 9878 | 9999.7 | **-0.003%** |
| 100000 | 74921 | 99999.4 | **-0.001%** |

N(T) ~ T/(2π)·ln(T/(2πe)) + 7/8 é verificado com **precisão de 0.001%** em 100K zeros.

---

## Síntese: O que cada escala de zeros captura

| K zeros | γ_max | O que resolve | Limitação |
|---------|-------|--------------|-----------|
| 30 | 101 | θ(x) com 0.004% | Primos: 57% recall |
| 1000 | 1419 | Amp×γ~const (2 déc.) | Primos >500: 100% rec, 68% prec |
| **10000** | **9878** | **Primos [101,1000]: 100%/92%** | **[1001,2000]: 68% prec** |
| **100000** | **74921** | **Primos [1001,2000]: 100%/96%** | **x>2000: precisa mais zeros** |

A resolução de primos individuais requer γ_max ≈ 2π×x/gap_médio.
Para x~2000, gap~6, necessário γ_max ≈ 2000 → ~500 zeros bastam.
Para x~10⁶, gap~14, necessário γ_max ≈ 450K zeros.

---

## Nível de rigor: R3 (4 testes quantitativos, dados Odlyzko com precisão 4×10⁻⁹)

## Implementação
- `codigos/amp_100k_zeros.cpp` — teste com 100K zeros
- `codigos/zeros_100000.txt` — 100K zeros Odlyzko

---

*Pesquisa de Guilherme Farias Lima. 2026-05-13.*
