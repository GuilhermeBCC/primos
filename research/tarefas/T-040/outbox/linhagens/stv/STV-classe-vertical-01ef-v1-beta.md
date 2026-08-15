---
id: STV-classe-vertical-01ef-v1-beta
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/classe_vertical_01ef_v1_beta.md`
> - **digest da origem:** `99e4c46c37a1d1f0…`
> - **o original declara:** *"Status: Resultado experimental promissor; sublema reduzido provado em nota separada."* · *"Nivel de Rigor: R2 beta para a cadeia completa `C_01ef -> T5`; R3 para o sublema reduzido"*

---
# Classe Vertical `01ef` de `T5_linear` - Nota Beta

## Autor

Guilherme Farias Lima

## Status

Resultado experimental promissor; sublema reduzido provado em nota separada.

## Nivel de Rigor

R2 beta para a cadeia completa `C_01ef -> T5`; R3 para o sublema reduzido
`R_01ef=T5`.

## Resumo

A classe de suporte `01ef` da expansao em caracteres de `T5_linear` foi
isolada. Ela corresponde ao grafo de suporte `K5` com duas arestas disjuntas
removidas, isto e, ao complemento de um matching de tamanho 2.

A validacao indica uma forma mais forte que a classificacao inicial:

```txt
C_01ef(p) = p(p-1)T5(p)/512
```

sem parte polinomial adicional.

## Hipotese Central

Se a classe `01ef` e escrita como soma sobre os 15 matchings rotulados de
tamanho 2 em um conjunto de 5 vertices, entao a normalizacao afim de uma das
arestas ausentes reduz a classe exatamente ao momento vertical torcido `T5(p)`.

## Definicoes

Seja `chi` o caracter quadratico de `F_p`, com `p == 1 mod 4`.

Para um conjunto `S` de 5 vertices, seja `M` um matching de tamanho 2 em
`K_S`. A classe `01ef` e:

```txt
C_01ef(p) =
  1/64 * sum_{|S|=5} sum_{M matching, |M|=2}
    prod_{e in K_S \ M} chi(delta_e).
```

Equivalente, fixando a forma rotulada em que as arestas ausentes sao
`(a,b)` e `(c,d)`:

```txt
C_01ef(p) =
  1/512 * sum_{a,b,c,d,e distintos}
    chi((a-c)(a-d)(a-e)(b-c)(b-d)(b-e)(c-e)(d-e)).
```

O fator `512` vem de `64 * 8`: para cada conjunto nao rotulado com matching,
ha 8 rotulacoes que preservam a escolha das duas arestas ausentes.

## Reducao Afim

Por translacao e escala, tomando `a=0`, `b=1`, `c=x`, `d=y`, `e=z`, a soma
ordenada se reduz a:

```txt
R_01ef(p) =
  sum* chi(x*y*z*(1-x)*(1-y)*(1-z)*(x-z)*(y-z)),
```

onde `sum*` percorre `x,y,z` distintos e fora de `{0,1}`.

Como o produto tem grau 8 nas diferencas, a mudanca afim nao altera o caracter
quadratico para `p == 1 mod 4`. A validacao computacional confirma:

```txt
R_01ef(p) = T5(p)
```

para os primos testados.

O sublema reduzido foi posteriormente demonstrado em:

```txt
teorias/prova_sublema_01ef_t5_v1.md
```

## Validacao Computacional

1. Isolamento direto da classe:

- Arquivo: `validacoes/validacao_classe_vertical_01ef.py`
- Resultado: `resultados/validacao_classe_vertical_01ef.txt`
- Status: `PASSOU`
- Escala: `p = 13,17,29,37,41,53,61,73,89`

Resultado principal:

```txt
classe 01ef = p(p-1)T5/512
parte polinomial = 0
```

2. Reducao afim:

- Arquivo: `validacoes/validacao_reducao_afim_01ef_t5.py`
- Resultado: `resultados/validacao_reducao_afim_01ef_t5.txt`
- Status: `PASSOU`
- Escala: `p = 13..137`, primos `1 mod 4`

Resultado principal:

```txt
R_01ef(p) = T5(p)
```

3. Bordas e diagonais do sublema reduzido:

- Arquivo: `validacoes/validacao_bordas_diagonais_01ef_t5.py`
- Resultado: `resultados/validacao_bordas_diagonais_01ef_t5.txt`
- Status: `PASSOU`
- Escala: `p = 13..149`, primos `1 mod 4`

Resultado principal:

```txt
diagonal = -(p-3)
sum chi(v(1-v))a_v^2 = sum chi(v)a_v^2
R_01ef(p) = T5(p)
```

## Evidencia Formal Parcial

A passagem

```txt
C_01ef = ordered_sum / 512
```

e combinatoria: cada par `(S,M)` tem 8 rotulacoes na forma com arestas ausentes
`(a,b)` e `(c,d)`.

A passagem afim tambem e formal ate a identidade reduzida:

```txt
ordered_sum = p(p-1) R_01ef(p).
```

Logo, a prova de `C_01ef=p(p-1)T5/512` fica reduzida ao sublema:

```txt
R_01ef(p) = T5(p).
```

Esse sublema esta provado em `teorias/prova_sublema_01ef_t5_v1.md`.

## Red Team

- Contraexemplo simples: nenhum nos primos testados.
- Risco de artefato: baixo para o sublema reduzido, agora provado por mudancas
  de variavel e diagonal `-(p-3)`.
- Risco de artefato restante: medio na cadeia externa de normalizacao
  combinatoria `C_01ef -> ordered_sum/512 -> p(p-1)R_01ef/512`.
- Explicacao alternativa: pode ser uma identidade classica de somas de
  caracteres da familia de Legendre, escrita em outra normalizacao.
- Conclusao: manter como R2 beta; nao promover a R3 sem prova das
  diagonais/bordas.

## Limitacoes

Esta nota ainda preserva status beta para a cadeia completa porque a
normalizacao combinatoria global `C_01ef -> ordered_sum/512` deve ser citada
com cuidado quando for incorporada a uma prova final de `T5_linear`.

## Proximo Passo

Auditar a normalizacao combinatoria externa da classe `01ef` como proposicao
independente e depois atacar os cancelamentos residuais Paley.
