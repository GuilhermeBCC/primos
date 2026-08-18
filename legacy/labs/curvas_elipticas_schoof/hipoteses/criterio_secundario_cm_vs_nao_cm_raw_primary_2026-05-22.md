# Criterio Secundario CM vs Nao-CM no Protocolo Raw Primary

## Autor

Guilherme Farias Lima

## Status

Hipotese experimental pre-registrada

## Nivel de Rigor

R1

## Contexto

A matriz comparativa `raw_primary` mostrou que o criterio principal passa para `12528.a1`, `generic_3_5` e `secp256k1_cm`. Portanto, esse criterio nao deve ser usado como separador de curvas CM vs nao-CM. Ele permanece como controle operacional de estabilidade do pipeline.

Este pre-registro testa se diagnosticos secundarios ja impressos pelo mesmo output conseguem separar comportamento CM de nao-CM sem alterar observavel, sigmas, nulo, arch ou limiar do criterio principal.

## Hipotese

Se curvas CM introduzem uma estrutura aritmetica/resonante diferente no observavel `raw_logderivative`, entao elas devem apresentar contraste secundario maior que curvas nao-CM nos diagnosticos ja impressos: drift normalizado, inversao de sinal entre blocos baixos/altos e cauda de `max_abs_z`.

## Predicao

Ao executar `raw_primary` em `300k` com `10` janelas adaptativas e sigmas `{0.12,0.16,0.20,0.24,0.28}`:

1. O criterio principal deve continuar sendo reportado, mas nao sera usado como classificador CM/nao-CM.
2. Curvas CM devem satisfazer pelo menos 2 de 3 sinais secundarios.
3. Curvas nao-CM devem satisfazer no maximo 1 de 3 sinais secundarios.

## Curvas do teste

Curvas ja medidas:

- `generic_3_5`: controle nao-CM operacional.
- `secp256k1_cm`: controle CM j=0.

Curvas adicionais a medir:

- `cm_j1728`: `y^2=x^3-x`, controle CM j=1728.
- `generic_1_1`: `y^2=x^3+x+1`, controle nao-CM.
- `generic_2_3`: `y^2=x^3+2x+3`, controle nao-CM.

## Metricas Permitidas

Somente metricas ja impressas no output `raw_primary`:

- `drift_mu_LD`;
- `low_z`;
- `high_z`;
- `max_abs_z`;
- `rms_z`;
- `qcov`;
- status `PASS/FAIL` por sigma e `run`.

## Criterio Secundario Pre-Registrado

Para cada curva em `300k`, definir:

1. **Sinal D1 - drift forte:** `abs(drift_mu_LD) >= 10 * mediana(abs(drift_mu_LD))` dos controles nao-CM medidos em `300k`.
2. **Sinal D2 - inversao bloco baixo/alto:** `low_z` e `high_z` tem sinais opostos em pelo menos `3` dos `5` sigmas.
3. **Sinal D3 - cauda elevada:** `max_abs_z >= 1.50` em pelo menos `3` dos `5` sigmas.

Classificacao secundaria:

- **CM-contrastivo:** satisfaz pelo menos `2` dos `3` sinais.
- **Nao contrastivo:** satisfaz `0` ou `1` sinal.

## Criterio de Sucesso

A hipotese sera apoiada se:

- `secp256k1_cm` e `cm_j1728` forem `CM-contrastivo`;
- `generic_3_5`, `generic_1_1` e `generic_2_3` forem `Nao contrastivo`;
- o criterio principal `raw_primary` permanecer inalterado e for reportado separadamente.

## Criterio de Fracasso

A hipotese sera enfraquecida ou refutada se:

- qualquer curva nao-CM satisfizer `2` ou mais sinais secundarios; ou
- `cm_j1728` satisfizer menos de `2` sinais; ou
- a mediana nao-CM usada em D1 ficar instavel por ausencia de controles suficientes.

## Limites

Este teste nao prova uma caracterizacao teorica de CM. Ele avalia apenas se os diagnosticos secundarios ja impressos pelo pipeline separam este pequeno conjunto de curvas em `300k`.

## Red Team Previo

- Risco de overfitting: alto, porque D1-D3 foram inspirados pela diferenca observada em `secp256k1_cm`.
- Controle contra overfitting: exigir validacao em `cm_j1728` e em dois novos controles nao-CM.
- Risco de escala: medio, pois todos os novos controles usam `300k`.
- Risco de classificacao matematica: medio; as curvas genericas sao tratadas como controles nao-CM operacionais, nao como prova formal de ausencia de CM.
