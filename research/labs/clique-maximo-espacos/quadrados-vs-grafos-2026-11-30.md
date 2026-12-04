---
id: research.labs.clique-maximo-espacos.quadrados-vs-grafos-2026-11-30
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-30
atualizado_em: 2026-11-30
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Livres de quadrados e grafos: onde a inclusão-exclusão encaixa

**Autor intelectual:** Guilherme Farias Lima. Pergunta dele em chat (2026-11-30): a inclusão-exclusão que dá
1/ζ(2) = Π(1 − 1/p²) tem par nos k-cliques, ou *"estamos forçando essa relação"* e existe *"uma forma mais
compatível de associar inclusão-exclusão com grafos"*? O agente (arquiteto, em chat) escreveu o script, rodou e
registrou. Página da conversa: `experimentos/quadrados-vs-cliques.html`.

**Estado:** exploratório, sem parecer de `revisor-critico` nem de `revisor-integrador` (`AGENTS.md` §2.5). Nada
aqui é resultado novo de matemática: A e C são contas padrão `[NÃO LIDO — de memória]`, e C é o lema da §83 de
[[research/labs/clique-maximo-espacos/claims-certas-2026-11-03.md]] aplicado ao grafo inteiro.

**Precedência interna.** `remocao-ordem-2026-11-08` (entradas 2 e 3 do histórico) já mostrou que a
inclusão-exclusão por não-aresta é exata e que o peso de cada termo é circular (Möbius de "é clique"). A fatoração
sobre componentes do complemento é a §83 de `claims-certas`. `C(G) = I(complemento)` está em `forma-das-ausentes` §1.
O que esta nota acrescenta é só a tradução para o dicionário dos livres de quadrados e a medição exaustiva até n = 7.

## 1. Fonte

`node experimentos/quadrados-vs-grafos.js 7`, saída em `experimentos/quadrados-vs-grafos.saida.txt`
(4,3 s). Todos os grafos rotulados com n = 2 a 7 (2 097 152 em n = 7). a_k = número de k-cliques;
C(G,x) = Σ a_k x^k; H = complemento de G (as não-arestas).

## 2. O que foi medido

| tradução | o que é comparado | resultado (n = 7) |
|---|---|---|
| **A.** densidade | Σ_G a_k contra C(n,k)·2^(E − C(k,2)), isto é, a média sobre os grafos contra o produto | igual em k = 0..7, e em todo n = 2..7 |
| **B.** grafo fixo, k fixo | a_k contra C(n,k)·Π_{não-arestas}(1 − R/N), R = C(n−2,k−2) | **0** acertos em k = 2..6 (ex.: 0/1 963 629 em k = 3); só acerta em n = 4, k = 3 (12/16), coincidência de 4·(1/2)² = 1 |
| **C.** grafo fixo, polinômio inteiro | C(G,x) contra o produto dos C(G[W_i],x), W_i = componentes de H | 2 097 152/2 097 152; H emparelhamento: (1+2x)^m(1+x)^(n−2m) certo em 232/232 |
| **D.** quantos "primos" | fração de grafos com H conexo (sem fatoração) | 1 866 256/2 097 152 = 0,8899 (n = 4: 0,5938; n = 5: 0,7109; n = 6: 0,8149) |

Na B o script ignora os casos com a_k = 0. Sem esse filtro, a primeira rodada contou 232 "acertos" em n = 7, k = 6:
eram grafos com 7·(2/7)^m̄ < 1e-9, abaixo da tolerância por underflow (conferido com `node -e`, 232 grafos com
m̄ ≥ 19).

## 3. Leitura `[juizo]`

1. **A forma certa de associar não é k fixo.** O par de Σ μ(d)/d² é o polinômio inteiro C(G,x), como a série de
   Dirichlet soma sobre todo n. Em k fixo o produto não acerta nunca (B); no polinômio inteiro, fatorar funciona
   sempre (C).
2. **O "primo" de um grafo é um componente conexo de H**, não uma não-aresta. Os livres de quadrados são o caso
   em que todo "primo" é uma não-aresta isolada (H emparelhamento), e aí sai o produto Π(1 + 2x), o par exato de
   Π(1 − 1/p²).
3. **O 6/π² corresponde à média sobre grafos sorteados (A), não a um grafo fixo.** Para um grafo fixo, o par é
   "este n é livre de quadrados?", e testar isso para um inteiro dado não tem algoritmo conhecido mais rápido que
   fatorar `[NÃO LIDO — de memória]`.
4. **A dificuldade mora dentro de um componente conexo de H**, que não fatora mais. Para os sorteados ele é quase
   sempre o grafo todo (D sobe com n: 0,59 → 0,89). A irredutibilidade do polinômio multivariado ⇔ conexo é de
   Scott & Sokal (citado em `fita-pascal-remocao` §9d, `[LIDO — resumo de busca]`; corpo não lido).

## 4. Rotas que encaixam melhor (não testadas aqui) `[juizo]`

- **Polinômio cromático pela fórmula de Whitney**, P(G,x) = Σ_F (−1)^|F| x^{c(F)}: o termo depende só do número de
  componentes de F. *Testado e corrigido em* [[research/labs/clique-maximo-espacos/cromatico-whitney-2026-11-30.md]]:
  o termo é local, mas os coeficientes agrupados dependem de G; a frase anterior, "a Möbius do reticulado de
  partições é fixa", só vale para o K_n.
- **Árvores geradoras (Teorema Matriz-Árvore):** inclusão-exclusão que vira determinante, o caso que colapsa até
  polinomial.
- **Expansão em aglomerados (cluster expansion) de log C(G,x):** o par de log ζ = Σ_p Σ_k p^(−ks)/k, com os
  componentes conexos de H no lugar dos primos.

## 5. Limites

- Só n ≤ 7, exaustivo. Nenhuma afirmação sobre n grande além da leitura do §3.
- A página `quadrados-vs-cliques.html` não tem teste automático.
- Sem revisor.
