---
id: research.labs.clique-maximo-espacos.indice-por-arestas-2026-11-28
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-28
atualizado_em: 2026-11-30
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# O índice do clique escrito pelas arestas

**Autor intelectual:** Guilherme Farias Lima. Pedido dele (2026-11-28): "no projeto temos uma função que identifica o
índice do clique (é uma função da combinatória). A combinatória trabalha os objetos (vértices) e não as relações desses
objetos (arestas). Temos que encontrar a fórmula para as arestas."

Um subagente opus fez as fórmulas e os testes. Outro opus fez a revisão adversarial e aprovou com correções, que já
estão aplicadas aqui. O coordenador (arquiteto, em chat) rodou de novo os testes.

**Estado:** exploratório. Há um parecer adversarial em chat, mas sem tarefa, então não houve `revisor-critico` nem
`revisor-integrador` pelo fluxo (`AGENTS.md` §2.5).

**Precedência [juizo]:** as fórmulas 1, 2, 3 e 5 devem estar no sistema numérico combinatório (Knuth, TAOCP 7.2.1.3 [relato: de memória], NÃO
LIDO). Nada daqui se reivindica como novo sem essa leitura.

## 0. A função de partida

É o `combToIndex` de [[research/labs/clique-maximo-espacos/experimentos/cliques-duas-cores.html.meta.md]]. A cópia
`indice(S)` está em `experimentos/indices-pares-4-cliques.js`. A ordem põe as arestas primeiro, depois os triângulos, e
assim por diante. Dentro de cada tamanho k, a ordem é lexicográfica.

Para S = {s1 < … < sk} ⊆ {1..n}, com s0 = 0 e índice começando em 0 dentro da camada k:

  idx(S) = Σ_i Σ_{x = s_{i−1}+1}^{s_i − 1} C(n − x, k − i)

O índice global é G = Σ_{j=2}^{k−1} C(n, j) + idx(S).

## 1. O número de cada aresta

  e(a, b) = (a − 1)(2n − a)/2 + (b − a − 1),  para a < b

É o próprio `combToIndex` com k = 2.

## 2. O índice pelas arestas: cada aresta precisa da sua posição

**A posição sai das arestas.** Dentro do clique, a posição de v é i(v) = 1 + d↓(v), onde d↓(v) é o número de arestas do
clique que descem de v. A aresta (a, b) liga um vértice ao seguinte se, e só se, i(b) = i(a) + 1.

**O peso da aresta da corrente.** Pela soma do taco de hóquei, Σ_{x=a+1}^{b−1} C(n−x, r) = C(n−a, r+1) − C(n−b+1, r+1).
Então:

  w_i(a, b) = C(n − a, k − i + 1) − C(n − b + 1, k − i + 1)

  idx(S) = w_1(0, s1) + Σ_{i=2}^{k} w_i(s_{i−1}, s_i)

O índice sai só da lista de arestas do clique, mesmo embaralhada e sem a lista de vértices. Isso vale para k ≥ 2 e com n
conhecido. Com k = 1 não há arestas.

## 3. Forma telescopada

  idx(S) = C(n, k) − 1 − Σ_{v ∈ S} C(n − v, k − d↓(v))

É o espelho do colex: idx(S) = C(n, k) − 1 − colex(n + 1 − S), com colex(T) = Σ_i C(t_i − 1, i).

## 4. Uma soma fixa por aresta não dá o índice

**Proposição.** Para k ≥ 3 e n − k ≥ 3, não existem α e β(a, b) com idx(S) = α + Σ_{a<b ∈ S} β(a, b) para todo k-conjunto
S. Também não existem se cada vértice tiver um termo próprio f(v).

*Demonstração.* Tome F = {1, …, k−3} e três pares: (k−2, k+1), (k−1, k+2) e (k, k+3). Forme os 8 conjuntos F ∪ {uma ponta
de cada par} e some-os com o sinal (−1)^(número de pontas de cima).
- Numa função α + Σf(v) + Σβ(a,b), cada termo aparece num número par de conjuntos, com sinais que se cancelam. Isso vale
  para α, para f(v) e para β(a, b).
- A conta fica com N = n − k − 1. Com a forma telescopada, as partes de grau 3, 2 e 1 dão C(N,2), −2N e 1. Então a
  diferença cruzada do índice é D = −(N² − 5N + 2)/2.
- D = 0 pediria N² − 5N + 2 = 0, cujo discriminante 17 não é quadrado. Logo D ≠ 0, e nenhuma soma fixa por aresta é igual
  ao índice. ∎

Conferências:
- `node formula-arestas.js testemunha2 60` (`experimentos/`): "1540 casos, D diferente do previsto: 0, D = 0: 0".
- O revisor testou 1625 funções aditivas sorteadas, com β em todas as arestas internas, e D se anulou em todas. Nos
  casos excluídos (k ≤ 2 ou n − k ≤ 2, n ≤ 10), a forma aditiva existe em 39 de 39 casos, por eliminação exata
  [relato: revisor, `rev32/posto.js`].

**O que a proposição NÃO diz (correção do revisor).** Ela trata só da **igualdade** com o índice denso (0, 1, 2, …). A
ordem e a informação cabem numa soma por aresta:
- a soma de β(a, b) = 2^(n−a) + 2^(n−b) decresce estritamente na ordem lex;
- `node ordem.js` (rev32), rodado pelo coordenador: "130918 k-conjuntos (n<=16, k>=2) em ordem lex; pares consecutivos
  com soma nao estritamente decrescente: 0";
- então idx(S) = C(n,k) − 1 − (posto dessa soma entre os k-conjuntos).

Essa soma é (k − 1)·Σ_v 2^(n−v): ela ainda é, no fundo, um número por vértice [juizo]. O lab já usa um número por aresta
combinado: o produto dos primos PRIMOS[e(a,b)] em `cliques-duas-cores.html` ("ideia do Guilherme, 2026-11-01"). O log
desse produto é uma soma por aresta. Ele identifica o conjunto, mas não dá o índice denso.

**O preço de ser denso [juizo]:** para a soma por aresta dar o índice sem buracos, cada aresta precisa saber a posição dos
seus vértices, d↓(v), como na §2.

## 5. Ordem mínima de interação (Möbius)

Escrevendo idx(S) = Σ_{U ⊆ S} μ(U), a menor ordem t com μ = 0 acima de t é t_min = min(k, n − k). A exceção é n = 2k com k
par, onde t_min = k − 1.

- É medição, não prova [hipotese para n ≥ 15].
- O autor mediu até n = 12, mod dois primos.
- O revisor mediu mod um terceiro primo até n = 14 (91 de 91 pares), com eliminação exata até n = 12 [relato: revisor,
  `rev32/tmin-n14.txt`].
- A exceção em n = 2k vem do complemento: idx(S^c) = C(n,k) − 1 − idx(S). Que isso zere a componente de ordem k quando k é
  par é de memória, NÃO LIDO.

**Forma exata de ordem k.**

  idx(S) = C(n, k) − 1 + Σ_{U⊆S, U≠∅} γ(max U, |U| − 1),  com γ(v, j) = −Σ_l (−1)^(j−l) C(j, l) C(n − v, k − l)

O peso de cada pedaço só depende do vértice de cima e do tamanho. O peso por aresta é γ(b, 1) = C(n−b, k) − C(n−b, k−1),
que não depende de a.

## 6. Mudar de camada com uma conta

- **Lex, com u < min S posto na frente:**
  idx_{k+1}(u ∪ S) = idx_k(S) + [C(n, k+1) − C(n−u+1, k+1)] − [C(n, k) − C(n−u, k)]
- **Colex, com v > max S posto no fim:** colex(S ∪ {v}) = colex(S) + C(v − 1, k + 1)
- Pôr o vértice novo no meio custa O(posição).

Numa busca que cresce o clique em ordem crescente (BK/BBMC), a que serve é a do colex no fim [juizo, revisor].

## 7. Testes

Em `experimentos/`, rodados pelo coordenador:
- `node formula-arestas.js exaustivo 14`: "exaustivo n=1..14: 32752 k-conjuntos (todos os k)" e "falhas: 0"; as fórmulas que pedem arestas contam
  32647 conferências, porque ficam de fora os 105 conjuntos de 1 vértice.
- `MUTANTE=1 node formula-arestas.js exaustivo 14`: o controle quebrado falha. O primeiro caso é
  "F2a_so_arestas n=5 S=1,2,4,5 ref=2 deu=3".
- `node formula-arestas-indep.js 12`, o teste independente do revisor, em código novo e BigInt: "falhas 0" nas 13
  checagens.

Relatado e não rodado pelo coordenador [relato: subagente e revisor]: `node formula-arestas.js amostra 60 2000 7` (n até 60, 92000 conjuntos) dá
"falhas: 0", e o revisor reproduziu [relato: subagente e revisor].

## 8. Para que serve [juizo]

- As fórmulas dão nome a um clique já achado. Elas não dizem quais cliques existem e não baixam o pior caso.
- O ganho é contábil:
  - o índice sai da lista de arestas com O(k²) para contar as descidas e k somas de binômios;
  - o laço original faz s_k − k ≤ n − k passos (correção do revisor);
  - a mudança de camada custa O(1).
- Para a linha "número por aresta, combinado"
  ([[research/labs/clique-maximo-espacos/remocao-ordem-2026-11-08.md]] §3d), o recado é este: a combinação por aresta
  pode ser aditiva **ou** densa sem esforço, mas, para ser as duas coisas, cada aresta precisa da posição (d↓).

## 9. O que não está feito

- A prova geral do t_min (§5).
- A leitura de Knuth TAOCP 7.2.1.3 para a precedência [relato: seção citada de memória].
- Medir o ganho contábil dentro de uma busca real.
- Os arquivos de trabalho ficaram no scratchpad da sessão (`coord32/`, `rev32/`). No repositório estão
  `experimentos/formula-arestas.js` e `experimentos/formula-arestas-indep.js`.

## 10. A fórmula dentro da busca do clique (acréscimo de 2026-11-30)

Pedido do Guilherme (2026-11-29): "use a fórmula das arestas na busca do clique". Um subagente opus fez as variantes e as
medições. Outro opus fez a revisão adversarial e aprovou com correções, já aplicadas aqui. O coordenador rodou de novo
os números principais. Os scripts estão em `experimentos/formula-arestas-busca/`, e os comandos abaixo rodam de dentro
dessa pasta.

**As variantes.**
- **A:** busca que cresce o clique em ordem crescente, com poda por cores. O clique é guardado como (índice colex, k), e
  o índice do filho é colex + C(v−1, k+1). A adjacência é lida por e(a, b) numa camada de arestas. O índice guarda o
  recorde e é a chave de um memo de cliques visitados. `A-degen` é a mesma busca na ordem de degenerescência.
- **B:** a dobra de `dobra-indice-poda.js`, com o índice calculado pelas arestas.
- **C1:** decide "há k-clique?" andando na fita de índices da camada k. Quando falta uma aresta, pula o bloco de índices
  inteiro pelo peso w.

**Conferência.**
- `node conferir.js 7`: todos os grafos com n ≤ 7 contra a força bruta, mais amostras até n = 30 contra o BK. Saída:
  "FALHAS por variante: … todas 0" [relato: subagente; o revisor reproduziu com "EXAUSTIVO n=1..7: 2131019 grafos"].
- Os mutantes de A, A2, B e C são pegos pelo teste.
- **Ressalva do revisor:** a conferência guarda o ω, não o custo. Um mutante que afrouxa a cota de A passa com 0 falhas e
  dobra as consultas (`MUTANTE=FROUXO`, `rev33/mutante-frouxo*.txt`). As consultas se apoiam na leitura do código e na
  checagem cruzada "A camada = A linhas" [relato: revisor].

**Medição** (rodada de novo pelo coordenador; consultas de aresta, média/máximo, 200 grafos com n = 26):

    VARS=BK,A,A-sem-indice,MCQ node medir.js dobra

- BK: "consultas 4268/17094";
- A: "consultas 1080/5164 memo por índice: acertos 0";
- A-sem-indice: "consultas 1080/5164";
- MCQ: "consultas 718/3322".

**A fórmula não muda o custo, por construção (correção principal do revisor).** O coordenador rodou de novo
`node teste-indice-causal.js`, que troca o índice por lixo aleatório:
- "A indice real == A indice LIXO (omega/passos/consultas): 1000/1000";
- "C1-puro pesos reais == pesos LIXO: 1000/1000".

O índice só é escrito e nunca decide nada. A igualdade entre A e A sem índice não é achado: não poderia ter saído de
outro jeito.

**O resto [dedução, conferida por leitura pelo revisor].**
- **O memo por índice tem 0 acertos.** Na busca crescente, o pai de um clique é o clique sem o seu maior vértice, que é
  único. Então cada clique é visitado uma vez só. Os subproblemas repetidos são os conjuntos de candidatos P (301 nós no
  n = 26, pela mesma saída). A chave aí é P, e não o índice do clique.
- **C1.** O bloco de índices com prefixo fixo é a subárvore desse prefixo, então o salto na fita é poda de subárvore com
  outro nome. O custo de C1 vem de decidir k = 2, 3, … do zero, e não do salto.
- **Não há restrição que a fórmula imponha à busca.** Para dar nome ao recorde, basta calcular o índice do clique final
  no fim, com O(ω) somas de binômio, em qualquer busca. Manter o índice nó a nó é que obriga a crescer em ordem de
  rótulo, e nenhuma busca precisa disso [juizo, revisor].

**O que baixou o custo não foi a fórmula.** Foi a busca crescente com cota de cores e a ordem dos vértices. A ordem pesa
muito: com MCQ e A na mesma ordem de degenerescência, a ordem que ajuda A piora o MCQ em 4 de 4 conjuntos aleatórios. No
san200_0.9_1 é o contrário: o MCQ desce de 122255150 para 419150 consultas (`node mcq-degen.js <dimacs>`, saída em
`rev33/mcq-degen.saida.txt`, lida pelo coordenador). Essa é a ordem, não a fórmula [relato: revisor].

**Leitura [juizo].**
- A fórmula das arestas dá nome aos cliques e não muda o custo da busca, como o §8 já previa.
- Para mudar o custo, a fórmula precisaria entrar numa decisão: uma cota, uma ordem de visita ou uma poda. Nenhuma das
  quatro tentativas fez isso, porque a informação que ela carrega (a posição de cada vértice) a busca já tem.
- Que nenhum uso do índice baixe o pior caso é hipótese [hipotese]: foram testados quatro usos, não todos.

**O que não está feito.**
- Os arquivos `medir-dobra.txt`, `medir-denso.txt` e `medir-gnp.txt` do scratchpad (`coord33/resultados/`) trazem "P
  repetido: 0", desatualizados. A saída de agora dá os valores certos, e passos e consultas não mudam [relato: revisor].
- O memo pelo conjunto de candidatos P (outra chave, que não é a fórmula).
- Medir A e A-degen nos 69 grafos da referência do lab, com a régua de `conta-consultas.js`.
