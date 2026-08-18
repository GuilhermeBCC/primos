# Resultado — Termo Archimedeano Aditivo + Metrica Calibrada 12528.a1 300k

## Autor
Guilherme Farias Lima

## Status
Resultado experimental: termo archimedeano aditivo fixo nao altera o veredito

## Nivel de Rigor
R1

## Hipotese
Se a falha marginal da metrica calibrada em `12528.a1` for causada por ausencia do termo archimedeano aditivo da L-function completada, entao uma correcao fixa derivada de `Gamma(s)(sqrt(N)/(2*pi))^s` deve melhorar a estabilidade por sigmas consecutivos.

## Predicao
Com

```txt
A(sigma) = (log(sqrt(N)/(2*pi)) - EulerGamma) * sqrt(2*pi) * sigma
```

testamos tres variantes pre-registradas:

```txt
none
subtract: SE_centered - A(sigma)
add:      SE_centered + A(sigma)
```

O criterio principal continua inalterado: `PASS` em pelo menos `3` sigmas consecutivos, com `rms_z em [0.70,1.30]` e cobertura q10-q90 `>=0.70`.

## Validacao Computacional

```txt
[VALIDACAO]
hipotese: termo archimedeano aditivo fixo estabiliza metrica calibrada da 12528.a1
arquivo_teste: obsidian/labs/curvas_elipticas_schoof/codigo/m2_schoof.cpp
saida_completa: obsidian/labs/curvas_elipticas_schoof/resultados/m2_12528a1_300k_arch_calibrated_metric_output_2026-05-20.txt
entrada: perfil=lmfdb_12528a1, MAX_P=300000, windows=10 adaptive, modo=calibrated_only, arch_variant={none,subtract,add}
ground_truth: LMFDB 12528.a1 Frobenius traces 22/22 PASS
resultado_esperado: alguma variante arch com PASS em >=3 sigmas consecutivos
resultado_obtido: none FAIL run=2; subtract FAIL run=2; add FAIL run=2
status: FALHOU CRITERIO PRINCIPAL; MARGINAL
nivel_rigor: R1
observacoes: o termo archimedeano fixo e pequeno frente ao observavel normalizado; nao salva o criterio
```

## Resultado

### Sem Termo Archimedeano

| sigma | rms_z | max_abs_z | qcov | low_z | high_z | status |
|---:|---:|---:|---:|---:|---:|---|
| 0.12 | 0.7033 | 1.0692 | 0.9000 | -0.394 | -0.747 | PASS |
| 0.16 | 0.6818 | 1.0338 | 0.9000 | -0.438 | -0.735 | FAIL |
| 0.20 | 0.6940 | 1.0322 | 0.9000 | -0.418 | -0.771 | FAIL |
| 0.24 | 0.7304 | 1.1491 | 0.9000 | -0.396 | -0.822 | PASS |
| 0.28 | 0.7670 | 1.2396 | 0.8000 | -0.386 | -0.864 | PASS |

`run=2`, falhou.

### Subtraindo A(sigma)

| sigma | rms_z | max_abs_z | qcov | low_z | high_z | status |
|---:|---:|---:|---:|---:|---:|---|
| 0.12 | 0.7053 | 1.0875 | 0.9000 | -0.389 | -0.748 | PASS |
| 0.16 | 0.6829 | 1.0513 | 0.9000 | -0.431 | -0.736 | FAIL |
| 0.20 | 0.6947 | 1.0311 | 0.9000 | -0.411 | -0.773 | FAIL |
| 0.24 | 0.7311 | 1.1482 | 0.9000 | -0.387 | -0.824 | PASS |
| 0.28 | 0.7676 | 1.2391 | 0.8000 | -0.375 | -0.866 | PASS |

`run=2`, falhou.

### Adicionando A(sigma)

| sigma | rms_z | max_abs_z | qcov | low_z | high_z | status |
|---:|---:|---:|---:|---:|---:|---|
| 0.12 | 0.7012 | 1.0494 | 0.9000 | -0.399 | -0.746 | PASS |
| 0.16 | 0.6806 | 1.0147 | 0.9000 | -0.444 | -0.733 | FAIL |
| 0.20 | 0.6931 | 1.0332 | 0.9000 | -0.426 | -0.770 | FAIL |
| 0.24 | 0.7295 | 1.1499 | 0.9000 | -0.405 | -0.821 | PASS |
| 0.28 | 0.7663 | 1.2401 | 0.8000 | -0.395 | -0.862 | PASS |

`run=2`, falhou.

## Interpretacao

A correcao archimedeana aditiva fixa quase nao move a metrica. Isso enfraquece a hipotese de que a falha marginal vinha apenas da ausencia do termo archimedeano de primeira ordem.

O padrao persistente e:

- cobertura empirica alta (`0.8` a `0.9`);
- `rms_z` perto do limite inferior;
- bloco alto com `high_z` negativo mais forte que o bloco baixo.

Isso sugere energia real abaixo do nulo sintetico, especialmente em escalas altas, mas ainda sem estabilidade suficiente para promover.

## Red Team

**Possivel contraexemplo:** Os sigmas `0.16` e `0.20` falham por margem pequena. Se o limiar fosse relaxado para `0.68`, o resultado passaria; por isso nao se deve mudar o criterio agora.

**Risco de artefato:** Medio. O termo archimedeano usado e uma aproximacao de primeira ordem em torno de `s=1`; a formula integral completa pode ter dependencia mais rica na funcao teste.

**Metrica mede o avanco real?** Parcial. A metrica calibrada e melhor que CV bruto, mas o termo archimedeano testado ainda e simplificado.

**Conclusao:** manter como R1 marginal/inconclusivo. Nao rodar `1M`.

## Proximo Passo

Parar a busca por correcoes escalares simples. O proximo avanço precisa ser teorico: escrever a forma integral completa do termo archimedeano para a janela gaussiana em `log(n/X)` e so depois transformar isso em codigo.
