---
id: CCL-c28-normalizacao-assinatura-2026-05-13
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c28_normalizacao_assinatura_2026-05-13.md`
> - **digest da origem:** `3ae53d25d29cfca8…`
> - **o original declara:** *"Nivel de rigor: R2."* · *"Status:"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R2`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c28_normalizacao_assinatura.py

---
# C28 -- Normalizacao e Assinatura Binaria Compacta

> Pesquisa: Contadores Primoriais  
> Autoria da pesquisa: Guilherme Farias Lima  
> Data: 2026-05-13  
> Script: `../codigos/c28_normalizacao_assinatura.py`  
> Resultado bruto: `c28_normalizacao_assinatura_2026-05-13.json`

---

## 1. Status

Resultado experimental.

Nivel de rigor: R2.

O teste compara tres representacoes do estado do odometro:

```text
dead_count          = popcount(mask8), baseline C27
dead_ratio_bin256  = floor(256 * dead_count / #q)
mask8              = mascara binaria de 8 bits dos spokes mortos
```

Escalas e cortes:

```text
N = 10.000.000, 50.000.000
alpha = 0.07, 0.28, 0.50
W = 30
```

---

## 2. Hipotese

Se a diferenca entre `10M` e `50M` vem de escala do numero de hiperplanos usados, entao normalizar `dead_Q` por `#q` pode reduzir a diferenca entre escalas.

Se a perda vem da compressao excessiva `mask8 -> popcount(mask8)`, entao usar a assinatura binaria compacta `mask8` pode aumentar a informacao util e estabilizar a comparacao.

## Predicao

Esperava-se observar pelo menos uma das duas possibilidades:

```text
dead_ratio_bin256 reduz delta relativo entre 10M e 50M;
mask8 reduz delta relativo entre 10M e 50M sem perder informacao.
```

## Criterio de Sucesso

Uma representacao sera considerada melhor se reduzir a diferenca relativa media entre escalas e mantiver retencao informacional aceitavel contra `dead_count`.

## Criterio de Fracasso

A hipotese de normalizacao sera enfraquecida se `dead_ratio_bin256` reduzir informacao sem melhorar estabilidade. A hipotese da assinatura sera enfraquecida se `mask8` aumentar informacao mas aumentar tambem a instabilidade entre escalas.

---

## 3. Comando

```bash
python3 -B obsidian/brain/pesquisas/contadores_primoriais/codigos/c28_normalizacao_assinatura.py
```

Status:

```text
C28_NORMALIZACAO_ASSINATURA_OK
```

Checks:

| Check | Resultado |
|---|---|
| `pi(10M) = 664579` | passou |
| `pi(50M) = 3001134` | passou |
| MI nao negativa | passou |
| Shuffle control com 20 seeds | passou |
| Jitter control com 20 seeds, sigma=0.1 | passou |

---

## 4. Resultados por Representacao

### Diferenca media entre escalas

| Representacao | delta medio I(prime) | delta relativo prime | delta medio I(gap) | delta relativo gap |
|---|---:|---:|---:|---:|
| dead_count | 0.00465 | 8.86% | 0.01746 | 1.54% |
| dead_ratio_bin256 | 0.00734 | 12.23% | 0.05427 | 4.55% |
| mask8 | 0.00463 | 8.82% | 0.02244 | 1.06% |

### Retencao de informacao contra `dead_count`

| Representacao | retencao media prime | retencao min prime | retencao media gap | retencao min gap |
|---|---:|---:|---:|---:|
| dead_ratio_bin256 | 95.25% | 85.22% | 98.09% | 88.52% |
| mask8 | 100.03% | 100.00% | 196.27% | 185.55% |

Leitura:

```text
dead_ratio_bin256 nao reduziu a diferenca entre escalas.
mask8 manteve primalidade praticamente igual ao baseline.
mask8 quase dobrou a informacao de gaps e reduziu o delta relativo medio de gaps.
```

---

## 5. Comparacao Detalhada

### Primalidade

| alpha | Representacao | I 10M | I 50M | delta | delta relativo |
|---:|---|---:|---:|---:|---:|
| 0.07 | dead_count | 0.04005 | 0.04673 | +0.00668 | +16.67% |
| 0.07 | dead_ratio_bin256 | 0.04005 | 0.04673 | +0.00668 | +16.67% |
| 0.07 | mask8 | 0.04008 | 0.04673 | +0.00665 | +16.60% |
| 0.28 | dead_count | 0.06802 | 0.07231 | +0.00429 | +6.31% |
| 0.28 | dead_ratio_bin256 | 0.06802 | 0.06236 | -0.00565 | -8.31% |
| 0.28 | mask8 | 0.06804 | 0.07231 | +0.00427 | +6.28% |
| 0.50 | dead_count | 0.08279 | 0.08576 | +0.00297 | +3.59% |
| 0.50 | dead_ratio_bin256 | 0.08279 | 0.07309 | -0.00970 | -11.72% |
| 0.50 | mask8 | 0.08280 | 0.08577 | +0.00296 | +3.58% |

### Gaps

| alpha | Representacao | I 10M | I 50M | delta | delta relativo |
|---:|---|---:|---:|---:|---:|
| 0.07 | dead_count | 1.05017 | 1.06902 | +0.01885 | +1.79% |
| 0.07 | dead_ratio_bin256 | 1.05017 | 1.06902 | +0.01885 | +1.79% |
| 0.07 | mask8 | 1.94855 | 1.99199 | +0.04343 | +2.23% |
| 0.28 | dead_count | 1.15803 | 1.17565 | +0.01762 | +1.52% |
| 0.28 | dead_ratio_bin256 | 1.15803 | 1.17565 | +0.01762 | +1.52% |
| 0.28 | mask8 | 2.32274 | 2.31938 | -0.00336 | -0.14% |
| 0.50 | dead_count | 1.22394 | 1.23987 | +0.01592 | +1.30% |
| 0.50 | dead_ratio_bin256 | 1.22394 | 1.09758 | -0.12636 | -10.32% |
| 0.50 | mask8 | 2.52223 | 2.50170 | -0.02053 | -0.81% |

---

## 6. Interpretacao

### Normalizacao `dead_Q/#q`

A normalizacao bucketizada nao melhorou o problema. Em `alpha=0.28` e `alpha=0.50`, ela perdeu resolucao em `50M` e reduziu informacao, especialmente em gaps para `alpha=0.50`.

Conclusao:

```text
dead_Q/#q bucketizado nao e o caminho mais promissor nesta configuracao.
```

### Assinatura `mask8`

Para primalidade, `mask8` quase nao muda a informacao em relacao a `dead_count`. Isso sugere que, para primalidade nesse desenho, a maior parte do sinal ja esta no numero de spokes mortos, nao na identidade dos spokes mortos.

Para gaps, `mask8` e muito mais informativo:

```text
retencao media contra dead_count: 196.27%
delta relativo medio entre escalas: 1.06%, contra 1.54% no baseline
```

Conclusao:

```text
mask8 e a representacao mais promissora para gaps.
dead_count continua suficiente para primalidade, no nivel atual.
```

---

## 7. Red Team

**Possivel contraexemplo:** `mask8` pode melhorar gaps apenas porque o alvo de gap ja inclui `spoke`, favorecendo uma representacao que tambem preserva estrutura por spoke.

**Risco de artefato:** `dead_ratio_bin256` depende da escolha de 256 bins. Outras grades podem alterar a perda de informacao.

**Risco de benchmark injusto:** parcial. `mask8` tem mais estados que `dead_count`, entao a comparacao deve considerar ganho informacional e estabilidade, nao apenas MI total.

**Metrica mede o avanco real?** Parcial. Mede informacao estatistica, ainda nao mede ganho de algoritmo de predicao de gaps.

**Explicacao alternativa:** o ganho de `mask8` pode ser apenas recuperacao de informacao descartada pelo `popcount`, sem indicar estrutura alem da roda parcial.

**Conclusao:** manter como R2. O caminho de `mask8` para gaps merece novo teste; a normalizacao `dead_Q/#q` nao deve ser priorizada sem nova formulacao.

---

## 8. Conclusao C28

```text
C28_NORMALIZACAO_ASSINATURA_OK
```

Resultado experimental:

```text
dead_Q/#q bucketizado nao reduziu a diferenca entre 10M e 50M.
mask8 reduziu a diferenca relativa media para gaps e preservou mais informacao.
```

Proximo passo recomendado:

```text
C29 -- focar em gaps com mask8:
testar curva I_gap(alpha; spoke, mask8) em 6 alphas
e comparar contra dead_count em uma terceira escala ou em janelas separadas.
```
