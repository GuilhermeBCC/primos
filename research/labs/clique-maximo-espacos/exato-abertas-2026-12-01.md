---
id: research.labs.clique-maximo-espacos.exato-abertas-2026-12-01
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

# As classes abertas: cobertura exata em n pequeno, piso por emparelhamento induzido e teto por grau

Pedido do Guilherme (2026-12-01): atacar as classes abertas de
[[research/labs/clique-maximo-espacos/cobertura-melhor-2026-12-01.md]] — bipartido, grade e esparso — com cobertura exata
em n pequeno.

Fonte: `node experimentos/exato-abertas.js 1 16` (exato), `node experimentos/exato-abertas.js 1 mk2` (mK_2 por redução),
`node experimentos/exato-abertas.js 1 cresce` (cota de cima em n grande) e `node experimentos/exato-abertas.js 1 aleatoria`
(construção probabilística). Node v26.7.0.

Para importar de `cobertura-melhor.js`, os pontos de entrada dele foram envolvidos em `require.main === module`, e ele
passou a exportar `gulosaAleatoria`, `coberturaConjuntos`, `codifica`, `pisoExclusao` e `arranjo`. A saída completa de
`node experimentos/cobertura-melhor.js 1` ficou idêntica byte a byte à anterior (`cmp`).

Notação: k* = menor número de primos pequenos da codificação A1 (coloração com primos grandes + primos pequenos), sobre
**todas** as colorações e **todas** as coberturas. "Cara, com prova" segue o critério do relatório anterior: piso ≥ n.

## 1. Exato em n ≤ 16

**Como se calcula.**
- Basta olhar colorações maximais (nenhum par de classes pode virar uma só classe independente). Juntar duas classes só
  cobre mais pares, então nunca piora.
- Basta usar conjuntos independentes maximais como primos pequenos: aumentar um conjunto independente não desfaz aresta.
- Para cada coloração maximal, cobertura exata dos pares não-aresta entre cores distintas, por aprofundamento iterativo. A
  cota de baixo em cada nó é um conjunto guloso de pares descobertos duas a duas incompatíveis.
- Cada instância é semeada por (família, n, instância), então não depende de até onde vai o laço. A primeira versão tinha
  esse defeito: o gerador era compartilhado, e as instâncias do esparso mudavam com o n máximo. Foi corrigido antes da
  rodada final. O gerador congruencial passa de 2^53 no produto e perde precisão; é determinístico, e a reexecução da
  revisão reproduziu as tabelas.
- **Teste independente (revisão):** força bruta sobre todas as partições e todos os conjuntos independentes, contra uma
  cópia literal de `exato`, em 400 grafos com n = 4..7 e densidades de 0,2 a 0,7: 0 divergências [relato: script do
  revisor, fora do repositório].

**Conferência.** O script resume `55/55 casos com codificação exata e piso ≤ k* ≤ cima`. "Exata" é a melhor solução codificada em inteiros, conferida par a par
pelo mdc em BigInt. piso e cima são os de `cobertura-melhor.js`.

| família | n = 6 | 8 | 10 | 12 | 14 | 16 |
|---|---|---|---|---|---|---|
| bipartido p = 0,5 (3 instâncias) | 3/2/2 | 1/3/3 | 4/3/3 | 4/5/5 | 5/5/6 | 6/6/5 |
| grade r × c | 2 | 4 | 4 | 6 | 6 | 6 |
| esparso grau médio 3 (3 instâncias) | 3/2/2 | 3/5/3 | 4/5/5 | 6/6/6 | 4/8/8 | 7/6/10 |
| ciclo C_n | 2 | 4 | 5 | 5 | 5 | 5 |
| união de 4-cliques (controle) | — | 12 | 12 | — | — | 12 |
| mK_2 (m = n/2 arestas disjuntas) | 3 | 4 | 4 | 4 | 5 * | 5 * |

Grades usadas: 2×3, 2×4, 2×5, 3×4, 2×7, 4×4. (*) mK_2 em n ≥ 14 pelo modo `mk2` (§2): a busca geral levou mais de duas
horas em n = 14 sem terminar e foi interrompida.

**Heurística contra exato.** A cota de cima de `cobertura-melhor.js` passou do exato em 23 de 55 casos, por no máximo 2 primos pequenos (diferenças por coluna somadas com `awk` sobre a saída). Por família: bipartido 9/18, grade 1/6, esparso 8/18, ciclo 5/6, controles 0/7.

**Controle.** A união de 4-cliques dá 12 em n = 8, 12 e 16, igual ao piso e ao valor fechado no relatório anterior.

## 2. Piso para todo grafo: emparelhamento induzido (Bollobás)

**Proposição (argumento abaixo; conferido pela revisão adversarial).** Se G tem um emparelhamento induzido de tamanho m, então
k*(G) ≥ min{k : C(2k+2, k+1) ≥ m}.

**Argumento.**
- Sejam a_1b_1, …, a_mb_m as arestas do emparelhamento induzido. Então a_ib_i é aresta, e a_i, b_j não são vizinhos para
  i ≠ j.
- Numa codificação A1, cada vértice v tem um conjunto de primos P(v): um primo grande (a cor) e no máximo k pequenos. Logo
  |P(v)| ≤ k + 1.
- A_i = P(a_i) e B_i = P(b_i) satisfazem: A_i ∩ B_i = ∅ (aresta, mdc = 1) e A_i ∩ B_j ≠ ∅ para i ≠ j (não-aresta).
- Pelo teorema dos dois conjuntos de Bollobás `[NÃO LIDO — de memória: Bollobás 1965; Σ 1/C(|A_i|+|B_i|, |A_i|) ≤ 1]`,
  m ≤ C(2k+2, k+1).
- O argumento vale também para qualquer codificação no modelo 2 em que cada vértice tenha no máximo k + 1 primos.

**Consequência.** O piso cresce como ½·log₂ m. Todo grafo com grau máximo Δ e e arestas tem emparelhamento induzido de
tamanho ≥ e/(2Δ²): escolher uma aresta uv apaga no máximo 2Δ² arestas (as que tocam N[u] ∪ N[v], com |N[u] ∪ N[v]| ≤ 2Δ).
Grade, ciclo e esparso com e linear em n têm, portanto, k* ≥ ½·log₂ n − O(log Δ). Isso é ilimitado, mas logarítmico: não
torna nenhuma delas cara.

**Medido: mK_2 bate com Sperner, não com Bollobás.**
- Fonte: `node experimentos/exato-abertas.js 1 mk2`, por uma redução exata.
- **A redução.** Pode-se supor que b_i recebe exatamente os primos pequenos que a_i não recebe. Aumentar o conjunto de
  primos pequenos de um vértice só cria interseções, e a única restrição é a_i e b_i disjuntos, que é o que mantém cada
  primo pequeno independente. Então uma codificação com k primos pequenos é uma escolha de S_1, …, S_m ⊆ [k] mais uma
  coloração.
- Os pares que não se intersectam nos pequenos precisam da mesma cor: a_i e a_j se S_i ∩ S_j = ∅; b_i e b_j se
  S_i ∪ S_j = [k]; a_i e b_j (i ≠ j, par ordenado, então vale também com i e j trocados) se S_i ⊆ S_j.
- A codificação existe se e só se nenhum componente dessas cores obrigatórias junta a_i com b_i. A busca percorre
  multiconjuntos S_1 ≤ … ≤ S_m com poda.
- Toda solução achada foi conferida pela codificação em inteiros.

| m | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| k*(mK_2) | 2 | 3 | 4 | 4 | 4 | 5 | 5 | 5 | 5 | 6 | 6 |
| Sperner S(m) = menor N com C(N, ⌊N/2⌋) ≥ m | 2 | 3 | 4 | 4 | 4 | 5 | 5 | 5 | 5 | 6 | 6 |
| piso de Bollobás | 0 | 1 | 1 | 1 | 1 | 2 | 2 | 2 | 2 | 2 | 2 |

A redução coincide com a busca geral em m = 3..6, que é onde as duas foram rodadas.
- **Teto, provado:** cores {a_i} e {b_i}, a_i recebe os primos de S_i e b_i os do complemento de S_i, com S_1, …, S_m uma
  anticadeia em 2^[N]. Então a_i e b_j (i ≠ j) partilham primo ⟺ S_i ⊄ S_j, que vale na anticadeia, e a_i, b_i nunca
  partilham. Cada primo marca {a_i : p ∈ S_i} ∪ {b_j : p ∉ S_j}, que não contém a_i e b_i juntos: é independente. Logo
  k*(mK_2) ≤ S(m).
- Com as cores {a_i}, {b_i} fixas, o que resta são os pares a_i–b_j com i ≠ j: o grafo coroa. Sua cobertura por bicliques
  valer S(m) é conhecida `[NÃO LIDO — de memória: de Caen, Gregory e Pullman, 1981; ligada à dimensão da coroa, Spencer]`.
  O que pode ser novo aqui é só a hipótese abaixo, sobre todas as colorações.
- `[hipótese, testada em m ≤ 12]` k*(mK_2) = S(m), mesmo sobre todas as colorações. Se valer, o piso da proposição melhora de
  ½·log₂ m para log₂ m + O(log log m).

**Nota (2026-12-07, de [[research/labs/clique-maximo-espacos/teto-degeneracao-2026-12-07.md]] §3).** O piso desta seção
tem versão melhor e lida: pelo Teorema 1.1 de Alon 1986 `[LIDO — texto completo]`, k* ≥ ⌈log₂ m⌉ − 1 (e ⌈log₂ m⌉ pelo Corolário 1.2, via mK_2 induzido) para todo
emparelhamento induzido de tamanho m, porque a codificação A1 é uma cobertura do complemento por k* + 1 grafos de
equivalência. Isso dispensa Bollobás e dobra a constante. O teto da §3 é o Lema 3.2 do mesmo artigo.

## 3. Teto para grau limitado (método probabilístico)

**Proposição (argumento abaixo; conferido pela revisão adversarial).** Se G tem grau máximo Δ ≥ 1, então
k*(G) ≤ ⌊e²(Δ+1)² · ln C(n,2)⌋ + 1. (Com Δ = 0 não há aresta, e uma só cor resolve, com k* = 0.)

**Argumento.**
- Sorteie T com cada vértice independentemente com probabilidade q = 1/(Δ+1), e tome I = {v ∈ T : nenhum vizinho em T}.
  I é independente.
- Para uma não-aresta {u,v}: u, v ∈ I exige u, v ∈ T e nenhum dos no máximo 2Δ vizinhos em T. Probabilidade
  ≥ q²(1−q)^(2Δ) ≥ e^(−2)/(Δ+1)², porque (1 − 1/(Δ+1))^Δ ≥ e^(−1).
- Com t sorteios independentes, o número esperado de não-arestas descobertas é ≤ C(n,2)·(1 − e^(−2)/(Δ+1)²)^t < 1 quando
  t > e²(Δ+1)² ln C(n,2). Então existe cobertura com t conjuntos, e a coloração trivial (cada vértice na sua cor) completa a
  codificação.

**Medido** (`aleatoria`; rodadas sorteadas até cobrir tudo, cobertura conferida par a par, e em n ≤ 256 também pela
codificação em inteiros):

| família | n | Δ | rodadas | rodadas/log₂ n | teto da proposição |
|---|---|---|---|---|---|
| grade | 64 | 4 | 1246 | 207.7 | 1406 |
| grade | 256 | 4 | 1385 | 173.1 | 1920 |
| grade | 1024 | 4 | 1448 | 144.8 | 2433 |
| ciclo | 64 | 2 | 311 | 51.8 | 507 |
| ciclo | 256 | 2 | 454 | 56.8 | 692 |
| ciclo | 1024 | 2 | 492 | 49.2 | 876 |
| ciclo | 4096 | 2 | 612 | 51.0 | 1061 |

Com n multiplicado por 16 (de 64 para 1024), a grade passou de 1246 para 1448 rodadas, e rodadas/log₂ n caiu de 207.7 para
144.8. A medição é compatível com log n e também com crescimento mais lento: o "logarítmico" vem da prova, não da tabela.
As constantes são enormes: a heurística de cobertura dá 44 primos pequenos na grade 16 × 16 e 26 no ciclo C_256 (tabela da §4).

## 4. Cota de cima em n grande (heurística)

Fonte: modo `cresce`. Colorações DSATUR, "maiores primeiro" e, nos bipartidos, a bipartição; cobertura de
`cobertura-melhor.js`. Todas as codificações conferidas exatas.

| família | n = 16 | 36 | 64 | 121 | 256 | cima/n em 256 |
|---|---|---|---|---|---|---|
| grade r × r | 7 | 15 | 18 | 32 | 44 | 0.172 |
| ciclo C_n | 7 | 12 | 14 | 20 | 26 | 0.102 |
| esparso grau médio 3 | 12 | 15 | 23 | 27 | 39 | 0.152 |
| bipartido p = 0,5 | 7 | 21 | 43 | 105 | 284 | 1.109 |

São cotas de cima de uma heurística, não custo. No bipartido, a construção da Leitura 3 dá n/2 (128 em n = 256), abaixo da
heurística.

## Leitura

1. **Fechadas por prova: grade e ciclo têm k* = Θ(log n).**
   - Piso: §2, porque o emparelhamento induzido delas é linear em n.
   - Teto: §3, com Δ = 4 e Δ = 2.
   - Logo a programação dinâmica sobre os primos pequenos, que custa |S|·2^k (custo de
     [[research/labs/clique-maximo-espacos/modelo2-omega-inteiros-2026-12-01.md]]), fica em n^Θ(1): **barata no sentido
     assintótico**. O expoente do teto é enorme. Na
     prática, inútil: o teto provado e a construção pedem centenas a milhares de primos pequenos (§3), e ω em grau limitado
     já é polinomial por força bruta (ω ≤ Δ + 1).
   - `[juízo]` "Barata" precisa então de dois sentidos: assintótico (k* = O(log n)) e prático (k* pequeno em n alcançável).
     Grade e ciclo são baratas no primeiro e caras no segundo.
2. **Esparso aleatório de grau médio fixo: entre log n e polilog n.** O piso da §2 vale. O teto da §3 depende do grau
   máximo, que em G(n, c/n) cresce devagar com n `[NÃO LIDO — de memória: da ordem de log n / log log n]`. Isso dá teto
   polilogarítmico, e 2^polilog é quase-polinomial, não polinomial. Fica **aberta** entre esses dois.
3. **Bipartido: nunca é caro no critério piso ≥ n; continua aberto entre log n e n/2.**
   - **Teto, provado (revisão):** todo bipartido com partes V₁, V₂ tem k* ≤ min(|V₁|, |V₂|).
     - Use a bipartição como coloração. Para cada u ∈ V₁, tome I_u = {u} ∪ (V₂ ∖ N(u)). I_u é independente.
     - Toda não-aresta u–w com u ∈ V₁ e w ∈ V₂ está em I_u, e os pares do mesmo lado têm a mesma cor.
   - Logo a programação dinâmica custa no máximo 2^(n/2): ganha da busca sobre subconjuntos, mas só no expoente.
   - A heurística da §4 deu 284 em n = 256, acima de n/2 = 128: é frouxa, e o "cima/n sobe" não indica custo. A versão
     anterior desta leitura dizia "indício de cara" com base nisso, e foi retirada.
   - O piso provado é só logarítmico (§2). O exato em n ≤ 16 (5 a 6) não separa.
   - `[leitura, sem comando]` Com a bipartição fixa, uma contagem sugere Θ(n). Num bipartido aleatório p = ½, um biclique do
     complemento com s vértices de um lado tem cerca de (n/2)·2^(−s) do outro, então cobre no máximo cerca de n/4 pares.
     Os cerca de n²/8 pares cruzados pediriam cerca de n/2 conjuntos. A pergunta aberta é se outras colorações descem disso.
     A versão anterior citava n/log n de memória; a contagem contradiz, e a citação foi retirada.
4. **Medido: a heurística erra para mais em n pequeno.** Em 23 de 55 casos, por até 2. No ciclo, o exato fica em 5 de n = 10 a 16 enquanto a heurística vai a 7; em n grande ela é cota de cima frouxa, e as tabelas da §4 devem ser lidas assim.

## Precedência

- Teorema dos dois conjuntos de Bollobás, lema de Sperner, cobertura por bicliques e cobertura de complementos de grafos de
  grau limitado `[NÃO LIDO — de memória]`. Em particular, a cota O(Δ² log n) para cobrir o complemento de um grafo de grau
  máximo Δ por cliques deve ser conhecida (lembrança vaga de Alon, anos 1980), e o argumento da §3 é o padrão. Não
  reivindicar como novo sem ler.
- No lab: colorações de `a1-coloracao-primos-grandes.js`, cobertura e pisos de `cobertura-melhor.js`, classes de
  `classes-primos-pequenos.js`.
