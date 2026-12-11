---
id: research.labs.clique-maximo-espacos.chute-avaliacao-2026-12-10
tipo_documento: sintese.nota_tecnica
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-10
atualizado_em: 2026-12-10
---

# Chute + avaliação em C1000.9: linha de base, primeira medição

> [!aviso] **Instrumento, não avanço** (`AGENTS.md` §2.13). Nenhum número da fronteira se moveu: o melhor clique
> achado é 68, igual ao chão publicado. Pedido do Guilherme em chat (2026-12-10): *"vamos criar um novo algoritmo
> para busca do clique maximo [...] dar um bom chute, avaliar o chute"*, seguido de *"Sim, seguir"*. Feito pelo
> agente (arquiteto, em chat). Nada passou por `revisor-critico` nem `revisor-integrador`.

Fronteira: [[research/labs/clique-maximo-espacos/fronteira.md]] §7 (alvo: 58 em C500.9 ou 69 em C1000.9).
Literatura: [[research/labs/clique-maximo-espacos/literatura-chute-inicial-2026-12-10.md]].

## 0. Precedência conferida antes

Busca estendida em 2026-12-10 por chão novo de C500.9 ou C1000.9: nada acima de 57 e 68. A revisão arXiv:2403.09742
e o artigo de formulação contínua arXiv:1709.02486 listam 57 e 68; Krpan-Povh arXiv:2607.11726 só mexe no teto
`[NÃO LIDO — só resultados de busca; a Tabela 1 da revisão já tinha sido lida, fronteira.md §1]`.
O C500.9 não está em `dados/`; baixar pede autorização do Guilherme. Esta medição usa só C1000.9 e o controle C125.9.

## 1. O algoritmo

`experimentos/chute-avaliacao.js`. Duas partes, na forma do pedido:

- **Chute.** Guloso: começa vazio e põe um vértice ligado a todos os já escolhidos. Três regras de escolha:
  aleatória; maior grau no grafo; e "melhor vizinhança" (o vértice que deixa mais candidatos depois de entrar).
- **Avaliação.** Para cada vértice v fora do chute K, falta(v) = quantos vértices de K não são vizinhos de v.
  Falta 0: v aumenta K. Falta 1: v troca com um vértice de K sem perder tamanho.
- **Melhora pela avaliação.** Busca local: entra um vértice de falta 0 (o que tem mais vizinhos entre os de falta 0
  ou 1); se não há, troca por um de falta 1, e quem sai fica proibido por TT passos (tabu); se não há nenhum, tira um
  vértice ao acaso. Esta é a busca de platô de Grosso-Locatelli-Pullan e DLS-MC `[NÃO LIDO — só resultado de busca]`:
  **linha de base conhecida, não método novo.**
- Todo clique impresso é conferido par a par antes de sair; `avaliar-cliques.js` confere de novo, à parte.

## 2. O chute sozinho

`node experimentos/chute-avaliacao.js guloso dados/C1000.9.clq 200 1` (e o mesmo para C125.9 com 500):

| grafo (ω) | regra | média | máximo |
|---|---|---|---|
| C125.9 (34) | aleatória | 25.66 | 31 |
| C125.9 (34) | maior grau | 29.99 | 31 |
| C125.9 (34) | melhor vizinhança | 32.30 | 34 |
| C1000.9 (≥ 68) | aleatória | 44.83 | 51 |
| C1000.9 (≥ 68) | maior grau | 52.37 | 55 |
| C1000.9 (≥ 68) | melhor vizinhança | 58.51 | 62 |

- **O melhor chute é "melhor vizinhança"**: ele olha um passo à frente (quantos candidatos sobram). Ganha +6.14 na
  média sobre o grau em C1000.9 (58.51 − 52.37). Custo: 1748 ms por 200 chutes, contra 24 ms.
- O controle de 2026-12-02 (`dados/C1000.9.clq.meta.md`, "melhor de 200 cliques gulosos deu 55") bate com o
  máximo da regra de grau.

## 3. Chute + avaliação + busca local

Controle: `local dados/C125.9.clq 20000 1 7` chega a 34 = ω no passo 220.

C1000.9, 8 sementes, 2·10⁷ passos cada, TT = 7 (sementes 1–4) e 15 (5–8), em paralelo; saída em
`experimentos/chute-avaliacao-C1000.9.saida.txt`:

- **todas as 8 chegam a 68 e nenhuma passa de 68**;
- o 68 aparece entre o passo 63334 e o 1224559; o resto dos 2·10⁷ passos não melhora;
- de 478.1 a 529.6 s por semente, isto é, de 37850 a 41832 passos por segundo (`node -e` desta sessão).

**Sete cliques de 68 distintos** (`md5sum` das linhas `clique`: 7 valores, um repetido). Interseções entre pares:
de 3 a 16 vértices na maioria, e 66 ou 68 entre os parentes próximos. Há pelo menos dois aglomerados de 68 bem
separados.

## 4. A avaliação dos sete 68

`node experimentos/avaliar-cliques.js dados/C1000.9.clq experimentos/chute-avaliacao-C1000.9.saida.txt`,
com p = 0.90106 medido:

| | observado (7 cliques) | esperado se K fosse um 68 típico de G(n,p) |
|---|---|---|
| falta 0 | 0 em todos | 0.781 cada |
| falta 1 | 3, 4, 4, 5, 3, 2, 3 (média 3.43) | 5.83 |

- O esperado é (n − k)·p^k para falta 0 e (n − k)·k·p^(k−1)·(1 − p) para falta 1.
- Num 68 típico, a chance de nenhum vértice estender seria e^(−0.781) = 0.458 (Poisson), e para sete, 0.0042.
  **Isto não é evidência de ω = 68:** falta 0 = 0 é forçado pela seleção, porque a busca só registra como "melhor"
  um 68 que ela não conseguiu estender. `[juízo]`
- **O que fica de pé** `[hipótese]`: a falta 1 observada (média 3.43) está abaixo da esperada (5.83) nos sete. Os
  68 que a busca acha têm menos vizinhos "quase dentro" do que um 68 típico. Ou a busca é atraída para cliques mais
  isolados, ou os 68 deste grafo são, em média, mais pobres em vizinhança do que G(n,p) prevê. As duas leituras dão
  experimentos diferentes (§5).

## 5. O que isto diz sobre o algoritmo, e o próximo passo

- **Chute:** "melhor vizinhança" é o melhor dos três, e já é conhecido (best-in greedy). Nenhum chute desta nota
  passa de log_{1/p} n por muito — a lacuna de Karp da literatura aparece aqui como o platô em 68.
- **Avaliação:** a falta 1 é uma avaliação barata do chute e separa os sete 68 (de 2 a 5). Ainda não se mediu se
  falta 1 alta prevê chegar a 69.
- **Próximos experimentos, em ordem:**
  1. contar **todos** os 68 que a busca visita (não só o primeiro), com falta 0, 1 e 2 de cada — separa "a busca
     escolhe cliques isolados" de "o grafo tem poucos 69";
  2. reiniciar a busca a partir dos 68 de falta 1 mais alta, trocando dois vértices (a falta 2 tem de 17 a 23
     candidatos por clique);
  3. C500.9 (alvo 58, log₁₀ E = 1.44), que pede baixar o arquivo.

## 6. C500.9 (baixado em 2026-12-10, "Sim, baixar")

Arquivo conferido em [[research/labs/clique-maximo-espacos/dados/C500.9.clq.meta.md]].

**Chute sozinho** (`node experimentos/chute-avaliacao.js guloso dados/C500.9.clq 500 1`): aleatória, média 38.23 e
máximo 44; maior grau, 42.27 e 43; melhor vizinhança, 50.06 e 54. A ordem das regras é a mesma do C1000.9.

**Busca local**, 8 sementes, 2·10⁷ passos, TT 7 e 15; saída em `experimentos/chute-avaliacao-C500.9.saida.txt`:

- **todas as 8 chegam a 57 e nenhuma passa**; o 57 aparece entre o passo 1081 e o 147166; de 127.8 a 138.4 s por semente;
- **só 3 cliques de 57 distintos, e 6 das 8 sementes acham o mesmo** (`node -e` desta sessão: `sementes_por_clique 6,1,1`);
- interseções: 56 entre os dois raros (diferem por uma troca) e 9 de cada um com o comum.

**Avaliação** (`node experimentos/avaliar-cliques.js dados/C500.9.clq experimentos/chute-avaliacao-C500.9.saida.txt`, p = 0.90046):

| | observado (3 cliques) | esperado num 57 típico de G(n,p) |
|---|---|---|
| falta 0 | 0, 0, 0 | 1.124 |
| falta 1 | 0, 1, 1 | 7.08 |
| falta 2 | 19, 14, 14 | — |

- O 57 que 6 sementes acham tem **falta 1 = 0**: nenhuma troca 1-por-1 sai dele sem perder tamanho. É um ótimo local
  isolado, e mesmo assim a busca cai nele de partidas diferentes.
- `[hipótese]` Junto com o C1000.9 (falta 1 média 3.43 contra 5.83), o desvio vai no mesmo sentido nas duas
  instâncias: os cliques máximos que a busca acha têm muito menos vizinhos "quase dentro" que um clique típico do
  mesmo tamanho. Isso é compatível com "os maiores cliques destes grafos são raros e isolados", e o primeiro momento
  (que prevê dezenas de 58) não enxerga essa estrutura.

**Consequência para o algoritmo** `[juízo]`: a avaliação por falta 1 diz que trocas 1-por-1 não bastam aqui. O passo
seguinte natural é avaliar pela **falta 2** (14 a 23 candidatos por clique): tirar dois vértices de K e procurar três
que entrem. Isso é a busca (2,3)/(1,k)-swap, com precedente em arXiv:1704.00908 `[NÃO LIDO — só título no resultado de busca]`;
ler antes de implementar.
