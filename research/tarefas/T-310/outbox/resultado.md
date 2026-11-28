---
id: RES-T-310
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-310
ator: cientifico-T310-s1
criado_em: 2026-11-27
atualizado_em: 2026-11-27
---

# RES-T-310 — Os dois papers de fatoracao do Cogentic contra o Objetivo 3

**Estado de execução: `passou`** — o critério de morte pré-registrado **não disparou na leitura estrita** (§6), e o veredito é "nada muda no bloco do dono". Rigor R1: leitura dos enunciados e do texto integral extraído de dois PDFs, mais um script de ordem de grandeza. Nada foi compilado nem executado dos papers. `passou` não significa que os papers estejam corretos: os dois são relatados pelos READMEs como obra do Cogentic (Gemini 4), sem revisão por pares, com o Lean "a ser publicado em submissão companheira".

## 1. O que foi lido, e o denominador

- **Fonte congelada:** `fontes-t310/google-research-cogentic/{integer_factorization,deterministic_factoring_l34}/` do commit `215d34f3e54ac2151a866002fdbe6243a6a04631` de `google-research/google-research`, resolvido em 2026-11-27 por `curl -s https://api.github.com/repos/google-research/google-research/commits/master` (`committer.date` 2026-11-27T16:02:20Z). Cada pasta contém só `README.md` e `paper.pdf` nesse commit (GitHub contents API, `?ref=<sha>`).
- **Licença (README de cada pasta, seção "License and disclaimer"):** CC-BY-4.0, "Copyright 2026 Google LLC", "AS IS", "not an official Google product". Preservada nos sidecars `.meta.md`. A OP relatava CC-BY-4.0 para fatoração por fonte secundária: **confere** para as duas pastas.
- **sha256 (bytes brutos; binários e verbatim não normalizados):**

| arquivo | sha256 | bytes |
|---|---|---|
| `integer_factorization/README.md` | `e2a8087f532b5cb2da218b2a5a316292f6283353d791dbc2d8ff5e9dbf113104` | 2381 |
| `integer_factorization/paper.pdf` | `9ac07593ca90c0f315af0b0214320823a43e7c905e6700948261ebb09a4d537d` | 1072968 |
| `deterministic_factoring_l34/README.md` | `ca9dab30f609066d77fd2cd5a8fb158c04f6e6611cb491b0d8541d3c01f8f59d` | 3289 |
| `deterministic_factoring_l34/paper.pdf` | `0ccf115516dab3cbeee15167f2dea62fcb29d03a19224cb4a9ae69a5ce402993` | 1132128 |

- **Extração:** `pdftotext -enc UTF-8` (Poppler, `pdftotext -v`: versão 4.00), sem `-layout`; `pdfinfo`: 54 páginas (integer_factorization) e 59 páginas (deterministic); extratos `paper.extraido.txt` de 211814 B (sha256 `480708e61c87b414d26f10eef1d42cfb650e19a0e5a9873d182b9a58f4057c0c`) e 280007 B (sha256 `26e6a9cd92f19d13aee3105a25c3c547a03d1b21c377981048f8195dbbf12d3d`). Formulas saem degradadas em partes do extrato; todo enunciado citado abaixo foi lido no texto extraído, e o expoente de cada enunciado confere com o README da mesma pasta.
- **Profundidade real (leitura, não varredura).** `integer_factorization`: resumo, §1.1–1.3 (p. 1–6), Teorema 1.1, Observação 1.2, Tabela 1, enunciado da Prop. 2.6, enunciado do Lema 2.8, Definição 6.1 e a Prova do Teorema 1.1 (Passos 1–2 e o fecho do Passo 4). `deterministic_factoring_l34`: resumo, §1.1–1.2 (Teoremas 1.1–1.3, p. 2–4) e §11.3 (síntese da prova do Teorema 1.1). **NÃO LIDO:** as provas das seções 3 a 5 e do Apêndice A do primeiro; as Partes 1 e 2 (seções 2 a 11.2) do segundo. Nada aqui afirma que essas provas estão certas ou erradas.
- **Deriva declarada depois do congelamento:** os dois sidecars `paper.extraido.txt.meta.md` foram corrigidos após o `build` (campo `fonte_referencia`: de comando `pdftotext` para a URL do PDF, porque `guardas-superficie.js` exige URL ou `git show`); entrada `extensao` nos `.meta.log.md`. O `sha256` desses dois sidecars no `manifesto-montagem.md` é o anterior à correção; o conteúdo científico (extratos, README, sha256 dos PDFs) não mudou. `npm run research:preflight` passou depois.
- **Lean:** não compilado, não encontrado (os READMEs dizem "será liberado em submissão companheira").
- **As outras 8 pastas de `cogentic_research_papers/`:** não lidas, por contrato.
- **Leitura anterior ao congelamento** (declarada em `manifesto-montagem.md`): abstract e seções introdutórias dos dois extratos e contagem de termos, sem conclusão formulada.

## 2. O que os papers afirmam (todas `[LIDO]`)

**integer_factorization**

- **Teorema 1.1** [LIDO — §1.1, p. 2, Teorema 1.1(1)–(2)]: existe máquina de Turing multifita probabilística uniforme, Las Vegas (erro zero), que para todo N ≥ 2 pára com probabilidade 1 e devolve a fatoração completa, cada fator certificado por AKS e por multiplicação direta; tempo esperado no pior caso `limsup ln E[T]/((ln N)^(1/3)(ln ln N)^(2/3)) ≤ 105`, isto é `L_N[1/3,105]`; espaço determinístico `L_N[1/3,40]`; "todas as constantes e limiares implícitos são efetivamente computáveis".
- **Observação 1.2** [LIDO — §1.1, p. 2]: (a) sem hipóteses não provadas e sem o teorema de Siegel; (b) "a single uniform Turing machine ... For small inputs, step-for-step interleaving with deterministic trial division" garante terminação; (c) "We have chosen transparent explicit constants (105 and 40) rather than optimizing them".
- **Comparação com trabalho anterior** [LIDO — resumo e §1.1, p. 1–2]: Dixon `L_N[1/2, 2√2]`; Lenstra–Pomerance 1992 `L_N[1/2,1]` incondicional, Las Vegas, via grupos de classes quadráticos imaginários; GNFS (Buhler–Lenstra–Pomerance; Coppersmith) em `L_N[1/3,(64/9)^(1/3)]` "only under unproven smoothness, splitting, and full-rank heuristics". O paper se diz "improving on" `L_N[1/2,1]` "and matching the asymptotic exponent" do GNFS heurístico. Lenstra–Pomerance **é citado** (ref. [12]); isto responde à pergunta do planejador.
- **Premissa de limiar** [LIDO — Lema 2.8, Def. 6.1 e Prova do Teorema 1.1, p. 45–46]: o limite vale para N ≥ N0, com `N0` um "limiar efetivo" ampliado "as needed"; `Factor(N)` fatora por divisão de tentativa até `Nalg = 210000`, e `SingleSplit` roda **em paralelo, passo a passo, uma divisão de tentativa por ímpares** 3, 5, 7, … Em 24 linhas do extrato que contêm "N0" (`busca-literal.js buscar --termo N0`), nenhuma atribui valor numérico ao limiar.

**deterministic_factoring_l34**

- **Teorema 1.1** [LIDO — §1.2, p. 4; confere com README]: algoritmo determinístico `A_factor`, constante efetiva `C_fac > 0` e função `c(N) → 0` tais que, para todo composto N ≥ 4, `T_factor(N) ≤ C_fac · exp(3 (ln N)^(3/4))` e `T ≤ exp(c(N)(ln N)^(3/4)(ln ln N)^(1/4))`, "so that T = O(exp(3(ln N)^(3/4))) = L_N[3/4, o(1)]". `C_fac` não tem valor numérico no texto lido (§1.2 e §11.3).
- **Teoremas 1.2 e 1.3** [LIDO — §1.2, p. 4, enunciados]: divisão por ordem (`algSplit`, dado `M̃` múltiplo par de `p−1` para todo primo `p | N`), não resíduo quadrático determinístico `exp(O((ln p)^(1/2) ln ln p))`, e aniquilação do expoente `p−1` com `ln M̃ ≤ exp((ln N)^0.65)`. Fora do escopo do Objetivo 3.
- **Comparação com trabalho anterior** [LIDO — §1.1, p. 2–3]: divisão de tentativa `N^(1/2+o(1))`; Lehman `N^(1/3)`; Pollard e Strassen `N^(1/4)`; Hittmeir `N^(2/9)`; Harvey `N^(1/5)`; "Even under ERH/GRH, no deterministic subexponential general integer factoring algorithm was previously known". Lehman **é citado** (refs. [37]).
- **Algoritmo** [LIDO — §11.3, p. 56–57]: passo 1 testa `2 | N`; passo 2 testa potência perfeita; passos 3–4 chamam `A_exp` e `A_split`. Nenhum passo é método de Fermat nem usa estrutura dos fatores.

**Anomalia de proveniência** [LIDO — README de cada pasta]: os dois READMEs trazem o mesmo `arXiv:2609.40324` para dois papers com enunciados distintos (54 e 59 páginas). Não conferi o arXiv (fora do bundle). Registrado como oportunidade em `propostas.md`.

## 3. Ausências (afirmações negativas, com instrumento)

- **Motor:** `research/ferramentas/busca-literal.js` (rg-harness, ripgrep 14.1.1, "paridade bidirecional aferida: false"; comando `node research/ferramentas/busca-literal.js buscar --termo T --em <extrato IF> --em <extrato DF> --controle ...`).
- **Denominador:** 2 arquivos varridos (os dois `paper.extraido.txt`, 54 + 59 páginas), 0 ilegíveis. É varredura do **texto integral extraído**, não leitura linha a linha; vale o que o extrator preservou das palavras ASCII.
- **Controles positivos:** `Lenstra` reencontrado no extrato IF; `Lehman` reencontrado no extrato DF; `lenstra` com `--ignorar-caso` reencontrado para as consultas sem caixa.
- **Resultado:** zero hits, nos dois extratos, para: `Cayley`, `primorial` (com caixa; 3 hits com `--ignorar-caso`, arquivo e contexto não conferidos, ver §7), `difference of squares`, `cryptograph`, `wheel`, `close to`, `Hart`, `weak`, `factors close`, `square root of N`, `practical`, `implementation`. `Fermat`: 1 hit, em DF, "Fermat's little theorem" (teorema de Fermat para `a^(p−1)`, não o método). `RSA`: 1 hit, em título de referência bibliográfica (DF). `semiprime`: 6 hits, todos em DF; o único lido (resumo, linha 57 do extrato) trata de "prime-or-semiprime quadratic character", não de N semiprimo como alvo; os outros 5 não foram lidos. `Lehman`: 3 hits em DF (§1.1 e bibliografia); `Coppersmith`: 4 hits (2 em cada extrato; no IF, citado para o GNFS no §1.1).
- **Leitura honesta:** o zero vale para estas consultas neste extrato. Os papers **não tratam** Fermat/diferença de quadrados, roda primorial, grupos de Cayley nem semiprimos de fatores próximos, e não discutem criptografia nem implementação prática. Não fiz lista exaustiva de sinônimos ("Fermat factorization", "Fermat's method" estão cobertos pelo termo `Fermat`; "Lehman" é citado, mas só como cota `N^(1/3)`).

## 4. Comparação por afirmação com o Objetivo 3

Texto do Objetivo 3 lido em `research/objetivos/OBJETIVOS.md` linhas 33–37 (bloco do dono, **não editado**). Claims ligados: `busca-literal.js` sobre `fontes-legadas/brain/REGISTRY.md`, `.research/STATE.md`, `.research/RETRACTIONS.md` e `research/objetivos` para `fatora` e `RSA`: 5 arquivos, 4 hits; em REGISTRY só a linha 72, de lista de artefatos, sem ligação a fatoração; STATE linha 29 lista "O-03 FATORAÇÃO_SEMIPRIMOS EXPLORADO" apontando para `brain/objetivos/O-03_fatoracao_semiprimos.md`, que **não existe** em `fontes-legadas/` (não declarado; ausência não prova inexistência, AGENTS.md §4). **Zero hits para estas consultas em claim com C-ID**; não estabelece que nenhum claim exista. Documentos ligados achados por `fatorador_crt` (28360 arquivos varridos, 94 ilegíveis, 27 hits em 25 arquivos) e por `Fermat`/`Cayley` (3079 arquivos, 5 ilegíveis): `fontes-legadas/brain/shared/referencias/fatoracao_hibrida_crt_vs_sieve.md`, `.../teorias/licoes_gnfs_matrioska.md`, `.../teorias/fatoracao_sistema_booleano_gf2.md` e as linhagens `SHD-*` (espelhos; o legado é autoritativo).

| # | afirmação do Objetivo 3 (linha) | veredito | por quê |
|---|---|---|---|
| a | "Fermat (N = A² − B²) restrito a grupos de inversão de Cayley" (l. 35) | **intocada** | zero hits para `Fermat`-método, `Cayley`, `difference of squares` nos dois papers (§3); os algoritmos não usam diferença de quadrados com A perto de √N |
| b | "topologia primorial aniquila ~98% do espaço de busca em matrizes vulneráveis" (l. 36) | **intocada** | nenhum filtro de resíduos ou roda nos papers (zero `primorial`, `wheel`). O número em si **não tem fonte regenerável** (ver §5, anomalia 1) |
| c | "Motores Torus aniquilaram chaves RSA fracas de 39 dígitos em milissegundos" (l. 36) | **intocada** | os papers são assintóticos, sem experimento; `RSA` só em título de referência |
| d | "o ataque baseia-se na vizinhança topológica da raiz quadrada" (l. 36) | **intocada** | é limite do método de Fermat; o paper DF §11.3 não explora a vizinhança de √N. Os papers cobrem o caso geral, onde essa vizinhança não existe |
| e | "redução para sub-exponencial não é suficiente para chaves de 2048 bits sem clusters hiper-massivos" (l. 36) | **complementada só como contexto, sem mudança de status** | o Teorema 1.1 de cada paper é uma cota sub-exponencial **rigorosa** para N geral, o que o Objetivo 3 não dizia; com as convenções da §5, a cota IF fica **acima** de √N em 2048 bits e a cota DF fica abaixo por 23 bits só se `C_fac ≈ 1`. Os papers nada dizem sobre 2048 bits |

**Sobre o que a OP/planejador relatou do legado (conferido por leitura, não por medição):**
- `licoes_gnfs_matrioska.md` linha 3 diz: "nossos métodos Diofantinos clássicos operam em tempo exponencial O(√N)". É **prosa**, sobre a Diofantina-30, sem script; não é o Fermat híbrido, e não é medição. A mesma linha chama o GNFS de "complexidade sub-exponencial" sem a qualificação **heurístico** que o paper IF dá (§1.1, p. 2): complemento, registrado.
- `fatoracao_hibrida_crt_vs_sieve.md` linha 51 diz: "O algoritmo CRT salta ... sobre 95.2% da reta numérica ... apenas 4.8%" para `M1 = 30030`. Também **prosa** sem script no repositório (`fatorador_crt_omp.c` não está em `fontes-legadas/`). O número que o Objetivo 3 usa é outro (~98%, linha 36). Ver §5.

**O ponto onde a leitura poderia tocar o enunciado do dono (`e`) fica assim:** nada que os papers provam desloca o fato de que Fermat é útil só para fatores próximos; nada que o Objetivo 3 afirma é refutado ou superado. O que muda é o vocabulário: "sub-exponencial" deixa de ser sinônimo de "heurístico" (GNFS) e passa a ter dois resultados rigorosos citáveis, ambos inúteis em 2048 bits pelas contas da §5. **Superada: nenhuma. Complementada: (e), como contexto. Intocada: (a)–(d).**

## 5. Números de comparação

`research/tarefas/T-310/outbox/codigo/custos-fatoracao.js` (sha256 do conteúdo com `CRLF → LF`: `26beb815946a28af1af90a07725e6d4781fd9d2af9eed1a1e8c9bc3a50a8beab`); comando `node research/tarefas/T-310/outbox/codigo/custos-fatoracao.js`; grava só em `outbox/tabelas/` (recusa outro destino) `custos.csv`, `cruzamentos.csv`, `chaves-fracas.csv`, `saida.txt`.

**Ground truth antes de produzir** (saída do script, todas `OK`): `(64/9)^(1/3)` ao cubo = 64/9 e arredonda a 1.923 (valor 1.922999); `log2 √(2^1024) = 512`; `ln(2^1024) = 709.78`; `L[1,1]` reproduz N; e, em BigInt, o N do documento legado (`fatoracao_hibrida_crt_vs_sieve.md`) é `p·q` com `p = 10000000000000000051` e `q = 10000999999999999981`, com `A − ⌈√N⌉ = 12499375040`, que confere com os "12.5 Bilhões" do documento e com `(q−p)²/(8√N)` (1.2499e+10).

**Convenções declaradas (nada disto é medição):** `L_N[a,c] := exp(c (ln N)^a (ln ln N)^(1−a))` com `o(1) := 0`; para o limite determinístico, `C_fac := 1` (escolha, o paper não dá valor); unidades **não comensuráveis** (passos de Fermat, operações de bit, constante desconhecida) — a tabela mede **expoente em ordem de grandeza**, não relógio. Os papers definem `T ≤ L_N[a,c]` por `limsup`; nenhum número concreto para N finito está provado por eles (limiar `N0` sem valor).

**Constantes e fontes.** 105 e 40: lidas no enunciado (IF, Teorema 1.1) — `[LIDO]`. `3` e o expoente `3/4`: lidos no enunciado (DF, Teorema 1.1) — `[LIDO]`. `1` de Lenstra–Pomerance e `(64/9)^(1/3) = 1.923` do GNFS: **lidos no §1.1 do paper IF, que os cita**; a fonte primária (Buhler–Lenstra–Pomerance, Coppersmith, Lenstra–Pomerance) **não foi lida** — constante "verificada como leitura do paper, não verificada em fonte primária". `√N`: prosa de `licoes_gnfs_matrioska.md` l. 3 (não medida). `0.048`: prosa de `fatoracao_hibrida_crt_vs_sieve.md` l. 51. `N^(1/3)`, `N^(1/4)`, `N^(1/5)`: citadas no §1.1 do DF (Lehman, Pollard–Strassen, Harvey), sem constante.

**log2(custo) — saída `tabelas/custos.csv`:**

| bits de N | √N (trial/Fermat pior caso) | √N × 0.048 | N^(1/3) Lehman | N^(1/5) Harvey | L[1/2,1] Lenstra–Pomerance | L[1/3, 1.923] GNFS heur. | **L[1/3, 105] Google LV** | **exp(3 (ln N)^(3/4)) Google det., C_fac = 1** |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 512 | 256.00 | 251.62 | 170.67 | 102.40 | 65.86 | 63.93 | 3490.68 | 353.89 |
| 1024 | 512.00 | 507.62 | 341.33 | 204.80 | 98.48 | 86.77 | 4737.62 | 595.17 |
| 2048 | 1024.00 | 1019.62 | 682.67 | 409.60 | 146.44 | 116.88 | **6382.11** | **1000.95** |
| 4096 | 2048.00 | 2043.62 | 1365.33 | 819.20 | 216.76 | 156.50 | 8545.08 | 1683.39 |

Leitura: com `o(1) := 0`, **a cota Las Vegas `L[1/3,105]` é maior que a de Lenstra–Pomerance `L[1/2,1]` em todo N abaixo de cerca de 6.0648e+13 bits** (`tabelas/cruzamentos.csv`), e maior que `√N` abaixo de cerca de 45478 bits. O paper diz ter escolhido 105 sem otimizar (Obs. 1.2(c)): o ganho é de **expoente**, não de número em tamanho criptográfico. O limite determinístico, com `C_fac = 1`, passa abaixo de `√N` a partir de cerca de 1869.7 bits, de `N^(1/3)` a partir de 9465.5 bits e de `N^(1/5)` (Harvey) só a partir de cerca de 73036 bits; **nunca** fica abaixo de `L[1/2,1]` (sem cruzamento em 64 a 1e18 bits). A linha GNFS com `o(1) := 0` (116.88 em 2048 bits) **não é estimativa de custo real** e não deve ser lida como tal: a convenção `o(1) := 0` não é a fronteira do GNFS prático, e esta tarefa não leu fonte primária de custo.

**Chaves fracas via Fermat — o território do Objetivo 3** (`tabelas/chaves-fracas.csv`; passos ≈ `√N·δ²/8`, `δ = (q−p)/√N`, fórmula conferida em inteiros exatos acima): se `|q−p| = 1e-4·√N`, o custo em 2048 bits é de 994.42 em log2 de passos (inviável); o maior `|q−p|` fatorável em `2^64` passos é de `2^545.50` em 2048 bits (`2^547.69` com o fator 0.048), isto é, `p` e `q` partilhando cerca de 46.7% dos bits de `√N`. Nesse regime a cota geral `L[1/3,105]` em 2048 bits é de 6382.11 em log2, uma ordem de grandeza **incomparável**: os papers atacam o pior caso, o Objetivo 3 ataca o caso estrutural, e as duas coisas não competem.

**Anomalias e auditoria dos números do legado:**

1. **Três números para a mesma coisa.** Objetivo 3 l. 36: "~98%" do espaço aniquilado; legado l. 51: 95.2% saltados (4.8% restantes) para `M1 = 30030`; reconstrução desta tarefa (`saida.txt`: "produto dos primos = 30030; saltados = 95.804%"; "densidade = 4.196%", por primo `3:2/3 5:3/5 7:3/7 11:5/11 13:7/13`), definição minha: fração de `A mod p` com `A² − N` quadrado ou zero mod p, para o N do documento. **Nenhum bate com outro**; a reconstrução usa definição que **não é** o código `fatorador_crt_omp.c` (ausente). Efeito na tabela acima: trocar 0.048 por 0.04196 desloca `log2` em cerca de 0.2, irrelevante. Registrado como oportunidade de defeito em `propostas.md`.
2. **Ordem de grandeza inesperada, e esperada:** a cota IF fica acima de `√N` até dezenas de milhares de bits. Não é bug: é o que o paper chama de "explicit constants ... rather than optimizing", e o script confere a álgebra pelos controles acima.
3. **Fórmula vs. documento:** o documento diz "fatores a ≈ 500 Trilhões um do outro"; o valor exato é `q − p = 999999999999930`, isto é, 500 trilhões de **cada lado** do centro. Consistente, mas a frase do legado é ambígua.

## 6. Critério de morte (pré-registrado em `tarefa.md`, sem reescrita)

"Morre se, lido o corpo, nenhum enunciado dos dois papers tocar afirmação do Objetivo 3 ou de claim ligado a ele."

- **Para as afirmações (a)–(d):** nenhum enunciado toca. Instrumento e denominador na §3.
- **Para (e):** o Teorema 1.1 de cada paper é um enunciado do mesmo gênero (cota sub-exponencial geral) e permite contas de contexto (§5); **não altera** a frase do dono. Li isso como "toca como contexto, não como conteúdo", e por isso classifiquei o estado como `passou`.
- **Se o revisor ler (e) como não tocada**, a tarefa morre pelo critério — resultado válido por contrato — e o veredito prático (nenhuma alteração do bloco do dono; nota opcional apenas) é o mesmo. Registro as duas leituras para que a escolha seja dele, não minha.
- **Limite do que afirmo:** não li as provas internas dos papers; não afirmo que os teoremas sejam verdadeiros nem falsos. Afirmo o que os enunciados dizem e que não tratam Fermat, primoriais ou semiprimos fracos.

## 7. Anomalias e limites

- **Extrato degradado:** fórmulas aparecem quebradas em linhas separadas (visto na Prova do Teorema 1.1, Passo 2). Os expoentes citados foram conferidos contra o README de cada pasta.
- **Caixa:** a primeira rodada de `busca-literal.js` foi sensível à caixa; as consultas sem hits foram refeitas com `--ignorar-caso` e controle `Lenstra`. `primorial` (sem caixa: 0 hits) tem 3 hits com `--ignorar-caso` no DF; **não li o contexto desses 3 hits**; o índice do DF lista a §2.4 "Elementary Chebyshev, Primorial, and Smooth-Number Bounds" (p. 11), o que sugere limites de primoriais para suavidade e não roda de Fermat, mas é inferência pelo índice.
- **Claims:** nenhum claim com C-ID ligado à fatoração foi achado por estas consultas; **não** significa que não exista.
- **Fonte secundária da OP** (daily.dev, "constante 105 muito maior que a do GNFS, sem impacto criptográfico"): confere em ordem de grandeza com a §5, mas foi reproduzida aqui por conta própria, não herdada.

## 8. A estrutura abstrata deste resultado se aplica a outra frente?

**Não.** Aplica-se só ao ato de reler um limite assintótico geral contra um resultado de caso estrutural; a outra frente que isso tocaria é o Objetivo 4 (ECDLP), cujos papers de log discreto em característica fixa estão entre as 8 pastas não lidas por contrato, e nenhuma ligação foi achada na leitura do Cogentic.

## 9. Como regenerar

1. `curl -sfL https://raw.githubusercontent.com/google-research/google-research/215d34f3e54ac2151a866002fdbe6243a6a04631/cogentic_research_papers/<pasta>/<README.md|paper.pdf>` e comparar `sha256sum` com a §1.
2. `pdftotext -enc UTF-8 paper.pdf paper.extraido.txt` e `pdfinfo paper.pdf` (54 e 59 páginas).
3. `node research/ferramentas/busca-literal.js buscar --termo T --em <extrato> --controle "Lenstra::<extrato IF>"` para a §3.
4. `node research/tarefas/T-310/outbox/codigo/custos-fatoracao.js` para a §5.

## 10. Propostas

`outbox/propostas.md`: (i) nota **opcional** datada para `OBJETIVOS.md`, fora do bloco do dono, a aplicar só pelo `revisor-integrador` depois de parecer de mérito; nenhuma nota é obrigatória; (ii) oportunidade `defeito`: "~98%" vs 95.2% vs 4.196%; (iii) oportunidade `registro`: GNFS sem qualificação "heurístico" em `licoes_gnfs_matrioska.md`; (iv) oportunidade `registro`: mesmo identificador arXiv nos dois READMEs.
