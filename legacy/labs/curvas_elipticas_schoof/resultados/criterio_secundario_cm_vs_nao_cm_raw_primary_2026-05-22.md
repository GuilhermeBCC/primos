# Resultado do Criterio Secundario CM vs Nao-CM

## Autor

Guilherme Farias Lima

## Status

Resultado experimental R1: refutado como separador geral CM vs nao-CM neste conjunto

## Nivel de Rigor

R1

## Pre-Registro

- Arquivo: `obsidian/labs/curvas_elipticas_schoof/hipoteses/criterio_secundario_cm_vs_nao_cm_raw_primary_2026-05-22.md`
- Observavel principal preservado: `raw_logderivative`
- Modo: `raw_primary`
- Escala: `MAX_P=300000`
- Janelas: `10` adaptativas
- Sigmas: `{0.12,0.16,0.20,0.24,0.28}`
- Nulo: `20` controles Sato-Tate deterministicos
- Arch: `none`

## Implementacao

Foram adicionados perfis ao motor, sem alterar o bloco `raw_primary`:

- `cm_j1728`: `y^2=x^3-x`
- `generic_1_1`: `y^2=x^3+x+1`
- `generic_2_3`: `y^2=x^3+2x+3`

Como `cm_j1728` atingiu diretamente o criterio de fracasso pre-registrado, `generic_2_3` nao foi executada nesta rodada. A decisao sobre a hipotese geral ja estava determinada por `cm_j1728`.

## Comandos Executados

```txt
g++.exe -O2 -std=c++17 obsidian/labs/curvas_elipticas_schoof/codigo/m2_schoof.cpp -o obsidian/labs/curvas_elipticas_schoof/codigo/m2_schoof_validation.exe
cmd.exe /C C:/Users/guilh/projects/javascript/primos/obsidian/labs/curvas_elipticas_schoof/codigo/m2_schoof_validation.exe cm_j1728 300000 300000 10 raw_primary
cmd.exe /C C:/Users/guilh/projects/javascript/primos/obsidian/labs/curvas_elipticas_schoof/codigo/m2_schoof_validation.exe generic_1_1 300000 300000 10 raw_primary
```

## Outputs

- `resultados/m2_cm_j1728_300k_raw_primary_output_2026-05-22.txt`
- `resultados/m2_generic_1_1_300k_raw_primary_output_2026-05-22.txt`
- Outputs ja existentes usados na comparacao:
  - `resultados/m2_generic_3_5_300k_raw_primary_output_2026-05-21.txt`
  - `resultados/m2_secp256k1_cm_300k_raw_primary_output_2026-05-22.txt`

## Resultado Principal Raw Primary

| Curva | Classe operacional | Primos | S2 | LD_norm | drift_mu_LD | criterio principal |
|---|---:|---:|---:|---:|---:|---:|
| `generic_3_5` | nao-CM | 25997 | 22.66 | 12.30 | 0.00047332 | PASS, run=5 |
| `generic_1_1` | nao-CM | 25997 | -37.19 | -745.86 | -0.02869033 | PASS, run=5 |
| `secp256k1_cm` | CM j=0 | 25997 | 250.11 | 2524.84 | 0.09712043 | PASS, run=4 |
| `cm_j1728` | CM j=1728 | 25997 | 77.60 | 320.55 | 0.01233041 | FAIL, run=0 |

O criterio principal continua sendo reportado apenas como controle operacional. Ele nao foi usado como classificador CM/nao-CM.

## Aplicacao do Criterio Secundario

Mediana nao-CM de `abs(drift_mu_LD)` usando `generic_3_5` e `generic_1_1`:

```txt
median_non_cm = median(0.00047332, 0.02869033) = 0.014581825
D1_threshold = 10 * median_non_cm = 0.14581825
```

| Curva | abs(drift_mu_LD) | D1 drift forte | D2 sinais opostos low/high | D3 max_abs_z>=1.50 | Sinais | Classificacao secundaria |
|---|---:|---:|---:|---:|---:|---:|
| `generic_3_5` | 0.00047332 | nao | 0/5 | 0/5 | 0/3 | Nao contrastivo |
| `generic_1_1` | 0.02869033 | nao | 0/5 | 0/5 | 0/3 | Nao contrastivo |
| `secp256k1_cm` | 0.09712043 | nao | 5/5 | 4/5 | 2/3 | CM-contrastivo |
| `cm_j1728` | 0.01233041 | nao | 0/5 | 0/5 | 0/3 | Nao contrastivo |

## Decisao

A hipotese pre-registrada foi refutada como separador geral CM vs nao-CM neste conjunto, porque `cm_j1728`, uma curva CM j=1728, satisfez `0/3` sinais secundarios. O resultado de `secp256k1_cm` permanece interessante, mas deve ser reclassificado como assinatura especifica ou subtipo de comportamento CM/resonante, nao como criterio geral de CM.

## Anomalias

1. `cm_j1728` falhou o criterio principal por `qcov` baixo em todos os sigmas (`0.50` a `0.60`), apesar de `rms_z` ficar proximo de `1.0`.
2. `secp256k1_cm` passou o criterio principal, mas teve a assinatura secundaria mais extrema: inversao `low_z/high_z` em todos os sigmas e `max_abs_z >= 1.50` em `4/5` sigmas.
3. `generic_1_1` teve `drift_mu_LD` maior que `cm_j1728` em modulo, embora nao apresentasse inversao de blocos nem cauda elevada.

## Red Team

**Possivel contraexemplo:** `cm_j1728` e contraexemplo ao criterio "CM implica contraste secundario".

**Risco de artefato:** Medio. As curvas adicionais nao possuem ground truth externo impresso como `12528.a1`; a verificacao e operacional via consistencia do motor e caches.

**Risco de benchmark injusto:** Baixo para comparacao estatistica, pois o mesmo protocolo foi usado. Alto para custo de runtime, pois `generic_1_1` levou `660.2s` sem cache.

**Metrica mede o avanco real?** Parcial. Ela mede contraste empirico no output, mas nao uma propriedade teorica de CM.

**Explicacao alternativa:** O sinal de `secp256k1_cm` pode estar ligado especificamente ao caso j=0 / `B=7` / estrutura de residuos cubicos, e nao a CM em geral.

**Conclusao:** Refutar o criterio geral CM vs nao-CM. Pivotar para uma hipotese mais estreita: separar familias CM j=0 vs j=1728 ou estudar assinatura de residuos cubicos no observavel `raw_logderivative`.

## Proximo Passo

Pre-registrar uma nova hipotese R1 mais estreita:

> Se o contraste de `secp256k1_cm` vem da familia CM j=0, entao outras curvas `y^2=x^3+B` nao singulares devem reproduzir a inversao `low_z/high_z` e a cauda elevada, enquanto `y^2=x^3+Ax` da familia j=1728 nao precisa reproduzir esse padrao.

Teste minimo: adicionar `cm_j0_b1`, `cm_j0_b2`, `cm_j1728_a1`, `cm_j1728_a2` e rodar `300k raw_primary` com o mesmo output.
