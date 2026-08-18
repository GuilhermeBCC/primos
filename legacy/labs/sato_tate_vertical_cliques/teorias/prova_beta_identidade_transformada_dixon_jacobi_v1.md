# Prova Beta da Identidade Transformada por Dixon-Jacobi

> **PROMOVIDA NO ESCOPO AUTONOMO.** A identidade definida nesta nota foi demonstrada em `prova_identidade_transformada_para_U_v1.md`. A cadeia anterior que produz `Se` permanece em revisao.

## Autor

Guilherme Farias Lima

## Status

Reducao beta; o sublema `U` foi demonstrado em R3, mas a cadeia anterior permanece em revisao.

## Nivel de Rigor

R2-beta

## Resumo

A etapa anterior reduziu a avaliacao Selberg por fibras a:

```txt
Se = -1 - sum_{lambda != 0,1} B(lambda(lambda-1)) a_lambda,
B = rho^-1,
a_lambda = -sum_x chi(x(x-1)(x-lambda)).
```

Esta nota expande `a_lambda` e mostra que a identidade desejada:

```txt
Se = J(B,B)^2
```

e equivalente ao sublema Dixon/Jacobi:

```txt
U = B(-1)(J(B,B)^2 + 1),
```

onde:

```txt
U = sum_{lambda,x} B(lambda)B(1-lambda)chi(x(1-x)(lambda-x)).
```

O sublema foi demonstrado e auditado independentemente em `teorias/prova_3f2_sublema_U_v2.md`.

Atualizacao posterior: `teorias/prova_beta_reparam_appell_sublema_U_v1.md` reparametriza o mesmo sublema como uma soma Appell:

```txt
U = sum_{x,y} B(x)chi(1-x)B(y)chi(1-y)B(1-xy).
```

## Hipotese

Se `B=rho^-1` e `chi=B^2`, entao a soma de Legendre torcida:

```txt
-1 - sum_lambda B(lambda(lambda-1))a_lambda
```

e uma forma finita de Dixon/Selberg e deve colapsar para `J(B,B)^2`.

## Predicao

Para todo primo `p == 1 mod 4` testado:

```txt
U = B(-1)(J(B,B)^2 + 1)
```

e consequentemente:

```txt
-1 + B(-1)U = J(B,B)^2.
```

## Desenvolvimento

Comece de:

```txt
Se = -1 - sum_{lambda != 0,1} B(lambda(lambda-1))a_lambda.
```

Como os caracteres multiplicativos valem zero em `0`, podemos somar sobre todo `lambda in F_p` sem alterar a expressao. Usando:

```txt
a_lambda = -sum_x chi(x(x-1)(x-lambda)),
```

e `chi(-1)=1` para `p == 1 mod 4`, obtemos:

```txt
a_lambda = -sum_x chi(x(1-x)(lambda-x)).
```

Assim:

```txt
Se
= -1 + sum_{lambda,x} B(lambda(lambda-1))chi(x(1-x)(lambda-x)).
```

Agora:

```txt
B(lambda(lambda-1))
= B(lambda)B(lambda-1)
= B(-1)B(lambda)B(1-lambda).
```

Logo:

```txt
Se = -1 + B(-1)U,
```

com:

```txt
U = sum_{lambda,x} B(lambda)B(1-lambda)chi(x(1-x)(lambda-x)).
```

Portanto, provar `Se=J(B,B)^2` e equivalente a provar:

```txt
U = B(-1)(J(B,B)^2 + 1).
```

O termo `+1` e estrutural: sem ele, a constante `-1` de `Se=-1+B(-1)U` nao cancela corretamente.

## Sublema Dixon/Jacobi Resolvido

**Sublema:** Seja `B` um caractere quartico de `F_p` e `chi=B^2`. Entao:

```txt
sum_{lambda,x} B(lambda)B(1-lambda)chi(x(1-x)(lambda-x))
= B(-1)(J(B,B)^2 + 1).
```

**Status:** demonstrado em R3; ver `teorias/prova_3f2_sublema_U_v2.md` e `resultados/auditoria_definicao_3_10_U.txt`.

**Interpretacao:** esta e uma forma finita do padrao Dixon/Selberg: uma soma dupla com kernel `chi(x(1-x)(lambda-x))` e peso beta `B(lambda)B(1-lambda)` colapsa em quadrado de soma de Jacobi mais termo excepcional.

## Validacao Computacional

Arquivo:

```txt
validacoes/validacao_identidade_transformada_dixon_jacobi.py
```

Resultado:

```txt
resultados/validacao_identidade_transformada_dixon_jacobi.txt
```

Saida:

```txt
status: PASSOU
```

Primos testados:

```txt
13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149
```

## Red Team

**Hipotese avaliada:** a identidade transformada segue apenas por expansao de `a_lambda`.

**Ponto fraco resolvido:** a expansao reduz a prova a `U = B(-1)(J(B,B)^2+1)`, agora demonstrado e auditado independentemente.

**Risco de artefato:** baixo para sinais, porque a validacao testa simultaneamente `U`, `B(-1)(J^2+1)`, `Se=-1+B(-1)U`, a soma transformada direta e `J^2`.

**Explicacao alternativa:** o sublema pode ser uma identidade classica de Dixon/Selberg ja conhecida. Nesse caso, a contribuicao do lab e a normalizacao e encaixe com a cadeia `N_D -> Legendre -> Selberg`, nao a identidade isolada.

**Conclusao:** manter este documento em R2-beta ate auditar as passagens anteriores; o sublema isolado foi promovido a R3.

## Limitacoes

- O sublema `U = B(-1)(J(B,B)^2+1)` esta fechado em documento R3 separado.
- A forma Appell equivalente foi isolada em `teorias/prova_beta_reparam_appell_sublema_U_v1.md`, mas ainda nao avaliada formalmente.
- Ainda nao ha verificacao externa de precedencia.
- O mapa birracional da quartica para Legendre segue pendente em documento separado.

## Proximo Passo

Auditar a cadeia anterior que leva ao sublema:

```txt
U = B(-1)(J(B,B)^2 + 1)
```

por uma das rotas:

1. aplicar diretamente uma identidade de Selberg/Dixon finita;
2. expandir `chi(x(1-x)(lambda-x))` por caracteres multiplicativos e usar ortogonalidade;
3. avaliar a forma Appell `sum_{x,y} B(x)chi(1-x)B(y)chi(1-y)B(1-xy)`;
4. localizar a formula em Evans/Patterson/Anderson/Carlitz/Fuselier com normalizacao compatível.

## Referencias Internas

- `teorias/prova_beta_ND_legendre_v1.md`
- `teorias/prova_beta_avaliacao_total_selberg_j_v1.md`
- `validacoes/validacao_identidade_transformada_dixon_jacobi.py`
- `resultados/validacao_identidade_transformada_dixon_jacobi.txt`
- `teorias/prova_beta_reparam_appell_sublema_U_v1.md`
- `validacoes/validacao_reparam_appell_sublema_U.py`
- `resultados/validacao_reparam_appell_sublema_U.txt`
