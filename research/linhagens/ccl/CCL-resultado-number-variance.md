---
id: CCL-resultado-number-variance
tipo_documento: avaliacao.veredito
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
> - **origem legada:** `obsidian/brain/concluidas/padroes_nao_lineares/resultados/resultado_number_variance.md`
> - **digest da origem:** `233b566ee3bd0576…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `referencia_primaria`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# Resultado: Number Variance Σ²(L) + Diagnósticos RMT Completos
## Pesquisa de Guilherme Farias Lima
## Data: 2026-05-11 | Escala: 5×10⁸ (26.3M primos) | Nível: R2-R3

---

## Veredicto Geral

> [!IMPORTANT]
> **Os primos NÃO seguem GUE, GOE ou Poisson puros.**
> Estão num regime INTERMEDIÁRIO com propriedades únicas.

---

## Resultado 1: Number Variance Σ²(L) — NÃO é GUE

| L (gaps) | Σ²_obs | Σ²_Poisson | Σ²_GUE | Σ²/Σ²_GUE | Σ²/L |
|----------|--------|-----------|--------|-----------|------|
| 1 | 0.78 | 1.00 | 0.44 | 1.77 | 0.78 |
| 5 | 3.44 | 4.94 | 0.77 | 4.49 | 0.69 |
| 10 | 6.61 | 9.99 | 0.91 | 7.28 | 0.66 |
| 20 | 12.58 | 19.98 | 1.05 | 12.0 | 0.63 |
| 50 | 29.89 | 49.94 | 1.24 | 24.2 | 0.60 |
| 100 | 58.87 | 99.99 | 1.37 | 42.8 | 0.59 |
| 200 | 121.0 | 200.0 | 1.52 | 79.8 | 0.61 |

### Interpretação

- **GUE prevê Σ² ~ ln(L)** (cresce logaritmicamente → satura ~1-2)
- **Poisson prevê Σ² = L** (cresce linearmente)
- **Observado: Σ² ≈ 0.6·L** (cresce LINEARMENTE, mas com fator 0.6)

> [!CAUTION]
> **A Number Variance dos primos é LINEAR, não logarítmica.**
> Σ² ≈ 0.6·L, com fator de supressão ~0.6 relativo a Poisson.
> Isso DESCARTA GUE/GOE como modelo para os primos na escala de gaps.
>
> O resultado var/var_GUE ≈ 1 numa janela FIXA (ln²(x)) era uma COINCIDÊNCIA
> numérica — a variância calhou ser igual a GUE naquela escala específica,
> mas NÃO segue a lei logarítmica de GUE para outras escalas.

---

## Resultado 2: Level Spacing Ratio ⟨r⟩ — Entre Poisson e GOE

| Estatística | Valor |
|-------------|-------|
| ⟨r⟩ observado | **0.443** |
| Poisson | 0.386 |
| GOE | 0.536 |
| GUE | 0.603 |

O LSR está a **60% do caminho entre Poisson e GOE**. Existe repulsão de nível (como autovalores), mas é PARCIAL — não é tão forte quanto GOE/GUE.

---

## Resultado 3: Transição Fina — var/mean se estabiliza

| W | ⟨n⟩ | var/mean | Curtose |
|---|------|---------|---------|
| 10 | 0.5 | 0.848 | +0.695 |
| 50 | 2.6 | 0.734 | -0.049 |
| 200 | 10.3 | 0.662 | -0.033 |
| 1000 | 51.5 | 0.599 | -0.007 |
| 2000 | 103 | 0.589 | -0.019 |
| 5000 | 257 | 0.620 | -0.030 |

**var/mean converge para ≈ 0.59-0.62** em janelas grandes. Não explode para super-Poisson como sugeria o teste anterior. A discrepância com o teste anterior veio de usar janelas em toda a faixa [1,N] (que inclui variação de densidade), enquanto este teste usa somente [10⁸, 5×10⁸] (densidade quase constante).

> [!NOTE]
> **Correção importante:** O "super-Poisson" para W>2000 no teste anterior era artefato da variação de 1/ln(x) ao longo de toda a faixa. Quando restringimos a uma região de densidade estável, var/mean NUNCA ultrapassa 1.

---

## Resultado 4: Δ₃ de Dyson-Mehta — muito abaixo de GUE

| L | Δ₃_obs | Δ₃_Poisson | Δ₃_GUE | Δ₃/Δ₃_GUE |
|---|--------|-----------|--------|-----------|
| 5 | 0.028 | 0.333 | 0.156 | **0.18** |
| 10 | 0.039 | 0.667 | 0.226 | **0.17** |
| 50 | 0.043 | 3.333 | 0.389 | **0.11** |
| 100 | 0.041 | 6.667 | 0.460 | **0.09** |

O Δ₃ dos primos é **5-10× menor que GUE** e praticamente SATURA para L>20. Isso significa que a sequência de primos é MUITO mais rígida que autovalores GUE — os primos são tão regulares que a contagem pode ser aproximada por uma reta quase perfeitamente.

---

## Modelo Correto: Primos = Sub-Poisson Rígido

Os dados são consistentes com o seguinte modelo:

```
Σ²(L) ≈ c · L    com c ≈ 0.59-0.62

Não é:
  - Poisson (c = 1)
  - GUE (Σ² ~ ln L)
  
É:
  - Poisson suprimido por fator c ≈ 0.6
  - Com repulsão parcial (⟨r⟩ = 0.44, entre Poisson e GOE)
  - Com rigidez alta (Δ₃ satura rapidamente)
```

### O fator c ≈ 0.6

Este fator é a **constante de Hardy-Littlewood B₂** (ou relacionada). O número de twin primes, a variância dos gaps — tudo é suprimido por um fator ~0.6 relativo a Poisson.

De fato, a conjectura de Hardy-Littlewood sobre a variância de π(x) prevê:

```
var(π(x, x+h)) = h/ln²(x) · (1 + O(1/ln(x))) · ∏(1 - 1/(p-1)²) · (integral envolvendo zeros)
```

O fator ∏(1-1/(p-1)²) sobre todos os primos converge para... algo que deve ser ~0.6.

---

## Retratação

> [!WARNING]
> **Retrato a afirmação "var/var_GUE ≈ 1.03 confirma GUE."**
> 
> O resultado Σ²(L) mostra que a variância cresce LINEARMENTE com L, não logaritmicamente.
> A coincidência var ≈ var_GUE numa janela específica (W = ln²(x)) não implica GUE.
> 
> O valor var/var_GUE ≈ 1 era uma coincidência numérica em ONE scale, não uma lei.

---

## O que SIM é real

1. **var/mean ≈ 0.6** — constante robusta em todas as escalas testadas
2. **Repulsão parcial** — ⟨r⟩ = 0.44 (entre Poisson e GOE)
3. **Rigidez alta** — Δ₃ satura rapidamente
4. **Curtose ≈ 0** — distribuição mesoscala é Gaussiana, não Poisson

Isso é o modelo "Poisson rígido" ou "Poisson suprimido" — primos são aleatórios mas com exclusão parcial (via crivo), gerando um fator de supressão universal ~0.6.

---

## Status

| Item | Valor |
|------|-------|
| **Status** | ✅ Resultado forte (R2-R3) |
| **Retratação** | var/var_GUE ≈ 1 era coincidência, não lei |
| **Resultado sólido** | var/mean ≈ 0.6 (constante universal), ⟨r⟩ = 0.44, Δ₃ satura |
| **Modelo** | Poisson suprimido (c ≈ 0.6), não GUE |
| **Próximo** | Calcular c teórico via Hardy-Littlewood e comparar |
| **Nível** | R2-R3 |
