---
id: RES-T-294
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-294
ator: cientista-t294
criado_em: 2026-11-23
atualizado_em: 2026-11-23
---

# RES-T-294 — Vaaler 1985 (Teorema 18) e Graham–Kolesnik (Teoremas 2.1 e 2.2) lidos no original e conferidos contra RES-T-292 §§4.2–4.3 e RES-T-293

**Estado de execução: `passou`.** Rigor: **R2** (enunciados e provas lidos nas páginas dos originais fornecidas pelo dono; conferência por comando; nenhuma prova nova de resultado externo). `passou` é estado de **execução**: o critério de morte pré-registrado não disparou (leitura de §2) e o que a tarefa pediu foi escrito. **Não** significa H1 provada, claim confirmado nem verificação formal da cadeia.

**Esta entrega não aplica nada.** Não toquei em `fontes-externas/`, dossiê, lab, `fontes-legadas/`, `README.md` nem `OBJETIVOS.md`; as notas saem prontas em `propostas.md`. Autoria: a hipótese, a forma candidata e a linha de pesquisa são de **Guilherme Farias Lima**. O Teorema 18 é de **J. D. Vaaler**; os Teoremas 2.1 (Kusmin–Landau) e 2.2 (van der Corput) e os Lemas 2.3–2.4 são de **S. W. Graham e G. Kolesnik** (a partir de Kusmin, Landau e van der Corput). A derivação de `RES-T-292`/`RES-T-293` segue sendo reconstrução de um agente.

## 1. Veredito

1. **Vaaler confere.** O Teorema 18 (p. 210 do Bull. AMS; (7.13)–(7.15)) é, com `N = H`, exatamente a desigualdade usada em `RES-T-292` §4.2 (i) e §4.3 (a) e em `RES-T-293` §4.1: o majorante `R_H = (2H+2)^(−1) Σ_{|h|≤H}(1−|h|/(H+1)) e(hx)` é o núcleo de Fejér (6.5) dividido por `2H+2`, e os coeficientes valem `|c_h| = Ĵ(h/(H+1))/(2π|h|) ≤ 1/(2π|h|)` (Teorema 6, p. 192). As três formas (complexa do original, seno/cosseno de `RES-T-293`, `R_H` de `RES-T-292`) coincidem a `1,2e−15` (`vaaler-original.js`), com **0 violações** em 154 049 pontos, inclusive nos inteiros, onde `ψ` de Vaaler vale `0` e `{t}−1/2` vale `−1/2` (a desigualdade vale com igualdade nos dois casos). A dependência em `H` (termo `|I|/(2H+2)`, isto é, `D/H`) é a que as duas entregas usam. **A forma "Teorema A.6" de Graham–Kolesnik não é verificável aqui** (o apêndice não foi fornecido): conferi o original de Vaaler, não o A.6.
2. **A posição de `α` ficou fechada.** No Teorema 2.2 (p. 8, imagem) a soma é `≪ α|I|λ^(1/2) + λ^(−1/2)`: `α` multiplica o primeiro termo, e a prova mostra por quê (`α` só entra na contagem de `≤ α|I|λ+2` intervalos). O glifo que faltava nos PDFs do crítico de `T-293` (`RC-T-293`, achado 2) está legível no original. A constante implícita é **absoluta**: da prova de p. 8 derivo `C = 10` (§5.3), e o teste numérico dá razão máxima `1,197`.
3. **Duas hipóteses do enunciado não valem *como escritas* nas somas, e as duas são consertáveis sem tocar expoente.** (i) O Teorema 2.2 supõe `a, b` **inteiros** (§2.1, p. 6); `RES-T-292` §4.2 soma em `(A/m, B/m]` com `A, B` meio-inteiros. Conserto: `(⌊A/m⌋, ⌊B/m⌋]` soma **o mesmo conjunto de inteiros** (identidade, §5.4), `λ` não piora e `α` vira `≤ (B/(A−m))³ ≤ 8,05` para `D ≥ 1,9e4`. (ii) `λ₂ = 0,25·hxm²/D³` não é cota inferior de `f''` com `B = 2,001D`: o mínimo exato é `2000000000/8012006001 = 0,249625` (`OP-987`, confirmada); com `λ = 0,2496…` tem-se `α ≤ 8,013`. Nenhum expoente (`11/24`, `3/7`) depende dessas constantes.
4. **Critério de morte: não disparou** (leitura em §2, com a leitura estrita da cláusula 1 declarada para o crítico).
5. **Grau de certeza.** Dos três lemas externos de `RES-T-292` §4.6, **Vaaler e van der Corput passam a ter enunciado, hipóteses e prova lidos no original**; Kusmin–Landau (que a prova usa) também. Fouvry–Iwaniec segue **substituído** pelo Lema C de `RES-T-293`. **H1\* continua hipótese**: sobram a identidade de Vaughan e a classificação em tipos I e II (leitura), o A.6 não lido, Ma–Wu e o LWY publicado não lidos, e a cadeia sem terceiro leitor além dos críticos.

## 2. Pré-registro e critério de morte

**Critério de morte (`tarefa.md`, literal):** *morre se o enunciado lido no original de Vaaler ou de Graham–Kolesnik Teorema 2.2 exigir hipótese que as somas de `RES-T-292` §§4.2–4.3 violam, ou se a constante/forma no original mudar um expoente da cadeia (11/24 ou o corte 3/7).*

- **Cláusula 2 (expoente): não disparou.** Medida: as constantes que aparecem (`1/(2π)`, `α ≤ 8,05`, `λ` com `0,2496`, `C = 10`, razão `4,0028` de §5.5) são fatores multiplicativos absolutos; `11/24 = max_d (2+7d)/12` em `d = 1/2` e o corte `3/7` (de `H ≥ 1` em `D^(7/9)x^(−1/3) ≥ 1`) não leem nenhuma delas. Reexecutei `node research/tarefas/T-293/outbox/codigo/expoentes-t293.js` (107 linhas `OK`, 0 `FALHA`): saída **idêntica** à de `T-293` (`diff` após `tr -d '\r'`, e `sha256` `38b25462…daa8`, o mesmo de `RES-T-293` §10); ver `tabelas/expoentes-t293.reexecucao.txt`. O que isso exercita: a aritmética dos expoentes, **não** a validade dos lemas.
- **Cláusula 1 (hipótese violada): leitura declarada.** Lida **com o qualificador das instruções do dono** (dispara se a violação mudar um expoente; se for consertável sem mudar, mostra-se o conserto), ela **não disparou**: as duas divergências de §1.3 estão consertadas por escrito em §5.4. Lida **ao pé da letra, sem qualificador**, o enunciado de Graham–Kolesnik 2.2 exige `a, b` inteiros e a soma *como escrita* em `RES-T-292` §4.2 tem extremos não inteiros; o que o conserto troca é a **notação do intervalo**, por uma identidade (mesmo conjunto de inteiros), não uma aproximação. Registro a leitura estrita para que o `revisor-critico` a julgue; **não** a resolvo por conta própria.
- **Pré-registro por script.** `vaaler-original.js` e `vdc-hipoteses.js` trazem hipótese, predição, critério de sucesso e de morte no cabeçalho, gravados antes da primeira execução do arquivo (verificável só pelo cabeçalho). **Declaro duas predições do cabeçalho de `vdc-hipoteses.js` que a saída corrigiu:** (a) escrevi `alpha ≤ 8,018`; o valor exato é `(2001/1000)³ = 8,012006` (a predição é um teto e vale, mas o número que escrevi estava errado); (b) escrevi `alpha' ≤ 8,03 para D ≥ 1e5`, e a saída só mostra `x ≥ 1e14` (`D = 1e6`: `8,0144`); em `x = 1e10` (`D = 1,9e4`) vale `8,0455`. O bloco (5) foi acrescentado depois da primeira execução (a primeira versão não tinha a razão de hipótese com extremos inteiros). Nenhum critério de morte foi alterado.

## 3. Fontes lidas e profundidade (AGENTS §2.11)

`sha256` conferido por `sha256sum` contra o `alvo_sha256` do sidecar `.meta.md`: **os cinco `CONFERE`** (`tabelas/digests-fontes.txt`). As cinco são binárias e ficam fora do bundle (`Exclusões` do manifesto de montagem), lidas na etapa 1 por ordem do dono.

| fonte | `sha256` | profundidade |
|---|---|---|
| `vaaler-1985-bull-ams.pdf` (34 págs.) | `e606ccef…cd4c1a` | `[LIDO — imagem das págs. PDF 10–12 (p. 192–194: Teorema 6, (2.28), (2.32), Corolário 7, Teorema 8), 16–17 (p. 198–199: notação F_δ, Teorema 11), 24–26 (p. 206–208: (6.5), (6.6), (7.1)–(7.3), Teorema 17), 28–30 (p. 210–212: Teorema 18 com prova, Teorema 19)]`. **Não lido:** as demais 25 páginas. A prova de (7.15) foi lida, não reverificada passo a passo; o enunciado foi verificado por comando (§4). Texto extraído por `pdftotext -layout` (poppler 4.00) estava corrompido nas fórmulas; as transcrições vêm das imagens. |
| `graham-kolesnik-1991-p6.png` | `7b75d788…06bb70` | `[LIDO — p. 6 inteira (§2.1: convenção "a e b inteiros", estimativa trivial)]` |
| `graham-kolesnik-1991-p7.png` | `0281023c…403d0f` | `[LIDO — p. 7 inteira: Teorema 2.1 (Kusmin–Landau) com prova]` |
| `graham-kolesnik-1991-p8.png` | `1a9f167b…ee97` | `[LIDO — p. 8 inteira: Teorema 2.2 com prova; Lema 2.3 (enunciado e comentário)]` |
| `graham-kolesnik-1991-p9.png` | `870dfef5…db7e` | `[LIDO — p. 9 inteira: Lema 2.4, enunciado e começo da prova]` |

**Não lidos, não fornecidos:** Graham–Kolesnik Teorema A.6 (apêndice) e o capítulo 1 (convenção do símbolo `≪`); Fouvry–Iwaniec; Ma–Wu; LWY publicado. Onde uma afirmação abaixo dependeria deles, a leitura é dita.

## 4. Vaaler 1985, Teorema 18

### 4.1 Enunciado transcrito (notação; o texto literal está em `fontes-externas/`)

Notação do original: `e(t) = e^(2πit)`; `ψ(x) = x − [x] − 1/2` para `x ∉ ℤ` e `ψ(x) = 0` para `x ∈ ℤ` (eq. (6.6), p. 206); `k_N(x) = Σ_{|n|≤N}(1 − |n|/(N+1)) e(nx) = (N+1)^(−1)(sin π(N+1)x / sin πx)²` (eq. (6.5), p. 206), o núcleo de Fejér periódico; `Ĵ(t) = 1` em `t = 0`, `πt(1−|t|)cot πt + |t|` em `0<|t|<1`, `0` em `|t| ≥ 1` (eq. (2.28), p. 192; Teorema 6: `Ĵ` é par, **não negativa e estritamente decrescente em `[0,1]`**); `Ĵ_δ(t) = Ĵ(δ^(−1)t)` (notação de p. 199).

**Teorema 18 (p. 210).** O polinômio trigonométrico
`ψ * j_N (x) = Σ_{n=−N, n≠0}^{N} (−2πin)^(−1) Ĵ_{N+1}(n) e(nx)`
satisfaz
- (7.13) `sgn(ψ * j_N(x)) = sgn(ψ(x))`;
- (7.14) `|ψ * j_N(x) − ψ(x)| ≤ (2N+2)^(−1) k_N(x)`;
- (7.15) `|ψ * j_N(x)| ≤ |ψ(x)|`.

Se `p_N` é polinômio trigonométrico de grau `≤ N` com `p_N ≥ ψ`, então `∫_{−1/2}^{1/2} (p_N − ψ) dx ≥ (2N+2)^(−1)` (7.16); há igualdade se e só se `p_N = ψ * j_N + c·k_N` com `c` como abaixo. Não há outra hipótese além de `N` inteiro `≥ 0` e `x` real: **vale para todo `x` real e para `H = N` qualquer inteiro `≥ 1`**.

### 4.2 Conferência contra a forma usada

| objeto | original (Teorema 18, Teor. 6) | `RES-T-292` §4.2 (i), §4.3 (a) | `RES-T-293` §4.1 | confere? |
|---|---|---|---|---|
| polinômio `ψ*_H` | `Σ_{0<|n|≤N}(−2πin)^(−1)Ĵ(n/(N+1))e(nx)` | `−Σ_{1≤|h|≤H} c_h e(ht)` (sinal absorvido em `c_h`) | `−Σ_{h=1}^H (πh)^(−1)ρ(h/(H+1)) sin 2πhw` | **sim**: `ρ(ξ) = πξ(1−ξ)cot πξ + ξ = Ĵ(ξ)`; pareando `±n`, `(−2πin)^(−1)(e(nx) − e(−nx)) = −(πn)^(−1) sin 2πnx`; diferença das formas `≤ 1,2e−15` |
| pesos | `Ĵ(h/(H+1))`, `0 ≤ Ĵ ≤ 1`, decrescente | `\|c_h\| ≪ 1/\|h\|` | `ρ ∈ [0,1]` "pois `πξcot πξ ≤ 1`" | **sim**, e mais forte: `\|c_h\| = Ĵ/(2π\|h\|) ≤ 1/(2π\|h\|)` (máx. de `2πh\|c_h\|` medido: `0,99998`) |
| majorante | `(2N+2)^(−1) k_N(x) ≥ 0` | `R_H ≤ (2H+2)^(−1)Σ(1−\|h\|/(H+1))e(ht)` | `1/(2H+2) + Σ_{h≥1}(H+1)^(−1)(1−h/(H+1))cos 2πhw` | **sim**, com *igualdade* (é `k_N/(2N+2)`); diferença `≤ 1,2e−15` |
| dependência em `H` | termo `h=0` de `k_N`: `1/(2N+2)` por ponto | `D/H` (`\|I\|/(2H+2)`; `MN/(2H+2)` no tipo II) | idem | **sim** |

**Ordem Perron antes de Vaaler.** O Teorema 18 vale para **todo** `x` real, ponto a ponto, e `k_N ≥ 0`: o majorante soma sobre a caixa inteira `m ∈ (M,2M], n ∈ (N,2N]` sem restrição hiperbólica, que é o que `RES-T-293` §3 exige. Nada no enunciado impede essa ordem; o que a impõe é a separação (Perron), e o original é compatível com ela.

**Três observações que as duas entregas não faziam.**
1. **Convenção de `ψ` nos inteiros.** O original usa `ψ = 0` em `ℤ`; as somas de `RES-T-292` usam `{t} − 1/2` (`= −1/2` em `ℤ`), e `x/(mn) ∈ ℤ` ocorre quando `mn | x`. **Não é violação**: em `t ∈ ℤ`, `ψ*j_N(t) = 0` (série ímpar em seno) e `k_N(0)/(2N+2) = 1/2`, logo `|−1/2 − 0| = 1/2` é igualdade em (7.14). Medido: `0` violações com `ψ_std`, e `|ψ_std − ψ*j_N| = k_N/(2N+2)` em inteiros com erro `2,9e−14` (`vaaler-original.js` (b)).
2. **Monotonia dos coeficientes (soma parcial em `h`).** Para passar de `Σ_h c_h e(ht)` a `max_{H'≤H}|S(H')|/H'`, `RES-T-292` §4.3 (a) usa soma parcial com peso `c_h`. A hipótese que isso pede é que `c_h` seja de variação limitada; o Teorema 6 dá `Ĵ` decrescente, e `1/h` decresce, então `c_h = Ĵ(h/(H+1))/(2πih)` tem **módulo positivo e decrescente em `h`**. Medido para `H ∈ {1,2,5,17,100,400}`: `true`.
3. **Erro de impressão no original, não usado.** Na linha "Moreover" do Teorema 18 (p. 210) o extremal vem escrito com `(2N+1)^(−1) k_N`; a introdução do resultado (p. 209) e a prova ((7.20)–(7.22), `p_N(0) = 1/2`) pedem `(2N+2)^(−1)`. Medido: só `(2N+2)^(−1)` dá `p_N(0) = 1/2` e integral igual a `1/(2N+2)`; com `(2N+1)^(−1)` a integral é `1/(2N+1)`, acima do piso. É afirmação minha sobre a página, **lida em imagem ampliada**; **(7.14), a que se usa, não é afetada**.

**Teorema 19 (p. 211–212)** estende (7.14) a `f` periódica de variação limitada ((7.24)–(7.27)); as duas entregas só usam `ψ`, então não é usado.

### 4.3 O "Teorema A.6" citado como Graham–Kolesnik

`[NÃO LIDO]`: o apêndice do livro não foi fornecido. O que se pode afirmar: (a) a forma que `RES-T-293` §4.1 transcreveu de Nowak (arXiv 0809.3924, Lema 1) e de LWY (Lema 2.3) é **algebricamente a do original** (diferença `1,2e−15`); (b) essas fontes atribuem a desigualdade a Vaaler. Que o A.6 do livro seja *a mesma forma*, com as mesmas constantes `c_h`, é **inferência a partir de (a) e (b)**, não leitura do A.6.

## 5. Graham–Kolesnik, Teoremas 2.1 e 2.2

### 5.1 Enunciados transcritos (notação)

**Convenção de §2.1 (p. 6):** a soma é `S = Σ_{n∈I} e(f(n))` com `I = (a, b]`, e supõe-se **durante o capítulo** que `a` e `b` são inteiros.

**Teorema 2.1 (Kusmin–Landau, p. 7).** `f` continuamente diferenciável, `f'` monótona, `‖f'‖ ≥ λ > 0` em `I` ⇒ `Σ_{n∈I} e(f(n)) ≪ λ^(−1)`. (`‖·‖` é a distância ao inteiro mais próximo.)

**Teorema 2.2 (van der Corput, p. 8).** `f` real, com duas derivadas contínuas em `I`, e existem `λ > 0` e `α ≥ 1` com `λ ≤ |f''(x)| ≤ αλ` em `I` ⇒
`Σ_{n∈I} e(f(n)) ≪ α|I|λ^(1/2) + λ^(−1/2)`.

### 5.2 A posição de `α` (achado 2 de `RC-T-293`)

Fechada **pelo original**: `α|I|λ^(1/2) + λ^(−1/2)`, na imagem de p. 8, no enunciado e na prova. Na prova, `I` se divide em `≤ α|I|λ + 2` intervalos com `‖f'‖ ≥ δ` e `≤ α|I|λ + 1` intervalos restantes de comprimento `≤ 2δ/λ`; `α` entra só no número de intervalos, e `δ = λ^(1/2)` dá `α|I|λ^(1/2)`. `RES-T-292`/`RES-T-293` escreviam `Lλ₂^(1/2)` sem `α` e `αLλ^(1/2)` respectivamente; com `α ≤ 8,05` as duas formas diferem de constante absoluta.

### 5.3 A constante implícita é absoluta

O texto fornecido não traz a convenção do símbolo `≪` (capítulo 1 não fornecido): `[NÃO LIDO]`. Pela **prova de p. 8**, porém, o argumento só usa o Teorema 2.1 e contagem, e não há dependência escondida. **Derivação própria da constante** (minha contagem, mais larga que a do livro em `+1`):

- Kusmin–Landau, linha final da prova de p. 7: `|S| ≤ ½{cot πg(a+1) − cot πg(b−1)} + |C_{a+1}| + |1 − C_{b−1}|`, com `|C_n| = 1/(2 sin πg(n))` e `g ∈ [λ, 1−λ]`. Logo `|S| ≤ cot πλ + 1/sin πλ ≤ (1/π + 1/2)/λ = 0,8183/λ` (usa `cot πλ ≤ 1/(πλ)` e `sin πλ ≥ 2λ`, esta última a desigualdade de p. 6). Em intervalos de até dois inteiros, `|S| ≤ 2 < 1/λ` (pois `λ < 1/2`).
- Teorema 2.2, `λ < 1/4`, `δ = λ^(1/2) < 1/2`, `R = αλ|I|`, `f'' > 0` sem perda (senão conjuga). `f'` percorre `[u,v]` com `v−u ≤ R`; os inteiros `k` com `‖f'‖ < δ` em algum ponto são `< R + 2`; cada conjunto `{|f'−k| < δ}` é intervalo de comprimento `< 2δ/λ`, com `≤ 2δ/λ + 1` inteiros. O complemento são `≤ R + 3` intervalos fechados com `‖f'‖ ≥ δ`; em cada um, um termo isolado mais o Teorema 2.1 em `(n₁, n₂]` dão `≤ 1 + 1/δ`.
- Total: `|S| ≤ (R+3)(1 + λ^(−1/2)) + (R+2)(2λ^(−1/2) + 1) = R(2 + 3λ^(−1/2)) + 5 + 7λ^(−1/2) ≤ 4α|I|λ^(1/2) + 9,5λ^(−1/2)`. Para `λ ≥ 1/4`, `|S| ≤ |I| ≤ 2α|I|λ^(1/2)`.

**Resultado: `|S| ≤ 10(α|I|λ^(1/2) + λ^(−1/2))`, constante absoluta.** Conferido por comando (`vdc-hipoteses.js`, (3)): 8 075 somas em quatro famílias, **razão máxima `1,197`** (família adversarial quadrática, `α = 1`), folga de `8,4×` contra `10`; tipo I real `0,219`, tipo II real `0,346`. **Anotação:** a razão passa de `1` na família adversarial, de modo que "constante 1" (o que `RES-T-293` §4.2 testou) vale nas fases reais, **não** em geral. E (4): a linha final de Kusmin–Landau de p. 7 vale em 20 000 casos, razão máxima `0,9992` (a cota é justa), `λ(cot πλ + 1/sin πλ) ≤ 0,6366 ≤ 0,8183`.

### 5.4 Extremos inteiros e `λ₂`: conserto escrito

**Divergência 1 (extremos).** O Teorema 2.2 pede `I = (a,b]` com `a, b` inteiros. As somas de `RES-T-292` §4.2 estão em `n ∈ (A/m, B/m]`, `A`, `B` meio-inteiros: extremos não inteiros.

**Conserto.** Para `y₁ < y₂` reais e `n` inteiro, `n > y ⇔ n > ⌊y⌋` e `n ≤ y ⇔ n ≤ ⌊y⌋`. Logo
`Σ_{y₁<n≤y₂} e(f(n)) = Σ_{⌊y₁⌋<n≤⌊y₂⌋} e(f(n))`,
**identidade**, sem custo. Aplica-se o Teorema 2.2 a `I' = (a', b']`, `a' = ⌊A/m⌋`, `b' = ⌊B/m⌋`, `f(n) = hx/(mn)`, `f'' = 2hx/(mn³)` decrescente em `n`:
- `λ' = f''(b') ≥ 2hxm²/B³ =: λ` (pois `b' ≤ B/m`): **não piora**;
- `max f'' = f''(a')` com `a' ≥ A/m − 1`, logo `f''(a') ≤ 2hxm²/(A−m)³` e `α' ≤ (B/(A−m))³`; com `A ≥ D`, `m ≤ D^(1/3)`, `B ≤ 2,001D`, `α' ≤ (2,001/(1−D^(−2/3)))³`: **`8,0455` em `x = 1e10` (`D = 1,9e4`), `8,0144` em `1e14`, `8,0120` em `1e30`**;
- `|I'| = b' − a' ∈ [L−1, L+1]` com `L = (B−A)/m ≥ D^(2/3)`, fator absoluto `≤ 2`;
- na soma parcial por `log n`, o intervalo `(a', t]` com `t` inteiro herda os mesmos `λ'` e `α'`, e a cota é monótona em `|I|`.
Medido (`vdc-hipoteses.js` (2)): 20 000 configurações com `D ∈ [1e4, 1e7]`: conjunto de inteiros **idêntico** em todas; `min λ'/λ = 1,000000`; `max α' = 8,0472`; `α'/(B/(A−m))³ ≤ 1,000000`.

**Tipo II.** `n ∈ (N, 2N]`: com `N = 2^j` inteiro (decomposição diádica de `m, n ≥ 1`) os extremos **já são inteiros**, `λ = |g|/(4N³)`, `α = 8`, sem conserto. Se `N` for real, vale o mesmo conserto, `α' = 8/(1−1/N)³` (`8,024` em `N = 1000`).

**Divergência 2 (`λ₂`).** Com `λ = 0,25·hxm²/D³` e `α = 8`, a hipótese `λ ≤ |f''|` é falsa em `n = B/m` quando `B = 2,001D`: `f''(B/m) = 2hxm²/B³ = 0,249625·hxm²/D³` (fração exata `2000000000/8012006001`). **Conserto:** `λ = 0,2496·hxm²/D³` e `α = 2/0,2496 = 8,013` (ou o `λ` exato com `α = 8,02` de `RES-T-293`). O efeito na cota é o fator `(1/0,9985)^(1/2) = 1,0008` em `λ^(−1/2)`. **Confirma o item (a) de `OP-987`.** A razão de hipótese `λ^(−1/2)/(L'λ^(1/2)) = 1/(L'λ)` do tipo I com extremos inteiros mede `≤ 4,0028·D²/(hxm)` em 20 000 configurações (`(5)`), contra o `4,01` de `RES-T-293`: **`≤ 4,02·C²`** com `D ≤ C√x`, `h, m ≥ 1`.

## 6. Hipótese de cada lema contra as somas usadas

| lema | hipótese (original) | tipo I (`RES-T-292` §4.2) | tipo II (§4.3) | violada? |
|---|---|---|---|---|
| Vaaler, Teor. 18 | `x` real; `H = N` inteiro `≥ 1` | `w = x/(mn) > 0`; `H = ⌈D^(7/9)x^(−1/3)⌉ ≥ 1` sse `D ≥ x^(3/7)`; abaixo, `H = 1` | `H = ⌊D⌋ ≥ 1`; `H' ≤ H` diádico sem hipótese própria | **não** (`ψ` nos inteiros: igualdade, §4.2.1) |
| Vaaler, soma parcial em `h` | `c_h` positivo e decrescente (Teor. 6 + `1/h`) | `h ≤ H` | `h ∼ H'` | **não** |
| Kusmin–Landau, Teor. 2.1 | `f ∈ C¹`, `f'` monótona, `‖f'‖ ≥ λ`, `a, b` inteiros | via 2.2: `f'' ≠ 0` contínua implica `f'` monótona | idem; `f'' = 2g/n³` de sinal fixo | **não**, após o conserto de §5.4 |
| van der Corput, Teor. 2.2 | `f` real `C²`; `λ ≤ \|f''\| ≤ αλ`, `α ≥ 1`; `a, b` inteiros | `f = hx/(mn)`: `f'' > 0`, `λ = 2hxm²/B³`, `α ≤ 8,05`; **extremos `(A/m, B/m]` não inteiros** | `f = g/n`, `g` real: `\|f''\| = 2\|g\|/n³`, `λ = \|g\|/(4N³)`, `α = 8`; extremos `(N, 2N]` inteiros se `N = 2^j` | **tipo I: extremos (consertado, §5.4) e `λ₂ = 0,25` (consertado)**; tipo II: não |
| faixa `L ≥ 1`, `\|I\| > 0` | `\|I\| ≥ 1` para ser não vazia | `L ≥ D^(2/3) ≫ 1` | `L = N ≥ D^(1/2)/2 ≥ 1` | **não** |

**Faixas.** `H`: `1 ≤ H ≤ D` (tipo II) e `H = D^(7/9)x^(−1/3)` (tipo I, `D ≥ x^(3/7)`). `M ∈ [D^(1/3)/2, 2D^(2/3)]`, `N = D/M ≥ D^(1/2)/2`; `H' ∈ [1, H]`, **livre em relação a `M`**: `H'` só entra na contagem do Lema C (`A = H'`, `B = M`, `T-293` §5), cuja hipótese é `A, B ≥ 1`. **Extremos:** Perron usa `A`, `B` meio-inteiros **para a região hiperbólica `A < mn ≤ B`**; isto é independente dos extremos da soma em `n`, que são de outra natureza (inteiros por construção: `n` é índice inteiro). **Monotonicidade de `f'`:** `f'' ≠ 0` contínua em intervalo ⇒ sinal fixo ⇒ `f'` monótona (usado em Kusmin–Landau). **Nenhuma hipótese é violada de modo que mude um expoente.**

## 7. Números e comandos

Todos regeneráveis; ground truth `π(10⁶) = 78498 OK` aparece no **output** dos dois scripts.

- `node codigo/vaaler-original.js > tabelas/vaaler-original.saida.txt` (`1,8 s` de parede): Teor. 6 (`Ĵ ≥ 0`, decrescente em 100 001 pontos); (a) 154 049 pontos, 0 violações de (7.13), (7.14), (7.15); (b) `ψ_std`: 0 violações; (c) formas coincidem a `1,221e−15` (série `k_N` contra Fejér fechado `4,931e−10`; **provável** cancelamento de ponto flutuante perto de inteiros, hipótese minha, não testada); (f) convolução numérica (ponto médio, 400 000 nós) contra a série do Teorema 18: `1,30e−11`; (e) `p_N(0)` e integral por `N ∈ {1,5,40}`; coeficientes. **O que exercita:** o enunciado transcrito como desigualdade pontual e a equivalência das formas; **não** exercita a prova de Vaaler.
- `node codigo/vdc-hipoteses.js > tabelas/vdc-hipoteses.saida.txt` (`3,2 s`): (1) constantes exatas em `BigInt`; (2) extremos inteiros; (3) constante explícita em 8 075 somas; (4) Kusmin–Landau; (5) razão de hipótese. **O que exercita:** a conta de hipóteses e a constante derivada em tamanho finito; **não** é prova do Teorema 2.2.
- `tabelas/expoentes-t293.reexecucao.txt`: reexecução do script de `T-293` (§2).
- Tempos de parede de uma sessão só; `%CPU` e razão CPU/parede **não** registrados (OP-440); não são base de custo para outra tarefa.

## 8. Anomalias

1. **Razão `1,197 > 1` no Teorema 2.2** (família adversarial quadrática). Esperado: `≤ 1` se a constante implícita fosse 1, como `T-293` testou nas fases reais. Estranho: não é; o teorema diz `≪`. Distingue bug de fenômeno: a prova (§5.3) dá `C = 9,5`, e a razão máxima é `1,197`. **Fenômeno** (a constante não é 1), sem efeito no expoente.
2. **`(2N+1)^(−1)` impresso em Vaaler p. 210** (§4.2.3): provável erro de impressão; outro leitor com o original à mão deve confirmar a imagem.
3. **A "constante `0,25`" de `RES-T-292` §4.2 (ii) é `0,2496`:** não é anomalia nova; confirma `OP-987`.
4. Nada mais surpreendente: `1/(L'λ) ≤ 4,0028` e `α' ≤ 8,0472` estão onde a álgebra os põe.

## 9. Limitações e o que ficou de fora

- Lidas **só** as páginas citadas; o resto de Vaaler (25 págs.) e do livro de Graham–Kolesnik, **não**. A prova de (7.15) foi lida e não reverificada passo a passo.
- **A.6 não lido** (§4.3). **Capítulo 1 (convenção de `≪`) não lido**: a constante absoluta vem da prova e do cálculo de §5.3, não da convenção.
- Fouvry–Iwaniec, Ma–Wu e LWY publicado seguem não lidos (o primeiro, substituído pelo Lema C).
- Kusmin–Landau foi lido e a linha final da prova foi testada; a prova **não** foi reescrita aqui, só sua aplicação.
- A identidade de Vaughan e a classificação em tipos I/II (`RES-T-292` §4.1) continuam leitura sem comando de classificação; fora do escopo.
- Os testes numéricos são de tamanho finito e não discriminam expoentes.
- A leitura estrita da cláusula 1 do critério de morte (§2) fica para o `revisor-critico`.

## 10. A estrutura abstrata deste resultado se aplica a outra frente?

**Sim, em um ponto estreito.** Estrutura: *teoremas de somas exponenciais citados com hipóteses de contorno (extremos inteiros, `λ` como cota inferior exata) devem ser conferidos contra o intervalo **como escrito** na soma, e o conserto por `⌊·⌋` é identidade, não aproximação.* Frentes candidatas: `C-073`/`C-094` e `LAB-CRIVAGEM-KUMMER-ALTAS-DIMENSOES` (`T-286`/`T-287`, mesma classe de passo com `g` trocada); qualquer soma de Vaughan com fase `x/(mn)`. Custo de testar: baixo (`vdc-hipoteses.js` vale com `f` trocada). Risco de falsa analogia: baixo para a conferência de hipótese, médio para a constante (outras fases não têm `α` limitado). Transferência gera hipótese, não prova.

## 11. Reprodução e digests

```
node research/tarefas/T-294/outbox/codigo/vaaler-original.js  > research/tarefas/T-294/outbox/tabelas/vaaler-original.saida.txt   # ~2 s
node research/tarefas/T-294/outbox/codigo/vdc-hipoteses.js    > research/tarefas/T-294/outbox/tabelas/vdc-hipoteses.saida.txt     # ~3 s
node research/tarefas/T-293/outbox/codigo/expoentes-t293.js   > research/tarefas/T-294/outbox/tabelas/expoentes-t293.reexecucao.txt
```
Reexecução conferida: as duas primeiras saídas reproduzidas por `diff` contra `tabelas/` sem diferença. Digests `sha256`, convenção **LF** (`tr -cd '\r' < arquivo | wc -c` = 0 nos cinco):
- `vaaler-original.js` `6a7a49fa2a8ffa2bfbe1c04db597f150475d414d5494dfe66a7ae81d46cbe491`
- `vdc-hipoteses.js` `23245b15f734ebeb8a25188954d2c42a19e295f7c7bdc687c6426d9080e23fc7`
- saídas: `vaaler-original` `6e24d27802e67badcb3200fde1c039727e8f1833e9bfc6c07a7ef0a6e1ea3383`; `vdc-hipoteses` `8ebd68af8a0cf54a30c42109903df803c6f85596504438b1512d9e2ee29cd18a`; `expoentes-t293.reexecucao` `38b2546220165a6d20310a82812cf4875b0ab20acd80e38d0ca93f101964daa8`.

[relato: os decimais com vírgula deste documento vêm das saídas, que usam ponto decimal. Formas literais nas saídas: em `tabelas/vdc-hipoteses.saida.txt`, `8.012006`, `0.249625`, `8.04550`, `8.01441`, `8.01205`, `8.02405`, `8.04715`, `1.1971`, `0.2192`, `0.3460`, `0.8730`, `0.9992`, `0.63662`, `4.00280`; em `tabelas/vaaler-original.saida.txt`, `pontos=154049`, `0.999980`, `1.221e-15`. `154 049` é `pontos=154049`; `100 001` é a contagem `i=0..100000` do laço de (d) em `vaaler-original.js`; `8 075` é a soma das células `1500 + 3000 + 1500 + 2075` da linha `(3)` (as quatro `celulas=` da saída). `0,2496` é o arredondamento que o dono e `OP-987` usam para `0.249625` (relato: `OP-987`, `0,24963`); `8,013` e `1,0008` são aritmética minha sobre `0.249625` (`2/0,2496`; `(1/0,9985)^(1/2)`), sem comando. `0809.3924` é o identificador arXiv de Nowak citado em `RES-T-293` §4.1 (relato: `RES-T-293`). `(7.24)` e `(7.27)` são números de equação de Vaaler p. 211–212, lidos na imagem, não valores.]
