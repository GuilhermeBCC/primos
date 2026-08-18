# Pre-Registro — Matriz Comparativa Raw Primary entre Curvas

## Autor

Guilherme Farias Lima

## Status

Pre-registro de analise secundaria

## Nivel de Rigor

R1

## Objetivo

Comparar `12528.a1`, `generic_3_5` e `secp256k1_cm` usando apenas metricas ja
impressas pelos runs `raw_primary`, sem recalcular, ajustar ou introduzir
criterio novo apos observar os resultados.

## Curvas

```txt
lmfdb_12528a1: baseline L-function / zeros
generic_3_5: controle nao-CM / Sato-Tate
secp256k1_cm: controle CM / Eisenstein resonance
```

## Outputs Fixos

```txt
12528.a1:
  resultados/m2_12528a1_1M_raw_primary_output_2026-05-21.txt
  resultados/m2_12528a1_500k_raw_primary_cached_output_2026-05-21.txt

generic_3_5:
  resultados/m2_generic_3_5_300k_raw_primary_output_2026-05-21.txt

secp256k1_cm:
  resultados/m2_secp256k1_cm_300k_raw_primary_output_2026-05-22.txt
```

## Campos Permitidos

Somente campos ja impressos:

```txt
MAX_P
primos
S2
LD_norm
drift_mu
drift_mu_LD
smooth mean por sigma
rms_z por sigma
max_abs_z por sigma
qcov por sigma
low_z por sigma
high_z por sigma
PASS/FAIL por sigma
run maximo
```

## Criterio de Interpretacao

Esta matriz nao promove nem rebaixa resultado sozinha. Ela serve para:

1. separar robustez do protocolo de especificidade da curva;
2. identificar diagnosticos que diferenciam CM/nao-CM;
3. apontar hipoteses futuras pre-registraveis.

## Restricoes

Proibido:

```txt
alterar limiar
escolher novo sigma
recalcular estatistica
criar criterio secundario definitivo
chamar diagnostico de prova
```

Permitido:

```txt
resumir medias, maximos e sinais ja impressos
apontar anomalias
propor novo criterio apenas como hipotese futura R1
```
