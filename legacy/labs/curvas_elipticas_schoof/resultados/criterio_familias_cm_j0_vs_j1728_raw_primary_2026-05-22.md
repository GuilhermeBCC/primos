# Resultado do Criterio por Familias CM j=0 vs j=1728

## Autor

Guilherme Farias Lima

## Status

Resultado experimental R1: refutado como separador por familia j=0 vs j=1728

## Nivel de Rigor

R1

## Pre-Registro

- Arquivo: `obsidian/labs/curvas_elipticas_schoof/hipoteses/criterio_familias_cm_j0_vs_j1728_raw_primary_2026-05-22.md`
- Observavel: `raw_logderivative`
- Modo: `raw_primary`
- Escala: `MAX_P=300000`
- Janelas: `10` adaptativas
- Sigmas: `{0.12,0.16,0.20,0.24,0.28}`
- Nulo: `20` controles Sato-Tate deterministicos
- Arch: `none`

## Implementacao

Foram adicionados ao motor:

- `cm_j0_b1`: `y^2=x^3+1`
- `cm_j0_b2`: `y^2=x^3+2`
- `cm_j1728_a1`: `y^2=x^3+x`
- `cm_j1728_a2`: `y^2=x^3+2x`

Executadas as curvas j=0 novas. Como ambas falharam o criterio secundario de familia e o pre-registro define que qualquer curva j=0 nova nao contrastiva enfraquece/refuta a hipotese, as curvas j=1728 adicionais nao foram executadas nesta rodada.

## Outputs

- `resultados/m2_cm_j0_b1_300k_raw_primary_output_2026-05-22.txt`
- `resultados/m2_cm_j0_b2_300k_raw_primary_output_2026-05-22.txt`
- Output ja existente usado:
  - `resultados/m2_secp256k1_cm_300k_raw_primary_output_2026-05-22.txt`
  - `resultados/m2_cm_j1728_300k_raw_primary_output_2026-05-22.txt`

## Resultado Principal Raw Primary

| Curva | Familia | Primos | S2 | LD_norm | drift_mu_LD | criterio principal |
|---|---:|---:|---:|---:|---:|---:|
| `secp256k1_cm` | j=0, B=7 | 25997 | 250.11 | 2524.84 | 0.09712043 | PASS, run=4 |
| `cm_j0_b1` | j=0, B=1 | 25997 | 63.10 | 166.99 | 0.00642328 | FAIL, run=0 |
| `cm_j0_b2` | j=0, B=2 | 25997 | -42.72 | -913.03 | -0.03512070 | PASS, run=4 |
| `cm_j1728` | j=1728, A=-1 | 25997 | 77.60 | 320.55 | 0.01233041 | FAIL, run=0 |

O criterio principal continuou sendo reportado apenas como controle operacional. Ele nao foi usado como classificador de familia.

## Tabelas por Sigma

### secp256k1_cm

| sigma | rms_z | max_abs_z | qcov | low_z | high_z | pass |
|---:|---:|---:|---:|---:|---:|---:|
| 0.12 | 0.8628 | 1.7745 | 0.8000 | +0.026 | -0.049 | PASS |
| 0.16 | 0.7781 | 1.4686 | 0.8000 | -0.136 | +0.039 | PASS |
| 0.20 | 0.7422 | 1.5246 | 0.9000 | -0.278 | +0.102 | PASS |
| 0.24 | 0.7232 | 1.5366 | 1.0000 | -0.382 | +0.147 | PASS |
| 0.28 | 0.6974 | 1.5346 | 0.9000 | -0.452 | +0.182 | FAIL |

### cm_j0_b1

| sigma | rms_z | max_abs_z | qcov | low_z | high_z | pass |
|---:|---:|---:|---:|---:|---:|---:|
| 0.12 | 1.0215 | 1.4049 | 0.5000 | -0.939 | -1.075 | FAIL |
| 0.16 | 1.0163 | 1.2464 | 0.4000 | -0.942 | -1.069 | FAIL |
| 0.20 | 1.0170 | 1.2451 | 0.5000 | -0.919 | -1.090 | FAIL |
| 0.24 | 1.0177 | 1.3221 | 0.4000 | -0.890 | -1.113 | FAIL |
| 0.28 | 1.0149 | 1.3689 | 0.6000 | -0.861 | -1.127 | FAIL |

### cm_j0_b2

| sigma | rms_z | max_abs_z | qcov | low_z | high_z | pass |
|---:|---:|---:|---:|---:|---:|---:|
| 0.12 | 0.6951 | 1.1793 | 1.0000 | -0.485 | -0.371 | FAIL |
| 0.16 | 0.7026 | 1.0553 | 1.0000 | -0.462 | -0.462 | PASS |
| 0.20 | 0.7151 | 0.9960 | 1.0000 | -0.443 | -0.553 | PASS |
| 0.24 | 0.7211 | 0.9577 | 1.0000 | -0.423 | -0.621 | PASS |
| 0.28 | 0.7214 | 0.9302 | 1.0000 | -0.405 | -0.671 | PASS |

### cm_j1728

| sigma | rms_z | max_abs_z | qcov | low_z | high_z | pass |
|---:|---:|---:|---:|---:|---:|---:|
| 0.12 | 1.0321 | 1.2348 | 0.6000 | -0.972 | -1.070 | FAIL |
| 0.16 | 1.0090 | 1.2570 | 0.6000 | -0.964 | -1.034 | FAIL |
| 0.20 | 1.0073 | 1.3579 | 0.6000 | -0.932 | -1.057 | FAIL |
| 0.24 | 1.0107 | 1.4250 | 0.5000 | -0.898 | -1.089 | FAIL |
| 0.28 | 1.0117 | 1.4199 | 0.6000 | -0.870 | -1.110 | FAIL |

## Aplicacao do Criterio de Familia

F1: `low_z` e `high_z` com sinais opostos em pelo menos `3/5` sigmas.

F2: `max_abs_z >= 1.50` em pelo menos `3/5` sigmas.

| Curva | Familia | F1 inversao | F2 cauda | Classificacao |
|---|---:|---:|---:|---:|
| `secp256k1_cm` | j=0, B=7 | 5/5 | 4/5 | j0-contrastivo |
| `cm_j0_b1` | j=0, B=1 | 0/5 | 0/5 | nao j0-contrastivo |
| `cm_j0_b2` | j=0, B=2 | 0/5 | 0/5 | nao j0-contrastivo |
| `cm_j1728` | j=1728, A=-1 | 0/5 | 0/5 | nao j0-contrastivo |

## Decisao

A hipotese "familia j=0 implica assinatura de `secp256k1_cm`" foi refutada neste conjunto. Duas curvas j=0 novas, `cm_j0_b1` e `cm_j0_b2`, nao reproduziram a inversao `low_z/high_z` nem a cauda elevada `max_abs_z`.

O resultado de `secp256k1_cm` permanece uma anomalia empirica relevante, mas nao deve ser atribuido ao valor `j=0` isoladamente.

## Anomalias

1. `secp256k1_cm` continua sendo o unico caso com inversao baixo/alto persistente.
2. `cm_j0_b1` se parece mais com `cm_j1728` do que com `secp256k1_cm`: ambos tem `low_z` e `high_z` negativos em todos os sigmas e falham o criterio principal por `qcov` baixo.
3. `cm_j0_b2` passa o criterio principal com `qcov=1.0000` em todos os sigmas, mas tem cauda menor que os demais (`max_abs_z` cai de `1.1793` para `0.9302`).

## Red Team

**Possivel contraexemplo:** `cm_j0_b1` e `cm_j0_b2` sao contraexemplos diretos ao criterio de familia j=0.

**Risco de artefato:** Medio. O motor de Schoof foi usado igualmente, mas os novos perfis nao tem ground truth externo impresso no programa.

**Risco de benchmark injusto:** Baixo para a comparacao de output; o protocolo foi identico.

**Metrica mede o avanco real?** Parcial. Ela detecta a anomalia de `secp256k1_cm`, mas nao explica sua causa.

**Explicacao alternativa:** A assinatura pode depender do twist especifico, do valor `B=7`, de classes residuais modulo primos, ou de fatores locais ocultos na amostra, nao apenas do j-invariante.

**Conclusao:** Refutar a hipotese por familia j. Pivotar para um teste por twists/residuos locais dentro de `y^2=x^3+B`.

## Proximo Passo

Pre-registrar uma auditoria da familia `y^2=x^3+B` variando `B` em uma lista pequena e fixa, por exemplo `{1,2,3,5,6,7,10,11}`, e correlacionar a assinatura com propriedades residuais de `B` sem alterar o criterio depois do resultado.
