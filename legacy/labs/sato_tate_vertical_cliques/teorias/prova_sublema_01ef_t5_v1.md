# Prova do Sublema `R_01ef(p)=T5(p)`

## Autor

Guilherme Farias Lima

## Status

Proposicao demonstrada para a normalizacao interna do lab.

## Nivel de Rigor

R3 para o sublema reduzido.

## Resumo

Esta nota fecha o ponto pendente da classe vertical `01ef`: a soma reduzida

```txt
R_01ef(p) =
  sum* chi(x*y*z*(1-x)*(1-y)*(1-z)*(x-z)*(y-z))
```

coincide com

```txt
T5(p) = sum_{v != 0,1} chi(v)a_v^2 + p - 3,
```

onde

```txt
a_v = - sum_t chi(t(t-1)(t-v)).
```

Aqui `sum*` percorre `x,y,z` distintos e fora de `{0,1}`, e `p == 1 mod 4`.

## Proposicao

Para todo primo `p == 1 mod 4`,

```txt
R_01ef(p) = T5(p).
```

## Demonstracao

Como `p == 1 mod 4`, temos `chi(-1)=1`.

Defina

```txt
F_v(t) = chi(t(1-t)(t-v)).
```

Pela convencao do lab,

```txt
a_v = - sum_t chi(t(t-1)(t-v)).
```

Como `chi(-1)=1`, isto equivale a

```txt
a_v = - sum_t F_v(t)
```

e, portanto, `a_v^2 = (sum_t F_v(t))^2`.

Considere a soma irrestrita

```txt
B(p) = sum_{v != 0,1} chi(v(1-v)) a_v^2.
```

Expandindo o quadrado:

```txt
B(p) =
  sum_{v != 0,1} sum_{x,y}
    chi(v(1-v)) F_v(x)F_v(y).
```

Isto e

```txt
B(p) =
  sum_{v != 0,1} sum_{x,y}
    chi(v(1-v)x(1-x)(x-v)y(1-y)(y-v)).
```

Os termos com `x in {0,1,v}` ou `y in {0,1,v}` sao zero. Logo a unica
diferenca entre `B(p)` e `R_01ef(p)` e a diagonal `x=y`.

Na diagonal:

```txt
F_v(x)^2 =
  1, se x notin {0,1,v},
  0, caso contrario.
```

Assim, para cada `v != 0,1`, a contribuicao diagonal e

```txt
(p-3) chi(v(1-v)).
```

Usando a soma quadratica padrao

```txt
sum_{v in F_p} chi(v(1-v)) = -1,
```

e observando que os termos `v=0,1` sao zero, a diagonal total e

```txt
D(p) = -(p-3).
```

Portanto,

```txt
B(p) = R_01ef(p) + D(p) = R_01ef(p) - (p-3),
```

isto e,

```txt
R_01ef(p) = B(p) + p - 3.
```

Resta trocar o peso `chi(v(1-v))` pelo peso `chi(v)`.

As transformacoes de Legendre dao:

```txt
a_{1-v} = a_v,
a_{1/v} = chi(v)a_v.
```

A primeira segue da mudanca `t -> 1-t`. A segunda segue da mudanca
`t -> t/v`. Em ambos os casos usa-se `chi(-1)=1`.

Aplicando `v -> 1/v` em `B(p)`:

```txt
B(p)
= sum_{v != 0,1} chi((1/v)(1-1/v)) a_{1/v}^2
= sum_{v != 0,1} chi(v-1) a_v^2.
```

Como `chi(-1)=1`,

```txt
chi(v-1)=chi(1-v).
```

Aplicando agora `v -> 1-v` e usando `a_{1-v}=a_v`,

```txt
B(p)
= sum_{v != 0,1} chi(1-v)a_v^2
= sum_{v != 0,1} chi(v)a_v^2.
```

Logo,

```txt
R_01ef(p)
= B(p) + p - 3
= sum_{v != 0,1} chi(v)a_v^2 + p - 3
= T5(p).
```

Isto prova o sublema.

## Validacao Computacional

- Arquivo: `validacoes/validacao_bordas_diagonais_01ef_t5.py`
- Resultado: `resultados/validacao_bordas_diagonais_01ef_t5.txt`
- Status: `PASSOU`
- Escala: primos `p == 1 mod 4`, `13 <= p <= 149`

A auditoria verificou:

```txt
a_{1-v}=a_v
a_{1/v}=chi(v)a_v
sum chi(v(1-v))a_v^2 = sum chi(v)a_v^2
diagonal = -(p-3)
R_01ef = T5
```

## Red Team

- Contraexemplo simples: nenhum; a prova usa mudancas de variavel bijetivas.
- Risco de artefato: baixo para o sublema reduzido. A auditoria confere
  separadamente simetrias, diagonal e igualdade final.
- Risco de normalizacao: medio na cadeia externa `C_01ef -> R_01ef`, que fica
  documentada em `teorias/classe_vertical_01ef_v1_beta.md`.
- Conclusao: o sublema `R_01ef=T5` pode ser tratado como R3 dentro das
  convencoes do lab.

## Limitacoes

Esta prova nao resolve os cancelamentos residuais `00b7+03ff` e
`00bb+00ff`. Ela fecha apenas a classe vertical `01ef`.

## Proximo Passo

Atualizar a nota `classe_vertical_01ef_v1_beta.md` para referenciar este
sublema como prova do nucleo aritmetico; depois atacar as duas identidades
residuais Paley por soma de caracteres.
