---
id: STV-busca-externa-precedencia-k5-c3-2026-07-23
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/referencias/BUSCA_EXTERNA_PRECEDENCIA_K5_C3_2026-07-23.md`
> - **digest da origem:** `79cdb9f1431a1341…`
> - **o original declara:** *"Status: Auditoria bibliografica R1. Busca externa e local executada em 2026-07-23. Nao foi encontrada precedencia direta verificavel para a formula normalizada do lab."*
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
# Busca Externa de Precedencia Direta - `K_5`, `c_3(Gamma)`, `S_512/3072`

## Autor da Frente

Guilherme Farias Lima

## Status

Auditoria bibliografica R1. Busca externa e local executada em 2026-07-23. Nao foi encontrada precedencia direta verificavel para a formula normalizada do lab.

## Alvo da Busca

Formula normalizada atualmente validada no lab:

```txt
c_3(Gamma) = S_512/3072
K_5(P_p) = p(p-1)S_512/122880
```

com:

```txt
S_512 = p^3 - 54p^2 + 866p - 3579 + 12up - 228u + 15T5.
```

## Termos Buscados

Busca externa:

```txt
"K_5" "Paley graph" "complete subgraphs"
"five cliques" "Paley graph"
"5-cliques" "Paley graph" "Jacobi sums"
"common neighborhood" "Paley graph" "triangles"
"complete subgraphs of order five" "Paley"
"number of K_5" "Paley graph"
```

Busca local no corpus `referencias/`:

```txt
K_5, K5, five-cliques, 5-cliques, order five,
common neighborhood, pairwise square differences,
S_512, 3072, T_5
```

## Resultados Externos Relevantes

### Dawsey-McCarthy 2020

URL: `https://arxiv.org/abs/2006.14716`

Resultado: fonte central para generalized Paley graphs e complete subgraphs de ordens 3 e 4. A propria descricao do trabalho limita os resultados principais a `K_3` e `K_4`, generalizando Evans-Pulham-Sheehan para a ordem 4.

Impacto: precedente direto para a linguagem de cliques pequenas e funcoes hipergeometricas finitas, mas nao para `K_5`.

### Gallo-Videla 2025

URLs:

```txt
https://dblp.org/rec/journals/dmgt/GalloV25
https://www.emergentmind.com/papers/2303.04312
https://doi.org/10.7151/DMGT.2538
```

Resultado: artigo sobre numero de cliques de Paley-type graphs sobre aneis locais. O resumo reduz a contagem em aneis locais para contagens em generalized Paley graphs sobre o corpo residual. As formulas explicitas citadas usam resultados conhecidos para `k=2,3,4` e `ell=3,4`.

Impacto: nao fornece formula de `K_5(P_p)`; reforca que a literatura recente explicitamente reutiliza apenas contagens conhecidas ate ordem 4.

### Yip 2020/2021

URLs:

```txt
https://arxiv.org/abs/2004.01175
https://doi.org/10.14288/1.0395514
```

Resultado: trata clique number de Paley/generalized Paley, isto e, tamanho maximo de clique, nao numero de `5`-cliques.

Impacto: relevante para estado da arte de `omega(P_p)`, mas nao para a contagem `K_5(P_p)`.

### Material de Paley/common neighborhoods

Exemplo localizado:

```txt
https://people.cs.uchicago.edu/~laci/21graphs/hw.html
```

Resultado: material didatico de Paley graphs inclui vizinhos comuns e propriedades elementares, mas nao formula de triangulos na vizinhanca comum nem contagem de `K_5`.

Impacto: precedente pedagogico para propriedades elementares, nao para `c_3(Gamma)`.

### Resultados irrelevantes filtrados

Foram encontrados resultados sobre:

```txt
internal partitions em Paley graphs,
Ramsey colorings e grafos de 42 vertices sem K_5,
minors K_5 em bibliotecas de grafos,
clique number em Paley graphs.
```

Esses resultados nao tratam a contagem de `5`-cliques em Paley prime.

## Busca Local Complementar

A varredura local encontrou ocorrencias de `k5` no texto de Dawsey-McCarthy, mas no contexto de variaveis/somas hipergeometricas, nao como `K_5(P_p)`.

A busca literal por:

```txt
complete subgraphs of order five
complete subgraphs of size 5
5-clique
five-clique
```

nao encontrou documento local com formula direta para `K_5(P_p)` fora das notas internas do lab.

## Conclusao

Nesta rodada, nao foi encontrada precedencia direta verificavel para:

```txt
c_3(Gamma) = S_512/3072
K_5(P_p) = p(p-1)S_512/122880
```

A evidencia negativa aumentou porque:

1. Dawsey-McCarthy 2020 para em `K_3/K_4`;
2. Gallo-Videla 2025, embora trate cliques de qualquer tamanho por reducao de blow-up, usa explicitamente formulas conhecidas apenas para `ell=3,4`;
3. Yip e literatura de clique number tratam `omega(P_p)`, nao `K_5(P_p)`;
4. referencias ciclotomicas locais (Carlitz, Parnami, Katre-Rajwade) fornecem metodo, nao formula `K_5/T_5`.

## Red Team

**Risco de falso negativo:** alto. A formula pode estar em literatura antiga nao OCR, em notacao de numeros ciclotomicos de ordem alta, ou como contagem de padroes de residuos sem mencionar Paley/K5.

**Risco de falso positivo:** medio. Ocorrencias de `k5` podem ser variaveis auxiliares, nao `K_5`.

**Conclusao metodologica:** nao declarar originalidade. Registrar apenas: "nao foi encontrada precedencia direta nesta rodada".

## Proximo Passo

1. Obter o PDF de Evans-Pulham-Sheehan 1981.
2. Buscar por citacoes de Evans-Pulham-Sheehan contendo `K5`, `5-clique`, `complete subgraphs of order five`.
3. Montar mapa interno de conversao entre masks do lab e linguagem ciclotomica `A_ij/J(i,j)`, para procurar por formula equivalente sem a palavra `Paley`.
