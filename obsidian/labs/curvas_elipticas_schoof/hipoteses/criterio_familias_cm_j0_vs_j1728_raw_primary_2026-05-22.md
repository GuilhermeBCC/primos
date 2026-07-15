# Criterio por Familias CM j=0 vs j=1728 no Raw Primary

## Autor

Guilherme Farias Lima

## Status

Hipotese experimental pre-registrada

## Nivel de Rigor

R1

## Contexto

O criterio secundario amplo "CM vs nao-CM" foi refutado porque `cm_j1728` nao reproduziu a assinatura secundaria de `secp256k1_cm`. A leitura mais conservadora e testar uma hipotese mais estreita: o sinal pode estar ligado a familia CM j=0, isto e, curvas da forma `y^2=x^3+B`, e nao a CM em geral.

## Hipotese

Se a assinatura observada em `secp256k1_cm` vem da estrutura cubica da familia CM j=0, entao outras curvas nao singulares `y^2=x^3+B` devem reproduzir a inversao `low_z/high_z` e a cauda elevada `max_abs_z`, enquanto curvas CM j=1728 da forma `y^2=x^3+Ax` nao precisam reproduzir esse padrao.

## Predicao

Ao executar `300k raw_primary` com o mesmo protocolo:

1. Curvas j=0 devem satisfazer o criterio secundario de familia.
2. Curvas j=1728 devem satisfazer no maximo um dos dois sinais de familia.
3. O criterio principal `raw_primary` sera reportado, mas nao usado como classificador de familia.

## Curvas

Curvas j=0:

- `secp256k1_cm`: `y^2=x^3+7` ja medida.
- `cm_j0_b1`: `y^2=x^3+1`.
- `cm_j0_b2`: `y^2=x^3+2`.

Curvas j=1728:

- `cm_j1728`: `y^2=x^3-x` ja medida.
- `cm_j1728_a1`: `y^2=x^3+x`.
- `cm_j1728_a2`: `y^2=x^3+2x`.

## Metricas Permitidas

Somente metricas ja impressas no output `raw_primary`:

- `low_z`;
- `high_z`;
- `max_abs_z`;
- `rms_z`;
- `qcov`;
- status `PASS/FAIL` por sigma e `run`;
- `drift_mu_LD` apenas como diagnostico, nao como criterio.

## Criterio Secundario de Familia

Para cada curva, calcular:

1. **F1 - inversao baixo/alto:** `low_z` e `high_z` tem sinais opostos em pelo menos `3` dos `5` sigmas.
2. **F2 - cauda elevada:** `max_abs_z >= 1.50` em pelo menos `3` dos `5` sigmas.

Classificacao:

- **j0-contrastivo:** F1 e F2 verdadeiros.
- **nao j0-contrastivo:** F1 ou F2 falso.

## Criterio de Sucesso

A hipotese sera apoiada se:

- `secp256k1_cm`, `cm_j0_b1` e `cm_j0_b2` forem `j0-contrastivo`;
- `cm_j1728`, `cm_j1728_a1` e `cm_j1728_a2` forem `nao j0-contrastivo`.

## Criterio de Fracasso

A hipotese sera enfraquecida ou refutada se:

- qualquer curva j=0 nova nao for `j0-contrastivo`; ou
- qualquer curva j=1728 for `j0-contrastivo`.

## Limites

Este teste nao prova uma classificacao teorica de familias CM. Ele testa apenas se a assinatura empirica de `secp256k1_cm` se reproduz em uma pequena familia de curvas j=0 sob o mesmo pipeline.

## Red Team Previo

- Risco de overfitting: medio/alto, pois F1 e F2 foram inspirados pelo caso `secp256k1_cm`.
- Controle contra overfitting: exigir reproducao em duas curvas j=0 novas e rejeicao em duas curvas j=1728 novas.
- Risco de isomorfismo modular: curvas com mesmo j podem ter twists que alteram sinais locais; se houver divergencia entre twists, pivotar para "twist/fator local" em vez de "familia j".
- Risco operacional: curvas novas nao tem ground truth LMFDB impresso no programa; tratar como validacao computacional exploratoria.
