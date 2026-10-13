---
id: PSQ-complexidade-np-bacias-crt-resumo
tipo_documento: operacao.estado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-10-12
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md`
> - **digest da origem:** `fe498dd27f33be3c…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `observacao`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** documento processual/de governança — não carrega afirmação científica testável; classificação aqui é só para consistência de schema
>
> **Nota datada 2026-10-09 — `K_crit ≈ 0.43 × π(B)²` é ajuste em faixa finita, não escala validada
> analiticamente** (`T-227`, origem `OP-877`, parecer `RC-T-227`). O corpo abaixo continua verbatim e o
> registro histórico não se reescreve: esta nota só diz como ler as linhas 22 e 37 do original.
>
> - **O que o original afirma.** Linha 22: `**K_crit ≈ 0.43 × π(B)²** — escala quadrática da muralha NP | Validado analiticamente ✅`;
>   linha 37: `**Conexão Jacobsthal**: K_crit empiricamente alinhado com Iwaniec (1978)`. Não há
>   qualificador de faixa (B = 97, faixa, finito, ajuste, intervalo) nessas linhas nem a ±3 linhas delas.
> - **De onde o número vem.** O registro de pesquisa da frente (`LOG_PESQUISA.md` l.5, só no histórico
>   git, `329f324e^`) diz que os dados foram coletados *"para os limites até B=97"*, e a linha 46 do
>   original pede escalar B para 500 e 1000 como próximo passo. A **origem exata do 0,43 não foi
>   reconstruída**: o LOG (l.6) a atribui à "Consolidação dos dados dos CSVs", que T-227 não leu. Os
>   pares `(n = π(B), K_crit)` que estão no bundle congelado de T-227 são os 10 da tabela
>   `tab:validation` do draft (`artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex`,
>   l.59-68), com B de 13 a 97. Neles a razão `K_crit/π(B)²` vai de 0,5833 (B = 13) a 0,4112 (B = 97),
>   **não monótona** (sobe em B = 19 e em B = 31), e o ajuste por mínimos quadrados `K = c·n²` dá
>   `c = 0,4246`; nenhum deles dá 0,4300 com quatro casas (o mais próximo é B = 71, razão 0,4325, que arredondada a duas casas dá 0,43; o valor em B = 97 é 0,4112). O próprio draft diz, na l.76, que a razão *"has not stabilized to
>   a constant"*. Logo `0.43` não é um limite: em B = 97 ele prevê `0.43 · 25² = 268,75`, e a tabela do
>   draft (l.68) dá `K_crit = 257` (com `j(97#) = 258` citado da OEIS, legenda l.71).
> - **"Validado analiticamente (Iwaniec 1978)" não se apoia no que Iwaniec 1978 provou, segundo 021a.**
>   O corpo de Iwaniec 1978 **não foi lido**; o que segue é atribuição do manuscrito openai/math 021a
>   [LIDO — excerto: §1–§2 + referências + janelas]: Iwaniec 1978 (*On the problem of Jacobsthal*,
>   ref. [15]) estabeleceu `h(k) ≪ k² log² k` (021a l.84-85), e o trabalho de Iwaniec sobre o crivo
>   linear dá ordem `k² log² k` quando os primos são os k primeiros (l.77-78, ref. [14]). Pela leitura de
>   021a, nenhum dos dois é cota quadrática, e menos ainda a constante 0,43.
> - **O que 021 muda — condicional à correção do manuscrito.** Estado de verificação declarado pelas
>   fontes: comparator Lean cobre o enunciado (`lean-docs/021.md` l.9); catálogo `scope: "Partial
>   progress."` e `review: status: unchecked`. O Teorema 1.1 dá `h(k) ≤ C·k²/(log log 3k)²`. Duas
>   leituras da linha 22 (`RC-T-225` A4):
>   (i) como **lei assintótica com a constante 0,43**, é contradita: `K_crit = j(P_k) − 1 ≤ h(k) − 1`,
>   logo `K_crit/π(B)² → 0` e nenhuma constante positiva vale no limite;
>   (ii) como **cota superior de ordem π(B)²**, é confirmada: o manuscrito se apresenta como *"an
>   affirmative answer"* à pergunta de Jacobsthal `h(k) ≪ k²` (l.61).
> - **Leitura que vale a partir desta nota.** `K_crit ≈ 0.43 × π(B)²` é ajuste em dados com B ≤ 97,
>   sem pretensão assintótica; a origem exata do 0,43 não foi reconstruída. "Validado analiticamente"
>   não se sustenta pela fonte que o original cita: segundo 021a §1–§2 [LIDO — excerto], a cota de
>   Iwaniec 1978 é `k² log² k`, e é o Teorema 1.1 de 021a que *"reaches the quadratic scale asked for
>   by"* Jacobsthal (l.87). Esta nota **não** afirma que não existia cota quadrática publicada antes de
>   021: o escopo Lean de 021 (`lean-docs/021.md` l.9) diz que *"The earlier quadratic bound is also
>   retained as a separate statement"*, e nada no que T-227 leu diz a que trabalho esse enunciado
>   anterior se refere. Extrapolar o ajuste para fora da faixa (B = 500, 1000, 5000) não tem base.
>
> Números: `research/tarefas/T-227/outbox/codigo/verifica-t227.js`. Trechos conferidos verbatim pelo
> mesmo script. Profundidade de leitura: 021a por excerto, nunca texto completo; corpo de Iwaniec 1978
> não lido.
>
> **Nota datada 2026-10-11 — `K_crit(97) = 257` já está tabelado na literatura (pré-prints arXiv; Hagedorn 2009 é fonte periódica anterior, não lida aqui); a
> prova de UNSAT para K = 258 não é necessária para conhecer o valor** (`T-232`, origem `OP-886`;
> base `RES-T-226` e `RC-T-226`; parecer desta nota `RC-T-232`). O corpo abaixo continua verbatim e o
> registro histórico não se reescreve: esta nota só diz como ler as linhas 23, 24, 45, 48 e 53 do original.
>
> - **O valor tabelado.** Ziller (2019), arXiv:1903.11973v2, Tabela 2: com `h(k) = j(pk#)` (Def. 1.2),
>   a linha de k = 25 é `25 97 113 258 258` `[LIDO — extrato; linha 544 do texto integral]`. Ziller–Morack
>   (2017), arXiv:1611.03310v2, Tabela 1, colunas `n pn h(n) ω(n) nseq`: `25 97 258 128 4`, e
>   `h(n) = 2·ω(n) + 2` dá 2·128 + 2 = 258 `[LIDO — extrato; linha 1323]`. Os dois são **pré-prints**. Hagedorn (Math. Comp. 78, 2009) é fonte periódica anterior, citada por Hajdu–Saradha e Costello–Watts como origem dos valores exatos de h(r) para r < 50, e **não foi lida por T-232**; esta nota não afirma prioridade de nenhuma fonte. Os
>   artigos publicados (Math. Comp.) e Hagedorn 2009 **não foram lidos** (HTTP 403, `OP-887`).
> - **A ponte.** Para a definição escrita em Bacias §2 (uma fase por primo p ≤ B, janela de K posições),
>   `K_crit(B) = j(P_π(B)) − 1` (demonstração em `RES-T-226` §3, reconferida por força bruta para k ≤ 8 em
>   `RC-T-226`). Os primos ≤ 97 são p_1, …, p_25, logo `K_crit(97) = 258 − 1 = 257`, o mesmo número da
>   tabela do draft da Frente C (l.68) e do relato do lab (K = 257 SAT, K = 258 TIMEOUT: Bacias l.604-605).
> - **O que perde precedência.** Tratar como aberta a questão do valor: os itens *"Prova formal de UNSAT para K=258"* (l.45) e *"Comparar com literatura de Jacobsthal, sistemas de cobertura existentes"* (l.48), e o bloqueador *"K=258 TIMEOUT não prova UNSAT — precisa de solver mais potente ou certificado"* (l.53), no que dizem respeito ao valor de K_crit(97): o solver mais potente ou o certificado não são necessários para conhecer o valor, que é o da tabela. A l.23 (*"K_crit(97) ≥ 257 — confirmado por CP-SAT"*) e a l.24 (*"K=257 SAT (713s) → K=258 TIMEOUT (4h)"*) continuam verdadeiras como relato do lab. Sobre a l.22 e a l.37, ver a nota de T-227, acima.
> - **O que não muda.** `K_crit(97) ≥ 257` continua verdadeiro e é o que o solver do lab mostrou. "K=258
>   TIMEOUT não prova UNSAT" continua verdadeiro: o lab não obteve certificado de UNSAT, e esta nota não
>   afirma que o obteve. O código do CP-SAT não foi auditado; o relato é **compatível** com a tabela, não a
>   reproduz de forma independente. Uma prova de UNSAT própria seria verificação independente de uma tabela,
>   não descoberta do valor. As tabelas são cálculo computacional exaustivo publicado, não certificado
>   formal: tudo acima é condicional à correção delas. Nenhum claim é retratado.
>
> Números e trechos: `research/tarefas/T-232/outbox/codigo/verifica-t232.js` (saída em
> `research/tarefas/T-232/outbox/tabelas/verifica-t232.txt`). Profundidade: Ziller e Ziller–Morack por
> extrato; corpo de Hagedorn 2009 e artigos publicados não lidos.
>
> **Nota datada 2026-10-12 — o `TIMEOUT` de K = 258 aparece com dois limites no acervo (1200 s no draft da Frente C, 4 h no lab) e os registros achados não dizem se é a mesma corrida; Hagedorn 2009, lido no corpo por `T-236`, publica h(25) = 258** (`T-241`, origens `OP-904` e `OP-905`; base `RES-T-236`, `RC-T-236` e `RES-T-232`; parecer desta nota `RC-T-241`). O corpo abaixo continua verbatim e o registro histórico não se reescreve: esta nota só diz como ler as linhas 24 e 53 do original.
>
> - **Os dois limites e o que se acha de cada um.** `4 h` está em Bacias §14 (original l.602-605 e l.609), no `RESUMO.md` de primos_gaps (l.17), no da Frente C (l.24) e, como `>4 h` para K = 258 e K = 260, no artigo LaTeX da Frente G (`artigos/extras/bacias_compostas_crt/`, l.284-285). `1200 s` está só na legenda do draft da Frente C (`draft_artigo_fase1.tex`, l.71). A constante `timeout_sec=1200` é a l.97 do script `orquestrador_transicao_fase.py` da Frente C, que grava status, tempo e ramos como o método do draft descreve; o Experimento 10 de Bacias é o "Experiment 9" do artigo da Frente G, único texto que descreve a formulação (8 threads, 1060 booleanas one-hot, `phi_2 = 0`; Bacias §14 não a descreve); ela se parece com a de `solver_bs_multi.py` (que mira B=101..109 com 300 s) e não com a do orquestrador: semelhança de formulação, não de uso, e inferida. Nenhum script sobrevivente carrega 4 h (`14400`, `4 h`, `hours`: 0 linhas nos dois diretórios de código).
> - **O que não está registrado.** Nenhum log, CSV ou saída de nenhuma das duas corridas existe na árvore do commit `4dcad5c4` (0 caminhos candidatos em 13512 no commit varrido por esta tarefa; `RC-T-241` relata o mesmo sobre toda a história do git, `git log --all --name-only`, não repetido aqui). Ligar 1200 s ao orquestrador é inferência por constante de código; ligar 4 h ao Experimento 10 é por relato em texto. **Não está registrado** que o K = 258 da tabela do draft seja a corrida de 1200 s e não a de 4 h, nem o contrário; os textos da própria Frente C divergem (draft 1200 s; `RESUMO.md` l.24, 4 h). A l.24 (*"K=257 SAT (713s) → K=258 TIMEOUT (4h)"*) é a linha da Frente C que contradiz a legenda do draft da mesma frente (1200 s) sem que nenhuma das duas diga qual corrida é; os 713 s e as 4 h são os do Experimento 10 do lab
> - **Hagedorn.** A frase "Hagedorn 2009 ... não lida aqui" da nota de `T-232`, acima, era exata em 2026-10-11 e foi superada por `T-236`, que leu o corpo `[LIDO — texto completo de cópia do Internet Archive, sem conferência byte a byte com o ams.org]`: a Tabela 1 traz a linha de n = 25 com h = 258 (linha 86 do arquivo de extrato; linha 77 do texto integral), publicada em 2008-11-20, mais de dez anos antes de Ziller (arXiv, v2 de 29 mar 2019); as tabelas de Hagedorn e de Ziller concordam em 24 de 24 valores de h(k), k = 20..43 (`RES-T-236` §3). Isto fecha o vão de prioridade que `T-226` deixou (`RES-T-226`, l.88 e l.195) para a **fonte periódica**; `T-226` não é editada. Esta nota **não afirma** que Hagedorn seja o primeiro a publicar h(25) (nada anterior a 2008 foi varrido) e **não afirma** que o artigo da Frente G tenha lido Hagedorn: ele o cita (`Hagedorn2009`, l.317, 358 e 376) e o acervo não registra leitura.
> - **O que não muda.** `K_crit(97) ≥ 257` continua verdadeiro; "K = 258 TIMEOUT não prova UNSAT" continua verdadeiro e esta nota não diz que o lab obteve certificado. A tabela de Hagedorn é cálculo exaustivo publicado, não certificado formal. Nenhum claim é retratado.
>
> Números e trechos: `research/tarefas/T-241/outbox/codigo/verifica-t241.js` (saída em `research/tarefas/T-241/outbox/tabelas/verifica-t241.txt`) e `research/tarefas/T-241/fontes-externas/codigo-git-extrato.md`. Profundidade: Hagedorn por texto completo de cópia do Internet Archive, via `T-236`; scripts e `LOG_PESQUISA.md` por texto integral recuperado do git; nenhuma corrida foi reexecutada.
>
> **Nota datada 2026-10-13 — o corpo de Iwaniec 1978 e 1971 foi lido (`T-240`): a cota que ele prova tem fator `log²`, e "alinhado com Iwaniec (1978)" na linha 37 do original não tem conteúdo verificável** (`T-244`, origem `OP-903`; base `RES-T-240` e `RC-T-240`; parecer desta nota `RC-T-244`). O corpo abaixo continua verbatim e o registro histórico não se reescreve: esta nota só diz como ler as linhas 22 e 37 do original e corrige a ressalva "corpo de Iwaniec 1978 não lido" das notas de `T-227` deste cabeçalho.
>
> - **O que o corpo prova.** Iwaniec 1978, *On the problem of Jacobsthal*, Demonstratio Math. 11 (1978) 225-231 `[LIDO — texto completo, camada OCR; pp. 227-229 só por OCR; pp. 225, 226, 230, 231 conferidas também como imagem]`: Corolário, `C(r) ≪ r² log² r` para `r` primos escolhidos de qualquer modo; o Teorema que o sustenta dá o comprimento `c·∏(1−1/qᵢ)⁻¹·r² log r`, com `c` constante absoluta sem valor numérico. O artigo diz que pelo método do crivo o expoente 2 *"cannot be reduced"* e apresenta `C(r) ≪ r²` como pergunta de Jacobsthal, não como resultado seu. Iwaniec 1971, *On the error term in the linear sieve*, Acta Arith. 19 (1971) 1-30 `[LIDO — imagens, revista pp. 1-3 e 28-30; pp. 4-27 não lidas]`: Teorema 2, `C₀(r) ≪ r² log² r` para os `r` primeiros primos. Com `h(k) = j(p₁⋯p_k)` (tradução de `T-240`, que não está nos artigos) é `h(k) ≪ k² log² k` nos dois casos. Nas páginas lidas não há cota `r²` sem log; essa afirmação de ausência vale só para elas.
> - **O que isso faz com as linhas 22 e 37.** A linha 37 diz *"**Conexão Jacobsthal**: K_crit empiricamente alinhado com Iwaniec (1978)"*: uma cota superior com `log²` não é alinhada nem desalinhada com dados finitos (B ≤ 97), a relação só pode ser "compatível", e o artigo não contém `K_crit`. A linha 22 (*"Validado analiticamente ✅"*) não nomeia Iwaniec; a nota de `T-227` a ligou à l.37, e o corpo não sustenta validação analítica do `0,43`.
> - **Errata da nota de `T-227` deste cabeçalho.** A frase "o corpo de Iwaniec 1978 **não foi lido**" (e a variante "corpo de Iwaniec 1978 não lido" no fecho) fica obsoleta: o corpo foi lido. As duas atribuições de openai/math 021a que a nota de `T-227` repetia ficam **confirmadas pelo corpo**: `h(k) ≪ k² log² k` para primos arbitrários (1978) e para os `k` primeiros primos (1971). O resto da nota de `T-227` não muda: `0,43` continua sendo ajuste em faixa finita (B ≤ 97), e o que 021a diz de `k²/(log log 3k)²` continua condicional e **não verificado** por este projeto (`OP-877`; Lean `review: status: unchecked`). Corrigir a atribuição a Iwaniec não deixa a cota `O(n²)` sem apoio algum: tira só esta citação como prova dela.
> - **Divergência de terceiros, resolvida nas páginas lidas (1971: 6 de ~30 páginas).** Costello–Watts (`(k log k)²`) e 021a reproduzem `log²`; Hajdu–Saradha escrevem `h(r) ≪ r² log r` atribuindo ao artigo de 1971, cujas páginas lidas não o escrevem (o `log r` está no Teorema de 1978, multiplicado pelo produto). A origem do erro de Hajdu–Saradha é hipótese de `T-240`, não testada.
> - **O que não muda.** Esta nota não decide se `j(P_n#) = O(n²)` é verdade, não retrata claim, e não afirma nada sobre o Teorema 1 de 1971 nem sobre as pp. 4-27 dele, que não foram lidas. Constante absoluta nunca numérica: nenhum número que o projeto associe a Iwaniec (por exemplo `0,43`) vem dele.
>
> Números e trechos: `research/tarefas/T-244/outbox/codigo/verifica-t244.js` (saída em `research/tarefas/T-244/outbox/tabelas/verifica-t244.txt`); leitura dos PDFs: `research/tarefas/T-240/` (`resultado.md`, `fontes-externas/`). Profundidade: Iwaniec 1978 por texto completo OCR, Iwaniec 1971 por 6 de ~30 páginas; nenhum PDF foi aberto por `T-244`.

---
# Complexidade NP / Bacias CRT — Resumo & Próximos Passos

> **Frente C** | **Status:** Fases 1-4 COMPLETAS, draft LaTeX PRONTO

---

## Estado Atual

Todas as 4 fases concluídas com resultados sólidos:

| Fase | Objetivo | Status |
|:----:|----------|:------:|
| 1 | Coleta de dados do pico de dificuldade (Critical Hardness) | ✅ |
| 2 | Análise da "Constante de Colapso" | ✅ |
| 3 | Conexão com Fragilidade e Entropia | ✅ |
| 4 | Preprint acadêmico (CS.CC + Física Estatística) | ✅ |

## Resultados Confirmados

| # | Descoberta | Verificação |
|---|------------|:-----------:|
| 1 | **K_crit ≈ 0.43 × π(B)²** — escala quadrática da muralha NP | Validado analiticamente ✅ |
| 2 | **K_crit(97) ≥ 257** — confirmado por CP-SAT (vs 250 do annealing) | SAT solver ✅ |
| 3 | **Transição abrupta**: K=257 SAT (713s) → K=258 TIMEOUT (4h) | Reproduzível ✅ |
| 4 | **E_R ≈ 0** no ponto crítico — sem excesso de redundância | Scripts ✅ |
| 5 | **Escada causal U < B < A < C < D** — 5 grupos separados | 50 seeds ✅ |
| 6 | **Basin-Driven Annealing (D)**: gap mediano 716 (762.5% amplificação) | 50 seeds ✅ |
| 7 | **D2 > D > D3** em gap mediano — energia ponderada vence | 50 seeds ✅ |
| 8 | **Efeito Elástico**: min F_K ⇏ max A_c (robustez ≠ elasticidade) | Confirmado ✅ |
| 9 | **Simetria de grupo** no ponto crítico: Z₂ × Z₃ × Z₂ para n=9 | Contagem exata ✅ |

## Inovações

1. **Substituição do Randomness**: usar primos como gerador pseudo-aleatório natural (vs Random K-SAT)
2. **3 propriedades ortogonais**: viabilidade central, robustez interna, elasticidade lateral
3. **Basin-Driven Annealing**: otimização explícita de margens laterais (D > C > A > B > U)
4. **Conexão Jacobsthal**: K_crit empiricamente alinhado com Iwaniec (1978)

## Próximos Passos

| # | Ação | Prioridade | Esforço |
|:-:|------|:----------:|:-------:|
| 1 | **Revisão final do draft LaTeX** (`draft_artigo_fase1.tex`, 19KB) | 🥇 | 1 sessão |
| 2 | **Submeter ao arXiv** — cs.CC + math-ph | 🥇 | 30 min |
| 3 | **Prova formal de UNSAT para K=258** (B=97) — certificado de impossibilidade | 🥈 | difícil |
| 4 | **Escalar B**: rodar Grupo D para B=500, B=1000 e mapear K_crit(B) | 🥈 | 1 sessão |
| 5 | **Gráficos de publicação**: K_crit vs π(B), fragilidade vs gap, Λ vs A_c | 🥈 | 1 sessão |
| 6 | **Comparar com literatura** de Jacobsthal, sistemas de cobertura existentes | 🥉 | pesquisa |

## Bloqueadores

- Draft LaTeX pronto e rico (19KB) — falta revisão final + figuras
- K=258 TIMEOUT não prova UNSAT — precisa de solver mais potente ou certificado

## Arquivos-chave
- `ROADMAP_PROXIMOS_PASSOS.md` — roadmap completo (4 fases)
- `Bacias Compostas Induzidas por CRT.md` — artigo-documento principal (36KB, 799 linhas)
- `draft_artigo_fase1.tex` — draft LaTeX para submissão
- `LOG_PESQUISA.md` — registro de tentativas
- `codigo/` — scripts Python (ortools CP-SAT, annealing)
