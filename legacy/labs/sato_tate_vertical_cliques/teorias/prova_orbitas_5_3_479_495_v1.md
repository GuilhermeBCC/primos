# Prova das orbitas (5,3) reps 479 e 495

## Autor

Guilherme Farias Lima

## Status

Proposicao validada no escopo `p == 1 mod 4`, `p` primo.

## Nivel de Rigor

R3.

## Resumo

Esta nota prova as duas orbitas `S_3` de assinatura `(5,3)` que apareceram no
refino do complemento:

```txt
rep 479: x*x-1*y*y-1*z*x-y*x-z*y-z
rep 495: x*x-1*y*y-1*z-1*x-y*x-z*y-z
```

No dominio restrito `D`, onde todos os nove fatores

```txt
x, x-1, y, y-1, z, z-1, x-y, x-z, y-z
```

sao nao nulos, cada representante vale

```txt
-4 - 2u.
```

Como cada orbita tem tamanho 3 e os valores sao iguais por permutacao de
variaveis, cada orbita vale

```txt
-12 - 6u.
```

## Definicoes

`p == 1 mod 4`, `chi` e o caracter quadratico com `chi(0)=0`.

`p = A^2+B^2`, `A` impar, `B` par, e `u=A^2-B^2`, mesma normalizacao de
`J(p)=2u`.

O traco de Legendre e

```txt
a_v = - sum_t chi(t(t-1)(t-v)).
```

O dominio restrito e

```txt
D = {(x,y,z) em F_p^3 : todos os 9 fatores acima sao nao nulos}.
```

## Proposicao 1 - Representante 479

Considere primeiro a soma completa, sem impor `z != 1`:

```txt
S_479^full =
sum_{x,y,z} chi(x(x-1)y(y-1)z(x-y)(x-z)(y-z)).
```

Fixe `x != 0` e escreva `y=xv`. A soma interna em `z` e

```txt
sum_z chi(z(x-z)(y-z))
= sum_z chi(z(z-x)(z-y))
= -chi(x) a_v.
```

O peso externo e

```txt
chi(x(x-1)y(y-1)(x-y))
= chi(x) chi(v(1-v)(x-1)(xv-1)).
```

Logo

```txt
S_479^full
= - sum_{v != 0,1} chi(v(1-v)) a_v
     sum_{x != 0} chi((x-1)(xv-1)).
```

Para `v != 0,1`,

```txt
sum_x chi((x-1)(xv-1)) = -chi(v),
```

e ao restringir para `x != 0` subtrai-se o termo `x=0`, que vale `1`:

```txt
sum_{x != 0} chi((x-1)(xv-1)) = -chi(v)-1.
```

Portanto

```txt
S_479^full
= sum chi(v(1-v))chi(v)a_v + sum chi(v(1-v))a_v
= sum chi(1-v)a_v + sum chi(v(v-1))a_v
= -2 - 2u.
```

Aqui foram usados os lemas lineares R3:

```txt
sum_{v != 0,1} chi(1-v)a_v = -2,
sum_{v != 0,1} chi(v(v-1))a_v = -2u.
```

## Borda z=1

O refino por masks trabalha no dominio `D`, portanto para o representante 479
precisamos remover a borda nao selecionada `z=1`.

Em `z=1`, a contribuicao e

```txt
B_1 =
sum_{x,y} chi(x y (x-y)(x-1)^2(y-1)^2)
= sum_{x,y} chi(x y (x-y)),
```

com os zeros ja anulados. Usando `y=xv`,

```txt
B_1 =
sum_{v != 0,1} chi(v(1-v))
  sum_{x != 0,1,1/v} chi(x).
```

Como `sum_{x != 0} chi(x)=0`, a soma interna e

```txt
-1 - chi(1/v) = -1 - chi(v).
```

Assim

```txt
B_1
= -sum chi(v(1-v)) - sum chi(1-v)
= -(-1) - (-1)
= 2.
```

Consequentemente, no dominio restrito:

```txt
S_479^D = S_479^full - B_1 = (-2-2u)-2 = -4-2u.
```

## Proposicao 2 - Representante 495

O representante 495 e a imagem do representante 479 pela involucao afim

```txt
(x,y,z) -> (1-x, 1-y, 1-z).
```

Essa involucao preserva o dominio restrito `D`. Ela troca `z` por `z-1`,
permuta `x` com `x-1` e `y` com `y-1`, e muda os tres fatores de diferenca
apenas por sinais. O numero total de sinais nos oito fatores selecionados e
par, e `chi(-1)=1`; logo a contribuicao termo a termo e preservada.

Portanto

```txt
S_495^D = S_479^D = -4-2u.
```

## Orbitas

As orbitas `S_3` correspondentes sao:

```txt
O10 = [479, 503, 509],
O11 = [495, 507, 510].
```

Como permutacoes de `x,y,z` preservam `D` e so alteram fatores de diferenca por
sinais invisiveis para `p == 1 mod 4`, todos os tres representantes de cada
orbita tem o mesmo valor. Logo

```txt
O10 = 3(-4-2u) = -12-6u,
O11 = 3(-4-2u) = -12-6u.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_orbitas_5_3_479_495.py`
- Resultado: `resultados/auditoria_orbitas_5_3_479_495.txt`
- Status: `PASSOU`

A auditoria verifica:

1. soma completa de `479`: `-2-2u`;
2. borda `z=1`: `2`;
3. soma restrita de `479`: `-4-2u`;
4. soma restrita de `495`: `-4-2u`;
5. igualdade por involucao afim termo a termo;
6. orbitas `[479,503,509]` e `[495,507,510]`: `-12-6u`.

## Red Team

**Possivel contraexemplo:** fora de `p == 1 mod 4`, os sinais das permutacoes e
da involucao podem deixar de ser invisiveis.

**Risco de artefato:** a maior fragilidade era confundir soma completa com soma
restrita em `D`. A prova separa explicitamente a borda `z=1`, e a auditoria
testa os dois objetos.

**Explicacao alternativa:** os valores `-12-6u` poderiam parecer reaproveitar
as orbitas corretivas antigas, mas aqui o mecanismo e diferente: vem de uma
soma cubica em `z` mais uma borda de dominio.

**Conclusao:** promover as duas orbitas `(5,3)` reps `479` e `495` a R3 no
dominio restrito `D`.

## Limitacoes

- A prova cobre apenas as duas orbitas `(5,3)`.
- A demonstracao depende dos lemas lineares de `a_v` ja promovidos a R3.
- As 9 orbitas `(4,2)` permanecem pendentes.

## Proximo Passo

Atacar as orbitas `(4,2)`, com prioridade para as formulas distintas:

```txt
p=6, 1=-42
p=3, 1=-21
p=12, 1=-48
1=-24, u=-12
p=9, 1=-27
```
