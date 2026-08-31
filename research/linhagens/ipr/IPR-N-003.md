---
id: IPR-N-003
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
> - **origem legada:** `obsidian/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-003-celula-vazia-do-D001-e-segundo-null-do-TCG.md`
> - **digest da origem:** `086ff9b75c6a0883…`
> - **o original declara:** *"Validade: 3 ciclos (Artigo 6.4 — depois disso, virar proposta ou arquivar)"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `resultado_computacional`
> - **estado_epistemico:** `inconclusivo`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `referencia_primaria`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: B004-heterogeneidade-vs-exclusao.js, B003-k5-e-controle-mistura.js, exp07_beta_model_core.js, verificar-loop.js

---
# N-003. A célula do `D-001` continua vazia, o déficit Paley não sobrevive à triagem, e o TCG ganha seu segundo null

Briefing de origem: B-004 (`pesquisa/lab/briefings/B-004-heterogeneidade-vs-exclusao-e-segundo-null-do-TCG.md`)
Executada em: 2026-07-28
Validade: 3 ciclos (Artigo 6.4 — depois disso, virar proposta ou arquivar)

Script gerador (único) de **todos** os números computacionais desta nota:
`pesquisa/lab/scratch/B004-heterogeneidade-vs-exclusao.js`
Saída bruta / checkpoint: `pesquisa/lab/scratch/B004-parcial.json`
Log de console: `pesquisa/lab/scratch/B004-run.log`
Levantamento bibliográfico (item 2), por extenso: `pesquisa/direcoes.md`, seção
"Levantamentos bibliográficos", entrada **L-002**.

Execução: node v22.20.0; **32,8 s de parede** (teto do briefing: 90 min — usado **0,6 %**).
Os **4 itens do B-004 foram executados**, na ordem normativa (1 → 3 → 4, com o item 2 sem
computação). **Zero escalas puladas.** Nenhum teto (parede, `1e9` operações por escala,
600 s por escala) foi encostado, quanto mais estourado. Nenhuma faixa proibida foi tocada.

> **Três resultados, e o mais valioso é um negativo limpo.**
> 1. **(item 3, o `D-001`)** As **duas** famílias candidatas **reprovam o portão de
>    `cvGraus`**. A célula "regular + exclusão" **continua vazia** e `δ_k` dessas famílias
>    **não** pode ser lido como se ela estivesse preenchida. A previsão do diretor sobre a
>    `INT[n,2n]` está **confirmada por medida**: `nUniversais = π(2n) − π(n)` exatamente.
> 2. **(item 1)** O `δ_k` **não separa** `P_q` de um circulante regular aleatório: `P_101`
>    e `P_149` caem **dentro** da faixa observada do ensemble, a **0,05–1,17 σ** da média
>    dele. O ramo Paley **não sobrevive ao teste nulo de triagem** em k=4 e k=5.
> 3. **(item 4)** O TCG passa a ter **dois** nulos. O déficit sobrevive ao ensemble
>    canônico, **maior** que no microcanônico (17–19 % maior em `1−δ₄`) — e a `L-002` achou
>    a literatura que diz que essa diferença é esperada, não é bug.

---

## 1. Ground truth (§30 / Artigo 4.3) — rodado ANTES de qualquer número novo

| item | o que foi conferido | resultado |
|---|---|---|
| **GT1** | contador `countK3K4K5Bitset` (cópia literal de `B003-k5-e-controle-mistura.js` linha 133) contra `K_10` (C(10,3)=**120**, C(10,4)=**210**, C(10,5)=**252**) e `K_12` (**220**, **495**, **792**) | **PASSOU** — 6/6 exatos |
| **GT2** | reprodução **bit-exata** de `delta3`, `delta4` **e** `delta5` (mais `N3`,`N4`,`N5`,`null4Mean`,`null5Mean`) contra `pesquisa/lab/scratch/B003-parcial.json`, em **TCG n=60** e **Paley q=101** | **PASSOU — bit-exato** em 6/6 razões |
| **GT3** | construtores novos `INT[30,60]` e `COMP[30,60]` (via fatoração em primos distintos) conferidos contra **força bruta independente por `gcd` de Euclides** em laço duplo: `\|V\|`, `\|E\|`, sequência de graus **e conjunto de arestas** | **PASSOU** — `gt3ConstrutorOK = true` nas duas famílias |
| **GT4** | `betaFitMaxErroGrauRel < 1e-6` em todas as 4 escalas do item 4 (bloqueia **só** o item 4) | **PASSOU** — 4/4, máximo **4,201·10⁻¹⁰** |

GT2 lado a lado (14 casas; igualdade exata nas contagens absolutas):

| família | escala | `delta3` repro / B003 | `delta4` repro / B003 | `delta5` repro / B003 |
|---|---:|---:|---:|---:|
| TCG | n=60 | 0,94258107965713 / 0,94258107965713 | 0,84142143120268 / 0,84142143120268 | 0,71543035648424 / 0,71543035648424 |
| Paley | q=101 | 0,99994307254785 / 0,99994307254785 | 0,94231403181565 / 0,94231403181565 | 0,64741514695042 / 0,64741514695042 |

`reproduzB003_delta4 = reproduzB003_delta5 = true` nas duas escalas, e também nas 4 escalas
TCG re-medidas dentro do item 3 (n = 30, 40, 50, 60). O `swapNull` continua **cópia literal**
do corpo de `exp07.nullTriangles` / `exp09.swapNullTriangles` / `B002.swapNull` /
`B003.swapNull`; mesmos seeds `1009 + 7919·i` (i=0..19), mesmo offset `escala·104729`, mesmo
alvo `20·m` aceitos. Em **todas as 54 medições com null de swap** desta nota (40 do item 1
— 2 escalas × 20 realizações —, 12 do item 3, 2 do GT2), `minAccepted4 = targetAccepted4`:
nenhuma cadeia ficou aquém do alvo.

GT3, os números: `INT[30,60]` → |V|=31, |E|=**281** pelos dois caminhos; `COMP[30,60]` →
|V|=24, |E|=**92** pelos dois caminhos; sequências de graus e conjuntos de arestas idênticos.

GT4, os números: `betaFitMaxErroGrauRel` = 4,201·10⁻¹⁰ (n=30), 2,889·10⁻¹⁰ (n=40),
2,338·10⁻¹⁰ (n=50), 1,938·10⁻¹⁰ (n=60); `betaFitIteracoes` = 553, 703, 861, 1009.

---

## 2. ITEM 3 — A CÉLULA VAZIA DO `D-001` (item de maior valor; em destaque)

> **Ordem de execução foi a normativa do briefing (1 → 3 → 4, LT-009).** O item 3 vem
> primeiro **nesta nota** porque é o de maior valor, como o B-004 exigiu.

### 2.1 O PORTÃO — `cvGraus` medido ANTES de qualquer contagem de clique

`cvGraus` = σ **amostral** (denominador n−1) da sequência de graus **do grafo real**,
dividida pela média — **adimensional**. `nUniversais` = **contagem** de vértices de grau
`|V|−1`. Todos gerados por `B004-heterogeneidade-vs-exclusao.js`, bloco `item3_portaoGraus`.

| `familiaReal` | escala | \|V\| | m | densidade | `grauMedio` | `grauMin` | `grauMax` | **`cvGraus`** | **`nUniversais`** |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| **TCG** | 30 | 30 | 277 | 0,6368 | 18,47 | 8 | 29 | **0,389127** | 5 |
| `INT[n,2n]` | 30 | 31 | 281 | 0,6043 | 18,13 | 8 | 30 | **0,428393** | **7** |
| `COMP[n,2n]` | 30 | 24 | 92 | 0,3333 | 7,67 | **1** | 20 | **0,629277** | 0 |
| **TCG** | 40 | 40 | 489 | 0,6269 | 24,45 | 10 | 39 | **0,384339** | 5 |
| `INT[n,2n]` | 40 | 41 | 509 | 0,6207 | 24,83 | 12 | 40 | **0,414060** | **10** |
| `COMP[n,2n]` | 40 | 31 | 154 | 0,3312 | 9,94 | **2** | 25 | **0,632270** | 0 |
| **TCG** | 50 | 50 | 773 | 0,6310 | 30,92 | 14 | 49 | **0,389188** | 7 |
| `INT[n,2n]` | 50 | 51 | 768 | 0,6024 | 30,12 | 12 | 50 | **0,407934** | **10** |
| `COMP[n,2n]` | 50 | 41 | 313 | 0,3817 | 15,27 | **2** | 31 | **0,531082** | 0 |
| **TCG** | 60 | 60 | 1 101 | 0,6220 | 36,70 | 16 | 59 | **0,393753** | 8 |
| `INT[n,2n]` | 60 | 61 | 1 107 | 0,6049 | 36,30 | 16 | 60 | **0,415671** | **13** |
| `COMP[n,2n]` | 60 | 48 | 405 | 0,3590 | 16,88 | **3** | 36 | **0,571623** | 0 |
| `P_q` (referência) | 101 | 101 | 2 525 | 0,5000 | 50,00 | 50 | 50 | **0,000000** | 0 |
| `P_q` (referência) | 149 | 149 | 5 513 | 0,5000 | 74,00 | 74 | 74 | **0,000000** | 0 |

> **`P_q` é `(q−1)/2`-regular por construção, logo `cvGraus = 0` EXATAMENTE em qualquer q.**
> Por isso a comparabilidade de tamanho não afeta esta coluna, e por isso usei só as duas
> escalas Paley que o B-004 autoriza (q ∈ {101, 149}) em vez de tocar q comparável a n≤60.

### 2.2 VEREDITO DO PORTÃO: as DUAS famílias reprovam. A célula CONTINUA VAZIA.

Razão `cvGraus(família) / cvGraus(TCG_n)` na mesma escala — o critério declarado pelo
briefing antes de rodar era **"materialmente menor que o do `TCG_n`"**:

| família | n=30 | n=40 | n=50 | n=60 | veredito |
|---|---:|---:|---:|---:|---|
| `INT[n,2n]` / TCG | **1,1009** | **1,0773** | **1,0482** | **1,0557** | **maior em 4/4** → REPROVA |
| `COMP[n,2n]` / TCG | **1,6172** | **1,6451** | **1,3646** | **1,4517** | **maior em 4/4** → REPROVA |

**Nenhuma das duas é materialmente menor. Nenhuma chega sequer a ser menor.**
Portanto, e digo com todas as letras:

> **A célula "regular + exclusão" do `D-001` CONTINUA VAZIA.** A tabela 2×2 permanece com
> **duas** células vazias. Os `δ_k` de `INT` e `COMP` da §2.3 **não** são leitura da célula
> "regular", e **não** decidem entre a Explicação A (heterogeneidade) e a Explicação B
> (exclusão). Quem usar esses números como se decidissem estará usando errado.

**A previsão do diretor sobre a `INT[n,2n]` está CONFIRMADA — e por medida, não por
argumento.** `nUniversais(INT[n,2n])` bate **exatamente** `π(2n) − π(n)` nas quatro escalas:

| n | `nUniversais(INT)` medido | `π(2n) − π(n)` | `nUniversais(TCG_n)` | fração INT | fração TCG |
|---:|---:|---:|---:|---:|---:|
| 30 | **7** | 7 | 5 | 22,6 % | 16,7 % |
| 40 | **10** | 10 | 5 | 24,4 % | 12,5 % |
| 50 | **10** | 10 | 7 | 19,6 % | 14,0 % |
| 60 | **13** | 13 | 8 | 21,3 % | 13,3 % |

Isto é: a premissa do `D-001` de 26/jul (*"restringir a `[n,2n]` acha a distribuição de
graus"*) está **refutada por medida**. A `INT[n,2n]` é **mais** heterogênea que o `TCG_n`,
não menos, exatamente pelo mecanismo que o `B-004` antecipou (primo em `(n,2n]` não tem
outro múltiplo no intervalo → universal). A `LD-004` estava certa e o portão pagou por si.

**A previsão sobre a `COMP[n,2n]` também está confirmada — e ela reprova por outro motivo.**
`nUniversais = 0` nas quatro escalas, como previsto. Mas a `COMP` **não achata**: ela
**aprofunda o piso**. `grauMin` cai para **1, 2, 2, 3** (contra 8, 10, 14, 16 no `TCG_n`), e
`cvGraus` sobe 36–65 % acima do TCG. **Remover os hubs não regulariza; cria párias.**
Sobre isso o briefing não tinha previsão, e é razão nova deste lab.

### 2.3 Os `δ_k` das famílias novas — reportados, NÃO lidos como célula preenchida

`N3`/`N4`/`N5` = **contagens absolutas**; `null_kMean` = **média** sobre as 20 seeds das
contagens do null de swap; `delta_k = N_k/null_kMean` = **razão adimensional** (baseline
pré-registrado); `delta_kMediana = N_k/null_kMedian` = **sensibilidade declarada ao lado**.

| `familiaReal` | n | `N4` | `⟨N₄(null)⟩` ± σ | min/max | **`delta4`** | `delta4Mediana` | `assimetriaNull4` | **`delta5`** | `delta5Mediana` | `assimetriaNull5` | `delta3` |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `INT` | 30 | 3 473 | 3 962,70 ± 50,12 | 3 866 / 4 051 | **0,876423** | 0,873601 | −0,573 | **0,762268** | 0,757574 | −0,470 | 0,958282 |
| `INT` | 40 | 12 960 | 14 567,20 ± 73,58 | 14 411 / 14 710 | **0,889670** | 0,889011 | −0,281 | **0,790332** | 0,789068 | −0,351 | 0,962223 |
| `INT` | 50 | 26 097 | 31 767,55 ± 223,18 | 31 337 / 32 171 | **0,821499** | 0,821177 | +0,006 | **0,683086** | 0,682754 | −0,010 | 0,934608 |
| `INT` | 60 | 59 291 | 69 721,55 ± 350,20 | 68 923 / 70 427 | **0,850397** | 0,850886 | −0,007 | **0,730431** | 0,730839 | −0,001 | 0,945874 |
| `COMP` | 30 | 15 | 119,15 ± 12,55 | 95 / 138 | **0,125892** | 0,123967 | −0,367 | **0** ⚠ | 0 ⚠ | −0,010 | 0,629016 |
| `COMP` | 40 | 60 | 391,30 ± 38,72 | 308 / 477 | **0,153335** | 0,153453 | +0,071 | **0** ⚠ | 0 ⚠ | +0,113 | 0,613349 |
| `COMP` | 50 | 312 | 1 991,80 ± 112,33 | 1 803 / 2 207 | **0,156642** | 0,157456 | +0,160 | **0** ⚠ | 0 ⚠ | +0,153 | 0,619023 |
| `COMP` | 60 | 648 | 3 457,80 ± 124,64 | 3 140 / 3 594 | **0,187402** | 0,185487 | −1,112 | **0** ⚠ | 0 ⚠ | −0,744 | 0,622433 |
| **TCG** | 30 | 3 571 | 4 156,35 ± 44,62 | 4 073 / 4 233 | **0,859167** | 0,861001 | +0,111 | **0,732312** | 0,736145 | +0,076 | 0,951993 |
| **TCG** | 40 | 10 800 | 13 042,80 ± 106,60 | 12 800 / 13 223 | **0,828043** | 0,827586 | −0,397 | **0,689034** | 0,687921 | −0,364 | 0,938305 |
| **TCG** | 50 | 29 816 | 35 026,00 ± 247,67 | 34 573 / 35 417 | **0,851253** | 0,851606 | −0,049 | **0,728896** | 0,729517 | −0,076 | 0,946975 |
| **TCG** | 60 | 59 502 | 70 716,05 ± 465,43 | 70 070 / 72 003 | **0,841421** | 0,842775 | +0,957 | **0,715430** | 0,717827 | +0,887 | 0,942581 |

⚠ **`delta5(COMP[n,2n]) = 0` é DEGENERADO nas quatro escalas e está excluído de toda
leitura** — mesma classe de `P_29` na `N-002`. `N₅(COMP) = 0` porque **`COMP[n,2n]` não tem
`K₅` nenhum**: `ω(COMP[n,2n]) = 4` exatamente (medido: `N4` = 15, 60, 312, 648, todos > 0).
Explicação (isto é **argumento**, o medido é `N5=0`): todo composto de `[n,2n]` tem fator
primo `≤ √(2n)`; para `n ≤ 60` isso dá `√120 < 11`, logo só os primos **2, 3, 5, 7** estão
disponíveis, e um conjunto de compostos dois a dois coprimos consome um deles com
exclusividade cada → no máximo 4. **É exclusão dura, não pressão graduada.** O null de swap
**tem** `K₅` (⟨N₅(null)⟩ = 49,2 a 4 808,3), o que só torna a razão mais enganosa se lida
como déficit.

**Consequência de faixa, e ela é dura:** a primeira escala em que `COMP[n,2n]` pode ter
`K₅` é **n = 61** (aí `√(2n) ≥ 11` e o primo 11 entra). **Eu precisei dessa escala para dar
qualquer leitura de k=5 na `COMP` e NÃO a toquei** — o B-004 autoriza `n ∈ {30,40,50,60}` e
proíbe `n ∈ {80,100,120}`; `n = 61..79` não é autorizado. Registro que precisei, conforme
o limite duro, e não fui.

### 2.4 O fato medido que quem for decidir A-vs-B vai ter de explicar

Sobre o **mesmo par de escalas**, `TCG_n` e `INT[n,2n]` são um par bem casado — |V| = n vs
n+1, densidade 0,622–0,637 vs 0,602–0,621. E nesse par:

| n | `cvGraus` TCG | `cvGraus` INT | Δcv | `1−δ₄` TCG | `1−δ₄` INT | quem tem déficit maior? |
|---:|---:|---:|---:|---:|---:|---|
| 30 | 0,389127 | 0,428393 | **INT +10,1 %** | 0,140833 | 0,123577 | **TCG** |
| 40 | 0,384339 | 0,414060 | **INT +7,7 %** | 0,171957 | 0,110330 | **TCG** |
| 50 | 0,389188 | 0,407934 | **INT +4,8 %** | 0,148747 | 0,178501 | **INT** |
| 60 | 0,393753 | 0,415671 | **INT +5,6 %** | 0,158579 | 0,149603 | **TCG** |

`cvGraus(INT) > cvGraus(TCG)` em **4/4 escalas**, com sinal constante. O déficit `1−δ₄`
é maior no `INT` em **1/4** escalas, com sinal **inconstante**. Ou seja: **neste conjunto
de pontos, `cvGraus` não ordena o déficit.**

**O que isso NÃO é.** Não é preenchimento de célula (nenhuma das duas é regular), não é
ajuste de curva (LT-007 — não ajustei nada, são 8 números brutos), e **não é** decisão entre
A e B. É um dado que restringe o espaço: se a Explicação A ("o que gera déficit é a
heterogeneidade da sequência de graus") fosse a história completa, o sinal de Δcv e o sinal
de Δdéficit deveriam concordar, e eles concordam em 1 de 4. **Declaro o estado real: a
tabela 2×2 tem duas células vazias e a interpretação continua subdeterminada** (LOG
"O que NÃO fazer", item 12).

---

## 3. ITEM 1 — TESTE NULO DE TRIAGEM: `δ_k` separa `P_q` de um circulante aleatório?

**Resposta: NÃO, em k=4 e k=5. E isso encerra o ramo Paley por dentro, como o briefing
antecipou que poderia — só que por um caminho que ele não previu.**

**Papéis, nomeados com as palavras que a `LD-005` exigiu:** o **circulante regular
aleatório** é o **grafo REAL**; o **null de swap grau-preservado** é o **null**. São as
**mesmas 20 realizações** que o item 4 do `B-003` usara como null (mesmo construtor
`circulanteEdges`, cópia literal de `circulantNull`, mesmos seeds `1009+7919·i` + `q·104729`),
agora do outro lado da razão. Protocolo do null **inalterado**: `20·m` aceitos, 20 seeds,
offset `escala·104729`; `minAccepted4 = targetAccepted4` em **todas** as 40 células
(50 500 e 110 260 swaps aceitos por seed). `familiaReal: "circulante"`,
`nullEnsemble: "swap"`.

`⟨δ_k⟩ ± σ` **sobre as 20 realizações do circulante** (`deltaCirculanteMedio_k` /
`deltaCirculanteStd_k`), com min/max (§28) e o `δ_k(P_q)` medido contra o **mesmo** null
(B-003, `nullEnsemble: "swap"`):

| q | k | **`⟨δ_k(circulante)⟩`** | σ (realizações) | min / max | erro-padrão da média | `δ_k(P_q)` (swap, B-003) | `(⟨δ⟩−1)/σ` | **`\|⟨δ⟩−δ(P_q)\|/σ`** | `P_q` dentro da faixa? |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|:---:|
| 101 | 3 | **1,002023** | 0,042799 | 0,920082 / 1,076319 | 0,009570 | 0,999943 | 0,047 | **0,049** | **sim** |
| 101 | 4 | **1,042831** | 0,171577 | 0,728552 / 1,304267 | 0,038366 | 0,942314 | 0,250 | **0,586** | **sim** |
| 101 | 5 | **1,213103** | 0,484361 | 0,428924 / 1,964237 | 0,108306 | 0,647415 | 0,440 | **1,168** | **sim** |
| 149 | 3 | **1,002650** | 0,019733 | 0,962245 / 1,033649 | 0,004412 | 1,000298 | 0,134 | **0,119** | **sim** |
| 149 | 4 | **1,031675** | 0,090815 | 0,879336 / 1,194376 | 0,020307 | 0,973352 | 0,349 | **0,642** | **sim** |
| 149 | 5 | **1,139828** | 0,275719 | 0,742106 / 1,686908 | 0,061653 | 0,854977 | 0,507 | **1,033** | **sim** |

Média e mediana lado a lado, com a assimetria (o confundidor que a `N-002` §5.3 levantou):

| q | `null4Mean` | `null4Median` | `delta4Mediana` | `assimetriaNull4` | `null5Mean` | `null5Median` | `delta5Mediana` | `assimetriaNull5` |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 101 | 56 234,8 | 56 229,6 | 1,042920 | **+0,093** | 56 129,4 | 56 156,6 | 1,212703 | **+0,159** |
| 149 | 283 431,4 | 283 452,3 | 1,031591 | **+0,075** | 452 266,3 | 452 338,9 | 1,139665 | **+0,091** |

> **O confundidor de assimetria está MEDIDO e é desprezível aqui.** A assimetria amostral
> (g1, momentos populacionais, sem correção de Fisher–Pearson) das contagens do **null de
> swap** fica em **+0,07 a +0,16**, e `delta_kMediana` difere de `delta_k` na **4ª casa
> decimal** (1,042831 vs 1,042920). A cauda pesada que a `N-002` observou era do **ensemble
> circulante**, não do null de swap — e neste desenho o circulante está do lado do grafo
> real, onde a assimetria vira dispersão de `δ` entre realizações, não viés da média do
> denominador. **A média continua sendo o baseline; a mediana é sensibilidade e concorda.**

### Leitura, contra o critério declarado ANTES de rodar

O briefing declarou três desfechos. **O que ocorreu é o terceiro, e ele é mais informativo
que os outros dois:**

- **`δ_k(circulante) ≈ 1`? SIM, e mais que isso.** ⟨δ₃⟩ = 1,002; ⟨δ₄⟩ = 1,043; ⟨δ₅⟩ = 1,213
  (q=101). Todos **acima** de 1 e todos a **≤ 0,51 σ** de 1 na escala de uma realização.
  Na escala do erro-padrão da média sobre 20 realizações, ⟨δ₅⟩ está a **1,97 σ̄** acima de 1
  (q=101) e **2,27 σ̄** (q=149) — leve excesso, **nunca déficit**. **Portanto o desfecho (a)
  do briefing ("o déficit Paley é do ensemble") está REFUTADO: o ensemble circulante não
  tem déficit nenhum.**
- **`δ_k(P_q) < 1` enquanto o circulante não? Sim nos números — mas isso NÃO separa.**
  `P_101` e `P_149` caem **dentro** da faixa observada do ensemble em **6/6 células**, a
  **0,05–1,17 σ** da média dele. Um circulante sorteado tem `δ₅` entre **0,429 e 1,964** em
  q=101; `δ₅(P_101) = 0,647` é um sorteio **perfeitamente comum**.

> **Veredito de triagem, dito claramente como o B-004 exige:** em k=4 e k=5, e nas escalas
> q ∈ {101, 149}, **a estatística `δ_k` NÃO separa `P_q` de um grafo aleatório com a mesma
> estrutura de primeira ordem** (regular, mesmo grau `(q−1)/2`, mesmo m, mesmo `Z_q`).
> Consequentemente, **os "déficits" `δ₄(P_101) = 0,942` e `δ₅(P_101) = 0,647` da `N-002` não
> são evidência de nada sobre resíduos quadráticos** — são um valor típico do que qualquer
> circulante regular daquela densidade produz. **Em k=3 o `δ₃` é ≈1 dos dois lados e também
> não separa** (0,05–0,12 σ), mas ali por ausência de efeito em ambos.

Isto é o controle que a `N-002` §5.4 declarou não ter feito, agora feito, e ele **encerra o
ramo Paley por dentro** — sem depender da literatura do item 2 do `B-003`. As duas vias
(literatura da `L-001`, triagem daqui) concordam, por mecanismos independentes.

---

## 4. ITEM 2 — LITERATURA (custo zero de computação; texto completo em `L-002`)

Método: **PDF primário extraído** (`pdftotext -layout`) e lido em **todas** as quatro
fontes. Motores de busca usados **só** para localizar os PDFs. Resumo:

**(a) O grafo de coprimalidade restrito a `[n,2n]` tem literatura? Qual o nome da família?**

- **O grafo em `{1..n}` SIM, e a notação publicada é `TCG_n` — a MESMA que este lab usa.**
  Fonte primária lida: **Subarsha Banerjee, `arXiv:2506.10583v2` (21 jul 2025)**, cuja
  primeira frase define `TCG_n` exatamente como o lab, e atribui a família a **Erdős**.
  O lab **não está batizando nada**; está usando a notação corrente, e qualquer proposta
  futura precisa dizer isso. Linhas já existentes sobre `TCG_n`: ciclos (Erdős–Sárközy,
  EJC 1997), kernel (Sander–Sander, Integers 9 (2009)), automorfismos (Pan–Guo, Graphs and
  Combinatorics 35 (2019)), conjuntos extremais (Ahlswede–Khachatrian, Acta Arith.
  1994/95/96), survey (Rao 2011).
- **Ressalva de data encontrada dentro da própria fonte:** o corpo do artigo diz "Erdős
  [35] in 1962", mas a entrada `[35]` é *Mat. Lapok 12 (1961), 10–17*. **Não abri o Mat.
  Lapok.** O lab deve citar "1961 (frequentemente citado como 1962)".
- **A restrição a `[n,2n]` como GRAFO INDUZIDO: NÃO ENCONTRADA.** O que existe sobre o
  intervalo é a linha de **coprime mappings** — **Pomerance–Selfridge, Mathematika 27
  (1980), 69–83** (Teorema 1 lido verbatim), com o caso especial `I = {N+1,...,2N}` provado
  por **Daykin–Baines, Mathematika 10 (1963), 132–136**. Mas ali a pergunta é de
  **emparelhamento perfeito no grafo BIPARTIDO** entre `{1..N}` e o intervalo; busquei
  "graph", "clique" e "independen" no texto integral e há **zero** ocorrências. **Toca o
  domínio, não o observável.** Ausência registrada (§17).
- **Bônus de fonte primária, relevante ao Exp08/`D-002`:** a mesma Pomerance–Selfridge
  afirma verbatim que a distribuição limite de `φ(l)/l` **"is singular on [0,1]"**. Era
  afirmação de memória no lab; agora tem referência.

**(b) Existe assintótica de `E[N_k]` com graus a `Θ(n)` de `λn`? NÃO ENCONTRADA — e a
ausência é mais forte do que a `L-001` supunha.**

- **Greenhill–Isaev–McKay, CPC 30 (2021), 460–497 (`arXiv:1801.09813`)**, condição (1.2)
  lida verbatim: `‖Δ‖_∞ ≤ n^{1/2+ε}` com `Δ = (d_1−d̄, …, d_n−d̄)`. **Nenhuma extensão,
  problema em aberto ou ressalva sobre a faixa larga aparece no artigo.**
- **O TCG viola (1.2) por um fator de ordem `n^{1/2}`, e agora isso é MEDIDA, não
  argumento** — usando `grauMax` e `grauMedio` do item 3 desta nota:
  `(grauMax − grauMedio)/n` = **0,3511 / 0,3638 / 0,3616 / 0,3717** em n = 30/40/50/60,
  contra o que (1.2) exigiria (`≤ n^{−1/2+ε}` = 0,183 / 0,158 / 0,141 / 0,129, e →0). A
  razão **não decresce**; é estrutural (universais de grau `n−1` contra grau médio
  `→ (6/π²)n`), não de tamanho finito.
- **E o atalho canônico está provado não servir.** **Squartini–de Mol–den Hollander–
  Garlaschelli, Phys. Rev. Lett. 115, 268701 (2015)**, abstract verbatim: *"while graphs
  with a given number of links are ensemble-equivalent, graphs with a given degree sequence
  are not."* Logo: mesmo que apareça assintótica **canônica** para graus arbitrariamente
  heterogêneos (o β-model já cobre esse lado), ela **não fecha** a pergunta do TCG, porque o
  `δ_k` deste lab é contra o ensemble **microcanônico**. **O vão é: falta assintótica
  microcanônica para graus `Θ(n)`-heterogêneos.** Isso é mais estreito e melhor definido do
  que a `L-001` registrou — e o item 4 desta nota mede empiricamente o tamanho da
  não-equivalência (§5).

---

## 5. ITEM 4 — SEGUNDO NULL DO TCG: ensemble canônico de máxima entropia (β-model)

**Construção.** `peelUniversals` e `betaSolve` são **cópias literais** de
`codigo/exp07_beta_model_core.js` (linhas 101 e 123) — nada reescrito, nada em `codigo/`
tocado. Universais tratados **exatamente** (peeling; ligados a todos em **toda** realização,
nunca probabilisticamente — LOG "O que NÃO fazer" item 4). No core, arestas independentes
com `p_ij = x_i x_j/(1+x_i x_j)`, `x` resolvido para reproduzir `d'_i = d_i − u`. 20
realizações. `K₃`/`K₄`/`K₅` contados no **grafo inteiro** com o mesmo bitset ancorado.
`nullEnsemble: "beta"`, `familiaReal: "TCG"`.

| n | u | `nc` | `betaFitIteracoes` | **`betaFitMaxErroGrauRel`** | `δ₃(β)` | `δ₃(swap)` | `δ₄(β)` | `δ₄(swap)` | `δ₅(β)` | `δ₅(swap)` |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 30 | 5 | 25 | 553 | **4,201·10⁻¹⁰** | 0,960712 | 0,951993 | **0,860347** | 0,859167 | **0,721651** | 0,732312 |
| 40 | 5 | 35 | 703 | **2,889·10⁻¹⁰** | 0,923316 | 0,938305 | **0,795735** | 0,828043 | **0,640755** | 0,689034 |
| 50 | 7 | 43 | 861 | **2,338·10⁻¹⁰** | 0,935320 | 0,946975 | **0,826125** | 0,851253 | **0,690668** | 0,728896 |
| 60 | 8 | 52 | 1 009 | **1,938·10⁻¹⁰** | 0,928019 | 0,942581 | **0,814453** | 0,841421 | **0,677172** | 0,715430 |

Média e mediana do null β lado a lado, com a assimetria:

| n | `null4Mean` ± σ | min / max | `null4Median` | `delta4Mediana` | `assimetriaNull4` | `null5Mean` ± σ | `null5Median` | `delta5Mediana` | `assimetriaNull5` |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 30 | 4 150,65 ± 377,47 | 3 633 / 4 808 | 4 080,0 | 0,875245 | +0,303 | 8 936,45 ± 1 165,66 | 8 737,5 | 0,738083 | +0,282 |
| 40 | 13 572,35 ± 856,12 | 12 537 / 15 637 | 13 441,0 | 0,803512 | +0,688 | 40 358,65 ± 3 649,51 | 40 057,5 | 0,645572 | +0,886 |
| 50 | 36 091,40 ± 1 673,72 | 33 250 / 39 650 | 36 163,0 | 0,824489 | −0,074 | 143 442,30 ± 9 616,86 | 144 713,5 | 0,684601 | −0,012 |
| 60 | 73 057,65 ± 2 644,86 | 66 662 / 76 860 | 73 615,5 | 0,808281 | −0,662 | 347 605,95 ± 18 731,45 | 343 811,5 | 0,684646 | −0,350 |

O null β **é** materialmente assimétrico em n=40 (`assimetriaNull5 = +0,886`), e ali
`delta5Mediana = 0,6456` contra `delta5 = 0,6408` — diferença de **0,75 %**, mesma direção,
não muda leitura nenhuma. **Baseline continua a média.**

**Leitura, com a ressalva que o briefing mandou registrar e que eu registro integralmente:**

1. **O déficit sobrevive ao segundo ensemble, com o mesmo sinal e MAIOR.** Em n ∈ {40,50,60}
   o déficit `1−δ₄` é **16,9 a 18,8 % maior** no canônico que no microcanônico
   (0,2043/0,1720 = 1,188; 0,1739/0,1487 = 1,169; 0,1855/0,1586 = 1,170). Em n=30 os dois
   coincidem (razão 0,992). O Artigo 3.2 exigirá 2 nulos distintos; **agora o TCG tem dois.**
2. **MAS — e isto tem de ser dito com todas as letras, como o B-004 exigiu — o β-model NÃO
   é um teste independente do mesmo tipo que o circulante foi para o Paley.** Ele é o modelo
   que o próprio Exp07 usa para **prever** `E[T_core]`. Usá-lo como null mede
   **canônico vs microcanônico**, **não** aritmética vs acaso. Se `δ_k(β) ≈ δ_k(swap)`,
   isso é **robustez de ensemble** e satisfaz a **letra** do Artigo 3.2 — **não** é segunda
   evidência independente de que o déficit é aritmético. Um revisor adversarial acharia
   isso; está declarado aqui para não ser achado numa proposta.
3. **A diferença de 17–19 % NÃO é bug, e a `L-002` achou a referência:** graus fixados
   exatamente (microcanônico) e em esperança (canônico) são ensembles **provadamente
   não-equivalentes** (Squartini et al., PRL 115, 268701 (2015)). O item 4 mediu o tamanho
   dessa não-equivalência num caso concreto denso e fortemente heterogêneo.
4. **O null β é 5,5–8,5× mais ruidoso que o swap** (§6). Ele é o null mais fraco dos dois,
   e não deve substituir o swap como baseline.

---

## 6. Estrutura vs ruído — explícito, por escala (σ por seed E erro-padrão da média)

`sigmaRelPorSeed_k = null_kStd/null_kMean` (escala do ruído de **uma** realização);
`erroPadraoMediaRel_k = sigmaRelPorSeed_k/√20`. "separação" = `|δ_k − 1|` dividido por cada
um. **A comparação honesta com um objeto real único é a coluna em σ, não em σ̄.**

| medição | `\|δ₄−1\|` | σ/seed (k=4) | σ̄ (k=4) | **sep. k=4 (1 realização)** | `\|δ₅−1\|` | σ/seed (k=5) | **sep. k=5 (1 realização)** | veredito |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| TCG n=30 (swap) | 0,14083 | 1,074 % | 0,240 % | **13,1 σ** | 0,26769 | 2,424 % | **11,0 σ** | estrutura |
| TCG n=40 (swap) | 0,17196 | 0,817 % | 0,183 % | **21,0 σ** | 0,31097 | 1,726 % | **18,0 σ** | estrutura |
| TCG n=50 (swap) | 0,14875 | 0,707 % | 0,158 % | **21,0 σ** | 0,27110 | 1,487 % | **18,2 σ** | estrutura |
| TCG n=60 (swap) | 0,15858 | 0,658 % | 0,147 % | **24,1 σ** | 0,28457 | 1,436 % | **19,8 σ** | estrutura |
| INT n=30 (swap) | 0,12358 | 1,265 % | 0,283 % | **9,8 σ** | 0,23773 | 2,754 % | **8,6 σ** | estrutura (célula **não** preenchida) |
| INT n=40 (swap) | 0,11033 | 0,505 % | 0,113 % | **21,8 σ** | 0,20967 | 1,081 % | **19,4 σ** | estrutura (célula **não** preenchida) |
| INT n=50 (swap) | 0,17850 | 0,703 % | 0,157 % | **25,4 σ** | 0,31691 | 1,486 % | **21,3 σ** | estrutura (célula **não** preenchida) |
| INT n=60 (swap) | 0,14960 | 0,502 % | 0,112 % | **29,8 σ** | 0,26957 | 1,083 % | **24,9 σ** | estrutura (célula **não** preenchida) |
| COMP n=30 (swap) | 0,87411 | 10,536 % | 2,356 % | **8,3 σ** | — ⚠ | 28,650 % | — ⚠ | estrutura, mas confundida com densidade |
| COMP n=40 (swap) | 0,84667 | 9,895 % | 2,213 % | **8,6 σ** | — ⚠ | 23,513 % | — ⚠ | idem |
| COMP n=50 (swap) | 0,84336 | 5,639 % | 1,261 % | **15,0 σ** | — ⚠ | 13,652 % | — ⚠ | idem |
| COMP n=60 (swap) | 0,81260 | 3,605 % | 0,806 % | **22,5 σ** | — ⚠ | 9,238 % | — ⚠ | idem |
| TCG n=30 (**β**) | 0,13965 | 9,094 % | 2,034 % | **1,5 σ** | 0,27835 | 13,044 % | **2,1 σ** | **não separa numa realização** |
| TCG n=40 (**β**) | 0,20427 | 6,308 % | 1,410 % | **3,2 σ** | 0,35925 | 9,043 % | **4,0 σ** | separa |
| TCG n=50 (**β**) | 0,17388 | 4,637 % | 1,037 % | **3,8 σ** | 0,30933 | 6,704 % | **4,6 σ** | separa |
| TCG n=60 (**β**) | 0,18555 | 3,620 % | 0,810 % | **5,1 σ** | 0,32283 | 5,389 % | **6,0 σ** | separa |
| **circulante q=101** | (ver §3) | 1,019 % | 0,228 % | — | — | 2,716 % | — | **⟨δ⟩ não difere de 1**: 0,25 σ / 0,44 σ |
| **circulante q=149** | (ver §3) | 0,583 % | 0,130 % | — | — | 1,522 % | — | **⟨δ⟩ não difere de 1**: 0,35 σ / 0,51 σ |

⚠ `COMP` em k=5 excluído (`ω = 4`, ver §2.3).

**Escala nomeada onde uma realização não separaria (§28, como a `N-002` fez com `P_53`):
`TCG n=30` contra o null β — 1,5 σ em k=4.** Não sustenta leitura sozinha. Nas demais
escalas do item 4 a separação vai de 3,2 a 6,0 σ.

**O null β é 5,5–8,5× mais ruidoso que o swap na mesma escala** (razão
`sigmaRelPorSeed4(β)/sigmaRelPorSeed4(swap)` = 8,47 / 7,72 / 6,56 / 5,50 em n=30/40/50/60).

---

## 7. TAMANHOS DE EFEITO LADO A LADO — todos os modelos, no MESMO conjunto de pontos

Conjunto de pontos comum: **n ∈ {30, 40, 50, 60}**. Média simples sobre as 4 escalas.
Todos gerados por `B004-heterogeneidade-vs-exclusao.js`. Valores brutos, **nenhum ajuste**.

| grafo real | null | `cvGraus` médio | `⟨1−δ₃⟩` | `⟨1−δ₄⟩` | `⟨1−δ₅⟩` | `nUniversais` (n=30→60) | `grauMin` (n=30→60) |
|---|---|---:|---:|---:|---:|---|---|
| **`TCG_n`** | swap (microcanônico) | 0,389102 | **0,055036** | **0,155029** | **0,283582** | 5/5/7/8 | 8/10/14/16 |
| **`TCG_n`** | **β (canônico)** | 0,389102 | **0,063158** | **0,175835** | **0,317439** | idem | idem |
| **`INT[n,2n]`** | swap | 0,416514 | **0,049753** | **0,140503** | **0,258471** | 7/10/10/13 | 8/12/12/16 |
| **`COMP[n,2n]`** | swap | 0,591063 | **0,379045** | **0,844182** | ⚠ degenerado | 0/0/0/0 | 1/2/2/3 |
| **circulante `Z_q`** (q=101) | swap | 0,000000 | **−0,002023** | **−0,042831** | **−0,213103** | 0 | 50 |
| **circulante `Z_q`** (q=149) | swap | 0,000000 | **−0,002650** | **−0,031675** | **−0,139828** | 0 | 74 |
| **`P_q`** (q=101, B-003) | swap | 0,000000 | 0,000057 | 0,057686 | 0,352585 | 0 | 50 |
| **`P_q`** (q=149, B-003) | swap | 0,000000 | −0,000298 | 0,026648 | 0,145023 | 0 | 74 |

Como ler esta tabela sem passar do que ela permite:

- **Valores negativos em `1−δ` significam EXCESSO, não déficit.** Só o circulante tem
  excesso, e ele é o único objeto **sem** regra de exclusão **e** sem heterogeneidade.
- **`P_q` e circulante têm `cvGraus = 0` idêntico e efeitos que não se separam** (§3). As
  linhas `P_q` estão aqui para o contraste ficar visível, e **não** para serem lidas como
  déficit: `0,0577` e `0,3526` são valores típicos do ensemble circulante.
- **`COMP` tem o maior efeito da tabela e é o menos interpretável**: densidade 0,33–0,38
  contra 0,60–0,64 das outras famílias de coprimalidade. **O efeito está confundido com
  densidade** e eu não o desconfundi.
- **`TCG` e `INT` são o único par bem casado** (mesma densidade, mesmo tamanho), e é
  justamente nele que a ordenação por `cvGraus` **não** prediz a ordenação por déficit
  (§2.4).

---

## 8. Faixas de dados tocadas (contaminadas)

Tudo abaixo fica **CONTAMINADO** para confirmação futura.

- **`INT[n,2n]`**, n ∈ **{30, 40, 50, 60}** — **família NOVA, contaminada agora**, item 3.
  Custo deliberado e autorizado pelo B-004: é o objeto do item.
- **`COMP[n,2n]`**, n ∈ **{30, 40, 50, 60}** — **família NOVA, contaminada agora**, item 3.
- **`TCG_n`**, n ∈ **{30, 40, 50, 60}** — item 3 (re-medida, bit-exata contra B-003) e
  item 4 (null β). n=60 também no GT2. Já contaminadas pelo B-002/B-003.
- **`P_q`**, q ∈ **{101, 149}** — GT2 (q=101), tabela de graus do item 3, e comparação do
  item 1. Já contaminadas.
- **Circulante sobre `Z_q`**, q ∈ **{101, 149}** — item 1, 20 realizações cada.
- **Ground truth:** grafos completos `K_10`, `K_12`.

### NÃO tocado, deliberadamente

- **`INT[n,2n]` e `COMP[n,2n]` com n ∈ {80, 100, 120}** — o holdout novo. **Intacto.**
- **`INT`/`COMP` com n = 61…79** — não autorizado pelo briefing. **Precisei de n = 61 para
  ter qualquer leitura de k=5 na `COMP` (§2.3) e NÃO fui.** Registro que precisei.
- **Paley q ≥ 389** (em especial {461, 577, 701, 809, 929, 1069}) — **intacto**.
- **TCG n > 60** — **intacto**.
- **Regime analítico `NS_ANALYTIC` do exp07** (n até 1600) — **não tocado**.

### Escalas puladas, com motivo

**Nenhuma.** `state.puladas = []`. Todas as escalas obrigatórias e a única opcional
(circulante q=149, item 1) foram executadas. `wordOpsEstimadas` máximo efetivamente rodado:
**8,079·10⁸** (item 1, circulante q=149) contra o teto de **1,0·10⁹** — passou dentro,
sem negociação. Tempo máximo por escala: **17,9 s** (mesma célula) contra o gatilho de
600 s. Parede total **32,8 s** contra o teto de 90 min.

---

## 9. O que é validação numérica de claim existente vs razão nova deste lab

**Validação numérica de claim já confirmado (Artigo 5.3) — NÃO é achado deste lab:**

- **`C-100`, `C-101`, `C-105`** (espectro do grafo de coprimalidade). Esta nota **não** mede
  espectro. O que ela acrescenta ao mesmo objeto é a coluna `cvGraus`/`nUniversais`/`grauMin`
  do `TCG_n`, que é **descrição da sequência de graus**, observável diferente. Os `C-100/101/105`
  são o precedente interno mais próximo do objeto e são citados como tal.
- **`C-074` / `C-075`** (fórmulas fechadas de `c₄(P_p)`, `c₅(P_p)`). **Não foram usados
  nesta nota** — o GT2 do B-004 é reprodução contra `B003-parcial.json`, não contra as
  fórmulas. `N₄(P_q)` e `N₅(P_q)` **não aparecem** como resultado em lugar nenhum; só
  `δ₄`/`δ₅` de `P_q`, importados do B-003 para comparação (LOG "O que NÃO fazer", item 10).
- **Exp07 (β-model + peeling de universais)**: o item 4 **reusa** a infraestrutura e a
  reconfirma indiretamente (`betaFitMaxErroGrauRel < 4,3·10⁻¹⁰`, decomposição por universais
  exata). Não é achado novo; é a infraestrutura funcionando.
- **`L-001`/`L-002` (literatura)**: `δ_k(P_q) → 1` por quasialeatoriedade, e a faixa de
  Greenhill–Isaev–McKay, são **literatura**, não achado deste lab.

**Razão nova deste lab (medida aqui pela primeira vez):**

1. **A célula "regular + exclusão" do `D-001` não é preenchível por recorte aritmético**
   — as duas candidatas naturais reprovam o portão de `cvGraus`, por mecanismos **opostos**
   (`INT` ganha universais; `COMP` ganha párias de grau 1–3).
2. **`nUniversais(INT[n,2n]) = π(2n) − π(n)` exatamente**, medido em 4 escalas — refuta por
   medida a premissa do `D-001` de 26/jul.
3. **`ω(COMP[n,2n]) = 4` para n ≤ 60** (medido: `N₅ = 0`, `N₄ > 0` nas 4 escalas).
4. **`δ_k` não separa `P_q` de um circulante regular aleatório em k=4 e k=5** — teste nulo
   de triagem, 6/6 células dentro da faixa do ensemble.
5. **O ensemble circulante, medido como grafo REAL contra o swap, tem `⟨δ_k⟩ ≥ 1`** — não
   tem déficit nenhum, o que refuta o desfecho (a) do B-004.
6. **O `TCG_n` tem um segundo null (β canônico) e o déficit sobrevive, 17–19 % maior** em
   n ∈ {40,50,60}; e o null β é 5,5–8,5× mais ruidoso que o swap.
7. **`‖Δ‖_∞/n` do `TCG_n` medido em 0,351–0,372 e não decrescente** — quantifica em quanto
   o TCG viola a condição (1.2) de Greenhill–Isaev–McKay.
8. **Sobre o par bem casado `TCG` × `INT`, `cvGraus` não ordena o déficit** (§2.4).

---

## 10. O que parece estrutura

1. **O déficit do `TCG_n` é robusto a troca de ensemble nulo.** Sobrevive ao canônico com
   o mesmo sinal e magnitude maior; separa a 3,2–6,0 σ de **uma** realização em n≥40.
   *(item 4)*
2. **`INT[n,2n]` também tem déficit, e ele é grande** — `δ₄` = 0,821–0,890, `δ₅` =
   0,683–0,790, a 9,8–29,8 σ. Coprimalidade num intervalo produz o mesmo fenômeno.
   **Isso não preenche célula nenhuma.** *(item 3)*
3. **`COMP[n,2n]` exibe o maior efeito medido no lab** (`δ₄` = 0,126–0,187), com exclusão
   dura visível (`ω = 4`). **Confundido com densidade**; registrado, não interpretado.
   *(item 3)*
4. **`nUniversais(INT) = π(2n) − π(n)` exato em 4/4 escalas** — regularidade aritmética
   limpa, e a refutação medida da premissa do `D-001`. *(item 3)*
5. **O `TCG_n` viola a faixa de Greenhill–Isaev–McKay por `Θ(n)`, medido.** `‖Δ‖_∞/n` em
   0,351–0,372, sem tendência de queda. *(itens 2+3)*

## 11. O que parece ruído, transiente, ou já explicado

1. **Os "déficits" `δ₄(P_101)=0,942` e `δ₅(P_101)=0,647` da `N-002` não sobrevivem à
   triagem.** São valores típicos do ensemble circulante regular (0,05–1,17 σ da média
   dele). **Não devem ser apresentados como efeito.** *(item 1)*
2. **O excesso do circulante (`⟨δ₅⟩` = 1,21 e 1,14) é fraco:** 0,44 e 0,51 σ na escala de
   uma realização; só 1,97 e 2,27 σ̄ na média de 20. **Não o uso como número.** *(item 1)*
3. **O confundidor de assimetria que a `N-002` levantou está medido e é desprezível no null
   de swap** (`assimetriaNull4` ∈ [−1,11; +0,96] nas 12 células do item 3; a mediana muda
   `δ` na 3ª–4ª casa). A cauda pesada era do **ensemble circulante**, e neste desenho ele
   está do lado do grafo real. *(todos os itens)*
4. **`δ₅(COMP) = 0` é degenerado** (`ω = 4`), mesma classe de `P_29` na `N-002`. Excluído
   de toda leitura.
5. **`TCG n=30` contra o null β não separa numa realização** (1,5 σ em k=4). Nomeada.
6. **A diferença β-vs-swap de 17–19 % não é anomalia** — é não-equivalência de ensembles,
   com resultado publicado (`L-002`, Squartini et al. 2015).

## 12. ESTIMATIVA DE ALAVANCA FUTURA (por extrapolação, sem tocar faixa limpa)

Nenhum número abaixo tocou faixa proibida; são extrapolações a partir do que já foi medido.
**Nenhum é ajuste de curva** (LT-007) — são razões entre dois pontos medidos, declaradas
como tal.

**Item 1 — aumentar q NÃO está demonstrado ser alavanca.** A separação
`|⟨δ_k(circ)⟩ − δ_k(P_q)|/σ` medida: **1,168 σ (q=101) → 1,033 σ (q=149)** em k=5;
**0,586 → 0,642** em k=4. **A separação não cresce entre os dois pontos disponíveis.**
Aumentar o número de realizações **não ajuda**: ele reduz o erro-padrão da **média** do
ensemble, mas `P_q` é **um** grafo, e a escala relevante é o σ **entre realizações**, que é
propriedade do ensemble em q fixo. **Com dois pontos e sem tendência, não há alavanca
identificada** — e checar em q ≥ 389 exigiria queimar o holdout, o que eu não fiz e não
recomendo fazer para uma pergunta já encerrada por dois caminhos independentes.

**Item 3 — recorte aritmético do domínio está esgotado como alavanca.** As duas direções
naturais falham por mecanismos opostos: tirar os inteiros pequenos **cria** universais
(`INT`), tirar também os primos **cria** vértices de grau 1–3 (`COMP`). Para preencher a
célula seria preciso `cvGraus` **abaixo de ≈0,389** mantendo exclusão; o melhor obtido foi
**0,408** (`INT`, n=50), 4,8 % **acima**. **A alavanca restante não é recorte de domínio, é
construção sintética** (grafo com regra de exclusão imposta **e** sequência de graus regular
por projeto). Isso é forma de proposta, e eu não a escrevo.

**Item 4 — o β-model tem alavanca barata e conhecida.** Para o null β atingir o mesmo
erro-padrão da média que o swap em k=4 seriam precisas
`20·(σ_β/σ_swap)²` = **1 435 / 1 192 / 861 / 606** seeds em n = 30/40/50/60. A escala mais
cara do item 4 rodou em **0,02 s**, então 606 seeds custariam ~0,6 s. **O protocolo
pré-registrado é de 20 seeds e eu não o alterei**; registro o número para um briefing
futuro que queira o null β com precisão comparável à do swap.

---

## 13. Limitações e cautelas registradas

- **§30:** GT1–GT4 rodados e impressos **antes** de qualquer número novo, com PASSOU por
  item; o script aborta antes de medir se GT1–GT3 falharem, e o item 4 aborta por escala se
  GT4 falhar.
- **§28:** 20 seeds em **todas** as 56 medições (40 do item 1 = 2 escalas × 20 realizações,
  12 do item 3, 4 do item 4), sempre com `⟨θ⟩ ± σ` **e** min/max. O item 1 cumpre os dois
  requisitos distintos: **20 realizações** do objeto **e** 20 seeds do null em cada uma.
  Escalas onde 1 realização não bastaria estão **nomeadas** (TCG n=30 contra β; item 1
  inteiro).
- **§27:** não calculei correlação, R², informação mútua nem qui-quadrado — só contagens e
  razões de contagens. Os controles exigíveis **são** o desenho (null grau-preservado =
  permutação preservando a marginal; múltiplas realizações; mediana vs média como
  sensibilidade de binning/robustez). Não inventei controles fora do briefing.
- **§43:** todo número desta nota vem de `B004-heterogeneidade-vs-exclusao.js`, com a
  quantidade exata declarada (contagem absoluta vs razão adimensional vs coeficiente de
  variação vs erro relativo).
- **§44:** **nenhuma fórmula fechada nova**. Nenhum ajuste de curva em `δ_k` vs k, vs n ou
  vs `cvGraus` — o gate não dispara.
- **LT-010:** cada número declara em que k foi medido. **Não generalizo k=3 para k=4/5** e
  vice-versa; o teste de triagem do item 1 falha em k=4 e k=5 e é vacuamente inconclusivo em
  k=3 (ambos ≈1).
- **O efeito de `COMP[n,2n]` está confundido com densidade** (0,33–0,38 vs 0,60–0,64) e eu
  **não** o desconfundi. Não deve ser comparado diretamente ao `TCG`/`INT`.
- **Não decompus `INT`/`COMP` por vértices universais.** Contei direto no grafo inteiro.
- **Nenhum laço quíntuplo sobre adjacência**; nenhum configuration model; null
  pré-registrado inalterado; universais nunca probabilísticos.
- **Precisei de `INT`/`COMP` em n = 61 e NÃO fui** (§2.3, §8).
- **`L-002`:** originais de Erdős (Mat. Lapok 1961), Daykin–Baines (1963), Erdős–Sárközy
  (1997) e Ahlswede–Khachatrian **não abertos** — lidos **citados** dentro de fonte primária
  acessível. A Fonte B é escaneamento com OCR imperfeito, marcado com `[sic]`.
- Faixa: `n ≤ 60`, `q ≤ 149`. Só k = 3, 4 e 5.

---

## 14. Recomendação

**Explorar mais (novo briefing) — no `TCG_n`, e com a célula do `D-001` atacada por
construção sintética, não por recorte aritmético.**
Não estou rodando veredito, não promovo nada e não escrevo proposta; a decisão é do diretor.

Justificativa, na ordem em que os itens mudaram o quadro:

1. **O item 1 encerra o ramo Paley por dentro, e o encerra melhor do que a literatura
   encerrou.** A `L-001` já dizia que `δ_k(P_q) → 1` é corolário conhecido; agora está
   medido que **em q finito o `δ_k` sequer distingue `P_q` de um circulante genérico** em
   k=4,5. Os números Paley da `N-002` (`δ₄=0,942`, `δ₅=0,647`) devem ser **rebaixados a
   ruído de ensemble** em qualquer texto futuro. Isto é uma **correção da nota anterior**, e
   é exatamente para isso que a triagem existe.
2. **O item 3 devolve um negativo limpo e caro de obter de outro jeito.** A célula "regular
   + exclusão" **não é alcançável por recorte de domínio aritmético**, e agora se sabe por
   quê, com dois mecanismos distintos medidos. A leitura publicável do Exp09 (*"o déficit é
   assinatura de heterogeneidade aritmética de graus"*) **continua sem o controle que a
   sustentaria** — e o dado do §2.4 (`cvGraus` não ordena o déficit no par bem casado
   `TCG`×`INT`) sugere que, quando o controle existir, ele pode não confirmar. **Declaro o
   estado real e não a conclusão desejada** (LOG item 12).
3. **O item 4 entrega o pré-requisito do Artigo 3.2 e declara o próprio limite.** O TCG tem
   dois nulos; eles concordam em sinal e discordam em 17–19 % na magnitude, o que a `L-002`
   mostra ser esperado. **Não conte isso como segunda evidência independente de aritmética.**
4. **O item 2 estreitou e melhorou o vão da literatura.** Não é "falta assintótica para
   graus heterogêneos" — é "falta assintótica **microcanônica**, e o atalho canônico está
   provado não servir" (Squartini et al. 2015). Isso **aumenta** o valor do ramo TCG. Mas
   também descobriu que a família tem nome publicado e a **mesma notação `TCG_n`**, o que
   qualquer proposta futura tem de citar.

**Perguntas baratas que um próximo briefing de exploração caberia** (nenhuma é proposta;
nenhuma precisa do holdout):

- **Preencher a célula por construção, não por recorte.** Construir uma família sintética
  com (i) sequência de graus **regular por projeto** e (ii) regra de exclusão dura do tipo
  "no máximo um elemento por classe" — por exemplo, um grafo de coprimalidade sobre um
  multiconjunto escolhido para equalizar graus, ou um grafo de interseção nula de conjuntos
  aleatórios de tamanho fixo. Medir `cvGraus` **primeiro**, como o portão deste item fez, e
  só então `δ_k`. É o único caminho restante para o `D-001`, e o item 3 é a evidência de que
  o outro caminho não existe.
- **Desconfundir `COMP[n,2n]`:** medir uma família de coprimalidade de densidade
  deliberadamente casada com a da `COMP` (~0,35) para separar "densidade baixa" de "exclusão
  dura" no `δ₄` = 0,126–0,187. Custa segundos e usa faixa já contaminada.
- **Se, e só se, o diretor quiser o null β como baseline comparável:** 606–1 435 seeds
  (§12), ~0,6 s. Não recomendo mudar o baseline; recomendo, se for usado em proposta, que
  venha com essa precisão.

**O que eu recomendo NÃO fazer:** gastar a tentativa restante do Artigo 6.3 em qualquer
pergunta Paley, e enunciar "δ discrimina heterogeneidade aritmética de graus" enquanto a
tabela 2×2 tiver duas células vazias — que continua sendo o caso depois deste ciclo.

---

## Desfecho

**ARQUIVADA em 2026-07-30, por Artigo 6.4** (nota não convertida em proposta em 3 ciclos —
`N-004`, `N-005` e `N-006` são notas posteriores; o `verificar-loop.js` do preflight de 30/jul
já sinalizava aviso). Motivo, por extenso: o item 3 desta nota (célula "regular + exclusão" do
`D-001` continua vazia) foi **integralmente redirecionado** para o `B-005` (grafo de Kneser
`K(P,2)`/`K(P,3)` por construção), cujo resultado (`N-004`) preencheu a célula mas disparou a
bifurcação 2 ("exclusão dura sozinha produz déficit") em vez da bifurcação 3 que destravaria a
`IPR-P-002`. A cadeia B-005→B-006→B-007 (N-004→N-005→N-006) nunca produziu o par `(R fora E F
fora)` que esta nota deixou como condição de desbloqueio. Nenhuma proposta é escrita a partir
desta nota especificamente porque seu conteúdo já foi absorvido e superado pelas notas
seguintes; arquivá-la agora é registro tardio de uma decisão de direção já tomada nos ciclos 5,
6 e 7 (ver `estado.md`), não julgamento novo. O ramo Paley desta nota (item 1) permanece
encerrado como pesquisa (confirmado por medida própria do lab, sem sobrevivência à triagem).
