---
id: research.labs.clique-maximo-espacos.meio-a-meio-2026-11-08
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-08
atualizado_em: 2026-11-08
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Meio a meio: número por vértice de n/2 bits, AND, e tabela de 2^(n/2)

**Autor intelectual:** Guilherme Farias Lima. Continua a ideia dele do §3d de
[[research/labs/clique-maximo-espacos/remocao-ordem-2026-11-08.md]]: um número pré-calculado por peça do grafo,
combinado por uma "multiplicação" (AND), e o resultado lido como lista de cliques por tamanho. Pergunta dele:
o que falta para ganhar? O agente (arquiteto, em chat) leu o lab, escolheu a rota, escreveu o script e rodou.

**Estado:** exploratório, sem parecer de `revisor-critico` nem de `revisor-integrador` (`AGENTS.md` §2.5).

## O que faltava (leitura do lab)

O §3d tinha um bit por grupo de vértices em cada aresta: 2^n − 1 bits. Isso cai em duas regras de
[[research/labs/clique-maximo-espacos/regras-de-exclusao.md]]: **X3** (pré-calcular a resposta e chamar de
consulta) e **X7** (visitar os 2^n subconjuntos, mesmo em lote). A **X15** diz o que "ganhar" pode querer
dizer: base exponencial menor no pior caso, não algoritmo subexponencial. Então falta um número **menor** que
a tabela inteira.

## A rota: partir em duas metades

Vértices em A (n/2) e B (n/2).

1. **Tabela de B, uma vez:** g[T] = lista por tamanho das cliques dentro de T, para todo T ⊆ B.
   Recorrência com v = maior vértice de T: g[T] = g[T − v] + (g[T ∩ N(v)] deslocada 1). São 2^(n/2) entradas.
2. **Número de cada vértice de A:** sua vizinhança em B, com n/2 bits (no §3d eram 2^n − 1).
3. **Lado A:** percorrer só as cliques de A. Para cada clique C, o AND dos números de C dá o pedaço de B que
   ainda se liga a todos de C. Somar g[AND] deslocada |C|.

Cada clique de G é (clique de A) ∪ (clique de B dentro do AND), uma vez só: não há repetição a tratar (X5).

## Conferência e medição

`node experimentos/meio-a-meio-contagem.js` (Node `v26.7.0`):

- `meio-a-meio = forca bruta em 59 de 59` (n = 2..18, p = 0,2 / 0,5 / 0,8 e K_n − emparelhamento).
- Para n > 18 não há força bruta; o controle é K_n − emparelhamento, cujo ω = n/2 por construção, e a saída
  dá `omega` = 16, 18, 20 para n = 32, 36, 40.

| n | grafo | tabela | cliques de A | total | 2^n |
|--:|---|--:|--:|--:|--:|
| 32 | G(n,0.5) | 65535 | 160 | 65695 | 4294967296 |
| 32 | K_n − emp | 65535 | 6561 | 72096 | 4294967296 |
| 40 | G(n,0.5) | 1048575 | 542 | 1049117 | 1099511627776 |
| 40 | G(n,0.9) | 1048575 | 44640 | 1093215 | 1099511627776 |
| 40 | K_n − emp | 1048575 | 59049 | 1107624 | 1099511627776 |

"Total" conta passos; cada passo mexe numa lista de n/2 + 1 números. Pior caso: 2^(n/2) passos de cada lado
→ O(2^(n/2) · n), base √2 ≈ 1,414 (`node -e "console.log(Math.SQRT2.toFixed(3))"`) em vez de 2. Memória: a tabela, 2^(n/2) listas.

Um defeito do primeiro rascunho do script (adjacência em `|=` de 32 bits, que cortava arestas com índice ≥ 31)
deu ω = 2 em K_n − emparelhamento para n ≥ 32; foi corrigido para matriz antes da tabela acima.

## O que isto é e o que não é

- É exato: dá a **lista inteira** por tamanho (e daí ω) em O*(2^(n/2)), sem visitar 2^n.
- Não é subexponencial (X15) e não é novidade de literatura: meio a meio é técnica clássica de algoritmos
  exatos, e há algoritmos conhecidos com base menor para conjunto independente máximo e para contar
  conjuntos independentes [relato: de memória, NÃO LIDO — valores perto de 1,2^n; precedência a conferir].
- Para **só ω**, ramificar costuma ser melhor que contar tudo; esta rota vale quando se quer a lista.

## O que falta agora (ideias, não medidas)

1. **Recursão na tabela:** g[T] é ele mesmo "contar cliques num subgrafo". Partir B de novo troca tempo por
   memória; não baixa a base sozinho [juizo].
2. **Escolher a partição:** pôr em A os vértices de grau alto no complemento deixa A com poucas cliques
   (`cliques de A` = 160 contra 6561 na saída acima); o custo dominante passa a ser só a tabela.
3. **Tabela só até ω:** podar g[T] quando |T| + |C| não passa do recorde (liga com a camada ω + 1 da X19).
4. **Ligar com o modo C da camada de bits** ([[research/labs/clique-maximo-espacos/camada-de-bits-2026-11-02.md]]),
   que lê 3 luzes por conjunto em qualquer camada: a tabela de B é exatamente uma camada desse tipo.

## Escolher a partição (ideia 2, testada em 2026-11-08)

Escolha do Guilherme. Custo = 2^|B| (tabela) + cliques(G[A]) (lado A). Se A tiver poucas cliques, A pode
crescer e B encolher. Regra única para todo grafo (não depende da família, X22): ordem gulosa (próximo vértice
de A = o que tem menos vizinhos já em A); começa em |A| = n/2 e cresce A enquanto o custo total cai. O custo
da escolha entra na conta.

`node experimentos/meio-a-meio-particao.js`:

- `lista por tamanho = forca bruta em 160 de 160` (n = 3..18, 5 famílias, metades e guloso); para n = 24..44
  a coluna `listas iguais` deu `true` nas 20 linhas (guloso contra metades).

| n | grafo | metades (total) | guloso: \|A\| \|B\| | guloso (total, com escolha) | metades / guloso |
|--:|---|--:|---|--:|--:|
| 44 | G(n,0.5) | 4194824 | 30 14 | 20774 | 201.93 |
| 44 | G(n,0.9) | 4243687 | 29 15 | 458750 | 9.25 |
| 44 | K_n − emp | 4371450 | 24 20 | 3699617 | 1.18 |
| 44 | K_n − triângulos | 4227071 | 27 17 | 1459165 | 2.90 |
| 44 | K_n | 8388607 | 22 22 | 18875357 | 0.44 |

Em G(n,0.5) a razão cresce com n: `3.80`, `22.94`, `145.43`, `201.93` para n = 24, 32, 40, 44 (e |A| bate no
teto de 30 bits do script a partir de n = 40, então o ganho ali está subestimado).

Leitura:

- **Ganha quando A pode ter poucas cliques:** grafo esparso ou médio. A tabela encolhe para 2^14 em G(44, 0.5).
- **Não muda o pior caso.** Em K_n toda parte de A é clique: cliques(A) = 2^|A|, e o melhor é |A| = n/2 de
  novo. A escolha ainda custa um passe extra (razão `0.44`). [juizo] O pior caso continua 2^(n/2) para todo
  grafo em que todo A grande tem muitas cliques; ganhar ali precisa de outra ideia, não de outra partição.
- Cuidado com X13 (vitória em grafo fácil): os ganhos grandes são justamente nos grafos esparsos.

## Tabela só até ω (ideia 3, testada em 2026-11-08)

Escolha do Guilherme. Em vez da lista inteira g[T] para todo T ⊆ B, guarda só w[T] = ω(G[T]), e só para os
T que o lado A pede (tabela preguiçosa com memória): w[T] = max(w[T − v], 1 + w[T ∩ N(v)]). No lado A, corta a
clique C quando |C| + |candidatos| + |máscara B| ≤ recorde. Metades iguais.

`node experimentos/meio-a-meio-omega.js`:

- `omega ... = forca bruta em 306 de 306` (n = 2..18, 6 famílias, 3 sementes); para n = 24..44 nenhuma linha
  `DIVERGE` entre este método e o ramifica-e-limita simples.

| n = 44 | ω | estados da tabela | nós de A | total | lista inteira (2^\|B\|) | B&B simples (nós) |
|---|--:|--:|--:|--:|--:|--:|
| G(n,0.5) | 7 | 910 | 172 | 1082 | 4194303 | 618 |
| G(n,0.9) | 18 | 17952 | 11511 | 29463 | 4194303 | 40738 |
| K_n − emp | 22 | 22 | 177147 | 177169 | 4194303 | 225058681 |
| K_n − triângulos | 15 | 42 | 32768 | 32810 | 4194303 | 114277370 |
| K_n | 44 | 22 | 23 | 45 | 4194303 | 45 |
| plantado (n/3) | 14 | 816 | 145 | 961 | 4194303 | 347 |

Leitura:

- **A tabela quase some.** Só os T pedidos são calculados: 22 estados em K_n e K_n − emp, contra 4194303.
- **O custo passou para o lado A.** Em K_n − emp, os nós de A são `177147` = 3^11 (`node -e` na mesma sessão):
  todas as cliques de A (11 pares). O corte |C| + |candidatos| é fraco ali, porque os candidatos de A não são
  clique. Em K_n − triângulos, `32768` = 2^15.
- **Contra a lista inteira:** de `23.7`× (K_n − emp) a `93206.7`× (K_n) menos trabalho em n = 44.
- **Contra o B&B simples:** ganha `1270`× em K_n − emp e `3483`× em K_n − triângulos (razão dos totais, `node -e` na mesma sessão); empata ou
  perde um pouco em grafo aleatório esparso e plantado. O B&B usado é nosso e sem cores: comparar com um
  algoritmo de referência (X14) continua pendente.
- **Pior caso não provado.** Estados ≤ 2^(n/2) e nós de A ≤ cliques(A) ≤ 2^(n/2); nenhuma das famílias aqui
  chega perto dos dois ao mesmo tempo, mas isso não prova base menor. [juizo]

**Próximo passo sugerido pela medição:** o gargalo é o lado A. Trocar o corte |candidatos| pelo ω dos
candidatos em A, calculado pelo mesmo truque (tabela preguiçosa dentro de A), em vez de contar candidatos.

## Lado A com tabela também (testado em 2026-11-08)

Escolha do Guilherme: atacar o gargalo do lado A. O corte passou a ser |C| + ω(candidatos em A) + ω(máscara em
B), com as duas ω vindas de tabelas preguiçosas com memória (a mesma recorrência nos dois lados).
`node experimentos/meio-a-meio-omega-a.js` (cópia da anterior, com o corte novo, um ramifica-e-limita com cota
por coloração gulosa no estilo MCQ [relato: de memória, NÃO LIDO] e contadores de operação):

- `omega ... = forca bruta em 306 de 306`; nenhuma linha `DIVERGE` entre os quatro métodos em n = 24..44.

| n = 44 | ω | antes (total) | novo: estados B + estados A + nós A = total | B&B cores (nós) | ops novo | ops B&B cores |
|---|--:|--:|---|--:|--:|--:|
| G(n,0.5) | 7 | 1082 | 825 + 135 + 35 = 995 | 43 | 1128 | 2977 |
| G(n,0.9) | 18 | 29463 | 11181 + 564 + 773 = 12518 | 208 | 16434 | 35500 |
| K_n − emp | 22 | 177169 | 22 + 20 + 12 = 54 | 23 | 174 | 4279 |
| K_n − triângulos | 15 | 32810 | 42 + 21 + 9 = 72 | 16 | 169 | 2368 |
| K_n | 44 | 45 | 22 + 21 + 23 = 66 | 45 | 296 | 15136 |
| plantado (n/3) | 14 | 961 | 811 + 93 + 83 = 987 | 24 | 1357 | 1450 |

Leitura:

- **O gargalo do lado A sumiu:** K_n − emp caiu de `177169` para `54` (razão `3281`, `node -e` na mesma sessão).
- **Por nós, o B&B com cores ganha em toda linha.** Mas X23 proíbe comparar por nós: um nó do B&B com cores
  colore os candidatos (muitas consultas), um estado da tabela é uma conta.
- **Por operações, o meio a meio ganha em toda linha de n = 40 e 44.** Margem pequena onde importa: `2.16`× em
  G(44, 0.9) e `1.07`× no plantado.
- **A unidade ainda não é justa** [juizo]: "op" do meio a meio é um AND de palavra; "op" do B&B com cores é uma
  consulta de adjacência. Um B&B com cores em bits (estilo BBMC [relato: de memória, NÃO LIDO]) faria vários
  testes por palavra e pode virar o resultado. Comparar com uma implementação de referência continua pendente
  (X14).
- O grafo que mais cresce para o meio a meio é o denso aleatório: a tabela de B domina (11181 estados em n = 44).

## Comparação justa com coloração em bits (testado em 2026-11-08) — o resultado virou

Pedido do Guilherme. `node experimentos/meio-a-meio-vs-bbmc.js`: os dois métodos com conjuntos em palavras
(BigInt, n até 62) e a **mesma unidade**: cada primitiva sobre uma palavra conta 1 (AND, AND-NOT, menor/maior
bit, popcount, consulta à memória). O rival é um ramifica-e-limita com cota por coloração gulosa em bits, estilo
BBMC [relato: de memória, NÃO LIDO], escrito por nós.

- `omega (meio a meio e BBMC) = forca bruta em 180 de 180`; nenhuma linha `DIVERGE` em n = 32..56.

| n = 56 | ω | ops meio a meio | ops BBMC | BBMC / meio |
|---|--:|--:|--:|--:|
| G(n,0.5) | 8 | 17124 | 3037 | 0.18 |
| G(n,0.7) | 12 | 104957 | 6859 | 0.07 |
| G(n,0.9) | 22 | 516151 | 7652 | 0.01 |
| K_n − emp | 28 | 1965 | 2898 | 1.47 |
| K_n − triângulos | 19 | 1720 | 1881 | 1.09 |
| plantado (n/3) | 18 | 20347 | 900 | 0.04 |

Leitura:

- **Na unidade justa, o BBMC ganha em todo grafo aleatório e no plantado:** em G(56, 0.9) o meio a meio gasta
  `67.5`× mais (`node -e` na mesma sessão), e a distância cresce com n.
- **O meio a meio só ganha nas famílias "K_n menos estrutura":** `1.27`× a `1.47`× em K_n − emp; empate em
  K_n − triângulos. São exatamente as famílias em que a resposta tem forma fechada (X13).
- **A vantagem da seção anterior vinha da unidade:** lá o rival olhava um par de vértices por operação.
- **Por quê** [juizo]: a tabela de B guarda ω de subconjuntos que a coloração nunca precisaria visitar; em grafo
  denso aleatório ela explode (dezenas de milhares de estados), enquanto a cota por cores corta a árvore cedo.

**Conclusão para a pergunta "o que falta para ganhar":** o meio a meio dá a **lista inteira** por tamanho em
O*(2^(n/2)), e isso é real. Para **só ω**, ele perde para a coloração em bits nos grafos que importam. O que
ainda pode valer a pena testar é o contrário: usar a cota por cores **dentro** do lado A e da tabela de B, em
vez de trocar uma pela outra.

## Híbrido: cores + memória de B (testado em 2026-11-08) — perde

Escolha do Guilherme: juntar as cores com o meio a meio. `node experimentos/meio-a-meio-hibrido.js`: ramifica
só nos vértices de A (inclui / exclui), com cota por coloração em bits de todos os candidatos a cada nó; quando
não sobra vértice de A, os candidatos estão em B e a resposta vem de uma memória ω(pedaço de B), calculada por
BBMC exato uma vez por pedaço. Mesma unidade de operação da seção anterior.

- `omega (meio a meio, BBMC e hibrido) = forca bruta em 180 de 180`; nenhuma linha `DIVERGE` em n = 32..56.

| n = 56 | ops BBMC | ops híbrido | híbrido / BBMC | pedidos a B | acertos de memória |
|---|--:|--:|--:|--:|--:|
| G(n,0.5) | 3037 | 18969 | 6.25 | 12 | 0 |
| G(n,0.7) | 6859 | 57090 | 8.32 | 6 | 0 |
| G(n,0.9) | 7652 | 371902 | 48.60 | 22 | 5 |
| K_n − emp | 2898 | 5091 | 1.76 | 1 | 0 |
| K_n − triângulos | 1881 | 3404 | 1.81 | 1 | 0 |
| plantado (n/3) | 900 | 6894 | 7.66 | 5 | 4 |

Leitura:

- **Perde em toda linha de n = 32..56** (razão de `1.76` a `48.60`).
- **A memória quase não acerta:** no máximo `5` acertos por grafo. A cota por cores corta antes de chegar ao
  mesmo pedaço de B duas vezes; o reaproveitamento, que é o que o meio a meio tem de bom, não aparece numa busca
  com poda.
- O custo extra vem de ramificar só em A (inclui / exclui) em vez de seguir a ordem das cores [juizo].

**Fecho da linha "meio a meio para só ω":** tabela inteira, tabela preguiçosa, tabela nos dois lados e híbrido
com cores perderam para o ramifica-e-limita com cores em bits na mesma unidade. Fica de pé: o meio a meio para a
**lista inteira** por tamanho, em O*(2^(n/2)).
