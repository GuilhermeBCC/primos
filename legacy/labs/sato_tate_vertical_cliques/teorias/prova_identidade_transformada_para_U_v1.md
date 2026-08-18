# Identidade transformada e reducao ao sublema U

## Autor

Guilherme Farias Lima

## Status

Proposicao demonstrada

## Nivel de Rigor

R3

## Enunciado

Seja `p == 1 mod 4`, `B` um caractere quartico, `chi=B^2` e

```txt
a_lambda=-sum_x chi(x(x-1)(x-lambda)).
```

Entao

```txt
-1-sum_lambda B(lambda(lambda-1))*a_lambda=J(B,B)^2.
```

## Prova

Como

```txt
x(x-1)(x-lambda)=x(1-x)(lambda-x),
```

temos

```txt
a_lambda=-sum_x chi(x(1-x)(lambda-x)).
```

Tambem,

```txt
B(lambda(lambda-1))
=B(-1)B(lambda)B(1-lambda).
```

Os termos `lambda=0,1` se anulam porque os caracteres multiplicativos valem zero em `0`. Portanto

```txt
Se := -1-sum_lambda B(lambda(lambda-1))*a_lambda
   = -1+B(-1)U,
```

onde

```txt
U=sum_{lambda,x} B(lambda)B(1-lambda)
  *chi(x(1-x)(lambda-x)).
```

Pelo sublema demonstrado em `teorias/prova_3f2_sublema_U_v2.md`,

```txt
U=B(-1)*(J(B,B)^2+1).
```

Como `B(-1)^2=1`, segue

```txt
Se=-1+J(B,B)^2+1=J(B,B)^2.
```

## Validacao Independente

- Arquivo: `validacoes/auditoria_identidade_transformada_para_U.py`
- Resultado: `resultados/auditoria_identidade_transformada_para_U.txt`
- Escalas: 15 primos de 13 a 149.
- Controle forte: igualdade testada separadamente para cada `lambda`; zero falhas locais.
- Bordas: `lambda=0,1` nulas em todas as escalas.
- Status: `PASSOU`.

## Red Team

O teste termo a termo impede cancelamento global de sinais incorretos. O auditor recalcula `a_lambda`, o kernel reescrito, os dois pesos e `J(B,B)` sem importar a validacao anterior.

## Escopo e Limitacoes

A proposicao parte da definicao de `Se` acima. Ela nao demonstra que a decomposicao Selberg/fibras anterior produz esse `Se`; esse elo deve ser auditado separadamente.

## Referencias Internas

- `teorias/prova_3f2_sublema_U_v2.md`
- `teorias/auditoria_identidade_transformada_para_U_v1.md`
- `validacoes/auditoria_identidade_transformada_para_U.py`
- `resultados/auditoria_identidade_transformada_para_U.txt`
