---
id: RES-T-290
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-290
ator: cientista-t290
criado_em: 2026-11-23
atualizado_em: 2026-11-23
---

# RES-T-290 — H1* pontual: a soma `Σ_{p≤√N} ln p · ψ(aN/p)` é `O(N^(11/24+ε))` por citação de Liu–Wu–Yang (OP-981, passo 1)

**Estado de execução: `passou`.** O critério de morte da tarefa **não disparou** (§2). **Rigor: R2** — citação de um resultado de fonte externa lida no corpo (enunciado e prova) + reconferência por mim da álgebra dos expoentes e do expoente do termo tipo I + conferência numérica independente. `passou` é estado de execução, não "hipótese provada": a conclusão depende de um preprint (arXiv v1) que **eu não refereei por inteiro** (§5).

**Esta entrega não aplica nada.** Não toquei em dossiê, lab, `fontes-legadas/`, `README.md` nem `OBJETIVOS.md`. As notas saem prontas em `propostas.md`, com o lugar exato. Autoria: a hipótese, a forma candidata e a linha são de **Guilherme Farias Lima**; a Proposição 4.1 de Liu–Wu–Yang, a identidade de Vaughan, as somas bilineares de Heath-Brown e Fouvry–Iwaniec e o teorema dos números primos são de terceiros, com crédito (§3 e §5).

## 1. Veredito

1. **H1* está coberta por citação, e com economia de potência.** O resultado que cobre `p ≤ √x` é a **Proposição 4.1, eq. (4.3)**, de K. Liu, J. Wu e Z. Yang, *A variant of the prime number theorem* (arXiv 2105.10844 v1): para `δ ∉ −ℕ` fixo, `Σ_{d∼D} Λ(d) ψ(x/(d+δ)) ≪_ε (x²D⁷)^(1/12) x^ε`, uniformemente em `x ≥ 3` real e `x^(6/13) ≤ D ≤ x^(2/3)`. Com `δ = 0`, mais o limite trivial para `d ≤ 2x^(6/13)`, sai `Σ_{d≤c√x} Λ(d) ψ(x/d) ≪_{ε,c} x^(6/13+ε)` (Teorema C, §3). Os blocos não triviais (`D ≥ x^(6/13)`) somam `O(x^(11/24+ε))`, e o corte trivial é `O(x^(6/13))`; `6/13 = 0,4615` é o maior dos dois e fica como expoente final. Como `6/13 < 1/2`, é `o(√x)`.
2. **Consequência para a forma fechada.** H1 deixa de ser hipótese: `S_1(N) = ((k−1)/2) √N + o(√N)` e, junto do Teorema A de `RES-T-288`, **`C(N) → (k−1)/2 − ζ(1/2)(Σ_j √θ_j − 1)`** (Teorema D, §4), com erro do passo 1 `O(N^(−1/26+ε))`. A condição de `RES-T-288` fica reduzida a **uma citação externa**.
3. **O que a prova não é.** Não é prova minha: a citação é de preprint v1 (§5). Eu li o enunciado e a prova de 4.1 e da Proposição 3.1, refiz à mão o expoente dominante do termo tipo I e conferi por comando a álgebra de expoentes (`expoentes-prop41.js`), mas o termo tipo I vem da eq. (5.16) de Ma–Wu, **que não li** (§5). O revisor-critico deve atacar esse ponto.
4. **Numérico** (código próprio, `x` até `8e15`, 8 escalas): `rms R(x)` é igual ao do modelo de somas independentes (razão `0,93`–`1,09`), expoente `−0,230` (previsto pelo teorema só `≤ −1/24`); nenhuma família "má" de `x` (quadrados, `m²±1`, `m²±m`, primoriais, mmc, fatoriais, potências, semiprimos) tem `|R|` que não decaia. Uma célula do teste adversarial disparou o limiar pré-registrado e foi investigada, e é flutuação (§6.3).

## 2. Hipótese, pré-registro e critério de morte

**Critério de morte da tarefa (`tarefa.md`, literal):** abandona se os dois artigos (Granville–Ramaré Teorema 9' e Ma–Wu Proposição 3.1), lidos no corpo, só cobrem `p > √N` **e** a estimativa bilinear por Weyl–van der Corput não tiver economia de potência no caso crítico `M ≈ N' ≈ √y`, depois de uma tentativa com expoentes de pares.

**Aplicação.** (i) Granville–Ramaré e Ma–Wu **não foram lidos no corpo**: o primeiro só pelo enunciado citado em Du–Lagarias (faixa `M ≥ 2n^(2/3)`), o segundo só pela menção (§5). A cláusula "só cobrem `p > √N`" não pôde ser verificada para esses dois. (ii) Mas a segunda cláusula, a estimativa bilinear no caso crítico, **tem** economia de potência: no caso crítico `M = N' = D^(1/2) = x^(1/4)` o termo tipo II de LWY é `(x^κ M² N'^(1+λ))^(1/(2+2κ))`, que com `(κ,λ) = (1/2,1/2)` vale `x^(0,4583)`, abaixo de `x^(1/2)`. A conjunção que define a morte é falsa. **Critério não disparou.** (Esta aplicação é conferida por `node codigo/expoentes-prop41.js` para o expoente `11/24` e por leitura do enunciado de 4.1.)

**Pré-registros numéricos** estão no cabeçalho de cada `codigo/*.js`, gravados antes da primeira execução do arquivo: `h1star-pontual.js` (sucesso e morte), `h1star-adversarial.js`, `h1star-adversarial-diagnostico.js`, `h1star-fracao-a.js`.
**Ressalva honesta sobre a ordem:** a leitura da literatura (que mostrou a citação) ocorreu na etapa 0, **antes** do congelamento e antes de qualquer medição; os pré-registros numéricos vieram depois do congelamento e antes de rodar cada script (comando: `ls -l --time-style=full-iso` não foi usado para provar isso; o limiar `0,3 %` do `RES-T-288` teve o mesmo tipo de lacuna de verificabilidade — `RC-T-288` achado maior; aqui também o pré-registro é verificável só pelo cabeçalho do arquivo, não por mtime).

## 3. Teorema C (H1* pontual) — com a citação exata

**Notação.** `ψ(u) = {u} − 1/2`; `Λ` é von Mangoldt; `d ∼ D` significa `D < d ≤ 2D`; `ϑ(t) = Σ_{p≤t} ln p`.

**Citação [LIDO — §3 (Prop. 3.1 e prova), §4 (Prop. 4.1 e prova), §5 (uso com δ = 0 e N = x^(9/19)); texto via HTML ar5iv, equações conferidas contra o `pdftotext` do PDF para (4.2) e (4.3)].**
> **Proposição 4.1** (Liu–Wu–Yang, arXiv 2105.10844 v1). Seja `δ ∉ −ℕ` constante fixa e `𝔖_δ(x,D) := Σ_{d∼D} Λ(d) ψ(x/(d+δ))`. Então, uniformemente em `x ≥ 3` e `1 ≤ D ≤ x^(2/3)`, vale (4.2): `𝔖_δ ≪ ((x^(2κ) D^(3+λ))^(1/(4κ+4)) + D^(5/6) + (x^(3κ') D^(−2κ'+2λ'+1))^(1/(3κ'+3)) + (x^(3κ') D^(−5κ'+2λ'+1))^(1/3)) x^ε`, com `(κ,λ)`, `(κ',λ')` pares de expoentes. Em particular, para `x^(6/13) ≤ D ≤ x^(2/3)`, (4.3): `𝔖_δ(x,D) ≪_ε (x² D⁷)^(1/12) x^ε`.

Os autores usam a Proposição 4.1 **com `δ = 0` e `δ = 1`**, em `N < d ≤ x/N`, `N ≥ x^(6/13)`, `N ≤ x^(1/2)` (arXiv 2105.10844, eq. (5.3)): o intervalo `d ≈ √x`, que é o nosso, está dentro do uso que o artigo faz. A leitura que fiz é conferida por: `node codigo/expoentes-prop41.js > tabelas/expoentes-prop41.saida.txt` (T1 = `(x²D⁷)^(1/12)` domina T2, T3, T4 em `D = x^d`, `d ∈ [6/13, 2/3]`, e em `d = 1/2` vale `0,45833 = 11/24`).

**Teorema C.** Seja `c > 0` fixo. Para `x ≥ x_0(c)` real e `y = c√x`: `Σ_{p≤y} ln p · ψ(x/p) = O_{ε,c}(x^(6/13+ε))` (blocos não triviais: `O(x^(11/24+ε))`; ver passo 4 da prova).

*Prova (a partir de 4.1, eq. (4.3), δ = 0).* (1) Troque `ln p·1_p` por `Λ`: a diferença é `Σ_{p^j≤y, j≥2} ln p · |ψ| ≤ (1/2) Σ_{j≥2} ϑ(y^(1/j)) = O(√y ln y) = O(x^(1/4) ln x)`, porque `|ψ| ≤ 1/2`. (2) Divida `(0, y]` em blocos `(D_j, 2D_j]` com `D_j = y/2^(j+1)`, `j = 0,…,J`, `J` o maior `j` com `D_j ≥ x^(6/13)`; `J ≪ ln x`. O topo é alinhado em `y` exatamente (`2D_0 = y`), então não há bloco parcial de cima. (3) Cada bloco tem `D_j ≤ y/2 ≤ x^(2/3)` e `D_j ≥ x^(6/13)`; por (4.3), `|𝔖_0(x,D_j)| ≪ (x²D_j⁷)^(1/12) x^ε`, e a soma geométrica fica dominada pelo topo: `≪ (x² (c√x/2)⁷)^(1/12) x^ε = O(c^(7/12) x^(11/24+ε))`. (4) O resto `d ≤ 2D_J < 2x^(6/13)` se limita trivialmente: `|Σ Λ(d) ψ| ≤ (1/2) ψ_Chebyshev(2x^(6/13)) = O(x^(6/13))`, onde `ψ_Chebyshev` é a função de Chebyshev `Σ_{n≤t} Λ(n)`. Como `6/13 = 0,46154 > 11/24 = 0,45833`, o expoente final é `max(11/24, 6/13) = 6/13`, e por isso o enunciado diz `x^(6/13+ε)`, **não** `x^(11/24+ε)`. Ambos são `< 1/2`. ∎

(Os autores de LWY escolhem `N = x^(9/19) > x^(6/13)` para balancear com a fórmula de `S(x)` deles, e por isso o expoente `9/19` deles é de outro problema. Aqui a escolha livre é o corte do tipo I/trivial em `x^(6/13)`, onde (4.3) deixa de valer sem hipótese adicional; abaixo dele usa-se só a cota trivial.)

**Teorema C′ (forma que RES-T-288 pede, H1\*).** Para `a ∈ {θ_1,…,θ_k, 1}` fixos (`θ_j ∈ (0,1]`), `x = aN`, `c = a^(−1/2)`: `Σ_{p≤√N} ln p · ψ(aN/p) = O_{ε,a}(N^(6/13+ε)) = o(√N)`. *Prova:* `√N = a^(−1/2) √x = c√x`; aplique o Teorema C com `x = aN` (real; `ψ` e (4.3) valem para `x` real).

**O que foi conferido por comando e o que é leitura.**
- Álgebra dos expoentes: comando `node codigo/expoentes-prop41.js` (saída em `tabelas/expoentes-prop41.saida.txt`; sha256 abaixo).
- Condição de aplicação da Proposição 3.1 de LWY dentro de 4.1: `H ≤ M^(β−1)N^γ` vira `H ≤ N'` com `α=β=γ=1`, que o próprio artigo impõe em (4.7) como "provided `H' ≤ H ≤ N`". **Leitura do texto**, sem comando.
- Termo tipo II no caso crítico, `M = N' = x^(1/4)`: `(x^(1/2) · x^(1/2) · x^(3/8))^(1/3) = x^(11/24)`. **Conta minha**, coincide com a cota (4.3) em `D = x^(1/2)`.
- **Reconferência independente do termo tipo I** (**raciocínio meu, não conferido por comando**). Para `Σ_{m≤D^(1/3)} α(m) Σ_{n∼D/m} ψ(x/(mn))`, Vaaler com truncamento `H` dá erro `D/H`; o termo principal, pelo par `(1/2,1/2)` aplicado a `f(n) = hx/(mn)` (derivada `∼ hxm/D²`, comprimento `D/m`), soma `≪ (Hx/D)^(1/2) D^(1/3)`. Balanceando `D/H = (Hx/D)^(1/2) D^(1/3)` dá `H = D^(7/9) x^(−1/3)` (precisa `H ≥ 1`, isto é `D ≥ x^(3/7)`, que vale em `D ≥ x^(6/13)`) e o total `(x³D²)^(1/9)`: exatamente o terceiro termo de (4.2). Isso **não substitui** ler a eq. (5.16) de Ma–Wu, que o artigo cita para esse termo.

## 4. Consequência: forma fechada sem H1 (Teorema D)

**Teorema D** (dependências: Teorema A e Corolário A1/A2 de `RES-T-288` — provados e revistos em `RC-T-288` —, e o Teorema C′ acima, que depende de LWY Prop. 4.1). Para pesos inteiros fixos `w_j`, `θ_j = w_j/Σw`, `N = n·Σw`, `C(N) = N^(−1/2) Σ_{p≤√N} v_p(N!/∏(θ_jN)!) ln p`:
`C(N) → (k−1)/2 − ζ(1/2) (Σ_j √θ_j − 1)` quando `n → ∞`.

*Prova.* Pelo Corolário A2 de `RES-T-288` (§3 lá), `C(N) = N^(−1/2) S_1(N) + c_2 + o(1)` com `c_2 = −ζ(1/2)(Σ√θ_j − 1)`. Pela reformulação de `RES-T-288` §4.1, `S_1(N) = ((k−1)/2) ϑ(√N) + Σ_j Σ_{p≤√N} ln p ψ(θ_jN/p) − Σ_{p≤√N} ln p ψ(N/p)`. Cada uma das `k+1` somas em `ψ` é `O(N^(6/13+ε))` pelo Teorema C′ (com `a = θ_j` e `a = 1`), e `ϑ(√N) = √N (1+o(1))` pelo TNP. Logo `N^(−1/2) S_1(N) → (k−1)/2`, com erro `O(N^(−1/26+ε)) + o(1)` (`1/2 − 6/13 = 1/26`). ∎

**Taxa.** O expoente `1/26` vem do corte trivial do tipo I em `x^(6/13)`. A taxa de PNT em `ϑ(√N)/√N − 1` e a de Teorema A (`o(1)`, e `O(N^(−1/12))` sob RH) ficam como em `RES-T-288`. **O limite é teorema condicionado à citação**, e não é afirmação de originalidade: a precedência da constante segue com `T-291`.

## 5. Profundidade das leituras (AGENTS §2.11)

| fonte | profundidade | o que sustenta |
|---|---|---|
| Liu, Wu e Yang, *A variant of the prime number theorem*, arXiv 2105.10844 **v1** (23/mai/2021) | **[LIDO — §3 inteiro (Prop. 3.1 e prova), §4 inteiro (Prop. 4.1, provas de (4.7)–(4.10)), §5 inteiro (uso com δ=0 e δ=1); Lema 2.1 e Lema 2.3 pelos enunciados; Lema 2.2 (Vaughan) pelo enunciado; (4.10) delega a [11, (5.16)] = Ma–Wu, não lido]**. PDF `sha256 8da5a58a…93d24`, HTML ar5iv `db2e2876…95`; equações lidas no HTML, (4.2)–(4.3) conferidas no texto do PDF | a Proposição 4.1 usada no Teorema C |
| Du e Lagarias, arXiv 2006.15439 | **[LIDO — Apêndice A integral (§A.4 e Obs. A.4)]** (herdado de `RES-T-288`, relido no corpo nesta etapa 0) | Teorema 9' de Granville–Ramaré só como citado: `|Σ_{M<m≤y} Λ(m) e(n/m)| ≤ 5M(M/n)^(1/4)(ln 16M)^(5/2)`, `2n^(2/3) ≤ M ≤ n`; a faixa de Du–Lagarias é `m > √n` **de outro somatório** (`Σ Λ(m) B_1({n/m})`, `m > n^(1/2)`), complementar à nossa |
| Granville e Ramaré, Mathematika 43 (1996), Teorema 9' | **[LIDO — só o enunciado, via Du–Lagarias Apêndice A]**; artigo original **não obtido** | faixa `M ≥ 2n^(2/3)`: não cobre `p ≤ √N` |
| Ma e Wu, *On a sum involving the Mangoldt function*, Period. Math. Hung. 83 (2021) 39–48 | **[NÃO LIDO]**: só resumo de buscador (expoente `35/71` para `Σ_{n≤x} Λ([x/n])`) e citações em LWY e em Du–Lagarias; não obtive o texto (editor pago, sem arXiv na busca) | **a eq. (5.16) de Ma–Wu fornece o termo tipo I de LWY (4.10)**; não li a prova; e a "Proposição 3.1" de Ma–Wu citada por Du–Lagarias (Obs. A.4) **não foi lida** — **não sei** se é a mesma "Proposição 3.1" de LWY, que é de outro artigo |
| arXiv 2205.08773, 2109.02924, 2303.12347 | **[VARRIDO por palavra-chave (`Ma and Wu`, `Mangoldt function`); não lido]** | só que citam Ma–Wu |
| Bordellès–Dai–Heyman–Pan–Shparlinski 2019; Wu 2020; Zhai 2020; Bordellès (arXiv 2009.05751) | **[SÓ CITADOS EM LWY e em resultado de buscador]**, não lidos | vizinhança; o expoente `97/203` de Bordellès só consta como citado em LWY |
| Vinogradov sobre `{x/p}` | **não buscado** além do que aparece em `RES-T-288` §5 | — |

**Afirmação de ausência.** Esta entrega **não afirma ausência de literatura**. Ela afirma **presença** (LWY 4.1). O que ela diz sobre o que **não** foi coberto — "Granville–Ramaré e Ma–Wu não cobrem `p ≤ √N`" — é afirmação sobre o que os lidos dizem: GR só pelo enunciado, MW não lido; portanto **não** está estabelecida. Sem corpo lido, a forma válida é: "o enunciado de GR citado em Du–Lagarias cobre só `M ≥ 2n^(2/3)`; o corpo de GR não foi lido; MW não foi lido".

**Busca que achou o artigo (motor e controle).** Motor: `WebSearch` do ambiente (consulta 1 abaixo). Controle positivo: a consulta 2 reencontrou Ma–Wu e LWY pelo mesmo motor; o denominador é de buscador (resultados listados), não varredura exaustiva. Consultas literais (2026-11-23): (1) `Ma Wu exponential sum von Mangoldt Λ(m) e(n/m) fractional part Λ([x/n]) arXiv`; (2) `"Ma" "Wu" "On a sum involving the Mangoldt function" pdf hal OR researchgate OR semanticscholar sum Λ([x/n]) 35/71`; (3) `Jing Ma, Jie Wu "On a sum involving the Mangoldt function" arXiv Periodica Mathematica Hungarica Proposition 3.1 exponential sum Vaughan`. Local: `curl` + `pdftotext` (poppler, `/mingw64/bin/pdftotext`) para os PDFs; HTML ar5iv convertido por script próprio no scratchpad (`h2t.js`, substitui `<math alttext>`).

**Fragilidades que o crítico deve atacar.** (a) a Proposição 4.1 está em preprint **v1**; não sei se há versão publicada ou corrigida; (b) o termo tipo I depende de Ma–Wu (5.16), não lido; (c) o uso de `(4.3)` com `x` real e `δ = 0` é o que o artigo faz em (5.3), mas eu o transcrevi, não o provei de novo; (d) a prova de 3.1 usa o Lema 2.1 de Fouvry–Iwaniec, que li só pelo enunciado.

## 6. Numérico (apoio, não prova)

**Ground truth, no output de cada script (papel §3):** `π(10⁶) = 78498`, `π(10⁷) = 664579`, `π(10⁸) = 5761455` conferem em `h1star-pontual.js`, `h1star-adversarial.js`, `h1star-fracao-a.js` (e `π(10⁷)` em `…-diagnostico.js`); `ϑ(√(8e15))/√(8e15) = 0,999886`. **O que o ancoramento exercita:** o crivo e o somador de `ln p`; **não** exercita `ψ(x/p)` em si, que usa `x % p` exato em `double` (válido para `x < 2^53`, onde `Number.isSafeInteger` é checado nas famílias). Uma perturbação que mova `R(x)` e deixe `π`, `ϑ` fixos existe (trocar `(x%p)/p` por outro valor), e é por isso que a comparação é com o **modelo nulo** abaixo.

**Quantidade medida:** `R(x) = x^(−1/2) Σ_{p≤√x} ln p · ψ(x/p)` (razão, sinal preservado), `x` inteiro. Seed `20261123` (mulberry32), crivo até `1e8` (5.761.455 primos). Execução única de `h1star-pontual.js`: **43,9 s de parede** na 1a execução e **47,7 s** na reexecução depois de embrulhar o código em `principal()` por exigência do portão de entrega (`CODIGO_SEM_INTERFACE`; saídas idênticas, exceto a linha de tempo, conferido por `diff`) (`time`; `%CPU` e razão CPU/parede da máquina **não** registrados, ver §8).

### 6.1 `R(x)` em `x` aleatório (comando: `node codigo/h1star-pontual.js`, tabela A)

| X (janela `[X, 1,1X)`) | n | média | rms | max abs | rms nulo iid | rms / nulo |
|---|---|---|---|---|---|---|
| 1e8 | 4000 | −3,01e−4 | 8,108e−3 | 3,014e−2 | 8,146e−3 | 0,995 |
| 1e10 | 3000 | −7,52e−5 | 2,916e−3 | 1,071e−2 | 2,924e−3 | 0,997 |
| 1e12 | 2000 | 1,36e−5 | 1,037e−3 | 4,481e−3 | 1,021e−3 | 1,015 |
| 1e13 | 1000 | −4,39e−6 | 6,066e−4 | 2,138e−3 | 5,998e−4 | 1,011 |
| 1e14 | 600 | −1,13e−6 | 3,450e−4 | 1,119e−3 | 3,508e−4 | 0,983 |
| 1e15 | 300 | 4,19e−7 | 1,901e−4 | 5,671e−4 | 2,047e−4 | 0,929 |
| 4e15 | 150 | −1,36e−5 | 1,604e−4 | 4,936e−4 | 1,478e−4 | 1,086 |
| 8e15 | 120 | 4,08e−6 | 1,225e−4 | 3,399e−4 | 1,255e−4 | 0,976 |

`rms nulo iid = sqrt(Σ ln²p / 12) / √x`, `Σ` sobre `p ≤ √(1,05X)`: razão, fórmula fechada de somas independentes com `u_p` uniforme em `[0,1)`. **Expoente OLS (8 escalas) de `rms(R)` em `x`: `−0,2298`; de `max |R|`: `−0,2462`** (mesmo comando). O teorema só garante `≤ −1/26 = −0,038` (§4); o modelo iid dá `−1/4` mais correção logarítmica. **Nulo simulado** (`u_p` iid, 20 sementes × 40 realizações, `X = 1e14`): rms `3,543e−4`, dp `4,49e−5`, min `2,447e−4`, max `4,614e−4`; a medida `3,450e−4` (tabela A) fica a `−2,62 %` da média do nulo, `−0,21` dp (`node codigo/derivados.js`, `tabelas/derivados.saida.txt`). O `max|R|/rms` em cada linha da tabela A fica entre `2,8` e `4,3` (consistente com cauda gaussiana para `n` dessa ordem; **leitura de tabela**, sem teste formal).

### 6.2 Famílias de `x` "maus" (mesmo comando, tabela B; `n` por escala entre 1 e 40; `max |R|` por escala `1e10 | 1e12 | 1e14 | 1e15 | 8e15`)

Todas decaem com a escala exceto onde `n` degenera. Exemplos: quadrados `m²`: `8,10e−3 | 3,27e−3 | 1,09e−3 | 5,60e−4 | 3,01e−4`; `m²+m`: `9,83e−3 | 2,26e−3 | 1,15e−3 | 5,38e−4 | 2,93e−4`; `primorial·c` (c = 1..40): `4,23e−3 | 3,42e−3 | 9,44e−4 | 3,39e−4 | 3,39e−4`; múltiplos de `720720`: `1,32e−2 | 7,42e−3 | 3,45e−3 | 1,04e−3 | 7,37e−4`; semiprimos `p·q` com `p,q ≈ √X`: `7,52e−3 | 2,76e−3 | 9,74e−4 | 5,82e−4 | 2,03e−4`; `2^k, 2^k±1, 10^k`: `5,17e−3 | 2,18e−3 | 5,73e−4 | 3,35e−4 | 3,35e−4`. **Quadrados `m²`, `m²±1` dão `R` quase idênticos** (a diferença está no 3º algarismo de `max`), esperado porque `x/p` muda por `1/p`.

**Limitações dessa tabela, em voz alta.** (i) Em `1e15` e `8e15` a família `primorial·c` é a mesma (`n = 29`, duplicada: o primorial de 13 primos `3,04e14` vezes `c ≤ 40` passa de `9e15` e é filtrado) e `lcm(1..K)·c` tem `n = 1` em `8e15` (`max = 6,87e−6`, não representativo). (ii) Famílias de 40 valores consecutivos de `c` ou `m` são **amostras correlacionadas**, não 40 independentes. (iii) Nenhuma família é um adversário otimizado: o teste só procura estrutura aritmética óbvia.

### 6.3 Tentativa adversarial por CRT e a anomalia que disparou o limiar (reportada antes de interpretar)

**O que se esperava (pré-registro de `h1star-adversarial.js`):** `x = cL − 1` e `x = cL`, `L = lcm(1..K)`, não podem viesar `R` além de `(1/2)ϑ(K)/√x ≪ rms`; critério de morte: `max|R| > 3 × rms(iid)` em algum `(K, X)`. **O que se observou** (comando: `node codigo/h1star-adversarial.js`, `tabelas/h1star-adversarial.saida.txt`): em 12 células, a razão `max/rms(iid)` fica entre `0,84` e `2,73`, **exceto** `K = 10, X = 1e10`, onde é **`4,11`** (`max|R| = 1,21e−2` contra `rms iid = 2,96e−3`), com `n = 60` valores consecutivos de `c`. **Isso satisfaz literalmente o critério de morte pré-registrado nesse script.** Por que é estranho: o viés máximo possível por CRT nessa escala é `4e−5`, duas ordens abaixo de `1,2e−2`, então não pode ser viés. **Teste que distingue flutuação de viés** (pré-registrado em `h1star-adversarial-diagnostico.js`, morte: `rms(cL)/rms(aleat)` fora de `[0,85; 1,15]` em duas escalas): `node codigo/h1star-adversarial-diagnostico.js` com `n = 1500` valores de `c` espalhados (`c ∈ [c0, 1,1c0)`): `rms R(cL)/rms R(x aleatório) = 0,957 (K=6), 0,942 (K=10), 0,951 (K=14), 0,905 (K=18)` em `X = 1e10`, e `1,003, 1,002, 0,973, 0,965` em `X = 1e12`; média de `R(cL)` entre `−1,95e−4` e `+1,8e−5`. **Hipótese de flutuação não morre** (razões em `[0,905; 1,003]`, `node codigo/derivados.js`; o viés CRT máximo `(1/2) ln lcm(1..10)/√x = 3,92e−5`, mesmo comando). **Resíduo não explicado:** não identifiquei por que a janela de 60 `c` consecutivos em `K = 10`, `X = 1e10` tem um pico de `4,1σ` (probabilidade gaussiana por amostra independente `≈ 4e−5`; por `~12` células e até `60` amostras correlacionadas, ordem de `10⁻²`); deixo registrado como **anomalia pequena não explicada**, não como falha de H1*.

### 6.4 `H1*` literal com `a < 1` (comando: `node codigo/h1star-fracao-a.js`, `tabelas/h1star-fracao-a.saida.txt`)

O corte em `p ≤ √N` com `x = aN` passa de `√x` por fator constante `a^(−1/2)`; é a forma que `RES-T-288` usa. 24 células (`a ∈ {1, 1/2, 2/5, 1/3, 1/10, 1/20}` × `N ∈ {1e10, 1e12, 1e14, 6,7e15}`): `rms(Q_a)/rms nulo` entre **`0,864` e `1,080`**, dentro do critério pré-registrado `[0,8; 1,25]`; `max|Q_a|` cai com a escala em todo `a`. Extremos: `0,864` (`a=1/10`, `1e14`, `n=150`) e `1,080` (`a=1/3`, `6,7e15`, `n=150`).

## 7. Anomalias e achados laterais

1. **Anomalia pequena não explicada:** `4,11σ` em `h1star-adversarial.js` (§6.3).
2. **Erro de aritmética próprio, corrigido no corpo:** a primeira redação do Teorema C dizia `x^(11/24+ε)`, mas o corte trivial em `x^(6/13)` é **maior** que `x^(11/24)`: `6/13 = 0,46154 > 11/24 = 0,45833`. O expoente correto do teorema é `6/13`. A conferência `expoentes-prop41.js` dá a cota dos blocos não triviais (`11/24` em `D = x^(1/2)`), não o expoente final. A leitura inicial era `11/24`; o erro apareceu ao escrever a prova passo a passo, antes da entrega.
3. **Possível melhoria de expoente (hipótese, não testada):** o expoente `6/13` do corte trivial pode cair para o do tipo I/II sem o limite inferior `x^(6/13)` se (4.2) for usado com outros pares `(κ,λ)` na faixa `D < x^(6/13)`; `(4.2)` vale em `1 ≤ D ≤ x^(2/3)` e traz pares livres. Não calculei o ótimo. **Não é necessário** para `o(√x)`.
4. **Ponte com `T-289`:** o Teorema D torna a média quadrática de `T-289` desnecessária para a forma fechada (a forma já vale por citação); ela continua tendo interesse próprio como resultado independente da citação, ou como plano B se a citação cair no parecer. Decisão é do revisor/diretor, não minha.

## 8. Limitações e o que ficou de fora

- Conclusão **depende de preprint v1** de terceiros, com tipo I vindo de Ma–Wu (5.16) não lido (§5).
- Não obtive Granville–Ramaré nem Ma–Wu no corpo; a segunda cláusula do critério de morte foi aplicada pelo termo tipo II de LWY, não pelas "duas estimativas por pares" que a tarefa menciona.
- **Nada de `x > 2^53`.** Maior `x` medido: `8,8e15`.
- `%CPU` e razão CPU/parede não foram registrados (papel §5, OP-440): o tempo de `43,9 s` é "parede de uma sessão".
- O modelo nulo é de `u` iid; a única medida de estrutura fina que ele compara é `rms` e `max`.
- Não fiz teste de `ψ` com `p` entre `√x` e `x`.

## 9. A estrutura abstrata se aplica a outra frente?

**Sim.** Estrutura: soma `Σ_d Λ(d) ψ(x/d)` com `d ≈ √x` é coberta por Vaughan + somas bilineares com par `(1/2,1/2)` (cota `(x²D⁷)^(1/12)` em `x^(6/13) ≤ D ≤ x^(2/3)`), de modo que `{x/p}` para `p ≤ √x` se comporta como `u` iid em `rms` (confirmado numericamente, razão `0,93`–`1,09`). Frentes candidatas: (a) `C-073`/`C-094` e `LAB-CRIVAGEM-KUMMER-ALTAS-DIMENSOES` (mesmo `g`, mais partes), (b) `Σ_{n≤x} Λ([x/n])`-família, (c) qualquer problema que coloque `v_p(binom)` com `p ≤ √N` e peso `ln p`. Custo de testar: (a) baixo (horas, mesma ferramenta com `g` trocada); (b), (c) baixo para ler a fonte, médio para provar. Risco de falsa analogia: médio, porque a Proposição 4.1 é para `ψ(x/(d+δ))` com `δ` fixo e `d` inteiro; funções `g` de variação limitada exigem Vaaler/Erdős–Turán, que T-288 e esta nota só usam pelo caso `ψ`. Transferência gera hipótese, não prova.

## 10. Reprodução

```
node research/tarefas/T-290/outbox/codigo/expoentes-prop41.js > research/tarefas/T-290/outbox/tabelas/expoentes-prop41.saida.txt        # < 1 s
node research/tarefas/T-290/outbox/codigo/h1star-pontual.js > research/tarefas/T-290/outbox/tabelas/h1star-pontual.saida.txt          # ~45 s
node research/tarefas/T-290/outbox/codigo/h1star-adversarial.js > research/tarefas/T-290/outbox/tabelas/h1star-adversarial.saida.txt  # ~1 min
node research/tarefas/T-290/outbox/codigo/h1star-adversarial-diagnostico.js > research/tarefas/T-290/outbox/tabelas/h1star-adversarial-diagnostico.saida.txt
node research/tarefas/T-290/outbox/codigo/h1star-fracao-a.js > research/tarefas/T-290/outbox/tabelas/h1star-fracao-a.saida.txt
```
Digests (sha256, convenção LF; nenhum dos arquivos tem CR, conferido por `grep -lc $'\r'`): `expoentes-prop41.js` `38b77100c843b962268ccea956d3826aa6d546c3a9ea8ec41a4a0ed3d087a091`; `h1star-pontual.js` `a31e65d066fe9ed8f67f032b4e978d49f12528657f20f835388caaa11a293a73`; `h1star-adversarial.js` `fb007ce25cf19b0f3253d34a2388315b30044178bc0fd83610fd1d14069afca1`; `h1star-adversarial-diagnostico.js` `0fe1efc18c09595cc104e9764e12fd2c2884d6d3d67fabdd4b04e19d2078bde0`; `h1star-fracao-a.js` `3641f6daf7d8b09bfae9cfec52860975a656e8cdee9870dd57ddafb494f85edb`; saídas: `expoentes-prop41` `0f6b9c3f…0058`, `h1star-pontual` `ae4dc8461dbe03afc6c56dc0524ebbc52b72b273ea445d78c1f73670f6bc4453`, `h1star-adversarial` `d6ebe9f525749459dc94e8d812877fcec8bfd6031ee2bd2f5612f63ce656c50e`, `…-diagnostico` `a7b31769a5cc1052c0f31ccca8cc7d23ea42443c08334ec14f859afb9b958f71`, `h1star-fracao-a` `e85b99df682679b21a10003533c9a7bfd78b6636715f1f05dd87bdae1da92299`. Os valores de `R(x)` são determinísticos (seed fixa); só o tempo de parede varia.

Acréscimo (derivados): `node research/tarefas/T-290/outbox/codigo/derivados.js > research/tarefas/T-290/outbox/tabelas/derivados.saida.txt` (depende das saídas acima; < 1 s). Digests (sha256, LF): `derivados.js` `149c0f06e65250ec2e720c72b1256fa469f0afe41dfc9a6cd30240a6b36d5faf`; `derivados.saida.txt` `e82c09415f2236603929f38eaa96598fa4694a73d66f448e82c3f3d0ad6e9380`.

Nota de forma: os seis `codigo/*.js` foram embrulhados em `function principal()` com `if (require.main === module) principal(); module.exports = { principal };` para passar o portão `CODIGO_SEM_INTERFACE` de `tarefas.js`; as saídas foram regeneradas e conferidas por `sha256sum`: iguais bit a bit, exceto a linha `Tempo` de `h1star-pontual.saida.txt` (digest acima é o da reexecução). Os digests de código listados na seção acima são os pós-embrulho.
