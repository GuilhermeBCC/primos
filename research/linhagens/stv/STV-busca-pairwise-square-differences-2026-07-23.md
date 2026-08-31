---
id: STV-busca-pairwise-square-differences-2026-07-23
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/referencias/BUSCA_PAIRWISE_SQUARE_DIFFERENCES_2026-07-23.md`
> - **digest da origem:** `a874b05e3205b73e…`
> - **o original declara:** *"Status: busca bibliografica R1. Nao prova originalidade."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `referencia_primaria`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: validacao_eps_1981_k4_por_aresta.py

---
# Busca - cinco pontos com diferencas par-a-par quadraticas

Autor intelectual da frente: Guilherme Farias Lima.

Status: busca bibliografica R1. Nao prova originalidade.

Data: 2026-07-23.

## Objetivo

Procurar precedencia historica direta para a formula do lab usando linguagem diferente de `K_5(P_p)`:

```txt
five points pairwise square differences
squares such that their differences are squares
subsets with square differences
Paley cliques
triple intersection numbers
```

## Resultados externos principais

### Blokhuis 1984 / van Lint-MacWilliams

Referencia localizada:

A. Blokhuis, "On subsets of GF(q^2) with square differences", Indagationes Mathematicae 46(4), 369-372, 1984.

DOI: `10.1016/1385-7258(84)90036-2`

Fonte: `https://research.tue.nl/en/publications/on-subsets-of-gfq2-with-square-differences`

Resultado: caracteriza subconjuntos de tamanho `q` em `GF(q^2)` cujas diferencas par-a-par sao sempre quadrados ou sempre nao-quadrados.

Impacto:

- Precedencia direta para a linguagem "subsets with square differences".
- Relaciona o problema a cliques maximas de Paley em ordem quadrada.
- Nao fornece formula de contagem de `5`-cliques em `P_p`.

### Asgarli-Yip 2022 e literatura de cliques maximas

Referencia localizada por metadados:

Shamil Asgarli, Chi Hoi Yip, "Van Lint-MacWilliams' conjecture and maximum cliques in Cayley graphs over finite fields", JCTA 192, 105667, 2022.

DOI: `10.1016/j.jcta.2022.105667`

Resultado: nova prova e extensoes da conjectura de van Lint-MacWilliams, frequentemente formulada em termos de cliques maximas em grafos de Paley.

Impacto:

- Confirma que "all pairwise differences are squares" e linguagem padrao para cliques Paley.
- Trata cliques maximas/estrutura extremal, nao enumeracao de `K_5`.

### Brouwer-Martin 2021

Referencia:

Andries E. Brouwer, William J. Martin, "Triple intersection numbers for the Paley graphs", arXiv:2109.03654, 2021.

Arquivos locais:

- `referencias/brouwer_martin_2021_triple_intersection_numbers_paley_arxiv2109.03654.pdf`
- `referencias/brouwer_martin_2021_triple_intersection_numbers_paley_arxiv2109.03654.txt`

Resultado: fornece cota afiada para numeros de intersecao tripla de grafos de Paley e mostra que quaisquer tres vertices tem vizinho comum para ordem maior que 25.

Impacto:

- Precedente proximo para vizinhancas comuns e cliques pequenas.
- Cita EPS 1981 como formula fechada para `K_4` em uma aresta.
- Nao fornece formula de `K_5` ou triangulos na vizinhanca comum de uma aresta.

### Evans-Pulham-Sheehan 1981 recuperado

PDF recuperado via pagina de Ron Evans:

- `referencias/evans_pulham_sheehan_1981_complete_subgraphs_pulham.pdf`
- `referencias/evans_pulham_sheehan_1981_complete_subgraphs_pulham.txt`
- `referencias/FICHAMENTO_EVANS_PULHAM_SHEEHAN_1981_K4.md`

Resultado: formula para `K_4(P_p)` por aresta, equivalente a arestas em `Gamma`.

Validacao local:

- `validacoes/validacao_eps_1981_k4_por_aresta.py`
- `resultados/validacao_eps_1981_k4_por_aresta.txt`

Status: `PASSOU` em 12 primos.

## Conclusao

A busca por termos de diferencas par-a-par encontrou uma trilha historica direta para:

```txt
cliques de Paley como subconjuntos com diferencas quadradas
cliques maximas em Paley de ordem quadrada
K_4 por aresta / arestas em Gamma
intersecoes triplas / K_4 em triangulos
```

Mas ainda nao encontrou precedencia direta para:

```txt
triangulos em Gamma
c_3(Gamma)=S_512/3072
K_5(P_p)=p(p-1)S_512/122880
T_5(p)
```

## Red Team

**Risco de falso negativo:** medio. Pode existir uma formula de `K_5` escondida como "triangles in the induced subgraph on common neighbors of an edge" ou em literatura de association schemes.

**Risco de falso positivo:** alto. Literatura de clique number/maximal cliques usa a mesma condicao de diferencas quadradas, mas responde outra pergunta.

**Conclusao metodologica:** a frase "all pairwise differences are squares" nao basta para precedencia de contagem. Exigir que a referencia conte explicitamente `5`-cliques ou triangulos em `Gamma`.

## Proximo passo

Buscar por:

```txt
"triangles in the common neighborhood" "Paley"
"K4 on a given edge" "K5" "Paley"
"association scheme" "Paley" "5-cliques"
"quadruple intersection numbers" "Paley graph"
```
