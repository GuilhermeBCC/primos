# Pre-Registro — Raw Logderivative 12528.a1 em 380k

## Autor

Guilherme Farias Lima

## Status

Pre-registro experimental apos bloqueio de performance em 500k

## Nivel de Rigor

R1

## Contexto

A tentativa pre-registrada em `500k` foi interrompida por bloqueio de
performance no ultimo trecho de calculo de `a_p`, sem produzir resultado
calibrado. Este teste reduz a escala para `380k`, ainda acima de `300k`, sem
alterar o observavel nem o criterio.

## Observavel Primario

```txt
raw_logderivative(X,sigma) =
  sum_{p^k} ck(p,k) log(p) exp(-0.5*(log(p^k/X)/sigma)^2)
```

## Parametros Pre-Registrados

```txt
curva: lmfdb_12528a1
MAX_P: 380000
janelas: 10 adaptive
sigmas: {0.12,0.16,0.20,0.24,0.28}
nulos: 20 controles Sato-Tate deterministicos pareados por janela/sigma
arch: none
modo: raw_primary
```

## Criterio de Sucesso

```txt
rms_z em [0.70,1.30]
q10-q90 coverage >= 0.70
PASS em pelo menos 3 sigmas consecutivos
```

## Criterio de Fracasso

```txt
run < 3
ou cobertura q10-q90 < 0.70 nos sigmas candidatos
ou necessidade de alterar observavel, sigmas, arch ou limiar
```

## Conclusao Permitida

Se passar, o resultado permanece R1 forte e justifica uma solucao de
performance para repetir `500k`/`1M`. Se falhar, o passe em `300k` fica
enfraquecido como artefato de escala.
