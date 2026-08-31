---
id: CCL-c17-histograma-hierarquico-2026-05-10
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c17_histograma_hierarquico_2026-05-10.md`
> - **digest da origem:** `e520da648c5d14e7…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c17_histograma_hierarquico.py

---
# C17 -- Histograma Hierarquico e Ablation da Assinatura Parcial

> Pesquisa: Contadores Primoriais  
> Autoria da pesquisa: Guilherme Farias Lima  
> Data: 2026-05-10  
> Script: `../codigos/c17_histograma_hierarquico.py`

---

## 1. Objetivo

Regularizar o histograma de C15/C16 usando backoff hierarquico e medir a contribuicao separada de:

```text
spoke, dead_Q, load_Q, collision_Q
```

O histograma plano de C16 usava o bin completo:

```text
spoke : dead_Q : load_Q_bin : collision_Q_bin
```

Quando esse bin nao existia no treino com contagem minima suficiente, o modelo voltava para a media global. C17 troca isso por uma cadeia de recuo:

```text
spoke+dead+load+collision
spoke+dead+load
spoke+dead+collision
spoke+dead
dead+load+collision
dead+load
dead+collision
dead
```

Assim, quando o endereco completo nao tem suporte estatistico, o modelo ainda usa uma versao mais grossa do mesmo endereco.

---

## 2. Comando

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/c17_histograma_hierarquico.py
```

Status:

```text
C17_HISTOGRAMA_HIERARQUICO_OK
```

---

## 3. Parametros

| Parametro | Valor |
|---|---:|
| Roda | 30 |
| Limites | 500.000, 1.000.000, 2.000.000 |
| Cortes Q | 223, 331 |
| Treino/teste | 70% / 30% temporal |
| Min contagem histograma plano | 8 |
| Min contagem histograma hierarquico | 16 |
| Bin de `load_Q` | pares, saturado em 20 |
| Bin de `collision_Q` | pares, saturado em 20 |

---

## 4. Resultado Principal

Melhoria percentual contra o baseline de media de gap no treino:

| N | Q | baseline MAE | hist plano | hist hierarquico | fallback plano | fallback hierarquico |
|---:|---:|---:|---:|---:|---:|---:|
| 500.000 | 223 | 7.47799 | 9.68% | 10.18% | 1.00% | 0.00% |
| 500.000 | 331 | 7.47799 | 12.42% | 12.94% | 1.06% | 0.00% |
| 1.000.000 | 223 | 8.01272 | 10.14% | 10.44% | 0.83% | 0.00% |
| 1.000.000 | 331 | 8.01272 | 12.22% | 12.54% | 0.69% | 0.00% |
| 2.000.000 | 223 | 8.58906 | 9.59% | 9.67% | 0.22% | 0.00% |
| 2.000.000 | 331 | 8.58906 | 11.35% | 11.45% | 0.26% | 0.00% |

O backoff hierarquico melhora o histograma plano em todas as escalas testadas e remove a dependencia de fallback para a media global. A melhoria e pequena porque o histograma plano ja tinha cobertura acima de 98%, mas o recuo torna o preditor mais regular.

---

## 5. Q=223 vs Q=331

Resultado do histograma hierarquico:

| N | Q=223 | Q=331 | ganho adicional de Q=331 |
|---:|---:|---:|---:|
| 500.000 | 10.18% | 12.94% | +2.76 p.p. |
| 1.000.000 | 10.44% | 12.54% | +2.11 p.p. |
| 2.000.000 | 9.67% | 11.45% | +1.78 p.p. |

O corte `Q=331` usa 64 hiperplanos, contra 45 em `Q=223`. Ele melhora o resultado sem se aproximar do corte completo `sqrt(N)` usado como teto explicativo em C16.

Conclusao operacional:

```text
Q=223 continua sendo o corte parcial conservador.
Q=331 e uma extensao parcial moderada que merece C18 em escala maior.
```

---

## 6. Ablation

Perda de MAE ao remover uma feature do histograma hierarquico completo. Valores positivos significam piora em relacao ao modelo completo.

| N | Q | sem spoke | sem dead_Q | sem load_Q | sem collision_Q |
|---:|---:|---:|---:|---:|---:|
| 500.000 | 223 | +3.20% | +3.64% | -0.20% | -0.23% |
| 500.000 | 331 | +4.61% | +5.07% | -0.15% | -0.20% |
| 1.000.000 | 223 | +4.26% | +3.43% | -0.08% | -0.04% |
| 1.000.000 | 331 | +4.68% | +4.40% | -0.09% | -0.04% |
| 2.000.000 | 223 | +3.56% | +2.99% | -0.02% | -0.02% |
| 2.000.000 | 331 | +4.23% | +3.90% | -0.04% | -0.02% |

Leitura:

1. Remover `spoke` piora o modelo em todas as escalas.
2. Remover `dead_Q` tambem piora em todas as escalas.
3. Remover `load_Q` ou `collision_Q` melhora levemente o MAE nesta forma de binning.

Isso nao significa que `load_Q` e `collision_Q` nao carreguem informacao. O teste mostra apenas que, como bins finos no histograma, eles acrescentam ruido/sparsidade suficiente para nao compensar o ganho.

---

## 7. Componentes Isolados

Melhoria percentual contra baseline:

| N | Q | `dead_Q` isolado | `spoke` isolado | `load+collision` |
|---:|---:|---:|---:|---:|
| 500.000 | 223 | 7.51% | 0.22% | 4.86% |
| 500.000 | 331 | 8.94% | 0.22% | 6.24% |
| 1.000.000 | 223 | 6.61% | 0.58% | 4.37% |
| 1.000.000 | 331 | 8.47% | 0.58% | 5.38% |
| 2.000.000 | 223 | 6.45% | 1.09% | 4.62% |
| 2.000.000 | 331 | 7.66% | 1.09% | 5.13% |

`dead_Q` isolado e forte. `spoke` isolado e fraco, mas sua combinacao com `dead_Q` melhora o histograma. A leitura compativel com a teoria dos contadores e:

```text
dead_Q mede quantos spokes foram mortos no giro.
spoke identifica qual endereco residual esta sendo avaliado.
```

Sozinho, o spoke tem baixa informacao; combinado com a mortalidade parcial do giro, ele separa melhor os regimes locais de gap.

---

## 8. Conclusao C17

```text
VALIDACAO_C17_HISTOGRAMA_HIERARQUICO_OK
```

Resultado validado:

```text
histograma hierarquico(spoke, dead_Q) e mais estavel que histograma plano completo.
```

Forma recomendada para a proxima etapa:

```text
spoke + dead_Q com backoff hierarquico
```

`load_Q` e `collision_Q` devem voltar em C18 como features agregadas/continuas ou regularizadas, nao como refinamento de bin fino.

---

## 9. Proximo Passo

Criar C18:

```text
N = 5.000.000
Q = 223, 331
modelos = dead_Q linear, hist(spoke+dead_Q), hist hierarquico(spoke+dead_Q)
```

Objetivo: verificar se `Q=331` continua melhor que `Q=223` em escala maior sem usar o corte completo `sqrt(N)`.
