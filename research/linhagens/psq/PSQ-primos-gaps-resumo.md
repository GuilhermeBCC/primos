---
id: PSQ-primos-gaps-resumo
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
> - **origem legada:** `obsidian/brain/pesquisas/primos_gaps/RESUMO.md`
> - **digest da origem:** `587bb66fe93ba780…`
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
> **Nota datada 2026-10-09 — `K_crit ≈ 0.43 × π(B)²` é ajuste em faixa finita, não resultado
> analítico** (`T-227`, origem `OP-877`, parecer `RC-T-227`). O corpo abaixo continua verbatim; esta nota
> só diz como ler a linha 22 do original.
>
> - **O que o original afirma.** Linha 22: `**Escala quadrática**: K_crit ≈ 0.43 × π(B)² (Iwaniec 1978) | Analítico ✅`, sem qualificador de faixa na linha nem a ±3 linhas dela. A linha 66 diz que esta
>   frente *"Compartilha a escala quadrática K_crit e o solver CP-SAT"* com `complexidade_np_bacias_crt`,
>   e a linha 59 registra que *"Falta comparação formal com valores conhecidos de Jacobsthal"*.
> - **Mesma nota que `PSQ-complexidade-np-bacias-crt-resumo`, à qual esta remete.** Em resumo: o 0,43
>   é ajuste em dados com B ≤ 97 (`LOG_PESQUISA.md` l.5 da frente C, no histórico git), de origem exata
>   não reconstruída; os 10 pares do draft da Frente C que estão no bundle congelado de T-227 (tabela
>   `tab:validation`, B de 13 a 97) dão razões `K_crit/π(B)²` de 0,4112 a 0,5833, não monótonas,
>   mínimos quadrados `c = 0,4246`. Segundo openai/math 021a (l.84-85) [LIDO — excerto: §1–§2 +
>   referências + janelas; corpo de Iwaniec 1978 não lido], Iwaniec 1978 deu `h(k) ≪ k² log² k`, não
>   cota quadrática; e 021a, se correto (Lean comparator cobre o enunciado; `review: status:
>   unchecked`), dá `h(k) ≤ C·k²/(log log 3k)²`: contradiz o 0,43 como lei assintótica e confirma a
>   escala como cota superior de ordem π(B)² (`RC-T-225` A4).
> - **Leitura que vale a partir desta nota.** "Analítico ✅" não se sustenta pela fonte citada; a linha 22
>   é ajuste em dados com B ≤ 97, sem pretensão assintótica. Esta nota não afirma ausência de cota
>   quadrática anterior a 021 (ver a nota irmã sobre `lean-docs/021.md` l.9).
>
> Números: `research/tarefas/T-227/outbox/codigo/verifica-t227.js`.
>
> **Nota datada 2026-10-11 — `K_crit(97) = 257` já está tabelado na literatura (pré-prints arXiv; Hagedorn 2009 é fonte periódica anterior, não lida aqui); a
> prova de UNSAT para K = 258 não é necessária para conhecer o valor** (`T-232`, origem `OP-886`;
> base `RES-T-226` e `RC-T-226`; parecer desta nota `RC-T-232`). O corpo abaixo continua verbatim e o
> registro histórico não se reescreve: esta nota só diz como ler as linhas 17, 52, 53, 59 e 60 do original.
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
> - **O que perde precedência.** Tratar como aberta a questão do valor: os itens de próximos passos *"Prova UNSAT para K=258"* (l.52) e *"Comparar com literatura: Jacobsthal exatos, sistemas de cobertura, Ford-Green-Konyagin"* (l.53), e o bloqueador *"Falta comparação formal com valores conhecidos de Jacobsthal"* (l.59), no que dizem respeito a K_crit(97): o valor é o da tabela, de modo que o bloqueador da l.59 está resolvido para esse ponto (e só para esse). A l.17 (*"K_crit(97) ≥ 257"*, *"Solver ✅"*) e a l.60 (*"K=258 TIMEOUT não prova UNSAT"*) continuam verdadeiras. Sobre a l.22 e a l.66, ver a nota de T-227, acima.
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
> **Nota datada 2026-10-12 — o `TIMEOUT` de K = 258 aparece com dois limites no acervo (1200 s no draft da Frente C, 4 h no lab) e os registros achados não dizem se é a mesma corrida; Hagedorn 2009, lido no corpo por `T-236`, publica h(25) = 258** (`T-241`, origens `OP-904` e `OP-905`; base `RES-T-236`, `RC-T-236` e `RES-T-232`; parecer desta nota `RC-T-241`). O corpo abaixo continua verbatim e o registro histórico não se reescreve: esta nota só diz como ler as linhas 17 e 60 do original.
>
> - **Os dois limites e o que se acha de cada um.** `4 h` está em Bacias §14 (original l.602-605 e l.609), no `RESUMO.md` de primos_gaps (l.17), no da Frente C (l.24) e, como `>4 h` para K = 258 e K = 260, no artigo LaTeX da Frente G (`artigos/extras/bacias_compostas_crt/`, l.284-285). `1200 s` está só na legenda do draft da Frente C (`draft_artigo_fase1.tex`, l.71). A constante `timeout_sec=1200` é a l.97 do script `orquestrador_transicao_fase.py` da Frente C, que grava status, tempo e ramos como o método do draft descreve; o Experimento 10 de Bacias é o "Experiment 9" do artigo da Frente G, único texto que descreve a formulação (8 threads, 1060 booleanas one-hot, `phi_2 = 0`; Bacias §14 não a descreve); ela se parece com a de `solver_bs_multi.py` (que mira B=101..109 com 300 s) e não com a do orquestrador: semelhança de formulação, não de uso, e inferida. Nenhum script sobrevivente carrega 4 h (`14400`, `4 h`, `hours`: 0 linhas nos dois diretórios de código).
> - **O que não está registrado.** Nenhum log, CSV ou saída de nenhuma das duas corridas existe na árvore do commit `4dcad5c4` (0 caminhos candidatos em 13512 no commit varrido por esta tarefa; `RC-T-241` relata o mesmo sobre toda a história do git, `git log --all --name-only`, não repetido aqui). Ligar 1200 s ao orquestrador é inferência por constante de código; ligar 4 h ao Experimento 10 é por relato em texto. **Não está registrado** que o K = 258 da tabela do draft seja a corrida de 1200 s e não a de 4 h, nem o contrário; os textos da própria Frente C divergem (draft 1200 s; `RESUMO.md` l.24, 4 h). A l.17 (*"K=258 TIMEOUT 4h"*) é o relato do lab (Frente G), com o limite do Experimento 10 (= "Experiment 9" da Frente G); o 1200 s do draft é da Frente C
> - **Hagedorn.** A frase "Hagedorn 2009 ... não lida aqui" da nota de `T-232`, acima, era exata em 2026-10-11 e foi superada por `T-236`, que leu o corpo `[LIDO — texto completo de cópia do Internet Archive, sem conferência byte a byte com o ams.org]`: a Tabela 1 traz a linha de n = 25 com h = 258 (linha 86 do arquivo de extrato; linha 77 do texto integral), publicada em 2008-11-20, mais de dez anos antes de Ziller (arXiv, v2 de 29 mar 2019); as tabelas de Hagedorn e de Ziller concordam em 24 de 24 valores de h(k), k = 20..43 (`RES-T-236` §3). Isto fecha o vão de prioridade que `T-226` deixou (`RES-T-226`, l.88 e l.195) para a **fonte periódica**; `T-226` não é editada. Esta nota **não afirma** que Hagedorn seja o primeiro a publicar h(25) (nada anterior a 2008 foi varrido) e **não afirma** que o artigo da Frente G tenha lido Hagedorn: ele o cita (`Hagedorn2009`, l.317, 358 e 376) e o acervo não registra leitura.
> - **O que não muda.** `K_crit(97) ≥ 257` continua verdadeiro; "K = 258 TIMEOUT não prova UNSAT" continua verdadeiro e esta nota não diz que o lab obteve certificado. A tabela de Hagedorn é cálculo exaustivo publicado, não certificado formal. Nenhum claim é retratado.
>
> Números e trechos: `research/tarefas/T-241/outbox/codigo/verifica-t241.js` (saída em `research/tarefas/T-241/outbox/tabelas/verifica-t241.txt`) e `research/tarefas/T-241/fontes-externas/codigo-git-extrato.md`. Profundidade: Hagedorn por texto completo de cópia do Internet Archive, via `T-236`; scripts e `LOG_PESQUISA.md` por texto integral recuperado do git; nenhuma corrida foi reexecutada.
>
> **Nota datada 2026-10-13 — o corpo de Iwaniec 1978 e 1971 foi lido (`T-240`): a cota que ele prova tem fator `log²`, e "Analítico ✅" na linha 22 do original não se apoia no corpo** (`T-244`, origem `OP-903`; base `RES-T-240` e `RC-T-240`; parecer desta nota `RC-T-244`). O corpo abaixo continua verbatim e o registro histórico não se reescreve: esta nota só diz como ler a linha 22 do original e corrige a ressalva "corpo de Iwaniec 1978 não lido" das notas de `T-227` deste cabeçalho.
>
> - **O que o corpo prova.** Iwaniec 1978, *On the problem of Jacobsthal*, Demonstratio Math. 11 (1978) 225-231 `[LIDO — texto completo, camada OCR; pp. 227-229 só por OCR; pp. 225, 226, 230, 231 conferidas também como imagem]`: Corolário, `C(r) ≪ r² log² r` para `r` primos escolhidos de qualquer modo; o Teorema que o sustenta dá o comprimento `c·∏(1−1/qᵢ)⁻¹·r² log r`, com `c` constante absoluta sem valor numérico. O artigo diz que pelo método do crivo o expoente 2 *"cannot be reduced"* e apresenta `C(r) ≪ r²` como pergunta de Jacobsthal, não como resultado seu. Iwaniec 1971, *On the error term in the linear sieve*, Acta Arith. 19 (1971) 1-30 `[LIDO — imagens, revista pp. 1-3 e 28-30; pp. 4-27 não lidas]`: Teorema 2, `C₀(r) ≪ r² log² r` para os `r` primeiros primos. Com `h(k) = j(p₁⋯p_k)` (tradução de `T-240`, que não está nos artigos) é `h(k) ≪ k² log² k` nos dois casos. Nas páginas lidas não há cota `r²` sem log; essa afirmação de ausência vale só para elas.
> - **O que isso faz com a linha 22.** A linha 22 do original diz *"**Escala quadrática**: K_crit ≈ 0.43 × π(B)² (Iwaniec 1978) | Analítico ✅"*. O corpo de 1978 é cota **superior** com constante absoluta sem valor e fator `log²`: não há igualdade assintótica nem constante `0,43`. A nota de `T-227` já retirava o "Analítico" pela leitura de 021a; o corpo confirma pela fonte primária, com a profundidade acima.
> - **Errata da nota de `T-227` deste cabeçalho.** A frase "o corpo de Iwaniec 1978 **não foi lido**" (e a variante "corpo de Iwaniec 1978 não lido" no fecho) fica obsoleta: o corpo foi lido. As duas atribuições de openai/math 021a que a nota de `T-227` repetia ficam **confirmadas pelo corpo**: `h(k) ≪ k² log² k` para primos arbitrários (1978) e para os `k` primeiros primos (1971). O resto da nota de `T-227` não muda: `0,43` continua sendo ajuste em faixa finita (B ≤ 97), e o que 021a diz de `k²/(log log 3k)²` continua condicional e **não verificado** por este projeto (`OP-877`; Lean `review: status: unchecked`). Corrigir a atribuição a Iwaniec não deixa a cota `O(n²)` sem apoio algum: tira só esta citação como prova dela.
> - **Divergência de terceiros, resolvida nas páginas lidas (1971: 6 de ~30 páginas).** Costello–Watts (`(k log k)²`) e 021a reproduzem `log²`; Hajdu–Saradha escrevem `h(r) ≪ r² log r` atribuindo ao artigo de 1971, cujas páginas lidas não o escrevem (o `log r` está no Teorema de 1978, multiplicado pelo produto). A origem do erro de Hajdu–Saradha é hipótese de `T-240`, não testada.
> - **O que não muda.** Esta nota não decide se `j(P_n#) = O(n²)` é verdade, não retrata claim, e não afirma nada sobre o Teorema 1 de 1971 nem sobre as pp. 4-27 dele, que não foram lidas. Constante absoluta nunca numérica: nenhum número que o projeto associe a Iwaniec (por exemplo `0,43`) vem dele.
>
> Números e trechos: `research/tarefas/T-244/outbox/codigo/verifica-t244.js` (saída em `research/tarefas/T-244/outbox/tabelas/verifica-t244.txt`); leitura dos PDFs: `research/tarefas/T-240/` (`resultado.md`, `fontes-externas/`). Profundidade: Iwaniec 1978 por texto completo OCR, Iwaniec 1971 por 6 de ~30 páginas; nenhum PDF foi aberto por `T-244`.

---
# Primos Gaps / Bacias Compostas — Resumo & Próximos Passos

> **Frente G** | **Status:** ARTIGO COMPLETO (799 linhas), 10 experimentos, 5 grupos

---

## Estado Atual

Artigo-documento maduro com 14 seções, 10 experimentos controlados e 5 grupos experimentais (U, B, C, A, D). Resultados corrigidos após bug de indexação.

## Resultados Confirmados

| # | Descoberta | Verificação |
|---|------------|:-----------:|
| 1 | **Gap real 1726 compostos** consecutivos (Seed 7, D, B=307) → A_c = 762.5% | Primalidade ✅ |
| 2 | **Escada causal U < B < A < C < D** — separação estatística em 50 seeds | 50 seeds ✅ |
| 3 | **K_crit(97) ≥ 257** (CP-SAT confirma SAT; K=258 TIMEOUT 4h) | Solver ✅ |
| 4 | **E_R ≈ 0** no ponto crítico — annealing reorganiza, não concentra | Scripts ✅ |
| 5 | **Efeito Elástico**: min F_K ⇏ max A_c | 50 seeds ✅ |
| 6 | **D2 > D > D3**: energia ponderada w(d)=1/(1+d) vence | 50 seeds ✅ |
| 7 | **D3 (minimax d_min) resultado NEGATIVO**: distância do 1º buraco não maximiza gap | 50 seeds ✅ |
| 8 | **Escala quadrática**: K_crit ≈ 0.43 × π(B)² (Iwaniec 1978) | Analítico ✅ |
| 9 | **Cobertura mod 18**: fórmula limpa para slots cobertos | Script ✅ |

## Métricas Definidas (6 novas)

| Métrica | Fórmula | Uso |
|---------|---------|-----|
| C(t) | Σ 𝟙[t≡φ_p mod p] | Cobertura por posição |
| H_K | #{t: C(t)=0} | Buracos centrais |
| R_K | (1/K)Σ C(t) | Redundância média |
| F | #{C(t)=1}/#{C(t)≥1} | Fragilidade interna |
| A_c | (C_real - K)/K | Amplificação composta |
| Λ | (C_real - K)/(K·R_K) | Elasticidade lateral |

## Inovações

1. **Basin-Driven Annealing**: otimização explícita de margens laterais (grupo D)
2. **3 propriedades ortogonais**: viabilidade, robustez, elasticidade — experimentalmente separadas
3. **Controle U**: inteiro aleatório puro → separa efeito de escala do efeito CRT
4. **Ablação D/D2/D3**: 3 funções de energia comparadas sistematicamente
5. **Protocolo experimental completo**: grupo + seed + fases + X + gaps + validação

## Próximos Passos

| # | Ação | Prioridade | Esforço |
|:-:|------|:----------:|:-------:|
| 1 | **Tabelas agregadas finais**: média, mediana, percentis, σ para G_real, A_c, Λ, F | 🥇 | 1 sessão |
| 2 | **Gráficos de publicação**: buracos vs gap, fragilidade vs gap, K_crit(B) vs B | 🥇 | 1 sessão |
| 3 | **Rodar Grupo D para múltiplos (B,K)**: B=500,1000 nos regimes crítico e supercrítico | 🥈 | 2 sessões |
| 4 | **Certificados completos**: lista de fases + CRT + X + mapa t→p + primos adjacentes | 🥈 | 1 sessão |
| 5 | **Prova UNSAT para K=258** (B=97) — via SAT/ILP com certificado | 🥈 | difícil |
| 6 | **Comparar com literatura**: Jacobsthal exatos, sistemas de cobertura, Ford-Green-Konyagin | 🥉 | pesquisa |
| 7 | **Submeter ao arXiv** (math.NT + cs.CC) — artigo já tem 799 linhas | 🥉 | LaTeX + revisão |

## Bloqueadores

- Artigo em markdown (36KB) — precisa conversão para LaTeX
- Falta comparação formal com valores conhecidos de Jacobsthal
- K=258 TIMEOUT não prova UNSAT

## Conexão com Outras Pesquisas

| Pesquisa | Conexão |
|----------|---------|
| complexidade_np_bacias_crt | Compartilha a escala quadrática K_crit e o solver CP-SAT |
| coordenadas_primoriais | Gaps explicados por ponteiros no odômetro (C3) |
| ponte_mat_cs | Autocorrelação negativa dos gaps (lag-1 = -0.029) |
| teoria_rh | Se var/mean² → constante, consistente com RH (Montgomery 1973) |

## Arquivos-chave
- `Bacias Compostas Induzidas por CRT.md` — artigo principal (799 linhas, 36KB)
- `18_cobertura_modular.md` — fórmula de cobertura mod 18
- `conexao_cramer_crt.md` — conexão Cramér↔CRT
- `codigo/` — scripts de annealing, CP-SAT, validação
