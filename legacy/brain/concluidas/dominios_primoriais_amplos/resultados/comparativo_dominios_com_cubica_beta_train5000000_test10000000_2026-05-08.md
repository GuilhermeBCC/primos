# Comparativo Beta — Domínios com Elevação Cúbica

> Autoria da pesquisa: Guilherme Farias Lima.
> Validação: `../codigos/comparativo_dominios_com_cubica_beta.py`

---

## Escopo

- Treino: `[2, 5000000]`, restrito a compostos coprimos a `2310`.
- Teste: `[5000001, 10000000]`, restrito a compostos coprimos a `2310`.
- Domínios comparados: roda × SPF, quadrático × SPF, cúbico × SPF e produto/SPF.
- Linha-base do treino comum: `0.718725` em `690453` compostos.
- Linha-base do teste comum: `0.678486` em `722893` compostos.

## Células treinadas

| domínio | min total | células com score |
|---|---:|---:|
| M30 roda_spf | 500 | 64 |
| M30 quadratico_spf | 500 | 16 |
| M30 cubico_spf | 500 | 64 |
| M30 produto | 500 | 64 |
| M210 roda_spf | 500 | 293 |
| M210 quadratico_spf | 500 | 274 |
| M210 cubico_spf | 500 | 385 |
| M210 produto | 250 | 721 |
| M2310 roda_spf | 100 | 1079 |
| M2310 quadratico_spf | 250 | 512 |
| M2310 cubico_spf | 250 | 480 |
| M2310 produto | 50 | 2879 |

## Resultado individual

| domínio | cobertura | baseline coberta | top 10% | lift top | bottom 10% | lift bottom | spread |
|---|---:|---:|---:|---:|---:|---:|---:|
| M210 quadratico_spf | 0.989138 | 0.674956 | 0.990474 | 0.315519 | 0.410829 | -0.264127 | 0.579646 |
| M210 cubico_spf | 0.793333 | 0.606101 | 0.862782 | 0.256681 | 0.410896 | -0.195205 | 0.451886 |
| M210 produto | 0.660055 | 0.560320 | 0.757680 | 0.197360 | 0.410815 | -0.149505 | 0.346865 |
| M2310 quadratico_spf | 0.581238 | 0.487749 | 0.670194 | 0.182445 | 0.365454 | -0.122295 | 0.304740 |
| M30 quadratico_spf | 1.000000 | 0.678486 | 0.794023 | 0.115537 | 0.560196 | -0.118290 | 0.233827 |
| M30 roda_spf | 1.000000 | 0.678486 | 0.793806 | 0.115320 | 0.560463 | -0.118023 | 0.233343 |
| M30 cubico_spf | 1.000000 | 0.678486 | 0.793806 | 0.115320 | 0.560463 | -0.118023 | 0.233343 |
| M30 produto | 1.000000 | 0.678486 | 0.793806 | 0.115320 | 0.560463 | -0.118023 | 0.233343 |
| M210 roda_spf | 0.430266 | 0.487741 | 0.583404 | 0.095663 | 0.411203 | -0.076538 | 0.172201 |
| M2310 produto | 0.380926 | 0.424565 | 0.495778 | 0.071213 | 0.379566 | -0.044999 | 0.116211 |
| M2310 cubico_spf | 0.254325 | 0.392603 | 0.422414 | 0.029812 | 0.369250 | -0.023352 | 0.053164 |
| M2310 roda_spf | 0.204790 | 0.383238 | 0.405935 | 0.022696 | 0.381002 | -0.002236 | 0.024933 |

## Combinações

| combinação | cobertura | baseline coberta | top 10% | lift top | bottom 10% | lift bottom | spread |
|---|---:|---:|---:|---:|---:|---:|---:|
| todos os domínios disponíveis | 1.000000 | 0.678486 | 0.894246 | 0.215759 | 0.365067 | -0.313420 | 0.529179 |
| seleção beta cúbica | 1.000000 | 0.678486 | 0.858519 | 0.180033 | 0.364510 | -0.313976 | 0.494009 |

## Histograma de scores disponíveis

| quantidade de domínios com score | compostos no teste |
|---:|---:|
| 4 | 7852 |
| 5 | 141546 |
| 6 | 78757 |
| 7 | 58457 |
| 8 | 158942 |
| 9 | 1970 |
| 10 | 91519 |
| 11 | 35809 |
| 12 | 148041 |

## Leitura

- A comparação mede os domínios no mesmo universo comum, então os spreads são comparáveis entre si.
- Se `cubico_spf` superar `quadratico_spf` no mesmo módulo, a Elevação Cúbica adiciona uma organização melhor para esse módulo.
- Se `produto` superar as elevações, o sinal principal ainda está no par SPF/cofactor, e a elevação entra como camada auxiliar.
- A seleção beta cúbica usa apenas `M30 cubico_spf`, `M210 cubico_spf`, `M210 produto` e `M2310 cubico_spf`; ela deve ser tratada como experimento, não como versão final.

## Próxima ação

Rodar k-fold temporal para confirmar se os melhores domínios do comparativo mantêm ordem em múltiplas janelas.
