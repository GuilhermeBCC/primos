# Resultado — Metrica Calibrada Pareada 12528.a1 300k

## Autor
Guilherme Farias Lima

## Status
Resultado experimental: 12528.a1 fica marginal, mas nao passa o criterio consecutivo pre-registrado

## Nivel de Rigor
R1

## Hipotese
Se o canal `SMOOTH EXPLICIT` da curva `12528.a1` e consistente com o nulo Sato-Tate calibrado por janela/sigma, entao a estatistica real deve cair dentro da distribuicao sintetica pareada em pelo menos `3` sigmas consecutivos.

## Predicao
Para cada `sigma`, usando `20` controles Sato-Tate deterministas pareados por janela:

```txt
rms_z em [0.70, 1.30]
q10-q90 coverage >= 0.70
```

O criterio principal exige `PASS` em pelo menos `3` sigmas consecutivos.

## Validacao Computacional

```txt
[VALIDACAO]
hipotese: metrica calibrada pareada aplica o controle sintetico ao observavel real da 12528.a1
arquivo_teste: obsidian/labs/curvas_elipticas_schoof/codigo/m2_schoof.cpp
saida_completa: obsidian/labs/curvas_elipticas_schoof/resultados/m2_12528a1_300k_calibrated_metric_output_2026-05-20.txt
entrada: perfil=lmfdb_12528a1, MAX_P=300000, windows=10 adaptive, modo=calibrated_only, sigmas={0.12,0.16,0.20,0.24,0.28}
ground_truth: LMFDB 12528.a1 Frobenius traces 22/22 PASS
resultado_esperado: PASS em >=3 sigmas consecutivos
resultado_obtido: PASS em 0.12, 0.24, 0.28; FAIL em 0.16, 0.20; maior run consecutivo=2
status: FALHOU CRITERIO PRINCIPAL; MARGINAL
nivel_rigor: R1
observacoes: o resultado e muito mais estavel que CV bruto, mas nao deve ser promovido
```

## Resultado

| sigma | rms_z | max_abs_z | q10-q90 coverage | low_z | high_z | status |
|---:|---:|---:|---:|---:|---:|---|
| 0.12 | 0.7033 | 1.0692 | 0.9000 | -0.394 | -0.747 | PASS |
| 0.16 | 0.6818 | 1.0338 | 0.9000 | -0.438 | -0.735 | FAIL |
| 0.20 | 0.6940 | 1.0322 | 0.9000 | -0.418 | -0.771 | FAIL |
| 0.24 | 0.7304 | 1.1491 | 0.9000 | -0.396 | -0.822 | PASS |
| 0.28 | 0.7670 | 1.2396 | 0.8000 | -0.386 | -0.864 | PASS |

```txt
calibrated 12528 criterion >=3 consecutive => FAIL (run=2)
```

## Interpretacao

A curva real nao mostra o colapso grosseiro visto no CV bruto. Os `rms_z` ficam proximos do intervalo calibrado, e a cobertura empirica fica alta (`0.8` a `0.9`).

Mesmo assim, o criterio pre-registrado falha porque `sigma=0.16` e `0.20` ficam ligeiramente abaixo do limite inferior `0.70`. O resultado e marginal: sugere que a metrica calibrada estabiliza o observavel, mas ainda nao fornece evidencia robusta de lei espectral.

O sinal `low_z` e `high_z` e negativo em todos os sigmas, mais forte no bloco alto. Isso indica que a energia real normalizada esta sistematicamente abaixo da media do nulo sintetico, especialmente em escalas altas.

## Red Team

**Possivel contraexemplo:** Se o limite inferior `0.70` fosse relaxado para `0.68`, todos os cinco sigmas passariam. Isso mostra sensibilidade ao limiar.

**Risco de artefato:** Medio. A comparacao usa nulo Sato-Tate pareado, mas ainda nao inclui termo archimedeano aditivo especifico da `12528.a1`.

**Metrica mede o avanco real?** Melhor que CV bruto. O controle sintetico validou z-score/quantis, mas esta aplicacao ainda e R1.

**Explicacao alternativa:** A energia abaixo do nulo pode vir de termo medio archimedeano/local ainda nao subtraido, nao de fenomeno espectral novo.

**Conclusao:** manter como marginal/inconclusivo. Nao rodar `1M` ainda.

## Proximo Passo

Derivar ou aproximar o termo archimedeano aditivo da `12528.a1` e repetir a metrica calibrada em `300k`. O criterio deve permanecer pre-registrado; nao ajustar o limiar depois do resultado.
