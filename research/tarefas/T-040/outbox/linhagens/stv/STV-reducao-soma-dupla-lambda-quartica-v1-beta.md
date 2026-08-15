---
id: STV-reducao-soma-dupla-lambda-quartica-v1-beta
tipo_documento: formal.derivacao
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/reducao_soma_dupla_lambda_quartica_v1_beta.md`
> - **digest da origem:** `92920148bfa4ceca…`
> - **o original declara:** *"Status: Resultado experimental promissor."* · *"Nivel de Rigor: R2 beta."*

---
# Reducao Quartica da Soma com `lambda` Fixo

## Autor

Guilherme Farias Lima

## Status

Resultado experimental promissor.

## Nivel de Rigor

R2 beta.

## Resumo

A identidade univariada em `lambda`

```txt
sum_u K_lambda(u)(Q(u,v_lambda(u))-(p-4)) = 0
```

foi reescrita, apos troca da ordem das somas `u,w`, como uma identidade entre
uma soma quartica e uma soma de base:

```txt
S1_quartic(lambda) = (p-4)S0(lambda).
```

Esse e um alvo mais adequado para prova por somas de Jacobi, somas quarticas ou
traços de curvas elipticas.

## Definicoes

Para `lambda != 0,1`, defina:

```txt
A(u) = lambda + (1-lambda)u
v(u) = u/A(u)
```

e

```txt
K_lambda(u)=chi(lambda(1-lambda)u(u-1)/A(u)).
```

O ponto `u0=-lambda/(1-lambda)` e excluido porque `A(u0)=0`.

## Troca de Ordem

Temos:

```txt
S0(lambda) = sum_u K_lambda(u)
```

e

```txt
S1(lambda) = sum_u K_lambda(u) Q(u,v(u)).
```

Como:

```txt
Q(u,v)=sum_w chi(w(w-1)(w-u)(w-v)),
```

o produto no somatorio trocado e:

```txt
K_lambda(u) chi(w(w-1)(w-u)(w-v(u))).
```

Usando `v(u)=u/A(u)`, obtemos:

```txt
w-v(u) = (wA(u)-u)/A(u).
```

O denominador total aparece como `A(u)^2`, portanto desaparece dentro de
`chi`, desde que `A(u) != 0`. Assim o integrando e:

```txt
chi(lambda(1-lambda)w(w-1)u(u-1)(w-u)(wA(u)-u)).
```

Logo:

```txt
S1_quartic(lambda)
 =
sum_w sum_{u != -lambda/(1-lambda)}
chi(lambda(1-lambda)w(w-1)u(u-1)(w-u)(wA(u)-u)).
```

A identidade alvo fica:

```txt
S1_quartic(lambda) = (p-4)S0(lambda).
```

## Validacao Computacional

- Arquivo: `validacoes/reducao_soma_dupla_lambda_quartica.py`
- Resultado: `resultados/reducao_soma_dupla_lambda_quartica.txt`
- Status: `PASSOU`
- Escala: todos `lambda != 0,1` para primos `p == 1 mod 4`, `13 <= p <= 113`

A validacao confere:

1. a formula simplificada de `K_lambda(u)`;
2. a igualdade entre a soma trocada direta por `w` e o kernel quartico;
3. a identidade `S1_quartic(lambda)=(p-4)S0(lambda)`.

## Red Team

- O ponto `A(u)=0` precisa ser excluido; incluir esse ponto cria uma soma
  diferente.
- A reducao ainda nao avalia a soma quartica; ela apenas troca o formato da
  identidade.
- A escala ficou em `p<=113` porque o teste cobre todos os `lambda` e todos os
  pares `(u,w)`.

## Proximo Passo

Avaliar, para `w` fixo, a soma quartica:

```txt
sum_u chi(u(u-1)(w-u)(wA(u)-u))
```

com o fator externo `chi(lambda(1-lambda)w(w-1))`.

O teste seguinte deve procurar se essa soma tem forma fechada em termos de
`S0(lambda)`, de uma soma de Jacobi, ou do traço de uma curva eliptica Legendre.

