---
id: STV-kernel-quartico-legendre-v1-beta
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/kernel_quartico_legendre_v1_beta.md`
> - **digest da origem:** `0784abf6d9ea6411…`
> - **o original declara:** *"Status: Resultado experimental promissor."* · *"Nivel de Rigor: R2 beta."*

---
# Kernel Quartico como Soma de Legendre

## Autor

Guilherme Farias Lima

## Status

Resultado experimental promissor.

## Nivel de Rigor

R2 beta.

## Resumo

O kernel quartico obtido na reducao com `lambda` fixo foi identificado como
uma soma de Legendre com quatro raizes lineares em `u`, mais um ponto excluido
explícito. Isso transforma a prova restante em avaliar uma familia de curvas
quarticas/Legendre parametrizada por `(lambda,w)`.

## Definicoes

Da reducao anterior:

```txt
A(u)=lambda+(1-lambda)u
```

e o kernel em `u,w` e:

```txt
chi(lambda(1-lambda)w(w-1)u(u-1)(w-u)(wA(u)-u)).
```

O ponto:

```txt
u0 = -lambda/(1-lambda)
```

deve ser excluido porque `A(u0)=0`.

## Raiz Movel

Escreva:

```txt
wA(u)-u = beta*u + delta
```

com:

```txt
beta = w(1-lambda)-1
delta = w*lambda.
```

Se `beta != 0`, a quarta raiz e:

```txt
r = -delta/beta = -w*lambda/(w(1-lambda)-1).
```

Assim, a parte interna do kernel e uma soma de quatro raizes:

```txt
sum_{u != u0} chi(beta*u(u-1)(w-u)(u-r)).
```

Equivalente:

```txt
sum_u chi(beta*u(u-1)(w-u)(u-r)) - E(lambda,w),
```

onde o termo excluido simplifica para:

```txt
E(lambda,w)=chi(w(1-lambda)+lambda).
```

para `p == 1 mod 4`.

## Caso Cubico

Quando:

```txt
beta=0
```

isto e:

```txt
w = 1/(1-lambda),
```

o fator `wA(u)-u` fica constante e a soma vira cubica:

```txt
sum_{u != u0} chi(delta*u(u-1)(w-u)).
```

Esse caso precisa ser tratado separadamente na prova.

## Validacao Computacional

- Arquivo: `validacoes/analise_kernel_quartico_legendre.py`
- Resultado: `resultados/analise_kernel_quartico_legendre.txt`
- Status: `PASSOU`
- Escala: todos `lambda != 0,1` e `w in F_p` para primos `p == 1 mod 4`, `13 <= p <= 113`

A validacao confere:

1. a coincidencia entre o kernel direto e a forma com raiz movel `r`;
2. o caso cubico `beta=0`;
3. a identidade global ja esperada apos somar em `w`;
4. a necessidade do ponto excluido `A(u)=0`.

Controle adicional conferiu que:

```txt
E(lambda,w)=chi(w(1-lambda)+lambda).
```

## Red Team

- O termo excluido e frequentemente nao nulo; ignorá-lo muda a identidade.
- O caso cubico aparece uma vez para cada `lambda`; nao pode ser absorvido
  sem justificativa.
- A forma Legendre ainda nao e uma prova de `R5=(p-4)R4`; ela apenas identifica
  a geometria da soma restante.

## Proximo Passo

Mapear a soma quartica completa:

```txt
sum_u chi(u(u-1)(w-u)(u-r))
```

para o traco de uma curva Legendre com parametro de razao cruzada das quatro
raizes `{0,1,w,r}`. Depois, somar em `w` incluindo a correcao linear
`E(lambda,w)` e o caso cubico.

## Refinamento Posterior

A nota `teorias/parametro_legendre_kernel_quartico_v1_beta.md` executou esse
mapeamento. O parametro Legendre e `lambda/(lambda-1)` e a mudanca de variavel
exige subtrair um ponto omitido; uma formula sem esse ponto foi refutada pela
validacao.
