# Resultado — Arch Full Log-Window + Metrica Calibrada 12528.a1 300k

## Autor

Guilherme Farias Lima

## Status

Resultado experimental: termo archimedeano integral ponto a ponto nao altera o veredito

## Nivel de Rigor

R1

## Hipotese

Se a falha marginal da metrica calibrada em `12528.a1` for causada pela forma
escalar simplificada do termo archimedeano, entao aplicar `A_arch(X,sigma)`
ponto a ponto, derivado da janela gaussiana em `log(n/X)`, deve melhorar a
estabilidade por sigmas consecutivos.

## Predicao

O criterio permanece o mesmo:

```txt
rms_z em [0.70,1.30]
q10-q90 coverage >= 0.70
PASS em pelo menos 3 sigmas consecutivos
```

O termo aplicado foi

```txt
A_arch(X,sigma) =
  log(Q) g_sigma(-log X)
  + int_0^infty [
      exp(-t)/t * g_sigma(-log X)
      - exp(-t/2)/(1-exp(-t)) * g_sigma(t-log X)
    ] dt,
Q = sqrt(12528)/(2*pi).
```

O canal testou tres variantes no mesmo run:

```txt
none
subtract: val_arith - A_arch(X,sigma)
add:      val_arith + A_arch(X,sigma)
```

## Validacao Computacional

```txt
[VALIDACAO]
hipotese: arch_full ponto a ponto estabiliza metrica calibrada da 12528.a1
arquivo_teste: obsidian/labs/curvas_elipticas_schoof/codigo/m2_schoof.cpp
saida_completa: obsidian/labs/curvas_elipticas_schoof/resultados/m2_12528a1_300k_arch_full_calibrated_metric_output_2026-05-20.txt
entrada: perfil=lmfdb_12528a1, MAX_P=300000, windows=10 adaptive, modo=calibrated_only
ground_truth: LMFDB 12528.a1 Frobenius traces 22/22 PASS
resultado_esperado: alguma variante arch_full com PASS em >=3 sigmas consecutivos
resultado_obtido: none FAIL run=2; subtract FAIL run=2; add FAIL run=2
status: FALHOU CRITERIO PRINCIPAL; MARGINAL
nivel_rigor: R1
```

## Diagnostico Archimedeano por Janela

O termo `A_arch(X,sigma)` e negativo e decai com `X`. Na ultima janela
`[158236,300000]`, as medias foram:

| sigma | mean A_arch |
|---:|---:|
| 0.12 | -6.48370909e-04 |
| 0.16 | -8.65705732e-04 |
| 0.20 | -1.08408183e-03 |
| 0.24 | -1.30376344e-03 |
| 0.28 | -1.52501740e-03 |

Na primeira janela `[500,948]`, as medias foram maiores, mas ainda pequenas
frente ao observavel suave:

| sigma | mean A_arch |
|---:|---:|
| 0.12 | -1.14511480e-02 |
| 0.16 | -1.52898461e-02 |
| 0.20 | -1.91471623e-02 |
| 0.24 | -2.30278285e-02 |
| 0.28 | -2.69366294e-02 |

## Resultado Calibrado

### Sem Arch

| sigma | rms_z | max_abs_z | qcov | low_z | high_z | status |
|---:|---:|---:|---:|---:|---:|---|
| 0.12 | 0.7033 | 1.0692 | 0.9000 | -0.394 | -0.747 | PASS |
| 0.16 | 0.6818 | 1.0338 | 0.9000 | -0.438 | -0.735 | FAIL |
| 0.20 | 0.6940 | 1.0322 | 0.9000 | -0.418 | -0.771 | FAIL |
| 0.24 | 0.7304 | 1.1491 | 0.9000 | -0.396 | -0.822 | PASS |
| 0.28 | 0.7670 | 1.2396 | 0.8000 | -0.386 | -0.864 | PASS |

`run=2`, falhou.

### Subtraindo A_arch(X,sigma)

| sigma | rms_z | max_abs_z | qcov | low_z | high_z | status |
|---:|---:|---:|---:|---:|---:|---|
| 0.12 | 0.7033 | 1.0689 | 0.9000 | -0.395 | -0.747 | PASS |
| 0.16 | 0.6818 | 1.0335 | 0.9000 | -0.438 | -0.735 | FAIL |
| 0.20 | 0.6940 | 1.0322 | 0.9000 | -0.418 | -0.771 | FAIL |
| 0.24 | 0.7304 | 1.1491 | 0.9000 | -0.396 | -0.822 | PASS |
| 0.28 | 0.7670 | 1.2396 | 0.8000 | -0.386 | -0.864 | PASS |

`run=2`, falhou.

### Adicionando A_arch(X,sigma)

| sigma | rms_z | max_abs_z | qcov | low_z | high_z | status |
|---:|---:|---:|---:|---:|---:|---|
| 0.12 | 0.7033 | 1.0694 | 0.9000 | -0.394 | -0.747 | PASS |
| 0.16 | 0.6818 | 1.0341 | 0.9000 | -0.438 | -0.735 | FAIL |
| 0.20 | 0.6940 | 1.0322 | 0.9000 | -0.418 | -0.771 | FAIL |
| 0.24 | 0.7304 | 1.1491 | 0.9000 | -0.396 | -0.822 | PASS |
| 0.28 | 0.7670 | 1.2396 | 0.8000 | -0.385 | -0.864 | PASS |

`run=2`, falhou.

## Interpretacao

A implementacao `arch_full(X,sigma)` confirmou a escala prevista na nota beta:
o termo archimedeano integral existe, varia corretamente por janela, mas e
pequeno demais para modificar a metrica calibrada.

O padrao persistente continua:

- cobertura q10-q90 alta;
- `rms_z` marginalmente abaixo de `0.70` em `sigma=0.16` e `0.20`;
- `high_z` negativo mais forte que `low_z`;
- nenhuma variante atinge `3` sigmas consecutivos.

## Red Team

**Possivel contraexemplo:** A quadratura usada e numerica. Um erro de
normalizacao poderia mudar constante multiplicativa, mas seria necessario um
erro de varias ordens de magnitude para explicar o drift empirico.

**Risco de artefato:** Baixo para o veredito principal. Mesmo as variantes de
sinal oposto nao movem a metrica.

**Metrica mede o avanco real?** Parcial. A metrica calibrada detecta
consistencia contra o nulo sintetico, mas o resultado mostra que o termo
archimedeano isolado nao e o fator dominante.

**Conclusao:** manter como R1 marginal/inconclusivo. Nao rodar `1M`.

## Proximo Passo

O caminho de correcao archimedeana isolada esta praticamente esgotado em
`300k`. O proximo teste deve auditar a diferenca entre o observavel
centralizado por Sato-Tate e a derivada logaritmica completa, especialmente o
termo deterministico de `k=2`, antes de qualquer nova escala.
