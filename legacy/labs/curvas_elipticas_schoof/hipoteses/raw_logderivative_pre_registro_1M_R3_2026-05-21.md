# Pre-Registro R3 — Raw Logderivative 12528.a1 em 1M

## Autor

Guilherme Farias Lima

## Status

Pre-registro para tentativa de promocao R3

## Nivel de Rigor

R2 -> candidato R3 se passar

## Hipotese

Se o observavel `raw_logderivative` capturado em `300k`, `380k` e `500k`
representa uma estrutura espectral robusta da curva `12528.a1`, entao ele deve
manter o criterio calibrado em `1M` sem alterar protocolo.

## Observavel Primario

```txt
raw_logderivative(X,sigma) =
  sum_{p^k} ck(p,k) log(p) exp(-0.5*(log(p^k/X)/sigma)^2)
```

Sem centralizacao Sato-Tate no lado real.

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
cache: dados/ap_cache_lmfdb_12528a1.tsv
```

## Criterio de Sucesso

```txt
rms_z em [0.70,1.30]
q10-q90 coverage >= 0.70
PASS em pelo menos 3 sigmas consecutivos
```

## Criterio de Promocao R3

Promover para R3 apenas se todos forem verdadeiros:

1. ground truth `22/22 PASS`;
2. `1M raw_primary` passa com `run >= 3`;
3. nenhum parametro do protocolo e alterado apos o resultado;
4. o output completo e salvo;
5. cache/logs permitem reproduzir a execucao;
6. Red Team nao encontra erro de implementacao no observavel.

## Criterio de Fracasso

Nao promover se:

```txt
run < 3
ou qcov < 0.70 nos sigmas candidatos
ou a execucao nao conclui
ou for necessario alterar observavel/sigmas/nulo/arch/limiar
```

## Red Team Previo

**Risco de selecao pos-hoc:** Reduzido por repeticoes em `380k` e `500k`, mas
nao eliminado.

**Risco de nulo inadequado:** Medio. O nulo Sato-Tate pareado calibra a metrica,
mas nao prova a formula explicita.

**Risco de max_abs_z:** Deve ser reportado como diagnostico. Nao pode virar
criterio pos-hoc.

**Conclusao permitida se passar:** Resultado experimental R3 para o protocolo
computacional especifico, nao teorema.
