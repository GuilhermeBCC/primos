# Score Composto Beta Comum — Portais Primordiais

> Autoria da pesquisa: Guilherme Farias Lima.
> Validação: `../codigos/score_composto_beta_comum.py`

---

## Escopo

- Treino: `[2, 5000000]`, restrito a compostos coprimos a `2310`.
- Teste: `[5000001, 10000000]`, restrito a compostos coprimos a `2310`.
- Todos os componentes são treinados no mesmo universo comum.
- Linha-base do treino comum: `0.718725`

## Componentes

| M | feature | min total | células com score |
|---:|---|---:|---:|
| 30 | ordered | 500 | 64 |
| 210 | spf | 500 | 274 |
| 2310 | spf | 500 | 294 |

## Cobertura por quantidade de componentes

| componentes disponíveis | quantidade no teste |
|---:|---:|
| 1 | 7852 |
| 2 | 371244 |
| 3 | 343797 |

## Avaliação

| modo | total | cobertura | baseline teste | top 10% | lift top | bottom 10% | lift bottom | spread |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| universo comum | 722893 | 1.000000 | 0.678486 | - | - | - | - | - |
| combo disponível | 722893 | 1.000000 | 0.678486 | 0.951204 | 0.272718 | 0.363643 | -0.314843 | 0.587561 |
| combo estrito 3/3 | 343797 | 0.475585 | 0.452340 | 0.560854 | 0.108514 | 0.364130 | -0.088210 | 0.196724 |
| controle M30 ordered | 722893 | 1.000000 | 0.678486 | 0.793806 | 0.115320 | 0.560463 | -0.118023 | 0.233343 |
| controle M210 spf | 715041 | 0.989138 | 0.674956 | 0.990474 | 0.315519 | 0.410829 | -0.264127 | 0.579646 |
| controle M2310 spf | 343797 | 0.475585 | 0.452340 | 0.576637 | 0.124297 | 0.365046 | -0.087293 | 0.211591 |

## Leitura

- Esta versão remove a diferença de universo entre treino e teste dos componentes.
- Se o combo disponível superar os controles de maior spread, a combinação adiciona informação; se não superar, o melhor controle isolado deve ser preferido.
- O modo estrito deve ser lido junto com a cobertura, pois exige presença simultânea dos três scores.
