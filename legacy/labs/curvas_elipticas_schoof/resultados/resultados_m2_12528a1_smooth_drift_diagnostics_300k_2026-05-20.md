# Resultado — Diagnostico de Drift Smooth Explicit 300k

## Autor
Guilherme Farias Lima

## Status
Diagnostico confirmou drift/energia por bloco

## Nivel de Rigor
R1

## Hipotese
Se o holdout por blocos contiguos falha enquanto o holdout por paridade passa, entao o observavel `SE(X)` deve apresentar drift de media e/ou energia entre blocos de escala.

## Predicao
Ao imprimir media, variancia e energia de `SE(X)` por janela e por `sigma`, o bloco alto `[6,10]` deve diferir sistematicamente do bloco baixo `[1,5]`.

## Validacao Computacional

```txt
[VALIDACAO]
hipotese: falha do holdout por blocos e explicada por drift/energia de SE(X)
arquivo_teorico: obsidian/labs/curvas_elipticas_schoof/resultados/resultados_m2_12528a1_local_sigma_blocks_300k_2026-05-20.md
arquivo_teste: obsidian/labs/curvas_elipticas_schoof/codigo/m2_schoof.cpp
saida_completa: obsidian/labs/curvas_elipticas_schoof/resultados/m2_12528a1_300k_smooth_drift_diagnostics_output_2026-05-20.txt
entrada: perfil=lmfdb_12528a1, MAX_P=300000, windows=10 adaptive, sigmas={0.12,0.16,0.20,0.24,0.28}
resultado_esperado: drift ou energia diferente entre blocos low/high
resultado_obtido: media high-low cresce de +121.98 para +245.41; energia low/high fica entre 0.0879 e 0.1146; variancia low/high fica ~0.075
status: PASSOU COMO DIAGNOSTICO
nivel_rigor: R1
observacoes: diagnostico explica por que paridade passa e blocos falham; nao valida M2 EC
```

## Resumo dos Blocos

| sigma | mean low | mean high | high-low | energy low/high | var low/high |
|---:|---:|---:|---:|---:|---:|
| 0.12 | -41.9057 | +80.0737 | +121.9794 | 0.0879 | 0.0745 |
| 0.16 | -54.8718 | +99.9995 | +154.8713 | 0.0933 | 0.0750 |
| 0.20 | -67.6101 | +118.3393 | +185.9494 | 0.0990 | 0.0754 |
| 0.24 | -80.3051 | +135.7055 | +216.0107 | 0.1061 | 0.0763 |
| 0.28 | -93.1020 | +152.3055 | +245.4075 | 0.1146 | 0.0769 |

## Interpretacao

O bloco baixo tem media negativa e energia muito menor. O bloco alto tem media positiva e variancia/energia aproximadamente uma ordem de grandeza maior.

Isso explica o comportamento observado:

- Holdout por paridade mistura janelas baixas e altas em ambos treino e teste; por isso pode passar.
- Holdout por blocos exige transferencia real de escala baixa para alta; por isso falha.

## Red Team

**Possivel contraexemplo:** Mesmo com `sigma=0.12`, onde `high->low` quase passa, `low->high` ainda falha com `CV=0.4970`.

**Risco de artefato:** Medio. O diagnostico depende da definicao dos blocos `[1,5]` e `[6,10]`, mas o drift e monotono em todos os sigmas testados.

**Metrica mede o avanco real?** Sim para diagnosticar a falha de generalizacao; nao para validar um expoente espectral.

**Explicacao alternativa:** A janela suave esta capturando crescimento de energia do proprio lado aritmetico, nao apenas flutuacao espectral normalizada.

**Conclusao:** o problema atual e normalizacao de energia/drift por escala. Nao e falta de escala computacional.

## Proximo Passo

Implementar um canal `SMOOTH EXPLICIT ENERGY-NORMALIZED`:

```txt
SE_norm(X) = (SE(X) - mean_window_or_train) / sqrt(energy_window_or_train)
```

O teste deve usar estatisticas de normalizacao obtidas apenas do bloco de treino e aplicadas ao bloco de teste. Se isso ainda falhar, a formula explicita suavizada precisa de termo archimedeano/gamma ou reponderacao teorica antes de novo M2.
