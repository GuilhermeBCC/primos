---
id: PROVA-T-301
tipo_documento: formal.rascunho_demonstracao
estado_documental: rascunho
autoria: Guilherme Farias Lima
estado_prova: rascunho
tipo_enunciado: afirmacao_condicional
criado_em: 2026-11-26
atualizado_em: 2026-11-26
---

# PROVA-T-301 — Forma fechada de `C_inf(θ_1..θ_k)` (P-007): cadeia dedutiva única (revisão R3 de `PROVA-T-299`)

> **O que esta versão muda em relação a `PROVA-T-299`** (`research/tarefas/T-299/outbox/prova.md`): (1) `tipo_enunciado: afirmacao_condicional` (era `teorema`, contra `taxonomia/enunciados.md`: `teorema` exige prova válida completa; `RC-T-299` achado 5b). (2) Expoente de 5d(iii) corrigido para `N^(1/2 − c/64)` (era `c/32`; `RC-T-299` achado 1). (3) A frase "três atores independentes" foi removida; a base da leitura de uniformidade está nomeada na §4 (`RC-T-299` achado 2). (4) A coluna P1 do script de T-299, que era tautológica, fica fora; o passo 0 é conferido agora por contador independente (soma de dígitos de Kummer) em `outbox/codigo/reproduzir-forma.js` (`RC-T-299` achado 3). (5) Lacuna L1 tratada na §4 (busca de errata, com motor, denominador e controle). (6) Acrescentada a §9, reprodução numérica da forma em 4 escalas e 7 configurações. Os passos 1 a 6 e a álgebra não foram alterados; foram relidos contra `RC-T-299` ("O que não caiu").

**Autoria.** A forma, a hipótese e a linha de pesquisa são de **Guilherme Farias Lima**. O agente reuniu e conferiu a cadeia; nada aqui é descoberta do agente. Crédito externo, por passo: J. W. Sander (Crelle 430, Teorema 3; Mathematika 39, Lema 1), A. Sárközy (1985, via Sander, só para a parcela `η(1/2)` de `θ = 1/2`), e os resultados de livro-texto nomeados na §4.

**Classificação do documento.** `formal.rascunho_demonstracao` (não `formal.prova`): a cadeia fecha **dependendo de teorema publicado tomado como caixa-preta** (§4) e **não foi revista como um todo** por ator distinto do executor. Quem promove a `formal.prova` com `estado_prova: completa` é o rito da barra (AGENTS §2.5), não esta entrega. Os passos individuais já têm parecer de mérito em tarefas anteriores (coluna "revisto" da §3).

## 1. Enunciado exato

**Dados e domínios (fixados).**

- `k ≥ 2` inteiro; `θ_1, …, θ_k ∈ ℚ`, `0 < θ_j < 1`, `Σ_j θ_j = 1`. (Com `k ≥ 2` e todos positivos, `θ_j = 1` é impossível; `θ_j ∈ (0,1]` da tarefa equivale a `θ_j ∈ (0,1)` aqui. `k = 1` fica fora: o multinomial é trivial.) Os `θ_j` podem repetir.
- `M` := o menor inteiro positivo com `M θ_j ∈ ℤ` para todo `j` (mínimo múltiplo comum dos denominadores em termos mínimos). `N` percorre `ℕ ∩ Mℤ`, de modo que `x_j := θ_j N ∈ ℤ_{>0}` e `Σ x_j = N`. **Esta é a faixa de `N`.** (O lab escreve `N = m·n` com `θ_j = r_j/m`, `Σ r_j = m`; é o caso em que `m` é o denominador comum escolhido, e a faixa é a mesma quando `m = M`, e um subconjunto dela quando `m` é múltiplo de `M`.)

**Quantidade (absoluta, não relativa).**

`C(N) := N^(−1/2) · Σ_{p ≤ √N, p primo} v_p( N! / (x_1! ⋯ x_k!) ) · ln p`,

o log do "bloco ruidoso" do lab, dividido por `√N` (a mesma que `lab.md`, linha 20, e `OP-981` definem; comando de conferência: `git grep -n -E "bloco ruidoso" -- research/labs/p007-lei-parabolica-r3/lab.md`, lido por mim em 2026-11-24). `v_p` é a valuação `p`-ádica.

**Teorema (candidato).** Com os domínios acima,

`lim_{N → ∞, N ∈ Mℤ} C(N) = C_inf := (k−1)/2 − ζ(1/2)·( Σ_j √θ_j − 1 )`.

É um **limite**: nenhuma taxa explícita é afirmada, e a taxa que a prova dá é **não efetiva** (§5). Fora do enunciado: `θ_j` irracional; `N ∉ Mℤ`; a relação de `C(N)` com a quantidade `ln A_n / √(2n)` do dossiê `C-091` (ver §6, item 3).

## 2. Notação

`g(u) := ⌊u⌋ − Σ_j ⌊θ_j u⌋` para `u ≥ 0`; `ψ(t) := {t} − 1/2` (então `ψ(0) = −1/2`); `ϑ(t) := Σ_{p≤t} ln p`; `c_2 := −ζ(1/2)(Σ_j √θ_j − 1)`; `S_i(N) := Σ_{p ≤ N^(1/i)} ln p · g(N/p^i)`; `H(x) := Σ_{p ≤ √N} ln p · ψ(x/p)`. Fatos elementares de `g` (RES-T-288 §3): `g(u) = Σ_j {θ_j u} − {u}` (usa `Σθ_j = 1`), `0 ≤ g ≤ k−1`, `g(u) = 0` para `u < 1`, `g` constante por partes com `≤ 2U + k` saltos em `[1, U]`.

## 3. A cadeia, passo a passo (cada passo com fonte)

Legenda da coluna de fonte: `RES-T-288` = `research/tarefas/T-288/outbox/resultado.md`; `RES-T-298` = `research/tarefas/T-298/outbox/resultado.md`; `RC-T-288`, `RC-T-298` = pareceres de mérito em `research/revisoes/`. "Revisto" nomeia quem refez o passo e por qual meio (leitura ou comando), conforme o próprio parecer.

| # | passo | fonte | revisto | marca |
|---|---|---|---|---|
| 0 | **Legendre.** `v_p(N!/∏x_j!) = Σ_{i≥1} g(N/p^i)`, e a soma tem só `i` com `p^i ≤ N` (`g = 0` abaixo de 1). Aqui `⌊x_j/q⌋ = ⌊θ_j N/q⌋` porque `x_j = θ_j N` exato. | Legendre (livro-texto); `RES-T-288` §3 (Notação) | `RC-T-288` (leitura; contador independente por dígitos de Kummer, 6 casos, segundo `RC-T-299`). **Comando desta tarefa:** `v_p` por soma de dígitos de Kummer (que não usa `g`) concorda com Legendre-por-`g` em 16812 pares `(primo, multinomial)` com `N ~ 10^9`, e com `BigInt` exato em 138 pares de multinomiais pequenos (`reproduzir-forma.js`, bloco "ground truth", `tabelas/reproduzir-forma.saida.txt`). A coluna "P1" de `verificar-cadeia.js` (T-299) comparava a mesma soma termo a termo e **não é usada como medição** (`RC-T-299` achado 3) | caixa-preta de livro-texto (§4) |
| 1 | **Decomposição.** `√N·C(N) = S_1(N) + S_2(N) + R_3(N)`, `R_3 := Σ_{i≥3} S_i`. Para `i ≥ 2` o corte `p ≤ √N` é automático (`p ≤ N^(1/i) ≤ √N`). | `RES-T-288` §3 (Cor. A2) | `RC-T-288` ("Cor. A1 vale… A2 também", leitura) | ok |
| 2 | **Passo `i = 2` (Teorema A).** `S_2(N) = c_2 √N + o(√N)`. Usa só o TNP (`E(T) := max_{t≤T} |ϑ(t)−t| = o(T)`) e a fórmula de Mellin `ζ(s) = s/(s−1) − s∫_1^∞ {v} v^(−s−1) dv`, `0<s<1`. Cota explícita em `U`: `|R_2| ≤ (k−1)(2t_0 + E(T)) + 2(2U+k+1)(k−1)E(T)`, `T = √N`, `t_0 = T U^(−1/2)`. | `RES-T-288` §3, Lemas M e G, Teorema A | `RC-T-288`: "Teorema A, Lemas M e G … corretos como escritos" (leitura linha a linha, sem comando); numérico `r2` rms de `1,30e−2` a `1,42e−4` (`RES-T-288` §6.3) é compatível, não prova | ok |
| 3 | **Parcelas altas.** `R_3(N) = O(k N^(1/3) ln N)`, logo `o(√N)`: `0 ≤ g ≤ k−1`, `p ≤ N^(1/3)`, e `Σ_{i≥3} ϑ(N^(1/i)) ≤ (log_2 N) ϑ(N^(1/3)) ≪ N^(1/3) ln N` (Chebyshev). | `RES-T-288` §3 (Cor. A1) | `RC-T-288`: "Cor. A1 vale (cota fraca, mas válida)" | ok; usa Chebyshev (livro-texto, §4) |
| 4 | **Redução do passo `i = 1` a `H`.** `g(N/p) = Σ_j{x_j/p} − {N/p}` (porque `Σ x_j = N`), e com `{t} = ψ(t) + 1/2`: `S_1(N) = ((k−1)/2) ϑ(√N) + Σ_j H(x_j) − H(N)`. | `RES-T-288` §4.1 | `RC-T-288`: "`g(N/p) = (k−1)/2 + Σψ(x_j/p) − ψ(N/p)` confere"; **comando próprio**: a identidade escalada `2p·g(p) = p(k−1) + Σ_j(2(x_j mod p) − p) − (2(N mod p) − p)` tem **0 falhas** em 12 casos (`verificar-cadeia.js`, "P2 falhas"). O parecer também disse que a frase "as partes lineares se cancelam" é supérflua (achado 4); não é usada aqui. | ok |
| 5 | **H1\*.** Para todo inteiro `x` com `θ_0 N ≤ x ≤ N` (`θ_0 := min_j θ_j`), `H(x) = O(N^(1/2 − δ))` com `δ > 0` **não efetivo**, dependente do `ε` fixado e do `c` de Sander. Aplica-se a `x ∈ {x_1,…,x_k, N}`. Ver 5a–5d. | 5a–5d | `RC-T-298` | ver abaixo |
| 6 | **Conclusão.** `C(N) = N^(−1/2)[((k−1)/2) ϑ(√N) + O(N^(1/2−δ)) + c_2 √N + o(√N) + O(N^(1/3) ln N)] → (k−1)/2 + c_2`, pois `ϑ(√N) ~ √N` (TNP). `(k−1)/2 + c_2 = C_inf`. ∎ | passos 1–5; TNP | `RC-T-288` ("H1\* ⇒ H1 … corretos") | ok |

**Passo 5, em quatro partes.**

**5a — Teorema publicado (caixa-preta).** Sander, J. reine angew. Math. 430 (1992) 1–20, Teorema 3, p. 14: para `2 ≤ P ≤ x^(1/J)`, `σ = (σ_1..σ_J)`, `0 < σ_j ≤ 1`, `D(σ) = #{p ≤ P : {x/p^j} < σ_j, 1≤j≤J}`, então, para `ε > 0` arbitrário, `D(σ) = σ_1⋯σ_J π(P) + O(( P^(1−cA(P,x)) + P^((J+2)/2+ε) x^(−1/2) )(log x)^(4J))`, com `A(X,Y) = (log X / log Y)²` definida na **§2, p. 2** (não na §3), constantes que "só podem depender de `J`" e `c > 0` que "pode mudar de valor" (§2, p. 2). **O enunciado não impõe classe sobre `x`** (nem inteiro, nem genérico). `[LIDO — Teorema 3, p. 14, e §2, p. 2, pela imagem da página, por mim em 2026-11-24; PDF `c430.pdf`, sha256 `d50c8b7111b31fd064931e2dc9db1f15b3686fd2395a1e8259a1d86c4fe079e6` conferido por `sha256sum` antes da leitura]`. Posição do parêntese de `O(`: no impresso o fator `(log x)^(4J)` está fora e parece multiplicar os dois termos; uso a leitura mais fraca (multiplica ambos), como `RES-T-298` §3.

**5b — Dependência de `ε` e de `γ` (correção de `RC-T-298` achado 2).** `c = c(ε)`: a constante do enunciado depende do `ε` escolhido (Mathematika 39, Lema 1, p. 26, "para `ε > 0` arbitrário existe `c_1 > 0`"; `[LIDO — Lema 1, p. 26, só pelo `RES-T-298` §3 e `RC-T-298` (dois atores); a página 26 do PDF de Mathematika 39 tem 12 páginas, e a numeração da revista (25–36) não é a do PDF — **não reli o Lema 1 nesta tarefa**]`). Na prova de Crelle, eq. (36), p. 15, o erro vem multiplicado por `Δ^(−J)` em **três** termos (`P^(1−cA(P,xΔ^(−2)))`, `P^((J+2)/2) x^(−1/2)` e `P^(5/6) Δ^(−4)`); com `Δ = P^(−γA(P,x))` (p. 16), a condição suficiente para absorver o terceiro termo em `P^(1−cA)` é `(4+J)γ + c ≤ 1/6`, com `γ < c_2/(1+2γ)²` (`c_2` do Teorema 2), e não `4γ + c ≤ 1/6`. Para `J = 1`, `x ≍ N`, `P = ⌊√N⌋` sobra folga de potência, e basta fixar um `ε < 1/2` (por exemplo `ε = 1/4`). `[LIDO — eq. (36), p. 15 e escolha de Δ, p. 16, por mim; a álgebra da absorção é do `RC-T-298` achado 2, refeita pelo crítico por leitura]`.

**5c — Uniformidade em `σ`, `x` e `t`, e a borda.** O enunciado **não afirma** uniformidade do `O(·)` em `σ`; **lê-se da prova**: nas eqs. (33)–(36) (pp. 15–16), `σ` só entra pelos `A_j, B_j` no termo principal `∏(B_j − A_j + Δ)`; o erro `R` de (36) vem de somas `Σ_p e(x(m_1/p^(j_1)+…))` com `|a_{m,j}| ≪ 1/(m²Δ)` por (32), **independentes de `A, B`**. `[LIDO — eqs. (31)–(38), pp. 14–16, pela imagem, por mim em 2026-11-24, que confirmo a leitura do `RC-T-298` (que fez o mesmo)]`. Isto é **leitura de prova publicada, não enunciado do autor**; é o ponto de maior risco desta cadeia e vai nomeado como tal na §4. A borda `σ > 1 − 4Δ`, que a hipótese `B_j − A_j ≤ 1 − 2Δ` de (31) exclui quando aplicada a `(A−Δ, B+Δ)`, fecha por monotonia de `σ ↦ D(σ)` com `J = 1`: `|E(σ)| ≤ |E(1−4Δ)| + 4Δ π(P)` e `Δ π(P) ≤ P^(1−γA)`, já dentro do erro (`RC-T-298` achado 3). Uniformidade em `x`: constantes "só dependem de `J`" e de `ε`; `A(P,x) → 1/4` **uniformemente** para `x ∈ [θ_0 N, N]`, `P = ⌊√N⌋` (`ln x / ln N → 1`).

**5d — Dedução (`RES-T-298` §5, revista por `RC-T-298`).** Seja `x` inteiro, `θ_0 N ≤ x ≤ N`, `J = 1`, `E(σ;t) := D(σ;t) − σπ(t)`, `E_0(t) := sup_{σ∈(0,1]} |E(σ;t)|`. Por 5a–5c, para todo `t ∈ [2, P]`, `E_0(t) ≤ C_ε (ln x)^4 ( t^(1−cA(t,x)) + t^(3/2+ε) x^(−1/2) )`. (i) **Camadas:** `{x/p} = ∫_0^1 1[{x/p} > σ] dσ` dá `Σ_{p≤t} ψ(x/p) = −∫_0^1 E(σ;t) dσ` (o integrando difere de `D(σ;t)` só num conjunto finito de `σ`; `p | x` entra com `{x/p} = 0`, `ψ(0) = −1/2`, convenção coerente), logo `|S(t)| ≤ E_0(t)`, `S(t) := Σ_{p≤t} ψ(x/p)`. (ii) **Abel com peso `ln p`:** `H(x) = S(P) ln P − ∫_2^P S(t)/t dt`, logo `|H(x)| ≤ E_0(P) ln P + ∫_2^P E_0(t)/t dt` (identidade de Abel conferida exatamente nos 12 casos de `verificar-cadeia.js`, "P3 max|dif|" ≤ `3,31e−11`, erro de ponto flutuante, nos dois `x` testados por caso, `x = N` e `x = x_1`; **não** é prova). (iii) **Expoentes (corrigido por `RC-T-299` achado 1).** `A(P,x) → 1/4`, o primeiro termo dá `P^(1−c/4+o(1))`. Para a integral `∫_2^P t^(−cA(t,x)) dt`: em `[2,√P]` o integrando é `≤ 1`, contribuição `≤ √P`; em `[√P, P]`, `A(t,x) ≥ A(√P,x) → 1/16` e `t ≥ √P`, logo `t^(−cA) ≤ t^(−c/16) ≤ (√P)^(−c/16) = P^(−c/32)`, e a integral é `≪ P^(1−c/32+o(1)) = N^(1/2−c/64+o(1))` (pois `P = ⌊√N⌋`). (Um corte mais fino em `P^(1−η)` daria expoente melhor, mas não está escrito aqui.) O segundo termo dá `≪ N^(1/4+ε/2)`; fator `(ln N)^5`. Total: `|H(x)| ≪ N^(1/2 − c/64 + o(1)) + N^(1/4+ε/2)(ln N)^5 = O(N^(1/2−δ))`, `δ > 0` **não efetivo**; vale com qualquer constante positiva no lugar de `1/64`, e a conclusão da cadeia só usa "`δ > 0`". ∎ (5)

**Verificação do critério de morte da tarefa.** Cláusula 2 ("enunciado das peças difere do enunciado da forma"): a §6 compara peça a peça, e as diferenças são todas **declaradas e não alteram o limite**. Cláusula 1 ("passo sem fonte além das caixas-pretas"): nenhum passo ficou sem fonte; as caixas-pretas e a leitura de uniformidade estão na §4. **O critério de morte não disparou.**

## 4. Caixas-pretas e dependências externas (lista exata)

**Teoremas publicados tomados como dados, não relidos por esta tarefa:**

1. **Lemas 1–8 e Teorema 2 de Sander (Crelle 430, pp. 2–13)**, e através deles **Karatsuba [8]** (Lema 1 de Sander: estimativa de somas exponenciais, método de Vinogradov–Karatsuba), Titchmarsh (Lemas 4.2 e 4.8, citados), Vaughan [16, 17] (identidade, Lema 7), Davenport. Todos **não lidos**. `RC-T-298` também os tomou como publicados. A profundidade da minha leitura de Crelle 430: `[LIDO — pp. 2, 14, 15, 16 pela imagem]`; o resto veio de `RES-T-298` (pp. 1–16 pela imagem) e `RC-T-298` (pp. 2, 13–16).
2. **Sander, Mathematika 39, Lema 1** (a dependência `c = c(ε)` e a reafirmação do Teorema 3 com `n` inteiro). Não reli nesta tarefa; fonte: `RES-T-298` §3, §8 e `RC-T-298`.
3. **Resultados de livro-texto, não lidos nesta tarefa e não conferidos por comando:** teorema dos números primos (`ϑ(t) ~ t`, `E(T) = o(T)`); cota de Chebyshev `ϑ(y) ≪ y`; fórmula `ζ(s) = s/(s−1) − s∫_1^∞ {v}v^(−s−1)dv` para `0<s<1` (usada no Lema M de `RES-T-288`); fórmula de Legendre; soma parcial de Abel. `RES-T-288` §5 já os rotulou assim.

**Dependência de leitura (não é teorema do autor):** a **uniformidade em `σ`** do `O(·)` do Teorema 3 (5c). Sander não a enuncia; foi lida das eqs. (31)–(38) em três leituras com bases diferentes e **não independentes entre si em tudo**: `RC-T-298` (Crelle 430, pp. 13–16), o executor de `T-299` (pp. 14–16) e `RC-T-299` (pp. 2, 13–16); `RES-T-298` e `RC-T-298` são execução e crítica da mesma tarefa (`RC-T-299` achado 2). A p. 13 (Teorema 2, que limita `Σ_p e(x m/p)` com constantes só de `J`) foi lida por `RC-T-298` e `RC-T-299`, não pelo executor de `T-299`. Esta tarefa **não releu** o PDF para além da conferência do `sha256` (§4 L1). Se um especialista em Karatsuba/Vinogradov a recusar, o passo 5 cai e a cadeia volta a H1\* hipótese (rotas independentes de expoente explícito: LWY Prop. 4.1, `T-290`, `T-292`–`T-296`, **não usadas aqui**).

**LACUNAS (passo sem fonte, marcado):**

- **L1 — errata e revisão do Teorema 3: BUSCADA em `T-301`, sem errata achada; ausência PARCIAL, não estabelecida.** Detalhe, com motor, denominador e controle, em `resultado.md` §3. Resumo: (a) Crossref (API, 2026-11-26) lista 619 itens do Crelle de 1992 a 1996, dos quais 59 sem título; nenhum título de correção/Berichtigung/errata cita Sander; controle positivo: a correção `10.1515/crll.1993.441.215`, a um artigo do mesmo volume 430, é achada pelo mesmo caminho. (b) O registro Crossref de `10.1515/crll.1992.430.1` não tem `update-to` nem `relation`; OpenAlex dá `is_retracted: false`. (c) zbMATH Open (API) tem o artigo (id interno 62611, impresso pela consulta `Sander prime power divisors binomial`) com revisão de A. Granville que descreve o Teorema 3 como provado, sem ressalva. (d) `Reprise` (Crelle 437, 1993, 4 páginas, id zbMATH 158474) é continuação sobre `p^j ‖ C(2n,n)`, **não** errata: o próprio resumo diz continuar o artigo de J. Number Theory 39 (1991). (e) OpenAlex lista 11 obras citantes; dessas, **só uma foi aberta no corpo** (arXiv 2606.29062, 6 ocorrências de `Sander` no HTML, **sem classificar** a que obra cada uma se refere; um segundo preprint achado por busca, 2605.21221, tem 0 ocorrências mas não consta dos 11); as outras 10 (Mathematika, Amer. Math. Monthly, Acta Math., Discrete Math., J. Number Theory etc.) ficam **não lidas** (acesso fechado). Não vira "sem errata": é "sem errata nas fontes abertas consultadas, 10 de 11 citantes não lidos no corpo".
- **LACUNA L2 — Sárközy 1985 no original** (só relevante para o crédito de `η(1/2)`, não para a cadeia). Não lido; fonte: Sander §1 (`RC-T-291`).
- **LACUNA L3 — a composição como um todo** (passos 0–6 lidos em sequência) não passou por revisor distinto do executor; cada passo passou isoladamente (coluna "revisto"). Isso é o que a barra pede depois desta entrega.

**Fora da cadeia, e por isso não é caixa-preta nem lacuna:** Proposição B (média sobre `n`, `RES-T-288` §4.2) — **não usada**; é superada por H1\* pontual. Mathematika 39, Teorema 1 — só confere `η(1/2)` de `θ = 1/2` (§6, item 4), não é passo.

## 5. Efetividade

**`δ` não é efetivo.** Vem do `c = c(ε)` de Sander, que o autor declara existir e ser positivo, sem valor (§2, p. 2). A cota `|H(x)| ≪ N^(1/2 − c/64 + o(1)) + …` não dá, portanto, **nenhuma** taxa de convergência numérica para `C(N) → C_inf`. O Teorema 3 é, nas escalas do projeto (`N ≤ 8·10^15`), **sem constante explícita e não testável**: o termo `x^(1/4)(ln x)^4` do segundo parcela, com constante `1`, `ε = 0` e `π(P) ≈ P/ln P`, só cai abaixo de `π(P)` para `ln x > 86,41` (`RES-T-298` §4; comando: `node research/tarefas/T-298/outbox/codigo/sander-discrepancia.js`; é propriedade de um modelo com constante `1`, `RC-T-298` achado 4). O Teorema A (passo 2) é `o(·)` via TNP: pode-se torná-lo efetivo com um TNP quantitativo, **não feito aqui**. Taxa empírica (não teorema): `RES-T-288` §6.3 mede resíduos `~ N^(−0,24)` para `r1` e `r2`.

## 6. Conferência peça a peça do enunciado (a cláusula 2 do critério de morte)

| item | forma fechada (nota/OP-981/lab) | peça | diferença |
|---|---|---|---|
| 1. quantidade | `C(N) = N^(−1/2) Σ_{p≤√N} v_p ln p` (lab `l.20`: "`ln(bloco ruidoso) = Σ_{p≤√(mn)} v_p ln p ~ C√(mn)`") | `RES-T-288` §2 (mesma), §3 (`S_i`) | nenhuma |
| 2. normalização | divisão por `√N`, com `N = m n` | Teorema A: `S_2 = c_2 N^(1/2) + o`; Sander: `H(x)` com `p ≤ ⌊√N⌋` | nenhuma; `p ≤ √N` e `p ≤ ⌊√N⌋` coincidem para primos |
| 3. faixa de `θ` | racionais fixos, soma 1, `k ≥ 2`; a tarefa diz `(0,1]` | Teorema A: `0 < θ ≤ 1` (Lema M), `Σ=1`; Sander: `x` inteiro `≥ θ_0 N`, `θ_0 = min θ_j > 0` | **`θ = 1` não entra** na prática: com `k ≥ 2` e todos `> 0`, `θ_j < 1`. `θ_j = 0` fica excluído (o enunciado de OP-981 não o admite); se algum `θ_j` fosse 0, o `x_j = 0` contribuiria `0` e o caso se reduziria a `k−1` partes |
| 4. `θ_j N` inteiro | exigido (OP-981: "`N!/∏(θ_j N)!`") | `x_j = θ_j N` inteiro em todas as peças; Teorema A usa `x_j` só por `⌊x_j/q⌋ = ⌊θ_j N/q⌋` | nenhuma; `N` percorre `Mℤ`, não todo `ℕ` |
| 5. só multinomial | a forma é para multinomiais (inclui binomial `k = 2` e central `k` partes iguais) | todas as peças tratam multinomial geral | **`C-091` não é só multinomial**: a quantidade de `C-091` é `ln A_n/√(2n)` com `A_n` fator da "fatoração bipartida" de `C(2n,n)`; o dossiê declara "reconciliado com P-007 (mesma quantidade)" (legado), mas **esta prova não demonstra essa identidade de quantidades**; só dá o valor `1,1048986` para `θ = (1/2,1/2)`. Fora do escopo. |
| 6. tipo de limite | `C(N) → C_inf` quando `N → ∞` | Teorema A: `o(N^(1/i))`; Sander: `O(N^(1/2−δ))` | o `δ` é não efetivo (§5); `N → ∞` em `Mℤ`, não uniforme em `θ` |
| 7. valor numérico da âncora | `θ = 1/2`: `1/2 + η(1/2) = 1,1048986` | `c_2(1/2) = −ζ(1/2)(√2−1) = η(1/2) = 0,6048986434` | `RES-T-288` §6.1 e `tabelas/verificar-cadeia.saida.txt` (`lim = 1,10490`) |

**Item 4 (`η(1/2)` e Sander/Sárközy).** O passo 2 da cadeia dá `c_2(1/2) = η(1/2)` por Teorema A, que independe de Sander. Mathematika 39, Teorema 1 (`a = 2`, `d = 0`) dá `ln(maior quadrado de C(N,N/2)) ≈ η(1/2)√N` (`N = 2n`; conferido por `node research/tarefas/T-298/outbox/codigo/sander-conversao.js`: `0.6048986434`, diferença `−1.1e−16`). É **coincidência de valor com a mesma constante**, não etapa da prova: o "maior quadrado" e o `S_2` são quantidades diferentes. Crédito: Sárközy 1985 (via Sander) é a fonte publicada da parcela `η(1/2)` de `θ = 1/2`. **O `1/2` do termo `(k−1)/2` não consta nos Teoremas 1 e 2 de Sander** (`[LIDO — pp. 1–4]`, `RC-T-298` §1). Aqui ele sai do passo 4 e do passo 5.

## 7. Precedência

Registrada em `RES-T-291`, `RC-T-291` e `RES-T-298`: o critério de morte "constante já publicada" foi cumprido **só** para a parcela `η(1/2)` de `θ = 1/2` (Sárközy 1985, via Sander). Para o `1/2`, a soma e a forma geral com `Σ√θ_j`, **não foi achada** fonte nas buscas feitas, com profundidade parcial e Sárközy 1985, Granville–Ramaré 1996, Broughan 2002, Ma–Wu, Sander J. Number Theory 46 (multinomiais, condicional a Artin, só snippet) **não lidos**. Isso **não** é "inédito" e `originalidade` fica `nao_avaliada`: só decisão humana a altera.

## 8. Origem dos números e comandos

- Verificação algébrica (não é prova): `node research/tarefas/T-299/outbox/codigo/verificar-cadeia.js > research/tarefas/T-299/outbox/tabelas/verificar-cadeia.saida.txt`. Motor: Node do ambiente, sem dependências. Ground truth na saída: `π(10^5) = 9592`, `π(10^6) = 78498` (OK), `ζ(1/2) = −1,4603545088096` contra `−1,4603545088095868` tabelado (OK). Exercita: crivo, `ζ`, `v_p` por `g` contra Legendre, a identidade `g(N/p)` em `ψ` e a soma de Abel. **Não exercita** nada de Sander, nem o Teorema A, nem a cota de `H`. `estado_execucao: passou`, `0` falhas de identidade em `12` casos (`4` `θ` × `N ≈ 10^8, 10^10, 10^12`). Digests (sha256, convenção LF nas fontes): código `ced98bc43cc74919a5a045b2f78d08a7544621215e545a155d6cdc9127a6637a` (conferido por `sha256sum` dos arquivos do disco, que não contêm CR; a saída gerada às 2026-11-24).
- Os valores de `r1 = S_1/√N − (k−1)/2` e `r2 = S_2/√N − c_2` e `C/lim − 1` na saída são informativos, **sem critério**; reproduzem os erros da nota de entrada (`2,96 %` em `θ = 1/2`, `N = 10^8`; `1,74 %` para `1:2:4`).
- (herdado de T-299, nao refeito nesta tarefa) Leituras de Sander: imagem das páginas (`pdftoppm -r 110`), em 2026-11-24: Crelle 430 pp. 2, 14, 15, 16. Isto é **leitura**, não comando (AGENTS §2.10).
- As linhas deste bloco que citam "P1 falhas", "0 falhas em 12 casos" (T-299) valem só para P2 e P3; P1 não é medição (§3 passo 0).

## 9. Reprodução numérica da forma (T-301): o que mede e o que não mede

`node research/tarefas/T-301/outbox/codigo/reproduzir-forma.js > research/tarefas/T-301/outbox/tabelas/reproduzir-forma.saida.txt` (Node v26.7.0; GNU grep 3.0 só para conferir linhas; sem rede). Código novo; `v_p` por soma de dígitos de Kummer (independente de `g`). Pré-registro congelado antes da medição em `research/tarefas/T-301/bundle/instrucoes.md`. Ground truth no cabeçalho da saída: `π(10^6) = 78498`, `π(10^7) = 664579`, `ζ(1/2)`, Kummer = BigInt, Kummer = Legendre, `lim(1/2,1/2) = 1,1048986434`; `estado_execucao: passou`. Resultado: 7 configurações (`θ = 1/2, 2/5, 3/7, 4/9`, `k = 3` com `1:3:5`, `k = 4` com `5:7:11:13`, `k = 5` central), 4 escalas (`N ≈ 10^10, 10^12, 10^14, 10^15`), 3 valores de `N` por escala: 84 pontos. Em `N ≥ 10^13` (42 pontos), `max |C/pred − 1|` está na saída (tabela "criterio pre-registrado"); a cláusula de morte (a) e a (b) não dispararam. A numérica **não testa** a cota de Sander (não efetiva) nem prova o limite: mede convergência lenta e o termo `N^(−1/6)` (`i = 3`). Valores e tabelas completos em `resultado.md` §2.
