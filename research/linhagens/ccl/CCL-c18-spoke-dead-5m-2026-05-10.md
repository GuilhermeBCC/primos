---
id: CCL-c18-spoke-dead-5m-2026-05-10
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c18_spoke_dead_5m_2026-05-10.md`
> - **digest da origem:** `6fd53677ea05ce95…`
> - **o original declara:** *"Status:"*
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c18_spoke_dead_5m.py

---
# C18 -- Spoke + dead_Q em N=5M

> Pesquisa: Contadores Primoriais  
> Autoria da pesquisa: Guilherme Farias Lima  
> Data: 2026-05-10  
> Script: `../codigos/c18_spoke_dead_5m.py`

---

## 1. Objetivo

Escalar o resultado de C17 para:

```text
N = 5.000.000
```

usando apenas a parte que resistiu ao ablation:

```text
spoke + dead_Q
```

O teste compara:

1. `dead_Q` linear;
2. histograma plano `spoke+dead_Q`;
3. histograma hierarquico `spoke+dead_Q -> dead_Q -> spoke`.

Os cortes avaliados sao:

```text
Q = 223, 331
```

O corte completo de referencia seria:

```text
floor(sqrt(5.000.000)) = 2.236
```

Portanto `Q=331` continua sendo um corte parcial, nao uma cascata completa.

---

## 2. Comando

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/c18_spoke_dead_5m.py
```

Status:

```text
C18_SPOKE_DEAD_5M_OK
```

---

## 3. Parametros

| Parametro | Valor |
|---|---:|
| Limite | 5.000.000 |
| Roda | 30 |
| Primos ate N | 348.513 |
| `sqrt(N)` | 2.236 |
| Amostras | 348.502 |
| Treino temporal | 243.951 |
| Teste temporal | 104.551 |
| MAE baseline | 9.23449 |
| Min contagem hist plano | 16 |
| Min contagem hist hierarquico | 24 |

---

## 4. Resultados

Melhoria percentual contra a media de gap do treino:

| Q | #q usados | `dead_Q` linear | `dead_Q` hist | `spoke` hist | `spoke+dead_Q` plano | `spoke+dead_Q` hier |
|---:|---:|---:|---:|---:|---:|---:|
| 223 | 45 | 5.29% | 5.83% | 0.80% | 8.88% | 8.88% |
| 331 | 64 | 6.38% | 7.19% | 0.80% | 10.50% | 10.50% |

MAE absoluto:

| Q | baseline | `dead_Q` linear | `dead_Q` hist | `spoke+dead_Q` |
|---:|---:|---:|---:|---:|
| 223 | 9.23449 | 8.74564 | 8.69629 | 8.41445 |
| 331 | 9.23449 | 8.64487 | 8.57051 | 8.26528 |

Cobertura:

| Q | hist plano | hist hierarquico | fallback hierarquico |
|---:|---:|---:|---:|
| 223 | 100.00% | 100.00% | 0.00% |
| 331 | 100.00% | 100.00% | 0.00% |

Em `N=5M`, todos os bins `spoke+dead_Q` tiveram suporte suficiente no treino. Por isso, o histograma hierarquico nao precisou recuar para `dead_Q` ou `spoke`, e o resultado fica igual ao histograma plano.

---

## 5. Comparacao com C17

Histograma `spoke+dead_Q` em C18:

| N | Q=223 | Q=331 | ganho adicional de Q=331 |
|---:|---:|---:|---:|
| 5.000.000 | 8.88% | 10.50% | +1.62 p.p. |

Em C17, usando histograma mais fino com `load_Q` e `collision_Q`, a diferenca entre `Q=331` e `Q=223` vinha caindo:

| N | ganho adicional de Q=331 |
|---:|---:|
| 500.000 | +2.76 p.p. |
| 1.000.000 | +2.11 p.p. |
| 2.000.000 | +1.78 p.p. |
| 5.000.000 | +1.62 p.p. |

O ganho de `Q=331` sobre `Q=223` persiste em escala maior, mas diminui com `N` nesta sequencia de testes.

---

## 6. Interpretacao

O resultado reforca a leitura de C17:

```text
dead_Q mede a mortalidade parcial do giro.
spoke identifica o endereco residual local.
```

`spoke` sozinho melhora apenas `0.80%`. `dead_Q` sozinho melhora entre `5.83%` e `7.19%`. A combinacao `spoke+dead_Q` sobe para `8.88%` em `Q=223` e `10.50%` em `Q=331`.

A diferenca entre `dead_Q` isolado e `spoke+dead_Q` mostra que o mesmo numero de spokes mortos nao tem o mesmo efeito em todos os enderecos residuais. O endereco residual ainda importa depois de controlar a mortalidade parcial do giro.

---

## 7. Conclusao C18

```text
VALIDACAO_C18_SPOKE_DEAD_5M_OK
```

Conclusao operacional:

```text
Q=331 continua melhor que Q=223 em N=5M, mas o ganho adicional caiu para +1.62 p.p.
```

Conclusao para a teoria:

```text
O par (spoke, dead_Q) e a assinatura parcial minima mais estavel encontrada ate agora para predicao de gaps.
```

---

## 8. Proximo Passo

Criar C19 para testar se o ganho de `Q=331` sobre `Q=223` continua caindo:

```text
N = 10.000.000
Q = 223, 331, 467
modelo = hist(spoke+dead_Q)
```

O corte `Q=467` entra como extensao parcial intermediaria antes de qualquer comparacao com `sqrt(N)`.
