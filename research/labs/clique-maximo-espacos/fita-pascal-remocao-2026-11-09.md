---
id: research.labs.clique-maximo-espacos.fita-pascal-remocao-2026-11-09
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-09
atualizado_em: 2026-11-09
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Fita de Pascal: a fita cheia e a fita sem uma aresta

**Autor intelectual:** Guilherme Farias Lima. A ideia dele: uma fita binária com uma posição por conjunto de
vértices, arrumada como a linha de Pascal (camada k = os C(n,k) conjuntos de k vértices). Grafo completo: tudo 1.
Tirar uma aresta zera todas as cliques que a contêm. Pergunta: qual a relação entre a fita cheia e a removida?
O agente (arquiteto, em chat) escreveu o script, rodou e deduziu as provas curtas.

**Estado:** exploratório, sem parecer de `revisor-critico` nem de `revisor-integrador` (`AGENTS.md` §2.5).

**Precedência interna.** A fita de 2^n bits é a peneira de
[[research/labs/clique-maximo-espacos/relatorio-2026-10-29.md]] §13. A relação de contagem (item 3 abaixo) é o
caso K_n da identidade C(G) − C(G − uv) = x²·C(G[N(u)∩N(v)]) de
[[research/labs/clique-maximo-espacos/aresta-pascal-vizinhanca-2026-11-08.md]] §1, porque em K_n a vizinhança
comum de uv é K_{n−2}. O que é novo aqui: a leitura **posicional** (item 2) e a forma fatorada.

## Como reproduzir

`node experimentos/fita-pascal-remocao.js` (Node `v26.7.0`).

## 1. A fita, n = 5, aresta {0,1} removida

```
cheia     : 1 | 11111 | 1111111111 | 1111111111 | 11111 | 1
sem {0,1} : 1 | 11111 | 0111111111 | 0011011111 | 00011 | 0
camadas cheia = 1,5,10,10,5,1   removida = 1,5,9,7,2,0
```

## 2. Relação posicional (provada; conferida)

**Proposição.** Os zeros da fita sem uv, lidos em ordem, são a fita cheia de K_{n−2} com os bits u e v enfiados
de volta, ligados. Ou seja: fita_removida = fita_cheia − (cópia de K_{n−2} em {u,v} ∪ ·).

*Demonstração.* Zera exatamente S ⊇ {u,v}. Tirar u e v de S dá uma bijeção, que preserva ordem, com os
subconjuntos dos outros n−2 vértices, e em K_{n−2} todos são clique. ∎

Na camada k somem C(n−2, k−2) bits e ficam C(n−2,k) + 2·C(n−2,k−1). A fração que fica é 1 − k(k−1)/(n(n−1)).

Conferência: `(2) aresta única, n=2..12: testes=3575 falhas=0` (camadas, cópia posição a posição e polinômio).

## 3. Relação de contagem (provada; conferida)

Fita cheia = (1+x)^n = (1+x)² · (1+x)^(n−2). Fita sem uv = **(1+2x) · (1+x)^(n−2)**.

O par {u,v} tinha 4 escolhas (nenhum, u, v, os dois): (1+x)² = 1 + 2x + x². Sem a aresta, perde a escolha
"os dois": sobra 1 + 2x. Razão removida/cheia = (1+2x)/(1+x)².

Para m arestas disjuntas: (1+2x)^m · (1+x)^(n−2m), pelo mesmo argumento par a par.
Conferência: `(3) m arestas disjuntas, n=2..12: testes=36 falhas=0`.

Arestas que se tocam não fatoram assim: a contagem geral volta a ser a identidade da vizinhança comum, aplicada
uma aresta por vez.
