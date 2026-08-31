---
id: STV-busca-camada-estrutural-regularidade-srg-2026-07-2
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/referencias/BUSCA_CAMADA_ESTRUTURAL_REGULARIDADE_SRG_2026-07-23.md`
> - **digest da origem:** `6051bb5565fc4009…`
> - **o original declara:** *"Status: busca bibliografica R1. Nao prova originalidade. Nao promove claim."*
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
# Busca de Camada Estrutural: t-Vertex, Isoregularidade e Subconstituintes

Autor intelectual da frente: Guilherme Farias Lima.

Data: 2026-07-23.

Status: busca bibliografica R1. Nao prova originalidade. Nao promove claim.

## Objetivo

Buscar se a formula do lab para

```txt
c_3(Gamma),  Gamma = N(0) cap N(1) em P_p,
```

aparece na literatura sob linguagem estrutural de grafos fortemente regulares, por termos como:

```txt
t-vertex condition
4-isoregular / k-isoregular
subconstituent
coherent algebra
triangles in common neighborhood
```

## Hipotese

Se a formula `K_5(P_p)` por aresta ja apareceu fora da linguagem de cliques de Paley, entao ela pode estar registrada como uma contagem de subgrafos de 5 vertices sobre uma aresta fixa, ou como um invariante de ordem 5 em grafos fortemente regulares.

## Predicao

Uma referencia direta deveria conter pelo menos um dos seguintes objetos:

- contagem de triangulos em `N(a) cap N(b)` para uma aresta `{a,b}` de um grafo de Paley;
- numero de `K_5` contendo uma aresta fixa;
- invariantizacao por `5`-vertex condition sobre pares;
- formula explicita para um subgrafo de 5 vertices em Paley alem de `K_4`;
- normalizacao equivalente a `K_5(P_p)=p(p-1)c_3(Gamma)/40`.

## Referencias Baixadas e Extraidas

### Christian Pech 2014

Arquivo local:

- `referencias/pech_2014_highly_regular_strongly_regular_graphs_arxiv1404.7716.pdf`
- `referencias/pech_2014_highly_regular_strongly_regular_graphs_arxiv1404.7716.txt`

Referencia: Christian Pech, "On highly regular strongly regular graphs", arXiv:1404.7716.

URL: `https://arxiv.org/abs/1404.7716`

Pontos extraidos:

- O artigo unifica strong regularity, `k`-isoregularity e `t`-vertex condition.
- A `t`-vertex condition conta subgrafos induzidos de ate `t` vertices contendo um par fixo; a quantidade depende apenas de par igual, aresta ou nao-aresta.
- Grafos fortemente regulares sao exatamente os grafos com `3`-vertex condition.
- `k`-isoregularity exige que o numero de vizinhos comuns de qualquer conjunto `S` de ate `k` vertices dependa apenas do tipo induzido por `S`.
- Grafos fortemente regulares sao exatamente `2`-isoregulares.
- Grafos rank 3 satisfazem a `t`-vertex condition para todo `t`.

Relevancia para o lab:

`c_3(Gamma)` e uma contagem de subgrafos de 5 vertices sobre uma aresta fixa `{0,1}`: escolhem-se tres vertices adicionais em `Gamma` e exige-se que eles formem um triangulo. Portanto a linguagem de `5`-vertex condition e a linguagem estrutural correta para enquadrar o tipo de invariante.

Limite:

O texto nao apresenta formula explicita para `K_5(P_p)`, `c_3(Gamma)`, `T_5(p)` ou a normalizacao `S_512/3072`.

### Sven Reichard 2014

Arquivo local:

- `referencias/reichard_2014_srg_7_vertex_condition_arxiv1401.6816.pdf`
- `referencias/reichard_2014_srg_7_vertex_condition_arxiv1401.6816.txt`

Referencia: Sven Reichard, "Strongly regular graphs with the 7-vertex condition", arXiv:1401.6816.

URL: `https://arxiv.org/abs/1401.6816`

Pontos extraidos:

- A `t`-vertex condition foi introduzida por Hestenes-Higman em 1971 como invariante combinatorio sobre arestas e nao-arestas.
- Grafos rank 3 finitos satisfazem a condicao para todo `t`.
- O artigo trabalha com grafos fortemente regulares nao-rank-3 que satisfazem condicoes de ordem alta.
- A secao de isoregularidade registra que `k`-isoregularity e preservada por complemento e implica os niveis inferiores.
- O texto usa a linguagem de subconstituintes: subgrafos induzidos pelos vizinhos ou nao-vizinhos de um vertice.

Relevancia para o lab:

A formula do lab nao e apenas uma contagem global de clique; ela e uma contagem local no subconstituinte de uma aresta. Reichard fornece a terminologia correta para comparar:

```txt
SRG / 2-isoregularidade -> pares
3-isoregularidade -> vizinhos comuns de triplas
5-vertex condition -> subgrafos de ate 5 vertices sobre par fixo
```

Limite:

O artigo nao e sobre Paley especificamente e nao contem uma formula de enumeracao de `K_5(P_p)`.

## Separacao Tecnica

| Linguagem | Objeto controlado | Relacao com o lab |
| --- | --- | --- |
| SRG / `3`-vertex condition | `|N(a) cap N(b)|` por tipo de par | Da o tamanho de `Gamma`, mas nao suas arestas ou triangulos. |
| `k`-isoregularity | vizinhos comuns de conjuntos de ate `k` vertices | Aproxima a linguagem de intersecoes multiplas; nao fornece por si so `K_5`. |
| `t`-vertex condition | subgrafos de ate `t` vertices contendo par fixo | Para `t=5`, e o enquadramento natural de `K_5` por aresta. |
| subconstituinte | grafo induzido por vizinhos ou por vizinhanca comum | `Gamma=N(0) cap N(1)` e uma camada local mais refinada que o primeiro subconstituinte de um vertice. |

## Resultado

Nenhuma precedencia direta foi localizada nesta rodada para a formula

```txt
3072 c_3(Gamma)
 = p^3 - 54p^2 + 866p - 3579
   + 12u(p-19) + 15T_5(p).
```

O resultado positivo da busca e conceitual: a formula do lab pode ser descrita de modo mais preciso como uma contagem de subgrafos de 5 vertices sobre uma aresta fixa, no espaco de problemas da `5`-vertex condition.

## Red Team

**Risco de falso precedente:** alto se "rank 3 satisfaz todo `t`" for usado para declarar que Paley ja tem formula conhecida para `K_5`.

**Correcao:** separar existencia de um invariante estrutural de uma formula aritmetica explicita. A `t`-vertex condition diz que certas contagens sao constantes por tipo de par em grafos com simetria suficiente; ela nao calcula o valor aritmetico `T_5(p)`.

**Risco especifico Paley:** nao assumir sem verificacao que todo `P_p` de ordem prima esta no caso rank 3 no sentido usado por Pech/Reichard. Mesmo quando houver transitividade suficiente em arestas, a formula fechada ainda precisa ser derivada.

**Conclusao:** manter como precedencia estrutural adjacente, nao como precedencia direta.

## Proximo Passo

1. Baixar e fichar Katerina Kovacikova, "Induced Subgraphs in Strongly Regular Graphs", arXiv:1812.05353.
2. Buscar Cameron-Goethals-Seidel, "Strongly regular graphs having strongly regular subconstituents", J. Algebra 55 (1978), 257-280.
3. Procurar explicitamente por citacoes de Hestenes-Higman 1971 combinadas com Paley e `5`-vertex condition.
4. Usar a tabela `SRG -> EPS -> Brouwer-Martin -> lab` como bloco de README/artigo, com linguagem de limitacao.

