# Termo Archimedeano para Janela Gaussiana em log(n/X)

## Autor

Guilherme Farias Lima

## Status

Nota teorica beta

## Nivel de Rigor

R1

## Resumo

Esta nota deriva a forma integral do termo archimedeano que corresponde ao
observavel suavizado

```txt
P_E(X,sigma) = sum_{p^k} lambda_E(p^k) log(p) g_sigma(log(p^k/X)),
g_sigma(u) = exp(-u^2/(2 sigma^2)).
```

Para a curva `12528.a1`, a L-function completada usada e

```txt
Lambda(E,z) = (sqrt(N)/(2*pi))^z Gamma(z) L(E,z),   N = 12528.
```

O resultado principal e que o termo archimedeano nao e um offset escalar em
`sigma`. Ele depende de `X` por uma integral real, e para `X` grande fica da
ordem de `X^(-1/2)`, nao da ordem de `1`.

## Hipotese Testavel

Se a janela gaussiana em `log(n/X)` for interpretada por inversao de Mellin,
entao o termo archimedeano correto a remover do observavel aritmetico e

```txt
A_arch(X,sigma) =
  log(Q) g_sigma(-log X)
  + int_0^infty [
      exp(-t)/t * g_sigma(-log X)
      - exp(-t/2)/(1-exp(-t)) * g_sigma(t-log X)
    ] dt,

Q = sqrt(N)/(2*pi).
```

## Predicao

Em `X = 300000`, `sigma in {0.12,0.16,0.20,0.24,0.28}`, o termo deve ser
pequeno:

```txt
sigma  A_arch(X,sigma) aproximado
0.12   -0.000550
0.16   -0.000735
0.20   -0.000920
0.24   -0.001106
0.28   -0.001294
```

Logo, se o drift observado no bloco alto exige correcao de ordem muito maior,
o termo archimedeano integral isolado provavelmente nao sera suficiente para
salvar a metrica.

## Derivacao

Defina

```txt
g_sigma(u) = exp(-u^2/(2 sigma^2)).
```

A transformada bilateral de Mellin/Laplace usada pela janela e

```txt
g_sigma(log(n/X))
  = (1/(2*pi*i)) int_{Re s = c}
      H_sigma(s) X^s n^(-s) ds,

H_sigma(s) = sqrt(2*pi) sigma exp(sigma^2 s^2 / 2).
```

Para a L-function da curva eliptica, escreva as raizes locais boas como
`alpha_p, beta_p`, com `|alpha_p|=|beta_p|=sqrt(p)`, e defina

```txt
lambda_E(p^k) = (alpha_p^k + beta_p^k) / p^(k/2).
```

Entao

```txt
sum_{p^k} lambda_E(p^k) log(p) p^(-ks)
  = -L'/L(s + 1/2).
```

Portanto,

```txt
P_E(X,sigma)
  = (1/(2*pi*i)) int H_sigma(s) X^s [-L'/L(s+1/2)] ds.
```

Com

```txt
Lambda(E,z) = Q^z Gamma(z) L(E,z),
Q = sqrt(N)/(2*pi),
```

temos

```txt
-L'/L(z) = -Lambda'/Lambda(z) + log(Q) + psi(z),
```

onde `psi(z) = Gamma'(z)/Gamma(z)`.

Assim, o termo archimedeano correspondente ao observavel e

```txt
A_arch(X,sigma)
  = (1/(2*pi*i)) int_{Re s = c}
      H_sigma(s) X^s [log(Q) + psi(s+1/2)] ds.
```

Esta e a forma integral complexa completa. Para transforma-la em uma integral
real, use a representacao, valida para `Re z > 0`,

```txt
psi(z) = int_0^infty [ exp(-t)/t - exp(-z t)/(1-exp(-t)) ] dt.
```

Como

```txt
(1/(2*pi*i)) int H_sigma(s) X^s exp(-s t) ds
  = g_sigma(t - log X),
```

obtemos

```txt
A_arch(X,sigma) =
  log(Q) g_sigma(-log X)
  + int_0^infty [
      exp(-t)/t * g_sigma(-log X)
      - exp(-t/2)/(1-exp(-t)) * g_sigma(t-log X)
    ] dt.
```

A singularidade em `t=0` e removivel. Para implementacao numerica, a forma
combinada deve ser integrada sem separar os dois termos divergentes.

O limite local em `t -> 0` e

```txt
-g_sigma(-log X) * (1 + log(X)/sigma^2).
```

Na faixa `X` grande e `sigma` pequeno, `g_sigma(-log X)` e desprezivel. O
termo dominante vem de `t` perto de `log X`, onde `1-exp(-t) ~ 1`. Entao

```txt
A_arch(X,sigma)
  ~= -int_0^infty exp(-t/2) g_sigma(t-log X) dt.
```

Com `L = log X`,

```txt
int_0^infty exp(-a t) exp(-(t-L)^2/(2 sigma^2)) dt
  = exp(-a L + a^2 sigma^2/2)
    sigma sqrt(pi/2)
    erfc((a sigma^2 - L)/(sqrt(2) sigma)).
```

Para `a=1/2` e `L >> sigma`, isso vira

```txt
A_arch(X,sigma)
  ~= -sqrt(2*pi) sigma X^(-1/2) exp(sigma^2/8).
```

## Consequencia para o Codigo

O canal calibrado atual deve usar, se for testado, a correcao ponto a ponto:

```txt
val_completed(X,sigma) = val_arith(X,sigma) - A_arch(X,sigma).
```

Como `A_arch` e negativo para `X` grande, essa subtracao aumenta levemente o
observavel. Isso difere da tentativa escalar anterior, que aplicava uma
constante por `sigma`.

## Relacao com a Centralizacao Sato-Tate

O codigo atual usa prime powers centralizados por media Sato-Tate:

```txt
lambda_E(p^k) - E_ST[2 cos(k theta)].
```

Esse ajuste estatistico nao e termo archimedeano. Ele altera o lado aritmetico
por uma contribuicao deterministica, principalmente em `k=2`, e deve continuar
sendo tratado separadamente do termo de `Gamma`.

## Criterio de Sucesso para Validacao Posterior

Uma implementacao posterior so deve ser considerada promissora se:

1. usar `A_arch(X,sigma)` ponto a ponto;
2. manter os mesmos limiares da metrica calibrada;
3. passar em pelo menos `3` sigmas consecutivos;
4. comparar contra controles Sato-Tate pareados;
5. nao rodar `1M` antes de passar em `300k`.

## Red Team

**Risco de sinal pequeno:** Alto. A aproximacao indica `|A_arch| ~ 10^-3` em
`X=300000`, muito menor que o drift empirico observado antes.

**Risco de sinal errado:** Medio. O sinal depende da convencao: se o objetivo e
remover o termo archimedeano do lado aritmetico para obter o lado completado,
usar `val - A_arch`. Se o objetivo for reconstruir o lado aritmetico a partir
do completado, usar `val + A_arch`.

**Risco de confundimento:** Alto. A centralizacao Sato-Tate de `k=2`, fatores
locais ruins e o termo archimedeano sao contribuicoes diferentes. Misturar
essas tres fontes pode produzir uma correcao aparentemente boa mas
metodologicamente invalida.

**Conclusao:** derivacao pronta para implementacao R1, mas a escala prevista
indica que o termo archimedeano integral isolado provavelmente nao explica o
drift de blocos.

## Proximo Teste

Implementar `arch_full(X,sigma,N)` por quadratura adaptativa ou pela aproximacao
fechada dominante, imprimir `min/mean/max` por janela e so entao repetir a
metrica calibrada em `300k`.
