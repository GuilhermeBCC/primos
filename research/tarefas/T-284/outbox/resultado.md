---
id: RES-T-284
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-284
ator: cientifico-T284-s1
criado_em: 2026-11-10
atualizado_em: 2026-11-10
---

# RES-T-284 — Teorema C4 (§6n) e Teorema Ck (§6o): prova, comandos e saídas

**Estado de execução: `passou`.** O critério de morte pré-registrado (falha irreparável no Lema A geral ou no uso do Corolário 3.4 de Csikvári) **não disparou nesta execução**, mas o que eu testei foi: (a) releitura passo a passo das provas contra o texto congelado; (b) quatro scripts; (c) cada número das seções contra a saída. O Corolário 3.4 é fato externo que **não** reconferi aqui (ver §5). Rigor: R2 (prova elementar relida + conferência computacional). `passou` não significa teorema aceito: o mérito é do `revisor-critico`. Hipótese e provas são de Guilherme Farias Lima. Não estendi a matemática e **não reivindico t ≥ T₋** (é de Fisher 1989).

## 1. Objeto e fonte congelada

Tudo vem do bundle (`research/tarefas/T-284/bundle/arquivos/research/labs/clique-maximo-espacos/`), manifesto de montagem em `research/tarefas/T-284/manifesto-montagem.md`.
- Consolidado `polinomio-de-cliques-consolidado-2026-11-09.md` (§6n, §6o, §6m Lema A, §8), sha256 `25b5d958f44b52a7ba6797820821748af917ec137526da05c0aa84980f59bcec`.
- `experimentos/omega4-c4-prova.js` sha256 `ffbadc28d1c11c11a952fd1fc35f83eaac62c715c6d9c12191b70698dd10c6fa`; `omega-geral-ck.js` `57002add8619435b57f5866dff4b9eac64f07183134bf1d6d1412da6f3932c3d`; `omega-geral-aleatorio.js` `6eaadbca52c45167630dfad9334764020034dd51ad360cab8adfb198a78451b3`; `omega-geral-lema-a.js` `97b3bae2850917fad6e01d3842416ca8d80f2c3d97eadb03ad2ce2a69dabdb6b` (bytes brutos, como no manifesto; fonte do hash: `sha256sum` na montagem).
- Entrada externa ao bundle: classes de isomorfismo `c1.bin..c10.bin` (scratchpad do arquiteto), sha256 e bytes em `outbox/tabelas/sha256-classes.txt` (`sha256sum`, `ls -l`). `c10.bin` tem 96041344 B = 12005168 grafos de 8 B; `c9.bin` 2197344 B. Não conferi esses binários contra um gerador independente: o número de classes de n ≤ 9 batendo com a literatura (c9 = 274668 = 2197344/8) é a única âncora aqui; n = 10 não foi recontado por mim.

## 2. Prova do Teorema C4 (referência: §6n; Lema A de §6m)

Enunciado (§6n): ω(G) = 4, m² ≥ 4nt e t² ≥ 4mq ⇒ P_G só tem raízes reais. Reli cada passo; o que verifiquei por conta própria (à mão, sem script):
- **Lema A (§6m).** x0 = −t/(2q), x1 = −m/(2t). x0 < x1 ⟺ mq < t². P(x0) = (1 − nt/(2q)) + x0²(m − t²/(4q)) < 0, pois nt > 4q (L0) e m − t²/(4q) ≤ 0. P(x1) = 1 + x1(n − m²/(4t)) + q x1⁴ ≥ 1. Como P(−∞) > 0 (grau 4), há raízes em (−∞,x0) e (x0,x1); em z = −1/y são dois z em (0, 2t/m). Confere.
- **L0.** 4q ≤ (n−3)t < nt: cada K4 tem 4 triângulos, cada triângulo está em ≤ n−3 K4. Confere.
- **Passo 2–3.** n = Σz_i ≤ 4λ ⇒ λ ≥ n/4; de m² ≥ 4nt, 8t ≤ 2m²/n < mn (⟺ 2m < n²); logo n/4 > 2t/m. Confere, desigualdade estrita.
- **Passo 4.** Com GS (Corolário 3.4 aplicado a Ḡ: z = 1/β > 0 real, de módulo máximo λ), o z de módulo λ difere dos dois pequenos (λ > 2t/m > ambos); contando multiplicidade, 3 reais ⇒ 4 (conjugação). Confere, **condicional a GS**.

Bônus (Corolário 2 do §6k sem Razborov): P(x1) ≥ 1, P(−∞) < 0 (grau 3), λ ≥ n/3 > 2t/m ⟸ 3m < 2n². Confere.

## 3. Prova do Teorema Ck (referência: §6o)

Releitura (à mão):
- Hipótese ⇒ r_j ≤ r_{j−1}/4 para 2 ≤ j ≤ k−1 (de c_j² ≥ 4c_{j−1}c_{j+1} dividindo por c_j c_{j−1}); r_1 < r_0/2 (c_2 ≤ n(n−1)/2).
- **Lema A geral.** Para cima, ρ_j = 1/2 e ρ_i ≤ 1/2 (i > j): soma alternada ≥ T_j − T_{j+1} = T_j/2. Para baixo, ρ_{j−1} ≥ 2 (usa j ≥ 2), ρ_i ≥ 2 (1 ≤ i ≤ j−2), ρ_0 > r_1/r_j ≥ 4: −T_{j−1} + (T_{j−2} − T_{j−3} + …) com parêntese > 0. Logo (−1)^j P(u_j) > T_j/2 − T_{j−1} ≥ 0. Confere.
- **k−2 raízes pequenas.** u_j = −1/(2r_j) estritamente decrescente em j (r_{j+1} < r_j, e r_j > 0 para j ≤ k−1 porque c_k > 0); sinais (−1)^j em u_j (2 ≤ j ≤ k−1) e (−1)^k em −∞ dão k−3 raízes nos intervalos (u_{j+1},u_j) mais uma em (−∞,u_{k−1}) = k−2. Em z: soma < 2(r_2 + … + r_{k−1}) ≤ (8/3)r_2. Confere.
- **Passo 3.** Se λ ≤ 2r_2: n ≤ (8/3)r_2 + 4r_2 = (20/3)r_2 e r_2 ≤ c_2/(4n) ⇒ c_2 ≥ (3/5)n² > n²/2 > c_2. Absurdo. Confere.
- **Passo 4.** z de GS (λ > 2r_2 > todos os pequenos) é o (k−1)-ésimo real; o último é real por conjugação. Confere, **condicional a GS**.

Não achei falha nos dois argumentos. Isso é leitura minha, não refutação adversarial completa: a tarefa é do revisor-critico.

## 4. Comandos e saídas (execução sobre as cópias do bundle; Node v26.7.0, `node --version`)

Diretório de trabalho: `research/tarefas/T-284/bundle/arquivos/research/labs/clique-maximo-espacos/`; `<pasta>` = scratchpad com `c{n}.bin`. Saídas integrais em `outbox/tabelas/`.

| comando | arquivo de saída | tempo de parede |
|---|---|---|
| `node experimentos/omega4-c4-prova.js <pasta> 10` | `omega4-c4-prova.txt` | 0m25.704s (`time`) |
| `node experimentos/omega-geral-ck.js <pasta> 9` | `omega-geral-ck.txt` | 0m0.875s (`time`) |
| `node experimentos/omega-geral-aleatorio.js 20000` | `omega-geral-aleatorio.txt` | não medido |
| `node experimentos/omega-geral-lema-a.js 9 200000` | `omega-geral-lema-a.txt` | não medido |

Estado da máquina e CPU/parede não medidos; tempos são só informativos (rodaram 3 em paralelo). `user` do `time` saiu ~0 por causa do subshell, não use.

## 5. Conferência dos números do consolidado contra a saída

**§6n, tabela (fonte: `omega4-c4-prova.txt`):**

| n | grafos ω=4 (doc → saída) | λ<n/4 | C4 (doc → saída) | C4 com λ ≤ 2t/m | C4 com raiz não real | resultado |
|---|---|---|---|---|---|---|
| 8 | 4985 → 4985 | 0 → 0 | 106 → 106 | 0 → 0 | 0 → 0 | bate |
| 9 | 142276 → 142276 | 0 → 0 | 8733 → 8733 | 0 → 0 | 0 → 0 | bate |
| 10 | 7269487 → 7269487 | 0 → 0 | 905942 → 905942 | 0 → 0 | 0 → 0 | bate |

"Menor raiz não é real negativa": 0 em todos os n (bate). "Raiz múltipla resolvida por Sturm: 1 em n=8 e 2 em n=10": **bate** (saída: 1 e 2). **Observação, não divergência:** a saída também tem Sturm = 1 em n=4 (K4, (1+x)⁴) e em n=7; o §6n só lista n ≥ 8, e (1+x)⁴ é citado no texto. Para n ≤ 7 a saída dá C4 = 0.

**§6o, classes até n = 9 (fonte: `omega-geral-ck.txt`):** ω=3: 94300 cumprem Ck, 0 não reais (bate). ω=4: 8839 cumprem, 0 não reais (bate; 106+8733 = 8839, bate com a linha n≤9 de §6n). ω=5..9: 0 cumprem Ck (bate: "nenhum"). Violações de (j+1)c_{j+1} ≤ (n−j)c_j: 0 em todas as linhas.

**§6o, aleatórios (fonte: `omega-geral-aleatorio.txt`):** polinômios distintos 18331 (bate); ω=4: 1040 cumprem, 0 não reais (bate); ω=5: 116, 0 (bate); ω=6..9: 0 cumprem (bate com "ω ≥ 6: nenhum"). Sinal errado em u_j: 0 em todas as linhas.

**§6o, Lema A abstrato (fonte: `omega-geral-lema-a.txt`):** k = 4..9, 200000 sorteios, 200000 distintos em cada k, sinal errado 0 em todos; menor margem relativa 1,549e-3 (k=4) e 1,551e-3 (k=5..9), doc diz "1,55·10⁻³" (bate, arredondando).

**Não conferido por mim (relatos citados no doc, scripts fora do repositório):** 20000 polinômios abstratos com 8840 contendo raiz não real (§6n); exemplo (n,m,t,q) = (1; 0,3695; 0,03344; 0,000247); teste BigInt com 673830 verificações; a busca de precedência (WebSearch). Esses seguem como `[relato]`.

**Resumo: todos os números dos §6n/§6o que a saída dos scripts cobre batem. Nenhuma divergência.**

## 6. Limitações e anomalias

- GS (Corolário 3.4 de Csikvári, CPC 22 (2013); Fisher–Ryan 1992 / Fisher–Solow 1990) é fato externo, lido pela autoria da tarefa antes da criação; **não o reabri**. Os dois teoremas são válidos exatamente enquanto GS valer para Ḡ; o teste "menor raiz real negativa" confirma GS só numericamente em ω=4, n ≤ 10, e não testa unicidade.
- A conferência computacional de C4/Ck é finita (n ≤ 10 para ω=4; n ≤ 9 para as classes; aleatórios n entre 12 e 31 para ω=4,5). Para ω ≥ 5 não há nenhum grafo de n ≤ 9 que cumpra Ck, então o teorema não é exercitado nessa faixa por grafos: só pela prova e pelo teste abstrato. É o que o §6o já declara.
- Durand–Kerner (numérico) decide raízes; os casos de raiz múltipla vão a Sturm exato. A contagem de classes de n=10 depende de `c10.bin` não reconferido.
- Fora do escopo, por contrato: t ≥ T₋ (Fisher 1989); (★); qualquer extensão da matemática.

## 7. Pergunta de transferência

**A estrutura abstrata deste resultado se aplica a outra frente?** Sim. Estrutura: "um polinômio com coeficientes positivos cuja raiz de menor módulo é real (Pringsheim) mais k−2 trocas de sinal elementares força todas as raízes reais". Frentes candidatas: outros polinômios de contagem com 1/f de coeficientes positivos (independência de hipergrafos, matching polynomial não precisa, pois já é real). Custo de testar: baixo para conferir o análogo numérico; a prova depende de achar a propriedade de Pringsheim, que é a parte cara. Risco de falsa analogia: alto, pois o §6n mostra que polinômios abstratos que cumprem as mesmas desigualdades têm raiz não real; só a estrutura de grafo (GS) os exclui. Transferência gera hipótese, não prova.
