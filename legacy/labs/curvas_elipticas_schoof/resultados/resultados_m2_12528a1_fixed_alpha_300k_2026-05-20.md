# Resultado — Smooth Explicit Fixed-Alpha 300k

## Autor
Guilherme Farias Lima

## Status
Resultado experimental: fixed-alpha refuta o sinal por paridade do scan livre

## Nivel de Rigor
R1

## Hipotese
Se o sinal do canal `SMOOTH EXPLICIT ENERGY-NORMALIZED` e estrutural, entao ele deve sobreviver quando removemos a liberdade de escolher `alpha` por scan.

## Predicao
Com `alpha` pre-registrado em `0.50` (`theta_EC=1.00`), a normalizacao por media e energia de treino deve manter `CV < 0.35` nos dois sentidos de holdout para pelo menos `3` sigmas consecutivos.

## Criterio de Sucesso

```txt
fixed-alpha parity criterion >=3 consecutive => PASS
fixed-alpha block criterion >=3 consecutive => PASS
fixed-alpha combined criterion >=3 consecutive => PASS
```

## Criterio de Fracasso

A hipotese e enfraquecida se qualquer protocolo principal falhar, especialmente se a paridade que passava no scan livre deixar de passar com `alpha` fixo.

## Validacao Computacional

```txt
[VALIDACAO]
hipotese: sinal smooth explicit sobrevive sem scan livre de alpha
arquivo_teorico: obsidian/labs/curvas_elipticas_schoof/resultados/resultados_m2_12528a1_energy_normalized_300k_2026-05-20.md
arquivo_teste: obsidian/labs/curvas_elipticas_schoof/codigo/m2_schoof.cpp
saida_completa: obsidian/labs/curvas_elipticas_schoof/resultados/m2_12528a1_300k_fixed_alpha_output_2026-05-20.txt
entrada: perfil=lmfdb_12528a1, MAX_P=300000, windows=10 adaptive, alpha=0.50, sigmas={0.12,0.16,0.20,0.24,0.28}
ground_truth: LMFDB 12528.a1 Frobenius traces 22/22 PASS
resultado_esperado: fixed-alpha combined PASS em >=3 sigmas consecutivos
resultado_obtido: fixed-alpha parity FAIL, block FAIL, combined FAIL
status: FALHOU
nivel_rigor: R1
observacoes: sem scan de alpha, o split even->odd da paridade fica com CV ~0.91-0.96 em todos os sigmas
```

## Resultado

`alpha=0.50`, `theta_EC=1.00`, sem scan de theta.

| sigma | parity odd->even CV | parity even->odd CV | block low->high CV | block high->low CV | Status |
|---:|---:|---:|---:|---:|---|
| 0.12 | 0.3185 | 0.9077 | 0.5149 | 0.3462 | FAIL |
| 0.16 | 0.2346 | 0.9264 | 0.6399 | 0.3598 | FAIL |
| 0.20 | 0.1764 | 0.9352 | 0.7182 | 0.3706 | FAIL |
| 0.24 | 0.2379 | 0.9433 | 0.7968 | 0.3802 | FAIL |
| 0.28 | 0.4142 | 0.9561 | 0.8876 | 0.3891 | FAIL |

```txt
fixed-alpha parity criterion >=3 consecutive => FAIL (run=0)
fixed-alpha block criterion >=3 consecutive => FAIL (run=0)
fixed-alpha combined criterion >=3 consecutive => FAIL (run=0)
```

## Interpretacao

O sucesso anterior por paridade dependia da liberdade de ajustar `alpha` separadamente em cada split. Quando `alpha` e fixado no alvo pre-registrado `0.50`, o split `even -> odd` da paridade falha de forma forte (`CV` entre `0.9077` e `0.9561`).

O teste por blocos tambem segue falhando. Portanto, nesta escala, o canal smooth explicit energy-normalized nao fornece evidencia robusta de flutuacao espectral estavel.

## Red Team

**Possivel contraexemplo:** `parity odd->even` passa para alguns sigmas isolados, por exemplo `sigma=0.20` com `CV=0.1764`.

**Risco de artefato:** Alto se olhar apenas um sentido do split. O sentido inverso da paridade falha em todos os sigmas.

**Metrica mede o avanco real?** Melhor que o scan livre para este diagnostico, pois remove a escolha posterior de `alpha`. Ainda assim, o CV sozinho nao prova formula explicita.

**Explicacao alternativa:** O scan livre estava compensando drift de escala/expoente, nao medindo uma lei espectral estavel.

**Conclusao:** manter como R1/falhou. Nao rodar `1M` baseado neste canal.

## Proximo Passo

O caminho computacional seguinte deve abandonar normalizacao escalar por split e testar um envelope dependente de `X` derivado da formula explicita/gamma. O envelope precisa ser definido antes do run e aplicado no holdout sem usar estatisticas do teste.
