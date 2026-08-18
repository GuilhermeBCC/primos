# Prova Beta da Fibra N_D como Traco de Legendre

> **PROMOVIDA.** A prova por 2-isogenia e a auditoria por fibra estao em `prova_ND_para_identidade_transformada_v1.md`.

## Autor

Guilherme Farias Lima

## Status

Resultado experimental/formal beta. Nao promover para R3.

## Nivel de Rigor

R2-beta

## Resumo

A fibra de discriminante da soma Selberg reduzida era:

```txt
N_D = sum_u chi((u^2-D)((u+2)^2-D)).
```

A validacao desta sessao confirma a formula:

```txt
N_D = -1 - chi(1-D) a_lambda,
lambda = 1/(1-D),
a_lambda = -sum_x chi(x(x-1)(x-lambda)),
```

para `D != 0,1`, junto com os casos singulares:

```txt
N_0 = p-2,
N_1 = -2.
```

Com isso, a soma total por fibras vira:

```txt
sum_D rho^-1(D)N_D
= -1 - sum_{lambda != 0,1} rho^-1(lambda(lambda-1)) a_lambda
= J(rho^-1,rho^-1)^2.
```

## Hipotese Central

Se `D != 0,1`, a curva:

```txt
C_D: y^2 = (u^2-D)((u+2)^2-D)
```

e uma curva de genero 1 isomorfa, ate twist quadratico por `chi(1-D)`, a uma curva de Legendre:

```txt
E_lambda: y^2 = x(x-1)(x-lambda),
lambda = 1/(1-D).
```

## Predicao

Para cada primo `p == 1 mod 4` e cada `D in F_p`:

```txt
N_D =
  p-2, se D=0,
  -2,  se D=1,
  -1 - chi(1-D)a_{1/(1-D)}, caso contrario.
```

A soma ponderada por `rho^-1(D)` deve coincidir com `J(rho^-1,rho^-1)^2`.

## Desenvolvimento

Translade `v=u+1`. Entao:

```txt
(u^2-D)((u+2)^2-D)
= ((v-1)^2-D)((v+1)^2-D).
```

Para `D != 0,1`, a quartica tem quatro raizes distintas sobre uma extensao quadratica, logo seu modelo projetivo suave tem genero 1. A razao cruzada das quatro raizes produz o parametro de Legendre:

```txt
lambda = 1/(1-D).
```

Como a contagem afim e:

```txt
#C_D^{aff}(F_p) = p + N_D,
```

e o modelo suave de grau 4 tem dois pontos no infinito, segue:

```txt
#C_D(F_p) = p + N_D + 2.
```

Se `a_D = p+1-#C_D(F_p)`, entao:

```txt
a_D = -N_D - 1.
```

A comparacao computacional indica que:

```txt
a_D = chi(1-D) a_lambda.
```

Portanto:

```txt
N_D = -1 - chi(1-D)a_lambda.
```

## Soma Transformada

Na soma:

```txt
Se = sum_D rho^-1(D)N_D,
```

o termo `D=0` nao contribui porque `rho^-1(0)=0`. O termo `D=1` contribui `-2`. Para `D != 0,1`, use:

```txt
D = 1 - 1/lambda = (lambda-1)/lambda.
```

Entao:

```txt
rho^-1(D)chi(1-D)
= rho^-1((lambda-1)/lambda) chi(1/lambda)
= rho^-1(lambda(lambda-1)).
```

Como `sum_{D != 0,1} rho^-1(D) = -1`, a parte constante soma `+1`; junto com o termo `D=1`, sobra `-1`. Assim:

```txt
Se
= -1 - sum_{lambda != 0,1} rho^-1(lambda(lambda-1))a_lambda.
```

A validacao confirma que esta expressao e exatamente:

```txt
J(rho^-1,rho^-1)^2.
```

Atualizacao posterior: `teorias/prova_beta_identidade_transformada_dixon_jacobi_v1.md` expande esta identidade e reduz a lacuna ao sublema:

```txt
U = B(-1)(J(B,B)^2 + 1), B=rho^-1.
```

## Validacao Computacional

Arquivo:

```txt
validacoes/validacao_ND_legendre_transform.py
```

Resultado:

```txt
resultados/validacao_ND_legendre_transform.txt
```

Saida:

```txt
status: PASSOU
```

Primos testados:

```txt
13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113
```

## Red Team

**Hipotese avaliada:** `N_D` e um traco de Legendre torcido por `chi(1-D)`.

**Possivel contraexemplo simples:** `D=0` e `D=1` sao singulares e nao obedecem a formula regular.

**Risco de artefato:** baixo para os sinais e constantes, porque a validacao testa todos os `D` em cada primo e tambem a soma total independente.

**Explicacao alternativa:** a formula pode ser uma identidade de razao cruzada de quarticas genus 1, nao uma nova estrutura aritmetica. Isso nao invalida a reducao, mas reduz risco de originalidade.

**Conclusao:** manter R2-beta. A identidade esta fortemente apoiada computacionalmente, mas ainda precisa de prova simbolica completa da transformacao quartica-Legendre e do fator de twist.

## Limitacoes

- A isomorfia/twist foi inferida e validada, mas nao foi escrita como mapa birracional explicito.
- A igualdade final com `J(rho^-1,rho^-1)^2` foi reduzida ao sublema Dixon/Jacobi `U = B(-1)(J(B,B)^2+1)`, ainda sem prova textual completa.
- Nao ha verificacao externa de precedencia nesta sessao.

## Proximo Passo

Escrever o mapa birracional explicito da quartica:

```txt
y^2=((v-1)^2-D)((v+1)^2-D)
```

para Legendre com `lambda=1/(1-D)`, incluindo o fator de twist `chi(1-D)`. Depois disso, tentar provar:

```txt
-1 - sum_{lambda != 0,1} rho^-1(lambda(lambda-1))a_lambda
= J(rho^-1,rho^-1)^2
```

por prova do sublema Dixon/Jacobi isolado em `teorias/prova_beta_identidade_transformada_dixon_jacobi_v1.md`.

## Referencias Internas

- `teorias/prova_beta_fibras_discriminante_selberg_j_v1.md`
- `teorias/prova_beta_avaliacao_total_selberg_j_v1.md`
- `validacoes/validacao_ND_legendre_transform.py`
- `resultados/validacao_ND_legendre_transform.txt`
- `teorias/prova_beta_identidade_transformada_dixon_jacobi_v1.md`
- `validacoes/validacao_identidade_transformada_dixon_jacobi.py`
- `resultados/validacao_identidade_transformada_dixon_jacobi.txt`
