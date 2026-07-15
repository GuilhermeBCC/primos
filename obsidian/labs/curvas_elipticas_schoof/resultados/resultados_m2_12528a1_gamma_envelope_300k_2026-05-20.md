# Resultado — Smooth Explicit Gamma-Envelope 300k

## Autor
Guilherme Farias Lima

## Status
Resultado experimental: envelope simples derivado de escala aritmetica/gamma falhou

## Nivel de Rigor
R1

## Hipotese
Se o bloqueio do canal `SMOOTH EXPLICIT` e causado por falta de envelope dependente de `X`, entao dividir a soma suave por uma escala pre-registrada derivada da formula explicita deve estabilizar os holdouts sem scan de `alpha`.

## Predicao
Com envelopes fixos:

```txt
v0(X,sigma) = sqrt(X log(X) sigma)
v1(X,sigma) = sqrt(X log(X / (sqrt(N)/(2*pi))) sigma)
```

o criterio combinado deve passar em pelo menos `3` sigmas consecutivos, sem usar estatisticas do teste e sem scan de `alpha`.

## Criterio de Sucesso

```txt
envelope_v0 combined criterion >=3 consecutive => PASS
ou
envelope_v1 combined criterion >=3 consecutive => PASS
```

## Criterio de Fracasso

A hipotese simples de envelope e enfraquecida se ambos envelopes falharem em paridade e blocos, especialmente se o split inverso da paridade permanecer com CV alto.

## Validacao Computacional

```txt
[VALIDACAO]
hipotese: envelope dependente de X/gamma estabiliza o canal smooth explicit
arquivo_teorico: obsidian/labs/curvas_elipticas_schoof/resultados/resultados_m2_12528a1_fixed_alpha_300k_2026-05-20.md
arquivo_teste: obsidian/labs/curvas_elipticas_schoof/codigo/m2_schoof.cpp
saida_completa: obsidian/labs/curvas_elipticas_schoof/resultados/m2_12528a1_300k_gamma_envelope_output_2026-05-20.txt
entrada: perfil=lmfdb_12528a1, MAX_P=300000, windows=10 adaptive, sigmas={0.12,0.16,0.20,0.24,0.28}
ground_truth: LMFDB 12528.a1 Frobenius traces 22/22 PASS
resultado_esperado: pelo menos um envelope com combined PASS em >=3 sigmas consecutivos
resultado_obtido: envelope_v0 combined FAIL; envelope_v1 combined FAIL
status: FALHOU
nivel_rigor: R1
observacoes: os envelopes foram pre-registrados e nao houve scan de alpha
```

## Resultado

### Envelope v0

`v0(X,sigma) = sqrt(X log(X) sigma)`

| sigma | parity odd->even CV | parity even->odd CV | block low->high CV | block high->low CV | Status |
|---:|---:|---:|---:|---:|---|
| 0.12 | 0.4582 | 1.0321 | 0.5692 | 0.3776 | FAIL |
| 0.16 | 0.3696 | 1.0420 | 0.6765 | 0.3938 | FAIL |
| 0.20 | 0.2863 | 1.0430 | 0.7206 | 0.4076 | FAIL |
| 0.24 | 0.2716 | 1.0415 | 0.7630 | 0.4204 | FAIL |
| 0.28 | 0.4182 | 1.0419 | 0.8280 | 0.4327 | FAIL |

```txt
envelope_v0 parity criterion >=3 consecutive => FAIL (run=0)
envelope_v0 block criterion >=3 consecutive => FAIL (run=0)
envelope_v0 combined criterion >=3 consecutive => FAIL (run=0)
```

### Envelope v1

`v1(X,sigma) = sqrt(X log(X / (sqrt(N)/(2*pi))) sigma)`

| sigma | parity odd->even CV | parity even->odd CV | block low->high CV | block high->low CV | Status |
|---:|---:|---:|---:|---:|---|
| 0.12 | 0.5530 | 1.1029 | 0.5967 | 0.4095 | FAIL |
| 0.16 | 0.4666 | 1.1092 | 0.6984 | 0.4269 | FAIL |
| 0.20 | 0.3834 | 1.1069 | 0.7307 | 0.4417 | FAIL |
| 0.24 | 0.3420 | 1.1010 | 0.7592 | 0.4557 | FAIL |
| 0.28 | 0.4460 | 1.0954 | 0.8130 | 0.4695 | FAIL |

```txt
envelope_v1 parity criterion >=3 consecutive => FAIL (run=0)
envelope_v1 block criterion >=3 consecutive => FAIL (run=0)
envelope_v1 combined criterion >=3 consecutive => FAIL (run=0)
```

## Interpretacao

O envelope `sqrt(X log X)` nao estabiliza o canal. O deslocamento por condutor/gamma em `sqrt(N)/(2*pi)` tambem nao ajuda; na verdade piora o split inverso da paridade.

O padrao mais forte continua sendo assimetria de holdout: alguns sentidos isolados melhoram, mas o split inverso permanece instavel. Isso enfraquece a interpretacao de que o problema era apenas envelope global ausente.

## Red Team

**Possivel contraexemplo:** Em `v0`, `sigma=0.20` tem `parity odd->even CV=0.2863`, abaixo do limiar.

**Risco de artefato:** Alto se selecionar apenas o melhor sentido. O sentido `even->odd` falha com CV maior que `1.03` em todos os sigmas para `v0` e maior que `1.09` para `v1`.

**Metrica mede o avanco real?** Parcial. O teste remove scan de `alpha` e usa envelope pre-registrado, mas ainda usa media de treino para centralizar.

**Explicacao alternativa:** O observavel `SE(X)` pode estar incompleto: faltam termos locais ruins, termo archimedeano aditivo correto, ou a estatistica deve ser formulada diretamente no lado dos zeros em vez de normalizar a soma aritmetica.

**Conclusao:** manter como R1/falhou. Nao rodar `1M` baseado nos envelopes simples.

## Proximo Passo

Antes de insistir em escala, fazer uma auditoria teorica do observavel:

1. Incluir explicitamente fatores locais ruins para `p | N`.
2. Separar envelope de variancia de termo medio archimedeano aditivo.
3. Comparar contra um controle sintético com coeficientes Sato-Tate/ruido calibrado para verificar se o pipeline detecta uma lei conhecida.
