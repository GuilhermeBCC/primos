---
id: T-241.nota-datada
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-241
ator: cientifico-T241-s1
bundle_id: bundle:2bb8b04e-107f-47ae-91bc-758986393acb
criado_em: 2026-10-12
atualizado_em: 2026-10-13
---

# Notas datadas de T-241 — texto pronto e onde aplicar

> Produzidas na outbox. **Quem aplica é o `revisor-integrador`, depois da barra §2.5**
> (`FONTES-E-ESCRITA.md` §2: superfície `legado` = "registro histórico | sem reescrita; apenas
> overlay/relacao"; §7 para `artigos/`). Nenhuma cópia vai para `fontes-legadas/`. Todas as aplicações
> são acréscimo (`tipo_mudanca: extensao`, ou `criacao` para o `.log.md` do draft): não mudam corpo
> verbatim, `estado_epistemico`, `rigor`, `legado_status` nem a classificação proposta. Na aplicação,
> troque `RC-T-241` pelo id real do parecer de mérito de T-241, se for outro.

Todo número abaixo vem de `research/tarefas/T-241/outbox/codigo/verifica-t241.js` (saída em
`tabelas/verifica-t241.txt`, `falhas: 0`), que lê só o bundle congelado, ou do extrato
`research/tarefas/T-241/fontes-externas/codigo-git-extrato.md` (gerado por `extrato241.js`, `git grep -n -I -E`
sobre o commit `4dcad5c430476578a5aa6779f8776a7ff8592e62`, Git 2.47.1). Todo trecho entre aspas foi conferido
verbatim por linha pelo mesmo script (seção B, 37 trechos). Fontes externas aparecem com a profundidade lida
(`AGENTS.md` §2.11): Hagedorn `[LIDO — texto completo de cópia do Internet Archive, sem conferência byte a byte com o ams.org]`,
por `T-236`; nada foi aberto por esta tarefa.

Ordem de aplicação sugerida: a nota 1 (draft) e a nota 2 (três PSQ) são independentes. A nota 3 (relações
em `OP-904` e `OP-905`) vem por último, porque cita as duas.

## 1. OP-904 — `artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex`

**Superfície.** Mesmo regime do bloco de `T-232` neste arquivo: não há entrada em `propriedade.md`, vive em
`artigos/`, e a nota é um bloco **visível que compila e aparece no documento**, rotulado como nota datada interna e delimitado pelos dois marcadores exatos `% --- nota datada T-241 / OP-904 (data) ---` e `% --- fim da nota datada T-241 ---` (`FONTES-E-ESCRITA.md` §7.2; precedente conforme: `artigos/05_riemann_geometric_constraint/en/main.tex`, T-228). O `.pdf` versionado ao lado, se houver, fica defasado até o dono recompilar (§7.4). **Compilação de teste** numa cópia na pasta temporária do sistema (o draft com o bloco inserido após o `\end{table}` da `tab:validation`; `pdflatex -interaction=nonstopmode`): `rc=1`, com `Output written on d.pdf (9 pages)`; os únicos erros (`!`) são 3 `pdftex.def` por figuras `codigo/figures/*.png` ausentes da cópia, anteriores ao bloco; nenhum erro vem do bloco. **Mudança em relação a
`T-232`:** a §7 foi aplicada depois dele (`T-237`) e exige `.log.md` companheiro **no mesmo ato da primeira alteração
sob a seção** (§7.5). O draft ainda não o tem (`ls` na montagem: só `draft_artigo_fase1.tex` na pasta). Portanto o
integrador cria `draft_artigo_fase1.tex.log.md` com duas entradas (abaixo). A entrada 1 descreve o arquivo **antes
desta nota**, que já inclui os dois blocos de `T-232` (linhas 77-88 e 191-214 do arquivo congelado).

**O que a nota registra.** A legenda da l.71 diz que o solver deu `timeout` em 1200 s para K = 258; os textos do lab
dizem 4 h. Os dois limites pertencem a **duas formulações distintas** de CP-SAT, e o acervo **não registra** qual delas
produziu o K = 258 da tabela do draft.

**Medições** (`verifica-t241.js`; denominador salvo indicação: 5 textos, 1604 linhas, RegExp do Node por linha, sem flag `i`):

| grandeza | valor |
|---|---|
| linhas com `1200` | draft 71 e 211; nos outros 4 textos, nenhuma |
| linhas com `4 h` (ou `4~hours`, `>4 h`) | draft 211 (a nota de T-232); artigo da Frente G 284, 285, 290, 319; `Bacias…CRT.md` 605, 609; `RESUMO.md` de primos_gaps 17; `RESUMO.md` da Frente C 24 |
| linhas com `14400` | nenhuma nos 5 textos |
| controle positivo da busca | `4 h` reencontra l.605 em Bacias; `1200` reencontra l.71 no draft |
| tabela do lab (Bacias l.602-605) | K = 255: 9 s; 256: 670 s; 257: 713 s; 258: `4 h` (TIMEOUT) |
| artigo da Frente G (l.279-285) | K = 250: 62 s; 258 e 260: `>4 h` (TIMEOUT) |
| orquestrador (Frente C), texto integral congelado | `timeout_sec=1200` na l.97 (comentário `# Timeout 20 min`); `start_K = 240` para B = 97 na l.133; `NewIntVar` + `OnlyEnforceIf` (l.33, 43); grava `NumBranches` (l.62) e status, tempo e ramos em CSV (l.108); sem `num_search_workers`, sem `phi_2` fixo |
| `solver_bs_multi.py` (primos_gaps), texto integral congelado | `NewBoolVar` one-hot e `AddExactlyOne` (l.23-24); `x[2][0] == 1` (l.27); `num_search_workers = 8` (l.37); alvos B = 101, 103, 107, 109 (l.89-92) com `timeout_sec=300` (l.98); não grava ramos |
| propriedades que o texto pede × propriedades do script | método do draft (l.48: status, tempo, ramos): orquestrador 2 de 2, `solver_bs_multi` 0 de 2. Experimento 9 do artigo da Frente G (l.271: booleanas one-hot, `phi_2 = 0`, 8 threads): orquestrador 0 de 3, `solver_bs_multi` 3 de 3 |
| soma dos primos ≤ 97 | 1060 (crivo próprio, seção A; é o "1060 Boolean variables" da l.271) |
| registro de execução | `git ls-tree -r --name-only`: 13512 caminhos; nenhum CSV/log/saída sob as pastas dos dois labs (S1 = 0 caminhos; controle: 1441 caminhos da árvore casam o padrão de nome e 38 casam o de pasta); `14400`, `4 h`, `hours` nos dois diretórios de código: 0 linhas (S3); `curva_transicao`: 1 linha, a l.88 do orquestrador, que **cria** o CSV na execução (S5); `timeout_sec`/`max_time_in_seconds` em todo `*.py` da árvore: 8 linhas, nenhuma com 4 h (S2; controles `timeout_sec=1200` e `timeout_sec=300` reencontrados) |
| `LOG_PESQUISA.md` da Frente C (12 linhas) | uma linha menciona `B=97` (l.5, 2026-05-13: "limites até B=97") e uma menciona `start_K do orquestrador` (l.8, 2026-05-14); nenhuma tem `K=258`, `TIMEOUT`, `1200` ou `4 h` |

**Leitura (inferência, não medida).**

1. O `1200 s` é a constante do orquestrador, o script cujos campos de saída (status, tempo, ramos) o método do draft
   descreve. O `4 h` é o limite do experimento CP-SAT do lab ("Experimento 10" em Bacias §14 = "Experiment 9" no artigo da
   Frente G, `bacias_compostas_crt.tex` l.268: o mesmo experimento). A formulação (8 threads, 1060 booleanas one-hot,
   `phi_2 = 0`) está **só** no artigo da Frente G (l.271); Bacias §14 não a descreve (`thread|one-hot|phi_2|ortools`: 0
   linhas, conferido pelo crítico em `RC-T-241`). Ela se parece com a de `solver_bs_multi.py` e não com a do orquestrador,
   mas `solver_bs_multi.py` mira B=101..109 com 300 s: a ligação é por **semelhança de formulação, não de uso**, e é
   inferida. Nenhum script sobrevivente carrega 4 h.
2. **Não há log nem CSV de nenhuma das duas corridas.** Ligar `1200 s` ao orquestrador é por constante de código; ligar
   `4 h` ao Experimento 10 é por relato em texto. O critério de morte de `OP-904` (*"um registro de execução mostrar
   K=258 rodado com limite de 1200 s numa corrida e de 4 h noutra"*) **não foi atingido**: não há registro de execução
   nenhum.
3. **Explicação rival, que o bundle não exclui:** a legenda do draft pode ter tomado o `1200 s` da constante do
   orquestrador para descrever um K = 258 que, de fato, veio da corrida de 4 h do lab; a coluna `K_crit (solver)` do
   draft diz 257 para B = 97, como o lab. Os textos da **própria Frente C** divergem entre si (draft 1200 s; `RESUMO.md`
   da mesma pasta, l.24, 4 h): é o sinal mais forte de que a legenda e o resumo não foram conferidos um contra o outro.
4. Tempos de parede de outra sessão não são denominador (`agente-cientifico.md` §5): os 9, 670 e 713 s da tabela do lab
   não dizem em quanto tempo o modelo do orquestrador resolveria K = 255..257 (o modelo é outro); `713 <= 1200` é
   compatibilidade numérica, não evidência.

**Onde inserir** (acréscimo de um bloco LaTeX visível entre os marcadores; nenhuma linha existente muda): **logo depois do `\end{table}` da tabela
`tab:validation`** (a de `\label{tab:validation}` e legenda com `timed out at 1200s`), antes da linha em branco que
precede `\subsection{Quadratic Scaling}`. As linhas 71-75 observadas na montagem valem só para o arquivo congelado:
**`T-244` também aplica nota neste draft e nos PSQ**, então o integrador acha a âncora por conteúdo e não por número de
linha.

```latex
% --- nota datada T-241 / OP-904 (2026-10-12); acrescimo, nada acima foi alterado ---
\noindent\emph{Dated note (2026-10-12; T-241, from OP-904). Internal project note, not author text.}
The caption of Table~\ref{tab:validation} says the solver timed out at 1200~s for $K=258$. The lab texts say
4~h: Bacias CRT, Experiment~10 (line 605 of the source); \texttt{RESUMO.md} of this same folder (line 24); and the
Frente~G article (Experiment~9, $K=258$ and $K=260$ ``$>$4~h''; Bacias ``Experiment~10'' and the article's
``Experiment~9'' are the same experiment). Reading the project records
[\texttt{research/tarefas/T-241/outbox/codigo/verifica-t241.js}, sections C--E; code recovered with
\texttt{git show 4dcad5c4}]: (i) the 1200~s is \emph{inferred} to be \texttt{timeout\_sec=1200} (line 97) of
\texttt{orquestrador\_transicao\_fase.py}, the Frente~C script that records status, wall time and branches (the method
paragraph, line 48, describes those three); it stops at the first TIMEOUT, its model uses integer phase variables
with \texttt{OnlyEnforceIf} and does not fix $\phi_2$. (ii) The 4~h is reported for the lab experiment, whose model
(8 threads, one-hot Boolean variables, $\phi_2$ fixed to $0$) is described only in the Frente~G article (line 271);
it is \emph{inferred} to resemble \texttt{solver\_bs\_multi.py} by formulation, not by use, since that script targets
$B=101..109$ with 300~s; no surviving script carries 4~h. (iii) Rival explanation, not excluded: the caption took
1200~s from the orquestrador constant for a $K=258$ that actually came from the 4~h run; \texttt{RESUMO.md} line 24
of the same folder says 4~h. So the two limits seem to belong to two different CP-SAT models, but which of them
produced the $K=258$ TIMEOUT of this table is \emph{not recorded} anywhere found: no log, CSV or output of either run
exists in the git tree of commit \texttt{4dcad5c4} (0 candidate paths; the reviewer reports the same over the whole git
history); the attribution rests on a code constant and on text, not on a run record. The Frente~C texts also
disagree with each other (this caption: 1200~s; \texttt{RESUMO.md} line 24: 4~h). Suggested for the author to decide
(not applied): state in the caption the limit and the model of the run actually reported, or cite both runs.
\par
% --- fim da nota datada T-241 ---
```

**Entradas de histórico** (criar `draft_artigo_fase1.tex.log.md` na mesma pasta, formato de
`research/governanca/protocolos/historico-de-arquivo.md`; `digest_depois` = 12 primeiros hex do SHA-256 do arquivo
com LF, convenção declarada: o arquivo não tem CR, `grep -c` = 0). O `digest_depois` da entrada 1 é o
digest do arquivo **no instante da aplicação, antes da nota**: o integrador o recalcula no ato (`sha256sum`, 12 hex, LF),
porque `T-244` também aplica nota neste draft (valor observado na montagem, só como referência: `babf8bb551a4`):

```markdown
| 1 | 2026-10-12 | revisor-integrador | T-241 (OP-904); FONTES-E-ESCRITA §7.5 | criacao | historico companheiro criado no mesmo ato da primeira alteracao sob a secao 7; registra o estado anterior a esta nota, que ja inclui os dois blocos de T-232/OP-883 (aplicados sem .log.md, antes da secao 7 existir) | <digest do arquivo antes da nota, recalculado no ato> |
| 2 | 2026-10-12 | revisor-integrador | T-241 (OP-904, RC-T-241) | extensao | bloco LaTeX visivel (nota datada) apos a tabela tab:validation; o PDF fica defasado ate o dono recompilar (secao 7.4): o TIMEOUT de K=258 aparece como 1200 s na legenda (constante timeout_sec=1200 de orquestrador_transicao_fase.py) e como 4 h nos textos do lab (modelo de solver_bs_multi.py); nenhum log das duas corridas existe no git; qual corrida produziu o K=258 da tabela nao esta registrado; acrescimo, nenhuma linha existente alterada | <digest_depois> |
```

## 2. OP-904 e OP-905 — um bloco por overlay em `research/linhagens/psq/`

**Superfície e estrutura** (instruções do bundle §2; as três entidades estão em fase `validada`, a origem legada é a
autoritativa e o lado `research/` recebe o overlay; medido na montagem em 2026-10-12, não reaberto na etapa 1):

| alvo | arquivo | linhas | última nota hoje | a nota nova entra |
|---|---|--:|---|---|
| Bacias | `PSQ-bacias-compostas-induzidas-por-crt.md` | 856 | nota de T-232 em l.31-56 | depois da l.56, antes da l.57 em branco |
| primos_gaps/RESUMO | `PSQ-primos-gaps-resumo.md` | 154 | nota de T-232 em l.53-77 | depois da l.77 |
| complexidade/RESUMO | `PSQ-complexidade-np-bacias-crt-resumo.md` | 162 | nota de T-232 em l.76-100 | depois da l.100 |

A ferramenta `sobrepor-nota.js` calcula a posição (depois da última linha não vazia do cabeçalho, antes do `---` do
corpo) e **escreve a entrada de histórico sozinha** (invariante 3 do cabeçalho dela), com `tipo_mudanca: extensao`. O
integrador **não** edita o `.log.md` à mão. Não rodei `--simular` (o alvo está fora do bundle); rode-o primeiro.

**Texto do arquivo `--texto-arquivo`** (markdown cru, **sem** o prefixo `> `: a ferramenta o acrescenta; a primeira
linha carrega a data). Substitua `{LINHAS}` e `{ESPECÍFICO}` conforme o alvo (abaixo do bloco):

```markdown
**Nota datada 2026-10-12 — o `TIMEOUT` de K = 258 aparece com dois limites no acervo (1200 s no draft da Frente C, 4 h no lab) e os registros achados não dizem se é a mesma corrida; Hagedorn 2009, lido no corpo por `T-236`, publica h(25) = 258** (`T-241`, origens `OP-904` e `OP-905`; base `RES-T-236`, `RC-T-236` e `RES-T-232`; parecer desta nota `RC-T-241`). O corpo abaixo continua verbatim e o registro histórico não se reescreve: esta nota só diz como ler {LINHAS} do original.

- **Os dois limites e o que se acha de cada um.** `4 h` está em Bacias §14 (original l.602-605 e l.609), no `RESUMO.md` de primos_gaps (l.17), no da Frente C (l.24) e, como `>4 h` para K = 258 e K = 260, no artigo LaTeX da Frente G (`artigos/extras/bacias_compostas_crt/`, l.284-285). `1200 s` está só na legenda do draft da Frente C (`draft_artigo_fase1.tex`, l.71). A constante `timeout_sec=1200` é a l.97 do script `orquestrador_transicao_fase.py` da Frente C, que grava status, tempo e ramos como o método do draft descreve; o Experimento 10 de Bacias é o "Experiment 9" do artigo da Frente G, único texto que descreve a formulação (8 threads, 1060 booleanas one-hot, `phi_2 = 0`; Bacias §14 não a descreve); ela se parece com a de `solver_bs_multi.py` (que mira B=101..109 com 300 s) e não com a do orquestrador: semelhança de formulação, não de uso, e inferida. Nenhum script sobrevivente carrega 4 h (`14400`, `4 h`, `hours`: 0 linhas nos dois diretórios de código).
- **O que não está registrado.** Nenhum log, CSV ou saída de nenhuma das duas corridas existe na árvore do commit `4dcad5c4` (0 caminhos candidatos em 13512 no commit varrido por esta tarefa; `RC-T-241` relata o mesmo sobre toda a história do git, `git log --all --name-only`, não repetido aqui). Ligar 1200 s ao orquestrador é inferência por constante de código; ligar 4 h ao Experimento 10 é por relato em texto. **Não está registrado** que o K = 258 da tabela do draft seja a corrida de 1200 s e não a de 4 h, nem o contrário; os textos da própria Frente C divergem (draft 1200 s; `RESUMO.md` l.24, 4 h). {ESPECÍFICO}
- **Hagedorn.** A frase "Hagedorn 2009 ... não lida aqui" da nota de `T-232`, acima, era exata em 2026-10-11 e foi superada por `T-236`, que leu o corpo `[LIDO — texto completo de cópia do Internet Archive, sem conferência byte a byte com o ams.org]`: a Tabela 1 traz a linha de n = 25 com h = 258 (linha 86 do arquivo de extrato; linha 77 do texto integral), publicada em 2008-11-20, mais de dez anos antes de Ziller (arXiv, v2 de 29 mar 2019); as tabelas de Hagedorn e de Ziller concordam em 24 de 24 valores de h(k), k = 20..43 (`RES-T-236` §3). Isto fecha o vão de prioridade que `T-226` deixou (`RES-T-226`, l.88 e l.195) para a **fonte periódica**; `T-226` não é editada. Esta nota **não afirma** que Hagedorn seja o primeiro a publicar h(25) (nada anterior a 2008 foi varrido) e **não afirma** que o artigo da Frente G tenha lido Hagedorn: ele o cita (`Hagedorn2009`, l.317, 358 e 376) e o acervo não registra leitura.
- **O que não muda.** `K_crit(97) ≥ 257` continua verdadeiro; "K = 258 TIMEOUT não prova UNSAT" continua verdadeiro e esta nota não diz que o lab obteve certificado. A tabela de Hagedorn é cálculo exaustivo publicado, não certificado formal. Nenhum claim é retratado.

Números e trechos: `research/tarefas/T-241/outbox/codigo/verifica-t241.js` (saída em `research/tarefas/T-241/outbox/tabelas/verifica-t241.txt`) e `research/tarefas/T-241/fontes-externas/codigo-git-extrato.md`. Profundidade: Hagedorn por texto completo de cópia do Internet Archive, via `T-236`; scripts e `LOG_PESQUISA.md` por texto integral recuperado do git; nenhuma corrida foi reexecutada.
```

**`{LINHAS}` e `{ESPECÍFICO}` por alvo:**

- **Bacias** (`PSQ-bacias-compostas-induzidas-por-crt.md`).
  `{LINHAS}` = `a §14 (tabela de K = 255..258 em l.602-605 e a frase da l.609)`.
  `{ESPECÍFICO}` = `A l.605 (*"| 258 | TIMEOUT |   4 h |"*) é a linha do lab; ela não nomeia o script nem a máquina, e a tabela não tem coluna de threads`.

- **primos_gaps/RESUMO** (`PSQ-primos-gaps-resumo.md`).
  `{LINHAS}` = `as linhas 17 e 60`.
  `{ESPECÍFICO}` = `A l.17 (*"K=258 TIMEOUT 4h"*) é o relato do lab (Frente G), com o limite do Experimento 10 (= "Experiment 9" da Frente G); o 1200 s do draft é da Frente C`.

- **complexidade/RESUMO** (`PSQ-complexidade-np-bacias-crt-resumo.md`).
  `{LINHAS}` = `as linhas 24 e 53`.
  `{ESPECÍFICO}` = `A l.24 (*"K=257 SAT (713s) → K=258 TIMEOUT (4h)"*) é a linha da Frente C que contradiz a legenda do draft da mesma frente (1200 s) sem que nenhuma das duas diga qual corrida é; os 713 s e as 4 h são os do Experimento 10 do lab`.

**Comando** (um por alvo; `--simular` primeiro; `--data` explícito porque a nota carrega a data de hoje):

```bash
node research/ferramentas/sobrepor-nota.js --alvo research/linhagens/psq/<ALVO>.md --local cabecalho \
  --texto-arquivo <nota-do-alvo.txt> --papel revisor-integrador --data 2026-10-12 \
  --origem "T-241 (OP-904, OP-905, RC-T-236, RC-T-241)" \
  --motivo "TIMEOUT de K=258 tem dois limites no acervo (1200 s no draft da Frente C, constante timeout_sec=1200 do orquestrador; 4 h no lab, modelo de solver_bs_multi.py) e nenhum log de nenhuma corrida existe no git; qual corrida produziu o K=258 do draft nao esta registrado; Hagedorn 2009 lido no corpo por T-236 publica h(25)=258, fechando o vao de T-226 sem afirmar prioridade; nada retratado"
```

## 3. Relações de encerramento — texto para `oportunidades.js encerrar`

`FONTES-E-ESCRITA.md` §8.8: nota sobre texto congelado sem documento vivo é **relação** na oportunidade que a
motivou. As duas oportunidades têm artefato próprio (as notas 1 e 2 acima); o integrador as encerra com
`node research/ferramentas/oportunidades.js encerrar --id OP-904 --artefato "<texto>" --papel revisor-integrador`
(e idem `OP-905`). Textos para `--artefato`:

- **OP-904:** `T-241/outbox/nota-datada.md §1 e §2: a legenda do draft (1200 s) e o texto do lab (4 h) pertencem a dois modelos de CP-SAT (orquestrador_transicao_fase.py l.97; solver_bs_multi.py); nenhum log existe no git (4dcad5c4); a associacao e por constante de codigo e por relato em texto; qual corrida deu o K=258 do draft nao esta registrado. Nota no draft e nos tres PSQ; o criterio de morte da OP nao foi atingido.`
- **OP-905:** `T-241/outbox/nota-datada.md §2: Hagedorn 2009, Tabela 1 (extrato T-236, linha 86; integral, linha 77), publica h(25)=258 e fecha o vao de prioridade de T-226 (resultado.md l.88 e l.195) para a fonte periodica; nota nos tres PSQ corrige a ressalva "Hagedorn nao lido" das notas de T-232; nenhuma prioridade absoluta afirmada; T-226 nao editada.`

## 4. O que estas notas não fazem

- Não editam `fontes-legadas/`, `REGISTRY.md`, o corpo do draft, `T-226/outbox/` nem o artigo da Frente G.
- Não decidem qual corrida produziu o K = 258 do draft (o bundle não permite), nem se a legenda deve ser reescrita:
  o texto sugerido no bloco LaTeX é para o autor decidir.
- Não executam o solver, não reconstituem a corrida de 1200 s nem a de 4 h, e não medem `K_crit` (o valor 257 vem de
  tabela publicada, `T-232`/`T-236`).
- Não afirmam que Hagedorn é o primeiro a publicar h(25), nem que o artigo da Frente G leu Hagedorn.
- Não leem o corpo de Iwaniec, Ziller, Hajdu-Saradha nem Costello-Watts (fora do objeto).
