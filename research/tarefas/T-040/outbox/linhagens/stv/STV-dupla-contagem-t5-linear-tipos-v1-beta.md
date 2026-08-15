---
id: STV-dupla-contagem-t5-linear-tipos-v1-beta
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/dupla_contagem_t5_linear_tipos_v1_beta.md`
> - **digest da origem:** `9e89f74b25b3dc6d…`
> - **o original declara:** *"Status: Resultado experimental/combinatorio validado."* · *"Nivel de Rigor: R2 beta."* · *"Status: `PASSOU`"*

---
# Dupla Contagem de `T5_linear` por Tipos Induzidos - Nota Beta

## Autor

Guilherme Farias Lima

## Status

Resultado experimental/combinatorio validado.

## Nivel de Rigor

R2 beta.

## Resumo

A coordenada

```txt
T5_linear = E + 2A + 4B
```

foi encontrada na transformacao linear dos tres parametros livres de Kovacikova em Paley. Esta nota da o primeiro passo de dupla contagem: reescrever `T5_linear` como uma soma ponderada sobre todos os subconjuntos de 5 vertices de `P_p`, usando apenas o tipo induzido.

## Definicoes

Para um 5-conjunto `S` de vertices de `P_p`, defina `H=P_p[S]`.

Use:

```txt
A = numero de copias induzidas de K1,4
E = numero de copias induzidas de K1,4 com uma aresta extra entre folhas
B = numero de copias induzidas de K2,3
```

Cada um desses tipos tem assinatura de graus distinta:

| Tipo induzido | Numero de arestas | Sequencia de graus |
| --- | ---: | --- |
| `K1,4` | 4 | `(1,1,1,1,4)` |
| `K1,4+edge` | 5 | `(1,1,2,2,4)` |
| `K2,3` | 6 | `(2,2,2,3,3)` e zero triangulos |

## Formula de Dupla Contagem

Defina o peso:

```txt
w(H) = 2, se H ~= K1,4
w(H) = 1, se H ~= K1,4 com uma aresta extra
w(H) = 4, se H ~= K2,3
w(H) = 0, caso contrario
```

Entao:

```txt
T5_linear = E + 2A + 4B = sum_{|S|=5} w(P_p[S]).
```

Esta identidade e combinatoria: ela nao usa ainda a estrutura de Paley alem da classificacao dos subgrafos induzidos.

## Validacao Computacional

- Arquivo: `validacoes/validacao_dupla_contagem_t5_linear_tipos.py`
- Resultado: `resultados/validacao_dupla_contagem_t5_linear_tipos.txt`
- Entrada: primos `p == 1 mod 4` ate `53`, enumerando todos os `5`-conjuntos.
- Controle independente: compara a soma por tipos induzidos com as contagens estruturadas `A,E,B` usadas em `validacao_kovacikova_parametros_paley.py`.
- Status: `PASSOU`

## Relacao com `T5`

A validacao anterior mostrou:

```txt
T5 = 512*(T5_linear - P_T(p))/(p*(p-1))
```

onde:

```txt
P_T(p) = 13p/512 - 113p^2/1536 + 23p^3/384 - 19p^4/1536 + p^5/1536.
```

Combinando:

```txt
sum_{|S|=5} w(P_p[S]) = P_T(p) + p(p-1)T5/512.
```

## Red Team

**Risco de overclaim:** alto se esta nota for chamada de prova da formula `T5`. Ela prova apenas a primeira reparametrizacao combinatoria.

**Risco de normalizacao:** baixo para os tres tipos, porque as assinaturas de graus distinguem os tipos e a validacao enumerou `5`-conjuntos diretamente.

**Explicacao alternativa:** a combinacao pode ser uma coordenada conveniente sem ainda revelar o mecanismo aritmetico. Para virar prova, e necessario expandir `w(P_p[S])` por indicadores de arestas quadraticas e mostrar que a parte nao polinomial e exatamente `p(p-1)T5/512`.

**Conclusao:** manter R2 beta. A proxima etapa e uma derivacao por caracteres da soma ponderada.

## Proximo Passo

1. Escrever `w(H)` como funcao dos 10 indicadores de aresta do 5-conjunto.
2. Expandir esses indicadores via `(1+chi(x_i-x_j))/2`.
3. Separar os termos polinomiais de grau baixo dos termos que reorganizam como `T5`.
