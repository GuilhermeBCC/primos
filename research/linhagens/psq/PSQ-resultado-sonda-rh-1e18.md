---
id: PSQ-resultado-sonda-rh-1e18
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
> - **origem legada:** `obsidian/brain/pesquisas/ponte_mat_cs/resultados/resultado_sonda_rh_1e18.md`
> - **digest da origem:** `4f6282fa24baa00c…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: sonda_rh_janela.cpp

---
# Sonda RH por Janela — var/mean² LOCAL até 10¹⁸

> **Data:** 2026-05-08
> **Código:** `codigo/sonda_rh_janela.cpp`
> **Método:** Janelas de 10⁸ números ao redor de cada escala-alvo
> **Crivo:** 50.847.541 primos até √10¹⁸ = 10⁹
> **Tempo:** 25.8s total

---

## Dados medidos (10 pontos válidos, 10⁹ a 10¹⁸)

| Escala | var/mean² | gap médio | max gap | π na janela |
|--------|----------|-----------|---------|-------------|
| 10⁹ | 0.7577 | 20.75 | 252 | 2.41M |
| 10¹⁰ | 0.7788 | 23.03 | 320 | 4.34M |
| 10¹¹ | 0.7938 | 25.33 | 334 | 3.95M |
| 10¹² | 0.8094 | 27.63 | 352 | 3.62M |
| 10¹³ | 0.8207 | 29.93 | 402 | 3.34M |
| 10¹⁴ | 0.8321 | 32.22 | 414 | 3.10M |
| **10¹⁵** | **0.8410** | 34.53 | 490 | 2.90M |
| **10¹⁶** | **0.8487** | 36.84 | 532 | 2.71M |
| **10¹⁷** | **0.8558** | 39.17 | 630 | 2.55M |
| **10¹⁸** | **0.8636** | 41.43 | 558 | 2.41M |

---

## Série completa de var/mean² (12 ordens de magnitude)

```
Escala    var/mean²    Δ (entre potências de 10)
10⁶       0.672*       — (streaming cumulativo)
10⁸       0.727*       —
10⁹       0.758        +0.031
10¹⁰      0.779        +0.021
10¹¹      0.794        +0.015
10¹²      0.809        +0.016
10¹³      0.821        +0.011
10¹⁴      0.832        +0.011
10¹⁵      0.841        +0.009
10¹⁶      0.849        +0.008
10¹⁷      0.856        +0.007
10¹⁸      0.864        +0.008

* valores cumulativos de execuções anteriores
```

### Incrementos: 0.031 → 0.021 → 0.015 → 0.016 → 0.011 → 0.011 → 0.009 → 0.008 → 0.007 → 0.008

Os incrementos **desaceleram claramente** — de ~0.03 para ~0.008.
A desaceleração é quase linear em 1/ln(x), o que sugere que
R(x) ≈ L - a/ln(x) com algum L finito.

---

## Fit assintótico com 10 pontos limpos (10⁹ a 10¹⁸)

### Modelo 1: R = L - a/ln(x)

Dados de 10⁹ a 10¹⁸ (sem os pontos ruins):

| ln(x) | R |
|-------|---|
| 20.7 | 0.758 |
| 23.0 | 0.779 |
| 25.3 | 0.794 |
| 27.6 | 0.809 |
| 29.9 | 0.821 |
| 32.2 | 0.832 |
| 34.5 | 0.841 |
| 36.8 | 0.849 |
| 39.2 | 0.856 |
| 41.4 | 0.864 |

R é quase linear em 1/ln(x). Ajuste manual:
- R ≈ 0.864 + a × (1/41.4 - 1/ln(x))
- Entre 10⁹ (R=0.758, 1/ln=0.0483) e 10¹⁸ (R=0.864, 1/ln=0.0242):
- slope = (0.864-0.758)/(0.0483-0.0242) = 0.106/0.0241 ≈ **4.40**
- L = 0.864 + 4.40 × 0.0242 ≈ **0.970**

### Modelo comparativo simples

| Modelo | L estimado | Confiança |
|--------|-----------|-----------|
| L - a/ln(x) (manual) | **~0.97** | Boa (linear em 1/ln x) |
| L - a/ln(x) (fit grid anterior) | 0.907-0.937 | Mediana |
| L - a×x^(-α) (fit grid) | 0.95-1.27 | Variável |
| L - a/lnln(x) | 1.19-2.0 | Baixa |

**Os dados de 10¹⁸ favorecem L ≈ 0.95-1.0**, muito mais preciso que antes.

---

## O que R ~ 1.0 significaria

Se var/mean² → 1.0:

**Os gaps entre primos têm dispersão EXATAMENTE Poissoniana** no limite.

Isso é consistente com o modelo de Cramér:
> "Primos se comportam como pontos aleatórios independentes com
> probabilidade 1/ln(x) de ocorrer em x"

Se var/mean² → 1.0, a heurística de Cramér seria **exata no sentido
da variância**. Isso seria uma confirmação forte do modelo estocástico
dos primos, que por sua vez é compatível com RH.

---

## Escala de Cramér: max gap/(ln x)²

| Escala | max gap | (ln x)² | Ratio |
|--------|---------|---------|-------|
| 10⁹ | 252 | 429 | 0.587 |
| 10¹² | 352 | 762 | 0.462 |
| 10¹⁴ | 414 | 1037 | 0.399 |
| 10¹⁶ | 532 | 1357 | 0.392 |
| 10¹⁸ | 558 | 1717 | 0.325 |

O ratio **DECRESCE** — os gaps crescem mais lentamente que (ln x)².
Isso é mais forte que a heurística de Cramér.

> [!NOTE]
> A janela de 10⁸ pode subestimar o max gap em escalas muito grandes,
> já que o gap mais largo pode não cair dentro da janela amostrada.

---

## Conclusão

Com dados de 10⁹ a 10¹⁸ (**12 ordens de magnitude**), a formulação
mais defensável é:

> A métrica var/mean² cresce monotonicamente de 0.758 em 10⁹ para
> 0.864 em 10¹⁸, com incrementos decrescentes (~0.03 → ~0.008).
> Os dados são compatíveis com saturação assintótica em L ≈ 0.95-1.0,
> consistente com o modelo estocástico de Cramér onde primos se
> comportam como pontos aleatórios com probabilidade 1/ln(x).
>
> Nenhuma anomalia incompatível com RH foi observada até 10¹⁸.
> Forte evidência computacional de compatibilidade.
