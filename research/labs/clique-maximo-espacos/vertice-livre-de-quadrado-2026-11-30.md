---
id: research.labs.clique-maximo-espacos.vertice-livre-de-quadrado-2026-11-30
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

# Vértice livre de quadrado: dois modelos de aresta

Pedido do Guilherme (2026-11-30): testar um texto externo que propõe que cada vértice seja um número livre de
quadrado, com a aresta definida pelo mdc. A pergunta de fundo vem da comparação "livres de quadrados × k-cliques": se
a inclusão-exclusão dos cliques está sendo forçada, há uma associação mais natural?

Fonte de todos os números: `node experimentos/vertice-livre-de-quadrado.js 300 1` (300 grafos com n = 5 a 8,
densidade 0,5 [relato: parâmetro `grafoAleat(n, .5)` do script], semente 1).

## Os dois modelos

- **M1:** aresta ⟺ mdc(a, b) > 1. Os vértices formam um grafo de interseção de conjuntos de primos.
- **M2:** aresta ⟺ mdc(a, b) = 1. Os vértices formam um grafo de disjunção. É o `TCG_n` da `N-008`, ver precedência
  abaixo.

## Afirmações do texto

| id | afirmação | resultado |
|---|---|---|
| T1 | {6,10,15} é triângulo em M1, cada aresta por um primo diferente, mdc dos três = 1 | confere |
| T2 | {2,3,5} e {6,35,11} são triângulos em M2, o produto é livre de quadrado e o mmc é igual ao produto | confere |
| T3 | tirar o 5 do 10 transforma {6,10,15} no caminho 2–6–15 | confere |
| T4a | para remover a aresta, basta tirar o primo dela de um dos vértices | depende da rotulagem; em rotulagens arbitrárias, 985 de 3157 arestas tinham mais de um primo em comum |
| T4b | a remoção só apaga a aresta uv | depende da rotulagem; em rotulagens arbitrárias, tirar **todos** os primos comuns de u apagou outras arestas de u em 2321 de 3157 casos |

População do T4: vértices com 6 primos possíveis, cada um presente com probabilidade 0,35, e n de 5 a 8 [relato: parâmetros `PR.slice(0, 6)`, `rnd() < .35` e `5 + t % 4` do script]. As frações dependem dessa população. O T4b tira de u todos os primos comuns, o que é mais forte que tirar um, e por isso infla a contagem.

> **Correção (2026-11-30, apontada pelo revisor crítico):** a primeira versão dizia que "a regra geral de remoção"
> falha. Isso é injusto com o texto. Com um primo por aresta (a representação do Q1, que existe para todo grafo), a
> regra vale sempre. Prova: o primo p_uv divide só u e v, então mdc(u, v) = p_uv. Tirar p_uv de u zera esse mdc e
> não mexe em nenhuma outra aresta, porque p_uv não divide mais nenhum vértice.

Os exemplos do texto estão certos. A regra de remoção vale com um primo por aresta e falha em rotulagens em que um
primo é compartilhado por três ou mais vértices. Nesse caso o primo carrega um clique inteiro, e apagar uma aresta
exige separar aquele primo, não só tirá-lo de um vértice.

## Perguntas para a inclusão-exclusão

Q1 a Q4a são **verificações de identidades**, não medições empíricas: cada uma vale por construção, e o script só
confere que o código implementa a construção certa. Q4b não carrega informação (ver a linha dela).

| id | pergunta | resultado | natureza |
|---|---|---|---|
| Q1 | todo grafo cabe em M1 com um primo por aresta? | sim, 300/300 | identidade por construção |
| Q2 | em M2 com um primo por não-aresta, S é clique ⟺ ∏S é livre de quadrado? | sim, 300/300 grafos, todos os subconjuntos | identidade por construção |
| Q3 | em M1, um clique com ≥ 3 vértices tem um primo comum? | com um primo por aresta: 0/1398. Com um primo por clique maximal: 1398/1398 | as duas por construção: cada primo de aresta está em 2 vértices; todo clique está num maximal |
| Q4a | com cada vértice levando no máximo um primo, a contagem de cliques por tamanho sai de ∏ₚ(1 + \|Vₚ\|x)·(1+x)^#uns? | sim, 300/300 | identidade do multipartido completo; mostra suficiência, não necessidade |
| Q4b | e quando os grupos Vₚ se cruzam? | 0/300 | sem informação: falha já em k = 1, porque um vértice com dois primos entra em dois fatores |

### Leitura

1. **Q2 é a ponte exata com a página "livres de quadrados × k-cliques".** Com um primo por não-aresta, contar
   k-cliques é contar k-subconjuntos cujo produto é livre de quadrado. A proibição "p² | ∏S" é exatamente "a
   não-aresta de p está dentro de S". A analogia deixa de ser analogia e passa a ser identidade, mas o problema
   continua o mesmo: os grupos Vₚ se cruzam nos vértices.
2. **Q4a mostra um caso em que o produto de Euler vale nos grafos.** Ele vale quando cada vértice tem no máximo um
   primo, ou seja, quando o complemento é uma união disjunta de cliques e G é multipartido completo. Essa é uma
   classe em que contar cliques já é fácil. Isso é suficiência: não se testou se é o único caso. Com grupos que se
   cruzam, este produto não fica nem definido.
3. **Q3 mostra o custo de M1.** Com um primo por clique maximal, achar o clique máximo vira "achar o primo que
   divide mais vértices". Mas montar essa representação exige listar os cliques maximais. Com um primo por aresta, a
   montagem é barata e nenhum triângulo tem primo comum (o "detalhe importante" do texto, {6,10,15}). O número
   mínimo de primos de M1 é o número de cobertura de arestas por cliques (número de interseção) `[NÃO LIDO]`.

## Precedência

- M2 é o grafo de disjunção já medido na `N-008` (`LAB-INEVITABILIDADE-ESTRUTURAL-PRIMOS-RAMSEY`): primos são
  tradução de conjuntos. Ver a seção "Precedência interna" de [[research/labs/clique-maximo-espacos/lab.md]].
- "Todo grafo é grafo de interseção" (Marczewski 1945) e o número de interseção (Erdős–Goodman–Pósa 1966) são
  citados de memória `[NÃO LIDO]`.
- Representação de grafos por inteiros via mdc: há literatura própria (por exemplo, Erdős–Evans 1989)
  `[NÃO LIDO, citado de memória pelo revisor crítico]`. Q1 e Q2 devem ser resultados clássicos dessa linha.
- Q1 a Q4 são reescritas diretas das definições. A novidade aqui é só o registro da identidade
  "clique ⟺ produto livre de quadrado" como ponte para a comparação com 6/π².
