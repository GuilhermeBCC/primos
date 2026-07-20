# Prova Beta Split-Selberg para o Lema Global de J

> Atualizacao de 2026-07-18: a passagem split/irredutivel foi promovida a R3
> em `teorias/prova_split_irred_selberg_j_v1.md`, com auditoria independente
> ponto a ponto em `teorias/auditoria_split_irred_selberg_j_v1.md` (21 primos,
> zero falhas). A hipotese externa `Se_full = conjugado(Jrho^2)` foi fechada
> pela cadeia de elos R3 de 2026-06-30. Esta nota beta permanece como registro
> historico; usar a versao R3.

## Autor

Guilherme Farias Lima

## Status

Superada. Elo promovido a R3 em `teorias/prova_split_irred_selberg_j_v1.md`.

## Nivel de Rigor

R2-beta

## Resumo

Esta nota reduz a ponte global

```txt
J(p)=2Re(J(rho,rho)^2)
```

a uma avaliacao Selberg total em quadraticos monicos mais uma passagem formal para o locus split.

O avanco sobre a nota anterior e separar:

1. a etapa externa ainda pendente: avaliar a Selberg total;
2. a etapa interna formal: extrair a parte split como parte real da Selberg total.

## Definicoes

Seja `p == 1 mod 4`, `chi` o caractere quadratico de `F_p` e `rho` um caractere quartico com `rho^2=chi`.

Defina a soma alvo:

```txt
J_ordered = sum_{x,y in F_p} chi(x(1-x)y(1-y)(x-y)).
```

Defina a soma de Jacobi quartica:

```txt
Jrho = J(rho,rho)=sum_x rho(x)rho(1-x).
```

Para polinomios monicos quadraticos:

```txt
c(T)=T^2+sT+t,
D(c)=s^2-4t,
c(0)=t,
c(1)=1+s+t.
```

Defina a Selberg total candidata:

```txt
Se_full = sum_{c monico deg 2} mu(c) chi(c(0)c(1)) rho(D(c)).
```

Aqui `mu(c)` e a funcao de Mobius em `F_p[T]`. Para quadraticos:

- `mu(c)=0` se `D(c)=0`;
- `mu(c)=1` se `c` tem duas raizes distintas em `F_p`;
- `mu(c)=-1` se `c` e irredutivel.

## Hipotese Externa

A etapa ainda nao provada internamente e:

```txt
Se_full = conjugado(Jrho^2).
```

Esta e a forma exata a buscar na literatura de Selberg sums finitas, ou a demonstrar via Gauss/Jacobi.

## Proposicao Beta

Assumindo:

```txt
Se_full = conjugado(Jrho^2),
```

entao:

```txt
J_ordered = Jrho^2 + conjugado(Jrho^2) = 2Re(Jrho^2).
```

## Demonstracao Condicional

### 1. Decomposicao split/irredutivel

Escreva:

```txt
Se_full = Se_split + Se_irred,
```

onde `Se_split` soma apenas quadraticos com duas raizes distintas em `F_p`, e `Se_irred` soma os quadraticos irredutiveis.

### 2. O locus split e metade da soma ordenada

Se:

```txt
c(T)=(T-x)(T-y),  x != y,
```

entao:

```txt
D(c)=(x-y)^2,
c(0)=xy,
c(1)=(1-x)(1-y).
```

Como `rho^2=chi`:

```txt
rho(D(c)) = rho((x-y)^2)=chi(x-y).
```

E, para split squarefree, `mu(c)=1`. Logo o termo split e:

```txt
chi(xy(1-x)(1-y))chi(x-y).
```

Cada polinomio split corresponde ao par nao ordenado `{x,y}`. A soma `J_ordered` conta os dois pares ordenados `(x,y)` e `(y,x)`. Como `chi(-1)=1`, os dois termos sao iguais. Os termos com `x=y` anulam porque `chi(0)=0`.

Portanto:

```txt
J_ordered = 2Se_split.
```

### 3. O locus irredutivel e puramente imaginario

Se `c` e irredutivel quadratico sobre `F_p`, entao `D(c)` e nao quadrado. Logo:

```txt
chi(D(c))=-1.
```

Como `rho^2=chi`, segue que:

```txt
rho(D(c))^2=-1.
```

Portanto `rho(D(c))` e `i` ou `-i`. Os fatores `mu(c)` e `chi(c(0)c(1))` sao reais. Assim, cada termo de `Se_irred` e puramente imaginario.

Consequentemente:

```txt
Re(Se_full)=Se_split.
```

### 4. Conclusao condicional

Pela hipotese externa:

```txt
Se_full = conjugado(Jrho^2).
```

Tomando partes reais:

```txt
Se_split = Re(Se_full)=Re(conjugado(Jrho^2))=Re(Jrho^2).
```

Como `J_ordered=2Se_split`, obtemos:

```txt
J_ordered = 2Re(Jrho^2)
           = Jrho^2 + conjugado(Jrho^2).
```

Isto prova a ponte global condicionalmente a avaliacao Selberg total.

## Validacao Computacional

Arquivo:

```txt
validacoes/validacao_decomposicao_split_irred_selberg_j.py
```

Resultado:

```txt
resultados/validacao_decomposicao_split_irred_selberg_j.txt
```

Saida:

```txt
status: PASSOU
limite: valida a decomposicao; a prova final ainda precisa citar/provar a avaliacao Selberg total
```

Primos testados:

```txt
5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149
```

## Red Team

**Hipotese avaliada:** a dificuldade restante esta toda na avaliacao Selberg total, nao na passagem para o locus split.

**Possivel contraexemplo:** a avaliacao total correta na literatura pode ter normalizacao diferente de `rho(D(c))`, `mu(c)` ou `chi(c(0)c(1))`.

**Risco de artefato:** baixo para a decomposicao split/irredutivel, pois a prova acima e formal e a validacao usa inteiros gaussianos exatos. Medio para a hipotese externa `Se_full=conjugado(Jrho^2)`, ainda nao citada.

**Metrica mede o avanco real?** Sim parcialmente. O teste mede exatamente a decomposicao que removeu a objecao anterior do red team.

**Explicacao alternativa:** a identidade pode ser classificada como Jacobsthal/ciclotomia de ordem 4, e nao como Selberg; a prova condicional continua valida se a avaliacao externa vier por Jacobi sums.

**Conclusao:** manter beta; proximo alvo e a avaliacao total.

## Limitacoes

- Ainda falta referencia primaria ou prova de `Se_full=conjugado(Jrho^2)`.
- A normalizacao de `mu(c)` e do discriminante deve ser conferida contra a fonte externa antes de qualquer promocao.
- A validacao cobre 16 primos, mas a parte universal depende da prova formal.
- Nao usar como R3 enquanto a avaliacao total nao estiver demonstrada ou citada com normalizacao conferida.
- A avaliacao total foi reduzida em `teorias/prova_beta_avaliacao_total_selberg_j_v1.md` a uma soma explicita em `A,B`; essa soma ainda precisa de prova.

## Proximo Passo

Buscar ou provar a forma reduzida:

```txt
sum_{A,B} chi(AB)rho^-1((B-A-1)^2-4A)
= J(rho^-1,rho^-1)^2.
```

Uma vez obtida esta etapa, a ponte global `J=2Re(Jrho^2)` fica formalmente fechada por esta nota.

## Referencias Internas

- `referencias/AUDITORIA_SELBERG_DIXON_LEMA_J.md`
- `validacoes/red_team_selberg_split_vs_full.py`
- `resultados/red_team_selberg_split_vs_full.txt`
- `validacoes/validacao_decomposicao_split_irred_selberg_j.py`
- `resultados/validacao_decomposicao_split_irred_selberg_j.txt`
- `teorias/prova_beta_avaliacao_total_selberg_j_v1.md`
- `validacoes/validacao_reducao_total_selberg_por_ab.py`
- `resultados/validacao_reducao_total_selberg_por_ab.txt`
- `teorias/prova_beta_lema_global_selberg_dixon_j_v1.md`
- `teorias/prova_formal_beta_j_2u_v1.md`
