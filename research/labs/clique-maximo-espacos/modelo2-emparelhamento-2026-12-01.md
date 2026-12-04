---
id: research.labs.clique-maximo-espacos.modelo2-emparelhamento-2026-12-01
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

# Clique máximo nos inteiros por enumeração e emparelhamento

Pedido do Guilherme (2026-12-01): implementar e medir o algoritmo deixado como hipótese no item 5 de
[[research/labs/clique-maximo-espacos/modelo2-omega-inteiros-2026-12-01.md]].

O modelo é o 2: S ⊂ {1..N}, aresta quando mdc = 1. Um clique é um conjunto de números com conjuntos de primos disjuntos.
Os primos pequenos e os grandes contam igual, e os expoentes não importam.

Fontes:
- `node experimentos/modelo2-emparelhamento.js 1 pequeno`: teste de correção;
- `node experimentos/modelo2-emparelhamento.js 1`: versão 1, com controles ARIT e MCQ;
- `node experimentos/modelo2-emparelhamento.js 1 v2 sem-mcq`: versão 2.

Os tempos são de uma rodada.

## O algoritmo (EMP)

- **Leve:** número com 1 ou 2 primos distintos. Vira uma aresta {p, q}. Se tem um primo só, vira {p, p'}, com p' um vértice
  auxiliar exclusivo de p.
- **Pesado:** número com 3 ou mais primos distintos. O menor deles é < N^(1/3). Num clique os menores primos são
  distintos, então cabem no máximo π(N^(1/3)) pesados.
- **Cota polinomial (relaxamento):** emparelhamento máximo (Edmonds) no grafo das arestas leves, mais uma **estrela** por
  pesado, com arestas do menor primo dele para cada um dos outros primos dele.
  - As arestas de uma estrela têm todas o mesmo centro, então cada número usa no máximo uma.
  - Todo clique continua sendo um emparelhamento do relaxamento, logo ν(relaxado) ≥ ω, sem contar o número 1.
- **Fechamento:** se o emparelhamento relaxado só usa arestas leves, ele já é um clique de verdade e o ramo termina.
  Senão, escolhe-se um pesado que ele usou e ramifica-se: ou ele entra no clique, ou sai de S.
- **Versão 2:** acrescenta um piso, ν(só leves), que já é um clique. Acrescenta também uma cota: escolhidos + número de
  menores primos distintos entre os pesados candidatos + ν(só leves).
- **Teto de busca:** 2·10⁵ nós para o EMP e 2·10⁷ para o MCQ.

## Resultado

**Correção.** O teste pequeno resume `teste pequeno: 150/150 iguais (EMP = ARIT = MCQ); maior nº de nós EMP = 65`. São
N = 30..400, 6 famílias e 5 repetições, das quais 4 sorteiam 60% da família.

Na rodada grande da versão 1 havia 30 linhas. Classificação feita com `node -e` sobre a saída:
`linhas 30 | EMP no teto 4 | sem controle 7 | comparadas 19 | diferentes 0`. As linhas que o script marca como
`DIVERGE ou sem controle` são só teto ou falta de controle.

**Quando os leves dominam, o EMP resolve sem ramificar.** Nas famílias cheio, q = 0,5, pares e mix, em todos os N, o EMP
usou 1 nó: o emparelhamento relaxado já saiu com só arestas leves.

| família | N | \|S\| | ω | ms EMP | ms ARIT | ms MCQ (nós) |
|---|---|---|---|---|---|---|
| cheio | 4000 | 4000 | 551 | 5.7 | 2924.1 | 2860.4 (551) |
| pares | 4000 | 153 | 9 | 0.4 | 162.5 | 19194.5 (16350743) |
| mix | 4000 | 445 | 9 | 1.4 | 507.6 | 57809.9 (18168686) |
| cheio | 30000 | 30000 | 3246 | 42.9 | — | — |
| pares | 30000 | 780 | 20 | 0.7 | — | 81373.9 (teto) |
| mix | 30000 | 2947 | 20 | 2.3 | — | 293832.7 (teto) |

Os valores de ω acima de N = 4000 não têm controle independente, exceto em cheio, onde batem com π(N) + 1 (3246 em
N = 30000). Nos pares, ω bate com ⌊π(√N)/2⌋ [relato: `node -e` deu floor(sqrt(30000)) = 173, pi = 40, floor(k/2) = 20].
Isso é coerência, não controle.

**Quando os pesados dominam, o EMP piora.**

| família | N | nós EMP | ms EMP | ARIT (ms) | MCQ nós |
|---|---|---|---|---|---|
| triplos-livre | 1000 | 139 | 6.7 | 1.3 | 77 |
| triplos-livre | 3000 | 36561 | 881.6 | 102.2 | 7991 |
| triplos-livre | 4000 | teto | 3919.3 | 535.9 | 33020 |
| triplos-livre | 10000 | teto | 4669.1 | — | 9732158 |
| mix-grandes | 4000 | 523 | 50.5 | 353.4 | 1582035 |
| mix-grandes | 10000 | 172717 | 16323.2 | — | teto |
| mix-grandes | 30000 | teto | 36696.0 | — | teto |

**A versão 2 não mudou nada.** O número de nós do EMP foi idêntico ao da versão 1 em todas as linhas, por exemplo 36561
em triplos-livre com N = 3000 e 172717 em mix-grandes com N = 10000. Só aumentou o número de emparelhamentos calculados.

## Leitura

1. **Medido:** EMP acha ω exato em todas as linhas onde terminou e havia controle (19/19 na versão 1, 150/150 no teste
   pequeno).
2. **Medido:** em conjuntos dominados por números com 1 ou 2 primos, que inclui {1..N} inteiro e metade sorteada dele, um
   único emparelhamento máximo já dá ω. Em N = 30000 isso levou dezenas de milissegundos, onde o MCQ estourou o teto de
   2·10⁷ nós e ARIT não cabe (2^π(√N) = 2^40 máscaras).
   - `[juízo]` Esses conjuntos, nos testes feitos, ficaram em tempo polinomial na prática.
   - `[hipótese, não testada]` Para S = {1..N} inteiro isso deveria valer sempre. Os primos entram como arestas auxiliares
     e já dão π(N) + 1, que é o máximo. Falta prova para os subconjuntos.
3. **Medido:** em conjuntos dominados por números com 3 ou mais primos (triplos-livre, mix-grandes), a cota em estrela é
   frouxa e o EMP perde para ARIT (N ≤ 4000) e para o MCQ.
   - `[juízo]` A estrela deixa um número de 3 primos "gastar" só 2. O relaxamento então enxerga empacotamentos que não
     existem.
   - A cota "menor primo" da versão 2 não ajudou. `[juízo]` Ela fica perto de ω + 1 em todos os ramos e só corta quando os
     menores primos se esgotam.
4. `[juízo]` **O retrato dos inteiros fica assim.** Cada família tem um método que vai bem:
   - poucos primos por número: emparelhamento (EMP);
   - muitos primos por número: o ω é pequeno (≤ π(N^(1/3)) + 1), e o MCQ ou a programação dinâmica ARIT resolvem.
   - O caso misto que sobra é mix-grandes: pares longe do alcance da cota "menor primo", junto com triplos que ocupam os
     primos pequenos. Ali os três métodos sofrem a partir de N = 10000 [relato: EMP 172717 nós, MCQ no teto].
5. `[hipótese, não testada]` Para mix-grandes, uma rota natural é combinar os métodos: programação dinâmica sobre os primos
   < N^(1/3), que são poucos, com emparelhamento para o resto [relato: `node -e` deu cbrt(30000) = 31.072 e
   pi(cbrt) = 11].
   Ainda não se sabe como tratar os conflitos que os pesados criam fora desses primos.
6. **Limites:** teto de nós; uma semente; MCQ só com |S| ≤ 5000; ARIT só com N ≤ 4000.

## Precedência

- Algoritmo de emparelhamento máximo em grafo geral (Edmonds, 1965) e empacotamento de conjuntos de tamanho 3 como problema
  NP-difícil: `[NÃO LIDO — de memória]`.
- No lab: ARIT e as famílias vêm de `modelo2-omega-inteiros-2026-12-01.md`, e o MCQ é o mesmo de lá, com teto.
- O lab já usa emparelhamento em outro papel: como cota de cima, a partir das arestas ausentes (r ausentes disjuntas dão
  ω ≤ n − r). Está em `camada-de-bits-2026-11-02.md`, `claims-certas-2026-11-03.md` e `zona-intermediaria-2026-11-07.md`
  (`git grep -n -i -E "edmonds|emparelhamento m[aá]ximo|cota.{0,20}emparelhamento|..."` nos .md do lab). Aqui o
  emparelhamento é feito sobre os primos e resolve o problema de forma exata. `git grep -c -i -E "edmonds"` nos arquivos
  rastreados do lab (git 2.47.1) saiu com status 1, sem linhas. O controle positivo, a mesma busca com "emparelhamento",
  achou ocorrências em dezenas de arquivos. Os arquivos deste experimento ainda não estavam rastreados.
