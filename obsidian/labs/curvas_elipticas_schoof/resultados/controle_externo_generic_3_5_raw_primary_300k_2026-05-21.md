# Controle Externo — generic_3_5 Raw Primary 300k

## Autor

Guilherme Farias Lima

## Status

Controle externo executado; protocolo transferivel em 300k

## Nivel de Rigor

R1

## Pre-Registro

Arquivo:

```txt
obsidian/labs/curvas_elipticas_schoof/hipoteses/controle_externo_generic_3_5_raw_primary_300k_2026-05-21.md
```

## Curva

```txt
id: generic_3_5
equacao: y^2 = x^3 + 3x + 5
papel: controle nao-CM / Sato-Tate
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
hipotese: protocolo raw_primary e transferivel para curva controle generic_3_5
arquivo_teste: obsidian/labs/curvas_elipticas_schoof/codigo/m2_schoof.cpp
saida_completa: obsidian/labs/curvas_elipticas_schoof/resultados/m2_generic_3_5_300k_raw_primary_output_2026-05-21.txt
entrada: perfil=generic_3_5, MAX_P=300000, windows=10 adaptive, modo=raw_primary
ground_truth: sem LMFDB registrado para esta curva no programa
resultado_obtido: raw/none PASS run=5
status: PASSOU COMO CONTROLE EXTERNO
nivel_rigor: R1
```

## Resultado

```txt
primos: 25997
Tempo a_p: 590.3s
cache loaded: 0
cache misses: 25997
cache stored: 25997
```

## Tabela Calibrada

| sigma | rms_z | max_abs_z | qcov | low_z | high_z | status |
|---:|---:|---:|---:|---:|---:|---|
| 0.12 | 0.8159 | 1.2357 | 0.8000 | -0.565 | -0.898 | PASS |
| 0.16 | 0.7846 | 1.1815 | 0.8000 | -0.628 | -0.828 | PASS |
| 0.20 | 0.7834 | 1.2487 | 0.9000 | -0.626 | -0.807 | PASS |
| 0.24 | 0.7932 | 1.3335 | 0.9000 | -0.605 | -0.804 | PASS |
| 0.28 | 0.7982 | 1.4207 | 0.9000 | -0.579 | -0.799 | PASS |

`raw/none`: `PASS (run=5)`.

## Interpretacao

O controle externo passou. Isso apoia a robustez operacional do protocolo
`raw_logderivative + nulo Sato-Tate pareado`: ele nao depende exclusivamente
da curva `12528.a1` para produzir uma estatistica calibrada estavel.

Ao mesmo tempo, este resultado muda a interpretacao do R3 de `12528.a1`:
o criterio calibrado nao deve ser lido como assinatura exclusiva da curva, mas
como evidencia de que o observavel cru se comporta de modo consistente com o
nulo Sato-Tate pareado nas janelas testadas.

## Red Team

**Risco de generalizacao excessiva:** Alto. Um controle passando nao prova que
o protocolo e universal.

**Risco de ground truth incompleto:** Medio. A curva `generic_3_5` nao tem
valores LMFDB registrados no programa; o teste valida o pipeline, nao uma
identificacao externa da curva.

**Risco para a narrativa R3:** O resultado nao refuta o R3 experimental de
`12528.a1`, mas impede interpretar o R3 como fenomeno exclusivo daquela curva.

**Conclusao:** controle externo positivo. Manter R3 de `12528.a1` como R3
experimental do protocolo, nao como descoberta exclusiva da curva.

## Proximo Passo

Rodar um controle negativo/contrastivo mais forte, por exemplo `secp256k1_cm`,
com o mesmo `raw_primary`, para verificar se uma curva CM/resonante produz
padrao diferente do controle nao-CM.
