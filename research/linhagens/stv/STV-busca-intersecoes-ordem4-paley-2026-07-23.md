---
id: STV-busca-intersecoes-ordem4-paley-2026-07-23
tipo_documento: avaliacao.auditoria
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/referencias/BUSCA_INTERSECOES_ORDEM4_PALEY_2026-07-23.md`
> - **digest da origem:** `c6731eb3fc57dfe8…`
> - **o original declara:** *"Status: busca bibliografica R1. Nao prova originalidade."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# Busca - intersecoes de ordem 4 em Paley e triangulos na vizinhanca comum

Autor intelectual da frente: Guilherme Farias Lima.

Status: busca bibliografica R1. Nao prova originalidade.

Data: 2026-07-23.

## Objetivo

Testar se a formula do lab para:

```txt
c_3(Gamma), Gamma = N(0) cap N(1)
```

ja aparece na literatura como:

```txt
triangles in the common neighborhood of an edge
quadruple intersection numbers
association scheme Paley 5-cliques
K_5 on a given edge
```

## Termos buscados

```txt
"triangles in the common neighborhood" "Paley"
"common neighborhood" "Paley graph" triangles
"triangles" "common neighbors" "Paley graph"
"K4 on a given edge" "K5" "Paley"
"quadruple intersection numbers" "Paley graph"
"association scheme" "Paley graph" "5-cliques"
"number of cliques" "Paley graph" "association scheme"
```

## Resultado principal

Nao foi localizada formula direta para `triangulos em N(0) cap N(1)` nem para `K_5(P_p)` por aresta.

O resultado mais proximo continua sendo Brouwer-Martin 2021:

```txt
Andries E. Brouwer, William J. Martin,
"Triple intersection numbers for the Paley graphs",
arXiv:2109.03654.
```

Arquivos locais:

- `referencias/brouwer_martin_2021_triple_intersection_numbers_paley_arxiv2109.03654.pdf`
- `referencias/brouwer_martin_2021_triple_intersection_numbers_paley_arxiv2109.03654.txt`

## Distincao tecnica

Brouwer-Martin define numeros de intersecao generalizados:

```txt
[a_1 ... a_l / i_1 ... i_l]
 = |Gamma_{i_1}(a_1) cap ... cap Gamma_{i_l}(a_l)|
```

O caso central do artigo e:

```txt
[a b c / 1 1 1],
```

isto e, o numero de vertices comuns a tres vertices distintos. Quando `a,b,c` formam um triangulo, isso conta `K_4` sobre um triangulo fixo.

A formula do lab para `K_5` por aresta fixa requer outro objeto:

```txt
e(Gamma[N(0) cap N(1)]) para K_4 por aresta   (EPS 1981)
K_3(Gamma[N(0) cap N(1)]) para K_5 por aresta (lab)
```

Ou seja:

```txt
EPS 1981: arestas em Gamma
Brouwer-Martin 2021: vertices comuns a um triangulo
Lab: triangulos em Gamma
```

Esses tres objetos estao ligados, mas nao sao equivalentes.

## Fontes adjacentes localizadas

### Strongly regular graphs / association schemes

Fontes de base explicam que grafos de Paley sao fortemente regulares e que os numeros de intersecao de uma associacao de 2 classes determinam apenas vizinhancas comuns de pares.

Impacto: isso explica `|N(a) cap N(b)|`, mas nao determina por si so `K_5`; subcontagens de ordem maior nao sao fixadas apenas pelos parametros SRG.

### Brouwer-Martin 2021

Impacto: controla intersecoes triplas e prova existencia de vizinho comum para quaisquer tres vertices quando `q>25`. Tambem cita EPS 1981 para `K_4` por aresta.

Limite: fornece cota e casos extremos para `K_4` sobre triangulo, nao formula exata para todos os triangulos nem soma de triangulos em `Gamma`.

### Clique number / Delsarte / Blokhuis

Impacto: relevante para cliques maximas e limites espectrais em Paley.

Limite: trata existencia/tamanho maximo, nao contagem enumerativa de `5`-cliques.

## Conclusao

Nesta rodada, a literatura encontrada cobre:

```txt
pares: strongly regular parameters;
arestas em Gamma: EPS 1981;
triplas: Brouwer-Martin 2021 bounds/intersection numbers;
cliques maximas: Blokhuis, van Lint-MacWilliams, Asgarli-Yip, Yip.
```

Nao foi encontrada cobertura direta de:

```txt
triangulos em Gamma = c_3(Gamma)
K_5(P_p) por aresta
formula com S_512/T_5
```

## Red Team

**Risco de falso negativo:** medio. A formula pode estar em linguagem de `t`-vertex condition, `4`-isoregularity, algebra coerente ou subconstituents de grafos fortemente regulares, sem mencionar Paley.

**Risco de falso positivo:** alto. "Triple intersection" parece uma camada acima de EPS, mas ainda nao e `K_5` por aresta.

**Conclusao metodologica:** citar Brouwer-Martin como adjacencia para intersecoes triplas, nao como precedencia direta da formula do lab.

## Proximo passo

Buscar por:

```txt
"t-vertex condition" "Paley graph"
"4-isoregular" "Paley graph"
"subconstituent" "Paley graph" "triangles"
"coherent algebra" "Paley graph" "cliques"
```

e criar uma tabela de camadas:

```txt
SRG pair counts -> EPS K4 per edge -> Brouwer-Martin triple intersections -> lab K5 per edge
```
