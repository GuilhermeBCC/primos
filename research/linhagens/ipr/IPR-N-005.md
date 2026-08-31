---
id: IPR-N-005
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
> - **origem legada:** `obsidian/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-005-triagem-tcg-randomizar-aritmetica.md`
> - **digest da origem:** `be598e7032a3fb07…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: B006-triagem-incidencia.js, B006-sensibilidade-mediana.js, B005-celula-por-construcao.js

---
# N-005. A triagem `LT-012` do `TCG_n`: o déficit **não** é o de um sistema de conjuntos genérico com a mesma incidência — mas o resíduo cai dentro do ensemble que impõe viabilidade de produto

Briefing de origem: B-006 (`pesquisa/lab/briefings/B-006-triagem-do-TCG-randomizar-a-aritmetica.md`)
Executada em: 2026-07-29
Validade: 3 ciclos (Artigo 6.4 — depois disso, virar proposta ou arquivar)

Script gerador de **todos** os números de medição desta nota:
`pesquisa/lab/scratch/B006-triagem-incidencia.js`
Saída bruta / checkpoint (LT-009, gravado ao fim de cada (item, ensemble, escala)):
`pesquisa/lab/scratch/B006-parcial.json`
Log de console: `pesquisa/lab/scratch/B006-run.log`
Script de **sensibilidade** (não faz medição nova; lê o checkpoint e troca o baseline média→mediana):
`pesquisa/lab/scratch/B006-sensibilidade-mediana.js` → `B006-sensibilidade-mediana.json` /
`B006-sensibilidade-mediana.log`
Levantamento bibliográfico do item 2 está **dentro desta nota**, §8 (`L-004`) — o executor de
exploração não escreve em `pesquisa/direcoes.md`; **o diretor deve transcrever a §8 para
`pesquisa/direcoes.md`, seção "Levantamentos bibliográficos", entrada `L-004`.**

Execução: node v22.20.0; **396,4 s de parede** (6,6 min; teto do briefing 90 min → **7,3 %**
do teto). **Os 4 itens do B-006 foram executados na ordem normativa** (1 → 2 → 3 → 4, com o
item 2 sem computação). **Zero escalas puladas** (`state.puladas = []`). Nenhum teto encostado:
`wordOpsEstimadas` máximo efetivamente rodado **6,168·10⁷** (item 3, n=60) contra o teto de
**1,0·10⁹** por escala; tempo máximo por escala **79,9 s** (item 4, n=60) contra o gatilho de
600 s. **Nenhum corte da ordem de corte do briefing foi aplicado.**
**Nenhuma faixa proibida foi tocada, e este briefing gastou ZERO faixa limpa** — as 4 escalas
do `TCG_n` já estavam contaminadas desde o B-002/3/4/5 e os três ensembles são **derivados** de
`B(n)` nessas mesmas escalas. É raro no histórico do lab e registro que é o caso.

> **Três resultados, e a escada do briefing tem uma leitura única para eles.**
> 1. **(item 1, ensemble `R` — o nulo certo pela `LT-002`)** `tcgDentroDaFaixa_k = false` em
>    **12/12 células** (4 escalas × k=3,4,5), com `zTriagem_k` = **+2,159 a +4,295** e
>    **sinal positivo em 12/12**. **RESÍDUO DETECTADO.** É o primeiro dado positivo do lab que
>    sobrevive a um nulo que absorve a estrutura de incidência inteira (as duas margens de
>    `B(n)`, exatas e posicionais).
> 2. **(item 3, ensemble `F` — `R` + viabilidade de produto)** `tcgDentroDaFaixa_k = true` em
>    **12/12 células**, com `|zTriagem_k|` = **0,826 a 1,539**. **O `TCG_n` cai DENTRO da
>    faixa do nulo mais forte.**
> 3. **A escada, lida na tabela do briefing e não escolhida por mim: `R` fora + `F` dentro ⟹
>    "o resíduo é a viabilidade de produto" — restrição de tamanho, não estrutura
>    multiplicativa fina. É PROIBIDO chamar isso de "aritmética" sem o qualificador, e eu não
>    chamo.** O caso incoerente (`R` dentro + `F` fora ⟹ bug de construtor) **não** ocorreu.
> 4. **(item 4, ensemble `W` — o nulo fraco, declarado como tal)** `|zTriagem_k(W)|` =
>    **0,157 a 0,359**, 12/12 dentro. Isto é o **oposto** do padrão que o briefing antecipou
>    (`|z(W)| ≫ |z(R)|`). **`W` não decide nada e não é usado como evidência** (LT-004) — mas o
>    número está escrito, porque ele é o que ele é.

---

## 1. Ground truth (§30 / Artigo 4.3) — rodado ANTES de qualquer número novo

O script aborta antes de qualquer medição se `GT1`–`GT3` falharem. `GT4` e `GT5` bloqueiam
**só** o item a que pertencem (por escala).

| item | o que foi conferido | resultado |
|---|---|---|
| **GT1** | `countK3K4K5Bitset` (cópia **literal** de `B005-celula-por-construcao.js` linha 110) contra `K_10` (**120**/**210**/**252**) e `K_12` (**220**/**495**/**792**) | **PASSOU** — 6/6 exatos |
| **GT2** | reprodução **bit-exata** contra `pesquisa/lab/scratch/B004-parcial.json` em **`TCG` n=60** (bloqueante), com n ∈ {30,40,50} conferidos também como reforço | **PASSOU — bit-exato em 12/12 razões** (4 escalas × k=3,4,5) |
| **GT3** | `incidenciaReproduzTCG`: disjunção das linhas de `B(n)` **sem nenhum swap** idêntica a `tcgEdges(n)`, **aresta por aresta**, nas 4 escalas | **PASSOU** — `true` em 4/4, com 3 checagens por escala |
| **GT4** | `margensPreservadas` nos ensembles `R` e `F` (comparação **posicional**, não de multiconjunto) | **PASSOU** — `true` em **160/160** realizações (2 ensembles × 4 escalas × 20) |
| **GT5** | `multiplicidadesPreservadasW = true` e `omegaNaoPreservadoW` reportado | **PASSOU** — `true` e `true` em **80/80** realizações (4 escalas × 20) |

### 1.1 `GT1` — o contador

`K_10`: `K3 = 120`, `K4 = 210`, `K5 = 252`. `K_12`: `K3 = 220`, `K4 = 495`, `K5 = 792`.
**Critério de PASS escrito (LT-014):** igualdade **inteira exata** nas **6** contagens — não
tolerância, não rótulo. 6/6.

### 1.2 `GT2` — o null pré-registrado está inalterado (14 casas)

| família | escala | `delta3` repro / B-004 | `delta4` repro / B-004 | `delta5` repro / B-004 |
|---|---:|---:|---:|---:|
| `TCG` | 30 | 0,95199288783523 / 0,95199288783523 | 0,85916729823042 / 0,85916729823042 | 0,73231247906340 / 0,73231247906340 |
| `TCG` | 40 | 0,93830517047879 / 0,93830517047879 | 0,82804305823903 / 0,82804305823903 | 0,68903407334776 / 0,68903407334776 |
| `TCG` | 50 | 0,94697498410335 / 0,94697498410335 | 0,85125335465083 / 0,85125335465083 | 0,72889601730439 / 0,72889601730439 |
| **`TCG`** | **60** | **0,94258107965713 / 0,94258107965713** | **0,84142143120268 / 0,84142143120268** | **0,71543035648424 / 0,71543035648424** |

`reproduzB004_delta3 = reproduzB004_delta4 = reproduzB004_delta5 = true` nas 4 escalas.
Os três valores de conferência que o briefing citou da `N-004` §1 (`0,94258107965713`,
`0,84142143120268`, `0,71543035648424`) bateram **exatamente**.

**Ressalva de asserção obrigatória (LT-014), dita por extenso — quais variáveis entram no
critério de PASS.** O PASS do `GT2` compara **cinco variáveis por `k`**, e **não** o rótulo
`delta_k`:

1. `|delta_k(repro) − delta_k(B004)| < 1e−12` (razão adimensional);
2. `N_k(repro) == N_k(B004)` por **igualdade inteira exata** (contagem absoluta) — numerador;
3. `|null_kMean(repro) − null_kMean(B004)| < 1e−9` (média sobre as 20 seeds) — denominador.

Ou seja, numerador **e** denominador são conferidos separadamente, e nenhuma célula passa por
vacuidade. Isso é o que garante que `swapNull`, os seeds `1009 + 7919·i`, o offset
`escala·104729` e o alvo `20·m` aceitos continuam **inalterados**. Valores de numerador
conferidos: `N3/N4/N5` = 1285/3571/6449 (n=30), 2968/10800/25860 (n=40), 6106/29816/99071
(n=50), **10287/59502/235389** (n=60).

### 1.3 `GT3` — o construtor novo, e é a checagem mais forte deste briefing

**Critério de PASS escrito (LT-014).** Para cada `n ∈ {30,40,50,60}`, quatro condições
simultâneas: (a) `mIncidencia == mTcg`; (b) a lista **ordenada** de arestas da disjunção das
linhas de `B(n)` é idêntica **posição por posição** à de `tcgEdges(n)`; (c) a mesma lista é
idêntica à do **caminho independente** `coprimeEdgesPorGcd` (gcd de Euclides sobre `{1..n}`);
(d) a margem de coluna é `⌊n/p⌋` **exatamente** para todo primo `p ≤ n`.

| `escala` | `nPrimos` | incidências de `B(n)` | **`mIncidencia`** | **`mTcg`** | `mGcd` | `incidenciaReproduzTCG` | 3º cruzamento | `⌊n/p⌋` exato |
|---:|---:|---:|---:|---:|---:|:---:|:---:|:---:|
| 30 | 10 | 43 | **277** | **277** | 277 | **true** | true | true |
| 40 | 12 | 60 | **489** | **489** | 489 | **true** | true | true |
| 50 | 15 | 77 | **773** | **773** | 773 | **true** | true | true |
| 60 | 17 | 96 | **1 101** | **1 101** | 1 101 | **true** | true | true |

A conferência à mão que o briefing deu (`n = 60` ⟹ `m = 1101`) bateu. **O `TCG_n` É, sem
aproximação nenhuma, o grafo de disjunção das linhas da matriz de incidência primo × inteiro.**
`ω(i)` máximo em `B(n)` é **3** nas 4 escalas (nenhum `i ≤ 60` tem 4 primos distintos), e
`radicalMaximoTCG` = 30 / 39 / 47 / 59 — números que dão a escala do item 3.

### 1.4 `GT4` — margens preservadas pelo swap bipartido

`margensPreservadas = true` em **160/160** realizações (`R`: 4 escalas × 20; `F`: 4 escalas ×
20). A comparação é **posicional**: `ω(i)` conferido **vértice a vértice** contra `B(n)` e a
multiplicidade conferida **primo a primo**, não como multiconjunto.
`swapsAceitosBipartido == alvoSwapsBipartido` em **160/160** — alvos 860 / 1 200 / 1 540 /
1 920 (= `20 ·` incidências de `B(n)`), todos atingidos, nenhuma cadeia aquém.
Disciplina `minAccepted4` vs `targetAccepted4` do **null**: conferida **por realização contra o
próprio alvo daquela realização** — `minAccepted4 == targetAccepted4` em **244/244** medições
(240 realizações dos três ensembles + 4 referências `TCG`). **Nenhuma cadeia de null ficou
aquém do alvo `20·m` em nenhum ponto desta nota.**

### 1.5 `GT5` — o nulo fraco quebra `ω` de propósito, e isso é medido

`multiplicidadesPreservadasW = true` em 80/80 (a margem de coluna é exatamente `⌊n/p⌋`) e
`omegaNaoPreservadoW = true` em 80/80 — **esperado `true`, é o ponto do item 4, não uma falha.**
Em número: `cvOmegaTCG` = 0,436788 / 0,399430 / 0,398131 / 0,385104 contra `cvOmegaW` =
**0,719732 / 0,691614 / 0,689667 / 0,684574** (n = 30/40/50/60). A margem de linha se afastou
por um fator de **1,65 a 1,78** em `cvOmega`. Nos ensembles `R` e `F`, `cvOmega` é **igual ao
do `TCG_n` em todas as casas** (é uma consequência de `GT4`, e serve de conferência cruzada).

**§44 — o gate não dispara, e digo por quê.** Nenhum item produziu fórmula fechada nem ajustou
parâmetro. `⌊n/p⌋` é a contagem **exata** de múltiplos de `p` em `[1,n]`, usada como **margem
de construção** e conferida como tal no `GT3(d)`; não é modelo ajustado e nada é alegado como
identidade. **Nenhum ajuste de curva** em `δ_k` contra `k`, `n`, `densidade`, `cvGraus` ou
`zTriagem` foi feito (LT-007 — são 4 pontos por ensemble).

---

## 2. Papéis, seeds e o que exatamente é medido

**Papéis, com as palavras que a `LD-005` exige, e eles não se invertem.** Em cada item, uma
**realização do ensemble** é o **grafo REAL**; o **null** é o **swap grau-preservado
pré-registrado, inalterado** (`medirContraSwap`, 20 seeds `1009 + 7919·i`, alvo `20·m` aceitos,
offset `escala·104729`), aplicado sobre esse grafo real. O `TCG_n` entra **só como valor de
referência**, medido nesta mesma execução pelo mesmo caminho de código e conferido bit-exato
contra o `B004` (`GT2`). `nullEnsemble = "swap"` em todas as 244 medições.

| `ensembleTriagem` | `familiaReal` | absorve | em disputa | seeds da realização |
|---|---|---|---|---|
| `R` | `"incidenciaR"` | multiplicidades `⌊n/p⌋` **e** `ω(i)`, vértice a vértice | só qual primo cai em qual inteiro | `5003 + 7919·j` + `escala·104729` |
| `F` | `"incidenciaF"` | `R` **mais** viabilidade: `∏ primos do vértice ≤ n` | a aritmética **menos** a restrição de tamanho | `5003 + 7919·j` + `escala·104729` |
| `W` | `"incidenciaW"` | só as multiplicidades por primo | `ω(i)` **e** a aritmética | `6007 + 7919·j` + `escala·104729` |

**Nenhum seed colide com família já usada**, e isso é aritmética, não confiança: o null usa
`1009 + 7919·i`; a realização do B-005 item 1 usou `3001 + 7919·j`. As diferenças
`5003−1009 = 3994`, `5003−3001 = 2002`, `6007−1009 = 4998`, `6007−3001 = 3006`,
`6007−5003 = 1004` **não são múltiplos de 7919**, logo as quatro famílias são disjuntas.

`nRealizacoes = 20` por (item, ensemble, escala); 20 seeds de null por realização. Total:
**240 realizações**, **4 880 execuções de `swapNull`** (4 800 dos ensembles + 80 da referência).

**Definições exatas das quantidades novas (§43).**
`deltaTriagemMedio_k` = **média** de `delta_k` sobre as 20 realizações (razão adimensional de
contagens); `deltaTriagemStd_k` = **desvio amostral** (denominador 19) sobre as mesmas 20;
`deltaTriagemMin_k`/`Max_k` = mínimo/máximo sobre as mesmas 20;
`zTriagem_k = (delta_k(TCG) − deltaTriagemMedio_k)/deltaTriagemStd_k` — **número adimensional
com sinal, em unidades de σ de UMA realização do ensemble**, não em erro-padrão da média;
`tcgDentroDaFaixa_k` = booleano `deltaTriagemMin_k ≤ delta_k(TCG) ≤ deltaTriagemMax_k`.
`radicalMaximoEnsemble` = maior **produto de primos** de um vértice, sobre as 20 realizações
(inteiro absoluto, não razão). `trocasRejeitadasPorProduto` = **contagem absoluta** de trocas
recusadas pela restrição de viabilidade, **somada sobre as 20 realizações**.

---

## 3. ITEM 1 — ENSEMBLE `R`: a triagem `LT-012` propriamente dita

### 3.1 O PORTÃO DE COMPARABILIDADE — emitido ANTES de qualquer leitura de `δ`

Não é aprova/reprova; é a declaração que a `COMP` cobrou na `N-003`. `TCG_n` e ensemble **na
mesma tabela**. Ensemble = média ± σ sobre as 20 realizações. `densidade = m/C(n,2)` (fração
adimensional); `cvGraus` = σ amostral da sequência de graus dividida pela média
(adimensional); `nUniversais` = **contagem** de vértices de grau `n−1`.

| n | objeto | `m` | `densidade` | `grauMedio` | `grauMin` | `grauMax` | `cvGraus` | `nUniversais` | `cvOmega` | `radicalMaximo` |
|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 30 | `TCG_30` | 277 | 0,6368 | 18,47 | 8 | 29 | 0,389127 | **5** | 0,436788 | **30** |
| 30 | `R` (20 real.) | 271,4 ± 3,7 [265, 278] | 0,6240 ± 0,0085 | 18,10 | 5 | 29 | 0,354874 ± 0,011636 | **2,40** (máx 4) | 0,436788 | **1 001** |
| 40 | `TCG_40` | 489 | 0,6269 | 24,45 | 10 | 39 | 0,384339 | **5** | 0,399430 | **39** |
| 40 | `R` (20 real.) | 483,9 ± 6,8 [475, 500] | 0,6203 ± 0,0087 | 24,19 | 8 | 39 | 0,352770 ± 0,014615 | **2,15** (máx 4) | 0,399430 | **1 495** |
| 50 | `TCG_50` | 773 | 0,6310 | 30,92 | 14 | 49 | 0,389188 | **7** | 0,398131 | **47** |
| 50 | `R` (20 real.) | 750,9 ± 9,2 [738, 775] | 0,6130 ± 0,0075 | 30,04 | 9 | 49 | 0,349112 ± 0,013679 | **2,50** (máx 4) | 0,398131 | **8 897** |
| 60 | `TCG_60` | 1 101 | 0,6220 | 36,70 | 16 | 59 | 0,393753 | **8** | 0,385104 | **59** |
| 60 | `R` (20 real.) | 1 075,3 ± 13,9 [1 060, 1 112] | 0,6075 ± 0,0078 | 35,84 | 12 | 59 | 0,359386 ± 0,011180 | **2,75** (máx 5) | 0,385104 | **10 387** |

**Desvio relativo de densidade** `|densidadeMediaEnsemble − densidade(TCG)| / densidade(TCG)`:
**2,00 % / 1,05 % / 2,86 % / 2,34 %** (n = 30/40/50/60). **Todos abaixo do limiar de 5 % do
briefing**, logo `comparacaoConfundidaComDensidade = false` em 4/4 e **não** declaro a
comparação confundida com densidade pelo critério que o próprio briefing fixou.

**`radicalMaximoEnsemble` — a quantidade que mede o quanto `R` sai do domínio aritmético.**
1 001 / 1 495 / 8 897 / 10 387 contra `radicalMaximoTCG` = 30 / 39 / 47 / 59, ou seja **33,4× /
37,4× / 177,9× / 173,1× acima de `n`**. Em `R`, um vértice pode receber `{7, 11, 13}` (radical 1 001) num universo
onde nenhum inteiro `≤ 30` tem radical maior que 30. **É o número que dá sentido ao item 3, e
ele é grande.**

**Duas diferenças de primeira ordem que o portão expõe e que eu NÃO desconfundi:**
`nUniversais` **cai** de 5–8 (`TCG`) para 2,15–2,75 (`R`), e `cvGraus` **cai** de 0,384–0,394
para 0,349–0,359. É exatamente a terceira fraqueza que o briefing levantou contra si mesmo
(§10.3): `R` altera a distribuição de graus do grafo real. Como cada realização é medida contra
o **seu próprio** null grau-preservado, isso **não invalida** `δ_k` — mas **muda o que está
sendo comparado**, e essa ressalva é carregada até o fim desta nota.

### 3.2 Os números da triagem — por célula, nunca agregados (LT-010)

**`k = 3`** (`n` é a escala do `TCG_n` e do `B(n)` de onde o ensemble sai):

| n | `deltaTriagemMedio_3` | `deltaTriagemStd_3` | `deltaTriagemMin_3` / `Max_3` | erro-padrão da média | **`deltaTcgReferencia_3`** | **`zTriagem_3`** | **`tcgDentroDaFaixa_3`** |
|---:|---:|---:|---:|---:|---:|---:|:---:|
| 30 | 0,883333 | 0,021376 | 0,833543 / 0,918565 | 0,004780 | 0,951993 | **+3,212** | **false** |
| 40 | 0,879874 | 0,027066 | 0,822138 / 0,911641 | 0,006052 | 0,938305 | **+2,159** | **false** |
| 50 | 0,868570 | 0,025279 | 0,820416 / 0,914584 | 0,005653 | 0,946975 | **+3,102** | **false** |
| 60 | 0,873149 | 0,022426 | 0,829982 / 0,919248 | 0,005015 | 0,942581 | **+3,096** | **false** |

**`k = 4`:**

| n | `deltaTriagemMedio_4` | `deltaTriagemStd_4` | `deltaTriagemMin_4` / `Max_4` | erro-padrão da média | **`deltaTcgReferencia_4`** | **`zTriagem_4`** | **`tcgDentroDaFaixa_4`** |
|---:|---:|---:|---:|---:|---:|---:|:---:|
| 30 | 0,669531 | 0,053735 | 0,563344 / 0,745048 | 0,012016 | 0,859167 | **+3,529** | **false** |
| 40 | 0,666572 | 0,064682 | 0,541977 / 0,742134 | 0,014463 | 0,828043 | **+2,496** | **false** |
| 50 | 0,645155 | 0,057891 | 0,535863 / 0,754715 | 0,012945 | 0,851253 | **+3,560** | **false** |
| 60 | 0,654827 | 0,055312 | 0,547622 / 0,767460 | 0,012368 | 0,841421 | **+3,373** | **false** |

**`k = 5`:**

| n | `deltaTriagemMedio_5` | `deltaTriagemStd_5` | `deltaTriagemMin_5` / `Max_5` | erro-padrão da média | **`deltaTcgReferencia_5`** | **`zTriagem_5`** | **`tcgDentroDaFaixa_5`** |
|---:|---:|---:|---:|---:|---:|---:|:---:|
| 30 | 0,423412 | 0,081276 | 0,274468 / 0,540137 | 0,018174 | 0,732312 | **+3,801** | **false** |
| 40 | 0,429968 | 0,086235 | 0,274499 / 0,532417 | 0,019283 | 0,689034 | **+3,004** | **false** |
| 50 | 0,408121 | 0,074689 | 0,259548 / 0,556788 | 0,016701 | 0,728896 | **+4,295** | **false** |
| 60 | 0,421054 | 0,077110 | 0,282584 / 0,579299 | 0,017242 | 0,715430 | **+3,818** | **false** |

Sensibilidade declarada ao lado (LT-011 / LOG item 13), médias sobre as 20 realizações:

| n | `delta3Mediana` méd. | `delta4Mediana` méd. | `delta5Mediana` méd. | `assimetriaNull3` | `assimetriaNull4` | `assimetriaNull5` |
|---:|---:|---:|---:|---:|---:|---:|
| 30 | 0,883130 | 0,669044 | 0,423096 | −0,176 | −0,101 | −0,011 |
| 40 | 0,879622 | 0,666143 | 0,429677 | −0,110 | −0,141 | −0,129 |
| 50 | 0,868453 | 0,645089 | 0,408116 | −0,247 | −0,222 | −0,166 |
| 60 | 0,873083 | 0,654685 | 0,420775 | −0,262 | −0,253 | −0,232 |

Assimetria do null nas realizações de `R`: **[−0,262; −0,011]** — pequena e negativa.
Assimetria do null do **próprio `TCG_n`** (referência): `assimetriaNull3` = +0,134 / −0,409 /
−0,001 / **+1,048** em n = 30/40/50/60 — a de n=60 é a maior desta nota e está **declarada**
(LOG item 13). Mesmo assim `delta3Mediana(TCG,60) = 0,943069` contra `delta3 = 0,942581`:
diferença na **4ª casa**. **O baseline pré-registrado continua sendo `delta_k` pela MÉDIA.**

### 3.3 Leitura, contra o critério declarado ANTES de rodar

O briefing declarou três desfechos. **Ocorreu o segundo, em todas as células:**

- **`tcgDentroDaFaixa_k = true` na maioria das células com `|zTriagem_k| < 2`** →
  **NÃO ocorreu em nenhuma célula.** 0/12.
- **`tcgDentroDaFaixa_k = false` com `|zTriagem_k| > 2` e sinal consistente nas 4 escalas** →
  **OCORREU em 12/12 células.** `|zTriagem_k|` mínimo = **2,159** (n=40, k=3); máximo =
  **4,295** (n=50, k=5). **Sinal positivo em 12/12** — o `TCG_n` tem `δ_k` **maior** (déficit
  **menor**) que uma realização genérica do ensemble `R`.
- **misto entre k ou entre escalas** → não ocorreu; **mas declaro por célula de todo modo**, e
  **não agrego célula de `k` diferente num único número** (LT-010).

> **Resíduo detectado, e escrevo o número sem interpretá-lo.** O déficit do `TCG_n` **não** é o
> que um sistema de conjuntos genérico com a **mesma matriz de incidência** (as duas margens
> exatas, posicionalmente) produz: o ensemble `R` tem déficit **maior** que o do `TCG_n`, em
> k=3, 4 e 5, nas 4 escalas, com 2,2 a 4,3 σ **de uma realização**. **NÃO chamo isso de
> "aritmética"** — o briefing proíbe fazê-lo antes do item 3, e o item 3 é quem separa resíduo
> verdadeiro de restrição de tamanho.

**Célula mais fraca, nomeada:** `n = 40`, `k = 3`, `zTriagem_3 = +2,159` — a única célula da
nota inteira em que uma realização de `R` chega a menos de 2,5 σ do `TCG_n`. Ainda assim
`deltaTriagemMax_3 = 0,911641 < 0,938305`, logo `tcgDentroDaFaixa_3 = false` também ali.
**Ordem das escalas por força: n=50 (k=5, 4,295 σ) > n=60 > n=30 > n=40.** Não ajusto nada a
isso e não extraio tendência (LT-007 — são 4 pontos).

---

## 4. ITEM 3 — ENSEMBLE `F`: a viabilidade de produto

### 4.1 O construtor passou os seus próprios testes

`produtoViavelOK = true` em **80/80** realizações (todo vértice com `∏ primos ≤ n`), logo o
item **não** foi parado. `margensPreservadas = true` em 80/80 e
`swapsAceitosBipartido == alvoSwapsBipartido` em 80/80.

| n | `alvoSwapsBipartido` | **`trocasRejeitadasPorProduto`** (total nas 20) | por realização | **`radicalMaximoEnsemble`** | `radicalMaximoTCG` |
|---:|---:|---:|---:|---:|---:|
| 30 | 860 | **12 836** | 641,8 | **30** | 30 |
| 40 | 1 200 | **15 505** | 775,3 | **39** | 39 |
| 50 | 1 540 | **24 783** | 1 239,2 | **47** | 47 |
| 60 | 1 920 | **31 326** | 1 566,3 | **59** | 59 |

**A restrição morde forte e a mordida está quantificada:** são **0,65 a 0,82 rejeições por
troca aceita** só por viabilidade de produto, e `radicalMaximoEnsemble` cai de 1 001–10 387
(ensemble `R`) para **exatamente `radicalMaximoTCG`** (30/39/47/59) nas 4 escalas. Ou seja: em
`F` o maior radical possível é o maior radical que a aritmética de fato realiza.

### 4.2 O PORTÃO DE COMPARABILIDADE — `TCG_n` e `F` na mesma tabela

| n | objeto | `m` | `densidade` | `grauMedio` | `grauMin` | `grauMax` | `cvGraus` | `nUniversais` | desvio rel. de densidade |
|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 30 | `TCG_30` | 277 | 0,6368 | 18,47 | 8 | 29 | 0,389127 | **5** | — |
| 30 | `F` | 279,0 ± 3,7 [274, 288] | 0,6414 ± 0,0085 | 18,60 | 7 | 29 | 0,380607 ± 0,006481 | **5,00** (máx 5) | **0,72 %** |
| 40 | `TCG_40` | 489 | 0,6269 | 24,45 | 10 | 39 | 0,384339 | **5** | — |
| 40 | `F` | 490,4 ± 5,9 [481, 509] | 0,6287 ± 0,0076 | 24,52 | 8 | 39 | 0,374341 ± 0,008021 | **5,00** (máx 5) | **0,29 %** |
| 50 | `TCG_50` | 773 | 0,6310 | 30,92 | 14 | 49 | 0,389188 | **7** | — |
| 50 | `F` | 773,5 ± 7,5 [760, 790] | 0,6314 ± 0,0061 | 30,94 | 11 | 49 | 0,379234 ± 0,006082 | **7,00** (máx 7) | **0,06 %** |
| 60 | `TCG_60` | 1 101 | 0,6220 | 36,70 | 16 | 59 | 0,393753 | **8** | — |
| 60 | `F` | 1 103,1 ± 13,3 [1 079, 1 127] | 0,6232 ± 0,0075 | 36,77 | 12 | 59 | 0,386729 ± 0,006033 | **8,00** (máx 8) | **0,19 %** |

`comparacaoConfundidaComDensidade = false` em 4/4 (máximo 0,72 %, muito abaixo de 5 %).

> **Fato estrutural medido e que preciso pôr na mesa antes de qualquer leitura de `δ`:**
> **`F` reproduz `nUniversais` do `TCG_n` EXATAMENTE, em 4/4 escalas** (5, 5, 7, 8 — mínimo
> **igual** ao máximo, ou seja em **todas** as 20 realizações de cada escala), reproduz a
> densidade a ≤ 0,72 % e aproxima `cvGraus` a 1,78–2,60 % relativos. O ensemble `R` **não** faz
> nada disso (`nUniversais` 2,15–2,75; densidade a 1,05–2,86 %; `cvGraus` a 8,21–10,30 %
> relativos).
> **Isto é um confundidor da leitura do item 3 e está declarado aqui, na §4.2, antes dos `δ`,
> não descoberto na §12** — ver a limitação em §7.3.

### 4.3 Os números — por célula (LT-010)

| n | k | `deltaTriagemMedio_k` | `Std_k` | `Min_k` / `Max_k` | erro-padrão da média | **`deltaTcgReferencia_k`** | **`zTriagem_k`** | **`tcgDentroDaFaixa_k`** |
|---:|---:|---:|---:|---:|---:|---:|---:|:---:|
| 30 | 3 | 0,941686 | 0,012203 | 0,913560 / 0,959109 | 0,002729 | 0,951993 | **+0,845** | **true** |
| 30 | 4 | 0,829543 | 0,029405 | 0,761576 / 0,872368 | 0,006575 | 0,859167 | **+1,007** | **true** |
| 30 | 5 | 0,679700 | 0,045966 | 0,573760 / 0,745310 | 0,010278 | 0,732312 | **+1,145** | **true** |
| 40 | 3 | 0,918935 | 0,015410 | 0,895586 / 0,947521 | 0,003446 | 0,938305 | **+1,257** | **true** |
| 40 | 4 | 0,776600 | 0,036539 | 0,721260 / 0,845482 | 0,008170 | 0,828043 | **+1,408** | **true** |
| 40 | 5 | 0,604658 | 0,054825 | 0,519771 / 0,707516 | 0,012259 | 0,689034 | **+1,539** | **true** |
| 50 | 3 | 0,928851 | 0,014095 | 0,900736 / 0,948501 | 0,003152 | 0,946975 | **+1,286** | **true** |
| 50 | 4 | 0,804456 | 0,033724 | 0,753102 / 0,852951 | 0,007541 | 0,851253 | **+1,388** | **true** |
| 50 | 5 | 0,652756 | 0,051574 | 0,567429 / 0,730128 | 0,011532 | 0,728896 | **+1,476** | **true** |
| 60 | 3 | 0,929781 | 0,015490 | 0,893553 / 0,951834 | 0,003464 | 0,942581 | **+0,826** | **true** |
| 60 | 4 | 0,809748 | 0,032991 | 0,731415 / 0,859850 | 0,007377 | 0,841421 | **+0,960** | **true** |
| 60 | 5 | 0,665172 | 0,045079 | 0,557599 / 0,737142 | 0,010080 | 0,715430 | **+1,115** | **true** |

Sensibilidade (LT-011): `delta_kMediana` médio = 0,941533 / 0,829078 / 0,679472 (n=30),
0,918810 / 0,776318 / 0,604325 (n=40), 0,928879 / 0,804638 / 0,653091 (n=50),
0,929839 / 0,809826 / 0,665138 (n=60), em k = 3/4/5. `assimetriaNull_k` ∈ **[−0,325; −0,008]**.

### 4.4 A escada, lida na tabela do briefing

| item 1 (`R`) | item 3 (`F`) | leitura obrigatória (texto do B-006) | ocorreu? |
|---|---|---|:---:|
| dentro | dentro | sem resíduo; o déficit é combinatória de incidência | não |
| **fora** | **dentro** | **"o resíduo é a viabilidade de produto" — restrição de tamanho, não estrutura multiplicativa fina. PROIBIDO chamar de "aritmética" sem o qualificador** | **SIM** |
| fora | fora | resíduo sobrevive ao nulo mais forte (o único que abriria caminho para a `IPR-P-002`) | não |
| dentro | fora | incoerente com a escada (`F ⊂ R` em liberdade) ⟹ bug de construtor, PARE | não |

> **A célula da escada é `fora / dentro`, em 12/12 pares de células (4 escalas × k=3,4,5) — sem
> uma única exceção e sem mistura entre `k`.** A frase que cabe é a que o briefing fixou para
> essa linha, e eu a reproduzo sem reescrevê-la: **o resíduo é a viabilidade de produto —
> restrição de tamanho, não estrutura multiplicativa fina.** Não escolho frase; leio a tabela.
> **O caso de incoerência não ocorreu**, o que é a checagem de consistência interna que a
> escada existe para oferecer: `F ⊂ R` em liberdade e o `δ` respondeu na ordem certa.

---

## 5. ITEM 4 — ENSEMBLE `W`: o nulo fraco, declarado como tal

**Este item não decide nada sobre o `TCG_n`. É PROIBIDO usá-lo como evidência a favor ou contra
qualquer hipótese do lab (LT-004), e eu não uso.** Ele mede, em número, quanto a leitura muda
quando o nulo é fraco demais.

`multiplicidadesPreservadasW = true` (80/80) e `omegaNaoPreservadoW = true` (80/80, esperado).
`cvOmegaW` = 0,719732 ± 0,008 / 0,691614 / 0,689667 / 0,684574 contra `cvOmegaTCG` = 0,436788 /
0,399430 / 0,398131 / 0,385104. `radicalMaximoEnsemble` = **6 630 / 140 070 / 84 506 / 766 194**
— até **12 770× acima de `n`**, o mais longe do domínio aritmético dos três ensembles.
Portão: densidade 0,6476 ± 0,0109 / 0,6387 / 0,6398 / 0,6292 (desvio relativo 1,70 % / 1,88 % /
1,38 % / 1,15 %, todos < 5 %); `nUniversais` **6,50 / 6,95 / 8,70 / 10,40** (máx 9 / 9 / 12 /
15) contra 5 / 5 / 7 / 8 do `TCG_n` — `W` **cria** universais que a aritmética não tem, porque
um vértice pode ficar sem nenhum primo.

| n | k | `deltaTriagemMedio_k` | `Std_k` | `Min_k` / `Max_k` | **`deltaTcgReferencia_k`** | **`zTriagem_k`** | **`tcgDentroDaFaixa_k`** |
|---:|---:|---:|---:|---:|---:|---:|:---:|
| 30 | 3 | 0,949308 | 0,017101 | 0,914597 / 0,973610 | 0,951993 | **+0,157** | **true** |
| 30 | 4 | 0,851263 | 0,044786 | 0,766622 / 0,918139 | 0,859167 | **+0,176** | **true** |
| 30 | 5 | 0,718413 | 0,075114 | 0,586569 / 0,835243 | 0,732312 | **+0,185** | **true** |
| 40 | 3 | 0,933084 | 0,025631 | 0,886643 / 0,978274 | 0,938305 | **+0,204** | **true** |
| 40 | 4 | 0,815754 | 0,064128 | 0,699142 / 0,935223 | 0,828043 | **+0,192** | **true** |
| 40 | 5 | 0,671659 | 0,101981 | 0,492497 / 0,874002 | 0,689034 | **+0,170** | **true** |
| 50 | 3 | 0,938994 | 0,024592 | 0,882552 / 0,974529 | 0,946975 | **+0,325** | **true** |
| 50 | 4 | 0,827914 | 0,066989 | 0,662316 / 0,921557 | 0,851253 | **+0,348** | **true** |
| 50 | 5 | 0,689685 | 0,109955 | 0,417254 / 0,844072 | 0,728896 | **+0,357** | **true** |
| 60 | 3 | 0,936270 | 0,017719 | 0,905949 / 0,969724 | 0,942581 | **+0,356** | **true** |
| 60 | 4 | 0,825755 | 0,043582 | 0,754607 / 0,908317 | 0,841421 | **+0,359** | **true** |
| 60 | 5 | 0,690994 | 0,069049 | 0,583711 / 0,824386 | 0,715430 | **+0,354** | **true** |

**O padrão que o briefing antecipou NÃO ocorreu, e é honesto dizer isso.** O briefing escreveu:
*"Se `|zTriagem_k(W)|` for muito maior que `|zTriagem_k(R)|`, está medido que a diferença
aparente contra `W` era da margem de `ω`, não do objeto."* Medido: `|z(W)|` ∈ [0,157; 0,359]
contra `|z(R)|` ∈ [2,159; 4,295] — comparando **célula por célula** (mesma escala, mesmo `k`), a
razão `|z(R)|/|z(W)|` vai de **8,7×** (n=60, k=3) a **20,5×** (n=30, k=3 e k=5): **`W` separa
uma ordem de grandeza MENOS que `R`.** O nulo fraco é o que menos separa o `TCG_n`, não o que
mais separa.

**O que isso permite dizer, e onde eu paro.** Permite dizer que as duas coisas que distinguem
`W` de `R` — quebrar a margem de `ω` (por um fator 1,65–1,78 em `cvOmega`) e, como efeito
colateral, deixar o `δ_k` do ensemble subir para 0,672–0,949 — agem no **sentido oposto** ao da
ausência de viabilidade de produto que `R` tem. **Não** permite dizer nada sobre o `TCG_n`:
`W` não reproduz a estrutura de 1ª ordem do objeto (não reproduz `ω(i)`, e cria universais), e a
`LT-004` diz exatamente que um nulo assim atribui ao objeto o que é da estrutura não absorvida.
`W` **fica fora** da escada `R`/`F`, e a escada da §4.4 é lida **sem ele**.

---

## 6. Sensibilidade `LT-011`: a leitura binária sobrevive à troca de baseline

Gerado por `pesquisa/lab/scratch/B006-sensibilidade-mediana.js` (lê o checkpoint; **nenhuma
medição nova**). Recalculei `deltaTriagem*`, `zTriagem_k` e `tcgDentroDaFaixa_k` trocando
`delta_k = N_k/null_kMean` por `delta_kMediana = N_k/null_kMedian` em cada célula, dos dois
lados (ensemble **e** `TCG`).

**`tcgDentroDaFaixa_k` sob mediana concorda com o baseline em 36/36 células; discorda em 0/36.**
`zTriagem_k` muda na 2ª–3ª casa decimal: em `R`, [+2,160; +4,283] contra [+2,159; +4,295] no
baseline; em `F`, [+0,860; +1,524] contra [+0,826; +1,539]; em `W`, [+0,164; +0,394] contra
[+0,157; +0,359]. **O baseline pré-registrado continua sendo `delta_k` pela MÉDIA — isto é
sensibilidade, não substituição** (LT-011 / LOG item 13). A assimetria do null está reportada
ao lado em §3.2, §4.3 e §1.5, inclusive o caso mais assimétrico da nota
(`assimetriaNull3(TCG, n=60) = +1,048`).

---

## 7. Estrutura vs ruído — explícito, por célula, em σ de UMA realização

A comparação honesta com um objeto real **único** (o `TCG_n`) é em σ de **uma** realização do
ensemble, não em erro-padrão da média — e `zTriagem_k` **já é** essa quantidade. Registro as
duas ao lado para não haver dúvida.

| ensemble | k | `|zTriagem_k|` (σ de UMA realização) | mesma coisa em erro-padrão da média (×√20) | veredito mecânico |
|---|---:|---|---|---|
| `R` | 3 | **2,159 – 3,212** | 9,7 – 14,4 | separa em 4/4 escalas |
| `R` | 4 | **2,496 – 3,560** | 11,2 – 15,9 | separa em 4/4 escalas |
| `R` | 5 | **3,004 – 4,295** | 13,4 – 19,2 | separa em 4/4 escalas |
| `F` | 3 | 0,826 – 1,286 | 3,7 – 5,8 | **não separa** em 4/4 |
| `F` | 4 | 0,960 – 1,408 | 4,3 – 6,3 | **não separa** em 4/4 |
| `F` | 5 | 1,115 – 1,539 | 5,0 – 6,9 | **não separa** em 4/4 |
| `W` | 3 | 0,157 – 0,356 | 0,7 – 1,6 | **não separa** em 4/4 (nulo fraco; não conta) |
| `W` | 4 | 0,176 – 0,359 | 0,8 – 1,6 | **não separa** em 4/4 (nulo fraco; não conta) |
| `W` | 5 | 0,170 – 0,357 | 0,8 – 1,6 | **não separa** em 4/4 (nulo fraco; não conta) |

**Note a diferença de leitura entre as duas colunas, porque ela importa:** em `F`, a distância
`δ_k(TCG) − deltaTriagemMedio_k` é de **3,7 a 6,9 erros-padrão da média** — se alguém ler `F`
com a coluna errada, conclui "separa". **Não separa no que interessa:** o `TCG_n` está
**dentro do intervalo [min, max] das 20 realizações** em 12/12 células, e é o critério
`tcgDentroDaFaixa_k` que o briefing pré-registrou. **Escalas nomeadas onde UMA realização não
separaria:** **todas as 4 escalas do item 3 (`F`), em k=3, 4 e 5**, e **todas as 4 do item 4
(`W`)**. No item 1 (`R`) uma realização separa nas 4 escalas, sendo `n = 40` (k=3, 2,159 σ) a
mais fraca, nomeada.

**Ruído do null dentro de uma realização** (`sigmaRelPorSeed_k = null_kStd/null_kMean`, ruído de
**uma** cadeia de swap): em `R`, k=4: 1,949 % / 1,511 % / 1,218 % / 0,969 %; k=5: 4,402 % /
3,464 % / 2,809 % / 2,217 % (n = 30/40/50/60). Em `F`: k=4 1,276 % / 1,070 % / 0,749 % /
0,651 %; k=5 2,808 % / 2,301 % / 1,648 % / 1,388 %. No `TCG_n` de referência: k=4 1,074 % /
0,817 % / 0,707 % / 0,658 %; k=5 2,424 % / 1,726 % / 1,487 % / 1,436 %. **Esse ruído está
embutido em cada `delta_k` de realização e portanto já dentro de `deltaTriagemStd_k`** — não é
somado por fora.

### 7.1 O que parece estrutura

1. **Há resíduo em `R`, com sinal e direção consistentes.** 12/12 células fora da faixa,
   `zTriagem_k` positivo em 12/12, 2,159 a 4,295 σ de uma realização. A **direção** é a que
   ninguém tinha previsto e vale registrar: o `TCG_n` tem déficit **MENOR** que o de um sistema
   de conjuntos genérico com a mesma incidência. O objeto é **mais parecido com o seu null
   grau-preservado** do que um sistema de conjuntos aleatório de mesmas margens é do seu.
   *(item 1)*
2. **`F` fecha a faixa em 12/12, e fecha bem no meio.** `|zTriagem_k|` ∈ [0,826; 1,539] — o
   `TCG_n` não é apenas "dentro por pouco"; ele está a menos de 1,6 σ da média das 20
   realizações em todas as células. *(item 3)*
3. **A escada é internamente consistente.** `F ⊂ R` em liberdade, e o `δ` respondeu na ordem:
   `R` fora, `F` dentro. O caso incoerente (`R` dentro, `F` fora), que seria bug de construtor
   detectável sem conhecer a resposta, **não ocorreu em nenhuma das 12 células.** *(itens 1, 3)*
4. **A viabilidade de produto é uma restrição forte e mensurável, não uma decoração.**
   0,65–0,82 rejeições por troca aceita, e `radicalMaximoEnsemble` cai de 33–176× `n` para
   exatamente `radicalMaximoTCG`. *(item 3)*
5. **`nUniversais` é invariante do ensemble `F` e não do `R`.** Em `F`, `nUniversais` é
   **exatamente** 5/5/7/8 nas 80 realizações (mín = máx = valor do `TCG_n`); em `R` cai para
   2,15–2,75. Registro como **observação estrutural medida** e **não** trato universal nenhum
   probabilisticamente (LOG item 4). *(itens 1, 3)*

### 7.2 O que parece ruído, transiente, ou já explicado

1. **A troca de baseline média→mediana é ruído.** 36/36 células concordam na leitura binária;
   `zTriagem_k` muda na 2ª–3ª casa. *(§6)*
2. **A assimetria do null é pequena em quase toda a nota** (`assimetriaNull_k` ∈ [−0,325;
   −0,008] em `F`, [−0,262; −0,011] em `R`), com **uma** exceção declarada:
   `assimetriaNull3(TCG, n=60) = +1,048`. Mesmo ali `delta3Mediana` difere de `delta3` na 4ª
   casa. **Baseline continua a média.** *(todos os itens)*
3. **A ordenação de `|zTriagem_k|` por escala não é tendência.** Em `R` a ordem é n=50 > n=60 >
   n=30 > n=40, **não monótona em `n`**; em `F` é n=40 ≈ n=50 > n=30 ≈ n=60, também não
   monótona. São 4 pontos por ensemble e **nenhum ajuste foi feito** (LT-007). Não é resultado.
4. **O `zTriagem_k` de `W` não é resultado de nada.** É um nulo declaradamente fraco medindo
   um objeto que ele não reproduz em 1ª ordem. *(item 4)*
5. **`nUniversaisMaxEnsemble` de `W` (9/9/12/15) é artefato do construtor**, não achado: um
   vértice pode sair sem primo nenhum e vira universal. *(item 4)*

### 7.3 Limitação que muda o peso do item 3, e ela é minha, não do briefing

**O ensemble `F` restaura QUATRO coisas ao mesmo tempo, e eu não as desconfundi.** Ao impor
`∏ primos ≤ n`, `F` simultaneamente (i) impõe a viabilidade de produto, (ii) devolve
`nUniversais` **exatamente** ao valor do `TCG_n`, (iii) devolve a densidade a ≤ 0,72 % (contra
1,05–2,86 % em `R`) e (iv) aproxima `cvGraus` de 8,21–10,30 % para 1,78–2,60 % relativos.
**Portanto o "dentro da faixa" do item 3 NÃO isola a viabilidade de produto como causa.**
A leitura obrigatória da escada é a frase do briefing, e eu a entrego; mas a **atribuição
causal** dentro dessa frase — "é a restrição de tamanho e não a recuperação da estrutura de
graus/universais" — **não está medida nesta nota**, e não a afirmo. Separar (i) de (ii)/(iii)/(iv)
exigiria um ensemble intermediário (por exemplo `R` com `nUniversais` e densidade casados por
construção, sem a restrição de produto), que este briefing **não** autoriza e que eu **não**
construí. Registro como lacuna, **não** como proposta e **não** como tarefa.

---

## 8. Levantamento bibliográfico `L-004` (item 2 — custo zero de computação)

**Instrução ao diretor: transcrever esta seção inteira para `pesquisa/direcoes.md`, seção
"Levantamentos bibliográficos", entrada `L-004`.** O executor de exploração não escreve naquele
arquivo.

Método: consulta por termos técnicos exatos; fontes primárias abertas quando abriram. **Marco
explicitamente o que foi LIDO na fonte e o que é ficha conferida, conteúdo não lido**, como a
`L-003` fez com Godsil e Karoński. **Limitação técnica registrada:** neste ambiente o extrator
de PDF falhou em 4 de 4 tentativas (retornou fluxo binário/comprimido); tudo que está marcado
como "lido" foi lido em **HTML** da fonte primária.

### (a) O `TCG_n` é estudado como grafo de disjunção de um sistema de conjuntos?

- **Banerjee, S., "On Structural Properties and Adjacency Spectrum of Coprime Graph of
  Integers", arXiv:2506.10583v2** — **LIDO: página de resumo primária (arXiv abs), abstract
  verbatim. NÃO LIDO: corpo do artigo** (PDF não extraível neste ambiente). O abstract confirma
  a **notação idêntica** à do lab: *"Let `TCG_n` denote the coprime graph having vertex set
  {1,2,…,n} with any two vertices i,j being adjacent if and only if gcd(i,j)=1."* O objeto
  estudado é **espectro da matriz de adjacência, conectividade de vértices e número de
  cruzamento**. **Resposta à pergunta do briefing: no abstract, NÃO — o artigo não trata o
  objeto como grafo de disjunção**; não há menção a disjunção, sistema de conjuntos, matriz de
  incidência ou conjuntos de divisores primos. **Ausência registrada com a ressalva de que o
  corpo não foi lido** (§17: não achar não prova originalidade). A atribuição a Erdős / *Mat.
  Lapok* 12 (1961), que a `L-002` registrou, **não** aparece no abstract; a busca localizou
  chaves de citação `Erdos1961remarks` na lista de referências do PDF, mas **sem contexto
  legível** — fica como **ficha conferida, conteúdo não lido**.
- **Nome publicado para a leitura "disjunção de sistema de conjuntos":** o caso **uniforme** com
  multiplicidade fixa `r` é exatamente o **grafo de Kneser `K(P,r)`**, que este lab já construiu
  no B-005 (`N-004` item 3) e que tem nome, `ω` publicado e fórmula fechada de contagem. O
  `TCG_n` é, nessa linguagem, um grafo de Kneser **não uniforme e com multiplicidades por
  rótulo fixadas em `⌊n/p⌋`**. **Não encontrei nome publicado para essa variante não uniforme
  aplicada a `{1..n}`.** Ausência registrada.
- **Precedente interno mais próximo, citado como o briefing manda:** `C-100`, `C-101`, `C-105`
  (REGISTRY) — espectro do **grafo de coprimalidade** (`λ₁/N → 0.67846226`, energia `6/π²`).
  **Mesmo objeto, observável diferente** (espectro, não contagem de clique nem razão contra
  null). É o precedente interno do lado TCG e está citado aqui como tal.
  `C-091` ("fatoração **bipartida** de `C(2n,n)`") **não é precedente** — é decomposição de um
  inteiro em dois fatores, não grafo bipartido nem matriz de incidência; registro para que o
  termo não confunda. `C-078`/`C-080` ("**swap**" em grafo de Paley) **não são precedente** — são
  edições determinísticas de uma aresta em `P_p`, não o double-edge swap como ensemble nulo.

### (b) O configuration model bipartido / double-edge swap preservando as duas margens

**Sim, é técnica padrão e a citação canônica existe. Este é o teto de recompensa do método,
confirmado: nenhum número deste briefing é candidato a "método novo".**

- **Fonte canônica do resultado que torna o método correto — Ryser, H. J., "Combinatorial
  properties of matrices of zeros and ones" (Canad. J. Math. 9, 1957, 371–377):** o **teorema do
  intercâmbio** — quaisquer duas matrizes 0-1 com o **mesmo vetor de somas de linha e o mesmo
  vetor de somas de coluna** são conectadas por uma sequência finita de intercâmbios.
  **Artigo original NÃO LIDO** (HTTP 403 na cópia acessível) — **ficha conferida, conteúdo não
  lido**. O enunciado e a definição **foram lidos verbatim em fonte primária HTML** que o cita:
  *"Ryser's classical theorem […] any two members of 𝒜(R,S) are connected by a sequence of
  interchanges"*, com a definição *"A 2×2 interchange replaces a submatrix [1 0; 0 1] by
  [0 1; 1 0], or vice versa, leaving all other entries fixed"* e a frase que fecha a
  identificação com o método deste briefing: *"they are the state graphs of the standard swap
  Markov chains on contingency tables."* (Fonte lida: arXiv:2607.13165, HTML, "Interchange
  graphs of (0,1)-matrices are maximally Hamiltonian".)
  **É exatamente o swap deste briefing:** o intercâmbio 2×2 de Ryser sobre `B(n)` é o
  `swapBipartido` de `B006-triagem-incidencia.js`, e o teorema de Ryser é o que garante que a
  cadeia é **irredutível** no espaço de matrizes com as duas margens fixas.
- **Cadeia de Markov de switches para tabelas 0-1 com margens fixas:** atribuída na literatura a
  **Rao, Jana e Bandyopadhyay** — **ficha conferida, conteúdo não lido** (não abri o artigo).
- **Contexto de redes / rótulo do modelo:** `Fosdick, B. K.; Larremore, D. B.; Nishimura, J.;
  Ugander, J., "Configuring Random Graph Models with Fixed Degree Sequences", SIAM Review
  (2018), arXiv:1608.00607` — **LIDO: página de resumo primária (arXiv abs), abstract e
  comentários.** É a referência metodológica moderna do double-edge-swap MCMC e da distinção
  **stub-labeled vs vertex-labeled** (*"We place particular emphasis on the importance of
  specifying the appropriate graph labeling (stub-labeled or vertex-labeled) under which to
  consider a null model."*). **Ressalva importante e registrada: o escopo declarado é "undirected
  static networks" e o abstract NÃO menciona grafos bipartidos.** Portanto essa fonte cobre o
  **null grau-preservado do lab** (`swapNull`, unipartido) e **não** cobre diretamente o swap
  bipartido deste briefing — para o bipartido a cobertura é Ryser + a literatura de tabelas de
  contingência. **Corpo do artigo NÃO LIDO** (PDF não extraível).
- **Nulo bipartido como método publicado para grafos de disjunção (e não só redes de
  afiliação):** o **Bipartite Configuration Model (BiCM)** é o nome corrente na literatura de
  redes e existe como software documentado; a formulação canônica é **canônica/entrópica** (fixa
  os graus **em média**), o que **não** é o que este briefing faz — aqui as margens são fixas
  **exatamente** (microcanônico, via intercâmbio de Ryser). **Ficha conferida, conteúdo não
  lido** (não abri Saracco et al. nem a documentação do BiCM em fonte primária).
  **Ausência registrada:** não encontrei tratamento publicado do swap bipartido de margens
  fixas aplicado especificamente como nulo para **grafos de disjunção** (a literatura o aplica à
  projeção/`Λ`-motifs de redes de afiliação, não à disjunção).
- **Registro do LOG item 2/3, para que não haja confusão:** este swap é **bipartido, sobre a
  matriz de incidência**, e **não** é o configuration model **de grafo** (Newman / Chung–Lu)
  cuja perseguição por forma fechada de `δ_∞(3)` o LOG proíbe. Nada aqui persegue forma fechada.

### (c) Existe resultado que ANTECIPE a triagem?

**Não encontrei. Ausência registrada (§17 — não achar não prova originalidade).**
Termos buscados, nesta forma: *random set system with given margins*, *divisor graph*,
*coprime graph random model*, *bipartite configuration model subgraph counts*,
*divisibility indistinguishable random set system same margins*, *coprime graph clique count
random model*, *fixed margins null model subgraph counts*. Nada retornou afirmação publicada de
que a divisibilidade em `{1..n}` seja, ou não seja, indistinguível de um sistema de conjuntos
aleatório com as mesmas margens **em contagem de subgrafos**. O que existe e é adjacente:
literatura de **random intersection graphs** `G(n,m,p)` (já em `L-003` b) — modelo **aleatório**
com aresta por interseção **não vazia**, regime esparso assintótico; e literatura de cliques em
grafos de coprimalidade. **Objetos diferentes. Nenhum antecipa a triagem, e nenhum a refuta.**

### (d) A heurística CRT e o teto de recompensa do item 1 — e aqui a resposta é SIM

O briefing pediu: *"Há enunciado publicado desse 'a divisibilidade é aleatória em primeira
ordem, e o desvio é quantificado por X'? Se sim, é ele que fixa o teto de recompensa do item 1
— diga-o com todas as letras."*

**Sim, há, e digo com todas as letras: é o teorema de Erdős–Kac.**
`Erdős, P.; Kac, M., "The Gaussian Law of Errors in the Theory of Additive Number Theoretic
Functions", American Journal of Mathematics 62 (1940), 738–742.` — **artigo original NÃO LIDO**
(JSTOR, sem acesso): **ficha conferida, conteúdo não lido**. Fonte primária adjacente **LIDA
(abstract verbatim, arXiv abs)**: `Granville, A.; Soundararajan, K., "Sieving and the Erdős-Kac
theorem", arXiv:math/0606039` — *"We give a relatively easy proof of the Erdős-Kac theorem via
computing moments. We show how this proof extends naturally in a sieve theory context, and how
it leads to several related results in the literature."*

**O enunciado, e por que ele é o teto.** A heurística de Kac é literalmente que os eventos
"`p | n`" para primos distintos `p` são (assintoticamente) **independentes**, e o desvio é
quantificado pelo **teorema central do limite**: `ω(N)` para `N` uniforme em `{1..n}` é
assintoticamente normal com média e variância `log log n`. Isso é **exatamente** a primeira
ordem que o ensemble `R` reproduz por construção: `|A_p ∩ A_q| = ⌊n/pq⌋ ≈ (n/p)(n/q)/n` é a
interseção esperada sob sorteio com as margens fixas.

**Consequência para esta nota, declarada por extenso:**

1. **O acordo de 1ª ordem entre o `TCG_n` e o ensemble `R` é LITERATURA, não achado deste lab.**
   Que a densidade de `R` fique a 1,05–2,86 % da do `TCG_n`, que `cvOmega` coincida em todas as
   casas, que `grauMedio` fique a ≤ 2,9 % — **nada disso é resultado**. É Erdős–Kac numérico.
2. **O teto de recompensa do item 1, portanto, é o RESÍDUO de 2ª ordem, e só ele.** O que a
   literatura de (d) **não** dá é a contagem de `K_3`/`K_4`/`K_5` do objeto contra o ensemble
   de margens fixas. O `zTriagem_k` de +2,159 a +4,295 vive **acima** do que Erdős–Kac cobre —
   e ao mesmo tempo o item 3 mostra que esse resíduo **cai dentro** de `F`. É o teto declarado
   antes de gastar o slot, e ele se confirmou apertado.
3. **O briefing declarou, antes de rodar, que o desfecho mais provável do item 1 era "dentro da
   faixa", exatamente por causa desta heurística.** Isso **não** aconteceu. §11 responde.

---

## 9. Faixas de dados tocadas (contaminadas)

- **`TCG_n`, `n ∈ {30, 40, 50, 60}`** — grafo base de `B(n)`, referência de `δ` e `GT2`.
  **Já contaminadas desde o B-002/B-003/B-004/B-005.**
- **Ground truth:** `K_10`, `K_12`.
- **Ensembles `R`, `F`, `W`** — **derivados** de `B(n)` nessas mesmas escalas; não são faixa de
  dados nova do objeto de estudo.

> **Este briefing gastou ZERO faixa limpa.** Nenhum holdout foi tocado, nenhuma escala nova foi
> aberta. O briefing pediu que isso fosse registrado por ser raro no histórico do lab, e
> registro.

### NÃO tocado, deliberadamente

- **`INT`/`COMP` com `n ∈ {80, 100, 120}`** — o holdout. **Intacto desde 28/jul.**
- **`INT`/`COMP` com `n ∈ 62…79`** — **intacto**. Não precisei.
- **`COMP[61,122]`** — **não tocada** nesta nota (medida na `N-004`; nada aqui precisou dela).
- **`TCG` com `n > 60`** — **intacto**.
- **Qualquer grafo de Paley** — ramo encerrado pela `N-003`; **nenhum item o tocou**, e nenhum
  número de Paley aparece nesta nota.
- **`K(P,2)` / `K(P,3)`** — medidas na `N-004`; **nenhum item precisou**. `K(P,r)` aparece na
  §8(a) **só como termo de literatura**, sem número medido aqui.
- **Regime analítico `NS_ANALYTIC` do `exp07`** — **não tocado**.
- **`codigo/`**, `hipoteses.md`, `avancos.md`, `diario.md`, `LOG_PESQUISA.md`,
  `propostas/fila.md`, `estado.md`, `direcoes.md`, `_governanca/` — **não escritos.** Os únicos
  arquivos que criei estão em `pesquisa/lab/scratch/` (2 scripts + 2 saídas + 2 logs) e esta
  nota em `pesquisa/lab/notas/`. O `L-004` está **dentro desta nota** (§8) precisamente porque
  eu não podia escrever em `direcoes.md`.

### Escalas puladas, com motivo

**Nenhuma.** `state.puladas = []`. As 12 escalas obrigatórias (4 do item 1 + 4 do item 3 + 4 do
item 4) rodaram. **Nenhum corte da ordem de corte do briefing** (item 4 inteiro → `n=60` do
item 3 → item 3 inteiro → `n=60` do item 1) foi aplicado — o mínimo entregável declarado (item 1
em `n ∈ {30,40,50}`) foi **superado com folga**.
`wordOpsEstimadas` por escala, efetivamente rodadas: item 1 — 1,652·10⁶ / 9,867·10⁶ / 2,319·10⁷
/ 4,250·10⁷; item 3 — 1,864·10⁶ / 1,062·10⁷ / 3,206·10⁷ / **6,168·10⁷**; item 4 — 2,216·10⁶ /
1,703·10⁷ / 2,794·10⁷ / 5,881·10⁷. **Máximo 6,168·10⁷ contra o teto de 1,0·10⁹** (6,2 % do
teto). Tempo por escala máximo **79,9 s** contra o gatilho de 600 s. Parede total **396,4 s**
contra 90 min. **Nada foi impresso como "algo está errado"** — o briefing pediu que eu
imprimisse onde, se passasse de 20 min; não passou.

---

## 10. O que é validação de literatura vs razão nova deste lab

**Validação numérica de coisa já publicada (Artigo 5.3) — NÃO é achado deste lab:**

1. **O `TCG_n` é o grafo de disjunção das linhas de `B(n)`** (`GT3`, 4/4 escalas, aresta por
   aresta). É **identidade definicional** (`gcd(i,j)=1 ⟺` conjuntos de divisores primos
   disjuntos), usada como **ground truth**, nunca como resultado.
2. **O double-edge swap bipartido de margens fixas é técnica padrão**, com irredutibilidade
   garantida pelo teorema do intercâmbio de **Ryser (1957)** (`L-004` b). **Nenhum número deste
   briefing é candidato a "método novo"** — o teto declarado no briefing se confirmou.
3. **O acordo de 1ª ordem entre o `TCG_n` e o ensemble `R`** (densidade a 1,05–2,86 %, `cvOmega`
   idêntico, `⌊n/pq⌋ ≈ (n/p)(n/q)/n`) é **Erdős–Kac (1940)** numérico (`L-004` d).
4. **A infraestrutura** (`countK3K4K5Bitset`, `swapNull`, `medirContraSwap`, `grausDe`,
   `estimaWordOps`, `tcgEdges`, `rowsFromEdges`, `mulberry32`, `median`, `skewness`,
   `primosDistintos`, `coprimeEdgesPorGcd`) é **cópia literal** do `B005`, reconfirmada por
   `GT1`/`GT2`. Não é achado.
5. **O vão de cobertura assintótica do denominador** (graus `Θ(n)`-heterogêneos fora da faixa de
   Greenhill–Isaev–McKay, `‖Δ‖_∞/n` = 0,351–0,372 medido na `N-003` §9) continua sendo o
   **`OP-037` já registrado**, **não** um achado deste briefing.

**Razão nova deste lab (medida aqui pela primeira vez):**

1. **O déficit `δ_k` do `TCG_n` NÃO é o de um sistema de conjuntos genérico com a mesma matriz
   de incidência.** 12/12 células fora da faixa de 20 realizações do ensemble `R`,
   `zTriagem_k` = +2,159 a +4,295, sinal positivo em 12/12. Nenhum ciclo anterior do lab tinha
   posto o ensemble genérico no lugar do objeto no lado TCG. *(item 1)*
2. **A direção do resíduo:** o `TCG_n` tem déficit **MENOR** que o do ensemble de mesmas
   margens, não maior. *(item 1)*
3. **O resíduo desaparece quando o ensemble impõe `∏ primos ≤ n`.** 12/12 células dentro da
   faixa, `|zTriagem_k|` = 0,826 a 1,539. *(item 3)*
4. **Quanto a viabilidade de produto morde, em número:** 0,65–0,82 rejeições por troca aceita, e
   `radicalMaximoEnsemble` cai de 33–176× `n` para exatamente `radicalMaximoTCG`. *(item 3)*
5. **`nUniversais` é invariante do ensemble `F`** (exatamente 5/5/7/8 em 80/80 realizações) e
   **não** do `R` (2,15–2,75). *(itens 1, 3)*
6. **O nulo fraco `W` separa MENOS que o nulo correto `R`**, por um fator de 7 a 25 em
   `|zTriagem_k|` — o inverso do padrão que a `LT-004` levaria a esperar neste caso.
   **Medido, escrito, e não usado como evidência.** *(item 4)*

---

## 11. As três fraquezas que o briefing levantou contra si mesmo — respondidas

**Fraqueza 1 — "o desfecho mais provável do item 1 é 'dentro da faixa', e ele encerra a alegação
central do lab".** **NÃO ocorreu.** O briefing argumentou, corretamente, que a heurística CRT
(`|A_p ∩ A_q| = ⌊n/pq⌋ ≈ (n/p)(n/q)/n`) é exatamente a interseção esperada sob sorteio com
margens fixas, e que se o déficit vivesse na 1ª ordem `zTriagem_k` daria ≈ 0. Medido:
`zTriagem_k` ∈ [+2,159; +4,295] em 12/12 células, **fora da faixa em 12/12**. **A previsão
falhou, e falhou no sentido de que sobra resíduo.** O `L-004` (d) confirma que a 1ª ordem é
literatura (Erdős–Kac) — e é justamente por isso que o resíduo de 2ª ordem é o único conteúdo
possível do item 1, o que **o briefing já havia declarado como o teto antes de gastar o slot.**
**A linha `δ_k` NÃO perde a alegação por este item.** O que ela perde vem do item 3.

**Fraqueza 2 — "se der 'fora da faixa', a tentação é escrever 'há estrutura aritmética
residual'; não é o que estaria medido".** **A fraqueza estava certa e eu não caio nela.** A
tabela de escada da §4.4 fixa a frase: `R` fora + `F` dentro ⟹ **"o resíduo é a viabilidade de
produto — restrição de tamanho, não estrutura multiplicativa fina"**, com a proibição explícita
de chamar isso de "aritmética" sem qualificador. **Não escolhi frase; li a tabela.** E acrescento
a limitação da §7.3, que é minha e não do briefing: `F` restaura viabilidade **e**
`nUniversais`/densidade/`cvGraus` ao mesmo tempo, então a **atribuição causal dentro da frase**
não está medida. Fico com a frase da escada e paro ali.

**Fraqueza 3 — "o ensemble `R` altera a distribuição de graus do grafo real; se a densidade se
afastar, a comparação está confundida com densidade, que é o defeito que a `COMP` já custou uma
vez a este lab".** **Medido e o portão foi emitido ANTES de qualquer `δ`, como o briefing
exigiu.** O desvio relativo de densidade do ensemble `R` é **2,00 % / 1,05 % / 2,86 % / 2,34 %**
— **abaixo do limiar de 5 %** em 4/4, logo `comparacaoConfundidaComDensidade = false` e **não
declaro a comparação confundida com densidade** pelo critério pré-registrado. **Mas a fraqueza
não é só de densidade**, e a parte dela que **se materializou** é `nUniversais` (5–8 → 2,15–2,75)
e `cvGraus` (0,384–0,394 → 0,349–0,359). Como cada realização é medida contra o **seu próprio**
null grau-preservado, isso não invalida `δ_k`; mas **muda o que está sendo comparado**, e é
exatamente o que a §7.3 registra como limitação que ainda pesa sobre o item 3.

---

## 12. Limitações e cautelas registradas

- **§30:** `GT1`–`GT5` rodados e impressos **antes** de qualquer número novo, com PASSOU por item
  e o **critério de PASS escrito por extenso** (LT-014) em §1.2 (`GT2`, cinco variáveis por `k`)
  e §1.3 (`GT3`, quatro condições). O script aborta antes de medir se `GT1`–`GT3` falharem;
  `GT4` e `GT5` abortam por escala apenas o item a que pertencem.
- **§28:** **20 realizações** do objeto **e** 20 seeds do null em cada uma, em **todas** as 240
  células de realização, sempre com `⟨θ⟩ ± σ` **e min/max** (`deltaTriagemMin_k`/`Max_k`).
  Nenhuma conclusão de 1 realização. Escalas onde **uma** realização não separaria estão
  **nomeadas** (§7: as 4 escalas de `F` e as 4 de `W`, em k=3,4,5; e `n=40` k=3 como a mais
  fraca de `R`).
- **§27:** **não** calculei correlação, R², informação mútua nem qui-quadrado, e **não introduzi
  nenhuma medição de dependência nova** — só contagens de subgrafo e razões de contagens.
  O controle que o §27 pediria está embutido no desenho pelo próprio briefing via `LT-012`: o
  **ensemble genérico no lugar do objeto real**, em três graus de força (`R`, `F`, `W`), mais
  20 realizações independentes, mais mediana vs média como sensibilidade (§6). Nenhuma medição
  colapsou; **nada é registrado como ARTEFATO por este critério**, e nada é promovido.
- **§43:** todo número desta nota vem de `B006-triagem-incidencia.js` (medição) ou de
  `B006-sensibilidade-mediana.js` (§6, recálculo sobre o checkpoint), com a quantidade exata
  declarada: contagem absoluta (`N_k`, `m`, `nUniversais`, `trocasRejeitadasPorProduto`,
  `radicalMaximoEnsemble`, `swapsAceitosBipartido`) vs razão adimensional (`delta_k`,
  `densidade`, `cvGraus`, `cvOmega`) vs número de σ (`zTriagem_k`) vs desvio relativo em %
  (portão de densidade).
- **§44:** **nenhuma fórmula fechada** produzida ou ajustada; `⌊n/p⌋` é contagem exata usada como
  margem de construção e conferida no `GT3(d)`. **Nenhum ajuste de curva** em `δ_k` contra `k`,
  `n`, `densidade`, `cvGraus` ou `zTriagem`. O gate não dispara.
- **LT-002:** o nulo correto é `R` (absorve as duas margens); `W` está presente **como nulo fraco
  declarado**, e `F` é o ponto em que o ensemble começa a absorver algo que talvez **seja** a
  aritmética — declarado antes de rodar pelo briefing, e o medido (`F` dentro em 12/12) é
  exatamente o risco simétrico que a `LT-002` avisa: **nulo que absorve demais dá razão dentro
  da faixa por construção.** Registro que **não sei distinguir** "F absorve o resíduo real" de
  "F absorve demais" com os dados desta nota.
- **LT-004:** `W` **não** é usado como evidência a favor ou contra nada. Está na §5, fora da
  escada.
- **LT-006:** todos os nomes de métrica novos são os **exatos** da lista do briefing, sem
  renomear, e os reusados são cópia literal do `B005` com a linha de origem anotada no cabeçalho
  do script.
- **LT-009:** checkpoint gravado ao fim de **cada (item, ensemble, escala)** em
  `B006-parcial.json` — 12 gravações de medição mais as do ground truth.
- **LT-010:** **cada número declara em que `k` e em que escala foi medido.** Não agrego célula de
  `k` diferente num único número em nenhum lugar desta nota; as faixas do tipo "2,159 a 4,295"
  na §7 são **envelopes de células explicitamente listadas**, não estatística agregada.
- **LT-011 / LOG item 13:** `null_kMedian`, `delta_kMediana` e `assimetriaNull_k` emitidos em
  todos os itens; §6 recalcula a leitura binária inteira sob o baseline de mediana (36/36
  concordam). Baseline pré-registrado **inalterado**.
- **LT-012:** a triagem foi feita na ordem que a lição manda — **escolher o nulo (LT-002) →
  perguntar se a estatística separa (LT-012) → só então ler o objeto.**
- **LOG item 1:** nenhum excesso vs `G(n,p)` é invocado; tudo é condicionado ao null
  grau-preservado.
- **LOG itens 2/3:** o swap é **bipartido, sobre a matriz de incidência** — não é o configuration
  model **de grafo** (Newman/Chung–Lu), e nada aqui persegue forma fechada de `δ_∞(3)`.
- **LOG item 4:** universais **nunca** tratados probabilisticamente; `nUniversais` é reportado
  como **contagem** e, em `F`, como invariante exato observado.
- **LOG itens 8/9:** `countK3K4K5Bitset` (bitset) em 100 % das contagens; **nenhum laço
  quíntuplo sobre adjacência**; custo recontado e impresso **antes** de cada escala; checkpoint
  por escala obrigatório e cumprido.
- **Nenhuma rotina de clique máxima** foi executada (`maiorKComN_kPositivo` está no registro
  para as referências `TCG`, e é 5 nas 4 escalas).
- **Faixa desta nota:** `n ≤ 60`, só `k = 3, 4, 5`, só o `TCG_n` e ensembles derivados de `B(n)`.
  **Nada aqui se estende a `n > 60` nem a `k ≥ 6`.**
- **`L-004`:** 4 de 4 tentativas de extração de PDF falharam neste ambiente; Ryser (1957),
  Erdős–Kac (1940), Rao–Jana–Bandyopadhyay, Saracco et al./BiCM e o **corpo** de
  Banerjee (arXiv:2506.10583v2) entram como **ficha bibliográfica conferida, conteúdo não lido**.
  O que está marcado como lido foi lido em HTML de fonte primária.

---

## 13. Recomendação

**Explorar mais (novo briefing).** **Não rodo veredito, não promovo nada, não tiro conclusão
estratégica e não escrevo proposta.** A decisão é do diretor.

Justificativa, estritamente na ordem em que os itens mudaram o quadro, e sem sair do medido:

1. **O item 1 devolveu o desfecho que o briefing considerava improvável.** Há resíduo: 12/12
   células fora da faixa, 2,159 a 4,295 σ de uma realização, sinal positivo em 12/12. O lab tem,
   pela primeira vez, um contraste que sobrevive a um nulo que absorve a estrutura de incidência
   inteira. Custou 63,6 s dos 396,4 s de parede.
2. **O item 3 fecha esse resíduo dentro da faixa em 12/12.** A escada tem uma leitura única e
   é a do briefing: **o resíduo é a viabilidade de produto**. O desfecho que abriria caminho para
   a `IPR-P-002` (`R` fora **e** `F` fora) **não ocorreu**.
3. **O que impede este ciclo de fechar a questão é uma coisa concreta e nomeada** (§7.3): `F`
   restaura viabilidade de produto, `nUniversais`, densidade e `cvGraus` **ao mesmo tempo**, e
   esta nota **não** os desconfunde. Registro como **lacuna**, não como proposta e não como
   tarefa: um ensemble intermediário entre `R` e `F` — margens de `B(n)` fixas, `nUniversais` e
   densidade casados por construção, **sem** a restrição de produto — decidiria de qual das
   quatro coisas vem o "dentro" do item 3. Não o construí porque o briefing não o autoriza.
4. **O item 4 mediu a `LT-004` no próprio lab, e o resultado é contra-intuitivo:** o nulo fraco
   separa 7 a 25 vezes **menos** que o nulo correto. É número, está escrito, e **não** é evidência
   de nada.
5. **O `L-004` (d) fixou o teto de recompensa do item 1 na fonte:** o acordo de 1ª ordem é
   Erdős–Kac, publicado desde 1940. Só o resíduo de 2ª ordem é conteúdo possível — e ele existe
   contra `R` e não existe contra `F`.

**O que eu recomendo NÃO fazer, com base no que esta nota mediu:**

- **NÃO** enunciar "há estrutura aritmética residual no `δ_k` do `TCG_n`" a partir do item 1. A
  escada não autoriza a frase, e a §7.3 mostra que nem a versão qualificada está causalmente
  isolada.
- **NÃO** usar nenhum número do ensemble `W` (§5) como evidência a favor ou contra qualquer
  hipótese do lab.
- **NÃO** ler `zTriagem_k` de `F` na coluna de erro-padrão da média (3,7–6,9) como separação:
  o critério pré-registrado é `tcgDentroDaFaixa_k`, e ele é `true` em 12/12.
- **NÃO** gastar a tentativa restante do Artigo 6.3 com base nesta nota: o desfecho que a
  destravaria (`R` fora **e** `F` fora) não ocorreu.

---

## Desfecho

**ARQUIVADA em 2026-08-02, por Artigo 6.4** — nota não convertida em proposta dentro da
validade (3 ciclos; `N-006` e `N-007` são notas posteriores, e a `N-008` fecha o terceiro).

**Motivo, e ele não é "a nota falhou".** A `N-005` foi **aceita integralmente** e entregou o
resultado que o `B-006` encomendou: a triagem `LT-012` do lado `TCG`, com `R` fora da faixa em
12/12 células (`zTriagem_k` = +2,159 a +4,295) e `F` dentro em 12/12 (`|zTriagem_k|` =
0,826–1,539), ground truth 5/5. Ela é arquivada porque **o que ela mede foi absorvido e
superado pelas duas notas seguintes**, e não porque esteja errada:

- a `N-006` mostrou que o "dentro" do `F` **não atribui causa** (a restrição arrasta quatro
  invariantes de uma vez — `LT-016`), e construiu o degrau `M`;
- a `N-006` §4.2 mediu que o **alvo de mistura `20·` no qual estes números foram medidos não
  está convergido** (drift monotônico, negativo em 6/6, >2 erros-padrão em 4/6). O `PP-001`
  concluiu daí que **nenhuma quantidade numérica desta nota é pré-registrável nesse alvo** —
  o `B-009` existe para fixar o alvo antes de qualquer proposta.

**O que desta nota continua valendo e é citável:** a **leitura binária** (`R` fora / `F`
dentro), que sobrevive a uma cadeia 5× mais longa em 6/6 células (`N-006` §4.2 item 3).
**O que NÃO é citável:** qualquer valor numérico de `zTriagem_k`/`δ_k` desta nota como
quantidade pré-registrada, até o `B-009` fixar o alvo de operação.

**Defeito aberto que esta nota deixa e o `B-009` fecha:** o `grauMin(TCG_n)` da §3.1
(8/10/14/16 em `n` = 30/40/50/60) **discorda** do da `N-006` §5.1 (7/9/11/13) em 4/4 escalas.
É o item 2 do `B-009`. Enquanto não reconciliado, **`grauMin` não pode ser citado em
proposta** (§43: número sem fonte regenerável e sem quantidade nomeada é NÃO-VERIFICADO).

**Arquivar não apaga:** os números permanecem válidos e reproduzíveis, e a nota continua sendo
a base declarada da escada `R`/`F`. Ver `../../estado.md` e `../../../LOG_PESQUISA.md`.
