# Prova da Passagem Split/Irredutivel da Selberg Quadratica

## Autor

Guilherme Farias Lima

## Status

Prova formal do elo isolado, com auditoria independente executada. Promovido a R3 para o elo.

## Nivel de Rigor

R3 (elo isolado)

## Contexto

Este e o ultimo elo pendente da cadeia que avalia a ponte global

```txt
J_ordered = sum_{x,y in F_p} chi(x(1-x)y(1-y)(x-y)) = 2u,
```

usada na prova das orbitas corretivas de `c_3(Gamma)` (rota `c_5/T_5`) e como
prototipo metodologico para `c_6/W_3`. Os elos anteriores ja possuem provas R3
isoladas:

1. `teorias/prova_selberg_total_para_AB_v1.md` - Selberg total -> soma `(A,B)`.
2. `teorias/prova_fibras_discriminante_AB_v1.md` - bijecao `(A,B) <-> (D,u)`.
3. `teorias/prova_ND_para_identidade_transformada_v1.md` - `N_D -> Se`.
4. `teorias/prova_identidade_transformada_para_U_v1.md` - `Se = -1 + B(-1)U`.
5. `teorias/prova_3f2_sublema_U_v2.md` + `teorias/auditoria_independente_definicao_3_10_U_v1.md` - `U = B(-1)(J(B,B)^2+1)`.

A composicao desses elos avalia a Selberg total:

```txt
Se_full = J(rho^-1,rho^-1)^2 = conjugado(J(rho,rho)^2).
```

Esta nota prova o elo que liga `Se_full` a `J_ordered`.

## Definicoes

Seja `p == 1 mod 4`, `chi` o caractere quadratico de `F_p` e `rho` um caractere
quartico com `rho^2 = chi`. Convencao `chi(0) = rho(0) = 0`.

Para `c(T) = T^2 + sT + t` monico quadratico:

```txt
D(c) = s^2 - 4t,   c(0) = t,   c(1) = 1 + s + t.
```

`mu(c)` e a funcao de Mobius de `F_p[T]`: `mu(c) = 0` se `c` nao e squarefree,
`(-1)^r` se `c` e produto de `r` irredutiveis distintos.

```txt
Se_full  = sum_{c monico deg 2} mu(c) chi(c(0)c(1)) rho(D(c)),
Se_split = mesma soma restrita aos c com duas raizes distintas em F_p,
Se_irred = mesma soma restrita aos c irredutiveis.
```

## Proposicao

Para todo `p == 1 mod 4`:

1. **(Cobertura 2:1)** A aplicacao `(x,y) -> c(T) = (T-x)(T-y)` e exatamente
   2:1 do conjunto dos pares ordenados com `x != y` sobre o conjunto dos
   quadraticos monicos split com raizes distintas; nenhum quadratico com raiz
   dupla ou irredutivel esta na imagem.
2. **(Igualdade termo a termo)** Para cada par ordenado `(x,y)`, `x != y`, com
   `c = (T-x)(T-y)`:

   ```txt
   chi(x(1-x)y(1-y)(x-y)) = mu(c) chi(c(0)c(1)) rho(D(c)),
   ```

   e os dois pares ordenados do mesmo par nao ordenado dao termos iguais.
3. **(Realidade do split)** Cada termo split e real; logo `Se_split` e real e
   `J_ordered = 2 Se_split`.
4. **(Imaginaridade do irredutivel)** Cada termo de `Se_irred` e puramente
   imaginario e nao nulo; logo `Re(Se_full) = Se_split`.
5. **(Conclusao)** `J_ordered = 2 Re(Se_full)`.

## Prova

### 1. Cobertura 2:1

Um quadratico monico `c` com duas raizes distintas `{x,y}` determina o par nao
ordenado das raizes, e reciprocamente `c(T) = (T-x)(T-y)` reconstrui `c` a
partir de qualquer um dos dois pares ordenados `(x,y)` e `(y,x)`. Pares com
`x != y` produzem `D(c) = (x-y)^2 != 0`, portanto a imagem consiste exatamente
nos quadraticos split squarefree. Quadraticos irredutiveis nao tem raiz em
`F_p` e ficam fora da imagem; quadraticos com raiz dupla exigiriam `x = y`.
A fibra sobre cada `c` split tem exatamente 2 elementos.

Contagens estruturais que confirmam a particao: ha `p^2` quadraticos monicos,
`p(p-1)/2` split com raizes distintas, `p` com raiz dupla e `p(p-1)/2`
irredutiveis.

### 2. Igualdade termo a termo

Para `c(T) = (T-x)(T-y)` com `x != y`:

```txt
c(0) = xy,   c(1) = (1-x)(1-y),   D(c) = (x-y)^2,   mu(c) = 1.
```

Como `rho((x-y)^2) = rho(x-y)^2 = chi(x-y)` e `x != y` garante `chi(x-y) != 0`:

```txt
mu(c) chi(c(0)c(1)) rho(D(c)) = chi(xy(1-x)(1-y)) chi(x-y)
                              = chi(x(1-x)y(1-y)(x-y)).
```

Para o par trocado, `chi(y-x) = chi(-1)chi(x-y) = chi(x-y)`, pois `p == 1 mod 4`
implica `chi(-1) = 1`. Logo os dois pares ordenados contribuem termos iguais.

### 3. Realidade do split e `J_ordered = 2 Se_split`

Cada termo split e um produto de valores de `chi`, portanto inteiro. Na soma
`J_ordered`, os termos diagonais `x = y` anulam porque `chi(0) = 0`. Pelos
passos 1 e 2, a soma fora da diagonal agrupa os pares ordenados em fibras de
tamanho 2 sobre os quadraticos split, com termos iguais ao termo polinomial:

```txt
J_ordered = 2 Se_split.
```

### 4. Imaginaridade do irredutivel

Se `c` e irredutivel, `D(c)` e nao residuo, logo `chi(D(c)) = -1` e
`rho(D(c))^2 = chi(D(c)) = -1`, ou seja `rho(D(c)) = +-i`. Os fatores `mu(c) = -1`
e `chi(c(0)c(1))` sao reais; alem disso `c(0) != 0` e `c(1) != 0` porque `c`
irredutivel nao tem raiz em `F_p`, logo `chi(c(0)c(1)) = +-1` e o termo e
exatamente `+-i`, puramente imaginario e nao nulo.

Os quadraticos com raiz dupla tem `mu(c) = 0` e `rho(D(c)) = rho(0) = 0`,
contribuindo zero. Portanto:

```txt
Se_full = Se_split + Se_irred,   Re(Se_full) = Se_split.
```

### 5. Conclusao

```txt
J_ordered = 2 Se_split = 2 Re(Se_full).
```

QED.

## Corolario (identidade global, por composicao de elos R3)

Pelos elos R3 listados no contexto, `Se_full = conjugado(J(rho,rho)^2)`. Logo:

```txt
J_ordered = 2 Re(J(rho,rho)^2).
```

Escrevendo `J(rho,rho) = A + Bi`, a normalizacao classica (validada em
`validacoes/validacao_normalizacao_jacobi_quartica_A_mod4.py` e auditada
novamente aqui) da `A` impar, `B` par, `A == -1 mod 4`, `A^2 + B^2 = p`.
Com `p = a^2 + b^2`, `a` impar, `u = a^2 - b^2`:

```txt
J_ordered = 2(A^2 - B^2) = 2u.
```

Observacao de rigor: a paridade `Re(J(rho,rho))` impar e resultado classico
(Gauss; ver tambem Ireland-Rosen cap. 8 e Katre-Rajwade 1987 para a ordem 4);
esta auditada computacionalmente em 21 primos, mas a citacao primaria com
normalizacao conferida ainda deve ser fixada antes de qualquer uso em R4.

## Auditoria Independente

Arquivo: `validacoes/auditoria_split_irred_selberg_j.py`
Resultado: `resultados/auditoria_split_irred_selberg_j.txt`
Documento: `teorias/auditoria_split_irred_selberg_j_v1.md`

`PASSOU` em 21/21 primos (`p = 5 ... 197`), com zero falhas ponto a ponto.

## Red Team

- A classificacao split/duplo/irredutivel do auditor usa busca bruta de raizes,
  nao `chi(D)`; a consistencia entre as duas rotas e um dos checks.
- A cobertura 2:1 foi verificada fibra a fibra, nao apenas por totais.
- A dependencia em `chi(-1) = 1` foi tornada explicita: fora de `p == 1 mod 4`
  nao existe `rho` com `rho^2 = chi`, entao o escopo e intrinseco.
- A troca `rho -> rho^-1` conjuga `Se_full` e fixa `Se_split`, confirmando que
  a parte real nao depende da escolha do caractere quartico.

## Limitacoes

- O corolario global depende da composicao dos cinco elos R3 anteriores; cada
  um foi auditado isoladamente, mas nao ha ainda uma nota unica de composicao
  formal ponta a ponta (ver proximo passo).
- A ancoragem bibliografica primaria da paridade de `J(rho,rho)` segue pendente
  de OCR/transcricao (Katre-Rajwade 1987 renderizado, sem OCR pesquisavel).

## Proximo Passo

Consolidar a nota de composicao `J_ordered = 2u` ponta a ponta, citando os seis
elos R3, e atualizar `teorias/prova_formal_beta_j_2u_v1.md` para refletir que a
unica pendencia externa e a citacao primaria da normalizacao quartica.

## Referencias Internas

- `teorias/prova_beta_split_selberg_j_v1.md` (versao beta superada por esta nota)
- `teorias/prova_selberg_total_para_AB_v1.md`
- `teorias/prova_fibras_discriminante_AB_v1.md`
- `teorias/prova_ND_para_identidade_transformada_v1.md`
- `teorias/prova_identidade_transformada_para_U_v1.md`
- `teorias/prova_3f2_sublema_U_v2.md`
- `teorias/prova_formal_beta_j_2u_v1.md`
- `validacoes/auditoria_split_irred_selberg_j.py`
- `resultados/auditoria_split_irred_selberg_j.txt`
