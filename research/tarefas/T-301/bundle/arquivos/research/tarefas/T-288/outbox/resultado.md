---
id: RES-T-288
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-288
ator: cientista-t288
bundle_id: bundle:195d0434-3c87-4637-80c9-c90e8987a3c3
criado_em: 2026-11-23
atualizado_em: 2026-11-23
---

# RES-T-288 — Forma fechada do ruído de Kummer, C_inf = (k−1)/2 − ζ(1/2)(Σ√θ_j − 1) (OP-981)

**Estado de execução: `passou`** (o critério de morte pré-registrado não disparou, §2). **Rigor: R2** — conferência numérica independente de quase 8 decadas de N, mais prova **completa** do passo 2 e prova **da média sobre n** do passo 1. O passo 1 **pontual** continua hipótese (H1), e o resultado é **condicional a H1**. `passou` não é "hipótese provada": é o estado de execução.

**Esta entrega não aplica nada.** Não toquei em dossiê de claim, lab, `fontes-legadas/`, `README.md` nem `OBJETIVOS.md`. As notas saem prontas em `propostas.md`, com o lugar exato; quem aplica é o `revisor-integrador`.

Autoria: a hipótese, a forma candidata e a linha de pesquisa são de **Guilherme Farias Lima**. O teorema dos números primos, a fórmula de Mellin para ζ(s) e o Apêndice A de Du–Lagarias (que cita Granville–Ramaré e Ma–Wu) são de terceiros e vêm com crédito (§5). Nada aqui reivindica originalidade: a precedência **não** foi estabelecida (§5).

## 1. Veredito em cinco linhas

1. **Passo 2 (i = 2): PROVADO**, com constantes explícitas (§3, Teorema A). Usa só o teorema dos números primos e a fórmula de Mellin da função zeta. O mesmo argumento dá, para todo `i ≥ 2` fixo, `S_i(N) = c_i N^(1/i) + o(N^(1/i))` com `c_i = −ζ(1/i)(Σ_j θ_j^(1/i) − 1)`, e as parcelas `i ≥ 3` são `O(N^(1/3) log N)` no total.
2. **Passo 1 (i = 1): CONDICIONAL.** Das três opções do pedido (prova, citação, hipótese explícita), a que vale é a **terceira**, com um resultado parcial **provado**: a **média sobre n** do passo 1 é exata (§4, Proposição B). O limite **pontual** para cada N exige `Σ_{p≤√N} ln p · ψ(x/p) = o(√N)` com `x ≍ N` (H1*), uma soma exponencial sobre primos que **não** vi coberta pela literatura que li no corpo (§4.3, §5).
3. **Precedência: a constante não foi achada publicada.** Isso **não** é negativo: o corpo lido foi o de Du–Lagarias (arXiv 2006.15439, Apêndice A) e uma varredura por palavra-chave de Du–Lagarias–Yangjit (arXiv 2112.14422); o resto é só trecho de buscador (§5). O resultado **não** vira citação.
4. **Numérico, código próprio** (`ruido-kummer-componentes.js`, 18 casos, 7 escalas, N de 1e8 a 7,9e15): com a previsão corrigida (limite + parcelas `i ≥ 3`), `|C/pred − 1| ≤ 0,29 %` em todo `N ≥ 1e13`, e `≤ 0,05 %` em `N ≈ 7,9e15`; resíduo médio `−0,02 %` nessa escala. O limite sozinho erra `0,10 %` em média em `N ≈ 7,9e15` e `0,34 %` em `1e13`. Sem deriva monotônica.
5. **Achado lateral, defeito num lab vizinho** (§7): a soma telescópica escrita no critério de encerramento de `generalizacao-ruido-central` erra `C_k` por `−4,4 %` (k = 3) a `−11,9 %` (k = 7) contra a forma e contra a medida (`telescopagem.js`).

## 2. Hipótese, pré-registro e critério de morte (escritos antes das medições)

Pré-registro gravado no cabeçalho de `codigo/ruido-kummer-componentes.js` antes de qualquer execução. Resumo:

- **Hipótese.** Para pesos inteiros `w_j` (k partes), `θ_j = w_j/Σw`, `N = n·Σw`, `x_j = w_j n`, `C(N) = N^(−1/2) Σ_{p≤√N} v_p(N!/∏ x_j!) ln p` satisfaz `C(N) = (k−1)/2 + c_2 + Σ_{i≥3} c_i N^(1/i − 1/2) + o(N^(−1/6))`, com `c_i = −ζ(1/i)(Σ_j θ_j^(1/i) − 1)`.
- **Sucesso.** Para `N ≥ 1e13`: `|C/pred − 1| ≤ 0,3 %` em todos os casos, `|média dos resíduos| ≤ 0,1 %` por escala, sem deriva monotônica.
- **Morte.** (a) `|C/pred − 1| > 0,5 %` em `N ≥ 1e14` em algum caso; (b) resíduo médio `≥ 0,2 %` com o mesmo sinal em todos os casos nas três maiores escalas; (c) passo 1 falso: `|S_1/√N − (k−1)/2|` não decresce de 1e12 a 8e15; (d) constante já publicada (vira citação).
- **Aplicação (comando: `node codigo/ruido-kummer-componentes.js`, tabela C da saída).** (a) não disparou: máximo `|rel|` em `N ≥ 1e14` é 0,12 %. (b) não disparou: médias 0,00–0,08 % em módulo, e em `N ≈ 1e14` o sinal é o mesmo em 18 de 18 casos mas a magnitude máxima é 0,12 %, abaixo do limiar de 0,2 % (registrado como anomalia em §6). (c) não disparou: rms de r1 cai de 3,05e−2 (1e8) para 6,37e−4 (7,9e15) (§6.3). (d) não disparou (§5), com a ressalva de que a busca foi rasa na maior parte das fontes.

## 3. Passo 2 — Teorema A, com constantes

**Notação.** `θ_j = r_j/m` (soma 1, `θ_j ≤ 1`), `k` partes, `g(u) = ⌊u⌋ − Σ_j ⌊θ_j u⌋ = Σ_j {θ_j u} − {u}`. Fatos: (i) `g(u+m) = g(u)` (porque `Σ r_j = m`); (ii) `g` é inteira com `0 ≤ g ≤ k−1` (`Σ⌊θ_j u⌋ ≤ ⌊Σθ_j u⌋` dá `g ≥ 0`; `Σ{θ_j u} < k` dá `g ≤ k−1`); (iii) `g(u) = 0` para `u < 1`; (iv) `g` é constante por partes e contínua à direita, com saltos só em `u ∈ ℤ ∪ ⋃_j θ_j^(−1) ℤ`, em número `≤ 2U + k` em `[1, U]`. Para `x_j = θ_j N`, `⌊x_j/q⌋ = ⌊θ_j N/q⌋`, logo `v_p = Σ_{i≥1} g(N/p^i)` (Legendre) e `S_i(N) := Σ_{p ≤ N^(1/i)} ln p · g(N/p^i)`. Também `ϑ(t) = Σ_{p≤t} ln p`, `E(T) = max_{t≤T} |ϑ(t) − t|`; o teorema dos números primos diz `E(T) = o(T)`.

**Lema M (Mellin).** Para `0 < s < 1` e `0 < θ ≤ 1`: `∫_1^∞ {θu} u^(−s−1) du = θ^s [ (1 − θ^(1−s))/(1−s) + J_s ]`, com `J_s = ∫_1^∞ {v} v^(−s−1) dv = 1/(s−1) − ζ(s)/s`.
*Prova.* Troca `v = θu`; `{v} = v` em `[θ, 1)`, e `∫_θ^1 v^(−s) dv = (1 − θ^(1−s))/(1−s)`. A fórmula de `J_s` é a identidade clássica `ζ(s) = s/(s−1) − s ∫_1^∞ {v} v^(−s−1) dv`, válida para `Re s > 0`. ∎

**Lema G.** Para `0 < s < 1`: `I_s := ∫_1^∞ g(u) u^(−s−1) du = −(ζ(s)/s)(Σ_j θ_j^s − 1)`.
*Prova.* `I_s = Σ_j ∫{θ_j u}u^(−s−1) − J_s`. Pelo Lema M, `= Σ_j θ_j^s (1 − θ_j^(1−s))/(1−s) + J_s(Σ_j θ_j^s − 1) = (Σ_j θ_j^s − Σ_j θ_j)/(1−s) + J_s(Σθ^s − 1)`. Como `Σθ_j = 1`, fica `(Σθ^s − 1)[1/(1−s) + 1/(s−1) − ζ(s)/s] = −(ζ(s)/s)(Σθ^s − 1)`. ∎ (Em `s = 1/2`: `I_{1/2} = −2ζ(1/2)(Σ√θ_j − 1)`, o número que a nota de entrada anuncia.)

**Teorema A.** Para todo inteiro `i ≥ 2` fixo, com `s = 1/i`,
`S_i(N) = c_i N^(1/i) + R_i(N)`, `c_i = −ζ(1/i)(Σ_j θ_j^(1/i) − 1)`,
e, para todo `U ≥ 1`, tomando `T = N^(1/i)` e `t_0 = T U^(−s)`,
`|R_i(N)| ≤ (k−1)(2 t_0 + E(T)) + 2(2U + k + 1)(k−1) E(T)`.
Em particular `R_i(N) = o(N^(1/i))`; e **sob RH** (`E(T) = O(√T ln² T)`) escolher `U ≍ N^(1/(6))` (para `i = 2`) dá `R_2(N) = O(N^(1/2 − 1/12))` — **derivação minha, não conferida por comando**: é o balanço `U^(−1/2) ≍ U N^(−1/4) ln² N`; o que se verifica numericamente é outra coisa (§6.3).

*Prova.* Seja `Φ(t) = g(N/t^i)` para `t ≥ 1`, e `t_0 = (N/U)^(1/i) = T U^(−s)`. (1) *Cauda `t < t_0`.* `0 ≤ Φ ≤ k−1` dá `Σ_{p<t_0} ln p Φ(p) ≤ (k−1) ϑ(t_0)` e `∫_0^{t_0} Φ ≤ (k−1) t_0`. (2) *Parte `t_0 ≤ t ≤ T`.* `t ↦ N/t^i` é decrescente de `U` a `1`; por (iv), `Φ` é constante em no máximo `2U + k + 1` intervalos `(a, b]` (contínua à esquerda em `t`, o mesmo tipo de intervalo semiaberto de `ϑ(b) − ϑ(a)`). Em cada um, `|Σ_{a<p≤b} ln p − (b − a)| = |ϑ(b) − b − ϑ(a) + a| ≤ 2E(T)` e `|Φ| ≤ k−1`; somando, `|Σ_{t_0<p≤T} ln p Φ(p) − ∫_{t_0}^T Φ dt| ≤ 2(2U + k + 1)(k−1)E(T)`. (3) *A integral.* `u = N/t^i`, `dt = −(T/i) u^(−1−s) du`: `∫_{t_0}^T Φ dt = (T/i) ∫_1^U g u^(−1−s) du = T s (I_s − ∫_U^∞ g u^(−1−s) du)`, e `|∫_U^∞ g u^(−1−s)du| ≤ (k−1) U^(−s)/s`. Como `T s I_s = −ζ(s) T(Σθ^s − 1) = c_i T`, vem `|∫_{t_0}^T Φ − c_i T| ≤ (k−1) t_0`. (4) Decomponha `S_i − c_i T = [Σ_{p<t_0} ln p Φ(p)] + [Σ_{t_0≤p≤T} ln p Φ(p) − ∫_{t_0}^T Φ] + [∫_{t_0}^T Φ − c_i T]`. Pelas partes (1), (2), (3) os três colchetes são, em módulo, `≤ (k−1)ϑ(t_0)`, `≤ 2(2U+k+1)(k−1)E(T)` e `≤ (k−1)t_0`. Como `ϑ(t_0) ≤ t_0 + E(T)`, sai a cota enunciada. Dado `δ > 0`, escolha `U` com `2(k−1)U^(−s) < δ/2` e depois `N` grande com `[(k−1) + 2(2U+k+1)(k−1)] E(T)/T < δ/2` (PNT). ∎

**Corolário A1 (parcelas altas).** `Σ_{i ≥ 3} S_i(N) = O(k N^(1/3) ln N)`: para `p ≤ N^(1/3)` e `i ≥ 3`, `0 ≤ g ≤ k−1` e `Σ_{i≥3} ϑ(N^(1/i)) ≤ (log_2 N) · ϑ(N^(1/3)) ≪ N^(1/3) ln N`. Logo é `o(√N)`.

**Corolário A2 (redução).** `N^(−1/2)·Σ_{p≤√N} v_p ln p = N^(−1/2) S_1(N) + c_2 + o(1)`, com `c_2 = −ζ(1/2)(Σ_j √θ_j − 1)`. Portanto, **a forma fechada é equivalente a** `N^(−1/2) S_1(N) → (k−1)/2` (passo 1), e o resto do enunciado de OP-981 está provado.

**Conferência numérica do Teorema A (comando:** `node codigo/ruido-kummer-componentes.js`, tabela B, coluna r2 = `S_2/√N − c_2`). rms de r2 por escala: 1,30e−2 (N≈1e8), 3,83e−3 (1e10), 1,53e−3 (1e12), 1,12e−3 (1e13), 6,85e−4 (1e14), 2,84e−4 (1e15), 1,42e−4 (7,9e15). Expoente da regressão log-log: `N^(−0,233)` (`node codigo/tendencia-e-nulo.js`), bem mais rápido que o `N^(−1/12)` que a prova garante sob RH.

**Estrutura da dependência.** As constantes `c_i` com `i ≥ 3` valem como **teorema** para cada `i` fixo (mesmo argumento). O que é **heurística** é somá-las como previsão de N finito: o erro `o(N^(1/i))` de cada uma não é controlado uniformemente em `i`. O Corolário A1 só garante que a soma é `o(√N)`, e não que o formato `Σ c_i N^(1/i − 1/2)` seja a correção de `N` finito. O teste dessa previsão é numérico (§6).

## 4. Passo 1 — decisão: hipótese explícita H1, com a média provada

### 4.1 Reformulação

Com `ψ(t) = {t} − 1/2`: `g(N/p) = Σ_j {x_j/p} − {N/p}`, e `Σ_j x_j = N` faz as partes lineares se cancelarem (`Σ_p ln p (N − Σx_j)/p = 0`). Então
`S_1(N) = ((k−1)/2) ϑ(√N) + Σ_j Σ_{p≤√N} ln p ψ(x_j/p) − Σ_{p≤√N} ln p ψ(N/p)`. 
Logo H1 (passo 1) vale **se** valer **H1\***: `Σ_{p≤√N} ln p · ψ(a N/p) = o(√N)` para cada `a ∈ {θ_1, …, θ_k, 1}`. Isso é condição suficiente, não equivalência. Com `p ≈ √N`, `x/p ≍ √N` e `f(p) = hx/p` tem `f' ≍ h` (ordem 1): ao expandir `ψ` em série de Fourier, cai-se em somas exponenciais `Σ_{p≤y} ln p · e(h x/p)` com `x ≍ y²`, `y = √N`.

### 4.2 Proposição B (média sobre n) — PROVADA

Seja `G(t) = g(mt)` em `[0,1)`, `μ = ∫_0^1 G = (k−1)/2`, `V` = variação total de `G` (finita; `G` é constante por partes com `≤ 2m` saltos de módulo `≤ k`). Como `g(mn/p) = G({n/p})`, `S_1(mn) = Σ_{p ≤ √(mn)} ln p · G({n/p})`.

**Proposição B.** `Σ_{X ≤ n < 2X} [S_1(mn) − μ ϑ(√(mn))] = O(V X ln X + k X ln X)`. Logo `(1/X) Σ_{X≤n<2X} [S_1(mn)/√(mn) − μ] → 0` (taxa `O(ln X/√X)` mais o erro do TNP em `ϑ`).
*Prova.* Para cada `p ≤ √(2mX)`, o conjunto de `n ∈ [X, 2X)` com `p ≤ √(mn)` é um intervalo `I_p`. Em `p` inteiros consecutivos, `{n/p}` percorre `{r/p}` uma vez cada: `Σ_{r<p} G(r/p) = p μ + E`, `|E| ≤ V` (Koksma, soma de Riemann à esquerda de função de variação limitada). Assim `|Σ_{n∈I_p} G({n/p}) − μ|I_p|| ≤ V(|I_p|/p + 1) + (k−1)p` (blocos completos mais resto de `< p` termos). Multiplicando por `ln p` e somando em `p ≤ √(2mX)`: `≤ V X Σ ln p/p + V ϑ + (k−1) Σ p ln p ≪ (V + k) X ln X` (Mertens e Chebyshev; `Σ_{p≤y} p ln p ≤ y ϑ(y)`, `y² = 2mX`). E `Σ_p ln p · μ|I_p| = μ Σ_n ϑ(√(mn))`. ∎ (Raciocínio: não usa TNP além da identificação final `ϑ(√N) ~ √N`.)

**O que a Proposição B diz e não diz.** Diz que não há **viés** em média sobre `n`: o `(k−1)/2` é a média certa. Não diz nada sobre cada `N`, nem sobre variância. Um segundo momento (`Var_n S_1`) pediria equidistribuição conjunta de `(n mod p, n mod q)` em janela `X < pq`, que não é exata, e eu **não** o tentei — é a lacuna entre B e "H1 para quase todo n".

### 4.3 O que falta para H1 pontual, e onde fica na literatura

H1* é uma soma `Σ_{p≤y} ln p e(hx/p)`, `x ≍ y²`. O Apêndice A de Du–Lagarias (§5) trata `Σ_{n^(1/2) < m ≤ x} Λ(m) B_1({n/m})` com `Λ` de von Mangoldt, por Vaughan/Type I-II via Teorema 9' de Granville–Ramaré, **na faixa `m > n^(2/3)`** (e a Observação A.4 atribui a faixa `n^(1/2) < m ≤ n^(2/3)` a Ma–Wu, Proposição 3.1, que **não li**). Aqui o `n` de Du–Lagarias faz o papel do nosso `x` (da ordem de `N`) e a faixa é a nossa `p ≤ √N`: **complementar** (do outro lado de `√N`), onde `f' = hN/p² ≥ h` deixa de ser pequeno. Não achei, no que li, resultado que cubra `p ≤ √N`. Uma estimativa por Weyl–van der Corput nas somas bilineares (`M N' = y`, diferenciando uma variável) que fiz à mão não dá economia exatamente em `M ≈ N' ≈ √y` (caso crítico), mas isso é raciocínio meu, não conferido por comando, e **não é prova de impossibilidade**. Status: **vão de literatura** (AGENTS §2.9), registrado como proposta.

### 4.4 Evidência numérica a favor de H1 (não é prova)

Comando: `node codigo/ruido-kummer-componentes.js` (tabelas B e E) e `node codigo/tendencia-e-nulo.js`.
- r1 = `S_1/√N − (k−1)/2`: rms 3,05e−2 (N≈1e8) → 1,30e−2 → 2,92e−3 → 1,30e−3 → 1,18e−3 → 4,23e−4 → 6,37e−4 (7,9e15); expoente log-log `N^(−0,238)` (7 escalas, 18 casos por escala), compatível com `N^(−1/4)` do sorteio independente. Isso é **leitura de gráfico**, não teorema.
- Distribuição de `g(N/p)` (peso `ln p`, `p` em `(√N/L, √N]`, L = 4 e 16) contra a distribuição exata por período: distância de variação total `TV` de `1,1e−2` (1e10) a `3,5e−4–1,3e−3` (1e14). **Controle nulo** (30 sementes, mesmos primos e pesos, `u` sorteado uniforme): em `N ≈ 1e14`, `TV(primos)` fica a `z` entre `−0,89` e `+0,60` do nulo em 9 de 10 linhas; a exceção é `1:2:3:4` com `z = 1,79` e `1,80` (as duas linhas L = 4 e 16 compartilham os mesmos primos, não são independentes). Os primos são **indistinguíveis** de sorteio independente nessa estatística e nessa escala; isso **não exclui** estrutura fina que `TV` não vê.

## 5. Precedência — o que foi buscado, com profundidade

**Consultas efetivamente executadas** (WebSearch, 2026-11-23; consultas literais): (1) `distribution of fractional parts N/p primes p up to sqrt(N) equidistribution exponential sum sum_p e(hN/p)`; (2) `sum over primes p<=x of {x/p} fractional part asymptotic Vinogradov Bateman Kolesnik`; (3) `Du Lagarias "Partial factorizations of products of binomial coefficients" arXiv 2006.15439`; (4) `central binomial coefficient product of primes p ≤ sqrt(2n) p^{v_p} asymptotic constant zeta(1/2) eta(1/2) log`; (5) `Σ_{p≤y} log p ψ(x/p) sawtooth prime sum x/p equidistribution Type II sums van der Corput x ≍ y^2`; (6) `Ma Wu exponential sum over primes Λ(m) e(n/m) Proposition 3.1 n^{1/2} range Granville Ramaré Theorem 9'`; (7) `Granville Ramaré "Explicit bounds on exponential sums and the scarcity of squarefree binomial coefficients" Mathematika 1996 Theorem 9`; (8) `"zeta(1/2)" prime powers dividing binomial coefficient primes up to sqrt n sum v_p log p asymptotic "sqrt n" Chebyshev multinomial carries Kummer constant`. Nenhuma devolveu a constante `(k−1)/2 − ζ(1/2)(Σ√θ_j − 1)`, nem `ζ(1/2)` ligado a valuações binomiais.

**Fontes e profundidade (AGENTS §2.11).**

| fonte | profundidade | o que sustenta |
|---|---|---|
| Du e Lagarias, *Partial factorizations of products of binomial coefficients*, arXiv 2006.15439 | **[LIDO — Apêndice A integral (Teoremas A.1–A.2, Corolário A.3, Observação A.4) e trechos da introdução (Teorema 1.1 e propriedades de f_G)]**; o resto do corpo só **varrido por palavra-chave** em texto extraído com `pdftotext` (zeta, equidistrib, exponential sum, Vinogradov, Weyl, van der Corput, fractional part, sqrt, Erd). A extração perde fórmulas; é leitura imperfeita | (a) o regime `p > n^(1/2)` (produto da linha inteira, corte proporcional a n) e o uso de Granville–Ramaré Teorema 9'; (b) a **ausência** de `ζ(1/2)` no corpo varrido **não** foi estabelecida (varredura por palavra-chave ≠ leitura) |
| Du, Lagarias e Yangjit, *Products of extended binomial coefficients and their partial factorizations*, arXiv 2112.14422 | **[VARRIDO por palavra-chave, não lido]**: 2 acertos (`fractional part` na linha 260 e `zeta` na linha 435 do texto extraído) | nada além de "existe e trata `G(n,x)`, a versão estendida" |
| Granville e Ramaré, Mathematika 43 (1996), Teorema 9' | **[LIDO — só o enunciado conforme citado em Du–Lagarias, Apêndice A: `|Σ_{M<m≤y} Λ(m) e(n/m)| ≤ 5M(M/n)^(1/4)(ln 16M)^(5/2)` para `2n^(2/3) ≤ M ≤ n`; prova não lida, artigo original não aberto]** | faixa `p > n^(2/3)`: não cobre `p ≤ √N` |
| Ma e Wu, Proposição 3.1 | **[LIDO — só a menção da Observação A.4 de Du–Lagarias]**; artigo não aberto | possível extensão à faixa `n^(1/2) < m ≤ n^(2/3)`; **não** li se vai até `m ≤ n^(1/2)`, que é a que importa |
| Sárközy–Stewart (soma exponencial sobre primos, `e(kpα)`), Shubin (`{p^α}`), de la Vallée Poussin (`Σ_{p≤x}{x/p} ~ (1−γ)π`, citado em arXiv 1809.02821) | **[LIDO — só snippet de buscador]** | só como vizinhança; não sustenta nada |
| TNP, fórmula de Mellin de ζ(s) para `0 < s < 1`, Koksma, Mertens | conhecimento padrão, **não lidos nesta tarefa**; nenhum foi conferido por comando | usados na prova (Lema M, Teorema A, Prop. B) |

**Denominador.** Oito consultas de buscador **não** são varredura exaustiva. O Portão de Precedência local (`node research/ferramentas/portao-precedencia.js buscar`) **não foi rodado** por mim na etapa 0 — falha da minha montagem, declarada: não o executei antes de congelar o bundle, e na etapa 1 não posso. Fica como pedido ao `revisor-integrador` (ou a uma tarefa de precedência). Resultado, portanto: **zero hits para estas oito consultas; precedência NÃO estabelecida e originalidade NÃO afirmada.** O critério de morte (d) ("constante já publicada") não disparou **nesta profundidade**.

**Fonte analítica de C-091.** Não achada por mim. O dossiê de C-091 afirma "constante exata (analítica)" sem fonte, e o que esta tarefa dá a C-091 é só: a forma, em `θ = 1/2`, reproduz **simbolicamente** `1/2 + η(1/2)` (`η(1/2) = (1 − √2) ζ(1/2)`), com o passo 1 ainda sendo H1 também para `θ = 1/2`.

## 6. Reconferência numérica independente

**Programa.** `outbox/codigo/ruido-kummer-componentes.js` (código meu: não importa `forma-fechada-ruido*.js`; `ζ` por Euler–Maclaurin em vez da série `η` acelerada; `⌊N/q⌋` com correção de inteiro exata para `N < 2^53`, que a nota de entrada não tinha). Saída: `outbox/tabelas/ruido-kummer-componentes.saida.txt`. Digests (sha256, convenção LF): código `8d0a75aeda7b059416e466c3a99c0298f2514e6b527745fee96fe3ad0a04c990`, saída `881f463c88b52033ac389646c92bd71753cd049450b7972a1a6813a8cb9b61bb`. Runtime Node v26.7.0, 59,2 s de parede (uma execução, `time`), crivo até 1e8 (5.761.455 primos).

**Ground truth, no output (papel §3).** `π(1e6) = 78498`, `π(1e7) = 664579`, `π(1e8) = 5761455` conferem; `ψ(1e6)/1e6 = 0,9996`, `ψ(1e8)/1e8 = 0,99998`; `v_p` por Legendre-via-`g` coincide com `v_p` por fatorial **BigInt** exato em 6 multinomiais (130 pares) e com **soma de dígitos (Kummer)** em 3 multinomiais de N = 1e9 (12.609 pares); `ζ(1/2) = −1,460354508810` (controle tabelado), `ζ(2) = π²/6`, `ζ(0⁺) = −0,5`. **O que o ancoramento exercita:** valida o contador de `v_p`, o crivo e `ζ`; **não** valida a previsão `lim + cauda`, que é a coisa testada. Uma perturbação que mova a previsão e deixe as tabelas de `π`, `ψ` e `ζ` fixas existe (trocar `c_i` por outro número), e é por isso que a comparação é com a **medida**, não com essas tabelas.

**Casos.** 18 (todos com `p ≤ √N`): binomial `θ = 1/2, 2/5, 3/7, 1/3, 1/10` (os 5 da nota) e **novos** `1/7, 5/11, 3/10, 7/13, 1/20`; centrais `k = 3, 4, 6` e **novo** `k = 7`; multinomiais `1:2:4` e **novos** `1:1:2, 1:2:3:4, 2:3:5`. Escalas `N ≈ 1e8, 1e10, 1e12, 1e13, 1e14, 1e15, 7,9e15`.

**Quantidade medida:** `C(N) = N^(−1/2) Σ_{p ≤ √N} v_p ln p` (valor absoluto, razão). `rel = C/pred − 1` (**relativo**, razão); `pred = lim + Σ_{i≥3} c_i N^(1/i−1/2)`; `relLim = C/lim − 1`.

### 6.1 Critério por escala (tabela C da saída; 18 casos por linha)

| N | média rel | mín | máx | máx abs | casos com rel > 0 | média abs(relLim) |
|---|---|---|---|---|---|---|
| ≈ 1e8 | −1,53 % | −3,10 % | 2,11 % | 3,10 % | 1/18 | 1,96 % |
| ≈ 1e10 | −0,14 % | −0,89 % | 0,88 % | 0,89 % | 7/18 | 1,24 % |
| ≈ 1e12 | −0,01 % | −0,35 % | 0,41 % | 0,41 % | 7/18 | 0,56 % |
| ≈ 1e13 | −0,04 % | −0,29 % | 0,11 % | **0,29 %** | 6/18 | 0,34 % |
| ≈ 1e14 | −0,08 % | −0,12 % | −0,01 % | 0,12 % | 0/18 | 0,18 % |
| ≈ 1e15 | −0,01 % | −0,08 % | 0,06 % | 0,08 % | 7/18 | 0,16 % |
| ≈ 7,9e15 | −0,02 % | −0,05 % | 0,02 % | 0,05 % | 1/18 | 0,10 % |

(`média abs(relLim)` vem de uma leitura da tabela A da saída por um `node -e` ad hoc, **não** registrada em arquivo da outbox; é regenerável da coluna `relLim`.) Critério de sucesso: `N ≥ 1e13` com `maxabs ≤ 0,3 %` ✔ (0,29 %, **justo**), médias ≤ 0,1 % ✔. **O 0,29 % em 1e13 é margem fina e o critério foi cumprido por 0,01 ponto percentual**; a leitura honesta é "cumprido", não "folgado".

**Casos novos em N ≈ 1e14 e 7,9e15 (comando: linhas `[novo]` da tabela A):** `binom 1/7`: rel `0,01 %` (1e15) e `−0,04 %` (7,9e15); `5/11`: `−0,04 %`, `−0,00 %`; `3/10`: `−0,06 %` (1e14), `0,06 %`, `−0,01 %`; `7/13`: `0,03 %`, `0,02 %`; `1/20`: `−0,09 %`, `−0,08 %`, `−0,03 %`; central `k = 7`: `−0,03 %`, `−0,05 %`; `1:1:2`: `−0,08 %`, `0,00 %`, `−0,01 %`; `1:2:3:4`: `−0,07 %`, `−0,02 %`, `−0,03 %`; `2:3:5`: `−0,07 %`, `0,01 %`, `−0,03 %`. Âncora `θ = 1/2`: `C = 1,10585` em `N = 7943282347242822` contra `lim = 1,10490` (`C-091`) e `pred = 1,10625`.

### 6.2 Flutuação em N fixo (tabela D; 8 valores de n em `[1e14, 2e14]`)

`binom 1/2`: média `−0,04 %`, dp `0,06 %`; `2/5`: `−0,02 %`, `0,07 %`; central `k = 3`: `−0,04 %`, `0,07 %`; `1:2:4`: `−0,07 %`, `0,05 %`. Os 8 valores de `N` não são ≥ 20 sementes: o dp é de **8 realizações por caso**, indicativo.

### 6.3 Componentes (tabelas B e `tendencia-e-nulo.saida.txt`)

rms dos resíduos por escala: ver tabela abaixo (regenerável: `node codigo/tendencia-e-nulo.js tabelas/ruido-kummer-componentes.saida.txt`).

| N | r1 (passo 1) | r2 (passo 2, Teorema A) | r3 (cauda i ≥ 3) |
|---|---|---|---|
| 1e8 | 3,05e−2 | 1,30e−2 | 1,13e−2 |
| 1e10 | 1,30e−2 | 3,83e−3 | 2,18e−3 |
| 1e12 | 2,92e−3 | 1,53e−3 | 3,85e−4 |
| 1e13 | 1,30e−3 | 1,12e−3 | 1,64e−4 |
| 1e14 | 1,18e−3 | 6,85e−4 | 6,41e−5 |
| 1e15 | 4,23e−4 | 2,84e−4 | 1,69e−5 |
| 7,9e15 | 6,37e−4 | 1,42e−4 | 1,23e−5 |

Expoentes `rms ~ N^a` (OLS, 7 escalas): `r1: −0,238`, `r2: −0,233`, `r3: −0,384`. O r3 (cauda `i ≥ 3`, previsão **heurística**) cai mais rápido que `N^(−1/4)`, como deve se a heurística for a correção certa; não prova que seja.

### 6.4 Controles pedidos pelo papel

- **Constante numérica (papel §4).** Variei **escala** (7 pontos, quase 8 decadas), **posição** (8 valores de `n` perto de 1e14 e 18 casos de `θ`) e **resolução** (L = 4 e 16, tabela E); **tamanho de faixa** só indiretamente. Em escalas ≥ 1e13 o `rel` por caso fica abaixo de 0,3 %, mas isso é a **medição confirmando uma constante derivada** (Teorema A), não uma constante escolhida por proximidade a uma tabela.
- **Modelo nulo.** Tabela E / `tendencia-e-nulo.js`: `u` iid no lugar de `N/p mod m` (30 sementes), acima. Para a forma final, o contraste útil é "o que a forma sem o termo `c_2` daria": `(k−1)/2` sozinho omite `c_2`, que é `0,60490` de `1,10490` em `θ = 1/2` e `2,40338` de `5,40338` em `k = 7` (coluna `S2/sqrtN (alvo c2)` e `lim` da tabela A), então o termo `ζ(1/2)(Σ√θ − 1)` é necessário. Não testei formas alternativas concorrentes (a parábola da nota do lab já está descartada em `lab.md`).

## 7. Achados laterais e anomalias (reportados antes de interpretar)

1. **Anomalia — sinal do resíduo em `N ≈ 1e14`.** Esperado: resíduos de sinal misto. Observado: `0/18` positivos em `N ≈ 1e14` (média `−0,08 %`, máx. abs. `0,12 %`), mas `7/18` em 1e15. Por que é estranho: 18 de 18 do mesmo sinal tem probabilidade `2^(−17)` se independentes [juízo: cálculo mental]; mas os casos **não** são independentes (compartilham os mesmos primos e as mesmas parcelas `S_2`). Teste que distingue: repetir com `N` deslocado (tabela D faz isso para 4 casos: `rel` varia entre `−0,13 %` e `+0,10 %` com 8 `n`). Resultado: efeito pequeno e comum a todos, compatível com o viés de `S_2` (item 2), não com falha da forma. **Não conferido além disso.**
2. **Anomalia — viés negativo de r2.** r2 médio por escala é negativo nas 7 escalas (`−9,0e−3 … −9,3e−5`). Hipótese (não testada por comando): `ϑ(t) < t` para quase todo `t` na faixa (viés de Chebyshev), que desloca `S_2` para baixo em `E(√N)·`(número de saltos). É **hipótese**.
3. **Defeito no lab vizinho — a soma telescópica de `generalizacao-ruido-central` está errada.** O critério de encerramento do lab afirma (lendo `lab.md`) `C_k = Σ_{j=2..k} C(1/j) √(j/k)`. Comando: `node codigo/telescopagem.js tabelas/ruido-kummer-componentes.saida.txt` (saída em `tabelas/telescopagem.saida.txt`). Em `N ≈ 7,9e15`: `k = 3`: forma `2,06905`, telescópica `1,97730` (`−4,43 %`), medido `2,07148` (`+0,12 %` contra a forma, `+4,76 %` contra a telescópica); `k = 4`: `−7,21 %`, medido `+0,12 %` / `+7,90 %`; `k = 6`: `−10,68 %`, `+0,10 %` / `+12,07 %`; `k = 7`: `−11,88 %`, `+0,07 %` / `+13,56 %`. Causa provável (**leitura**, não medida por comando separado): `binom(jn, n)` soma o ruído só até `√(jn)`, o multinomial usa `p ≤ √(kn)`, e os primos em `(√(jn), √(kn)]` ficam de fora da telescópica. A identidade `M_k(n) = ∏ binom((i+1)n, n)` é exata; o defeito é tratar `C(1/j)` como contribuição completa de cada fator na janela do multinomial. Consequência: a nota de entrada (`forma-fechada-ruido-2026-11-23.md`, "O que muda") fala em `C_k` "direto" da forma, e isso está **de acordo com a medida**; o que precisa de correção é o texto do lab vizinho. Proposta registrada (§ propostas.md).

4. **Defeito leve em C-091 (leitura + conta).** O enunciado do dossiê encadeia `C = ½+η(½) = (1−√2)ζ(½) = 1.1048986`; a segunda igualdade perde o `½` (`(1−√2)ζ(½) = 0,60490`, o `c_2` de `binom 1/2` na tabela A). O valor `1,1048986` está certo. Proposto como oportunidade, sem tocar o dossiê.

## 8. Limitações e o que ficou de fora

- **H1 pontual não provada.** O resultado vale **condicionalmente a H1** (ou H1\*). A Proposição B é só a média sobre `n`; falta variância e falta cobertura de `p ≤ √N` por soma exponencial.
- **Previsão corrigida é heurística.** Somar `c_i N^(1/i − 1/2)` para `i ≥ 3` tem apoio numérico (r3 cai como `N^(−0,38)`; `|rel|` cai a 0,05 % em 7,9e15), não teorema.
- **Precedência rasa** (§5): 8 consultas de buscador, uma fonte com corpo (parcial), uma varrida, três só por trecho; Portão local não rodado.
- **Nada em `N > 2^53`** (aritmética exata em `Number`), então o maior `N` é `7,9e15`. 8 `n` por caso na tabela D não são ≥ 20 sementes.
- **Não estudado:** papel de RH nos erros; função de erro explícita de `S_1`; caso de `θ_j` irracional (o enunciado de OP-981 é racional).
- **Fora de escopo:** aplicação nos dossiês e labs (§ propostas.md), e a criação das tarefas e oportunidades propostas.

## 9. A estrutura abstrata se aplica a outra frente?

**Sim.** Estrutura: `Σ_{p ≤ N^(1/i)} ln p · F(N/p^i)` com `F` periódica (ou de variação limitada) vira `N^(1/i) × (transformada de Mellin de F em s = 1/i)` pelo TNP, e o valor de `ζ` em `s = 1/i` aparece como constante. Frentes candidatas: (a) `C-073`/`C-094` e `LAB-CRIVAGEM-KUMMER-ALTAS-DIMENSOES` (ruído de Kummer em dimensão maior, `D ≥ 3`, onde o multinomial tem mais de `k` partes: o `g` é o mesmo tipo de função); (b) qualquer soma `Σ_p ln p ψ(N/p^i)` com `ψ` sawtooth, como a de `ASK0` do estudo da prova da RH (a nota de entrada já apontou a forma; **nada da prova anunciada é usado aqui**). Custo real de testar: (a) baixo, a mesma ferramenta com `g` trocada (horas); (b) alto, pede reler o `ASK0`. Risco de falsa analogia: alto em (b) — a nota de entrada só afirma **mesma forma**, e a prova de `i = 2` aqui não usa nada além do TNP. Transferência gera hipótese, não prova.

## 10. Reprodução

```
node research/tarefas/T-288/outbox/codigo/ruido-kummer-componentes.js > research/tarefas/T-288/outbox/tabelas/ruido-kummer-componentes.saida.txt   # ~60 s
node research/tarefas/T-288/outbox/codigo/tendencia-e-nulo.js research/tarefas/T-288/outbox/tabelas/ruido-kummer-componentes.saida.txt > research/tarefas/T-288/outbox/tabelas/tendencia-e-nulo.saida.txt
node research/tarefas/T-288/outbox/codigo/telescopagem.js research/tarefas/T-288/outbox/tabelas/ruido-kummer-componentes.saida.txt > research/tarefas/T-288/outbox/tabelas/telescopagem.saida.txt
```
Digests (sha256, convenção LF): `ruido-kummer-componentes.js` `8d0a75aeda7b059416e466c3a99c0298f2514e6b527745fee96fe3ad0a04c990`; `ruido-kummer-componentes.saida.txt` `881f463c88b52033ac389646c92bd71753cd049450b7972a1a6813a8cb9b61bb`; `tendencia-e-nulo.js` `0b471c7188ab924e04ad4694729eddf12437e0c0453870036a4ad0afb6072c35`; `telescopagem.js` `4541cf01e72446436b4a694487ee51a0e23a052373866905e72ad6e165eae42e`; `tendencia-e-nulo.saida.txt` `e5370158d5e7737c14dcd0f3bdc069e72cdb2a990046cf7348479d027c2929c0`; `telescopagem.saida.txt` `bfcb3f4335d9432803b67c80bf239d3941121b74909902cd8247302af814179c`. A saída principal só reproduz **bit a bit** nos valores de `C(N)` (determinísticos); o tempo de parede varia com a carga da máquina (59,2 s medido numa execução; `%CPU` e razão CPU/parede da máquina não foram registrados).
