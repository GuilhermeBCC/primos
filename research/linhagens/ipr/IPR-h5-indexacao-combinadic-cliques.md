---
id: IPR-h5-indexacao-combinadic-cliques
tipo_documento: investigacao.hipoteses
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5_indexacao_combinadic_cliques.md`
> - **digest da origem:** `5af7c48bc3397569…`
> - **o original declara:** *"Status: PROMISSOR"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `hipotese_experimental`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: exp01_clique_index_space.js, exp02_tcg_vs_random_20seeds.js

---
# H5 — Indexação Combinadic de Cliques e o Espaço de Endereços Válidos

## Autor

Guilherme Farias Lima

## Status

Hipótese | R0 → R1

## Nível de Rigor

R1 (identidade verificável + investigação computacional)

## Resumo

Todo clique em um grafo G de n vértices pode receber um endereço inteiro único via sistema numérico combinatório (combinadic). Para K_n, todos os 2^n endereços são válidos. Para grafos não-completos, o conjunto S de endereços válidos é um subconjunto próprio de {0,...,2^n-1} cuja estrutura codifica propriedades do grafo.

## Problema

Dado um grafo G de n vértices, como indexar seus cliques de forma bijetiva e o que a estrutura do espaço de índices válidos revela sobre G?

## Hipótese Central

Se G é um grafo de n vértices, então o conjunto S_k de índices combinadic válidos para k-cliques (onde S_k ⊂ {0,...,C(n,k)-1}) codifica informação estrutural sobre G. A densidade d_k = |S_k| / C(n,k) decresce monotonicamente com k para grafos "esparsos", e a distribuição de gaps em S_k tem estrutura não-trivial para grafos aritméticos (coprimalidade, Paley).

## Definições

**Sistema combinadic (Lehmer, 1964):** Bijeção entre k-subconjuntos de {1,...,n} e inteiros {0,...,C(n,k)-1} definida por:

index(S) = Σ_{i} Σ_{j=0}^{s_i - s_{i-1} - 2} C(n - s_{i-1} - j - 1, k - i - 1)

onde S = {s_0, s_1, ..., s_{k-1}} é o subconjunto ordenado.

**Perfil de densidade:** Para um grafo G de n vértices, o perfil de densidade é a sequência:

d(G) = (d_0, d_1, d_2, ..., d_ω)

onde d_k = |S_k| / C(n,k) e ω = número de clique de G.

- Para K_n: d_k = 1 para todo k (todos os endereços válidos)
- Para grafo vazio K̄_n: d_0 = d_1 = 1, d_k = 0 para k ≥ 2

**Grafo de coprimalidade TCG_n:** Vértices {1,...,n}, aresta entre u e v sse gcd(u,v) = 1.
- Clique máxima = {1} ∪ {primos ≤ n}
- ω(TCG_n) = π(n) + 1
- d_k para TCG_n codifica quantos subconjuntos de k números mutuamente coprimos existem

## Predições

1. O perfil d(TCG_n) deve refletir a distribuição dos primos — a queda de d_k com k deve ser mais lenta que para grafos aleatórios com mesma densidade de arestas.
2. A distribuição de gaps em S_k para TCG_n deve ter estrutura (não ser uniforme), refletindo a regularidade aritmética dos primos.
3. Para grafos de Paley P_p, o perfil d_k deve ter simetria refletindo a natureza dos resíduos quadráticos.

## Critério de Sucesso

A hipótese será apoiada se:
- d_k de TCG_n difere significativamente (>2σ) de grafos aleatórios G(n, p_edge) com mesma densidade
- A distribuição de gaps mostra estrutura detectável (entropia < entropia uniforme)

## Critério de Fracasso

A hipótese será enfraquecida se:
- d_k de TCG_n é indistinguível de grafos aleatórios para n > 30
- Gaps são uniformemente distribuídos (sem estrutura aritmética)

## Validação Computacional

- Arquivo: `exp01_clique_index_space.js`
- Comando: `node exp01_clique_index_space.js`
- Resultado: R1 inicial em n=10,15,20,25 com 5 seeds; sinal positivo, mas subamostrado.
- Status: PROMISSOR
- Limite da validação: n ≤ 30 (enumeração exaustiva de cliques)

### Exp02 - Controle com 20 seeds

- Arquivo: `codigo/exp02_tcg_vs_random_20seeds.js`
- Resultado: `validacoes/exp02_tcg_vs_random_20seeds_resultado.md`
- Comando: `node codigo/exp02_tcg_vs_random_20seeds.js`
- Entrada: n=10,15,20,25,30,35,40; 20 seeds por escala.
- Resultado obtido: 5/7 escalas com zTotal > 2; ground truth PASSOU para K4 e omega(TCG_n)=pi(n)+1 em casos pequenos.
- Status: PASSOU como resultado experimental R2.
- Limite da validação: o modelo nulo G(n,p_edge) preserva densidade de arestas, mas não preserva sequência de graus; portanto o excesso de cliques ainda pode ser parcialmente explicado por heterogeneidade de graus.

## Originalidade

- O sistema combinadic é conhecido (Lehmer, 1964)
- A aplicação a cliques em grafos é standard em algoritmos de enumeração
- A análise do espaço de índices válidos como codificação estrutural de grafos, e especificamente para grafos aritméticos (coprimalidade), é a contribuição de Guilherme
- Verificação de precedência: não foi encontrada referência específica para análise do espaço combinadic de cliques em grafos de coprimalidade

## Limitações

- Enumeração de cliques é NP-hard em geral; viável apenas para n pequeno
- Para grafos de coprimalidade, n ≤ 30 é computável; n > 50 requer heurísticas

## Relação com Outras Frentes

- **sato_tate_vertical_cliques/exploratorio_c6**: indexação de cliques em grafos de Paley
- **sato_tate_vertical_cliques**: distribuição vertical de cliques
- **H3 (Polinômio de clique = Binômio)**: C(G,x) = Σ |S_k| x^k é o polinômio de clique; |S_k| é o tamanho do espaço válido no nível k

## Próximos Testes

1. Comparar TCG_n contra modelo nulo que preserve a sequência de graus.
2. Computar S_k para TCG_n com n = 45, 50 se a enumeração exata permanecer viável.
3. Analisar distribuição de gaps e entropia
4. Computar para grafos de Paley P_p com p = 13, 17, 29, 37

## Referências

- Lehmer, D.H. (1964). "The machine tools of combinatorics." Applied Combinatorial Mathematics.
- Tout, A., Dabboucy, A. & Howalla, K. (1982). Grafo de coprimalidade.
- Knuth, D.E. *The Art of Computer Programming*, Vol. 4A. Combinatorial Algorithms.
