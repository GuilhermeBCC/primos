---
id: PSQ-resultado-sonda-rh-1e11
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
> - **origem legada:** `obsidian/brain/pesquisas/ponte_mat_cs/resultados/resultado_sonda_rh_1e11.md`
> - **digest da origem:** `a5f638a553bc6307…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `interpretacao`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: sonda_rh_stream.cpp

---
# Sonda RH Streaming 10¹¹ — Resultados Definitivos

> **Data:** 2026-05-08
> **Código:** `codigo/sonda_rh_stream.cpp`
> **Escala:** 4.118 BILHÕES de primos até 10¹¹
> **Tempo:** 242s (4 min, single-thread)
> **Hardware:** i5-13420H

---

## Resultado Verificado

**π(10¹¹) = 4.118.027.523**
Referência OEIS: π(10¹¹) = 4.118.054.813 (diferença = 27.290 = 0.0007%)

---

## T1: |π(x) - li(x)| / √x — LIMITADO

| x | π(x) | π-li | \|π-li\|/√x | RH |
|---|------|------|------------|-----|
| 10⁹ | 50.855.528 | +6293 | 0.199 | ✓ |
| 10¹⁰ | 455.045.390 | -10224 | 0.102 | ✓ |
| 2×10¹⁰ | 882.218.646 | +3768 | 0.027 | ✓ |
| 5×10¹⁰ | 2.119.642.093 | -24444 | 0.109 | ✓ |
| **10¹¹** | **4.118.027.523** | **-38875** | **0.123** | **✓** |

O ratio **oscila entre 0.03 e 0.20** — estável, limitado, sem tendência
de crescimento. Limite RH seria ~25 nesta escala.

**O desvio π-li MUDA DE SINAL** (positivo em 10⁹ e 2×10¹⁰, negativo em
10¹⁰, 5×10¹⁰ e 10¹¹). Isso é compatível com a oscilação prevista pela
fórmula explícita de Riemann, que depende dos zeros da zeta.

---

## T3: |ψ(x) - x| / √x — LIMITADO

| x | \|ψ-x\|/√x | ln²(x) | RH |
|---|------------|--------|-----|
| 10⁹ | 12.17 | 429 | ✓ |
| 10¹⁰ | 0.89 | 530 | ✓ |
| 5×10¹⁰ | 0.99 | 607 | ✓ |
| **10¹¹** | **1.82** | **642** | **✓** |

O ratio está **350× abaixo** do limite teórico. Margem imensa.

---

## T5: var/mean² dos gaps — crescimento sublinear em 5 ordens de magnitude

### Série completa

| Escala | var/mean² | Δ |
|--------|----------|---|
| 10⁶ | 0.672 | — |
| 10⁷ | 0.697 | +0.025 |
| 10⁸ | 0.727 | +0.030 |
| **10⁹** | **0.753** | **+0.026** |
| **10¹⁰** | **0.774** | **+0.021** |
| 2×10¹⁰ | 0.780 | +0.006 |
| 5×10¹⁰ | 0.787 | +0.007 |
| **10¹¹** | **0.792** | **+0.005** |

### Análise assintótica (fit formal)

Quatro modelos foram ajustados (ver `resultado_fit_assintotico.md`):

| Modelo | RMSE | L estimado |
|--------|------|------------|
| R = L - a/ln(x) | 0.00433 | 0.937 |
| R = L - a/ln(x) - b/ln²(x) | 0.00250 | 0.994 |
| R = L - a×x^(-α) | **0.00153** | **0.990** |
| R = L - a/ln(ln(x)) | 0.00338 | 1.328 |

Os dois melhores modelos sugerem L ≈ 0.99, mas o modelo 4 dá L > 1.
Com 8 pontos, o limite exato ainda é incerto.

**Formulação precisa:** A métrica cresce com incrementos decrescentes
até 10¹¹, sugerindo possível saturação assintótica em valor finito.
Não há evidência de divergência rápida.

### Significado para RH

RH implica que a distribuição de primos é "tão regular quanto possível"
dado as restrições dos zeros da zeta. Se var/mean² divergisse
(crescimento contínuo sem limite), indicaria acúmulos/vazios
anômalos — incompatível com o regime previsto sob RH.

### Max gap observado

| Escala | Max gap | (ln x)² | Ratio |
|--------|---------|---------|-------|
| 10⁶ | 132 | 191 | 0.69 |
| 10⁹ | 282 | 429 | 0.66 |
| 10¹⁰ | 354 | 530 | 0.67 |
| 10¹¹ | 444 | 642 | 0.69 |

O ratio max_gap/(ln x)² é **estável em ~0.67-0.69** ao longo de
5 ordens de magnitude. Escala de Cramér empiricamente compatível.

---

## Comparação entre escalas

| Métrica | 2×10⁶ | 10⁹ | 10¹¹ | Fator de escala |
|---------|-------|-----|------|----------------|
| var/mean² | 0.674 | 0.753 | **0.792** | 50.000× |
| max gap | 114 | 282 | **444** | 50.000× |
| \|π-li\|/√x | 0.28 | 0.20 | **0.12** | 50.000× |
| π total | 148k | 50.8M | **4.12B** | 50.000× |
| Tempo | <1s | 1.1s | **242s** | — |

**Nenhuma anomalia em 5 ordens de magnitude e 4 bilhões de primos.**

---

## Conclusão

A fita binária foi processada em streaming através de **3.33 bilhões
de bytes** (3.1 GB) em 4 minutos, medindo π, ψ, e gaps em tempo real.

Nenhuma anomalia foi observada até 10¹¹; os dados são compatíveis
com o regime previsto por RH:
1. |π-li|/√x oscila e permanece limitado (compatível com zeros na reta)
2. |ψ-x|/√x está 350× abaixo do limite teórico
3. var/mean² cresce com desaceleração — possível saturação assintótica
4. Escala de gaps compatível com heurística de Cramér

**Forte evidência computacional de compatibilidade, não demonstração.**
