---
id: research.labs.clique-maximo-espacos.contador-aglomerados-escala-2026-12-01
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-01
atualizado_em: 2026-12-03
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Contador por aglomerados: cinco sementes e n até 2560

**Autor intelectual:** Guilherme Farias Lima. Pedido dele em chat (2026-12-01): *"teste com mais sementes e grafos
maiores"*, sobre [[research/labs/clique-maximo-espacos/contador-aglomerados-2026-12-01.md]]. O agente (arquiteto,
em chat) escreveu o script, rodou e registrou.

**Estado:** exploratório, sem parecer de `revisor-critico` nem de `revisor-integrador` (`AGENTS.md` §2.5).

**Posição na fronteira (2026-12-03):** instrumento (`AGENTS.md` §2.13). Não move o delta de [[research/labs/clique-maximo-espacos/fronteira.md]] §3; registrado na §5 dela. A linha rodou sem fronteira própria e sem comparação com contadores publicados: OP-1060.

## 1. Fonte

`node experimentos/contador-aglomerados-escala.js`, saída em `experimentos/contador-aglomerados-escala.saida.txt`.
Onze famílias de grafos (sete com K = 5 ou 6 desde a primeira rodada, quatro com K = 6 acrescentadas em
2026-12-02), cinco sementes cada (2026 a 2030). Os scripts `contador-aglomerados.js` e
`conferir-a5-bitset.js` passaram a exportar suas funções; as saídas deles não mudam.

## 2. As referências

- **listagem com bitsets** (`conferir-a5-bitset.js`): só até n = 320 com K = 5 e até n = 160 com K = 6. Ela visita
  todos os (K − 1)-cliques: em G(640, 0.99) com K = 5 seriam a_4 = 6510382018 (semente 2026, saída), o que não cabe.
- **inclusão-exclusão nas não-arestas** (nova; K ≤ 5 em 2026-12-01, K ≤ 6 desde 2026-12-02): é a peneira das conversas de 2026-11-30 feita por
  fórmula, sem bitset de IDs. Com H = complemento de G,

  a_k = Σ_{F ⊆ E(H)} (−1)^|F| · C(n − |V(F)|, k − |V(F)|) = Σ_W g(W) · C(n − |W|, k − |W|),

  com g(W) = Σ_{F ⊆ E(H[W]), V(F) = W} (−1)^|F|. A primeira igualdade sai de somar, sobre os k-conjuntos S, a
  identidade [S independente em H] = Σ_{F ⊆ E(H[S])} (−1)^|F|. g(W) é zero quando H[W] tem vértice isolado e é o
  produto sobre as componentes de H[W]. Com |W| ≤ 6 sobram seis formas: W conexo (tamanho 2 a 6) e as desconexas 2+2,
  2+3, 2+4, 3+3 e 2+2+2 (tamanhos das componentes). Para W conexo, g(W) = Σ_{I independente em H[W]} (−1)^(|W| − |I|),
  por inclusão-exclusão nos vértices descobertos; custa 2^|W|. As formas desconexas usam "livres(W)", o número de
  arestas de H sem ponta em N[W]:
  - 2+2 = ½ Σ_e livres(e); 2+3 = Σ_{B, |B| = 3} g(B)·livres(B); 2+4 = Σ_{A, |A| = 4} g(A)·livres(A);
  - 3+3 = ½ Σ_B g(B)·(Σ_{B'} g(B') − Σ_{B' que toca N[B]} g(B')), com um índice de conexos de 3 por vértice;
  - 2+2+2 = ⅓ Σ_{pares livres {e, f}} livres(e ∪ f), com livres(e ∪ f) = m − t(e) − t(f) + b(e, f), em que t(X) conta
    as arestas que tocam N[X] e b as que tocam os dois. Os três primeiros termos saem de somas por aresta; Σ b troca a
    ordem e, para cada aresta h, conta os pares livres entre as arestas que tocam N[h].

  Antes da rodada, a fórmula com K = 6 bateu com a listagem com bitsets em 15 grafos pequenos (n = 12 a 80, três
  sementes cada, `node -e` em chat; não guardado em arquivo). O código não usa log, Möbius sobre subconjuntos nem a recorrência da exponencial, e enumera os conexos de
  outro jeito (por camadas, com chave ordenada).

## 3. Resultado

Rodada de 2026-12-02 com o gerador corrigido (§3a) e as linhas de K = 6. Medianas de cinco sementes, com mínimo e
máximo, todos da linha RESUMO da saída:

| grafo | K | conexos (mediana) | aglomerados | bitset | incl.-excl. | conferência |
|---|---|---|---|---|---|---|
| G(40, 0.7) | 5 | 197971 | 79 ms (70–113) | 1 ms (0–2) | 352 ms (273–459) | 5/5 iguais |
| G(160, 0.95) | 5 | 557031 | 186 ms (146–241) | 301 ms (293–302) | 646 ms (498–797) | 5/5 iguais |
| G(320, 0.98) | 5 | 542094 | 177 ms (122–217) | 8876 ms (8783–9134) | 598 ms (450–720) | 5/5 iguais |
| G(640, 0.99) | 5 | 1171601 | 364 ms (349–408) | — | 1344 ms (1276–1532) | 5/5 iguais |
| G(1280, 0.995) | 5 | 2483208 | 771 ms (732–862) | — | 2830 ms (2605–2900) | 5/5 iguais |
| G(2560, 0.9975) | 5 | 5015215 | 1696 ms (1565–1853) | — | 5895 ms (5312–6295) | 5/5 iguais |
| G(40, 0.7) | 6 | 1467931 | 1015 ms (880–1078) | 2 ms (2–4) | 4625 ms (3278–4744) | 5/5 iguais |
| G(80, 0.95) | 6 | 103563 | 101 ms (76–167) | 203 ms (180–209) | 160 ms (82–387) | 5/5 iguais |
| G(160, 0.95) | 6 | 6336827 | 2838 ms (1940–3203) | 7841 ms (7811–8626) | 12557 ms (8401–15403) | 5/5 iguais |
| G(320, 0.98) | 6 | 5477054 | 2048 ms (1332–2587) | — | 8982 ms (5407–11899) | 5/5 iguais |
| G(640, 0.99) | 6 | 12234795 | 4674 ms (4158–5148) | — | 21397 ms (18143–26500) | 5/5 iguais |

**Conferência:** nos 55 grafos todos os a_1..a_K bateram com todas as referências que rodaram (55 linhas "igual",
0 "DIFERENTE", por `grep -c` na saída). Com K = 6, as linhas de n = 320 e n = 640 têm só a inclusão-exclusão como
referência. O maior a_5 conferido é 890414060447349, em G(2560, 0.9975); o maior a_6 é 80078803619769, em
G(640, 0.99), semente 2027. Os tempos de K = 5 são da mesma ordem da rodada anterior do mesmo dia, mas não iguais.

### 3a. O gerador (corrigido em 2026-12-02)

A primeira rodada (2026-12-01) usava o congruencial dos outros scripts, que calcula s·1103515245 em ponto
flutuante: o produto passa de 2^53 e perde bits. Os grafos de n ≥ 640 saíam com menos não-arestas que o p
nominal; em G(1280, 0.995) as cinco sementes deram de 3206 a 3220, contra 4093 esperadas. O script agora usa
mulberry32 (aritmética inteira de 32 bits exata, `Math.imul`) e imprime o esperado ao lado: em G(1280, 0.995) as
não-arestas ficaram entre 4062 e 4173, e em G(2560, 0.9975) entre 8082 e 8401, contra 8189. Os outros scripts do lab
(`contador-aglomerados.js`, `conferir-a5-bitset.js`) mantêm o gerador antigo para que suas saídas registradas
continuem reproduzíveis; neles só há grafos de n ≤ 320.

## 4. Leitura `[juizo]`

1. **O contador por aglomerados está certo em tudo que foi conferido**, agora com duas referências independentes
   entre si, e uma delas (a inclusão-exclusão) chega a n = 2560.
2. **No regime com grau de H fixo, o custo cresce com n e não com o número de cliques.** De n = 320 a n = 2560 o
   a_5 sobe de 22179354200 para 890414060447349 (semente 2026, saída), e a mediana dos aglomerados sobe de 177 ms
   para 1696 ms, acompanhando os conexos (542094 → 5015215). A listagem com bitsets já levou 8876 ms em n = 320.
3. **A peneira, feita por fórmula, escala como os aglomerados.** A inclusão-exclusão nas não-arestas é a mesma
   inclusão-exclusão da peneira das conversas de 2026-11-30, só que somada por formas de W em vez de apagar IDs
   um por um. Ela também só percorre conexos de H e ficou de 3 a 4 vezes mais lenta que os aglomerados nas linhas
   de K = 5 esparsas em H (por exemplo 1344 contra 364 ms em n = 640), e de 4 a 5 vezes nas de K = 6 (21397 contra
   4674 ms em n = 640). Em G(80, 0.95), K = 6, as duas empatam na ordem de grandeza (160 contra 101 ms). A diferença entre as duas é de
   constante: a fórmula de Whitney nas arestas troca a recorrência do log por binomiais e precisa tratar as formas
   desconexas à parte; o log as elimina sozinho (localidade, `aglomerados-log` §3, teste L).
4. **O caso médio continua perdido.** Em G(40, 0.7) a listagem leva 1 ms contra 79 ms dos aglomerados e 352 ms da
   fórmula com K = 5; com K = 6, 2 ms contra 1015 e 4625 ms: lá H é denso e os conexos são muitos.
5. **Nada disso muda o clique máximo**, pelo mesmo motivo do `contador-aglomerados` §4, item 5: os conexos crescem
   exponencialmente em K.

## 5. Limites

- K ≤ 6 nos dois métodos de fórmula. Cada K a mais pede as formas desconexas novas (com K = 7: 2+5, 3+4, 2+2+3).
- Com K = 6, n = 320 e n = 640 só têm a inclusão-exclusão como referência.
- Tempos de uma máquina e uma rodada por semente.
- Sem revisor.
