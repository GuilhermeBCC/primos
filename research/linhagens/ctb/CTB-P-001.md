---
id: CTB-P-001
tipo_documento: investigacao.proposta
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-03
atualizado_em: 2026-08-10
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito, reclassificado
> ou atualizado. Nenhum campo epistemológico foi atribuído no cabeçalho — classificar
> rigor e estado é ato do revisor, não da conversão.
>
> - **origem legada:** `obsidian/labs/crivo_tensorial_bridge/pesquisa/propostas/CTB-P-001-v-hat-tende-a-O1-nao-a-ln-q.md`
> - **digest da origem:** `14b803aaf28255e8…`
> - **o original declara:** Status: em revisao (revisao adversarial despachada em 2026-08-03); classe de refutacao D3; teto declarado como validacao numerica de heuristica conhecida, nunca descoberta
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `hipotese_experimental`
> - **estado_epistemico:** `inconclusivo`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `referencia_primaria`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: cun_regime_ladder.py, btt_r3_validation.py, veredito.js, btt_cun_investigation.py, crivo_tensorial_bridge.py

---
# CTB-P-001. `v̂(k,x)` tende a `O(1)`, nao a `ln q` — a subida de `R(k)` e efeito de regime `x < q²`

Status: **em revisao** (revisao adversarial despachada em 2026-08-03)
Classe de refutacao: **D3** (decide entre dois modelos rivais e pode retirar a ressalva
"margem evaporando" que `C-111` carrega)
Classe do Artigo 3 (constituicao v2.1.0): **PREDICAO** — dois preditores rivais, ambos com
**zero parametro ajustado**
Teto de recompensa (Artigo 5.3): **validacao numerica de heuristica conhecida**. NUNCA
descoberta. Ver "Relacao com a literatura".
Custo estimado: 1 ciclo de confirmacao; teto de parede 90 min; pico de memoria < 2 GB.
Nota de origem: `N-001` (`lab/notas/N-001-cun-enunciavel-omega-fiorilli-martin.md`)
Diretor: escreveu esta proposta **sem** o bloco de criterios (Artigo 1.1).

---

## 0. Portao do brain (AGENTS.md §1) — consultado em 2026-08-03

| fonte | termos buscados | achado |
|---|---|---|
| `.research/RETRACTIONS.md` (13 retratacoes) | `CUN`, `Hooley`, `Parseval`, `variancia`, `C_k` | **nenhuma** retratacao toca CUN/BTT/variancia de Hooley. `R-04` retratou `C_k = O(k)` **forte**, o que deixa `C-003` (`C_k ≤ k ln k`) do lado certo. Nada aqui esta morto |
| `REGISTRY.md` | `CUN`, `Hooley`, `Fiorilli`, `Parseval`, `BTT`, `C-109/110/111` | `C-109` ✅ (No-Go de Parseval, R4, **ja rebaixado a "verificacao/reconstrucao independente"** por varredura de literatura); `C-110` ✅ (CUN **Forte** e FALSA); `C-111` ✅ (reducao condicional, com a ressalva *"CUN verificada in-regime (`x≥q²`) so para `k≤5`; `R(k)` cresce 0.045→0.80 (margem evaporando), assintotico **em aberto**"*) |
| `.research/STATE.md` / `F-04` | idem | fronteira 🔒 "resolvida por teorema, nenhum proximo passo na rota de variancia" |

**Leitura, e ela determina o enquadramento desta proposta:**

- **CONFIRMADO que nao se re-pesquisa:** a identidade de Parseval (`C-109`) e a falsidade da
  CUN Forte (`C-110`). Esta proposta **nao** as toca.
- **EXPLICITAMENTE EM ABERTO no proprio `C-111`:** o comportamento assintotico de `R(k)` e a
  ressalva "margem evaporando". E exatamente o alvo desta proposta — nao ha re-pesquisa.
- **Ausencia registrada (§17, nao prova originalidade):** nenhum claim do `REGISTRY` afirma o
  valor limite de `v̂(k,x)` para `k` fixo e `x → ∞`. A ausencia **nao** e alegacao de
  ineditismo; a "Relacao com a literatura" abaixo declara o resultado como conhecido.
- **Defeito encontrado no proprio `C-109`, que NAO e corrigido aqui:** o campo de evidencia diz
  *"F–M Thm 1.2 da, incondicionalmente, `G(x;q)=Ω(x(log₃x)²)` para todo `q` fixo"*. A `N-001`
  leu o PDF primario e mostrou que esse enunciado e o **Theorem 1.4**; o Theorem 1.2 tem `q`
  amarrado a `x` por `q ≍ h(x_q)`. **Corrigir `C-109` e insercao no `brain/` e so o dono
  aprova (§41 / Artigo 7.6).** Registrado como pendencia em `estado.md` e no `ROADMAP`.

---

## 1. Hipotese-alvo

Hipotese **nova**, pre-registrada aqui pela primeira vez (`hipoteses.md` do lab esta vazio):

> **CTB-H-001.** Para `k` fixo e `q = P_k#`, no regime em que a CUN e enunciada (`x ≥ q²`),
> `v̂(k,x) = V_Λ(x;q)/x` e uma quantidade **`O(1)` em `x`** — nao cresce para `ln q`. Em
> consequencia, a subida observada de `R(k) = v̂/(k ln k)` de `0,10` para `0,60` **nao e uma
> tendencia em `k`**: e um efeito do parametro `x/q²`, que despenca de `2,8·10⁵` (`k=2`) para
> `3,8·10⁻⁶` (`k=7`) ao longo da mesma tabela.

**Criterio de morte (declarado antes de qualquer medicao):** se, nas faixas frescas, `v̂(k,x)`
para `k` fixo **subir** em direcao a `ln q` conforme `x` cresce dentro do regime `x ≥ q²`, a
hipotese esta morta e o rival `H_A` vence. Tentativas permitidas nesta linha: **2**
(Artigo 6.3); esta e a **1ª**.

**Por que isto importa e nao e cosmetico.** A ressalva "margem evaporando" de `C-111` foi
formada sobre uma tabela cujos valores mais altos de `R(k)` (`k = 6,7`, `R = 0,52…0,60`) foram
medidos com `x/q² ≤ 1,1·10⁻²` — isto e, **fora do regime que a cota descreve**. Se `CTB-H-001`
sobreviver, a ressalva de `C-111` esta apoiada em pontos que nao falam sobre `C-111`.

---

## 2. Modelos rivais (Artigo 3 — todos com zero parametro ajustado)

Sejam `q = P_k#`, `φ(q) = Π(p_i − 1)`, e `v̂(k,x) = var_a · φ(q) / x` (nome exato no
codigo — ver §3).

1. **`H_A` — heuristica de Hooley / Montgomery, e a base declarada do proprio lab.**
   `analise_asintotica_cun.md` §5 funda a validade assintotica da CUN em `G(x;q) ~ x log q`,
   donde
   ```
   v̂_HA(k,x) = ln q        (constante em x; 5.347 para k=4, 7.745 para k=5, 10.310 para k=6)
   ```
   Note que `ln(P_k#) ≈ k ln k` a menos de 5 partes em 100 para `k ≥ 4`, entao `H_A` equivale a
   dizer que a cota CUN e **assintoticamente justa** (`R(k) → ~0,96`).

2. **`H_B` — cancelamento raiz-quadrada por caractere (o candidato).**
   Se `|ψ(x,χ)|² ≍ x` em media sobre os `φ(q) − 1` caracteres nao-principais (comportamento
   esperado sob GRH), entao pela identidade de Parseval que o proprio codigo verifica,
   ```
   v̂_HB(k,x) = (φ(q) − 1)/φ(q)     (≈ 0.979 para k=4, 0.998 para k=5, 0.9998 para k=6)
   ```
   ou seja `v̂ = O(1)`, e `R(k) → 1/(k ln k) → 0`.

3. **Nulo 1 — embaralhamento uniforme do multiconjunto `Λ`** (o da `N-001`; forma fechada
   verificada la a `0,01–0,28 σ` para `k ≥ 4`):
   ```
   v̂_null(k,x) = (1 − 1/φ(q)) · (Σ_{n≤x,(n,q)=1} Λ(n)²)/x   ≈  ln x − 1
   ```
   **Cresce com `x`.** Preserva: o multiconjunto exato de valores de `Λ`. Nao preserva: qual
   residuo recebe qual valor.

4. **Nulo 2 — replica pseudo-prima de mesma densidade (estilo Cramer).** Cada `n ≤ x` recebe
   peso `ln n` com probabilidade `1/ln n`, independente; potencias de primo incluidas na mesma
   proporcao empirica. Preserva: a **densidade local** de suporte e a escala dos pesos. Nao
   preserva: o multiconjunto exato de `Λ`, nem a estrutura multiplicativa.
   **E distinto do Nulo 1 no sentido do Artigo 3.2** — os dois diferem **no que preservam**
   (multiconjunto exato vs densidade), nao no modo de amostrar. *Este nulo e emprestado do lab
   `MER`, onde replicas pseudo-primas foram o instrumento que produziu um veredito
   (`LT-012`).*

**Separacao entre os rivais, e ela e a razao de o desenho ser barato.** Em `k = 5`, `x = 3·10⁸`:
`H_A` preve `7,745`; `H_B` preve `0,998`; o Nulo 1 preve `≈ 18,5`. Sao **tres valores separados
por fatores de 7,8× e 2,4×**, contra um erro numerico medido de `~10⁻⁹` (§6). Nenhum ajuste
pode reconciliar dois deles.

---

## 3. Desenho do experimento

### 3.1 Script (permanente, novo) — e por que o existente NAO serve

**`codigo/cun_regime_ladder.py`** (a criar; **nao** e script de scratch).

O existente `codigo/btt_r3_validation.py` **nao pode ser reusado acima de `x ≈ 10⁷`**, e isso
foi lido no fonte, nao suposto: `compute_von_mangoldt(limit)` (linhas 51-64) aloca
`np.zeros(limit+1, dtype=np.float64)` — **800 MB em `x=10⁸` e 8 GB em `x=10⁹`** — e marca as
potencias de primo com um laco CPython `for p in range(2, limit+1)`, que e linear em `x`
interpretado. O novo script **deve** usar crivo **segmentado** (segmentos de `≤ 10⁷`,
acumulando `spoke_sums` por residuo mod `q` sem nunca materializar `Λ` inteiro).

O caminho de agregacao deve reproduzir exatamente a algebra de `run_full_btt()`
(`btt_r3_validation.py`, linhas 69-118): media **empirica** `avg_psi = total_psi/phi_q` sobre os
residuos coprimos, `var_a = Σ_a (spoke_a − avg_psi)²/phi_q`, `v_hat = var_a·phi_q/x`.
Concordancia com `run_full_btt()` deve ser demonstrada nos pontos herdados (`k=4,5`,
`x=10⁷`) antes de qualquer ponto novo (Artigo 4.3 / §30).

**Ordem de execucao obrigatoria: do barato para o caro** (`LT-009`), com **checkpoint em JSON
gravado apos cada par `(k,x)` concluido**, antes de comecar o proximo. Se a tarefa for
interrompida, os pares ja fechados tem de sobreviver em disco.

### 3.2 Grade

| bloco | `k` | `x` | `x/q²` | por que |
|---|---|---|---|---|
| **A — nucleo (obrigatorio)** | 4, 5 | `10⁸`, `3·10⁸` | `2,3·10³ … 5,6·10¹` | 4 celulas **frescas e in-regime**; e onde `H_A` e `H_B` estao mais separados com custo baixo |
| **B — reproducao (obrigatorio)** | 4, 5 | `10⁷` | `227` / `1,87` | faixa **contaminada**, usada **so** para casar o novo script contra `run_full_btt()`. Nao entra em nenhum criterio |
| **C — degenerado (diagnostico)** | 2, 3 | `10⁸` | — | `φ(q) = 2, 8`: a `N-001` mostrou que o nulo nao resolve aqui. Entram como diagnostico, **nunca** como evidencia |
| **D — fronteira (declaradamente descartavel)** | 6 | `10⁹` | `1,11` | **primeiro ponto in-regime de `k=6` da historia do lab** (`q² = 9,018·10⁸`). Se estourar o teto de parede, **pular e registrar o motivo**, sem derrubar o resto |

Nulos: **≥ 20 seeds** por celula do bloco A em **cada** um dos dois nulos (§28). O
**orcamento de amostragem e parte do pre-registro** (`LT-017`): se o criterio do revisor exigir
percentil acima de `1 − 1/M`, o numero de seeds tem de subir junto ou a rota parametrica tem de
ser declarada **antes**, com a assimetria medida que a justifique.

### 3.3 Metricas — nomes exatos que o JSON de resultado DEVE conter

Herdadas de `run_full_btt()` (verificadas no fonte, `LT-006`): `k`, `x`, `q`, `phi_q`,
`var_a`, `v_hat`, `cun_bound`, `cun_ok`, `identity_err`, `max_chi`, `c_k`, `max_spoke`.

**Metricas novas — nenhum script do lab as emite hoje; `cun_regime_ladder.py` tera de
emiti-las com estes nomes exatos:**

| nome exato | quantidade (§43: absoluto vs razao) |
|---|---|
| `x_sobre_q2` | razao `x/q²` |
| `R_medido` | razao `v_hat/cun_bound` |
| `v_hat_HA` | valor predito por `H_A`, absoluto: `ln q` |
| `v_hat_HB` | valor predito por `H_B`, absoluto: `(phi_q−1)/phi_q` |
| `errRelHA` | razao assinada `(v_hat_HA − v_hat)/v_hat` |
| `errRelHB` | razao assinada `(v_hat_HB − v_hat)/v_hat` |
| `errAbsRelMedianoHA` | mediana de `\|errRelHA\|` sobre as celulas do bloco A |
| `errAbsRelMedianoHB` | mediana de `\|errRelHB\|` sobre as celulas do bloco A |
| `deltaVHatEmX` | razao `v_hat(k, 3e8)/v_hat(k, 1e8)`, uma por `k` |
| `vNullShuffleMedia`, `vNullShuffleSigma`, `vNullShuffleMediana`, `vNullShuffleAssimetria` | do Nulo 1, 24+ seeds — **mediana e assimetria sao obrigatorias** (`LT-011`) |
| `vNullCramerMedia`, `vNullCramerSigma`, `vNullCramerMediana`, `vNullCramerAssimetria` | idem, Nulo 2 |
| `nSeedsShuffle`, `nSeedsCramer` | contagens absolutas |
| `percentilContraNuloShuffle`, `percentilContraNuloCramer` | percentil empirico de `v_hat` na distribuicao de cada nulo |
| `zeroCalibradoShuffle`, `zeroCalibradoCramer` | `⟨v̂⟩` de uma realizacao do proprio nulo medida **como se fosse o real**, contra um nulo fresco de **seeds disjuntos** (`LT-012`) |
| `identityErrMax` | maximo absoluto de `identity_err` na grade |
| `erroKahanVsIngenuo` | discrepancia absoluta entre acumulacao compensada e ingenua (Artigo 4.2) |
| `groundTruthPiOk` | booleano: `π(10⁸) = 5761455` conferido antes de qualquer resultado novo |

---

## 4. Faixas contaminadas

**Contaminadas (nao servem para criterio):** `k = 2..7` em `x = 10⁶` e `x = 10⁷` — tocadas pela
`N-001` (real, nulo de 24 seeds e jitter) e antes dela por `btt_r3_validation.py`.

**Frescas, nunca tocadas por este lab:** `x ≥ 10⁸`. Esta proposta **gasta** essa faixa, e o
gasto e deliberado: e o unico uso que a `N-001` deixou em aberto para ela. A propria `N-001`
§7 mostrou que a faixa **nao** deve ser gasta com a pergunta do no-go (alavanca nula: cem
ordens de magnitude em `x` compram menos de 2 unidades de `(log₃x)²`). A pergunta desta
proposta e outra e a alavanca aqui e alta — entre `10⁷` e `3·10⁸`, `H_A` e `H_B` continuam
separados por `7,8×` em `k=5`.

O criterio sera avaliado **exclusivamente** no bloco A (`x ∈ {10⁸, 3·10⁸}`), contra dois nulos
independentes e contra dois preditores de zero parametro.

---

## 5. Relacao com a literatura (Artigo 5 — postura padrao: redescoberta)

**Classificacao: CONHECIDO.** Nao ha alegacao de ineditismo nesta proposta.

- `H_A` e a conjectura de **Hooley** sobre a variancia `G(x;q) ~ x log q`, na forma que
  `analise_asintotica_cun.md` §5 adota.
- **Fiorilli & Martin, *A disproof of Hooley's conjecture*, arXiv:2008.05837** — lido em
  **fonte primaria** pela `N-001` (PDF, 20 paginas, extracao arquivada em
  `lab/scratch/fm_2008.05837_extracao.txt`). Theorem 1.1 refuta a conjectura de Hooley na forma
  `q → ∞` com `x`; Theorem 1.4 da `V_Λ(x;q) = Ω(x(log₃x)²)` para `q ≥ 3` **fixo**,
  incondicionalmente. *Precaucao do Passo 5.4 cumprida:* a primeira leitura via HTML derivado
  (`ar5iv`) atribuia conteudo errado ao Theorem 1.2 e foi **descartada**.
- `H_B` e a heuristica padrao de **cancelamento raiz-quadrada** (`|ψ(x,χ)| ≍ √x`), consequencia
  esperada de GRH. Nao e resultado deste lab.

**Consequencia formal:** um veredito CONFIRMADO aqui entra como **"validacao numerica da
literatura"** (Artigo 5.3). O que seria novo — e e modesto — e a **localizacao do regime**: em
que `x/q²` a tabela do lab deixa de falar sobre a cota que ela alega testar.

**Compatibilidade com o Theorem 1.4, e ela e o ponto fino.** `H_B` diz `v̂ = O(1)` na faixa
alcancavel; o Theorem 1.4 diz que `v̂` e **ilimitada** em `x`. As duas convivem: o `Ω` e um
`limsup` ao longo de uma sequencia **esparsa** que depende de `q` e que o artigo nao localiza, e
cresce como `(log₃x)²` — de `10⁶` a `10⁹` isso soma `0,30`. **Nenhuma medicao desta grade pode
ser lida como evidencia contra o Theorem 1.4**, e o parecer do revisor deve travar qualquer
frase nessa direcao.

---

## 6. Analise de erro numerico prevista (Artigo 4)

- **Oraculo e ground truth (4.3):** o script **comeca** conferindo `π(10⁸) = 5761455` (tabelado)
  e so entao produz resultado novo. `groundTruthPiOk` registra isso.
- **Rota independente (4.1):** `var_a` calculado por residuos e por caracteres (FFT) tem de
  concordar; `identity_err ≤ 10⁻⁹` foi o medido em todos os 12 pontos da `N-001`, e a `N-001`
  tambem casou o caminho `numpy` do scratch contra `run_full_btt()` a `2,45·10⁻¹²` absoluto.
  O sinal a distinguir (`|v̂_HA − v̂_HB| = 6,75` em `k=5`) esta **~10⁹ vezes acima** do erro de
  ponto flutuante — folga contra o fator 1000 exigido.
- **Kahan (4.2):** `erroKahanVsIngenuo` e emitido; divergencia relevante e **alarme que pausa a
  promocao**, nao numero a discutir depois.
- **Ressalva de escala:** a soma `total_psi` em `x = 10⁹` tem ~5·10⁷ termos de magnitude ~20;
  acumulacao ingenua em float64 e o cenario em que 4.2 morde. Por isso o bloco D e o unico que
  pode ser descartado sem derrubar a proposta.

---

## 7. Gate de tautologia (AGENTS.md §44 / Artigo 3.4) — respondido, nao adiado

A tese **nao** e uma formula fechada sobre quantidade aritmetica, e o gate mesmo assim se
aplica, porque a `N-001` estabeleceu uma identidade vizinha que **seria** vazia:

- **O que E identidade formal e por isso NAO e a tese:** `v̂ = var_a·φ(q)/x = V_Λ(x;q)/x` vale
  para **qualquer** sequencia de pesos, nao so `Λ`. E algebra, rigor R0, e a `N-001` a usa
  apenas como **ponte referencial** (o objeto deste lab e o objeto do teorema — uma questao de
  correcao semantica, classe `LT-003`, nunca de descoberta). **Nenhum criterio desta proposta
  deve premiar essa identidade.**
- **O que NAO e identidade e por isso E a tese:** o **valor** de `v̂` e o **sinal da sua
  variacao em `x`** a `k` fixo. Trocar `Λ` por pesos arbitrarios de mesma soma muda `v̂`; e
  exatamente isso que o Nulo 1 mede, e ele da `ln x − 1`, nao `O(1)`. A distancia entre
  `v̂_real` e `v̂_null` e o conteudo aritmetico, e ela e mensuravel.
- **Avaliacao fora do dominio:** `H_B` preve `(φ(q)−1)/φ(q)`, que depende **so** da estrutura de
  grupo. Se a tese valesse tambem para pesos sem conteudo aritmetico, o Nulo 1 a satisfaria —
  e ele nao satisfaz, por um fator de `ln x`. **O gate esta passado por medida, nao por
  argumento.**

---

## 8. Fraqueza que o diretor levanta contra a propria proposta (pre-mortem, Passo 5.3)

Peco **severidade maxima** do revisor nestes cinco pontos. Os tres primeiros sao, na minha
avaliacao, os que mais provavelmente matam a proposta.

1. **A base empirica in-regime e uma celula so, e o efeito nela e de 8 %.** Dos pares
   in-regime que a `N-001` mediu, `k=2` (`0,1847 → 0,0131`) e `k=3` (`0,1035 → 0,0798`) sao
   **degenerados** (`φ(q) = 2, 8`; a propria nota manda nao ler como sinal). Sobra `k=4`:
   `R = 0,2503 → 0,2300`, uma **queda de 8 %**, contra um `v̂` que a propria nota descreve como
   oscilante. **Se o revisor julgar que 8 % em uma celula nao sustenta uma tese direcional, ele
   esta certo e a proposta deve ser devolvida.** Minha defesa e que o desenho nao pede que a
   tendencia ja esteja estabelecida — pede que ela seja **testada** onde os rivais estao
   separados por `7,8×`; mas reconheco que isso desloca todo o peso para dados que ainda nao
   existem.
2. **`H_B` pode ser vaga demais para ser refutavel.** `v̂ = O(1)` nao proibe `v̂ = 5`. Fixei o
   valor em `(φ(q)−1)/φ(q) ≈ 1` para torna-lo pontual, mas a heuristica de cancelamento
   raiz-quadrada so entrega `|ψ(x,χ)|² ≍ x` **em media e a menos de constante**. Um resultado
   como `v̂(5, 3·10⁸) = 2,5` nao e `1` nem `7,7` e **nao decide nada** — e o desenho nao tem
   hoje uma regra para essa zona morta. O revisor precisa fechar essa zona no bloco de
   criterios ou devolver.
3. **`v̂` a `k` fixo pode simplesmente oscilar, e eu estaria lendo ruido como tendencia.** Com
   duas escalas frescas (`10⁸`, `3·10⁸`, so `3×` de separacao) e um observavel que em `k=2`
   variou por fator `14,1` entre escalas vizinhas, a estatistica `deltaVHatEmX` tem pouca
   protecao contra flutuacao. Uma terceira escala ajudaria e nao a pedi, para nao estourar o
   custo — **e uma escolha minha, e e atacavel**.
4. **Artigo 3.2 pode nao ser alcancavel com este orcamento** (`LT-017`). O artigo exige a
   estatistica real **alem do percentil 99** em **2 nulos distintos**. Com 20-24 realizacoes
   nao existe `p99` empirico — a resolucao para em `~p95`. Ou o revisor exige `M ≥ 100` (e o
   custo do bloco A sobe junto), ou declara a rota parametrica **antes**, com a assimetria
   medida que a justifique. **Nao escondi isto num rodape porque foi assim que a `N-001` teve
   de qualificar a propria separacao em `k = 2,3`.**
5. **O bloco D (`k=6`, `x=10⁹`) pode nao caber no teto de parede**, e e o unico ponto que
   testaria a tese onde ela e mais interessante (`k` alto, primeira vez in-regime). Ja o
   declarei descartavel — mas se ele cair, a proposta responde sobre `k = 4,5` e **cala** sobre
   exatamente o regime que gerou a ressalva de `C-111`. O revisor deve decidir se isso e
   aceitavel ou se o bloco D e obrigatorio.

**Riscos que considerei e julgo cobertos** (registro para o revisor discordar se quiser):
o nulo fraco demais (`LT-004`) — coberto, sao dois nulos que diferem no que preservam;
zero nao calibrado (`LT-012`) — coberto por `zeroCalibradoShuffle`/`Cramer` com seeds
disjuntos; razao contra media assimetrica (`LT-011`) — coberto, mediana e assimetria sao
metricas obrigatorias; ajuste saturado (`LT-007`) — **nao ha ajuste nenhum nesta proposta**, e
o ajuste `R(k) = L − c/k^d` continua proibido pelo item 6 do `LOG_PESQUISA.md`.

---

## 9. Criterios (escrito EXCLUSIVAMENTE pelo revisor adversarial — Artigo 1.1/1.2)

*Deixado em branco pelo diretor, deliberadamente. O revisor escreve aqui o bloco de criterios*
*(cerca `json criterios`) com mandato de maxima severidade, ciente de que o motor de veredito e*
*`_governanca/ferramentas/veredito.js` e de que a margem do Artigo 2.4 (falha relativa ≥ 0,25*
*⟹ REFUTADO) se aplica a cada regra.*
*(Cerca literal removida desta nota pelo revisor — ver defeito 4 em 10.1: ela e o primeiro*
*casamento de `indexOf` em `extrairCriterios()` e faria o motor abortar antes de ler o bloco.)*

**Preenchido pelo revisor adversarial em 2026-08-04.** O bloco abaixo e a unica definicao de
CONFIRMADO/REFUTADO/INCONCLUSIVO desta proposta. O diretor nao pode edita-lo (Artigo 1.3): so
aceitar a proposta como esta ou retira-la.

**Contrato de emissao (parte do pre-registro, nao detalhe de implementacao).** O motor
(`veredito.js`, linhas 29-46) exige que **cada** `metrica` e cada `referencia` esteja presente
no JSON de metricas como **numero** — `typeof !== "number"` lanca excecao. Consequencias
obrigatorias, verificadas no fonte:

- **Booleano quebra o motor.** `cun_ok` (emitido por `run_full_btt()`) e `groundTruthPiOk`
  (§3.3) sao booleanos e **nao podem** ser usados como estao. `groundTruthPiOk` tem de ser
  emitido como **1 ou 0**. `cun_ok` nao entra em regra nenhuma.
- **O motor consome um JSON PLANO de escalares.** As metricas da §3.3 sao **por celula**; o
  motor nao agrega. As chaves abaixo (sufixos `...MaxBlocoA`, `...Min`, `log10...`) sao as
  **agregacoes pre-registradas** das metricas da §3.3, com formula fechada. O script
  `cun_regime_ladder.py` tem de emitir a §3.3 inteira **por celula** (auditoria) **e** este
  bloco plano (veredito).
- **Ausencia de qualquer chave abaixo faz o motor lancar excecao** — falha fechada, sem
  veredito. E o comportamento desejado: nao existe passagem silenciosa.
- **`log10(0)` nao existe em JSON.** Se uma discrepancia for exatamente zero, emitir `-300`.
- Comparadores suportados pelo motor (linhas 48-63): `<`, `<=`, `>`, `>=` e as versoes
  prefixadas `abs<`, `abs<=`, `abs>`, `abs>=`. **Nao ha percentil, razao, igualdade nem logica
  condicional.** Toda regra abaixo usa somente comparadores existentes, e a conjuncao e **dura**
  (todas passam ⟹ CONFIRMADO; qualquer falha relativa ≥ 0,25 ⟹ REFUTADO; senao INCONCLUSIVO).

```json criterios
{
  "proposta": "CTB-P-001",
  "classe_artigo_3": "PREDICAO",
  "revisor": "revisao-adversarial T-002, 2026-08-04",
  "escopo_de_avaliacao": "Somente as 4 celulas do bloco A: (k=4,x=1e8), (k=4,x=3e8), (k=5,x=1e8), (k=5,x=3e8). O bloco B entra APENAS na regra G4 (reproducao). Os blocos C (k=2,3) e D (k=6,x=1e9) NAO entram em nenhuma regra e nenhum numero deles pode ser usado para sustentar ou derrubar o veredito.",
  "contrato_de_metricas": {
    "groundTruthPiOk": "1 se pi(1e8)=5761455 foi conferido ANTES de qualquer resultado novo, senao 0. Numerico, nunca booleano.",
    "nCelulasBlocoA": "numero de celulas do bloco A efetivamente concluidas e presentes na agregacao.",
    "xSobreQ2MinBlocoA": "minimo de x_sobre_q2 sobre as celulas do bloco A.",
    "log10ConcordanciaBlocoBRelMax": "log10 do maximo, sobre as 2 celulas do bloco B, de |v_hat_novo - v_hat_runfullbtt| / v_hat_runfullbtt.",
    "log10IdentityErrRelMax": "log10 do maximo, sobre TODAS as celulas executadas, de identity_err / var_a.",
    "log10ErroKahanRelMax": "log10 do maximo, sobre TODAS as celulas executadas, de erroKahanVsIngenuo / x.",
    "sLogRivaisMaxBlocoA": "maximo sobre as celulas do bloco A de s = ln(v_hat/v_hat_HB) / ln(v_hat_HA/v_hat_HB). Posicao logaritmica de v_hat entre os dois rivais: s=0 em H_B, s=1 em H_A, s=0.5 no ponto medio geometrico. Valor neutro CONSTANTE por construcao (LT-018).",
    "errAbsRelMedianoHA": "como §3.3: mediana de |errRelHA| sobre as celulas do bloco A.",
    "errAbsRelMedianoHB": "como §3.3: mediana de |errRelHB| sobre as celulas do bloco A.",
    "deltaVHatEmXMaxBlocoA": "maximo sobre k em {4,5} de deltaVHatEmX = v_hat(k,3e8)/v_hat(k,1e8).",
    "nSeedsShuffleMin": "minimo de nSeedsShuffle sobre as celulas do bloco A.",
    "nSeedsCramerMin": "minimo de nSeedsCramer sobre as celulas do bloco A.",
    "fracaoNuloAcimaDoRealShuffleMin": "1 - (maximo sobre o bloco A de percentilContraNuloShuffle), com percentilContraNuloShuffle = fracao das realizacoes do nulo cujo v_null <= v_hat real. Forma complementar deliberada: o Artigo 2.4 e mal-condicionado com alvo ~0.",
    "fracaoNuloAcimaDoRealCramerMin": "idem, Nulo 2 (replica pseudo-prima).",
    "razaoZeroCalibradoShuffleMaxBlocoA": "maximo sobre o bloco A de |zeroCalibradoShuffle / vNullShuffleMediana - 1|, com seeds disjuntos (LT-012).",
    "razaoZeroCalibradoCramerMaxBlocoA": "idem, Nulo 2."
  },
  "regras": [
    {
      "id": "G1-ground-truth",
      "descricao": "Artigo 4.3: o programa novo COMECA conferindo pi(1e8)=5761455.",
      "metrica": "groundTruthPiOk",
      "comparador": ">=",
      "valor": 1
    },
    {
      "id": "G2-grade-completa",
      "descricao": "As 4 celulas do bloco A tem de existir. Fecha a brecha de agregar o maximo sobre um subconjunto favoravel.",
      "metrica": "nCelulasBlocoA",
      "comparador": ">=",
      "valor": 4
    },
    {
      "id": "G3-regime-LT019",
      "descricao": "LT-019: toda celula que sustenta a tese tem de estar folgadamente dentro do regime x>=q^2. O minimo declarado do bloco A e 18.74 (k=5, x=1e8).",
      "metrica": "xSobreQ2MinBlocoA",
      "comparador": ">=",
      "valor": 10
    },
    {
      "id": "G4-reproducao-bloco-B",
      "descricao": "Artigo 4.3 / §30: o crivo segmentado novo tem de reproduzir run_full_btt() nos pontos herdados antes de valer qualquer ponto novo. Precedente medido pela N-001: ~1e-12 relativo.",
      "metrica": "log10ConcordanciaBlocoBRelMax",
      "comparador": "<=",
      "valor": -9
    },
    {
      "id": "G5-identidade-parseval-relativa",
      "descricao": "Artigo 4.1. Guarda RELATIVA (identity_err/var_a), nao absoluta: o 1e-9 absoluto da N-001 foi medido em x<=1e7 e nao se transporta para x=3e8, onde var_a e ~1e7.",
      "metrica": "log10IdentityErrRelMax",
      "comparador": "<=",
      "valor": -10
    },
    {
      "id": "G6-kahan",
      "descricao": "Artigo 4.2: divergencia entre acumulacao compensada e ingenua, relativa a x. Falha aqui pausa a promocao.",
      "metrica": "log10ErroKahanRelMax",
      "comparador": "<=",
      "valor": -6
    },
    {
      "id": "C1-posicao-log-entre-rivais",
      "descricao": "REGRA PRINCIPAL. Fecha a zona morta da §8.2. v_hat tem de cair na metade H_B do intervalo logaritmico entre os dois rivais, com margem, em TODAS as 4 celulas. s=1 (H_A exato) e s=1.40 (nulo) reprovam por larga margem; o ponto in-regime existente k=5,x=1e7 daria s=0.5695, que REPROVA. A regra pode falhar.",
      "metrica": "sLogRivaisMaxBlocoA",
      "comparador": "<=",
      "valor": 0.45
    },
    {
      "id": "C2-vitoria-preditiva-artigo-3-1",
      "descricao": "Artigo 3.1 (classe PREDICAO), endurecido de 0.8 para 0.5. NAO e regra portante: a normalizacao (P - v_hat)/v_hat da §3.3 limita |errRelHB|<1 sempre que v_hat>v_hat_HB, o que favorece o preditor menor por construcao. Mantida por exigencia constitucional.",
      "metrica": "errAbsRelMedianoHB",
      "comparador": "<=",
      "referencia": "errAbsRelMedianoHA",
      "fator": 0.5
    },
    {
      "id": "C3-criterio-de-morte-em-x",
      "descricao": "Forma mecanica do criterio de morte da §1 ('se v_hat subir em direcao a ln q conforme x cresce dentro do regime'). Nota: H_A e H_B preveem AMBOS 1.00 aqui; o nulo preve 1.06. A regra falsifica a tese, nao discrimina os rivais.",
      "metrica": "deltaVHatEmXMaxBlocoA",
      "comparador": "<=",
      "valor": 1.25
    },
    {
      "id": "N1-orcamento-shuffle",
      "descricao": "LT-017 + Artigo 3.2: p99 empirico exige M>=100. Os >=20 seeds da §3.2 resolvem so ~p95 e nao satisfazem o artigo nem em principio. A rota parametrica fica PROIBIDA nesta proposta.",
      "metrica": "nSeedsShuffleMin",
      "comparador": ">=",
      "valor": 100
    },
    {
      "id": "N2-orcamento-cramer",
      "descricao": "Idem, Nulo 2.",
      "metrica": "nSeedsCramerMin",
      "comparador": ">=",
      "valor": 100
    },
    {
      "id": "N3-nulo-shuffle-p99",
      "descricao": "Artigo 3.2, nulo 1. Forma complementar: >=0.99 das realizacoes acima do real, em todas as celulas do bloco A. Cauda inferior, porque o real e MENOR que o nulo (primos mais uniformes que o acaso).",
      "metrica": "fracaoNuloAcimaDoRealShuffleMin",
      "comparador": ">=",
      "valor": 0.99
    },
    {
      "id": "N4-nulo-cramer-p99",
      "descricao": "Artigo 3.2, nulo 2 (distinto do 1 no que PRESERVA: densidade local vs multiconjunto exato).",
      "metrica": "fracaoNuloAcimaDoRealCramerMin",
      "comparador": ">=",
      "valor": 0.99
    },
    {
      "id": "N5-zero-calibrado-shuffle",
      "descricao": "LT-012: uma realizacao do proprio nulo medida como se fosse o real, contra nulo fresco de seeds DISJUNTOS, tem de devolver o valor neutro. Pega pipeline que fabrica separacao.",
      "metrica": "razaoZeroCalibradoShuffleMaxBlocoA",
      "comparador": "<=",
      "valor": 0.6
    },
    {
      "id": "N6-zero-calibrado-cramer",
      "descricao": "Idem, Nulo 2.",
      "metrica": "razaoZeroCalibradoCramerMaxBlocoA",
      "comparador": "<=",
      "valor": 0.6
    }
  ]
}
```

**Mapa de decisao que o bloco acima produz (calculado, nao estimado).** Com
`v̂_HB(4)=0,979167`, `v̂_HA(4)=ln 210=5,347108`, `v̂_HB(5)=0,997917`, `v̂_HA(5)=ln 2310=7,745003`,
a regra `C1` (alvo `s ≤ 0,45`; Artigo 2.4 ⟹ REFUTADO em `s ≥ 0,5625`) equivale a:

| `k` | CONFIRMADO se `v̂ ≤` | INCONCLUSIVO em | REFUTADO se `v̂ ≥` |
|---|---|---|---|
| 4 | **2,102** | `2,102 … 2,544` | **2,544** |
| 5 | **2,509** | `2,509 … 3,160` | **3,160** |

Vale a **pior** celula das quatro. Para referencia: `H_A` prediz `5,347`/`7,745` (REFUTADO por
larga margem), o Nulo 1 prediz `≈ 17,4` em `x=10⁸` (REFUTADO), e o unico ponto in-regime de
`k=5` ja medido (`v̂=3,2050` em `x=10⁷`, `x/q²=1,87`) cairia em **REFUTADO**. A proposta parte,
portanto, de uma posicao em que o dado existente a reprovaria — e a tese e exatamente que esse
valor **cai** quando `x/q²` sobe de `1,87` para `18,7` e `56,2`.

## 10. Parecer do revisor adversarial

Revisao conduzida sob mandato de maxima severidade (Artigo 1.2), com contexto restrito a: esta
proposta, a nota `N-001`, a constituicao v2.1.0, `LICOES-TRANSFERIVEIS.md`, o fonte de
`codigo/btt_r3_validation.py` e o fonte de `_governanca/ferramentas/veredito.js`. Nada foi
executado. A faixa `x ≥ 10⁸` nao foi tocada por esta revisao e nenhum numero dela foi usado
para decidir nada — o que a proposta pede e **gasta-la**, e o parecer decide se o gasto vale.

### 10.1 Conferencia de nomes de metrica no fonte (`LT-006`) — passou, com tres consertos

**Herdadas.** `run_full_btt()` (linhas 108-118) retorna exatamente:
`k, x, q, phi_q, var_a, v_hat, cun_bound, cun_ok, max_chi, c_k, identity_err, max_spoke`
(+ `fft_data`, `primes_sub`, `shape`, nao escalares). A lista da §3.3 esta **correta e
completa** — conferida chave a chave, nenhum nome inventado. `cun_bound = k·ln k` para `k>1`
(linha 106), logo `R_medido = v_hat/cun_bound` e legitimo.

**Novas.** Nenhum dos tres scripts do lab (`btt_r3_validation.py`, `btt_cun_investigation.py`,
`crivo_tensorial_bridge.py`) emite qualquer metrica da tabela nova da §3.3 — o que e esperado,
porque `cun_regime_ladder.py` ainda nao existe. O criterio nao fica inexequivel por isso, mas
**so** porque o bloco §9 fixa o contrato de emissao com formula fechada para cada chave. Tres
defeitos reais de exequibilidade foram encontrados e consertados no bloco, nao devolvidos:

1. **Booleano quebra o motor.** `veredito.js` linha 31 lanca excecao se a metrica nao for
   `number`. `groundTruthPiOk` esta declarado na §3.3 como **booleano** — uma regra sobre ele,
   como escrita, aborta o veredito. Consertado: emissao obrigatoria como `1`/`0`. `cun_ok` fica
   fora de qualquer regra pelo mesmo motivo.
2. **Metrica por celula nao e consumivel.** O motor le um JSON **plano de escalares** e nao
   agrega nada. Quase toda a §3.3 e por celula. Sem o contrato de agregacao do §9, nenhum
   criterio sobre `v_hat`, `R_medido`, `x_sobre_q2` ou `percentilContraNulo*` seria executavel.
   Consertado por chaves agregadas com formula explicita, **todas** derivadas de metricas da
   §3.3 ou de `run_full_btt()`.
3. **Comparador inexistente.** O motor suporta apenas `<`, `<=`, `>`, `>=` e `abs*`. Nao ha
   percentil, nao ha razao, nao ha igualdade e **nao ha logica condicional** — cada regra tem
   de fazer sentido isolada. Todas as 15 regras fazem.
4. **A proposta, como estava, abortava o motor antes de ler criterio nenhum.**
   `extrairCriterios()` (linhas 13-27) faz `indexOf` da cerca de abertura (crase-tripla seguida
   de `json criterios`) — o **primeiro** casamento no arquivo — e depois procura a proxima
   crase-tripla como fechamento. A
   nota em italico do diretor no topo da §9 continha a cerca literal escrita em prosa: o motor
   casaria **nela**, e leria como "bloco de criterios" o paragrafo de prosa entre aquela linha e
   a abertura do bloco verdadeiro, lancando erro de JSON. Nenhum veredito seria emitido, nunca,
   qualquer que fosse o resultado experimental. Consertado na propria §9 (a nota agora cita a
   cerca sem reproduzi-la). **Regra geral para os proximos pre-registros do lab: a cerca de
   abertura (crase-tripla + `json criterios`) so pode ser escrita uma vez no arquivo, e e a do
   bloco real; qualquer mencao em prosa tem de evitar a forma literal.**

### 10.2 Ponto (i) da §8 — 8 % de queda numa unica celula in-regime sustenta tese direcional?

**Nao sustenta, e o diretor esta certo em apontar isso.** Dos sete pontos in-regime da `N-001`,
`k=2` e `k=3` sao degenerados (`φ(q)=2,8`; a propria nota manda nao ler como sinal, e `k=2`
oscila por fator 14,1 entre escalas vizinhas), `k=5` em `x=10⁷` esta em `x/q²=1,87` — a borda
do regime —, e sobra `k=4`: `R = 0,2503 → 0,2300`. Uma queda de 8 % em **uma** celula, sobre
um observavel que a mesma nota descreve como oscilante, e **motivacao, nao evidencia**.

**Isto nao devolve a proposta, porque o desenho nao pede que a tendencia esteja estabelecida —
e o bloco de criterios agora garante mecanicamente que ela nao seja premiada.** A decisao esta
transferida para o **nivel** de `v̂` (`C1`), onde os rivais estao separados por `5,5×` em `k=4`
e `7,8×` em `k=5`, e nao para a deriva. A deriva sobrevive apenas como `C3`, e `C3` esta
declarada no proprio bloco como **falsificador**, nao como confirmador — pela razao aritmetica
que a §8.3 nao percebeu: **`H_A` e `H_B` preveem AMBOS `deltaVHatEmX = 1,00`**, porque `H_A`
diz `v̂ = ln q`, que e constante em `x`. A deriva em `x` **nao discrimina os dois rivais**; ela
so distingue os dois de um nulo que cresce como `ln x` (razao prevista `1,06` entre `10⁸` e
`3·10⁸`). Quem quisesse fundar a tese na deriva estaria medindo a coisa errada. Registrado,
e o bloco foi escrito para impedi-lo.

Consequencia aceita conscientemente: a §8.3 (duas escalas frescas, so `3×` de separacao) deixa
de ser fatal, porque a escada de escalas passa a ser sustentada pelo **nivel medido em cada uma
das quatro celulas** (`C1` e um maximo, nao uma media — Artigo 3.3 exigido em toda faixa, nunca
em media). Nao acrescentei uma terceira escala em `x`: isso seria alterar o desenho, o que o
revisor nao pode fazer.

### 10.3 Ponto (ii) da §8 — a zona morta de `H_B`, fechada por convencao cravada

Este era o defeito mais serio da proposta e e o que mais mudou. `v̂ = O(1)` nao proibe `v̂ = 5`;
`v̂ = 2,5` nao e `1` nem `7,7`. Sem regra, o experimento produziria um numero que ninguem
poderia ler — e, pior, que **cada leitor leria a favor da propria tese**.

**Convencao fixada, e ela e a regra `C1`:** a decisao e a **posicao logaritmica de `v̂` entre
os dois rivais**,
`s = ln(v̂/v̂_HB) / ln(v̂_HA/v̂_HB)`, com `s=0` em `H_B`, `s=1` em `H_A` e `s=0,5` no ponto medio
geometrico. Exige-se `s ≤ 0,45` em **todas** as quatro celulas.

Tres motivos para essa forma, e nao para um limiar direto sobre `R_medido`:

- **`LT-018` (limiar constante so e honesto se o valor neutro for constante).** Um corte fixo
  sobre `R_medido` seria desonesto: o valor previsto por `H_B` **nao** e constante em `k`
  (`1/(k ln k)` = `0,180` em `k=4`, `0,124` em `k=5`), enquanto o de `H_A` e praticamente
  constante (`0,964`/`0,962`). O ponto medio geometrico de `R` vale `0,417` em `k=4` e `0,346`
  em `k=5` — um limiar unico aplicaria testes de dureza diferente a cada `k`. Em `s`, o neutro
  e `0,5` **por construcao**, para todo `k`.
- **O onus fica com `H_B`.** `0,45` esta dentro da metade de `H_B`, com margem; e pela margem
  do Artigo 2.4 o REFUTADO so dispara em `s ≥ 0,5625`, ja dentro da metade de `H_A`. A faixa
  `0,45–0,5625` — o miolo da zona morta — cai em **INCONCLUSIVO**, que e o seu lugar honesto.
  Em numeros absolutos (tabela ao fim da §9): `v̂ = 2,5` **decide** — CONFIRMA em `k=5`
  (limite `2,509`) e e INCONCLUSIVO em `k=4` (limite `2,102`). O `2,5` da §8.2 deixou de nao
  decidir nada.
- **Nao e tautologico e nao ha rival espantalho.** `s=1` (`H_A` exato) reprova; `s≈1,40` (o
  nulo) reprova; e o unico ponto in-regime de `k=5` ja existente (`v̂=3,2050`) daria
  `s=0,5695` — **REFUTADO**. A regra tem, hoje, uma via de falha real e conhecida.

O que a convencao **nao** faz, e esta declarado: `C1` pode passar com `v̂` a um fator ~2,5 do
valor pontual de `H_B`. Isso e deliberado — a propria §8.2 admite que a heuristica de
cancelamento raiz-quadrada so entrega `|ψ|² ≍ x` a menos de constante, e exigir o valor pontual
criaria risco de **falso-refutado** contra um preditor que nunca alegou a constante. Ver a
clausula de escopo em 10.8: um CONFIRMADO nao valida `v̂ = (φ(q)−1)/φ(q)` como constante.

### 10.4 Ponto (iii) da §8 — Artigo 3.2 com o orcamento declarado: **nao e alcancavel; `M ≥ 100` fica obrigatorio**

Confirmado o diagnostico do diretor, e o conserto e o mais caro do parecer. Com `M = 20..24`
realizacoes, o percentil mais extremo empiricamente resolvivel e `~1 − 1/M ≈ p95..p96`
(`LT-017`); o Artigo 3.2 exige a estatistica real **alem do p99** em dois nulos distintos.
`20 ≥ 20` satisfaz o §28 (piso de reprodutibilidade) e **nao** satisfaz o Artigo 3.2 — sao
requisitos diferentes que vivem em documentos diferentes, que e exatamente o modo de falha
descrito na `LT-017`.

**Decisao: `M ≥ 100` por celula do bloco A em cada um dos dois nulos (`N1`, `N2`), e a rota
parametrica fica PROIBIDA nesta proposta.** Motivos: (a) a rota parametrica so seria admissivel
declarada antes **com a assimetria medida que a justifique**, e a proposta nao traz essa
medida — declara `vNullShuffleAssimetria` como metrica a coletar, o que e coleta *durante*, nao
justificativa *antes*; permiti-la seria autorizar escolha pos-hoc de distribuicao, isto e,
fishing; (b) `M = 100` e suficiente e nao mais que suficiente: com o real abaixo de todas as
realizacoes, `p ≤ 0,01` fica resolvido; (c) a §3.2 da propria proposta ja pre-autorizou o
aumento de custo ("o numero de seeds tem de subir junto").

**Forma da regra, e ela e uma correcao tecnica do motor, nao cosmetica.** Escrevi `N3`/`N4` na
forma complementar (`fracao do nulo acima do real ≥ 0,99`) em vez da forma direta
(`percentil ≤ 0,01`). Razao: o Artigo 2.4 mede falha **relativa** ao alvo, e com alvo `0,01` um
percentil observado de `0,05` — que ainda e uma separacao esmagadora — produziria falha
relativa `4,0` e **REFUTADO**. Com alvo `0,99`, o mesmo resultado produz falha relativa `0,04`
e INCONCLUSIVO. A forma direta injetaria uma via de falso-refutado puramente aritmetica. Mesma
correcao aplicada as guardas numericas via `log10` (`G4`,`G5`,`G6`): alvos proximos de zero sao
mal-condicionados sob o Artigo 2.4, alvos em escala logaritmica nao sao.

**Custo, declarado por honestidade e nao escondido:** `M ≥ 100` em dois nulos sobre quatro
celulas e o item dominante do orcamento e provavelmente estoura o teto de parede de 90 min
declarado na §0. A folga tem de sair do bloco D — ver 10.5. Se ainda assim nao couber, a saida
correta e **retirar a proposta** (Artigo 1.3), nunca reduzir `M`: `N1`/`N2` sao regras duras e
rodar com 24 seeds produz REFUTADO mecanico.

### 10.5 Ponto (iv) da §8 — o bloco D e **descartavel**, e agora e ativamente despriorizado

**Decisao: descartavel, e primeiro na fila do descarte.** Nenhuma regra do §9 referencia
qualquer numero de `k=6`. Tres razoes, em ordem de peso:

1. **`x/q² = 1,11` e a evidencia in-regime mais fraca que se pode produzir.** E a borda exata
   do dominio, e a `LT-019` — lição nascida **neste lab, nesta nota** — diz que medida na borda
   nao e evidencia sobre a cota. Fundar qualquer coisa numa celula em `x/q² = 1,11` repetiria,
   em espirito, o defeito que a `N-001` corrigiu (os `R(k)` altos de `k=6,7` medidos em
   `x/q² ≤ 1,1·10⁻²`). Por isso a regra `G3` exige `x/q² ≥ 10` em toda celula que sustenta a
   tese — o bloco A tem minimo `18,74` e passa; o bloco D nao passaria.
2. **E onde o Artigo 4.2 mais morde**, como a propria §6 reconhece (`x=10⁹`, `~5·10⁷` termos,
   acumulacao ingenua em float64).
3. **O orcamento liberado tem destino obrigatorio:** `M ≥ 100` nos nulos, que e requisito
   constitucional, enquanto o bloco D e curiosidade. Se o teto de parede apertar, **cai o bloco
   D antes de cair um unico seed.**

O custo disso e real e esta aceito: a proposta responde sobre `k = 4,5` e **cala** sobre
`k ≥ 6`, que e onde nasceu a ressalva "margem evaporando" de `C-111`. A clausula de escopo em
10.8 torna esse silencio vinculante — nenhuma frase de promocao pode extrapolar para `k ≥ 6`.

### 10.6 Defeitos adicionais encontrados pelo revisor (nao estavam na §8)

1. **A metrica `errRel*` da §3.3 e enviesada a favor do preditor menor — quase tautologica.**
   Com `errRelHB = (v̂_HB − v̂)/v̂` e `v̂_HB ≈ 1`, tem-se `|errRelHB| = 1 − 1/v̂ < 1` **sempre**
   que `v̂ > 1`, enquanto `|errRelHA|` e ilimitado. Um preditor espantalho "`v̂ = 0`" daria
   `|errRel| = 1` e venceria `H_A` sempre que `|errRelHA| > 1,25`. Isto e um teste que `H_B`
   quase nao pode perder. Consertado por rebaixamento: `C2` foi mantida (Artigo 3.1 e
   obrigatorio) e endurecida de `0,8` para `0,5`, mas esta declarada **nao portante** no proprio
   bloco; quem decide e `C1`, que e simetrica em escala logaritmica por construcao.
2. **A guarda `identity_err ≤ 10⁻⁹` herdada da `N-001` nao se transporta.** E um erro
   **absoluto**, medido em `x ≤ 10⁷`. Em `k=4, x=3·10⁸`, `var_a ≈ 8·10⁶` e os desvios por
   residuo sao diferencas de numeros da ordem de `6·10⁶` — o erro absoluto esperado sobe varias
   ordens sem que nada esteja errado. Um revisor desatento teria escrito `identity_err ≤ 1e-9`
   no bloco e criado um **falso REFUTADO por aritmetica de escala**. Consertado: `G5` e
   relativa (`identity_err/var_a`), com alvo `10⁻¹⁰` contra um precedente de `~10⁻¹³`.
3. **A faixa `x/q²` declarada na tabela da §3.2 esta errada.** O bloco A e anunciado como
   `2,3·10³ … 5,6·10¹`, mas o minimo real e `18,74` (`k=5, x=10⁸`), nao `56,2`; `56,2` e o
   valor de `k=5` em `3·10⁸`. Nao muda nenhuma celula e nenhuma celula sai do regime, mas e um
   numero errado num documento pre-registrado. Registrado aqui, e mecanizado por `G3` (que
   compara contra o minimo **medido**, nao contra a tabela).
4. **Os dois nulos sao formalmente distintos e praticamente redundantes.** Diferem no que
   preservam (multiconjunto exato vs densidade local), o que satisfaz a letra do Artigo 3.2.
   Mas **os dois valem `≈ ln x − 1`**: o embaralhamento por forma fechada verificada na `N-001`,
   e a replica de Cramer por `(1/x)·Σ_n (ln n)·(1/ln n)·ln n = (1/x)Σ ln n ≈ ln x − 1`. Em
   `x = 10⁸` isso da `≈ 17,4` para os dois, contra um real esperado de `1,3` a `3`. **Nenhum dos
   dois tem chance de vencer, e nenhum dos dois discrimina `H_A` de `H_B`** — os dois estao
   acima dos dois rivais. Consequencia registrada: `N3`/`N4` sao quase-gratuitas e **nao podem
   carregar a confirmacao**; elas so reafirmam o que a `N-001` ja mediu (os primos batem o
   acaso). Toda a carga esta em `C1`. Nao devolvo por isto porque construir um nulo que case a
   equidistribuicao de 1ª ordem mod `q` (`LT-002`) seria **redesenhar** o experimento, o que e
   competencia do diretor e nao do revisor.
5. **`H_A` e um rival ja meio morto.** Em `k=4, x=10⁷` (in-regime, `x/q²=227`), `H_A` erra por
   `4,2×`; e a conjectura de Hooley, na forma `q → ∞`, tem **disproof publicado** (F–M Thm 1.1).
   O torneio nao e equilibrado. Nao e defeito fatal — `H_A` e a base declarada do proprio lab
   (`analise_asintotica_cun.md` §5) e e o que sustenta a ressalva de `C-111`, entao derruba-la
   in-regime **e** o servico util —, mas confirma o teto de recompensa da §0: **validacao
   numerica de heuristica conhecida, nunca descoberta**, e o parecer trava qualquer upgrade.
6. **A segunda oracao da tese nao e testavel por este desenho.** A `CTB-H-001` afirma tambem
   que a subida de `R(k)` "nao e uma tendencia em `k`, e um efeito de `x/q²`". Para separar
   `k` de `x/q²` seria preciso comparar celulas **casadas em `x/q²`** entre `k` diferentes; no
   bloco A, `k=4` tem `x/q² ∈ {2268, 6803}` e `k=5` tem `{18,7; 56,2}` — os dois fatores
   continuam confundidos (casar `k=5` com `x/q²=2268` exigiria `x ≈ 1,2·10¹⁰`). O bloco de
   criterios portanto **nao testa** essa oracao, e nenhuma regra a premia. Severado, nao
   devolvido: a oracao 1 (`v̂` e `O(1)`, nao `ln q`, in-regime) e testavel, pre-registravel e
   suficiente para o alvo declarado da proposta.
7. **"Faixas disjuntas" (Artigo 3.3) e literalmente impossivel para uma estatistica cumulativa** —
   `[1,10⁸] ⊂ [1,3·10⁸]`. Convencao fixada: as duas faixas disjuntas exigidas pelo Artigo 3.3
   sao os **dois valores de `k`** (`k=4` e `k=5`), que sao objetos genuinamente disjuntos
   (modulos e grupos de caracteres distintos, `q=210` e `q=2310`), e as duas escalas em `x`
   entram como o teste de deriva `C3`. `C1` e um **maximo** sobre as quatro celulas exatamente
   para que a exigencia valha em toda faixa e nunca em media.
8. **Brecha de agregacao fechada.** Um maximo sobre "as celulas do bloco A" pode ser gamed
   omitindo a celula ruim. `G2` exige `nCelulasBlocoA ≥ 4`.

### 10.7 Gate de tautologia (§44 / Artigo 3.4) — passa, e agora passa **por medida mecanica**

A §7 da proposta responde o gate corretamente em prosa: a identidade `v̂ = V_Λ(x;q)/x` vale para
qualquer sequencia de pesos (R0, nao e a tese), e o que **nao** e identidade e o valor de `v̂`.
O bloco de criterios torna isso verificavel em vez de argumentado: **avalie o proprio nulo fora
do dominio aritmetico e ele reprova `C1`**. O embaralhamento uniforme — um objeto do mesmo
tipo, mesma algebra, mesmo caminho numerico, **sem conteudo aritmetico** — da `v̂ ≈ 17,4` em
`x=10⁸`, isto e `s ≈ 1,40` em `k=5`, contra o teto `0,45`: reprova por um fator `3,1`. Se a
regra principal fosse satisfeita por qualquer objeto do mesmo tipo, seria identidade formal;
ela nao e. **Nenhuma regra do bloco premia a identidade de Parseval** — `identity_err` aparece
apenas como guarda numerica (`G5`), nunca como evidencia, que e o uso correto.

### 10.8 Clausulas de escopo — vinculantes para a redacao de qualquer promocao

Sao parte do parecer e nao sao renegociaveis pelo diretor (Artigo 2.3 proibe recortar ou
reinterpretar veredito; estas clausulas delimitam **o que o veredito significa**, antes de ele
existir):

1. **Nada aqui e evidencia contra o Theorem 1.4 de Fiorilli–Martin.** O `Ω(x(log₃x)²)` e um
   `limsup` ao longo de uma sequencia esparsa dependente de `q`, e a §7 da `N-001` mediu que a
   alavanca computacional sobre ele e **nula** (cem ordens de magnitude em `x` compram menos de
   2 unidades de `(log₃x)²`). Um CONFIRMADO aqui significa "`v̂` e limitado e longe de `ln q` na
   faixa alcancada", jamais "`v̂` e limitado".
2. **Um CONFIRMADO nao valida `v̂ = (φ(q)−1)/φ(q)` como constante.** `C1` admite `v̂` a um fator
   ~2,5 desse valor. O que fica confirmado e a **classe** (`O(1)`, longe de `ln q`), nao a
   constante.
3. **Silencio obrigatorio sobre `k ≥ 6`** (blocos C e D fora de toda regra) e sobre a segunda
   oracao da §1 (efeito `k` vs efeito `x/q²`, confundidos no desenho — item 6 de 10.6).
4. **Teto de recompensa da §0 mantido literalmente:** validacao numerica de heuristica
   conhecida (Artigo 5.3). O unico item potencialmente novo e modesto e a **localizacao do
   regime**, e ele so pode ser enunciado com o `x/q²` de cada celula ao lado (`LT-019`).
5. **A correcao de `C-109` (Thm 1.2 → Thm 1.4) e a reescrita de `C-111` continuam pendencias do
   dono** (Artigo 7.6 / §41) e nao podem ser executadas por este ciclo, qualquer que seja o
   veredito.

### 10.9 Precedencia e citacoes ao `brain` — conferidas

A §0 cita `C-111`, `C-109`, `C-110` e `C-003` (via `R-04`) e o faz **corretamente**: nao
reintroduz o inexistente `C-035`, e nao repete a atribuicao errada do teorema — enuncia que o
`Ω` incondicional para `q` fixo e o **Theorem 1.4** (§0 e §5), registrando que o campo de
evidencia de `C-109` diz "Thm 1.2" como **defeito do REGISTRY a corrigir pelo dono**, nao como
premissa propria. O enquadramento tambem esta certo: `C-109` e `C-110` sao CONFIRMADOS e nao
sao re-pesquisados; o alvo e a ressalva assintotica que o proprio `C-111` declara **em aberto**.
*Observacao lateral, sem efeito no veredito:* o docstring de `codigo/btt_r3_validation.py`
(linha 5) ainda carrega `C-035` como ID da Ponte BTT — ID legado que **nao existe** no
`REGISTRY`. A proposta nao o copiou; o relatorio de execucao tambem nao deve copiar.

### 10.10 Por que ENDURECER e nao DEVOLVER

Os quatro pontos da §8 e os oito defeitos adicionais de 10.6 sao, todos, resolviveis por
criterio: limiar cravado com valor neutro constante (ponto ii), realocacao do peso probatorio do
drift para o nivel (ponto i), piso de amostragem obrigatorio (ponto iii), regra de exclusao de
bloco (ponto iv), guardas reescritas em forma bem-condicionada sob o Artigo 2.4, e clausulas de
escopo que impedem a leitura extrapolada. **Nenhum deles exige respecificar o modelo ou a
grade** — o unico que exigiria (separar efeito `k` de efeito `x/q²`) foi **severado** do
criterio, e a proposta continua respondendo uma pergunta bem-posta sem ele. Como cada devolucao
consome uma das duas tentativas do Artigo 6.3 desta linha (ja em 1/2), devolver por defeitos
que o bloco de criterios corrige seria gastar orcamento sem comprar rigor.

A severidade foi exercida onde ela protege: contra **falsa confirmacao**. O bloco tem 15 regras
em conjuncao dura, a regra principal reprova o valor in-regime que hoje existe (`s = 0,5695` em
`k=5, x=10⁷`), reprova `H_A` exato, reprova o nulo por fator `3,1`, e o orcamento de amostragem
subiu `4×` para que o Artigo 3.2 deixe de ser nominal.

**Condicao explicita de aceite:** ao aceitar, o diretor aceita `M ≥ 100` por celula em cada
nulo e a prioridade de descarte do bloco D sobre qualquer seed. Se isso nao couber no orcamento,
a acao correta e **retirar** a proposta (Artigo 1.3 / 6.2), nao rodar com menos.

**Veredito da revisao adversarial: APROVADA.**

## 11. Veredito

(a preencher apos o script de veredito; Artigo 2.2, resultado inapelavel)
