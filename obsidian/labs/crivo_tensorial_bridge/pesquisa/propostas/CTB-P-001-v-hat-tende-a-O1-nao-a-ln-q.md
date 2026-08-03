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

*Deixado em branco pelo diretor, deliberadamente. O revisor escreve aqui o bloco*
*```json criterios``` com mandato de maxima severidade, ciente de que o motor de veredito e*
*`_governanca/ferramentas/veredito.js` e de que a margem do Artigo 2.4 (falha relativa ≥ 0,25*
*⟹ REFUTADO) se aplica a cada regra.*

## 10. Parecer do revisor adversarial

(a preencher)

## 11. Veredito

(a preencher apos o script de veredito; Artigo 2.2, resultado inapelavel)
