---
id: CCL-c19-spoke-dead-10m-2026-05-10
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c19_spoke_dead_10m_2026-05-10.md`
> - **digest da origem:** `36baff9227d2f429…`
> - **o original declara:** *"Status:"*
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c19_spoke_dead_10m.py

---
# C19 -- Spoke + dead_Q em N=10M

> Pesquisa: Contadores Primoriais  
> Autoria da pesquisa: Guilherme Farias Lima  
> Data: 2026-05-10  
> Script: `../codigos/c19_spoke_dead_10m.py`

---

## 1. Objetivo

Testar em escala maior a assinatura parcial minima validada em C18:

```text
spoke + dead_Q
```

Parametros do teste:

```text
N = 10.000.000
Q = 223, 331, 467
modelo = hist(spoke+dead_Q)
```

O corte completo de referencia seria:

```text
floor(sqrt(10.000.000)) = 3.162
```

Logo, `Q=467` ainda e um corte parcial intermediario.

---

## 2. Comando

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/c19_spoke_dead_10m.py
```

Status:

```text
C19_SPOKE_DEAD_10M_OK
```

---

## 3. Parametros

| Parametro | Valor |
|---|---:|
| Limite | 10.000.000 |
| Roda | 30 |
| Primos ate N | 664.579 |
| Valor de referencia `pi(10M)` | 664.579 |
| `sqrt(N)` | 3.162 |
| Amostras | 664.568 |
| Treino temporal | 465.197 |
| Teste temporal | 199.371 |
| MAE baseline | 9.76564 |
| Min contagem por bin | 24 |

O contador de primos bate com o valor de referencia local do protocolo, entao a base de primalidade do experimento passou no sanity check numerico para `N=10M`.

---

## 4. Resultados

Melhoria percentual contra a media de gap no treino:

| Q | #q usados | `dead_Q` linear | `dead_Q` hist | `spoke` hist | `spoke+dead_Q` hist |
|---:|---:|---:|---:|---:|---:|
| 223 | 45 | 5.20% | 5.63% | 1.18% | 8.61% |
| 331 | 64 | 6.18% | 6.71% | 1.18% | 10.02% |
| 467 | 88 | 7.11% | 7.95% | 1.18% | 11.51% |

MAE absoluto:

| Q | baseline | `dead_Q` linear | `dead_Q` hist | `spoke+dead_Q` |
|---:|---:|---:|---:|---:|
| 223 | 9.76564 | 9.25748 | 9.21551 | 8.92479 |
| 331 | 9.76564 | 9.16209 | 9.11070 | 8.78753 |
| 467 | 9.76564 | 9.07131 | 8.98928 | 8.64208 |

Cobertura dos histogramas:

| Q | `dead_Q` bins | `spoke` bins | `spoke+dead_Q` bins | cobertura |
|---:|---:|---:|---:|---:|
| 223 | 7 | 8 | 56 | 100.00% |
| 331 | 7 | 8 | 56 | 100.00% |
| 467 | 7 | 8 | 56 | 100.00% |

---

## 5. Ganho Marginal por Q

Ganho marginal do modelo `spoke+dead_Q`:

| Salto | ganho adicional |
|---|---:|
| Q=223 -> Q=331 | +1.41 p.p. |
| Q=331 -> Q=467 | +1.49 p.p. |

Em C18, o salto `Q=223 -> Q=331` em `N=5M` era `+1.62 p.p.`. Em `N=10M`, esse salto ficou em `+1.41 p.p.`. A vantagem de `Q=331` sobre `Q=223` continua positiva, mas menor.

O novo corte `Q=467` adiciona `+1.49 p.p.` sobre `Q=331`, mostrando que ainda ha ganho parcial antes de aproximar o corte completo `sqrt(N)`.

---

## 6. Interpretacao

O padrao de C18 persiste em `10M`:

```text
spoke isolado: baixo ganho.
dead_Q isolado: ganho medio.
spoke+dead_Q: ganho maior e cobertura total.
```

O modelo `spoke+dead_Q` separa os regimes locais porque combina:

```text
dead_Q = mortalidade parcial do giro
spoke = endereco residual dentro da roda 30
```

O fato de `spoke` isolado melhorar apenas `1.18%`, enquanto `spoke+dead_Q` chega a `11.51%` em `Q=467`, indica que o spoke funciona como modulador do efeito de `dead_Q`, nao como preditor suficiente sozinho.

---

## 7. Conclusao C19

```text
VALIDACAO_C19_SPOKE_DEAD_10M_OK
```

Conclusao operacional:

```text
Q=467 e o melhor corte parcial testado ate agora para hist(spoke+dead_Q).
```

Conclusao tecnica:

```text
O ganho marginal ainda nao saturou ate Q=467 em N=10M.
```

Limite de honestidade:

```text
Q=467 usa 88 hiperplanos, enquanto sqrt(10M)=3162. O teste continua parcial.
```

---

## 8. Proximo Passo

Criar C20 para estimar a curva de saturacao em `N=10M`:

```text
Q = 223, 331, 467, 661, 887
modelo = hist(spoke+dead_Q)
```

Objetivo: medir se o ganho marginal comeca a cair antes de chegar perto de `sqrt(N)`.
