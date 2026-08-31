---
id: CCL-c29-gaps-mask8-curva-2026-05-13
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c29_gaps_mask8_curva_2026-05-13.md`
> - **digest da origem:** `89e40e0426d639a0…`
> - **o original declara:** *"Nivel de rigor: R2 forte. Parte da desigualdade `I(alvo; refinamento) >= I(alvo; variavel refinada)` sera formalizada em T10."* · *"Status:"*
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c29_gaps_mask8_curva.py

---
# C29 -- Curva de Gaps com mask8

> Pesquisa: Contadores Primoriais  
> Autoria da pesquisa: Guilherme Farias Lima  
> Data: 2026-05-13  
> Script: `../codigos/c29_gaps_mask8_curva.py`  
> Resultado bruto: `c29_gaps_mask8_curva_2026-05-13.json`

---

## 1. Status

Resultado experimental com terceira escala.

Nivel de rigor: R2 forte. Parte da desigualdade `I(alvo; refinamento) >= I(alvo; variavel refinada)` sera formalizada em T10.

O teste compara:

```text
I_gap(alpha; spoke, dead_count)
I_gap(alpha; spoke, mask8)
```

e, para Red Team:

```text
I_gap(alpha; dead_count)
I_gap(alpha; mask8)
```

Escalas:

```text
N = 10.000.000, 50.000.000, 100.000.000
alpha = 0.03, 0.07, 0.14, 0.28, 0.50, 0.70
W = 30
```

---

## 2. Hipotese

Se a identidade dos spokes mortos preservada por `mask8` contem informacao sobre gaps que e descartada por `dead_count`, entao:

```text
I_gap(alpha; spoke, mask8) > I_gap(alpha; spoke, dead_count)
```

em mais de uma escala, com ganho estavel ao longo da curva de `alpha`.

## Predicao

Esperava-se observar:

```text
spoke_mask8 >= spoke_dead_count em todos os cortes;
ganho medio maior que 1.5x;
controles de shuffle e jitter passando;
curva de mask8 mantendo forma saturante aproximada.
```

## Criterio de Sucesso

A hipotese sera apoiada se `spoke_mask8` vencer `spoke_dead_count` em todas as escalas e alphas testados, com controles estatisticos passando.

## Criterio de Fracasso

A hipotese sera enfraquecida se `mask8` vencer apenas em uma escala, se colapsar com jitter, ou se o ganho desaparecer em `100M`.

---

## 3. Comando

```bash
python3 -B obsidian/brain/pesquisas/contadores_primoriais/codigos/c29_gaps_mask8_curva.py
```

Status:

```text
C29_GAPS_MASK8_CURVA_OK
```

Checks:

| Check | Resultado |
|---|---|
| `pi(10M) = 664579` | passou |
| `pi(50M) = 3001134` | passou |
| `pi(100M) = 5761455` | passou |
| MI de gaps nao negativa | passou |
| Shuffle control com 20 seeds | passou |
| Jitter control com 20 seeds, sigma=0.1 | passou |
| `spoke_mask8 >= spoke_dead_count` | passou |

---

## 4. Resultado Principal

### N = 10M

| alpha | Q | #q | I(spoke, dead_count) | I(spoke, mask8) | ganho |
|---:|---:|---:|---:|---:|---:|
| 0.03 | 95 | 21 | 1.00946 | 1.76712 | 1.751x |
| 0.07 | 221 | 44 | 1.05017 | 1.94855 | 1.855x |
| 0.14 | 443 | 83 | 1.09668 | 2.12246 | 1.935x |
| 0.28 | 885 | 150 | 1.15803 | 2.32274 | 2.006x |
| 0.50 | 1.581 | 246 | 1.22394 | 2.52223 | 2.061x |
| 0.70 | 2.214 | 327 | 1.26203 | 2.64118 | 2.093x |

### N = 50M

| alpha | Q | #q | I(spoke, dead_count) | I(spoke, mask8) | ganho |
|---:|---:|---:|---:|---:|---:|
| 0.03 | 212 | 44 | 1.02692 | 1.83570 | 1.788x |
| 0.07 | 495 | 91 | 1.06902 | 1.99199 | 1.863x |
| 0.14 | 990 | 163 | 1.11388 | 2.13791 | 1.919x |
| 0.28 | 1.980 | 296 | 1.17565 | 2.31938 | 1.973x |
| 0.50 | 3.536 | 491 | 1.23987 | 2.50170 | 2.018x |
| 0.70 | 4.950 | 658 | 1.27647 | 2.61032 | 2.045x |

### N = 100M

| alpha | Q | #q | I(spoke, dead_count) | I(spoke, mask8) | ganho |
|---:|---:|---:|---:|---:|---:|
| 0.03 | 300 | 59 | 1.03462 | 1.85736 | 1.795x |
| 0.07 | 700 | 122 | 1.07702 | 2.00519 | 1.862x |
| 0.14 | 1.400 | 219 | 1.12241 | 2.14563 | 1.912x |
| 0.28 | 2.800 | 404 | 1.18506 | 2.32312 | 1.960x |
| 0.50 | 5.000 | 666 | 1.24738 | 2.49484 | 2.000x |
| 0.70 | 7.000 | 897 | 1.28303 | 2.59907 | 2.026x |

---

## 5. Resumo Agregado

Retencao/ganho medio:

| Numerador | Denominador | ganho medio | min | max |
|---|---|---:|---:|---:|
| `spoke_mask8` | `spoke_dead_count` | 1.9367x | 1.7506x | 2.0928x |
| `mask8` | `dead_count` | 7.3736x | 6.1897x | 9.3531x |
| `spoke_dead_count` | `dead_count` | 8.4666x | 5.1003x | 18.1351x |
| `spoke_mask8` | `mask8` | 2.1280x | 1.6692x | 3.3942x |

Estabilidade contra `10M`:

| Comparacao | Representacao | delta medio bits | delta relativo medio |
|---|---|---:|---:|
| 50M vs 10M | `spoke_dead_count` | 0.01692 | 1.51% |
| 50M vs 10M | `spoke_mask8` | 0.03037 | 1.49% |
| 100M vs 10M | `spoke_dead_count` | 0.02487 | 2.22% |
| 100M vs 10M | `spoke_mask8` | 0.03999 | 1.97% |

Leitura:

```text
mask8 aumenta muito a informacao absoluta.
O delta absoluto cresce porque a informacao total e maior.
O delta relativo fica ligeiramente menor para mask8 do que para dead_count.
```

---

## 6. Ajuste da Curva

Melhor ajuste descritivo por RMSE:

| N | Representacao | melhor forma | k | RMSE | R2 |
|---:|---|---|---:|---:|---:|
| 10M | `spoke_dead_count` | saturante | 2.9 | 0.00395 | 0.99809 |
| 10M | `spoke_mask8` | saturante | 3.8 | 0.02312 | 0.99435 |
| 50M | `spoke_dead_count` | saturante | 3.0 | 0.00403 | 0.99796 |
| 50M | `spoke_mask8` | saturante | 3.5 | 0.01929 | 0.99500 |
| 100M | `spoke_dead_count` | saturante | 3.1 | 0.00389 | 0.99808 |
| 100M | `spoke_mask8` | saturante | 3.5 | 0.01762 | 0.99547 |

Interpretacao restrita:

```text
A forma saturante continua descrevendo a curva em tres escalas.
O ajuste de mask8 tem RMSE maior porque a curva sobe mais em bits absolutos.
```

---

## 7. Red Team

**Possivel contraexemplo:** o ganho de `mask8` poderia vir apenas do uso simultaneo de `spoke`. O teste incluiu variantes sem `spoke`; nelas `mask8/dead_count` teve ganho medio `7.3736x`, entao a identidade de spokes mortos tambem carrega informacao sem condicionar explicitamente no spoke inicial.

**Risco de artefato:** `mask8` tem mais estados que `dead_count`. O ganho de MI era esperado por refinamento; o resultado experimental relevante e a magnitude e a estabilidade do ganho.

**Risco de benchmark injusto:** parcial. A comparacao bruta favorece variaveis com mais estados. Proximo teste deve medir custo por estado e desempenho por janelas.

**Metrica mede o avanco real?** Parcial. Mede informacao estatistica sobre gaps, nao uma predicao operacional.

**Explicacao alternativa:** `mask8` recupera informacao descartada por `popcount`; isso pode ser uma consequencia da representacao, nao uma nova lei de gaps.

**Conclusao:** resultado forte para priorizar `mask8` em gaps. Ainda nao promover a descoberta geral para R3 sem teste por janelas ou custo-beneficio por estados.

---

## 8. Conclusao C29

```text
C29_GAPS_MASK8_CURVA_OK
```

Resultado experimental:

```text
spoke_mask8 venceu spoke_dead_count em 18 de 18 cortes.
O ganho medio foi 1.9367x.
O efeito se manteve em N=10M, 50M e 100M.
```

Proximo passo recomendado:

```text
T10 -- formalizar mask8 como refinamento de dead_count
e demonstrar I(gap; spoke, mask8) >= I(gap; spoke, dead_count).

C30 -- medir custo-beneficio por numero de estados e por janelas locais.
```
