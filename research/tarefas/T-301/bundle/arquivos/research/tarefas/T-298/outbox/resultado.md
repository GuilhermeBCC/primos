---
id: RES-T-298
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-298
ator: cientista-t298
criado_em: 2026-11-24
atualizado_em: 2026-11-24
---

# RES-T-298 — Sander 1992 (Crelle 430, Teorema 3): H1* sai dele? (OP-993)

**Estado de execução: `passou` (o critério de morte não disparou, §2). Rigor: R2** — a leitura do corpo é completa nas páginas que sustentam a dedução; a dedução de H1\* é **minha, escrita aqui, e não foi revista por ninguém**; o número só confere sanidade. `passou` significa apenas que o critério pré-registrado foi aplicado à letra; **não** é H1 provada, claim confirmado nem promoção. Esta entrega não aplica nada: as notas saem prontas em `propostas.md`.

## 1. Veredito

1. **O que `A(P,x)` é.** `A(X,Y) = (log X / log Y)²`, definida na **§2, p. 2** (não na §3). Logo `A(P,x) = (log P / log x)²`, e `c` é uma constante positiva **não explícita** que "pode mudar de valor" (§2, p. 2); as constantes implícitas dependem de `J` (§2) e de `ε` (enunciado).
2. **O erro é `o(π(P))`: sim**, com folga de potência. Com `J = 1`, `P = ⌊√N⌋`, `x = ⌊θN⌋`, `θ` fixo em `(0.1]`: `A(P,x) → 1/4`, e o erro é `≪ N^(1/2 − c/8 + o(1)) + N^(1/4 + ε/2) (log N)^4`, contra `π(P) ≍ √N / ln N`.
3. **H1\* sai do Teorema 3: sim, por dedução minha (§5), em duas linhas de partição**: identidade de camadas em `σ` (sem funções-degrau) e soma parcial de Abel para o peso `ln p`. Resultado: `Σ_{p≤⌊√N⌋} ln p · ψ(x/p) = O(N^(1/2 − δ))` com `δ > 0` **não efetivo** (vem do `c` de Sander). Isso é `o(√N)`, o que H1\* pede; **não** reproduz o expoente `6/13` de LWY.
4. **Profundidade da leitura (AGENTS §2.11).** `[LIDO — texto completo de Crelle 430, pp. 1–16, fórmulas pela imagem das páginas; pp. 17–20 (prova do Teorema 1 e referências) só pelo texto extraído]`; `[LIDO — Mathematika 39, pp. 1–4 pela imagem (§1, Teoremas 1–2, Lema 1, Corolário, início da §3); pp. 5–12 não lidas linha a linha]`. Citados e **não lidos**: Karatsuba [8] (Lema 1 de Crelle 430), Titchmarsh Lemas 4.2 e 4.8, Vaughan [16, 17], Davenport.
5. **A uma hipótese de leitura repousa a dedução:** que o `O(·)` do Teorema 3 é **uniforme em `σ`**. O enunciado não diz; eu a li das eqs. (33)–(38) (§4.2). É o ponto que o crítico deve atacar primeiro.

## 2. Critério de morte, aplicado à letra

> Abandona se o enunciado do Teorema 3 exigir `x` em uma classe que exclui `x = ⌊θN⌋` para algum `θ` racional fixo em `(0.1]`, ou se, lida a definição de `A(P,x)`, o termo de erro com `P = ⌊√N⌋` e `J = 1` não for `o(π(P))`; vira citação se a soma parcial fechar.

- **Cláusula 1 (classe de `x`): não disparou.** O enunciado (p. 14) não impõe nenhuma classe sobre `x`: só `2 ≤ P ≤ x^(1/J)`. Nenhuma condição de genericidade, medida total ou conjunto excepcional aparece no enunciado nem na prova. `x` entra na prova como parâmetro real (`f(x)` é função real, Lema 1; `T = T'h` real, Lema 2). A reafirmação do próprio autor em Mathematika 39 (Lema 1, p. 26) escreve o mesmo resultado com `n` **inteiro** e `P ≤ n^(1/J)`; portanto `x` inteiro está coberto literalmente.
- **Cláusula 2 (erro `o(π(P))`): não disparou** (§4).
- **Cláusula 3 (citação se a soma parcial fechar): fechou** (§5), sujeita à ressalva da uniformidade em `σ`.

## 3. Transcrição do Teorema 3 e do que o cerca

Crelle 430, p. 14, **Teorema 3**, conforme a imagem da página (a extração de texto perde as fórmulas):

> Seja `2 ≤ P ≤ x^(1/J)`, `σ = (σ_1, …, σ_J)` com `0 < σ_j ≤ 1` para `1 ≤ j ≤ J` e `D(σ) = D(σ; P, x) = card{ p ≤ P : {x/p^j} < σ_j (1 ≤ j ≤ J) }`. Então, para `ε > 0` arbitrário,
> `D(σ) = σ_1 ⋯ σ_J π(P) + O( P^(1 − cA(P,x)) + P^((J+2)/2 + ε) x^(−1/2) ) (log x)^(4J)`

A posição do fecha-parêntese de `O(` no impresso é ambígua; a reafirmação em Mathematika 39, Lema 1, p. 26, escreve `O((P^(1 − c₁(log P / log n)²) + P^((J+2)/2 + ε) n^(−1/2)) (log n)^(4J))`, com o fator `(log n)^(4J)` multiplicando **os dois termos**. Uso essa leitura (a mais fraca).

- **`x`:** não declarado como inteiro nem real; nenhuma classe. Mathematika 39 usa `n` inteiro.
- **`c`:** existe e é positivo; **não é explícito**. O `γ` da escolha `Δ = P^(−γA(P,x))` (p. 16) é "suficiente, `γ = γ(J) > 0`", também não explícito.
- **Uniformidade em `σ`:** não afirmada no enunciado. Lida na prova: `σ` só entra no termo principal `∏(B_j − A_j + Δ)`; o termo `R` das eqs. (36)–(38) (p. 15–17) vem do Teorema 2 aplicado a `Σ_{p≤P} e(x(m_1/p^{j_1} + …))` e **não depende de `A`, `B`**; `A, B` voltam só por (37)–(38), onde `|R|` aparece como a mesma quantidade. Leio, portanto, a cota como uniforme em `σ ∈ (0.1]^J`. É leitura, não comando (§2.10).
- **Uniformidade em `x`:** as constantes "dependem só de `J`" (§2, p. 2) e de `ε`; nenhuma dependência de `x` além dos fatores explícitos.
- **Dois casos triviais** da prova (p. 16): se `(log P)³ ≪ (log x)²` o termo `P^(1−cA)(log x)^(4J) ≫ P` e o teorema é óbvio; a prova só trabalha no caso `(log P)³ ≫ (log x)²`. Em `P = √N`, `x ≍ N`, estamos no segundo caso.
- **Estrutura da prova (lida):** Lemas 1–4 (Karatsuba–van der Corput) → Lema 5 (soma sobre inteiros `m ≤ M`) → Lema 6 (bilinear, `T`) → Lema 7 (Vaughan) → Lema 8 / Teorema 2 (`Σ_{n≤N} Λ(n) e(…)`, `N ≤ x^(1/J)`, e depois `Σ_{p≤N} e(…)` por soma parcial, p. 13) → Teorema 3 (Fourier de Vinogradov, funções `ψ_j` periódicas de classe de majorante/minorante, `Δ`, eqs. (33)–(38)).
- **Item de leitura que a prova não explicita:** o termo `P^(5/6) Δ^(−4) = P^(5/6 + 4γA)` das eqs. (36) vira `P^(5/6+ε)` e some. Para `A ≤ 1/J² ≤ 1` isso é absorvido por `P^(1 − cA)` se `γ` e `c` forem pequenos (`4γ + c ≤ 1/6`). Sander escolhe `γ` "suficientemente pequeno" mas não escreve essa condição. Registrado como lacuna de redação, não de mérito.

## 4. O erro é `o(π(P))`, a conta

Dados: `J = 1`, `P = ⌊√N⌋`, `x = ⌊θN⌋`, `θ ∈ (0.1]` fixo. Condição de `P`: `2 ≤ P ≤ x^(1/1) = x`, verdadeira para `N` grande (`√N ≤ θN`).

- `A(P,x) = (ln P / ln x)² → ((1/2) ln N / ln N)² = 1/4`. Logo `P^(1 − cA(P,x)) = P^(1 − c/4 + o(1)) = N^(1/2 − c/8 + o(1))`.
- `P^(3/2 + ε) x^(−1/2) (ln x)^4 ≍ N^(3/4 + ε/2) (θN)^(−1/2) (ln N)^4 ≍ N^(1/4 + ε/2) (ln N)^4`.
- `π(P) ≍ √N / ln N`. Razão do primeiro termo: `N^(−c/8 + o(1))`; do segundo: `N^(−1/4 + ε/2 + o(1))`. Ambas → 0. **O erro é `o(π(P))`.**

**O que a conta não diz.** O erro **só é menor que `π(P)` para `N` astronômico** por causa do fator `(log x)^4` e do `c` desconhecido. O termo **explícito** `x^(1/4) (ln x)^4` (com `ε = 0`, constante `1`, `P = √x`, `π(P) ≈ P / ln P`) só fica abaixo de `π(P)` quando `(ln x)^5 / 2 < x^(1/4)`, isto é, `ln x > 86.41` (`x > e^86.41 ≈ 3.4·10^37, conta `node -e Math.exp(86.41)` = 3.368e+37`; saída `tabelas/sander-discrepancia.tsv`, última linha, cruzamento duplo `1.23` e `86.41`, em que `1.23` é a região de `x` minúsculo). O Teorema 3 é, portanto, **qualitativo** para as escalas do projeto (`N ≤ 8·10^15`): ele prova `o(√N)`; não prediz nada numérico ali (§7).

## 5. Dedução de H1\* a partir do Teorema 3 (escrita por mim; não revista)

Notação: `ψ(t) = {t} − 1/2` (RES-T-288 §4.1). H1\* é `Σ_{p≤√N} ln p · ψ(aN/p) = o(√N)`, e para a forma fechada interessam `x ∈ {⌊θ_1 N⌋, …, ⌊θ_k N⌋, N}`. Fixo `θ_0 > 0` e tomo `x` inteiro com `θ_0 N ≤ x ≤ N`. Para `2 ≤ t ≤ P`, escrevo `D(σ; t) = D(σ; t, x)` (`J = 1`), `E(σ; t) = D(σ; t) − σ π(t)` e `E₀(t) = sup_{σ∈(0.1]} |E(σ; t)|`. O Teorema 3 (com a uniformidade em `σ` do §3) dá, para todo `t ∈ [2, P]` (vale `t ≤ P ≤ x`):

`E₀(t) ≤ C_ε (ln x)^4 ( t^(1 − cA(t,x)) + t^(3/2 + ε) x^(−1/2) )`.   (★)

**Passo 1 — de contagem em `σ` para a soma de `ψ` (identidade de camadas, sem somas parciais em `σ`).** Para cada primo, `{x/p} = ∫_0^1 1[{x/p} > σ] dσ`. Somando em `p ≤ t`: `Σ_{p≤t} {x/p} = π(t) − ∫_0^1 #{p ≤ t : {x/p} ≤ σ} dσ`. O integrando difere de `D(σ; t)` (que conta `{x/p} < σ`) só nos `σ` de um conjunto finito `{{x/p}}`, de medida nula. Com `∫_0^1 σ π(t) dσ = π(t)/2`:

`S(t) := Σ_{p≤t} ψ(x/p) = Σ_{p≤t} {x/p} − π(t)/2 = − ∫_0^1 E(σ; t) dσ`, logo `|S(t)| ≤ E₀(t)`.

(Isto é o "soma parcial sobre `σ`" que o pedido antecipava; a identidade de camadas o dispensa, e **não** perde o `o(P)`.)

**Passo 2 — peso `ln p`.** `S(t) = 0` para `t < 2`; soma de Abel: `Σ_{p≤P} ln p · ψ(x/p) = S(P) ln P − ∫_2^P S(t) / t dt`, donde

`|H1\*| ≤ E₀(P) ln P + ∫_2^P E₀(t) / t dt`.

- Termo `P^(1 − cA(P,x))`: `A(P,x) → 1/4`, dá `≪ P^(1 − c/4 + o(1))`.
- Integral do termo `t^(1 − cA(t,x))`: `∫_2^P t^(−cA(t,x)) dt ≤ P^(1/2) + P · P^(−c A(P^(1/2), x))`, porque `A(·, x)` cresce e, para `t ≥ P^(1/2)`, `A(t,x) ≥ A(P^(1/2), x) → 1/16`. Portanto `≪ P^(1 − c/16 + o(1))`.
- Termos `t^(3/2 + ε) x^(−1/2)`: `E₀`-parte `≪ P^(3/2 + ε) x^(−1/2) ≍ N^(1/4 + ε/2)`; a integral em `dt/t` custa um fator `1/(3/2 + ε)`.
- Fator comum `(ln x)^4`, mais `ln P` no primeiro termo.

Total: `|H1\*| ≪ N^(1/2 − c/32 + o(1)) + N^(1/4 + ε/2) (ln N)^5 = O(N^(1/2 − δ))` com algum `δ > 0` (não efetivo). **Logo `H1\* = o(√N)`.**

**Passo 3 — `P = ⌊√N⌋` contra `P ≤ x^(1/J)`.** Com `J = 1` a condição é `P ≤ x`, que vale com folga (`√N ≤ θ_0 N`). A restrição que de fato manda não é `P ≤ x^(1/J)`, é o termo `P^(3/2 + ε) x^(−1/2)`, que precisa de `P < x^(1 − ε')` para ser `o(P)`; em `P = √N`, `x ≍ N`, sobram `N^(1/4)` de folga. Não preciso, portanto, de nenhuma versão de "`P ≤ x^(1/2)`" mais fina. Observação: em `p ≤ √x` o derivado `f'(p) = x h / p² ≥ h` **não é pequeno**; a estimativa de Sander não usa `f'` pequena (a via de Vinogradov–Karatsuba, Lemas 1–2, trabalha com derivadas de ordem alta de `x/p`), e é a razão de ela cobrir a faixa em que as fontes lidas em `T-288` §4.3 não chegavam.

**Cota que o argumento NÃO dá.** O `δ` é não efetivo. Para a forma fechada, `o(√N)` basta (RES-T-288, passo 1 só pede isso). Um expoente explícito exigiria seguir os `c` de Karatsuba [8] (não lido).

## 6. O que isso muda

- **`OP-981` (passo 1):** o passo 1 pontual de `RES-T-288` deixa de depender da Proposição 4.1 de LWY (preprint v1, não verificada): H1\* sai de **teorema publicado e arbitrado** (J. reine angew. Math. 430, 1992) mais a dedução do §5. **O que continua faltando é a barra:** a dedução é minha, nenhum parecer a conferiu, e o estado do lab permanece **hipótese** até o `revisor-critico`. Nada foi promovido.
- **`T-289` (média quadrática):** só se justificava se H1\* pontual fosse inalcançável; sob o §5, o pontual está dado. A recomendação é **não executar `T-289`**, mas isso é decisão de quem prioriza, não minha; fica em `propostas.md`.
- **Cadeia LWY / Ma–Wu / T-290, T-292–T-296:** deixa de ser **caminho único** para H1\*. Continua sendo rota **independente** com expoente explícito (`6/13` por LWY Prop. 4.1; `11/24` e `3/7` das cotas de `T-292` a `T-296`), valendo como conferência cruzada e para o caso em que se queira um erro efetivo. `OP-985` (ler Ma–Wu e LWY publicado) perde urgência para este fim.
- **Forma fechada `C_inf(θ)` (Teorema A de RES-T-288):** continua hipótese do Guilherme Farias Lima; a hipótese condicional H1 pode ser lida como satisfeita **se** a dedução do §5 sobreviver ao crítico. Os outros passos de `RES-T-288` não foram relidos aqui.

## 7. Sanidade numérica (não é prova)

Comandos: `node outbox/codigo/sander-discrepancia.js > outbox/tabelas/sander-discrepancia.tsv` e `node outbox/codigo/sander-conversao.js > outbox/tabelas/sander-conversao.saida.txt` (Node, ambiente desta sessão; tempos de segundos). Ground truth impresso na saída: `π(10^6) = 78498`, `π(10^7) = 664579`, `ψ(10^6)/10^6 = 0.9996`; todos **OK**.

Grandezas medidas (nome exato, cada uma recomputável do `.tsv`):

- `D*` = `π(P) · sup_σ | D(σ; P, x)/π(P) − σ |` (contagem absoluta, discrepância extrema de `{x/p}`, `p ≤ ⌊√N⌋`);
- `√π · KS` = `√π(P) · sup_σ | D(σ)/π(P) − σ |` (razão adimensional; um conjunto de fases uniformes e independentes dá `≈ 0.87` em média);
- `S1 = Σ_{p≤P} ln p ψ(x/p)` e `S1/√N`.

| `N` | `θ` | `π(P)` | `D*` | `√π · KS` | `S1/√N` |
|---|---|---:|---:|---:|---:|
| `10^8` | `1` | 1229 | 33.74 | 0.9624 | `+8.796e−3` |
| `10^8` | `1/2` | 1229 | 32.94 | 0.9397 | `+8.644e−3` |
| `10^8` | `1/3` | 1229 | 36.35 | 1.0370 | `+7.471e−3` |
| `10^10` | `1` | 9592 | 94.25 | 0.9624 | `−3.005e−3` |
| `10^10` | `1/2` | 9592 | 99.46 | 1.0155 | `+3.440e−3` |
| `10^10` | `1/3` | 9592 | 74.15 | 0.7571 | `−3.243e−3` |
| `10^12` | `1` | 78498 | 380.92 | 1.3596 | `−2.170e−3` |
| `10^12` | `1/2` | 78498 | 328.79 | 1.1735 | `−1.177e−3` |
| `10^12` | `1/3` | 78498 | 219.51 | 0.7835 | `−9.688e−4` |
| `10^14` | `1` | 664579 | 547.20 | 0.6712 | `−5.097e−5` |
| `10^14` | `1/2` | 664579 | 602.11 | 0.7386 | `−3.143e−4` |
| `10^14` | `1/3` | 664579 | 667.33 | 0.8186 | `−1.694e−4` |

Leitura: `√π · KS` fica entre `0.67` e `1.36`, a escala de fases aleatórias (não de estrutura), e `|S1|/√N` cai de `≈ 8.8·10^(−3)` (`N = 10^8`, `θ = 1`) para `≈ 5·10^(−5)` a `3·10^(−4)` (`N = 10^14`). É **compatível** com `H1\* = o(√N)`. **Não confere a cota de Sander**: o termo explícito `x^(1/4)(ln x)^4` é `3.4·10^3` a `9.4·10^3` vezes `π(P)` em todas as linhas (coluna `termo2/pi(P)` do `.tsv`) e a constante `c` não é explícita; a cota é trivial nessas escalas. A tabela mede um modelo **de tamanho finito**, não o teorema. Um único `x` por célula: não é estatística sobre realizações (AGENTS §4), é verificação de ordem de grandeza.

**O que a ancoragem exercita (OP-447).** A ground truth confere o crivo e `π`/`ψ`; **não** confere a fração `{x/p}`, a discrepância nem `S1`. Essas três não têm tabela publicada aqui; saem do mesmo crivo e de `x % p` exato em `Number` (`x ≤ 10^14 < 2^53`).

## 8. Mathematika 39, Teorema 1: a parcela `η(1/2)` de C-091

`[LIDO — Mathematika 39 (1992) 25–36, p. 25–26, pela imagem]`.

- **Enunciado (Teorema 1, p. 25–26):** para `a ≥ 2`, `0 < ε ≤ 1` e `|d| ≪ n^(1/a)/(log n)^(1+ε)`, `n` suficientemente grande, `log s_a(n,d) = C_a n^(1/a) + O(n^(1/a)/(log n)^ε)`, onde `C(2n+d, n) = s_a(n,d)^a q_a(n,d)` com `q_a` **não divisível por potência `a`-ésima de primo**, e `C_a = 2^(1/a) (1/2)^(a−1) Σ_{k≥1} ((2k−1)^(−1/a) − (2k)^(−1/a)) = (2^(1/a) − 2)(1/2)^(a−1) ζ(1/a)`. Para `a = 2`, `d = 0` o autor diz que o resultado é o de Sárközy (1985), com `C = ((√2/2) − 1) ζ(1/2)` (§1, p. 25).
- **Conversão `n → N` e maior quadrado.** `N = 2n`; o maior quadrado que divide `C(N, N/2)` é `s²`, logo `ln(maior quadrado) = 2 log s = 2 C_2 √(N/2) = √2 C_2 √N`, e `√2 · C_2 = (1 − √2) ζ(1/2) = η(1/2)`. Conferido por `sander-conversao.js`: `√2·C_2 = 0.6048986434`, `η(1/2) = 0.6048986434`, diferença `−1.1e−16` (aritmética de ponto flutuante sobre `ζ(1/2) = −1.4603545088095868` tabelado). A série truncada em `K = 2·10^7` dá `C_2 = 0.4276720310` contra `0.4277279327` da forma fechada; a diferença `5.6e−5` é o tamanho da cauda `~ (√2/2)·0.3536/√K` da soma truncada. **A parcela `η(1/2)` de C-091 confere com Sander.**
- **A parte livre de quadrados (o `1/2`): não.** Teorema 1 e Teorema 2 tratam só de `s_a(n,d)^a`, a maior potência `a`-ésima; `q_a` aparece só na definição (a única ocorrência de `q_a` no texto extraído é a definição da p. 25). Nenhum enunciado sobre a soma `Σ_{p≤√N} ln p` sobre a parte livre de quadrados nem sobre a parte `√N`-lisa. O `1/2` de `C_inf(1/2) = 1/2 + η(1/2)` **não** sai de Sander (`[LIDO — pp. 1–4; pp. 5–12 não lidas linha a linha, mas o texto extraído não traz outra ocorrência de "free" ou "q_a"; comando: grep -n -E "square-free|squarefree|free|q_a|qa\(" no m39.txt, uma linha de hit]`). Para o corpo das pp. 5–12 a ausência vale como "não achada pela busca de texto no extraído", e a leitura linha a linha não foi feita.
- **Sárközy no original: não lido.** Sander é a fonte; Sárközy (J. Number Theory 20, 1985, 70–80) segue sem leitura (`T-291` §7).
- **Subproduto (§2.11):** o Lema 1 de Mathematika 39 e o Corolário (p. 27) usam a **mesma** soma parcial com peso `log p` que o §5 faz (partial summation com `θ(x)` e erro `O(P^(1 − c₂)(log n)^(4a) log P)`). Isto é independente dos passos do §5, mas é a mesma técnica na mão do próprio autor: apoia que o passo 2 do §5 é rotineiro; **não** o substitui.

## 9. Anomalias e coisas estranhas (AGENTS §7)

1. O pedido situou `A(P,x)` na §3; a definição está na §2, p. 2. A §3 é a identidade de Vaughan.
2. A parte da prova de `D(σ)` (Fourier de Vinogradov) usa `Δ = P^(−γA(P,x))` e depois substitui `A(P, xΔ^(−2))` por `A(P,x)`; isso é legítimo porque `ln(xΔ^(−2)) ≤ (1 + 2γ) ln x`, mas **não está escrito**.
3. A condição "sem perda de generalidade `J > 8`" do Lema 2 é sobre a **majorante** `J` do Lema 2, não sobre o `J` do Teorema 3; o enunciado do Teorema 3 não é restrito a `J > 8`.
4. O saldo numérico é **o oposto de um teste da cota**: a cota é vazia nas escalas medidas (§7). Não há anomalia numérica a reportar; há uma limitação.

## 10. Ressalvas (para o crítico)

1. **Uniformidade em `σ` é leitura**, não comando e não afirmação do enunciado. É o ponto de que a dedução depende; sem ela, o §5 passo 1 precisaria de uma grade em `σ` e da uniformidade nos pontos da grade (a mesma questão).
2. **Dedução do §5 é minha**, não revista, não testada por comando além do §7 (que não a testa). A identidade de camadas e a soma de Abel são aritmética de poucas linhas, mas a afirmação "`E₀(t)` bounded by (★) para todo `t ∈ [2,P]` com a **mesma** constante" é consequência da leitura acima.
3. **Efetividade:** `δ` e `c` não explícitos.
4. **Fontes não lidas:** Karatsuba [8], Titchmarsh 4.2/4.8, Vaughan, Davenport, Sárközy 1985. A prova de Sander depende de Karatsuba como caixa-preta (Lema 1).
5. **Prova do Teorema 1 de Crelle (pp. 17–20)** não foi lida pela imagem: irrelevante para o Teorema 3.
6. **Entrada por `core.ac.uk`** foi bloqueada por desafio Cloudflare (HTTP 403) e **não foi contornada**; os PDFs vieram do repositório de Hannover, handles `123456789/3179` (Crelle 430, DOI `10.15488/3149`) e `123456789/2684` (Mathematika 39), `sha256` conferidos contra os pinos da tarefa (`d50c8b71…`, `c76ca473…`). Etapa 0: li as páginas 1–17 de Crelle 430 e 1–4 de Mathematika 39 **antes** de congelar o bundle e de medir; isso está declarado em `Exclusões` do manifesto de montagem.
7. **Autoria.** Toda a hipótese (a forma fechada, H1/H1\*) é do Guilherme Farias Lima. Crédito externo: **J. W. Sander** (Teorema 3, Crelle 430; Teorema 1 e Lema 1, Mathematika 39) e **A. Sárközy** (1985, teorema original, citado por Sander).

## 11. A estrutura abstrata se aplica a outra frente?

**Sim.** Estrutura: equidistribuição de `{x/p}`, `p ≤ P ≤ x^(1−η)`, com economia de potência (via Vinogradov–Karatsuba) mais soma de Abel com peso `ln p`. Frentes candidatas: (i) **Du–Lagarias, Apêndice A** (soma `Σ_{√n < m ≤ x} Λ(m) B_1({n/m})`), cuja faixa `n^(1/2) < m ≤ n^(2/3)` foi atribuída a Ma–Wu por T-288 §4.3; o Lema 8 de Sander (`Λ`-peso, `J = 1`, `N ≤ x`) pode cobrir essa faixa; (ii) o expoente `β = D − 1` de Kummer livre de `K`-ésimas potências (`OP-978`, que cita o mesmo paper de Sander). Custo real de testar (i): ler o Apêndice A de Du–Lagarias de novo com o enunciado de Sander na mão (horas). Risco de falsa analogia: Du–Lagarias precisam de uma cota **efetiva** e de `B_1` (descontínua) com trilha de Fourier; Sander dá economia **não efetiva** e `Λ` com restrição de `p`, não de `m`. Gera hipótese, não prova.

## 12. Origem dos números (AGENTS §2.4, §2.10)

- Tabela do §7, `termo2/pi(P)` e o cruzamento `86.41`: `node research/tarefas/T-298/outbox/codigo/sander-discrepancia.js` → `outbox/tabelas/sander-discrepancia.tsv` (ponto decimal aqui, como nas saídas).
- `0.6048986434`, `0.4277279327`, `0.4276720310`, `−1.1e−16`: `outbox/codigo/sander-conversao.js` → `outbox/tabelas/sander-conversao.saida.txt`. A estimativa `5.6e−5` da cauda (`node -e`: 5.59e-5) é conta sobre `(√2/2) · 0.3536 / √K`, não saída de script.
- `A(P,x) → 1/4` e os expoentes do §4: aritmética (`ln P / ln x → 1/2`) sobre as fórmulas transcritas; não há script.
- Todas as afirmações sobre o conteúdo de Crelle 430 e Mathematika 39 vêm de **leitura da imagem das páginas** (renderizadas por `pdftoppm -r 130`), não de comando; as páginas, como em §1, item 4.
- Afirmação de ausência (§8, o `1/2` e `q_a`): motor `grep` do Git Bash, `-n -E` (sem `-i`, sem `-F`), sobre `math39/m39.txt` (565 linhas, 12 páginas, `pdftotext -layout`); controle positivo: o padrão `q_a` reencontra a definição da p. 25 (linha 31 do extraído); denominador: um arquivo, nenhum ignorado.
- Fontes: Crelle 430 `sha256` `d50c8b7111b31fd064931e2dc9db1f15b3686fd2395a1e8259a1d86c4fe079e6`; Mathematika 39 `sha256` `c76ca473947522e16524f5647e55bb1a2362a86130f4dcdb39c789e7fb5b0df8` (bytes brutos; PDFs, `-text`).

## 13. Arquivos

`outbox/resultado.md`, `outbox/propostas.md`, `outbox/codigo/sander-discrepancia.js`, `outbox/codigo/sander-conversao.js`, `outbox/tabelas/sander-discrepancia.tsv`, `outbox/tabelas/sander-conversao.saida.txt`.
