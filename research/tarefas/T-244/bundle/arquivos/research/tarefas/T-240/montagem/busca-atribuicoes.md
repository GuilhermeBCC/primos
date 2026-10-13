---
id: T-240.montagem.busca-atribuicoes
tipo_documento: evidencia.saida_bruta
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico (cientifico-T240-s1), etapa 0
tarefa_id: T-240
criado_em: 2026-10-12
atualizado_em: 2026-10-12
---

# Onde o projeto atribui algo a Iwaniec (busca de presenca, etapa 0 de T-240)

Comando, na raiz do repositorio, 2026-10-12 (Node v26.7.0):

    node research/ferramentas/busca-literal.js buscar --termo Iwaniec --em fontes-legadas --em artigos --em research/linhagens --em research/claims --em research/oportunidades --controle "Iwaniec::research/oportunidades/OP-903-vao-de-literatura-corpo-de-iwaniec-1978-e-1971-nunca-lido-at.md" --max-hits 400

Motor: rg-harness (ripgrep 14.1.1 (rev eecfd55deb)). Denominador: 3703 arquivos varridos, 82 ilegiveis (binarios, por exemplo PDF), 67 ocorrencias em 29 arquivos. Saida JSON integral: sha256 `68eb6f2b80a593e55ae78a9862cbedf20959a4b1bfb68f5f0803e626c3faa89f` (37801 bytes do stdout; nao incluida).

**Isto e uma varredura de PRESENCA, nao de ausencia:** serve para localizar onde o projeto fala de Iwaniec. O controle positivo nao foi exigido pela ferramenta porque a busca nao devolveu zero (campo `controle_positivo` nulo). Nao ha afirmacao aqui de que outro arquivo nao fale de Iwaniec com grafia diferente (por exemplo sem a palavra), e os 82 ilegiveis nao foram lidos.

Ocorrencias nos arquivos ligados a Jacobsthal (lidas): 52 linhas, abaixo. As demais 15 ocorrencias, em 13 arquivos, **nao foram classificadas aqui**; as que o executor viu por leitura (`artigos/05`, `06`, `07`, `extras/spectral_thermometer`, `PREPRINT_DRAFT.md`) sao a citacao do livro Iwaniec-Kowalski (`IK04`), e `paper_primorial_dilation.md` fala do metodo de dispersao de Linnik-Iwaniec; nenhuma dessas trata de Jacobsthal.

| arquivo | linha | trecho (170 primeiros caracteres) |
|---|--:|---|
| `draft_artigo_fase1.tex` | 23 | Given the first $n$ primes, a \textit{modular covering} of length $K$ is an assignment of phases $\phi_{p_i} \in \{0, \dots, p_i-1\}$ such that every integer in $[0, K-1] |
| `draft_artigo_fase1.tex` | 29 | A natural but under-explored question is whether \textit{deterministic} systems --- those governed by rigid mathematical laws rather than stochastic constraint generation |
| `draft_artigo_fase1.tex` | 76 | The ratio $K_{crit}/n^2$ is bounded and decreasing from 0.583 to 0.411 over the range $n = 6$ to $n = 25$ (Figure~\ref{fig:quadratic}), confirming the quadratic upper bou |
| `draft_artigo_fase1.tex` | 84 | % (a) "consistent with Iwaniec's theorem" (also in the abstract, line 23, and in line 178): the sources |
| `draft_artigo_fase1.tex` | 85 | %     read by this project attribute to Iwaniec a bound with a logarithmic factor, not a plain O(n^2); |
| `draft_artigo_fase1.tex` | 190 | Jacobsthal's function and covering systems have been studied since Erd\H{o}s \cite{Erdos50}. The quadratic upper bound $j(P_n\#) = O(n^2)$ was proved by Iwaniec \cite{Iwa |
| `draft_artigo_fase1.tex` | 193 | % "The quadratic upper bound j(P_n#) = O(n^2) was proved by Iwaniec": third-party sources, read as |
| `draft_artigo_fase1.tex` | 194 | % excerpts/extracts (the body of Iwaniec 1978 and 1971 was NOT read), attribute to Iwaniec a bound with a log factor: |
| `draft_artigo_fase1.tex` | 195 | %  - openai/math 021a [read: excerpt], lines 77-79 and 84-85: Iwaniec's work on the error term in the linear |
| `draft_artigo_fase1.tex` | 197 | %    argument (Demonstratio Math. 11, 1978, ref. [15], the bibitem Iwaniec78 here) establishes |
| `draft_artigo_fase1.tex` | 202 | %    "Iwaniec's proof [4] that h(k) <= C (k log k)^2 ... gives our closest approach" ([4] = Demonstratio 1978). |
| `draft_artigo_fase1.tex` | 203 | %  - Hajdu-Saradha preprint [read: extract], lines 63-66: "Iwaniec [5] showed h(r) << r^2 log r" ([5] = Acta Arith. 19, |
| `draft_artigo_fase1.tex` | 206 | % None of the lines read attributes a plain O(n^2) to Iwaniec. This note does not claim that no quadratic bound |
| `draft_artigo_fase1.tex` | 208 | % Bibitem Iwaniec78 (title, journal, volume, pages 225-231, year 1978) matches refs [4] (Costello-Watts) and [15] (021a). |
| `draft_artigo_fase1.tex` | 212 | % Suggested rewording for the author to decide (NOT applied): attribute to Iwaniec a bound of order n^2 times a power of log n |
| `draft_artigo_fase1.tex` | 239 | \bibitem{Iwaniec78} H.~Iwaniec. On the problem of Jacobsthal. \textit{Demonstratio Math.}, 11:225--231, 1978. |
| `bacias_compostas_crt.tex` | 403 | \bibitem{Iwaniec1978} |
| `bacias_compostas_crt.tex` | 404 | H.~Iwaniec, |
| `RESUMO.md` | 37 | 4. **Conexão Jacobsthal**: K_crit empiricamente alinhado com Iwaniec (1978) |
| `RESUMO.md` | 22 | | 8 | **Escala quadrática**: K_crit ≈ 0.43 × π(B)² (Iwaniec 1978) | Analítico ✅ | |
| `PSQ-complexidade-np-bacias-crt-resumo.md` | 36 | >   linha 37: `**Conexão Jacobsthal**: K_crit empiricamente alinhado com Iwaniec (1978)`. Não há |
| `PSQ-complexidade-np-bacias-crt-resumo.md` | 49 | > - **"Validado analiticamente (Iwaniec 1978)" não se apoia no que Iwaniec 1978 provou, segundo 021a.** |
| `PSQ-complexidade-np-bacias-crt-resumo.md` | 50 | >   O corpo de Iwaniec 1978 **não foi lido**; o que segue é atribuição do manuscrito openai/math 021a |
| `PSQ-complexidade-np-bacias-crt-resumo.md` | 51 | >   [LIDO — excerto: §1–§2 + referências + janelas]: Iwaniec 1978 (*On the problem of Jacobsthal*, |
| `PSQ-complexidade-np-bacias-crt-resumo.md` | 52 | >   ref. [15]) estabeleceu `h(k) ≪ k² log² k` (021a l.84-85), e o trabalho de Iwaniec sobre o crivo |
| `PSQ-complexidade-np-bacias-crt-resumo.md` | 66 | >   Iwaniec 1978 é `k² log² k`, e é o Teorema 1.1 de 021a que *"reaches the quadratic scale asked for |
| `PSQ-complexidade-np-bacias-crt-resumo.md` | 73 | > mesmo script. Profundidade de leitura: 021a por excerto, nunca texto completo; corpo de Iwaniec 1978 |
| `PSQ-complexidade-np-bacias-crt-resumo.md` | 139 | 4. **Conexão Jacobsthal**: K_crit empiricamente alinhado com Iwaniec (1978) |
| `PSQ-primos-gaps-resumo.md` | 35 | > - **O que o original afirma.** Linha 22: `**Escala quadrática**: K_crit ≈ 0.43 × π(B)² (Iwaniec 1978) | Analítico ✅`, sem qualificador de faixa na linha nem a ±3 linhas |
| `PSQ-primos-gaps-resumo.md` | 43 | >   referências + janelas; corpo de Iwaniec 1978 não lido], Iwaniec 1978 deu `h(k) ≪ k² log² k`, não |
| `PSQ-primos-gaps-resumo.md` | 101 | | 8 | **Escala quadrática**: K_crit ≈ 0.43 × π(B)² (Iwaniec 1978) | Analítico ✅ | |
| `OP-306-draft-artigo-fase1-tex-traz-bibitem-do-artigo-de-c-050-na-li.md` | 45 | citadas sao `CKT91, Erdos50, FGKMT18, HajduSaradha12, Iwaniec78, MSL92, MZKST99, |
| `OP-877-rebaixar-k-crit-0-43-pi-b-2-validado-analiticamente-iwaniec-.log.md` | 19 | | 1 | 2026-10-09 | sistema | T-225 | criacao | achado em T-225: Rebaixar K_crit ~ 0.43 pi(B)^2 'validado analiticamente (Iwaniec 1978)' a ajuste em faixa finita; openai/m |
| `OP-877-rebaixar-k-crit-0-43-pi-b-2-validado-analiticamente-iwaniec-.md` | 13 | # OP-877 — Rebaixar K_crit ~ 0.43 pi(B)^2 'validado analiticamente (Iwaniec 1978)' a ajuste em faixa finita; openai/math 021 contradiz como lei assintotica e confirma com |
| `OP-877-rebaixar-k-crit-0-43-pi-b-2-validado-analiticamente-iwaniec-.md` | 21 | Proposta 2 de T-225, aceita em RC-T-225. openai/math 021 (h(k) <= C k^2/(loglog 3k)^2; Lean comparator cobre o enunciado; review unchecked) torna K_crit/pi(B)^2 -> 0 se c |
| `OP-883-draft-da-frente-c-atribui-a-iwaniec-1978-a-cota-quadratica-o.log.md` | 19 | | 1 | 2026-10-09 | sistema | T-227 | criacao | achado em T-227: Draft da Frente C atribui a Iwaniec 1978 a cota quadratica O(n^2) e chama de decrescente uma razao que sua |
| `OP-883-draft-da-frente-c-atribui-a-iwaniec-1978-a-cota-quadratica-o.log.md` | 21 | | 3 | 2026-10-12 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/tarefas/T-232/outbox/nota-datada.md — integrador-T232-s2; artefat |
| `OP-883-draft-da-frente-c-atribui-a-iwaniec-1978-a-cota-quadratica-o.md` | 14 | # OP-883 — Draft da Frente C atribui a Iwaniec 1978 a cota quadratica O(n^2) e chama de decrescente uma razao que sua propria tabela mostra nao monotona |
| `OP-883-draft-da-frente-c-atribui-a-iwaniec-1978-a-cota-quadratica-o.md` | 20 | Iwaniec 1978 uma cota `O(n^2)` que openai/math 021a (l.84-85, [LIDO — excerto]) atribui como |
| `OP-883-draft-da-frente-c-atribui-a-iwaniec-1978-a-cota-quadratica-o.md` | 39 | Morre se o corpo de Iwaniec 1978 (Demonstratio Math. 11, 225-231), lido por quem executar, provar |
| `OP-883-draft-da-frente-c-atribui-a-iwaniec-1978-a-cota-quadratica-o.md` | 44 | `grep -l -E "Iwaniec|draft_artigo_fase1" research/oportunidades/OP-*.md` (GNU grep 3.0): OP-305, |
| `OP-884-log-pesquisa-e-roadmap-proximos-passos-da-frente-c-carregam-.md` | 24 | originam o 0,43 ("validando os limites teóricos de Iwaniec"; "validado analiticamente em alinhamento |
| `OP-884-log-pesquisa-e-roadmap-proximos-passos-da-frente-c-carregam-.md` | 25 | com a cota ... por Iwaniec (1978)") e só existem no histórico git (`329f324e^`, transcritas em |
| `OP-885-nota-datada-de-t-227-afirma-ausencia-de-cota-quadratica-ante.log.md` | 22 | | 4 | 2026-10-10 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/tarefas/T-227/outbox/nota-datada.md — integrador-T227-s2: grep -c |
| `OP-885-nota-datada-de-t-227-afirma-ausencia-de-cota-quadratica-ante.md` | 20 | corpo de Iwaniec 1978 não foi lido; e (b) trocar "ajuste empírico sobre 10 pontos com B ∈ [13, 97]" |
| `OP-885-nota-datada-de-t-227-afirma-ausencia-de-cota-quadratica-ante.md` | 38 | Morre se a frase de (a) puder ser sustentada por leitura de corpo — Iwaniec 1978 e a literatura que 021a |
| `OP-903-vao-de-literatura-corpo-de-iwaniec-1978-e-1971-nunca-lido-at.log.md` | 19 | | 1 | 2026-10-11 | sistema | T-232 / RC-T-232 proposta 1 | criacao | achado em T-232 / RC-T-232 proposta 1: Vao de literatura: corpo de Iwaniec 1978 e 1971 nunca lido; at |
| `OP-903-vao-de-literatura-corpo-de-iwaniec-1978-e-1971-nunca-lido-at.md` | 14 | # OP-903 — Vao de literatura: corpo de Iwaniec 1978 e 1971 nunca lido; atribuicao de cota com log vem so de terceiros (draft Frente C l.178) |
| `OP-903-vao-de-literatura-corpo-de-iwaniec-1978-e-1971-nunca-lido-at.md` | 18 | Ninguém neste projeto leu o corpo de Iwaniec 1978 (Demonstratio Math. 11, 225-231) nem o de 1971 (Acta Arith. 19, 1-30). A atribuição a Iwaniec de cota quadrática com fat |
| `OP-903-vao-de-literatura-corpo-de-iwaniec-1978-e-1971-nunca-lido-at.md` | 22 | O critério de morte de OP-883 (o corpo de Iwaniec 1978 provar h(k) << k^2) é inverificável sem ler o corpo; OP-887 cobre Hagedorn e os publicados de Math. Comp., não Iwan |
| `OP-903-vao-de-literatura-corpo-de-iwaniec-1978-e-1971-nunca-lido-at.md` | 30 | Morre se o corpo de Iwaniec 1978, lido por quem executar, provar h(k) << k^2 sem fator log (então a l.178 do draft está certa), ou se OP-887 passar a incluir Iwaniec no e |
| `OP-903-vao-de-literatura-corpo-de-iwaniec-1978-e-1971-nunca-lido-at.md` | 34 | Não re-medida por RC-T-232; o executor de T-232 registra que OP-887 cobre Hagedorn e os publicados, não Iwaniec [relato: resultado.md §3 de T-232]. |

Arquivos fora do filtro (nao classificados): `artigos/_outros-do-legado/brain/objetivos/obj_6_riemann_hypothesis/analises/paper_primorial_dilation.md`, `artigos/_outros-do-legado/labs_archive/ramsey_paley_clique/docs/PREPRINT_DRAFT.md`, `artigos/05_riemann_geometric_constraint/en/main.tex`, `artigos/05_riemann_geometric_constraint/pt/main.tex`, `artigos/06_tensorial_uniformity/en/main.tex`, `artigos/07_selberg_duplication/preprint_selberg_duplication.tex`, `artigos/extras/spectral_thermometer.tex`, `fontes-legadas/brain/pesquisas/teoria_rh/prova_Ck_Ok.md`, `fontes-legadas/brain/pesquisas/teoria_rh/uniformidade_elliott_halberstam.md`, `research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.log.md`, `research/linhagens/psq/PSQ-primos-gaps-resumo.log.md`, `research/linhagens/psq/PSQ-prova-ck-ok.md`, `research/linhagens/psq/PSQ-uniformidade-elliott-halberstam.md`.
## Contexto das linhas com `Iwaniec` (leitura direta do arquivo, `node -e` com `indexOf("Iwaniec")`)

O draft tem hoje 12 linhas a mais que quando T-232 o leu (as notas datadas de T-232 ja foram aplicadas como comentarios `%`: l.84-85 e l.193-212 sao essas notas, nao atribuicoes). A atribuicao ao Iwaniec esta nas linhas **23, 29, 76 e 190** (a antiga l.178), todas citando `\cite{Iwaniec78}` ou "Iwaniec's theorem":

| linha | texto em torno de `Iwaniec` |
|--:|---|
| 23 (resumo) | "confirmation of the quadratic scaling `K_{crit} = O(n^2)` consistent with Iwaniec's theorem" |
| 29 | "Jacobsthal's function `j(P_n#)`, a classical object of analytic number theory `\cite{Erdos50,Iwaniec78}`" |
| 76 | "confirming the quadratic upper bound `K_{crit}(n) = O(n^2)` consistent with Iwaniec's theorem `\cite{Iwaniec78}`" |
| 190 | "The quadratic upper bound `j(P_n#) = O(n^2)` was proved by Iwaniec `\cite{Iwaniec78}`" |

Em `fontes-legadas/brain/pesquisas/primos_gaps/RESUMO.md` l.22: "`**Escala quadrática**: K_crit ≈ 0.43 × π(B)² (Iwaniec 1978) | Analítico ✅`"; em `fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md` l.37: "`**Conexão Jacobsthal**: K_crit empiricamente alinhado com Iwaniec (1978)`" (leitura com `sed -n`).

`\bibitem{Iwaniec78}` (draft l.239) e `\bibitem{Iwaniec1978}` (`artigos/extras/bacias_compostas_crt/bacias_compostas_crt.tex` l.403) citam o mesmo artigo: Demonstratio Math. 11, 225-231, 1978.
