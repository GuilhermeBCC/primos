---
id: PSQ-resultado-fit-assintotico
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
> - **origem legada:** `obsidian/brain/pesquisas/ponte_mat_cs/resultados/resultado_fit_assintotico.md`
> - **digest da origem:** `4ae2b5b07f96929f…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: fit_assintotico.cpp

---
# Fit Assintótico de R(x) = var/mean² — Resultados

> **Data:** 2026-05-08
> **Código:** `codigo/fit_assintotico.cpp`
> **Dados:** 8 pontos de 10⁶ a 10¹¹

---

## Dados medidos

| x | R(x) | ln(x) | ln(ln(x)) |
|---|------|--------|-----------|
| 10⁶ | 0.6719 | 13.82 | 2.626 |
| 10⁷ | 0.6971 | 16.12 | 2.780 |
| 10⁸ | 0.7272 | 18.42 | 2.914 |
| 10⁹ | 0.7529 | 20.72 | 3.031 |
| 10¹⁰ | 0.7739 | 23.03 | 3.137 |
| 2×10¹⁰ | 0.7799 | 23.72 | 3.166 |
| 5×10¹⁰ | 0.7868 | 24.64 | 3.204 |
| 10¹¹ | 0.7915 | 25.33 | 3.232 |

---

## Resultados dos 4 modelos

| # | Modelo | RMSE | L estimado |
|---|--------|------|-----------|
| 1 | R = L - a/ln(x) | 0.00433 | **0.937** |
| 2 | R = L - a/ln(x) - b/ln²(x) | 0.00250 | **0.994** |
| 3 | R = L - a×x^(-α) | **0.00153** | **0.990** |
| 4 | R = L - a/ln(ln(x)) | 0.00338 | **1.328** |

### Melhor fit: Modelo 3 (potência fracionária)

```
R(x) = 0.990 - 0.57 × x^(-0.042)
RMSE = 0.00153 (melhor entre os 4)
```

Previsões do Modelo 3:
```
x=10¹²:  R = 0.811
x=10¹⁵:  R = 0.856
x=10²⁰:  R = 0.908
x=10⁵⁰:  R = 0.985
x=10¹⁰⁰: R = 0.990 (≈ L)
```

---

## Análise crítica

### Os modelos NÃO concordam no valor de L

| Modelo | L |
|--------|---|
| 1 (1/ln) | 0.937 |
| 2 (1/ln + 1/ln²) | 0.994 |
| 3 (x^-α) | 0.990 |
| 4 (1/lnln) | 1.328 |

- Modelos 2 e 3 concordam em L ≈ **0.99 ± 0.01**
- Modelo 1 dá L = 0.937 (mais baixo, mas pior fit)
- Modelo 4 dá L = 1.328 (RMSE razoável mas L > 1, o que significaria
  variância superpoisson — possível mas surpreendente)

### Interpretação honesta

> Os dois melhores modelos (RMSE ≤ 0.0025) sugerem saturação
> em torno de L ≈ 0.99, mas a discordância com o modelo 4 indica
> que 8 pontos não são suficientes para fixar o limite com confiança.
>
> O que podemos afirmar: **R(x) cresce com incrementos decrescentes
> até 10¹¹, sem evidência de divergência rápida.** O comportamento
> é compatível com saturação assintótica em valor finito.

### Significado do modelo 4 (L > 1)

Se L > 1, var > mean², o que indica que para x → ∞ os gaps
entre primos teriam dispersão **maior** que a esperada por um
processo de Poisson. Isso é fisicamente plausível (primos não
são independentes — são correlacionados pela estrutura da zeta).

---

## Extrapolações comparadas

| x | Mod 1 | Mod 2 | Mod 3 | Mod 4 |
|---|-------|-------|-------|-------|
| 10¹² | 0.801 | 0.805 | 0.811 | 0.804 |
| 10¹⁵ | 0.828 | 0.838 | 0.856 | 0.837 |
| 10²⁰ | 0.855 | 0.874 | 0.908 | 0.874 |
| 10⁵⁰ | 0.904 | 0.944 | 0.985 | 0.961 |
| 10¹⁰⁰ | 0.921 | 0.969 | 0.990 | 1.008 |

Na escala 10¹²-10²⁰ (acessível ao Motor Binário no futuro),
todos os modelos concordam dentro de ~3%: R ≈ 0.80-0.91.

**A divergência aparece apenas em escalas > 10⁵⁰**, onde nenhuma
medição computacional é viável.

---

## Conclusão

A formulação precisa, baseada nos dados:

> A métrica var/mean² cresce monotonicamente no intervalo [10⁶, 10¹¹],
> mas com desaceleração clara nas escalas maiores. Os dois melhores
> modelos assintóticos (RMSE ≤ 0.0025) sugerem possível saturação
> em L ≈ 0.99, mas a discordância entre modelos indica que o valor
> exato do limite (se existir) requer dados em escalas maiores.
>
> Até 10¹¹, não há evidência de divergência da métrica; os dados
> são compatíveis com as expectativas estatísticas derivadas da
> fórmula explícita de Riemann e com controles do erro de contagem
> previstos sob RH.

---

## Para refinar

Dados necessários para distinguir os modelos:
- **10¹² a 10¹³:** se R(10¹²) > 0.81 → favorece modelo 3/4
- **10¹⁵:** se R(10¹⁵) > 0.85 → favorece modelo 3/4
- **10²⁰+:** zona onde os modelos divergem significativamente
