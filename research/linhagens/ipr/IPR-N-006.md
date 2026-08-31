---
id: IPR-N-006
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
> - **origem legada:** `obsidian/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-006-desconfundir-ensemble-F-degrau-M.md`
> - **digest da origem:** `2504610546f038fc…`
> - **o original declara:** *"Validade: 3 ciclos (Artigo 6.4 — depois disso, virar proposta ou arquivar)"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `resultado_computacional`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `referencia_primaria`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: B007-desconfundir-F.js, B007-sensibilidade-mediana.js, B006-triagem-incidencia.js, exp03_euler_product_dk.js

---
# N-006. O degrau `M`: casar `nUniversais` (e quase toda a densidade) **não** fecha a faixa — mas a cadeia do `F` ainda tem drift monotônico acima de 2 erros-padrão em 4 de 6 células

Briefing de origem: B-007 (`pesquisa/lab/briefings/B-007-desconfundir-o-ensemble-F.md`)
Executada em: 2026-07-30
Validade: 3 ciclos (Artigo 6.4 — depois disso, virar proposta ou arquivar)

Script gerador de **todos** os números de medição desta nota:
`pesquisa/lab/scratch/B007-desconfundir-F.js`
Saída bruta / checkpoint (LT-009, gravado ao fim de cada **(item, ensemble, escala, alvo)**):
`pesquisa/lab/scratch/B007-parcial.json`
Log de console: `pesquisa/lab/scratch/B007-run.log`
Script de **sensibilidade** (não faz medição nova; lê o checkpoint e troca o baseline média→mediana):
`pesquisa/lab/scratch/B007-sensibilidade-mediana.js` → `B007-sensibilidade-mediana.json` /
`B007-sensibilidade-mediana.log`
Levantamento bibliográfico do item 3 está **dentro desta nota**, §7 (`L-005`) — o executor de
exploração não escreve em `pesquisa/direcoes.md`; **o diretor deve transcrever a §7 para
`pesquisa/direcoes.md`, seção "Levantamentos bibliográficos", entrada `L-005`.**

**Nota de execução (interrupção técnica, registrada por honestidade e não por desculpa).** A
execução computacional terminou **inteira** — `state.parouPor = "plano concluido dentro do
orcamento"`, `state.puladas = []`. Depois disso houve uma **parada técnica do executor** (stall
de ferramenta) entre a última extração de números e a redação; a nota foi escrita a partir do
checkpoint, exatamente como o LT-009 prevê. **Nada ficou incompleto: os três itens do B-007
foram executados, e nenhum número desta nota vem de memória — todos vêm de
`B007-parcial.json`.**

Execução: node v22.20.0; **170,9 s de parede** (2,8 min; teto do briefing 90 min → **3,2 %** do
teto — a referência honesta do briefing era 10–25 min e o custo real ficou **abaixo** dela).
**Zero células puladas.** Nenhum teto encostado: `wordOpsEstimadas` máximo efetivamente rodado
**6,168·10⁷** (`F`, n=60, alvo 20·) contra o teto de **1,0·10⁹** por escala; tempo máximo por
célula **26,1 s** (`F`, n=60, alvo 100·) contra o gatilho de 600 s. **Nenhum corte da ordem de
corte do briefing foi aplicado** — o mínimo entregável (item 2 em n ∈ {30,40,50} + deslocamento)
foi ultrapassado com folga: item 2 nas **4** escalas e braço longo nas **2** escalas previstas.
**Nenhuma faixa proibida foi tocada e este briefing gastou ZERO faixa limpa.**

> **Quatro resultados. Nenhum deles promove nada, e dois deles cortam para os dois lados.**
>
> 1. **(item 1, deslocamento)** A cadeia do `F` **explora**: `fracIncidenciasMudadas` do `F` é
>    **0,904 a 0,964** da do `R` (razão, 4/4 escalas) — muito acima do limiar de **½** que o
>    briefing declarou antes de rodar. **O "dentro em 12/12" da `N-005` NÃO é artefato de a
>    faixa ser uma vizinhança do próprio `B(n)`** por este eixo.
> 2. **(item 1, drift) MAS o segundo eixo dispara a condição de alerta pré-declarada.**
>    `driftDelta_k` do `F` é **monotônico em `k`** nas duas escalas medidas e ultrapassa **2
>    erros-padrão da média** em **4 de 6 células** (n=30: −2,730/−2,645/−2,489 epm em k=3/4/5;
>    n=60: −1,563/−1,958/−2,378). **A leitura da escada do `B-006` NÃO está livre de
>    sub-mistura residual, e o sinal do drift é o que afasta o `F` do `TCG_n`.** O que salva a
>    leitura binária: `tcgDentroDaFaixa_k` do `F` é **inalterado em 6/6 células** ao passar de
>    `20·` para `100·` incidências.
> 3. **(item 2, ensemble `M` — a decisão do briefing)** O portão passou: `nUniversaisCasadoM =
>    true` em **20/20 realizações em cada uma das 6 células** e `viabilidadeNaoRestauradaM =
>    true` em **6/6**. E o `M` fica **FORA** da faixa em **10/12 células** do baseline
>    pré-registrado (`zTriagem_k` = **+1,567 a +2,861**, sinal **positivo em 12/12**), contra o
>    `F` **dentro em 12/12**. **Na tabela do briefing isso é a linha "fora": casar universais e
>    densidade não fecha a faixa.**
> 4. **A ressalva que o briefing mandou carregar até o fim, e ela morde:** o `M` trouxe a
>    densidade para dentro da faixa do `F` (desvio relativo **0,051 % a 1,094 %** contra
>    **0,065 % a 0,722 %** do `F` e **1,053 % a 2,859 %** do `R`) **mas não trouxe o `cvGraus`**
>    (desvio relativo **3,063 % a 5,039 %**, contra **1,784 % a 2,601 %** do `F` e **8,214 % a
>    10,297 %** do `R`). **Portanto: desconfundi (ii) `nUniversais` e (iii) densidade; NÃO
>    desconfundi (iv) `cvGraus`.** A atribuição que a `N-005` deixou em aberto fica **parcial
>    nesse eixo**, escrita por extenso, e não inteira.

---

## 1. Faixas de dados tocadas (contaminadas)

**FAIXAS TOCADAS, declaradas explicitamente:**

| objeto | faixa | uso |
|---|---|---|
| `TCG_n` (grafo de coprimalidade em `{1..n}`) | **n ∈ {30, 40, 50, 60}** | valor de **referência**, medido pelo mesmo caminho de código |
| `B(n)` (matriz de incidência inteiro × primo, `p ≤ n`) | **n ∈ {30, 40, 50, 60}** | ponto de partida dos três ensembles `R`, `F`, `M` |
| `K_10`, `K_12` (grafos completos) | fixos | ground truth `GT1` do contador |

**As 4 escalas já estavam contaminadas desde `B-002`/`B-003`/`B-004`/`B-005`/`B-006`.** Os três
ensembles são **derivados** de `B(n)` nessas mesmas escalas. **Zero faixa limpa consumida** —
segundo ciclo consecutivo em que isso acontece, e registro que é o caso.

**NÃO tocado, deliberadamente** (a lista de proibição do briefing, conferida item a item contra
o script): `INT`/`COMP` com `n ∈ {80, 100, 120}` (**o holdout — intacto**); `INT`/`COMP` com
`n ∈ 62..79`; `COMP[61,122]`; `TCG` com `n > 60`; **qualquer grafo de Paley**; as famílias
`K(P,2)`/`K(P,3)`; o regime `NS_ANALYTIC` do `exp07`. Nenhuma delas aparece em
`B007-desconfundir-F.js`. **Não precisei de nenhuma faixa fora das autorizadas** — registro isto
porque o briefing pediu que a necessidade fosse declarada caso surgisse, e ela não surgiu.

**Também NÃO feito** (proibições do briefing): nenhuma alteração no null pré-registrado
(`swapNull`/`medirContraSwap` são **cópia literal** do `B006-triagem-incidencia.js`, e o `GT2`
prova isso a 1e−12); o ensemble `W` **não aparece** no script; **nenhum ajuste de curva** em
`δ_k`, `zTriagem_k` ou `driftDelta_k` contra `k`, `n`, densidade ou `cvGraus`; **nenhuma
agregação de células de `k` diferentes num único número**; nenhum laço quíntuplo; nenhum
configuration model **de grafo**; universais **nunca** tratados probabilisticamente (são um
invariante determinístico da coluna — §3.1); nenhuma rotina de clique máxima; nada escrito em
`codigo/`, `hipoteses.md`, `avancos.md`, `diario.md`, `LOG_PESQUISA.md`, `propostas/fila.md`,
`estado.md`, `direcoes.md` ou `_governanca/`.

**Escalas puladas, com motivo: nenhuma.** `state.puladas = []`. As 18 células obrigatórias
(3 ensembles × 4 escalas no alvo `20·` = 12, mais 3 ensembles × 2 escalas no alvo `100·` = 6)
rodaram inteiras.

---

## 2. Ground truth (§30 / Artigo 4.3) — rodado ANTES de qualquer número novo

O script aborta antes de qualquer medição se `GT1`–`GT3` falharem; e aborta **antes de ler
qualquer número do `M` ou do braço longo** se o `GT2` falhar em n=60. `GT4` e `GT5` bloqueiam
**só** a célula a que pertencem.

| item | o que foi conferido | resultado |
|---|---|---|
| **GT1** | `countK3K4K5Bitset` (cópia **literal** de `B006-triagem-incidencia.js` linha 132) contra `K_10` (**120**/**210**/**252**) e `K_12` (**220**/**495**/**792**) | **PASSOU** — 6/6 exatos |
| **GT2** | reprodução **bit-exata** dos ensembles `R` e `F` do `B-006`, mesmos seeds `5003 + 7919·j`, alvo `20·` incidências, contra `B006-parcial.json` | **PASSOU — 24/24 células** (2 ensembles × 4 escalas × k=3,4,5), `failures = 0` |
| **GT3** | `incidenciaReproduzTCG` nas 4 escalas + referência `TCG_n` bit-exata contra `B004-parcial.json` | **PASSOU** — `true` em 4/4 escalas com 3 cruzamentos cada; `TCG` bit-exato em 12/12 razões |
| **GT4** | `margensPreservadas` **posicional** em `R`, `F` e `M`, nos **dois** alvos | **PASSOU** — `true` em **360/360** realizações (18 células × 20) |
| **GT5** | `nUniversaisCasadoM` e `viabilidadeNaoRestauradaM` | **PASSOU** — `true` em **20/20** por célula (6 células) e `true` em **6/6** |

### 2.1 `GT1` — o contador

**Critério de PASS escrito (LT-014):** igualdade **inteira exata** nas **6** contagens — não é o
rótulo "passou", são seis inteiros. `K_10`: `K3 = 120`, `K4 = 210`, `K5 = 252`. `K_12`:
`K3 = 220`, `K4 = 495`, `K5 = 792`. Todos exatos.

### 2.2 `GT2` — a reprodução bit-exata do ciclo anterior, e é a checagem mais forte desta nota

**Critério de PASS escrito por extenso (LT-014) — TRÊS variáveis por `k`, e não o rótulo
`delta_k`:** (i) `|deltaTriagemMedio_k(repro) − deltaTriagemMedio_k(B006)| < 1e−12`;
(ii) `|deltaTriagemStd_k(repro) − deltaTriagemStd_k(B006)| < 1e−12`;
(iii) `|zTriagem_k(repro) − zTriagem_k(B006)| < 1e−9`. Isso confere a **média sobre as 20
realizações**, a **dispersão entre realizações** e a **razão contra a referência `TCG_n`** —
numerador e denominador, e não só o rótulo.

Conferência à mão que o briefing deu (`n = 60`, `deltaTriagemMedio_k`, k = 3/4/5):

| ensemble | briefing (à mão) | reproduzido nesta nota |
|---|---|---|
| `R` | 0,873149 / 0,654827 / 0,421054 | **0,873149 / 0,654827 / 0,421054** |
| `F` | 0,929781 / 0,809748 / 0,665172 | **0,929781 / 0,809748 / 0,665172** |

**24/24 células bit-exatas** (as 4 escalas, não só a bloqueante). Isto garante, por medida, que
`swapNull`, `medirContraSwap`, os seeds `1009 + 7919·i`, o offset `escala·104729`, o alvo `20·m`
aceitos **e** o construtor `swapBipartido` estão **inalterados** — o parâmetro novo
(`restringirUniversais`) não introduziu **nenhuma** chamada nova de `rand()` em **nenhum** ramo,
e o `GT2` é a prova disso a 1e−12.

### 2.3 `GT3` — o construtor da incidência e a referência `TCG_n`

**Critério de PASS escrito (LT-014).** Parte (a), por escala: `mIncidencia == mTcg`; lista
**ordenada** de arestas idêntica **posição por posição**; idêntica ao caminho **independente**
`coprimeEdgesPorGcd`; margem de coluna `= ⌊n/p⌋` **exatamente**. Parte (b), `TCG` n=60
(bloqueante): `|delta_k(repro) − delta_k(B004)| < 1e−12`, `N_k` por **igualdade inteira exata**,
`|null_kMean(repro) − null_kMean(B004)| < 1e−9`.

| `escala` | `nPrimos` | incidências de `B(n)` | **`mIncidencia`** | **`mTcg`** | `mGcd` | colunas singleton (`⌊n/p⌋ = 1`) | `radicalMaximoTCG` |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 30 | 10 | 43 | **277** | **277** | 277 | 4 | 30 |
| 40 | 12 | 60 | **489** | **489** | 489 | 5 | 39 |
| 50 | 15 | 77 | **773** | **773** | 773 | 6 | 47 |
| 60 | 17 | 96 | **1 101** | **1 101** | 1 101 | 7 | 59 |

A conferência à mão do briefing (`n = 60` ⟹ `m = 1101`) bateu. Referência `TCG_n` em n=60:
`delta_3/4/5 = 0,94258107965713 / 0,84142143120268 / 0,71543035648424` e
`N_3/N_4/N_5 = 10287 / 59502 / 235389` — **exatamente** os valores da conferência à mão, por
igualdade inteira nas contagens.

**A coluna "colunas singleton" é nova nesta nota e é o objeto do item 2**: são os primos `p` com
`n/2 < p ≤ n`, os únicos com multiplicidade 1 em `B(n)`. **Elas explicam `nUniversais` sem
nenhuma probabilidade** — ver §3.1.

### 2.4 `GT4` — margens preservadas nos dois alvos

`margensPreservadas = true` em **360/360** realizações. A comparação é **posicional**: `ω(i)`
conferido **vértice a vértice** contra `B(n)` e a multiplicidade conferida **primo a primo**,
não como multiconjunto. `swapsAceitosBipartido == alvoSwapsBipartido` em **360/360** — alvos
`20·`: 860 / 1 200 / 1 540 / 1 920; alvos `100·`: 4 300 (n=30) e 9 600 (n=60). **Nenhuma cadeia
bipartida ficou aquém do alvo, em nenhum ensemble, em nenhum alvo.**

Disciplina do **null** (`minAccepted4` vs `targetAccepted4`): conferida **por realização contra o
próprio alvo daquela realização** — cada realização tem seu próprio `m`, logo seu próprio alvo
`20·m`, e comparar contra o alvo da realização 0 seria a armadilha do LT-014.
**`minAccepted4 == targetAccepted4` em 364/364 medições** (360 realizações dos três ensembles +
4 referências `TCG`). **Nenhuma cadeia de null ficou aquém do alvo `20·m` em nenhum ponto desta
nota.**

### 2.5 `GT5` — as duas condições de parada do item 2, e as duas passaram

| escala | alvo | `nUniversais(TCG_n)` | `nUniversais` do `M` (mín, máx) | **`nUniversaisCasadoM`** | `radicalMaximoEnsemble` | `n` | **`viabilidadeNaoRestauradaM`** |
|---:|---|---:|---|:---:|---:|---:|:---:|
| 30 | 20· | 5 | 5, 5 | **true (20/20)** | **385** | 30 | **true** |
| 40 | 20· | 5 | 5, 5 | **true (20/20)** | **2 431** | 40 | **true** |
| 50 | 20· | 7 | 7, 7 | **true (20/20)** | **3 289** | 50 | **true** |
| 60 | 20· | 8 | 8, 8 | **true (20/20)** | **3 857** | 60 | **true** |
| 30 | 100· | 5 | 5, 5 | **true (20/20)** | **715** | 30 | **true** |
| 60 | 100· | 8 | 8, 8 | **true (20/20)** | **1 653** | 60 | **true** |

**Nenhuma das duas condições de parada disparou. O item 2 vale, e vale pelas duas razões pelas
quais o briefing disse que valeria.**

**Conferência cruzada que eu acrescentei e que o briefing não pediu (LT-014, e ela importa):** o
`nUniversaisCasadoM` é conferido **no grafo**, contando vértices de grau `n−1` em
`arestasDisjuncao`, e **não** no contador incremental do construtor. Além disso, verifiquei que
`nUniversaisIncremental == nUniversais(grafo)` em **120/120** realizações do `M` — o invariante
que a cadeia mantém **é** o observável que o portão mede, e isso está medido, não suposto.

**Contraprova de que o `M` NÃO colapsou sobre o `F`, e ela é mais forte que o rótulo:**
`produtoViavelOK` (radical do vértice `≤ n`) é `true` em apenas **1 das 120** realizações do `M`
(a única exceção é uma realização em n=30, alvo `20·`, cujo `radicalMaximo` calhou de ser
exatamente 30). Nas outras **119/120** o `M` produz vértices **aritmeticamente inviáveis**, com
`radicalMaximo` chegando a **3 857** em n=60 contra `radicalMaximoTCG = 59`. **O `M` é, sem
ambiguidade, um degrau intermediário e não o `F` disfarçado.**

**§44 — o gate não dispara, e digo por quê.** Nenhum item produziu fórmula fechada nem ajustou
parâmetro. `⌊n/p⌋` é a contagem **exata** de múltiplos de `p` em `[1,n]`, usada como **margem de
construção**. **Nenhum ajuste de curva** foi feito em `δ_k`, `zTriagem_k` ou `driftDelta_k`
contra `k`, `n`, densidade ou `cvGraus` (LT-007 — são 4 pontos por ensemble). A única
extrapolação desta nota é a da §8, no eixo do **alvo de mistura**, e está declarada como
aritmética de **dois pontos**, não como lei.

**§27 — controles estatísticos, e por que dois dos três não se aplicam a este desenho.** A
exigência é ≥2 de 3 controles em toda medição de dependência. **(a) Shuffle preservando
marginal:** aplicado — e não como controle acessório, mas como **o desenho inteiro**: `R`, `F` e
`M` *são* shuffles que preservam as duas margens de `B(n)`, conferidas posicionalmente em
360/360 realizações (`GT4`), e o null `swapNull` é um shuffle que preserva a sequência de graus
do grafo. **(b) Jitter gaussiano σ = 0,1:** **não se aplica, e digo por quê em vez de pular em
silêncio** — não há covariável contínua nem regressão nesta medição; as quantidades são
contagens inteiras de cliques (`N_3`, `N_4`, `N_5`) e razões entre elas, e somar ruído gaussiano
a uma contagem de subgrafos não produz um controle, produz um número sem interpretação
combinatória. **(c) Sensibilidade a binning:** **não se aplica** — não há histograma nem binning
em lugar nenhum do desenho; a estatística é uma razão contra a média de 20 realizações do null,
sem discretização intermediária. **O controle que substitui (b) e (c) neste desenho é o da
LT-011** — trocar o baseline da razão de **média** para **mediana** do null, que é a
sensibilidade que de fato pode mover o resultado aqui, e está na §6: **53/54 células concordam.**

---

## 3. Papéis, seeds e o que exatamente é medido

**Papéis, com as palavras que a `LD-005` exige, e eles não se invertem.** Em cada célula, uma
**realização do ensemble** é o **grafo REAL**; o **null** é o **swap grau-preservado
pré-registrado, inalterado** (`medirContraSwap`, 20 seeds `1009 + 7919·i`, alvo `20·m` aceitos,
offset `escala·104729`), aplicado sobre esse grafo real. O `TCG_n` entra **só como valor de
referência**, medido nesta mesma execução pelo mesmo caminho de código e conferido bit-exato
contra o `B004` (`GT3b`). `nullEnsemble = "swap"` nas 364 medições.

| `ensembleTriagem` | `familiaReal` | absorve | em disputa | seeds da realização |
|---|---|---|---|---|
| `R` | `"incidenciaR"` | multiplicidades `⌊n/p⌋` **e** `ω(i)`, vértice a vértice | só qual primo cai em qual inteiro | `5003 + 7919·j` + `escala·104729` |
| `F` | `"incidenciaF"` | `R` **mais** viabilidade: `∏ primos do vértice ≤ n` | a aritmética **menos** a restrição de tamanho | `5003 + 7919·j` + `escala·104729` |
| **`M`** | **`"incidenciaM"`** | **`R` mais `nUniversais` do estado corrente, SEM restrição de produto** | **a aritmética menos a estrutura de universais** | **`7013 + 7919·j`** + `escala·104729` |

**Nenhum seed colide com família já usada, e isso é aritmética, não confiança.** O `M` usa
`7013 + 7919·j`; as diferenças para as quatro famílias já usadas são `7013−1009 = 6004` (null),
`7013−3001 = 4012` (realização do `B-005`), `7013−5003 = 2010` (`R`/`F`), `7013−6007 = 1006`
(`W`) — **nenhuma é múltiplo de 7919**, logo as cinco famílias são disjuntas. As re-rodadas de
`R` e `F` usam **exatamente** `5003 + 7919·j` nos **dois** alvos, que é o que torna o braço `20·`
reproduzível bit-exato (`GT2`) e o drift comparável ao da `N-002`.

`nRealizacoes = 20` por (ensemble, escala, alvo); 20 seeds de null por realização. Total: **360
realizações**, **7 280 execuções de `swapNull`** (7 200 dos ensembles + 80 da referência).
Isto satisfaz **§28** (≥ 20 seeds independentes; ⟨θ⟩ ± σ **mais** mín e máx reportados em toda
tabela desta nota).

### 3.1 O construtor do `M`, e por que ele não trata universais probabilisticamente (LOG item 4)

Um vértice do grafo de disjunção é universal (grau `n−1`) **exatamente quando** todo primo que
ele carrega tem multiplicidade **1** na sua coluna — e o vértice sem primo nenhum (o inteiro 1)
é universal por vacuidade. **As multiplicidades de coluna são INVARIANTES do swap bipartido**
(a troca move `(i,p),(j,q) → (i,q),(j,p)`: a coluna `p` perde `i` e ganha `j`, a coluna `q` perde
`j` e ganha `i`). Logo o conjunto de colunas *singleton* é **fixo** e determinado por `B(n)`: são
os primos com `⌊n/p⌋ = 1`, isto é `n/2 < p ≤ n` — **4/5/6/7** colunas em n=30/40/50/60 (§2.3).

Isso dá o invariante em forma determinística e barata: `cntNaoSingleton[i]` = número de primos de
`i` em coluna de multiplicidade `> 1`; o vértice é universal ⟺ `cntNaoSingleton[i] == 0`. Cada
troca mexe em **exatamente duas linhas**, com variações `+d` e `−d`, `d = ns(q) − ns(p) ∈
{−1,0,+1}`. **Quando `d = 0` a troca não pode mexer em `nUniversais` e é sempre aceita**; a
restrição só morde quando exatamente um dos dois primos é singleton. **Nada aqui é
probabilístico** — é contagem exata de coluna, conferida contra o grafo em 120/120 realizações
(§2.5).

**Quanto a restrição morde, quantificado** (`trocasRejeitadasPorUniversais` / troca aceita, alvo
`20·`): **0,2889 / 0,1901 / 0,2431 / 0,2335** em n=30/40/50/60. Para comparação no mesmo eixo, a
restrição de produto do `F` (`trocasRejeitadasPorProduto` / troca aceita) morde **2,6 a 3,5 vezes
mais forte**: **0,7463 / 0,6460 / 0,8046 / 0,8158**. Os números do `F` reproduzem a faixa
"0,65–0,82" que a `N-005` mediu.

---

## 4. ITEM 1 — DESLOCAMENTO E MISTURA (rodado primeiro na leitura, como o briefing manda)

### 4.1 Deslocamento: `fracIncidenciasMudadas`, comparação POSICIONAL

**Definição exata (§43), e ela é posicional, não de multiconjunto:** `nIncidenciasMudadas` é a
**contagem absoluta** de incidências `(i,p)` **de `B(n)`** que **não** estão presentes na matriz
`pres` da realização; `nIncidenciasTotal` é o número de incidências de `B(n)` (43/60/77/96 em
n=30/40/50/60, conferidos no `GT3`); `fracIncidenciasMudadas` é a **razão** entre as duas — uma
**fração**, não uma porcentagem.

**Alvo `20·` incidências** (⟨θ⟩ ± σ, mín/máx sobre as 20 realizações — §28):

| n | `nIncidenciasTotal` | `R` | `F` | `M` | **razão `F`/`R`** | **razão `M`/`R`** |
|---:|---:|---|---|---|---:|---:|
| 30 | 43 | 0,634884 ± 0,059936 [0,511628; 0,720930] | 0,575581 ± 0,058869 [0,465116; 0,697674] | 0,626744 ± 0,061053 [0,511628; 0,744186] | **0,907** | **0,987** |
| 40 | 60 | 0,670833 ± 0,049523 [0,566667; 0,733333] | 0,624167 ± 0,042741 [0,516667; 0,683333] | 0,649167 ± 0,045071 [0,566667; 0,716667] | **0,930** | **0,968** |
| 50 | 77 | 0,681818 ± 0,030530 [0,610390; 0,727273] | 0,616234 ± 0,029637 [0,558442; 0,662338] | 0,659091 ± 0,036944 [0,584416; 0,714286] | **0,904** | **0,967** |
| 60 | 96 | 0,661458 ± 0,044516 [0,593750; 0,770833] | 0,637500 ± 0,036179 [0,572917; 0,729167] | 0,643750 ± 0,030529 [0,604167; 0,718750] | **0,964** | **0,973** |

Em contagem absoluta (`nIncidenciasMudadas`, média): `R` = 27,30 / 40,25 / 52,50 / 63,50;
`F` = 24,75 / 37,45 / 47,45 / 61,20; `M` = 26,95 / 38,95 / 50,75 / 61,80.

**Alvo `100·` incidências** (só n ∈ {30,60}): `R` = 0,637209 / 0,694792; `F` = 0,582558 /
0,625521; `M` = 0,612791 / 0,653646.

**Leitura contra o critério declarado ANTES de rodar, por célula.** O briefing fixou: `F` com
`fracIncidenciasMudadas` **da mesma ordem** que a de `R` (≥ ½ dela) ⟹ a cadeia explora.
**Medido: 0,904 a 0,964 em 4/4 escalas — quase o dobro do limiar.** O braço de alerta
(`< ¼`) **não** foi acionado em nenhuma célula. **Mais de 57 % das incidências de `B(n)` são
posicionalmente diferentes na realização típica do `F`** (fração 0,576–0,638). A hipótese de que
a faixa do `F` seja uma vizinhança do próprio `B(n)` **está descartada por este eixo, com
número.**

### 4.2 Drift de mistura: `20·` contra `100·`, mesma família de seeds

**Definição exata (§43):** `driftDelta_k = deltaTriagemMedio_k(100·) − deltaTriagemMedio_k(20·)`
— uma **diferença**, não razão. `driftDeltaEmErrosPadrao_k` é essa diferença dividida pelo
**erro-padrão da média do braço `20·`** (`erroPadraoMediaTriagem_k = deltaTriagemStd_k / √20`).
Apresentação reusada da `N-002` item 1.

| ensemble | n | k | `deltaTriagemMedio_k(20·)` | `deltaTriagemMedio_k(100·)` | **`driftDelta_k`** | erro-padrão da média (20·) | **`driftDeltaEmErrosPadrao_k`** | `tcgDentroDaFaixa_k` 20·/100· |
|---|---:|---:|---:|---:|---:|---:|---:|:---:|
| `R` | 30 | 3 | 0,883333 | 0,867517 | **−0,015815** | 0,004780 | **−3,309** | false / false |
| `R` | 30 | 4 | 0,669531 | 0,642031 | **−0,027501** | 0,012016 | **−2,289** | false / false |
| `R` | 30 | 5 | 0,423412 | 0,394524 | −0,028888 | 0,018174 | −1,590 | false / false |
| `R` | 60 | 3 | 0,873149 | 0,871881 | −0,001268 | 0,005015 | −0,253 | false / false |
| `R` | 60 | 4 | 0,654827 | 0,654319 | −0,000509 | 0,012368 | −0,041 | false / false |
| `R` | 60 | 5 | 0,421054 | 0,422638 | +0,001584 | 0,017242 | +0,092 | false / false |
| **`F`** | 30 | 3 | 0,941686 | 0,934236 | **−0,007450** | 0,002729 | **−2,730** | true / true |
| **`F`** | 30 | 4 | 0,829543 | 0,812149 | **−0,017394** | 0,006575 | **−2,645** | true / true |
| **`F`** | 30 | 5 | 0,679700 | 0,654115 | **−0,025585** | 0,010278 | **−2,489** | true / true |
| `F` | 60 | 3 | 0,929781 | 0,924368 | −0,005412 | 0,003464 | −1,563 | true / true |
| `F` | 60 | 4 | 0,809748 | 0,795306 | −0,014442 | 0,007377 | −1,958 | true / true |
| **`F`** | 60 | 5 | 0,665172 | 0,641203 | **−0,023968** | 0,010080 | **−2,378** | true / true |
| `M` | 30 | 3 | 0,917272 | 0,921975 | +0,004703 | 0,003978 | +1,182 | **false / true** |
| `M` | 30 | 4 | 0,771925 | 0,782948 | +0,011022 | 0,008881 | +1,241 | false / false |
| `M` | 30 | 5 | 0,593572 | 0,608679 | +0,015107 | 0,012840 | +1,177 | false / false |
| `M` | 60 | 3 | 0,914561 | 0,915068 | +0,000506 | 0,003999 | +0,127 | true / true |
| `M` | 60 | 4 | 0,772745 | 0,775273 | +0,002528 | 0,008318 | +0,304 | true / true |
| `M` | 60 | 5 | 0,608013 | 0,613240 | +0,005227 | 0,011111 | +0,470 | false / false |

**A LEITURA, contra o critério pré-declarado, e ela é MISTA — logo é por célula e NÃO se agrega
(LT-010).**

**(1) O braço de alerta do briefing DISPAROU para o `F`, e escrevo em negrito porque foi o que
ele pediu: o `driftDelta_k` do `F` é monotônico em `k` nas DUAS escalas medidas (n=30:
−0,00745 → −0,01739 → −0,02559; n=60: −0,00541 → −0,01444 → −0,02397) e ultrapassa 2
erros-padrão da média em 4 das 6 células. Portanto a leitura da escada do `B-006` NÃO está livre
de sub-mistura residual, e o "dentro em 12/12" da `N-005` não pode ser tratado como um número
convergido em cadeia.** Este desfecho **não** é falha da tarefa — é o achado que o item 1 existia
para produzir.

**(2) O sinal do drift é o que importa, e ele é adverso à leitura da `N-005`.** Para o `F`, o
`driftDelta_k` é **negativo em 6/6 células**: alongar a cadeia **afasta** a média do ensemble do
`delta_k(TCG_n)`, que está **acima** dela. Ou seja, parte do "dentro" a `20·` vem de a faixa
ainda estar perto do ponto de partida. **O `zTriagem_k` do `F` sobe em 6/6 células** ao passar
para `100·`: n=30 (0,845 → 1,074; 1,007 → 1,187; 1,145 → 1,288) e n=60 (0,826 → 1,168;
0,960 → 1,346; 1,115 → 1,550).

**(3) O que salva a leitura BINÁRIA, e só a binária:** `tcgDentroDaFaixa_k` do `F` é
**inalterado em 6/6 células** entre os dois alvos — `true` nos dois. E `tcgDentroDaFaixa_k` do
`R` é **inalterado em 6/6** — `false` nos dois. **A conclusão binária da escada sobrevive a uma
cadeia 5× mais longa; o valor numérico de `δ_k` não está convergido.** São duas afirmações
diferentes e escrevo as duas.

**(4) O `R` está convergido em n=60 e não está em n=30 — por célula, sem agregar.** Em n=60 o
drift do `R` é **−0,253 / −0,041 / +0,092** erros-padrão (k=3/4/5): abaixo de **um** erro-padrão
em 3/3. Em n=30 é **−3,309 / −2,289 / −1,590**: acima de 2 em 2/3. **Não ajusto nada a isto e
não infiro tendência em `n`** — são duas escalas (LT-007).

**(5) O `M` é o mais bem misturado dos três por esta métrica**, com |drift| **abaixo de 1,25
erros-padrão em 6/6 células** e abaixo de **0,5** nas 3 células de n=60. Uma única célula muda de
lado (n=30, k=3: `false` → `true`) — **e ela está declarada aqui e repetida na §5.3, porque é a
célula que mais fragiliza a leitura do item 2.**

---

## 5. ITEM 2 — ENSEMBLE `M`: universais e densidade casados, SEM viabilidade de produto

### 5.1 O PORTÃO DE COMPARABILIDADE — emitido ANTES de qualquer leitura de `δ`

`TCG_n` e `M` na mesma tabela, exatamente como a `N-005` §3.1 fez para `R` (alvo `20·`):

| n | objeto | `m` | `densidade` | `grauMedio` | `grauMin` | `grauMax` | `cvGraus` | `nUniversais` | `cvOmega` | `radicalMaximo` |
|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 30 | `TCG_30` | 277 | 0,6368 | 18,47 | 7 | 29 | 0,389127 | **5** | 0,436788 | **30** |
| 30 | `M` | 276,1 ± 1,4 | 0,6348 ± 0,0032 | 18,41 | 7 | 29 | 0,369517 ± 0,010 | **5,00 [5; 5]** | 0,436788 | **385** |
| 40 | `TCG_40` | 489 | 0,6269 | 24,45 | 9 | 39 | 0,384339 | **5** | 0,399430 | **39** |
| 40 | `M` | 489,3 ± 1,3 | 0,6272 ± 0,0017 | 24,46 | 9 | 39 | 0,371677 ± 0,008 | **5,00 [5; 5]** | 0,399430 | **2 431** |
| 50 | `TCG_50` | 773 | 0,6310 | 30,92 | 11 | 49 | 0,389188 | **7** | 0,398131 | **47** |
| 50 | `M` | 766,5 ± 2,7 | 0,6258 ± 0,0022 | 30,66 | 11 | 49 | 0,372375 ± 0,007 | **7,00 [7; 7]** | 0,398131 | **3 289** |
| 60 | `TCG_60` | 1 101 | 0,6220 | 36,70 | 13 | 59 | 0,393753 | **8** | 0,385104 | **59** |
| 60 | `M` | 1 089,0 ± 4,7 | 0,6152 ± 0,0027 | 36,30 | 13 | 59 | 0,381692 ± 0,006 | **8,00 [8; 8]** | 0,385104 | **3 857** |

**`desvioRelDensidade`** (`|densidadeMediaEnsemble − densidade(TCG)| / densidade(TCG)`, uma
razão adimensional, expressa em pontos relativos): **0,307 % / 0,051 % / 0,834 % / 1,094 %** em
n=30/40/50/60. **Todos abaixo do limiar de 5 % do briefing** ⟹
`comparacaoConfundidaComDensidade = false` em **4/4**. **A comparação do `M` NÃO está confundida
com densidade.**

**`cvOmega` do `M` é igual ao do `TCG_n` em todas as casas** nas 4 escalas — consequência direta
do `GT4` (a margem de linha `ω(i)` é preservada vértice a vértice) e conferência cruzada barata.

### 5.2 As quatro coisas que o `F` restaurava, agora lado a lado — este é o núcleo da nota

**TAMANHOS DE EFEITO LADO A LADO, no MESMO conjunto de pontos** (as 4 escalas, alvo `20·`, mesmo
null, mesmo caminho de código, mesma referência `TCG_n`):

| o que o ensemble restaura | quantidade medida | `R` | **`M`** | `F` | `TCG_n` |
|---|---|---|---|---|---|
| **(i) viabilidade de produto** | `radicalMaximoEnsemble` (n=30/40/50/60) | 1 001 / 1 495 / 8 897 / 10 387 | **385 / 2 431 / 3 289 / 3 857** | **30 / 39 / 47 / 59** | 30 / 39 / 47 / 59 |
| | `produtoViavelOK` (realizações) | não medido como PASS | **1/120** | **80/80** | por construção |
| **(ii) `nUniversais`** | mín, máx sobre as realizações | 2,15–2,75 (mín 1, máx 5) | **exato, mín = máx = 5/5/7/8, 80/80** | **exato, 80/80** | 5 / 5 / 7 / 8 |
| **(iii) densidade** | `desvioRelDensidade` (relativo) | 2,004 / 1,053 / 2,859 / 2,339 % | **0,307 / 0,051 / 0,834 / 1,094 %** | **0,722 / 0,286 / 0,065 / 0,191 %** | 0 |
| **(iv) `cvGraus`** | desvio relativo `|cv(ens) − cv(TCG)|/cv(TCG)` | 8,802 / 8,214 / 10,297 / 8,728 % | **5,039 / 3,295 / 4,320 / 3,063 %** | **2,190 / 2,601 / 2,558 / 1,784 %** | 0 |

**Lido linha a linha, e é o que o briefing pediu que fosse lido antes de qualquer `δ`:**

- **(i) está desconfundido de verdade.** O `M` **não** restaura a viabilidade: `radicalMaximo` é
  de **6,5 a 65 vezes** o `radicalMaximoTCG`, e `produtoViavelOK` é `true` em apenas 1 de 120
  realizações. O `M` **não** colapsou sobre o `F`.
- **(ii) está casado exatamente**, como o construtor garante e o portão mede: mín = máx em
  120/120.
- **(iii) está casado**, e num ponto **melhor que o `F` em duas das quatro escalas** (n=30 e
  n=40) e pior nas outras duas (n=50 e n=60). Faixa do `M` (0,051–1,094 % relativos) contra a do
  `F` (0,065–0,722 %) — **a mesma ordem de grandeza**, e ambas **muito** abaixo do `R`.
- **(iv) NÃO está casado.** O `cvGraus` do `M` fica em **3,063–5,039 % relativos**, contra
  **1,784–2,601 %** do `F`. **O `M` é intermediário nesse eixo — cobre cerca de metade do
  caminho entre `R` e `F`.** Esta é a ressalva que o briefing mandou carregar até o fim, e ela
  se materializou.

### 5.3 Os números da triagem — por célula, nunca agregados (LT-010)

Baseline pré-registrado (razão pela **média** do null), alvo `20·`, `k = 3`:

| n | `deltaTriagemMedio_3` | `deltaTriagemStd_3` | `deltaTriagemMin_3` / `Max_3` | erro-padrão da média | **`deltaTcgReferencia_3`** | **`zTriagem_3`** | **`tcgDentroDaFaixa_3`** |
|---:|---:|---:|---|---:|---:|---:|:---:|
| 30 | 0,917272 | 0,017789 | 0,882456 / 0,937396 | 0,003978 | 0,951993 | **+1,952** | **false** |
| 40 | 0,915689 | 0,012411 | 0,889906 / 0,936010 | 0,002775 | 0,938305 | **+1,822** | **false** |
| 50 | 0,916415 | 0,012817 | 0,885034 / 0,931442 | 0,002866 | 0,946975 | **+2,384** | **false** |
| 60 | 0,914561 | 0,017883 | 0,881984 / 0,949507 | 0,003999 | 0,942581 | **+1,567** | **true** |

`k = 4`:

| n | `deltaTriagemMedio_4` | `deltaTriagemStd_4` | `deltaTriagemMin_4` / `Max_4` | erro-padrão da média | **`deltaTcgReferencia_4`** | **`zTriagem_4`** | **`tcgDentroDaFaixa_4`** |
|---:|---:|---:|---|---:|---:|---:|:---:|
| 30 | 0,771925 | 0,039716 | 0,692217 / 0,816844 | 0,008881 | 0,859167 | **+2,197** | **false** |
| 40 | 0,764432 | 0,028402 | 0,702187 / 0,811926 | 0,006351 | 0,828043 | **+2,240** | **false** |
| 50 | 0,772251 | 0,029941 | 0,702932 / 0,812659 | 0,006695 | 0,851253 | **+2,639** | **false** |
| 60 | 0,772745 | 0,037200 | 0,702098 / 0,847915 | 0,008318 | 0,841421 | **+1,846** | **true** |

`k = 5`:

| n | `deltaTriagemMedio_5` | `deltaTriagemStd_5` | `deltaTriagemMin_5` / `Max_5` | erro-padrão da média | **`deltaTcgReferencia_5`** | **`zTriagem_5`** | **`tcgDentroDaFaixa_5`** |
|---:|---:|---:|---|---:|---:|---:|:---:|
| 30 | 0,593572 | 0,057424 | 0,477843 / 0,660663 | 0,012840 | 0,732312 | **+2,416** | **false** |
| 40 | 0,580402 | 0,040902 | 0,487808 / 0,648647 | 0,009147 | 0,689034 | **+2,656** | **false** |
| 50 | 0,601124 | 0,044667 | 0,505963 / 0,668817 | 0,009988 | 0,728896 | **+2,861** | **false** |
| 60 | 0,608013 | 0,049691 | 0,511904 / 0,708903 | 0,011111 | 0,715430 | **+2,162** | **false** |

**Contagem, dita por extenso e sem agregar `k`:** `tcgDentroDaFaixa_k = false` em **10 das 12
células**; `true` em **2** (n=60, k=3 e k=4). `|zTriagem_k| > 2` em **8 das 12**. **Sinal
positivo em 12/12** — o `TCG_n` está **acima** da média do ensemble em toda célula, sem exceção.

**Célula mais forte:** n=50, k=5 (`+2,861 σ`). **Células mais fracas, nomeadas:** n=60, k=3
(`+1,567 σ`, dentro) e n=60, k=4 (`+1,846 σ`, dentro) — as duas exceções à leitura "fora", e as
duas na **maior** escala. **Não ajusto nada a isso e não infiro tendência em `n`** (LT-007 — são
4 pontos). Registro apenas que **as duas exceções estão na mesma escala**, o que é informação
para quem for pré-registrar a próxima pergunta.

### 5.4 A ESCADA COMPLETA, no mesmo conjunto de pontos — `R` × `M` × `F`

**Esta é a tabela que o `B-007` existe para produzir.** Mesmas 12 células, mesma referência
`TCG_n`, mesmo null, alvo `20·`. `zTriagem_k` (positivo = `TCG_n` acima da média do ensemble):

| n | k | **`z(R)`** | **`z(M)`** | **`z(F)`** | ordem | `dentro(R)` | `dentro(M)` | `dentro(F)` |
|---:|---:|---:|---:|---:|---|:---:|:---:|:---:|
| 30 | 3 | +3,212 | +1,952 | +0,845 | R > M > F | false | **false** | true |
| 30 | 4 | +3,529 | +2,197 | +1,007 | R > M > F | false | **false** | true |
| 30 | 5 | +3,801 | +2,416 | +1,145 | R > M > F | false | **false** | true |
| 40 | 3 | +2,159 | +1,822 | +1,257 | R > M > F | false | **false** | true |
| 40 | 4 | +2,496 | +2,240 | +1,408 | R > M > F | false | **false** | true |
| 40 | 5 | +3,004 | +2,656 | +1,539 | R > M > F | false | **false** | true |
| 50 | 3 | +3,102 | +2,384 | +1,286 | R > M > F | false | **false** | true |
| 50 | 4 | +3,560 | +2,639 | +1,388 | R > M > F | false | **false** | true |
| 50 | 5 | +4,295 | +2,861 | +1,476 | R > M > F | false | **false** | true |
| 60 | 3 | +3,096 | +1,567 | +0,826 | R > M > F | false | **true** | true |
| 60 | 4 | +3,373 | +1,846 | +0,960 | R > M > F | false | **true** | true |
| 60 | 5 | +3,818 | +2,162 | +1,115 | R > M > F | false | **false** | true |

**`z(R) > z(M) > z(F)` em 12/12 células, sem uma única inversão.** Isto é o que a `LT-015` pede
e que a `N-005` não podia oferecer: **a variável nomeada como mecanismo ORDENA o efeito**, e não
é um contraste de dois pontos. O `M` é, em toda célula, um degrau **intermediário** — mais perto
do `R` que do `F` em 12/12 quando medido pela posição relativa `(z(M) − z(F)) / (z(R) − z(F))`,
que fica em **0,44 a 0,74**.

**A leitura, contra a tabela pré-declarada do briefing, e ela é a linha "fora" COM a ressalva
ativada:**

> **Casar `nUniversais` exatamente e a densidade a ≤ 1,094 % relativos NÃO fecha a faixa.** Em
> 10/12 células o `TCG_n` continua fora do ensemble `M`, com `|z| > 2` em 8/12 e sinal
> consistente em 12/12. **A frase da `N-005` — "o resíduo é a viabilidade de produto" — ganha a
> parte da atribuição que lhe faltava contra (ii) e (iii): não é `nUniversais`, e não é
> densidade.**
>
> **MAS a atribuição é PARCIAL no eixo (iv), e isto é medida, não cautela.** O `M` deixa o
> `cvGraus` a **3,063–5,039 % relativos** do `TCG_n`, contra **1,784–2,601 %** do `F` —
> aproximadamente **metade do caminho**. Logo o "fora" do `M` **não distingue (i) de (iv)**: o
> que o `M` não restaura é *ao mesmo tempo* a viabilidade de produto **e** metade da estrutura
> fina de graus. **Escrevo "desconfundi (ii) e (iii), não desconfundi (iv)" em vez de uma frase
> limpa que a revisão adversarial derrubaria.**
>
> **E as duas células "dentro" (n=60, k=3 e k=4) são declaradas por célula, não diluídas
> (LT-010).** Na maior escala medida, a leitura do `M` coincide com a do `F` em 2 de 3 ordens.

**Continua PROIBIDO chamar o resíduo de "aritmética" sem qualificador, e eu não chamo.** A
proibição do `B-006` não expirou com este briefing, e nada nesta nota a afrouxa.

---

## 6. Sensibilidade `LT-011` / LOG item 13 — a leitura binária sobrevive à troca de baseline

`null_kMedian`, `delta_kMediana` e `assimetriaNull_k` emitidos **ao lado**, como sensibilidade
declarada. **O baseline pré-registrado continua sendo `delta_k` pela MÉDIA e não mudou.**
(`B007-sensibilidade-mediana.js`, que **não faz medição nova** — lê o checkpoint e recalcula a
razão.)

**`tcgDentroDaFaixa_k` sob mediana concorda com o baseline em 53/54 células; discorda em 1/54.**
A única discordância é `M`, n=60, **alvo `100·`**, k=4 (`true` pela média, `false` pela mediana) —
uma célula do braço longo, e ela está nomeada aqui em vez de escondida. **Nas 12 células do
baseline do item 2 (alvo `20·`), a concordância é 12/12.**

`assimetriaNull_k` (média por célula) fica em **[−0,3250; +0,0198]** nas 54 células — assimetria
**desprezível**, o que confirma no `M` o que a `N-003` já tinha medido para o null de swap. As
razões pela mediana diferem das razões pela média na **4ª–5ª casa decimal** (exemplo: `M` n=50
k=5, 0,601124 pela média contra 0,601162 pela mediana). **O viés que a `LT-011` alerta não está
presente neste null**, e isto é medida, não hábito.

---

## 7. Levantamento bibliográfico `L-005` (item 3 — custo zero de computação)

**Instrução ao diretor: transcrever esta seção inteira para `pesquisa/direcoes.md`, seção
"Levantamentos bibliográficos", entrada `L-005`.** Marcação como a `L-004` fez: **[LIDO]** =
abstract e enunciado do teorema lidos na fonte; **[FICHA]** = ficha bibliográfica conferida,
conteúdo integral **não** lido. Ausência também se registra (**§17 — não achar não prova
originalidade**).

### (a) A restrição quebra a irredutibilidade da cadeia? — **Resposta: pode quebrar, e NÃO há garantia para o caso do `F`/`M`. Isto é uma limitação do `B-006` E deste briefing, escrita como tal.**

**O que está estabelecido, e é o ponto de partida correto.** A irredutibilidade do switch/swap
chain no espaço de matrizes 0-1 com as **duas** margens fixas **e sem restrição adicional** é
consequência do teorema do intercâmbio de **Ryser (1957)** — dois 0-1 com as mesmas margens estão
ligados por intercâmbios 2×2. Isto é padrão e é citado como tal na literatura de switch chains
(Besag–Clifford para matrizes 0-1; Diaconis–Sturmfels para tabelas de contingência). **[FICHA]**

**O que acontece sob restrição, e é o que interessa aqui.**

1. **Zeros estruturais quebram, em geral.** *"We demonstrate that values of zero in the weight
   matrix, i.e. structural zeros, are generally problematic for swapping algorithms, except when
   they have special monotonic structure."* — **Godard & Pananjady (?), "Non-Uniform Sampling of
   Fixed Margin Binary Matrices", arXiv:2007.15043** (autoria conferida só pela página do
   arXiv). **[LIDO — abstract]**. Ou seja: sob zero estrutural a cadeia **pode** ficar
   redutível, e a exceção conhecida é a estrutura **monotônica**.
2. **Limites superiores POSITIVOS nas células não quebram.** **Rapallo & Yoshida, "Markov bases
   and subbases for bounded contingency tables", *Annals of the Institute of Statistical
   Mathematics*, submetido 29/mai/2009** (arXiv:0905.4841): *"if these bounds on cells are
   positive, i.e., they are not structural zeros, the set of basic moves of all 2×2 minors
   connects all tables with given margins."* **[LIDO — abstract e enunciado]**
3. **E a caracterização para zeros estruturais estava EM ABERTO nesse mesmo artigo.** O artigo
   **encerra com o problema em aberto**: *"we want to find the necessary and sufficient condition
   on the set of structural zeros so that the set of basic moves of all 2×2 minors connects all
   incomplete contingency tables with given margins."* **[LIDO]**. Há tratamento parcial
   (Aoki–Takemura 2005, base de Markov mínima única para tabelas I×J com zeros estruturais;
   Rapallo 2006, *J. Symbolic Computation*, bases de Markov para tabelas incompletas). **[FICHA]**
4. **Sequência de graus restrita por arestas proibidas.** **Erdős, Kiss, Miklós & Soukup,
   "Constructing, sampling and counting graphical realizations of restricted degree sequences",
   2013 (arXiv:1301.7523; PLOS ONE 2015)**: resolvem o problema **completamente** apenas quando
   as arestas proibidas formam um grafo bipartido que é a união de um 1-fator e uma estrela —
   isto é, um caso **muito** restrito. **[LIDO — abstract]**

**A conclusão que tenho de escrever, e ela vale contra este lab:** as restrições do `F`
(`∏ primos ≤ n`) e do `M` (`nUniversais` fixo) **não são zeros estruturais nem limites de
célula**. Elas restringem **quais PADRÕES DE LINHA são admissíveis** — um vértice pode carregar
`{2,3}` mas não `{29,23}` no `F` — e essa classe **não é coberta por nenhum dos resultados
acima**, nem pelo positivo (limites positivos por célula) nem pelo negativo (zeros estruturais).
**Registro a ausência (§17): não encontrei tratamento publicado de conectividade do swap
bipartido sob restrição de padrão de linha.**

**Portanto, e isto é uma limitação do método, não um defeito de execução: nem o `B-006` nem o
`B-007` podem prometer que `F` e `M` amostram o CONJUNTO restrito. Eles amostram uma componente
alcançável a partir de `B(n)` por trocas admissíveis. A palavra "ensemble" nas duas notas é maior
que o medido, e a `N-005` e esta nota devem ser lidas com essa correção.** O que **posso** dizer
por medida é mais fraco e está na §4.1: a cadeia se **desloca** muito (fração 0,576–0,638 das
incidências de `B(n)` mudam no `F`), o que **exclui** o caso degenerado de a componente ser uma
vizinhança pontual de `B(n)` — mas **não é prova de conectividade**, e não a apresento como tal.

### (b) Existe modelo publicado de sistema de conjuntos aleatório com margens fixas MAIS restrição multiplicativa/de tamanho? — **Resposta: não encontrei. Ausência registrada (§17).**

O que existe, e que **não** é o `F`:

- **Modelos de configuração para hipergrafos** fixam **grau dos nós e tamanho das hiperarestas**
  simultaneamente: Ghoshal et al. (2009, tripartido/3-uniforme) e **Chodrow (2020)** para o caso
  não-uniforme. **[FICHA]** No `B(n)`, o "tamanho da linha" é `ω(i)` e **já está fixo pela margem
  de linha** — logo esses modelos correspondem ao ensemble `R`, não ao `F`.
- **β-model para hipergrafos com sequência de graus dada** (Stasi et al., 2014); no caso
  bipartido o β-model equivale ao **modelo de Rasch**. **[FICHA]** É modelo **canônico** (graus
  em média), não microcanônico, e não tem restrição multiplicativa.
- **Zeros estruturais / arestas proibidas** (§(a)): restringem **células**, não padrões de linha.
- **Contagem de subgrafos em grafos aleatórios densos com graus especificados** — Isaev, McKay et
  al., *"Subgraph counts for dense random graphs with specified degrees"*, **Combinatorics,
  Probability and Computing** (arXiv:1801.09813), e a extensão **"Subgraphs in Random Graphs with
  Specified Degrees and Forbidden Edges"** (arXiv:2510.24276). **[FICHA]** **Estes são
  potencialmente o teto do DENOMINADOR do lab** — ver (c).

**Nenhum ensemble publicado é o `F`.** Isso **não** é originalidade (§17): é mais provável que
ninguém tenha tido motivo para definir esse ensemble do que que ele seja novo e valioso.

### (c) O resíduo de 2ª ordem já é literatura? — **Resposta: o NUMERADOR do `δ_k` do lab É literatura, com fórmula fechada exata. Isto BAIXA o teto e tem de ser dito com todas as letras.**

**A `L-004` (d) fixou a 1ª ordem em Erdős–Kac (1940).** A pergunta que sobrava era se o resíduo
de 2ª ordem já está quantificado. Resposta em três partes:

1. **O `N_k(TCG_n)` — a contagem de `K_k` no grafo de coprimalidade, que é o NUMERADOR de
   `δ_k` — tem assintótica publicada e fechada.** É o número de `k`-uplas **duas a duas
   coprimas** em `[1,n]`, e a densidade é o produto de Euler
   `A_k = ∏_p (1 − 1/p)^{k−1} (1 + (k−1)/p)`: **L. Tóth, "The probability that k positive
   integers are pairwise relatively prime", *The Fibonacci Quarterly* 40(1), 2002, pp. 13–18.**
   **[LIDO — enunciado]**. **Isto NÃO é achado deste lab e já estava citado no PRÓPRIO código do
   lab** (`codigo/exp03_euler_product_dk.js`, linhas 8 e 11, com a fórmula e a referência
   explícitas desde antes deste ciclo) — registro para que nenhum ciclo futuro o "redescubra".
   **Além disso, `A_k` já incorpora TODAS as correlações entre os eventos `p | N` dentro de cada
   primo** (o fator `(1−1/p)^{k−1}(1+(k−1)/p)` é exatamente a probabilidade de que `p` divida no
   máximo um dos `k` inteiros); a única aproximação é a independência **entre** primos, que é a
   heurística CRT.
2. **Consequência direta, e é a mais importante desta seção: o resíduo que a `N-005` e esta nota
   medem NÃO pode viver no numerador.** `δ_k = N_k / ⟨N_k(null)⟩`, e `N_k` é literatura. **Logo
   o resíduo mede uma diferença entre o `TCG_n` e os ensembles no DENOMINADOR** — isto é, na
   contagem de cliques do **null de swap grau-preservado** aplicado a cada grafo. E é
   precisamente aí que a literatura de Isaev–McKay (item (b)) pode ter o resultado: **contagem
   assintótica de subgrafos em grafos densos aleatórios com sequência de graus dada.** **Não li
   o artigo e não sei se a faixa de densidade (ρ ≈ 0,62) e a heterogeneidade (`cvGraus` ≈ 0,39)
   do `TCG_n` caem nas hipóteses dele.** **É a checagem de teto mais barata e mais perigosa que
   este lab ainda não fez**, e a registro como tal.
3. **Correlações de ordem superior de `ω` e modelo de Kubilius: existe literatura, e ela é sobre
   objeto vizinho, não sobre este.** O modelo de Kubilius representa `p | N` por Bernoullis
   independentes com `P = 1/p` para `p ≤ n^{1/u}`, e é a máquina padrão da distribuição de
   funções aditivas (**Elliott, *Probabilistic Number Theory* I/II, Grundlehren 239/240**;
   **Kubilius, *Probabilistic Methods in the Theory of Numbers*, 1964). [FICHA]** Há trabalho
   recente sobre a distribuição **conjunta** — teorema de Erdős–Kac **bivariado** para
   `(ω(n), ω(n+a))` e correlações da função de Möbius (arXiv:1612.09544). **[FICHA]** **Mas
   nenhum deles dá contagem de clique do grafo de disjunção**, que é o observável deste lab.
4. **Sobre o grafo de coprimalidade especificamente: existe literatura, e é EXTREMAL, não de
   contagem.** Erdős (1962) introduziu o objeto; **Erdős, Sárközy & Szemerédi, "Complete
   tripartite subgraphs in the coprime graph of integers", *Discrete Mathematics* (1998)**;
   *"On cycles in the coprime graph of integers"*, *Electronic Journal of Combinatorics* 4(2)
   (1997); **Berkove & Brilleslyper, "Subgraphs of coprime graphs on sets of consecutive
   integers", *INTEGERS* 22 (2022), #A47**. **[FICHA]** Estes resultados são sobre **existência**
   de subgrafos acima de limiares de densidade do subconjunto, **não** sobre o número esperado de
   `K_k` nem sobre razão contra null. **Ausência registrada (§17): não encontrei resultado
   publicado que compare a contagem de cliques do grafo de coprimalidade contra um null de
   sequência de graus.**

**Teto de recompensa desta linha, atualizado ao fim deste ciclo e mais baixo que no anterior:**
(1) a 1ª ordem é Erdős–Kac (`L-004` d); (2) **o numerador é Tóth 2002, com produto de Euler
fechado** — e já estava no código do lab; (3) o método (swap bipartido de margens fixas) é padrão
com irredutibilidade por Ryser, **e sob restrição nem sequer isso** (§(a)); (4) **o que resta é o
denominador**, e ele tem candidato a literatura (Isaev–McKay) **não conferido**. **Nenhum número
deste briefing é candidato a "método novo" e nenhum é candidato a achado de 1ª ordem.**

---

## 8. TESTE NULO DE TRIAGEM — dito com todas as letras

**A pergunta da `LT-012`, na forma que o briefing exige que seja respondida: a estatística separa
o objeto real de um aleatório de mesma estrutura de primeira ordem?**

**A resposta depende de QUAL primeira ordem, e é por isso que a escada existe. Por ensemble, nas
mesmas 12 células:**

| ensemble | o que absorve (a "primeira ordem" dele) | `tcgDentroDaFaixa_k = false` | `|zTriagem_k|` | **a estatística separa?** |
|---|---|---:|---|---|
| `R` | as duas margens de `B(n)`, exatas e posicionais | **12/12** | +2,159 a +4,295 | **SIM** |
| **`M`** | `R` + `nUniversais` exato + densidade a ≤ 1,094 % rel. (mas `cvGraus` só até 3,1–5,0 % rel.) | **10/12** | +1,567 a +2,861 | **SIM em 10 células, NÃO em 2 (n=60, k=3 e k=4)** |
| `F` | `R` + viabilidade de produto (e, junto, `nUniversais`, densidade e `cvGraus`) | **0/12** | 0,826 a 1,539 | **NÃO — em 12/12 células** |

**E digo a parte desconfortável com todas as letras, porque é a que a revisão adversarial vai
procurar: contra o ensemble `F`, a estatística `δ_k` NÃO separa o `TCG_n` de um sistema de
conjuntos genérico com a mesma incidência mais viabilidade de produto. Em 12 de 12 células o
`TCG_n` é um valor típico do que esse ensemble produz — e isso continua verdade quando a cadeia
roda 5× mais tempo (6/6 células do braço `100·`).** O que este ciclo acrescenta é **onde** essa
indistinguibilidade não vem: **não** vem de casar `nUniversais` e **não** vem de casar densidade,
porque o `M` casa os dois e continua separando em 10/12.

**E digo a segunda parte desconfortável: o "SIM" do `M` é medido a 20· incidências, e o braço
longo do mesmo ensemble muda uma célula de lado (n=30, k=3).** A leitura é por célula.

---

## 9. Estrutura vs ruído — explícito, por célula

### 9.1 O que parece estrutura

1. **A ordem `z(R) > z(M) > z(F)` em 12/12 células, sem inversão.** Três ensembles encaixados
   (`F ⊂ M`? não — `F` e `M` são restrições **diferentes** do mesmo `R`), medidos com o mesmo
   null e a mesma referência, produzem um ordenamento **estrito** em toda célula. É o requisito
   da `LT-015` — a variável nomeada como mecanismo **ordena** o efeito — satisfeito pela primeira
   vez nesta linha. **A probabilidade de 12/12 concordarem por acaso, se a ordem fosse aleatória,
   é 1/6¹² — mas NÃO trato isso como p-valor**: as 12 células não são independentes (compartilham
   a referência `TCG_n` e o null por escala) e o cálculo seria enganoso. Registro a concordância
   como **contagem**, não como teste.
2. **`nUniversais` como invariante determinístico de coluna.** O `M` casa `nUniversais`
   exatamente, mín = máx, em 120/120 realizações, e o contador incremental bate com a contagem no
   grafo em 120/120. Não é probabilístico e não foi tratado como tal (LOG item 4).
3. **A separação do `R` sobrevive ao braço longo em 6/6 células** — `tcgDentroDaFaixa_k = false`
   nos dois alvos, e em n=60 o `R` está numericamente convergido (drift < 0,26 erros-padrão em
   3/3).
4. **`cvOmega` idêntico ao do `TCG_n` em todas as casas, nos três ensembles, nas 4 escalas.**
   Consequência do `GT4`, e conferência cruzada de que a margem de linha não escorregou.

### 9.2 O que parece ruído, transiente, ou já explicado

1. **A assimetria do null.** `assimetriaNull_k` ∈ [−0,325; +0,020] nas 54 células, e as razões
   pela mediana diferem das pela média na 4ª–5ª casa. **O viés da `LT-011` não está presente
   aqui** — 53/54 células concordam na leitura binária. Já era o esperado desde a `N-003`.
2. **O drift do `R` em n=30.** −3,309 erros-padrão em k=3 é grande, mas a **leitura binária não
   muda** (false nos dois alvos) e em n=60 o mesmo ensemble está convergido. **Duas escalas não
   fazem tendência** (LT-007) e não afirmo nenhuma.
3. **A célula única que discorda sob mediana** (`M`, n=60, alvo `100·`, k=4). Uma em 54, no braço
   que não é o baseline. Nomeada, não escondida, não usada.
4. **`sigmaRelPorSeed_k` do `M`** (ruído do null **dentro** de uma realização): k=4 → 1,432 % /
   1,119 % / 0,890 % / 0,727 % relativos; k=5 → 3,165 % / 2,504 % / 1,961 % / 1,572 %. Decresce
   com a escala, como nos ciclos anteriores. É ruído do null, não do objeto.

### 9.3 Limitação que muda o peso do item 2, e ela é minha, não do briefing

**O `M` não é o degrau puro que a leitura ideal exigiria.** Ele desconfunde (ii) e (iii) do (i),
mas deixa (iv) `cvGraus` a meio caminho — **3,063 a 5,039 % relativos**, contra 1,784–2,601 % do
`F` e 8,214–10,297 % do `R`. **Portanto o "fora em 10/12" do `M` é compatível com DUAS
explicações que este ciclo não separa:** (α) o resíduo é a viabilidade de produto; (β) o resíduo
é a metade da estrutura fina de graus que o `M` não restaurou. **Não escolho entre elas, e o
briefing me proibiu de escolher sem medir.**

**E a limitação de método da §7(a) é maior que essa:** sem garantia de irredutibilidade sob
restrição de padrão de linha, tanto o `F` quanto o `M` amostram **uma componente alcançável a
partir de `B(n)`**, não o conjunto restrito. **Isso afeta a `N-005` retroativamente** e afeta
esta nota. O deslocamento medido (§4.1) exclui o pior caso, mas não substitui um teorema.

---

## 10. ESTIMATIVA DE ALAVANCA FUTURA — por extrapolação, sem tocar faixa limpa

**Declaração antes do número (LT-007): o que segue é aritmética de DOIS pontos no eixo do ALVO DE
MISTURA (`20·` e `100·` incidências), que não é nenhum dos eixos proibidos (`k`, `n`, densidade,
`cvGraus`). NÃO é ajuste de curva, NÃO é lei, e a única coisa que autoriza é dimensionar o custo
da próxima medição.**

**A alavanca está no braço longo do `F`, e ela é barata.** O `zTriagem_k` do `F` cresce
monotonicamente com o comprimento da cadeia em **6/6 células**. Entre `20·` e `100·` (um fator 5):

| célula | `z(20·)` | `z(100·)` | Δz por fator 5 | fatores de 5 até `|z| = 2` | alvo implicado |
|---|---:|---:|---:|---:|---:|
| `F` n=60 k=5 | 1,115 | 1,550 | +0,435 | ~1,0 | **~500·** |
| `F` n=60 k=4 | 0,960 | 1,346 | +0,386 | ~1,7 | **~2 000·** |
| `F` n=60 k=3 | 0,826 | 1,168 | +0,342 | ~2,4 | **~7 000·** |
| `F` n=30 k=5 | 1,145 | 1,288 | +0,143 | ~5,0 | fora de alcance razoável |

**A pergunta que isso torna respondível, e o custo dela.** Se o `F` sair da faixa a `500·`
incidências em n=60, k=5, então o "dentro em 12/12" da `N-005` **era** sub-mistura e a escada
inteira do `B-006` muda de leitura. Se ele **continuar dentro** a `2 500·`, a leitura da `N-005`
fica muito mais firme do que está hoje. **Custo medido, não estimado:** a célula `F` n=60 no alvo
`100·` custou **26,1 s** contra **18,3 s** no alvo `20·` — **fator 1,43 de tempo para 5× de
cadeia**, porque o gargalo são as 420 contagens de clique, não a cadeia. Extrapolando pelo mesmo
mecanismo, **`F` + `M` + `R` em n ∈ {30,60} a `500·` e `2 500·` custa da ordem de 5–10 minutos de
parede**, nas **mesmas escalas já contaminadas**, **zero faixa limpa**, **zero seed novo** (a
família `5003 + 7919·j` já está fixada e é a mesma).

**Segunda alavanca, de custo ZERO de computação e provavelmente maior: conferir Isaev–McKay
(§7c-2) contra a faixa do `TCG_n`.** Se a contagem assintótica de subgrafos em grafos densos com
graus dados cobrir ρ ≈ 0,62 e `cvGraus` ≈ 0,39, **o denominador de `δ_k` também é literatura** e
o teto desta linha cai para perto de zero. **É a checagem mais barata e a mais perigosa que
resta**, e recomendo que preceda qualquer nova computação.

**Terceira alavanca, mais cara e NÃO recomendada agora: um ensemble `M2` que case o `cvGraus`
sem restringir o produto**, para fechar o eixo (iv) que este ciclo deixou aberto. Não sei
construí-lo sem arrastar a viabilidade junto — e a `LT-016` diz exatamente que uma restrição
nova arrasta várias. **Registro como pergunta, não como plano.**

---

## 11. As quatro fraquezas que o briefing levantou contra si mesmo — respondidas

**Fraqueza 1 — "o item 2 pode não desconfundir nada, e o motivo seria mecânico".** O diretor
previu que casar `nUniversais` por rejeição talvez arrastasse densidade e `cvGraus` junto.
**Arrastou a densidade (para dentro da faixa do `F`) e NÃO arrastou o `cvGraus` (só metade do
caminho).** Foi exatamente o cenário de meia-resposta que ele disse preferir a uma resposta
inteira não medida, e a nota o escreve por extenso na §5.2 e §9.3. **O portão emitiu os quatro
números antes de qualquer `δ`**, como mandado.

**Fraqueza 2 — "o item 1 pode derrubar o ciclo anterior inteiro".** **Derrubou parcialmente, e
está em negrito na §4.2.** A cadeia do `F` **não** está sub-misturada no eixo do deslocamento
(0,904–0,964 do `R`) **mas está com drift monotônico acima de 2 erros-padrão em 4/6 células, no
sentido que afasta o ensemble do `TCG_n`.** O "dentro em 12/12" da `N-005` sobrevive como
**leitura binária** a uma cadeia 5× mais longa, e **não** sobrevive como número convergido.
Descobrir isso custou **170,9 s**, como o diretor previu.

**Fraqueza 3 — "a restrição pode quebrar a irredutibilidade da cadeia, e nem o `B-006` nem eu
tínhamos notado".** **Confirmada como limitação real e sem solução na literatura para este caso.**
§7(a): resultado positivo existe para limites de célula **positivos** (Rapallo–Yoshida); zeros
estruturais são **problemáticos** salvo estrutura monotônica; e a caracterização geral estava
**em aberto**. A restrição do `F`/`M` é de **padrão de linha**, uma classe que **não achei
tratada**. **A palavra "ensemble" na `N-005` e nesta nota é maior que o medido, e isso está
escrito.**

**Fraqueza 4 — "nenhum desfecho deste briefing escreve proposta".** Correto e cumprido. O único
desfecho que destravaria a `IPR-P-002` seria `R` fora **e** `F` fora, e ele **não** ocorreu — o
`F` está dentro em 12/12 no baseline e em 6/6 no braço longo. **Não escrevo proposta, não rodo
veredito, não promovo nada.**

---

## 12. O que é validação de literatura vs razão nova deste lab

**Validação numérica de coisa já publicada (Artigo 5.3) — NÃO é achado deste lab:**

- a irredutibilidade do swap bipartido **sem** restrição (Ryser 1957);
- o acordo de 1ª ordem entre `TCG_n` e sistema de conjuntos de mesmas margens (Erdős–Kac 1940,
  via `L-004` d);
- **a contagem `N_k(TCG_n)` — produto de Euler `A_k` de Tóth (2002), já citado no próprio código
  do lab** (`codigo/exp03_euler_product_dk.js`);
- a técnica de swap bipartido de margens fixas (Besag–Clifford; Diaconis–Sturmfels).

**Razão nova deste lab (medida aqui pela primeira vez), e nenhuma delas é promovida:**

- que o `TCG_n` fica **fora** da faixa de um ensemble que casa `nUniversais` **exatamente** e a
  densidade a ≤ 1,094 % relativos, em **10/12** células;
- que `z(R) > z(M) > z(F)` em **12/12** células — a ordenação que a `LT-015` exige;
- que a cadeia do `F` **se desloca** (0,904–0,964 da do `R`) **mas ainda tem drift monotônico**
  acima de 2 erros-padrão em 4/6 células.

**Nada disso vai para o `brain`. Nada disso é proposta. Nada disso é veredito.**

---

## 13. Lições transferíveis exercidas nesta nota

- **LT-002:** o nulo absorve toda a estrutura óbvia (as duas margens de `B(n)`, posicionais); o
  resíduo é o que se mede. `M` adiciona um invariante e o resíduo **encolhe mas não some**.
- **LT-006:** todos os nomes de métrica foram conferidos **no código-fonte**
  (`B006-triagem-incidencia.js`) antes de usados, e os novos são os **exatos** da lista do
  briefing. **Correção de rastreabilidade registrada:** o briefing cita
  `B006-triagem-incidencia.js` como se estivesse em `codigo/`; ele está em
  `pesquisa/lab/scratch/`, e as linhas citadas (132, 261, 383, etc.) **bateram** com o arquivo
  real.
- **LT-009:** checkpoint gravado ao fim de **cada (item, ensemble, escala, alvo)** em
  `B007-parcial.json`. **Foi o que permitiu escrever esta nota depois de uma parada técnica do
  executor** — a lição pagou por si mesma neste ciclo.
- **LT-010:** cada número declara **em que `k` e em que escala** foi medido. Não agrego célula de
  `k` diferente em número nenhum, nem no resumo do topo.
- **LT-011 / LOG item 13:** mediana e assimetria emitidas **ao lado**, baseline pela média
  **inalterado**; 53/54 células concordam, e a discordante está nomeada.
- **LT-012:** a triagem põe o ensemble genérico no lugar do objeto real — e a §8 responde a
  pergunta da lição para os três ensembles, inclusive a resposta negativa do `F`.
- **LT-013:** a célula de controle foi **construída** (o `M` é construção, não recorte) e
  **verificada antes** de medir o observável: portão com 4 números, `GT5` com duas condições,
  contraprova `produtoViavelOK = true` em só 1/120.
- **LT-014:** os critérios de PASS estão escritos por extenso (3 variáveis por `k` no `GT2`,
  4 condições por escala no `GT3`), e a disciplina do null foi conferida **por realização contra o
  próprio alvo daquela realização**, não contra o alvo da realização 0.
- **LT-015:** é a lição que este ciclo satisfez — `z(R) > z(M) > z(F)` em 12/12 **ordena** o
  efeito, em vez de contrastar dois pontos.
- **LT-016:** é a lição que originou o briefing. Antes de rodar, o portão do `M` listou as quatro
  quantidades de 1ª ordem que a restrição nova podia arrastar; **arrastou duas (densidade e,
  parcialmente, `cvGraus`) e isso está declarado**, não descoberto depois.

**Conflito com o `LOG_PESQUISA.md` ("O que NÃO fazer", itens 1–17): nenhum.** Os itens 15, 16 e
17 **encomendam** exatamente esta medição; o item 16 nomeia o `B-007` como sua resolução e o item
17 nomeia os itens 1 e 3(a). Nenhuma retratação (`R-01`..`R-13`) toca estes claims.

---

## 14. Recomendação

**Explorar mais (novo briefing).** **Não rodo veredito, não promovo nada, não tiro conclusão
estratégica e não escrevo proposta.**

**Por que não "descartar":** o `M` produziu o contraste que a `N-005` não tinha — `z(R) > z(M) >
z(F)` em 12/12 e "fora" em 10/12 — e isso é informação real sobre **onde** o resíduo não está.

**Por que não "propor":** três razões, e cada uma sozinha bastaria. (1) O `F` continua **dentro
em 12/12** no baseline e em **6/6** no braço longo — a condição que destravaria a `IPR-P-002`
(`R` fora **e** `F` fora) **não** ocorreu. (2) A atribuição está **parcial no eixo `cvGraus`**
(§5.2, §9.3). (3) O teto de recompensa caiu de novo: o **numerador** de `δ_k` é Tóth 2002 e já
estava no código do lab, e o **denominador** tem candidato a literatura não conferido (§7c).

**Se o diretor quiser pré-registrar uma pergunta, a que eu pré-registraria é esta — e é UMA, na
ordem em que o custo manda:**

> **Pergunta 0 (custo ZERO de computação, e deve vir antes de qualquer outra):** a assintótica de
> contagem de subgrafos em grafos densos aleatórios com sequência de graus dada (Isaev–McKay,
> *CPC*, arXiv:1801.09813) cobre a faixa `ρ ≈ 0,62`, `cvGraus ≈ 0,39`, `k = 3,4,5` do `TCG_n`?
> **Se cobrir, o denominador de `δ_k` também é literatura e esta linha inteira perde o teto** —
> e é melhor descobrir isso lendo um abstract do que gastando outro ciclo.
>
> **Pergunta 1 (só se a 0 der "não cobre"; custo 5–10 min, zero faixa limpa, seeds já fixados):**
> **o `tcgDentroDaFaixa_k` do ensemble `F` sobrevive a um alvo de `500·` e `2 500·` incidências
> em n ∈ {30, 60}, para k = 3, 4, 5?** Critério de leitura **declarado antes de rodar**:
> `tcgDentroDaFaixa_k = true` em 6/6 células a `2 500·` ⟹ o "dentro" do `F` **não** é
> sub-mistura e a leitura da `N-005` fica firme; qualquer célula virando `false` ⟹ **o "dentro"
> era sub-mistura** e a escada do `B-006` tem de ser reescrita. Emitir `driftDelta_k` entre
> alvos consecutivos e **parar** de alongar quando |drift| < 1 erro-padrão da média em 3/3
> ordens.

**O que eu recomendo NÃO fazer, com base no que esta nota mediu:**

- **Não** ler "o `M` ficou fora" como "o resíduo é a viabilidade de produto, agora atribuída".
  O eixo `cvGraus` está a meio caminho e a atribuição é **parcial** (§5.2).
- **Não** usar a palavra "ensemble" para `F` ou `M` sem a ressalva de irredutibilidade da §7(a).
- **Não** construir um `M2` que case `cvGraus` antes de responder a Pergunta 0 — seria mais um
  ciclo de computação correta sob um teto possivelmente já fechado pela literatura.
- **Não** chamar nada disto de "aritmética" sem qualificador. A proibição segue ativa por medida.

---

## Desfecho

**ARQUIVADA em 2026-08-03.** Esta nota permaneceu aberta como base da decisao
terminal da linha `delta_k` e foi absorvida pelo desfecho C da `N-008`: no alvo
de mistura convergido, `delta_k` nao separa o `TCG_n` do componente `F`. Os
resultados numericos desta nota permanecem evidencia exploratoria; a atribuicao
causal e a rota para `IPR-P-002` foram encerradas, sem promocao.
