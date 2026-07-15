# Residual p2 com Features Locais Beta

> Autoria da pesquisa: Guilherme Farias Lima, cientista da computacao formado pela Universidade Federal do Para.  
> Assistencia tecnica: Codex, organizando validacao computacional e documentacao.  
> Status: teste beta  
> Data: `2026-05-10`

---

## Validacao computacional

Arquivo de validacao:

```text
../../codigos/testar_residual_p2_features_locais.py
```

Relatorio gerado:

```text
../../resultados/residual_p2_features_locais_2026-05-10.md
```

Comando:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/testar_residual_p2_features_locais.py
```

Status:

```text
Passou e gerou relatorio.
```

---

## Objetivo

Testar se o residual corrigido p2 em `Q2310` fica mais explicavel quando condicionado por:

```text
gap_anterior;
gap_posterior;
gap_medio_subbloco;
load_Q;
dead_Q;
collision_Q;
carry_Q2310.
```

O controle de comparacao foi a `densidade_local` de primos, que ja havia sido testada na frente anterior.

---

## Protocolo

| item | valor |
|---|---:|
| dominio | `Q2310` |
| limite | `30.000.000` |
| corte | `24.000` |
| sub-bloco | `300.000` |
| sub-blocos | `100` |
| classes quadraticas | `30` |
| hiperplanos parciais | `11 < q <= 223` |
| validacao | holdout temporal 70/30 e k-fold por 5 blocos |

O alvo foi o vetor:

```text
residual_corrigido_p2(subbloco, classe Q2310)
```

Cada modelo tentou prever esse vetor a partir das features locais.

---

## Resultado central

### Holdout temporal 70/30

| modelo | dist modelo | ganho contra baseline | cos medio |
|---|---:|---:|---:|
| `densidade_local` | 0.016393 | -0.48% | -0.063744 |
| `gaps` | 0.016811 | -3.04% | -0.051802 |
| `hiperplanos` | 0.016430 | -0.71% | -0.059698 |
| `carry` | 0.016401 | -0.53% | -0.062303 |
| `gaps_hiperplanos` | 0.016953 | -3.91% | -0.065371 |
| `features_completas` | 0.016984 | -4.10% | -0.047990 |

### K-fold por blocos

| modelo | dist modelo | ganho medio contra baseline | cos medio |
|---|---:|---:|---:|
| `densidade_local` | 0.015463 | -2.91% | -0.068848 |
| `gaps` | 0.015584 | -3.66% | -0.032923 |
| `hiperplanos` | 0.015464 | -2.87% | -0.057833 |
| `carry` | 0.015401 | -2.45% | -0.068436 |
| `gaps_hiperplanos` | 0.018871 | -27.76% | -0.043081 |
| `features_completas` | 0.018957 | -28.36% | -0.032941 |

---

## Leitura

O teste nao confirmou que essas features agregadas por sub-bloco explicam o residual restante.

O melhor modelo no k-fold foi `carry`, mas ainda perdeu contra o baseline sem condicionamento:

```text
baseline dist = 0.015063
carry dist    = 0.015401
ganho         = -2.45%
```

As features completas tiveram piora forte:

```text
features_completas dist = 0.018957
ganho                    = -28.36%
```

Isso indica que a forma atual de agregacao:

```text
media por sub-bloco de 300.000
```

provavelmente comprime o sinal que se queria medir.

---

## Comparacao com o controle anterior

O controle anterior por tercis de densidade local em `Q2310` tinha:

```text
cos condicionado = 0.107385
dist condicionada = 0.015560
```

No teste preditivo por blocos, a densidade local isolada tambem nao reduziu distancia:

```text
ganho k-fold = -2.91%
```

Logo, o problema nao foi apenas a escolha das novas features. O proprio formato:

```text
sub-bloco -> vetor residual agregado
```

parece fraco para capturar a micro-assinatura do residual.

---

## Decisao

Nao promover este condicionamento por media de sub-bloco como explicacao do residual.

Manter a hipotese de gaps + hiperplanos + carries, mas mudar a representacao do teste:

```text
de sub-bloco agregado
para celula local / giro / transicao entre classes.
```

---

## Proxima validacao recomendada

Testar o residual em granularidade mais fina:

```text
(subbloco, classe Q2310)
```

ou:

```text
(giro Q2310, classe quadratica, estado parcial de hiperplanos)
```

Em vez de usar a media do sub-bloco, cada classe deve receber features locais proprias:

```text
dead_Q_por_classe;
load_Q_por_classe;
collision_Q_por_classe;
gap_estado_da_classe;
transicao_Q2310_anterior -> atual;
carry_de_entrada;
carry_de_saida.
```

Essa mudanca preserva mais informacao local e evita que classes diferentes sejam misturadas na mesma media.

---

## Conclusao

O teste beta foi util como filtro: ele mostra que o residual restante nao foi explicado por features locais agregadas em bloco.

A direcao mais forte agora e descer a granularidade para classe/giro, porque o residual parece depender da geometria local do crivo, nao da media global do bloco.
