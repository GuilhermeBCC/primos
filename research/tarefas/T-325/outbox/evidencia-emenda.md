---
id: EVD-RASCUNHO-T-325
tipo_documento: evidencia.dossie
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-08
atualizado_em: 2026-12-08
alvo: "[[research/evidencias/brain/C-114/evidencia.md#^A-BRAIN-C-114]]"
tipo_enunciado: afirmacao_condicional
estado_epistemico: apoiado
rigor: R3
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
  - argumento_teorico
  - referencia_secundaria
origem_claim: nativa
tarefa_origem: T-325
relacoes:
  apoia:
    - "[[research/evidencias/brain/C-114/evidencia.md#^A-BRAIN-C-114]]"
---

# C-114 (rascunho de emenda) — teto ω(C1000.9) ≤ 114, com H1 trocada por (E) mais proveniência do `true` (afirmação condicional)

> **Rascunho de emenda, não é o dossiê.** `C-114` existe e **não foi editado** (`cmp` do bundle contra o arquivo vivo: igual, na montagem). Este arquivo é o texto que o `revisor-integrador` poderia usar para emendar `C-114` pelo rito de `research/governanca/FLUXO.md` §12 e `§9` (histórico), **depois** de parecer de mérito de ator distinto do executor. Nada aqui afirma que a Proposição é teorema nem que a prova está correta (mérito do `revisor-critico`), nem originalidade (`AGENTS.md` §2.12). O enunciado `ω(C1000.9) ≤ 114`, o escopo e os números herdados **não mudam**. O bloco `[!afirmacao]` abaixo omite de propósito a linha de âncora `^A-BRAIN-C-114` para não duplicar a âncora que já existe em `C-114`; quem emenda mantém a âncora do dossiê vivo.

## Proposta de histórico (`C-114/evidencia.log.md`)

- **`tipo_mudanca` proposto: `correcao`** (`FLUXO.md` §9; vocabulário `criacao | correcao | extensao | reclassificacao | retratacao | consolidacao | migracao | remocao`). Motivo a registrar: a condição H1 (teorema de Higham, fonte primária não lida) sai da cadeia de dedução e é trocada por condições que a repo confere ou declara: a Proposição do rascunho do lab (`cholesky-ieee-sem-higham-2026-12-07.md` §2–3), a conformidade do Node (E), a hipótese Ã finita e a proveniência do `true`. O enunciado e a classificação proposta não mudam, e por isso `reclassificacao` não se aplica; também não é `extensao` (nenhum escopo novo). [juízo, do executor; quem decide é o integrador]
- **Condição para emendar:** parecer de mérito `revisor-critico` (ator distinto do executor `sub-cient-u`) **sobre a Proposição e sobre esta troca**; sem ele, `H1` de Higham continua a condição vigente de `C-114` (§2.5 do `AGENTS.md`, condições 2 e 3).

> [!afirmacao] A-BRAIN-C-114 — afirmacao_condicional
> **Teto certificado, condicional a H1–H3 abaixo (H1 emendada):** o grafo `C1000.9` do arquivo `dados/C1000.9.clq` (1000 vértices, 450079 arestas) tem número de clique `ω ≤ 114`, certificado nó a nó por uma árvore "primeiro vértice" de 75314 nós (10651 livres, 16137 por coloração própria, 48438 por theta certificado por Cholesky, 77 + 11 ramificados)
> Evidência: [[research/evidencias/brain/C-114/evidencia.md]]

> **Origem.** Dossiê criado pelo rito de `FLUXO.md` §12 a partir do candidato aceito de `T-322` (`rascunho_sha256` no cabeçalho do `C-114` vivo). Reúne `T-320`, `T-321`, `T-324` (conferência da prova própria, parecer `RC-T-324`) e `T-325` (esta emenda e a reexecução de nós reais). Não tem `legado_id`. Não afirma originalidade.

## Enunciado-alvo

Seja `G` o grafo lido de `research/labs/clique-maximo-espacos/dados/C1000.9.clq`. Fixe a ordem de degenerescência dos vértices, com desempate pelo menor índice `[relato: RC-T-320]`. Seja a árvore de `arvore-c1000-2026-12-03.md` §2: nó de vértice `(S = N⁺(v), a = 113)`; nó de aresta `(S_w, a = 112)`, com `S_w = {x ∈ S depois de w, adjacente a w}` e filho com `a − 1` (`arvore-c1000-2026-12-03.md` §2); cada nó sai por (i) `|S| ≤ a`, (ii) coloração própria de `G[S]` com `≤ a` cores, (iii) theta certificado — `λ_max(M) < a + 1`, com `M` simétrica, diagonal 1, arestas de `G[S]` valendo 1, e a Cholesky de `A = t·I − M`, `t = (a+1) − 1e−6·(a+1)`, completa em ponto flutuante duplo —, ou (iv) ramifica.

**Então, condicional a H1, H2, H3, `ω(G) ≤ 114`.**

- **H1 (aritmética de `choleskyOk`; substitui o teorema de Higham).** Conjunção de quatro condições, cada uma com a sua classe de conferência (tabela abaixo):
  - **H1-a (Proposição).** Seja `Ã` simétrica de ordem `n`, dada pelo triângulo inferior, **com diagonal finita**. Se `choleskyOk` devolve `true` sobre `Ã` e vale (E), então `λ_min(Ã) ≥ −B`, com `u = s = 2^−53`, `μ = 2^−1075`, `X = (1−u)^−n (1−s)^−2`, `ε = X − 1` e `B = ε·X·(tr Ã + n²μX) + n·X·μ·(n + max_j l̂_jj)`. **Corolário:** com `d̂ = fl(t − 1)` e `M̃ = (d̂+1)I − Ã`, `ω(G[S]) ≤ λ_max(M̃) ≤ d̂ + 1 + B`; se `d̂ + 1 + B < a + 1`, o nó certifica `ω(G[S]) ≤ a`. Texto e prova: `research/labs/clique-maximo-espacos/cholesky-ieee-sem-higham-2026-12-07.md` §2–3 (estado `rascunho`, rigor R1 do próprio rascunho). A hipótese **`Ã` finita** é escrita na Proposição: `choleskyOk([+Inf])` devolve `true` (`T-324`, `hipotese-finito.js`; `RC-T-324` achado 2, reexecutado pelo crítico).
  - **H1-b (E).** O Node executa cada operação de `choleskyOk` como operação binary64 separada, com arredondamento ao mais próximo (sem FMA, sem precisão estendida) e `Math.sqrt` com erro relativo `≤ s = u`. Apoio de leitura: ECMA-262 §6.1.6.1 (`[LIDO — seção completa]` pelo lab, `[relato: rascunho do lab §0]`).
  - **H1-c (estrutura de `Ã`).** Em cada nó theta, `Ã = −M + t·I` tem diagonal `d̂ = fl(−1 + t)` (finita, ≈112–113) e `M_ii = 1`, `M_ij = 1` em toda aresta de `G[S]`. Base: leitura de `tetoTheta` (só mexe em não-arestas) e a conferência estrutural em 31 nós de `T-320`.
  - **H1-d (proveniência do `true`).** Em cada nó `theta` do TSV, o `true` que gravou o rótulo foi devolvido por **esta** `choleskyOk`, com este `t` e a `M` de `tetoTheta`, nesta aritmética (a do Node e da máquina da rodada de 2026-12-03 a 2026-12-05).
- **H2 (rótulo theta ⇒ Cholesky completa com a `M` certa).** *(texto inalterado)* Em cada nó `theta` da rodada (`rodada-alvo115.tsv`), a Cholesky de `choleskyOk` completou com a `M` armazenada simétrica, diagonal 1 e arestas 1. Base: **leitura de código** pelo crítico de `T-320` (`processaNo` só grava `theta` com `certificadoLimiar`; `M` só muda em não-arestas) — [juízo], não medição; mais a reexecução de **72** nós (41 do lab e 31 de `T-320`), `certificado true` e Cholesky refeita `true` nos 72. *(A reexecução de `T-325` aparece no item 7 de Evidências, sem alterar este texto.)*
- **H3 (grafo).** *(texto inalterado)* O arquivo `C1000.9.clq` é o grafo DIMACS `C1000.9`. Base: 1000 vértices e 450079 arestas únicas, sem laços nem assimetrias (`T-320` §2; recontado pelo crítico); igualdade com o arquivo oficial **por contagem e pelo `.meta.md`**, não por `sha256` publicado (`RC-T-320` achado 4b).

### Condições de H1, uma a uma, classificadas (feitas por `T-325`, a partir do que o bundle contém)

| condição | classe | o que a conferiu, com o comando |
|---|---|---|
| H1-a, prova (a)–(f) da Proposição | **por leitura** (herdada) | `T-324`: passo a passo refeito, nenhuma desigualdade escrita falsa; `RC-T-324`: refez (a)–(f) e não achou desigualdade falsa. Não refeita por `T-325`. **Mérito pendente do `revisor-critico` de `T-325`.** |
| H1-a, teste exato | **por reexecução** (herdada, ambiente de hoje) | `T-324` `teste-exato.js`: 6000 casos `n ≤ 7`, 2669 com `true`, 0 violações de `λ_min ≥ −B`; grafo completo até `n = 809`, 0 violações. Não refeita por `T-325`; não cobre `n ≈ 800` fora do grafo completo. |
| H1-a, folga `d̂+1+B < a+1` nos nós reais | **por reexecução (conta exata)** | `T-325`, `node codigo/recalcular-B-tsv.js` sobre `m` e `a` **reais** do TSV: 48438 nós theta, 1055 pares `(a, m)` distintos; `folga/B` mínimo `1.5248e+4` (`a = 112`, `m = 771`) e `1.3850e+4` (`a = 113`, `m = 809`); pares com `folga/B < 1`: 0 (`tabelas/recalcular-B-tsv.saida.txt`). Código escrito por `T-325`, independente da forma de `T-324`; reproduz `7.410742e-9` e `8.231095e-9` de `T-324`. |
| H1-b (E) | **por reexecução, no ambiente de hoje; não conferida para a época** | `T-324`: `Math.sqrt` 0 fora em 200008 valores, FMA 0 em 5e6 chamadas, 29765 fatorações bit a bit contra emulação IEEE separada (Node v26.7.0). O TSV e o `.meta.md` **não registram** versão do Node nem CPU da rodada (`RC-T-324` achado 1(ii)). |
| H1-c, `Ã` finita e estrutura de `M` | **por leitura**; estrutura conferida em 31 nós por `T-320` | `T-325` **não** conferiu a estrutura de `M` nos 44 nós reexecutados (`arvore-c1000-reexecutar.js` só refaz `choleskyOk` sobre `R.M`). |
| H1-d, proveniência do `true` | **por reexecução em 109 nós distintos de 48438; não conferida nos outros 48329** | ver item 7 de Evidências. Não é taxa. |

## Escopo

Só `C1000.9`, só o teto `≤ 114`, só pela árvore e pela rodada de 2026-12-03 a 2026-12-05. **Não** cobre: a afirmação de que 115 seja ou não o valor exato de `ω`; `C500.9`, `C2000.9` ou outras instâncias; `ω ≥ algo` (nenhum clique de 114 foi exibido, e o piso publicado do lab é 68, `fronteira.md`); precedência ou originalidade (§Limitações); reexecução da árvore inteira (não feita, ~34 h `[relato: arvore-c1000-2026-12-03.md]`). **A emenda não toca** nos 77 nós `grande` e 11 `falhou` (ramificados) nem nos 16137 nós por coloração própria.

## Evidências

1. **Árvore, rodada e conferência estrutural.** *(inalterado)* Rodada: `node arvore-c1000.js rodar 115` (`arvore-c1000-2026-12-03.md` §3, `rodada-alvo115.tsv`, 75314 linhas). Conferência própria, sem `require` do lab (`T-320` §2): `LAB=<lab> node research/tarefas/T-320/outbox/codigo/conferencia-propria.js`; saída `CONFERIDO`: nós exigidos 75314 = linhas do TSV 75314, faltando 0, fora da árvore 0; saídas `{"livre":10651,"dsatur":16137,"theta":48438,"grande":77,"falhou":11}`; 16137 colorações próprias validadas aresta por aresta; menor folga do theta 0.0001 (nó 340/535). Sete mutações do TSV reprovadas, 7 de 7; cobertura da travessia em 30 grafos pequenos com `ω` exato, 30 de 30. Reconferida pelo crítico com código independente (`crit.js`: 75314, `bad 0`, 0 violações) — `RC-T-320`, que também refez o argumento da árvore e **não achou furo**.
2. **O teorema de Higham deixa de ser condição desta cadeia; a leitura dele continua um vão.** A Proposição do rascunho do lab prova a cota por argumento próprio, sem citar Higham 10.3/10.7, Rump–Jeannerod 2014 nem a forma sem SPD de nota de aula. O que se leu e o que não se leu, com a profundidade de cada um (`AGENTS.md` §2.11), **fica como estava em `C-114` e passa a ser apoio, não dependência**: notas de Darve, Teorema 18, `[LIDO — página inteira do teorema, via WebFetch com resumo por modelo pequeno; texto bruto não conferido; fonte secundária de aula]`; Higham 10.3, 10.7, Higham 1990, Demmel 1989 (LAWN 14) e Rump & Jeannerod 2014 `[NÃO LIDO]` na fonte primária por este dossiê (a leitura de Demmel e de Rump 2006, §1–§2, é de `T-324`: `[LIDO — §1–§2 até o Corolário 2.4]`, texto extraído de PDF com símbolos perdidos, **apoio, não confirmação** — `RC-T-324` achado 3). **O vão de literatura de `OP-1066` (`sem_desfecho`) não é fechado por esta emenda e nenhuma conclusão aqui depende dele.** Esta é afirmação de dependência retirada, não de que Higham seja inútil ou ausente.
3. **Cota de arredondamento: duas formas, que não são independentes.** (a) *Forma de Higham/Rump* (`T-320`, `T-322`): `THETA=<theta-escala.js> node research/tarefas/T-322/outbox/codigo/cota-refeita.js`; máximo `8.2209e-9` em `m = 809`, `a = 113`, razão margem/cota `1.387e+4`, **condicional ao teorema de Higham (H1 antigo)**. (b) *Proposição própria* (`T-325`, `node codigo/recalcular-B-tsv.js`): `B = 8.231095e-9` em `m = 809`, `a = 113`, `folga/B = 1.3850e+4`; `B = 7.410742e-9` em `m = 771`, `a = 112`, `folga/B = 1.5248e+4`. As duas são ≈ `γ_{n+1}·tr Ã` e dão a mesma ordem de grandeza; **a coincidência não é evidência independente** (`RC-T-324` achado 3). A que sustenta esta emenda é (b), condicional a H1-a…H1-d. `λ_max(M) < t + β ≤ a + 1` com `β` = o erro da cota usada, e pelo Lema 1 (indicador de clique, `xᵀMx = |K|²`) `ω(G[S]) ≤ a`. O erro de arredondamento **não** é a margem que falta: a folga `1.1e-4` supera `B` por `~1e4`.
4. **Conferências por execução, sem teorema** (`T-322`, `T-320`; inalteradas). (B) forma de laço: 240 pares `(Â, t)`, produto escalar, atualização sucessiva e `choleskyOk` do lab dão o mesmo passa/falha em 240 de 240 e `L` bit a bit igual nas 180 fatorações completas; (C) enunciado da cota de Higham em aritmética exata (`BigInt`): razão máxima `3.119e-1`, nenhuma violação, `m ≤ 60` (não inclui `m ≈ 809`). Cota a posteriori sem teorema (`T-320` §4.2): `F = L̂L̂ᵀ − Â` em dupla-dupla nos 31 nós da amostra e nos 8 do código denso; cota máxima `1.4758e-12`, razão margem/cota mínima `7.311e+7`. Cobre **39** nós, e **só neles** a margem de arredondamento não depende de H1-a.
5. **Reprodução do certificado nos 72 nós anteriores** *(inalterado)*: 31 nós de `T-320` e 41 do lab, `certificado true`, Cholesky refeita `true`, `λ` e iterações iguais às do TSV, 72 de 72; o crítico de `T-320` reexecutou 3 nós de menor folga com o mesmo resultado.
6. **Precedência: zero de lista, só isso** *(inalterado)*: `T-321`, `RC-T-321`; 16 consultas; controle positivo Krpan & Povh (arXiv:2607.11726) reencontrado em 7 consultas; nenhum teto ≤ 114 anterior a 2026-12-05 apareceu; nenhum candidato lido além do abstract. Esse zero **não** estabelece ausência (§Limitações).
7. **Reexecução em 44 nós reais, estratificada e declarada antes de rodar** (`T-325`).
   - **Sorteio.** `outbox/tabelas/declaracao-amostra.txt`, escrita antes de qualquer execução, horário `2026-12-08T15:18:46-03:00` (`date -Iseconds`). Semente `325`, PRNG mulberry32, Fisher–Yates; script `outbox/codigo/amostrar.js`; saída `outbox/tabelas/amostra.tsv`. População: os 48438 nós theta do TSV (619 com `a = 113`, 47819 com `a = 112`; `amostra.stderr.txt`). **Não** se excluiu nenhum dos 72 já reexecutados.
   - **Estratos** (`codigo/resumir.js`, `tabelas/resumo.saida.txt`): regra A, os 2 de maior `m` de cada nível, 4 nós; regra B, 5 sorteados entre os 8 theta das 96 primeiras linhas (época do código denso), 5; regra C, 15 de `a = 113` fora das 96 primeiras; regra D, 5 de `a = 112` em cada faixa de `m` `[1,400]`, `[401,600]`, `[601,700]`, `[701,2000]`, 20. Total **44**: `a = 113` 22, `a = 112` 22, ambiente denso 5, esparso 39.
   - **Coincidência com os 72 de `C-114`:** 7 dos 44 (dois pela regra A: `131` e `916`, que já estavam; cinco pela B: os cinco sorteados já tinham sido reexecutados — os 8 theta das 96 primeiras linhas já estavam **todos** entre os 72). Nós distintos reexecutados, `T-325` ∪ anteriores: `72 + 44 − 7 = 109` (`node` sobre `tabelas/ja72.json` e `tabelas/amostra.tsv`: 109, `109/48438 = 0.2250 %`). **Novos: 37.**
   - **Comando por nó:** `node arvore-c1000-reexecutar.js <chave>` na pasta `experimentos/` do lab, um processo por nó, 10 em paralelo (`codigo/rodar-amostra.js`), ambiente da época: `DENSO=1 REORT=2 JACOBI=1 ITMAX=1500` para `idx ≤ 96` e `REORT=1 ITMAX=3000` nos demais.
   - **Resultado:** **44 de 44** com `certificado true` e Cholesky refeita `true`; **0** `false`; 0 interrompidos; 0 erros; `λ` (4 casas) e iterações iguais às do TSV em **44 de 44** (`tabelas/reexec.saida.txt`, uma linha por nó; `tabelas/resumo.saida.txt`). Por nível: `a = 113` 22 de 22; `a = 112` 22 de 22. `m` de 300 a 809.
   - **Proveniência da medição:** Node v26.7.0, Intel Core i5-13420H, 12 processadores lógicos, Windows 10.0.26300; `sha256` (bytes do disco) de `arvore-c1000-reexecutar.js` `a0386979c652aff9d0d66e20ef331c5dfbace67b97c9b6f35386247563b66de7`, `theta-escala.js` `44d70087d4dada1c6758dbaa28cdcf26e2399800b14fddba0f3c62625e781cac`, TSV `d3437aac5d34eb03d3f394c9634fe94efd3a54f37fc3bedef7f2c8ae7141fc29`, `.clq` `3c63c9b0f172788a96f0940cf165a6b4ff9464e9cd261ea24c1c5724d0402129` (cabeçalho de `reexec.saida.txt`).
   - **Código da época.** `theta-escala.js` tem **um** commit (2026-12-03 21:02, `RC-T-324` achado 1(i)) e a rodada retomou às 20:06 e 20:34 do mesmo dia, antes dele: o código que rodou nas linhas anteriores ao commit **não está no git**. Do bundle, só se sabe que as 96 primeiras linhas são "da época do código denso" (`rodada-alvo115.tsv.meta.md`); entre elas há 8 theta, todos reexecutados. **Quantas das 48438 linhas theta são anteriores ao commit não foi determinado por `T-325`** (o log `rodada-alvo115.log` não está no bundle). Para esses nós, a reexecução reproduz `λ` e iterações do TSV e o certificado; isso é compatível com o mesmo caminho numérico, e **não** prova identidade de código.

## Controles e ground truth

- `cota-refeita.js` abre com `π(10^6) = 78498` e `π(10^7) = 664579` (crivo, na saída) e com o `sha256` de `theta-escala.js` contra o manifesto (`44d70087…ac`); falha aborta. `recalcular-B-tsv.js` não tem tabela de ground truth própria: seu controle é reproduzir `B = 7.410742e-9` (`a = 112`, `n = 771`) e `8.231095e-9` (`a = 113`, `n = 809`) do código independente de `T-324` (reproduziu, na mesma saída).
- `T-320` §4.3: resíduo em dupla-dupla contra `BigInt` exato (`m = 14`, diferença da ordem de `1e−32`); `M = J` (`λ_max = 40`): Cholesky **falha** com `t = λ_max − 1e−3` e **passa** com `t = λ_max + 1e−3`; `twoProd` exato em 2000 pares.
- **O que o ancoramento exercita (OP-447).** O crivo exercita só o crivo. As reexecuções de `T-325` exercitam `choleskyOk` e o otimizador sobre 44 nós reais e comparam `λ` e iterações com o TSV (`λ` a 4 casas): um controle de que o caminho numérico é determinístico e o mesmo; **não** exercitam a estrutura de `M`, `Ã` finita nem (E) na época. Nenhum controle exercita H1-d nos 48329 nós restantes.
- Controle de poder da conferência estrutural: sete mutações do TSV, 7 de 7; cobertura em 30 grafos pequenos, 30 de 30. Dependência estatística (shuffle, jitter, binning): **não se aplica**, a quantidade é um certificado determinístico por nó.
- Dado aleatório: a amostra de `T-325` é **uma realização** estratificada (semente 325), com 44 nós em 48438; **não** dá taxa sobre a população (`RC-T-320` achado 2). A regra D toma `a = 112` em quatro faixas de `m` e a regra C só `a = 113`; os nós com `λ` abaixo de 113 em 1 iteração (a maioria dos nós pequenos) têm margem trivial e exercitam pouco.

## Resultado esperado e obtido

Esperado (pré-registro de `T-325`, critério de morte): nenhum nó reexecutado com `certificado false` ou Cholesky refeita `false`; `folga/B ≥ 1` nos dois níveis sobre `m` e `a` reais; nenhum passo da Proposição ou da troca de H1 refutado pelo `revisor-critico`. Obtido: 44 de 44 com `true`/`true`; `folga/B` mínimo `1.3850e+4` (`a = 113`) e `1.5248e+4` (`a = 112`) sobre 1055 pares `(a, m)` do TSV real; o terceiro item **aguarda o parecer**. Estado de execução de `T-325`: `passou`, **como estado de execução**, não teorema, claim confirmado nem publicação. Anomalia de tempo: os 5 nós do código denso levaram `7.4855e+6` a `7.5377e+6` ms de parede com 10 processos em paralelo e a máquina a ~94 % de CPU na medição (`Get-CimInstance Win32_Processor`), contra `9.43e+5` a `1.17e+6` ms no TSV (`amostra.tsv`, coluna `ms_tsv`) e `4.9e+5` a `5.2e+5` ms nas reexecuções do lab [relato: `reexecutar-denso.saida.txt`, lido na montagem]; o tempo **não** é denominador (`OP-440`), a máquina não estava quiescente, e CPU somada por processo não foi medida.

## Classificação proposta (justificada contra `research/taxonomia/`; proposta, não decisão)

| eixo | proposta | justificativa |
|---|---|---|
| `tipo_enunciado` | `afirmacao_condicional` (inalterado) | o teto continua dedução condicional: H1-a (Proposição, prova em rascunho sem parecer de mérito), H1-b (E), H1-c e H1-d (conferidas só em parte), H2 (leitura de código para a maioria dos nós) e H3 (contagem). `teorema` exige prova válida completa e rastreabilidade a `formal.prova`, que não há; `resultado_computacional` esconderia a dedução. A troca de H1 **reduz** a dependência de fonte não lida, e **não** elimina condição. |
| `estado_epistemico` | `apoiado` (inalterado) | conferência estrutural independente, reexecução em 109 nós, cota refeita por duas formas e reconferência da conta de `B` sobre o TSV real; `confirmado_no_escopo` fica fora (H1-a sem parecer, H1-b na época, H1-d fora da amostra). |
| `rigor` | `R3`, pela letra, **proposto** | `revisor-integrador.md` §5: R3 exige 2+ escalas, 3+ configurações, método alternativo independente ou 5+ pontos de dados. Cumpridos: 109 nós reexecutados (44 novos, estratificados por nível, faixa de `m` e ambiente), 1055 pares `(a, m)` na conta de `B`, conferência de código independente (`RC-T-320`, `RC-T-324`). **O que R3 significa aqui:** o certificado foi regenerado em 109 de 48438 nós; **não** que os 48329 restantes foram refeitos, que a prova da Proposição foi aceita no mérito, nem que (E) vale para a rodada de 2026-12-03/05. Se o `revisor-critico` não aceitar a Proposição, H1 de Higham volta a ser a condição vigente e o rigor proposto não muda por esta emenda. |
| `modo_sustentacao` | `evidencia_computacional`, `argumento_teorico`, `referencia_secundaria` | `demonstracao_formal` proibida sem `formal.prova` completa; `referencia_primaria` omitido: a única fonte lida de teorema de erro retroativo é nota de aula, e o argumento próprio é de rascunho. |
| `originalidade` | `nao_avaliada` | só decisão humana. Zero hits de `T-321` não é ausência; Krpan & Povh já têm o método de descascar por theta `[relato: lab, fronteira.md; LIDO — texto completo pelo lab, não por este ator]`. |

## Limitações

- **A Proposição não foi julgada.** Prova de rascunho (R1), conferida por releitura em `T-324` e `RC-T-324` (sem desigualdade falsa achada) e por teste exato em `n ≤ 7` e grafo completo. Mérito é do `revisor-critico` desta tarefa; antes disso, esta emenda é proposta.
- **(E) só foi conferida no ambiente de hoje.** Node v26.7.0 e CPU i5-13420H são os de `T-324` e `T-325`; o TSV não registra Node, CPU nem threads da rodada. Recomenda-se gravar versão do Node e CPU no `.meta.md` das rodadas que alimentam certificado (`RC-T-324`, Oportunidades) [juízo].
- **Código da época.** Fora do git para as linhas anteriores ao commit de 2026-12-03 21:02; o número delas **não foi determinado** (log fora do bundle). A reexecução cobre os 8 theta das 96 primeiras linhas (todos reexecutados) e não afirma identidade de código.
- **H1-c.** `Ã` finita e `M_ii = M_ij = 1` repousam em leitura de código e em 31 nós de `T-320`; `T-325` não os conferiu nos nós reexecutados.
- **H1-d só em 109 de 48438** (`0.2250 %`); 44 de 44 e 72 de 72 **não são taxa**: a amostra tem nós de maior `m`, menor folga e época densa de propósito.
- **H2 é leitura de código** para a maioria dos nós (o TSV não guarda `M` nem o resultado da Cholesky, só o rótulo). **H3 por contagem**, sem `sha256` oficial do `.clq`.
- **Cota a posteriori em 39 nós** (31 + 8); a conta de `B` vale pela Proposição e é condicional a H1-a…H1-d.
- (C) é consistência em matrizes aleatórias `m ≤ 60`; não cobre `m ≈ 800` nem a estrutura exata dos nós.
- Sem underflow/overflow: a Proposição trata `μ` e a finitude de `Ã`; **não** se mediu underflow/overflow nos nós reais.
- **Higham, Rump–Jeannerod 2014, Higham 1990, Demmel 1989 e Rump 2006 (parcial)**: vão de literatura `OP-1066` (`sem_desfecho`), não fechado. Ausência dessas fontes **não** é afirmada; só que não foram abertas.
- **Precedência.** `T-321`: zero para as 16 consultas e raízes dela; o controle só cobre título/resumo; ausência de teto publicado ≤ 114 **não está estabelecida**.
- `rodada-alvo115.log` não está em commit (`.gitignore:24`); tempo de relógio e `CONFIG` das retomadas são `[relato: relatório]`.
- Autoria: a hipótese (ω ≤ 114 como delta), a árvore e o theta certificado são de Guilherme Farias Lima; o agente organizou, mediu e documentou.

## Proveniência e reprodução

- **Ambiente:** Node v26.7.0, Windows 10.0.26300, Intel Core i5-13420H (12 lógicos); sem dependências externas e sem rede.
- **Comandos (T-325), da pasta `outbox/` da tarefa, `LAB=<pasta do lab>`:** `JA72=tabelas/ja72.json node codigo/amostrar.js > tabelas/amostra.tsv`; `node codigo/rodar-amostra.js tabelas/amostra.tsv tabelas/reexec.saida.txt 10`; `node codigo/resumir.js tabelas/amostra.tsv tabelas/reexec.saida.txt`; `node codigo/recalcular-B-tsv.js`. Digests (`sha256`, LF) estão em `resultado.md` §7.
- **Herdados, não refeitos por T-325:** `T-320`, `T-321`, `T-322` (`cota-refeita.js`), `T-324` (`teste-exato.js`, `controle-ieee.js`, `hipotese-finito.js`), pareceres `RC-T-320`, `RC-T-321`, `RC-T-324`, e `arvore-c1000-2026-12-03.md`.
- **Para quem emenda (integrador), `FLUXO.md` §12 e §9:** (1) parecer de mérito `revisor-critico` ≠ executor sobre a Proposição e a troca; (2) reexecutar um subconjunto de `reexec.saida.txt` e conferir `sha256`; (3) `node research/ferramentas/revisao-critica.js bloqueios` no instante da emenda; (4) acrescentar a entrada de histórico `correcao` em `C-114/evidencia.log.md` com o comando e a saída de cada condição; (5) `npm run research:preflight`. Número já visto por preflight verde não se reusa.
