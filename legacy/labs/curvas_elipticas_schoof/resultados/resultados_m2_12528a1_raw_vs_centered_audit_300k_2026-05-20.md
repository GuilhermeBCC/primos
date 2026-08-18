# Resultado — Auditoria Raw vs Sato-Tate Centered 12528.a1 300k

## Autor

Guilherme Farias Lima

## Status

Resultado experimental promissor, nao validado

## Nivel de Rigor

R1

## Hipotese

Se a centralizacao Sato-Tate aplicada termo a termo estiver deslocando o
observavel da derivada logaritmica aritmetica, entao o canal
`raw_logderivative`, usando `ck log(p)` sem subtrair a media Sato-Tate de
`k=2`, deve se comportar de forma diferente da versao `centered`.

## Predicao

O teste compara dois modelos no mesmo run:

```txt
centered:          (ck - E_ST[2cos(k theta)]) log(p)
raw_logderivative: ck log(p)
```

O criterio numerico foi mantido:

```txt
rms_z em [0.70,1.30]
q10-q90 coverage >= 0.70
PASS em pelo menos 3 sigmas consecutivos
```

## Validacao Computacional

```txt
[VALIDACAO]
hipotese: raw_logderivative evita artefato introduzido pela centralizacao Sato-Tate termo a termo
arquivo_teste: obsidian/labs/curvas_elipticas_schoof/codigo/m2_schoof.cpp
saida_completa: obsidian/labs/curvas_elipticas_schoof/resultados/m2_12528a1_300k_raw_vs_centered_audit_output_2026-05-20.txt
entrada: perfil=lmfdb_12528a1, MAX_P=300000, windows=10 adaptive, modo=calibrated_only
ground_truth: LMFDB 12528.a1 Frobenius traces 22/22 PASS
resultado_obtido: centered FAIL run=2; raw_logderivative PASS run=3
status: PROMISSOR; requer replicacao pre-registrada
nivel_rigor: R1
```

## Diagnostico do Termo k=2

A diferenca entre `centered` e `raw` e principalmente o deslocamento
deterministico de `k=2`:

```txt
centered - raw = +log(p) para k=2.
```

Na auditoria por janela, `k2/env` ficou tipicamente entre `0.05` e `0.16`.
Isso nao e grande o bastante para explicar sozinho todo o drift, mas e grande
o bastante para mover a metrica marginal em sigmas proximos ao limiar.

Exemplo em `sigma=0.20`:

| janela | raw/env | centered/env | k2/env |
|---|---:|---:|---:|
| [500,948] | +0.23698 | +0.31062 | +0.07364 |
| [948,1797] | -0.78636 | -0.65801 | +0.12835 |
| [3407,6460] | -1.49595 | -1.35404 | +0.14191 |
| [158236,300000] | +0.75908 | +0.86445 | +0.10537 |

## Resultado Calibrado

### Modelo Centered

| sigma | rms_z | qcov | status |
|---:|---:|---:|---|
| 0.12 | 0.7033 | 0.9000 | PASS |
| 0.16 | 0.6818 | 0.9000 | FAIL |
| 0.20 | 0.6940 | 0.9000 | FAIL |
| 0.24 | 0.7304 | 0.9000 | PASS |
| 0.28 | 0.7670 | 0.8000 | PASS |

`centered/none`: `FAIL (run=2)`.

### Modelo Raw Logderivative

| sigma | rms_z | qcov | status |
|---:|---:|---:|---|
| 0.12 | 0.7194 | 0.9000 | PASS |
| 0.16 | 0.6923 | 0.9000 | FAIL |
| 0.20 | 0.7064 | 0.8000 | PASS |
| 0.24 | 0.7472 | 0.8000 | PASS |
| 0.28 | 0.7905 | 0.8000 | PASS |

`raw/none`: `PASS (run=3)`.

As variantes `raw/subtract` e `raw/add` tambem passaram com `run=3`, mas o
termo archimedeano e pequeno e nao e a causa do passe.

## Interpretacao

Este e o primeiro teste em `300k` no protocolo calibrado em que um observavel
passa o criterio de `3` sigmas consecutivos. O ponto tecnico relevante e que o
observavel que passa e o da derivada logaritmica crua, nao o canal
centralizado por Sato-Tate.

Isso sugere que a centralizacao termo a termo pode ser inadequada para o
objeto aritmetico que se quer comparar com a formula explicita. A media
Sato-Tate e util para construir nulos sinteticos e envelopes, mas subtrai-la
diretamente do lado real muda o observavel.

## Red Team

**Risco de ajuste pos-hoc:** Alto. O canal `raw_logderivative` foi testado como
auditoria depois de falhas do canal `centered`. Portanto, o passe em `300k`
nao deve ser tratado como validacao.

**Risco de criterio fraco:** Medio. O passe ocorre em `sigma=0.20,0.24,0.28`;
`sigma=0.16` ainda falha por margem pequena.

**Risco de nulo inadequado:** Medio. Para o modelo raw, o nulo sintetico tambem
usa `2cos(k theta)` sem centralizacao. Isso e coerente para a comparacao, mas
a presenca de media nao nula em `k=2` altera a distribuicao de energia.

**Conclusao:** promover apenas para candidato R1 forte. Nao rodar `1M` ainda.

## Melhor Proximo Teste

Pre-registrar `raw_logderivative` como observavel primario e repetir em escala
intermediaria antes de `1M`, por exemplo `MAX_P=500000` ou `600000`, sem testar
novos observaveis no mesmo run. Criterio: manter `PASS` em pelo menos `3`
sigmas consecutivos e preservar cobertura q10-q90 `>=0.70`.
