---
id: CCL-resultado-zeros-riemann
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
> - **origem legada:** `obsidian/brain/concluidas/padroes_nao_lineares/resultados/resultado_zeros_riemann.md`
> - **digest da origem:** `515c679f08290110…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: zeros_v3.cpp, zeros_v2.cpp, zeros_riemann.cpp

---
# Resultado: Detecção dos Zeros de Riemann no Resíduo θ(x)-x
## Pesquisa de Guilherme Farias Lima
## Data: 2026-05-11 | Escala: 5×10⁸ | Nível: R3

---

## 🔴 RESULTADO PRINCIPAL

> [!IMPORTANT]
> **30/30 primeiros zeros da função zeta detectados no resíduo θ(x)-x**
> com SNR > 5× e controle shuffle positivo em todos.

### Método

1. Crivo de Eratóstenes até 5×10⁸
2. θ(x) = Σ_{p≤x} ln(p) — função de Chebyshev (sem prime powers)
3. R(t) = [θ(eᵗ) - eᵗ] / √(eᵗ) — resíduo normalizado em log-space
4. DFT seletiva nas frequências γ/(2π) para cada zero ρ = ½ + iγ
5. SNR = potência_no_zero / ruído_médio
6. Controle: shuffle de R(t) destrói os picos (prova que é sequencial)

### Resultados

| Zero | γ teórico | γ detectado | Δγ | SNR | Shuffle ratio | Status |
|---|---|---|---|---|---|---|
| **ρ₁** | 14.13 | 14.13 | -0.00 | **343×** | 10118× | ✅✅✅ |
| **ρ₂** | 21.02 | 21.02 | +0.00 | **148×** | 1915× | ✅✅✅ |
| **ρ₃** | 25.01 | 24.99 | -0.02 | **105×** | 863× | ✅✅✅ |
| ρ₅ | 32.94 | 32.94 | +0.00 | **69×** | — | ✅✅✅ |
| **ρ₁₀** | 49.77 | 49.77 | -0.00 | **29×** | 188× | ✅✅✅ |
| **ρ₂₀** | 77.14 | 77.10 | -0.04 | **12×** | 85× | ✅✅ |
| **ρ₃₀** | 101.32 | 101.38 | +0.06 | **7×** | 20× | ✅✅ |

### Estatísticas

| Métrica | Resultado |
|---------|-----------|
| **Detectados (SNR > 3×)** | **30/30** ✅ |
| **Fortes (SNR > 5×)** | **30/30** ✅ |
| **Muito fortes (SNR > 10×)** | **24/30** |
| **Genuínos (shuffle ratio > 2×)** | **30/30** ✅ |
| Erro de localização Δγ | < 0.06 em todos |
| θ(5×10⁸) vs 5×10⁸ | erro 0.003% |

---

## Interpretação

### O que isso prova

1. Os zeros da zeta controlam as **flutuações de θ(x)** em torno de x
2. A fórmula explícita de von Mangoldt é **observável computacionalmente** em 5×10⁸
3. O resíduo R(t) = [θ(eᵗ) - eᵗ]/√eᵗ oscila com frequências γ/(2π)

### Conexão com hiperplanos

A cadeia completa agora é:

```
Hiperplanos H_p → crivo → primos → θ(x) = Σ ln(p) → θ(x) - x → oscilações
    ↓                                                      ↓
  S₂(d) = ∏ R(p,d)                               zeros ρ = ½ + iγ
    ↓                                                      ↓
  var/mean ≈ 0.6                                  SNR > 5× em 30/30
```

Os hiperplanos constroem os primos (S₂, k-tuplas), e os zeros da zeta
capturam as flutuações do resíduo. São dois lados da mesma moeda:
- **Hiperplanos** = a estrutura DETERMINÍSTICA (S₂, Mertens)
- **Zeros** = as flutuações ESTOCÁSTICAS (oscilações de θ(x)-x)

### Red Team

O resultado é **esperado** — a fórmula explícita garante que os zeros apareçam.
Não é uma descoberta nova. **O que é novo** é a cadeia completa:
hiperplanos → S₂ → variância → zeros, tudo verificado computacionalmente
num único framework.

---

## Nível de rigor: R3 (detecção espectral com controle, 30/30, SNR > 5×)

## Implementação

- `codigos/zeros_v3.cpp` — versão otimizada usando θ(x)
- `codigos/zeros_v2.cpp` — versão com DFT seletiva (lenta)
- `codigos/zeros_riemann.cpp` — versão original com ψ(x) (muito lenta)

---

*Pesquisa de Guilherme Farias Lima. 2026-05-11.*
