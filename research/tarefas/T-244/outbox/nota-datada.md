---
id: T-244.nota-datada
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-244
ator: cientifico-T244-s1
bundle_id: bundle:9ae02fc1-a0f1-4c7d-bda1-5359a24cb33d
criado_em: 2026-10-13
atualizado_em: 2026-10-13
---

# Notas datadas de T-244 — o corpo de Iwaniec 1971 e 1978, texto pronto e onde aplicar

> Produzidas na outbox. **Quem aplica é o `revisor-integrador`, depois da barra §2.5** (`FONTES-E-ESCRITA.md` §2 e §7.1:
> o `agente-cientifico` propõe na outbox e não escreve em `artigos/`; superfície `legado` = "overlay/relação"). Nenhuma
> cópia vai para `fontes-legadas/`. Tudo é acréscimo (`tipo_mudanca: extensao`; `criacao` só para o `.log.md` do draft, se
> ele ainda não existir): nenhum byte do corpo verbatim, `estado_epistemico`, `rigor`, `legado_status` ou classificação muda.
> Troque `RC-T-244` pelo id real do parecer de mérito de T-244, se for outro.

Todo número e todo trecho vêm de `research/tarefas/T-244/outbox/codigo/verifica-t244.js` (saída em
`tabelas/verifica-t244.txt`), que lê só o bundle: cada trecho entre aspas é conferido verbatim, por linha, nos extratos de
`T-240` copiados para o bundle, e cada bloco LaTeX é inserido numa cópia do draft em pasta temporária e compilado.
Profundidade de leitura (`AGENTS.md` §2.11), que acompanha cada afirmação abaixo: Iwaniec 1978
`[LIDO — texto completo, camada OCR; pp. 227-229 só por OCR; pp. 225, 226, 230, 231 conferidas também como imagem]`;
Iwaniec 1971 `[LIDO — imagens, revista pp. 1-3 e 28-30; pp. 4-27 não lidas]`. Esta tarefa não abriu nenhum PDF; a leitura é
a de `T-240` (`RES-T-240`, `RC-T-240`).

## 0. Ordem de aplicação e compatibilidade com `T-241`

`T-241` (em `em_conformidade` na montagem de `T-244`, devolvida depois por ter proposto o bloco do draft como comentário `%`
invisível; a revisão dela é `RC-T-241`) propõe notas no **mesmo draft** e nos **mesmos dois PSQ**. Conteúdo: não se
sobrepõe. `T-241` trata do `TIMEOUT` de K = 258 (1200 s × 4 h) e de Hagedorn 2009; esta tarefa trata só de Iwaniec (a cota que
o corpo prova). Nenhuma nota repete a outra e cada uma cita a outra por tarefa, nunca por número de linha.

| ponto | regra |
|---|---|
| ordem | **`T-241` primeiro, `T-244` depois.** Mas as duas são independentes: nada abaixo depende de a outra já estar aplicada |
| draft, âncora | por **texto**, nunca por linha: a nota de `T-241` entra depois do `\end{table}` da `tab:validation` (acima de tudo o que esta tarefa toca) e desloca todas as linhas abaixo da l.73. As âncoras desta tarefa (§1) são linhas de texto únicas, e o verificador as acha uma vez só no draft de hoje |
| draft, `.log.md` | `FONTES-E-ESCRITA.md` §7.5: o primeiro a aplicar cria `draft_artigo_fase1.tex.log.md` (entrada 1 `criacao`, digest do arquivo **antes** da primeira nota); o segundo apenas **anexa**. O texto das entradas desta tarefa está em §1, com as duas variantes |
| draft, forma | esta nota é VISÍVEL e delimitada pelos marcadores exatos de §7.2, como o precedente `artigos/05_riemann_geometric_constraint/en/main.tex` (nota de `T-228`). **Divergência declarada, sem editar `T-241`:** a nota de `T-241` neste draft estava proposta como comentário `%` (invisível, marcadores `% --- dated note ...`), que a §7.2 não admite; o parecer dela é que decide |
| PSQ | `sobrepor-nota.js --local cabecalho` acrescenta depois da última linha não vazia do cabeçalho, então as notas das duas tarefas coexistem em qualquer ordem. O texto abaixo não diz "acima" nem "abaixo": diz "as notas de `T-227` e `T-232` deste cabeçalho" |
| `PDF` | o `.pdf` ao lado do `.tex`, se houver, fica defasado (§7.4); a entrada de histórico diz isso. Esta tarefa não o regenera |

## 1. Draft da Frente C — dois blocos VISÍVEIS (`OP-903`)

**Alvo:** `artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex` (no bundle: 246 linhas
pelo `wc -l`; sha256 do arquivo, convenção LF = bytes brutos porque não há CR, ver `verifica-t244.txt` seção D).

**O que as linhas dizem hoje** (trechos conferidos verbatim): resumo, "confirmation of the quadratic scaling
$K_{crit} = O(n^2)$ consistent with Iwaniec's theorem" (hoje l.23); "Quadratic Scaling", "confirming the quadratic upper bound
$K_{crit}(n) = O(n^2)$ consistent with Iwaniec's theorem \cite{Iwaniec78}" (l.76); Related Work, "The quadratic upper bound
$j(P_n\#) = O(n^2)$ was proved by Iwaniec \cite{Iwaniec78}." (l.190). A l.29 só cita `\cite{Erdos50,Iwaniec78}` como tema
clássico e **não atribui cota**: fica fora (`RC-T-240` achado 2). A conclusão repete "confirmation of the quadratic scaling"
sem nomear Iwaniec e também fica fora.

**Onde inserir** (acréscimo de linhas; nenhuma linha existente muda):

- **Bloco A**, no fim do bloco de `T-232` da subseção "Quadratic Scaling": depois da linha `% --- end of dated note ---` que
  segue a linha `%     asymptotic bound either way; "confirming" is the author's reading, not a measurement.`
- **Bloco B**, no fim do bloco de `T-232` do parágrafo Related Work: depois da linha `% --- end of dated note ---` que segue a
  linha `% (as reported by the sources above) and cite the unrestricted O(n^2) question as Jacobsthal's.`

Cada âncora é única no draft de hoje (`verifica-t244.txt`, seção C). Se a nota de `T-241` ainda não estiver aplicada, nada muda
para estes blocos.

**Bloco A** (cola-se a linha em branco que o arquivo já tem; os marcadores são os de §7.2):

```latex
% --- nota datada T-244 / OP-903 (2026-10-13); acrescimo, nada acima foi alterado ---
\noindent\emph{Dated note (2026-10-13; T-244, from OP-903; internal note, not the author's text).}
The sentence above, ``confirming the quadratic upper bound $K_{crit}(n) = O(n^2)$ consistent with Iwaniec's theorem'' (also in the abstract), appeals to \cite{Iwaniec78}. The body of that paper was read by this project after the earlier dated notes in this file [read: Iwaniec 1978, full text, OCR layer, pages 227--229 by OCR only; Iwaniec 1971, pages 1--3 and 28--30 by image, pages 4--27 not read]. What it proves carries a logarithmic factor: $C(r) \ll r^2 \log^2 r$ for $r$ arbitrarily chosen primes (Corollary, 1978) and $C_0(r) \ll r^2 \log^2 r$ for the first $r$ primes (Theorem~2, 1971). With $h(k) = j(p_1 \cdots p_k)$ this reads $h(k) \ll k^2 \log^2 k$ (the translation is the project's, not the papers'). The phrase ``the body of Iwaniec 1978 and 1971 was NOT read'' in the dated note after the Related Work paragraph is therefore obsolete; the phrase ``none of the lines read attributes a plain $O(n^2)$ to Iwaniec'' also holds for the pages now read. A finite table with $n \le 25$ is compatible with $n^2 \log^2 n$ as with $n^2$, so it does not discriminate between them; details in the dated note after the Related Work paragraph.
\par
% --- fim da nota datada T-244 ---
```

**Bloco B**:

```latex
% --- nota datada T-244 / OP-903 (2026-10-13); acrescimo, nada acima foi alterado ---
\noindent\emph{Dated note (2026-10-13; T-244, from OP-903; internal note, not the author's text).}
The sentence ``The quadratic upper bound $j(P_n\#) = O(n^2)$ was proved by Iwaniec \cite{Iwaniec78}'' is not supported by the body of that paper, nor by the 1971 paper it builds on [read: Iwaniec 1978, full text, OCR layer, pages 227--229 by OCR only, pages 225, 226, 230 and 231 also by image; Iwaniec 1971, pages 1--3 and 28--30 by image, pages 4--27 not read]. In the papers' notation, $C(r)$ is the maximal length of a run of consecutive integers each divisible by one of $r$ primes chosen arbitrarily, and $C_0(r)$ is the same for the first $r$ primes. (i)~1978, Corollary: $C(r) \ll r^2 \log^2 r$; the Theorem behind it says that every interval of length $c\,(1-1/q_1)^{-1} \cdots (1-1/q_r)^{-1} r^2 \log r$ contains at least $r^2$ integers coprime to $q_1 \cdots q_r$, with $c$ an absolute constant that is not given a value. (ii)~1978, introduction: the paper says that by the sieve method ``the exponent 2 cannot be reduced'' and presents $C(r) \ll r^2$ as Jacobsthal's question, not as its own result; it also records, for the first $r$ primes, $C_0(r) \ll r^2 \log^2 r$ as proved in its reference~[3], and an added-in-proof estimate $C(r) \ll r^2 \log^4 r$ by Vaughan derived from it. (iii)~1971, Theorem~2: $C_0(r) \ll r^2 \log^2 r$, and the paper says that the results of its earlier reference imply only $C_0(r) < r^2 \exp(\log r)^{13/14}$. In the pages read there is no bound without the logarithm, and the 1978 description of the 1971 result has none either (an absence claim that holds for these pages only). The product $\prod (1-1/q_i)^{-1}$ is of order $\log r$ when the $q_i$ are the first $r$ primes (Mertens), which brings the 1978 Theorem back to $r^2 \log^2 r$; this step is the project's, it is not written in the paper.
\par
\noindent The third-party sources quoted in the earlier dated note split on the power of the logarithm, and the body settles it: the \texttt{openai/math} manuscript 021a and Costello--Watts reproduce $\log^2$, Hajdu--Saradha write $r^2 \log r$ and attribute it to the 1971 paper, whose pages read do not write it (the $\log r$ is in the 1978 Theorem, multiplied by the product above). Hypothesis about the origin of that $\log r$, not tested: the 1978 Theorem cited without its product under the 1971 reference.
\par
\noindent This does not decide whether $j(P_n\#) = O(n^2)$ is true. The project records another source, not verified by it (OP-877; \texttt{openai/math} 021a, Lean review status ``unchecked''), that claims $h(k) \le C\,k^2/(\log\log 3k)^2$. Correcting the attribution to Iwaniec therefore does not leave $O(n^2)$ without any support: it removes only this citation as its proof. Suggested for the author to decide (NOT applied): attribute to Iwaniec a bound of order $n^2 \log^2 n$ and present $O(n^2)$ as Jacobsthal's question.
\par
% --- fim da nota datada T-244 ---
```

**Entradas de histórico** — `draft_artigo_fase1.tex.log.md` na mesma pasta, formato de
`research/governanca/protocolos/historico-de-arquivo.md` (tabela `| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |`).
`digest_depois` = 12 primeiros hexadecimais do SHA-256 do arquivo com LF (o arquivo não tem CR), recalculado **no ato**:

- **Se `T-241` já foi aplicada** (ordem recomendada): o log existe; anexe **uma** linha, número seguinte ao último:

```markdown
| <n+1> | 2026-10-13 | revisor-integrador | T-244 (OP-903, RC-T-240, RC-T-244) | extensao | dois blocos visiveis (secao 7.2) apos os blocos de T-232 em Quadratic Scaling e em Related Work: o corpo de Iwaniec 1978 e 1971 foi lido por T-240 e prova C(r) << r^2 log^2 r (primos arbitrarios, 1978) e C_0(r) << r^2 log^2 r (primeiros primos, 1971), nao O(n^2); a atribuicao "was proved by Iwaniec" nao se sustenta e a ressalva "corpo nao lido" do bloco de T-232 esta obsoleta; acrescimo, nenhuma linha existente alterada; o PDF ao lado do .tex, se houver, fica defasado (FONTES-E-ESCRITA 7.4) | <digest_depois> |
```

- **Se `T-244` for aplicada antes de `T-241`:** o log não existe; crie-o com a entrada 1 abaixo e depois esta linha como 2. O
  integrador de `T-241` passa então a **anexar** em vez de criar.

```markdown
| 1 | 2026-10-13 | revisor-integrador | T-244 (OP-903); FONTES-E-ESCRITA 7.5 | criacao | historico companheiro criado no mesmo ato da primeira alteracao sob a secao 7; registra o estado anterior a esta nota, que ja inclui os dois blocos de T-232/OP-883 (aplicados sem .log.md, antes da secao 7 existir); o PDF ao lado do .tex, se houver, fica defasado (7.4) | <digest do arquivo antes da nota, recalculado no ato> |
```

## 2. Dois overlays em `research/linhagens/psq/` (`OP-903`) e errata das notas de `T-227` e `T-232`

**Alvos e estrutura** (medidos na montagem, 2026-10-13, `grep -n -E '^---$|^> \*\*Nota datada|^>$'` e `wc -l`; a etapa 1 não
reabriu): `PSQ-primos-gaps-resumo.md` (154 linhas; nota de `T-227` em l.31-51, nota de `T-232` em l.53-77) e
`PSQ-complexidade-np-bacias-crt-resumo.md` (162 linhas; `T-227` em l.31-74, `T-232` em l.76-100); ambos têm `.log.md` com 22
linhas. O PSQ de Bacias não contém Iwaniec (`grep -c` = 0) e **não recebe nota**. A ferramenta calcula a posição e escreve a
entrada de histórico sozinha (`tipo_mudanca: extensao`); o integrador **não** edita o `.log.md` à mão e roda `--simular`
primeiro.

**O que as notas existentes dizem de Iwaniec** (trechos conferidos em `T-227/outbox/nota-datada.md`, que é o texto aplicado):
só as notas de **`T-227`** trazem a ressalva ("corpo de Iwaniec 1978 **não foi lido**"; "[...; corpo de Iwaniec 1978 não lido]";
"corpo de Iwaniec 1978 não lido" no fecho). As notas de **`T-232`** nos PSQ tratam de K = 257 e de Hagedorn e não mencionam
Iwaniec; a ressalva de `T-232` ("the body of Iwaniec 1978 and 1971 was NOT read") está no **draft** (§1) e no texto
`T-232/outbox/nota-datada.md`. A errata é, por isso, um parágrafo da própria nota abaixo, nos dois PSQ (para `T-227`), e o
Bloco A do draft (para `T-232`).

**Texto do arquivo `--texto-arquivo`** (markdown cru, **sem** o prefixo `> `: a ferramenta o acrescenta; a primeira linha carrega a
data). Substitua `{ALVO}`, `{LINHAS}` e `{ESPECÍFICO}` conforme o alvo (abaixo do bloco):

```markdown
**Nota datada 2026-10-13 — o corpo de Iwaniec 1978 e 1971 foi lido (`T-240`): a cota que ele prova tem fator `log²`, e {ALVO}** (`T-244`, origem `OP-903`; base `RES-T-240` e `RC-T-240`; parecer desta nota `RC-T-244`). O corpo abaixo continua verbatim e o registro histórico não se reescreve: esta nota só diz como ler {LINHAS} do original e corrige a ressalva "corpo de Iwaniec 1978 não lido" das notas de `T-227` deste cabeçalho.

- **O que o corpo prova.** Iwaniec 1978, *On the problem of Jacobsthal*, Demonstratio Math. 11 (1978) 225-231 `[LIDO — texto completo, camada OCR; pp. 227-229 só por OCR; pp. 225, 226, 230, 231 conferidas também como imagem]`: Corolário, `C(r) ≪ r² log² r` para `r` primos escolhidos de qualquer modo; o Teorema que o sustenta dá o comprimento `c·∏(1−1/qᵢ)⁻¹·r² log r`, com `c` constante absoluta sem valor numérico. O artigo diz que pelo método do crivo o expoente 2 *"cannot be reduced"* e apresenta `C(r) ≪ r²` como pergunta de Jacobsthal, não como resultado seu. Iwaniec 1971, *On the error term in the linear sieve*, Acta Arith. 19 (1971) 1-30 `[LIDO — imagens, revista pp. 1-3 e 28-30; pp. 4-27 não lidas]`: Teorema 2, `C₀(r) ≪ r² log² r` para os `r` primeiros primos. Com `h(k) = j(p₁⋯p_k)` (tradução de `T-240`, que não está nos artigos) é `h(k) ≪ k² log² k` nos dois casos. Nas páginas lidas não há cota `r²` sem log; essa afirmação de ausência vale só para elas.
- **O que isso faz com {LINHAS_CURTO}.** {ESPECÍFICO}
- **Errata da nota de `T-227` deste cabeçalho.** A frase "o corpo de Iwaniec 1978 **não foi lido**" (e a variante "corpo de Iwaniec 1978 não lido" no fecho) fica obsoleta: o corpo foi lido. As duas atribuições de openai/math 021a que a nota de `T-227` repetia ficam **confirmadas pelo corpo**: `h(k) ≪ k² log² k` para primos arbitrários (1978) e para os `k` primeiros primos (1971). O resto da nota de `T-227` não muda: `0,43` continua sendo ajuste em faixa finita (B ≤ 97), e o que 021a diz de `k²/(log log 3k)²` continua condicional e **não verificado** por este projeto (`OP-877`; Lean `review: status: unchecked`). Corrigir a atribuição a Iwaniec não deixa a cota `O(n²)` sem apoio algum: tira só esta citação como prova dela.
- **Divergência de terceiros, resolvida pelo corpo.** Costello–Watts (`(k log k)²`) e 021a reproduzem `log²`; Hajdu–Saradha escrevem `h(r) ≪ r² log r` atribuindo ao artigo de 1971, cujas páginas lidas não o escrevem (o `log r` está no Teorema de 1978, multiplicado pelo produto). A origem do erro de Hajdu–Saradha é hipótese de `T-240`, não testada.
- **O que não muda.** Esta nota não decide se `j(P_n#) = O(n²)` é verdade, não retrata claim, e não afirma nada sobre o Teorema 1 de 1971 nem sobre as pp. 4-27 dele, que não foram lidas. Constante absoluta nunca numérica: nenhum número que o projeto associe a Iwaniec (por exemplo `0,43`) vem dele.

Números e trechos: `research/tarefas/T-244/outbox/codigo/verifica-t244.js` (saída em `research/tarefas/T-244/outbox/tabelas/verifica-t244.txt`); leitura dos PDFs: `research/tarefas/T-240/` (`resultado.md`, `fontes-externas/`). Profundidade: Iwaniec 1978 por texto completo OCR, Iwaniec 1971 por 6 de ~30 páginas; nenhum PDF foi aberto por `T-244`.
```

**Substituições por alvo:**

- **primos_gaps/RESUMO** (`PSQ-primos-gaps-resumo.md`).
  `{ALVO}` = `"Analítico ✅" na linha 22 do original não se apoia no corpo`.
  `{LINHAS}` = `a linha 22`; `{LINHAS_CURTO}` = `a linha 22`.
  `{ESPECÍFICO}` = `A linha 22 do original diz *"**Escala quadrática**: K_crit ≈ 0.43 × π(B)² (Iwaniec 1978) | Analítico ✅"*. O corpo de 1978 é cota **superior** com constante absoluta sem valor e fator `log²`: não há igualdade assintótica nem constante `0,43`. A nota de `T-227` já retirava o "Analítico" pela leitura de 021a; o corpo confirma pela fonte primária, com a profundidade acima.`
- **complexidade/RESUMO** (`PSQ-complexidade-np-bacias-crt-resumo.md`).
  `{ALVO}` = `"alinhado com Iwaniec (1978)" na linha 37 do original não tem conteúdo verificável`.
  `{LINHAS}` = `as linhas 22 e 37`; `{LINHAS_CURTO}` = `as linhas 22 e 37`.
  `{ESPECÍFICO}` = `A linha 37 diz *"**Conexão Jacobsthal**: K_crit empiricamente alinhado com Iwaniec (1978)"*: uma cota superior com `log²` não é alinhada nem desalinhada com dados finitos (B ≤ 97), a relação só pode ser "compatível", e o artigo não contém `K_crit`. A linha 22 (*"Validado analiticamente ✅"*) não nomeia Iwaniec; a nota de `T-227` a ligou à l.37, e o corpo não sustenta validação analítica do `0,43`.`

**Comando** (um por alvo; `--simular` primeiro; `--data` explícito):

```bash
node research/ferramentas/sobrepor-nota.js --alvo research/linhagens/psq/<ALVO>.md --local cabecalho \
  --texto-arquivo <nota-do-alvo.txt> --papel revisor-integrador --data 2026-10-13 \
  --origem "T-244 (OP-903, RC-T-240, RC-T-244)" \
  --motivo "corpo de Iwaniec 1978 e 1971 lido por T-240: a cota provada e C(r) << r^2 log^2 r (primos arbitrarios, 1978) e C_0(r) << r^2 log^2 r (primeiros primos, 1971), nao O(n^2); a linha do original atribui ao artigo mais do que ele prova; a ressalva corpo-nao-lido da nota de T-227 esta obsoleta; OP-877/021a (k^2/(loglog 3k)^2) continua nao verificada; nada retratado"
```

## 3. Errata no dossiê C-020 (`OP-903`) — alvo adicional, **não medido nesta etapa**

A nota de `T-227` para o dossiê (`T-227/outbox/nota-datada.md` §3, seção "## Nota datada 2026-10-09 — a escala da Frente C citada
nesta célula (T-227)") traz a frase *"o corpo de Iwaniec 1978 não foi lido; 021a atribui a ele `h(k) ≪ k² log² k` (l.84-85), não
cota quadrática"*, que fica obsoleta pelo mesmo motivo. O dossiê (`research/evidencias/brain/C-020/evidencia.md`, fase
`preparada`) **não está no bundle**; esta tarefa não mediu a posição dele hoje. Sugestão ao integrador: `sobrepor-nota.js
--local antes-de-secao --secao "## Limitações"` com o texto abaixo (título incluso), depois de `--simular`; se a seção
`## Limitações` não for única ou não existir, ou se `T-227` não tiver sido aplicada ali, **não aplique** e registre.

```markdown
## Nota datada 2026-10-13 — o corpo de Iwaniec foi lido; errata da nota de T-227 (T-244)

`T-244`, origem `OP-903`, base `RES-T-240` e `RC-T-240`, parecer desta nota `RC-T-244`. Não toca o claim C-020 nem `estado_epistemico`, `rigor` ou `legado_status`. A frase "o corpo de Iwaniec 1978 não foi lido" da nota de `T-227` desta página fica obsoleta: o corpo foi lido `[LIDO — 1978 texto completo, camada OCR, pp. 227-229 só por OCR; 1971 imagens, pp. 1-3 e 28-30, pp. 4-27 não lidas]` e prova `C(r) ≪ r² log² r` para primos arbitrários (1978) e `C₀(r) ≪ r² log² r` para os primeiros (1971), isto é, `h(k) ≪ k² log² k` com `h(k) = j(p₁⋯p_k)` (tradução de `T-240`). A atribuição de 021a fica confirmada; nenhuma cota `r²` sem log aparece nas páginas lidas (afirmação de ausência limitada a elas). O resto da nota de `T-227` não muda, e `OP-877`/021a (`k²/(log log 3k)²`) continua não verificada. Números e trechos: `research/tarefas/T-244/outbox/codigo/verifica-t244.js`.
```

Entrada de histórico para `evidencia.log.md`: `tipo_mudanca: extensao`, origem `T-244 (OP-903, RC-T-244)`, motivo: "a nota de T-227 deste dossie diz que o corpo de Iwaniec 1978 nao foi lido; T-240 leu o corpo (1978 texto completo OCR; 1971 pp. 1-3 e 28-30) e a atribuicao de 021a se confirma (log^2); acrescimo".

## 4. Relação de encerramento — texto para `oportunidades.js encerrar`

`FONTES-E-ESCRITA.md` §8.8. Depois de aplicar as notas:
`node research/ferramentas/oportunidades.js encerrar --id OP-903 --artefato "<texto>" --papel revisor-integrador`.

- **OP-903:** `T-244/outbox/nota-datada.md §1 a §3: o corpo de Iwaniec 1978 e 1971 (T-240) prova C(r) << r^2 log^2 r (arbitrarios, 1978) e C_0(r) << r^2 log^2 r (primeiros primos, 1971); nao ha cota r^2 sem log nas paginas lidas; notas visiveis no draft da Frente C (Quadratic Scaling e Related Work), overlays nos dois PSQ de RESUMO e errata das notas de T-227 e T-232. Criterio de morte de OP-903 (corpo provar h(k) << k^2 sem log) nao atingido. OP-877/021a continua nao verificada.`

## 5. O que estas notas não fazem

- Não editam `fontes-legadas/`, `REGISTRY.md`, o corpo do draft, nem os `outbox/` de `T-227`, `T-232`, `T-240`, `T-241` (todos
  imutáveis ou de outra tarefa).
- Não decidem se `j(P_n#) = O(n²)` é verdade, não reescrevem a l.190 (isso é ato do autor), não retratam claim.
- Não reabrem os PDFs, não leem Vaughan, Jurkat-Richert nem as pp. 4-27 de 1971, e não conferem a validade do Teorema 1 de 1971.
- Não decidem a forma da nota de `T-241` no draft (visível ou comentário): declaram a divergência (§0).
