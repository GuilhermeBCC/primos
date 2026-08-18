# Prova de Incidencia do Fator `/60` para `K_6(P_p)`

## Autor

Guilherme Farias Lima

## Status

Proposicao combinatoria validada localmente.

## Nivel de Rigor

R3 local para a normalizacao de incidencia.

## Resumo

Esta nota fixa a normalizacao combinatoria que deve preceder qualquer uso de
`c_6/W_3`:

```txt
K_6(P_p)=p(p-1)c_4(Gamma_e)/60.
```

Aqui `P_p` e o grafo de Paley para `p == 1 mod 4`, `K_6(P_p)` conta cliques
nao orientados de tamanho `6`, e `c_4(Gamma_e)` conta 4-cliques nao orientados
na vizinhanca comum de uma aresta fixa `e={0,1}`.

Esta normalizacao e independente de qualquer formula modular, newform, LLL ou
residuo `W_3`.

## Hipotese

Se `Gamma_e` e a vizinhanca comum de uma aresta de `P_p`, entao cada 4-clique
de `Gamma_e` determina exatamente um `K_6` contendo essa aresta.

## Predicao

Ao contar incidencias `(e,C)`, onde `e` e uma aresta de `P_p` e `C` e um
`K_6(P_p)` contendo `e`, deve valer:

```txt
15 K_6(P_p) = |E(P_p)| c_4(Gamma_e).
```

Como `|E(P_p)|=p(p-1)/4`, segue:

```txt
K_6(P_p)=p(p-1)c_4(Gamma_e)/60.
```

## Definicoes

No grafo de Paley:

```txt
a ~ b  <=>  chi(a-b)=1.
```

Como `p == 1 mod 4`, temos `chi(-1)=1`, entao a adjacencia e nao orientada.

Para a aresta fixa `{0,1}`, defina:

```txt
Gamma_e = {v in F_p : chi(v)=1 e chi(v-1)=1}.
```

Um 4-clique em `Gamma_e` equivale a escolher quatro vertices que, junto com
`0` e `1`, formam um `K_6` contendo `{0,1}`.

## Lema 1: Numero de Arestas de `P_p`

Cada vertice tem grau:

```txt
(p-1)/2.
```

Logo:

```txt
|E(P_p)| = p(p-1)/4.
```

## Lema 2: Uniformidade por Aresta

Se `{a,b}` e uma aresta de `P_p`, entao `b-a` e quadrado nao nulo.

A transformacao afim:

```txt
phi(t)=a+(b-a)t
```

envia:

```txt
0 -> a,
1 -> b.
```

Como `b-a` e quadrado, para quaisquer `s,t`:

```txt
chi(phi(s)-phi(t)) = chi((b-a)(s-t)) = chi(s-t).
```

Portanto `phi` e isomorfismo entre a configuracao ancorada em `{0,1}` e a
configuracao ancorada na aresta `{a,b}`.

Assim, toda aresta de `P_p` esta contida no mesmo numero de `K_6`, a saber
`c_4(Gamma_e)`.

## Dupla Contagem

Conte:

```txt
I = {(e,C) : e e aresta de P_p, C e um K_6(P_p), e subset C}.
```

Por arestas:

```txt
|I| = |E(P_p)| c_4(Gamma_e)
    = p(p-1)c_4(Gamma_e)/4.
```

Por cliques, cada `K_6` tem:

```txt
binom(6,2)=15
```

arestas. Logo:

```txt
|I| = 15K_6(P_p).
```

Igualando:

```txt
15K_6(P_p)=p(p-1)c_4(Gamma_e)/4.
```

Portanto:

```txt
K_6(P_p)=p(p-1)c_4(Gamma_e)/60.
```

## Criterio de Morte da Hipotese

**Hipotese:** o fator correto para a incidencia ancorada em arestas e `/60`.

**Criterio de morte:** abandonar a normalizacao se a contagem direta de
`K_6(P_p)` divergir de `p(p-1)c_4(Gamma_e)/60` em qualquer primo testado, ou
se `c_4(Gamma_e)` nao for uniforme entre arestas em casos pequenos.

**Numero maximo de tentativas antes de pivotar:** 1 correcao de bug de
implementacao; depois pivotar para auditoria independente.

**Sinal minimo para continuar:** diferenca zero em contagem direta pequena e
uniformidade por aresta nos primos auditados.

**Custo estimado de continuar:** medio.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_incidencia_k6_fator_60.py`
- Resultado: `resultados/auditoria_incidencia_k6_fator_60.txt`
- Status: `PASSOU`
- Escopo: primos `p == 1 mod 4` pequenos, com contagem direta de `K_6` em
  subconjunto viavel, incluindo caso nao nulo `p=97`, e uniformidade de
  `c_4(Gamma_e)` em primos menores.

## Red Team

**Possivel contraexemplo:** um erro de orientacao poderia trocar o fator por
`/30`, ou uma contagem ordenada de `c_4` poderia trocar o fator por outro
multiplo.

**Risco de artefato:** medio se `c_4(Gamma_e)` for contado ordenado ou se a
contagem direta de `K_6` duplicar cliques.

**Risco de benchmark injusto:** baixo; o objetivo e corretude exata, nao
performance.

**Metrica mede o avanco real?** Sim, mas apenas para normalizacao combinatoria.

**Explicacao alternativa:** nenhuma formula modular e necessaria; a identidade
e uma dupla contagem de incidencias.

**Conclusao:** promover a normalizacao `/60` a R3 local; manter `W_3` bloqueado.

## Limitacoes

1. Esta nota nao valida `W_3`.
2. Esta nota nao deriva formula fechada para `c_4(Gamma_e)`.
3. Esta nota nao autoriza regressao, LLL ou comparacao com newforms.
4. O escopo declarado e `p == 1 mod 4` e cliques nao orientados.

## Proximo Passo

Usar esta normalizacao como gate para uma contagem bruta independente de
`c_4(Gamma_e)`. Apenas depois disso mapear candidatos de `c_6/W_3` para indices
`X_k`.
