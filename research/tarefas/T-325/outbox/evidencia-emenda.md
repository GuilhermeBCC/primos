---
id: EVD-A-BRAIN-C-114
tipo_documento: evidencia.dossie
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-12-07
atualizado_em: 2026-12-07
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
tarefa_origem: T-322
parecer_merito: RC-T-322
conformidade_evento: research/tarefas/T-322/eventos/000009-tarefa-transicao.md
ator_executor: sub-cient-m
ator_critico: sub-crit-n
ator_criacao: sub-integ-o
rascunho_sha256: b2edd57e2dff67d2994b11cc098b9ea98df55615dd10b040a506daf25c190e30
relacoes:
  apoia:
    - "[[research/evidencias/brain/C-114/evidencia.md#^A-BRAIN-C-114]]"
---

# C-114 — teto ω(C1000.9) ≤ 114 por árvore "primeiro vértice" com theta certificado por Cholesky (dossiê nativo, rigor R3 como afirmação condicional)

> [!afirmacao] A-BRAIN-C-114 — afirmacao_condicional
> **Teto certificado, condicional a H1–H3 abaixo:** o grafo `C1000.9` do arquivo `dados/C1000.9.clq` (1000 vértices, 450079 arestas) tem número de clique `ω ≤ 114`, certificado nó a nó por uma árvore "primeiro vértice" de 75314 nós (10651 livres, 16137 por coloração própria, 48438 por theta certificado por Cholesky, 77 + 11 ramificados)
> Evidência: [[research/evidencias/brain/C-114/evidencia.md]]
^A-BRAIN-C-114

> **Origem.** Dossiê criado pelo rito de `research/governanca/FLUXO.md` §12 a partir do candidato aceito de `T-322` (`outbox/tabelas/evidencia-rascunho.txt`, `sha256` do rascunho no cabeçalho). Reúne `T-320` (conferência, amostra nova, cota de arredondamento; parecer `RC-T-320`) e `T-321` (busca de precedência; parecer `RC-T-321`). Não tem `legado_id` nem linha em `propriedade.md`. Não afirma originalidade. As edições feitas na criação estão em "Criação pelo rito de claim nativo", ao fim de "Proveniência e reprodução".

## Enunciado-alvo

Seja `G` o grafo lido de `research/labs/clique-maximo-espacos/dados/C1000.9.clq`. Fixe a ordem de degenerescência dos vértices, com desempate pelo menor índice `[relato: RC-T-320]`. Seja a árvore de `arvore-c1000-2026-12-03.md` §2: nó de vértice `(S = N⁺(v), a = 113)`; nó de aresta `(S_w, a = 112)`, com `S_w = {x ∈ S depois de w, adjacente a w}` e filho com `a − 1` (`arvore-c1000-2026-12-03.md` §2); cada nó sai por (i) `|S| ≤ a`, (ii) coloração própria de `G[S]` com `≤ a` cores, (iii) theta certificado — `λ_max(M) < a + 1`, com `M` simétrica, diagonal 1, arestas de `G[S]` valendo 1, e a Cholesky de `A = t·I − M`, `t = (a+1) − 1e−6·(a+1)`, completa em ponto flutuante duplo —, ou (iv) ramifica.

**Então, condicional a H1, H2, H3, `ω(G) ≤ 114`.**

- **H1 (erro retroativo da Cholesky).** Em aritmética IEEE binária64, arredondamento ao mais próximo, sem overflow nem underflow, `u = 2^−53` e `(m+1)u < 1`: se a fatoração de Cholesky de `Â` (simétrica, `m × m`) por produto escalar com `k` crescente completa com pivôs positivos, então `L̂L̂ᵀ = Â + ΔA` com `|ΔA| ≤ γ_{m+1}|L̂||L̂|ᵀ`, `γ_k = ku/(1−ku)`; **sem exigir que `Â` seja definida positiva a priori.** Atribuída a Higham, *Accuracy and Stability of Numerical Algorithms*, Teoremas 10.3 e 10.7, e a Rump & Jeannerod, SIMAX 35 (2014) 684–698; **não lida na fonte primária** e, na forma sem SPD, só apoiada por nota de aula `[LIDO — resumo do WebFetch]` (§Evidências, item 2). Só é necessária para os nós theta cuja cota a posteriori não foi medida: **48399 dos 48438** (`48438 − 39`).
- **H2 (rótulo theta ⇒ Cholesky completa com a `M` certa).** Em cada nó `theta` da rodada (`rodada-alvo115.tsv`), a Cholesky de `choleskyOk` completou com a `M` armazenada simétrica, diagonal 1 e arestas 1. Base: **leitura de código** pelo crítico de `T-320` (`processaNo` só grava `theta` com `certificadoLimiar`; `M` só muda em não-arestas) — [juízo], não medição; mais a reexecução de **72** nós (41 do lab e 31 de `T-320`), `certificado true` e Cholesky refeita `true` nos 72.
- **H3 (grafo).** O arquivo `C1000.9.clq` é o grafo DIMACS `C1000.9`. Base: 1000 vértices e 450079 arestas únicas, sem laços nem assimetrias (`T-320` §2; recontado pelo crítico); igualdade com o arquivo oficial **por contagem e pelo `.meta.md`**, não por `sha256` publicado (`RC-T-320` achado 4b).

## Escopo

Só `C1000.9`, só o teto `≤ 114`, só pela árvore e pela rodada de 2026-12-03 a 2026-12-05. **Não** cobre: a afirmação de que 115 seja ou não o valor exato de `ω`; `C500.9`, `C2000.9` ou outras instâncias; `ω ≥ algo` (nenhum clique de 114 foi exibido, e o piso publicado do lab é 68, `fronteira.md`); precedência ou originalidade (§Limitações); reexecução da árvore inteira (não feita, ~34 h `[relato: arvore-c1000-2026-12-03.md]`).

## Evidências

1. **Árvore, rodada e conferência estrutural.** Rodada: `node arvore-c1000.js rodar 115` (`arvore-c1000-2026-12-03.md` §3, `rodada-alvo115.tsv`, 75314 linhas). Conferência própria, sem `require` do lab (`T-320` §2): `LAB=<lab> node research/tarefas/T-320/outbox/codigo/conferencia-propria.js`; saída `CONFERIDO`: nós exigidos 75314 = linhas do TSV 75314, faltando 0, fora da árvore 0; saídas `{"livre":10651,"dsatur":16137,"theta":48438,"grande":77,"falhou":11}`; 16137 colorações próprias validadas aresta por aresta; menor folga do theta 0.0001 (nó 340/535). Sete mutações do TSV reprovadas, 7 de 7; cobertura da travessia em 30 grafos pequenos com `ω` exato, 30 de 30. Reconferida pelo crítico com código independente (`crit.js`: 75314, `bad 0`, 0 violações) — `RC-T-320`, que também refez o argumento da árvore (cadeia primeiro-vértice, `a = 113` na raiz e `112` nos filhos) e **não achou furo**.
2. **Leitura do teorema H1, com profundidade por afirmação.** Resultado desta tarefa:
   - **Enunciado da cota** `|E| ≤ γ_{n+1}|L̂||L̂|ᵀ`, com `A + E = L̂L̂ᵀ`, `E` simétrica, hipóteses "rounding to nearest, no overflow or underflow, (n+1)u < 1" e "completes with a positive diagonal": `[LIDO — Teorema 18 das notas de E. Darve, ericdarve.github.io/NLA/content/cholesky.html (© 2026), página inteira do teorema e da sequência, via WebFetch com resumo por modelo pequeno; texto bruto não conferido; fonte secundária de aula]`. A mesma página diz que a derivação do limite componente a componente "não requer que a matriz de entrada seja SPD" e atribui a cota a Rump & Jeannerod; não atribui o Teorema 18 a Higham nem a Demmel.
   - **Algoritmo analisado:** "atualização sucessiva", coluna a coluna, uma multiplicação arredondada seguida de uma subtração arredondada por passo `[LIDO — mesma página, mesmo meio]`. `choleskyOk` usa produto escalar com `k` crescente; as duas formas fazem as mesmas operações em ponto flutuante na mesma ordem em cada entrada, o que **conferi por execução** (item 4(B)), não por leitura.
   - **Higham, Teorema 10.3 (livro), Teorema 10.7, nota sobre Cholesky semidefinida (Higham 1990), Demmel (LAPACK Working Note 14, 1989), Rump & Jeannerod 2014:** `[NÃO LIDO]` na fonte. Tentativas e resultado: `high09c.pdf` (Higham 2009, Manchester) e `eprints.maths.manchester.ac.uk/1236` — PDF de fluxo comprimido, não extraível pelo WebFetch; `Ru14c.pdf` (Rump, `tuhh.de`) — não extraível; `arxiv.org/pdf/2408.06311` — não extraível e sem relação visível; `scribd.com/…/Nicholas-J-Higham-Accuracy-and-Stability` — truncado antes do capítulo 10; `dokumen.pub` e `ams.org` (Math. Comp. 2018) — HTTP 403; `jstage.jst.go.jp` — HTTP 502; `ftp.demec.ufpr.br` — `ECONNRESET`. Pelo resultado de busca apenas `[NÃO LIDO — só resultados de busca]`: o livro enuncia o Teorema 10.3 para "a matriz simétrica definida positiva `A` … se a fatoração roda até o fim", e diz que ele só se aplica quando a Cholesky completa (Teorema 10.7); o resumo de Rump & Jeannerod troca `γ_n`, `γ_{n+1}` por `nu`, `(n+1)u` e retira a restrição sobre `n`.
   - **Consequência:** a fonte primária **não foi lida**. Por isso o enunciado é condicional (H1), e **o ponto a conferir na fonte primária é exatamente se o enunciado vale sem `Â` definida positiva a priori** — o enunciado do livro, pelo que a busca devolveu, é dito para matriz SPD; a nota de aula diz que a derivação não o exige, e `[juízo]` a indução sobre as grandezas calculadas não usa a definição positiva, mas nenhum ator a escreveu ou a leu na fonte primária. Vão de literatura (§Limitações).
3. **Cota refeita com o que a fonte lida prova** (`T-322`): `THETA=<theta-escala.js> node research/tarefas/T-322/outbox/codigo/cota-refeita.js`, saída `outbox/tabelas/cota-refeita.saida.txt`.
   - **(A) forma fechada**, `cota(m, a) = ε_f + γ_{m+1}/(1 − γ_{m+1}) · m · fl(t − 1)`, `ε_f = |fl(t−1) − (t−1)|` por `TwoSum`: varredura `m` de 1 a 809, `a ∈ {112, 113}`: **máximo `8.2209e-9` em `m = 809`, `a = 113`**, margem efetiva `(a+1) − t = 1.140000e-4`, **razão margem/cota `1.387e+4`**, `(m+1)u` máximo `8.993e-14` (a hipótese da fonte é `(n+1)u < 1`; `T-320` tinha adotado `< 0,1`). Reproduz os `8.2209e-9` e `1.387e+4` de `T-320` (`cota-apriori-todos.saida.txt`, sobre as 48438 linhas theta, `m` máximo 809, `a ∈ {112, 113}`: 47819 e 619 nós). A passagem de `|ΔA|` a `‖ΔA‖₂ ≤ γ/(1−γ)·tr(Â)` é a dedução de `T-320` §4.1 (Cauchy–Schwarz em `|L̂||L̂|ᵀ`, `tr(Q) ≤ tr(Â)/(1−γ)`); **reli passo a passo e não achei erro** `[juízo]`; é consistente com a passagem equivalente nas notas de Darve (`‖L̂‖_F² ≤ tr(A)/(1−γ)`, `[LIDO — mesmo meio]`).
   - **Conclusão condicional a H1 e a "Cholesky completa":** `λ_max(M) < t + β ≤ a + 1` com `β = ε_f + ‖ΔA‖₂`, e pelo Lema 1 (indicador de clique, `xᵀMx = |K|²`) `ω(G[S]) ≤ a`. O erro de arredondamento **não** é a margem que falta, com folga de quatro ordens de grandeza no pior `m`.
4. **Conferências por execução, sem teorema** (`T-322`, mesma saída):
   - **(B) forma de laço:** 240 pares `(Â, t)` (3 configurações, 20 sementes, `t` no limiar da Cholesky, `+1e-4`, `+1e-2` e abaixo do limiar): produto escalar (`choleskyOk`), atualização sucessiva e `choleskyOk` do lab dão **o mesmo passa/falha em 240 de 240** e **`L` bit a bit igual em todas as 180 fatorações completas**; as 60 abaixo do limiar falham nas três (controle negativo).
   - **(C) enunciado de H1 em aritmética exata:** nas 180 fatorações completas, `|L̂L̂ᵀ − Â|_ij / (γ_{m+1}(|L̂||L̂|ᵀ)_ij)` calculado em `BigInt` (conversão exata de cada `double`): **máximo `3.119e-1`** (`m = 20`), `2.350e-1` (`m = 40`), `1.429e-1` (`m = 60`); violações: nenhuma. É **consistência** do enunciado em 180 instâncias com a estrutura de `M`, **não** prova de H1, e não inclui `m` perto de 809.
   - **Cota a posteriori sem teorema**, `T-320` §4.2: `F = L̂L̂ᵀ − Â` em dupla-dupla nos 31 nós da amostra e nos 8 do código denso; cota a posteriori máxima `1.4758e-12`, razão margem/cota mínima `7.725e+7` (amostra), `7.311e+7` (densos). Cobre **39** nós, e **só neles** a margem de arredondamento não depende de H1.
5. **Reprodução do certificado.** Pelo script do lab e pelo instrumento de `T-320`: 31 nós novos, `certificado true`, Cholesky refeita `true`, `λ` e iterações iguais às do TSV, 31 de 31; lab: 41 nós antes (`reexecutar-denso`, `reexecutar-novo`); crítico: 3 nós de menor folga (82, 732/641, 340/535), mesmo resultado, e regenerou a tabela de cota com o código entregue (`diff` vazio). **72 de 48438 nós theta** (0,149 %, `72/48438`) com Cholesky refeita.
6. **Precedência: zero de lista, só isso** (`T-321`, `RC-T-321`): 16 consultas (WebSearch, WebFetch, API arXiv, OpenAlex); controle positivo Krpan & Povh (arXiv:2607.11726, teto 115 `[relato: lab, fronteira.md; LIDO — texto completo pelo lab, não por este ator]`) reencontrado **em 7 consultas, 2 famílias de motor** (WebSearch e API/resumo do arXiv); nenhum teto ≤ 114 anterior a 2026-12-05 apareceu, e o crítico, com busca própria, também não achou. **Nenhum candidato foi lido além do abstract.** Esse zero **não** estabelece ausência (§Limitações).

## Controles e ground truth

- `cota-refeita.js` abre com `π(10^6) = 78498` e `π(10^7) = 664579` (crivo, na saída) e com o `sha256` de `theta-escala.js` contra o manifesto (`44d70087…ac`); falha aborta.
- `T-320` §4.3: resíduo em dupla-dupla contra `BigInt` exato (`m = 14`, diferença da ordem de `1e−32`); `‖F‖_∞` medido `6.441e-16` contra cota a priori `4.663e-14`; `M = J` (`λ_max = 40`): Cholesky **falha** com `t = λ_max − 1e−3` e **passa** com `t = λ_max + 1e−3`; `twoProd` exato em 2000 pares.
- **O que o ancoramento exercita (OP-447).** O crivo exercita só o crivo. As conferências (B) e (C) exercitam a forma de laço e o enunciado de H1 em matrizes pequenas aleatórias; **não exercitam** os 75314 nós nem `m ~ 800`. As reexecuções exercitam 72 nós theta. Nenhum controle exercita a verdade de H2 nos 48366 nós restantes.
- Controle de poder da conferência estrutural: sete mutações do TSV, 7 de 7; cobertura em 30 grafos pequenos, 30 de 30. Dependência estatística (shuffle, jitter, binning): **não se aplica**, a quantidade é um certificado determinístico por nó.
- Dado aleatório (amostra de 31 nós; matrizes de (B) e (C)): 20 sementes por configuração em (B) e (C) (`m = 20, 40, 60`; 60 fatorações completas cada); a amostra de 31 de `T-320` é uma realização estratificada (semente 20261207) e **não** dá taxa sobre a população (`RC-T-320` achado 2).

## Resultado esperado e obtido

Esperado (pré-registro de `T-320` e `T-322`): nenhum nó exigido sem saída coerente; certificado regenerado nos nós reexecutados; cota de arredondamento abaixo da margem `δ = 1e−6(a+1)`; a cota refeita não pode exceder a de `T-320`. Obtido: nenhum nó faltante; 72 de 72 reexecutados regeneram; cota a priori máxima `8.2209e-9` contra margem `1.13e-4` a `1.14e-4`, razão mínima `1.387e+4`; (B) 240 de 240 coincidem; (C) razão máxima `3.119e-1`, sem violação. `estado_execucao` de `T-322`: **passou**, como estado de execução, **não** teorema, claim confirmado nem publicação. Anomalia: nenhuma nova em `T-322`; as de `T-320` §7 continuam (parte D vazia da amostra; tempo por iteração do nó 131 diferente por fator 2,4).

## Classificação proposta (justificada contra `research/taxonomia/`)

| eixo | proposta | justificativa |
|---|---|---|
| `tipo_enunciado` | `afirmacao_condicional` | "conclusão dependente de hipóteses nomeadas" (`enunciados.md`). H1 é teorema publicado **não lido na fonte primária**; H2 repousa em leitura de código para 48366 nós; H3 em contagem. `teorema` exige prova válida completa e rastreabilidade a `formal.prova`, que não há. `resultado_computacional` descreveria o cálculo e esconderia que o teto é dedução condicional sobre ele. **Forma incondicional recusada:** o critério era ler a fonte do teorema além do abstract; a fonte primária não abriu (item 2) |
| `estado_epistemico` | `apoiado` | há conferência estrutural independente de código, reexecução em 72 nós, cota refeita e parecer de mérito de `T-320` sem bloqueante; `confirmado_no_escopo` fica fora (H1 e H2) |
| `rigor` | **`R3`**, pela letra | `revisor-integrador.md` §5: R3 exige 2+ escalas, 3+ configurações, método alternativo independente ou 5+ pontos de dados. Cumpridos: 72 nós reexecutados e 39 com cota a posteriori (≥ 5 pontos), 3 configurações de laço × 20 sementes em (B)/(C), conferência de código independente (`RC-T-320`). **O que R3 significa aqui:** o certificado foi regenerado em 72 de 48438 nós e a cota de arredondamento foi medida em 39; **não** significa que os 48366 nós restantes foram refeitos, que H1 foi lido na fonte primária, nem que o grafo foi comparado por `sha256` com o DIMACS |
| `modo_sustentacao` | `evidencia_computacional`, `argumento_teorico`, `referencia_secundaria` | `demonstracao_formal` proibida sem `formal.prova` completa; **`referencia_primaria` omitido de propósito**: a única fonte lida do teorema é uma nota de aula |
| `originalidade` | `nao_avaliada` | só decisão humana. `T-321` dá zero hits para 16 consultas, não ausência; a técnica de ramificação é padrão `[relato: arvore-c1000-2026-12-03.md §2]`; Krpan & Povh (arXiv:2607.11726) já têm o método de descascar por theta `[relato: lab, fronteira.md; LIDO — texto completo pelo lab, não por este ator]` |

## Limitações

- **H1 sem fonte primária lida.** Higham 10.3/10.7, Higham 1990, Demmel 1989 (LAWN 14) e Rump & Jeannerod 2014: `[NÃO LIDO]`. Vão de literatura: registrar e obter por rota humana (biblioteca/SIAM/arXiv de autor). Sem isso o enunciado fica condicional.
- **Rump (2006), verificação de positividade:** `[NÃO LIDO]`, citado em `T-320/outbox/resultado.md` §4; é fonte alternativa direta para "Cholesky completa ⇒ matriz definida positiva" sem H1 enunciado à mão. Vão registrado em `OP-1066`.
- **A cota vale sem SPD a priori só pela nota de aula**; o enunciado do livro, pelo que a busca devolveu, é para SPD. Ponto específico a conferir.
- **H2 é leitura de código.** O TSV não guarda `M` nem o resultado da Cholesky, só o rótulo; 72 de 48438 reexecutados. A amostra é estratificada e carrega propositalmente os nós extremos: **72 de 72 não é taxa**.
- **H3 por contagem.** Sem `sha256` oficial do `.clq`.
- **A cota a posteriori cobre 39 nós** (31 + 8), e a de (A) é condicional a H1 e à Cholesky completa em cada nó.
- (C) é consistência em matrizes aleatórias de `m ≤ 60`, com `t` perto do limiar; não cobre `m ≈ 800` nem matrizes com a estrutura exata dos nós (a `M` ótima de cada nó não é guardada).
- Sem underflow/overflow: [juízo] pelos valores envolvidos (entradas de ordem 1, pivôs não muito pequenos); **não medido** nos 48399 nós.
- **Precedência.** `T-321`: zero para as 16 consultas e raízes dela; o controle só cobre título/resumo (um teto no corpo de um artigo não seria reencontrado, `RC-T-321` achado 2); citantes de 2607.11726 só por um índice (OpenAlex, 0); Semantic Scholar 429; página DIMACS `ECONNREFUSED`; 41 de 91 obras de uma consulta não vistas; grafias `C1000-9`, `C1000_9`, LaTeX não cobertas; janela de 2026-12-02 a 2026-12-05 coberta por arXiv e OpenAlex, que indexam com atraso. **Ausência de teto publicado ≤ 114 não está estabelecida por nada neste dossiê.** `Krpan–Povh` §9.2 foi lido pelo lab (`[LIDO — texto completo]`, nota do lab) e não por este ator.
- `rodada-alvo115.log` não está em commit (`.gitignore:24`): o tempo de relógio de 33,9 h e os `CONFIG` das retomadas são `[relato: relatório]`; o resultado estrutural não depende do log (`RC-T-320` achado 4c).
- Os nós `theta` anteriores a 2026-12-03 20:34 foram certificados pelo código denso (`DENSO=1 REORT=2 JACOBI=1`); a amostra nova de `T-320` não tem nenhum (parte D vazia), e eles entram só nos 41 do lab e nos 8 da cota a posteriori.
- Autoria: a hipótese (ω ≤ 114 como delta), a árvore e o theta certificado são de Guilherme Farias Lima; o agente organizou, mediu e documentou.

## Proveniência e reprodução

- **Ambiente:** Node v26.7.0 (rodapé de erro do Node em `T-320` §1; `T-322` não o reconferiu); Windows 11; sem dependências externas; `cota-refeita.js` não usa rede e leva menos de 1 s (`real 0m0.882s`, `outbox/tabelas/cota-refeita.tempo.txt`; informativo).
- **Comando (T-322):** `THETA=<caminho de theta-escala.js> node research/tarefas/T-322/outbox/codigo/cota-refeita.js > research/tarefas/T-322/outbox/tabelas/cota-refeita.saida.txt`. Determinístico (semente 20261207 + 1000·m + índice; PRNG mulberry32). `estado_execucao: passou`.
- **Digests (sha256, bytes LF, 0 CR conferido por `grep -c`):** código `0c2d8c0c60ae187618145f98259ef7fb24e0da8e4dedd666ae9279c805c4a83d`; saída `6e3c96b27f57f6ebc63b821ed9288cbfac864371b61ea06785c5cebe1e7bf7b3`. `theta-escala.js`: `44d70087d4dada1c6758dbaa28cdcf26e2399800b14fddba0f3c62625e781cac` (o script confere antes de rodar).
- **Herdados, não refeitos por T-322:** `T-320` (`resultado.md`, `outbox/codigo/*.js`, `outbox/tabelas/*`), `T-321` (`resultado.md`), pareceres `RC-T-320` (ator `sub-crit-g`) e `RC-T-321` (ator `sub-crit-j`), `arvore-c1000-2026-12-03.md`, `fronteira.md`, `theta-escala.js`.
- **Fontes externas:** ver item 2 de Evidências, com profundidade por afirmação. Nenhum arquivo foi baixado para o disco por `T-322` (os binários que o WebFetch guardou na pasta de resultados do harness não foram abertos).
- **Para quem cria (integrador):** reexecutar `cota-refeita.js` e comparar os dois `sha256`; rodar `node research/ferramentas/revisao-critica.js bloqueios` no instante da criação (`T-322` **não** o fez de forma que sirva: ver `resultado.md` §8); conferir `OP-1062` e as OPs de vão de literatura propostas em `propostas.md`.

### Criação pelo rito de claim nativo

Por `sub-integ-o`, 2026-12-07, FLUXO.md §12. Bytes de partida: `outbox/tabelas/evidencia-rascunho.txt`, `sha256` LF `b2edd57e2dff67d2994b11cc098b9ea98df55615dd10b040a506daf25c190e30` (campo `rascunho_sha256`). Mudou só o mecânico (`<N>` → `114`, `estado_documental`, datas, campos de proveniência, bloco **Origem**) e os cinco `menor` de `RC-T-322`, cada um com o conserto escrito no parecer: (1) H1 "atribuída", não "tomada como publicada"; (2) frases condicionais de `estado_epistemico` e `rigor` removidas; (3) `S_w`, filho `a − 1` e desempate definidos no enunciado-alvo; (4) marcador de leitura junto de Krpan & Povh (duas ocorrências); (5) Rump (2006) em Limitações, com `OP-1066`. Enunciado, escopo, números e classificação (`afirmacao_condicional`, `apoiado`, `R3`, `nao_avaliada`) não mudaram.
