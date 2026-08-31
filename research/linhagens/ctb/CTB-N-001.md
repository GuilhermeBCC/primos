---
id: CTB-N-001
tipo_documento: estudo.relatorio
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-02
atualizado_em: 2026-08-10
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito, reclassificado
> ou atualizado. Nenhum campo epistemológico foi atribuído no cabeçalho — classificar
> rigor e estado é ato do revisor, não da conversão.
>
> - **origem legada:** `obsidian/labs/crivo_tensorial_bridge/pesquisa/lab/notas/N-001-cun-enunciavel-omega-fiorilli-martin.md`
> - **digest da origem:** `952ba26528514440…`
> - **o original declara:** Validade: 3 ciclos; ground truth verificado antes de qualquer resultado novo
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `interpretacao`
> - **estado_epistemico:** `inconclusivo`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `referencia_primaria`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: s01_frenteB_nulo.py, s02_tabelas.py, btt_r3_validation.py, fit_ratio_final.py, verificar-loop.js

---
# N-001. A CUN e sequer enunciavel na forma "para todo x >= q^2"?

Briefing de origem: B-001
Executada em: 2026-08-02
Validade: 3 ciclos (Artigo 6.4 — depois disso, virar proposta ou arquivar)

---

## 0. Ground truth primeiro (AGENTS.md §30)

Verificado **antes** de qualquer resultado novo, pelo mesmo crivo que alimenta
`compute_von_mangoldt()`. Script: `pesquisa/lab/scratch/s01_frenteB_nulo.py`, funcao
`ground_truth()`.

| quantidade | medido | tabelado | veredito |
|---|---|---|---|
| `pi(10^6)` (contagem de primos, absoluto) | **78498** | 78498 | OK |
| `pi(10^7)` (contagem de primos, absoluto) | **664579** | 664579 | OK |
| `psi(10^6)/10^6` (razao) | 0.999587 | ~1 | OK |
| `psi(10^7)/10^7` (razao) | 0.999854 | ~1 | OK |

`pi(10^8)` **nao** foi verificado: exigiria crivar `x = 10^8`, dentro da faixa
RESERVADA `x >= 1e8`. Nao foi tocada.

Consistencia interna adicional: o `v_hat` recomputado pelo caminho `numpy` do scratch
concorda com `run_full_btt()` importado com erro maximo **2.450e-12** (absoluto), nos 12
pontos (`s02_tabelas.py`, T4). Ou seja, o nulo e o real passam pela mesma aritmetica.

---

## 1. FAIXAS DE DADOS TOCADAS (contaminadas)

| faixa | uso | status |
|---|---|---|
| `k = 2..7`, `x = 10^6` | real (`run_full_btt`) + nulo (24 seeds) + jitter | **TOCADA** (ja contaminada por `btt_r3_validation.py`) |
| `k = 2..7`, `x = 10^7` | real (`run_full_btt`) + nulo (24 seeds) + jitter | **TOCADA** (ja contaminada) |
| `x >= 1e8` | — | **NAO TOCADA.** Nenhum crivo, nenhuma leitura. Ver §7: a extrapolacao mostra que toca-la nao renderia nada, entao nao foi preciso pedir. |
| `k = 8..10`, `x <= 2e9` de `analise_asintotica_cun.md` | leitura secundaria, sem regenerar | citada em §5 **marcada NAO-VERIFICADA** (§43) |

**Decisao documentada.** O briefing pede a tabela da Frente B para `k = 2..10`, mas a
faixa autorizada e `k = 2..7, x <= 1e7`. Sao incompativeis: `k=9` tem `q = 223092870 > 1e7`
e `k=10` tem `q = 6.47e9 > 1e7` — medir `R_medido` la exigiria entrar na faixa RESERVADA.
Resolucao adotada: **`R_medido` so para `k = 2..7`** (medido); **`R_hooley = ln(q)/(k ln k)`
para `k = 2..10`** (nao precisa de dado nenhum, e aritmetica pura sobre `q = P_k#`); e as
linhas `k = 8..10` de `R_medido` entram apenas como leitura de documento, rotuladas
NAO-VERIFICADAS.

**Scripts descartaveis criados** (todos em `pesquisa/lab/scratch/`):
`s01_frenteB_nulo.py` (gera tudo; checkpoint por `(k,x)` em `ckpt_T001.json`),
`s02_tabelas.py` (so deriva do checkpoint, nao gera dado novo).
`codigo/btt_r3_validation.py` foi **importado, nao modificado**.

---

## 2. FRENTE A — fonte primaria, transcricao literal

**Fonte lida:** arXiv:2008.05837v1 [math.NT], 13 Aug 2020, *A disproof of Hooley's
conjecture*, Daniel Fiorilli e Greg Martin. **PDF primario baixado de `arxiv.org/pdf/`
e extraido pagina a pagina** (texto completo, 20 paginas; extracao arquivada em
`pesquisa/lab/scratch/fm_2008.05837_extracao.txt` para auditoria da transcricao abaixo).
Definicoes na p. 1; Theorem 1.2 e Remark 1.3 na p. 2; Theorem 1.4 na p. 2; equacao (11)
na p. 5; prova do Theorem 1.4 na p. 17. **Nao foi
usado resumo de motor de busca**; a primeira tentativa via HTML derivado (`ar5iv`) foi
descartada porque atribuia a Theorem 1.2 um conteudo que a leitura do PDF desmente
(ver §2.5 — e exatamente a falha que o briefing manda evitar).

### 2.1 Definicoes exatas (Secao 1, p. 1)

Para `x > q >= 3`, os autores definem **duas** variancias:

```
G(x;q)      :=  SUM_{a mod q, (a,q)=1}  | SUM_{p<=x, p== a mod q} log p  -  x/phi(q) |^2

V_Lambda(x;q) := SUM_{a mod q, (a,q)=1} | SUM_{n<=x, n== a mod q} Lambda(n)
                                          - (1/phi(q)) SUM_{n<=x, (n,q)=1} Lambda(n) |^2
```

sendo `V_Lambda` descrita pelos autores como a variante "talvez ligeiramente mais
natural".

Respondendo item a item ao que a Frente A exige:

1. **peso:** `G` usa `log p` sobre **primos**; `V_Lambda` usa **`Lambda(n)`** (von Mangoldt).
2. **restricao `(a,q)=1`:** SIM em ambas — a soma externa e sobre `a mod q` com `(a,q)=1`.
3. **media subtraida:** `G` subtrai `x/phi(q)` (o termo principal *esperado*);
   `V_Lambda` subtrai `(1/phi(q)) SUM_{n<=x,(n,q)=1} Lambda(n)` (a media **empirica**
   sobre os residuos coprimos).
4. **normalizacao:** ambas sao **somas** sobre `a`, **sem** divisao por `phi(q)`.

### 2.2 Identidade de Parseval usada pelos autores (Secao 2, equacao (11))

```
V_Lambda(x;q) = (1/phi(q)) * SUM_{chi mod q, chi != chi_0} |psi(x,chi)|^2
G(x;q)        = (1/phi(q)) * SUM_{chi mod q} |theta(x,chi) - 1_{chi=chi_0} x|^2
```

com `psi(x,chi) := SUM_{n<=x} chi(n) Lambda(n)`.

### 2.3 Theorem 1.1 (o disproof propriamente dito)

Existe uma sequencia infinita de pares `(q_j, x_j)`, com `q_j < x_j` **ambos tendendo a
infinito**, para a qual `lim_{j->inf} G(x_j;q_j) / (x_j log q_j) = inf`. O mesmo vale com
`V_Lambda(x_j;q_j)` no lugar de `G(x_j;q_j)`.

### 2.4 Theorem 1.2 (quantificadores)

Seja `h(x)` satisfazendo (3) — `h` crescente ao infinito com `h(e^{y^A}) <<_{A,h} h(e^y)` —
e `eps > 0`. Se `eps log_2 x / log_3 x <= h(x) <= log_2 x` para `x >= e^3`, entao **para
uma proporcao positiva de modulos `q`** existem valores associados `x_q` tais que
**`q ≍ h(x_q)`** e

```
G(x_q;q)  >>_eps  x_q log q * (log_2 x_q) / q .
```

Se, por outro lado, `h(x) <= eps log_2 x / log_3 x`, entao para uma proporcao positiva de
modulos `q` existem `x_q` com **`q ≍ h(x_q)`** e

```
G(x_q;q)  >=  (1/4 - eps) * x_q * (log q + log_3 x_q)^2  >>  x_q (log q)^2 .
```

As mesmas afirmacoes valem com `V_Lambda(x_q;q)` no lugar de `G(x_q;q)`.

- **quantificador em `q`:** "proporcao positiva de modulos `q`", e **`q` esta amarrado a
  `x` por `q ≍ h(x_q)`** — nao e `q` fixo com `x -> inf`.
- **quantificador em `x`:** existe `x_q` associado a cada `q` — nao e "para todo `x`
  suficientemente grande".

### 2.5 CORRECAO DE ATRIBUICAO — o Ω para `q` FIXO e o **Theorem 1.4**, nao o 1.2

O briefing B-001 (e, segundo ele, `C-109` no `REGISTRY.md`) atribui ao **Teorema 1.2** o
enunciado "incondicionalmente `G(x;q) = Ω(x (log_3 x)^2)` para todo `q` fixo". **A leitura
do PDF primario mostra que isso e o Theorem 1.4.** O Theorem 1.2 tem `q` amarrado a `x`
(`q ≍ h(x_q)`), como transcrito acima. A confusao provavelmente vem de o segundo ramo do
Theorem 1.2 exibir o mesmo fator `(log q + log_3 x_q)^2`.

O enunciado correto, transcrito do PDF (p. 2):

> **Theorem 1.4.** Seja `q >= 3` **fixo**. Para qualquer caractere nao-principal fixo
> `chi mod q`,
> ```
> Re(theta(x,chi)) = Omega_-( x^{1/2} log_3 x ) .                (7)
> ```
> Alem disso,
> ```
> G(x;q) = Omega( x (log_3 x)^2 ) .                             (8)
> ```
> Os mesmos resultados de oscilacao valem com `psi(x,chi)` e `V_Lambda(x;q)` no lugar de
> `theta(x,chi)` e `G(x;q)`, respectivamente.

E, imediatamente depois, a ressalva dos proprios autores:

> A sequencia de valores de `x` implicada por esses resultados de oscilacao **depende de
> `chi` ou de `q`**; as constantes `Ω` implicadas, no entanto, sao **absolutas**.

**Incondicionalidade:** verificada na prova (p. 17). A prova bifurca em `GRH(chi)` falsa
(usa a Proposition 2.4) e `GRH(chi)` verdadeira (usa a Proposition 3.8 / Lemma 3.6-3.7).
Os dois ramos entregam o resultado, logo **Theorem 1.4 e incondicional**. (Contraste: o
Remark 1.3 diz que resultados Ω *similares ao Theorem 1.2* valem **para todos** os modulos
`q` **sob GRH** — esse sim e condicional, e nao e o que usamos.)

Precedencia interna registrada na p. 2: o caso `q = 4` ja vinha de Littlewood, e
`V_Lambda(x;q) = Ω( x (log_3 x)^2 / phi(q) )` (equacao (6)) ja seguia de Davidoff +
Parseval. O Theorem 1.4 e a versao **sem o `/phi(q)`**.

### 2.6 Comparacao celula a celula com a definicao operacional DESTE lab (lida no codigo)

Lido em `codigo/btt_r3_validation.py`, `run_full_btt()`, linhas 80-105 (nao modificado):

| item | `btt_r3_validation.py` | `G(x;q)` (F-M) | `V_Lambda(x;q)` (F-M) |
|---|---|---|---|
| peso | `Lambda(n)` (`compute_von_mangoldt`) | `log p`, so primos | `Lambda(n)` — **IGUAL** |
| soma sobre `a` restrita a `(a,q)=1` | SIM (`coprime_set`) | SIM | SIM — **IGUAL** |
| media subtraida | `avg_psi = total_psi/phi_q`, empirica sobre residuos coprimos | `x/phi(q)`, teorica | `(1/phi(q)) SUM_{n<=x,(n,q)=1} Lambda(n)` — **IGUAL** |
| normalizacao da soma | `var_a = SUM(...)^2 / phi_q` | soma pura | soma pura |

Logo, algebricamente:

```
var_a * phi(q)  =  SUM_{a coprimo} (spoke_a - avg)^2  =  V_Lambda(x;q)     (identidade exata)

v_hat(k,x)  =  var_a * phi(q) / x  =  V_Lambda(x;q) / x                     (identidade exata)
```

A identidade tambem se confirma pelo outro lado: o proprio codigo checa
`var_a == sum_energy/phi_q^2` com `sum_energy = SUM_{chi != chi_0} |psi(x,chi)|^2`
(`identity_err` medido `<= 1e-9` em todos os 12 pontos), que multiplicado por `phi(q)` da
exatamente a equacao (11) de Fiorilli-Martin para `V_Lambda`. **As duas normalizacoes
coincidem, e coincidem pelas duas rotas independentes (residuos e caracteres).**

O `G(x;q)` de Fiorilli-Martin **nao** e o `v_hat` deste lab (peso e media subtraida
diferem). Mas o `V_Lambda(x;q)` **e**, exatamente. E o Theorem 1.4 enuncia o Ω para
`V_Lambda` explicitamente.

### 2.7 Bifurcacao da Frente A: **A1**, com o componente esparso de **A3**

- **A1 satisfeita:** normalizacao IDENTICA (a `V_Lambda`, nao a `G`), e o Ω vale para `q`
  fixo, `x` grande, **incondicionalmente** (Theorem 1.4).
  Como `q = P_k#` e fixo para `k` fixo e `q >= 6 >= 3` para todo `k >= 2`, o teorema se
  aplica a **todo** `k >= 2` do lab.

  Consequencia direta, sem nenhuma medicao:
  ```
  v_hat(k,x) = V_Lambda(x;q)/x = Omega( (log_3 x)^2 )   ->   ilimitada em x, para k fixo.
  ```
  Portanto **nao existe cota alguma da forma `v_hat <= C(k)` valida para todo `x >= q^2`**
  — nem `k ln k`, nem `(k ln k)^2`, nem qualquer `C(k)`. A CUN, **como quantificada**
  ("para todo `x >= q^2`, com `k` fixo"), e **FALSA para todo `k >= 2`, por teorema
  publicado**, e cai por *enunciado*, nao por medida.

- **A3 tambem se aplica, e importa:** o proprio artigo avisa que a sequencia de `x` que
  realiza a oscilacao **depende de `q`**. E um `limsup` ao longo de uma sequencia esparsa,
  nao um "para todo `x` grande". Entao o que **sobrevive** e:

  > Forma sobrevivente do enunciado: `v_hat(k,x) <= k ln k` pode valer **num intervalo**
  > `x in [q^2, X_0(k)]`, ou em media sobre `log x`, mas **nunca** com quantificador
  > universal em `x`. Qualquer uso da CUN (inclusive em `C-111`) precisa carregar o
  > intervalo explicitamente.

  Nota de contexto: o proprio Hooley baseou a conjectura (1) num resultado seu que so vale
  **em media sobre `log x`** (`(1/T) INT_{log 2}^{T} e^{-y} G(e^y;q) dy << log q`, sob GRH,
  citado na p. 3 do artigo). Ou seja: a versao "em media" e a que tem suporte; a versao
  pontual e a que cai.

---

## 3. FRENTE B — a predicao sem parametro livre

Medido por `s01_frenteB_nulo.py` (real via `run_full_btt()` importado); derivadas por
`s02_tabelas.py`. `R_medido = v_hat/(k ln k)` (razao); `R_hooley = ln(q)/(k ln k)` (razao,
**zero parametro ajustado**). `x/q` e `x/q^2` em toda linha (LT-010).

| k | q=P_k# | phi(q) | x | v_hat | k ln k | R_medido | R_hooley | x/q | x/q^2 | `x>=q^2`? |
|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|:--|
| 2 | 6 | 2 | 1e+06 | 0.2561 | 1.386 | 0.1847 | 1.2925 | 166666.67 | 2.778e+04 | **SIM** |
| 3 | 30 | 8 | 1e+06 | 0.3411 | 3.296 | 0.1035 | 1.0320 | 33333.33 | 1.111e+03 | **SIM** |
| 4 | 210 | 48 | 1e+06 | 1.3880 | 5.545 | 0.2503 | 0.9643 | 4761.90 | 2.268e+01 | **SIM** |
| 5 | 2310 | 480 | 1e+06 | 3.0622 | 8.047 | 0.3805 | 0.9624 | 432.90 | 1.874e-01 | NAO |
| 6 | 30030 | 5760 | 1e+06 | 5.5351 | 10.751 | 0.5149 | 0.9590 | 33.30 | 1.109e-03 | NAO |
| 7 | 510510 | 92160 | 1e+06 | 7.3164 | 13.621 | 0.5371 | 0.9649 | 1.96 | 3.837e-06 | NAO |
| 2 | 6 | 2 | 1e+07 | 0.0182 | 1.386 | 0.0131 | 1.2925 | 1666666.67 | 2.778e+05 | **SIM** |
| 3 | 30 | 8 | 1e+07 | 0.2630 | 3.296 | 0.0798 | 1.0320 | 333333.33 | 1.111e+04 | **SIM** |
| 4 | 210 | 48 | 1e+07 | 1.2751 | 5.545 | 0.2300 | 0.9643 | 47619.05 | 2.268e+02 | **SIM** |
| 5 | 2310 | 480 | 1e+07 | 3.2050 | 8.047 | 0.3983 | 0.9624 | 4329.00 | 1.874e+00 | **SIM** |
| 6 | 30030 | 5760 | 1e+07 | 5.5443 | 10.751 | 0.5157 | 0.9590 | 333.00 | 1.109e-02 | NAO |
| 7 | 510510 | 92160 | 1e+07 | 8.2302 | 13.621 | 0.6042 | 0.9649 | 19.59 | 3.837e-05 | NAO |

`R_hooley` para `k = 8..10` (aritmetica pura sobre `q = P_k#`, sem medicao, sem contaminar
faixa): `k=8` -> `16.0876/16.6355 = 0.9671`; `k=9` -> `19.2231/19.7750 = 0.9721`;
`k=10` -> `22.5904/23.0259 = 0.9811`. (Verificado no script; nenhum crivo envolvido.)

**Observacao de regime (LT-010), obrigatoria:** apenas **7 dos 12 pontos** estao no regime
`x >= q^2` em que a CUN e sequer *enunciada*. Todos os pontos com `k >= 6` estao em
`x < q^2` (`x/q^2` chega a `3.8e-06` em `k=7, x=1e6`). E justamente na ponta `k = 6,7` que
`R_medido` e maior (0.52-0.60) — ou seja, **os valores que mais parecem "encostar" na cota
foram medidos fora do regime que a cota descreve.** Nenhum contraste medido em `k=6,7` se
estende ao regime `x >= q^2`.

### Bifurcacao da Frente B: **B1**

`R_hooley` e praticamente **constante** em `k` (0.959 a 1.293; 0.959-0.979 para `k >= 4`),
enquanto `R_medido` varia de **0.0131** a **0.6042** — cresce por um fator de 46 no
intervalo testado. A discrepancia numerica, ponto a ponto (razao `R_hooley/R_medido`):

| k | x=1e6 | x=1e7 |
|--:|--:|--:|
| 2 | 7.00 | **98.7** |
| 3 | 9.97 | 12.9 |
| 4 | 3.85 | 4.19 |
| 5 | 2.53 | 2.42 |
| 6 | 1.86 | 1.86 |
| 7 | 1.80 | 1.60 |

Ou seja: `R_hooley` erra `R_medido` por **um fator entre 1.6 e 98.7** em todos os 12
pontos, e nunca coincide. **A fundamentacao teorica de `analise_asintotica_cun.md` §5
(`V_hat ~ log q`, donde `lim R(k) = 1`) nao descreve o regime medido.** Registrada a
discrepancia; **nao se conclui dai que a CUN e falsa** (isso vem da Frente A, por outra
via). O que sobra como suporte da tese "CUN assintoticamente valida" e apenas o ajuste
`R(k)=L-c/k^d`, ja auditado como **INCONCLUSIVO** em
`VERIFICACAO_CUN_ASSINTOTICA_2026-06-01.md` (LT-007) — **nao refeito aqui**.

Observacao adicional sobre §5: o documento funda a validade da CUN na conjectura de
Hooley `G(x;q) ~ x log q`. O artigo cuja transcricao esta em §2 se chama, literalmente,
*A disproof of Hooley's conjecture*, e seu Theorem 1.1 a refuta. A premissa de §5 nao esta
apenas fora do regime medido — ela esta **publicamente refutada** na forma em que §5 a usa
(`q -> inf` com `x`).

---

## 4. TAMANHOS DE EFEITO LADO A LADO (mesmos 12 pontos, 3 preditores sem parametro livre)

Nenhum dos tres tem parametro ajustado. Erro relativo assinado `(P - v_hat)/v_hat`
(razao adimensional; nunca escrito com simbolo "%").

| k | x | v_hat medido | P1 = k ln k (cota CUN) | err P1 | P2 = ln q (Hooley) | err P2 | P3 = <v_null> (embaralhamento) | err P3 |
|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| 2 | 1e+06 | 0.2561 | 1.386 | +4.41 | 1.792 | +6.00 | 4.969 | +18.40 |
| 3 | 1e+06 | 0.3411 | 3.296 | +8.66 | 3.401 | +8.97 | 10.160 | +28.79 |
| 4 | 1e+06 | 1.3880 | 5.545 | +3.00 | 5.347 | +2.85 | 12.222 | +7.81 |
| 5 | 1e+06 | 3.0622 | 8.047 | +1.63 | 7.745 | +1.53 | 12.527 | +3.09 |
| 6 | 1e+06 | 5.5351 | 10.751 | +0.94 | 10.310 | +0.86 | 12.779 | +1.31 |
| 7 | 1e+06 | 7.3164 | 13.621 | +0.86 | 13.143 | +0.80 | 12.803 | +0.75 |
| 2 | 1e+07 | 0.0182 | 1.386 | +75.34 | 1.792 | +97.67 | 4.791 | +262.84 |
| 3 | 1e+07 | 0.2630 | 3.296 | +11.53 | 3.401 | +11.93 | 12.286 | +45.71 |
| 4 | 1e+07 | 1.2751 | 5.545 | +3.35 | 5.347 | +3.19 | 15.059 | +10.81 |
| 5 | 1e+07 | 3.2050 | 8.047 | +1.51 | 7.745 | +1.42 | 15.317 | +3.78 |
| 6 | 1e+07 | 5.5443 | 10.751 | +0.94 | 10.310 | +0.86 | 15.147 | +1.73 |
| 7 | 1e+07 | 8.2302 | 13.621 | +0.66 | 13.143 | +0.60 | 15.116 | +0.84 |

**Erro relativo absoluto mediano nos 12 pontos:** `P1 (k ln k) = 2.31`;
`P2 (ln q) = 2.19`; `P3 (<v_null>) = 5.79`.

Leitura direta: `P1` e `P2` sao **praticamente o mesmo preditor** neste intervalo
(`ln(P_k#)/(k ln k) - 1` fica em `[-0.041, -0.019]` para `k = 4..10`, isto e, menos de 5
partes em 100 de diferenca — verificado ate `k=10` sem tocar dado), entao a tabela
**nao consegue discriminar** "cota `k ln k`" de "heuristica de Hooley `log q`" — os dois
erram junto, e sempre por excesso. O unico preditor que se comporta *diferente* dos outros
dois e o nulo `P3`, que erra sistematicamente mais e na mesma direcao. **Todos os tres
superestimam `v_hat` em todos os 12 pontos.**

---

## 5. TESTE NULO DE TRIAGEM — embaralhamento (LT-002; §27(a); §28)

Construcao: preservado o **multiconjunto exato** `{Lambda(n) : n <= x, gcd(n,q)=1,
Lambda(n) > 0}` (coluna `M valores`), redistribuido **uniformemente ao acaso** entre os
`phi(q)` residuos coprimos; `var_a` e `v_hat` recomputados pelo mesmo caminho aritmetico
(verificado a `2.4e-12` contra `run_full_btt()`). **24 seeds** independentes por `(k,x)`
(§28 exige >= 20), com `media +- sigma` **e** `min`/`max`.

| k | x | phi(q) | M valores | v_hat real | `<v_null>` | sigma | min | max | real/`<null>` | (real-`<null>`)/sigma |
|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| 2 | 1e+06 | 2 | 78703 | 0.2561 | 4.9687 | 8.4334 | 0.0169 | 39.2958 | 0.0515 | -0.56 |
| 3 | 1e+06 | 8 | 78695 | 0.3411 | 10.1605 | 5.8676 | 4.0671 | 30.9114 | 0.0336 | -1.67 |
| 4 | 1e+06 | 48 | 78688 | 1.3880 | 12.2217 | 3.1563 | 7.7209 | 18.8675 | 0.1136 | -3.43 |
| 5 | 1e+06 | 480 | 78683 | 3.0622 | 12.5269 | 0.8973 | 10.7884 | 14.5497 | 0.2444 | -10.55 |
| 6 | 1e+06 | 5760 | 78678 | 5.5351 | 12.7793 | 0.2475 | 12.4192 | 13.5194 | 0.4331 | -29.27 |
| 7 | 1e+06 | 92160 | 78674 | 7.3164 | 12.8034 | 0.0645 | 12.6953 | 12.9264 | 0.5714 | -85.13 |
| 2 | 1e+07 | 2 | 665097 | 0.0182 | 4.7910 | 6.0555 | 0.0348 | 26.0108 | 0.0038 | -0.79 |
| 3 | 1e+07 | 8 | 665087 | 0.2630 | 12.2857 | 7.6331 | 4.2730 | 34.5661 | 0.0214 | -1.58 |
| 4 | 1e+07 | 48 | 665079 | 1.2751 | 15.0589 | 3.2977 | 9.4927 | 22.5317 | 0.0847 | -4.18 |
| 5 | 1e+07 | 480 | 665073 | 3.2050 | 15.3167 | 0.9549 | 13.4951 | 17.2002 | 0.2092 | -12.68 |
| 6 | 1e+07 | 5760 | 665067 | 5.5443 | 15.1471 | 0.2385 | 14.7366 | 15.7524 | 0.3660 | -40.27 |
| 7 | 1e+07 | 92160 | 665062 | 8.2302 | 15.1156 | 0.0557 | 15.0099 | 15.2108 | 0.5445 | -123.57 |

### Bifurcacao do nulo: **C2** (real << nulo), com ressalva de resolucao em `k = 2,3`

`v_hat_real / <v_null>` vai de **0.0038** (`k=2, x=1e7`) a **0.5714** (`k=7, x=1e6`), e
**cresce monotonicamente com `k`** em ambas as escalas. Os primos sao **mais uniformes que
o acaso** em todos os 12 pontos: a CUN tem conteudo aritmetico real, e nao e uma afirmacao
sobre o nulo. Nem C1 nem C3.

**Ressalva honesta (LT-017):** em `k = 2` e `k = 3` o nulo tem `phi(q) = 2` e `8`, entao a
distribuicao do nulo e enormemente dispersa (`sigma` de 5.9 a 8.4, com `max` chegando a
39.3). Nesses dois `k`, `(real - <null>)/sigma` fica entre `-0.56` e `-1.67`, isto e,
**dentro de 2 sigma** — com 24 realizacoes **nao se pode afirmar separacao** em `k = 2,3`.
A separacao so e resolvida a partir de `k = 4` (`-3.43 sigma`) e e esmagadora em `k = 7`
(`-85` e `-124 sigma`). Nao alego percentil alem do que 24 realizacoes resolvem.

### O nulo tem forma fechada e ela bate

O valor esperado do embaralhamento e `(1 - 1/phi(q)) * (SUM Lambda(n)^2)/x`, sem nenhum
parametro. Confronto com as 24 seeds (`s02_tabelas.py`, T3b): para `k >= 4` o desvio
relativo fica em `[-0.025, +0.018]` e a distancia e de **0.01 a 0.28 sigma**. Medido:
`(SUM_{n<=x,(n,q)=1} Lambda(n)^2)/x = 12.803` em `x=1e6` e `15.113` em `x=1e7` — que sao
`ln x - 1.01` e `ln x - 1.00`. **O nulo e essencialmente `ln x - 1`.**

### Estabilidade em `x` do nulo vs do real (o contraste que o briefing pediu)

| k | `<v_null>`(1e6) | `<v_null>`(1e7) | razao nulo | v_hat(1e6) | v_hat(1e7) | razao real |
|--:|--:|--:|--:|--:|--:|--:|
| 2 | 4.9687 | 4.7910 | 0.964 | 0.2561 | 0.0182 | **0.071** |
| 3 | 10.1605 | 12.2857 | 1.209 | 0.3411 | 0.2630 | 0.771 |
| 4 | 12.2217 | 15.0589 | 1.232 | 1.3880 | 1.2751 | 0.919 |
| 5 | 12.5269 | 15.3167 | 1.223 | 3.0622 | 3.2050 | 1.047 |
| 6 | 12.7793 | 15.1471 | 1.185 | 5.5351 | 5.5443 | **1.002** |
| 7 | 12.8034 | 15.1156 | 1.181 | 7.3164 | 8.2302 | 1.125 |

Para `k >= 4` (onde o nulo tem resolucao), `<v_null>` **cresce com `x`** por um fator de
1.18-1.23, contra `ln(1e7)/ln(1e6) = 1.1667` — isto e, **o nulo cresce como `ln x`**,
exatamente como a forma fechada preve. O real, nas mesmas linhas, fica entre 0.92 e 1.13.

Isso **fala diretamente ao resultado Ω da Frente A**, e o sentido e instrutivo: uma
atribuicao *totalmente sem estrutura* ja produz `v_hat` **ilimitado em `x`** (como
`ln x`). O Theorem 1.4 diz que o real tambem e ilimitado, so que muitissimo mais devagar
(como `(log_3 x)^2`, tres logaritmos, nao um) e apenas ao longo de uma sequencia esparsa —
o que e precisamente por que a divergencia real **nao aparece** entre `1e6` e `1e7`.

### §27 — controle (b), jitter gaussiano `sigma = 0.1`

Ruido `N(0, 0.1)` somado a cada valor de `Lambda(n)>0` antes de agregar por residuo
(5 realizacoes por ponto). Queda relativa maxima em modulo nos 12 pontos: **0.1480**
(limiar §27: 0.50). Para `k >= 4` a queda fica abaixo de **0.0032** em modulo. O unico
ponto com queda apreciavel e `k=2, x=1e7`, onde `v_hat = 0.0182` e tao pequeno que a
propria variancia injetada pelo jitter e comparavel ao sinal. **Nao colapsou: nao e
artefato de discretizacao.** Com o shuffle, sao 2 dos 3 controles de §27.

---

## 6. Numeros de `k = 8..10` — **NAO-VERIFICADOS** (§43)

Reproduzidos aqui **apenas como reportados pelo documento**
`analise_asintotica_cun.md` §3 (tabela). Os binarios/scripts que os geraram
(`cun_extreme_scale.exe`, `cun_arbitrary_k.exe`, `fit_ratio_final.py`) **nao existem no
repositorio**; nao foram regenerados nesta nota e **nao contam como evidencia**.

| k | `V_hat` reportado (`x=5e8`) | `R(k)` reportado | `V_hat` reportado (`x=2e9`) | `R(k)` reportado | status |
|--:|--:|--:|--:|--:|:--|
| 8 | 10.965 | 0.659 | 11.109 | 0.668 | **NAO-VERIFICADO** |
| 9 | 13.346 | 0.675 | 13.901 | 0.703 | **NAO-VERIFICADO** |
| 10 | 18.541 | 0.805 | 18.459 | 0.802 | **NAO-VERIFICADO** |

(Para `k=9,10` tem-se `q = 2.23e8` e `q = 6.47e9`, logo `x/q^2 < 1e-8` — mesmo se
verificados, esses pontos estao ordens de magnitude fora do regime `x >= q^2`.)

---

## 7. ESTIMATIVA DE ALAVANCA FUTURA (extrapolacao; faixa limpa `x >= 1e8` NAO tocada)

Pergunta: quanta escala computacional seria precisa para **ver** a divergencia que o
Theorem 1.4 garante? Como `v_hat = Omega((log_3 x)^2)` com constante `C` absoluta mas nao
explicitada no artigo, o cruzamento `v_hat > k ln k` exige `(log_3 x)^2 > (k ln k)/C`.
Tomando o caso mais generoso possivel, `C = 1` (`s02_tabelas.py`, T5):

| k | k ln k | `log_3 x` necessario | `log x` necessario | `x` necessario |
|--:|--:|--:|--:|--:|
| 2 | 1.386 | 1.1774 | 2.57e+01 | ~ `10^11.2` |
| 3 | 3.296 | 1.8154 | 4.66e+02 | ~ `10^202` |
| 4 | 5.545 | 2.3548 | 3.77e+04 | ~ `10^16350` |
| 5 | 8.047 | 2.8368 | 2.57e+07 | ~ `10^(1.1e7)` |
| 6 | 10.751 | 3.2788 | 3.37e+11 | ~ `10^(1.5e11)` |
| 7 | 13.621 | 3.6907 | 2.53e+17 | ~ `10^(1.1e17)` |

E o ganho por escalar:

| x | `(log_3 x)^2` |
|--:|--:|
| 1e6 (tocado) | 0.9320 |
| 1e7 (tocado) | 1.0454 |
| 1e8 (RESERVADO) | 1.1435 |
| 1e9 (RESERVADO) | 1.2298 |
| 1e12 | 1.4391 |
| 1e100 | 2.8684 |

**Conclusao operacional da alavanca:** ir de `x = 1e7` (autorizado) ate `x = 1e9`
(reservado) aumenta `(log_3 x)^2` de `1.0454` para `1.2298` — **ganho aditivo de 0.18**,
contra os `13.6` que seriam necessarios em `k = 7`. Cem ordens de magnitude em `x` compram
menos de **2 unidades** de `(log_3 x)^2`. Alem disso, a sequencia de `x` que realiza a
oscilacao **depende de `q`** (§2.5) e nao e localizada pelo artigo, entao nem sequer se
saberia onde procurar.

**A alavanca computacional sobre esta questao e essencialmente nula.** Consequencia
pratica: a faixa reservada `x >= 1e8` **nao precisa ser gasta** com esta pergunta — nao
foi tocada, e nao ha motivo para toca-la no futuro por esta rota. A questao ja esta
decidida por teorema (§2), e nenhuma escala alcancavel a decidiria.

---

## 8. O que parece estrutura

1. **A CUN com quantificador universal em `x` e falsa por teorema, e a normalizacao
   coincide exatamente.** `v_hat(k,x) = V_Lambda(x;q)/x` e uma identidade algebrica (§2.6),
   confirmada por duas rotas (residuos e caracteres, `identity_err <= 1e-9`), e
   Fiorilli-Martin Theorem 1.4 da `V_Lambda(x;q) = Omega(x (log_3 x)^2)` para `q >= 3`
   fixo, incondicionalmente. Vale para todo `k >= 2`.
2. **Os primos sao mais uniformes que o acaso, e a margem estreita com `k`.**
   `v_hat_real/<v_null>` sobe monotonicamente de 0.0038/0.0515 (`k=2`) a 0.54/0.57
   (`k=7`), consistente entre `x=1e6` e `x=1e7`. Isso e conteudo aritmetico real (C2).
3. **O nulo tem forma fechada e ela e `ln x - 1`.** `(1-1/phi)*(SUM Lambda^2)/x` reproduz
   as 24 seeds a 0.01-0.28 sigma para `k >= 4`, e cresce com `x` (fator 1.18-1.23 vs
   `ln x` fator 1.167) enquanto o real fica entre 0.92 e 1.13.
4. **`k ln k` e `ln(P_k#)` sao o mesmo preditor no intervalo testado** (diferem por menos
   de 5 partes em 100 para `k >= 4`), entao os dados de `k <= 7` **nao tem poder para
   distinguir** a cota CUN da heuristica de Hooley. Ambos superestimam `v_hat` em todos os
   12 pontos, por fatores de 1.6 a 98.7.
5. **O regime em que a CUN e enunciada mal foi tocado.** So 7 dos 12 pontos tem
   `x >= q^2`, e nenhum deles tem `k >= 6`. Os `R_medido` mais altos (0.52-0.60) vem de
   `k=6,7`, onde `x/q^2 <= 1.1e-02`.

## 9. O que parece ruido ou transiente

- `k = 2` e `k = 3` no nulo: `phi(q) = 2, 8`, `sigma` de 5.9-8.4, separacao dentro de
  2 sigma. Com 24 seeds nao se resolve; nao tratar como sinal.
- `v_hat(k=2)` em geral: 0.2561 -> 0.0182 entre `1e6` e `1e7`. Com `phi(q)=2` ha um unico
  caractere nao-principal, entao `v_hat` e essencialmente `|psi(x,chi)|^2/(2x)`, uma
  quantidade oscilante; qualquer valor pontual dela e transiente.
- O ponto de jitter `k=2, x=1e7` (queda 0.1480): unica queda acima de 0.004, e reflete
  `v_hat` pequeno demais em relacao ao ruido injetado, nao instabilidade do metodo.
- O `R_medido` de `k=7` (0.5371 -> 0.6042 entre `1e6` e `1e7`, fator 1.125) esta em
  `x/q = 1.96` na primeira escala — regime em que a maioria dos residuos coprimos recebe
  zero ou um termo. Nao ler como tendencia.

---

## 10. Recomendacao

**`propor`**

Justificativa procedural: a Frente A caiu em **A1**, e a bifurcacao A1 do briefing B-001
fixa `propor` como recomendacao obrigatoria, "uma proposta cuja tese e o **no-go**, e a
reescrita honesta de `C-111` como cota em intervalo". A condicao de A1 esta cumprida com
margem: normalizacao verificada identica no codigo-fonte **e** pela identidade de Parseval
que o proprio codigo checa; teorema **incondicional**; `q` **fixo**; aplicavel a todo
`k >= 2` do lab.

O que a proposta deveria conter (rascunho, **nao promovido por mim**):

1. **Tese negativa:** `v_hat(k,x) = V_Lambda(x;q)/x` e uma identidade exata; por
   Fiorilli-Martin Theorem 1.4, `v_hat(k,x) = Omega((log_3 x)^2)` para `q = P_k#` fixo;
   logo **nenhuma** cota `v_hat <= C(k)` com quantificador universal em `x >= q^2` e
   sustentavel, para nenhum `k >= 2`. A CUN cai por enunciado.
2. **Reescrita de `C-111`:** a hipotese CUN precisa virar cota **num intervalo**
   `x in [q^2, X_0(k)]` (ou cota em media sobre `log x`, que e a forma com suporte —
   Hooley provou a versao integrada sob GRH), com o intervalo explicito. Sem isso, a ponte
   BTT esta condicionada a uma hipotese falsa.
3. **Correcao de atribuicao em `C-109`:** o Ω incondicional para `q` fixo e o **Theorem
   1.4**, nao o Theorem 1.2 (cujo `q` esta amarrado a `x` por `q ≍ h(x_q)`). A ponte
   correta e para `V_Lambda`, nao para `G` (peso e media subtraida diferem em `G`).
   *Isto e alteracao no `brain/`, que so o dono aprova; aqui fica so registrado.*
4. **Achado positivo a reter:** o nulo de embaralhamento mostra `v_hat_real/<v_null>` entre
   0.0038 e 0.5714, crescente em `k` — os primos sao mais uniformes que o acaso, com
   margem que estreita. Isso e conteudo aritmetico mensuravel e sobrevive ao no-go.
5. **Nao propor nenhuma escalada computacional.** §7 mostra alavanca nula.

Nao promovi nada, nao alterei `hipoteses.md`, `avancos.md`, `diario.md`, `LOG_PESQUISA.md`,
`estado.md`, `propostas/fila.md`, nem qualquer coisa em `brain/`.

---

## 11. Achado nao previsto (OBRIGATORIO)

**Nao e "nenhum". Dois numeros, sem interpretacao:**

**(1)** `<v_null> > k ln k` em **11 dos 12 pontos** medidos — o embaralhamento uniforme
viola a cota da CUN em quase toda a tabela. Casos: `k=7, x=1e7`: `<v_null> = 15.1156 +-
0.0557` (min 15.0099, max 15.2108, 24 seeds) contra `k ln k = 13.6214`; `k=6, x=1e7`:
`<v_null> = 15.1471 +- 0.2385` contra `k ln k = 10.7506`. O unico ponto que **nao** excede
e `k=7, x=1e6`: `<v_null> = 12.8034 +- 0.0645` contra `k ln k = 13.6214`. Aparece em
`s01_frenteB_nulo.py` / `ckpt_T001.json`, chave `nulo`, campo `v_null_media`, contra
`cun_bound` da chave `frenteB` (contagem reproduzida no fim de `s02_tabelas.py`).
Nenhuma bifurcacao C1/C2/C3 do briefing pergunta sobre a relacao entre o **nulo** e a
**cota** — as tres so comparam nulo com real.

**(2)** `v_hat(k=2)` cai por fator **14.1** entre `x=1e6` (0.2561) e `x=1e7` (0.0182);
`s01_frenteB_nulo.py`, chave `frenteB`. O documento `analise_asintotica_cun.md` §3,
Observacao 1, afirma que `V_hat(k,x)` e "incrivelmente estavel conforme `x -> infinito`"
para `k` fixo. Registro o numero e onde ele aparece; nao interpreto e nao redireciono o
ciclo.

---

## Desfecho

*(secao 12 da nota; o cabecalho fica **sem o numero** de proposito — o `verificar-loop.js` casa
`/^##\s+Desfecho/i`, e a forma numerada `## 12. Desfecho` nao era reconhecida. Ver diario de
03/ago e `OP-051`.)*

**Virou `CTB-P-001`** (`propostas/CTB-P-001-v-hat-tende-a-O1-nao-a-ln-q.md`), em 2026-08-03,
ciclo 2 do diretor. Nota **fechada** para efeito do Artigo 6.4.

**O que a proposta herdou e o que ela NAO herdou — registrado porque a diferenca e grande e
nao deve ser descoberta depois pelo revisor.**

A recomendacao da nota (§10) era "propor o **no-go**". O diretor **nao** converteu o no-go em
proposta, e converteu em proposta a **tese mensuravel** que a nota produziu de passagem. Motivo,
em uma frase: *o no-go nao e pre-registravel.*

1. **O no-go ja esta fechado, e nao por computacao.** Ele e consequencia de um teorema
   publicado (Fiorilli–Martin, Thm 1.4) mais uma identidade algebrica de normalizacao. A §7
   desta propria nota mede que **nenhuma escala alcancavel o decidiria** (cem ordens de
   magnitude em `x` compram menos de 2 unidades de `(log₃x)²`). Uma tese que **nenhum
   experimento pode refutar** viola o Artigo 2.1: nao ha bloco de criterios honesto para ela, e
   o motor de veredito nunca poderia emitir REFUTADO. Encenar uma confirmacao disso seria rito,
   nao fechamento.
2. **A unica ponte empirica do no-go e uma identidade formal** (`v̂ = V_Λ(x;q)/x` vale para
   qualquer sequencia de pesos), logo **R0 pelo §44**. Pre-registra-la premiaria exatamente o
   que o gate de tautologia existe para barrar. Ela entra na `CTB-P-001` §7 como o que **nao**
   e a tese.
3. **O que a nota produziu e E pre-registravel** esta nas suas §3, §4, §5 e §8.5: os valores
   mais altos de `R(k)` vieram de pontos com `x/q² ≤ 1,1·10⁻²`, e `H_A` (`v̂ → ln q`) e `H_B`
   (`v̂ = O(1)`) sao dois preditores de **zero parametro** separados por `7,8×` em `k=5`. Isso
   tem criterio de morte, faixa fresca e nulo. Virou a tese da `CTB-P-001`.

**O item 2 de §10 (reescrita de `C-111`) e o item 3 (correcao de atribuicao em `C-109`) NAO
foram executados:** os dois sao insercao no `brain/` e exigem aprovacao explicita do dono
(§41 / Artigo 7.6). Registrados como pendencia em `estado.md` e no `ROADMAP` (`OP-049`).

**Achado nao previsto (§11) — enderecado, os dois itens:**

- **(1) `⟨v̂_null⟩ > k ln k` em 11 dos 12 pontos.** Acatado e **explicado sem custo**: a propria
  nota mede `⟨v̂_null⟩ ≈ ln x − 1` (forma fechada, `0,01–0,28 σ` para `k ≥ 4`) e
  `k ln k ≈ ln(P_k#)` a menos de 5 partes em 100 para `k ≥ 4`; logo o cruzamento cai em
  `ln x − 1 ≈ ln q`, isto e **`x ≈ e·q`**. Confere com a tabela: o unico ponto que **nao**
  excede e `k=7, x=10⁶`, e `e·q = 1,39·10⁶ > 10⁶`. Nao e anomalia — e uma previsao de zero
  parametro que a nota ja carregava sem perceber. **Consequencia conceitual, e ela e o valor
  do item:** a cota da CUN esta **abaixo** do que uma atribuicao sem estrutura entrega, para
  todo `x ≳ e·q`. A CUN nao e uma cota folgada; ela afirma que os primos batem o acaso por uma
  margem que cresce com `x`. Registrado no `ROADMAP` como `OP-050` e promovido a licao
  transferivel (`LT-019` cobre a parte de regime; o cruzamento entra como evidencia dela).
- **(2) `v̂(k=2)` cai por fator 14,1, contra a alegacao de "incrivelmente estavel" de
  `analise_asintotica_cun.md` §3.** Acatado, e ele **apoia** a tese da `CTB-P-001`: `v̂` a `k`
  fixo e `O(1)` **oscilante**, nao uma constante estavel — com `φ(q) = 2` ha um unico caractere
  nao-principal e `v̂` e essencialmente `|ψ(x,χ)|²/(2x)`. A frase de §3 foi acrescentada ao
  `LOG_PESQUISA.md` ("O que NAO fazer", item 7) como **nao citavel**. O mesmo numero entra na
  `CTB-P-001` §8.3 como fraqueza declarada contra a propria proposta — e o argumento mais forte
  de que duas escalas frescas podem nao bastar.
