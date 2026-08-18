# Auditoria do elo identidade transformada para U

## Autor

Guilherme Farias Lima

## Status

Auditoria exata

## Nivel de Rigor

R3 candidato

## Hipotese

Para `B` quartico, `chi=B^2` e

```txt
a_lambda=-sum_x chi(x(x-1)(x-lambda)),
Se=-1-sum_lambda B(lambda(lambda-1))*a_lambda,
```

vale termo a termo

```txt
-B(lambda(lambda-1))*a_lambda
=B(-1)B(lambda)B(1-lambda)
 *sum_x chi(x(1-x)(lambda-x)).
```

Logo `Se=-1+B(-1)U`.

## Predicao

As duas expressoes devem coincidir para cada `lambda`, nao apenas depois da soma. Os termos `lambda=0,1` devem ser zero em ambos os lados.

## Criterio de Sucesso

Zero falhas locais em pelo menos cinco primos, bordas nulas e igualdade global com `J(B,B)^2` usando o sublema `U` ja demonstrado.

## Criterio de Fracasso

Qualquer falha por `lambda`, sinal incorreto ou contribuicao nao nula nas bordas.

## Criterio de Morte da Hipotese

**Criterio de morte:** uma unica falha exata apos validar a aritmetica quartica basal.

**Numero maximo de tentativas antes de pivotar:** duas, sendo a segunda apenas para bug demonstrado no auditor.

**Sinal minimo para continuar:** zero falhas em todas as escalas.

**Custo estimado de continuar:** baixo.

## Validacao

- Arquivo: `validacoes/auditoria_identidade_transformada_para_U.py`
- Resultado: `resultados/auditoria_identidade_transformada_para_U.txt`
- Aritmetica: inteiros gaussianos exatos.
- Aleatoriedade: nenhuma.

## Red Team

O teste local impede que erros de sinal se cancelem na soma global. A implementacao recalcula `a_lambda`, o kernel reescrito, os pesos e `J(B,B)` sem importar o teste anterior.

