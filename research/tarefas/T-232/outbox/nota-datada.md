---
id: T-232.nota-datada
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-232
ator: cientifico-T232-s1
bundle_id: bundle:84a0b8b3-ff75-4234-8dc7-9f56052b5fd5
criado_em: 2026-10-11
atualizado_em: 2026-10-12
---

# Notas datadas de T-232 — texto pronto e onde aplicar

> Produzidas na outbox. **Quem aplica é o `revisor-integrador`, depois da barra §2.5**
> (`FONTES-E-ESCRITA.md` §2: superfície `legado` = "registro histórico | sem reescrita; apenas
> overlay/relacao"). Nenhuma cópia vai para `fontes-legadas/`. Todas as aplicações são acréscimo
> (`tipo_mudanca: extensao`): não mudam corpo verbatim, `estado_epistemico`, `rigor`, `legado_status`
> nem a classificação proposta. Na aplicação, troque `RC-T-232` pelo id real do parecer de mérito de
> T-232, se for outro.

Todo número abaixo vem de `research/tarefas/T-232/outbox/codigo/verifica-t232.js` (saída em
`tabelas/verifica-t232.txt`), que lê só o bundle congelado. Todo trecho entre aspas ou crases foi
conferido verbatim por linha pelo mesmo script (seção B). Fontes externas aparecem com a profundidade
lida (`AGENTS.md` §2.11): nenhuma foi aberta por esta tarefa; todas vêm de extratos e excertos
congelados por T-225 e T-226.

Ordem de aplicação sugerida: a nota 2 (três alvos) e a nota 3 (errata) tocam o mesmo overlay de
Bacias; aplique a nota 2 primeiro e a errata como bloco seguinte, cada uma com a sua linha de histórico.

## 1. OP-883 — `artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex`

**Superfície.** O draft não tem entrada em `research/migracao/propriedade.md` (`busca-literal.js`, ripgrep
14.1.1, 1 arquivo, 0 hits, controle positivo reencontrado: instruções do bundle §2), vive em `artigos/`,
e não tem `.log.md` nem `.meta.md` vizinho. Mesmo regime de `T-228` para `artigos/.../paper_primorial_dilation.md`:
a superfície é o próprio arquivo. O motivo vai no evento de integração (não há `.log.md` onde registrá-lo).

**O que a nota registra.** (a) as linhas 23, 76 e 178 atribuem a Iwaniec uma cota quadrática `O(n^2)`;
as três fontes lidas atribuem a ele cota **com fator logarítmico**; (b) a linha 76 chama de
`decreasing` uma razão que a tabela das linhas 59-68 do mesmo draft mostra **não monótona**.

**Medições** (`verifica-t232.js`, seção C):

| grandeza | valor |
|---|---|
| linhas do draft com `Iwaniec` (RegExp do Node, 1 arquivo, 211 linhas) | 23, 29, 76, 178, 203 |
| tabela `tab:validation` (l.59-68), `K_crit/n^2` para n = 6, 7, 8, 9, 10, 11, 14, 15, 20, 25 | 0.5833, 0.5102, 0.5156, 0.4815, 0.4500, 0.4711, 0.4541, 0.4400, 0.4325, 0.4112 |
| subidas entre linhas consecutivas da tabela | 2: n = 7 → 8 (0.5102 → 0.5156, +0.0054) e n = 10 → 11 (0.4500 → 0.4711, +0.0211) |
| extremos citados no texto (l.76: `from 0.583 to 0.411`) | corretos: 0.5833 e 0.4112 |
| as 10 linhas (B, K_crit, j) contra a série publicada de T-226 (`razao-k2.txt`, k = 6..54) | 10 de 10 casam: `B = p_k`, `j = h(k)`, `K_crit = h(k) − 1` |
| passos k−1 → k em que `(h(k)−1)/k^2` sobe, na série publicada k = 6..54 | 13 de 48 (k = 8, 11, 14, 19, 20, 25, 31, 32, 34, 37, 40, 48, 51) |
| `(h(k)−1)/k^2`, k = 6..54 | máximo 0.5833 (k = 6), mínimo 0.2939 (k = 54) |

**Atribuição a Iwaniec** (`verifica-t232.js`, seção B e C; denominador: os três textos **como extrato ou
excerto**, 786, 217 e 270 linhas; RegExp `Iwaniec` acha 6, 3 e 2 linhas; controle positivo: a mesma RegExp
reencontra Iwaniec nas três):

| fonte | profundidade | o que atribui a Iwaniec | referência a que atribui |
|---|---|---|---|
| openai/math 021a | `[LIDO — excerto]` | l.77-79: *"Iwaniec’s work on"* / *"the error term in the linear sieve gave an estimate of order k2 log2 k when the prime divisors"* / *"are the first k primes [14]"*; l.84-85: *"Iwaniec’s shifted-sieve argument removed two logarithmic factors and"* / *"established h(k) ≪ k2 log2 k for arbitrary prime sets [15, Theorem and Corollary, p. 226]."* | [14] Acta Arith. 19 (1971), l.727; [15] *On the problem of Jacobsthal*, Demonstratio Math. 11 (1978), 225–231, l.730 |
| Costello–Watts, arXiv:1208.5342v2 (2012) | `[LIDO — extrato do arXiv 2012]` | l.26-28: *"Iwaniec’s proof [4] that"* / *"h(k) ≤ C (k log k)2"*; l.30: Jacobsthal perguntou se `h(k) ≤ C k2` (l.21-23: *"Jacobsthal asked whether"*), e a cota de Iwaniec *"gives our closest approach"* a essa pergunta | [4] *On the problem of Jacobsthal*, Demonstratio Mathematica 11 (1978), 225–231 (l.655) |
| Hajdu–Saradha (pré-print) | `[LIDO — extrato do pré-print]` | l.63-66: *"Iwaniec [5] showed"* `h(r) ≪ r2 log r`, com `h(r) = j(p1p2 . . . pr)` (l.32) | [5] *On the error term in the linear sieve*, Acta Arith. 19 (1971), 1–30 (l.746). **Outro trabalho**, não o do `bibitem` do draft |

Leitura dos expoentes: nos extratos, `k2`, `r2` e `log2` são expoentes cujo sobrescrito o `pdftotext` perdeu;
isto é leitura, não citação exata. As três fontes concordam em **ordem quadrática vezes fator logarítmico**,
**não concordam no expoente do log** (`log r` em Hajdu–Saradha para o trabalho de 1971; `log2` em 021a para os de 1971 e
1978; `(k log k)2` em Costello–Watts para o de 1978). Nenhum dos trechos acima atribui a Iwaniec cota
quadrática sem log. **Isto é atribuição de terceiros sobre o que um extrato mostra: o corpo de Iwaniec (1978 e
1971) não foi lido por ninguém neste projeto** (vão: `OP-887` cobre Hagedorn e os publicados; Iwaniec não tem
portador, ver `propostas.md`). O critério de morte de `OP-883` (corpo de Iwaniec 1978 provar `h(k) ≪ k^2`) **não
é testável com este bundle** e a nota não o declara refutado.

**Onde inserir** (acréscimo de linhas de comentário LaTeX `%`, invisíveis no PDF; nenhuma linha existente muda;
as linhas 77 e 179 estão em branco e as linhas 76 e 178 são os parágrafos citados, conferido pelo script):

- **Bloco A:** entre a l.76 e a l.77 (fim do parágrafo da subseção *Quadratic Scaling*).
- **Bloco B:** entre a l.178 e a l.179 (fim do parágrafo *Related Work* que contém *"was proved by Iwaniec"*).

**Bloco A** (inglês, ASCII, como o draft):

```latex
% --- dated note T-232 / OP-883 (2026-10-11); addition only, nothing above was changed ---
% (b) "decreasing": the ratio K_crit/n^2 of Table tab:validation (lines 59-68 of this file) is not
%     monotone. It rises from n=7 (0.5102) to n=8 (0.5156) and from n=10 (0.4500) to n=11 (0.4711)
%     [research/tarefas/T-232/outbox/codigo/verifica-t232.js, section C]. The endpoints quoted in the
%     sentence above are right (0.5833 at n=6, 0.4112 at n=25). The same ten (B, K_crit, j) triples
%     coincide with the published series (h(k)-1 for k=6..54, T-226): there the ratio rises in 13 of
%     48 steps; maximum 0.5833 (k=6), minimum 0.2939 (k=54). So "decreasing" holds as a trend, not stepwise.
% (a) "consistent with Iwaniec's theorem" (also in the abstract, line 23, and in line 178): the sources
%     read by this project attribute to Iwaniec a bound with a logarithmic factor, not a plain O(n^2);
%     see the note after the Related Work paragraph. A finite table (n <= 25) cannot confirm an
%     asymptotic bound either way; "confirming" is the author's reading, not a measurement.
% --- end of dated note ---
```

**Bloco B** (inglês, ASCII):

```latex
% --- dated note T-232 / OP-883 (2026-10-11); addition only, nothing above was changed ---
% Quotations below are ASCII transliterations of PDF text (exponents restored by reading); the exact lines are in the bundle.
% "The quadratic upper bound j(P_n#) = O(n^2) was proved by Iwaniec": third-party sources, read as
% excerpts/extracts (the body of Iwaniec 1978 and 1971 was NOT read), attribute to Iwaniec a bound with a log factor:
%  - openai/math 021a [read: excerpt], lines 77-79 and 84-85: Iwaniec's work on the error term in the linear
%    sieve (Acta Arith. 19, 1971, ref. [14]) gives order k^2 log^2 k for the first k primes; his shifted-sieve
%    argument (Demonstratio Math. 11, 1978, ref. [15], the bibitem Iwaniec78 here) establishes
%    h(k) << k^2 log^2 k for arbitrary prime sets. Line 87: its Theorem 1.1 "reaches the quadratic scale asked for by"
%    Jacobsthal. Declared verification: a Lean formalization of the statement is described in lean-docs/021.md (line 9);
%    catalogue review status "unchecked" [reported by RES-T-227, not re-read here].
%  - Costello-Watts, arXiv:1208.5342v2 [read: extract], lines 21-30: Jacobsthal asked whether h(k) <= C k^2;
%    "Iwaniec's proof [4] that h(k) <= C (k log k)^2 ... gives our closest approach" ([4] = Demonstratio 1978).
%  - Hajdu-Saradha preprint [read: extract], lines 63-66: "Iwaniec [5] showed h(r) << r^2 log r" ([5] = Acta Arith. 19,
%    1971, a different paper), with h(r) = j(p_1 ... p_r).
% The three sources agree on "quadratic times a logarithmic factor" and disagree on the power of the log.
% None of the lines read attributes a plain O(n^2) to Iwaniec. This note does not claim that no quadratic bound
% was published before 021a (lean-docs/021.md line 9 mentions "the earlier quadratic bound" without saying whose).
% Bibitem Iwaniec78 (title, journal, volume, pages 225-231, year 1978) matches refs [4] (Costello-Watts) and [15] (021a).
% Adjacent, not part of OP-883: the row n=25 (K_crit=257, j=258) also appears in Ziller 2019, Table 2 (arXiv:1903.11973v2)
% [read: extract] -- see the note for OP-886; the caption statement "not independently confirmed by our solver" stays true.
% Also adjacent: the caption (line 71) says the solver timed out at 1200 s for K=258; the lab text (Bacias CRT, line 605) says 4 h.
% Suggested rewording for the author to decide (NOT applied): attribute to Iwaniec a bound of order n^2 times a power of log n
% (as reported by the sources above) and cite the unrestricted O(n^2) question as Jacobsthal's.
% --- end of dated note ---
```

**Entrada de histórico:** o draft não tem `.log.md`. Registre o motivo no evento de integração:
`nota datada T-232/OP-883: comentario LaTeX em draft_artigo_fase1.tex apos l.76 e l.178; acrescimo, nenhuma linha existente alterada; atribuicao a Iwaniec por terceiros (021a excerto, Costello-Watts extrato, Hajdu-Saradha extrato), corpo de Iwaniec nao lido; razao K_crit/n^2 nao monotona em n=7->8 e n=10->11`.

## 2. OP-886 — três overlays em `research/linhagens/psq/`

**Superfície e estrutura** (instruções do bundle §2; as três entidades estão em fase `validada`, a origem
legada é a autoritativa e o lado `research/` recebe o overlay). **Núcleo comum** abaixo; cada alvo
acrescenta a lista das linhas do original que ele lê.

| alvo | arquivo | inserir | linhas da origem afetadas (= linha do overlay − deslocamento) | `.log.md` hoje |
|---|---|---|---|---|
| Bacias | `PSQ-bacias-compostas-induzidas-por-crt.md` | depois da l.29 (`verificação pendente`) e antes da l.30 em branco; linha `>` vazia antes do bloco | 604-605, 611, 613, 653, 669, 687 (deslocamento 31) | 3 entradas |
| primos_gaps/RESUMO | `PSQ-primos-gaps-resumo.md` | depois da l.51 (fim da nota T-227) e antes da l.52 em branco; linha `>` vazia antes do bloco | 17, 52, 53, 59, 60 (deslocamento 53) | 3 entradas |
| complexidade/RESUMO | `PSQ-complexidade-np-bacias-crt-resumo.md` | depois da l.74 (fim da nota T-227) e antes da l.75 em branco; linha `>` vazia antes do bloco | 23, 24, 45, 48, 53 (deslocamento 76) | 3 entradas |

**Medições** (`verifica-t232.js`, seção D):

- Critério de morte de `OP-886` **não disparou**: `Ziller|Hagedorn|Morack|Costello|Hajdu|Saradha` acha 0
  linhas nos 3 textos legados congelados (RegExp do Node; denominador 3 arquivos, 936 linhas); controle
  positivo: a mesma RegExp reencontra `Hajdu` no draft. Tentativa de refutar o zero em prosa sem o nome
  (`/literatura|tabelad|publicad|j\(P|Jacobsthal exatos|valores conhecidos|OEIS/i`): 4 linhas, todas
  pedidos de comparação futura (Bacias l.669; `primos_gaps/RESUMO.md` l.53 e l.59; `complexidade/RESUMO.md`
  l.48), nenhuma cita o valor. Os PSQ do lado `research/` não estão no bundle; a estrutura deles é a medida
  na montagem. A varredura **não** cobre o histórico git nem o resto do acervo.
- Ziller (2019), Tab. 2, l.544 do integral `[LIDO — extrato]`: `25 97 113 258 258` (cabeçalho l.537: `k pk qk h(k) H(k) Ω(k) ncov`); `h(k) = j(pk#)` (Def. 1.2, l.67) ⇒ `j(P_25) = 258`.
- Ziller–Morack (2017), Tab. 1, l.1323 `[LIDO — extrato]`: `25 97 258 128 4`; `h(n) = 2·ω(n) + 2` (l.147): 2·128 + 2 = 258.
- `p_25 = 97` e `π(97) = 25` (crivo próprio, seção A). `K_crit(97) = 258 − 1 = 257`, igual ao `257` da tabela do draft (l.68) e ao relato do lab (Bacias l.604-605).

**Núcleo comum** (substitua `{LINHAS}` e `{ESPECÍFICO}` conforme o alvo, abaixo):

```markdown
>
> **Nota datada 2026-10-11 — `K_crit(97) = 257` já está tabelado na literatura (pré-prints arXiv; Hagedorn 2009 é fonte periódica anterior, não lida aqui); a
> prova de UNSAT para K = 258 não é necessária para conhecer o valor** (`T-232`, origem `OP-886`;
> base `RES-T-226` e `RC-T-226`; parecer desta nota `RC-T-232`). O corpo abaixo continua verbatim e o
> registro histórico não se reescreve: esta nota só diz como ler {LINHAS} do original.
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
> - **O que perde precedência.** Tratar como aberta a questão do valor: {ESPECÍFICO}.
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
```

**`{LINHAS}` e `{ESPECÍFICO}` por alvo:**

- **Bacias** (`PSQ-bacias-compostas-induzidas-por-crt.md`).
  `{LINHAS}` = `a §14 (tabela de K = 255..258 em l.604-605, a conclusão "K_crit(97) >= 257." em l.611 e a frase da l.613), a limitação da l.669 e o passo da l.687`.
  `{ESPECÍFICO}` = `a l.613 (*"A hipótese K_crit(97) = 257 permanece plausível, mas exige uma prova de UNSAT para K=258"*) trata como hipótese o valor que a tabela publica; a l.669 (*"Comparação com literatura. É necessário comparar os resultados com valores conhecidos da função de Jacobsthal"*) tem, para K_crit(97), a resposta em Ziller Tab. 2 e Ziller–Morack Tab. 1; a l.687 (*"Implementar um solver SAT/ILP para verificar satisfatibilidade de casos como (B=97, K=260)"*) pede o que a tabela já dá, pois com K_crit(97) = 257 não existe cobertura de comprimento 258 nem 260 (uma cobertura de K posições restringe-se a uma de 257). A l.653 (*"Entretanto, este trabalho não reivindica prova de valores exatos da função de Jacobsthal."*) continua exata e não é tocada`.
  Acrescentar, como último item do bloco, a ponta da errata de `OP-888` (nota 3 abaixo): `- **T-225.** A célula 021 × O1-d de T-225 tem este texto como alvo e foi classificada \`complementada\`; com o valor acima, a classe passa a \`perde-precedencia\` (errata datada 2026-10-11, \`T-232\`, origem \`OP-888\`; ver abaixo e \`OP-888\`).`

- **primos_gaps/RESUMO** (`PSQ-primos-gaps-resumo.md`).
  `{LINHAS}` = `as linhas 17, 52, 53, 59 e 60`.
  `{ESPECÍFICO}` = `os itens de próximos passos *"Prova UNSAT para K=258"* (l.52) e *"Comparar com literatura: Jacobsthal exatos, sistemas de cobertura, Ford-Green-Konyagin"* (l.53), e o bloqueador *"Falta comparação formal com valores conhecidos de Jacobsthal"* (l.59), no que dizem respeito a K_crit(97): o valor é o da tabela, de modo que o bloqueador da l.59 está resolvido para esse ponto (e só para esse). A l.17 (*"K_crit(97) ≥ 257"*, *"Solver ✅"*) e a l.60 (*"K=258 TIMEOUT não prova UNSAT"*) continuam verdadeiras. Sobre a l.22 e a l.66, ver a nota de T-227, acima`.

- **complexidade/RESUMO** (`PSQ-complexidade-np-bacias-crt-resumo.md`).
  `{LINHAS}` = `as linhas 23, 24, 45, 48 e 53`.
  `{ESPECÍFICO}` = `os itens *"Prova formal de UNSAT para K=258"* (l.45) e *"Comparar com literatura de Jacobsthal, sistemas de cobertura existentes"* (l.48), e o bloqueador *"K=258 TIMEOUT não prova UNSAT — precisa de solver mais potente ou certificado"* (l.53), no que dizem respeito ao valor de K_crit(97): o solver mais potente ou o certificado não são necessários para conhecer o valor, que é o da tabela. A l.23 (*"K_crit(97) ≥ 257 — confirmado por CP-SAT"*) e a l.24 (*"K=257 SAT (713s) → K=258 TIMEOUT (4h)"*) continuam verdadeiras como relato do lab. Sobre a l.22 e a l.37, ver a nota de T-227, acima`.

**Entradas de histórico** (acrescentar em cada `.log.md`; `digest_depois` = 12 primeiros hex do SHA-256 do alvo
**depois** de inserir, LF; numerar na sequência que o arquivo tiver no momento da aplicação, hoje `4`):

```markdown
| 4 | 2026-10-11 | revisor-integrador | T-232 (OP-886, RC-T-226, RC-T-232) | extensao | l.604-613, 653, 669, 687 do original tratam K_crit(97)=257 como hipotese plausivel com prova de UNSAT para K=258 pendente; Ziller 2019 Tab. 2 (l.544 do integral) e Ziller-Morack 2017 Tab. 1 (l.1323), pre-prints arXiv lidos por extrato, publicam j(P_25)=258, logo K_crit(97)=257 pela ponte K_crit(B)=j(P_pi(B))-1 (definicao de Bacias §2; codigo do CP-SAT nao auditado); nota datada registra a perda de precedencia da hipotese e dos itens de trabalho futuro, sem retratar K_crit(97)>=257 nem afirmar certificado de UNSAT do lab; Hagedorn 2009 (fonte periodica anterior) nao lido por T-232, sem afirmacao de prioridade | <digest_depois> |
```
(Bacias.)

```markdown
| 4 | 2026-10-11 | revisor-integrador | T-232 (OP-886, RC-T-226, RC-T-232) | extensao | l.17, 52, 53, 59, 60 do original tratam K_crit(97)=257 como ja medido pelo solver com UNSAT de K=258 e comparacao com Jacobsthal exatos pendentes; Ziller 2019 Tab. 2 e Ziller-Morack 2017 Tab. 1 (pre-prints arXiv, extratos) publicam j(P_25)=258, logo K_crit(97)=257 (ponte de Bacias §2; CP-SAT nao auditado); nota datada registra a perda de precedencia dos itens e do bloqueador da l.59 para esse ponto, sem retratar nada; Hagedorn 2009 (fonte periodica anterior) nao lido por T-232, sem afirmacao de prioridade | <digest_depois> |
```
(primos_gaps.)

```markdown
| 4 | 2026-10-11 | revisor-integrador | T-232 (OP-886, RC-T-226, RC-T-232) | extensao | l.23, 24, 45, 48, 53 do original tratam K_crit(97)=257 como relato do solver com prova de UNSAT para K=258 pendente; Ziller 2019 Tab. 2 e Ziller-Morack 2017 Tab. 1 (pre-prints arXiv, extratos) publicam j(P_25)=258, logo K_crit(97)=257 (ponte de Bacias §2; CP-SAT nao auditado); nota datada registra a perda de precedencia dos itens e do bloqueador da l.53 para o valor, sem retratar nada; Hagedorn 2009 (fonte periodica anterior) nao lido por T-232, sem afirmacao de prioridade | <digest_depois> |
```
(complexidade.)

## 3. OP-888 — errata datada à célula `021 × O1-d` de T-225

**Por que errata e não edição.** `T-225` está `concluida`: `outbox/` é imutável e `AGENTS.md` §2.4 diz que
registro histórico datado se clarifica com nota, não se reescreve. `RES-T-225` e o CSV ficam como estão.

**Medições** (`verifica-t232.js`, seção E):

- Critério de morte de `OP-888` **não disparou**: na cópia congelada de T-225, a célula `021 × O1-d` é
  `complementada` (CSV, 138 células de dados, 8 campos por linha; as outras cinco famílias dão `intocada`),
  e nenhuma linha com `O1-d` em `RES-T-225`, `RC-T-225`, `tarefa.md` ou CSV declara `perde-precedencia` ou
  errata além do *"A classe pode subir para perde-precedência: ver proposta 1"* (`RES-T-225` l.110).
  `tarefa.md` de T-225 não tem a string `O1-d`; `RC-T-225` a tem nas l.184 e l.194.
- Contagem por classe no CSV, `{"superada":5,"intocada":123,"complementada":7,"contradita":3}`, concorda com
  `tabela-contagem.txt`. **Depois da errata:** `{"superada":5,"intocada":123,"complementada":6,"contradita":3,"perde-precedencia":1}`
  (soma 138); células em `superada|contradita|perde-precedencia`: 8 → 9. A célula é *"frente C/G, sem
  objetivo (registrada, nao conta)"*: o conjunto que conta para o critério de morte de T-225 (só `003×O6-a`) **não muda**.

**Onde aplicar** (nenhum lugar em `T-225/outbox/`):

1. **Relação em `OP-888`**: o texto abaixo, como motivo/encerramento da oportunidade (pela ferramenta
   `oportunidades.js`, que é do integrador), com o ponteiro para este `nota-datada.md` §3. É a forma
   "overlay/relação" que `FONTES-E-ESCRITA.md` §2 admite quando o objeto histórico não aceita escrita.
2. **Ponta no overlay de Bacias**: o último item do bloco da nota 2 (Bacias) já remete à errata.
   A entidade cuja linha é `O1-d` é Bacias; o overlay é onde um leitor do texto a vê.

**Texto da errata:**

```markdown
**Errata datada 2026-10-11 à célula `021 × O1-d` de `T-225`** (`T-232`, origem `OP-888`; base `RES-T-226` §4 e
`RC-T-226`). `RES-T-225` e `tabelas/familia-x-afirmacao.csv` não foram editados: `T-225` está `concluida`.

- **Onde.** `RES-T-225` l.110 (*"O1-d — Bacias CRT (frente C/G, sem objetivo)"*) e a linha `"021","O1-d"` do CSV (l.109).
- **Antes.** Classe `complementada`, com a nota *"os valores para k = 25 = π(97) não estão no excerto. A classe pode subir para perde-precedência: ver proposta 1"*.
- **Depois.** Classe `perde-precedencia`. Motivo: `T-226` leu no corpo de Ziller (2019), arXiv:1903.11973v2 —
  a ref. [29] de openai/math 021a (`021a` l.781; citada em l.120-121 como *"Ziller computed the"* /
  *"maximum over arbitrary prime sets through 43 prime factors [29, Section 3]."*) — a linha de k = 25 da
  Tabela 2, `25 97 113 258 258`, e em Ziller–Morack (2017) `25 97 258 128 4` `[LIDO — extrato, ambos]`:
  `K_crit(97) = j(P_25) − 1 = 257`. A regra pré-registrada de T-225 (`bundle/instrucoes.md` l.100-102) diz
  *"citacao no manuscrito conta como literatura; registrar qual referencia"*: a referência é [29] (Ziller 2019).
  O valor de k = 25 está em [29], lido por T-226; **não** está no excerto de 021a.
- **Limite da classe.** A definição de `perde-precedencia` fala de afirmação que *"reivindica originalidade ou
  novidade"*; a célula trata o valor como hipótese aberta (Bacias l.613) e Bacias l.653 diz *"não reivindica
  prova de valores exatos da função de Jacobsthal."* Leitura rival dentro das classes de T-225: `superada`
  (`instrucoes.md` l.96-98, *"trata como aberto"*), com a mesma consequência de contagem. A classe adotada é a
  de `OP-888`, proposta 4 de `T-226`, que o crítico de T-226 confirmou (`RC-T-226`); esta errata não escolhe entre os dois rótulos além disso.
- **Efeito nas contagens de T-225** (`T-232/outbox/codigo/verifica-t232.js`, seção E): `complementada` 7 → 6,
  `perde-precedencia` 0 → 1; células em `superada|contradita|perde-precedencia` 8 → 9. A célula é "frente C/G,
  sem objetivo (registrada, nao conta)": o que conta para o critério de morte de T-225 (só `003×O6-a`) e o
  veredito `passou` de T-225 não mudam.
- **Condicional.** As tabelas de Ziller e Ziller–Morack são cálculo exaustivo publicado (Ziller e Ziller–Morack em pré-print arXiv; Hagedorn 2009, fonte periódica anterior citada por outras fontes, não lido aqui; nenhuma prioridade afirmada), não
  certificado formal; os artigos publicados e Hagedorn 2009 não foram lidos (`OP-887`). 021a continua lida por excerto.
```

**Entrada de histórico para o overlay de Bacias** (a errata é o item final do bloco da nota 2, então
**não** gera linha própria; a linha 4 acima já a cobre). Se o integrador aplicá-la como bloco separado,
acrescente:

```markdown
| 5 | 2026-10-11 | revisor-integrador | T-232 (OP-888, RC-T-226, RC-T-232) | extensao | errata datada: a celula 021 x O1-d de T-225 (Bacias CRT) passa de complementada a perde-precedencia, porque a ref. [29] de openai/math 021a (Ziller 2019 Tab. 2) publica j(P_25)=258; T-225 concluida, outbox imutavel, nada editado la; limite da classe declarado; Hagedorn 2009 (fonte periodica anterior) nao lido por T-232, sem afirmacao de prioridade | <digest_depois> |
```

## 4. O que estas notas não fazem

- Não editam `fontes-legadas/`, `REGISTRY.md`, `RES-T-225`, o CSV de T-225 nem o corpo do draft.
- Não mudam nenhum campo epistemológico, nem retratam `K_crit(97) ≥ 257`.
- Não leem o corpo de Iwaniec (1971, 1978), de Hagedorn (2009) nem os artigos publicados em Math. Comp.
- Não medem `K_crit` com solver: o valor 257 vem de tabela publicada (pré-prints arXiv; Hagedorn 2009 é fonte anterior não lida aqui; nenhuma prioridade afirmada).
- Não decidem se o draft será reescrito: o texto sugerido no Bloco B é para o autor decidir.
