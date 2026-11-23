---
id: RES-T-293
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-293
ator: cientista-t293
criado_em: 2026-11-23
atualizado_em: 2026-11-23
---

# RES-T-293 — fechamento da separação por Perron e dos três lemas da derivação de LWY 4.1 na faixa `D ≤ C√x` (H1*, OP-981, passo 1)

**Estado de execução: `passou`.** Rigor: **R2** (prova escrita por mim, com álgebra de expoentes, contagem e fórmula de Perron conferidas por comando; **nenhum dos três lemas foi lido no original**, §4). `passou` é estado de **execução**: significa que o critério de morte pré-registrado não disparou e que o que a tarefa pediu foi escrito. **Não** significa hipótese provada, claim confirmado nem verificação formal. A prova é **reconstrução minha** de argumento de terceiros, sem outro leitor ainda além do `revisor-critico` desta tarefa (quando existir).

**Esta entrega não aplica nada.** Não toquei em dossiê, lab, `fontes-legadas/`, `README.md` nem `OBJETIVOS.md`; as notas saem prontas em `propostas.md`. Autoria: a hipótese, a forma candidata e a linha de pesquisa são de **Guilherme Farias Lima**. A Proposição 4.1 e o Lema 2.1 de Liu–Wu–Yang, o lema de Fouvry–Iwaniec, o lema de Vaaler, o teste da segunda derivada de van der Corput (Graham–Kolesnik, Teorema 2.2), a identidade de Vaughan e a fórmula de Perron são de terceiros e levam o crédito dos autores.

## 1. Veredito

1. **Perron fechou.** A separação de `D < mn ≤ 2D` com `T = D²`, extremos meio-inteiros e `c = 1/ln x` está escrita por inteiro em §2, com prova própria da fórmula truncada (sem o `min(1,·)` clássico, que aqui é desnecessário). **Custo:** fator multiplicativo `2F`, `F = Y^c·asinh(T/c)/π`, que vale `F/ln x = 0,49`–`0,63` em `x` de `1e10` a `1e30` (`perron-custo.js`); mais um erro de truncamento `E1 ≪ x^(3ε) ln x / D`. Em `D ≈ √x` isso é `x^(−1/2+ε)`, e `E1/x^(11/24) ≤ 5,7e−7` em todas as células medidas. **A primeira cláusula do critério de morte não disparou**, com folga de `23/24` no expoente (e qualquer `T ≥ x^(1/24+ε)` bastaria).
2. **Os três lemas: nenhum lido no original.** Vaaler (Bull. AMS 12 (1985) 183–216): HTTP 403 do editor, por `curl` e por `WebFetch`; não insisti nem usei espelho. Graham–Kolesnik (Teorema A.6 e Teorema 2.2): livro, não obtido. Fouvry–Iwaniec (J. Number Theory 33 (1989) 311–333): a busca por texto aberto devolveu só referências. Em cada caso o **enunciado** foi lido em fonte aberta que o cita (§4), e **conferi as hipóteses** nas somas de §4.2 e §4.3 de `RES-T-292` com as faixas de `H`, `M`, `N` e `H'`. **Nenhuma hipótese é violada.** Como nenhum original foi lido, **a segunda cláusula do critério de morte não pode disparar**, e isso fica declarado: ausência de disparo não é confirmação no original.
3. **Fouvry–Iwaniec substituído por prova direta.** Para o caso usado (`α = β = 1`, `H' ≠ M` em geral) provei a contagem por argumento elementar de uma página (§5), com constantes explícitas `27` e `48,8`, e testei por força bruta em 315 células com `A ≠ B` (inclusive `A/B` de `1/16` a `64`): **0 violações**. Isto **dispensa** o Lema 1 de Fouvry–Iwaniec nesta derivação.
4. **Estado final da cadeia.** Com §§2–5, a cota `Σ_{p≤C√x} ln p·ψ(x/p) ≪ x^(11/24+ε)` de `RES-T-292` depende agora de: (i) enunciados de Vaaler e de van der Corput lidos só em fontes secundárias; (ii) identidade de Vaughan e classificação tipo I / tipo II (`RES-T-292` §4.1, classificação por leitura minha); (iii) as provas escritas aqui e em `RES-T-292`, ainda sem terceiro leitor. **Não** depende mais de LWY 4.1, de Ma–Wu (5.16), do Lema 1 de Fouvry–Iwaniec, nem de esboço de Perron.

## 2. Pré-registro e critério de morte

**Critério de morte (`tarefa.md`, literal):** *abandona se a separação por Perron com `T = D²` não fechar o custo em `x^ε` (erro de truncamento `≫ x^(11/24)` em `D ≈ √x`), ou se algum dos três lemas, lido no original, exigir hipótese que as somas de §4.2 e §4.3 violam.*

- **Cláusula 1: não disparou.** Medida em §3 e `perron-custo.js`.
- **Cláusula 2: não pode disparar nesta entrega.** Nenhum original foi lido; as hipóteses lidas nos enunciados secundários valem (§4). Se alguém com acesso abrir Vaaler, Graham–Kolesnik ou Fouvry–Iwaniec e a hipótese for outra, a cláusula passa a ser aplicável àquele lema, e eu **não** fiz essa leitura.
- **A ordem do dono** ("Sim, rodar T-293", 2026-11-23, em chat) mandou executar; **não** dispensa o critério, e não o usei como licença: a cláusula 1 foi medida e só então a entrega seguiu.

**Pré-registro por script.** Cada `codigo/*.js` traz hipótese, predição, critério de sucesso e de morte no cabeçalho, gravados antes da primeira execução do arquivo (verificável só pelo cabeçalho, não por data de arquivo: mesma lacuna declarada em `RC-T-288`). **Exceções declaradas:** (a) `lemas-numerico.js` teve o relatório de Vaaler alterado depois da primeira execução (§7, item 1); (b) `perron-numerico.js` teve a escolha das caixas `(M,N)` corrigida depois de a primeira execução produzir caixas que não cruzavam `(A,B]` (§7, item 2). Nenhum critério de morte foi alterado.

## 3. Separação por Perron, por inteiro

**Notação.** `ψ(t) = {t} − 1/2`; `x ≥ 3`; `D = x^d`; `A`, `B` meio-inteiros com `D ≤ A < B ≤ 2,001·D` (blocos de `RES-T-292` §4.1: `A_j = ⌊y*/2^j⌋ + 1/2`). `a_m` suportado em `m ∈ (M,2M]`, `b_n` em `n ∈ (N,2N]`, `|a_m|,|b_n| ≤ x^ε`. A caixa **cruza** `(A,B]` sse `MN < B` e `4MN > A` (só essas entram; as outras têm soma vazia). Logo `A/4 < MN < B` e todo `k = mn` da caixa satisfaz `A/4 < k < 4B ≤ 8,004·D`.

`Σ(A,B) := Σ_{m,n, A<mn≤B} a_m b_n ψ(x/(mn))`. `c := 1/ln x`, `T := D²`.

**Lema P1 (Perron truncado; prova minha).** Para `y > 0`, `y ≠ 1`, `c > 0`, `T > 0`, com `I(y) := (1/2πi)∫_{c−iT}^{c+iT} y^s ds/s`:
`|I(y) − 1_{y>1}| ≤ y^c / (π T |ln y|)`.

*Prova.* Caso `y > 1`: o integrando é meromorfo com polo simples em `s = 0`, resíduo `1`. Fecha-se o retângulo `[−U,c]×[−T,T]`. O lado esquerdo contribui, em módulo, `≤ (1/2π)·2T·y^(−U)/U → 0` quando `U → ∞`. Cada lado horizontal contribui `≤ (1/2π)(1/T)∫_{−∞}^c y^σ dσ = y^c/(2πT ln y)`. Logo `|I − 1| ≤ y^c/(πT ln y)`. Caso `y < 1`: fecha-se à direita (`y^σ → 0`), sem polo; os dois lados horizontais dão `|I| ≤ y^c/(πT|ln y|)`. ∎

Esta forma **não usa `min(1,·)`**: não é necessária porque, nos extremos meio-inteiros, `T|ln(Y/k)| ≥ T/(16,02·D)·(…)` é grande (abaixo).

**Proposição P2 (separação).** Nas hipóteses acima,
`Σ(A,B) = Σ_{Y∈{B,A}} ± (1/2π)∫_{−T}^{T} Y^(c+it)/(c+it) · S(t) dt + E`, `S(t) := Σ_{m,n} a_m m^(−c−it) · b_n n^(−c−it) · ψ(x/(mn))`,
com `|E| ≤ E1 := Σ_{Y∈{A,B}} Σ_k W_k (Y/k)^c / (πT|ln(Y/k)|)` e `W_k := Σ_{mn=k}|a_m b_n|·|ψ| ≤ ½ x^(2ε) d(k)`.
Em consequência
`|Σ(A,B)| ≤ 2F · sup_{|t|≤T}|S(t)| + E1`, `F := Y^c·asinh(T/c)/π`.

*Prova.* Aplica-se o Lema P1 com `y = Y/k` a cada `(m,n)` e multiplica-se por `a_m b_n ψ(x/(mn))`; `1_{k≤Y} = 1_{Y/k>1}`. A parte principal é a integral escrita, onde `(Y/mn)^s = Y^s m^(−s) n^(−s)` **separa** `m` de `n`: as fases `m^(−it)` e `n^(−it)` entram nos coeficientes, que continuam suportados nas mesmas faixas e com `|a_m m^(−c−it)| ≤ |a_m|`, `|b_n n^(−c−it)| ≤ |b_n|` (pois `m^(−c) ≤ 1`), **uniformemente em `|t| ≤ T`**. O resto é `E`. Para o módulo da integral: `(1/2π)∫_{−T}^T |Y^(c+it)/(c+it)|dt = Y^c asinh(T/c)/π = F`. ∎

**Erro `E1`, explícito.** Para `k` da caixa e `Y ∈ {A,B}`: `Y/k < 4B/A ≤ 8,004`, logo `(Y/k)^c ≤ 8,01^c`; e `|ln(Y/k)| ≥ |Y−k|/max(Y,k) ≥ |Y−k|/(8,004·D)` (de `ln(1+u) ≥ u/(1+u)`), com `|Y−k| ≥ 1/2` por `Y` meio-inteiro e `k` inteiro. Então
`E1 ≤ 8,01^c · (8,004·D)/(πT) · x^(2ε) · Σ_{k<8,004D} d(k)/|Y−k|`, e `Σ_k 1/|Y−k| ≤ 2(2 + ln(16,01·D+1))`; com `d(k) ≪ x^ε`: **`E1 ≪ x^(3ε)·ln x · D/T = x^(3ε) ln x / D`** para `T = D²`.
O cálculo numérico com `d(k)` real (soma exata, `D` até `2,5e6`) e estimativa rotulada acima disso está em `tabelas/perron-custo.saida.txt`.

**Custo, tabela** (`node codigo/perron-custo.js`, quantidades: `F` adimensional; `E1` absoluto, cota do erro de truncamento; `x^(11/24)` absoluto):

| `x` | `d` | `D` | `F` | `F/ln x` | `E1` | `E1/x^(11/24)` |
|---|---|---|---|---|---|---|
| `1e10` | `3/7` | `1,931e4` | `11,867` | `0,5154` | `2,175e−2` | `5,68e−7` |
| `1e10` | `1/2` | `1,000e5` | `14,525` | `0,6308` | `6,563e−3` | `1,71e−7` |
| `1e12` | `1/2` | `1,000e6` | `17,029` | `0,6163` | `9,965e−4` | `3,15e−9` |
| `1e14` | `1/2` | `1,000e7` | `19,520` | `0,6055` | `1,090e−4` (estimativa) | `4,18e−11` |
| `1e16` | `1/2` | `1,000e8` | `22,001` | `0,5972` | `1,344e−5` (estimativa) | `6,24e−13` |
| `1e30` | `1/2` | `1,000e15` | `39,231` | `0,5679` | `3,883e−12` (estimativa) | `6,91e−26` |

**O que isso significa.** O custo da separação é **um fator `2F ≈ 1,2·ln x`**, absorvido por `x^ε`, e um erro aditivo `≪ x^(−1/2+ε)`. Expoentes exatos (`expoentes-t293.js`, frações): erro `x^(−d)` com `−d ≤ −3/7 < 11/24` em `d ∈ {3/7, 6/13, 47/100, 1/2}`; `T = x^τ` precisa de `τ ≥ d − 11/24`, isto é, `τ ≥ 1/24` em `D = √x`, e `T = D²` tem `τ = 2d ≥ 6/7`.

**Ordem que importa** (aponta de `RC-T-292` achado 3, conferido): primeiro Perron, depois Vaaler. Perron produz a soma sobre a **caixa inteira** `m ∈ (M,2M]`, `n ∈ (N,2N]`, onde o majorante `R_H ≥ 0` de Vaaler soma sem restrição hiperbólica; se Vaaler vier antes, o majorante fica na região `mn ≤ Y` e a separação não funciona. Com Perron antes, o termo `D/H` de Vaaler é `Σ_{m,n}|a_m b_n|R_H(x/(mn)) ≤ x^(2ε)(MN/(2H+2) + (H+1)^(−1)Σ_h|Σ_{m,n}e(hx/(mn))|)` e o segundo pedaço é a mesma soma bilinear com coeficientes `1`.

**Controle numérico da fórmula** (`node codigo/perron-numerico.js`): 18 células `x ∈ {3001, 4999, 12007}`, três caixas `(M,N)` por `x`, coeficientes `±1` aleatórios, `T ∈ {D, D²}`; compara a soma direta `Σ_{A<mn≤B}` com a integral de Perron calculada por quadratura (Simpson); **0 violações** da cota por termo; maior razão `erro/cota = 0,534`; com `T = D²` o erro cai de `O(10⁻¹)` a `O(10⁻³)`. **O que exercita:** o Lema P1 e a Proposição P2 em tamanho pequeno; **não** exercita a cota assintótica.

## 4. Os três lemas: onde foram lidos, com que profundidade, e as hipóteses

### 4.1 Vaaler (Graham–Kolesnik Teorema A.6)

**Profundidade.** Original `[NÃO LIDO]`: `https://www.ams.org/journals/bull/1985-12-02/S0273-0979-1985-15349-2/` e o PDF devolveram **HTTP 403** a `curl` (agente padrão) e ao `WebFetch`; não usei espelho nem outro caminho. Graham–Kolesnik (livro): `[NÃO OBTIDO]`. **Enunciado `[LIDO — enunciado completo e atribuição]`** em Nowak, arXiv 0809.3924 v1, §4 Lema 1 (PDF sha256 `8731298818f3769dcc3a098f02ce81e0e05fa512d7eb78a8d489070a3f992367`; o texto atribui a Vaaler [19] e remete a Graham–Kolesnik), e em LWY Lema 2.3 (arXiv 2105.10844 v1, sha256 do PDF `8da5a58a…d93d24`). "Original não lido; enunciado conferido em Nowak Lema 1 e LWY Lema 2.3."

**Enunciado lido.** Para `w ∈ ℝ`, `H ∈ ℤ⁺`: `|ψ(w) + Σ_{h=1}^H (1/(πh)) ρ(h/(H+1)) sin(2πhw)| ≤ 1/(2H+2) + Σ_{h=1}^H (1/(H+1))(1 − h/(H+1)) cos(2πhw)`, com `ρ(ξ) = πξ(1−ξ)cot(πξ) + ξ`; o lado direito é o núcleo de Fejér dividido por `2H+2` (≥ 0).

**Hipóteses nas somas.** `w = x/(mn) ∈ ℝ` (real, positivo); `H` inteiro `≥ 1`: tipo I, `H = ⌈D^(7/9) x^(−1/3)⌉ ≥ 1` sse `D ≥ x^(3/7)`; tipo II, `H = ⌊D⌋ ≥ 1`; arredondar muda `H` por fator `≤ 2`, sem efeito nos expoentes. Os coeficientes: `ρ ∈ [0,1]` (pois `πξ cot πξ ≤ 1`), logo `|c_h| ≤ 1/(2π h)`. **Todas valem.** **Conferência pontual** (`node codigo/lemas-numerico.js`): `H ∈ {1,2,3,5,10,40}`, 1 200 000 pontos `w` (varredura fina de `[0,1)` mais pontos aleatórios em `[−20,20]`): **0 violações**; `max(|ψ+Σ| − majorante) ≤ 2,6e−17` (ruído de ponto flutuante); a igualdade é atingida nos saltos de `ψ`, isto é, a desigualdade é justa. **O que isso exercita:** que o enunciado transcrito é verdadeiro como desigualdade pontual (um erro de transcrição de `ρ`, do fator `1/(πh)` ou do majorante teria produzido violações); **não** exercita a prova.

### 4.2 Teste da segunda derivada de van der Corput (Graham–Kolesnik Teorema 2.2; `α` e `λ₂`)

**Profundidade.** Original (Graham–Kolesnik, livro; Titchmarsh) `[NÃO OBTIDO]`. **Enunciado `[LIDO — enunciado]`** em Ding, arXiv 2211.10621 v1, Lema 2.1 (PDF sha256 `17bb28ab3418546e49858d0999415438b110b02b64c97c6e2d060d6c79e2fd4f`), que o atribui a Graham–Kolesnik Teorema 2.2: `a < b`, `f` com segunda derivada contínua em `[a,b]`, `μ > 0`, `α > 1`, `μ ≤ |f''| ≤ αμ` ⇒ `Σ_{a<n≤b} e(f(n)) ≪ α(b−a)μ^(1/2) + μ^(−1/2)`. **Ressalva de profundidade:** a extração de texto do PDF de Ding perdeu os símbolos e a posição exata de `α` na linha (lê-se só o resultado `… (b−a) … 1/2 …`); a forma com `α` multiplicando `(b−a)μ^(1/2)` é a que `RC-T-292` achado 4 também registra a partir de três citações secundárias, e é a que o teste numérico usa. Eu **não** reconstruí a prova do lema.

**Hipóteses nas somas**, com as constantes corrigidas (o `λ₂` de `RES-T-292` §4.2 (ii), `hxm²/(4D³)`, é `0,25000` e a conta exata dá `2/2,001³ = 0,24963` com `B = 2,001D`: usa-se o mínimo exato abaixo; **diferença de 0,15 % que não muda nenhum expoente**):

| soma | `f` | intervalo | `λ` (mínimo de `f''`) | `α` | razão `λ^(−1/2)/(L·λ^(1/2)) = 1/(Lλ)` |
|---|---|---|---|---|---|
| tipo I, `m ≤ D^(1/3)` | `hx/(mn)` | `n ∈ (A/m, B/m]`, `L = (B−A)/m ≍ D/m` | `2hx m²/B³` | `(B/A)³ ≤ 8,02` | `= B³/(2hxmD)·(D/(B−A)) ≤ 4,01·D²/(hxm) ≤ 4,01 C²` |
| tipo II, par `(h,m),(h',m')` | `g/n`, `g = x(u−u')`, `u = h/m` | `n ∈ (N,2N]`, `L = N` | `|g|/(4N³)` | `8` | `= 4N²/|g| < 4(MN)²/x ≤ 16,03 C²` quando `|u−u'| > 1/M²` |

Em ambos o ponto delicado é que o segundo termo `λ^(−1/2)` **não domine** o primeiro, e é **aí** que `D ≤ C√x` entra: sem ela aparece o termo `x^(−1)D²` de (4.10) de LWY. As razões acima são `O(C²)`, logo `E ≪_C α·L·λ^(1/2)`. As outras hipóteses: `f''` contínua e de sinal fixo em `[a,b]` (vale: `f'' = 2g/n³ > 0`, `n ≥ N ≥ 1`); `α > 1` (sim, `8` e `8,02`); `λ > 0` (sim, pois `|g| > x/M² > 0` e `h ≥ 1`); o intervalo é de comprimento `> 0` (tipo I: `L ≥ D^(2/3) ≫ 1`). O peso `log n` do tipo I entra por soma parcial: a cota vale para todo subintervalo de `I_m`, com `α` e `λ` do intervalo maior (o majorante é monótono em `L`).
**Caso extremo conferido.** No tipo II, `u = u'` (`g = 0`) é a diagonal e **não** usa o teste (cota trivial `N`); a separação diagonal / não-diagonal é o limiar `|u−u'| ≤ 1/M²` de §5.

**Controle numérico** (`lemas-numerico.js`, semente `20261123 ^ 2931`): `R = |Σ|/(αLλ^(1/2) + λ^(−1/2))`. Tipo II: 20 000 pares `(N,g)` com `N ∈ {2⁴…2¹¹}`, `g ∈ [0,1; 3·10⁶]`: `R_max = 0,346`. Tipo I: 2 500 pares `(x,D,m,h)` com `x ∈ [10⁸,10¹¹]`, `D ≤ √x`: `R_max = 0,190`; maior `1/(Lλ) = 2,84 ≤ 4,01`. **O que exercita:** que o enunciado com o `α` multiplicando `L λ^(1/2)` e constante `1` é folgado nas fases reais, e que as razões de hipótese ficam abaixo de `4,01C²`; **não** é prova do lema.

### 4.3 Contagem de Fouvry–Iwaniec

**Profundidade.** Original (J. Number Theory 33 (1989) 311–333, Lema 1) `[NÃO LIDO]`: a busca (`WebSearch`, consulta literal do título completo com autores, ano e páginas) devolveu referências, o registro MaRDI `Q1262889` e o zbMATH `Zbl 0687.10028`, sem texto. **Enunciado `[LIDO — enunciado]`** em Baker–Banks, arXiv 1203.5884, Lema 7 (PDF sha256 `24eb5b329cb55079a1d2fc3c82837284db0db50f8d6e039ffa9bfe61c09549bc`) e em LWY Lema 2.1: para `α, β ∈ ℝ*`, `K, L ≥ 1`, `C > 0`: `#{(k,k',ℓ,ℓ'): k,k'∼K, ℓ,ℓ'∼L, |(k/K)^α(ℓ/L)^β − (k'/K)^α(ℓ'/L)^β| ≤ C} ≪_{α,β} KL log(2KL) + K²L²C`. As duas formulações (esta e a de LWY, `|(m/m̃)^α − (n/ñ)^β| ≤ Δ`) são equivalentes ao enunciar `h/m` e `h'/m'`; para `α = 1`, `β = −1`, `k = h`, `ℓ = m`, `K = H'`, `L = M`: `|u−u'| ≤ Δ_u` ⇔ `C = MΔ_u/H'`, o que dá `H'M log + H'M³Δ_u`, a forma que `RES-T-292` §4.3 (c) usa. **Hipóteses:** `K, L ≥ 1` reais (nada exige `K ≈ L`), `α,β ≠ 0`; **nas somas** `K = H' ∈ [1,D]`, `L = M ≥ D^(1/3)/2 ≥ 1`: valem, inclusive `H' ≠ M`. Como o original não abre, **substituí a citação por prova direta** (§5), e a testei com `H' ≠ M`.

## 5. Contagem, prova direta e teste do caso `H' ≠ M`

**Lema C (prova minha; só `α = β = 1`).** Para reais `A, B ≥ 1` e `Δ ≥ 0`, seja `N(A,B;Δ) := #{(a,a',b,b') ∈ ℤ⁴ : a,a' ∈ (A,2A], b,b' ∈ (B,2B], |a/b − a'/b'| ≤ Δ}` (uso: `a = h`, `a' = h'`, `b = m`, `b' = m'`, `Δ = Δ_u`). Com `S = min(A,B)`:
`N(A,B;Δ) ≤ 27·AB(1 + ln 2S) + 48,8·Δ·AB³`.

*Prova.* A condição implica `|ab' − a'b| ≤ Δ·bb' ≤ 4ΔB² =: K`. Separa-se `k := ab' − a'b = 0` de `k ≠ 0`.

*`k = 0`.* `g = mdc(a,a')`, `a = gα`, `a' = gα'`, `mdc(α,α') = 1`; de `αb' = α'b` segue `b = tα`, `b' = tα'`. Como `gα, gα' ∈ (A,2A]`, `α'/α ∈ (1/2, 2)`; e `α ≤ 2A/g ≤ 2A`, `α ≤ 2B/t ≤ 2B`, logo `α ≤ 2S`. Dado `α`: há `< 5α/2` valores de `α'`, `≤ A/α+1 ≤ 3A/α` de `g` (pois `α ≤ 2A`), `≤ 3B/α` de `t`. Assim `Z ≤ Σ_{α≤2S}(5α/2)(3A/α)(3B/α) = 22,5·AB·Σ_{α≤2S}1/α ≤ 27·AB(1 + ln 2S)`.

*`k ≠ 0`.* Suponha `A ≤ B` (o caso `A > B` é simétrico, trocando `(a,a')` por `(b,b')`). Fixe `(a,a')`, `g = mdc(a,a')`. Há `≤ 2K/g` valores de `k ≠ 0`, `|k| ≤ K`, múltiplos de `g` (os demais não têm solução). Para cada tal `k`, as soluções de `ab' − a'b = k` formam `(b,b') = (b₀,b₀') + s(a/g, a'/g)`, e `b` percorre uma progressão de razão `a/g` em `(B,2B]`: `≤ Bg/a + 1` valores. Logo `N_{≠0} ≤ Σ_{a,a'}(2K/g)(Bg/a + 1) = 2KB·Σ_{a,a'}1/a + 2K·Σ_{a,a'}1/g`. Agora `Σ_{a∈(A,2A]}1/a ≤ ln(2 + 1/⌊A⌋) ≤ ln 3 < 1,1` (soma de Riemann para `A ≥ 1`), e `Σ_{a,a'∈(A,2A]}1/mdc(a,a') ≤ Σ_{g≥1}(1/g)(2A/g)² = 4ζ(3)A² < 5A²` (o número de múltiplos de `g` em `(A,2A]` é `≤ 2A/g`). Então `N_{≠0} ≤ 2,2·KAB + 10·KA² ≤ 12,2·KAB` (pois `A² ≤ AB`) `= 48,8·ΔAB³`. ∎

**Consequência para §4.3 de `RES-T-292`.** Com `A = H'`, `B = M`: pares com `|u−u'| ≤ 1/M²`: `N ≤ 27H'M(1+ln 2S) + 48,8H'M ≪ H'M log x`; pares com `|u−u'| ≤ 2Δ₀`: `N ≪ H'M log x + H'M³Δ₀`. É exatamente a contagem de (c), **sem** Fouvry–Iwaniec, para todo `H' ≥ 1` e `M ≥ 1` (a soma sobre os `≤ log x` choques diádicos de `Δ₀` multiplica o termo `H'M log x` por `log x`, absorvido em `x^ε`).

**Teste do caso `H' ≠ M`** (`node codigo/contagem-elementar.js`; quantidade: `N` é contagem absoluta de quádruplas, a cota é o lado direito do Lema C): 315 células `A ∈ {1,2,4,…,256}`, `B ∈ {4,8,16,32,64}`, 7 valores de `Δ` por par; inclui `A/B` de `1/64` a `64`.
- **Ground truth no output:** `π(10⁶) = 78498`; `N(Δ=0)` por força bruta contra `Σ_n r(n)²` em 4 pares `(A,B)` (inclusive `A ≠ B`); `N(Δ>0)` rápido contra enumeração ingênua dos quatro índices em 5 células pequenas: todos `OK`.
- **Resultado:** `0` violações do Lema C; **maior razão `N/cota = 0,0441`** (folga de `22×`: a cota é pessimista); a razão `N/(AB ln(2AB) + ΔAB³)` (a forma de LWY/Fouvry–Iwaniec com constante 1) tem máximo `1,6956` em `A > B`, `1,7610` em `A = B`, `1,7751` em `A < B`: sem tendência com `A/B`. **Isto cobre o caso que `RC-T-292` achado 2 apontou como não testado.** **O que exercita:** o Lema C e a constante efetiva da forma de Fouvry–Iwaniec em `A, B ≤ 256`; **não** é prova da forma de Fouvry–Iwaniec para `α, β` gerais nem para `A, B` grandes (a prova do Lema C vale para todos).

## 6. Fechamento de §4.3 de `RES-T-292` com os pedaços novos, e a álgebra de expoentes

Notação corrigida de §4.3 (e) (`RC-T-292` achado 7): com `κ = λ = 1/2`, **`|S(H')|² ≪ x^ε[ H'MN²K + x^(1/2)H'^(5/2)M^(3/2)N^(1/2)K^(−1/2) ]`**, para `1 ≤ K ≤ H'M` (o fator `NK` de Cauchy–Schwarz já está incluído: `(x/N)^(1/2)(H'/M)^(3/2)K^(−3/2)·H'M³·NK`). A forma de `RES-T-292` com `K^(−1−κ)` e `N^(1+λ−2κ)` era a mesma soma **antes** de multiplicar por `K`.

**Álgebra, frações exatas** (`node codigo/expoentes-t293.js`, 107 linhas `OK`, 0 `FALHA`; quantidade: expoente `e` com cota `x^e`; `D = x^d`, `M = D^μ`, `N = D^(1−μ)`, `H' = x^η`): grade `d ∈ {3/7, 6/13, 47/100, 1/2}`, `μ ∈ {1/3, 2/5, 5/12, 1/2}`, `η ∈ {0, d/3, d/2, 2d/3, d}` (isto é, `H'` de `1` a `D`; **`H' ≠ M` em quase todas as células**), `K = x^k` escolhido por balanço e **clampado em `[1, H'M]`**:
- as 80 células satisfazem `|S|/H' ≤ x^(max((2+7d)/12, 5d/6))`; máximo da grade = `11/24` (em `d = 1/2`, `μ = 1/2`, qualquer `η`); **nenhuma célula precisou do clamp** (0 em `K = 1`, 0 em `K = H'M`);
- `K* ≤ H'M` ⇔ `M^(2/3)N ≥ x^(1/3)`, **independente de `H'`**; o expoente de `M^(2/3)N` é `≥ 5/13 > 1/3` nas 16 células `(d,μ)`; o limiar é `d ≥ 2/5`, contido em `d ≥ 3/7`.
- `K* ≥ 1` vale para todo `H' ≥ 1` e `D` grande (`K* ≥ H' D^(1/9)/(2^(4/3)C^(2/3))`, conta minha, **sem comando**: a grade só dá `K* ≥ 1` nas 80 células).
**O que o ancoramento exercita:** a aritmética dos expoentes e a faixa de `K*`; **não** exercita a validade dos lemas. Uma mudança do par `(κ,λ)` move as igualdades (o script não é tautologia sobre o par escolhido).

## 7. Anomalias e correções de percurso

1. **`lemas-numerico.js`, primeira versão.** O relatório de Vaaler imprimia `Infinity` para `H = 1,3`: a razão `|ψ+Σ|/majorante` era `~10⁻¹⁷/0` nos pontos em que o núcleo de Fejér se anula. Corrigi o relatório para a razão só onde `majorante > 10⁻³`, mais `max(|ψ+Σ| − majorante)`; o critério de morte (violação pontual) não foi alterado e nunca disparou. A primeira versão do bloco do tipo I (20 000 iterações) estourou o tempo; reduzi a 2 500 e a faixa de `x` a `[10⁸,10¹¹]` (e declarei acima).
2. **`perron-numerico.js`, primeira versão.** As caixas `(M,N) ∈ {(8,8),(4,16),(6,10)}` não cruzavam `(A,B]` para `x` pequeno (soma direta `= 0,0000`), o que torna a célula vazia, não um teste. Troquei por caixas com `MN ≈ D/1,5` (`MN` e `4MN` cruzam `A` e `B`). Registro a primeira saída como descartada; o critério de morte não mudou.
3. **Constantes de `RES-T-292` (menores, sem efeito em expoente):** `λ₂ = hxm²/(4D³)` é `0,25000` e o mínimo exato com `B = 2,001D` é `0,24963`; a razão `2D²/(mhx) ≤ 2C²` de §4.2 (ii) é `4,01·D²/(hxm) ≤ 4,01C²` com o `λ` exato (§4.2 acima). Vai em `propostas.md` como oportunidade de defeito.
4. **Nada surpreendente** nos números: razões de Perron `≤ 0,534`, razões de Lema C `≤ 0,0441`, razões de van der Corput `≤ 0,346`; os testes não são adversariais (coeficientes `±1` aleatórios; `a_m = b_n = 1` não foi testado em Perron).

## 8. Limitações e o que ficou de fora

- **Nenhum original dos três lemas foi lido.** Vaaler 1985 (403), Graham–Kolesnik (livro), Fouvry–Iwaniec (sem texto aberto). O Lema de Fouvry–Iwaniec foi **substituído** por prova direta; Vaaler e van der Corput continuam **citados**, com enunciado lido em fontes secundárias e hipóteses conferidas. A posição exata de `α` no enunciado de van der Corput vem de leitura secundária com perda de símbolos (§4.2).
- **Kusmin–Landau, Vaughan 1980 e a identidade de Vaughan:** não relidos nesta tarefa (a identidade foi conferida por `RES-T-292` §4.1 até `n ≤ 40000`; a classificação em tipos I e II continua leitura, sem comando).
- A prova cobre `x^(3/7) ≤ D ≤ C√x` (herdado). Não cobre `D` até `x^(2/3)` de LWY.
- Em `E1`, para `D > 2,5e6` o `perron-custo.js` usa `d(k) ≤ ln(8D)+1` **em média**, rotulado como estimativa e não como cota; a cota rigorosa é `d(k) ≪ x^ε` (analítica).
- `K* ≥ 1` para todo `H' ≥ 1` e `D` grande: conta minha, sem comando (a grade confirma só as 80 células).
- Os testes numéricos conferem enunciados e constantes em tamanhos pequenos; **não** discriminam expoentes (razões muito abaixo de `1`).
- Tempos: cada script `< 6 s` de parede nesta máquina; `%CPU` e razão CPU/parede **não** registrados (OP-440).

## 9. A estrutura abstrata deste resultado se aplica a outra frente?

**Sim.** Estrutura: *soma bilinear sobre região hiperbólica `A < mn ≤ B` com fase suave `F(x/(mn))` é separada por Perron truncado (`T` pequeno, polinomial em `D`, extremos meio-inteiros) antes de qualquer transformada de Fourier na variável da fase; a contagem de quádruplas `(h,h',m,m')` com `|h/m − h'/m'|` pequeno é elementar para `α = β = 1`.* Frentes candidatas: (a) `C-073`/`C-094` e `LAB-CRIVAGEM-KUMMER-ALTAS-DIMENSOES` (mesma estrutura com `g` trocada); (b) a família `Σ_{n≤x} f([x/n])`; (c) qualquer soma de Vaughan com fase `x/(mn)`. Custo de testar: baixo (as ferramentas desta entrega valem com `ψ` trocada; o Lema C não depende de `ψ`). **Risco de falsa analogia:** médio — `ψ` tem série de Fourier com `|c_h| ≪ 1/h`; outras funções perdem o par `(1/2,1/2)` e exigem Erdős–Turán com perda de expoente. Transferência gera hipótese, não prova.

## 10. Reprodução e digests

```
node research/tarefas/T-293/outbox/codigo/expoentes-t293.js     > research/tarefas/T-293/outbox/tabelas/expoentes-t293.saida.txt      # < 1 s
node research/tarefas/T-293/outbox/codigo/contagem-elementar.js > research/tarefas/T-293/outbox/tabelas/contagem-elementar.saida.txt  # ~2 s
node research/tarefas/T-293/outbox/codigo/perron-numerico.js    > research/tarefas/T-293/outbox/tabelas/perron-numerico.saida.txt     # ~2 s
node research/tarefas/T-293/outbox/codigo/perron-custo.js       > research/tarefas/T-293/outbox/tabelas/perron-custo.saida.txt        # ~5 s (crivo de divisores até 2e7)
node research/tarefas/T-293/outbox/codigo/lemas-numerico.js     > research/tarefas/T-293/outbox/tabelas/lemas-numerico.saida.txt      # ~4 s
```
Os cinco scripts foram embrulhados em `principal()` (com `if (require.main === module)` e `module.exports`) por exigência do portão de entrega `CODIGO_SEM_INTERFACE`; as saídas ficaram idênticas, e os digests abaixo são os da versão final. Reexecução conferida: as cinco saídas reproduzidas por `diff` (após `tr -d '\r'`) contra `tabelas/`, sem diferença. Digests `sha256`, convenção **LF** (arquivos gravados em LF; `tr -cd '\r' < arquivo | wc -c` = 0 em todos):
- `expoentes-t293.js` `24e25884ffefb1ade919819f2452e58adf21a2704bfe40b7ca7c79bb2f4d1014`
- `contagem-elementar.js` `6425f92346905a442225bc1f43926fbe2a6304a003e77defcba1b59a4afa46f6`
- `perron-numerico.js` `81ec5b38c3ed0178cd1eb11e318f8b8ec9916d6431e8757dd6895a66e97ffa3b`
- `perron-custo.js` `8879e860e554b6a7a5d9cedc79e84153e1df66511094c3d9ce6298282a07ad5a`
- `lemas-numerico.js` `16d2f21adae53a2241cb7688e5b884218205050c0e7195a5e9e55d5329bc945f`
- saídas: `expoentes-t293` `38b2546220165a6d20310a82812cf4875b0ab20acd80e38d0ca93f101964daa8`; `contagem-elementar` `95c499ee8143c183787f5e906d289b5226f4c8a094444fa5c99915f404b1db4d`; `perron-numerico` `d0b53b37875c6356b7403b819d4e0428a4c5ce29972ef43aed7f96d72d73ca5a`; `perron-custo` `77f0833db643198aa2591fc43686f39709c39dff4e5197fca17ff828cc8d2ef0`; `lemas-numerico` `d80af74be682600f8363ea4601334f25c5b99c834dcfa69cadf30fa479ff682a`.

[relato: os decimais com vírgula deste documento vêm das saídas em `tabelas/*.saida.txt`, que usam ponto decimal (por exemplo `11.867`, `0.5154`, `1.6956`, `1.7610`, `1.7751`); `0,24963` é `2/2,001³` e vem de `node -e "console.log(2/2.001**3)"` = `0.24962537468773427`; `1 200 000` é `pontos=1200000` em `tabelas/lemas-numerico.saida.txt`; `2 500` é o `it<2500` de `codigo/lemas-numerico.js`; os identificadores arXiv `0809.3924`, `1203.5884` e `2211.10621` são os que baixei por `curl` e abri por `pdftotext`.]

**Fontes lidas na etapa 0 (antes do congelamento; cópias no scratchpad, declaradas em `Exclusoes`):** LWY arXiv 2105.10844 v1 (PDF `8da5a58a…d93d24`; ar5iv `db2e2876…f5d028c95`): Lemas 2.1–2.3, Prop. 3.1, 4.1 (relido); Nowak arXiv 0809.3924 v1 (`87312988…992367`); Baker–Banks arXiv 1203.5884 (`24eb5b32…49b`); Ding arXiv 2211.10621 (`17bb28ab…2d1f`). Os arXiv 2205.08773, 2303.12347 e 2109.01382 de `OP-985` **não foram reabertos por mim**: só o relato de `OP-985` os registra, e nada desta entrega depende deles.
