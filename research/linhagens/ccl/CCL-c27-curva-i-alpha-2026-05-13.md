---
id: CCL-c27-curva-i-alpha-2026-05-13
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c27_curva_i_alpha_2026-05-13.md`
> - **digest da origem:** `6abc92152ac47a46…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c27_curva_i_alpha.py

---
# C27 -- Curva I(alpha)

> Pesquisa: Contadores Primoriais  
> Autoria da pesquisa: Guilherme Farias Lima  
> Data: 2026-05-13  
> Script: `../codigos/c27_curva_i_alpha.py`  
> Resultado bruto: `c27_curva_i_alpha_2026-05-13.json`

---

## 1. Status

Resultado experimental.

Nivel de rigor: R2.

O teste estima a curva de informacao para:

```text
I_prime(alpha) = I(primalidade; dead_Q)
I_gap(alpha)   = I(gap; spoke, dead_Q)
alpha          = Q/sqrt(N)
```

Malha testada:

```text
N = 10.000.000, 50.000.000
alpha = 0.03, 0.07, 0.14, 0.28, 0.50, 0.70
W = 30
```

---

## 2. Hipotese

Se `dead_Q` captura uma fracao crescente da cascata de hiperplanos ate `sqrt(N)`, entao `I(alpha)` deve ser crescente em `alpha`, mas com retorno marginal decrescente.

## Predicao

Ao aumentar `alpha`, esperamos observar:

```text
I_prime(alpha) crescente;
I_gap(alpha) crescente;
delta I / delta alpha decrescente;
ajuste saturante melhor que ajuste linear simples.
```

## Criterio de Sucesso

A hipotese sera apoiada se as curvas forem monotonicamente crescentes nas duas escalas, os ganhos marginais diminuirem e os controles estatisticos nao indicarem artefato de marginal.

## Criterio de Fracasso

A hipotese sera enfraquecida se a curva oscilar, se o sinal sobreviver ao shuffle como artefato, ou se os ganhos marginais nao mostrarem queda consistente.

---

## 3. Comando

```bash
python3 -B obsidian/brain/pesquisas/contadores_primoriais/codigos/c27_curva_i_alpha.py
```

Status:

```text
C27_CURVA_I_ALPHA_OK
```

Checks:

| Check | Resultado |
|---|---:|
| `pi(10M) = 664579` | passou |
| `pi(50M) = 3001134` | passou |
| `I_prime(alpha) >= 0` | passou |
| `I_gap(alpha) >= 0` | passou |
| Curva `I_prime(alpha)` monotona | passou |
| Curva `I_gap(alpha)` monotona | passou |
| Shuffle control com 20 seeds | passou |

---

## 4. Resultados

### N = 10M

| alpha | Q | #q | I(prime) | prime bits/#q | I(gap) | gap bits/#q |
|---:|---:|---:|---:|---:|---:|---:|
| 0.03 | 95 | 21 | 0.02787 | 0.0013271 | 1.00946 | 0.048069 |
| 0.07 | 221 | 44 | 0.04005 | 0.0009102 | 1.05017 | 0.023868 |
| 0.14 | 443 | 83 | 0.05262 | 0.0006340 | 1.09668 | 0.013213 |
| 0.28 | 885 | 150 | 0.06802 | 0.0004535 | 1.15803 | 0.007720 |
| 0.50 | 1.581 | 246 | 0.08279 | 0.0003366 | 1.22394 | 0.004975 |
| 0.70 | 2.214 | 327 | 0.09016 | 0.0002757 | 1.26203 | 0.003859 |

### N = 50M

| alpha | Q | #q | I(prime) | prime bits/#q | I(gap) | gap bits/#q |
|---:|---:|---:|---:|---:|---:|---:|
| 0.03 | 212 | 44 | 0.03537 | 0.0008039 | 1.02692 | 0.023339 |
| 0.07 | 495 | 91 | 0.04673 | 0.0005135 | 1.06902 | 0.011747 |
| 0.14 | 990 | 163 | 0.05801 | 0.0003559 | 1.11388 | 0.006834 |
| 0.28 | 1.980 | 296 | 0.07231 | 0.0002443 | 1.17565 | 0.003972 |
| 0.50 | 3.536 | 491 | 0.08576 | 0.0001747 | 1.23987 | 0.002525 |
| 0.70 | 4.950 | 658 | 0.09249 | 0.0001406 | 1.27647 | 0.001940 |

---

## 5. Comparacao Entre Escalas

| alpha | Q 10M | Q 50M | delta I(prime) | delta prime % | delta I(gap) | delta gap % |
|---:|---:|---:|---:|---:|---:|---:|
| 0.03 | 95 | 212 | +0.00750 | +26.93% | +0.01747 | +1.73% |
| 0.07 | 221 | 495 | +0.00668 | +16.67% | +0.01885 | +1.79% |
| 0.14 | 443 | 990 | +0.00539 | +10.23% | +0.01720 | +1.57% |
| 0.28 | 885 | 1.980 | +0.00429 | +6.31% | +0.01762 | +1.52% |
| 0.50 | 1.581 | 3.536 | +0.00297 | +3.59% | +0.01592 | +1.30% |
| 0.70 | 2.214 | 4.950 | +0.00233 | +2.58% | +0.01444 | +1.14% |

Leitura:

```text
I_prime(alpha) fica mais estavel entre escalas quando alpha cresce.
I_gap(alpha) ja estava mais estavel: a diferenca relativa fica perto de 1% a 2%.
```

---

## 6. Retorno Marginal

### N = 10M

| Faixa alpha | extra #q | delta I(prime)/delta alpha | delta I(gap)/delta alpha | prime bits extras/#q | gap bits extras/#q |
|---|---:|---:|---:|---:|---:|
| 0.03 -> 0.07 | 23 | 0.30448 | 1.01789 | 0.0005295 | 0.001770 |
| 0.07 -> 0.14 | 39 | 0.17967 | 0.66442 | 0.0003225 | 0.001193 |
| 0.14 -> 0.28 | 67 | 0.10995 | 0.43821 | 0.0002297 | 0.000916 |
| 0.28 -> 0.50 | 96 | 0.06716 | 0.29961 | 0.0001539 | 0.000687 |
| 0.50 -> 0.70 | 81 | 0.03683 | 0.19045 | 0.0000909 | 0.000470 |

### N = 50M

| Faixa alpha | extra #q | delta I(prime)/delta alpha | delta I(gap)/delta alpha | prime bits extras/#q | gap bits extras/#q |
|---|---:|---:|---:|---:|---:|
| 0.03 -> 0.07 | 47 | 0.28380 | 1.05232 | 0.0002415 | 0.000896 |
| 0.07 -> 0.14 | 72 | 0.16122 | 0.64088 | 0.0001567 | 0.000623 |
| 0.14 -> 0.28 | 133 | 0.10211 | 0.44119 | 0.0001075 | 0.000464 |
| 0.28 -> 0.50 | 195 | 0.06117 | 0.29192 | 0.0000690 | 0.000329 |
| 0.50 -> 0.70 | 167 | 0.03362 | 0.18301 | 0.0000403 | 0.000219 |

Resultado:

```text
O retorno marginal cai em todas as faixas testadas, tanto para primalidade
quanto para gaps, nas duas escalas.
```

---

## 7. Ajustes Descritivos

Foram comparados ajustes simples:

```text
a + b*alpha
a + b*log1p(alpha)
a + b*sqrt(alpha)
a + b*(1-exp(-k alpha))
```

Melhor ajuste por RMSE:

| N | alvo | melhor forma | k | RMSE | erro max | R2 |
|---:|---|---|---:|---:|---:|---:|
| 10M | prime | saturante | 3.8 | 0.00118 | 0.00153 | 0.99719 |
| 10M | gap | saturante | 2.9 | 0.00395 | 0.00495 | 0.99809 |
| 50M | prime | saturante | 3.8 | 0.00109 | 0.00153 | 0.99714 |
| 50M | gap | saturante | 3.0 | 0.00403 | 0.00537 | 0.99796 |

Interpretação restrita:

```text
A forma saturante descreve bem os 6 pontos testados.
Isso ainda nao prova lei assintotica nem forma funcional definitiva.
```

---

## 8. Controles Estatisticos

Foram usados dois controles obrigatorios para as medicoes de dependencia:

1. Shuffle control com 20 seeds, preservando a marginal do alvo.
2. Sensibilidade por agrupamento de `dead_Q`, com larguras `1, 2, 4, 8`.

Resumo:

```text
Todos os shuffle controls passaram.
Os controles por agrupamento ficaram registrados no JSON bruto.
As metricas principais foram calculadas no conjunto completo.
Os controles foram calculados em amostras deterministicas.
```

---

## 9. Red Team

**Possivel contraexemplo:** uma terceira escala pode alterar a forma aparente da curva, especialmente em `alpha` pequeno.

**Risco de artefato:** a variavel `dead_Q` ainda e uma compressao por contagem. A assinatura binaria completa pode ter comportamento diferente.

**Risco de benchmark injusto:** baixo para comparacao interna; os mesmos alphas, roda, codigo base e controles foram usados nas duas escalas.

**Metrica mede o avanco real?** Parcial. Mede informacao estatistica, nao ganho direto de algoritmo de primalidade ou de predicao de gaps.

**Explicacao alternativa:** a saturacao pode refletir apenas o comportamento esperado de crivo parcial conforme a fracao de hiperplanos cresce.

**Conclusao:** manter como R2. Para R3, exigir terceira escala ou comparacao entre resumos alternativos da assinatura.

---

## 10. Conclusao C27

```text
C27_CURVA_I_ALPHA_OK
```

Resultado experimental:

```text
I(alpha) e crescente e apresenta retorno marginal decrescente
na malha testada.
```

O ajuste saturante descreve os pontos melhor que os ajustes lineares simples, mas isso permanece como modelo experimental.

Proximo passo recomendado:

```text
C28 -- testar se a normalizacao dead_Q/#q ou a assinatura binaria compacta
reduz a diferenca entre N=10M e N=50M.
```
