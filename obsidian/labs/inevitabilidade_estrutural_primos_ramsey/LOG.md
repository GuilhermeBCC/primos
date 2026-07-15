# LOG de Pesquisa — Inevitabilidade Estrutural: Primos, Ramsey e Grafos

> Autor: Guilherme Farias Lima
> Lab criado: 07 Jun 2026

---

## 2026-06-07 — Sessão Inaugural: Intuição e Pesquisa Bibliográfica

**Frente:** Inevitabilidade Estrutural (Primos × Ramsey)
**Nível de rigor:** R0
**Hipótese:** Números primos e números de Ramsey são manifestações de um mesmo princípio fundamental — a inevitabilidade da estrutura em sistemas matemáticos suficientemente grandes.

**Intuição original de Guilherme:**
- No caos e na aleatoriedade há ordem
- Tanto primos quanto números de Ramsey são "estruturas inevitáveis"
- Primos são uma forma mais básica; Ramsey opera em nível superior
- Imaginando inteiros como vértices de um grafo, deveria ser possível encontrar "estruturas primas" em grafos

**Pesquisa bibliográfica realizada:**
- 3 agentes de pesquisa em paralelo cobriram ~40 buscas na web e arXiv
- Frente 1: Conexões diretas primos-Ramsey (Green-Tao, Szemerédi, Schur, Rado)
- Frente 2: Noções de primalidade em grafos (8 conceitos identificados)
- Frente 3: Princípio unificador de inevitabilidade estrutural

**Resultado:** A pesquisa revelou que a intuição de Guilherme está alinhada com desenvolvimentos matemáticos profundos dos últimos 100 anos. Existem pelo menos 8 noções formais de "primalidade" em grafos e múltiplos teoremas bridging primos e Ramsey.

**Arquivos:**
- `README.md` — Compilado completo
- `compilado_literatura.md` — Pesquisa bibliográfica detalhada (60+ referências)

**Status:** 🔁 Promissor — múltiplas direções de investigação identificadas
**Deve repetir?** Não (pesquisa bibliográfica completa)
**Próximo passo:** Formalizar hipóteses testáveis e iniciar validações computacionais
**Transferência possível:** Labs c6_paley_modular (cliques em grafos de Paley), sato_tate_vertical_cliques

---

## 2026-06-07 — Descoberta: Polinômio de Clique = Binômio de Newton

**Frente:** Ponte Pascal-Clique-Aritmética
**Nível de rigor:** R0 → R1 (identidade matemática verificável)
**Hipótese:** O polinômio de clique de K_n codifica exatamente a linha n do Triângulo de Pascal, e operações sobre polinômios de clique correspondem a operações aritméticas.

**Observação de Guilherme:**
- Em K_n, o número de k-cliques = C(n,k)
- Total de cliques = 2^n (incluindo vazio) ou 2^n - 1 (sem vazio)
- Cada vértice tem decisão binária (entra ou não no clique)
- Em K_n, todo subconjunto de vértices é automaticamente um clique

**Extensão identificada:**
- C(K_n, x) = (1+x)^n — é literalmente o binômio de Newton
- Adição: C(K_a) · C(K_b) = (1+x)^a · (1+x)^b = (1+x)^{a+b} = C(K_{a+b})
- Multiplicação: C(K_a)^b = ((1+x)^a)^b = (1+x)^{ab} = C(K_{ab})
- Conexão com Ramsey: Pascal conta todos os cliques; Ramsey controla distribuição mínima entre colorações

**Implementação/Teste:** Identidade algébrica — verificável formalmente
**Status:** ✅ Funcionou (identidade matemática exata)
**Motivo:** C(K_n, x) = Σ C(n,k) x^k = (1+x)^n é uma identidade combinatória standard, mas a interpretação aritmética (adição = produto de polinômios, multiplicação = exponenciação) e a conexão explícita com Ramsey são a contribuição de Guilherme.
**Deve repetir?** Não
**Próximo passo:** Investigar C(G, x) para grafos não-completos (especialmente grafos de coprimalidade e Paley) — como os desvios de Pascal codificam informação aritmética
**Transferência possível:** c6_paley_modular — o polinômio de clique de grafos de Paley deve ter estrutura rica

---

## 2026-06-07 — Proposta: Grafo Aritmético de Cayley

**Frente:** Aritmética codificada em grafos
**Nível de rigor:** R0
**Hipótese:** Um grafo dirigido com vértices = ℤ e dois tipos de arestas (aditivas: n→n+1, multiplicativas: n→n×p para cada primo p) codifica todas as operações aritméticas como caminhos, com primos emergindo como geradores da camada multiplicativa.

**Proposta de Guilherme:**
- Criar estrutura básica em grafos representando +, -, ×, ÷
- Apenas usando grafos (sem rótulos artificiais)

**Análise:**
- Camada aditiva = grafo de Cayley de (ℤ, +) com gerador {1} = reta numérica
- Camada multiplicativa = grafo de Cayley de (ℤ*, ×) com geradores = {primos} = árvore de fatoração
- Adição/subtração = caminhos aditivos
- Multiplicação/divisão = caminhos multiplicativos (seguindo fatoração prima)
- Primos = vértices a exatamente 1 aresta multiplicativa do vértice 1

**Status:** 🔁 Promissor — conceito bem definido, precisa de formalização e visualização
**Deve repetir?** Não
**Próximo passo:** Implementar visualização interativa do grafo aritmético de Cayley
**Transferência possível:** Pode conectar com a representação de grafos de Paley via Cayley graphs sobre F_p

---

## 2026-06-07 — Indexação Combinadic de Cliques

**Frente:** Ponte Pascal-Clique-Aritmética
**Nível de rigor:** R0 → R1
**Hipótese:** Todo clique em um grafo G de n vértices pode receber um endereço inteiro único via sistema numérico combinatório (combinadic). Para K_n, todos os 2^n endereços são válidos; para G ≠ K_n, o conjunto S de endereços válidos codifica a estrutura do grafo.

**Observação de Guilherme:**
- Implementou `combToIndex` e `indexToComb` usando coeficientes binomiais
- Cada k-clique mapeia bijetivamente para {0, ..., C(n,k)-1}
- Total de endereços para todos os tamanhos = Σ C(n,k) = 2^n
- Funções baseadas no sistema combinatório de Lehmer (1964)

**Extensão identificada:**
- Para grafos não-completos, o conjunto S ⊂ {0,...,2^n-1} de índices válidos tem estrutura rica
- A densidade |S_k| / C(n,k) mede quão "completo" o grafo é no nível k
- Para o grafo de coprimalidade, S codifica informação sobre distribuição de primos
- Clique máxima = {1} ∪ {primos ≤ n} → os primos definem o teto de S
- Gaps no espaço de endereços = não-cliques = subconjuntos com aresta faltando

**Implementação/Teste:** exp01_clique_index_space.js
**Status:** 🔁 Promissor — conceito bem definido, investigação computacional iniciada
**Deve repetir?** Não
**Próximo passo:** Computar S para grafos de coprimalidade e analisar densidade, gaps e estrutura
**Transferência possível:** c6_paley_modular (indexação de cliques em grafos de Paley)

---

## 2026-06-07 — Resultado Exp01: Espaço de Índices Válidos

**Frente:** Ponte Pascal-Clique-Aritmética / H5
**Nível de rigor:** R1 (validação computacional com controle aleatório)
**Hipótese testada:** O grafo de coprimalidade TCG_n tem mais cliques (endereços válidos) que grafos aleatórios com mesma densidade de arestas, e a diferença cresce com n.

**Implementação:** `exp01_clique_index_space.js` (Bron-Kerbosch com pivô + combinadic)
**Controles:** 5 seeds aleatórios G(n, p_edge) para cada n, com mesma densidade de arestas que TCG_n

**Resultados:**

| n  | Cliques TCG_n | ⟨Cliques random⟩ | Ratio | ω(TCG) | ⟨ω(rand)⟩ |
|----|--------------|-------------------|-------|--------|-----------|
| 10 | 116          | 89.8              | 1.29  | 5      | 3-5       |
| 15 | 616          | 467.2             | 1.32  | 7      | 5-6       |
| 20 | 3232         | 1518.8            | 2.13  | 9      | 6-7       |
| 25 | 11168        | 3319.4            | 3.36  | 10     | 7-8       |

**Observação-chave:** O ratio coprime/random CRESCE com n. Para n=25, a diferença por nível k:
- k=5: coprime 3.2× mais cliques
- k=6: coprime 7.4× mais
- k=7: coprime 22× mais
- k=8: coprime 90× mais
- k=9,10: coprime tem cliques; random não

**Análise de gaps (k=2, n=25):**
- Coprime: gap médio 1.46, entropia 1.23 bits (razão entropia/máx = 0.16)
- Random: gap médio ~1.5, entropia ~1.4 bits (razão ~0.18)
- Gaps do coprime são MAIS concentrados (mais gap=1), indicando maior regularidade

**Conclusão preliminar:** O grafo de coprimalidade tem uma estrutura de cliques significativamente mais rica que grafos aleatórios equivalentes. Isso sugere que a distribuição dos primos cria uma "super-conectividade" que multiplica o número de cliques, especialmente nos níveis altos. O efeito é crescente com n — consistente com a hipótese de que primos codificam inevitabilidade estrutural.

**Status:** 🔁 Promissor — sinal claro e crescente, mas precisa de escalas maiores e mais seeds
**Deve repetir?** Sim — estender para n=30,40,50 e usar 20 seeds (§28)
**Próximo passo:** 
1. Escalar para n=30+ (pode precisar de amostragem em vez de enumeração exaustiva)
2. Computar polinômio de clique C(TCG_n, x) e comparar com C(G_random, x)
3. Investigar se a razão de densidades d_k(coprime)/d_k(random) segue lei de potência em k
**Transferência possível:** sato_tate_vertical_cliques (distribuição de cliques), c6_paley_modular

---

## 2026-06-17 - Exp02: TCG_n vs G(n,p_edge) com 20 seeds

**Frente:** Ponte Pascal-Clique-Aritmetica / H5
**Nivel de rigor:** R2
**Hipotese:** Se o grafo de coprimalidade TCG_n possui estrutura aritmetica de cliques nao capturada apenas pela densidade de arestas, entao seu total de cliques e seu perfil por k devem exceder G(n,p_edge) em multiplas escalas, com significancia estatistica contra 20 realizacoes aleatorias.
**Predicao:** Para n=10..40, espera-se zTotal > 2 na maioria das escalas e omega(TCG_n)=pi(n)+1 nos checks de ground truth.
**Criterio de sucesso:** PASSOU se pelo menos 70% das escalas tiverem zTotal > 2 e os checks de ground truth passarem.
**Criterio de fracasso:** FALHARIA se TCG_n fosse indistinguivel de G(n,p_edge) na maioria das escalas ou se o ground truth falhasse.
**Criterio de morte da hipotese:** abandonar esta versao se o proximo controle grau-preservado eliminar o excesso de cliques em n>=20.

**Implementacao/Teste:** `codigo/exp02_tcg_vs_random_20seeds.js`
- Contagem exata de k-cliques por backtracking com bitsets.
- 20 seeds independentes por escala.
- Ground truth interno: K4 tem contagens [1,4,6,4,1] e omega(TCG_n)=pi(n)+1 para n=10,20,30,40.
- Saidas: `validacoes/exp02_tcg_vs_random_20seeds_resultado.json` e `validacoes/exp02_tcg_vs_random_20seeds_resultado.md`.

**Resultado:**
- Ground truth: PASSOU.
- n=10: ratio total 0.993, zTotal=-0.02.
- n=15: ratio total 1.448, zTotal=1.47.
- n=20: ratio total 2.858, zTotal=8.09.
- n=25: ratio total 3.564, zTotal=9.53.
- n=30: ratio total 5.984, zTotal=19.95.
- n=35: ratio total 6.638, zTotal=21.58.
- n=40: ratio total 10.976, zTotal=33.27.

**Status:** Promissor - PASSOU como R2, nao R3.
**Motivo:** 5/7 escalas cruzaram zTotal > 2; a partir de n=20 o excesso e forte e crescente. As escalas n=10 e n=15 nao sustentam significancia, compativeis com regime pequeno/finito.
**Deve repetir?** Sim, mas com modelo nulo mais forte.
**Limitacao critica:** G(n,p_edge) preserva densidade de arestas, mas nao preserva sequencia de graus. O excesso pode refletir hubs aritmeticos do TCG_n, especialmente o vertice 1 e primos grandes, e nao necessariamente uma propriedade especifica do espaco combinadic.

## Red Team

**Hipotese avaliada:** TCG_n tem espaco de cliques mais rico que grafos aleatorios com mesma densidade.
**Possivel contraexemplo:** Um grafo aleatorio com a mesma sequencia de graus pode reproduzir o excesso de cliques.
**Risco de artefato:** Baixo para contagem exata; medio para interpretacao causal.
**Risco de benchmark injusto:** Parcial, pois G(n,p_edge) e um controle fraco.
**Metrica mede o avanco real?** Parcial. Mede excesso de cliques, mas ainda nao separa efeito aritmetico de efeito de graus.
**Explicacao alternativa:** Heterogeneidade de graus e presenca de um vertice universal podem aumentar cliques sem exigir estrutura combinadic profunda.
**Conclusao:** manter beta/R2; testar mais antes de qualquer promocao.

## Deteccao de Anomalias

**Contexto:** comparacao TCG_n vs G(n,p_edge), n=10..40.
**O que era esperado:** excesso progressivo de cliques se a estrutura aritmetica fosse real.
**O que foi observado:** n=10 e n=15 nao cruzaram 2 sigma, mas n>=20 teve crescimento forte e monotonico do zTotal.
**Por que isso e estranho/interessante:** sugere limiar finito de escala; a estrutura pode precisar de n suficiente para a populacao de primos e coprimos se separar de flutuacoes aleatorias.
**Possiveis explicacoes:**
1. Efeito de tamanho pequeno: verificar estendendo n=45,50.
2. Artefato do modelo nulo: verificar com randomizacao grau-preservada.
3. Fenomeno real: implicaria transicao de enriquecimento de cliques aritmeticos em torno de n aproximadamente 20.
**Teste para distinguir bug de fenomeno:** controle grau-preservado + reexecucao com 20 seeds.
**Nivel:** Anomalia leve.

## Exploracao Proativa

**Resultado obtido:** TCG_n excede G(n,p_edge) em total de cliques com sinal forte para n>=20.
**3 perguntas que ninguem fez:**

1. O excesso desaparece se remover o vertice 1, ou ele sobrevive no subgrafo induzido por {2,...,n}?
2. A sequencia de densidades d_k(TCG_n) pode ser aproximada por um produto de Euler local sobre primos pequenos?
3. O perfil de gaps combinadic tem uma assinatura de compressibilidade tipo entropia de fonte, comparavel a codigos aritmeticos?

**Conexao inesperada mais promissora:** produto de Euler local para o polinomio de clique do TCG_n.
**Por que pode ser real (nao apenas analogia vaga):** a condicao de clique e coprimalidade par-a-par, que equivale a restricoes locais modulo cada primo divisor; isso sugere fatorizacao aproximada por eventos locais.
**Teste minimo para verificar:** comparar as contagens exatas de k-cliques com uma aproximacao multiplicativa truncada nos primos q<=sqrt(n).
**Custo estimado:** baixo.

## Mapa de Adjacencias - H5

**Abordagem atual:** contagem exata de cliques e comparacao com modelo aleatorio por densidade de arestas.
**Adjacencias nao exploradas:**

| Area adjacente | Conexao potencial | Ja tentado? | Teste minimo |
| -------------- | ----------------- | ----------- | ------------ |
| Modelos nulos de grafos | Separar efeito de graus de efeito aritmetico | Nao | edge swaps preservando graus |
| Produtos de Euler | Aproximar cliques coprimos por restricoes locais de primos | Nao | produto truncado vs contagens exatas |
| Teoria da informacao | Medir compressibilidade do espaco combinadic valido | Parcial | entropia de gaps + codigo delta |

**Adjacencia mais promissora:** modelos nulos grau-preservados.
**Por que nao foi explorada ainda:** o primeiro controle priorizou densidade de arestas para reproduzir o Exp01.
**O que seria necessario para testar:** implementar edge swaps com rejeicao de multi-arestas/self-loops e repetir 20 seeds.

**Proximo passo:** Implementar Exp03 com modelo nulo grau-preservado para TCG_n, mantendo n=20..40 e 20 seeds.
**Transferencia possivel:** grafos de Paley em F-09; se o excesso sobreviver a controles fortes, a mesma metodologia pode auditar perfis de cliques em Paley contra modelos nulos espectrais ou grau-regulares.
