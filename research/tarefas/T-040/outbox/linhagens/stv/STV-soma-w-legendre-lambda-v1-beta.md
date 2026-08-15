---
id: STV-soma-w-legendre-lambda-v1-beta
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/soma_w_legendre_lambda_v1_beta.md`
> - **digest da origem:** `2fff1bee3508d9f2…`
> - **o original declara:** *"Status: Resultado experimental promissor."* · *"Nivel de Rigor: R2 beta."*

---
# Soma em `w` dos Tracos Legendre com `lambda` Fixo

## Autor

Guilherme Farias Lima

## Status

Resultado experimental promissor.

## Nivel de Rigor

R2 beta.

## Resumo

A soma em `w` da expressao Legendre reduzida fecha a identidade:

```txt
S1_quartic(lambda) = (p-4)S0(lambda).
```

A estrutura correta nao e "caso cubico zero". O caso cubico cancela exatamente
a correcao dos pontos excluidos `A(u)=0` nos valores nao degenerados de `w`.

## Definicoes

Como antes:

```txt
A(u)=lambda+(1-lambda)u
t=lambda/(lambda-1)
L_p(t)=sum_y chi(y(y-1)(y-t)).
```

Tambem:

```txt
S0(lambda)=sum_{u != -lambda/(1-lambda)}
  chi(lambda(1-lambda)u(u-1)/A(u)).
```

## Igualdades Auxiliares

A validacao apoia as quatro igualdades:

```txt
S0(lambda)=chi(lambda)L_p(t).
```

Para os `w` nao degenerados (`w notin {0,1,1/(1-lambda)}`), a soma dos pontos
omitidos na transformacao de Mobius satisfaz:

```txt
sum_w chi((1-w)(-w)(1-w-t)) = L_p(t).
```

Logo a parte Legendre principal soma:

```txt
chi(lambda)((p-3)L_p(t)-L_p(t))
= (p-4)chi(lambda)L_p(t)
= (p-4)S0(lambda).
```

Mas a quartica original tem a exclusao adicional `A(u)=0`. A soma das correcoes
desses pontos excluidos e:

```txt
C_excl(lambda)
=
sum_{w notin {0,1,1/(1-lambda)}}
  chi(lambda(1-lambda)w(w-1)) chi(w(1-lambda)+lambda).
```

O caso cubico:

```txt
w_c = 1/(1-lambda)
```

tem contribuicao:

```txt
C_cub(lambda).
```

A validacao indica:

```txt
C_excl(lambda)=C_cub(lambda).
```

Portanto a correcao dos excluidos cancela o caso cubico, e a soma total fica:

```txt
S1_quartic(lambda)=(p-4)S0(lambda).
```

## Validacao Computacional

- Arquivo: `validacoes/soma_w_legendre_lambda.py`
- Resultado: `resultados/soma_w_legendre_lambda.txt`
- Status: `PASSOU`
- Escala: todos `lambda != 0,1` para primos `p == 1 mod 4`, `13 <= p <= 149`

O teste confere simultaneamente:

1. `S0(lambda)=chi(lambda)L_p(lambda/(lambda-1))`;
2. soma dos pontos omitidos igual a `L_p(t)`;
3. correcao dos excluidos igual ao caso cubico;
4. soma direta em `w` igual a `(p-4)S0(lambda)`.

## Red Team

- A hipotese "caso cubico zera" foi refutada. O caso cubico e geralmente nao
  nulo.
- A identidade sobrevive porque o cubico cancela a correcao dos pontos
  excluidos `A(u)=0`.
- A nota ainda e beta: falta escrever a demonstracao formal das quatro
  igualdades auxiliares, especialmente `C_excl(lambda)=C_cub(lambda)`.

## Proximo Passo

Promover esta decomposicao a prova formal em uma nota `v1`, com lemas:

1. reducao de `S0` a traco Legendre;
2. soma dos pontos omitidos;
3. avaliacao do caso cubico;
4. igualdade `C_excl=C_cub`;
5. conclusao `R5=(p-4)R4`.

