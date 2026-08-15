---
id: STV-parametro-legendre-kernel-quartico-v1-beta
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/parametro_legendre_kernel_quartico_v1_beta.md`
> - **digest da origem:** `d20005cd792b7af2…`
> - **o original declara:** *"Status: Resultado experimental promissor."* · *"Nivel de Rigor: R2 beta."*

---
# Parametro Legendre do Kernel Quartico

## Autor

Guilherme Farias Lima

## Status

Resultado experimental promissor.

## Nivel de Rigor

R2 beta.

## Resumo

A quartica completa com raizes `{0,1,w,r}` reduz por transformacao de Mobius a
um traco de curva Legendre. A surpresa util e que o parametro Legendre nao
depende de `w`: ele e uma transformacao anharmonica fixa de `lambda`.

## Definicoes

Na nota anterior:

```txt
beta = w(1-lambda)-1
delta = w*lambda
r = -delta/beta = -w*lambda/(w(1-lambda)-1).
```

Para `beta != 0`, `w notin {0,1}` e raizes distintas, a soma quartica completa
e:

```txt
Q4(lambda,w)=sum_u chi(beta*u(u-1)(w-u)(u-r)).
```

## Transformacao de Mobius

Use:

```txt
y = u(1-w)/(u-w).
```

Essa transformacao envia:

```txt
0 -> 0
1 -> 1
w -> infinity
r -> t
```

onde:

```txt
t = r(1-w)/(r-w).
```

Substituindo `r=-w*lambda/(w(1-lambda)-1)`, obtemos:

```txt
t = lambda/(lambda-1).
```

Logo `t` pertence a orbita anharmonica de `lambda` e independe de `w`.

## Fator e Ponto Omitido

A mudanca de variavel omite o ponto:

```txt
y0 = 1-w.
```

O fator escalar remanescente e:

```txt
chi(beta*(w-r)).
```

Como:

```txt
beta*(w-r)=w(1-lambda)(w-1),
```

temos:

```txt
Q4(lambda,w)
 =
chi(w(1-lambda)(w-1))
*
(L_p(t)-chi(y0(y0-1)(y0-t))),
```

onde:

```txt
L_p(t)=sum_y chi(y(y-1)(y-t)).
```

## Interacao com o Fator Externo

No kernel original aparece o fator externo:

```txt
chi(lambda(1-lambda)w(w-1)).
```

Multiplicando pelo fator da quartica:

```txt
chi(lambda(1-lambda)w(w-1))
*
chi(w(1-lambda)(w-1))
= chi(lambda),
```

pois `w`, `w-1` e `1-lambda` aparecem ao quadrado.

Assim, nos casos nao degenerados:

```txt
I(lambda,w)
=
chi(lambda)
*
(L_p(lambda/(lambda-1))-chi((1-w)(-w)(1-w-lambda/(lambda-1)))).
```

## Validacao Computacional

- Arquivo: `validacoes/parametro_legendre_kernel_quartico.py`
- Resultado: `resultados/parametro_legendre_kernel_quartico.txt`
- Status: `PASSOU`
- Escala: todos `lambda != 0,1`, todos `w` nao degenerados, primos
  `p == 1 mod 4`, `13 <= p <= 113`

A validacao confere a igualdade:

```txt
Q4(lambda,w)
=
chi(beta*(w-r))*(L_p(t)-ponto_omitido)
```

e verifica que `t` esta na orbita anharmonica de `lambda`.

## Red Team

- Uma formula anterior com fator `chi(beta*w*(w-1)*(w-r))` falhou; `w(w-1)`
  entra ao quadrado e desaparece em `chi`.
- A transformacao de Mobius omite um ponto finito; sem essa correcao a formula
  falha por diferencas pequenas mas sistematicas.
- Falta tratar separadamente `beta=0`, isto e, `w=1/(1-lambda)`.

## Proximo Passo

Somar em `w`:

```txt
chi(lambda)*(L_p(lambda/(lambda-1))-chi((1-w)(-w)(1-w-t)))
```

incluindo os pontos `w=0,1` e o caso cubico `w=1/(1-lambda)`. Essa soma deve
reconstruir `(p-4)S0(lambda)`.

## Refinamento Posterior

A nota `teorias/soma_w_legendre_lambda_v1_beta.md` executou a soma em `w`
computacionalmente. O caso cubico nao zera; ele cancela exatamente a correcao
dos pontos excluidos `A(u)=0` nos valores nao degenerados de `w`.
