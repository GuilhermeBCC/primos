# Validacao da Contribuicao Tecnica — Quadrado e Primo

> Autoria da pesquisa: Guilherme Farias Lima.
> Validacao: `../codigos/validar_contribuicao_codex_quadrado_primo.py`

## Protocolo

- Limite: `2000000`.
- Corte de estabilidade: `24000`.
- Janela: `250000`.

## Fundo squarefree

| universo | elegiveis | squarefree | densidade medida | densidade esperada | erro abs |
|---|---:|---:|---:|---:|---:|
| todos | 1976000 | 1201285 | 0.607937753 | 0.607927102 | 0.000010651 |
| U30 | 526934 | 500537 | 0.949904542 | 0.949886097 | 0.000018445 |
| U210 | 451657 | 437963 | 0.969680532 | 0.969675390 | 0.000005142 |
| U2310 | 410598 | 401464 | 0.977754397 | 0.977756019 | 0.000001621 |

## Estabilidade dos dominios intrinsecos

| dominio | celulas | TV pre primo vs squarefree | TV media pos | TV max pos | razao pre/pos |
|---|---:|---:|---:|---:|---:|
| `Q30` | 2 | 0.001370 | 0.001012 | 0.002205 | 1.35 |
| `Q210` | 6 | 0.002722 | 0.002675 | 0.005225 | 1.02 |
| `Q2310` | 30 | 0.011850 | 0.008272 | 0.010315 | 1.43 |
| `U210` | 48 | 0.021200 | 0.010098 | 0.011169 | 2.10 |

## Resultado

A densidade squarefree medida acompanha `6/pi^2` e suas versoes condicionadas por rodas primoriais.
A faixa pre-24000 segue mais instavel que as janelas posteriores nos dominios testados.
Esta validacao sustenta a tese de que `pi^2/6` atua como normalizador do fundo squarefree, nao como seletor direto de primos.
