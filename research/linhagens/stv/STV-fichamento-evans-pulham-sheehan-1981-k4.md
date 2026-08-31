---
id: STV-fichamento-evans-pulham-sheehan-1981-k4
tipo_documento: evidencia.fonte_secundaria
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/referencias/FICHAMENTO_EVANS_PULHAM_SHEEHAN_1981_K4.md`
> - **digest da origem:** `70f62a3072a37572…`
> - **o original declara:** *"Status: fichamento bibliografico/computacional R1. Precedencia direta para `K_4(P_p)` por aresta; nao e precedencia direta para `K_5(P_p)` ou `c_3(Gamma)`."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `observacao`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** documento de referência/compilação — agrega afirmações de terceiros; este rótulo não resume o conteúdo, cada sub-afirmação tem o próprio nível de verificação

---
# Fichamento - Evans-Pulham-Sheehan 1981, K4 em grafos de Paley

Autor intelectual da frente: Guilherme Farias Lima.

Status: fichamento bibliografico/computacional R1. Precedencia direta para `K_4(P_p)` por aresta; nao e precedencia direta para `K_5(P_p)` ou `c_3(Gamma)`.

Data: 2026-07-23.

## Referencia

R. J. Evans, J. R. Pulham, J. Sheehan, "On the number of complete subgraphs contained in certain graphs", Journal of Combinatorial Theory, Series B 30, 364-371, 1981.

DOI: `10.1016/0095-8956(81)90054-X`

Fonte local obtida:

- `referencias/evans_publications_ucsd_2026-07-23.html`
- `referencias/evans_pulham_sheehan_1981_complete_subgraphs_pulham.pdf`
- `referencias/evans_pulham_sheehan_1981_complete_subgraphs_pulham.txt`

URL da pagina de publicacoes de Ron Evans:

`https://mathweb.ucsd.edu/~revans/publications.html`

PDF direto:

`https://mathweb.ucsd.edu/~revans/Pulham.pdf`

## Resultado principal localizado

O artigo define o grafo de Paley `G(p)` para `p = 4k+1`, com arestas dadas por diferencas em residuos quadraticos.

Ele fixa:

```txt
H = subgrafo induzido pelos residuos quadraticos R
R_1 = {x in R : x-1 in R}
H_1 = G(p)[R_1]
f(p) = numero de arestas de H_1
```

Na linguagem do lab, `R_1` e a vizinhanca comum da aresta `{0,1}`, isto e `Gamma`, e `f(p)` e o numero de arestas em `Gamma`. Isso equivale ao numero de `K_4(P_p)` contendo a aresta `{0,1}`.

Formula validada:

```txt
f(p) = ((p-9)^2 - 4m^2)/64,
```

onde `p = m^2+n^2` e `n` e impar. Portanto `m` e o componente par.

## Validacao Computacional

- Arquivo: `validacoes/validacao_eps_1981_k4_por_aresta.py`
- Resultado: `resultados/validacao_eps_1981_k4_por_aresta.txt`

O teste contou diretamente as arestas em `Gamma` e comparou com a formula EPS em 12 primos:

```txt
p = 5,13,17,29,37,41,53,61,73,89,97,101
falhas = 0
status = PASSOU
```

Observacao importante: uma tentativa inicial usando o componente impar na formula falhou. A convencao correta e a citada por Brouwer-Martin 2021: se `p=m^2+n^2` com `n` impar, a formula usa `m`.

## Relacao com Brouwer-Martin 2021

Brouwer-Martin 2021 cita EPS 1981 como formula fechada para o numero total de `K_4` em uma aresta, e estuda numeros de intersecao tripla de Paley. O artigo mostra, em particular, que quaisquer tres vertices tem vizinho comum em Paley de ordem maior que 25.

Arquivos locais:

- `referencias/brouwer_martin_2021_triple_intersection_numbers_paley_arxiv2109.03654.pdf`
- `referencias/brouwer_martin_2021_triple_intersection_numbers_paley_arxiv2109.03654.txt`

URL: `https://arxiv.org/abs/2109.03654`

## Limite para a formula do lab

EPS 1981 para no nivel:

```txt
arestas em Gamma = K_4 por aresta
```

A formula do lab precisa:

```txt
triangulos em Gamma = c_3(Gamma) = K_5 por aresta normalizada
```

Isso adiciona as condicoes:

```txt
chi(x-y)=chi(x-z)=chi(y-z)=1
```

entre tres vertices livres de `Gamma`, elevando o problema para nove indicadores quadraticos.

## Red Team

**Risco de falso precedente:** alto se `H_1` for citado sem distinguir arestas de triangulos. EPS conta arestas de `Gamma`, nao triangulos de `Gamma`.

**Risco de convencao:** medio. A formula exige cuidado com a decomposicao `p=m^2+n^2`; na citacao de Brouwer-Martin, `n` e impar e a formula usa `m`.

**Conclusao:** EPS 1981 deve ser citado como precedente direto para a normalizacao e formula de `K_4` por aresta, mas nao como precedencia direta para `K_5(P_p)`.

## Proximo passo

Buscar uma extensao historica de EPS para:

```txt
triangulos em H_1
K_5 on a given edge
five points with all pairwise square differences
```

e, se nenhuma surgir, usar EPS como limite claro do estado da arte localizado.
