# B-005. A célula do `D-001` por construção (Kneser), e a calibração do zero de `δ`

Emitido em: 2026-07-29 (ciclo do diretor)
Executor: Sonnet
Entregável: nota `N-004` em `pesquisa/lab/notas/`
Origem: nota `N-003` (B-004), recomendação **"explorar mais — no TCG, e com a célula
do `D-001` atacada por construção sintética, não por recorte aritmético"**, acatada
integralmente.

> **O que este ciclo aceitou da `N-003`, e que já está aplicado abaixo:**
> (i) o **ramo Paley está encerrado por medida própria**, não só rebaixado pela
> literatura — `δ_k` não separa `P_q` de um circulante regular aleatório em k=4,5
> (6/6 células dentro da faixa do ensemble, 0,05–1,17 σ). Nenhum item deste
> briefing toca Paley;
> (ii) o **recorte aritmético do domínio está esgotado** como caminho para a célula
> "regular + exclusão": `INT[n,2n]` e `COMP[n,2n]` reprovaram o portão de `cvGraus`
> em 8/8 células, por mecanismos **opostos**;
> (iii) o TCG tem **dois nulos** (swap microcanônico + β canônico) e o déficit
> sobrevive aos dois — **e isso não conta como segunda evidência independente de
> conteúdo aritmético**, como a própria `N-003` §5.2 declara.

---

## Declaração de consulta ao brain (pré-condição — `AGENTS.md` §1, protocolo)

Consultados neste ciclo, nesta ordem: `brain/.research/STATE.md`,
`brain/.research/RETRACTIONS.md` (R-01…R-13) e `brain/REGISTRY.md`, este último por
**termos técnicos exatos** e não só por tema (LT-008). Termos **novos** buscados,
porque os objetos deste briefing são novos: `Kneser`, `interseç`/`intersec`,
`hipergrafo`/`hypergraph`, `sintétic`/`sintetic`, `bloco`/`block design`, `Steiner`,
`Latin`, `regular`, `exclus`, `sequência de graus`, `circulante`, `cvGraus`,
além de `coprimalidade`, `coprime`, `clique`, `grafo`.

| ID | status | relação com este briefing |
|---|---|---|
| `C-100`, `C-101`, `C-105` | ✅ CONFIRMADOS | espectro do **grafo de coprimalidade** (`λ₁/N → 0.67846226`, energia `6/π²`). Mesmo objeto do lado TCG, **observável diferente** (espectro, não contagem de clique nem razão contra null). Precedente interno mais próximo; citar como tal se a nota falar do TCG como objeto |
| `C-074`, `C-075` | ✅ CONFIRMADOS | fórmulas fechadas `c₄(P_p)`/`c₅(P_p)`. **Não entram neste briefing** — nenhum item toca Paley. Registrados para que a nota não os invoque por hábito |
| `C-076`…`C-083` | ✅ CONFIRMADOS | fronteira F-09, cliques em **grafos de Paley** (`ω(P_p)`, lei dimensional `R_k = 2^{k(k−2)/2}`, atualização incremental `C(G±e)`). Nenhum trata de **grafo de Kneser**, de contagem contra null grau-preservado, nem de razão `δ_k` |
| `C-021` | ✅ CONFIRMADO | isomorfismo crivo↔clique. Adjacente conceitual ("exclusão do crivo vira estrutura de clique"), **sem** quantidade compartilhada com este briefing |
| R-01…R-13 | retratações | **nenhuma toca** coprimalidade, grafos de Kneser, ensembles regulares, swap grau-preservado ou `δ_k`. R-13 é do `STV` sobre `c₅(Γ)`/`c₇` — objeto diferente, e não é reutilizada aqui |

**Ausências registradas (§17 — não achar não prova originalidade).** Zero
ocorrências no `REGISTRY.md` de: `Kneser` (0), `intersec` (0), `hipergrafo`/
`hypergraph` (0), `sintétic` (0), `block design`/`Steiner`/`Latin` (0), `regular`
(0), `exclus` (0), `circulante` (0), `cvGraus` (0), `sequência de graus` (0).
`coprimalidade` aparece 4× (todas em `C-100`/`C-101` e na fronteira F-05/F-03,
espectro) e `clique` 12× (todas em F-09, Paley).

**Teto de recompensa declarado antes de gastar o slot (Artigo 5.3 / Passo 5.4).**
O grafo de Kneser `K(P,r)` é objeto clássico e **fartamente estudado**; a contagem
`N_k(K(P,2))` é um emparelhamento parcial de `K_P` e tem **forma fechada elementar**
(usada aqui como ground truth, §30, não como achado). O denominador também está
coberto: sendo `K(P,r)` **exatamente regular**, o null de swap cai **dentro** da
faixa `‖Δ‖_∞ ≤ n^{1/2+ε}` de Greenhill–Isaev–McKay que a `L-002` verificou verbatim
— a mesma faixa que cobre `P_q` e **exclui** o TCG. Consequência, declarada agora e
não depois: **nenhum número da família Kneser é candidato a descoberta deste lab.**
Ela entra como **objeto de controle** — é a célula que falta na tabela 2×2 do
`D-001`, e o valor do item é **decisional**, não numérico. Se a literatura já
entregar `δ_k(K(P,r))` de graça (item 2), melhor: o controle sai mais barato.

---

## Pergunta aberta

A leitura publicável do lab — *"o déficit `δ` é assinatura de heterogeneidade
aritmética de graus"* (Exp09) — continua **subdeterminada**, e agora se sabe por
quê: a tabela 2×2 do `D-001` tem duas células vazias e **o recorte de domínio não
as preenche**.

| | heterogêneo | regular |
|---|---|---|
| **com exclusão dura** | `TCG_n` — `δ₄ ≈ 0,84` | ⬅ **célula-alvo deste briefing** |
| **sem exclusão dura** | ⬅ ver §"A outra célula" | `P_q` / circulante — `δ ≈ 1` |

Duas perguntas, e as duas são baratas:

1. **Um grafo EXATAMENTE regular com exclusão dura tem déficit?** Se sim, exclusão
   sozinha basta e a Explicação A (heterogeneidade) deixa de ser necessária. Se não,
   a Explicação A ganha o controle que nunca teve.
2. **Quanto vale `δ_k` quando não há sinal nenhum?** O lab nunca mediu isso. Toda a
   sua leitura assume que `δ = 1` é o zero da estatística; a suposição é testável de
   graça e nunca foi testada.

---

## A outra célula: ela é ocupada pelo próprio null, e isso é o item 1

A célula "heterogêneo **sem** exclusão dura" parece vazia, mas não é: um grafo com a
sequência de graus do `TCG_n` e **nenhuma** regra aritmética é exatamente **uma
realização do null de swap**. Ou seja, a célula é ocupada por construção, e o valor
que ela produz é `δ_k = 1` **por definição do estimador** — não por medida.

Isso não a torna inútil; torna-a a **calibração do zero**. Medir uma realização do
null *como se fosse o grafo real*, contra um null fresco, responde: o estimador
`δ_k = N_k/⟨N_k(null)⟩` realmente devolve 1 quando não há sinal, nas escalas e com o
número de seeds que este lab usa? É o mesmo movimento que o item 1 do `B-004` fez
com o circulante — e que **encerrou o ramo Paley** —, agora aplicado ao lado TCG.

**Papéis, com as palavras que a `LD-005` exige:** a **realização do null de swap** é
o **grafo REAL**; um **null de swap fresco, com seeds disjuntos**, é o **null**.

---

## Itens — obrigatórios, na ordem dada (do mais barato para o mais caro, LT-009)

### Item 1 — CALIBRAÇÃO DO ZERO (obrigatório; o mais barato; rode primeiro)

Grafo real: **uma realização do null de swap grau-preservado do `TCG_n`**, para
`n ∈ {30, 40, 50, 60}`. Gere **20 realizações** com seeds `3001 + 7919·j`
(`j = 0..19`) mais offset `escala·104729` — **família de seeds deliberadamente
disjunta** da do null (`1009 + 7919·i`), para que o grafo real nunca coincida com
uma amostra do próprio null (diferença constante 1992 mod 7919; nunca colidem).

Null: **protocolo pré-registrado inalterado** — swap grau-preservado sobre o grafo
real, alvo `20·m` aceitos, 20 seeds `1009 + 7919·i`, offset `escala·104729`.

Reporte `⟨δ_k⟩ ± σ` **sobre as 20 realizações** (`deltaCalibMedio_3/4/5`,
`deltaCalibStd_3/4/5`), com min/max, para k = 3, 4, 5.

Ground truth interno do item: a realização tem de ter **exatamente** a sequência de
graus do `TCG_n` (o swap a preserva). Emita `grausIdenticosAoTCG` (booleano, por
escala). **Se falhar em qualquer escala, PARE o item e escreva por quê.**

**Leitura declarada ANTES de rodar:**
- `⟨δ_k⟩` a menos de 1 erro-padrão da média de **1** em k=3,4,5 → o zero está no
  lugar; todos os déficits do lab são lidos como estão;
- `⟨δ_k⟩` afastado de 1 por mais de 2 erros-padrão da média, com sinal consistente
  entre escalas → **o estimador tem viés**, e **todo** `δ_k` já reportado pelo lab
  precisa ser corrigido por esse deslocamento. Escreva o número; **não** o
  interprete, **não** proponha correção, **não** altere nenhum baseline.

### Item 2 — LITERATURA (obrigatório; custo zero de computação; registrar como `L-003`)

Fontes **primárias verificadas** (PDF ou artigo original lido, não resumo de busca —
a `L-002` já pagou o preço de conferir e deve ser o padrão). Registrar por extenso
em `pesquisa/direcoes.md`, seção "Levantamentos bibliográficos", entrada **`L-003`**.

- **(a)** O grafo de Kneser `K(P,r)` (vértices = `r`-subconjuntos de `[P]`, aresta
  ⟺ conjuntos disjuntos): há literatura sobre **contagem de cliques** `N_k` nele?
  A identificação "clique de `K(P,r)` = família de `r`-conjuntos dois a dois
  disjuntos = emparelhamento parcial (`r=2`)" é padrão? Nomeie a fonte.
- **(b)** **Random intersection graphs** (Karoński–Scheinerman–Singer-Cohen e
  sucessores) são o análogo aleatório desta construção. Há resultado de contagem de
  subgrafos/cliques neles? Isso é literatura que **antecipa** o item 3?
- **(c)** A família "grafo de coprimalidade sobre inteiros livres de quadrados com
  exatamente `r` fatores primos" — que é `K(P,r)` com os primos como rótulos — tem
  nome publicado? (Relevante ao `D-002` e à ideia de "dial" do `LOG_PESQUISA.md`.)
- **(d)** Confirme ou refute, na fonte primária de Greenhill–Isaev–McKay já lida na
  `L-002`, que um grafo **exatamente regular** satisfaz a condição (1.2) com
  `‖Δ‖_∞ = 0`. Se sim, diga com todas as letras que o denominador do item 3 está
  **dentro** da faixa coberta pela literatura — é o que fixa o teto de recompensa
  declarado acima.

Ausência também se registra (§17).

### Item 3 — A CÉLULA, POR CONSTRUÇÃO: `K(P,2)` (obrigatório; **maior valor**)

Família: **grafo de Kneser `K(P,2)`**, `P ∈ {9, 10, 11, 12}`.

Por que ela preenche a célula, e por construção, não por sorte:
- **regular EXATAMENTE** — `K(P,r)` é vértice-transitivo, logo todo grau vale
  `C(P−r, r)` e `cvGraus = 0` **exatamente**, como `P_q`. O portão que `INT` e `COMP`
  reprovaram, esta família passa por definição;
- **exclusão dura** — aresta ⟺ conjuntos disjuntos, logo clique ⟺ conjuntos dois a
  dois disjuntos ⟺ **cada rótulo usado no máximo uma vez**. É a mesma forma lógica
  de "no máximo um múltiplo de `p` por clique", com os primos substituídos por
  rótulos permutáveis. Removeu-se a heterogeneidade **mantendo** a exclusão — que é
  exatamente o que o `D-001` pede e o que o recorte aritmético não conseguiu.

Parâmetros, e por que estes (densidade casada com o `TCG_n`, que é 0,622–0,637):

| `P` | \|V\| = C(P,2) | grau = C(P−2,2) | densidade | `omegaTeorico` = ⌊P/2⌋ |
|---:|---:|---:|---:|---:|
| 9 | 36 | 21 | 0,6000 | **4** |
| 10 | 45 | 28 | 0,6364 | 5 |
| 11 | 55 | 36 | 0,6667 | 5 |
| 12 | 66 | 45 | 0,6923 | 6 |

**`P = 10` é a escala melhor casada com o TCG** (densidade 0,636 contra 0,627–0,637;
`|V| = 45` dentro de `n ∈ [30,60]`).

**Aviso de degenerescência, declarado ANTES e não descoberto depois** (é a lição que
a `COMP` cobrou na `N-003`): em `P = 9`, `omegaTeorico = 4`, logo **`N₅ = 0` e
`delta5` é DEGENERADO** — exclua-o da leitura, exatamente como a `N-003` fez com
`COMP` e a `N-002` com `P_29`. `k = 5` só é legível em `P ≥ 10`.

Emitir, **antes de qualquer contagem de clique** (portão, como no item 3 do B-004):
`cvGraus`, `grauMedio`, `grauMin`, `grauMax`, `nUniversais`, `densidade`,
`grauTeorico`, `grauRegularOK`. **`cvGraus` tem de ser 0 e `grauRegularOK` tem de ser
`true`; se não for, o construtor está errado — PARE e diga.**

Depois, medir contra o **null de swap inalterado** (mesmo protocolo, 20 seeds) e
emitir toda a bateria padrão de `medirContraSwap` (§"Nomes exatos").

**Leitura declarada ANTES de rodar:**
- **`δ_k ≈ 1`** (dentro do ruído) → **Explicação A confirmada**: exclusão dura sem
  heterogeneidade **não** gera déficit, e a leitura do Exp09 ganha o controle que lhe
  falta desde 26/jul;
- **`δ_k < 1` com separação clara** → **Explicação B viável**: exclusão sozinha basta,
  e a formulação do lab deixa de poder ser "heterogeneidade aritmética" **sem
  qualificador**. Os números de todos os experimentos continuam válidos; muda a
  interpretação.

**Restrição de leitura, e ela é obrigatória (LT-010).** A **magnitude** de
`δ_k(K(P,2))` **não** é comparável à do `TCG_n`: a exclusão do Kneser é muito mais
dura (só `P` rótulos, cada vértice consome 2; a coprimalidade em `{1..n}` tem
`π(n)` primos e a maioria dos vértices consome poucos). O entregável deste item é a
**resposta binária** "há déficit sim/não", mais o sinal. **PROIBIDO** concluir
"o déficit do TCG é X % exclusão e Y % heterogeneidade" a partir daqui — a
decomposição exigiria um dial de força de exclusão a densidade fixa, que este
briefing **não** autoriza e cuja construção fica registrada como direção futura.

### Item 4 — DESCONFUNDIR DENSIDADE: `K(P,3)` (obrigatório)

A `N-003` §7 registrou que o efeito da `COMP[n,2n]` (`δ₄` = 0,126–0,187, o maior do
lab) está **confundido com densidade** (0,33–0,38 contra 0,60–0,64 das outras
famílias) e não foi desconfundido. `K(P,3)` resolve isso e preenche a célula na
mesma faixa de densidade:

| `P` | \|V\| = C(P,3) | grau = C(P−3,3) | densidade | `omegaTeorico` = ⌊P/3⌋ |
|---:|---:|---:|---:|---:|
| 10 | 120 | 35 | 0,2941 | 3 |
| 11 | 165 | 56 | 0,3415 | 3 |
| 12 | 220 | 84 | 0,3836 | 4 |

**Aviso de degenerescência, de novo declarado antes:** `omegaTeorico` = 3, 3, 4 →
**`N₅ = 0` nas três escalas e `N₄ = 0` em `P ∈ {10,11}`**. Emita-os, marque-os como
degenerados e **não os leia**. O item é sobre **k = 3** (e k=4 só em `P=12`). Isto é
esperado e não é falha do item: é a mesma exclusão dura vista numa densidade baixa.

Mesmo portão (`cvGraus` = 0, `grauRegularOK`) e mesma bateria de métricas.

**Leitura declarada:** comparar `δ₃(K(11,3))` (regular, exclusão, ρ = 0,342) com
`δ₃(COMP[n,2n])` (heterogêneo, exclusão, ρ = 0,33–0,38, valores já medidos na
`N-003`: 0,613–0,629). É o **par bem casado em densidade** que faltava. Se os dois
derem déficits da mesma ordem, a densidade explica o efeito da `COMP` melhor que a
heterogeneidade; se `δ₃(Kneser)` for muito maior, sobra papel para a heterogeneidade.
**Declarar a comparação como observação, não como decisão** — as duas famílias
diferem também em `|V|` e no mecanismo de exclusão.

### Item 5 — O `N₅ = 0` DA `COMP` QUE A `N-003` DECLAROU E NÃO PÔDE MEDIR (obrigatório; menor)

A `N-003` §2.3 registrou textualmente: *"precisei de `n = 61` para dar qualquer
leitura de k=5 na `COMP` e NÃO a toquei"*. **Este briefing autoriza `n = 61`, e
somente 61** — `n ∈ 62…79` continua **proibido**, e o holdout `n ∈ {80,100,120}`
continua **intocável**.

Medir `COMP[61, 122]` com o protocolo padrão, emitindo o portão de graus e
`delta3/delta4/delta5`.

**Predição pré-registrada, com aritmética explícita:** todo composto de `[n,2n]` tem
fator primo `≤ √(2n)`; conjunto de compostos dois a dois coprimos consome
primos-mínimos distintos, logo `ω(COMP[n,2n]) ≤ π(√(2n))`. Em `n ≤ 60`,
`√(2n) ≤ 10,95` ⟹ `π = 4` (2,3,5,7) — **e a `N-003` mediu exatamente 4**. Em
`n = 61`, `√122 = 11,045` ⟹ `π = 5`, e o limite é **atingível** (ex.:
`{64, 111, 115, 119, 121}` = `{2⁶, 3·37, 5·23, 7·17, 11²}`, todos em `[61,122]`,
dois a dois coprimos). **Predição: `N₅(COMP[61,122]) > 0`, e `maiorKComN_kPositivo`
≥ 5.** Reporte se bateu ou não. **Não ajuste nada; não extrapole para outros `n`.**

---

## Ground truth (§30 / Artigo 4.3) — ANTES de qualquer número novo

O script **aborta** se GT1–GT3 falharem. GT4 bloqueia **só** o item ao qual pertence.

- **GT1** — `countK3K4K5Bitset` (cópia **literal** de `B004-heterogeneidade-vs-exclusao.js`
  linha 102) contra `K_10` (120 / 210 / 252) e `K_12` (220 / 495 / 792). Emitir os 6.
- **GT2** — reprodução **bit-exata** de `delta3`, `delta4`, `delta5` contra
  `pesquisa/lab/scratch/B004-parcial.json` em **`TCG` n=60** e **`COMP` n=60**
  (`reproduzB004_delta3/4/5`). Garante que `swapNull`, os seeds e o alvo `20·m` estão
  inalterados. Se não reproduzir bit-exato, PARE.
- **GT3 (construtor de Kneser, o código novo)** — três checagens independentes:
  1. **`K(5,2)` é o grafo de Petersen**: `|V| = 10`, `|E| = 15`, 3-regular,
     **livre de triângulos** (`N3 = 0`). Emitir `petersenOK`;
  2. **regularidade exata**: todo grau `= C(P−r,r)` em **todas** as escalas dos itens
     3 e 4. Emitir `grauRegularOK` por escala;
  3. **oráculo fechado de contagem** — para `r = 2`, o número de cliques de tamanho
     `k` é o número de emparelhamentos parciais de tamanho `k` em `K_P`:
     `N_k = P! / ((P−2k)! · 2^k · k!)`; para `r = 3`,
     `N_k = P! / ((P−3k)! · (3!)^k · k!)` (zero quando `rk > P`). Conferir contra o
     contador por bitset em **todas** as escalas. Emitir `formulaMatchingN3`,
     `formulaMatchingN4`, `formulaMatchingN5` e `formulaMatchingOK`.
     Valores para conferência à mão: `N₃(K(9,2)) = 1260`, `N₄(K(9,2)) = 945`,
     `N₅(K(9,2)) = 0`, `N₅(K(10,2)) = 945`, `N₅(K(12,2)) = 62 370`.
     **Isto é identidade combinatória, não fórmula empírica — o gate do §44 não
     dispara** (nenhuma quantidade aritmética, nenhum ajuste).
- **GT4 (item 1)** — `grausIdenticosAoTCG = true` em todas as escalas.

---

## Nomes exatos das métricas (conferidos no código-fonte — LT-006)

**Já emitidas por `medirContraSwap` (`B004-heterogeneidade-vs-exclusao.js` linha 329)
— reusar com estes nomes, sem renomear:** `m`, `W`, `vertices`, `N3`, `N4`, `N5`,
`null3Mean`, `null4Mean`, `null5Mean`, `null3Std`, `null4Std`, `null5Std`,
`null4Min`, `null4Max`, `null5Min`, `null5Max`, `null3Median`, `null4Median`,
`null5Median`, `delta3`, `delta4`, `delta5`, `delta3Mediana`, `delta4Mediana`,
`delta5Mediana`, `assimetriaNull3`, `assimetriaNull4`, `assimetriaNull5`, `absDev4`,
`absDev5`, `sigmaRelPorSeed4`, `sigmaRelPorSeed5`, `erroPadraoMedia4`,
`erroPadraoMedia5`, `erroPadraoMediaRel4`, `erroPadraoMediaRel5`, `minAccepted4`,
`targetAccepted4`, `minAccepted5`, `targetAccepted5`, `seeds`.

**Já emitidas por `grausDe` (linha 309):** `grauMedio`, `grauMin`, `grauMax`,
`cvGraus`, `nUniversais`.
**Já emitida por `estimaWordOps` (linha 372):** `wordOpsEstimadas`.

**NOVAS — o script deste briefing terá de emiti-las, com exatamente estes nomes:**
`familiaReal` (`"kneser"` | `"swapNullRealizacao"` | `"COMP"`), `nullEnsemble`
(`"swap"`), `kneserP`, `kneserR`, `densidade`, `grauTeorico`, `grauRegularOK`,
`omegaTeorico`, `maiorKComN_kPositivo` (∈ {0,3,4,5} — **substitui** o cálculo de ω
verdadeiro; é o bastante para detectar degenerescência e **não** exige rotina de
clique máxima), `petersenOK`, `formulaMatchingN3`, `formulaMatchingN4`,
`formulaMatchingN5`, `formulaMatchingOK`, `gt3KneserOK`, `reproduzB004_delta3`,
`reproduzB004_delta4`, `reproduzB004_delta5`, `grausIdenticosAoTCG`, `nRealizacoes`,
`deltaCalibMedio_3`, `deltaCalibMedio_4`, `deltaCalibMedio_5`, `deltaCalibStd_3`,
`deltaCalibStd_4`, `deltaCalibStd_5`.

A convenção de mediana/assimetria continua sendo **sensibilidade declarada ao lado**
(LT-011). **O baseline pré-registrado é `delta_k` pela MÉDIA** e não muda.

---

## Faixas de dados autorizadas (tudo aqui fica CONTAMINADO)

- `TCG_n`, `n ∈ {30, 40, 50, 60}` — item 1 e GT2. **Já contaminadas** (B-002/3/4);
- **`K(P,2)`, `P ∈ {9, 10, 11, 12}`** — família NOVA, contaminada agora (item 3);
- **`K(P,3)`, `P ∈ {10, 11, 12}`** — família NOVA, contaminada agora (item 4);
- **`COMP[61, 122]`** — escala NOVA, contaminada agora (item 5). Custo deliberado e
  autorizado: converte um degenerado declarado em número e testa uma predição;
- `COMP[n,2n]`, `n = 60` — GT2. Já contaminada;
- ground truth: `K_10`, `K_12`, `K(5,2)` (Petersen).

### PROIBIDO TOCAR

`INT`/`COMP` com `n ∈ {80, 100, 120}` (holdout novo) · `INT`/`COMP` com
`n ∈ 62…79` · `TCG` com `n > 60` · **qualquer grafo de Paley** (o ramo está
encerrado; nenhum item precisa dele) · o regime analítico `NS_ANALYTIC` do `exp07`.

### PROIBIDO FAZER

Laço quíntuplo sobre adjacência (usar `countK3K4K5Bitset`) · configuration model
(Newman/Chung–Lu) · **qualquer ajuste de curva** em `δ_k` contra `k`, `P`, `n`,
`densidade` ou `cvGraus` (LT-007 — são 4 pontos) · alterar o null pré-registrado
(seeds, alvo `20·m`, offset) · tratar universais probabilisticamente · rotina de
clique máxima · escrever em `codigo/`, `hipoteses.md`, `avancos.md`, `diario.md`,
`LOG_PESQUISA.md`, `propostas/fila.md`, `estado.md` ou `_governanca/` · rodar
veredito · promover qualquer coisa · escrever proposta.

---

## Orçamento da exploração

- **Teto de parede: 90 min.** A `N-003` gastou 32,8 s (0,6 %); este briefing é da
  mesma ordem. **Checkpoint incremental OBRIGATÓRIO** em
  `pesquisa/lab/scratch/B005-parcial.json` ao fim de **cada (item, família, escala)**
  — LT-009. Ao estourar, PARE e escreva a nota a partir do checkpoint: **nota parcial
  honesta é entrega válida; nota ausente não é.**
- **Teto por escala: `1e9` operações de palavra estimadas.** Imprimir
  `wordOpsEstimadas` **antes** de cada escala e **pular** a que estourar, registrando
  o motivo em `puladas`. Aborto por escala em **600 s**.
- **Ordem de corte, se faltar orçamento** (cortar escala, **nunca** seeds nem null —
  LT-009): `P=12` do item 4 → item 4 inteiro → item 5 → `P=12` do item 3.
- Scripts descartáveis **somente** em `pesquisa/lab/scratch/`, nome sugerido
  `B005-celula-por-construcao.js`. Nada em `codigo/`.

---

## Formato da nota esperada

`pesquisa/lab/notas/N-004-*.md`, seguindo `TEMPLATE-nota.md` e o padrão da `N-003`
(que é o melhor exemplar do lab). Obrigatórios: ground truth **antes** dos números
novos, com PASSOU/FALHOU por item · `⟨θ⟩ ± σ` **com min/max** em toda medição (§28) ·
separação explícita em σ **de uma realização**, não só em erro-padrão da média ·
escalas onde uma realização **não** separaria, **nomeadas** · faixas tocadas ·
escalas puladas com motivo · o que é validação de literatura vs razão nova do lab ·
"o que parece estrutura" / "o que parece ruído" · recomendação
(descartar / explorar mais / propor).

---

## Fraqueza que o diretor levanta contra o próprio briefing

Escrita antes de despachar, para que a nota já a responda (Passo 5.3):

**O item 3 vai dar déficit, e grande — e o risco é que isso seja quase
definicional.** Aritmética de guardanapo: `N₃(K(9,2)) = 1260` contra
`C(36,3)·0,6³ ≈ 1542` num grafo aleatório de mesma densidade, e em `k=5` a razão cai
muito mais. O grafo de Kneser tem `ω = ⌊P/2⌋` (4 a 6) enquanto um aleatório regular
de mesma densidade tem `ω` bem maior — logo `δ₅` deve sair na casa de 0,1 ou menos.
**Um déficit dessa magnitude não é o mesmo fenômeno do TCG (`δ₄ ≈ 0,84`), e tratá-lo
como se fosse seria repetir o erro que a `COMP` já custou.** Por isso o item vem com
a restrição de leitura acima: o entregável é **binário** (há déficit sem
heterogeneidade? sim/não), a magnitude **não** é comparável, e a decomposição
quantitativa fica explicitamente fora de escopo.

**Segunda fraqueza, menor:** se o item 2 achar que random intersection graphs já têm
contagem de cliques resolvida na literatura, o item 3 vira validação numérica
(Artigo 5.3) **no número** — mas continua valendo **como controle do `D-001`**, que é
uma pergunta interna do lab e não da literatura. Esse é o teto declarado; a nota deve
dizê-lo, não descobri-lo.
