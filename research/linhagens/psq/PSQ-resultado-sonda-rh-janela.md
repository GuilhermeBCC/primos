---
id: PSQ-resultado-sonda-rh-janela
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
> - **origem legada:** `obsidian/brain/pesquisas/ponte_mat_cs/resultados/resultado_sonda_rh_janela.md`
> - **digest da origem:** `746576c1e5c903b6…`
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
# Sonda RH por Janela — var/mean² LOCAL até 10¹⁴

> **Data:** 2026-05-08
> **Código:** `codigo/sonda_rh_janela.cpp`
> **Método:** Janelas de 10⁸ números ao redor de cada escala-alvo
> **Tempo:** 3.6s total (vs 242s para streaming 10¹¹)

---

## Dados medidos

| Escala | var/mean² | gap médio | max gap | π na janela |
|--------|----------|-----------|---------|-------------|
| 10⁶ | 0.726 | 17.66 | 220 | 5.10M |
| 10⁸ | 0.734 | 18.37 | 222 | 5.44M |
| 10⁹ | 0.758 | 20.72 | 252 | 4.83M |
| 10¹⁰ | 0.779 | 23.03 | 320 | 4.34M |
| **10¹¹** | **0.794** | 25.33 | 334 | 3.95M |
| **10¹²** | **0.809** | 27.63 | 352 | 3.62M |
| **10¹³** | **0.821** | 29.93 | 402 | 3.34M |
| **10¹⁴** | **0.832** | 32.22 | 414 | 3.10M |

---

## Fit assintótico com 9 pontos (10⁶ a 10¹⁴)

| Modelo | RMSE | L estimado |
|--------|------|-----------|
| R = L - a/ln(x) | 0.01252 | **0.907** |
| R = L - a/ln(ln(x)) | 0.01114 | **1.188** |
| R = L - a×x^(-α) | **0.00633** | **1.274** |

### Observação crítica

Os modelos NÃO concordam no valor de L:
- Modelo 1 (conservador): L = 0.907 — saturação abaixo de 1
- Modelo 4 (intermediário): L = 1.188 — saturação acima de 1
- Modelo 3 (melhor fit): L = 1.274 — saturação bem acima de 1

O melhor fit (RMSE 2× menor) é o modelo de potência fracionária
com α = 0.013, que sugere convergência **muito lenta** para L > 1.

### O que L > 1 significaria

Se var/mean² → L > 1 para x → ∞:
- Os gaps entre primos têm dispersão **superpoisson**: mais variação
  do que um processo aleatório independente com mesma densidade.
- Isso é fisicamente esperado: primos são correlacionados pela
  estrutura multiplicativa (não são pontos aleatórios independentes).
- Consistente com RH — a correlação vem dos zeros da zeta.

### O que L < 1 significaria

Se var/mean² → L < 1:
- Gaps mais regulares que Poisson.
- Sugeriria uma força "repulsiva" entre primos.
- Também consistente com RH.

### Formulação honesta

> Com 9 pontos de 10⁶ a 10¹⁴, a métrica var/mean² cresce
> monotonicamente de 0.726 para 0.832. O melhor modelo assintótico
> sugere possível saturação em L ≈ 1.27 (convergência lenta), mas
> a discordância entre modelos (L entre 0.91 e 1.27) indica que
> o limite assintótico ainda é incerto.
>
> O comportamento é compatível com o regime previsto sob RH em
> todas as escalas observadas.

---

## Comparação com dados cumulativos (streaming)

| Escala | R streaming | R janela | Diferença |
|--------|------------|---------|-----------|
| 10⁹ | 0.753 | 0.758 | +0.005 |
| 10¹⁰ | 0.774 | 0.779 | +0.005 |
| 10¹¹ | 0.792 | 0.794 | +0.002 |

A medição por janela LOCAL dá valores ~0.003-0.005 maiores que
a medição cumulativa (0..x). Isso é esperado: a medição cumulativa
inclui escalas menores que "diluem" o valor.

Os dados por janela representam o comportamento LOCAL em cada escala
e são mais apropriados para fit assintótico.

---

## Dados necessários para resolver a ambiguidade

| Escala | Mod 1 (L=0.91) | Mod 3 (L=1.27) | Diferença |
|--------|---------------|---------------|-----------|
| 10¹⁵ | 0.825 | 0.856 | 3.1% |
| 10²⁰ | 0.846 | 0.906 | 6.0% |
| 10³⁰ | 0.867 | 0.990 | 12.3% |

A escala 10²⁰ já distinguiria os modelos com ~6% de diferença.
Infelizmente, essa escala requer crivos astronômicos (10²⁰ números),
mas a técnica de janela poderia funcionar se tivéssemos primos
até √(10²⁰) = 10¹⁰ (~455M primos de crivo).
