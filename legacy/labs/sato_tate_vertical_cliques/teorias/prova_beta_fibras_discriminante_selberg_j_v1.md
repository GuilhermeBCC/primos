# Prova Beta por Fibras de Discriminante da Selberg Total

> **PROMOVIDA NO ELO DE PARAMETRIZACAO.** A bijecao `(A,B)<->(D,u)` e a preservacao do peso foram demonstradas em `prova_fibras_discriminante_AB_v1.md`. A origem anterior da soma dupla continua em revisao.

## Autor

Guilherme Farias Lima

## Status

Reducao beta com red team. Nao promover para R3.

## Nivel de Rigor

R2-beta

## Resumo

Esta nota reduz a soma `A,B`

```txt
Se = sum_{A,B} chi(AB)rho^-1((B-A-1)^2-4A)
```

a uma soma por fibras de discriminante:

```txt
Se = sum_D N_D rho^-1(D),
```

onde:

```txt
N_D = sum_u chi((u^2-D)((u+2)^2-D)).
```

O resultado e util, mas nao fecha a prova sozinho: `N_D` e uma soma quartica real e nao depende apenas de `chi(D)`.

Atualizacao posterior: `teorias/prova_beta_ND_legendre_v1.md` valida que `N_D` e o traco de uma familia de Legendre com parametro `lambda=1/(1-D)`, torcido por `chi(1-D)`.

## Hipotese

Fixando:

```txt
D=(B-A-1)^2-4A,
```

a fibra ponderada por `chi(AB)` deve admitir uma parametrizacao unidimensional.

## Desenvolvimento

Coloque:

```txt
u=B-A-1.
```

Entao:

```txt
D=u^2-4A,
A=(u^2-D)/4,
B=A+1+u=((u+2)^2-D)/4.
```

Como `16` e quadrado em `F_p`, segue:

```txt
chi(AB)
= chi((u^2-D)((u+2)^2-D)).
```

Logo:

```txt
N_D
= sum_{A,B: (B-A-1)^2-4A=D} chi(AB)
= sum_u chi((u^2-D)((u+2)^2-D)).
```

Portanto:

```txt
Se = sum_D N_D rho^-1(D).
```

## Validacao Computacional

Arquivo:

```txt
validacoes/validacao_fibras_discriminante_selberg_ab.py
```

Resultado:

```txt
resultados/validacao_fibras_discriminante_selberg_ab.txt
```

Saida:

```txt
status: PASSOU
limite: a fibra por D vira soma quartica; nao depende apenas de chi(D)
```

Primos testados:

```txt
13, 17, 29, 37, 41, 53, 61, 73
```

## Red Team

**Hipotese avaliada:** `N_D` depende apenas de `chi(D)`.

**Resultado:** falso. Para cada primo testado, os valores de `N_D` dentro da mesma classe quadratica variam. Exemplo registrado:

```txt
p=13
N_D_chi-1=[-7, -3, 1, 5]
N_D_chi1=[-7, -2, 1]
```

**Conclusao:** a prova nao deve tentar colapsar as fibras apenas por classe quadratica do discriminante.

## Limitacoes

- A reparametrizacao da fibra e formal.
- A avaliacao de `N_D` como soma quartica ainda nao foi fechada.
- O caminho "depende so de chi(D)" esta refutado.

## Proximo Passo

O proximo passo original era atacar a soma quartica:

```txt
N_D=sum_u chi((u^2-D)((u+2)^2-D)).
```

Esta etapa foi avancada em `teorias/prova_beta_ND_legendre_v1.md`, que valida:

```txt
N_D = -1 - chi(1-D)a_{1/(1-D)}
```

para `D != 0,1`, com `N_0=p-2` e `N_1=-2`.

Rotas candidatas restantes:

1. escrever o mapa birracional explicito da quartica para Legendre;
2. provar por ortogonalidade/Jacobi a soma transformada contra `rho^-1(D)`;
3. buscar precedencia externa para a identidade de quarticas genus 1.

## Referencias Internas

- `teorias/prova_beta_avaliacao_total_selberg_j_v1.md`
- `teorias/prova_beta_ND_legendre_v1.md`
- `validacoes/validacao_fibras_discriminante_selberg_ab.py`
- `resultados/validacao_fibras_discriminante_selberg_ab.txt`
- `validacoes/validacao_ND_legendre_transform.py`
- `resultados/validacao_ND_legendre_transform.txt`
