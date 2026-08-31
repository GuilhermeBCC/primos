---
id: STV-busca-citacoes-eps-ciclotomicas-2026-07-23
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/referencias/BUSCA_CITACOES_EPS_CICLOTOMICAS_2026-07-23.md`
> - **digest da origem:** `b96e7c42b87914e4…`
> - **o original declara:** *"Status: Busca bibliografica R1."*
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
> - **modo_sustentacao:** `referencia_primaria`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# Busca de Citacoes EPS e Termos Ciclotomicos Equivalentes - 2026-07-23

## Autor

Guilherme Farias Lima

## Status

Busca bibliografica R1.

## Objetivo

Buscar precedencia historica direta ou adjacente para a formula de `K_5(P_p)`/`c_3(Gamma)`, sem depender apenas das palavras `K_5` ou `Paley`. A busca priorizou:

```txt
Evans-Pulham-Sheehan citations
K4 on a given edge
subgraphs induced by quadratic residues
cyclotomic numbers / Jacobi sums
A_ij / J(i,j)
quadratic residue patterns of five points
```

## Fontes Consultadas

### Evans-Pulham-Sheehan 1981

Fonte local:

- `referencias/evans_pulham_sheehan_1981_complete_subgraphs_pulham.pdf`
- `referencias/evans_pulham_sheehan_1981_complete_subgraphs_pulham.txt`
- `referencias/FICHAMENTO_EVANS_PULHAM_SHEEHAN_1981_K4.md`

O texto extraido confirma:

- o artigo conta grafos completos de ordem 4;
- define `R_1={x in R : x-1 in R}`, que coincide com `Gamma=N(0) cap N(1)`;
- a formula localizada conta arestas em `Gamma`, isto e, `K_4(P_p)` contendo uma aresta fixa;
- aparecem Jacobi sums e Jacobsthal sums de ordem 4, mas nao triangulos em `Gamma`.

Conclusao: precedencia direta para `K_4` por aresta, nao para `K_5`.

### Wage 2006

Referencia: Nicholas Wage, "Character sums and Ramsey properties of generalized Paley graphs", Integers 6 (2006), Paper A18.

URL verificavel: `https://eudml.org/doc/126187`

Resultado relevante da busca:

- EUDML indexa o artigo e fornece metadados de publicacao.
- O resumo/trechos localizados descrevem EPS como formula exata para `K_4` em Paley.
- O artigo usa somas de caracteres para perguntas analogas em grafos Paley generalizados.

Classificacao: precedente metodologico forte para a rota `EPS -> character sums -> generalized Paley`, mas nao precedente direto para `K_5`.

### Atanasov-Budden-Lambert-Murphy-Penland

Referencia localizada via texto aberto: Risto Atanasov, Mark Budden, Joshua Lambert, Kyle Murphy, Andrew Penland, "On Certain Induced Subgraphs of Paley Graphs".

URL consultada: `https://studylib.net/doc/10526088/on-certain-induced-subgraphs-of-paley-graphs`

Pontos relevantes:

- O artigo estuda subgrafos induzidos pelos quadrados `F_q^{*2}` e pelos nao-quadrados.
- Usa a notacao `G_2(q)` para o subgrafo induzido nos quadrados.
- Prova uma relacao geral:

```txt
K_{n+1}(G(q)) = q/(n+1) * K_n(G_2(q)).
```

- Para `n=3`, isso recupera `K_4(G(q))` via triangulos em `G_2(q)`.
- A enumeracao de triangulos em `G_2(q)` expande 64 character sums e reduz o termo pleno a uma soma avaliada por hiper-geometria/Jacobi.
- O texto declara que o corolario obtido generaliza o resultado de EPS para `K_4`.

Classificacao: precedente direto para a normalizacao global-local de `K_4`, e precedente metodologico muito proximo para a expansao por 64 termos. Ainda nao conta `K_5`, pois isso exigiria `K_4` em `G_2(q)` ou triangulos em `Gamma=N(0) cap N(1)`.

### Seminario McCarthy 2022

URL consultada: `https://qzc.tsinghua.edu.cn/info/1192/3178.htm`

Ponto relevante:

- O resumo afirma que EPS forneceu formula fechada para o numero de subgrafos completos de ordem 4 em Paley de ordem prima.
- O seminario apresenta Dawsey-McCarthy/Springfield como extensao para grafos Paley generalizados usando funcoes hipergeometricas finitas.

Classificacao: evidencia bibliografica secundaria de que a comunidade trata EPS como ponto de partida para `K_4`, nao como formula de `K_5`.

### Budden-Calkins-Hack-Lambert-Thompson 2012

Referencia: Mark Budden, Nicole Calkins, William Nathan Hack, Joshua Lambert, Kimberly Thompson, "Enumeration of Triangles in Quartic Residue Graphs", Integers 12(1), 57-73, 2012.

DOI verificavel: `10.1515/integ.2011.083`

Resultado relevante da busca:

- O resumo informa que, para `p == 1 mod 4`, o artigo define o grafo de residuos quarticos e determina o numero de triangulos.
- A computacao depende do numero de pares de residuos quarticos consecutivos, via Jacobi sums quarticas.

Classificacao: precedente metodologico para grafos de residuos e Jacobi sums, mas nao direto para Paley quadratico `K_5`.

## Matriz de Precedencia

| Fonte | Objeto contado | Nivel para o lab |
| --- | --- | --- |
| EPS 1981 | `K_4(P_p)` / arestas em `Gamma` | Precedente direto de camada anterior |
| Wage 2006 | Generalized Paley via character sums | Precedente metodologico |
| Atanasov et al. | Triangulos em subgrafo dos quadrados, recuperando `K_4(P_p)` | Precedente estrutural forte para normalizacao |
| Dawsey-McCarthy/Springfield | `K_3/K_4` generalized Paley via hiper-geometricas | Precedente direto ate ordem 4 |
| Budden et al. 2012 | Triangulos em grafo de residuos quarticos | Precedente metodologico por Jacobi sums |
| Parnami/Katre-Rajwade | `A_ij`, `J(i,j)`, problema ciclotomico | Linguagem ciclotomica primaria |
| Formula do lab | triangulos em `Gamma`, equivalente a `K_5(P_p)` por aresta | Sem precedente direto localizado nesta rodada |

## Conclusao

A busca encontrou precedentes mais precisos para a camada `K_4`:

```txt
K_4(P_p) <-> triangulos no subgrafo dos quadrados <-> expansao de 64 somas <-> Jacobi/3F2.
```

Isso reforca que a tecnica de expansao por caracteres e historicamente conhecida. Contudo, a camada do lab e:

```txt
K_5(P_p) por aresta <-> triangulos em Gamma=N(0) cap N(1).
```

Essa camada adiciona uma segunda fixacao local e nao foi encontrada nas fontes consultadas como formula fechada.

## Red Team

**Risco de falso negativo:** medio. A formula pode estar escrita como contagem de `K_4` em `G_2(q)`, como intersecoes multiplas, ou em notacao ciclotomica de ordem maior sem a palavra `Paley`.

**Risco de falso positivo:** alto. Muitos artigos dizem "triangles" ou "order 4", mas isso pode significar `K_4(P_p)`, nao `K_5(P_p)`.

**Conclusao:** nao declarar originalidade. Declarar apenas que a busca desta rodada nao localizou precedencia direta para `K_5(P_p)`/`c_3(Gamma)`.

## Proximo Passo

1. Baixar ou localizar PDF limpo de Wage 2006 e Atanasov et al., se fonte aberta direta for encontrada.
2. Procurar explicitamente por `K_4(G_2(q))`, pois pela relacao `K_{n+1}(G(q)) = q/(n+1)K_n(G_2(q))` isso seria equivalente a `K_5(P_p)` global contendo um vertice fixo.
3. Comparar `K_4(G_2(q))` com `triangulos em Gamma` para evitar confundir fixacao de vertice com fixacao de aresta.
