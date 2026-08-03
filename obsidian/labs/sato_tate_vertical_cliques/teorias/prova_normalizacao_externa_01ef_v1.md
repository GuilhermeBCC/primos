# Prova da Normalizacao Externa da Classe `01ef`

## Autor

Guilherme Farias Lima

## Status

Proposicao demonstrada para a normalizacao combinatoria da classe `01ef`.

## Nivel de Rigor

R3.

## Resumo

Esta nota fecha a normalizacao externa da classe vertical `01ef`:

```txt
C_01ef(p) = ordered_sum(p)/512 = p(p-1)R_01ef(p)/512.
```

Com o sublema `R_01ef(p)=T5(p)` ja provado em
`teorias/prova_sublema_01ef_t5_v1.md`, segue a identidade:

```txt
C_01ef(p) = p(p-1)T5(p)/512.
```

## Definicao da Classe

A classe `01ef` e o suporte `K5` menos duas arestas disjuntas. Para cada
5-conjunto `S` e cada matching `M` de tamanho 2 em `K_S`, defina

```txt
w(S,M) = prod_{e in K_S \ M} chi(delta_e).
```

Na expansao de `T5_linear`, todos os 15 suportes rotulados desta classe
aparecem com coeficiente `1/64`. Portanto:

```txt
C_01ef(p) = (1/64) sum_{|S|=5} sum_{M matching, |M|=2} w(S,M).
```

## Soma Ordenada

Fixe uma forma rotulada com arestas ausentes `(a,b)` e `(c,d)` e quinto
vertice `e`. A soma ordenada correspondente e:

```txt
O_01ef(p) =
  sum_{a,b,c,d,e distintos}
    chi((a-c)(a-d)(a-e)(b-c)(b-d)(b-e)(c-e)(d-e)).
```

Para cada par `(S,M)`, existem exatamente 8 rotulacoes na soma ordenada:

```txt
2 escolhas para orientar a primeira aresta ausente
2 escolhas para orientar a segunda aresta ausente
2 escolhas para trocar as duas arestas ausentes
1 escolha para o quinto vertice
```

Como `p == 1 mod 4`, `chi(-1)=1`; assim, trocar a orientacao de uma aresta
ausente nao altera o valor do produto. Logo:

```txt
O_01ef(p) = 8 sum_{|S|=5} sum_{M matching, |M|=2} w(S,M).
```

Consequentemente:

```txt
C_01ef(p) = O_01ef(p)/(64*8) = O_01ef(p)/512.
```

## Reducao Afim

Na soma ordenada, pares ordenados `(a,b)` com `a != b` sao `p(p-1)`. Para cada
par, a transformacao afim

```txt
t -> (t-a)/(b-a)
```

leva `a` para `0` e `b` para `1`. Como o produto tem oito diferencas, o fator
de escala entra como uma oitava potencia e nao altera o caracter quadratico.

Assim:

```txt
O_01ef(p) = p(p-1) R_01ef(p),
```

onde

```txt
R_01ef(p) =
  sum* chi(x*y*z*(1-x)*(1-y)*(1-z)*(x-z)*(y-z)).
```

Portanto:

```txt
C_01ef(p) = p(p-1)R_01ef(p)/512.
```

Pelo sublema `R_01ef(p)=T5(p)`, obtemos:

```txt
C_01ef(p) = p(p-1)T5(p)/512.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_normalizacao_externa_01ef.py`
- Resultado: `resultados/auditoria_normalizacao_externa_01ef.txt`
- Status: `PASSOU`
- Escala: `p = 13,17,29,37,41,53,61,73,89`

A auditoria verificou:

```txt
64*C_01ef = matching_sum
ordered_sum = 8*matching_sum
ordered_sum = p(p-1)R_01ef
p(p-1)R_01ef = p(p-1)T5
```

O `ordered_sum` direto foi executado para `p=13,17`; para primos maiores, a
auditoria usa a reducao afim por custo computacional.

## Red Team

- Contraexemplo simples: nenhum nos controles testados.
- Risco de fator incorreto: baixo; o fator 8 foi verificado diretamente por
  soma ordenada em primos pequenos e por contagem combinatoria.
- Risco de sinal: baixo para `p == 1 mod 4`, pois `chi(-1)=1`.
- Escopo: a prova usa essencialmente `p == 1 mod 4`; nao foi formulada para
  `p == 3 mod 4`.

## Conclusao

A classe vertical `01ef` esta fechada dentro da normalizacao do lab:

```txt
C_01ef(p) = p(p-1)T5(p)/512.
```

Ela fornece a parte vertical pura da decomposicao por classes de suporte de
`T5_linear`.

## Proximo Passo

Atacar as duas identidades residuais Paley:

```txt
00b7 + 03ff = 0
00bb + 00ff = 0
```

por somas de caracteres, ja que o red team mostrou que elas nao sao identidades
universais de SRG.
