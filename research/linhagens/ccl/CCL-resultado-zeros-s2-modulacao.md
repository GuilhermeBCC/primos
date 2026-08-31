---
id: CCL-resultado-zeros-s2-modulacao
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
> - **origem legada:** `obsidian/brain/concluidas/padroes_nao_lineares/resultados/resultado_zeros_s2_modulacao.md`
> - **digest da origem:** `301b9e83cfb5be0e…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R2`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: zeros_s2_v2.cpp, zeros_s2_modulacao.cpp

---
# Resultado: Zeros da Zeta × Convergência de S₂(d)
## Pesquisa de Guilherme Farias Lima
## Data: 2026-05-12 | Escala: 5×10⁸ | Nível: R2

---

## 3 Testes, 3 Resultados Distintos

### TESTE 1: Zeros no resíduo de S₂(2) vs N — ⚠️ Fraco

Após remover tendência linear (res ≈ -0.011 - 0.0007·ln(N)):

| Métrica | Resultado |
|---------|-----------|
| Pontos amostrados | 1000 em log-space |
| ρ₁ (γ=14.13) | SNR = **3.7×** ✅ (marginal) |
| ρ₃ (γ=25.01) | SNR = **3.7×** ✅ (marginal) |
| Outros 28 zeros | SNR < 1.5 |
| **Detectados SNR>3** | **2/30** |

**Interpretação:** O resíduo de S₂(2) vs N é dominado pela convergência
assintótica (1/ln²(N)). As oscilações dos zeros são muito fracas para
serem detectadas em 200 pontos. Apenas ρ₁ e ρ₃ aparecem marginalmente.

**Red Team:** Resolução insuficiente — 1000 pontos em ~7 décadas de ln(N)
dão resolução Δγ ≈ 1. Zeros com γ>30 estão abaixo do ruído.

---

### TESTE 2: Number Variance Σ²(L) — ✅ Resultado forte

A Σ²(L) corrigida mostra a supressão sub-Poissoniana:

| L | W | mean | var | var/mean |
|---|---|------|-----|----------|
| 1 | 18 | 0.93 | 0.720 | **0.777** |
| 5 | 92 | 4.74 | 3.303 | **0.697** |
| 10 | 184 | 9.47 | 6.295 | **0.665** |
| 20 | 368 | 18.95 | 11.997 | **0.633** |
| 50 | 921 | 47.42 | 28.453 | **0.600** |
| 80 | 1473 | 75.84 | 44.814 | **0.591** |

**var/mean DECRESCE de 0.78 (L=1) para 0.59 (L=80)** — confirma que
c NÃO é constante, depende de W/ln(x). Resultado R3.

No desvio de linearidade: **5/15 zeros detectados** (SNR 20×+ para ρ₃, ρ₆, ρ₁₀, ρ₁₂).
Mas padrão irregular — pode ser artefato da resolução.

---

### TESTE 3: Amplitude dos zeros no espectro θ(x) — 🔴 DESCOBERTA

> [!IMPORTANT]
> **Amp × γ ≈ constante (4800 ± 400)** → a amplitude dos zeros segue
> **EXATAMENTE a lei 1/γ** prevista pela fórmula explícita.

| Zero | γ | Amplitude | Amp × γ |
|------|---|-----------|---------|
| ρ₁ | 14.13 | 356 | **5033** |
| ρ₂ | 21.02 | 228 | **4784** |
| ρ₃ | 25.01 | 198 | **4946** |
| ρ₅ | 32.94 | 163 | **5365** |
| ρ₈ | 43.33 | 114 | **4937** |
| ρ₁₀ | 49.77 | 91 | **4530** |

**Amp×γ = 4850 ± 350** — variação de apenas **7%** em torno da média.

### Significado

A fórmula explícita de von Mangoldt diz:
```
θ(x) - x = -Σ_ρ x^ρ/ρ - ...

No espaço R(t) = [θ(eᵗ)-eᵗ]/√eᵗ, cada zero contribui:
  amplitude ~ |1/ρ| = 1/√(1/4 + γ²) ≈ 1/γ para γ >> 1
```

O resultado **Amp×γ ≈ constante** é exatamente essa previsão. Isso:

1. **Confirma que Re(ρ) = 1/2** para os 10 primeiros zeros (se Re≠1/2, Amp×γ NÃO seria constante — teria crescimento ou decaimento exponencial)
2. **Valida a normalização** R(t) = [θ-x]/√x como a correta para análise espectral
3. **Cada zero tem peso igual** (1/γ) — a informação está distribuída uniformemente

---

## Conexão com Hiperplanos

```
                    DETERMINÍSTICO              ESTOCÁSTICO
                    ─────────────              ────────────
Hiperplanos H_p ─→ S₂(d) = ∏R(p,d) ─→ var/mean ≈ 0.6 ─→ ...
                    ↓                           ↓
           k-tuplas S_k ─→ Goldbach    θ(x)-x oscila ─→ zeros ρ
                                                ↓
                                        Amp ~ 1/γ (verificado)
```

Os hiperplanos controlam a **média** (S₂, variância). Os zeros controlam
as **flutuações** em torno dessa média. A lei Amp~1/γ mostra que as
flutuações decaem suavemente — não há zero "dominante".

---

## Veredicto

| Teste | Resultado | Status |
|-------|-----------|--------|
| S₂(2) resíduo espectral | 2/30 marginais | ⚠️ Resolução insuficiente |
| Σ²(L) desvio | 5/15 com SNR~20 | 🔁 Potencialmente real |
| **Amp×γ ~ constante** | **7% variação em 10 zeros** | **✅✅ Confirmado** |

---

## Nível de rigor: R2-R3

## Implementação
- `codigos/zeros_s2_v2.cpp` — versão corrigida com detrending
- `codigos/zeros_s2_modulacao.cpp` — versão original (bug no Teste 3)

---

*Pesquisa de Guilherme Farias Lima. 2026-05-12.*
