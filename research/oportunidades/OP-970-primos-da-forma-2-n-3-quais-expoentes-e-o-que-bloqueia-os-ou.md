---
id: OP-970
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: ideia do dono em chat, 2026-11-02 (tabela n=0..35)
destino: lab
papel_alvo: planejador
criado_em: 2026-11-02
atualizado_em: 2026-11-02
---

# OP-970 — Primos da forma 2^n + 3: quais expoentes, e o que bloqueia os outros

## Oportunidade

**Ideia do Guilherme (2026-11-02):** ao tabelar as potências de 2 (que ele relaciona ao
Triângulo de Pascal, porque a soma da linha n é 2^n) somadas de 3, algumas dão primo. Ele
registrou três observações: (a) certos 2^n + 3 são primos; (b) há expoentes pares e ímpares;
(c) as ocorrências parecem aleatórias.

**Frase falseável:** fora dos bloqueios de congruência por primos pequenos (abaixo), os
expoentes n com 2^n + 3 primo se distribuem como prevê a heurística de densidade, sem
estrutura adicional.

**Conferência feita no registro** (`node research/evidencias/potencias-2-mais-3.js 300`):

- A tabela do dono, n = 0..35, confere inteira: `divergencias com a tabela do dono = []`.
  Primos em n = 1, 2, 3, 4, 6, 7, 12, 15, 16, 18, 28, 30.
- Até n = 300: `n ate 300 com 2^n+3 primo (16): 1, 2, 3, 4, 6, 7, 12, 15, 16, 18, 28, 30, 55, 67, 84, 228`.
  Acima de ~3,3·10²⁴ o teste é Miller–Rabin, ou seja, primo provável, sem certificado.
- **A observação (c) vale só em parte.** Há bloqueios exatos (saída do script):
  - `q=5: ... quando n mod 4 em [1]`: se n ≡ 1 (mod 4), 2^n + 3 termina em 5 e só é primo em
    n = 1, onde vale 5;
  - `q=7: ... quando n mod 3 em [2]`: se n ≡ 2 (mod 3), 7 divide, e só é primo em n = 2, onde
    vale 7;
  - também q=11 (n ≡ 3 mod 10), q=13 (n ≡ 10 mod 12) e q=19 (n ≡ 4 mod 18). Os primos q=17 e
    q=23 nunca dividem.
  - Contagem: `primos por n mod 4: 6 / 1 / 4 / 5 | por n mod 3: 8 / 7 / 1`. O único primo nas
    classes bloqueadas é o caso pequeno (n=1 e n=2).
- (b) confere: `pares=10 impares=6` até n = 300.

## Relação 2 (acrescentada em 2026-11-02, a pedido do dono): linha p de Pascal e cliques

**Ideia do Guilherme**, a partir da figura "Triângulo de Pascal e números primos": na linha p,
com p primo, os números do meio são múltiplos de p. Lida em grafos, a ideia é que "a quantidade
de cliques de um grafo com número primo de vértices é múltipla do primo".

**Conferência** (`node research/evidencias/cliques-multiplo-de-p.js`, 20 grafos por família;
"sim" = todo c_k com 1 ≤ k < n é múltiplo de n):

| n | primo | completo K_n | aleatório G(n,1/2) | circulante | Paley |
|--:|:-:|:-:|--:|--:|:-:|
| 5 | sim | sim | 0/20 | 20/20 | sim |
| 7 | sim | sim | 0/20 | 20/20 | – |
| 11 | sim | sim | 0/20 | 20/20 | – |
| 13 | sim | sim | 0/20 | 20/20 | sim |
| 17 | sim | sim | 0/20 | 20/20 | sim |
| 6, 8, 9, 10, 12, 15 | não | não | 0 a 3/20 | 1 a 9/20 | – |

- **Vale para o grafo completo:** c_k(K_p) = C(p,k), exatamente a linha p da figura.
- **Vale para todo grafo circulante com p vértices** (as ligações dependem só da distância
  i−j mod p), e o Paley é um deles.
- **Não vale para um grafo qualquer:** 0/20 aleatórios em cada primo testado.
- **Não vale para circulante com n composto:** com n=6 e ligações a distância 2, a saída é
  `c = 6,6,2,0,0,0`. São 2 triângulos, e 2 não é múltiplo de 6.
- **Ponte com a relação 1 (potências de 2):** a linha p soma 2^p. Tirando as pontas, os
  números do meio somam 2^p − 2, que é múltiplo de p (pequeno teorema de Fermat). A saída
  confere para p = 5 a 23, com `resto mod p = 0` em todos.

**Por que vale (dedução).** Gire os vértices do circulante: i → i+1 (mod p). Os cliques vão para
cliques. Um clique de tamanho k, com 1 ≤ k < p, só volta a si mesmo depois de p giros: se
voltasse antes, o menor período d dividiria p, então d = 1, e o clique teria de conter todos
os vértices. Os cliques se agrupam então em rodas de exatamente p, e c_k é múltiplo de p.
Com n composto, existem rodas menores (no exemplo, {0,2,4} volta em 2 giros), e a conta falha.
Num grafo qualquer não existe giro que preserve as arestas.

## Relação 3 (2026-11-02, pergunta do dono): Pascal, primos e números de Ramsey

R(k,k) > n quer dizer: existe um grafo com n vértices sem K_k e sem k vértices
independentes. Saída de `node research/evidencias/ramsey-pascal-paley.js`:

| k | cota de Erdős, por Pascal e potências de 2 | cota pelos primos (Paley, p ≤ 113) | valor conhecido `[relato, não conferido]` |
|--:|--:|--:|---|
| 3 | R > 3 | R > 5 | R(3,3) = 6 |
| 4 | R > 6 | R > 17 | R(4,4) = 18 |
| 5 | R > 11 | R > 37 | 43 ≤ R(5,5) ≤ 46 |
| 6 | R > 17 | R > 101 | R(6,6) ≥ 102 |
| 7 | R > 27 | R > 109 (só até p=113) | R(7,7) ≥ 205 [relato: memória do agente, não conferido] |

- **Cota de Erdős (dedução, clássica):** se C(n,k)·2^(1−C(k,2)) < 1, uma coloração ao acaso tem
  em média menos de 1 clique monocromático, então existe uma sem nenhum. É a linha n de Pascal
  contra uma potência de 2.
- **Cota pelos primos:** o Paley é autocomplementar, então ω(P_p) < k dá R(k,k) > p. Na saída,
  ω(P_p) = 2, 3, 3, 4, 4, 5 … para p = 5, 13, 17, 29, 37, 41 …. **Nos casos k = 3 e k = 4 ela dá
  o valor exato** (5 e 17 são R−1), e em k = 6 coincide com a melhor cota inferior conhecida
  (por relato).
- **Fatores de Ramsey nas fórmulas de contagem:** c₃(P_p) = p(p−1)(p−5)/48 (saída: 0, 26, 68,
  406 para p = 5, 13, 17, 29). O fator (p−5) zera exatamente em R(3,3) − 1. EPS 1981 §1
  `[LIDO — §1]` escrevem a sua cota w(p) para K₄ com os fatores (p − r_s), r_s = R(s,s) − 1, o
  que inclui (p−5) e (p−17). Eles chamam isso de "pretty way of expressing w(p)".
- **Ligação com a relação 2:** a contagem de cliques monocromáticos de uma coloração
  circulante com p vértices é sempre 0 ou ≥ p (múltiplo de p). Por isso, em circulantes, "quase
  sem cliques" já significa "sem cliques" ou "pelo menos p".

## Relação 4 (2026-11-02, pergunta do dono): número primo de vértices facilita o clique máximo?

Saída de `node research/evidencias/clique-n-primo.js` (20 grafos por linha; busca com limite de
coloração gulosa):

- **(A) Grafo qualquer G(n,1/2), n = 26..31:** os nós médios foram 15, 16, 18, **17**, 20, **19**
  (os em negrito são primos, n=29 e n=31). Não há salto nos primos. O custo sobe com n de forma
  contínua.
- **(D) Acolchoamento (dedução + execução):** juntar vértices soltos até o próximo primo não
  muda ω (`mesmo omega em 20/20`). Pelo postulado de Bertrand `[relato, clássico]`, há um primo
  entre n e 2n. Então um método rápido **só** para n primo resolveria qualquer grafo com no
  máximo o dobro de vértices. O clique máximo é NP-difícil `[relato]`, logo n primo sozinho não
  pode dar um caminho exclusivo e fácil, a menos que P = NP.
- **(B) Circulantes:** fixar o vértice 0 no clique reduziu os nós por um fator de 2.6 a 4.5, e o
  ω foi o mesmo em todas as linhas. Mas o ganho **não é exclusivo de primo**: os compostos
  (26, 27, 28, 30) ganharam 3.5, 2.6, 2.8 e 3.8. O que vale é a transitividade nos vértices.
- **(C) Paley 29:** fixando a aresta {0,1}, foram 3 nós; fixando só o vértice 0, 8 nós; sem
  fixar nada, 45. O ω = 4 nos três casos. Aqui o primo **ajuda de verdade**: em Z_p todo número
  diferente de 0 tem inverso, então multiplicar por um resíduo leva qualquer aresta para a
  aresta {0,1}.

**Conclusão (juízo):** o primo não ajuda o grafo **qualquer**. Ele ajuda quando o grafo usa a
aritmética de Z_p (circulantes, Paley). Nesses casos o que é exclusivo de primo é:

- as rodas de giro têm tamanho exato p (relação 2);
- todo grafo transitivo nos vértices com p vértices é circulante `[relato: Turner 1967, não lido]`;
- a multiplicação por qualquer número diferente de 0 é uma simetria possível, e é ela que
  permite fixar uma aresta no Paley.

## Relação 5 (2026-11-02, pergunta do dono): as arestas desses grafos se relacionam de forma mais regular?

**Ligação com o cone.** Na aba "Todos os cliques em 3D" de
`research/labs/clique-maximo-espacos/experimentos/cliques-duas-cores.html`, dois cliques da
mesma linha se ligam quando trocam um vértice, e a ligação leva o número da aresta formada
pelos dois vértices trocados. Então "quantas ligações da linha k levam o número da aresta e" é
igual a quantos K_(k+1) contêm e (dedução, a partir do texto da aba, l. 211 e 649). A pergunta
"uma aresta tem relação mais regular com as outras?" vira: esse número é igual para todas as
arestas?

Saída de `node research/evidencias/regularidade-arestas-cone.js` ("valores distintos /
coeficiente de variação / média", por linha):

| grafo | classes de distância | linha K₃ | linha K₄ | linha K₅ |
|---|--:|---|---|---|
| Paley 29 | – | 1 / 0.000 / 6.0 | 1 / 0.000 / 6.0 | (sem K₅) |
| Paley 41 | – | 1 / 0.000 / 9.0 | 1 / 0.000 / 15.0 | 1 / 0.000 / 5.0 |
| circulante n=29 (primo) | 9 | 5 / 0.182 | 8 / 0.309 | 7 / 0.537 |
| circulante n=30 | 8 | 4 / 0.211 | 5 / 0.328 | 5 / 0.476 |
| aleatório G(29,1/2) | – | 13 / 0.292 | 43 / 0.610 | 42 / 0.918 |

(As outras linhas estão na saída completa.)

- **No Paley, toda aresta é igual a toda outra em todas as linhas**: 1 valor só, variação 0.
  Toda aresta está em 9 triângulos, 15 K₄ e 5 K₅ (p = 41).
- **Num circulante, as arestas na mesma distância são iguais.** O número de valores distintos
  nunca passou do número de classes de distância, nas 8 linhas de circulante da saída, tanto
  primo quanto composto. Essa regularidade vem do giro, e o giro existe para qualquer n.
- **Num grafo qualquer, as arestas são bem diferentes:** 43 valores distintos na linha K₄.
- **O que é do primo:** no Paley, a multiplicação por resíduo (só possível com p primo, ou
  potência de primo) junta todas as classes de distância numa só.

**Faca de dois gumes (juízo, ligando com o lab de clique):** essa regularidade é o que deixa
fixar uma aresta na busca (relação 4: 45 → 3 nós no Paley 29). Mas é também o que torna inúteis
os filtros por nível: se toda aresta tem o mesmo número de vizinhos comuns, o filtro de
arestas não consegue separar nenhuma. Em `cruzamento-paley.js`, o limite do filtro de arestas
foi 16 no Paley 61, onde ω = 5.

## Por que vale

É uma família de primos de forma especial, perto da linha dos primos de Mersenne e de
Fermat, e também do Triângulo de Pascal que o dono usa como ponto de partida. A separação
entre "bloqueado por congruência" e "livre" pode ser testada com uma conta e um script, e
transforma a observação (c) em afirmação com número.

## Custo estimado

Baixo. A conferência até n = 300 levou segundos. Ir além de n ~ 10⁴ exige um teste de
primalidade dedicado (PFGW/LLR, fora do repositório), e um certificado exige ainda mais.

## Critério de morte

Morre como pesquisa própria se a varredura de literatura mostrar que a sequência, os
bloqueios e a heurística de densidade já estão estabelecidos. Nesse caso ela vira só
referência. Morre também como hipótese se a densidade medida dos expoentes livres sair da
faixa da heurística com significância. Isso seria estrutura nova, e mudaria o objeto.

## Busca de duplicata

- **No repositório:** `grep -rlE "2\^n *\+ *3|2\^\{?n\}? *\+ *3|A057732|potências de (base )?2"`
  em `research/` e `fontes-legadas/` (`*.md`). A única ocorrência foi
  `research/tarefas/T-195/fontes/colecao-blobs.md` (l. 2612, "potências de 2,3,5", outro
  assunto). Nenhum precedente interno.
- **Na literatura `[NÃO LIDO]`:** por relato, a lista de n com 2^n + 3 primo é a sequência OEIS
  A057732, e a heurística de densidade para formas a·2^n + b é material clássico. A lista
  acima coincide com o que lembro da A057732 (memória, não conferido). Conferir antes de
  qualquer afirmação de novidade.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
