---
id: research.labs.clique-maximo-espacos.aresta-produto-correcoes-2026-12-01
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-01
atualizado_em: 2026-12-01
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# A aresta carrega o clique: produto com correções

Continuação da linha do Guilherme "a aresta carrega o seu clique", pedida por ele em 2026-12-01.
[[research/labs/clique-maximo-espacos/aresta-fatores-modulares-2026-12-01.md]] mostrou que a decomposição modular comprime o
Moon–Moser, mas que o MM + x + y (Moon–Moser com dois vértices extras) é primo e não comprime: são 3^t maximais. Aqui se
mede a forma **produto com correções**.

Fonte: `node experimentos/aresta-produto-correcoes.js 1`, com o resumo
`22/22 grafos com controle têm ω igual ao Bron–Kerbosch; 0 sem controle`. Uma semente, tempos de uma rodada.

## A forma

- Escolhe-se um conjunto pequeno X de **vértices de exceção**, e G − X vai para a decomposição modular.
- Cada clique Y dentro de X é uma **correção**:
  - ω(G) = max_{Y ⊆ X clique} |Y| + ω(G[C_Y]), em que C_Y são os vizinhos comuns de Y fora de X;
  - cada ω(G[C_Y]) sai da forma fatorada (série, paralelo ou primo).
  - *Prova curta:* um clique máximo K se escreve como Y = K ∩ X mais K − X, e K − X ⊆ C_Y.
- **Tamanho** S(X) = Σ_Y (1 + comprimido(G[C_Y])). Um quociente primo com mais de 2·10^5 maximais conta como
  inviável.
- X é escolhido por um guloso: a cada passo entra o vértice que mais reduz S, até 3 vértices, e o guloso para quando S
  não melhora.

## Resultado

| grafo | n | maximais | S sem X | \|X\| | S com X |
|---|---|---|---|---|---|
| MM + x + y, t = 7 | 23 | 2187 | 2212 | 2 | 48 |
| MM + x + y, t = 11 | 35 | 177147 | 177184 | 2 | 72 |
| MM + 3 quebradores, t = 11 | 36 | 177147 | 177185 | 3 | 85 |
| MM + 6 quebradores, t = 9 | 33 | 19683 | 13158 | 3 | 2662 |
| MM + 6 quebradores, t = 11 | 39 | 177147 | 118140 | 3 | 36835 |
| Moon–Moser ε = 0,03, t = 9 | 27 | 6282 | 302 | 1 | 94 |
| G(25; 0,5) | 25 | 82 | 109 | 0 | 109 |
| G(25; 0,9) | 25 | 254 | 198 | 2 | 167 |

## Leitura

1. **Medido:** a forma produto com correções devolve o ω exato (22/22). Ela comprime os grafos primos construídos para
   derrubar a decomposição modular.
   - O MM + x + y passa de 3^t para algo linear em t: 48, 60 e 72 símbolos em t = 7, 9 e 11.
   - Com 3 quebradores, o mesmo.
2. **Medido:** com 6 quebradores e o guloso limitado a 3 exceções, a compressão é só parcial (118140 → 36835 em
   t = 11). `[juízo]` Cada quebrador precisa virar exceção, e o custo cresce como 2^|X| vezes o tamanho fatorado. Então
   o parâmetro que manda é **quantas exceções o grafo exige**.
3. **Medido:** nos grafos aleatórios testados (n ≤ 25) quase nada muda. X fica vazio, ou o ganho é pequeno:
   198 → 167 no G(25; 0,9).
4. `[juízo]` O quadro completo da linha "a aresta carrega o seu clique":

   | forma | exata | pior caso medido | quando comprime |
   |---|---|---|---|
   | um primo por maximal | sim | 3^(n/3) (Moon–Moser) | nunca abaixo do número de maximais |
   | fatores modulares | sim | 3^((n−2)/3) (MM + x + y) | grafos com módulos |
   | produto com correções | sim | ≈ 2^r · n com r exceções; sem cota geral | grafos a poucas exceções de ter módulos |

   - Um adversário põe r quebradores. Com r grande (da ordem de t), a forma volta a ser exponencial, mas em 2^r, menor
     que os 3^t maximais.
   - O limite do argumento padrão continua valendo: nenhuma forma pode ser pequena, barata de achar e universal, a não ser
     que P = NP `[NÃO LIDO — de memória]`.
5. `[hipótese, não testada]` O parâmetro natural é "quantos vértices é preciso tirar para o resto ter boa decomposição".
   No caso extremo, é a distância de vértices até um cografo. Nos grafos aleatórios ele deve ser quase n, o que explica a
   falta de ganho. Falta medir esse parâmetro diretamente, e comparar o guloso com o X ótimo em n pequeno.
   - **Medido depois** em [[research/labs/clique-maximo-espacos/excecoes-otimo-2026-12-01.md]] (n ≤ 20). O guloso empatou
     com o ótimo de até 3 exceções em 19/20 grafos. Nos aleatórios a distância até cografo não é quase n: ficou entre
     0.13 e 0.50 de n. E o menor d não dá o menor S, porque o fator 2^d pesa mais que os maximais do quociente primo.

## Precedência

- Remover poucos vértices para chegar a uma classe fácil (distância a cografo, parametrização por "deletion distance") e
  ramificar sobre os removidos: técnica clássica de parametrização `[NÃO LIDO — de memória]`. O que é da linha do
  Guilherme é a leitura disso como "número da aresta" (fatores mais exceções).
- No lab:
  - `aresta-cliques-maximais-2026-12-01.md`: um primo por maximal;
  - `aresta-fatores-modulares-2026-12-01.md`: fatores, o grafo primo MM + x + y e as construções copiadas aqui;
  - `claims-certas-2026-11-03.md` §84: cita "edição para cografo" como precedência provável.
