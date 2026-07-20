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
**Transferência possível:** Labs sato_tate_vertical_cliques/exploratorio_c6 (cliques em grafos de Paley), sato_tate_vertical_cliques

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
**Transferência possível:** sato_tate_vertical_cliques/exploratorio_c6 — o polinômio de clique de grafos de Paley deve ter estrutura rica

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
**Transferência possível:** sato_tate_vertical_cliques/exploratorio_c6 (indexação de cliques em grafos de Paley)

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
**Transferência possível:** sato_tate_vertical_cliques (distribuição de cliques), sato_tate_vertical_cliques/exploratorio_c6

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

---

## 2026-07-16 — Exp03: Produto de Euler local para d_k CONFIRMADO (regime estatístico) + dois regimes

**Executor:** Fable 5 (contribuição de pesquisa; revisão pendente de Guilherme)
**Frente:** Ponte Pascal-Clique-Aritmetica / H5
**Nível de rigor:** R1 → R2 (forma fechada + contagem exata em 2 escalas)
**Hipótese testada:** pergunta 2 da Exploração Proativa (2026-06-17) — d_k(TCG_n) admite produto de Euler local.
**Resultado teórico:** SIM, com forma fechada. Par-a-par coprimo ⟺ "no máximo 1 elemento divisível por cada primo p", e por CRT: A_k = ∏_p (1−1/p)^{k−1}(1+(k−1)/p). Sanidade: A_2 = 6/π² ✓. Literatura: densidade A_k é conhecida (L. Tóth, Fibonacci Quart. 40, 2002 — conferir); a aplicação a perfis de cliques e a função de desvio são do lab.
**Implementação/Teste:** `codigo/exp03_euler_product_dk.js`; contagem exata TCG_40 (214.271 cliques) e TCG_50 (2.815.999).
**Resultado:** DOIS REGIMES. (I) k pequeno: predição acerta em 0.1–5% (k≤4) e converge com n (conjectura confirmada). (II) k → ω: modelo iid superestima (razão 0.007 em k=12/n=40) por exaustão de suporte primo. Bônus: a razão A_k/(6/π²)^C(k,2) ~ exp(0.249k² − k·lnln k) explica ANALITICAMENTE os ratios explosivos do Exp01/Exp02 — o excesso vs G(n,p) é derivável, não misterioso.
**Respostas adicionais:** pergunta 1 (vértice 1): é cone → N_k(G) = N_k(G−1)+N_{k−1}(G−1), total exatamente ×2 — excesso sobrevive trivialmente. Predição para o null grau-preservado: absorve excesso em k=2,3, mas k≥5 sobrevive (restrição k-ádica "1 por primo" não é redutível a graus); se falhar, rebaixar interpretação aritmética do H5.
**Status:** ✅ Confirmado (regime I) / 🔁 Promissor (função de desvio δ(k,n) e crossover k*(n) como novos objetos)
**Deve repetir?** Sim — medir k*(n) para n=30..80; DP exato por suporte primo (só p ≤ √n interagem) para alcançar n~10³.
**Detalhes:** `validacoes/exp03_euler_product_dk_resultado.md`
**Transferência possível:** δ(k,n) como estatística de auditoria para cliques em Paley (F-09); conexão com correções finitas de Mertens (O-05).

> **Nota de reprodução (2026-07-16, agente Opus 4.8):** o script `codigo/exp03_euler_product_dk.js` foi de fato **executado** (Node.js/Windows 11, <0.1s/escala) e **todos** os números acima reproduzem exatamente a saída — totais (214.271 / 2.815.999), sanidade A₂=0.607927, a tabela de 20 razões (n=40/50, k=2..12) e o ratio 1.79×10⁸ (k=12, n=50). Validação **PASSOU** por reprodução independente. Ver §7 do resultado. Autoria do resultado permanece de Guilherme (§18); o agente apenas reproduziu e conferiu a rastreabilidade numérica (§43).

---

## 2026-07-17 — Exp04: Null grau-preservado REFUTA a predição do Exp03 — com reversão de sinal

**Frente:** Ponte Pascal-Clique-Aritmetica / H5
**Nível de rigor:** R1 (20 realizações, controle de convergência de mistura, ground truth interno)
**Hipótese:** H5b (`hipoteses/H5b_null_grau_preservado_beta.md`, registrada ANTES do experimento): o excesso de cliques do TCG_n é k-ádico — o null grau-preservado absorveria k=2,3 mas o excesso em k≥5 sobreviveria (razão >1, z>2).
**Implementação/Teste:** `codigo/exp04_null_grau_preservado.js` — double-edge swap (Maslov–Sneppen) com alvo de 20·m swaps ACEITOS, 20 realizações, n=30,40,50; sequência de graus verificada idêntica em todas as realizações; ground truth (K4, ω=π(n)+1) PASSOU.
**Arquivos:** `validacoes/exp04_null_grau_preservado_resultado.md` (+ `.json`)
**Resultado:** ❌ **REFUTADO — e no sentido OPOSTO ao previsto.** O null grau-preservado tem **MAIS** cliques que o TCG_n em todo k≥3, nas 3 escalas: razão total 0.454 (n=30), 0.273 (n=40), 0.168 (n=50) — caindo com n; por k, razão de ~0.95 (k=3) a <0.01 (k≥12), z até −24. Robustez: razão estável (~0.45–0.51) de 0.5m a 250m swaps aceitos — não é sub-mistura (§32).
**Status:** ❌ Não funcionou (critério de morte da H5b atingido) — mas o resultado negativo é informativo
**Motivo:** o excesso de cliques do Exp01/Exp02 vs G(n,p) é atribuível à **sequência de graus** do TCG_n (vértice 1 universal + hubs primos), não à restrição k-ádica. Condicionada aos graus, a coprimalidade **age como déficit**: o null empilha cliques livremente sobre interseções de hubs; a regra "no máximo 1 múltiplo por primo" proíbe parte dessas combinações.
**Deve repetir?** Não nesta forma. O rebaixamento previsto no Exp03 §5 e no critério de morte da H5b foi aplicado.
**Próximo passo:** reenquadrar — o objeto passa a ser o **déficit** δ_graus(k,n) = N_k(TCG)/⟨N_k(null)⟩ e sua escala com n; e derivar teoricamente por que a heurística iid do Exp03 erra o sinal aqui. A função de desvio δ(k,n) do Exp03 (vs produto de Euler) permanece válida e independente deste resultado.
**Transferência possível:** o protocolo "predição registrada antes + null grau-preservado + sonda de convergência de mistura" é reusável para os grafos de Paley (F-09).

### Anomalia Detectada (§35)

**Contexto:** teste da predição do Exp03 §5 com null grau-preservado.
**O que era esperado:** absorção em k=2,3 e sobrevivência do excesso em k≥5.
**O que foi observado:** reversão total — déficit monotônico em todo k≥3, crescendo com k e com n.
**Por que isso é estranho:** duas heurísticas razoáveis (hubs favorecem TCG; dependência positiva k-ádica favorece TCG) erraram simultaneamente o sinal.
**Possíveis explicações:** (1) bug — improvável: ground truth PASSOU, graus verificados, mistura sondada até 250m; (2) artefato de sub-mistura — descartado pela sonda de convergência; (3) fenômeno real — dado um conjunto de hubs, o grafo aleatório maximiza sobreposição de vizinhanças, enquanto a coprimalidade impõe exclusões ("1 por primo") que reduzem cliques abaixo do que os graus permitiriam.
**Nível:** Anomalia significativa (muda a interpretação do H5).

### Exploração Proativa (§34)

**Resultado obtido:** reversão de sinal — TCG_n é *pobre* em cliques dado seus graus.
**3 perguntas que ninguém fez:**

1. O déficit δ_graus(k,n) tem forma fechada? Candidato: razão entre o produto de Euler condicionado aos graus e a fórmula de cliques esperadas de um configuration model — se sim, o Exp03 e o Exp04 se unificam numa única teoria de dois condicionamentos.
2. (De outro domínio — física estatística:) o TCG_n visto como ensemble com vínculos ("1 por primo") é um gás com exclusão de volume: o null grau-preservado é o gás ideal com mesmos "potenciais químicos" (graus). O déficit é então uma **pressão de exclusão** — ela tem limite termodinâmico quando n→∞ com k/ω fixo?
3. A reversão inverte em algum k? Em k=2 a razão é exatamente 1 (graus fixam arestas); existe k crítico onde TCG passa de "igual" a "deficitário", e ele coincide com o k*(n) do Exp03?

**Conexão inesperada mais promissora:** pergunta 2 (pressão de exclusão) — porque transforma um resultado negativo num observável físico com escala mensurável.
**Por que pode ser real:** a restrição "≤1 múltiplo de p por clique" é formalmente idêntica a hard-core constraint em modelos de gás de rede; a literatura de independence polynomials em física estatística dá ferramentas prontas.
**Teste mínimo para verificar:** medir −ln δ_graus(k,n)/C(k,2) para n=30..80 e ver se colapsa numa curva única em k/k*(n) (custo: minutos, reusa o Exp04).
**Custo estimado:** baixo.

---

## 2026-07-17 — Exp05: Colapso de escala do déficit — INCONCLUSIVO pelo critério; δ(k,n) é quase invariante em n

**Frente:** Ponte Pascal-Clique-Aritmetica / H5
**Nível de rigor:** R1 (7 escalas n=30..60, 20 realizações do null por escala, critérios pré-registrados)
**Hipótese:** H5c (`hipoteses/H5c_pressao_exclusao_colapso_beta.md`, registrada ANTES): a pressão de exclusão P(k,n)=−ln δ_graus normalizada colapsaria numa curva única sob reescala k/ω(n) ou k/k*_δ(n).
**Implementação/Teste:** `codigo/exp05_pressao_exclusao.js` — mesmo null do Exp04; todas as 6 combinações {P1,P2}×{k, k/ω, k/k*} reportadas sem seleção; controles: ground truth PASSOU, graus preservados em 140 realizações, δ(2)=1 exato em todas.
**Arquivos:** `validacoes/exp05_pressao_exclusao_resultado.md` (+ `.json`)
**Resultado:** ⚠️ INCONCLUSIVO pelo critério (melhor: P1 vs k/k* com CV 0.067, mas redução 1.6× < 2×). **O achado real é outro:** a linha de base x=k já tinha CV 0.104 — **δ_graus(k,n) é aproximadamente invariante em n a k fixo** (δ(3)=0.938–0.952 nas 7 escalas; δ(5)=0.69–0.74). k*_δ(n)≈6.3–6.8 **sem tendência** enquanto ω cresce 11→18; k/ω **piora** o colapso (CV 0.238). Estrutura fina: salto não-monotônico de δ em k≥7 entre n=40→45 (δ(8): 0.270→0.357), coincidindo com a entrada dos primos 41,43.
**Status:** ⚠️ Inconclusivo (para a H5c como formulada) / 🔁 Promissor (para a reformulação δ_∞(k))
**Motivo:** a hipótese apostou em escala característica crescendo com n; os dados dizem que a escala não se move — o que sugere algo mais forte: limite pontual δ_∞(k) por nível k.
**Deve repetir?** Não nesta forma. A reformulação (existe lim_n δ_graus(k,n) = δ_∞(k)?) precisa de n>60, que exige amostragem ou método exato mais esperto — conecta com o DP por suporte primo já planejado.
**Próximo passo:** formular H5d (limite pontual δ_∞(k)) como hipótese registrada; caminho técnico: DP/amostragem para n=80..200 e teste de convergência por k fixo com correções na entrada de novos primos.
**Transferência possível:** se δ_∞(k) existir, é uma constante universal nova por nível k — candidata a derivação via produto de Euler condicionado aos graus; análoga em espírito às constantes de Mertens (O-05).

### Anomalia Detectada (§35)

**Contexto:** teste de colapso de escala do déficit δ_graus(k,n).
**O que era esperado:** curvas distintas por n que coincidem após reescala por ω(n) ou k*(n).
**O que foi observado:** as curvas já quase coincidem SEM reescala; k* é plano (~6.6±0.3) sobre ω=11..18; e há salto discreto de δ em k≥7 exatamente onde novos primos entram (n=40→45).
**Por que isso é estranho:** invariância em n sem reescala é mais forte que o colapso hipotetizado; e o salto discreto sugere que a "pressão de exclusão" é modulada pela chegada de primos — estrutura aritmética visível dentro do observável de graus.
**Possíveis explicações:** (1) bug — improvável (140 realizações, δ(2)=1 exato, ground truth); (2) faixa de n curta demais (60/30 = 2×) para ver deriva lenta tipo lnln n — plausível, não descartável; (3) fenômeno real — limite pontual δ_∞(k).
**Teste para distinguir:** estender a n≥120 (2 oitavas) — se δ(3) continuar em ~0.94, a deriva lenta fica improvável.
**Nível:** Anomalia significativa.

### Exploração Proativa (§34)

**Resultado obtido:** δ_graus(k,n) quase invariante em n; k* plano; salto na entrada de primos.
**3 perguntas que ninguém fez:**

1. δ_∞(3) ≈ 0.94 tem forma fechada? Candidato natural: razão entre triângulos esperados do TCG e do configuration model com graus φ-ponderados — é computável analiticamente e daria o primeiro valor exato da família δ_∞(k).
2. (De outro domínio — matrizes aleatórias/espectros:) o déficit invariante em n equivale a dizer que o espectro de adjacência do TCG_n e do seu null grau-preservado diferem por uma correção que não cresce com n. Os primeiros autovalores dos dois grafos convergem para a mesma lei? Se sim, o déficit é uma propriedade de "terceiro momento em diante".
3. O salto de δ(k≥7) na entrada de primos (40→45) se repete a cada novo primo? Se sim, δ(k,n) visto como função de π(n) (não de n) deve ser escada suavizada — e a "densidade de saltos" seria uma nova janela para π(n) via cliques.

**Conexão inesperada mais promissora:** pergunta 1 — porque um único valor exato δ_∞(3) transformaria a anomalia numa conjectura de forma fechada testável.
**Por que pode ser real:** triângulos são o menor k com déficit; contagens esperadas em configuration models têm fórmula conhecida (Newman); o lado TCG tem a densidade de triângulos coprimos com produto de Euler próprio (extensão direta do A_3 do Exp03).
**Teste mínimo para verificar:** computar analiticamente E[triângulos] do configuration model com a sequência de graus do TCG_n e comparar com N_3(TCG_n) exato para n=30..60 — sem Monte Carlo, custo minutos.
**Custo estimado:** baixo.

---

## 2026-07-17 — Exp06 + Exp06b: forma fechada de δ_∞(3) via configuration model é BECO SEM SAÍDA

**Frente:** Ponte Pascal-Clique-Aritmetica / H5
**Nível de rigor:** R1 (contagens exatas + null empírico 20 seeds + convergência analítica)
**Hipótese:** H5d (`hipoteses/H5d_deficit_limite_pontual_beta.md`, registrada ANTES): δ(3,n)=N_3(TCG)/E[T]_config tem forma fechada via configuration model e converge para δ_∞(3)≈0.94.
**Implementação/Teste:** `codigo/exp06_deficit_triangulos.js` (Newman esparso S³/48m³) e `codigo/exp06b_configmodel_denso.js` (Chung–Lu p=1−e^{−μ}, E[T]=⅙ tr P³). N_3 exato via bitset (ground truth: bate Exp03/05, versão fast==slow); null empírico = double-edge swap 20 seeds.
**Arquivos:** `validacoes/exp06_deficit_triangulos_resultado.md`, `validacoes/exp06b_configmodel_denso_resultado.md` (+ `.json`)
**Resultado:** ❌ Via analítica REFUTADA — os dois formulários de campo médio falham em **direções opostas**: Newman superconta E[T] (razão E/⟨null⟩ 1.01→1.08, subindo → δ deriva a 0.82); Chung–Lu subconta (razão ≈0.29 → δ→3.0). O empírico δ_emp(3,n)=N_3/⟨null⟩ fica **achatado em ~0.945** (n=30..60) — reconfirma o Exp05, mas nenhuma fórmula padrão o captura.
**Status:** ❌ Não funcionou (forma fechada) / ✅ Reconfirmou δ_emp(3)≈0.945 achatado (R1)
**Motivo:** o TCG tem densidade constante (→6/π²≈0.61), nunca esparso; e tem vértice universal (o 1) presente em quase todo triângulo. Probabilidades de aresta de campo médio ignoram as correlações impostas pelos graus exatos, que aqui dominam. Newman e Chung–Lu erram por assumir, respectivamente, esparsidade e independência.
**Deve repetir?** Não com fórmulas de campo médio. δ_∞(3) exige E[triângulos] sob graus EXATOS fixos (objeto combinatório difícil) ou extensão empírica por Monte Carlo (mais pontos, não forma fechada).
**Próximo passo:** decisão do Guilherme (ver Pedido de Intuição abaixo) — a recombinação de ferramentas padrão se esgotou.
**Transferência possível:** o par "Newman superconta / Chung–Lu subconta, empírico no meio" é um lembrete metodológico para F-09 (Paley): campo médio não substitui null grau-preservado exato em grafos densos.

### 🎯 Pedido de Intuição (§39)

**Onde estou:** o déficit de cliques do TCG vs seu null grau-preservado é robusto e, para triângulos, empiricamente δ(3,n)≈0.945 achatado em n=30..60. Quero uma forma fechada de δ_∞(3) (e da família δ_∞(k)), mas E[N_k] sob a sequência de graus EXATA de um grafo denso com vértice universal não tem fórmula padrão — as duas aproximações naturais (Newman, Chung–Lu) falham em direções opostas.
**Onde preciso chegar (ponto-alvo):** uma expressão para E[nº de triângulos] no ensemble de grafos simples com sequência de graus exatamente {d_i} do TCG_n, precisa a O(1/n) relativo (a densidade é O(1), então preciso do termo de ordem líder correto, não do limite esparso), computável em ≤O(n²).
**O que já tentei:** (1) Newman S³/48m³ — superconta (assume esparso); (2) Chung–Lu 1−e^{−d_i d_j/2m} — subconta (assume independência de arestas com prob. saturada). Ambos ignoram que o vértice 1 (grau n−1) participa de quase todo triângulo, criando correlações fortes.
**Por que não consigo avançar sozinho:** é conhecimento de domínio que talvez não exista em forma pronta — a expansão do E[T] do configuration model denso (ou do modelo de grafos com graus fixos) além do termo esparso, com correção de correlação de 2 pontos. É intuição matemática / referência, não recombinação.
**Formato da resposta que preciso:**
- [ ] Uma referência conhecida (E[subgrafos] em graphs with given degrees, regime denso — talvez van der Hofstad, ou trabalhos sobre "expected triangles in the configuration model" com correção de densidade)
- [ ] Uma decisão: perseguir forma fechada OU aceitar δ_∞(3)≈0.945 empírico (R1) e pivotar
**Restrições do ponto-alvo:** precisa reproduzir δ_emp≈0.945 (não 0.82 nem 3.0); não pode assumir esparsidade; validado pelo null por swap em n≤60.

### Exploração Proativa (§34)

**Resultado obtido:** campo médio falha; δ_emp(3)≈0.945 é o número robusto.
**3 perguntas que ninguém fez:**
1. Como o vértice 1 é universal, todo triângulo do TCG ou contém o 1 (e então é um par coprimo qualquer, contado por N_2−(arestas do 1)) ou não. Separar N_3 = N_3^{contém 1} + N_3^{sem 1} e fazer o mesmo no null — o déficit vive todo no termo "sem 1"? Isso isolaria a parte genuinamente k-ádica do artefato do cone.
2. (Teoria espectral:) E[T] = ⅙ tr(A³); o déficit é ⅙(tr A_TCG³ − ⟨tr A_null³⟩). Como tr A³ = Σλ³, o déficit é uma diferença de 3ºs momentos espectrais a graus (≈1º/2º momentos) fixos — existe uma desigualdade que force tr A³ menor para o grafo aritmético?
3. δ_emp(3)≈0.945 e A_3 (densidade de triplos coprimos) são ambos calculáveis; o déficit relativo 1−δ ≈ 0.055 tem alguma relação com Σ_p [algo]/p² (assinatura de "exclusão por primo")?
**Conexão mais promissora:** pergunta 1 (decomposição pelo vértice 1) — barata e pode transformar o problema num sobre {2..n} sem cone, onde campo médio talvez funcione.
**Por que pode ser real:** o cone do vértice 1 é exatamente o fator ×2 já isolado no Exp03; removê-lo do numerador e do denominador é legítimo e pode limpar o sinal.
**Teste mínimo:** recomputar N_3 e ⟨N_3(null)⟩ no subgrafo induzido por {2..n} (sem o vértice 1) e ver se δ muda — reusa Exp06 com n vértices menos o 1.
**Custo:** baixo.

---

## 2026-07-17 — Exp07: IMPASSE RESOLVIDO — universais exatos + β-model no core capturam o null; δ_∞(3) ≈ 0.929

**Frente:** Ponte Pascal-Clique-Aritmetica / H5
**Nível de rigor:** R2 (7 escalas de validação + 6 de convergência, dois métodos independentes concordando a ~1%, gates pré-registrados)
**Hipótese:** H5e (`hipoteses/H5e_beta_model_core_beta.md`, registrada ANTES): as duas causas do fracasso do campo médio (Exp06/06b) são removíveis — (i) vértices de grau n−1 ({1} ∪ primos p∈(n/2,n]) são universais em TODA realização, dando a decomposição EXATA T = C(u,3)+C(u,2)n_c+u·m_c+T_core; (ii) no core, o modelo beta p_ij = x_i x_j/(1+x_i x_j) (máxima entropia, saturação correta para denso) captura E[T_core].
**Implementação/Teste:** `codigo/exp07_beta_model_core.js` — peeling de universais + solver de ponto fixo (resid<1e−8) + ⅙ tr(P³); null empírico por swap (20 seeds) em n≤60; analítico até n=1600.
**Arquivos:** `validacoes/exp07_beta_model_core_resultado.md` (+ `.json`)
**Resultado:** ✅ **PASSOU em todos os gates.** (1) E[T]_β/⟨null⟩ ∈ [1.006,1.012], desvio DECRESCENTE (O(1/n) como previsto); (2) |δ_β−δ_emp| médio 0.008; (3) δ_β(3,n) converge: **δ_∞(3) ≈ 0.9293** (n=1600, última variação −0.0007); (4) decomposição exata conferida em 140/140 realizações do null; (5) bônus previsto: déficit do core δ_core_emp ≈ 0.83–0.85, mais forte que o total 0.945.
**Status:** ✅ Funcionou — 3ª tentativa analítica resolve o que Newman (→0.82) e Chung–Lu (→3.0) erravam em direções opostas
**Motivo:** o erro dos formulários anteriores era estrutural: universais exigem tratamento exato (não probabilístico) e o regime denso exige a saturação de máxima entropia. Corrigidos ambos, o grand-canônico aproxima o microcanônico a O(1/n).
**Deve repetir?** A validação central não. Pendências para R3: (a) verificar referências do β-model (Chatterjee–Diaconis–Sly 2011; Rinaldo et al. 2013 — citadas de memória); (b) reprodução por método independente (ex.: amostragem exata do ensemble microcanônico em 1 escala); (c) prova formal do limite.
**Próximo passo:** (1) derivar x_i assintótico (candidato: x_i função de φ(i)/i) para transformar o semi-analítico em forma fechada genuína de δ_∞(3); (2) estender a k=4; (3) preparar Proposta P-NNN quando atingir R3 (§41/§42 — nada entra no REGISTRY sem aprovação).
**Transferência possível:** o pipeline "peeling de universais + β-model + validação por swap" serve para qualquer grafo denso com hubs — diretamente aplicável a F-09 (Paley, que é regular — sem universais, β-model vira p constante) e a grafos de divisibilidade.

### Anomalia leve (§35)

δ_core_β ainda deriva para cima na parte analítica (0.839 → 0.888, +0.005 no último doubling): o déficit DO CORE não fechou convergência — quem estabiliza é o total (a fração determinística dos universais também cresce). Se δ_core → δ_∞(3) ou para limite próprio é pergunta aberta e barata de estender.

### Exploração Proativa (§34)

**Resultado obtido:** δ_∞(3) ≈ 0.929 via decomposição exata + β-model validado.
**3 perguntas que ninguém fez:**
1. Os x_i do solver têm estrutura aritmética? Predição forte: x_i deve ser função quase-multiplicativa de i (dependendo só do radical/φ(i)/i) — se plotar x_i vs φ(i)/i e colapsar numa curva, a forma fechada de δ_∞(3) está a um passo.
2. (Outro domínio — mecânica estatística:) 1−δ_∞(3) ≈ 0.071 é a "energia de correlação" de 3 pontos que o ensemble de graus não vê. Existe expansão em cumulantes: 1−δ_∞(k) ≈ Σ sobre primos de contribuições c_p(k)/p²? O Exp03 dá o lado TCG (A_k); o β-model dá o lado null; a diferença termo a termo por primo é computável truncando o produto.
3. No grafo de Paley (F-09), que é regular (sem universais, sem heterogeneidade de graus), o análogo de δ vale exatamente 1? Se sim, o déficit é assinatura exclusiva de grafos aritméticos HETEROGÊNEOS — um discriminante estrutural novo entre as duas famílias.
**Conexão mais promissora:** pergunta 1 — transforma R2 numérico em candidata a forma fechada.
**Teste mínimo:** scatter x_i vs φ(i)/i no core de n=800; medir dispersão do colapso. Custo: trivial (dados já no JSON).
**Custo:** baixo.

---

## 2026-07-17 — Exp08: δ_∞(3) reduz a integral 1D em φ(n)/n (colapso grafônico confirmado)

**Frente:** Ponte Pascal-Clique-Aritmetica / H5
**Nível de rigor:** R1 (3 escalas, ground truth contra Exp07, gates pré-registrados)
**Hipótese:** H5f (`hipoteses/H5f_colapso_grafonico_beta.md`, registrada ANTES): os multiplicadores x_i do β-model (Exp07) colapsam numa função ξ(g), g=φ(i)/i; se sim, δ_∞(3) vira integral 1D na distribuição de φ(n)/n.
**Implementação/Teste:** `codigo/exp08_colapso_grafonico.js` — φ(i)/i via crivo SPF; bins de g; CV intra-bin de x; recomputa E[T_core] com x colapsado ξ(g_i). Ground truth: δ_β recomputado bate Exp07 (0.9357/0.9304/0.9301).
**Arquivos:** `validacoes/exp08_colapso_grafonico_resultado.md` (+ `.json`)
**Resultado:** ✅ **PASSOU.** CV_x intra-bin mediano 0.04–0.05 (gate <0.10); E[T_core] colapso/atual = 1.002 (triângulos preservados); δ_colapso ≈ δ_β (dif <0.0014). **δ_∞(3) é funcional só da distribuição de φ(n)/n** (Schoenberg) via β-graphon — dimensional reduction de matriz n×n para integral 1D.
**Status:** ✅ Funcionou (colapso na mediana + preservação de triângulos)
**Motivo:** o grau do core é ~n·φ(i)/i, e o β-model determina x pelo grau; logo x≈ξ(g). O que preenche o resíduo é a dependência do grau no *radical* (via ⌊n/d⌋), não só em φ/i.
**Deve repetir?** Não. Ressalva: NÃO é forma fechada elementar — a distribuição de φ(n)/n é singular e o β-graphon é transcendental; δ_∞(3)=A_3/T_β é 1D mas provavelmente não elementar.
**Próximo passo:** (1) construir a integral-limite T_β(distribuição de φ(n)/n) e ver se estabiliza abaixo de n finito; (2) k=4; (3) pergunta 3 do Exp07: testar se o análogo δ em Paley (regular) vale exatamente 1, tornando o déficit um discriminante entre grafos aritméticos homogêneos e heterogêneos.
**Transferência possível:** o par (β-graphon + distribuição de φ/n) é a estrutura-limite de qualquer grafo denso induzido por coprimalidade; reusável em grafos de divisibilidade e em F-09.

### Anomalia (§35)

CV_x MÁXIMO cresce com n (0.47→0.58→0.70) nos bins de g baixo (muito compostos): φ(i)/i próximo mas radicais distintos → graus distintos → x distintos. ξ(g) é média condicional, não identidade pontual. Não afeta δ_∞(3) (vértices de grau baixo, poucos triângulos), mas é estrutura aritmética real no resíduo — candidata a estudo próprio.

---

## 2026-07-17 — Verificação de referências (§17) + Exp09: δ como DISCRIMINANTE — Paley tem δ=1, TCG tem δ<1

**Frente:** Ponte Pascal-Clique-Aritmetica / H5 + transferência para F-09 (Paley)
**Nível de rigor:** R1 forte (7 escalas, ground truth por fórmula exata, gates pré-registrados, contraste 436×)

**Parte 1 — Referências verificadas via web (destrava pendência do Exp07):**
- Chatterjee–Diaconis–Sly, "Random graphs with a given degree sequence", Ann. Appl. Probab. 21(4) 1400–1435 (2011), DOI 10.1214/10-AAP728 — CONFIRMADA; o abstract valida o uso exato (limite grafônico determina contagem de triângulos).
- Rinaldo–Petrović–Fienberg, "Maximum likelihood estimation in the β-model", Ann. Statist. 41(3) 1085–1110 (2013), DOI 10.1214/12-AOS1078 — CONFIRMADA.
- Tóth, Fibonacci Quarterly 40(1) 13–18 (2002), DOI 10.1080/00150517.2002.12428676 — CONFIRMADA (fecha o "conferir" do Exp03).
- Precedência de δ_∞(k) em grafos de coprimalidade: busca não encontrou trabalho anterior; não encontrar não prova originalidade (§17).

**Parte 2 — Exp09 (H5g, `hipoteses/H5g_paley_discriminante_beta.md`, registrada ANTES):**
**Hipótese:** o déficit nasce da interação aritmética×heterogeneidade de graus; em Paley (aritmético mas REGULAR), δ(3)≈1 com |δ−1| decrescente.
**Implementação:** `codigo/exp09_paley_discriminante.js` — P_q via resíduos quadráticos, q=29..389 (primos ≡1 mod 4), mesmo protocolo de swap dos Exp04–07, 20 seeds.
**Resultado:** ✅ **PASSOU com margem enorme.** δ_Paley = 0.9963 (q=29) → 1.0000±0.0007 (q≥53). Fórmula exata T=q(q−1)(q−5)/48 conferida nas 7 escalas. **Contraste 436×** vs déficit achatado do TCG (1−δ≈0.055). Bônus: E[T]_β/⟨null⟩ → 1 como O(1/q) — o β-model replica o padrão do Exp07 em família independente.
**Status:** ✅ Funcionou
**Motivo:** Paley é quasirandom (clássico); o conteúdo do lab é o contraste QUANTITATIVO sob protocolo idêntico — o déficit é assinatura de **heterogeneidade aritmética de graus**, não de aritmética em si.
**Deve repetir?** Não em k=3. Estender a k=4 nas duas famílias é o próximo degrau.
**Próximo passo:** claim composto "δ_∞(3): 0.929 (TCG) vs 1 (Paley) — déficit como discriminante" é candidato a Proposta quando atingir R3 (prova ou método independente); NADA injetado no REGISTRY (§41/§42).
**Transferência:** F-09 ganha uma estatística de auditoria calibrada: em Paley qualquer δ≠1 medido é sinal de bug ou estrutura nova.

### Exploração Proativa (§34)

**Resultado obtido:** δ discrimina famílias aritméticas homogêneas (=1) de heterogêneas (<1).
**3 perguntas que ninguém fez:**
1. Existe grafo aritmético de heterogeneidade INTERMEDIÁRIA (ex.: grafo de coprimalidade restrito a inteiros livres de quadrados, ou a um intervalo [n, 2n] — sem o 1 e sem primos pequenos) onde δ interpola continuamente entre 0.929 e 1? Um "dial de heterogeneidade" tornaria δ uma função, não um rótulo binário.
2. (Outro domínio — teoria de grupos:) o grafo de coprimalidade de um grupo (coprime graph of a group, literatura existente) tem δ próprio? Se grupos diferentes dão δ diferentes, δ vira invariante de grupos via grafos.
3. Em k=4, o contraste persiste com os MESMOS valores relativos (δ_TCG(4) < δ_TCG(3) < 1 = δ_Paley(4))? Se δ_TCG(k) decresce em k (como o Exp05 sugere: 0.94, 0.85, 0.73...), a família δ_∞(k) é uma "curva de pressão" completa e Paley fica em 1 para todo k.
**Conexão mais promissora:** pergunta 3 — fecha a família δ_∞(k) e é o degrau natural para a Proposta.
**Teste mínimo:** E[K₄]_β no core (soma de produtos de 6 p's sobre 4-uplas — O(n⁴) ingênuo, O(n³) via traços parciais) vs contagem exata de K₄, n≤60 empírico + analítico.
**Custo:** médio.

---

## 2026-07-20 — NOTA DE PROCESSO: gate de tautologia (AGENTS.md §44)

**Contexto:** a auditoria do arquivo `c7_paley_modular` (retratação R-13/P-016) revelou uma
classe de erro que este lab também pode sofrer, pois faz **ajustes/regressões** de quantidades
de grafos de Paley (déficit δ_∞(k), momentos do β-model, E[K₄] no core): uma "fórmula exata"
para uma quantidade **aritmética** que na verdade é polinômio puro na variável de escala —
válida para entradas sem sentido aritmético, logo vazia. Validação out-of-sample com erro zero
NÃO pega isso.

**Direção:** ao propor qualquer fórmula fechada para uma quantidade que dependa de `p`
(traços, símbolos de Legendre, contagens modulares em `P_p`), antes de promover a R2+:
avaliá-la em `p` **não-primo**; se continuar valendo, é identidade formal → R0. Ferramenta
pronta: `../sato_tate_vertical_cliques/validacoes/detector_tautologia_polinomial.js`.
(Quantidades puramente combinatórias como δ_∞(k) do β-model, que não pretendem codificar
aritmética de `F_p`, ficam fora do escopo do gate — o gate mira fórmulas que **alegam**
conteúdo aritmético.)
