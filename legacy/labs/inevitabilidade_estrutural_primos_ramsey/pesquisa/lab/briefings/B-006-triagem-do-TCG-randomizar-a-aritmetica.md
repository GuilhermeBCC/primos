# B-006. A triagem `LT-012` do `TCG_n`: randomizar a aritmética preservando a incidência

Emitido em: 2026-07-29 (ciclo do diretor, ciclo 6)
Executor: Sonnet
Entregável: nota `N-005` em `pesquisa/lab/notas/`
Origem: nota `N-004` (B-005), recomendação **"explorar mais"**, acatada — mas com o
conteúdo **redirecionado** (ver §"Por que não o dial do `G(n,m,p)`, ainda").

> **O que este ciclo aceitou da `N-004`, e que já está aplicado abaixo:**
> (i) **o zero de `δ_k` está no lugar** — `⟨δ_k⟩` de uma realização do null contra um
> null fresco fica a ≤ 1,00 erro-padrão da média de 1 em **12/12** células. Todo `δ_k`
> deste briefing é lido contra **1** sem correção, e isso agora é **medido**, não suposto;
> (ii) **a célula "regular + exclusão" do `D-001` está PREENCHIDA** e a resposta é
> `δ_k < 1` com 15,4–51,9 σ: **exclusão dura sozinha, com `cvGraus = 0` exato, produz
> déficit**. Disparou a **bifurcação 2** do ciclo anterior — a frase *"δ discrimina
> heterogeneidade aritmética de graus"* **não pode mais ser enunciada sem qualificador**;
> (iii) **`cvGraus` não ordena o déficit**: no par melhor casado em densidade
> (`K(11,3)`, ρ = 0,342, `cvGraus = 0`, `δ₃ = 0,5455` contra `COMP[40,80]`, ρ = 0,331,
> `cvGraus = 0,632`, `δ₃ = 0,6133`) o **regular** tem o déficit **maior**;
> (iv) a **bifurcação 3 — a única que destravaria a `IPR-P-002` — NÃO ocorreu.** Nenhuma
> proposta é escrita neste ciclo, e a tentativa restante do Artigo 6.3 **continua não
> gasta**.

---

## Declaração de consulta ao brain (pré-condição — `AGENTS.md` §1, protocolo)

Consultados neste ciclo, nesta ordem: `brain/.research/STATE.md`,
`brain/.research/RETRACTIONS.md` (R-01…R-13) e `brain/REGISTRY.md`, este último por
**termos técnicos exatos** e não só por tema (LT-008). Termos buscados, escolhidos pelos
objetos **novos** deste briefing: `incidenc`/`incidên`, `bipartid`, `radical`, `ω(`,
`omega`, `set system`, `sistema de conjuntos`, `rótulo`/`rotulo`,
`configuration model`, `divisor`, `swap`, `null`/`nulo`, `Kneser`, `exclus`, `regular`,
`coprimalidade`, `coprime`, `clique`, `grafo`.

| ID | status | relação com este briefing |
|---|---|---|
| `C-100`, `C-101`, `C-105` | ✅ CONFIRMADOS | espectro do **grafo de coprimalidade** (`λ₁/N → 0.67846226`, energia `6/π²` exata). **Mesmo objeto, observável diferente** (espectro, não contagem de clique nem razão contra null). É o precedente interno mais próximo do lado TCG e deve ser citado como tal se a nota falar do `TCG_n` como objeto |
| `C-091` | ✅ CONFIRMADO | único uso de "**bipartid**" no REGISTRY — *fatoração bipartida de `C(2n,n)`*, `A_n B_n`. É decomposição de um inteiro em dois fatores, **não** grafo bipartido nem matriz de incidência. **Não é precedente**; registrado para que a nota não confunda o termo |
| `C-078`, `C-080` | ✅ CONFIRMADOS | os dois únicos usos de "**swap**" no REGISTRY — *troca de aresta em grafo de Paley* para quebrar `ω` (`C-078`, padrão P1) e *atualização incremental do polinômio de cliques por swap* (`C-080`). São **edições determinísticas de uma aresta em `P_p`**, não o double-edge swap grau-preservado de Maslov–Sneppen usado como ensemble nulo. **Objetos diferentes, mesma palavra** — a ambiguidade é registrada aqui de propósito |
| `C-074`, `C-075`, `C-076`…`C-083` | ✅ CONFIRMADOS | fronteira F-09, cliques em **grafos de Paley**. **Nenhum item deste briefing toca Paley** (o ramo está encerrado pela `N-003`). Registrados para que a nota não os invoque por hábito |
| `C-021` | ✅ CONFIRMADO | isomorfismo crivo↔clique. Adjacente **conceitual** ("a exclusão do crivo vira estrutura de clique"), sem quantidade compartilhada |
| R-01…R-13 | retratações | **nenhuma toca** coprimalidade, matriz de incidência de divisibilidade, swap grau-preservado, `δ_k`, ou grafos de disjunção. R-13 é do `STV` sobre `c₅(Γ)`/`c₇` — objeto diferente, **não reutilizada aqui** |

**Ausências registradas (§17 — não achar não prova originalidade).** Zero ocorrências no
`REGISTRY.md` de: `incidenc` (0), `radical` (0), `set system` (0), `sistema de conjuntos`
(0), `rótulo`/`rotulo` (0), `configuration model` (0), `divisor` (0), `null`/`nulo` (0),
`Kneser` (0), `exclus` (0), `regular` (0). `ω(`/`omega` aparece 4× (todas `ω(P_p)` em
F-09 — número de clique de Paley, `C-076`/`C-078`/`C-083` e "próximos passos" de F-03) e
`coprimalidade` 4× (todas espectro, `C-100`/`C-101`).

**Nada retratado é reutilizado; nada confirmado é re-pesquisado.**

**Teto de recompensa declarado ANTES de gastar o slot (Artigo 5.3 / Passo 5.4).**
O objeto central deste briefing é um **ensemble nulo novo para o `TCG_n`**, não uma
quantidade nova. Duas consequências, declaradas agora e não depois:

1. o **denominador** de cada realização continua sendo o swap grau-preservado, que para
   grafos com graus `Θ(n)`-heterogêneos está **fora** da faixa de Greenhill–Isaev–McKay
   (`L-002`/`L-003` pergunta d, medida na `N-003` §9: `‖Δ‖_∞/n` = 0,351–0,372, não
   decrescente). Ou seja: continua **sem** cobertura assintótica da literatura, e é por
   isso que este ramo segue aberto — mas isso é o **vão** já registrado como `OP-037`,
   não um achado deste briefing;
2. o **ensemble de randomização de rótulos** é, em estrutura, um *configuration model
   bipartido* (swap preservando as duas margens de uma matriz de incidência) — técnica
   **padrão** em análise de redes. **Nenhum número deste briefing é candidato a
   "método novo".** O que pode ser novo é exclusivamente o **resultado**: o `TCG_n`
   difere ou não de um sistema de conjuntos genérico com a mesma incidência. O item 2
   (literatura) existe para fechar esse teto antes da leitura, não depois.

---

## Pergunta aberta — e ela mudou de lugar neste ciclo

Até a `N-004`, a pergunta do lab era *"o déficit vem da heterogeneidade de graus ou da
exclusão?"*. A `N-004` respondeu a metade que dava para responder: **a exclusão dura
sozinha basta**, e `cvGraus` não ordena o efeito. A tabela do `D-001` está preenchida.

Isso deixa o lab com uma pergunta **mais básica, nunca feita, e mais barata**:

> **Sobra alguma coisa de aritmética no déficit do `TCG_n`, ou ele é exatamente o que
> qualquer sistema de conjuntos com a mesma estrutura de incidência produz?**

O `TCG_n` **é** um grafo de disjunção: o vértice `i` carrega o conjunto de primos que
dividem `i`, e `gcd(i,j) = 1` ⟺ os conjuntos são disjuntos. Toda a aritmética do objeto
está em **qual** primo cai em **qual** inteiro. A triagem é trocar exatamente isso por
sorteio, mantendo tudo o mais.

Isto é a `LT-012` aplicada ao único ramo vivo do lab: *ponha o ensemble genérico no
lugar do objeto real*. É o controle que **encerrou o ramo Paley em 17,9 s** (`N-003`
item 1), e o lab **nunca o fez no lado TCG**. A `LT-012` diz, com todas as letras, que
a ordem correta é **LT-002 (escolha o nulo) → LT-012 (a estatística separa?) → só então
meça o objeto** — e o lab está medindo o objeto desde o Exp04.

---

## Por que não o dial do `G(n,m,p)`, ainda

A `N-004` §13 recomendou, como lacuna, um **dial de força de exclusão a densidade fixa**,
entrando pela literatura de random intersection graphs (`L-003` pergunta b: o `p` de
`G(n,m,p)` é literalmente esse dial). **Adiado, por três razões que o executor não tinha
como conhecer** (é o item 11 do "O que NÃO fazer": nota de exploração não é decisão de
direção):

1. o dial serve para **decompor** o déficit do `TCG_n` em "quanto é exclusão, quanto é
   heterogeneidade". Essa decomposição só tem sentido se **houver** algo do `TCG_n` a
   decompor além da própria combinatória de incidência — e é exatamente isso que este
   briefing testa, mais barato e antes;
2. `G(n,m,p)` é um **modelo aleatório com teoria assintótica pronta** (`L-003` b). Medir
   `δ_k` nele é validação numérica de literatura (Artigo 5.3) com teto declarado baixo,
   enquanto a triagem do `TCG_n` é pergunta **interna** que nenhuma literatura responde;
3. a tentativa restante do Artigo 6.3 continua sendo **uma**. Gastar ciclo num dial que
   pode ficar sem objeto é o padrão que já custou dois briefings ao ramo Paley.

O dial fica registrado em `pesquisa/direcoes.md` como candidato, com a porta de entrada
bibliográfica já achada. **Não é esquecimento; é ordem.**

---

## O ensemble, e por que ele é o nulo certo (LT-002)

**Construção da incidência.** Para `n` fixo: matriz bipartida `B(n)` com linhas = inteiros
`1..n`, colunas = primos `p ≤ n`, e `B[i][p] = 1` ⟺ `p | i`. O grafo de disjunção das
linhas de `B(n)` **é** o `TCG_n`, exatamente (é o `GT3` abaixo).

Duas margens de `B(n)`, e as duas são "estrutura óbvia" no sentido da `LT-002`:

- **por linha:** `ω(i)` = número de primos distintos de `i` (com `ω(1) = 0`);
- **por coluna:** a multiplicidade de `p`, que é `⌊n/p⌋` **exatamente**.

**Escada de três ensembles, cada um absorvendo mais que o anterior.** A leitura é *onde*
o `TCG_n` para de se distinguir, não um sim/não único:

| ensemble | absorve | `familiaReal` | o que sobra em disputa |
|---|---|---|---|
| **W** (mais fraco) | só as multiplicidades por primo (`⌊n/p⌋`) | `"incidenciaW"` | `ω(i)` **e** a aritmética |
| **R** (o correto pela LT-002) | multiplicidades **e** `ω(i)`, vértice a vértice | `"incidenciaR"` | só qual primo cai em qual inteiro |
| **F** (mais forte) | R **mais** viabilidade: `∏ primos do vértice ≤ n` | `"incidenciaF"` | a aritmética **menos** a restrição de tamanho |

**Por que R é o nulo certo, e não W.** A `LT-004` diz que nulo fraco demais atribui ao
objeto o que é da estrutura que o nulo não reproduz — e foi o que inverteu o sinal no
Exp04. Em `W`, um vértice pode receber `{2,3,5,7,11}` (produto 2310), o que muda a
distribuição de `ω` inteira; qualquer diferença medida contra `W` pode ser só isso.
**`W` está aqui de propósito, como o nulo fraco declarado**, para que a nota possa
mostrar a diferença entre os dois em números em vez de argumentar.

**Por que F existe, e por que o resultado dele é um limite e não um veredito.** Em `R`, um
vértice com `ω = 4` pode receber `{2,3,5,7}`, mas nenhum inteiro `≤ 60` tem radical 210 —
ou seja, `R` **não** impõe a restrição de tamanho que a aritmética impõe. Se o `TCG_n`
se separar de `R` mas **não** de `F`, a leitura correta é *"o resíduo é a
viabilidade de produto"* — **não** "há aritmética" e **não** "não há resíduo". A
`LT-002` avisa do risco simétrico: **nulo que absorve demais dá razão 1 por construção**,
e `F` é o ponto em que o ensemble começa a absorver algo que talvez *seja* a aritmética.
**Declarado antes de rodar, para não ser descoberto depois.**

**Papéis, com as palavras que a `LD-005` exige, e elas não se invertem:** em cada item,
uma **realização do ensemble** é o **grafo REAL**; o **null** é o **swap grau-preservado
pré-registrado, inalterado**, aplicado sobre esse grafo real. O `TCG_n` entra só como
**valor de referência**, medido pelo mesmo protocolo.

---

## Itens — obrigatórios, na ordem dada

Ordem por **valor**, não por custo: as três medições custam o mesmo (a `N-004` item 1
rodou 20 realizações × 4 escalas × 20 seeds em **49,6 s**), então a `LT-009` não impõe
ordem aqui — e a ordem de **corte** está declarada no orçamento.

### Item 1 — TRIAGEM `LT-012`, ensemble **R** (obrigatório; **maior valor**; rode primeiro)

Escalas: `n ∈ {30, 40, 50, 60}` — **todas já contaminadas** (B-002/3/4/5). Este briefing
**não abre faixa nova nenhuma**.

- **Grafo real:** 20 realizações do ensemble `R`. Partindo de `B(n)`, aplicar
  **double-edge swap bipartido** preservando as duas margens: sorteia dois pares
  `(i,p)` e `(j,q)` presentes com `i ≠ j`, `p ≠ q`, e troca para `(i,q)`, `(j,p)`
  **somente se** nenhum dos dois já existir. Alvo de **`20 ·` (número de incidências de
  `B(n)`)** trocas aceitas — mesmo fator `20·m` do null pré-registrado, para não
  introduzir parâmetro novo. Seeds `5003 + 7919·j`, `j = 0..19`, mais offset
  `escala·104729`. Essa família é **disjunta** das duas já usadas (null: `1009 + 7919·i`;
  realização do item 1 do B-005: `3001 + 7919·j`) — as diferenças `3994`, `2002` não são
  múltiplos de 7919, logo **nenhum seed colide**.
- **Grafo de cada realização:** disjunção das linhas da matriz sorteada.
- **Null:** `medirContraSwap` **inalterado** (20 seeds, alvo `20·m` aceitos, offset).
- **Referência:** `delta3/delta4/delta5` do `TCG_n` na mesma escala, medidos **nesta
  execução** pelo mesmo caminho de código, e conferidos bit-exato contra `B004-parcial.json`
  (é o `GT2`).

**Portão de comparabilidade — emitir ANTES de qualquer leitura de `δ`.** Não é
aprova/reprova; é a declaração que a `COMP` cobrou na `N-003`: `grauMedio`, `grauMin`,
`grauMax`, `cvGraus`, `nUniversais`, `m`, `densidade` para o `TCG_n` **e** para o
ensemble (média ± σ sobre as 20 realizações), **na mesma tabela**. Emitir também
`radicalMaximoEnsemble` (maior produto de primos de um vértice, sobre as 20 realizações)
— é a quantidade que mede **o quanto** `R` sai do domínio aritmético, e o número que dá
sentido ao item 3. **Se `densidadeMediaEnsemble` diferir de `densidade(TCG_n)` por mais
de 5 % relativos em qualquer escala, dizer isso em negrito na nota e declarar a
comparação confundida com densidade** — não glosar.

**Estatística da triagem, nomes exatos na §"Nomes exatos":** `deltaTriagemMedio_k`,
`deltaTriagemStd_k`, `deltaTriagemMin_k`, `deltaTriagemMax_k` (sobre as 20 realizações);
`zTriagem_k = (delta_k(TCG) − deltaTriagemMedio_k)/deltaTriagemStd_k`;
`tcgDentroDaFaixa_k` (booleano: `deltaTriagemMin_k ≤ delta_k(TCG) ≤ deltaTriagemMax_k`).
Isto é a forma **exata** do item 1 da `N-003`, que reportou "6/6 células dentro da faixa,
0,05–1,17 σ" — reusar a mesma apresentação.

**Leitura declarada ANTES de rodar:**

- **`tcgDentroDaFaixa_k = true` na maioria das células, com `|zTriagem_k| < 2`** →
  o déficit do `TCG_n` é **o que um sistema de conjuntos genérico de mesma incidência
  produz**. **Nenhum resíduo aritmético detectado** em k=3,4,5, `n ≤ 60`. É o desfecho
  de maior consequência: a linha `δ_k` deixa de ter alegação aritmética a fazer;
- **`tcgDentroDaFaixa_k = false` com `|zTriagem_k| > 2` e sinal consistente nas 4
  escalas** → **resíduo detectado**, e é o **primeiro dado positivo do lab** que sobrevive
  a um nulo que absorve a estrutura de incidência inteira. Escreva o número; **não**
  o interprete como "aritmética" antes do item 3 (que é quem separa resíduo aritmético
  de restrição de tamanho);
- **misto entre k ou entre escalas** → declare por célula e **não** agregue. `LT-010`:
  cada número declara em que `k` e em que escala foi medido.

### Item 2 — LITERATURA (obrigatório; custo zero de computação; registrar como `L-004`)

Fontes **primárias verificadas** — PDF ou HTML do artigo original lido, **nunca** resumo
de motor de busca. A `L-002` e a `L-003` já pagaram esse preço e são o padrão. Registrar
por extenso em `pesquisa/direcoes.md`, seção "Levantamentos bibliográficos", entrada
**`L-004`**. Onde a fonte não abrir, dizer isso e marcar como **ficha conferida, conteúdo
não lido** (§17), como a `L-003` fez com Godsil e Karoński.

- **(a)** O grafo de coprimalidade / de divisibilidade sobre `{1..n}` é estudado como
  **grafo de disjunção de um sistema de conjuntos** (linhas da matriz de incidência
  primo × inteiro)? Existe nome publicado para essa leitura? A `L-002` achou o `TCG_n` com
  notação idêntica em Banerjee (`arXiv:2506.10583v2`, família atribuída a Erdős, *Mat.
  Lapok* 12 (1961)) — **essa fonte trata o objeto como grafo de disjunção?**
- **(b)** O **configuration model bipartido / double-edge swap preservando as duas
  margens** tem tratamento publicado como nulo para grafos de disjunção (não só para
  redes de afiliação)? Nomeie a fonte canônica do método (é técnica padrão; o ponto é
  ter a citação, não descobri-la).
- **(c)** Existe resultado que **antecipe** a triagem — isto é, alguma afirmação
  publicada sobre a divisibilidade em `{1..n}` ser, ou não ser, indistinguível de um
  sistema de conjuntos aleatório com as mesmas margens, em contagem de subgrafos?
  Palavras-chave sugeridas: *random set system with given margins*, *divisor graph*,
  *coprime graph random model*, *bipartite configuration model subgraph counts*.
- **(d)** A heurística CRT prevê `|A_p ∩ A_q| = ⌊n/pq⌋ ≈ (n/p)(n/q)/n`, que é
  **exatamente** a interseção esperada sob sorteio com as margens fixas. Há enunciado
  publicado desse "a divisibilidade é aleatória em primeira ordem, e o desvio é
  quantificado por X"? Se sim, **é ele que fixa o teto de recompensa do item 1** —
  diga-o com todas as letras. Ausência também se registra.

### Item 3 — ENSEMBLE **F**: a viabilidade de produto (obrigatório)

Mesmas escalas, mesmo protocolo de null, mesmos 20 seeds de realização (`5003 + 7919·j`),
com **uma** restrição adicional no swap bipartido: rejeitar a troca se ela fizer o produto
dos primos de qualquer vértice **exceder `n`**. Emitir `produtoViavelOK` (booleano por
realização: todo vértice tem produto `≤ n`) — tem de ser `true` em todas; se falhar, o
construtor está errado, **PARE o item e diga**. Emitir também `trocasRejeitadasPorProduto`
(contagem) e `radicalMaximoEnsemble`, para quantificar o quanto a restrição morde.

**Leitura declarada ANTES de rodar, e ela é uma escada de três degraus:**

| item 1 (`R`) | item 3 (`F`) | leitura obrigatória |
|---|---|---|
| dentro | dentro | **sem resíduo.** O déficit é combinatória de incidência. A alegação aritmética da linha `δ_k` cai |
| fora | dentro | **o resíduo é a viabilidade de produto** — restrição de tamanho, não estrutura multiplicativa fina. **PROIBIDO** chamar isso de "aritmética" sem o qualificador |
| fora | fora | **resíduo sobrevive ao nulo mais forte.** É o único desfecho que abre caminho para a `IPR-P-002`, e mesmo ele exige antes reler a `LT-007` (features vs pontos) e a `LT-010` (em que k) |
| dentro | fora | **incoerente com a escada** (`F ⊂ R` em liberdade). Se ocorrer, é **bug de construtor**, não resultado: `PARE`, diga, e não leia `δ` nenhum |

Esse último caso é o motivo de a escada existir: ela tem uma **consistência interna
verificável**, e a incoerência é detectável sem conhecer a resposta.

### Item 4 — ENSEMBLE **W**: o nulo fraco, declarado como tal (obrigatório; **primeiro a cortar**)

Cada primo `p` recebe `⌊n/p⌋` vértices sorteados **uniformemente e independentemente
entre primos** — preserva as multiplicidades por coluna e **quebra** `ω(i)` de propósito.
Seeds `6007 + 7919·j`, `j = 0..19` (diferenças 4998 / 3006 / 1004 das outras três
famílias; **nenhuma colisão**). Emitir `multiplicidadesPreservadasW` (tem de ser `true`)
e `omegaNaoPreservadoW` (**espera-se `true`** — é o ponto do item, não uma falha), mais
`cvOmegaW` e `cvOmegaTCG` para mostrar em número o quanto a margem de linha se afastou.

**Leitura declarada:** este item **não** decide nada sobre o `TCG_n`. Ele mede **quanto
a leitura muda quando o nulo é fraco demais** — a `LT-004` em números, no próprio lab.
Se `|zTriagem_k(W)|` for muito maior que `|zTriagem_k(R)|`, está medido que a diferença
"aparente" contra `W` era da margem de `ω`, não do objeto. **PROIBIDO** usar `W` como
evidência a favor ou contra qualquer hipótese do lab.

---

## Ground truth (§30 / Artigo 4.3) — ANTES de qualquer número novo

O script **aborta** se `GT1`–`GT3` falharem. `GT4` e `GT5` bloqueiam **só** o item a que
pertencem.

- **GT1** — `countK3K4K5Bitset` (**cópia literal** de `B005-celula-por-construcao.js`
  linha 110) contra `K_10` (**120** / **210** / **252**) e `K_12` (**220** / **495** /
  **792**). Emitir os 6.
- **GT2** — reprodução **bit-exata** de `delta3`, `delta4`, `delta5` contra
  `pesquisa/lab/scratch/B004-parcial.json` em **`TCG` n=60**
  (`reproduzB004_delta3/4/5` — mesmos nomes do B-005, **não renomear**). Garante que
  `swapNull`, os seeds `1009 + 7919·i`, o offset `escala·104729` e o alvo `20·m` estão
  **inalterados**. Valores de conferência, da `N-004` §1: `delta3 = 0,94258107965713`,
  `delta4 = 0,84142143120268`, `delta5 = 0,71543035648424`. Se não reproduzir bit-exato,
  **PARE**.
  **Ressalva de asserção obrigatória (LT-014):** declare por extenso **quais variáveis
  entram no critério de PASS** — a `N-004` §1 comparou cinco por `k` (`delta_k` a 1e−12,
  `N_k` inteiro exato, `null_kMean` a 1e−9). Repita esse critério e escreva-o.
- **GT3 (o construtor novo, e é a checagem mais forte deste briefing)** —
  `incidenciaReproduzTCG`: o grafo de disjunção das linhas de `B(n)` **sem nenhum swap**
  tem de ser **idêntico ao `tcgEdges(n)`** (linha 176 do B-005), aresta por aresta, nas 4
  escalas: mesmo `m` **e** mesma lista ordenada de arestas. Emitir `mIncidencia`,
  `mTcg` e o booleano. Se falhar, a matriz de incidência está errada e **nada mais vale**:
  **PARE**.
  Conferência à mão, para o executor: em `n = 60` o `TCG` tem `m = 1101`
  (`N-004` §2, coluna `m`).
- **GT4 (itens 1 e 3)** — `margensPreservadas`: depois dos swaps bipartidos, `ω(i)`
  **vértice a vértice** e a multiplicidade **primo a primo** idênticas às de `B(n)`
  (comparação posicional, **não** de multiconjunto). Booleano por realização; tem de ser
  `true` nas 20 de cada escala. Emitir também `swapsAceitosBipartido` e
  `alvoSwapsBipartido` — se `swapsAceitosBipartido < alvoSwapsBipartido` em qualquer
  realização, **dizer** (é a mesma disciplina de `minAccepted4` vs `targetAccepted4`).
- **GT5 (item 4)** — `multiplicidadesPreservadasW = true` e `omegaNaoPreservadoW`
  reportado (esperado `true`).

**§44 — o gate não dispara, e digo por quê.** Nenhum item produz fórmula fechada nem
ajusta parâmetro. `⌊n/p⌋` é a contagem exata de múltiplos de `p` em `[1,n]`, usada como
**margem de construção**, não como modelo ajustado. Nenhuma quantidade aritmética é
alegada como identidade.

---

## Nomes exatos das métricas (conferidos no código-fonte — LT-006)

Lidos em `pesquisa/lab/scratch/B005-celula-por-construcao.js`. **Reusar sem renomear.**

**Já emitidas por `medirContraSwap` (linha 310):** `m`, `W`, `vertices`, `N3`, `N4`, `N5`,
`null3Mean`, `null4Mean`, `null5Mean`, `null3Std`, `null4Std`, `null5Std`, `null4Min`,
`null4Max`, `null5Min`, `null5Max`, `null3Median`, `null4Median`, `null5Median`, `delta3`,
`delta4`, `delta5`, `delta3Mediana`, `delta4Mediana`, `delta5Mediana`, `assimetriaNull3`,
`assimetriaNull4`, `assimetriaNull5`, `absDev4`, `absDev5`, `sigmaRelPorSeed4`,
`sigmaRelPorSeed5`, `erroPadraoMedia4`, `erroPadraoMedia5`, `erroPadraoMediaRel4`,
`erroPadraoMediaRel5`, `minAccepted4`, `targetAccepted4`, `minAccepted5`,
`targetAccepted5`, `seeds`.

**Já emitidas por `grausDe` (linha 293):** `grauMedio`, `grauMin`, `grauMax`, `cvGraus`,
`nUniversais`.
**Já emitida por `estimaWordOps` (linha 354):** `wordOpsEstimadas`.
**Já emitida por `recDeMedicao` (linha 362):** `maiorKComN_kPositivo`.
**Funções a reusar como cópia literal, com a linha de origem:** `countK3K4K5Bitset`
(110), `rowsFromEdges` (96), `tcgEdges` (176), `primosDistintos` (183), `swapNull` (242),
`mulberry32` (75), `median` (67), `skewness` (68), `coprimeEdgesPorGcd` (203, para o
`GT3` por caminho independente, se o executor quiser um terceiro cruzamento).

**NOVAS — o script deste briefing terá de emiti-las, com exatamente estes nomes:**
`familiaReal` (`"incidenciaR"` | `"incidenciaF"` | `"incidenciaW"` | `"TCG"`),
`nullEnsemble` (`"swap"`), `ensembleTriagem` (`"R"` | `"F"` | `"W"`), `nRealizacoes`,
`densidade`, `mIncidencia`, `mTcg`, `incidenciaReproduzTCG`, `margensPreservadas`,
`multiplicidadesPreservadasW`, `omegaNaoPreservadoW`, `cvOmegaW`, `cvOmegaTCG`,
`produtoViavelOK`, `trocasRejeitadasPorProduto`, `radicalMaximoEnsemble`,
`swapsAceitosBipartido`, `alvoSwapsBipartido`,
`deltaTriagemMedio_3`, `deltaTriagemMedio_4`, `deltaTriagemMedio_5`,
`deltaTriagemStd_3`, `deltaTriagemStd_4`, `deltaTriagemStd_5`,
`deltaTriagemMin_3`, `deltaTriagemMin_4`, `deltaTriagemMin_5`,
`deltaTriagemMax_3`, `deltaTriagemMax_4`, `deltaTriagemMax_5`,
`zTriagem_3`, `zTriagem_4`, `zTriagem_5`,
`tcgDentroDaFaixa_3`, `tcgDentroDaFaixa_4`, `tcgDentroDaFaixa_5`,
`deltaTcgReferencia_3`, `deltaTcgReferencia_4`, `deltaTcgReferencia_5`,
`cvGrausMedioEnsemble`, `cvGrausStdEnsemble`, `densidadeMediaEnsemble`,
`densidadeStdEnsemble`, `nUniversaisMedioEnsemble`, `grauMedioEnsemble`, `mMedioEnsemble`.

Mediana e assimetria continuam **sensibilidade declarada ao lado** (LT-011 / LOG item 13);
**o baseline pré-registrado é `delta_k` pela MÉDIA e não muda.**

---

## Faixas de dados (este briefing NÃO abre faixa nova)

Autorizadas — **todas já contaminadas**:

- `TCG_n`, `n ∈ {30, 40, 50, 60}` — grafo base da incidência, referência, e `GT2` (n=60).
  Contaminadas desde o B-002/B-003/B-004/B-005;
- ground truth: `K_10`, `K_12`.

Os três ensembles (`R`, `F`, `W`) são **derivados** de `B(n)` nessas mesmas escalas —
não são faixa de dados nova do objeto de estudo, e nenhum holdout é tocado. **Registrar
na nota que este briefing gastou zero faixa limpa** — é raro no histórico do lab e vale
dizer.

### PROIBIDO TOCAR

`INT`/`COMP` com `n ∈ {80, 100, 120}` (**o holdout — intacto desde 28/jul**) ·
`INT`/`COMP` com `n ∈ 62…79` · `COMP[61,122]` (já medida na `N-004`; nada aqui precisa
dela) · `TCG` com `n > 60` · **qualquer grafo de Paley** (ramo encerrado pela `N-003`;
nenhum item precisa) · as famílias `K(P,2)`/`K(P,3)` (medidas na `N-004`; nenhum item
precisa) · o regime analítico `NS_ANALYTIC` do `exp07`.

### PROIBIDO FAZER

Laço quíntuplo sobre adjacência (usar `countK3K4K5Bitset`) · configuration model
**de grafo** (Newman/Chung–Lu — o swap **bipartido** deste briefing é sobre a matriz de
incidência e **não** é o configuration model proibido pelo LOG item 2; a proibição do LOG
é sobre perseguir forma fechada de `δ_∞(3)` por Newman/Chung–Lu, e nada aqui faz isso) ·
**qualquer ajuste de curva** em `δ_k` contra `k`, `n`, `densidade`, `cvGraus` ou
`zTriagem` (LT-007 — são 4 pontos) · alterar o null pré-registrado (seeds, alvo `20·m`,
offset) · tratar universais probabilisticamente · rotina de clique máxima · agregar
células de `k` diferentes num único número (LT-010) · reusar as famílias de seeds
`1009+7919·i` ou `3001+7919·j` para os ensembles novos · escrever em `codigo/`,
`hipoteses.md`, `avancos.md`, `diario.md`, `LOG_PESQUISA.md`, `propostas/fila.md`,
`estado.md` ou `_governanca/` · rodar veredito · promover qualquer coisa · escrever
proposta.

---

## Orçamento da exploração

- **Teto de parede: 90 min.** Referência honesta: a `N-004` item 1 fez 20 realizações ×
  4 escalas × 20 seeds em **49,6 s**; este briefing tem **três** ensembles da mesma
  forma, logo a ordem esperada é **2–4 min**. Se passar de 20 min, algo está errado —
  imprima onde.
- **Checkpoint incremental OBRIGATÓRIO** em `pesquisa/lab/scratch/B006-parcial.json` ao
  fim de **cada (item, ensemble, escala)** — LT-009. Ao estourar o teto, **PARE e escreva
  a nota a partir do checkpoint: nota parcial honesta é entrega válida; nota ausente não
  é.**
- **Teto por escala: `1e9`** operações de palavra estimadas. Imprimir
  `wordOpsEstimadas` **antes** de cada escala e **pular** a que estourar, registrando em
  `puladas`. Aborto por escala em **600 s**. (Referência: o máximo efetivamente rodado na
  `N-004` foi `6,972·10⁷`.)
- **Ordem de corte, se faltar orçamento** — cortar **escala**, nunca seeds nem null
  (LT-009): item 4 inteiro (`W`) → `n=60` do item 3 → item 3 inteiro (`F`) → `n=60` do
  item 1. **O item 1 em `n ∈ {30,40,50}` é o mínimo entregável**; abaixo disso a nota
  não responde nada e é melhor dizer isso.
- Scripts descartáveis **somente** em `pesquisa/lab/scratch/`, nome sugerido
  `B006-triagem-incidencia.js`. **Nada em `codigo/`.**

---

## Formato da nota esperada

`pesquisa/lab/notas/N-005-*.md`, seguindo `TEMPLATE-nota.md` e o padrão da **`N-004`**
(hoje o melhor exemplar do lab). Obrigatórios: ground truth **antes** dos números novos,
com PASSOU/FALHOU por item e o **critério de PASS escrito** (LT-014) · `⟨θ⟩ ± σ` **com
min/max** em toda medição (§28) · separação em σ **de uma realização**, não só em
erro-padrão da média · escalas onde uma realização **não** separaria, **nomeadas** ·
o portão de comparabilidade **na mesma tabela** que o `TCG_n` · a escada `R`/`F`/`W`
lida **por célula**, nunca agregada · faixas tocadas · escalas puladas com motivo ·
o que é validação de literatura vs razão nova do lab · "o que parece estrutura" /
"o que parece ruído" · recomendação (descartar / explorar mais / propor).

---

## Fraqueza que o diretor levanta contra o próprio briefing

Escrita antes de despachar, para que a nota já a responda (Passo 5.3).

**A fraqueza principal: o desfecho mais provável do item 1 é "dentro da faixa", e ele
encerra a alegação central do lab.** A heurística CRT diz que
`|A_p ∩ A_q| = ⌊n/pq⌋ ≈ (n/p)(n/q)/n` — que é **exatamente** a interseção esperada sob
sorteio com margens fixas. Ou seja: **a divisibilidade em `{1..n}` é, em primeira ordem,
indistinguível de um sistema de conjuntos aleatório com as mesmas margens**, e o
ensemble `R` foi construído para casar precisamente isso. Se o déficit do `TCG_n` vive na
primeira ordem, ele vai reaparecer no ensemble e `zTriagem_k` vai dar ≈ 0.

**Isso não é motivo para não rodar — é o motivo para rodar, e agora.** Se for esse o
desfecho, o lab descobre com **um item de minutos** que quatro ciclos de `δ_k` mediram
combinatória de incidência, não aritmética; e descobre **antes** de gastar a última
tentativa do Artigo 6.3 numa proposta que a revisão adversarial mataria com exatamente
esse argumento. É o padrão da `LT-012`: o controle que encerrou o ramo Paley custou
17,9 s e existia desde o começo.

**Segunda fraqueza, e ela é de leitura:** se o item 1 der "fora da faixa", a tentação
imediata é escrever *"há estrutura aritmética residual"*. **Não é o que estaria medido.**
O item 3 existe justamente para dividir esse desfecho em duas leituras muito diferentes
(viabilidade de produto vs resíduo verdadeiro), e a tabela de escada acima **já fixa qual
frase cabe em cada caso**. A nota não deve escolher a frase; deve ler a tabela.

**Terceira, menor:** o ensemble `R` altera a distribuição de graus do grafo real em
relação ao `TCG_n` (um vértice que troca o primo 2 pelo primo 53 ganha ~`n/2` vizinhos).
Como cada realização é medida contra o **seu próprio** null grau-preservado, isso não
invalida `δ_k` — mas **muda o que está sendo comparado**, e é por isso que o portão de
comparabilidade é obrigatório e vem antes. Se a densidade do ensemble se afastar da do
`TCG_n`, a comparação está confundida com densidade, que é o defeito que a `COMP` já
custou uma vez a este lab (`N-003` §7).
