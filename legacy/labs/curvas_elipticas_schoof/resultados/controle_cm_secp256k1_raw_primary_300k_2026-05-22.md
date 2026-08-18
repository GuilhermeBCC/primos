# Controle CM — secp256k1 Raw Primary 300k

## Autor

Guilherme Farias Lima

## Status

Controle CM executado; passou no criterio principal com assinatura diagnostica distinta

## Nivel de Rigor

R1

## Pre-Registro

Arquivo:

```txt
obsidian/labs/curvas_elipticas_schoof/hipoteses/controle_cm_secp256k1_raw_primary_300k_2026-05-22.md
```

## Curva

```txt
id: secp256k1_cm
equacao: y^2 = x^3 + 7
papel: controle CM / Eisenstein resonance baseline
```

## Protocolo

Mesmo protocolo estatistico do R3 em `12528.a1`:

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

## Validacao Computacional

```txt
[VALIDACAO]
hipotese: curva CM/resonante produz controle contrastivo sob raw_primary
arquivo_teste: obsidian/labs/curvas_elipticas_schoof/codigo/m2_schoof.cpp
saida_completa: obsidian/labs/curvas_elipticas_schoof/resultados/m2_secp256k1_cm_300k_raw_primary_output_2026-05-22.txt
entrada: perfil=secp256k1_cm, MAX_P=300000, windows=10 adaptive, modo=raw_primary
ground_truth: sem LMFDB registrado para esta curva no programa
resultado_obtido: raw/none PASS run=4
status: PASSOU COMO CONTROLE CM
nivel_rigor: R1
```

## Resultado

```txt
primos: 25997
Tempo a_p: 134.9s
cache loaded: 0
cache misses: 25997
cache stored: 25997
S2: 250.11
LD_norm: 2524.84
```

## Tabela Calibrada

| sigma | rms_z | max_abs_z | qcov | low_z | high_z | status |
|---:|---:|---:|---:|---:|---:|---|
| 0.12 | 0.8628 | 1.7745 | 0.8000 | +0.026 | -0.049 | PASS |
| 0.16 | 0.7781 | 1.4686 | 0.8000 | -0.136 | +0.039 | PASS |
| 0.20 | 0.7422 | 1.5246 | 0.9000 | -0.278 | +0.102 | PASS |
| 0.24 | 0.7232 | 1.5366 | 1.0000 | -0.382 | +0.147 | PASS |
| 0.28 | 0.6974 | 1.5346 | 0.9000 | -0.452 | +0.182 | FAIL |

`raw/none`: `PASS (run=4)`.

## Interpretacao

O controle CM passou no criterio principal. Portanto, o criterio
`raw_primary` nao separa sozinho curvas CM de curvas nao-CM em `300k`.

Mesmo assim, a assinatura diagnostica difere das curvas anteriores:

- `max_abs_z` e maior, chegando a `1.7745`;
- `low_z` e `high_z` mudam de sinal entre blocos;
- `S2` e `LD_norm` apresentam drift positivo forte frente aos controles
  anteriores.

Isso sugere que a metrica principal mede consistencia calibrada global, mas
diagnosticos secundarios podem capturar a diferenca CM/resonante.

## Red Team

**Risco para a narrativa R3:** O resultado nao refuta o R3 experimental de
`12528.a1`, mas confirma que `PASS` no criterio principal nao e assinatura
exclusiva nem discriminador CM/nao-CM.

**Risco de criterio incompleto:** Alto. Para separar classes de curvas, sera
necessario adicionar diagnosticos pre-registrados, por exemplo perfil de
`low_z/high_z`, `max_abs_z`, drift de `S2` ou comparacao por classe.

**Risco de ground truth incompleto:** Medio. O programa nao registra ground
truth externo para `secp256k1_cm`; o teste valida comportamento do pipeline.

**Conclusao:** controle CM positivo, mas contrastivo nos diagnosticos. Nao
alterar o R3 de `12528.a1`; ajustar a interpretacao: R3 e de estabilidade do
protocolo raw, nao de exclusividade espectral.

## Proximo Passo

Construir uma matriz comparativa pre-registrada entre `12528.a1`,
`generic_3_5` e `secp256k1_cm` usando apenas metricas ja impressas:

- `run`;
- `rms_z` por sigma;
- `qcov` por sigma;
- `max_abs_z` por sigma;
- `low_z` e `high_z`;
- drift `S2/pi(x)` e `LD_norm/pi(x)`.

So depois disso propor um criterio secundario para separar CM/nao-CM.
