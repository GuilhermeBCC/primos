# B-004. Heterogeneidade ou exclusão? A célula vazia do `D-001`, e o segundo null que o TCG não tem

Emitido em: 2026-07-28 (ciclo do diretor)
Executor: Sonnet
Entregável: nota `N-003` em `pesquisa/lab/notas/`
Origem: nota `N-002` (B-003), recomendação "explorar mais, com o alvo mudado"

> **O ramo Paley está rebaixado por decisão deste ciclo.** O item 2 da `N-002`
> achou o corolário que o `B-003` procurava: `δ_k(P_q) → 1` para todo `k` fixo é
> consequência conhecida de quasialeatoriedade (Chung–Graham–Wilson `P1(l)` +
> Teorema 4.10 de Alon), e o denominador tem assintótica conhecida na faixa em
> que `P_q` cai (Greenhill–Isaev–McKay 2021). A pergunta que a `N-001` queria
> pré-registrar como `IPR-P-001` passou a ser **validação numérica da literatura**
> (Artigo 5.3). A `IPR-P-001` foi **retirada** — ver `propostas/fila.md`.
> **Este briefing ataca o único ramo que a literatura não alcança: o TCG.**

---

## Declaração de consulta ao brain (pré-condição — `AGENTS.md` §1, protocolo)

Consultados neste ciclo: `brain/.research/STATE.md`, `brain/.research/RETRACTIONS.md`
(R-01…R-13) e `brain/REGISTRY.md`, este último por **termos técnicos exatos** e não
só por tema (LT-008). Termos novos buscados neste ciclo, porque os objetos deste
briefing são novos: `[n,2n]`, `intervalo`, `Bertrand`, `d-regular`,
`grafo aleatório`, `circulante`, `configuration model`, `livres de quadrados`,
`squarefree`, `grau-preservado`, `β-model`, `graphon`, `Greenhill`.

| ID | status | relação com este briefing |
|---|---|---|
| `C-100`, `C-101`, `C-105` | ✅ CONFIRMADOS | espectro do **grafo de coprimalidade** (`λ₁/N → 0.67846226`, energia `6/π²`, gap `0.60902335`). **Mesmo grafo, observável diferente** (espectro, não contagem de clique nem razão contra null). Adjacentes, não sobrepostos. São o precedente mais próximo do objeto deste briefing e devem ser citados como tal se a nota falar do TCG como objeto |
| `C-074`, `C-075` | ✅ CONFIRMADOS | fórmulas fechadas `c₄(P_p)` (Jacobi) e `c₅(P_p)` (Frobenius de curvas de Legendre), 147 primos cada. Entram aqui **só** como oráculo de ground truth (§30) se alguma escala Paley for recontada. **Nunca** reportar `N₄(P_q)`/`N₅(P_q)` como achado deste lab |
| `C-073`, `C-090`, `C-092`, `C-094` | ✅/🟡 | claims sobre **densidade squarefree** (trinomiais, binomiais, crivo). São densidades aritméticas, **não grafos** — não cobrem "grafo de coprimalidade restrito a livres de quadrados" (candidato do `D-002`). Registrados aqui para que um ciclo futuro não os confunda com precedente |
| `C-076`…`C-083` | ✅ CONFIRMADOS | fronteira F-09, cliques em Paley. Nenhum trata de razão contra null |
| R-01…R-13 | retratações | **nenhuma toca** coprimalidade, swap grau-preservado, β-model, ensembles regulares aleatórios ou `δ_k`. R-13 é do lab `STV` sobre `c₅(Γ)`/`c₇` — objeto diferente |

**Ausências registradas (§17 — não achar não prova originalidade):** o `REGISTRY`
**não contém** nenhuma ocorrência de grafo de coprimalidade **restrito a um
intervalo** `[n,2n]`, de **ensemble circulante regular aleatório**, nem da razão
`δ_k = N_k/⟨N_k(null)⟩` sob qualquer notação. A busca por `2n]`, `intervalo [`,
`Bertrand`, `d-regular`, `configuration model` e `grafo aleat` retornou **zero**
linhas.

---

## Pergunta aberta

O lab tem uma leitura publicável — *"o déficit `δ` é assinatura de heterogeneidade
aritmética de graus, não de aritmética"* (Exp09) — e a `N-002` acabou de mostrar
que ela é frágil de dois modos diferentes:

1. **O contraste que a sustenta desaba com a ordem do observável e chega a se
   inverter:** 436× (k=3) → 4,6× (k=4) → **1,9×** (k=5), e **0,79×** em q=101,
   onde o déficit do Paley fica **maior** que o do TCG. Se `δ_k` fosse um detector
   de heterogeneidade de graus, ele deixou de detectar em k=5.
2. **O suporte empírico continua sendo dois pontos de uma tabela 2×2 com duas
   células vazias** — o `D-001` de `pesquisa/direcoes.md`, registrado em 26/jul e
   nunca executado:

   | | heterogêneo | regular |
   |---|---|---|
   | **com exclusão dura** | TCG — `δ₃ = 0,929` | *(célula vazia)* |
   | **sem exclusão dura** | *(célula vazia)* | Paley — `δ₃ = 1,0000` |

   - **Explicação A (a do lab):** o que gera déficit é a **heterogeneidade da
     sequência de graus**.
   - **Explicação B (rival):** o que gera déficit é o **tipo de restrição** —
     coprimalidade impõe exclusão local dura ("no máximo um múltiplo de `p` por
     clique"); residuosidade quadrática não impõe exclusão nenhuma.

**A pergunta deste briefing:** *a célula "regular + exclusão" pode ser preenchida,
e ela separa A de B?* E, em paralelo, **o TCG tem um segundo modelo nulo** — que o
Artigo 3.2 vai exigir de qualquer proposta futura e que hoje **não existe**.

---

## Itens, em ordem obrigatória do mais barato para o mais caro

Ordem de execução é **normativa** (LT-009): o teto de tempo deve cortar a cauda
cara, nunca o corpo do resultado. Grave o checkpoint de cada `(item, família,
escala)` assim que terminar, **antes** de começar a próxima.

---

### Item 1 — O controle que a `N-002` explicitamente NÃO fez (obrigatório; custa minutos)

A própria `N-002`, §5.4, escreve: *"o controle que responderia a pergunta seria
medir **um circulante aleatório contra o null de swap**. Não estava no escopo do
item e não o rodei. A pergunta continua aberta e é barata."* Ela está certa, e
este item a fecha.

**O que medir.** Tome o grafo **circulante regular aleatório** como o grafo
**real** (não como null): `S ⊂ Z_q\{0}` simétrico, `(q−1)/4` pares `{x,−x}`
sorteados uniformemente, `|S| = (q−1)/2` — exatamente o construtor
`circulantNull` já escrito em `pesquisa/lab/scratch/B003-k5-e-controle-mistura.js`
(linha 240). Meça `δ₃`, `δ₄`, `δ₅` desse grafo **contra o null de swap
grau-preservado**, com o protocolo pré-registrado inalterado (`20·m` aceitos,
20 seeds `1009 + 7919·i`, offset `escala·104729`).

- **20 realizações independentes do circulante** (uma família de grafos, não um
  grafo), cada uma com **20 seeds do null** → reporte `⟨δ_k⟩ ± σ` **sobre as 20
  realizações do circulante**, além do `±σ` interno de cada uma;
- escala **obrigatória**: `q = 101`. Escala **opcional**: `q = 149`, só com
  orçamento sobrando;
- `familiaReal: "circulante"`, `nullEnsemble: "swap"`.

**Leitura declarada ANTES de rodar** (para não ser negociada depois de ver o
número):

- `δ_k(circulante vs swap) ≈ δ_k(P_q vs swap)`, dentro das barras → o "déficit
  Paley" é propriedade de **qualquer** grafo regular dessa densidade contra este
  null, **não** de `P_q`. O ramo Paley se encerra **por dentro**, sem depender da
  literatura — e isso é um resultado, não uma decepção;
- `δ_k(circulante) ≈ 1` enquanto `δ_k(P_q) < 1` → `P_q` tem algo que o circulante
  genérico não tem, e o déficit Paley em k=4,5 volta a merecer explicação;
- qualquer coisa entre as duas → reporte os números e diga que não separa.

**O confundidor que a `N-002` §5.3 levantou e não corrigiu — corrija aqui.** A
distribuição de contagens do ensemble circulante é fortemente assimétrica
(q=101, k=5: média 68 079, σ 27 187), e comparar contra a **média** de um ensemble
assimétrico empurra `δ` para baixo mecanicamente. Portanto, **em todos os itens
deste briefing**, emita ao lado da média:

- `null3Median`, `null4Median`, `null5Median` — mediana amostral sobre as 20 seeds;
- `delta4Mediana`, `delta5Mediana` — `N_k / null_kMedian`;
- `assimetriaNull4`, `assimetriaNull5` — assimetria amostral (skewness) das contagens.

**Isto NÃO redefine o null** (proibido — LT-001/LT-002). O baseline pré-registrado
continua sendo `δ_k = N_k/⟨N_k(null)⟩` **pela média**. A versão pela mediana entra
como **sensibilidade declarada, reportada ao lado**, exatamente como o
`swapMultiplier` entrou no item 1 do `B-003`. Se as duas discordarem
materialmente, isso é o achado — diga.

---

### Item 2 — LITERATURA (obrigatório; custo zero de computação)

Levantamento bibliográfico (Artigo 5) com **fontes primárias verificadas** — não
resumo automático de motor de busca. Registre por extenso em
`pesquisa/direcoes.md`, seção "Levantamentos bibliográficos", como entrada
**L-002**, e resuma na nota. Duas perguntas:

1. **O grafo de coprimalidade restrito a um intervalo `[n, 2n]` tem literatura?**
   Contagem de cliques, número de independência, ou estrutura de graus. Pontos de
   partida conhecidos e verificáveis: Erdős (1962) sobre o grafo de coprimalidade
   (citado no contexto de `C-100`); Erdős–Sárközy–Szemerédi sobre conjuntos
   mutuamente coprimos em intervalos. Se a família já é estudada, **diga o nome
   dela na literatura** — o lab a está redescobrindo e precisa saber disso antes
   de escrever qualquer proposta.
2. **Existe assintótica de `E[N_k]` em grafo aleatório uniforme cuja sequência de
   graus se afasta de `λn` por `Θ(n)`?** É exatamente o buraco que a `L-001`
   deixou: Greenhill–Isaev–McKay (CPC 30 (2021) 460–497) cobre
   `d_j = λn + O(n^{1/2+ε})`, e **o TCG está fora dessa faixa** (`φ(n)/n` varia
   ~0,3–1). Se existir resultado nessa faixa larga, o ramo TCG também vira
   analítico e o teto de recompensa dele cai — o que é informação valiosa e barata.
   Se **não** existir, registre a ausência: é um vão declarado da literatura, e o
   diretor já o registrou como oportunidade `OP-037` no `brain/ROADMAP.md`.

**Cuidado explícito, com custo já pago:** verifique a **fonte primária**. Um
levantamento anterior deste projeto atribuiu a dois artigos um mecanismo que
nenhum continha, porque copiou resumo automático de busca — **dois ciclos para
retratar**. Onde o original for pago e você só conseguir lê-lo **citado** dentro
de uma fonte primária acessível, **diga isso**, como a `L-001` corretamente fez.

---

### Item 3 — A CÉLULA VAZIA DO `D-001`: "regular + exclusão" (obrigatório; é o item de maior valor)

Duas famílias candidatas, ambas mantendo a **regra de exclusão** da coprimalidade
e tentando **achatar a distribuição de graus**:

- **`INT[n,2n]`** — grafo de coprimalidade sobre os inteiros de `[n, 2n]`. Remove
  o vértice 1 e os inteiros pequenos;
- **`COMP[n,2n]`** — grafo de coprimalidade sobre os **compostos** de `[n, 2n]`.
  Remove, além disso, os primos do intervalo.

**PRIMEIRO MEÇA O ACHATAMENTO, DEPOIS O DÉFICIT. Isto é um portão, não um
adendo.** Antes de contar um único clique, emita para cada família e escala:

- `cvGraus` — coeficiente de variação da sequência de graus do grafo **real**
  (σ amostral / média);
- `grauMin`, `grauMax`, `grauMedio`;
- `nUniversais` — número de vértices de grau `|V|−1`.

E emita os mesmos quatro para o **`TCG_n`** e para o **`P_q`** de tamanho
comparável, **na mesma tabela**. Sem isso, "regular" é suposição, não medida — e
o item inteiro não decide nada.

> **O diretor prevê que a `INT[n,2n]` pode FALHAR neste portão, e a razão é
> aritmética elementar:** um primo `p ∈ (n, 2n]` não tem nenhum outro múltiplo
> dentro de `[n, 2n]`, logo é **coprimo a todos os demais vértices** — é
> universal. Por Bertrand/PNT são `π(2n) − π(n) ≈ n/ln n` universais, uma fração
> **maior** que a do `TCG_n` (`{1}` ∪ primos em `(n/2, n]`). Ou seja, a `INT[n,2n]`
> pode ser **mais** heterogênea que o `TCG_n`, não menos, e aí ela **não preenche
> a célula "regular"**. É justamente por isso que a `COMP[n,2n]` está no item:
> todo composto de `[n,2n]` tem fator primo `≤ √(2n)`, que outros compostos do
> intervalo também têm, então ela **não deve** ter universais. Confirme ou refute
> isso com `nUniversais`, não com o argumento.

**Regra de decisão, declarada antes de rodar:**

- família com `cvGraus` **materialmente menor** que o do `TCG_n` na escala
  comparável → ela preenche a célula "regular + exclusão", e aí:
  - `δ_k ≈ 1` dentro da barra de erro → **Explicação A** (heterogeneidade) fica
    confirmada, e a leitura do Exp09 ganha o controle que nunca teve;
  - `δ_k < 1` com separação clara → **Explicação B** (exclusão), e a formulação
    do lab tem de mudar de "heterogeneidade aritmética" para "restrição de
    exclusão". **Os números continuam válidos; a interpretação muda** — e isso é
    exatamente o tipo de correção que o loop existe para pegar antes do preprint;
- família com `cvGraus` **não** materialmente menor → ela **não** preenche a
  célula. Escreva na nota que a célula **continua vazia**, com o número que mostra
  isso, e **não leia `δ_k` como se ela preenchesse**. Entrega correta e útil.

**Protocolo:** null de swap grau-preservado inalterado (`20·m`, 20 seeds, mesmo
esquema de offset), `k = 3, 4, 5`, contador por bitset ancorado.
**Escalas obrigatórias:** `n ∈ {30, 40, 50, 60}` para as duas famílias (grafos de
~31 e ~61 vértices em `INT`, menores em `COMP`). Se `COMP[30,60]` ficar pequena
demais para ter `K₅`, **diga isso** em vez de forçar leitura — foi o que a `N-002`
fez, corretamente, com `P_29`.

**Não ajuste nada.** Quatro escalas por família não sustentam curva (LT-007).
Reporte `δ_k` e `cvGraus` lado a lado, valores brutos, e pare aí.

---

### Item 4 — SEGUNDO NULL PARA O TCG (obrigatório; é pré-requisito do Artigo 3.2)

O Artigo 3.2 exige **2 modelos nulos distintos** de qualquer proposta futura, e o
TCG tem **um só** (double-edge swap). O item 4 do `B-003` deu um segundo null ao
**Paley** (circulante) e nenhum ao TCG — que é justamente o ramo que sobreviveu.

**Null 2 do TCG: o ensemble canônico de máxima entropia (β-model).** Distinto do
swap por construção: o swap é **microcanônico** (graus exatos em toda realização),
o β-model é **canônico** (graus corretos **em esperança**, flutuando). São
ensembles diferentes, não duas rodadas do mesmo.

Implementação — **a infraestrutura já existe neste lab**, use-a e não reescreva:

1. `peelUniversals` (`codigo/exp07_beta_model_core.js`, linha 101) — os vértices de
   grau `|V|−1` são universais em **toda** realização e exigem tratamento
   **exato**, nunca probabilístico. Tratá-los como aleatórios foi uma das duas
   causas do fracasso do Exp06/06b (LOG, "O que NÃO fazer" item 4). Além disso o
   β-model **diverge** neles (`p_ij → 1` ⟹ `x_i → ∞`);
2. `betaSolve(dp)` (mesma fonte, linha 123) — resolve `x_i` para reproduzir os
   graus do **core** (`d'_i = d_i − u`);
3. amostre 20 realizações com arestas independentes `p_ij = x_i x_j/(1+x_i x_j)` no
   core, universais ligados a todos, e conte `K₃`/`K₄`/`K₅` no grafo inteiro com o
   mesmo contador por bitset.

**Ground truth do próprio ajuste** (§30): emita `betaFitMaxErroGrauRel` — o máximo
sobre os vértices do core de `|E_β[grau_i] − grau_i| / grau_i`. Se passar de
`1e-6`, **o ajuste falhou: pare este item e escreva isso**. Emita também
`betaFitIteracoes`.

Escalas: `n ∈ {30, 40, 50, 60}`, `nullEnsemble: "beta"`, `familiaReal: "TCG"`.

**Ressalva que a nota tem de registrar, e o diretor a levanta agora para que ela
não seja esquecida:** o β-model **não é um teste independente do mesmo tipo** que
o circulante foi para o Paley. Ele é o modelo que o próprio Exp07 usa para
**prever** `E[T_core]`; usá-lo como null mede canônico-vs-microcanônico, não
aritmética-vs-acaso. Se `δ_k(β) ≈ δ_k(swap)`, isso é robustez de ensemble e
satisfaz a letra do Artigo 3.2 — **não** é uma segunda evidência independente de
que o déficit é aritmético. Diga isso com todas as letras na nota.

---

## Ground truth (§30 / Artigo 4.3) — ANTES de qualquer número novo

Se **qualquer um** falhar: **pare e escreva a nota dizendo qual falhou.**

- **GT1** — contador contra `K_10` (`C(10,3)=120`, `C(10,4)=210`, `C(10,5)=252`) e
  `K_12` (`220`, `495`, `792`);
- **GT2** — reprodução **bit-exata** de `delta3`, `delta4` e `delta5` contra
  `pesquisa/lab/scratch/B003-parcial.json` em **TCG n=60** e **Paley q=101**.
  Emita `reproduzB003_delta4` e `reproduzB003_delta5`. Se divergir, o contador ou
  o null mudaram — **pare**;
- **GT3** — construtores novos conferidos contra força bruta independente: para
  `INT[30,60]` e `COMP[30,60]`, recompute `|V|`, `|E|` e a sequência de graus por
  laço duplo com `gcd` direto e compare com o construtor otimizado. Emita
  `gt3ConstrutorOK`;
- **GT4** — `betaFitMaxErroGrauRel < 1e-6` em todas as escalas do item 4 (só
  bloqueia o item 4, não os demais).

---

## Faixas de dados autorizadas

Tudo abaixo fica **CONTAMINADO** para confirmação futura.

- **TCG_n**: `n ∈ {30, 40, 50, 60}` — **já contaminadas** pelo B-002/B-003;
- **Paley `P_q`**: `q ∈ {101, 149}` — já contaminadas; só como comparação e GT;
- **`INT[n,2n]` e `COMP[n,2n]`**: `n ∈ {30, 40, 50, 60}` — **famílias novas**.
  Contaminá-las é um custo real e deliberado: são o objeto do item 3 e não há como
  medi-lo sem tocá-las;
- **Circulante sobre `Z_q`**: `q ∈ {101, 149}`;
- **Ground truth**: `K_10`, `K_12`.

### PROIBIDO tocar (preservação deliberada de faixa limpa)

- **`INT[n,2n]` e `COMP[n,2n]` com `n ∈ {80, 100, 120}`** — é o **holdout novo**,
  criado agora, para a proposta que o item 3 pode gerar. Não meça, não estime, não
  "dê uma olhada";
- **Paley `q ≥ 389` novos**, em especial `{461, 577, 701, 809, 929, 1069}`;
- **TCG `n > 60`**;
- o **regime analítico** do `exp07` (`NS_ANALYTIC`, n até 1600).

Se você achar que precisa de alguma delas, **pare e escreva na nota que precisa**
— não toque. Contaminar é irreversível (LD-001).

---

## Orçamento da exploração

- **Teto de parede: 90 minutos** (o `B-003` gastou 5,3% do dele);
- ao estourar, **PARE e escreva a nota a partir do checkpoint**. Nota parcial
  honesta é entrega válida; **nota ausente não é** (LT-009);
- checkpoint incremental obrigatório em `pesquisa/lab/scratch/B004-parcial.json`,
  gravado ao fim de cada `(item, família, escala)`, antes da próxima;
- scripts descartáveis **somente** em `pesquisa/lab/scratch/`;
- teto por escala: `1e9` operações de palavra estimadas — imprima
  `wordOpsEstimadas` **antes** de cada escala e **pule** a que estourar,
  registrando o motivo (a `N-002` fez exatamente isso com `P_293` e estava certa em
  não negociar o teto depois de ver o número);
- gatilho de aborto por escala: 600 s;
- **quando faltar orçamento, corte escala — nunca seeds nem null** (LT-009). A
  ordem de corte é: `q=149` do item 1 → `n=60` do item 4 → `n=60` do item 3.

## Restrições de implementação (herdadas do que já custou caro)

1. **PROIBIDO laço quíntuplo sobre matriz de adjacência.** Foi o `O(q⁴)` ingênuo
   que matou a `T-001` com >6 h e **zero artefato**. Use `countK3K4K5Bitset` de
   `pesquisa/lab/scratch/B003-k5-e-controle-mistura.js` (linha 133), com
   `popcount32` e `rows` como `Uint32Array`.
2. **PROIBIDO configuration model** (Newman esparso / Chung–Lu denso). Dois becos
   sem saída já documentados (Exp06/Exp06b: 0,82 e 3,0, falha nas duas direções).
   **O β-model do item 4 NÃO é configuration model** — é máxima entropia com
   restrição de grau em esperança, referências já verificadas pelo lab
   (Chatterjee–Diaconis–Sly, Ann. Appl. Probab. 21(4) 2011; Rinaldo–Petrović–Fienberg,
   Ann. Statist. 41(3) 2013). Não confunda os dois.
3. **PROIBIDO ajuste de curva** em `δ_k` versus `k`, versus `n`, ou versus
   `cvGraus` (LT-007). Reporte valores brutos.
4. **PROIBIDO alterar o null pré-registrado.** A mediana do item 1 é sensibilidade
   declarada ao lado, **não** novo baseline.
5. **PROIBIDO tratar universais probabilisticamente** (LOG, item 4).
6. **PROIBIDO escrever em** `codigo/`, `hipoteses.md`, `avancos.md`, `diario.md`,
   `LOG_PESQUISA.md`, `estado.md` (exceto marcar o status da tarefa) e qualquer
   arquivo de `_governanca/`. O diário e o LOG são do diretor.
7. **§28:** 20 seeds em toda medição, sempre com `⟨θ⟩ ± σ` **e** min/max. Nenhuma
   conclusão a partir de uma realização; onde uma realização não separar, **nomeie
   a escala**, como a `N-002` fez com `P_53` (0,67 σ).
8. **§43:** todo número da nota nomeia o script que o gera e a quantidade exata
   (contagem absoluta vs razão adimensional).

## Nomes exatos das métricas (conferidos no código-fonte — LT-006)

Já emitidos por `B003-k5-e-controle-mistura.js` e **mantidos sem renomear**:
`N3`, `N4`, `N5`, `null3Mean`, `null4Mean`, `null5Mean`, `null3Std`, `null4Std`,
`null5Std`, `null4Min`, `null4Max`, `null5Min`, `null5Max`, `delta3`, `delta4`,
`delta5`, `absDev4`, `absDev5`, `minAccepted4`, `targetAccepted4`, `minAccepted5`,
`targetAccepted5`, `sigmaRelPorSeed4`, `sigmaRelPorSeed5`, `erroPadraoMedia4`,
`erroPadraoMedia5`, `erroPadraoMediaRel5`, `seeds`, `wordOpsEstimadas`,
`runtimeSeconds`, `nullEnsemble`, `swapMultiplier`, `familia`, `escala`,
`vertices`, `m`, `W`, `obrigatoria`.

**Novas — o script deste briefing terá de emiti-las, com exatamente estes nomes:**

| nome | quantidade exata |
|---|---|
| `familiaReal` | `"TCG"` \| `"INT_n_2n"` \| `"COMP_n_2n"` \| `"circulante"` \| `"Paley"` |
| `cvGraus` | σ amostral / média da sequência de graus do grafo **real** (adimensional) |
| `grauMin`, `grauMax`, `grauMedio` | graus do grafo **real** (contagens) |
| `nUniversais` | nº de vértices de grau `\|V\|−1` no grafo **real** (contagem) |
| `null3Median`, `null4Median`, `null5Median` | mediana amostral das contagens do null sobre as 20 seeds (contagem) |
| `delta4Mediana`, `delta5Mediana` | `N_k / null_kMedian` (razão adimensional; **sensibilidade, não baseline**) |
| `assimetriaNull4`, `assimetriaNull5` | assimetria amostral das contagens do null (adimensional) |
| `betaFitMaxErroGrauRel` | máx sobre o core de `\|E_β[grau_i] − grau_i\|/grau_i` (relativo) |
| `betaFitIteracoes` | iterações até convergir (contagem) |
| `reproduzB003_delta4`, `reproduzB003_delta5` | booleano de reprodução bit-exata contra `B003-parcial.json` |
| `gt3ConstrutorOK` | booleano — construtor novo confere com força bruta por `gcd` |
| `deltaCirculanteMedio3/4/5`, `deltaCirculanteStd3/4/5` | ⟨δ_k⟩ e σ **sobre as 20 realizações do circulante** (item 1) |

## Formato da nota esperada (`N-003`)

Siga `TEMPLATE-nota.md` e o padrão da `N-002`, que é muito bom. Obrigatórios:

- ground truth **primeiro**, com PASSOU/FALHOU por item;
- **item 3 em destaque** — ele é o de maior valor, e a tabela de `cvGraus` vem
  **antes** de qualquer `δ`;
- estrutura **vs** ruído explícito: σ por seed **e** erro-padrão da média, por
  escala, com veredito de separação;
- média **e** mediana do null lado a lado, com a assimetria;
- faixas tocadas e **escalas puladas com o motivo**;
- o que é validação numérica de claim existente e o que é razão nova deste lab,
  separados, nomeando os `C-NNN`;
- recomendação: descartar / explorar mais / propor.

Você **não** roda veredito, **não** promove nada e **não** escreve proposta.

---

## Fraqueza que o diretor levanta contra o próprio briefing

**Três, e a primeira é séria.**

1. **A premissa do `D-001` pode estar errada, e eu a herdei sem conferir.** O
   `D-001` afirma que restringir a `[n, 2n]` "acha a distribuição de graus". A
   aritmética elementar sugere o contrário: os `≈ n/ln n` primos de `(n, 2n]`
   viram **universais**, uma fração maior que a do `TCG_n`. Se for assim, a
   `INT[n,2n]` é **mais** heterogênea, não menos, e não preenche célula nenhuma.
   Foi por isso que (a) o `cvGraus` virou portão medido antes de qualquer `δ`, e
   (b) a `COMP[n,2n]` entrou como segunda candidata. **Ainda assim, o item 3 pode
   terminar com as duas famílias reprovando o portão e a célula continuando
   vazia.** Aceito o risco porque o custo é de minutos e porque o resultado
   negativo é informativo: ele diria que "regular + exclusão" é difícil de
   construir por restrição de domínio, e a próxima tentativa teria de ser por
   construção sintética, não por recorte aritmético.
2. **O β-model como segundo null satisfaz a letra do Artigo 3.2 sem entregar o
   espírito dele.** Ele é parente do modelo que o lab usa para prever, não um
   mecanismo independente. Cumpro o requisito e **declaro a limitação** em vez de
   deixá-la implícita numa proposta futura, onde o revisor adversarial a acharia
   e devolveria a proposta — que é como este lab perderia uma tentativa do Artigo
   6.3 de graça.
3. **Nada neste briefing ataca a pergunta de maior teto do lab** — se o déficit do
   TCG tem limite `δ_∞(k)` e qual é. Isso é deliberado: essa pergunta precisa de
   faixa limpa e de um pré-registro, e hoje o lab não tem nem a interpretação
   decidida (item 3) nem o segundo null (item 4). Gastar a **única tentativa
   restante** do Artigo 6.3 antes de ter os dois seria repetir o erro que o
   `B-003` evitou.

Se, ao escrever a nota, você concluir que algum item não sustenta leitura alguma,
**diga isso**. "Os números são estes e não autorizam conclusão" é entrega correta
— e foi o que tornou a `N-002` uma boa nota.
