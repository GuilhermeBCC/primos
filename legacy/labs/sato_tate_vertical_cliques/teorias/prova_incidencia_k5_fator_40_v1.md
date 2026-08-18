# Prova de Incidencia do Fator `/40` para `K_5(P_p)`

## Autor

Guilherme Farias Lima

## Status

Proposicao combinatoria validada.

## Nivel de Rigor

R3 local.

## Resumo

Esta nota prova, independentemente da formula `S_512`, o fator de incidencia:

```txt
K_5(P_p)=p(p-1)c_3(Gamma)/40.
```

Aqui `P_p` e o grafo de Paley para `p == 1 mod 4`, `K_5(P_p)` conta cliques
nao orientados de tamanho `5`, e `c_3(Gamma)` conta triangulos nao orientados
na vizinhanca comum da aresta fixa `{0,1}`.

## Definicoes

No grafo de Paley:

```txt
a ~ b  <=>  chi(a-b)=1.
```

Como `p == 1 mod 4`, temos `chi(-1)=1`, entao a adjacencia e nao orientada.

Para a aresta fixa `{0,1}`, defina:

```txt
Gamma = {v in F_p : chi(v)=1 e chi(v-1)=1}.
```

Um triangulo em `Gamma` equivale a escolher tres vertices que, junto com
`0` e `1`, formam um `K_5` contendo a aresta `{0,1}`.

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

Escolha `r` com:

```txt
r^2=b-a.
```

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

Assim, toda aresta de `P_p` esta contida no mesmo numero de `K_5`, a saber:

```txt
c_3(Gamma).
```

## Dupla Contagem

Conte o conjunto:

```txt
I = {(e,C) : e e aresta de P_p, C e um K_5(P_p), e subset C}.
```

Por arestas:

```txt
|I| = |E(P_p)| c_3(Gamma)
    = p(p-1)c_3(Gamma)/4.
```

Por cliques:

Cada `K_5` tem:

```txt
binom(5,2)=10
```

arestas. Logo:

```txt
|I| = 10K_5(P_p).
```

Igualando:

```txt
10K_5(P_p)=p(p-1)c_3(Gamma)/4.
```

Portanto:

```txt
K_5(P_p)=p(p-1)c_3(Gamma)/40.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_incidencia_k5_fator_40.py`
- Resultado: `resultados/auditoria_incidencia_k5_fator_40.txt`
- Status: `PASSOU`
- Escala: 15 primos `p == 1 mod 4` ate `149`

A auditoria verifica:

- `|E(P_p)|=p(p-1)/4`;
- uniformidade de `c_3(Gamma_e)` por aresta nos primos testados para
  uniformidade;
- `10K_5=|E|c_3(Gamma)`;
- compatibilidade com `K_5` direto nos primos `29,37,41,53`;
- refutacao do fator `/20` em `11` casos nao nulos.

## Red Team

- **Erro `/20`:** corresponde a esquecer que a contagem por cliques tem `10`
  arestas por `K_5`; a auditoria mostra que dobra os casos nao nulos.
- **Orientacao:** a prova usa arestas nao orientadas; `p == 1 mod 4` garante
  `chi(-1)=1`.
- **Dependencia de `S_512`:** nenhuma. Esta prova e puramente combinatoria.
- **Escopo:** nao afirma automaticamente a mesma normalizacao para outros
  valores de `p` ou para `K_6`.

## Conclusao

O fator `/40` esta explicado por dupla contagem:

```txt
K_5(P_p)=p(p-1)c_3(Gamma)/40.
```

Consequentemente, com `c_3(Gamma)=S_512/3072`, a normalizacao global fica:

```txt
K_5(P_p)=p(p-1)S_512/122880.
```

## Proximo Passo

Atualizar o status global para citar esta prova como suporte combinatorio
independente da normalizacao `K_5`.
