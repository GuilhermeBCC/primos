# Prova Beta das Orbitas Corretivas de c3(Gamma)

> Atualizacao de 2026-07-19: as quatro identidades pendentes desta nota foram
> fechadas. `J=2u` esta em R3 (`teorias/prova_composicao_j_2u_v1.md`); os
> momentos lineares (`sum a_v = -2`, `sum chi(v)a_v = -2`,
> `sum chi(v(v-1))a_v = -2u`), as bordas `-2` e a involucao afim
> `orbita_2 = orbita_1` estao provados em
> `teorias/prova_momentos_lineares_av_v1.md` com auditoria em
> `validacoes/auditoria_momentos_lineares_av.py`. Pendencia restante para R3
> completo: contabilidade formal das reparametrizacoes (`y=xv`, `z=xt`,
> bordas `chi(f)^2`), hoje validada contra soma direta em primos pequenos.
>
> Atualizacao de 2026-07-20: a pendencia de contabilidade formal dos 21
> corretivos foi fechada em `teorias/prova_orbitas_corretivas_21_v1.md`, com
> auditoria `validacoes/auditoria_contabilidade_21_corretivos.py`. Esta nota
> beta fica preservada como historico da reducao; nao usar como fonte final.

## Autor

Guilherme Farias Lima

## Status

Nota de prova beta preservada como historico. A versao final para os 21
corretivos e `teorias/prova_orbitas_corretivas_21_v1.md`.

## Nivel de Rigor

Superada. Ver versao R3 em `teorias/prova_orbitas_corretivas_21_v1.md`.

## Resumo

Esta nota consolida a reducao das 5 orbitas corretivas sem `T5` que aparecem na expansao de `c_3(Gamma)`.

O resultado experimental consolidado e:

```txt
orbita_corretiva_1 = -24 - 12u
orbita_corretiva_2 = -24 - 12u
orbita_corretiva_3 = -12 - 6u
orbita_corretiva_4 = -12 - 6u
orbita_corretiva_5 = -12 - 6u
```

Logo:

```txt
soma_21_corretivos = -84 - 42u.
```

Esta nota nao promove a identidade a teorema. Ela separa o que ja foi reduzido por mudancas de variaveis do que ainda precisa de prova por somas de Jacobi/Jacobsthal.

## Problema

Na expansao de:

```txt
6 c_3(Gamma)
 = sum_{x,y,z}
   R(x)R(x-1)R(y)R(y-1)R(z)R(z-1)
   R(x-y)R(x-z)R(y-z),
```

os 36 monomios das tres assinaturas candidatas separam-se em:

```txt
15 monomios com T5: 15T5
21 monomios sem T5: -84 - 42u
```

O objetivo desta nota e organizar a segunda parte.

## Hipotese Central

As 5 orbitas corretivas sem `T5` sao somas ciclotomicas/Jacobsthal de baixa ordem. Elas podem passar por tracos de Legendre lineares, mas esses termos lineares colapsam para expressoes em `u`, sem gerar momento quadratico `T5`.

## Definicoes

Para `p == 1 mod 4`, escreva:

```txt
p = a^2 + b^2,  a impar, b par
u = a^2 - b^2.
```

Se `chi` e o caractere quadratico modulo `p`, o traco da familia de Legendre e:

```txt
a_v = - sum_t chi(t(t-1)(t-v)).
```

Na expansao dos indicadores:

```txt
R(f) = (chi(f) + chi(f)^2)/2,
```

fatores nao selecionados como `chi(f)` continuam impondo restricoes via `chi(f)^2`, isto e, `f != 0`. Esse ponto e essencial: remover esses fatores desloca constantes de borda.

## Orbitas e Representantes

### Orbita 3

Representante:

```txt
x*x-1*y*y-1*x-y*x-z*y-z
```

Soma representativa:

```txt
S3 = sum chi(x(x-1)y(y-1)(x-y)(x-z)(y-z))
```

A soma completa em `z` usa:

```txt
sum_z chi((z-x)(z-y)) = -1, se x != y.
```

Mas a soma correta exclui `z=0,1`, pelos fatores `chi(z)^2 chi(z-1)^2`.

Validado:

```txt
J = sum_{x,y} chi(x(x-1)y(y-1)(x-y)) = 2u
representante_3 = -4 - 2u
orbita_3 = -12 - 6u
```

Identidade pendente:

```txt
J = 2u.
```

### Orbitas 4 e 5

Representantes:

```txt
orbita_4: x*x-1*y*z*x-y*x-z*y-z
orbita_5: x*x-1*y-1*z-1*x-y*x-z*y-z
```

A orbita 5 e a transladada da orbita 4 por:

```txt
X=x-1, Y=y-1, Z=z-1.
```

Para a orbita 4, use `y=xv`. A soma cubica em `z` vira:

```txt
sum_z chi(z(z-x)(z-xv)) = -chi(x)a_v.
```

Validado para cada uma:

```txt
parte_linear_em_a_v = -2 - 2u
borda = -2
representante = -4 - 2u
orbita = -12 - 6u
```

Identidade pendente:

```txt
sum_v peso(v)a_v = -2 - 2u.
```

### Orbitas 1 e 2

Representantes:

```txt
orbita_1: x*x-1*y*y-1*z*x-y*x-z
orbita_2: x*x-1*y*y-1*z-1*x-y*x-z
```

Use:

```txt
y=xv, z=xt.
```

Para a orbita 1, a soma interna em `x` contem:

```txt
sum_x chi(x(x-1)(xv-1)) = -chi(v)a_{1/v}.
```

A borda removida por `z-1 != 0` corresponde a `x != 1/t`.

Para a orbita 2, a troca `z` por `z-1` leva ao cubico:

```txt
(x-1)(xv-1)(xt-1).
```

Validado para cada uma:

```txt
parte_cubica_ou_linear = -2 - 2u
borda = -2
representante = -4 - 2u
orbita = -24 - 12u
```

Identidades pendentes:

```txt
soma dupla em v,t da orbita 1 = -2 - 2u
soma cubica em v,t da orbita 2 = -2 - 2u
```

## Validacao Computacional

Arquivos principais:

```txt
validacoes/analise_orbitas_21_corretivos.py
validacoes/validacao_reparam_orbita_corretiva_1.py
validacoes/validacao_reparam_orbita_corretiva_2.py
validacoes/validacao_reparam_orbita_corretiva_3.py
validacoes/validacao_reparam_orbita_corretiva_4.py
validacoes/validacao_reparam_orbita_corretiva_5.py
```

Resultados:

```txt
resultados/analise_orbitas_21_corretivos.txt
resultados/validacao_reparam_orbita_corretiva_1.txt
resultados/validacao_reparam_orbita_corretiva_2.txt
resultados/validacao_reparam_orbita_corretiva_3.txt
resultados/validacao_reparam_orbita_corretiva_4.txt
resultados/validacao_reparam_orbita_corretiva_5.txt
```

Status computacional: `PASSOU` em amostra finita.

Limite: alguns testes usam soma direta apenas em primos menores e forma colapsada nos primos maiores por custo computacional. A validade formal depende de provar as identidades auxiliares.

## Red Team

**Possivel contraexemplo:** remover fatores `chi(f)^2` dos fatores nao selecionados desloca constantes.

**Resultado:** isso ocorreu na primeira tentativa da orbita 3. A soma ingenua dava `-6u`; a soma correta, preservando bordas, deu `-12 - 6u`.

**Risco de artefato:** as formas colapsadas foram usadas em primos maiores depois de validacao direta em primos pequenos.

**Mitigacao:** manter os scripts diretos para sanity check e exigir prova formal antes de promover.

**Explicacao alternativa:** as orbitas corretivas podem ser apenas formulas classicas de Jacobi/Jacobsthal em notacao multivariada.

**Conclusao:** manter beta. Nao declarar novidade.

## Evidencia Formal

Demonstracao completa: nao.

Reducoes formais parciais:

1. uso de `sum_z chi((z-x)(z-y))=-1` para a orbita 3;
2. uso de mudancas `y=xv`, `z=xt` para orbitas 1 e 2;
3. uso de `y=xv` e translacao `x -> x-1` para orbitas 4 e 5;
4. identificacao explicita das bordas impostas por `chi(f)^2`.

Identidades ainda pendentes:

```txt
J = 2u
sum_v peso(v)a_v = -2 - 2u
soma dupla/cubica em v,t = -2 - 2u
borda = -2
```

## Originalidade

Verificacao externa: parcial.

As referencias de Katre-Rajwade e Parnami-Agrawal-Rajwade sao precedentes fortes para Jacobi sums, cyclotomic numbers e formulas em `u`.

Nao foi verificado precedente direto para esta decomposicao monomial de `c_3(Gamma)`. Isso nao prova originalidade.

## Limitacoes

- A nota nao prova as identidades auxiliares.
- A equivalencia com formulas classicas de Jacobi/Jacobsthal ainda precisa de transcricao/OCR das referencias.
- A reducao vale no escopo `p == 1 mod 4`; fora desse escopo, sinais como `chi(-1)` mudam.
- O resultado ainda nao cobre o complemento dos 512 monomios.

## Proximos Testes

1. Provar `J=2u` por soma de Jacobi/Jacobsthal.
2. Provar a soma linear ponderada em `a_v`.
3. Provar as somas em `v,t` das orbitas 1 e 2.
4. Conectar cada identidade a uma formula classica ou registrar ausencia de precedente direto.
5. Depois disso, atacar o complemento dos 512 monomios.

## Referencias

- `teorias/derivacao_c3_gamma_ciclotomica_v1_beta.md`
- `referencias/PRECEDENCIA_C5_T5.md`
- `referencias/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers.pdf`
- `referencias/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus.pdf`
- `referencias/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal.pdf`
