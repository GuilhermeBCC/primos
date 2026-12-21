---
id: research.labs.clique-maximo-espacos.chute-avaliacao-2026-12-20
tipo_documento: sintese.nota_tecnica
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-20
atualizado_em: 2026-12-20
---

# Avaliação de raio j: os cliques do chão são ótimos até trocas de 4 vértices

> [!aviso] **Instrumento, não avanço** (`AGENTS.md` §2.13): nenhum número da fronteira se moveu. Pedido do Guilherme
> em chat ("Sim, seguir", depois da proposta de avaliar pela falta 2). Feito pelo agente (arquiteto, em chat).
> Nada passou por `revisor-critico` nem `revisor-integrador`.

Continua [[research/labs/clique-maximo-espacos/chute-avaliacao-2026-12-10.md]] §6. Fronteira:
[[research/labs/clique-maximo-espacos/fronteira.md]] §7.

## 0. Leitura antes de implementar

N. Lavnikevich, *(1, k)-Swap Local Search for Maximum Clique Problem*, arXiv:1704.00908 (2017)
`[LIDO — §2–§4, §6 e conclusões, por pdftotext do PDF; o abstract e as listagens de algoritmo 3 a 5 só em parte]`:

- a troca (1,k) tira **um** vértice u do clique e põe k ≥ 2 vértices que só deixam de ver u. Vem da troca (1,2) do
  ILS de Andrade, Resende e Werneck (J. Heuristics 18, 2012) `[relato: citado por Lavnikevich §2, não lido]`;
- os resultados do artigo são razões agregadas sobre cerca de 7000 grafos; **não há número por instância** para
  C500.9, C1000.9 ou C2000.9;
- o artigo não trata trocas que tirem 2 ou mais vértices.

Consequência: o 57 de C500.9 que 6 sementes acham tem falta 1 = 0 (nota anterior §6), então nenhuma troca (1,k) sai
dele. Era preciso uma avaliação de raio maior.

## 1. A avaliação de raio j

`experimentos/raio-j.js`. Para um clique K e um raio j:

- F_j = vértices fora de K com falta ≤ j (deixam de ver no máximo j vértices de K);
- calcula ω(G[K ∪ F_j]) exato, por branch-and-bound com cota de coloração gulosa (estilo MCQ de Tomita).

**Proposição** (prova curta, no cabeçalho do script). Se ω(G[K ∪ F_j]) = |K|, todo clique K' maior que K tem
|K \ K'| ≥ j + 1.
*Prova.* Seja R = K \ K' e T = K' \ K. Cada t de T é vizinho de todo K ∩ K', então só deixa de ver vértices de R, e
falta(t) ≤ |R|. Se |R| ≤ j, então T ⊆ F_j e K' está em G[K ∪ F_j], com |K'| > |K| = ω(G[K ∪ F_j]): contradição. ∎

Em palavras: um clique maior que K, se existir, **divide com K no máximo |K| − j − 1 vértices**.

**Controles do exato** (`node -e` com `exato` sobre o grafo inteiro, 2026-12-20): brock200_2 dá ω = 12 em 18 ms;
C125.9 dá ω = 34 em 1982 ms. Os dois batem com os valores conhecidos do DIMACS [relato: 12 aparece em `dados/info_clique.txt` para brock200_2; 34 para C125.9 de memória, não conferido em fonte nesta sessão].

## 2. Resultado

`node experimentos/raio-j.js dados/C500.9.clq experimentos/chute-avaliacao-C500.9.saida.txt 8 240` e o mesmo para
C1000.9; saídas em `experimentos/raio-j-C500.9.saida.txt` e `experimentos/raio-j-C1000.9.saida.txt`. Corte de 240 s por caso.

| instância | clique | |F_2| | |F_3| | |F_4| | maior raio fechado | tempo do raio 4 |
|---|---|---|---|---|---|---|
| C500.9 | #1 (o das 6 sementes) | 19 | 69 | 137 | **4** | 8557 ms |
| C500.9 | #2 | 15 | 54 | 118 | **4** | 2109 ms |
| C500.9 | #3 | 15 | 54 | 125 | **4** | 4471 ms |
| C1000.9 | #1 | 20 | 85 | 178 | 3 | corte |
| C1000.9 | #2 | 25 | 75 | 155 | **4** | 13555 ms |
| C1000.9 | #3 | 24 | 83 | 168 | **4** | 90077 ms |
| C1000.9 | #4 | 25 | 68 | 168 | **4** | 54818 ms |
| C1000.9 | #5 | 26 | 82 | 180 | 3 | corte |
| C1000.9 | #6 | 19 | 66 | 148 | **4** | 3815 ms |
| C1000.9 | #7 | 23 | 81 | 160 | **4** | 37742 ms |

O raio 5 (F_5 entre 201 e 297 vértices) bateu o corte em todos os casos em que foi tentado.

**Leitura pela proposição:**

- em C500.9, qualquer clique de 58 divide **no máximo 52** vértices com cada um dos três 57 achados (57 − 5);
- em C1000.9, qualquer clique de 69 divide no máximo 63 vértices com os 68 de número 2, 3, 4, 6 e 7, e no máximo
  64 com o 1 e o 5;
- a proposição depende do exato estar certo; os dois controles conferem o código, e não conferem estas execuções.

## 3. O que isto diz sobre o algoritmo

- **Avaliar o chute** agora tem uma forma exata e certificada: o raio fechado. Para os cliques do chão, o raio vai
  de 3 a 4, e o custo sobe de milissegundos (raio 3) para segundos ou minutos (raio 4) e passa de 4 min no raio 5.
- **Buscar perto não adianta mais** `[juízo]`: um clique maior, se existir, está a pelo menos 5 trocas de cada clique
  achado. A busca local de platô (trocas de 1) e a (1,k) não chegam lá por construção.
- **O próximo passo** `[hipótese]`: em vez de melhorar um clique, usar a proposição como **poda**. Cada clique achado
  K, com raio r fechado, proíbe todo conjunto que divida mais de |K| − r − 1 vértices com ele. Somando as proibições
  de vários cliques, sobra menos espaço onde um clique de 58 pode estar. Isto é uma forma de "avaliação" do conjunto
  de chutes, e não do chute isolado, e precisa de busca de precedente antes.

## 4. A poda por cliques achados, medida antes de implementar (2026-12-21)

Pedido do Guilherme: "Sim, seguir" para a proposta da §3.

**Precedente.** Busca estendida e busca normal, em 2026-12-21:

- não achei poda exata que exclua a vizinhança de cliques já achados `[NÃO LIDO — só resultados de busca]`;
- o mais próximo é a barreira de sobreposição (OGP): cliques grandes de G(n,1/2) se sobrepõem pouco ou muito, nunca
  no meio (Gamarnik, PNAS 2021, arXiv:2109.14409) `[NÃO LIDO — só resultado de busca]`;
- Marino e Kirkpatrick, arXiv:2209.04824, estudam a OGP do clique em n finito. Pelo resultado de busca, dizem que retrocesso
  simples passa um pouco do limite da OGP `[NÃO LIDO — só resultado de busca]`. **É a próxima leitura.**

**Medição.** `node experimentos/perfil-sobreposicao.js` (saída em `experimentos/perfil-sobreposicao.saida.txt`).
Para um k-clique K fixo, E_s = C(k,s)·C(n−k,k+1−s)·p^(C(k+1,2)−C(s,2)) é o número esperado de (k+1)-cliques que dividem
s vértices com K.

| instância | log₁₀ E total | s mais provável | log₁₀ E em s = k − 4 | fração que o raio 4 exclui |
|---|---|---|---|---|
| C500.9 (k = 57) | 7.24 | 44 | 4.22 | 1.18e-3 |
| C1000.9 (k = 68) | 6.14 | 57 | 3.74 | 5.20e-3 |

**Duas leituras.**

1. **A poda tira pouco**, mesmo tomando a conta ao pé da letra: menos de 1% do esperado está no raio 4. Somar vários
   cliques achados não muda a ordem de grandeza enquanto forem poucos. `[juízo]` Não vale implementar como poda.
2. **A conta é inútil perto de um clique conhecido.** Ela prevê 10^4.22 cliques de 58 com sobreposição 53 em C500.9,
   e o exato da §2 provou que há **zero**. O primeiro momento condicionado a K ser clique é dominado por grafos raros,
   em que muitos subconjuntos de K têm vizinhança comum grande ao mesmo tempo; no grafo típico isso não acontece.
   `[hipótese]` A mesma fraqueza pode valer para a conta incondicional da nota de 2026-12-10 §3 ("dezenas de 58
   esperados"): em n = 500 e p = 0.9 ninguém garante que o segundo momento concentre. **A hipótese de que o chão de
   C500.9 está um abaixo do ω fica enfraquecida**, não refutada.

**O que isto muda na linha.** O "avaliar o chute" tem agora duas peças: a falta 1 (barata e heurística) e o raio
fechado (exato e caro). Nenhuma das duas aponta onde está um clique maior. Pela OGP, ele estaria longe de tudo que a
busca local acha, e o próximo passo é ler Marino-Kirkpatrick antes de qualquer experimento novo.
