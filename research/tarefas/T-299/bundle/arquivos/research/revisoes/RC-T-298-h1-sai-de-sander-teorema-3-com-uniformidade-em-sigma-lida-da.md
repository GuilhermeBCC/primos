---
id: RC-T-298
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-298
ator: critico-t298
severidade: maior
estado: aberta
origem: T-298
criado_em: 2026-11-24T11:14:46-03:00
atualizado_em: 2026-11-24T11:40:00-03:00
---

# RC-T-298 — H1* sai de Sander Teorema 3 com uniformidade em sigma lida da prova; notas A1 a A5 afirmam mais que a leitura

## Contrato e execução

Prometido (`RES-T-298`, `tarefa.md`): (i) ler o Teorema 3 de Sander (Crelle 430) e `A(P,x)`; (ii) decidir o critério de morte (classe de `x`; erro `o(π(P))` com `J = 1`, `P = ⌊√N⌋`); (iii) escrever a dedução de `H1*` (`Σ_{p≤√N} ln p · ψ(x/p) = o(√N)`); (iv) reconferir `η(1/2)` com Mathematika 39, Teorema 1; (v) notas `A1`–`A5` e propostas. Estado declarado: `passou`, R2, dedução "minha, não revista".

**Profundidade da minha leitura (AGENTS §2.11).** `[LIDO — Crelle 430, pp. 2, 13, 14, 15, 16 pela imagem (pdftoppm -r 150): definição de A(X,Y) e convenção de constantes, Teorema 2 com a prova de soma parcial, §4, Teorema 3 e a prova (31)–(38)]`, `[LIDO — Mathematika 39, pp. 25 e 26 pela imagem: Teorema 1 e Lema 1]`. **Não conferi por mim** os Lemas 1–8 e a prova do Teorema 2 (pp. 3–12): ficam como caixa-preta publicada, como no executor. sha256 conferidos por `sha256sum` contra a tarefa: Crelle 430 `d50c8b71…fe079e6`, Mathematika 39 `c76ca473…b0df8`, ambos iguais.

**Comandos que rodei.**
- `node outbox/codigo/sander-conversao.js` e `node outbox/codigo/sander-discrepancia.js` (Node do ambiente), saída comparada por `diff` com `outbox/tabelas/*`: **idênticas** nos dois (`CONV_IGUAL`, `DISC_IGUAL`).
- Código **independente** (`crit/chk.js`, scratchpad; crivo próprio, `x % p` exato, ordenação das frações para `D*`): `N = 1e8, θ = 1` dá `S1/√N = 8.796e-3`, `D* = 33.74`; `N = 1e10, θ = 1/2` dá `3.440e-3`, `99.46`; `N = 1e12, θ = 1/3` dá `−9.688e-4`, `219.51`. Todos iguais à tabela do §7 de `RES-T-298`. [relato: saída de `node chk.js` e de `node sander-discrepancia.js` desta sessão; os valores `99.46`, `219.51`, `9.2234`, `30.2363` e `86.41` estão nessas saídas] Na mesma execução, `Σ ψ(x/p)` e `−∫E dσ` (calculado como `π/2 − Σ(1−{x/p})`) coincidem em 4 casas (`9.2234`, `30.2363`, `−74.0715`): é a identidade de camadas, verificada como aritmética exata, não como teorema.
- Pergunta 10: li `manifesto-montagem.md` (Exclusões) e `bundle/prova-contexto.md`. Exclui `T-290`, `T-292`–`T-296`, `revisoes/`, `avaliacoes/`, com o motivo declarado. `grep -r -l -E "Sander"` (GNU grep 3.0, sobre `tarefas/T-29[0-7]/outbox`, `revisoes`, `avaliacoes`, `oportunidades`) só acha `T-291` (já no bundle como `RES-T-291`), `OP-978`, `OP-981`, `OP-993` e dois pareceres antigos sem relação (`RC-T-092`, `RC-T-213`): **nenhuma exclusão contém tentativa prévia de cobrir H1\* com Sander**. A exclusão não muda a conclusão.

## Achados

Nenhum bloqueante. Um maior, cinco menores.

1. **maior — a ausência "o `1/2` não está em Sander" perde a profundidade nas notas (pergunta 9).** `RES-T-298` §8 está correto: declara `[LIDO — pp. 1–4]`, admite que as pp. 5–12 só foram varridas por busca no texto extraído, dá motor (`grep` do Git Bash, sem versão), denominador (1 arquivo) e controle positivo (`q_a` reencontra a p. 25). As notas `A1` e `A3` (e `A5`, "o `1/2` não é de Sander") repetem a ausência **sem** esse recuo: o rótulo `[LIDO — pp. 1–4]` fica ao lado do Teorema 1, e a frase de ausência segue colada, valendo como afirmação sobre o paper inteiro. Para texto que vai a dossiê (`C-091`), isso é a forma que a pergunta 9 proíbe. Repeti a varredura: `grep -n -E "square-free|squarefree|free|q_a|qa\(|square" m.txt` (GNU grep 3.0; `pdftotext -layout` de `m39.pdf`, 1 arquivo, 564 linhas, 0 ignorados; controle positivo: `qa(` na linha 31, `square` nas linhas 7 e 12) acha só a introdução e a definição de `q_a`. Isso confirma a ausência **no texto extraído**, que perde as fórmulas; **não** é leitura das pp. 5–12. Não bloqueia porque a conclusão de `H1*` não depende dela e `RES-T-298` carrega o recuo; bloquearia se `A1`/`A3`/`A5` fossem aplicadas como estão. **Menor conserto:** em `A1`, `A3`, `A5`, trocar "o `1/2` não está em Sander" por "o `1/2` não consta nos Teoremas 1 e 2 (`[LIDO — pp. 1–4]`) nem em busca no texto extraído das pp. 5–12 (GNU grep 3.0, 1 arquivo, controle `q_a`); as pp. 5–12 não foram lidas linha a linha".

2. **menor — `c` depende de `ε`; a absorção que Sander não escreve está incompleta em `RES-T-298` §3.** Lema 1 de Mathematika 39 (p. 26) diz "para `ε > 0` arbitrário existe `c₁ > 0`": `c₁` depende de `ε`. Na prova de Crelle (eq. (36), p. 15), o erro vem multiplicado por `Δ^(−J)` **nos três termos**: `P^(1 − cA(P,xΔ⁻²))`, `P^((J+2)/2) x^(−1/2)` e `P^(5/6) Δ⁻⁴`. Com `Δ = P^(−γA)`, o primeiro vira `P^(1 − c₂A′ + γJA)` e exige `γ` pequeno contra o `c₂` do Teorema 2 (`A′ ≥ A/(1+2γ)²`); o segundo vira `P^((J+2)/2 + γJA) x^(−1/2)`, e o `ε` arbitrário do enunciado só se obtém com `γ ≲ ε`, por isso `c = c(ε)`; o terceiro vira `P^(5/6 + (4+J)γA)`. A condição do executor, "`4γ + c ≤ 1/6`", esquece o fator `Δ^(−J)`; a suficiente é `(4+J)γ + c ≤ 1/6`, com `γ < c₂/(1+2γ)²`. O enunciado impresso (constante `c` "que pode mudar", §2) não distingue isso. **Não toca a conclusão:** para `J = 1`, `P = x^(1/2)` sobra folga de potência (`N^(1/4 + ε/2 + γ/8)` contra `N^(1/2)`), e basta fixar um `ε < 1/2`. **Menor conserto:** em §3, trocar "`c` positivo não explícito" por "`c = c(ε)`, não explícito (Mathematika 39, Lema 1)", e substituir a condição por `(4+J)γ + c ≤ 1/6`.

3. **menor — borda `σ > 1 − 4Δ` não está na prova impressa.** A (31) exige `B_j − A_j ≤ 1 − 2Δ`; aplicada a `(A−Δ, B+Δ)` pede `B − A ≤ 1 − 4Δ`. O Teorema 3 afirma `0 < σ_j ≤ 1`. Para `J = 1` a borda se fecha por monotonia de `D(σ)`: `|E(σ)| ≤ |E(1−4Δ)| + 4Δπ(P)`, e `Δπ(P) ≤ P^(1−γA)`, já dentro do erro. Não foi escrito por Sander nem pelo executor (que li apenas "`σ` só entra no termo principal"). **Menor conserto:** uma linha em §3 ou §10 item 1.

4. **menor — "cota vazia / `86.41`" sem a ressalva da constante.** `RES-T-298` §4 diz "com `ε = 0`, constante `1`, `π(P) ≈ P/ln P`"; a nota `A1` omite isso e escreve "só cai abaixo de `π(P)` para `ln x > 86.41`", e §7 diz "a cota é trivial nessas escalas". A constante implícita e `c` são desconhecidos: `86.41` é propriedade de um modelo com constante `1`, e "trivial" é afirmação sobre uma constante que ninguém leu. O que se sustenta: o teorema é **qualitativo** e não testável nas escalas do projeto. **Menor conserto:** em `A1`, repor "(constante implícita `1`, `ε = 0`, `π(P) ≈ P/ln P`)" e trocar "vazia" por "sem constante explícita; não testável".

5. **menor — o rótulo "texto completo pp. 1–16" cobre mais do que o executor pode ter conferido.** Os Lemas 1–8 dependem de Karatsuba [8], declarado não lido; o próprio `RES` o diz. `A1` e `A3` carregam só "`[LIDO — pp. 1–16]`". **Menor conserto:** em `A1`/`A3`, "`[LIDO — pp. 1–16; Lemas 1–8 e Teorema 2 tomados como publicados, Karatsuba [8] não lido]`".

6. **menor — duas propostas duplicam item existente.** Decididas por mim em `propor.js confirmar --aceitar nenhuma` (as quatro recusadas): (1) "auditar a uniformidade em `σ`": respondida por este parecer, e a parte Karatsuba é teorema publicado e arbitrado sem uso novo; (2) "Lema 8 na faixa de Du–Lagarias": é outra frente (`f_G` de Du–Lagarias), sem objetivo aberto neste lab e com Ma–Wu já atribuído em `OP-985`; (3) "T-289 pode ter perdido a razão": **duplica `OP-984`** (T-289 deixa de ser o único caminho); (4) "OP-993 cita a §3": já corrigido em `A5`, sem ação a abrir.

## Explicação rival

A mais barata para "`H1*` sai de Sander": a conclusão seria **artefato de ler o `O(·)` como uniforme em `σ`** e a identidade `Σ ψ(x/p) = −∫E dσ` quebraria se a constante crescesse com `σ`. Excluída: (a) na prova, `σ` só entra em `A_j, B_j`; o termo `R` das eqs. (36)–(38) vem de somas `Σ_p e(x(m₁/p^{j₁}+…))` com `|a_{m,j}| ≪ 1/(m²Δ)` pela (32), **independente de `A, B`**, e o Teorema 2 vale uniformemente nos `h_i` até `H` (p. 13); (b) `(★)` vale para todo `t ∈ [2,P]` com a mesma constante, porque o Teorema 3 não tem dependência além de `J` e `ε`; (c) o único ponto fora do argumento, a borda `σ > 1−4Δ`, cai por monotonia (achado 3). Outra rival, "o erro é pequeno só porque o `(log x)^4` e o `c` escondem algo": já assumida pelo executor, e a conclusão pede só `o(√N)`.

## O que não caiu

- **Enunciado (p. 14), lido pela imagem:** `D(σ) = card{p ≤ P : {x/p^j} < σ_j (1 ≤ j ≤ J)}`; termo principal `σ₁⋯σ_J π(P)`; `2 ≤ P ≤ x^(1/J)`, sem classe sobre `x`; erro `O((P^(1−cA(P,x)) + P^((J+2)/2+ε) x^(−1/2)) (log x)^(4J))`, com `(log x)^(4J)` multiplicando os dois termos (a posição do parêntese no impresso é a mais fraca, a que o executor usa). `J = 1`: `P ≤ x`, satisfeita por `P = √N`.
- **`A(X,Y) = (log X / log Y)²`** na §2, p. 2; **a §3 é Vaughan**. Correção ao texto da OP-993 procede. As constantes dependem só de `J` (§2) e, via Lema 1 de Mathematika 39, de `ε`.
- **Expoentes:** `A(P,x) → 1/4`, `P^(1−cA) = N^(1/2−c/8+o(1))`, `P^(3/2+ε)x^(−1/2) ≍ N^(1/4+ε/2)`, contra `π(P) ≍ √N/ln N`: ganho de potência; o critério de morte **não** dispara.
- **Dedução do §5 refeita:** (i) `{x/p} = ∫₀¹ 1[σ < {x/p}] dσ`, logo `Σ_{p≤t}{x/p} = π(t) − ∫₀¹ #{{x/p} ≤ σ} dσ`; `#{≤ σ}` e `D(σ)` só diferem num conjunto finito de `σ`; com `∫ σπ dσ = π/2`, `S(t) = Σ ψ(x/p) = −∫₀¹ E(σ;t) dσ`; sinal certo; `{x/p} = 0` (`p | x`) conta em `D(σ)` para todo `σ > 0` e tem medida nula, e a convenção `ψ(0) = 0` em vez de `−1/2` muda a soma por no máximo `½ ln x`. (ii) Abel com peso `ln p`: `Σ ln p ψ(x/p) = S(P) ln P − ∫₂^P S(t)/t dt`, sinal certo. (iii) Passagem de "para cada `P`" à soma: o teorema vale para todo `t ∈ [2, x^(1/J)]` com `x` fixo e constantes só de `J` e `ε`, então `(★)` é uniforme em `t`; a integral `∫ t^(−cA(t,x)) dt ≤ √P + P·P^(−cA(√P,x))` usa `A(·,x)` crescente, e `A(√P,x) → 1/16`: `H1* = O(N^(1/2−c/32+o(1)) + N^(1/4+ε/2)(ln N)^5)`.
- **Mathematika 39, Teorema 1 (pp. 25–26):** `C_a = (2^(1/a) − 2)(1/2)^(a−1) ζ(1/a)`; `a = 2`: `C₂ = (√2/2 − 1)ζ(1/2) = 0.4277…`; `N = 2n`, `s²` o maior quadrado (por definição `q₂` livre de quadrados), `ln s² = 2C₂√n = √2·C₂·√N = (1−√2)ζ(1/2)√N = η(1/2)√N`. Confere com `0.6048986434`.
- **Reprodução e código independente** do §7: iguais, ver acima.

**Veredito.** `H1*` **sai** de Sander, Teorema 3, com `J = 1`, `x` inteiro ou real com `x ≥ θ₀N`, `P = ⌊√N⌋`: `Σ_{p≤√N} ln p · ψ(x/p) = O(N^(1/2−δ))`, `δ > 0` **não efetivo** (e dependente do `ε` fixado). A leitura "uniforme em `σ`" **sobrevive** à leitura da prova (eqs. (31)–(38)); falta no impresso a borda `σ > 1 − 4Δ`, fechada por monotonia. A dedução é correta nos sinais e nas somas; o resultado vale o que vale o Teorema 3 (publicado, arbitrado, com os defeitos de redação do achado 2). Rigor: dedução de poucas linhas sobre teorema publicado, R2 como declarado; nada aqui é promoção. A barra de `AGENTS` §2.5 pede também conformidade (`revisor-integrador`) e artefato regenerável; este parecer cobre só o mérito.

## Oportunidades

- Nenhuma criada. O defeito de redação de Sander (`Δ^(−J)` e `c(ε)`) é de fonte externa publicada; entra no parecer, não na fila. `T-289` e a cadeia `T-292`–`T-296` ficam como estão: priorizá-las ou arquivá-las é do planejador, sobre `OP-984`.
- Para o integrador: as notas `A1`–`A5` usam o marcador `<RC-T-298>` e dizem "sem parecer ainda"; ao aplicar, citar este parecer e trocar o estado por "dedução sustentada no mérito (RC-T-298), sem bloqueio; `H1*` segue hipótese até a conformidade". Aplicar com as correções dos achados 1, 2, 4 e 5.
