---
id: IPR-N-007
tipo_documento: estudo.registro_execucao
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
> - **origem legada:** `obsidian/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-007-teto-de-literatura-do-denominador-arestas-proibidas.md`
> - **digest da origem:** `8bca63653627c824…`
> - **o original declara:** *"Validade: 3 ciclos (Artigo 6.4 — depois disso, virar proposta ou arquivar)"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `resultado_computacional`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `referencia_primaria`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# N-007. A extensão de arestas proibidas (Larkin–McKay–Tian, arXiv:2510.24276) **não cobre** o regime do `TCG_n` — e não cobre por um motivo diferente do de 2021, declarado pelos próprios autores

Briefing de origem: B-008 (`pesquisa/lab/briefings/B-008-teto-de-literatura-do-denominador-e-braco-longo-condicional.md`)
Executada em: 2026-08-01
Validade: 3 ciclos (Artigo 6.4 — depois disso, virar proposta ou arquivar)

Fonte primária lida nesta nota, e é a única: **John Larkin, Brendan D. McKay, Fang Tian,
"Subgraphs in random graphs with specified degrees and forbidden edges", arXiv:2510.24276v1,
submetido 28/out/2025, 35 páginas, math.CO.** Lido pela versão HTML oficial do arXiv
(`https://arxiv.org/html/2510.24276v1`, gerada por LaTeXML em 28/out/2025 — mesma versão v1 do
PDF). **[LIDO]** = abstract, §1, §2.1, §3, §4 (Definições 4.1, Lema 4.2, Teorema 4.3, Corolário
4.4, Teorema 4.5, Corolário 4.6), §5 (Definições 5.1/5.2), §8 (Exemplos 1–5) e lista de
referências, no original. As seções de prova (§6, §7) **não** foram lidas — não são necessárias
para a pergunta e registro que não as li.

**Custo desta nota: ZERO de computação.** Nenhum script foi escrito, nenhum script foi rodado,
nenhuma faixa de dados foi tocada. Todos os números do `TCG_n` que aparecem aqui são **citados
de nota anterior**, não medidos aqui (§43 — cada um nomeia sua origem).

---

> **VEREDICTO DO ITEM 0, no topo como o briefing exige: NÃO COBRE.**
>
> E o motivo é mais forte do que o esperado: **não é preciso comparar a condição do artigo com o
> `TCG_n` para saber que não cobre — os próprios autores declaram a exclusão por escrito.**
> §2.1 ("Previous Work"), sobre McKay [12] e Liebenau–Wormald [7]:
> *"Their results cover dense degree sequences which our theorems do not cover, while our results
> allow some vertex degrees to differ substantially from the average degree."*
> O `TCG_n` é **denso** (densidade 0,6220–0,6368 nas 4 escalas, `N-006` §5.1). O artigo se
> posiciona explicitamente **fora** desse regime.
>
> **E há uma correção factual à premissa do briefing, que registro antes de tudo:** o
> arXiv:2510.24276 **não é uma extensão do arXiv:1801.09813** (Greenhill–Isaev–McKay, *CPC* 30
> (2021) 460–497, o artigo da condição (1.2) já fechado negativo pelo `OP-037`). O artigo de 2021
> **não aparece na lista de referências** do arXiv:2510.24276. O que ele estende está no próprio
> abstract: *"Our work extends the results of Gao and Ohapkin (2023) and McKay (1981, 2010)"* —
> a linhagem **esparsa/de switchings**, não a linhagem densa da condição (1.2). **A pergunta do
> briefing ("essa extensão relaxa a (1.2)?") tem como resposta literal: ela não é uma extensão
> da (1.2), e o vão do `OP-037` continua exatamente onde estava.**
>
> **Item 0.4 (a pergunta mais perigosa do briefing): NÃO.** O artigo **não** dá em nenhum ponto
> a razão `N_k(grafo real)/⟨N_k(null de configuração)⟩`. O objeto dele, declarado em §1, é
> `P(X ⊆ G)` e `P(Y ∩ G = ∅)` para `G` **sorteado** com sequência de graus dada — isto é, só o
> **denominador**, e nem sequer na forma de contagem esperada de `K_k`. Não há `δ_k` publicado
> neste artigo. Os cinco exemplos da §8 são todos probabilidades de um subgrafo fixo; nenhum
> compara contra grafo observado.

---

## Faixas de dados tocadas (contaminadas)

**NENHUMA. Zero faixa contaminada, zero faixa limpa consumida.** Este briefing era leitura de
literatura mais redação; não houve medição.

Os números do `TCG_n` citados adiante vêm, **sem remedição**, de:

| número | valor | origem exata |
|---|---|---|
| `m(TCG_n)` | 277 / 489 / 773 / 1 101 | `N-006` §2.3 (tabela do `GT3`), n=30/40/50/60 |
| `densidade(TCG_n)` | 0,6368 / 0,6269 / 0,6310 / 0,6220 | `N-006` §5.1 (idêntico a `N-005` §3.1) |
| `grauMedio(TCG_n)` | 18,47 / 24,45 / 30,92 / 36,70 | `N-006` §5.1 (idêntico a `N-005` §3.1) |
| `grauMax(TCG_n)` | 29 / 39 / 49 / 59 (= `n−1`) | `N-006` §5.1 (idêntico a `N-005` §3.1) |
| `cvGraus(TCG_n)` | 0,389127 / 0,384339 / 0,389188 / 0,393753 | `N-006` §5.1 (idêntico a `N-005` §3.1) |
| `nUniversais(TCG_n)` | 5 / 5 / 7 / 8 | `N-006` §2.5 (`GT5`) e §5.1 |
| `(grauMax−grauMedio)/n` | 0,351 / 0,364 / 0,362 / 0,372 | `OP-037` (via `L-002`/`N-003`), citado em `estado.md` — **não remedido aqui** |
| teto `n^{−1/2+ε}` da condição (1.2) | 0,183 / 0,158 / 0,141 / 0,129 | `OP-037`, citado em `estado.md` — **não remedido aqui** |

**Não reli o arXiv:1801.09813** — o `OP-037` já o fechou por medida e o briefing proíbe o
re-trabalho (Artigo 5.4 / `LT-008`). As duas últimas linhas da tabela são **citação**, não
verificação.

**NÃO tocado, deliberadamente** (lista de proibição do briefing, conferida item a item): `INT`/
`COMP` com `n ∈ {80,100,120}` (**o holdout — segue intacto, e esta nota não o abre**); `INT`/
`COMP` com `n ∈ 62..79`; `COMP[61,122]`; `TCG` com `n > 60`; qualquer grafo de Paley; as famílias
`K(P,2)`/`K(P,3)`; o regime `NS_ANALYTIC` do `exp07`. **Nada disso foi lido, aberto ou medido.**

---

## Observações numéricas

### 1. A condição do artigo novo, verbatim e com localização

O artigo **não** enuncia condição do tipo `‖Δ‖_∞ ≤ n^{1/2+ε}` em lugar nenhum. Ele substitui a
ideia de "desvio em relação ao grau médio" por uma **função de soma de graus**, e é essa a
diferença de arquitetura.

**Definição 3.1 (§3, "Lazy Degree Sum Function")**, verbatim:

> *"Let `d = (d_{w_i})_{i=1}^n` be a degree sequence on `W = {w_1,…,w_n}` and `A ⊊ W`. […] the
> lazy degree sum function […] is given by `L^A(d,k) := Σ_{j=1}^k d_{i_j}`."*

isto é, `D(k)` é **a soma dos `k` maiores graus** da sequência (`D` é a extensão linear por
partes de `L`, Definição 3.2). E, §2 ("Notation and Definitions"), verbatim:

> *"If `X ⊆ K_n` […] we define `∂X` as the set of vertices belonging to at least one edge of `X`.
> If `A ∩ ∂X ≠ ∅`, then define `Δ_{∂X}(g) := max{g_u | u ∈ A ∩ ∂X}`."*

**A condição principal é o Corolário 4.4 (§4.2, "Multiple Edges — Simplified")**, verbatim:

> *"Let `G ∼ 𝒢_d(∅,L)` with `X ∩ L = ∅`. Let `ρ : ℕ → (0,1)` be any function bounded away from
> 1. […]
> **(A)** If as `k → ∞`, `D(Δ_{∂X}(d+l)) ≤ ρ(k)·(m(G) − m(X))`, then
> `P(X ⊆ G) ≤ Π(X)·{1+o(1), if m(X)·ρ(k) = o(1); O(1), if m(X)·ρ(k) = O(1)}`.
> **(B)** If as `k → ∞`, `D(γ(d,l,d,x)+2) ≤ ρ(k)·(m(G) − m(X))`, then `P(X ⊆ G) ≥ Π(X)·{…}`."*

com `Π(X) := ∏_{j∈W} [d_j]_{x_j} / (2^{m(X)} [m(G)]_{m(X)})`.

A condição sobre **arestas proibidas** (`L`, com sequência de graus `l`) entra **dentro do mesmo
`D(·)`**: é o argumento `Δ_{∂X}(d + l)`, ou seja `L` só entra pela sua contribuição de grau nos
vértices que `X` toca. É por isso que o abstract pode dizer *"the graph `L` is permitted to
contain many edges (we provide an example where `L` is a spanning `r`-regular subgraph with
`r = o(n)`)"* — e o Exemplo 2 da §8 é exatamente esse caso.

**Onde está o relaxamento real, e ele é preciso:** a melhoria sobre Gao–Ohapkin é trocar `Δ(d)`
(grau máximo **do grafo inteiro**) por `Δ_{∂X}(d)` (grau máximo **restrito aos vértices que `X`
toca**). O Exemplo 1 da §8 diz isso com todas as letras, verbatim:

> *"Notice that the same result can not be obtained using [2, Corollary 5] as
> `D(Δ(d)) = Θ(m(G))`."*

**É exatamente esta a frase que decide a pergunta do briefing.** O artigo tolera `Δ(d) = Θ(n)`
**apenas** enquanto `D(Δ_{∂X}(d))` continuar `o(m(G))` — ou seja, enquanto os vértices de grau
linear **não forem tocados por `X`**. É a leitura literal do abstract: *"a few vertices of linear
degree are permitted provided that the subgraph `X` does not have an edge incident with them."*

**Isto é estritamente mais fraco que a (1.2) de 2021? Em uma direção sim, na direção que importa
para este lab, NÃO.** Sim, porque não exige near-regularidade: o Exemplo 1 da §8 roda com um
vértice de grau `⌊n/10⌋` (linear), que a (1.2) proibiria. Não, porque a folga é **local a `∂X`**
e é comprada com **esparsidade global**: no mesmo Exemplo 1, `m(G) = Θ(n ln n)` — grafo
**esparso** — e `X` é um triângulo entre vértices de grau `⌊√n⌋`. O artigo **não** relaxa a
condição na direção "tolerar `‖Δ‖_∞ = Θ(n)` **com todos os graus lineares**"; ele a relaxa na
direção "tolerar **poucos** graus lineares, **desde que `X` fique longe deles**".

### 2. Número contra número, contra o que o lab já mediu do `TCG_n`

**Declaração de escopo antes das contas (§43, LT-010):** as três contas abaixo são **aritmética
de checagem de hipótese de teorema**, feitas com números **já publicados** em `N-005`/`N-006` e
com as desigualdades elementares que a própria Definição 3.1 do artigo garante. **Não são
medição nova, não são ajuste de curva** contra `k`, `n`, densidade ou `cvGraus` (LT-007), e cada
célula é declarada separadamente. Onde escrevo `k`, é a ordem da clique `K_k` do lab, e onde o
artigo escreve `k` (o índice assintótico de `ρ(k)`), digo "índice assintótico" para não confundir.

**Checagem (a) — a que não tem escapatória: `X` contendo um vértice universal.**
O denominador de `δ_k` é `⟨N_k⟩`, uma soma sobre **todas** as `C(n,k)` colocações de `K_k`,
inclusive as que contêm os vértices universais — e o `TCG_n` tem `nUniversais` = **5 / 5 / 7 / 8**
em n=30/40/50/60 (`N-006` §2.5). Para qualquer `X` que toque um universal, `Δ_{∂X}(d) = n−1`, e
então `D(n−1) = 2m(G) − d_min ≥ 2m(G) − grauMedio` (pois `d_min ≤ grauMedio`). Com `L = ∅`
(`l = 0`) e `k = 3` (`m(X) = 3`):

| n | `2m(G)` | `D(n−1) ≥` | `m(G) − m(X)` | **razão `D(Δ_{∂X}(d))/(m(G)−m(X))` ≥** | teto exigido |
|---:|---:|---:|---:|---:|---|
| 30 | 554 | 535,53 | 274 | **1,9545** | `ρ(k) < 1`, e `o(1)` para o `1+o(1)` |
| 40 | 978 | 953,55 | 486 | **1,9620** | idem |
| 50 | 1 546 | 1 515,08 | 770 | **1,9676** | idem |
| 60 | 2 202 | 2 165,30 | 1 098 | **1,9720** | idem |

**A razão medida é ≥ 1,95 contra um teto de 1, e é NÃO DECRESCENTE nas quatro escalas**
(1,9545 → 1,9620 → 1,9676 → 1,9720). Em `k = 4` e `k = 5` ela é **maior** ainda, porque `m(X)`
cresce e o denominador `m(G) − m(X)` encolhe (`k=5`, n=60: 2 165,30/1 091 = **1,9847**).
**A hipótese do Corolário 4.4(A) é violada por um fator ≈ 2, e não melhora com a escala.**

**Estrutura idêntica à do `OP-037`, e registro a coincidência sem explorá-la:** lá, a violação
era `0,351–0,372` **não decrescente** contra um teto `0,183–0,129` que decresce; aqui, é
`1,9545–1,9720` **não decrescente** contra um teto `< 1` que teria de ir a zero. **São duas
condições diferentes, de dois artigos diferentes, violadas pelo mesmo objeto, nas mesmas quatro
escalas.**

**Checagem (b) — o melhor caso possível, para não me acusarem de escolher o `X` pior.**
Suponha `X` colocado nos `k` vértices de **menor** grau do `TCG_n` (a colocação mais favorável à
hipótese). Como `D(x)` é a soma dos `x` maiores graus, vale sempre
`D(x) ≥ (x/n)·2m(G)`, logo

`D(Δ_{∂X}(d))/(m(G)−m(X)) ≥ (2·Δ_{∂X}(d)/n)·(m(G)/(m(G)−m(X)))`.

Usando o **menor** dos dois valores de `grauMin` que as notas do lab reportam (ver "Achado não
previsto" — as duas notas discordam, e adoto aqui o valor que **mais favorece** a cobertura),
`grauMin = 7/9/11/13`, com `k = 3`:

| n | `2·grauMin/n` | correção `m/(m−3)` | **razão ≥** |
|---:|---:|---:|---:|
| 30 | 0,46667 | 1,01095 | **0,4718** |
| 40 | 0,45000 | 1,00617 | **0,4528** |
| 50 | 0,44000 | 1,00390 | **0,4417** |
| 60 | 0,43333 | 1,00273 | **0,4345** |

Com o outro valor reportado (`grauMin = 8/10/14/16`) as razões sobem para **0,5392 / 0,5031 /
0,5622 / 0,5348**. **Sob as duas leituras a conclusão é a mesma:** mesmo na colocação mais
favorável de `K_3` em todo o `TCG_n`, a razão fica em **Θ(1)** — entre 0,43 e 0,56 — quando o
Corolário 4.4 exige `ρ(k) = o(1)` para dar `1+o(1)` (porque `m(X) = 3` é constante, logo
`m(X)·ρ(k) = o(1) ⟺ ρ(k) = o(1)`). **Não há colocação de `K_k` no `TCG_n` que satisfaça a
hipótese.** A razão é estrutural: no `TCG_n` **todo** vértice tem grau `Θ(n)` — `grauMedio/n` =
0,6157 / 0,6113 / 0,6184 / 0,6117 (`N-006` §5.1, dividido por `n`) — e portanto **não existe o
"canto esparso" onde o artigo pede que `X` viva**.

**Checagem (c) — a heterogeneidade, que era a pergunta literal do briefing.**
`cvGraus(TCG_n)` = **0,389127 / 0,384339 / 0,389188 / 0,393753** (`N-006` §5.1) e
`(grauMax−grauMedio)/n` = **0,351 / 0,364 / 0,362 / 0,372** (`OP-037`). **Estes números não são
o que barra o artigo novo, e é preciso dizer isso com todas as letras: o Corolário 4.4 não tem
condição sobre dispersão de graus.** Se o `TCG_n` fosse **esparso** com a mesma dispersão, o
artigo poderia cobri-lo. O que barra é a conjunção **densidade `Θ(n²)` arestas + todos os graus
`Θ(n)`**, que faz `D(Δ_{∂X}) = Θ(m(G))` para toda colocação de `X`. **Ou seja: o `TCG_n` cai no
vão entre os dois artigos — é heterogêneo demais para a (1.2) de 2021 e denso demais para o
Corolário 4.4 de 2025.**

### 3. Registro do veredicto na forma pedida pelo item 0.3

**"NÃO COBRE"**, e por **três vias independentes**, em ordem de força:

1. **Declaração dos autores** (§2.1, "Previous Work", verbatim): *"Their results cover dense
   degree sequences which our theorems do not cover"*. Repetido no caso bipartido, duas vezes:
   *"This theorem can be applied to dense degree sequences where our theorems do not apply"* e
   *"their results also apply in the dense cases where our theorems do not"* (§2.1, sobre
   Greenhill–McKay [3] e Liebenau–Wormald [6]).
2. **Aritmética contra a hipótese do Corolário 4.4** (§4.2), checagens (a) e (b) acima: razão
   ≥ 1,95 no caso que o `⟨N_k⟩` obriga a incluir; ≥ 0,43 no melhor caso concebível; teto `o(1)`.
3. **Linhagem**: o artigo não cita arXiv:1801.09813 e declara estender Gao–Ohapkin (2023) e
   McKay (1981, 2010) — **não é a extensão da (1.2) que o briefing supunha existir.**

**Não é "parcialmente, sob a condição X".** Registro por completude a única forma sob a qual o
artigo tocaria este lab, e ela **não** é o `TCG_n`: se algum dia o lab medir `δ_k` num grafo de
coprimalidade **esparso** (por exemplo restrito a um subconjunto com poucos coprimos por
vértice), o Corolário 4.4 passaria a valer para colocações de `K_k` fora dos poucos vértices de
grau linear. **Nenhum objeto atual do lab está nesse regime**, e não proponho criar um.

### 4. Ausências registradas (§17 — não achar não prova originalidade)

- **Zero** ocorrências de qualquer razão do tipo `N_k(real)/⟨N_k(null)⟩` no artigo. O objeto é
  `P(X ⊆ G)`, declarado em §1; a §8 tem cinco exemplos e nenhum deles compara contra grafo
  observado.
- **Zero** ocorrências de `coprime`, `coprimality` ou grafo de disjunção no artigo.
- **Zero** referências ao arXiv:1801.09813 / *CPC* 30 (2021) na lista de 13 referências.
- **Ausência que NÃO consegui fechar e declaro como tal:** não busquei sistematicamente outras
  extensões posteriores à (1.2). O briefing pedia **um** artigo e eu li **um**; o que apareceu
  além disso está na seção "Achado não previsto" e **não** foi transformado em conclusão.

---

## O que parece estrutura

1. **O vão bibliográfico do denominador está agora confirmado por dois artigos, não por um, e
   por mecanismos diferentes.** Greenhill–Isaev–McKay 2021 exclui o `TCG_n` por
   **heterogeneidade** (condição (1.2), `‖Δ‖_∞ ≤ n^{1/2+ε}`, violada por `Θ(n)` — `OP-037`);
   Larkin–McKay–Tian 2025 exclui o `TCG_n` por **densidade** (`D(Δ_{∂X}) = Θ(m(G))` para toda
   colocação, §4.2 + §2.1). **As duas exclusões são por razões distintas, o que torna o vão mais
   robusto do que uma única condição não satisfeita.**
2. **A quantidade que decide a cobertura é `D(Δ_{∂X}(d))/(m(G)−m(X))`, e ela é ≥ 1,95 no
   `TCG_n` em 4/4 escalas, não decrescente.** É um número, não uma impressão, e vem de dados já
   publicados do lab mais a Definição 3.1 do artigo.
3. **O `OP-037` não precisa ser reaberto nem corrigido.** A conclusão dele continua exata; esta
   nota **acrescenta** um segundo artigo à mesma ausência, e **não** re-mede nada dele
   (Artigo 5.4 / `LT-008` respeitados).

## O que parece ruído ou transiente

1. **A premissa "arXiv:2510.24276 é uma extensão da (1.2)"** — que veio do `L-005` (`N-006`
   §7b, marcado **[FICHA]**, ou seja ficha bibliográfica sem leitura de conteúdo) e foi
   transportada para `estado.md` e para o `B-008`. **Era inferência de título, não de conteúdo.**
   O `L-005` está correto naquilo que declarou ter feito (ficha, não leitura); o transporte para
   "extensão da (1.2)" foi acrescentado depois. **Registro a correção sem culpa e sem
   retrabalho: o marcador [FICHA] funcionou exatamente como deveria — sinalizou que aquele item
   ainda não estava lido.**
2. **A dispersão de graus (`cvGraus` ≈ 0,39) como suposta barreira ao artigo novo.** Ela **não
   é** a barreira aqui (§ "Observações numéricas", checagem (c)). Não é um resultado do lab, é
   uma expectativa do briefing que a leitura não confirmou.

---

## Recomendação

**PROPOR — no sentido restrito do passo 3b do `protocolo.md`, e não como proposta formal.**

**O próximo passo é PRÉ-PARECER sobre o esboço anexo abaixo, não mais exploração
computacional.** Escrevo com todas as letras, como o briefing exige.

**Por que não "descartar":** o item 0 fechou **"não cobre"**, que é a bifurcação que **mantém**
o teto aberto. O denominador de `δ_k` — `⟨N_k(null grau-preservado)⟩` para um grafo denso com
todos os graus `Θ(n)` e `cvGraus ≈ 0,39` — continua **sem cobertura publicada conhecida**, agora
com dois artigos que o excluem por mecanismos diferentes.

**Por que não "explorar mais":** o plano do dono ("DECISÃO DE ESCOPO", `estado.md`, 30/jul) fixa
a ordem (1) extensão bibliográfica → (2) pré-parecer → (3) conserto ou arquivamento, e o passo 1
está cumprido nesta nota. **Nenhuma computação nova é recomendada, e nenhuma foi feita.** O braço
longo do `F` (`500·`/`2 500·`) que a `N-006` §10 dimensionou continua **retirado** e eu não o
reintroduzo.

**Ressalva que o diretor precisa julgar ANTES de despachar o pré-parecer, e ela é minha, não do
briefing:** o achado não previsto abaixo (arXiv:2508.18731) é um terceiro candidato de literatura
para o denominador, mais recente que os dois, cujo abstract reivindica **exatamente** a conjunção
que os outros dois excluem. Se ele cobrir, o esboço anexo perde o objeto e o pré-parecer terá
sido gasto. **Não decidi isso — o protocolo obriga o diretor seguinte a endereçar o achado por
escrito, e este é o lugar onde ele aparece.** Custo de fechar a dúvida: um abstract e um
enunciado de teorema, zero computação, exatamente como este item 0.

---

### ESBOÇO DE 1 PÁGINA PARA `IPR-P-002` (item 1 — material de entrada do pré-parecer)

> **Isto é um esboço, não uma proposta.** Não tem bloco `criterios` legível por máquina, não
> consome tentativa do Artigo 6.3, não foi para `propostas/fila.md`. Todos os números abaixo são
> **citados** de `N-005`/`N-006`; **nada foi medido para escrevê-lo**.

**(1) Tese.** *Em escalas do `TCG_n` nunca medidas por esta linha, a posição do `TCG_n` em
relação aos três ensembles de incidência é **ordenada** pela quantidade de estrutura que o
ensemble restaura, com a ordem `z(R) > z(M) > z(F)` e sinal positivo, em todas as células.*
A tese **não** é "o `TCG_n` está fora de `F`" — esse desfecho não ocorreu e não vou fingir que
ocorreu. A tese é a **ordenação**, que é o que o lab de fato mediu e o que a `LT-015` pede.

**(2) Quantidade medida.** `zTriagem_k = (δ_k(TCG_n) − ⟨δ_k(ensemble)⟩)/σ_ensemble`, por célula
`(escala, k)`, **nunca agregada** (LT-010), com `δ_k = N_k/⟨N_k(null de swap grau-preservado)⟩`,
baseline pela **média** e mediana/assimetria emitidas ao lado (LT-011).

**(3) Base já medida, e é o que a proposta prediz que se repete** (`N-006` §5.4, 12/12 células,
alvo `20·`, n ∈ {30,40,50,60}):

| n | k | `z(R)` | `z(M)` | `z(F)` | ordem |
|---:|---:|---:|---:|---:|---|
| 30 | 3 / 4 / 5 | +3,212 / +3,529 / +3,801 | +1,952 / +2,197 / +2,416 | +0,845 / +1,007 / +1,145 | R > M > F |
| 40 | 3 / 4 / 5 | +2,159 / +2,496 / +3,004 | +1,822 / +2,240 / +2,656 | +1,257 / +1,408 / +1,539 | R > M > F |
| 50 | 3 / 4 / 5 | +3,102 / +3,560 / +4,295 | +2,384 / +2,639 / +2,861 | +1,286 / +1,388 / +1,476 | R > M > F |
| 60 | 3 / 4 / 5 | +3,096 / +3,373 / +3,818 | +1,567 / +1,846 / +2,162 | +0,826 / +0,960 / +1,115 | R > M > F |

Faixas de referência para pré-registro, **por ensemble e sem agregar `k`**: `z(R)` ∈ [+2,159;
+4,295] (`N-005` §3.2, 12/12 células, `tcgDentroDaFaixa_k = false` em 12/12); `z(M)` ∈ [+1,567;
+2,861] com `false` em 10/12 (`N-006` §5.3); `z(F)` ∈ [+0,826; +1,539] com `true` em 12/12
(`N-005` §4.3 / `N-006` §5.4).

**(4) Faixa limpa disponível — declarada e NÃO tocada.** O holdout `INT`/`COMP` com
`n ∈ {80,100,120}` está **intacto desde 28/jul** e continua intacto depois desta nota; o `TCG_n`
com `n > 60` **nunca** foi medido por esta linha. **Menciono que existem; não abri nenhum dos
dois e a proposta é quem deve pedir autorização para um deles.** O custo por escala é a única
coisa que já se sabe, por extrapolação declarada de dois pontos na `N-006` §10 (não é lei, é
dimensionamento).

**(5) Nulo previsto — dois distintos no sentido do Artigo 3.2 (diferem no que preservam).**
(i) **swap grau-preservado do grafo de disjunção** (Maslov–Sneppen microcanônico): preserva a
sequência de graus do `TCG_n`, vértice a vértice; (ii) **swap bipartido das duas margens de
`B(n)`** (o ensemble `R`): preserva `ω(i)` linha a linha e `⌊n/p⌋` coluna a coluna, e **não**
preserva a sequência de graus do grafo resultante (`N-005` §3.1: `cvGraus` cai de 0,384–0,394
para 0,349–0,359, `nUniversais` de 5–8 para 2,15–2,75). **São nulos distintos por medida, não por
rótulo.** O **β canônico não entra** — `estado.md` já declarou que ele não conta como segundo
nulo.

**(6) O que a proposta NÃO pode afirmar, listado antes de ser escrita.** Que o resíduo é
"aritmética" sem qualificador (proibição do `B-006`, ativa por medida); que o resíduo é a
viabilidade de produto (atribuição **parcial** — o `cvGraus` do `M` cobre metade do caminho,
`N-006` §5.2); qualquer decomposição percentual entre exclusão e heterogeneidade; e que os
ensembles `F`/`M` amostram o conjunto restrito (amostram **uma componente alcançável a partir de
`B(n)`** — `N-006` §7a, e a `LT-016` diz que uma restrição arrasta várias invariantes juntas,
que foi exatamente o que aconteceu com o `M`).

**(7) Teto de recompensa, declarado no próprio esboço (Artigo 5.3).** Numerador de `δ_k` =
Tóth 2002, produto de Euler `A_k`, já citado no código do lab; método = swap de margens fixas,
Ryser 1957; 1ª ordem = Erdős–Kac 1940. **O único conteúdo possível é o resíduo de 2ª ordem no
denominador mais a atribuição dele** — e o denominador continua sem cobertura publicada
(`OP-037` + esta nota).

**(8) As três perguntas que quero que o pré-parecer responda** (ele só responde "seria
devolvida? por quê?" e "qual o menor conserto?"): (i) trocar o alvo de "`F` fora" para
"ordenação `z(R) > z(M) > z(F)`" é legítimo, ou é mover o gol depois do chute? (ii) o drift
monotônico do `F` (`−2,730` a `−1,563` erros-padrão da média, 4/6 células, `N-006` §4.2) mata a
proposta sozinho? (iii) a ausência de garantia de irredutibilidade sob restrição de padrão de
linha (`N-006` §7a) mata a proposta sozinha?

---

## Achado não previsto (OBRIGATÓRIO — responda mesmo que seja "nenhum")

**Dois. Números e citações, sem interpretação e sem redirecionar o ciclo.**

**(A) Um terceiro candidato de literatura para o denominador, mais recente que os dois já
avaliados, apareceu na lista de referências do artigo lido.** Referência **[4]** de
arXiv:2510.24276, citada em §2.1 ("Previous Work") com a frase verbatim:

> *"Isaev and McKay [4] provided a formula for the number of factors with given degrees in a
> specified dense graph, allowing a very wide degree variation."*

A referência é: **Mikhail Isaev e Brendan D. McKay, "Asymptotic enumeration of graph factors by
cumulant expansion", preprint, arXiv:2508.18731, submetido 26/ago/2025.** Abstract, verbatim:

> *"Let `G` be a dense graph with good expansion properties and not too close to being bipartite.
> Let `d` be a graphical degree sequence. Under very weak conditions, we find the number of
> subgraphs of `G` with degree sequence `d` to arbitrary precision. The average degree can be any
> power of `n` and the variation in degrees can be very large."*

**Onde aparece:** §2.1 do arXiv:2510.24276 (referência [4] da lista) e
`https://arxiv.org/abs/2508.18731`. **Este artigo não é examinado pelo `OP-037`, não aparece em
`L-001`…`L-005`, e não é o objeto do `B-008`.** Não li o enunciado do teorema dele, não medi nada
contra ele, e **não** declaro se cobre ou não cobre o `TCG_n`. Registro o número e a citação, e
paro aqui.

**(B) Discrepância numérica entre duas notas aceitas do lab, no mesmo objeto e nas mesmas quatro
escalas.** `grauMin(TCG_n)` em n = 30/40/50/60:

- **`N-005` §3.1** (tabela do portão de comparabilidade): **8 / 10 / 14 / 16**
- **`N-006` §5.1** (tabela do portão de comparabilidade): **7 / 9 / 11 / 13**

Mesma quantidade, mesmo objeto, mesmas escalas, valores diferentes em 4/4. As demais colunas das
duas tabelas (`m`, `densidade`, `grauMedio`, `grauMax`, `cvGraus`, `nUniversais`, `cvOmega`,
`radicalMaximo`) **coincidem em todas as casas**. Notei ao escolher qual valor usar na checagem
(b) da §"Observações numéricas" — e **contornei usando o valor que mais favorece a cobertura, de
modo que a conclusão desta nota não depende de qual dos dois está certo**. Não investiguei a
causa, não rodei nada, não corrigi nenhuma das duas notas.

---

## Desfecho

**ARQUIVADA em 2026-08-03.** Esta nota foi absorvida pelo desfecho C da
`N-008`. O terceiro candidato bibliografico foi examinado e nao cobre o regime
do `TCG_n`; o vao teorico da `OP-037` permanece aberto, mas deixou de sustentar
esta linha porque o residuo medido nao discrimina o objeto no alvo convergido.
Nao virou proposta e nao houve promocao.
