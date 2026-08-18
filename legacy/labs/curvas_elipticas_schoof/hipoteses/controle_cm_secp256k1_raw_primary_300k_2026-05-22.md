# Pre-Registro — Controle CM secp256k1 Raw Primary 300k

## Autor

Guilherme Farias Lima

## Status

Pre-registro de controle contrastivo CM

## Nivel de Rigor

R1

## Hipotese

Se o protocolo `raw_logderivative + nulo Sato-Tate calibrado` e sensivel a
uma curva com multiplicacao complexa/resonancia, entao `secp256k1_cm` pode
apresentar comportamento diferente dos controles nao-CM sob o mesmo criterio.

## Curva Controle

```txt
id: secp256k1_cm
equacao: y^2 = x^3 + 7
papel: controle CM / Eisenstein resonance baseline
```

## Parametros Fixos

```txt
MAX_P: 300000
janelas: 10 adaptive
sigmas: {0.12,0.16,0.20,0.24,0.28}
nulos: 20 controles Sato-Tate deterministicos pareados por janela/sigma
observavel: raw_logderivative
arch: none
modo: raw_primary
criterio: PASS em >=3 sigmas consecutivos com rms_z em [0.70,1.30] e qcov >= 0.70
```

## Criterio de Sucesso do Controle

O controle e considerado informativo se a execucao conclui, salva output
completo e classifica `PASS` ou `FAIL` pelo mesmo criterio usado em
`12528.a1` e `generic_3_5`.

## Interpretacao Pre-Registrada

- Se passar: o protocolo tambem considera a curva CM consistente com o nulo
  pareado nesta metrica; isso reforca que o criterio mede consistencia
  estatistica, nao exclusividade espectral.
- Se falhar: a curva CM oferece contraste real e fortalece a utilidade do
  protocolo para separar classes de curvas.
- Em ambos os casos: nao alterar limiar, sigmas, nulo, arch ou observavel apos
  o resultado.

## Limite

Este teste nao substitui uma analise teorica da distribuicao CM. Ele e um
controle computacional de contraste.
