# Prova da mask completa 511

## Autor

Guilherme Farias Lima

## Status

Proposicao validada no escopo `p == 1 mod 4`, `p` primo.

## Nivel de Rigor

R3.

## Resumo

Esta nota prova a formula exata para a unica orbita de assinatura `(6,3)` no
complemento das 512 masks:

```txt
S_511(p) = sum_{x,y,z em F_p} chi(x(x-1)y(y-1)z(z-1)(x-y)(x-z)(y-z))
         = 2u(p-4),
```

onde `p = A^2 + B^2`, `A` e impar, `u=A^2-B^2`, e `chi` e o caracter
quadratico. Esta e a mesma normalizacao usada em `J(p)=2u`.

O ponto central e somar primeiro na variavel `z`. A soma interna e uma soma
quartica de Legendre associada ao cross-ratio

```txt
lambda = x(1-y)/(x-y).
```

Depois da troca de variaveis, o peso externo fica constante em cada fibra de
tamanho `p-3`, e a formula colapsa para os dois lemas ja validados:

```txt
J(p) = sum_{x,y} chi(x(x-1)y(y-1)(x-y)) = 2u,
sum_lambda chi(lambda(lambda-1)) a_lambda = -2u.
```

## Definicoes

Para `lambda em F_p`, defina

```txt
a_lambda = - sum_t chi(t(t-1)(t-lambda)).
```

A convencao de soma e sobre todo `F_p`; fatores nulos contribuem `0`.

Defina

```txt
S_511 = sum_{x,y,z} chi(x(x-1)y(y-1)z(z-1)(x-y)(x-z)(y-z)).
```

## Lema Quartico

Para `x,y` admissiveis, isto e `x,y notin {0,1}` e `x != y`, escreva

```txt
lambda = x(1-y)/(x-y).
```

Entao

```txt
sum_z chi(z(z-1)(z-x)(z-y)) = -1 - chi(x-y) a_lambda.
```

Este e o lema quartico de Legendre usado previamente na prova da orbita G3 do
bloco `T5`. Ele e auditado aqui de novo, ponto a ponto, para todos os pares
`(x,y)` admissiveis nos primos testados.

## Decomposicao

Separando a soma em `z`, a parte dependente de `z` e exatamente a quartica
`z(z-1)(z-x)(z-y)`:

```txt
S_511 =
sum_{x,y} chi(x(x-1)y(y-1)(x-y))
          sum_z chi(z(z-1)(z-x)(z-y)).
```

Aplicando o lema quartico:

```txt
S_511 =
-J(p)
- sum_{x,y} chi(x(x-1)y(y-1)(x-y)) chi(x-y) a_lambda.
```

No dominio admissivel, `chi((x-y)^2)=1`, logo

```txt
S_511 =
-J(p)
- sum_{x,y} chi(x(x-1)y(y-1)) a_lambda.
```

## Fibras do cross-ratio

Fixado `lambda notin {0,1}`, a inversa da parametrizacao e

```txt
y = x(1-lambda)/(x-lambda),
```

com `x notin {0,1,lambda}`. Portanto cada fibra tem tamanho `p-3`.

Na fibra,

```txt
y - 1 = -lambda(x-1)/(x-lambda),
```

e entao

```txt
x(x-1)y(y-1)
= -lambda(1-lambda) x^2 (x-1)^2/(x-lambda)^2.
```

Como `p == 1 mod 4`, `chi(-1)=1`; assim

```txt
chi(x(x-1)y(y-1)) = chi(lambda(1-lambda))
                  = chi(lambda(lambda-1)).
```

Logo

```txt
sum_{x,y} chi(x(x-1)y(y-1)) a_lambda
= (p-3) sum_lambda chi(lambda(lambda-1)) a_lambda.
```

## Conclusao

Usando os lemas auxiliares R3:

```txt
J(p) = 2u,
sum_lambda chi(lambda(lambda-1)) a_lambda = -2u,
```

obtemos

```txt
S_511
= -2u - (p-3)(-2u)
= 2u(p-4).
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_mask511_completa.py`
- Resultado: `resultados/auditoria_mask511_completa.txt`
- Status: `PASSOU`

A auditoria recalcula:

1. a soma direta tripla da mask 511;
2. a identidade quartica para todos os pares admissiveis `(x,y)`;
3. a bijecao de fibras `lambda <-> (x,y)`;
4. a constancia do peso em cada fibra;
5. `J(p)=2u`;
6. `sum chi(lambda(lambda-1))a_lambda=-2u`;
7. a decomposicao final `S_511=2u(p-4)`.

## Red Team

**Possivel contraexemplo:** primos `p == 3 mod 4` nao estao no escopo, pois a
frente de cliques de Paley exige `p == 1 mod 4` e a prova usa `chi(-1)=1`.

**Risco de artefato:** baixo no escopo testado; a auditoria verifica a prova por
subidentidades locais, nao apenas por ajuste numerico global.

**Risco de benchmark injusto:** nao aplicavel; o resultado e identidade exata.

**Explicacao alternativa:** a formula poderia ser vista como discriminante dos
cinco pontos `{0,1,x,y,z}` em `P^1`. Essa leitura e compativel, mas nao e usada
como prova aqui.

**Conclusao:** promover a mask 511 a R3 no escopo `p == 1 mod 4`.

## Limitacoes

- A prova cobre apenas a orbita unica `(6,3)`/mask `511`.
- As orbitas `(5,3)` reps `479` e `495` continuam pendentes.
- A derivacao depende dos lemas auxiliares `J=2u` e do momento linear torcido,
  ja validados separadamente no lab.

## Proximos Testes

1. Provar as orbitas `(5,3)` reps `479` e `495`, ambas com formula `-12-6u`.
2. Verificar se elas surgem como bordas/remocoes controladas da mask completa.
3. Depois atacar as 9 orbitas `(4,2)` por maquinas de soma quadratica e borda.
