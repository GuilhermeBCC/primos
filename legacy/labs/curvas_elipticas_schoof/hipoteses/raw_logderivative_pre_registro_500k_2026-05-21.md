# Pre-Registro — Raw Logderivative 12528.a1 em Escala Intermediaria

## Autor

Guilherme Farias Lima

## Status

Pre-registro experimental

## Nivel de Rigor

R1

## Hipotese

Se o passe observado em `300k` nao for artefato de selecao pos-hoc, entao o
observavel `raw_logderivative` deve manter consistencia contra os controles
Sato-Tate pareados em uma escala intermediaria maior.

## Observavel Primario

O unico observavel primario deste teste e:

```txt
raw_logderivative(X,sigma) =
  sum_{p^k} ck(p,k) log(p) exp(-0.5*(log(p^k/X)/sigma)^2)
```

Sem centralizacao Sato-Tate no lado real:

```txt
nao usar: ck - E_ST[2cos(k theta)]
usar:     ck
```

## Parametros Pre-Registrados

```txt
curva: lmfdb_12528a1
MAX_P: 500000
janelas: 10 adaptive
sigmas: {0.12,0.16,0.20,0.24,0.28}
nulos: 20 controles Sato-Tate deterministicos pareados por janela/sigma
arch: none
modo: raw_primary
```

## Criterio de Sucesso

O teste apoia a hipotese apenas se:

```txt
rms_z em [0.70,1.30]
q10-q90 coverage >= 0.70
PASS em pelo menos 3 sigmas consecutivos
```

## Criterio de Fracasso

O teste enfraquece a hipotese se:

```txt
run < 3
ou cobertura q10-q90 < 0.70 nos sigmas candidatos
ou o passe depender de alterar sigmas, limiar, arch ou observavel
```

## Red Team Previo

**Risco de ajuste pos-hoc:** Alto no resultado de origem em `300k`. Este teste
reduz o risco apenas se mantiver exatamente o observavel e criterio acima.

**Risco de escala insuficiente:** Medio. `500k` ainda e escala intermediaria,
nao validacao final.

**Conclusao permitida se passar:** Promissor R1 forte, candidato a teste `1M`.

**Conclusao permitida se falhar:** O passe em `300k` deve ser tratado como
fragil ou artefato de escala.
