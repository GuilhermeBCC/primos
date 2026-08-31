---
id: IPR-N-008
tipo_documento: avaliacao.veredito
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
> - **origem legada:** `obsidian/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-008-portao-de-literatura-e-alvo-de-mistura-convergido.md`
> - **digest da origem:** `fd8525b045791244…`
> - **o original declara:** *"Validade: 3 ciclos (Artigo 6.4 — depois disso, virar proposta ou arquivar)"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `inconclusivo`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: B009-alvo-convergido.js, B004-heterogeneidade-vs-exclusao.js, B007-desconfundir-F.js

---
# N-008. Portão de literatura (Isaev–McKay, arXiv:2508.18731) = **NÃO COBRE**, e no alvo de mistura **convergido** (500·) o `TCG_n` continua **DENTRO** da faixa do ensemble `F` em 3/3 de `k`

Briefing de origem: B-009 (`pesquisa/lab/briefings/B-009-portao-de-literatura-e-alvo-de-mistura-convergido.md`)
Executada em: **2026-08-02** (computação, tarefa `T-010`; `started` 03:49:58,087Z → `finished` 03:51:25,788Z) · **2026-08-03** (redação desta nota, tarefa `T-011`)
Validade: 3 ciclos (Artigo 6.4 — depois disso, virar proposta ou arquivar)

---

## 0. O que esta nota é, e o que ela não é (declaração de procedência, §43)

**Esta nota é PURA REDAÇÃO a partir de checkpoint já em disco. ZERO computação nova foi feita
para escrevê-la.** Nenhum script foi rodado na `T-011`; nenhum número foi recalculado, reajustado
ou arredondado por conta própria — cada valor abaixo foi **conferido** contra o arquivo de saída
e é transcrito dele.

**Rastreabilidade numérica (`AGENTS.md` §43) — a fonte de TODO número desta nota:**

| artefato | caminho | papel |
|---|---|---|
| script gerador | `pesquisa/lab/scratch/B009-alvo-convergido.js` | **já executado** em 02/ago; **não** foi reexecutado |
| checkpoint | `pesquisa/lab/scratch/B009-parcial.json` (8 695 linhas) | todos os campos numéricos, com todas as casas |
| log de execução | `pesquisa/lab/scratch/B009-run.log` | mesma corrida, valores arredondados para leitura |

Números **citados de nota anterior** (não medidos nesta corrida) aparecem com a origem ao lado.
O elo `100·` da cadeia é **lido** do `B007-parcial.json`, declaradamente **não recomputado**
(`B009-parcial.json` → `primeiroElo[].presenteNoB007 = true`, `origemAnterior: "lido do
B007-parcial.json"`).

**Por que existe checkpoint para ler (`LT-009`, e é o motivo de esta nota existir):** o `B-009`
obrigava a gravar `B009-parcial.json` **após CADA `(item, ensemble, escala, alvo)`**, antes de
começar o próximo. O executor da `T-010` **concluiu o plano inteiro** (`parouPor: "plano
concluido dentro do orcamento"`, `wallSecondsTotal: 87,7005975` s de um teto de 1 800 s,
`puladas: []`) e **morreu depois disso, antes de escrever a nota** — falha de camada de entrega,
não de ciência. **Todo o conteúdo científico sobreviveu porque o checkpoint era por escala e não
no fim.** Registro isso como a confirmação operacional mais direta da `LT-009` até aqui neste lab.

---

> ## VEREDICTO, no topo, como o briefing exige
>
> **Item 0 (portão de literatura): NÃO COBRE.** ⟹ não é o desfecho A.
> **Item 1 (alvo de mistura): `F` CONVERGIU; ALVO DE OPERAÇÃO = `500·`.** ⟹ não é o desfecho D.
> **No alvo de operação, `tcgDentroDaFaixa_k = true` em 3/3 de `k`** (`z` = 1,288 / 1,398 /
> 1,510) — **e também em 3/3 no alvo mais longo medido, `2 500·`** (`z` = 1,210 / 1,396 / 1,580).
> **Ground truth (§30): PASSOU** antes de qualquer número novo. ⟹ não é o desfecho E.
>
> **É o desfecho C da tabela pré-declarada do `B-009` §8.** Ver a seção `## Desfecho`.

---

## Faixas de dados tocadas (contaminadas)

**Todas as faixas tocadas por esta corrida já estavam contaminadas. Nenhuma faixa nova foi aberta.**

| objeto | faixa tocada | estado prévio |
|---|---|---|
| `TCG_n` (referência e item 2) | `n ∈ {30, 40, 50, 60}` | **já contaminada** (`B-004`…`B-007`) |
| `B(n)` / ensembles `F` e `R` (item 1 e 1b) | **`n = 60` apenas** | **já contaminada** (`B-006`/`B-007`) |
| ground truth exato | `K_10`, `K_12` | objetos de calibração, sem faixa |

**Alvos de mistura tocados:** `20·` (só como ground truth de reprodução), `500·` e `2 500·`
(novos), com o elo `100·` **lido** do `B-007`. **Seeds:** exatamente as pré-registradas, **zero
seed novo** — nulo `1009 + 7919·i`, `i = 0..19` (mais offset `escala·104729`); realizações
`R`/`F` `5003 + 7919·j`, `j = 0..19`. `k ∈ {3,4,5}`. 20 realizações por célula.
**Ensemble `M`: não entra neste briefing** e não foi tocado.

### A faixa limpa NÃO foi tocada — confirmação, com onde ela está registrada

O `B009-run.log`, **linhas 3–4**, declara isto no cabeçalho da própria corrida, antes de qualquer
medida:

> `Faixas autorizadas: TCG_n / B(n) com n in {30,40,50,60} (todas JA contaminadas) + ground truth K_10, K_12.`
> `Faixa limpa (INT/COMP n in {80,100,120}; TCG_n com n > 60) NAO e tocada por este script.`

**Conferido no checkpoint, e não só no cabeçalho:** varrendo `B009-parcial.json` inteiro, o campo
`"escala"` assume **somente** os valores 30, 40, 50 e 60. **Zero ocorrências** de `"escala": 80`,
`100`, `120`, `70` ou `90`, e nenhuma célula com `TCG_n`, `n > 60`. **O holdout `INT`/`COMP` com
`n ∈ {80,100,120}` e o `TCG_n` com `n > 60` continuam INTACTOS depois desta corrida** — é o
recurso mais escasso do lab, e a ressalva de governança de `estado.md` (calibração de parâmetro
roda em faixa contaminada, holdout reservado à confirmação) foi cumprida literalmente.

**Custo de parede, por célula** (`B009-run.log`; teto 1 800 s):

| célula | parede | célula | parede |
|---|---:|---|---:|
| `GT1` + `GT3` | 3,0 s | `F` `n=60` `500·` | 18,7 s |
| `GT2` (F+R `20·`, bit-exato) | 32,2 s | `F` `n=60` `2 500·` | 17,7 s |
| item 2 (`grauMin`, 4 escalas) | não cronometrado separadamente; `elapsed()` cumulativo do item 2 + `GT1` + `GT3` = 3,0 s | `R` `n=60` `500·` | 8,9 s |
| — | — | `R` `n=60` `2 500·` | 10,1 s |

**`parede total: 87,7 s`** (4,9 % **do teto de 1 800 s** — porcentagem **relativa ao teto**, não
valor absoluto). **`celulas puladas: 0`.** `parouPor: "plano concluido dentro do orcamento"`.

---

## Observações numéricas

### 1. Ground truth (§30) — passou ANTES de qualquer número novo, e não foi recalculado aqui

Registro o que o log/checkpoint **já documenta**; **não** refiz nenhuma dessas checagens.
`B009-parcial.json` → `groundTruth.status = "PASSOU"`.

- **`GT1` — cliques exatos.** `K_10`: `K3 = 120` (esperado 120), `K4 = 210` (210), `K5 = 252`
  (252). `K_12`: `K3 = 220` (220), `K4 = 495` (495), `K5 = 792` (792). **6/6 exatos.**
- **`GT3a` — a incidência reproduz o `TCG_n` aresta a aresta**, em 4/4 escalas:
  `mIncidencia = mTcg = mGcd` = **277 / 489 / 773 / 1 101** para `n = 30/40/50/60`, com o terceiro
  cruzamento `true` e `floor(n/p)` exato `true` nas quatro. `incidenciaReproduzTCG = true` em 4/4.
- **`GT3b` — `δ_k(TCG_n)` BIT-EXATO contra `B004-parcial.json`, 4/4 escalas.** `d3` reproduzido
  como `0.95199288783523` / `0.93830517047879` / `0.94697498410335` / `0.94258107965713`, idêntico
  ao `B-004` casa a casa; idem `d4` e `d5`.
- **`GT2` — reprodução BIT-EXATA da célula de partida** `F`, `n = 60`, `fatorAlvo = 20`, contra
  **`B006-parcial.json` E `B007-parcial.json`**, pelas **três** variáveis por `k` (não pelo
  rótulo): `deltaTriagemMedio_k`, `deltaTriagemStd_k`, `zTriagem_k` — **9/9 BIT-EXATO** contra cada
  um dos dois arquivos (ex.: `k=3` médio `0.92978051041175` em repro, `B-006` e `B-007`;
  `z` `0.826396499404` em repro e `B-006`). O `R`, `n=60`, `20·` entrou como **reforço declarado**
  e também reproduziu bit-exato (`reforco R n=60 20x reproduziu = true`).
- **`GT4` — margens preservadas** (`ω` posicional + multiplicidade posicional) **nas 20
  realizações de todas as células**, com `swapsAceitosBipartido = alvoSwapsBipartido` em todas
  (1 920 / 48 000 / 240 000).

**Nada aqui foi recalculado pela `T-011`.**

### 2. Item 0 — portão de literatura: **NÃO COBRE**

**Custo ZERO de computação, e foi a primeira coisa**, antes do script — `B009-run.log` linha 6:

> `Item 0 (literatura, custo zero) JA decidido antes deste script: NAO COBRE.`

Artigo, como registrado em `B009-parcial.json` → `item0_literatura.artigo`:

> **Isaev & McKay, "Asymptotic enumeration of graph factors by cumulant expansion",
> arXiv:2508.18731 (26/ago/2025).**

`desfecho`: **`"NAO COBRE o regime do TCG_n"`**.

**Por qual hipótese exata falha** (`item0_literatura.hipoteseQueFalha`, transcrito do checkpoint):

> *"Assumptions 1.1(b) `|beta_j − beta_k| <= C` em conjunto com 1.1(e)
> `||delta||_inf = O(Lambda^{1/2} n^{1/2−sigma/2})`; e, na única rota explícita para verificar
> (e), a condição (1.5) do Theorem 1.3: `||d − lambda*g||_inf = O(Lambda^{3/4} n^{3/4−sigma/4})`."*

`observacao`: *"decidido por leitura do **ENUNCIADO** e das hipóteses (`LT-014`), não do abstract"*.

**Regime do `TCG_n` contra o qual a hipótese foi checada** (números **citados**, não remedidos
aqui): densidade **0,6220–0,6368**, `cvGraus` ≈ **0,39** (`N-006` §5.1, reconfirmados nesta corrida
no item 2); `‖Δ‖_∞/n` = **0,351–0,372**, **não decrescente**, quantidade
`(grauMax−grauMedio)/n` gerada por `pesquisa/lab/scratch/B004-heterogeneidade-vs-exclusao.js`
e registrada na `N-003`/`OP-037`; `n ∈ {30,40,50,60}`.

**Consequência lógica, e é só ela:** o desfecho A da tabela do `B-009` §8 **está descartado** — o
denominador de `δ_k` **não** vira literatura por este artigo. Este era o terceiro e último
candidato bibliográfico do vão do `OP-037`, e é o único cujo abstract reivindicava a conjunção
"denso **e** variação de graus muito grande" que os outros dois excluem
(arXiv:1801.09813 por heterogeneidade, `OP-037`/`N-003`; arXiv:2510.24276 por densidade, `N-007`,
com exclusão declarada pelos próprios autores). **Nenhum dos dois foi relido** — o briefing proíbe.

**LIMITAÇÃO DECLARADA, e ela é minha, não do resultado:** o `B009-parcial.json` preserva o
**veredicto** e as **hipóteses que falham, nominalmente identificadas** (1.1(b), 1.1(e), condição
(1.5) do Theorem 1.3), mas **não preserva o enunciado verbatim** que o `B-009` §3 pedia que a nota
transcrevesse. A transcrição verbatim exigiria reabrir o artigo, o que é trabalho novo e está fora
do escopo da `T-011` (redação a partir do disco). **Registro a lacuna em vez de preenchê-la de
memória ou de inventar a citação.** O veredicto "não cobre" **não** depende dessa transcrição para
ser lido: ele é um campo gravado no checkpoint, com as hipóteses nomeadas.

### 3. Item 1 — cadeia de mistura do ensemble `F` e o ALVO DE OPERAÇÃO

**Convenção de `driftDeltaEmErrosPadrao_k`, declarada como o briefing exige** (transcrita de
`B009-parcial.json` → `convencaoDriftEmErrosPadrao`):

> `driftDelta_k` = `deltaTriagemMedio_k`(alvo A) **−** `deltaTriagemMedio_k`(alvo ANTERIOR) —
> é uma **DIFERENÇA, não uma razão**, na mesma unidade de `δ_k` (adimensional).
> `driftDeltaEmErrosPadrao_k` = `driftDelta_k` / `erroPadraoMediaTriagem_k`(alvo **ANTERIOR**),
> com `erroPadraoMediaTriagem_k` = `deltaTriagemStd_k` / √20. **Denominador do alvo anterior** —
> mesma convenção do `B007-desconfundir-F.js`, para o número ser diretamente comparável ao da
> `N-006` §4.2.

**Critério PRÉ-DECLARADO no `B-009` §4, antes de medir** (não reinventado aqui): alvo de operação
:= o **menor** alvo `A` da cadeia `100· → 500· → 2 500·` com `|driftDeltaEmErrosPadrao_k| < 1`
para **TODOS** os `k ∈ {3,4,5}` na passagem do alvo anterior para `A`.

**Cadeia do `F`, `n = 60`, POR CÉLULA — `k = 3`, `4` e `5` reportados separados e NUNCA agregados
(`LT-010`):**

| passagem | `k` | `⟨δ⟩` anterior | `⟨δ⟩` atual | `driftDelta_k` | e.p.(anterior) | **drift em e.p.** | `< 1`? |
|---|---:|---:|---:|---:|---:|---:|:--:|
| `100· → 500·` | 3 | 0,924368 | 0,923626 | −0,000742 | 0,003486 | **−0,213** | ✅ |
| `100· → 500·` | 4 | 0,795306 | 0,795442 | +0,000137 | 0,007659 | **+0,018** | ✅ |
| `100· → 500·` | 5 | 0,641203 | 0,644219 | +0,003015 | 0,010709 | **+0,282** | ✅ |
| `500· → 2 500·` | 3 | 0,923626 | 0,921655 | −0,001971 | 0,003291 | **−0,599** | ✅ |
| `500· → 2 500·` | 4 | 0,795442 | 0,792308 | −0,003134 | 0,007354 | **−0,426** | ✅ |
| `500· → 2 500·` | 5 | 0,644219 | 0,641177 | −0,003041 | 0,010543 | **−0,288** | ✅ |

**`criterioSatisfeitoEm3de3 = true` nas DUAS passagens.** Como o critério pede o **menor** alvo,
e a passagem `100· → 500·` já o satisfaz em 3/3:

> **`B009-parcial.json` → `alvoDeOperacao.F = 500`, `convergiu = true`**, com a declaração
> literal: *"ALVO DE OPERAÇÃO = 500x (menor alvo da cadeia com `|driftDeltaEmErrosPadrao_k| < 1`
> em 3/3 de k)"*.

**O `20·` herdado NÃO é o alvo de operação** — ele é ~25× mais curto que o alvo convergido, e a
`N-006` §4.2 já o media como não convergido. **É exatamente por isso que o `PP-001` chamou o
resultado do `20·` de teste interrompido, e não de resultado.** Este item terminou o teste no
alvo certo.

### 4. Item 1 — a leitura binária no alvo de operação: `tcgDentroDaFaixa_k`, POR CÉLULA

**A tese que o `PP-001` mandou usar é o BINÁRIO `tcgDentroDaFaixa_k`**, não a ordenação e não a
magnitude de `z`. Ele é reportado célula a célula, `k` nunca agregado (`LT-010`).

**Ensemble `F`, `n = 60`, todas as células, todos os alvos** (`⟨δ⟩` = `deltaTriagemMedio_k`,
baseline pela **média**; faixa = `[deltaTriagemMin_k, deltaTriagemMax_k]` sobre as 20 realizações;
`δ_k(TCG_n)` = `deltaTcgReferencia_k` = **0,942581 / 0,841421 / 0,715430** para `k = 3/4/5`,
bit-exato contra o `B-004`):

| alvo | `k` | `⟨δ⟩` ± std | faixa do ensemble | `z_k` | **`tcgDentroDaFaixa_k`** |
|---|---:|---|---|---:|:--:|
| `20·` (GT) | 3 | 0,929781 ± 0,015490 | [0,893553 ; 0,951834] | 0,826 | **true** |
| `20·` (GT) | 4 | 0,809748 ± 0,032991 | [0,731415 ; 0,859850] | 0,960 | **true** |
| `20·` (GT) | 5 | 0,665172 ± 0,045079 | [0,557599 ; 0,737142] | 1,115 | **true** |
| `100·` (lido do `B-007`) | 3 | 0,924368 | — | 1,168 | **true** |
| `100·` (lido do `B-007`) | 4 | 0,795306 | — | 1,346 | **true** |
| `100·` (lido do `B-007`) | 5 | 0,641203 | — | 1,550 | **true** |
| **`500·` = ALVO DE OPERAÇÃO** | **3** | **0,923626 ± 0,014718** | **[0,900565 ; 0,951047]** | **1,288** | **true** |
| **`500·` = ALVO DE OPERAÇÃO** | **4** | **0,795442 ± 0,032889** | **[0,742854 ; 0,858251]** | **1,398** | **true** |
| **`500·` = ALVO DE OPERAÇÃO** | **5** | **0,644219 ± 0,047152** | **[0,564804 ; 0,735179]** | **1,510** | **true** |
| `2 500·` | 3 | 0,921655 ± 0,017296 | [0,873970 ; 0,947795] | 1,210 | **true** |
| `2 500·` | 4 | 0,792308 ± 0,035184 | [0,701639 ; 0,850357] | 1,396 | **true** |
| `2 500·` | 5 | 0,641177 ± 0,047000 | [0,528846 ; 0,723190] | 1,580 | **true** |

> **`tcgDentroDaFaixa_k = true` em 3/3 de `k` no alvo de operação `500·`. E em 3/3 também no
> `2 500·`**, que é o alvo mais longo que o lab mediu e **5× mais longo que o de operação**.
> **12/12 células `true` somando os quatro alvos.**

**Isto é o que responde a fraqueza que o próprio diretor levantou contra o briefing (`B-009` §9),
e respondo com números como ele pediu:** o critério de convergência **não** favoreceu o desfecho.
Se ele tivesse selecionado `2 500·` em vez de `500·`, a leitura binária seria **idêntica**
(`true` em 3/3 nos dois). **O desfecho C não depende da escolha do alvo de operação dentro da
cadeia pré-registrada.** E a extrapolação de dois pontos do `PP-001` — que previa `z(F)` a
`2 500·` em ≈ 1,85 / 2,12 / 2,42 — **não se realizou** (medido: 1,210 / 1,396 / 1,580); ver
"Achado não previsto", item (1).

**Portão de comparabilidade no alvo de operação, ANTES de qualquer leitura de `δ`**
(`F`, `n = 60`, `500·`):

| quantidade | ensemble (média sobre 20) | `TCG_n` (referência) |
|---|---|---|
| `m` | 1 096,45 ± 11,43 | 1 101 |
| densidade `ρ` | 0,619463 ± 0,006459 | 0,622034 |
| `cvGrausMedioEnsemble` | 0,385613 ± 0,005071 | 0,393753 |
| `nUniversaisMedioEnsemble` | 8,00 [8 ; 8] | 8 |
| `radicalMaximoEnsemble` | 59 | 59 |
| `cvOmega` | 0,3851040 | 0,3851040 |

`desvioRelDensidade = 0,004133` — isto é, **0,41 % da densidade do `TCG_n`** (porcentagem
**relativa**, não diferença absoluta de densidade; a diferença absoluta é 0,00257 em densidade).
`comparacaoConfundidaComDensidade = false`.
**Deslocamento efetivo:** `fracIncidenciasMudadas = 0,635417 ± 0,031341`, faixa
[0,572917 ; 0,697917] — isto é **61,00 de 96 incidências mudadas em média** (contagem, não
densidade). `margensPreservadas = true` nas 20; `produtoViavelOK = true`;
`trocasRejeitadasPorProduto` = **790 433** no total das 20 realizações
(`rejeicoesPorTrocaAceitaProduto = 0,8234`, uma **razão** rejeições/aceitas, não porcentagem).

**`LT-016` respeitada explicitamente:** os números de rejeição por produto acima são **descritivos
do procedimento**, e **NÃO** são atribuição causal. **Não afirmo, e nada aqui autoriza afirmar,
que o resultado se deve à restrição de viabilidade de produto** — a restrição não foi isolada, e
uma restrição arrasta várias invariantes juntas. O que esta nota reporta é o **binário
`tcgDentroDaFaixa_k`**, e só ele.

### 5. Sensibilidade declarada (`LT-011`) — mediana e assimetria AO LADO da média

**O baseline pré-registrado continua sendo a MÉDIA, e não foi trocado.** A mediana e a assimetria
entram **só** como sensibilidade, porque razão contra média de nulo assimétrico é enviesada.
(`B009-parcial.json` → `observacaoMediana` diz isso literalmente.)

**Ensemble `F`, `n = 60`, por célula:**

| alvo | `k` | `⟨δ⟩` **média (BASELINE)** | `⟨δ⟩` mediana (sensib.) | diferença | `assimetriaNull_k` |
|---|---:|---:|---:|---:|---:|
| `20·` | 3 | 0,929781 | 0,929839 | +0,000058 | −0,2177 |
| `20·` | 4 | 0,809748 | 0,809826 | +0,000078 | −0,1841 |
| `20·` | 5 | 0,665172 | 0,665138 | −0,000034 | −0,1438 |
| **`500·`** | **3** | **0,923626** | **0,923659** | **+0,000033** | **−0,0035** |
| **`500·`** | **4** | **0,795442** | **0,795509** | **+0,000067** | **+0,0379** |
| **`500·`** | **5** | **0,644219** | **0,644312** | **+0,000093** | **+0,0786** |
| `2 500·` | 3 | 0,921655 | 0,921561 | −0,000094 | −0,0046 |
| `2 500·` | 4 | 0,792308 | 0,792063 | −0,000245 | −0,0056 |
| `2 500·` | 5 | 0,641177 | 0,640671 | −0,000506 | −0,0030 |

**Leitura da sensibilidade, sem trocar o baseline:** no alvo de operação `500·`, média e mediana
diferem em ≤ 9,3 × 10⁻⁵ em unidade de `δ` — **duas ordens de grandeza abaixo** do desvio-padrão
do ensemble (0,0147–0,0472) e **abaixo do erro-padrão da média** (0,0033–0,0105). **A leitura
binária `tcgDentroDaFaixa_k` é idêntica sob média e sob mediana em 3/3 de `k`.** A assimetria do
nulo, que a `20·` era −0,2177 / −0,1841 / −0,1438, **colapsa para |assimetria| ≤ 0,079 no `500·`
e ≤ 0,0056 no `2 500·`** (`F`). **Isto é sensibilidade declarada, não conclusão.**

**Ensemble `R`, mesma sensibilidade, para completude** (e ver "Achado não previsto", item (3)):

| alvo | `k` | média (BASELINE) | mediana (sensib.) | `assimetriaNull_k` |
|---|---:|---:|---:|---:|
| `20·` | 3 / 4 / 5 | 0,873149 / 0,654827 / 0,421054 | 0,873083 / 0,654685 / 0,420775 | −0,2618 / −0,2528 / −0,2324 |
| `500·` | 3 / 4 / 5 | 0,863479 / 0,633321 / 0,393441 | 0,863523 / 0,633223 / 0,393158 | +0,0048 / −0,0154 / −0,0238 |
| `2 500·` | 3 / 4 / 5 | 0,870341 / 0,652903 / 0,423470 | 0,870142 / 0,652451 / 0,422863 | −0,3225 / −0,3364 / −0,3178 |

### 6. Item 1b — ensemble `R`: **NÃO CONVERGIU em `2 500·`**. Limitação declarada, sem extrapolação

`B009-parcial.json` → `alvoDeOperacao.R = null`, `convergiu = false`, com a declaração literal:
*"NÃO CONVERGIU EM 2500x — nenhum dos dois alvos satisfaz `|driftDeltaEmErrosPadrao_k| < 1` em 3/3
de k. NÃO se extrapola, NÃO se ajusta curva, NÃO se escolhe alvo por conveniência."*

**Sequência inteira reportada, por célula, como o critério pré-declarado exige:**

| passagem | `k` | `driftDelta_k` | e.p.(anterior) | **drift em e.p.** | `< 1`? |
|---|---:|---:|---:|---:|:--:|
| `100· → 500·` | 3 | −0,008402 | 0,004543 | **−1,849** | ❌ |
| `100· → 500·` | 4 | −0,020997 | 0,010014 | **−2,097** | ❌ |
| `100· → 500·` | 5 | −0,029197 | 0,012540 | **−2,328** | ❌ |
| `500· → 2 500·` | 3 | +0,006862 | 0,005066 | **+1,355** | ❌ |
| `500· → 2 500·` | 4 | +0,019581 | 0,011542 | **+1,697** | ❌ |
| `500· → 2 500·` | 5 | +0,030029 | 0,015077 | **+1,992** | ❌ |

**0/6 células satisfazem o critério.** `criterioSatisfeitoEm3de3 = false` nas duas passagens.

**O que eu NÃO faço com isto, e digo por escrito:** não extrapolo para `12 500·`, não ajusto
curva, não escolho alvo por conveniência, e **não uso nenhum número de `R` como se estivesse
convergido**. **Registro como LIMITAÇÃO DECLARADA e paro.**

**Por que isso não muda a bifurcação:** o `R` é o item **1b**, explicitamente **cortável** e
**último da fila** no `B-009` §5; a bifurcação pré-declarada do `B-009` §8 é sobre o **`F`**
(desfechos B e C falam de `F`; o desfecho D fala da cadeia que decide o alvo de operação, e ela
**convergiu** para o `F`). O `R` continua com `tcgDentroDaFaixa_k = false` em **12/12** células
somando os quatro alvos (`z` de 3,096 a 5,221), mas **este número é condicional a uma cadeia não
convergida** e não deve ser citado como medida estabilizada.

### 7. Item 2 — `grauMin(TCG_n)` reconciliado por recontagem inteira exata: **a `N-005` está certa**

Recontagem direta, contagem inteira exata, sem amostragem, `n ∈ {30,40,50,60}`:

| `n` | `m` | densidade | `grauMedio` | **`grauMin`** | `grauMax` | `cvGraus` | `nUniversais` | inteiro que realiza o mínimo |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 30 | 277 | 0,636782 | 18,467 | **8** | 29 | 0,389127 | 5 | **30** |
| 40 | 489 | 0,626923 | 24,450 | **10** | 39 | 0,384339 | 5 | **30** |
| 50 | 773 | 0,631020 | 30,920 | **14** | 49 | 0,389188 | 7 | **30** |
| 60 | 1 101 | 0,622034 | 36,700 | **16** | 59 | 0,393753 | 8 | **30** |

**As quatro convenções testadas, e o que cada uma devolve:**

| `n` | **A — canônica `1..n`** | B — sem o vértice `1` | C — sem os universais | D — `0..n−1` | `N-005` diz | `N-006` diz |
|---:|---:|---:|---:|---:|---:|---:|
| 30 | **8** | 7 | 3 | 1 | **8** | 7 |
| 40 | **10** | 9 | 5 | 1 | **10** | 9 |
| 50 | **14** | 13 | 7 | 1 | **14** | 11 |
| 60 | **16** | 15 | 8 | 1 | **16** | 13 |

> **`notaCorreta: "N-005"`** · `reproduzN005em4de4: true` · `reproduzN006em4de4: false`
> `convencoesQueReproduzemN005: ["A_canonica_1aN"]` · **`convencoesQueReproduzemN006: []`**

**Qual convenção cada nota usou, que é o que o briefing pediu:**

- **`N-005` §3.1 usou a convenção A, canônica `1..n`** — vértices são os inteiros de 1 a `n`,
  arestas entre coprimos. É reproduzida **exatamente, 4/4 escalas**.
- **`N-006` §5.1 NÃO é reproduzida por NENHUMA das quatro convenções, em 0/4 escalas.** A
  convenção B (excluir o vértice `1`) chega perto e casa em 2 das 4 (`n = 30`: 7 ✅; `n = 40`:
  9 ✅) mas **falha nas outras duas** (`n = 50`: B dá 13, `N-006` diz 11; `n = 60`: B dá 15,
  `N-006` diz 13). **Não há convenção única que gere a coluna da `N-006`.** Não investiguei a
  causa dentro do código da `N-006` — o briefing pedia dizer qual está certa e por qual
  definição, e isso está respondido.

**Consequência de governança, e ela é factual:** a trava declarada da futura `IPR-P-002`
("`grauMin` não pode ser citado enquanto não for reconciliado") **está destravada** — `grauMin` é
**8 / 10 / 14 / 16**, pela convenção A canônica. **Todas as demais colunas do portão coincidem
entre as duas notas e com esta recontagem** (`m`, densidade, `grauMedio`, `grauMax`, `cvGraus`,
`nUniversais`).

**Nota de escopo:** isto **fecha** o achado não previsto (B) da `N-007`, que registrou a
discrepância sem investigá-la.

---

## O que parece estrutura

Reporto **por célula**, `k` nunca agregado (`LT-010`), e sem atribuição causal (`LT-016`).

1. **`tcgDentroDaFaixa_k(F) = true` em 3/3 de `k` no alvo de mistura CONVERGIDO, e é robusto ao
   alvo.** `500·` (alvo de operação): `true`/`true`/`true`, `z` = 1,288 / 1,398 / 1,510.
   `2 500·` (5× mais longo): `true`/`true`/`true`, `z` = 1,210 / 1,396 / 1,580. **Somando os
   quatro alvos medidos, 12/12 células `true`.** A leitura do `20·` da `N-005` — *"`δ_k` **não
   separa** o `TCG_n` do ensemble `F`"* — **não era artefato de sub-mistura**. Ela sobrevive ao
   alvo convergido, que era exatamente a única saída que o `PP-001` deixou aberta.
2. **A cadeia do `F` converge, e converge cedo.** `|drift|` em erros-padrão: 0,213 / 0,018 / 0,282
   (`100· → 500·`) e 0,599 / 0,426 / 0,288 (`500· → 2 500·`) — **6/6 células abaixo de 1**, sob a
   convenção declarada (denominador = e.p. do alvo anterior). O `F` é uma cadeia que **estabiliza**,
   e o parâmetro que o `PP-001` apontou como livre agora está **fixado por critério pré-registrado**,
   não por conveniência.
3. **`grauMin(TCG_n)` = 8 / 10 / 14 / 16 pela convenção canônica `1..n`, por contagem inteira
   exata.** Não é estimativa, não tem barra de erro, e o inteiro que realiza o mínimo é **30 nas
   quatro escalas** — mesmo inteiro, o que é um fato do objeto, não do método.
4. **O vão do `OP-037` continua aberto e agora com três artigos que não o cobrem, por três
   mecanismos distintos:** heterogeneidade (arXiv:1801.09813, condição (1.2)), densidade
   (arXiv:2510.24276, declarado pelos autores), e as Assumptions 1.1(b)+1.1(e) / condição (1.5)
   (arXiv:2508.18731, este item 0). **Isto torna o vão mais robusto — e simultaneamente não muda
   nada sobre o teto da linha**, porque o numerador continua sendo literatura (Tóth 2002) e o
   resíduo do denominador acaba de falhar em separar o objeto do ensemble.

## O que parece ruído ou transiente

1. **A extrapolação de dois pontos do `PP-001` para `z(F)` a `2 500·`** (≈ 1,85 / 2,12 / 2,42) —
   **não se realizou**. Medido: 1,210 / 1,396 / 1,580. Era **dimensionamento declarado como não-lei**
   (`N-006` §10) e se comportou como tal. Ver "Achado não previsto" (1) para os números.
2. **A não-monotonicidade da cadeia do `R`** (desce de `100·` para `500·`, sobe de volta de `500·`
   para `2 500·`, terminando a ~0,3 % relativo do valor de `20·`) — **não interpreto**, e é
   exatamente por isso que o `R` está declarado **não convergido** e nenhum número dele é usado
   como estabilizado. Números em "Achado não previsto" (2).
3. **A assimetria do nulo do `F` a `20·`** (−0,2177 / −0,1841 / −0,1438) parece **transiente de
   sub-mistura**: colapsa para |·| ≤ 0,0056 a `2 500·`. **Sensibilidade, não baseline.**

---

## Recomendação

> ### **ARQUIVAR a linha `δ_k`, e arquivar como GANHO.**

**Isto é uma refutação PRÉ-REGISTRADA, e refutação pré-registrada é resultado.** O `B-009` §8
escreveu a tabela de desfechos **antes de medir**, e o desfecho C diz literalmente: *"a linha está
fechada por medida"* e *"é um negativo limpo e é resultado"*. **A linha não expirou por prazo, não
travou por falta de ideia e não foi abandonada: ela FOI DECIDIDA POR MEDIDA, no alvo que o próprio
pré-parecer apontou como o único legítimo.** Não escrevo "vitória parcial" nem qualquer variante
disso (Artigo 2.3): não houve vitória parcial — houve uma pergunta pré-registrada respondida com
"não", em 3/3 de `k`, e isso tem valor pelo que é.

**O que exatamente está fechado, dito com precisão para que ninguém reabra pelo motivo errado:**

- **fechado por medida:** `δ_k` **não separa** o `TCG_n` de um sistema de conjuntos com a mesma
  incidência mais viabilidade de produto (o ensemble `F`), **no alvo de mistura convergido**,
  em `n = 60`, `k ∈ {3,4,5}`, 3/3 células, e também em `2 500·`, 3/3 células;
- **fechado por literatura:** o desfecho A não ocorreu, mas o **teto** da linha continua onde o
  `N-006` §7c e o `N-007` o deixaram — numerador é Tóth 2002, método é Ryser 1957, 1ª ordem é
  Erdős–Kac 1940. O único resíduo possível vivia no denominador, e o item 1 acaba de medir que
  ele **não discrimina o objeto**;
- **NÃO fechado, e é honesto dizer:** o vão assintótico do `OP-037` continua **aberto** como
  pergunta matemática. **Ele simplesmente deixou de ser um caminho deste lab**, porque o resíduo
  que ele guardaria não separa o objeto.

**Por que NÃO "explorar mais":** **nenhuma linha da tabela do `B-009` §8 diz "explorar mais"** —
os cinco desfechos são terminais, e isso foi desenhado assim de propósito. Não recomendo briefing
novo, não recomendo escala nova, não recomendo ensemble novo. **Nenhuma computação nova é
recomendada por esta nota, e nenhuma foi feita para escrevê-la.**

**Por que NÃO "propor":** o desfecho B — o único que abriria a `IPR-P-002` — exigia
`tcgDentroDaFaixa_k = false` no alvo convergido. **Mediu-se `true` em 3/3.** Escrever a proposta
assim mesmo seria mover o gol depois do chute, que é precisamente o defeito que o `PP-001` nomeou
(`LT-005`).

**Consequências de governança que a nota REGISTRA mas NÃO executa** (quem executa é o diretor, e
eu não altero `estado.md`, `hipoteses.md`, `avancos.md`, `diario.md` nem `LOG_PESQUISA.md`):

- **a tentativa restante do Artigo 6.3 NÃO se gasta** — `estado.md` já declarou que ela só se
  gastaria no desfecho B;
- **`N-006` e `N-007`** (as duas notas abertas pelo Artigo 6.4) fecham junto com o arquivamento;
- a faixa limpa (`INT`/`COMP` `n ∈ {80,100,120}`; `TCG_n` `n > 60`) **continua integralmente
  intacta** e volta ao lab **inteira**, disponível para H1/H2/H4.

### Limitações declaradas desta nota (nenhuma delas foi compensada com número inventado)

1. **`R` não convergiu em `2 500·`** — §6. Nenhum número do `R` é apresentado como estabilizado.
2. **Orçamento de amostragem e o Artigo 3.2 (`LT-017`).** Declaro explicitamente os parâmetros
   livres do pré-registro: **alvo de mistura = `500·`** (alvo de operação convergido, selecionado
   pelo critério pré-declarado) e **20 realizações por célula**. Com **20 realizações NÃO EXISTE
   percentil 99 empírico** — a resolução para em ~p95. Isto **já foi decidido no `PP-001`**
   (defeito D3) e consta aqui como contexto, não como descoberta nova.
3. **Enunciado verbatim do arXiv:2508.18731 não preservado no checkpoint** — §2. Veredicto e
   hipóteses que falham estão gravados; a transcrição literal não está, e eu não a reconstruo.
4. **`§27` (controles estatísticos) / `§28` (aleatório reprodutível) / `§44` (gate de tautologia):**
   não se aplicam a uma tarefa de pura redação, e não encontrei nada nos dados em disco que os
   violasse. O aleatório é reprodutível por construção (seeds pré-registradas em fórmula fechada,
   `B009-parcial.json` → `seedsFormulaNull`/`seedsFormulaRealizacaoRF`) e o `GT2` **provou** isso
   bit-exato contra dois arquivos anteriores.

---

## Achado não previsto (OBRIGATÓRIO — responda mesmo que seja "nenhum")

**Três. Números e onde aparecem, SEM interpretação e SEM redirecionar o ciclo.** O diretor
seguinte é obrigado a endereçar cada um por escrito (acatar / virar `OP-NNN` / dizer por que não
vale).

**(1) A extrapolação de dois pontos do `PP-001` errou `z(F)` a `2 500·` por um fator ≈ 1,5, e
errou para CIMA nas três células.** O `PP-001` item (i), citado no `B-009` §9, extrapolava
`z(F)` a `2 500·` em **≈ 1,85 / 2,12 / 2,42** para `k = 3/4/5`. **Medido** (`B009-run.log`,
célula `incidenciaF n=60 2500x`): **1,210 / 1,396 / 1,580**. Razões medido/extrapolado:
**0,654 / 0,658 / 0,653** — notavelmente próximas entre si nas três células. **Não interpreto e
não proponho nada sobre isto.** Registro que a extrapolação declarada como "não é lei, é
dimensionamento" (`N-006` §10) se comportou como não-lei, e que o erro foi **sistemático em `k`**,
não aleatório.

**(2) A cadeia de mistura do `R` é NÃO-MONOTÔNICA, e o ponto `500·` é a excursão.** Valores de
`⟨δ⟩` do `R`, `n = 60`, `k = 3/4/5`, ao longo dos quatro alvos (`B009-run.log`, tabela "TODAS AS
TRIAGENS"):

| alvo | `k=3` | `k=4` | `k=5` |
|---|---:|---:|---:|
| `20·` | 0,873149 | 0,654827 | 0,421054 |
| `100·` | 0,871881 | 0,654319 | 0,422638 |
| **`500·`** | **0,863479** | **0,633321** | **0,393441** |
| `2 500·` | 0,870341 | 0,652903 | 0,423470 |

O valor a `2 500·` volta a **0,60 % relativo ou menos** do valor a `20·` nas três células
(diferenças em unidade de `δ`: −0,002808 / −0,001924 / +0,002416, isto é 0,32 % / 0,29 % / 0,57 %
**relativos ao valor a `20·`**), enquanto o `500·` fica **0,79 % a 7,09 % relativo abaixo** dos
dois vizinhos da cadeia (`100·` e `2 500·`), com a magnitude crescendo com `k`. **O drift muda de sinal** (−1,849/−2,097/−2,328 e.p.
depois +1,355/+1,697/+1,992 e.p.). **Não interpreto, não ajusto curva, não extrapolo** — e é
exatamente por isto que a declaração formal continua sendo "não convergiu em `2 500·`".

**(3) A assimetria do nulo do `R` a `2 500·` é a MAIOR de toda a corrida, e não a menor.**
`assimetriaNull_3/4/5` do `R`: **−0,2618 / −0,2528 / −0,2324** a `20·` → **+0,0048 / −0,0154 /
−0,0238** a `500·` → **−0,3225 / −0,3364 / −0,3178** a `2 500·`. Isto é, mais mistura **não**
levou monotonicamente a nulo menos assimétrico no `R` — o valor final é o mais assimétrico das
18 células de sensibilidade do log. **No `F` o comportamento é o oposto** (−0,2177/−0,1841/−0,1438
→ −0,0035/+0,0379/+0,0786 → −0,0046/−0,0056/−0,0030, colapsando). **Registro os seis números e
paro.** Não uso isto para explicar (2), não uso para explicar nada, e não proponho medida nova.

---

## Desfecho

**ARQUIVADA em 2026-08-03 por desfecho C da bifurcação pré-registrada.** A linha
`δ_k` foi fechada por medida como negativo limpo: o portão de literatura
retornou **NÃO COBRE**, mas `tcgDentroDaFaixa_k(F) = true` para `k = 3,4,5` no
alvo de mistura convergido. A tentativa restante do Artigo 6.3 não foi gasta; a
faixa limpa permaneceu intacta; `IPR-P-002` não foi aberta; e nenhum resultado
foi promovido.

**Desfecho `C` da bifurcação pré-declarada do `B-009` §8** — escrita **antes** de qualquer medida,
e **não reaberta por esta nota**, que documenta e não decide.

**As duas condições do desfecho C, conferidas uma a uma contra o disco:**

1. **item 0 = NÃO COBRE** — `B009-parcial.json` → `item0_literatura.desfecho = "NAO COBRE o regime
   do TCG_n"`; `B009-run.log` linha 6. ⟹ **não é o desfecho A**;
2. **`F` continua DENTRO da faixa no alvo convergido** — `alvoDeOperacao.F = 500`,
   `convergiu = true`, e `tcgDentroDaFaixa_3/_4/_5 = true` na célula `F`, `n = 60`, `500·`
   (`z` = 1,288 / 1,398 / 1,510); idem em `2 500·` (`z` = 1,210 / 1,396 / 1,580).
   ⟹ **não é o desfecho B**.

**Os outros dois desfechos também estão descartados, e por qual medida:** **não é D**, porque a
cadeia do **`F`** — que é a que decide o alvo de operação da bifurcação — **convergiu** em 6/6
células (o `R` não convergiu, mas é o item 1b, cortável, e não entra na bifurcação); **não é E**,
porque `groundTruth.status = "PASSOU"` (`GT1` 6/6 exatos, `GT2` 9/9 bit-exato contra `B-006` e
`B-007`, `GT3` 4/4 bit-exato contra `B-004`, `GT4` margens preservadas em todas as realizações).

**Leitura obrigatória que o desfecho C fixa, transcrita do `B-009` §8:** *"a leitura da `N-005`
fica **firme**: `δ_k` **não separa** o `TCG_n` de um sistema de conjuntos genérico com a mesma
incidência + viabilidade de produto. A linha **está fechada por medida**."*

**Ação recomendada ao diretor: ARQUIVAR a linha `δ_k` com nota (Artigo 6.4) — como GANHO.**
Refutação pré-registrada é resultado. A tentativa restante do Artigo 6.3 **não se gasta** (só se
gastaria no desfecho B). A faixa limpa volta ao lab intacta.

**Esta nota não promove achado, não roda veredito e não cria tarefa.** O diretor
registrou acima o arquivamento terminal; as atualizações de estado, LOG, diário
e ROADMAP ficam nos artefatos próprios do ciclo.
