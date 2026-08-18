# Prova da orbita O01 da assinatura (4,1)

## Autor

Guilherme Farias Lima

## Status

Proposicao validada.

## Nivel de Rigor

R3, condicionado apenas ao resultado R3 ja estabelecido `J(p)=2u`.

## Enunciado

Seja `p == 1 mod 4`, `chi` o caractere quadratico de `F_p`, `p=A^2+B^2`
com `A` impar, `B` par, e `u=A^2-B^2`.

No dominio restrito:

```txt
D = {(x,y,z): x,x-1,y,y-1,z,z-1,x-y,x-z,y-z != 0},
```

a orbita

```txt
O01 = [79, 179, 316]
```

da assinatura `(4,1)` satisfaz:

```txt
S_O01(p) = 6u(p-4).
```

## Definicoes

Os tres masks sao:

```txt
79  = x(x-1)y(y-1)(x-y)
179 = x(x-1)z(z-1)(x-z)
316 = y(y-1)z(z-1)(y-z)
```

Eles sao obtidos por permutacao de variaveis. Basta provar o caso `79`.

## Prova do Representante 79

Para o mask `79`, o fator de caractere nao depende de `z`:

```txt
chi_79(x,y,z) = chi(x(x-1)y(y-1)(x-y)).
```

No dominio `D`, quando `x,y` sao admissiveis para esse produto, temos:

```txt
x notin {0,1}, y notin {0,1}, x != y.
```

Para cada par admissivel `(x,y)`, a variavel livre `z` deve evitar exatamente
quatro valores:

```txt
z notin {0,1,x,y}.
```

Logo existem `p-4` escolhas de `z`. Portanto:

```txt
S_79
= (p-4) sum_{x,y in F_p} chi(x(x-1)y(y-1)(x-y)).
```

Os pares proibidos podem ser incluidos na soma porque o caractere e zero quando
algum fator anula. Pela identidade ja provada em
`teorias/prova_composicao_j_2u_v1.md`:

```txt
J(p) = sum_{x,y in F_p} chi(x(x-1)y(y-1)(x-y)) = 2u.
```

Assim:

```txt
S_79 = 2u(p-4).
```

## Soma Orbital

Os outros dois representantes sao a mesma identidade apos renomear variaveis:

```txt
S_179 = 2u(p-4),
S_316 = 2u(p-4).
```

Somando os tres masks:

```txt
S_O01 = S_79 + S_179 + S_316 = 6u(p-4).
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_orbita_41_o01.py`
- Resultado: `resultados/auditoria_orbita_41_o01.txt`
- Primos: `13,17,29,37,41,53,61,73,89,97,101,109,113,137`
- Status: `PASSOU`

A auditoria verifica:

1. contagem direta no dominio `D` para cada mask;
2. soma bidimensional base igual a `J(p)=2u`;
3. fibra livre com exatamente `p-4` pontos;
4. soma orbital igual a `6u(p-4)`.

## Red Team

**Contraexemplo simples:** se algum par admissivel tivesse menos de `p-4`
valores livres de `z`, a fatoracao falharia. A auditoria checa todos os pares
admissiveis nos 14 primos.

**Risco de artefato:** baixo. A prova usa apenas independencia em `z`,
inclusao de zeros pelo caractere e a identidade `J=2u` ja auditada em R3.

**Explicacao alternativa:** a orbita nao e uma maquina nova; e uma copia direta
de `J(p)` multiplicada pela fibra livre `p-4`.

**Conclusao:** promover O01 a R3.

## Limitacoes

Esta prova fecha somente O01 do refino `(4,1)`. As orbitas O03/O04/O06 com
formula `-24-12u` e as orbitas lineares em `p` ainda exigem provas dedicadas.
