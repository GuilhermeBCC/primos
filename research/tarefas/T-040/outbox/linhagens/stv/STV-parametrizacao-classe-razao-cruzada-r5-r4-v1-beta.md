---
id: STV-parametrizacao-classe-razao-cruzada-r5-r4-v1-beta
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/parametrizacao_classe_razao_cruzada_r5_r4_v1_beta.md`
> - **digest da origem:** `68b130f8c79d8ec7…`
> - **o original declara:** *"Status: Resultado experimental promissor."* · *"Nivel de Rigor: R2 beta."*

---
# Parametrizacao por `lambda` do Defeito de `R5=(p-4)R4`

## Autor

Guilherme Farias Lima

## Status

Resultado experimental promissor.

## Nivel de Rigor

R2 beta.

## Resumo

A decomposicao por classes de razao cruzada foi refinada para uma identidade
com `lambda` fixo. Para cada `lambda` fora de `{0,1}`, a validacao indica que:

```txt
sum_u K4(u,v_lambda(u))*(Q(u,v_lambda(u))-(p-4)) = 0.
```

Isto e mais forte que o cancelamento por classe anharmonica: nao e necessario
somar as seis transformacoes de `lambda`.

## Definicoes

Para `lambda != 0,1`, defina:

```txt
A_lambda(u) = lambda + (1-lambda)u
v_lambda(u) = u / A_lambda(u).
```

Essa parametrizacao e obtida da razao cruzada:

```txt
lambda = u(1-v)/(v(1-u)).
```

Resolvendo para `v`, obtemos:

```txt
v = u / (lambda + (1-lambda)u).
```

O dominio exclui:

```txt
u = 0, 1, -lambda/(1-lambda).
```

## Peso Simplificado

Com:

```txt
K4(u,v)=chi(u*v*(u-1)*(v-1)*(u-v)),
```

a substituicao `v=v_lambda(u)` da:

```txt
v-1 = lambda(u-1)/A_lambda(u)
u-v = u(1-lambda)(u-1)/A_lambda(u).
```

Logo:

```txt
u*v*(u-1)*(v-1)*(u-v)
  = lambda(1-lambda)u^3(u-1)^3 / A_lambda(u)^3.
```

Como `chi(x^3)=chi(x)` para `x != 0`, segue:

```txt
K4(u,v_lambda(u))
  = chi(lambda(1-lambda)u(u-1)/A_lambda(u)).
```

## Hipotese Univariada

Para todo primo `p == 1 mod 4` e todo `lambda` fora de `{0,1}`:

```txt
sum_{u fora de {0,1,-lambda/(1-lambda)}}
  chi(lambda(1-lambda)u(u-1)/A_lambda(u))
  *
  (Q(u,v_lambda(u))-(p-4))
= 0.
```

onde:

```txt
Q(u,v)=sum_{w fora de {0,1,u,v}} chi(w(w-1)(w-u)(w-v)).
```

Provar esta identidade fecha a identidade por classes de razao cruzada e, por
soma sobre `lambda`, fecha `R5=(p-4)R4`.

## Validacao Computacional

- Arquivo: `validacoes/parametrizacao_classe_razao_cruzada_r5_r4.py`
- Resultado: `resultados/parametrizacao_classe_razao_cruzada_r5_r4.txt`
- Status: `PASSOU`
- Escala: primos `p == 1 mod 4`, `13 <= p <= 149`

Resultado observado:

```txt
cada soma com lambda fixo zera
```

e a uniao das lambdas anharmonicas cobre exatamente a classe de razao cruzada
correspondente.

## Red Team

- A identidade nao zera ponto a ponto em `u`.
- A soma por 4-conjunto individual tambem nao zera; a parametrizacao por
  `lambda` e uma estrutura diferente.
- A validacao ainda depende de soma finita; falta demonstracao simbolica da
  soma em `u,w`.
- O proximo teste deve tentar eliminar a soma interna `Q` ou trocar a ordem
  das somas `u,w`.

## Proximo Passo

Atacar a soma dupla:

```txt
sum_u chi(lambda(1-lambda)u(u-1)/A_lambda(u))
      Q(u,v_lambda(u))
```

por troca de ordem com a soma em `w`, buscando uma transformacao racional em
`u` que reduza a uma soma de Jacobi ou a uma soma quadratica conhecida.

