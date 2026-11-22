---
id: RES-T-286
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-286
ator: cientifico-T286-s1
criado_em: 2026-11-22
atualizado_em: 2026-11-22
---

# RES-T-286 — Multinomiais squarefree são Θ(N) para D fixo e K = 2; expoente da densidade D−1

**Estado de execução: `passou`.** O critério de morte pré-registrado (falha irreparável na redução ao binomial; Teorema 2, 6 ou 7 não valer com a uniformidade usada; contagem/N crescer sem limite nas escalas medidas) **não disparou nesta execução** (§5). Rigor: R2 — prova condicional a três teoremas publicados cujas **provas não foram lidas**, mais conferência computacional exata. `passou` não é teorema aceito nem claim confirmado: o mérito é do `revisor-critico`. Os teoremas são de Andrew Granville e Olivier Ramaré (1996); a dedução e a hipótese de aplicá-los a multinomiais são registro do pedido de Guilherme Farias Lima (OP-974/OP-977). Nenhuma originalidade é reivindicada: a precedência do caso multinomial **não foi buscada a fundo** (vão de literatura).

## 1. Enunciado

Para D ≥ 2 fixo, seja

A(D,2,N) = #{x ∈ ℕ^D : x₁+…+x_D ≤ N e (Σxᵢ)!/∏xᵢ! é squarefree}.

**Proposição (condicional a G–R 1996, Teoremas 2, 6, 7).** A(D,2,N) = Θ(N). Logo a densidade A(D,2,N)/C(N+D,D) = Θ(N^−(D−1)). (`C(N+D,D)` é o número de pontos do simplexo, regenerável como `vol(D,N)` em `contagem-k-free.js`. A é contagem absoluta; a densidade é razão.)

## 2. Fonte e profundidade de leitura (AGENTS §2.11)

Granville, Ramaré, *Explicit bounds on exponential sums and the scarcity of squarefree binomial coefficients*, Mathematika 43 (1996) 73–107, cópia do autor em `http://www.dms.umontreal.ca/~andrew/PDF/ramare.pdf`.

- Teoremas 2, 6, 7 e Corolário 1: `[LIDO — enunciados, pp. 2–4; provas não lidas]`, **igual ao marcador da nota do lab**. Na etapa 1 o executor reabriu as pp. 2–4 do PDF (cópia local da sessão, com autorização do orquestrador da tarefa, depois do congelamento) e conferiu visualmente os quatro enunciados contra a transcrição da nota: **sem divergência**. Essa releitura é do enunciado, não da prova, e não eleva a profundidade.
- Fora do que foi lido: as provas dos Teoremas 2, 6 e 7. A nota relata que um revisor exploratório leu as pp. 15–21 e 23–25 sem achar erro `[relato dele, não reproduzido aqui]`.
- `SHA-256` do PDF citado pela nota: `2fc57e71c90e5246a661464b82a3bd7e33514660e3cf1bb0d6bdadb2ff3fad63` (não recalculado pelo executor: o PDF está fora do bundle).

Enunciados usados, como lidos:

- **T2** (p. 2): existe τ₁ > 0 tal que, para n suficientemente grande, C(n,k) squarefree implica k ou n−k < exp(τ₁ (log n)^{2/3} (log log n)^{1/3}) =: L(n).
- **T6** (pp. 3–4): para todo inteiro k ≥ 1, os n com C(n,k) squarefree têm densidade assintótica c_k, com 0 < c_k = exp(−{α+o(1)}√k / log k), α ≈ 1,825108; e, se N > exp(500 α √k), o número de n ≤ N com C(n,k) squarefree é, **uniformemente**, c_k N (1 + O(1/(k log N))).
- **T7** (p. 4): para todo τ₅ > 0 existe τ₆ > 0 tal que, para N suficientemente grande, há ≪ N^{1−τ₆/log log N} pares (n,k) com τ₅ log²N < k ≤ n − τ₅ log²N, N/2 ≤ n ≤ N, e C(n,k) squarefree.
- **Cor. 1** (p. 4): ~ τ₇ N binomiais squarefree com 0 ≤ k < n ≤ N, τ₇ = 2 Σ_{k≥0} c_k ≈ 10,66. (O fator 2 com k < n e k = 0 incluído parece deslize de impressão; não altera a ordem de grandeza, e esta prova não depende do valor de τ₇.)

## 3. Prova, passo a passo

Seja r = D−1, n = Σxᵢ.

**Passo 1 — cota inferior (elementar, sem o artigo).** Todo vetor com uma só parte não nula, x = n·eᵢ, tem multinomial 1, squarefree. São D·N vetores com 1 ≤ n ≤ N, mais o vetor nulo: A(D,K,N) ≥ DN+1 para todo K. Em particular A(D,2,N) = Ω(N).

**Passo 2 — redução ao binomial (elementar, sem o artigo).** Dado x com multinomial squarefree, tome i com xᵢ máximo e k := maior das outras partes (a segunda maior, contando multiplicidade). Então xᵢ ≥ k e xᵢ + k ≤ n, logo k ≤ n/2. O multinomial é C(n,k) · M′ com M′ inteiro (escolha primeiro o conjunto da parte de tamanho k), então C(n,k) divide o multinomial e é squarefree. Dados (n,k): há ≤ D escolhas da posição do máximo, ≤ r da posição da parte igual a k, ≤ (k+1)^{r−1} para as r−1 partes restantes (todas ≤ k), e o máximo fica determinado por n. Logo

A(D,2,N) ≤ D·r · Σ_{n ≤ N} Σ_{0 ≤ k ≤ n/2, C(n,k) squarefree} (k+1)^{r−1}.  (★)

Conferido por contagem independente, não só relido (§4, linhas V3 e V4): zero vetores violam "C(n,k₂) squarefree" em D=3, N=120 (4643 vetores) e D=4, N=40 (2175 vetores), e (★) vale nos dois (cotas 35388 e 49656).

**Passo 3 — blocos diádicos.** Fixe 0 < τ₅ < 1/(500α)². Parta n ∈ (M/2, M] com M = 2^j. Os n ≤ n₀ (constante) contribuem O(1) vetores, para n₀ fixo.

**Passo 3a — k pequeno, k ≤ τ₅ log²M (usa T6).** Então √k ≤ √τ₅ log M, de modo que exp(500α√k) ≤ M^{500α√τ₅} < M, com expoente < 1: para M grande, M > exp(500α√k). T6 (uniforme) dá, para cada k ≥ 1, #{n ≤ M : C(n,k) squarefree} ≤ C₀ c_k M, com C₀ absoluto (basta contar n ≤ M, que contém o bloco). Para k = 0, C(n,0) = 1 e há ≤ M valores de n. Contribuição do bloco: ≤ D r · C₀ M · Σ_k c_k (k+1)^{r−1}. A série converge: c_k = exp(−(α+o(1))√k/log k) e √k/log k cresce mais rápido que qualquer múltiplo de log(k+1), então c_k (k+1)^{r−1} é majorado por uma série convergente. Bloco: O(M).

**Passo 3b — k grande, τ₅ log²M < k ≤ n/2 (usa T7 e T2).** O intervalo k ≤ n/2 está dentro de k ≤ n − τ₅ log²M para n > M/2 e M grande. T7 (com N = M, τ₅ dado, τ₆ = τ₆(τ₅)) dá ≪ M^{1−τ₆/log log M} pares (n,k). Para cada par, T2 dá k < L(M) (L é crescente e k = min(k, n−k)), então o fator (k+1)^{r−1} é ≤ (L(M)+1)^{r−1}. Como log L(M) / log M = τ₁ (log log M)^{1/3}/(log M)^{1/3} e (log log M) · log L(M)/log M → 0, vale L(M)^{r−1} ≤ M^{τ₆/(2 log log M)} para M grande. Bloco: O(M^{1−τ₆/(2 log log M)}) = o(M).

**Passo 4 — soma dos blocos.** Os blocos M = 2, 4, …, até cobrir N: Σ O(M) em progressão geométrica dá O(N); Σ o(M) dá o(N). Logo A(D,2,N) = O(N). Com o Passo 1, A(D,2,N) = Θ(N).

**Passo 5 — densidade.** C(N+D,D) = (N^D/D!)(1+O(1/N)), então A/C(N+D,D) = Θ(N^{−(D−1)}). Fim.

Passos × teorema:

| passo | usa | de G–R 1996 |
|---|---|---|
| 1, 2, 4, 5 | aritmética elementar | nenhum |
| 3a | T6, na forma uniforme em k e N > exp(500α√k) | Teorema 6 |
| 3b, contagem de pares por bloco | T7 | Teorema 7 |
| 3b, cota de k | T2 | Teorema 2 |

As constantes de T2 (τ₁), T6 (o(1) em c_k) e T7 (τ₆) não são explícitas no enunciado lido: a prova dá o **expoente**, e não um N₀ efetivo.

## 4. Números, comando e quantidade

Comandos a partir de `research/tarefas/T-286/bundle/arquivos/research/labs/crivagem-kummer-altas-dimensoes/`. Node v26.7.0, execução serial. As saídas ficam em `outbox/tabelas/`. Tempo de parede (informativo, não é base de custo): G1 22,3 s e G2 2,9 s; estado da máquina e razão CPU/parede não medidos.

| id | comando | arquivo | resultado |
|---|---|---|---|
| G1 | `node experimentos/contagem-k-free.js` | `tabelas/contagem-k-free.saida.txt` | `sha256` `2617b986…ecd9d` = `alvo_sha256` do sidecar congelado (bytes idênticos) |
| G2 | `node experimentos/lema-e-constante.js` | `tabelas/lema-e-constante.saida.txt` | `sha256` `e0ff65d6…6911b` = `alvo_sha256` do sidecar congelado (bytes idênticos) |
| V | `node outbox/codigo/verificacao-independente.js` | `tabelas/verificacao-independente.saida.txt` | abaixo; **não importa** o contador do lab |
| S | `node outbox/codigo/inclinacao-pre-assintotica.js <bundle>/.../experimentos/contagem-k-free.js` | `tabelas/inclinacao-pre-assintotica.saida.txt` | §5, A3 |

Valores citados pela nota, conferidos contra a saída regenerada (todos **batem**; nenhuma divergência):

| valor | quantidade exata | script | nota | regenerado |
|---|---|---|---|---|
| controle força bruta | casos D∈{2..5} × K∈{2,3,4} com contagem rápida = força bruta | G1 | 12/12 | `iguais=12/12` |
| 4 valores legados D=3, K=2 | A(3,2,N)/C(N+3,3) em %, N=10, 40, 80, 120 | G1 | 41,61 / 7,43 / 3,10 / 1,53 | 41,6084 / 7,4305 / 3,1007 / 1,5343 |
| beta_local D=2 K=2, N=16000 | log₂ da razão de densidades A/C(N+D,D) entre N/2 e N | G1 | 1,025 | 1,025 |
| D=3 K=2, N=8000 | idem | G1 | 2,014 | 2,014 |
| D=4 K=2, N=4000 | idem | G1 | 2,956 | 2,956 |
| D=5 K=2, N=1000 | idem | G1 | 4,069 | 4,069 |
| D=2 K=3, N=8000 | idem | G1 | 0,769 | 0,769 |
| D=2 K=4, N=4000 | idem | G1 | 0,589 | 0,589 |
| D=3 K=3, N=2000 | idem | G1 | 1,791 | 1,791 |
| D=4 K=3, N=1000 | idem | G1 | 2,806 | 2,806 |
| lema: testes / falhas / mutante | contagens do teste do lema da janela | G2 | 12600 / 0 / 116 | 12600 / 0 / 116 |
| m=1, W=10⁸: soma dos tetos | soma sobre primos dos tetos do lema (razão, passa de 1 em p=11) | G2 | 1,628 (p=11) | 1,628 (p=11) |
| m=1 fração livre medida | fração de n squarefree na janela (razão) | G2 | 0,6079 | 0,6079 |
| τ₇ do artigo, soma até k=1500 | 2·Σ c_k pelo produto local | G2 | 10,6647 (artigo 10,66) | 10,6647 |

Verificação independente (V; `tabelas/verificacao-independente.saida.txt`):

| id | quantidade | resultado |
|---|---|---|
| V1 | C(4343,2081) é squarefree? (maior k de n ≤ 16000 reportado por G1 para K=2, D=2: 2081, em n=4343) | `true` (Legendre direto, primos ≤ n) |
| V2 | A(2,2,2000), contagem direta de pares (n,k), 0 ≤ k ≤ n ≤ 2000, com C(n,k) squarefree | 21998, igual ao 21998 de G1 |
| V3 | D=3, N=120: A, violações da redução, cota (★), A ≥ DN+1 | A=4643; 0 violações; cota 35388; ambas as desigualdades `true` |
| V4 | D=4, N=40: idem | A=2175; 0 violações; cota 49656; ambas `true` |

Contagem/N, K=2 (G1; A é contagem absoluta, dividida por N, não por C(N+D,D)):

| D | N (quatro escalas) | contagem/N |
|---|---|---|
| 2 | 2000, 4000, 8000, 16000 | 10,999; 11,079; 10,994; 10,806 |
| 3 | 1000, 2000, 4000, 8000 | 43,538; 40,575; 41,347; 40,911 |
| 4 | 500, 1000, 2000, 4000 | 119,566; 112,059; 103,913; 106,851 |
| 5 | 125, 250, 500, 1000 | 203,808; 257,084; 252,782; 237,331 |

Para D=2, o valor 10,806 em N=16000 está a 1,3 % do 10,6647 do Corolário 1 (relação aproximada: o corolário conta com k < n e a contagem do lab inclui k = n; não é identidade, ver §2).

## 5. Critério de morte, anomalias e controles

**Critério de morte, por cláusula.**

1. *Falha irreparável na redução ao binomial:* não achada. Prova releída (Passo 2) e testada em duas contagens independentes (V3, V4): 0 violações.
2. *Teorema 2, 6 ou 7 não valer com a uniformidade usada:* o enunciado lido de T6 diz "uniformly" e N > exp(500α√k) (p. 4); T7 e T2 são usados sem uniformidade além do que o enunciado traz. **Não refutado**, mas a leitura de "uniformly" como uniforme em k é a do executor, a partir do enunciado, sem as provas (B1).
3. *Contagem exata dividida por N crescer sem limite (K=2):* **não** cresceu em D=2, 3, 4. Em D=5, o ponto N=125 (203,8) está abaixo dos dois seguintes e o último passo cai de 252,8 para 237,3: a série não estabilizou, e não decide nem a favor nem contra. Para K=3 e K=4 (D=2: 76,7 → 125,6; D=3: 380,9 → 654,9) a razão **cresce** nas escalas medidas; isso **não é o escopo** desta tarefa (K=2) e não dispara a cláusula, mas a nota já avisa que K ≥ 3 não estabilizou.

**Anomalias (§7 do papel), reportadas antes de interpretar.**

- A1. beta_local D=4, K=2 chega a 3,102 (N=2000) e 3,079 (N=1000), acima de D−1 = 3; D=5 chega a 4,069, acima de 4. Esperado: valores em torno de D−1. Observado: excesso de cerca de 3 % a 4 %. Distingue-se de bug pelo controle 12/12 e por V2 (reprodução independente de uma contagem); a contagem/N também oscila (D=4: 119,6 → 103,9 → 106,9), compatível com flutuação em torno de uma constante, mas isso **não** prova que convirja.
- A2. O maior k com C(n,k) squarefree e k ≤ n/2 reportado por G1 é 2081 em n=4343 (K=2), muito acima de log²n ≈ 70. T2 vale só para n suficientemente grande, sem N₀ explícito, e V1 confirma `true` por Legendre direto. É escala pequena, não contraexemplo ao Teorema 2.
- A3. O "1,44" de C-073 **não** foi reproduzido exatamente: ajuste OLS log–log da densidade A(3,2,N)/C(N+3,3) em N = 10, 20, …, 120 (S) dá inclinação 1,3591, não 1,44; na janela do lab, N = 500, 1000, 2000, 4000, dá 2,0552. O script que gerou 1,44 (`25_densidade_nula_3d.py`) **não está no bundle**, então a janela usada em C-073 não é conhecida aqui. O padrão (inclinação menor em N pequeno, ≈ 2 depois) é o esperado se 1,44 for pré-assintótico, e fica como leitura, não como diagnóstico do script legado.

**Controles aplicados.** Ground truth: G1 imprime 12/12 contra força bruta e 4 valores legados na própria saída (§3 do papel). Estatística candidata em modelo nulo: a tarefa não propõe estatística nova (é teorema condicional), portanto não se aplica. Sem semente (programas determinísticos).

## 6. Proposta de nota de escopo (só proposta; C-073 e C-094 não foram editados)

Sob a condição de que a Proposição da §1 passe a barra (`AGENTS.md` §2.5):

**C-073** (D=3, 12 escalas N=10…120, hoje `confirmado_no_escopo`, R3): *"O enunciado O(N^−1.44) permanece verdadeiro como **cota superior assintótica** para N grande, mas 1,44 não é o expoente da densidade: ela é Θ(N^−2) para D=3 (RES-T-286, condicional a Granville–Ramaré 1996, Teoremas 2, 6, 7), e 1,44 é inclinação de ajuste em escala pré-assintótica (N ≤ 120). A confirmação no escopo (12 escalas) não muda."* O dossiê não declara a leitura "converge a 1,44"; ela vem de `P-008`, citada pela nota do lab e fora do bundle.

**C-094** (D=2, hoje `apoiado_parcialmente`, R2, "fit empírico sem forma fechada"): *"O expoente assintótico da densidade de binomiais squarefree no triângulo n ≤ N é 1, e não 0,415: pelo Corolário 1 de Granville–Ramaré 1996, o número de binomiais squarefree até N é ~ τ₇ N, com τ₇ ≈ 10,66, e o triângulo tem ~N²/2 elementos. O 0,415 é cota válida, não expoente assintótico. A auditoria P-012 já o tratava como fit R2."* **Ressalva a conferir:** a definição de "densidade" em `19_squarefree_binomial_density.py` não está no bundle; a leitura como contagem no triângulo é hipótese do executor.

Nenhuma das duas notas altera o status epistêmico dos dossiês por si só: quem decide é o revisor-integrador.

## 7. Buracos abertos

- **B1.** As provas de T2, T6 e T7 não foram lidas; a leitura de "uniformemente" em T6 (constante absoluta em k, com N > exp(500α√k)) é do enunciado. A prova de T2 é a menos conferida (nota). Se T6 for uniforme só numa subfaixa de k, o Passo 3a precisa ser refeito.
- **B2.** Constantes ineficazes: não há N₀ efetivo; a prova dá o expoente, não uma cota numérica utilizável em N ≤ 8000.
- **B3.** K ≥ 3: **não estendido** (fora do escopo, OP-978). Os beta_local de K = 3, 4 (0,589 a 2,806) não estabilizaram e **não sustentam** β = D−1.
- **B4.** Precedência: busca por "multinomial squarefree" ou "squarefree multinomial coefficients" **não** foi feita nesta tarefa (fora do bundle). Nenhuma originalidade é afirmada.
- **B5.** O mapeamento de "1,44" e "0,415" aos casos D=3 e D=2 depende dos scripts legados (`25_densidade_nula_3d.py`, `19_squarefree_binomial_density.py`), que não estão no bundle.
- **B6.** G1 e G2 foram regenerados e conferidos byte a byte por `sha256` contra o sidecar, mas o sidecar foi escrito junto com a nota (não é fonte independente do script).

## 8. Transferência

A estrutura abstrata (reduzir uma contagem de multi-índices ao maior não-máximo e a um binomial, e controlar o binomial por um teorema de escassez) **se aplica a outra frente?** `sim`: às frentes de K-livre em dimensão alta do mesmo lab (K ≥ 3, OP-978), onde faltaria o análogo de T2; e a contagens de coeficientes multinomiais com outra propriedade de divisibilidade, se houver teorema de densidade para o binômio correspondente. Custo de testar: baixo para conferir computacionalmente (G1 já roda K=3,4), alto para provar (falta teorema). Risco de falsa analogia: alto para K ≥ 3, onde as contagens medidas ainda crescem.

## 9. Etapa 0 e limites do bundle

Bundle congelado em `research/tarefas/T-286/bundle/` (`totalBytes` 567789, `bundleId` `bundle:53a8b07e-5c61-4f83-8370-632048ca8a5b`), com a nota, os dois scripts, os dois sidecars, OP-977, `lab.md` e os dossiês C-073/C-094. **As duas saídas `.saida.txt` não puderam entrar:** a porta de montagem recusa dado sem `id` sob `research/` (erro `CONTEXT_UNRESOLVED`); foram para `Exclusões` com o `sha256` de referência vindo do sidecar congelado, e o executor regenerou e comparou (G1, G2: idênticas). Também fora do bundle: o PDF de G–R 1996 (consultado nas pp. 2–4, ver §2), `25_densidade_nula_3d.py` e `19_squarefree_binomial_density.py`.
