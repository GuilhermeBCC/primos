---
id: IPR-N-004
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
> - **origem legada:** `obsidian/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-004-calibracao-do-zero-e-celula-do-D001-por-construcao.md`
> - **digest da origem:** `c22da698ca4b1fa7…`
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
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: B005-celula-por-construcao.js, B004-heterogeneidade-vs-exclusao.js, verificar-loop.js

---
# N-004. O zero de `δ` está no lugar, e a célula do `D-001` — preenchida por construção — tem déficit sem heterogeneidade nenhuma

Briefing de origem: B-005 (`pesquisa/lab/briefings/B-005-celula-por-construcao-e-calibracao-do-zero.md`)
Executada em: 2026-07-29
Validade: 3 ciclos (Artigo 6.4 — depois disso, virar proposta ou arquivar)

Script gerador (único) de **todos** os números computacionais desta nota:
`pesquisa/lab/scratch/B005-celula-por-construcao.js`
Saída bruta / checkpoint: `pesquisa/lab/scratch/B005-parcial.json`
Log de console: `pesquisa/lab/scratch/B005-run.log`
Levantamento bibliográfico (item 2), por extenso: `pesquisa/direcoes.md`, seção
"Levantamentos bibliográficos", entrada **L-003**.

Execução: node v22.20.0; **52,8 s de parede** (teto do briefing: 90 min — usado **1,0 %**
do teto de tempo). Os **5 itens do B-005 foram executados, na ordem normativa** (1 → 2 → 3 →
4 → 5, com o item 2 sem computação). **Zero escalas puladas.** Nenhum teto (parede,
`1e9` operações de palavra por escala, 600 s por escala) foi encostado: o máximo de
`wordOpsEstimadas` efetivamente rodado foi **6,972·10⁷** (item 1, n=60) contra o teto de
`1,0·10⁹`, e o máximo de tempo por escala foi **20,5 s** contra o gatilho de 600 s.
**Nenhuma faixa proibida foi tocada.** Nenhum corte de orçamento foi aplicado.

> **Três resultados, e os dois primeiros mudam o quadro em direções opostas.**
> 1. **(item 1, calibração do zero)** `⟨δ_k⟩` de uma realização do null medida contra um
>    null fresco fica a **≤ 1,00 erro-padrão da média** de 1, em **12/12 células**
>    (4 escalas × k=3,4,5). **O zero da estatística está no lugar. Nenhum `δ_k` já
>    reportado pelo lab precisa de correção.**
> 2. **(item 3, a célula do `D-001` por construção)** `K(P,2)` passa o portão com
>    `cvGraus = 0` **exato** e `grauRegularOK = true` em 4/4 escalas, e tem
>    **`δ_k < 1` com separação de 17,7 a 51,9 σ de uma realização** em k=3 e k=4 (e 15,4
>    a 44,7 σ em k=5, onde legível). **Resposta binária: SIM, há déficit sem
>    heterogeneidade nenhuma.** A magnitude **não** é comparável à do `TCG_n` e não a comparo.
> 3. **(item 5)** `N₅(COMP[61,122]) = 336 > 0` e `maiorKComN_kPositivo = 5`. **A predição
>    pré-registrada bateu**, no ponto de transição previsto pela aritmética.

---

## 1. Ground truth (§30 / Artigo 4.3) — rodado ANTES de qualquer número novo

| item | o que foi conferido | resultado |
|---|---|---|
| **GT1** | `countK3K4K5Bitset` (cópia **literal** de `B004-heterogeneidade-vs-exclusao.js` linha 102) contra `K_10` (**120** / **210** / **252**) e `K_12` (**220** / **495** / **792**) | **PASSOU** — 6/6 exatos |
| **GT2** | reprodução **bit-exata** de `delta3`, `delta4`, `delta5` (mais `N3`,`N4`,`N5`,`null3Mean`,`null4Mean`,`null5Mean`) contra `pesquisa/lab/scratch/B004-parcial.json`, em **TCG n=60** e **COMP n=60** | **PASSOU — bit-exato** em 6/6 razões |
| **GT3** | construtor de Kneser por **três caminhos independentes** (Petersen / regularidade exata / oráculo fechado) | **PASSOU** — `gt3KneserOK = true` |
| **GT4** | `grausIdenticosAoTCG` em todas as escalas do item 1 (bloqueia **só** o item 1) | **PASSOU** — `true` em 4/4 escalas, nas 20 realizações de cada |

**GT2 lado a lado** (14 casas; igualdade exata também nas contagens absolutas):

| família | escala | `delta3` repro / B-004 | `delta4` repro / B-004 | `delta5` repro / B-004 |
|---|---:|---:|---:|---:|
| `TCG` | n=60 | 0,94258107965713 / 0,94258107965713 | 0,84142143120268 / 0,84142143120268 | 0,71543035648424 / 0,71543035648424 |
| `COMP[n,2n]` | n=60 | 0,62243326488706 / 0,62243326488706 | 0,18740239458615 / 0,18740239458615 | 0,00000000000000 / 0,00000000000000 |

`reproduzB004_delta3 = reproduzB004_delta4 = reproduzB004_delta5 = true` nas duas escalas.
**Ressalva de asserção, LT-014, dita explicitamente:** o critério de PASS do GT2 compara
**cinco** variáveis por k — `delta_k` (tolerância 1e−12), `N_k` (igualdade inteira exata) e
`null_kMean` (tolerância 1e−9) —, não só o rótulo `delta_k`. Para `COMP n=60`, onde
`delta5 = 0` dos dois lados, o critério é `N5 == 0` **e** `null5Mean` idêntico, ou seja o
zero é conferido no numerador **e** no denominador, e não passa por vacuidade.
Isso garante que `swapNull`, os seeds `1009 + 7919·i`, o offset `escala·104729` e o alvo
`20·m` aceitos continuam **inalterados**.

**GT3, os três caminhos, com os números:**

1. **`K(5,2)` é o grafo de Petersen** — medido: `|V| = 10`, `|E| = 15`, grau ∈ [3, 3],
   `N3 = 0`. **`petersenOK = true`.**
2. **Regularidade exata** — em **todas** as 7 escalas dos itens 3 e 4, `grauMin = grauMax =
   C(P−r, r)` e `cvGraus = 0` exatamente. **`grauRegularOK = true` em 7/7.**
3. **Oráculo fechado** `N_k = P!/((P−rk)!·(r!)^k·k!)` (zero quando `rk > P`), conferido
   contra o contador por bitset em **todas** as 7 escalas × k = 3,4,5: **21/21 exatos**,
   `formulaMatchingN3 = formulaMatchingN4 = formulaMatchingN5 = true`,
   **`formulaMatchingOK = true`**. Os valores de conferência à mão do briefing bateram
   todos: `N₃(K(9,2)) = 1260`, `N₄(K(9,2)) = 945`, `N₅(K(9,2)) = 0`, `N₅(K(10,2)) = 945`,
   `N₅(K(12,2)) = 62 370`.

**§44 — o gate não dispara, e digo por quê.** A fórmula do GT3-iii é **identidade
combinatória** (número de famílias de `k` `r`-conjuntos dois a dois disjuntos em `[P]`), não
fórmula empírica sobre quantidade aritmética, e não há ajuste de parâmetro nenhum. O
briefing já declarava isso; a `L-003` (pergunta a) confirma na literatura que a
identificação clique ↔ conjuntos disjuntos é a definição do objeto, não um achado.

**GT4** — `grausIdenticosAoTCG = true` em n = 30, 40, 50 e 60, em cada uma das 20
realizações de cada escala (comparação **vértice a vértice** da sequência de graus da
realização contra a do `TCG_n`, não só do multiconjunto). Nenhuma escala do item 1 foi
bloqueada. Além disso, `minAccepted4 = targetAccepted4` em **todas** as medições com null de
swap desta nota (80 do item 1 = 4 escalas × 20 realizações, 4 do item 3, 3 do item 4, 1 do
item 5, 2 do GT2): nenhuma cadeia ficou aquém do alvo de `20·m` aceitos.

---

## 2. ITEM 1 — CALIBRAÇÃO DO ZERO: `δ_k` devolve 1 quando não há sinal?

**Resposta: SIM, em 12/12 células. O zero da estatística está no lugar.**

**Papéis, nomeados com as palavras que a `LD-005` exige:** o **grafo REAL** é uma
**realização do null de swap grau-preservado do `TCG_n`**; o **null** é um **swap
grau-preservado fresco** sobre esse grafo real. `familiaReal: "swapNullRealizacao"`,
`nullEnsemble: "swap"`.

**Famílias de seeds, e por que não colidem.** A realização (grafo real) usa
`3001 + 7919·j`, j = 0..19, mais offset `escala·104729`; o null usa
`1009 + 7919·i`, i = 0..19, mais o mesmo offset. A diferença `3001 − 1009 = 1992` é
constante e não é múltiplo de 7919, logo **nenhum seed do grafo real coincide com um seed
do null**. O protocolo do null é o **pré-registrado, inalterado**: alvo `20·m` aceitos,
20 seeds, offset `escala·104729`. `nRealizacoes = 20`.

`deltaCalibMedio_k` / `deltaCalibStd_k` são **média e desvio amostral sobre as 20
realizações**; `min`/`max` são sobre as mesmas 20. "epm" = erro-padrão da média
(`deltaCalibStd_k/√20`); `desvioEmErrosPadrao_k = (deltaCalibMedio_k − 1)/epm` — quantidade
**adimensional**, com sinal.

| n | m | k | **`deltaCalibMedio_k`** | `deltaCalibStd_k` | min / max | erro-padrão da média | **`desvioEmErrosPadrao_k`** | `\|⟨δ⟩−1\|` em σ de **uma** realização |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 30 | 277 | 3 | **1,000129** | 0,004546 | 0,991122 / 1,008796 | 0,001016 | **+0,127** | 0,03 σ |
| 30 | 277 | 4 | **1,000577** | 0,015896 | 0,970119 / 1,032509 | 0,003554 | **+0,162** | 0,04 σ |
| 30 | 277 | 5 | **1,001813** | 0,036154 | 0,935153 / 1,078075 | 0,008084 | **+0,224** | 0,05 σ |
| 40 | 489 | 3 | **1,000854** | 0,003827 | 0,996685 / 1,009222 | 0,000856 | **+0,998** | 0,22 σ |
| 40 | 489 | 4 | **1,002877** | 0,013237 | 0,987545 / 1,034717 | 0,002960 | **+0,972** | 0,22 σ |
| 40 | 489 | 5 | **1,006356** | 0,029706 | 0,970814 / 1,082123 | 0,006642 | **+0,957** | 0,21 σ |
| 50 | 773 | 3 | **1,000252** | 0,001714 | 0,997617 / 1,003727 | 0,000383 | **+0,657** | 0,15 σ |
| 50 | 773 | 4 | **1,000961** | 0,005692 | 0,992474 / 1,014446 | 0,001273 | **+0,755** | 0,17 σ |
| 50 | 773 | 5 | **1,002284** | 0,012577 | 0,983716 / 1,035008 | 0,002812 | **+0,812** | 0,18 σ |
| 60 | 1 101 | 3 | **1,000356** | 0,001920 | 0,996517 / 1,003110 | 0,000429 | **+0,830** | 0,19 σ |
| 60 | 1 101 | 4 | **1,000789** | 0,006215 | 0,988969 / 1,010180 | 0,001390 | **+0,568** | 0,13 σ |
| 60 | 1 101 | 5 | **1,001106** | 0,013108 | 0,977342 / 1,023009 | 0,002931 | **+0,377** | 0,08 σ |

Sensibilidade declarada ao lado (LT-011 / LOG item 13) — mediana do null e assimetria,
médias sobre as 20 realizações:

| n | `delta3Mediana` | `delta4Mediana` | `delta5Mediana` | `assimetriaNull3` | `assimetriaNull4` | `assimetriaNull5` |
|---:|---:|---:|---:|---:|---:|---:|
| 30 | 0,999908 | 0,999714 | 0,999734 | −0,253 | −0,216 | −0,153 |
| 40 | 1,000673 | 1,002385 | 1,005902 | −0,317 | −0,260 | −0,216 |
| 50 | 1,000260 | 1,001188 | 1,003163 | +0,084 | +0,105 | +0,125 |
| 60 | 1,000499 | 1,000994 | 1,001253 | +0,196 | +0,208 | +0,213 |

A mediana difere da média na **4ª casa decimal** e concorda em sinal em 11/12 células
(a exceção é n=30, onde as duas ficam a menos de 3·10⁻⁴ de 1 e o sinal é irrelevante nessa
resolução). **O baseline continua a média; a mediana é sensibilidade e concorda.**

### Leitura, contra o critério declarado ANTES de rodar

O briefing declarou dois desfechos. **Ocorreu o primeiro, em todas as células:**

- **`⟨δ_k⟩` a menos de 1 erro-padrão da média de 1** → o máximo de `|desvioEmErrosPadrao_k|`
  em 12 células é **0,998** (n=40, k=3). **12/12 dentro de 1 erro-padrão da média.**
- **`⟨δ_k⟩` afastado por mais de 2 erros-padrão com sinal consistente** → **não ocorreu em
  nenhuma célula.**

> **O zero de `δ_k` está no lugar, nas escalas e com o número de seeds que este lab usa.
> Nenhum `δ_k` já reportado pelo lab precisa de deslocamento corretivo.** O sinal do desvio
> é **positivo** em 12/12 (viés de no máximo `+6,4·10⁻³` em `⟨δ₅⟩`, n=40), mas ele é
> estatisticamente indistinguível de zero no protocolo pré-registrado, e vai na direção
> **oposta** à do déficit — corrigi-lo, se algum dia for medido com mais realizações,
> **aumentaria** os déficits reportados, não os reduziria. **Escrevo o número e não o
> interpreto** (o briefing proíbe interpretar, propor correção ou alterar baseline).

**Observação de escala, declarada como observação e não como decisão.** O mesmo `TCG_n`
medido contra o mesmo null (B-004, `nullEnsemble: "swap"`) dá `δ₄` = 0,859167 / 0,828043 /
0,851253 / 0,841421 em n = 30/40/50/60. A distância entre `deltaCalibMedio_4` e esse
`δ₄(TCG)`, medida em **σ de uma realização da calibração**, é **8,9 / 13,2 / 26,3 / 25,6**;
em k=3, **10,6 / 16,3 / 31,1 / 30,1**; em k=5, **7,5 / 10,7 / 21,7 / 21,8**. Isto é uma
razão entre dois números medidos, **não** é ajuste de curva (LT-007) e **não** é evidência
nova de aritmética: só diz que o déficit do `TCG_n` é muito maior que a dispersão do zero.

---

## 3. ITEM 3 — A CÉLULA DO `D-001`, PREENCHIDA POR CONSTRUÇÃO: `K(P,2)` (item de maior valor)

### 3.1 O PORTÃO — medido ANTES de qualquer contagem de clique

`cvGraus` = σ **amostral** (denominador n−1) da sequência de graus dividida pela média —
**adimensional**. `grauTeorico = C(P−2, 2)`. `densidade` = `m / C(|V|,2)` — **fração**,
adimensional. `omegaTeorico = ⌊P/2⌋`, **declarado antes de rodar** e confirmado como
resultado publicado pela `L-003` (pergunta a).

| `familiaReal` | `kneserP` | `kneserR` | \|V\| | m | `grauMedio` | `grauMin` | `grauMax` | `grauTeorico` | **`cvGraus`** | `nUniversais` | `densidade` | **`grauRegularOK`** | `omegaTeorico` |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|:---:|---:|
| `kneser` | 9 | 2 | 36 | 378 | 21,00 | 21 | 21 | 21 | **0** | 0 | 0,6000 | **true** | **4** |
| `kneser` | 10 | 2 | 45 | 630 | 28,00 | 28 | 28 | 28 | **0** | 0 | 0,6364 | **true** | 5 |
| `kneser` | 11 | 2 | 55 | 990 | 36,00 | 36 | 36 | 36 | **0** | 0 | 0,6667 | **true** | 5 |
| `kneser` | 12 | 2 | 66 | 1 485 | 45,00 | 45 | 45 | 45 | **0** | 0 | 0,6923 | **true** | 6 |

> **PORTÃO APROVADO em 4/4 escalas: `cvGraus = 0` EXATO e `grauRegularOK = true`.**
> É a primeira família deste lab que passa o portão que `INT[n,2n]` e `COMP[n,2n]`
> reprovaram em 8/8 células (`N-003` §2.2), e ela passa **por construção**, não por sorte:
> `K(P,r)` é vértice-transitivo. `nUniversais = 0` em 4/4 — não há vértice de grau `|V|−1`,
> logo nada a tratar por peeling e **nada tratado probabilisticamente** (LOG item 4).
> A densidade 0,600–0,692 está casada com a do `TCG_n` (0,622–0,637), e `P = 10`
> (ρ = 0,6364, |V| = 45) é a escala melhor casada.

### 3.2 Os `δ_k` — e a degenerescência que foi declarada antes, não descoberta depois

**Degenerescência pré-declarada:** em `P = 9`, `omegaTeorico = 4` ⟹ **`N₅ = 0` e `delta5` é
DEGENERADO — excluído da leitura**, exatamente como a `N-003` fez com `COMP` e a `N-002` com
`P_29`. Medido: `N₅(K(9,2)) = 0` e `maiorKComN_kPositivo = 4`. **k=5 só é lido em `P ≥ 10`.**

`N_k` = **contagens absolutas**; `null_kMean` = **média** sobre as 20 seeds do null de swap;
`delta_k = N_k/null_kMean` = **razão adimensional** (baseline pré-registrado);
`delta_kMediana = N_k/null_kMedian` = **sensibilidade declarada ao lado**.

| `kneserP` | `N3` | `⟨N₃(null)⟩` ± σ | **`delta3`** | `N4` | `⟨N₄(null)⟩` ± σ | min / max | **`delta4`** | `N5` | `⟨N₅(null)⟩` ± σ | min / max | **`delta5`** |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 9 | 1 260 | 1 451,50 ± 10,79 | **0,868038** | 945 | 2 136,10 ± 65,97 | 2 005 / 2 270 | **0,442405** | 0 ⚠ | 1 184,00 ± 95,94 | 1 004 / 1 375 | **0** ⚠ |
| 10 | 3 150 | 3 505,40 ± 14,97 | **0,898614** | 4 725 | 8 305,30 ± 164,21 | 7 938 / 8 520 | **0,568917** | 945 | 8 457,10 ± 488,03 | 7 386 / 9 126 | **0,111740** |
| 11 | 6 930 | 7 553,75 ± 16,24 | **0,917419** | 17 325 | 26 617,10 ± 259,10 | 26 049 / 27 090 | **0,650897** | 10 395 | 44 594,10 ± 1 235,92 | 41 872 / 46 891 | **0,233103** |
| 12 | 13 860 | 14 861,90 ± 19,47 | **0,932589** | 51 975 | 72 714,25 ± 399,42 | 71 884 / 73 246 | **0,714784** | 62 370 | 180 905,20 ± 2 653,80 | 175 077 / 184 329 | **0,344766** |

⚠ `delta5(K(9,2)) = 0` é **DEGENERADO** (`omegaTeorico = 4`) e está **excluído de toda
leitura**. O null **tem** `K₅` (⟨N₅(null)⟩ = 1 184,0), o que só torna a razão enganosa se
lida como déficit.

Sensibilidade declarada (LT-011 / LOG item 13):

| `kneserP` | `null3Median` | `delta3Mediana` | `null4Median` | `delta4Mediana` | `null5Median` | `delta5Mediana` | `assimetriaNull3` | `assimetriaNull4` | `assimetriaNull5` |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 9 | 1 451,5 | 0,868068 | 2 136,0 | 0,442416 | 1 187,0 | 0 ⚠ | +0,203 | +0,165 | +0,001 |
| 10 | 3 507,0 | 0,898204 | 8 320,0 | 0,567909 | 8 519,5 | 0,110922 | −0,314 | −0,399 | −0,412 |
| 11 | 7 553,0 | 0,917516 | 26 591,0 | 0,651536 | 44 397,5 | 0,234135 | −0,071 | −0,022 | +0,051 |
| 12 | 14 865,0 | 0,932392 | 72 759,0 | 0,714345 | 181 206,0 | 0,344194 | −0,311 | −0,381 | −0,452 |

A assimetria do null fica em **[−0,452; +0,203]** e `delta_kMediana` difere de `delta_k` na
**3ª–4ª casa decimal**, mesma direção. **Baseline continua a média.**

### 3.3 Leitura, contra o critério declarado ANTES de rodar — e a restrição obrigatória

O briefing declarou dois desfechos. **Ocorreu o segundo:**

- **`δ_k ≈ 1` (Explicação A confirmada)?** **NÃO.** Nem em k=3, nem em k=4, nem em k=5.
- **`δ_k < 1` com separação clara (Explicação B viável)?** **SIM**, em 11/11 células
  legíveis (4 escalas × k=3,4 mais 3 escalas em k=5), com separação medida em σ de **uma**
  realização do null (§6): **17,7 a 51,4 σ em k=3**, **18,1 a 51,9 σ em k=4**, **15,4 a
  44,7 σ em k=5**.

> **Entregável binário deste item, dito com todas as letras:**
> **HÁ déficit sem heterogeneidade nenhuma.** Um grafo **exatamente regular**
> (`cvGraus = 0`, `nUniversais = 0`) com exclusão dura tem `δ_k < 1`, em k = 3, 4 e 5, com
> separação de dezenas de σ, na mesma faixa de densidade do `TCG_n`.
> **O sinal é o mesmo do `TCG_n`: déficit, não excesso.**

**RESTRIÇÃO DE LEITURA, obrigatória, cumprida (LT-010 e o próprio B-005 §item 3).**
A **magnitude** de `δ_k(K(P,2))` **NÃO** é comparável à do `TCG_n`, e eu **não** a comparo.
A exclusão do Kneser é muito mais dura (só `P ≤ 12` rótulos, cada vértice consome 2), e
`ω(K(P,2)) = ⌊P/2⌋ ∈ {4,5,6}` contra o `ω` muito maior de um regular aleatório de mesma
densidade — o déficit **grande** em k=5 (`δ₅` = 0,112 a 0,345) é, em boa parte, essa
degenerescência de topo. **PROIBIDO e não feito:** concluir "o déficit do TCG é X de
exclusão e Y de heterogeneidade". A decomposição exigiria um dial de força de exclusão a
densidade fixa, que este briefing não autoriza; a `L-003` (pergunta b) registra por onde
esse dial entraria na literatura (o `p` do modelo `G(n,m,p)` de random intersection graphs).

**Ordenação observada dentro da própria família, registrada como observação bruta e não como
tendência ajustada** (LT-007 — são 4 pontos e **não ajustei nada**): `1 − δ_k` **decresce**
com `P` em k=3 (0,1320 → 0,1014 → 0,0826 → 0,0674), em k=4 (0,5576 → 0,4311 → 0,3491 →
0,2852) e em k=5 (0,8883 → 0,7669 → 0,6552, em `P ≥ 10`). A densidade **cresce** no mesmo
sentido (0,600 → 0,692) e `ω/|V|` **decresce**. Os dois efeitos estão confundidos nesta
família e **eu não os desconfundi**; não extraio lei nenhuma disso.

**O que este item NÃO estabelece, e digo antes que alguém leia demais.** Ele **não**
autoriza enunciar que "`δ` discrimina heterogeneidade aritmética de graus" — pelo contrário,
ele é o primeiro dado do lab que **milita contra** essa formulação sem qualificador
(LOG "O que NÃO fazer", item 12). E **não** decide a questão: mostra que a exclusão dura é
**suficiente** para produzir déficit; **não** mostra que ela seja **necessária**, nem quanto
do déficit do `TCG_n` vem de onde. **Não rodo veredito e não promovo nada.**

---

## 4. ITEM 4 — DESCONFUNDIR DENSIDADE: `K(P,3)`

### 4.1 Portão (antes de qualquer contagem) e degenerescência pré-declarada

| `familiaReal` | `kneserP` | `kneserR` | \|V\| | m | `grauMedio` | `grauMin` | `grauMax` | `grauTeorico` | **`cvGraus`** | `nUniversais` | `densidade` | **`grauRegularOK`** | `omegaTeorico` |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|:---:|---:|
| `kneser` | 10 | 3 | 120 | 2 100 | 35,00 | 35 | 35 | 35 | **0** | 0 | 0,2941 | **true** | **3** |
| `kneser` | 11 | 3 | 165 | 4 620 | 56,00 | 56 | 56 | 56 | **0** | 0 | 0,3415 | **true** | **3** |
| `kneser` | 12 | 3 | 220 | 9 240 | 84,00 | 84 | 84 | 84 | **0** | 0 | 0,3836 | **true** | **4** |

**PORTÃO APROVADO em 3/3.** **Degenerescência declarada ANTES:** `omegaTeorico` = 3, 3, 4
⟹ **`N₅ = 0` nas três escalas** e **`N₄ = 0` em `P ∈ {10, 11}`**. Medido: exatamente isso
(`maiorKComN_kPositivo` = 3, 3, 4). **Emitidos, marcados como degenerados, NÃO lidos.
O item é sobre k = 3** (e k=4 só existe em `P = 12`).

### 4.2 Os números

| `kneserP` | `densidade` | `N3` | `⟨N₃(null)⟩` ± σ | **`delta3`** | `delta3Mediana` | `assimetriaNull3` | `N4` | `⟨N₄(null)⟩` ± σ | `delta4` | `N5` | `⟨N₅(null)⟩` ± σ | `delta5` |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 10 | 0,2941 | 2 800 | 6 713,55 ± 35,44 | **0,417061** | 0,416853 | +0,188 | 0 ⚠ | 4 117,25 ± 117,48 | 0 ⚠ | 0 ⚠ | 477,80 ± 50,00 | 0 ⚠ |
| 11 | 0,3415 | 15 400 | 28 229,70 ± 62,28 | **0,545526** | 0,545538 | −0,709 | 0 ⚠ | 40 729,25 ± 388,71 | 0 ⚠ | 0 ⚠ | 14 209,90 ± 397,96 | 0 ⚠ |
| 12 | 0,3836 | 61 600 | 96 606,50 ± 121,33 | **0,637638** | 0,637750 | +0,376 | 15 400 | 276 355,25 ± 1 408,28 | **0,055725** | 0 ⚠ | 225 193,40 ± 3 049,29 | 0 ⚠ |

⚠ **DEGENERADO** (`N_k = 0` por `omegaTeorico`), emitido e **não lido**.
Separação em σ de uma realização, em k=3: **110,4 σ / 206,0 σ / 288,5 σ**.

### 4.3 A comparação que o briefing pediu — declarada como OBSERVAÇÃO, não como decisão

Par casado em densidade, **em k=3 e só em k=3** (LT-010):

| grafo real | `cvGraus` | `densidade` | \|V\| | **`δ₃`** | fonte |
|---|---:|---:|---:|---:|---|
| `K(10,3)` | **0** | 0,2941 | 120 | **0,417061** | esta nota |
| `K(11,3)` | **0** | 0,3415 | 165 | **0,545526** | esta nota |
| `K(12,3)` | **0** | 0,3836 | 220 | **0,637638** | esta nota |
| `COMP[30,60]` | 0,629277 | 0,3333 | 24 | 0,629016 | `N-003` §2.3 |
| `COMP[40,80]` | 0,632270 | 0,3312 | 31 | 0,613349 | `N-003` §2.3 |
| `COMP[50,100]` | 0,531082 | 0,3817 | 41 | 0,619023 | `N-003` §2.3 |
| `COMP[60,120]` | 0,571623 | 0,3590 | 48 | 0,622433 | `N-003` §2.3 |
| `COMP[61,122]` | 0,542428 | 0,3929 | 49 | 0,676559 | esta nota, item 5 |

> **Observação (não decisão):** o par **melhor casado em densidade** é `K(11,3)`
> (ρ = 0,3415, `δ₃` = 0,5455) contra `COMP[40,80]` (ρ = 0,3312, `δ₃` = 0,6133) e
> `COMP[60,120]` (ρ = 0,3590, `δ₃` = 0,6224). **Os dois déficits são da mesma ordem** — e o
> do Kneser, que tem `cvGraus = 0`, é o **maior** dos dois. Em `P = 12` (ρ = 0,3836) o
> Kneser dá `δ₃` = 0,6376, praticamente igual ao da `COMP[50,100]` (ρ = 0,3817, 0,6190).
> **Neste par, a heterogeneidade da `COMP` não sobra como explicação do `δ₃` dela.**

**Por que isto é observação e não decisão, com as ressalvas que o briefing exigiu:** as duas
famílias diferem também em **|V|** (120–220 contra 24–49, uma ordem de grandeza) e no
**mecanismo de exclusão** (rótulos permutáveis com multiplicidade fixa `r = 3` contra
primos-mínimos de compostos, com multiplicidade variável). **Não desconfundi tamanho.**
E `δ₄`/`δ₅` desta família são degenerados, então **nada disto se estende para k = 4 ou 5**
(LT-010).

---

## 5. ITEM 5 — `COMP[61, 122]`: o `N₅ = 0` que a `N-003` declarou e não pôde medir

**Faixa:** `n = 61`, **e somente 61**, conforme autorização explícita do B-005.
`n ∈ 62…79` **não** foi tocado; o holdout `n ∈ {80, 100, 120}` **não** foi tocado.

**Portão de graus** (a família é heterogênea, como se sabia — o portão é emitido para
registro, não para aprovar célula): `|V| = 49`, `m = 462`, `grauMedio` = 18,86,
`grauMin` = **4**, `grauMax` = 43, `cvGraus` = **0,542428**, `nUniversais` = **0**,
`densidade` = 0,3929. O construtor por fatoração foi conferido contra força bruta
independente por `gcd` de Euclides: **462 arestas pelos dois caminhos**
(`construtorConferidoPorGcd = true`).

| quantidade | valor |
|---|---:|
| `N3` | **1 361** |
| `N4` | **1 380** |
| **`N5`** | **336** |
| `maiorKComN_kPositivo` | **5** |
| `⟨N₃(null)⟩` ± σ | 2 011,70 ± 24,68 (mediana 2 002,5) |
| `⟨N₄(null)⟩` ± σ (min/max) | 5 119,10 ± 246,76 (4 777 / 5 590; mediana 5 025,0) |
| `⟨N₅(null)⟩` ± σ (min/max) | 8 390,85 ± 965,37 (7 198 / 10 442; mediana 8 096,0) |
| **`delta3`** | **0,676559** (mediana 0,679650) |
| **`delta4`** | **0,269579** (mediana 0,274627) |
| **`delta5`** | **0,040044** (mediana 0,041502) |
| `assimetriaNull3` / `4` / `5` | +0,220 / +0,493 / +0,665 |

> **A predição pré-registrada BATEU.** O briefing previu, com aritmética explícita
> (`ω(COMP[n,2n]) ≤ π(√(2n))`; em n = 61, `√122 = 11,045` ⟹ `π = 5`, limite atingível por
> `{64, 111, 115, 119, 121}` = `{2⁶, 3·37, 5·23, 7·17, 11²}`), que **`N₅ > 0`** e
> **`maiorKComN_kPositivo ≥ 5`**. Medido: `N₅ = 336` e `maiorKComN_kPositivo = 5`.
> **`predicaoBateu = true`.** A `N-003` §2.3 media `N₅ = 0` em n = 30, 40, 50, 60; **n = 61
> é o primeiro ponto em que o `K₅` existe**, como previsto pelo mecanismo aritmético.

**Não extrapolo.** É **um** ponto de transição, medido uma vez. Não ajustei nada, não
estendi para outros `n`, e **não** afirmo que `ω(COMP[n,2n]) = π(√(2n))` como igualdade
(só o limite superior é argumento; a atingibilidade foi verificada em n = 61 pela
construção explícita do briefing mais a medida `N₅ > 0`). **`delta5` deixa de ser degenerado
em n = 61** — mas ele é medido em **um** ponto e não forma série com nada.

---

## 6. Estrutura vs ruído — explícito, por escala (σ de UMA realização E erro-padrão da média)

`sigmaRelPorSeed_k = null_kStd/null_kMean` (ruído de **uma** realização do null);
`erroPadraoMediaRel_k = sigmaRelPorSeed_k/√20`. "separação" = `|δ_k − 1|` dividido pelo
primeiro. **A comparação honesta com um objeto real único é a coluna em σ, não em σ̄.**

| medição | `\|δ₃−1\|` | σ/seed k=3 | **sep. k=3** | `\|δ₄−1\|` | σ/seed k=4 | **sep. k=4** | `\|δ₅−1\|` | σ/seed k=5 | **sep. k=5** | veredito |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| `K(9,2)` | 0,131962 | 0,745 % | **17,7 σ** | 0,557595 | 3,089 % | **18,1 σ** | ⚠ degen | 8,104 % | ⚠ | estrutura (k=3,4) |
| `K(10,2)` | 0,101386 | 0,427 % | **23,7 σ** | 0,431083 | 1,977 % | **21,8 σ** | 0,888260 | 5,771 % | **15,4 σ** | estrutura |
| `K(11,2)` | 0,082581 | 0,215 % | **38,4 σ** | 0,349103 | 0,973 % | **35,9 σ** | 0,766897 | 2,772 % | **27,7 σ** | estrutura |
| `K(12,2)` | 0,067411 | 0,131 % | **51,4 σ** | 0,285216 | 0,549 % | **51,9 σ** | 0,655234 | 1,467 % | **44,7 σ** | estrutura |
| `K(10,3)` | 0,582939 | 0,528 % | **110,4 σ** | ⚠ degen | 2,853 % | ⚠ | ⚠ degen | 10,464 % | ⚠ | estrutura (só k=3) |
| `K(11,3)` | 0,454474 | 0,221 % | **206,0 σ** | ⚠ degen | 0,954 % | ⚠ | ⚠ degen | 2,801 % | ⚠ | estrutura (só k=3) |
| `K(12,3)` | 0,362362 | 0,126 % | **288,5 σ** | 0,944275 | 0,510 % | **185,3 σ** | ⚠ degen | 1,354 % | ⚠ | estrutura (k=3,4) |
| `COMP[61,122]` | 0,323441 | 1,227 % | **26,4 σ** | 0,730421 | 4,821 % | **15,2 σ** | 0,959956 | 11,506 % | **8,3 σ** | estrutura, confundida com densidade |
| **calibração** n=30 | 0,000129 | — | **0,03 σ** ✔ | 0,000577 | 1,227 % | **0,04 σ** ✔ | 0,001813 | 2,713 % | **0,05 σ** ✔ | **não separa — é o zero** |
| **calibração** n=40 | 0,000854 | — | **0,22 σ** ✔ | 0,002877 | 1,024 % | **0,22 σ** ✔ | 0,006356 | 2,257 % | **0,21 σ** ✔ | **não separa — é o zero** |
| **calibração** n=50 | 0,000252 | — | **0,15 σ** ✔ | 0,000961 | 0,702 % | **0,17 σ** ✔ | 0,002284 | 1,521 % | **0,18 σ** ✔ | **não separa — é o zero** |
| **calibração** n=60 | 0,000356 | — | **0,19 σ** ✔ | 0,000789 | 0,575 % | **0,13 σ** ✔ | 0,001106 | 1,240 % | **0,08 σ** ✔ | **não separa — é o zero** |

⚠ célula degenerada (`N_k = 0` por `omegaTeorico`), excluída da leitura.
✔ **não separar é o resultado esperado e desejado** — é o item 1 medindo o zero. Nas linhas
de calibração, "sep." é `|⟨δ_k⟩ − 1|` dividido pelo σ **entre as 20 realizações**
(`deltaCalibStd_k`), que é a escala relevante ali; nas demais linhas é o σ **entre as 20
seeds do null**.

**Escalas nomeadas onde UMA realização não separaria** (§28, como a `N-003` fez):
**as quatro escalas do item 1** — e essa é a leitura correta delas, não uma falha.
**Nenhuma escala dos itens 3, 4 e 5 fica abaixo de 8,3 σ**; a mais fraca é
`COMP[61,122]` em **k=5** (8,3 σ), e ela é a única medida em k=5 dessa família.

---

## 7. Faixas de dados tocadas (contaminadas)

Tudo abaixo fica **CONTAMINADO** para confirmação futura.

- **`K(P,2)`, `P ∈ {9, 10, 11, 12}`** — **família NOVA, contaminada agora**, item 3.
- **`K(P,3)`, `P ∈ {10, 11, 12}`** — **família NOVA, contaminada agora**, item 4.
- **`COMP[61, 122]`** — **escala NOVA, contaminada agora**, item 5. Custo deliberado e
  autorizado pelo B-005.
- **`TCG_n`, n ∈ {30, 40, 50, 60}** — item 1 (grafo base das realizações) e GT2 (n=60).
  Já contaminadas pelo B-002/B-003/B-004.
- **`COMP[n,2n]`, n = 60** — GT2. Já contaminada pelo B-004.
- **Ground truth:** `K_10`, `K_12`, `K(5,2)` (Petersen).

### NÃO tocado, deliberadamente

- **`INT`/`COMP` com n ∈ {80, 100, 120}** — o holdout. **Intacto.**
- **`INT`/`COMP` com n ∈ 62…79** — proibido pelo briefing. **Intacto.** Não precisei.
- **`TCG` com n > 60** — **intacto**.
- **Qualquer grafo de Paley** — o ramo está encerrado pela `N-003`; **nenhum item o tocou**,
  e nenhum número de Paley aparece nesta nota como resultado.
- **Regime analítico `NS_ANALYTIC` do `exp07`** — **não tocado**.
- **`codigo/`**, `hipoteses.md`, `avancos.md`, `diario.md`, `LOG_PESQUISA.md`,
  `propostas/fila.md`, `estado.md`, `_governanca/` — **não escritos**. O único arquivo
  fora de `pesquisa/lab/` que escrevi é `pesquisa/direcoes.md` (entrada `L-003`), que o
  briefing manda escrever.

### Escalas puladas, com motivo

**Nenhuma.** `state.puladas = []`. Todas as 12 escalas obrigatórias
(4 do item 1 + 4 do item 3 + 3 do item 4 + 1 do item 5) rodaram. **Nenhum corte da ordem de
corte do briefing (`P=12` do item 4 → item 4 inteiro → item 5 → `P=12` do item 3) foi
aplicado.** `wordOpsEstimadas` máximo efetivamente rodado: **6,972·10⁷** (item 1, n=60)
contra o teto de **1,0·10⁹**. Tempo máximo por escala: **20,5 s** (mesma célula) contra o
gatilho de 600 s. Parede total **52,8 s** contra o teto de 90 min.

---

## 8. O que é validação de literatura vs razão nova deste lab

**Validação numérica de coisa já publicada (Artigo 5.3) — NÃO é achado deste lab:**

- **`N_k(K(P,r)) = P!/((P−rk)!·(r!)^k·k!)`** é **identidade combinatória elementar**
  (`L-003`, pergunta a) e foi usada como **ground truth**, nunca como resultado.
- **`ω(K(P,r)) = ⌊P/r⌋`** está publicado (Merino–Mütze–Namrata, STOC 2023, citado verbatim
  na `L-003`); o `omegaTeorico` desta nota é literatura, não medida — o que eu medi foi
  `maiorKComN_kPositivo`, que a confirma em 7/7 escalas.
- **O denominador do item 3 está DENTRO da faixa de Greenhill–Isaev–McKay** (`L-003`,
  pergunta d, confirmada na fonte primária: grafo exatamente regular tem
  `δ = ‖Δ‖_∞ = 0 ≤ n^{1/2+ε}`). **Portanto nenhum número da família Kneser é candidato a
  descoberta deste lab** — é o teto de recompensa que o B-005 declarou antes de gastar o
  slot, e ele se confirmou.
- **A infraestrutura** (`countK3K4K5Bitset`, `swapNull`, `medirContraSwap`, `grausDe`,
  `estimaWordOps`) é cópia literal do `B004` e foi reconfirmada pelo GT1/GT2, não é achado.

**Razão nova deste lab (medida aqui pela primeira vez):**

1. **O estimador `δ_k` tem o zero no lugar**: `⟨δ_k⟩` de uma realização do null contra um
   null fresco fica a ≤ 1,00 erro-padrão da média de 1 em **12/12 células** (n ∈ {30,40,50,60},
   k = 3,4,5). O lab nunca tinha medido isso. *(item 1)*
2. **A célula "regular + exclusão" do `D-001` está PREENCHIDA por construção** — `K(P,2)`
   passa o portão com `cvGraus = 0` exato em 4/4 escalas, o que nenhuma família anterior
   conseguiu. *(item 3)*
3. **Exclusão dura sem heterogeneidade nenhuma PRODUZ déficit**, em k = 3, 4 e 5, com
   separação de 15,4 a 51,9 σ de uma realização. **Resposta binária: sim, com o mesmo sinal
   do `TCG_n`.** *(item 3)*
4. **No par melhor casado em densidade que o lab já teve (`K(11,3)`, ρ = 0,342, `cvGraus = 0`
   contra `COMP[n,2n]`, ρ = 0,331–0,382, `cvGraus` = 0,53–0,63), os déficits `δ₃` são da
   mesma ordem — e o do regular é o MAIOR.** *(item 4)*
5. **`N₅(COMP[61,122]) = 336 > 0` e `maiorKComN_kPositivo = 5`** — a predição pré-registrada
   do B-005 bateu no ponto de transição aritmético previsto. *(item 5)*
6. **`δ₃`, `δ₄`, `δ₅` de `COMP[61,122]`** (0,6766 / 0,2696 / 0,0400) — primeira leitura de
   k=5 nessa família em qualquer escala. *(item 5)*

---

## 9. O que parece estrutura

1. **O zero de `δ_k` é o zero mesmo.** Doze células, quatro escalas, três ordens de clique,
   desvio máximo de 1,00 erro-padrão da média. É o resultado mais barato e o de maior
   consequência do briefing, e ele **valida** a leitura de todos os `δ_k` anteriores do lab
   em vez de corrigi-la. *(item 1)*
2. **Exclusão dura, sozinha, gera déficit.** `K(P,2)` é exatamente regular, tem
   `nUniversais = 0`, densidade casada com a do `TCG_n`, e mesmo assim `δ_k < 1` em k=3,4,5
   com dezenas de σ de separação. *(item 3)*
3. **A degenerescência do topo é previsível e foi prevista.** `maiorKComN_kPositivo` bateu
   `⌊P/r⌋` em 7/7 escalas Kneser, e a transição de `N₅` da `COMP` ocorreu exatamente em
   n = 61. Duas predições aritméticas distintas, as duas confirmadas. *(itens 3, 4, 5)*
4. **`K(P,2)` é a primeira família deste lab a passar o portão de `cvGraus`.** A `N-003`
   fechou o caminho do recorte aritmético; a construção sintética abriu, e abriu na primeira
   tentativa. **A `LT-013` ("célula de controle se CONSTRÓI") pagou por si.** *(item 3)*

## 10. O que parece ruído, transiente, ou já explicado

1. **O viés positivo de `⟨δ_k⟩` na calibração é ruído.** Máximo `+6,4·10⁻³` em `⟨δ₅⟩`
   (n=40), ≤ 1,00 erro-padrão da média em 12/12 e ≤ 0,22 σ de uma realização.
   **Não o uso como número.** *(item 1)*
2. **A assimetria do null é pequena em toda esta nota** (`assimetriaNull_k` ∈ [−0,915;
   +0,665] nas 8 escalas dos itens 3/4/5, e `delta_kMediana` difere de `delta_k` na 3ª–4ª
   casa decimal — o maior desvio é `delta4` de `COMP[61,122]`, 0,269579 contra 0,274627).
   O confundidor da `N-002` continua desprezível. **Baseline continua a média.**
   *(todos os itens)*
3. **Todo `δ_k` com `N_k = 0` desta nota é DEGENERADO e está excluído da leitura:**
   `delta5(K(9,2))`; `delta4` e `delta5` de `K(10,3)` e `K(11,3)`; `delta5(K(12,3))`.
   Foram **declarados antes de rodar** e o medido confirmou o declarado.
4. **A tendência de `1 − δ_k` com `P` dentro da família Kneser está confundida com
   densidade e com `ω/|V|`, e eu não a desconfundi.** São 4 pontos (r=2) e 3 pontos (r=3);
   **nenhum ajuste foi feito** (LT-007). Não é resultado.
5. **A comparação `K(11,3)` × `COMP` está confundida com |V|** (165 contra 31–48) e com o
   mecanismo de exclusão. É observação, não decisão. *(item 4)*

## 11. Fraqueza que o briefing levantou contra si mesmo — respondida

O B-005 previu: *"o item 3 vai dar déficit, e grande — e o risco é que isso seja quase
definicional"*, com a estimativa de guardanapo `δ₅ ≈ 0,1 ou menos`.

**Respondo com o medido:** `δ₅(K(10,2)) = 0,1117` — a estimativa do diretor estava certa na
ordem de grandeza, e a razão que ele deu (o `ω` do Kneser é 4–6 contra um `ω` bem maior de
um regular aleatório de mesma densidade) é a razão certa. **Confirmo integralmente a
restrição de leitura que ele impôs por causa disso:** um déficit dessa magnitude **não é o
mesmo fenômeno** do `TCG_n` (`δ₄ ≈ 0,84`), a magnitude **não** é comparável, e a
decomposição quantitativa fica **fora** desta nota. O entregável foi o **binário mais o
sinal**, e é só isso que eu entrego.

A **segunda** fraqueza (se a literatura de random intersection graphs já resolvesse a
contagem, o item 3 viraria validação numérica) **não se materializou no número, mas o teto
declarado vale assim mesmo**: a `L-003` (b) mostra que a literatura de RIG mede outro objeto
(modelo aleatório, aresta por interseção **não vazia**, regime esparso assintótico) e **não**
antecipa o item 3; mas a `L-003` (d) confirma que o **denominador** do item 3 está dentro da
faixa coberta por Greenhill–Isaev–McKay. **O valor deste item é decisional para o `D-001`,
não numérico** — como o briefing declarou antes de gastar o slot, e não depois.

---

## 12. Limitações e cautelas registradas

- **§30:** GT1–GT4 rodados e impressos **antes** de qualquer número novo, com PASSOU por
  item; o script aborta antes de medir se GT1–GT3 falharem, e o item 1 aborta por escala se
  GT4 falhar.
- **§28:** 20 seeds do null em **todas** as 90 medições desta nota, sempre com `⟨θ⟩ ± σ`
  **e** min/max. O item 1 cumpre os dois requisitos distintos: **20 realizações** do objeto
  **e** 20 seeds do null em cada uma. Escalas onde 1 realização não separaria estão
  **nomeadas** (§6).
- **§27:** não calculei correlação, R², informação mútua nem qui-quadrado — só contagens e
  razões de contagens. Não introduzi nenhuma medição de dependência nova, logo o §27 não
  pede controle adicional além do desenho (null grau-preservado, múltiplas realizações,
  mediana vs média como sensibilidade).
- **§43:** todo número desta nota vem de `B005-celula-por-construcao.js`, com a quantidade
  exata declarada (contagem absoluta vs razão adimensional vs coeficiente de variação vs
  fração de densidade vs número de erros-padrão).
- **§44:** **nenhuma fórmula fechada nova**; a única fórmula fechada usada é identidade
  combinatória de ground truth. **Nenhum ajuste de curva** em `δ_k` contra `k`, `P`, `n`,
  `densidade` ou `cvGraus` — o gate não dispara.
- **LT-010:** cada número declara em que **k** foi medido. **Não generalizo entre k=3, 4 e
  5**, e marco explicitamente as células degeneradas.
- **LT-011 / LOG item 13:** `null_kMedian`, `delta_kMediana` e `assimetriaNull_k` emitidos
  **em todos os itens**, como sensibilidade declarada ao lado. Baseline inalterado.
- **LT-014:** o critério de PASS do GT2 está escrito por extenso (§1) — cinco variáveis por
  k, não o rótulo.
- **O efeito de `K(P,3)` em k=3 está confundido com |V| na comparação com a `COMP`**, e o
  efeito dentro da família Kneser está confundido com densidade e com `ω/|V|`. **Não
  desconfundi nenhum dos dois.**
- **A magnitude de `δ_k(Kneser)` NÃO é comparável à do `TCG_n`** e não foi comparada.
  Nenhuma decomposição "X de exclusão, Y de heterogeneidade" aparece nesta nota.
- **Nenhum laço quíntuplo sobre adjacência**; nenhum configuration model; null
  pré-registrado inalterado; universais nunca tratados probabilisticamente (e não havia
  nenhum nas famílias Kneser); **nenhuma rotina de clique máxima** — `maiorKComN_kPositivo`
  substituiu o `ω` medido, como o briefing especificou.
- **Não precisei de nenhuma faixa proibida.** Registro que **não** precisei, ao contrário da
  `N-003`, que precisou de n = 61 e não foi — e este briefing o autorizou.
- Faixa: `P ≤ 12` (Kneser), `n ≤ 61` (COMP), `n ≤ 60` (TCG). Só k = 3, 4 e 5.
- **`L-003`:** Godsil (Combinatorica 1981) e Karoński–Scheinerman–Singer-Cohen (CPC 1999)
  **não abertos** (autenticação e HTTP 429, respectivamente); entram como ficha
  bibliográfica conferida, conteúdo não lido. `arXiv:1911.10190` está **retirado pelos
  autores** e não é citado como fonte de nada.

---

## 13. Recomendação

**Explorar mais (novo briefing).** Não estou rodando veredito, não promovo nada e não
escrevo proposta; a decisão é do diretor.

Justificativa, na ordem em que os itens mudaram o quadro:

1. **O item 1 tira do caminho o cenário de maior consequência do briefing.** O zero está no
   lugar; **nada precisa ser relido**. Custou 49,6 s dos 52,8 s de parede e comprou
   tranquilidade sobre quatro ciclos de números.
2. **O item 3 preenche a célula e a resposta é a que o lab não queria.** Exclusão dura
   **sozinha**, com `cvGraus = 0` exato, produz déficit com o mesmo sinal e dezenas de σ de
   separação. A formulação *"o déficit `δ` é assinatura de heterogeneidade aritmética de
   graus"* **não pode ser enunciada sem qualificador** a partir de agora. Isso não invalida
   número nenhum do lab; muda o que eles podem significar.
3. **O item 4 tira o "maior efeito do lab" da lista de coisas interessantes.** O `δ₄` da
   `COMP` (0,126–0,187) já estava confundido com densidade (`N-003` §7); agora há um par
   casado em densidade e o regular tem déficit **da mesma ordem ou maior** em k=3.
4. **O item 5 converte um degenerado declarado em número e testa uma predição, que bateu.**
   É um ponto, e vale como ponto.

**O que continua faltando, e que o próprio item 3 tornou a pergunta central** (registro como
lacuna, não como proposta e não como tarefa): a decomposição do déficit do `TCG_n` entre
exclusão e heterogeneidade exigiria um **dial de força de exclusão a densidade fixa** —
construção que este briefing declarou fora de escopo e que eu **não** construí. A `L-003`
(pergunta b) registra que a literatura de random intersection graphs `G(n,m,p)` tem esse
dial embutido no parâmetro `p` e já tem teoria assintótica; é por ali que a construção
entraria, se um ciclo futuro quiser.

**O que eu recomendo NÃO fazer:** ler a magnitude de `δ_k(K(P,2))` como comparável à do
`TCG_n`; construir a decomposição "X de exclusão, Y de heterogeneidade" a partir destes
números; e gastar a tentativa restante do Artigo 6.3 antes de o dial existir.

---

## Desfecho

**ARQUIVADA em 2026-08-01, por Artigo 6.4** — nota nao convertida em proposta dentro da
validade (3 ciclos; `N-005`, `N-006` e `N-007` sao notas posteriores, e o
`verificar-loop.js` do preflight de 01/ago ja a acusava como aberta).

**Arquivada nao significa descartada, e a distincao importa aqui mais que nas anteriores:**
esta nota **nao** foi convertida porque o que ela produziu foi **negativo e generalizavel**,
nao uma tese a pre-registrar. Os dois itens que a tornaram cara ja estao preservados fora
dela, em forma reutilizavel:

- **item 1 (calibracao do zero)** — `⟨δ_k⟩` a ≤ 1,00 erro-padrao da media de 1 em **12/12
  celulas**, vies maximo `+6,4·10⁻³`, em 49,6 s. Virou o adendo de 29/jul da **`LT-012`**
  ("CALIBRE O ZERO"), hoje aplicavel a todos os labs. **Validou quatro ciclos de numeros em
  vez de corrigi-los** — e por isso que ele nao gera proposta: um zero no lugar nao e tese, e
  pre-condicao;
- **itens 3 e 4 (necessidade e ordenacao de `cvGraus`)** — `K(P,2)` com `cvGraus = 0` exato
  em 4/4 escalas e deficit sobrevivendo a **15,4-51,9 σ**, mais o par casado em densidade em
  que o **regular** tem o deficit **MAIOR**. Viraram a **`LT-015`** e o **item 12** do "O que
  NAO fazer" do `LOG_PESQUISA.md`. Retiraram a leitura publicavel do lab (*"δ e assinatura de
  heterogeneidade aritmetica de graus"*) **sem invalidar um unico numero dele**.

**A linha que ela servia continua viva e nao depende desta nota:** a `δ_k` esta no plano de
3 ciclos do dono (`estado.md`, "DECISAO DE ESCOPO"), e a base numerica do esboco de
`IPR-P-002` vem de `N-005`/`N-006`, nao daqui. **Condicao de reabertura:** nenhuma —
o conteudo desta nota nao esta trancado nela.
