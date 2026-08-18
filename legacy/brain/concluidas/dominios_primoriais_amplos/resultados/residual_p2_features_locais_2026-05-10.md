# Residual Corrigido p2 com Features Locais

> Autoria da pesquisa: Guilherme Farias Lima, cientista da computacao formado pela Universidade Federal do Para.
> Assistencia tecnica: Codex, organizando validacao computacional e documentacao.
> Validacao: `../codigos/testar_residual_p2_features_locais.py`

---

## Protocolo

- Dominio: `Q2310`.
- Limite: `30000000`.
- Corte: `24000`.
- Sub-bloco: `300000`.
- Sub-blocos: `100`.
- Classes quadraticas: `30`.
- Hiperplanos parciais: primos `q` com `11 < q <= 223`.
- Alvo: vetor `residual_corrigido_p2` por sub-bloco.
- Comparacao: baseline sem condicionamento, `densidade_local` isolada e features locais.
- Validacao: holdout temporal 70/30 e k-fold por 5 blocos contiguos.

## Features medidas

| feature | min | media | max |
|---|---:|---:|---:|
| `gap_anterior` | 11.880480 | 16.225365 | 17.246105 |
| `gap_posterior` | 11.881114 | 16.225367 | 17.246565 |
| `gap_medio_subbloco` | 11.880634 | 16.224818 | 17.245602 |
| `load_Q` | 330.748092 | 331.748875 | 331.862595 |
| `dead_Q` | 239.954198 | 241.456744 | 252.007634 |
| `collision_Q` | 78.740458 | 90.292132 | 91.740458 |
| `carry_Q2310` | 0.005148 | 0.007024 | 0.007466 |
| `prime_density` | 0.279052 | 0.297828 | 0.405072 |

## Holdout temporal 70/30

| modelo | features | baseline dist | modelo dist | ganho dist | cos medio | amp alvo | alpha |
|---|---|---:|---:|---:|---:|---:|---:|
| `densidade_local` | `prime_density` | 0.016314 | 0.016393 | -0.48% | -0.063744 | 0.016259 | -0.154945 |
| `gaps` | `gap_anterior, gap_posterior, gap_medio_subbloco` | 0.016314 | 0.016811 | -3.04% | -0.051802 | 0.016259 | -0.154945 |
| `hiperplanos` | `load_Q, dead_Q, collision_Q` | 0.016314 | 0.016430 | -0.71% | -0.059698 | 0.016259 | -0.154945 |
| `carry` | `carry_Q2310` | 0.016314 | 0.016401 | -0.53% | -0.062303 | 0.016259 | -0.154945 |
| `gaps_hiperplanos` | `gap_anterior, gap_posterior, gap_medio_subbloco, load_Q, dead_Q, collision_Q` | 0.016314 | 0.016953 | -3.91% | -0.065371 | 0.016259 | -0.154945 |
| `features_completas` | `gap_anterior, gap_posterior, gap_medio_subbloco, load_Q, dead_Q, collision_Q, carry_Q2310` | 0.016314 | 0.016984 | -4.10% | -0.047990 | 0.016259 | -0.154945 |

## K-fold por blocos

| modelo | baseline dist | modelo dist | ganho dist medio | cos medio | amp alvo | alpha medio |
|---|---:|---:|---:|---:|---:|---:|
| `densidade_local` | 0.015063 | 0.015463 | -2.91% | -0.068848 | 0.014997 | -0.087135 |
| `gaps` | 0.015063 | 0.015584 | -3.66% | -0.032923 | 0.014997 | -0.087135 |
| `hiperplanos` | 0.015063 | 0.015464 | -2.87% | -0.057833 | 0.014997 | -0.087135 |
| `carry` | 0.015063 | 0.015401 | -2.45% | -0.068436 | 0.014997 | -0.087135 |
| `gaps_hiperplanos` | 0.015063 | 0.018871 | -27.76% | -0.043081 | 0.014997 | -0.087135 |
| `features_completas` | 0.015063 | 0.018957 | -28.36% | -0.032941 | 0.014997 | -0.087135 |

## Comparacao contra controle anterior

Controle anterior por tercis de densidade local em `Q2310`:

```text
cos condicionado = 0.107385
dist condicionada = 0.015560
```

Nesta validacao, a comparacao principal e feita por reducao de distancia preditiva do vetor residual:

```text
densidade_local:    ganho = -2.91% ; cos = -0.068848
features_completas: ganho = -28.36% ; cos = -0.032941
```

## Leitura computacional

- Melhor modelo por k-fold: `carry` com distancia `0.015401` e ganho `-2.45%`.
- Densidade local isolada teve ganho `-2.91%`.
- Features completas tiveram ganho `-28.36%`.
- As features locais nao superaram a densidade local isolada neste desenho experimental.
- Se o ganho vier principalmente de `hiperplanos` ou `gaps_hiperplanos`, o residual restante deve ser tratado como geometria local do crivo, nao como efeito escalar de densidade.

## Conclusao operacional

Nenhum condicionador testado reduziu a distancia de modo consistente. O proximo teste deve mudar a escala ou trocar a representacao do alvo.
