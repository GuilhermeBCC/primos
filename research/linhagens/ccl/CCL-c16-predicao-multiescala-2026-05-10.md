---
id: CCL-c16-predicao-multiescala-2026-05-10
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c16_predicao_multiescala_2026-05-10.md`
> - **digest da origem:** `8f0819b74c2d4d7f…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c16_predicao_multiescala.py

---
# C16 -- Predicao Multi-Escala de Gaps com Assinatura Parcial

> Pesquisa: Contadores Primoriais  
> Autoria da pesquisa: Guilherme Farias Lima  
> Data: 2026-05-10  
> Script: `../codigos/c16_predicao_multiescala.py`

---

## 1. Objetivo

Validar se os ganhos de C15 persistem quando o limite cresce:

```text
N = 500.000, 1.000.000, 2.000.000
```

O teste usa a mesma roda `W=30` e os mesmos cortes parciais:

```text
Q = 53, 101, 223
```

acrescentando, em cada escala, o corte explicativo:

```text
Q = floor(sqrt(N)).
```

Esse ultimo corte nao e tratado como atalho preditivo barato: ele usa todos os hiperplanos necessarios para controlar compositos ate `N` e, portanto, se aproxima da cascata completa.

---

## 2. Comando

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/c16_predicao_multiescala.py
```

Status:

```text
C16_PREDICAO_MULTIESCALA_OK
```

---

## 3. Metodo

Para cada `N`:

1. Gerar os primos ate `N`.
2. Construir, para cada corte `Q`, a assinatura parcial:

```text
load_Q(t), dead_Q(t), collision_Q(t)
```

3. Criar amostras temporais `(p_i, gap_i)` para primos `p_i >= 31`.
4. Separar treino/teste em ordem temporal:

```text
70% treino inicial, 30% teste final
```

5. Medir MAE contra baseline de media de gap no treino.

Modelos avaliados:

| Modelo | Features |
|---|---|
| `dead` | `dead_Q` |
| `load_dead_collision` | `load_Q`, `dead_Q`, `collision_Q` |
| `partial_prev_gap` | `load_Q`, `dead_Q`, `collision_Q`, `gap_anterior` |
| `partial_prev_gap_logp` | `load_Q`, `dead_Q`, `collision_Q`, `gap_anterior`, `log(p)` |
| `hist_spoke_dead_load_collision` | histograma por spoke, `dead_Q`, `load_Q`, `collision_Q` |

---

## 4. Resultados

### 4.1. Melhoria percentual no teste temporal

| N | Q | #q usados | baseline MAE | `dead_Q` | `load+dead+collision` | `+ gap_anterior` | `+ log(p)` | histograma |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 500.000 | 53 | 13 | 7.47799 | 2.57% | 2.58% | 3.01% | -0.20% | 3.91% |
| 500.000 | 101 | 23 | 7.47799 | 4.15% | 4.19% | 5.01% | 1.87% | 6.17% |
| 500.000 | 223 | 45 | 7.47799 | 6.62% | 6.71% | 7.92% | 6.01% | 9.68% |
| 500.000 | 707 | 123 | 7.47799 | 9.60% | 9.74% | 12.89% | 12.02% | 16.89% |
| 1.000.000 | 53 | 13 | 8.01272 | 2.34% | 2.46% | 3.24% | 0.08% | 4.77% |
| 1.000.000 | 101 | 23 | 8.01272 | 3.94% | 3.98% | 4.79% | 1.81% | 6.78% |
| 1.000.000 | 223 | 45 | 8.01272 | 5.73% | 5.79% | 7.16% | 4.64% | 10.14% |
| 1.000.000 | 1.000 | 165 | 8.01272 | 9.81% | 9.96% | 13.39% | 12.02% | 18.51% |
| 2.000.000 | 53 | 13 | 8.58906 | 2.86% | 2.80% | 3.36% | 0.21% | 4.93% |
| 2.000.000 | 101 | 23 | 8.58906 | 3.75% | 3.81% | 4.76% | 1.56% | 6.66% |
| 2.000.000 | 223 | 45 | 8.58906 | 5.79% | 5.83% | 6.81% | 4.05% | 9.59% |
| 2.000.000 | 1.414 | 220 | 8.58906 | 10.02% | 10.21% | 13.68% | 12.37% | 19.41% |

### 4.2. Tamanhos dos conjuntos

| N | primos ate N | amostras | treino | teste |
|---:|---:|---:|---:|---:|
| 500.000 | 41.538 | 41.527 | 29.068 | 12.459 |
| 1.000.000 | 78.498 | 78.487 | 54.940 | 23.547 |
| 2.000.000 | 148.933 | 148.922 | 104.245 | 44.677 |

---

## 5. Interpretacao

O corte `Q=223` permanece como ponto parcial tecnico:

| N | `dead_Q` | `+ gap_anterior` | histograma |
|---:|---:|---:|---:|
| 500.000 | 6.62% | 7.92% | 9.68% |
| 1.000.000 | 5.73% | 7.16% | 10.14% |
| 2.000.000 | 5.79% | 6.81% | 9.59% |

A leitura e que `dead_Q`, a uniao parcial dos hiperplanos de divisibilidade, carrega informacao preditiva mensuravel sobre gaps. O ganho nao some quando `N` cresce de `500.000` para `2.000.000`.

O modelo com `log(p)` nao melhorou de forma consistente nos cortes parciais pequenos. Em `Q=53`, por exemplo, ele cai para `-0.20%` em `N=500.000` e fica quase nulo nas escalas maiores. Isso sugere que a assinatura parcial e mais informativa que uma correcao suave por escala neste desenho experimental.

O histograma e o melhor preditor em todas as escalas, mas deve ser tratado com cautela porque usa bins mais especificos. A cobertura ficou alta nas tres escalas, acima de 98%, mas ainda e necessario testar regularizacao ou bins hierarquicos antes de promover esse modelo a teorema empirico.

---

## 6. Limite de Honestidade

Os cortes `Q=floor(sqrt(N))` devem permanecer separados:

| N | Q completo | #q usados | histograma |
|---:|---:|---:|---:|
| 500.000 | 707 | 123 | 16.89% |
| 1.000.000 | 1.000 | 165 | 18.51% |
| 2.000.000 | 1.414 | 220 | 19.41% |

Esses resultados mostram o teto explicativo quando a cascata controla todos os compostos ate `sqrt(N)`. Eles nao substituem o estudo parcial, porque usam muito mais hiperplanos.

---

## 7. Conclusao C16

```text
VALIDACAO_C16_MULTIESCALA_OK
```

Conclusao operacional:

```text
Q=223 continua sendo o corte parcial recomendado para estudar predicao de gaps.
```

Conclusao matematica/computacional:

```text
dead_Q(t) mede a quantidade de spokes mortos no giro t pela uniao parcial dos hiperplanos.
Quando dead_Q aumenta, a expectativa de gaps maiores melhora em teste temporal.
```

---

## 8. Proximos Passos

1. Criar C17 com validacao de bins hierarquicos para o histograma.
2. Separar os efeitos de `spoke`, `dead_Q` e `collision_Q` com ablation mais fina.
3. Testar `Q=223` e `Q=331` em `N=5.000.000` antes de escalar para valores maiores.
