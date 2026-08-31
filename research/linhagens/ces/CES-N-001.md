---
id: CES-N-001
tipo_documento: avaliacao.veredito
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/curvas_elipticas_schoof/pesquisa/lab/notas/N-001-ressonador-contra-o-nulo-que-absorve-a-decomposicao-CM.md`
> - **digest da origem:** `6abde44233783821…`
> - **o original declara:** *"Validade: 3 ciclos (Artigo 6.4 — depois disso, virar proposta ou arquivar)"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `observacao`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** corpo cita 8 artefatos distintos — provável documento de índice/agregação, não claim único; releitura por seção é necessária antes de classificar sub-afirmações

---
# N-001. A Lei do Ressonador contra um nulo que ja absorve a decomposicao CM

Briefing de origem: `B-001`
Executada em: 2026-08-02
Validade: 3 ciclos (Artigo 6.4 — depois disso, virar proposta ou arquivar)

> **Ressalva que governa a nota inteira (repetida do `B-001` secao (c), obrigatoria).**
> `C-010` e claim **CONFIRMADO** e o `AGENTS.md` §1 proibe re-pesquisa-lo. Esta nota
> **nao mede se o excesso existe** — ele existe, esta medido, e nada aqui o contesta. Ela
> mede a **atribuicao**: o excesso e consequencia da lei de decomposicao CM que `C-106` ja
> verifica, ou sobra alguma coisa depois dela? E um teste de `LT-015`, nao de existencia.
> **Nenhum desfecho desta nota promove, rebaixa ou re-rotula `C-010`** — qualquer sugestao
> nesse sentido e escalada ao dono (Artigos 7.2 e 7.6) e **nao** ato do executor.

> §27 (shuffle/jitter/binning): **isencao ja delimitada** no Artigo 3.5 (razao de contagens
> contra ensemble nulo nao e medicao de dependencia). Nao re-argumentada aqui; apenas
> registrada como aplicavel. O controle e o proprio nulo (item 3) + §28 + a calibracao do
> zero (item 4) + a celula construida (item 5).

---

## Faixas de dados tocadas (contaminadas)

| o que | faixa |
|---|---|
| primos `p` (producao) | `5 <= p <= 10^6` (78 495–78 496 primos por curva), e as escalas menores `10^4` e `10^5` |
| primos `p` (ground truth §30) | `p < 500` (contagem direta), `p <= 10^5` (contra `codigo/ap_D7_0M.csv`, **leitura apenas**), amostras `{101, 1009, 10007, 50021, 100003, 500009, 999983}` contra `codigo/schoof.js` |
| `q` | `{5,7,11,13,17,19,23,29,31,37,41,43,47}` (e o subconjunto `{5,7,11,13,17,19}` no item 1, que sao os `q` de `deep_resonance.js`) |
| `D` | `{-3,-4,-7,-8,-11,-19,-43}` |
| curvas | as 7 curvas CM canonicas (abaixo) + a generica `y²=x³+3x+5` + `y²=x³+7` (D=-3, item 1) |
| enumeracao exaustiva de grupo (item 2) | `GL_2(F_q)` e normalizadores de Cartan para `q ∈ {5,7,11,13}` |

**NAO tocado, conforme proibicao:** nenhum `p >= 10^8`; `codigo/ap_D7_10M.csv` **nao foi
lido**; nenhum artefato/soma/expoente de M₂ EC; `deep_resonance.js` e
`conjectura_ressonador.js` foram **lidos e nao executados**; nada em `codigo/` foi editado.

**Precisei de algo fora da faixa e NAO toquei (registro exigido):** as tres curvas
mal-rotuladas de `conjectura_ressonador.js` (ver item 1) tem CM real de discriminante
`-27`, `-28` e *nenhum*. Rodar o pipeline nelas responderia diretamente o quanto a
manchete de 8 discriminantes esta contaminada, mas `-27` e `-28` estao **fora** do
`D ∈ {-3,-4,-7,-8,-11,-19,-43}` autorizado. **Nao rodei.** Fica registrado como
necessidade.

---

## Observacoes numericas

Todos os numeros abaixo nomeiam o script de scratch que os gerou (§43). Scripts em
`pesquisa/lab/scratch/`: `lib_cm.js`, `s0_diag_curvas.js`, `s1_ap_cm.js`, `s2_predicao.js`,
`s3_nulo.js`, `s4_generica.js`, `s5_manchete.js`. Checkpoints `ck_*.json` por
(D, escala) e saidas `out_s3_1e6.txt`, `out_s3_1e5.txt`, `out_s4_1e6.txt`.

### §30 — ground truth ANTES de qualquer resultado novo (`s1_ap_cm.js --gt`)

| verificacao | resultado |
|---|---|
| `a_p` por ordem-de-ponto vs contagem direta O(p), `p < 500`, 7 curvas | **647/647 PASS** |
| `y²=x³+7` vs `codigo/ap_D7_0M.csv`, `p <= 10^5` | **9589/9589 PASS** |
| motor **Schoof do lab** (`codigo/schoof.js`, `C-014`/`C-062`) vs meu `a_p`, 7 curvas × {101, 1009, 10007} | **21/21 PASS** |
| BSGS (curva generica) vs contagem direta, `p < 2000` | **300/300 PASS** (`s4_generica.js`) |
| BSGS vs Schoof do lab em `{10^4 … 10^6}` | **5/5 PASS** |
| n° de solucoes de `4p = t² + \|D\|b²` para `p` split, `p <= 2·10^4` | 3 (D=-3), 2 (D=-4), 1 (demais) — igual a `h·w/2`, como a teoria exige |

### Item 1 — o que a manchete de `C-010` realmente afirma (`LT-014`, so leitura)

Quantidades exatas, lidas no fonte, **sem executar**:

- `codigo/conjectura_ressonador.js` (linhas 106-108, 165, 171-174): `excesso` =
  `(100·dd.div/dd.total)/(100/q)`, ou seja **densidade observada de `q | N_p` dividida por
  `1/q`** (contagem de primos com `q | N_p`, **sem** multiplicidade). Agrega em
  `avgSplit`/`avgInert` (medias **nao ponderadas** de `excesso` sobre os `q` de cada classe)
  e a manchete e `ratio = avgSplit/avgInert`. Faixa embutida: `LIMIT = 2000n`, `qPrimos`
  `[5..47]`, 8 discriminantes, `calcularNp` por forca bruta O(p). Classificador embutido:
  `AMP` se `excesso > 1.2`, `SUP` se `< 0.8`, `NEU` no meio (linha 111).
- `codigo/deep_resonance.js` (linhas 33-40, 54-56): `ratio = actual/expected` com
  `actual = Σ_p v_q(N_p)` — **soma de VALUACOES** (`while (temp % q === 0n)`, conta
  multiplicidade) — e `expected = LIMIT/(q-1)`, **nao** `LIMIT/q`. Faixa: 300 primos a
  partir de `10^10`, curva `y²=x³+7`, `q ∈ {5,7,11,13,17,19}`.

**(i) O "excesso 1.80" e `ratio` ou `avgSplit`?** **Nenhum dos dois.** O unico lugar do lab
onde `1.80` aparece com esse sentido e `PREPRINT_SCHOOF_M2.md` §2.B: *"amplificacao
(O/E ≈ 1.80) para primos split … e supressao (O/E ≈ 0.69) para inertes"*, atribuido a
`p ≈ 10^10` — isto e, a quantidade **(b)**, a razao de **valuacoes** de `deep_resonance.js`,
por `q`, sobre 300 primos. Nao e `ratio` (que em `conjectura_ressonador.js` vale ~2.5-3.3,
tabelado em `COMPILADO_DESCOBERTAS.md` §4.10 como 2.23-3.34) nem `avgSplit` (~1.52-1.59).
Reproduzindo **a quantidade (b)** na faixa **autorizada** (`s5_manchete.js`, `y²=x³+7`,
`p <= 10^6`, 78 495 primos — **nao** e reproducao do `10^10`):

| q | `(-3/q)` | [A] `excesso` = dens·q | [B] razao de valuacoes = `Σv_q / (n/(q-1))` |
|---|---|---|---|
| 5 | -1 | 0.7295 | 0.7989 |
| 7 | +1 | 1.6531 | **1.7538** |
| 11 | -1 | 0.5910 | 0.6265 |
| 13 | +1 | 1.5780 | 1.6162 |
| 17 | -1 | 0.5616 | 0.5838 |
| 19 | +1 | 1.5477 | 1.5784 |

media [B]: split **1.6495**, inerte **0.6697**. As duas manchetes (`1.80`/`0.69`) sao
compativeis com **[B]** e incompativeis com **[A]**. **Conclusao do item 1(i): `1.80` e a
razao de valuacoes de `deep_resonance.js`, nao `ratio` nem `avgSplit`.**

**(ii) Os "664K primos, 0 falhas" vem do mesmo script e da mesma faixa que o 1.80?**
**Nao.** `664579` aparece uma unica vez no lab, em `PREPRINT_SCHOOF_M2.md` §4, dentro do
bloco de saida do `m2_schoof.exe` (`Total: 664579 primes (332194 split), S2=-493.04`) —
artefato **M₂ EC**, `10^7` primos, dominio retratado (`R-09`/`R-10`/`C-108`). "0 falhas" no
sentido de auditoria aparece como `1653/1653 corretos … zero fallbacks`
(`COMPILADO_DESCOBERTAS.md` §4.10, `LOG_PESQUISA.md`), que e a auditoria do **Schoof**, nao
do ressonador. Ou seja: tres artefatos distintos, tres faixas distintas. A frase
**"664K primos, 0 falhas" como suporte de `C-010` fica marcada NAO-VERIFICADA** (§43): nao
existe no repositorio do lab um artefato com essa contagem que meca o excesso de `q | N_p`.

**Defeito de fonte encontrado no item 1 (com precedencia interna).** A tabela `cmCurvas`
de `codigo/conjectura_ressonador.js` (linhas 53-62) rotula tres curvas com o
discriminante errado. Medido em `s0_diag_curvas.js` (j-invariante + determinacao empirica
do disc CM por `4p - a_p² = |D|b²` em ate 40 primos ordinarios):

| linha do fonte | rotulo | `j` | disc CM real |
|---|---|---|---|
| `A=-120, B=506` | `-11` | `-12288000` | **-27** (corpo `Q(√-3)`) |
| `A=-595, B=5586` | `-19` | `16581375` | **-28** (corpo `Q(√-7)`) |
| `A=-7370, B=243528` | `-43` | `846473940.03…` | **nenhum** — nao e curva CM |

Isto **ja esta documentado dentro do lab**: `codigo/correcao_e_funcao_L.js`, linhas 6-17,
abre com *"as curvas para disc -11, -19, -43 estavam ERRADAS"* e da a lista canonica. A
terceira linha e um erro de transcricao: a curva canonica de `-67` e
`y²+y = x³-7370x+243528` (Weierstrass geral) e o `+y` foi perdido ao copiar para forma
curta. **`conjectura_ressonador.js` nunca foi corrigido**, e e ele que o `B-001` nomeia como
fonte da manchete. As demais 5 linhas (`-3,-4,-7,-8,-12`) conferem.
**Por isso todo o resto desta nota usa as curvas canonicas de `correcao_e_funcao_L.js`**,
convertidas para forma curta `Y² = X³ - 27c₄X - 54c₆` (Q-isomorfa, mesmo `a_p` para `p>3`),
com `j` conferido: `0, 1728, -3375, 8000, -32768, -884736, -884736000` — todos batendo com
os `j` de classe 1 tabelados. Os discriminantes continuam **exatamente** os 7 autorizados.

### Item 2 — valor PREDITO, zero parametro ajustado (`LT-007`) — `s2_predicao.js`

Enunciado usado (teoria CM + Chebotarev): para `E/Q` com CM pela ordem de discriminante
`D` e `q` impar, `q ∤ D` e `q ∤` condutor, a imagem de `Gal(Q̄/Q)` em `Aut(E[q]) ≅ GL₂(F_q)`
e o **normalizador `N(C)` de um subgrupo de Cartan** `C`, **split** quando `(D/q)=+1` e
**nao-split** quando `(D/q)=-1`; `Frob_p ∈ C` sse `p` e split em `K=Q(√D)`; e
`N_p ≡ det(Frob_p - I) (mod q)`. Contando os elementos com autovalor 1:

- `(D/q)=+1`: `δ₊(q) = (3q-4) / (2(q-1)²)` → **`excesso₊ = q(3q-4)/(2(q-1)²)`**
- `(D/q)=-1`: `δ₋(q) = (q+2) / (2(q²-1))` → **`excesso₋ = q(q+2)/(2(q²-1))`**
- sem CM (imagem `= GL₂(F_q)`): `δ₀(q) = (q³-2q)/((q²-1)(q²-q))` → **`excesso₀ = q·δ₀`**

Limites: `excesso₊ → 3/2`, `excesso₋ → 1/2`, `ratio → 3`, `excesso₀ → 1`.
**Nenhuma constante foi ajustada** — as tres formulas sao contagens exatas de classes de
conjugacao. Conferidas por **enumeracao exaustiva do grupo** para `q ∈ {5,7,11,13}`:
concordancia ate `1e-12` em todos os 12 casos (`ck_predicao_item2.json`, "PASS").

**Fonte primaria (Artigo 5).** *Ficha conferida, nao lido* — para os tres:
Serre, *Proprietes galoisiennes des points d'ordre fini des courbes elliptiques*,
Invent. Math. **15** (1971/72), 259-331; Lang & Trotter, *Frobenius Distributions in
GL₂-Extensions*, Springer LNM **504** (1976), 274 pp.; Deuring, *Die Typen der
Multiplikatorenringe elliptischer Funktionenkörper*, Abh. Math. Sem. Univ. Hamburg **14**
(1941), 197-272. **Nenhum texto primario foi lido durante a execucao** (sem acesso ao
texto integral; e resumo de motor de busca nao vale, `B-001` item 2). O que substitui a
leitura, e esta declarado como tal, e a **enumeracao exaustiva** acima: ela verifica a
aritmetica da deducao, **nao** o enunciado de imagem de Galois, que continua apoiado em
referencia nao lida. **Esta e uma fragilidade declarada do item 2.**

### Item 3 — o nulo (`LT-002`) — `s3_nulo.js`, escala `10^6`, **30 seeds** (§28)

Construcao. Por primo `p`: **preserva** a classe inerte/split em `K` (por construcao — o
conjunto de `t` admissiveis vem da enumeracao de `4p = t²+|D|b²`, nao de sorteio),
`a_p = 0` em todo `p` inerte, e o vinculo de norma em todo `p` split; **randomiza**
uniformemente **qual** solucao admissivel e **qual sinal** — isto e, a escolha aritmetica
do `π` primario e do caractere `χ₆` que `C-106` fixa. N° de candidatos assinados por primo
split: **6** (D=-3), **4** (D=-4), **2** (|D|>=7). **A escolha nao e unica em nenhum dos 7
discriminantes**, logo o item 3 nao para (a clausula de parada do `B-001` nao dispara).
Coerencia verificada: o `a_p` real e candidato admissivel em **78 495/78 495** (ou
78 496/78 496) primos, nos 7 discriminantes — `PASS`.

`ratio = avgSplit/avgInert`, definido exatamente como no fonte:

| D | `ratio_real` | `⟨ratio_null⟩ ± σ` | [min, max] | z | dentro de 2σ |
|---|---|---|---|---|---|
| -3 | 2.7303 | 2.7303 ± 0.0131 | [2.6989, 2.7644] | -0.01 | **SIM** |
| -4 | 2.7953 | 2.7925 ± 0.0122 | [2.7559, 2.8145] | +0.23 | **SIM** |
| -7 | 2.6912 | 2.6952 ± 0.0113 | [2.6756, 2.7197] | -0.35 | **SIM** |
| -8 | 2.6917 | 2.6884 ± 0.0111 | [2.6702, 2.7127] | +0.29 | **SIM** |
| -11 | 2.7873 | 2.7869 ± 0.0096 | [2.7675, 2.8029] | +0.04 | **SIM** |
| -19 | 2.9430 | 2.9371 ± 0.0095 | [2.9193, 2.9621] | +0.62 | **SIM** |
| -43 | 2.5798 | 2.5805 ± 0.0106 | [2.5631, 2.6070] | -0.07 | **SIM** |

**7/7 dentro de ±2σ**; o maior desvio e `0.62σ`. Repetido na escala `10^5` (30 seeds,
`out_s3_1e5.txt`): tambem **7/7 dentro**, maior desvio `1.69σ` (D=-4).

**`LT-016` — o que a restricao arrasta junto (declarado, e medido).** Preservar `|a_p|`
arrasta: (i) a paridade de `a_p`, logo `N_p mod 2` fica **identico** ao real — medido:
densidade de `N_p` par = `0.667074` no real e `0.667074` no nulo (D=-11, `10^6`); um teste
com `q=2` sob este nulo seria **vazio** (por isso `q=2` nao entra em lugar nenhum, o que
tambem e a regra do fonte); (ii) `a_p² mod q`, logo **qualquer** estatistica que so dependa
de `a_p²` e identica por construcao — medido: densidade de `q | (N_p·Ñ_p)` (`Ñ_p = p+1+a_p`,
o twist) real vs nulo = `0.499229/0.499229` (q=5), `0.104287/0.104287` (q=7),
`0.047748/0.047748` (q=13). (iii) A posicao exata na janela de Hasse. O nulo **so** move o
sinal/a unidade — que e exatamente o objeto em disputa.

### Item 4 — calibracao do zero, seeds DISJUNTOS (`LT-012`) — `s3_nulo.js`

Pseudo-real = uma realizacao do nulo (seed `90001+|D|`) posta no lugar do objeto real,
contra ensemble fresco de **30 seeds disjuntos** (`50001..50030`, disjuntos tanto de
`1..30` do item 3 quanto do seed pseudo):

| D | `ratio_pseudo` / `⟨ratio_null⟩` | desvio (erros-padrao **da media**) | desvio (σ de **uma** realizacao) | `⟨A⟩` vs `⟨B⟩` (ensembles disjuntos) |
|---|---|---|---|---|
| -3 | 1.0006 | +0.69 | +0.13 | +0.24σ |
| -4 | 0.9998 | -0.31 | -0.06 | -1.31σ |
| -7 | 0.9989 | -1.62 | -0.30 | -0.93σ |
| -8 | 1.0040 | +6.27 | +1.14 | +0.54σ |
| -11 | 0.9961 | -6.47 | -1.18 | -1.81σ |
| -19 | 1.0000 | -0.05 | -0.01 | -0.86σ |
| -43 | 1.0027 | +4.85 | +0.89 | -1.88σ |

**Leitura.** O briefing pediu o desvio **em erros-padrao da media**; ele esta na coluna 3 e
chega a `6.47`. Isso **nao** indica zero deslocado: uma **unica** realizacao tem espalhamento
`σ`, nao `σ/√30`, logo o desvio esperado em unidades de erro-padrao da media e `√30 ≈ 5.48`
— os valores `6.27`, `-6.47`, `4.85` estao na escala esperada. Na escala propria (coluna 4)
o maior desvio e `1.18σ`. E o teste de deslocamento no nivel certo (media de 30 seeds contra
media de 30 seeds disjuntos, coluna 5) da no maximo `1.88σ`, com `|z| < 2` nos 7 casos.
**O zero devolve o valor neutro: `ratio_pseudo/⟨ratio_null⟩ ∈ [0.9961, 1.0040]`, isto e,
dentro de 0.4% de 1 em todos os 7 discriminantes. Zero NAO deslocado; o item 3 se le contra
um zero correto.**

### Item 5 — celula de controle CONSTRUIDA: curva sem CM (`LT-013`) — `s4_generica.js`

`y² = x³ + 3x + 5` (a mesma de `codigo/deep_generic.js`), `p <= 10^6`, 78 495 primos,
`a_p` por BSGS validado contra contagem direta e contra o Schoof do lab.

- **`a_p = 0` em 98/78 495 = 0.125%** (uma curva CM da ~50%: medido 49.98%-50.09% nos 7 D).
- `ratio` com **particao fantasma** (usando o rotulo `(D/q)` de cada discriminante CM, que
  na generica nao significa nada): **0.9680, 0.9759, 0.9849, 0.9934, 0.9986, 1.0115,
  1.0497** para `D = -7, -43, -3, -8, -11, -4, -19`. Faixa **[0.968, 1.050]**, contra
  **[2.58, 2.94]** nas curvas CM. **Nenhuma separacao split/inerte. A predicao
  pre-registrada do item 5 PASSOU; a bifurcacao (C) por esse lado NAO dispara.**
- Os valores fantasma acompanham o esperado sob imagem `GL₂` (a media de `excesso₀(q)`
  sobre conjuntos de `q` diferentes nao da exatamente 1): predito `0.9789, 0.9623, 0.9923,
  0.9795, 1.0051, 1.0113, 1.0419` para os mesmos D — concordancia ate `~0.015`.

### Item 6 — a variavel nomeada ORDENA o efeito? (`LT-015`) — `s3_nulo.js`

Tabela agregada, `p <= 10^6`, pool dos 7 discriminantes (media nao ponderada de
`excesso_real` sobre os D de cada classe; `#D` = quantos D contribuem). **>= 3 valores de
`q` por classe, como exigido** (13 por classe).

| q | (D/q) | #D | `excesso_real` | `excesso_predito` (item 2) | `⟨excesso_null⟩ ± σ` |
|---|---|---|---|---|---|
| 5 | +1 | 3 | 1.7160 | 1.7188 | 1.7185 ± 0.0058 |
| 7 | +1 | 2 | 1.6533 | 1.6528 | 1.6531 ± 0.0079 |
| 11 | +1 | 4 | 1.5940 | 1.5950 | 1.5899 ± 0.0082 |
| 13 | +1 | 3 | 1.5732 | 1.5799 | 1.5779 ± 0.0110 |
| 17 | +1 | 4 | 1.5566 | 1.5605 | 1.5584 ± 0.0102 |
| 19 | +1 | 2 | 1.5582 | 1.5540 | 1.5607 ± 0.0109 |
| 23 | +1 | 4 | 1.5434 | 1.5444 | 1.5408 ± 0.0097 |
| 29 | +1 | 2 | 1.5297 | 1.5351 | 1.5329 ± 0.0140 |
| 31 | +1 | 3 | 1.5357 | 1.5328 | 1.5313 ± 0.0153 |
| 37 | +1 | 4 | 1.5226 | 1.5274 | 1.5188 ± 0.0184 |
| 41 | +1 | 3 | 1.5151 | 1.5247 | 1.5237 ± 0.0185 |
| 43 | +1 | 4 | 1.5241 | 1.5235 | 1.5197 ± 0.0177 |
| 47 | +1 | 3 | 1.5109 | 1.5215 | 1.5212 ± 0.0169 |
| 5 | -1 | 4 | 0.7270 | 0.7292 | 0.7278 ± 0.0019 |
| 7 | -1 | 4 | 0.6564 | 0.6563 | 0.6560 ± 0.0019 |
| 11 | -1 | 2 | 0.5949 | 0.5958 | 0.5958 ± 0.0022 |
| 13 | -1 | 4 | 0.5823 | 0.5804 | 0.5831 ± 0.0018 |
| 17 | -1 | 3 | 0.5626 | 0.5608 | 0.5621 ± 0.0018 |
| 19 | -1 | 4 | 0.5544 | 0.5542 | 0.5552 ± 0.0019 |
| 23 | -1 | 3 | 0.5442 | 0.5445 | 0.5440 ± 0.0021 |
| 29 | -1 | 5 | 0.5296 | 0.5351 | 0.5309 ± 0.0020 |
| 31 | -1 | 4 | 0.5403 | 0.5328 | 0.5410 ± 0.0019 |
| 37 | -1 | 3 | 0.5246 | 0.5274 | 0.5252 ± 0.0015 |
| 41 | -1 | 4 | 0.5221 | 0.5247 | 0.5217 ± 0.0019 |
| 43 | -1 | 2 | 0.5196 | 0.5235 | 0.5190 ± 0.0019 |
| 47 | -1 | 4 | 0.5194 | 0.5215 | 0.5206 ± 0.0020 |

(As tabelas por discriminante individual, com `se` binomial e `z` contra predito e contra
nulo, estao em `ck_nulo_D*_1000000.json` e em `out_s3_1e6.txt`. Nos 7 × 12-13 = 87 pares
`(D,q)` individuais o maior desvio de `excesso_real` contra o **predito** foi
`|z_bin| = 1.12` — `D=-43, q=41`, `1.4939` contra `1.5247`.)

**Resposta ao item 6:** `excesso_real` **acompanha a dependencia em `q`** que o item 2
preve, e nao apenas o sinal de `(D/q)`. Na classe `+1` o valor **decresce monotonicamente**
de `1.716` (`q=5`) para `1.511` (`q=47`), contra o predito `1.7188 → 1.5215`; na classe
`-1` decresce de `0.727` para `0.519`, contra `0.7292 → 0.5215`. A **amplitude da variacao
dentro de cada classe** (0.21 na classe `+1`, 0.21 na classe `-1`) e da mesma ordem que a
metade da separacao entre classes, e e reproduzida **sem nenhum parametro livre**. Isto e
mais forte que "dois extremos": `(D/q)` seleciona o **ramo** (`3q-4)/(2(q-1)²)` vs
`(q+2)/(2(q²-1))`), e `q` ordena o efeito **dentro** de cada ramo. Concordancia relativa
`|exc_real - exc_predito| / exc_predito`: **< 1% em 24/26 celulas**, pior caso **1.40%**
(`q=31`, classe `-1`: `0.5403` contra `0.5328`).

---

## O que parece estrutura

1. **A separacao split/inerte e real, forte e ordenada por `q`** — nada aqui a contesta
   (nem poderia: `C-010` esta CONFIRMADO). `ratio_real ∈ [2.58, 2.94]` nos 7
   discriminantes contra `[0.968, 1.050]` na curva sem CM.
2. **A separacao e inteiramente devolvida por um nulo que so preserva a decomposicao CM
   (inerte/split + `a_p=0` inerte + vinculo de norma) e randomiza a escolha de `π`/`χ₆`.**
   `7/7` discriminantes com `ratio_real` dentro de `⟨ratio_null⟩ ± 2σ`, maior desvio
   `0.62σ` em `10^6` e `1.69σ` em `10^5`. **A escolha aritmetica do `π` primario / do
   caractere sextico nao carrega informacao mensuravel sobre `q | N_p`** nesta faixa.
   Isto e o resultado central da tarefa.
3. **O valor absoluto do excesso e predito com zero parametro ajustado.** `excesso₊ =
   q(3q-4)/(2(q-1)²)` e `excesso₋ = q(q+2)/(2(q²-1))` batem com o medido em 26/26 celulas
   agregadas (24 delas dentro de 1%, pior caso 1.40%) e em 87/87 pares `(D,q)` individuais
   (`|z_binomial| <= 1.12`). O "ratio ~ 3" que o lab observa
   empiricamente e o limite `q → ∞` de `(3q-4)(q+1)/((q-1)(q+2))`.
4. **A celula construida faz o que a teoria manda**, inclusive no detalhe fino: a curva sem
   CM nao da `1` exato, da `q·(q³-2q)/((q²-1)(q²-q))`, de `1.198` (q=5) a `1.021` (q=47), e
   o medido acompanha (`|z| <= 1.31` em 13/13).
5. **A observacao (2)+(3) tem um motivo estrutural, nao amostral**: trocar o sinal de `a_p`
   corresponde a multiplicar o elemento de Frobenius por `-1`, que **pertence ao Cartan**;
   trocar de solucao admissivel corresponde a multiplicar por uma unidade de `O_D`, que
   tambem pertence. Sao translacoes no grupo, e translacao preserva a medida de Haar de
   Chebotarev. O nulo, portanto, tinha de devolver o valor real **em media** — o que o
   teste mede e se a escolha aritmetica **especifica** (que e uma funcao determinada de
   `p`, e poderia correlacionar-se com `p mod q`) desvia disso na amostra finita. Nao
   desvia.

## O que parece ruido ou transiente

- Os desvios individuais `z_pred` e `z_null` por `(D,q)` sao todos `|z| < 2.1` e sem padrao
  em `q` nem em `D` — flutuacao amostral. O unico `|z_null| > 2` em 87 celulas foi `-2.07`
  (`D=-8, q=37`), compativel com 87 testes.
- O desvio "6.47 erros-padrao da media" do item 4 e **artefato de escala**, nao sinal:
  e uma realizacao unica comparada contra a incerteza da media de 30. Na escala certa vale
  `1.18σ`. Registrado assim para nao ser lido como zero deslocado.
- A diferenca `ratio` entre escalas (`10^5` vs `10^6`) — por ex. `D=-11`: `2.8555` → `2.7873`
  — e transiente de amostra pequena: em `10^5` o `σ` do nulo e ~3× maior (`0.0258` vs
  `0.0096`) e o real acompanha o nulo nas duas escalas.

## Recomendacao

**descartar** — como linha de descoberta.

Bifurcacao ocorrida: **(A)**, na forma mais limpa possivel. `ratio_real` esta **dentro** de
`⟨ratio_null⟩ ± 2σ` em **7/7** discriminantes (o criterio pedia `>= 2`), e `excesso_real` e
compativel com o predito de **zero parametros** do item 2 em **todas** as celulas
(`|z| <= 1.12` nos 87 pares `(D,q)`). O item 4 mostra o zero **nao** deslocado
(`pseudo/⟨null⟩ ∈ [0.9961, 1.0040]`) e o item 5 **passou** a predicao pre-registrada
(generica nao separa: `ratio ∈ [0.968, 1.050]`) — logo a bifurcacao **(C) nao dispara** e
os itens 3 e 6 **se leem**.

Concretamente: **a Lei do Ressonador e corolario da lei de decomposicao CM.** Registrar
como **validacao numerica da literatura** (Artigo 5.3), nao como descoberta — o teto de
recompensa foi declarado antes de gastar e (A) era o desfecho mais provavel. Isto **fecha
a clausula 2 de `OP-029`** e **nao** contesta, promove nem rebaixa `C-010`, que continua
CONFIRMADO exatamente como esta.

Duas ressalvas que o proximo ciclo deve carregar por escrito, e que **nao** sao
recomendacoes minhas:

- o item 2 apoia-se em enunciado de imagem de Galois cuja fonte primaria esta com **ficha
  conferida, nao lida**; a enumeracao exaustiva verifica a aritmetica da deducao, nao o
  enunciado;
- a tabela `cmCurvas` de `codigo/conjectura_ressonador.js` continua com 3 curvas
  mal-rotuladas (item 1). Esta nota nao a corrigiu (proibido editar `codigo/`) e nao rodou
  nada nas curvas erradas (fora da faixa `D` autorizada).

## Achado nao previsto (OBRIGATORIO — responda mesmo que seja "nenhum")

**`1.2064 ± 0.0076`.** E o `excesso` medido em `q = 5` para a curva **sem CM**
`y² = x³ + 3x + 5`, `p <= 10^6`, 78 495 primos (`s4_generica.js`, checkpoint
`ck_generica_1000000.json`, primeira linha da tabela "item 5: excesso por q"). O
classificador embutido em `codigo/conjectura_ressonador.js`, linha 111, e
`observado = excesso > 1.2 ? "AMP" : excesso < 0.8 ? "SUP" : "NEU"`. O valor predito
sem CM para `q=5` e `1.1979` (`s2_predicao.js`, coluna `exc_generica`).

Nao interpreto, nao promovo, nao redireciono o ciclo.

## Desfecho

**Arquivada em 2026-08-02** (decisao do diretor, ciclo 2) **por bifurcacao (A) atingida na
forma limpa: a linha morre como descoberta e se registra como validacao numerica da
literatura (Artigo 5.3).**

Motivo completo, para nao ser relido como desistencia:

1. **O criterio de morte pre-registrado no `B-001` disparou com folga.** Ele pedia
   `ratio_real` dentro de `⟨ratio_null⟩ ± 2σ` em **>= 2** discriminantes; saiu **7/7**, maior
   desvio `0.62σ` em `10^6` e `1.69σ` em `10^5`. Nao ha residuo para perseguir.
2. **As duas pre-condicoes de leitura passaram**, logo o resultado se le: o zero **nao** esta
   deslocado (item 4, `pseudo/⟨null⟩ ∈ [0.9961, 1.0040]`, seeds disjuntos) e a celula
   construida **passou** a predicao pre-registrada (item 5, generica em `[0.968, 1.050]`
   contra `[2.58, 2.94]` nas CM). A bifurcacao **(C) nao disparou**.
3. **Nao ha o que propor.** Uma proposta exige tese com nulo previsto; aqui o nulo **e** a
   explicacao, e o valor absoluto ja e predito com **zero parametro ajustado**
   (`excesso₊ = q(3q-4)/(2(q-1)²)`, `excesso₋ = q(q+2)/(2(q²-1))`, 87/87 pares `(D,q)` com
   `|z_bin| <= 1.12`). Formalizar isso como proposta seria pre-registrar uma identidade da
   teoria CM — exatamente o que o `AGENTS.md` §44 barra.
4. **Fecha a clausula 2 de `OP-029`** (a clausula 1 ja estava fechada por `C-106`).
   Registrado no `ROADMAP` como atualizacao da coluna `Notas`, sem mover a linha de secao —
   mover e do curador.

**O que esta nota NAO faz, e o proximo ciclo nao deve ler que faz:** nao contesta, nao
promove e nao rebaixa `C-010`, que continua **CONFIRMADO** exatamente como esta. O que ela
estabelece e a **atribuicao** (`LT-015`): o excesso e corolario da lei de decomposicao CM,
nao residuo aritmetico da escolha de `π` primario / `χ₆`. As duas ressalvas que a nota manda
carregar (fonte primaria do item 2 **nao lida**; `cmCurvas` mal-rotulada em
`codigo/conjectura_ressonador.js`) foram transportadas para o `LOG_PESQUISA.md` e para o
`ROADMAP` (`OP-048`, `OP-047`) — nao morrem com a nota.

**Achado nao previsto — endereçado (nao ignorado):** o `1.2064 ± 0.0076` da curva **sem CM**
em `q=5`, contra o limiar fixo `excesso > 1.2 ⟹ "AMP"` da linha 111 do fonte, foi
**acatado e registrado como `OP-047`**. Ver o registro do ciclo 2 no `diario.md`.
