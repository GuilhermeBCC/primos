# R3 Experimental — Raw Logderivative 12528.a1 em 1M

## Autor

Guilherme Farias Lima

## Status

Resultado experimental R3 para o protocolo computacional especificado

## Nivel de Rigor

R3 experimental

## Escopo da Conclusao

Este resultado valida experimentalmente o protocolo `raw_logderivative` para a
curva `12528.a1` nas escalas testadas. Nao e prova formal da formula explicita
nem teorema sobre curvas elipticas em geral.

## Pre-Registro

Arquivo:

```txt
obsidian/labs/curvas_elipticas_schoof/hipoteses/raw_logderivative_pre_registro_1M_R3_2026-05-21.md
```

## Hipotese

Se o observavel `raw_logderivative` capturado em `300k`, `380k` e `500k`
representa uma estrutura espectral robusta da curva `12528.a1`, entao ele deve
manter o criterio calibrado em `1M` sem alterar protocolo.

## Parametros Fixos

```txt
curva: lmfdb_12528a1
MAX_P: 1000000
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
hipotese: raw_logderivative mantem criterio calibrado em 1M
arquivo_teste: obsidian/labs/curvas_elipticas_schoof/codigo/m2_schoof.cpp
saida_completa: obsidian/labs/curvas_elipticas_schoof/resultados/m2_12528a1_1M_raw_primary_output_2026-05-21.txt
entrada: perfil=lmfdb_12528a1, MAX_P=1000000, windows=10 adaptive, modo=raw_primary
ground_truth: LMFDB 12528.a1 Frobenius traces 22/22 PASS
resultado_obtido: raw/none PASS run=5
status: PASSOU; R3 experimental para este protocolo
nivel_rigor: R3
```

## Resultado 1M

```txt
primos: 78498
Tempo a_p: 969.6s
cache loaded: 41538
cache hits: 41703
cache misses: 36960
cache stored apos run: 78498
power_events: 204
smooth_events: 78699
```

## Tabela Calibrada

| sigma | rms_z | max_abs_z | qcov | low_z | high_z | status |
|---:|---:|---:|---:|---:|---:|---|
| 0.12 | 0.7474 | 1.0936 | 0.8000 | -0.347 | -0.864 | PASS |
| 0.16 | 0.7328 | 1.0573 | 0.9000 | -0.356 | -0.845 | PASS |
| 0.20 | 0.7365 | 1.0949 | 0.8000 | -0.370 | -0.844 | PASS |
| 0.24 | 0.7594 | 1.1584 | 0.7000 | -0.400 | -0.847 | PASS |
| 0.28 | 0.7906 | 1.2143 | 0.7000 | -0.435 | -0.851 | PASS |

`raw/none`: `PASS (run=5)`.

## Reproducibilidade em Escalas

| escala | resultado | observacao |
|---:|---|---|
| 300k | PASS `run=3` | descoberto na auditoria raw vs centered |
| 380k | PASS `run=4` | pre-registrado apos cache/checkpoint |
| 500k | PASS `run=4` | pre-registrado, cache ativo |
| 1M | PASS `run=5` | pre-registro R3 |

## Segmentos 1M

```txt
[1003,132074]     primes=12165 hits=12165 misses=0    dt=0.001558s
[132075,263146]   primes=10745 hits=10745 misses=0    dt=0.001850s
[263147,394218]   primes=10337 hits=10337 misses=0    dt=0.001210s
[394219,525290]   primes=10048 hits=8123  misses=1925 dt=51.026947s
[525291,656362]   primes=9833  hits=0     misses=9833 dt=263.795764s
[656363,787434]   primes=9718  hits=0     misses=9718 dt=254.337083s
[787435,918506]   primes=9614  hits=0     misses=9614 dt=243.915556s
[918507,1000000]  primes=5870  hits=0     misses=5870 dt=156.523215s
```

## Interpretacao

O protocolo `raw_logderivative` passou no teste pre-registrado de `1M` com
todos os cinco sigmas. Isso fortalece a leitura de que o lado real deve usar a
derivada logaritmica crua, enquanto o nulo Sato-Tate entra como calibracao
estatistica pareada, nao como subtracao termo a termo no observavel real.

O resultado tambem corrige a trilha anterior:

- CV bruto foi rejeitado como metrica;
- normalizacoes locais e scans de `alpha` foram rejeitados por fragilidade;
- termo archimedeano integral foi derivado e testado, mas pequeno;
- `centered` falhou;
- `raw_logderivative` passou em escalas crescentes com protocolo fixo.

## Red Team

**Contraexemplo simples:** Nao testado em outras curvas. O resultado e para
`12528.a1`.

**Risco de artefato de implementacao:** Reduzido por ground truth `22/22`,
cache reproduzivel e repeticao em varias escalas. Ainda requer revisao
independente do codigo para promocao alem de R3 experimental.

**Risco de nulo inadequado:** Medio. O nulo Sato-Tate pareado e calibracao
estatistica, nao derivacao formal da distribuicao finita por janela.

**Risco de selecao pos-hoc:** Reduzido, porque `380k`, `500k` e `1M` foram
executados apos pre-registro do `raw_logderivative`. Nao eliminado, pois o
observavel foi descoberto por auditoria apos tentativas anteriores.

**Max_abs_z:** Permanece diagnostico, nao criterio. Em `1M`, ficou entre
`1.0573` e `1.2143`, sem anomalia forte.

**Conclusao Red Team:** Promover para R3 experimental do protocolo
computacional especifico. Nao promover para teorema nem generalizacao.

## Limites Conhecidos

1. Apenas uma curva LMFDB foi testada como caso principal.
2. O nulo usa 20 controles deterministicos; mais seeds poderiam reduzir ruido.
3. O resultado e experimental; nao fornece prova formal.
4. O protocolo ainda deve ser testado em curvas controle.

## Proximos Testes

1. Reexecutar `1M raw_primary` usando cache cheio para confirmar reproducao
   rapida.
2. Rodar uma curva controle nao-CM/generica com o mesmo protocolo.
3. Aumentar controles sinteticos de `20` para `50` em um run diagnostico,
   mantendo o resultado R3 separado.
4. Preparar uma nota teorica explicando por que o lado real deve ser
   `raw_logderivative`, nao `centered`.
