# Pre-Registro — Controle Externo generic_3_5 Raw Primary 300k

## Autor

Guilherme Farias Lima

## Status

Pre-registro de controle externo

## Nivel de Rigor

R1

## Hipotese

Se o protocolo `raw_logderivative + nulo Sato-Tate calibrado` e uma ferramenta
estatistica transferivel, entao ele deve produzir uma saida interpretavel em
uma curva controle externa sem alterar criterio, sigmas, nulo, arch ou
observavel.

## Curva Controle

```txt
id: generic_3_5
equacao: y^2 = x^3 + 3x + 5
papel: controle nao-CM / Sato-Tate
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

## Criterio de Sucesso

O controle e considerado metodologicamente saudavel se a execucao conclui,
salva output completo e permite classificar `PASS` ou `FAIL` pelo mesmo
criterio usado em `12528.a1`.

## Interpretacao Pre-Registrada

- Se passar: o protocolo parece transferivel para outra curva, mas deixa de
  ser evidencia especifica exclusiva de `12528.a1`.
- Se falhar: o resultado R3 de `12528.a1` permanece especifico da curva e o
  protocolo precisa de mais controles antes de generalizacao.
- Em ambos os casos: nao alterar limiar apos o resultado.

## Limite

Esta curva nao tem ground truth LMFDB registrado neste arquivo. A verificacao
principal aqui e de pipeline/protocolo, nao de identificacao LMFDB da curva.
