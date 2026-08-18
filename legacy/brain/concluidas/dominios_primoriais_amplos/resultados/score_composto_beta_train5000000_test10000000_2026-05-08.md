# Score Composto Beta — Portais Primordiais

> Autoria da pesquisa: Guilherme Farias Lima.
> Validação: `../codigos/score_composto_beta.py`

---

## Escopo

- Treino: `[2, 5000000]`
- Teste: `[5000001, 10000000]`
- Universo de teste: compostos coprimos a `2310`, para permitir combinação entre `M=30`, `M=210` e `M=2310`.
- Score beta: média dos lifts disponíveis, calculados apenas no treino.

## Componentes treinados

| M | feature | min total | baseline treino | células com score |
|---:|---|---:|---:|---:|
| 30 | ordered | 2000 | 0.601033 | 64 |
| 210 | spf | 2000 | 0.672617 | 96 |
| 2310 | spf | 500 | 0.718725 | 294 |

## Cobertura

| medida | total | share semiprimo | cobertura vs universo comum |
|---|---:|---:|---:|
| universo comum | 722893 | 0.678486 | 1.000000 |
| score disponível | 722893 | 0.678486 | 1.000000 |
| score estrito 3/3 | 343797 | 0.452340 | 0.475585 |

## Histograma de componentes disponíveis

| componentes disponíveis | quantidade no teste |
|---:|---:|
| 1 | 242164 |
| 2 | 136932 |
| 3 | 343797 |

## Avaliação

| modo | baseline | top 10% | lift top | bottom 10% | lift bottom | spread |
|---|---:|---:|---:|---:|---:|---:|
| disponível | 0.678486 | 0.885162 | 0.206676 | 0.366380 | -0.312106 | 0.518782 |
| estrito 3/3 | 0.452340 | 0.543703 | 0.091363 | 0.364130 | -0.088210 | 0.179573 |
| controle M30 ordered | 0.678486 | 0.750453 | 0.071967 | 0.775227 | 0.096741 | -0.024774 |
| controle M210 spf | 0.563733 | 0.759034 | 0.195301 | 0.457131 | -0.106602 | 0.301903 |
| controle M2310 spf | 0.452340 | 0.576637 | 0.124297 | 0.365046 | -0.087293 | 0.211591 |

## Leitura

- O modo disponível mede utilidade prática quando nem todos os componentes têm chave treinada suficiente.
- O modo estrito mede o subconjunto em que os três domínios têm score simultâneo.
- O controle `M30 ordered` treinado no domínio coprimo a `30` não transferiu bem para o universo coprimo a `2310`; isso indica que o universo de treino precisa coincidir com o universo de aplicação.
- O score composto disponível superou os controles isolados nesta avaliação, mas deve permanecer `beta` até ser treinado e testado diretamente no universo comum.

## Próxima ação

Criar uma versão `beta_comum` treinada apenas em compostos coprimos a `2310`, comparando componentes isolados e combinação no mesmo universo de treino e teste.
