---
id: research.labs.clique-maximo-espacos.zona-intermediaria-2026-11-07
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-07
atualizado_em: 2026-11-07
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Zona intermediária: os cliques que somem de G ao remover aresta

**Autor intelectual:** Guilherme Farias Lima. Ideia dele: ao remover uma aresta, os grupos que deixam de ser
clique (1 3 3 1 com n = 5, P4 de [[research/labs/clique-maximo-espacos/claims-certas-2026-11-03.md]]) não
somem. Eles ficam numa área intermediária, e é dali que saem os próximos cliques do grafo ao contrário (o
complemento). O agente (arquiteto, em chat) escreveu o script, rodou e registrou.

**Estado:** exploratório, sem parecer de `revisor-critico` nem de `revisor-integrador` (`AGENTS.md` §2.5).

**Precedência interna.** `grep -n -i -E "intermedi|ramsey|zona|meio-termo|misto"` nos `.md` do lab não achou
a ideia de zona intermediária; achou só a citação de Ramsey em `claims-certas-2026-11-03.md` l. 110.

## Como reproduzir

Em `experimentos/`, com Node `v26.7.0`: `node zona-intermediaria.js`.

## Definição

Para um grupo S com k ≥ 2 vértices, conte as ausentes dentro de S, a(S), de 0 a C(k,2).

- **G:** a(S) = 0, S é clique de G;
- **complemento:** a(S) = C(k,2), S é clique do complemento;
- **meio:** o resto.

Uma remoção muda um par só, então a(S) sobe no máximo 1 por passo.

## 1. Caminho de K5 até o vazio (ordem AB, AC, AD, …, DE)

Saída de `node zona-intermediaria.js`, colunas G/meio/complemento:

| passo | removida | k=2 | k=3 | k=4 | k=5 |
|--:|---|---|---|---|---|
| 0 | — | 10/0/0 | 10/0/0 | 5/0/0 | 1/0/0 |
| 1 | AB | 9/0/1 | 7/3/0 | 2/3/0 | 0/1/0 |
| 2 | AC | 8/0/2 | 5/5/0 | 1/4/0 | 0/1/0 |
| 5 | BC | 5/0/5 | 2/7/1 | 0/5/0 | 0/1/0 |
| 8 | CD | 2/0/8 | 0/5/5 | 0/4/1 | 0/1/0 |
| 10 | DE | 0/0/10 | 0/0/10 | 0/0/5 | 0/0/1 |

No passo 1, os 3 + 3 + 1 de P4 aparecem no meio (k = 3, 4, 5); o grupo de tamanho 2 (o par AB) pula direto
para o complemento.

## 2. Conferência exaustiva

| n | grafos | novos cliques do complemento (k ≥ 3) | falhas | menor nº de trios fora do meio |
|--:|--:|--:|--:|--:|
| 5 | 1024 | 4330 | 0 | 0 |
| 6 | 32768 | 293775 | 0 | 2 |

**Proposição (prova).** Todo grupo com k ≥ 3 que vira clique do complemento numa remoção estava no meio no
passo anterior, com exatamente C(k,2) − 1 ausentes. *Prova.* A remoção muda um par; a(S) passa de
C(k,2) − 1 para C(k,2). Como C(k,2) ≥ 3, o valor anterior não é 0. ∎ A coluna "falhas = 0" confere a prova.

## 3. Leitura

- A ideia do Guilherme vale como enunciada: a fila dos próximos cliques do complemento é a camada do meio
  com C(k,2) − 1 ausentes. Simetricamente, a camada com 1 ausente é a dos grupos que voltam a ser clique de
  G se uma aresta voltar.
- **O meio não engole tudo.** Com n = 6, todo grafo deixa pelo menos 2 trios fora do meio (clique de G ou
  do complemento). Com n = 5, existe grafo com 0. É o número de Ramsey R(3,3) = 6 e a contagem de Goodman
  [relato: de memória, NÃO LIDO]; aqui só o valor 2 foi medido.
- [juízo] Para o clique máximo, a pergunta útil é inversa: ω(G) é o maior k com algum grupo na zona G. A
  zona intermediária diz de onde os cliques saíram, não onde está o maior que restou. Não mede custo no
  pior caso.
