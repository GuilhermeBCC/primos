---
id: RES-T-282
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-282
ator: cientifico-T282-s1
criado_em: 2026-10-31
atualizado_em: 2026-11-01
---

# RES-T-282 — O paper da Anthropic (ETH falsa, `eth/`) contra a Nota 2 do Objetivo 7

**Estado de execução: `passou`** — o critério de morte pré-registrado **não disparou** (§6). Rigor R1: leitura do corpo de um PDF mais comparação por afirmação; nada foi executado nem compilado. `passou` não significa que o paper esteja correto, que o Lean esteja verificado por este projeto, nem que a Nota 2 mude de status. Tudo abaixo que depende do paper é condicional à correção dele, que este projeto não julgou.

## 1. O que foi lido, e o denominador

- **Fonte congelada:** `fontes-t282/anthropic-formal-math/eth/` do commit `16a5ce41304fcdaea4e0be7c132e1c361dc26da5` de `anthropics/formal-math` (Apache-2.0). O commit é o HEAD remoto em 2026-10-31 (`git ls-remote https://github.com/anthropics/formal-math.git HEAD`). Os cinco arquivos estão em `eth/` (HTTP 200 por `curl -w %{http_code}`); o `LICENSE` da raiz tem o mesmo sha256 do de `eth/` e o `NOTICE` da raiz devolveu 404. sha256 (`sha256sum`, bytes brutos; os `.md` e `.lean` já vinham em LF): `README.md` 844e0dd7…f494e (3696 B), `MainResults.lean` 47f78a95…ed24944 (11542 B), `LICENSE` c71d239d…0ab4 (11357 B), `NOTICE` 5dc7b151…5b93 (924 B), `paper.pdf` 7af518b0…5a0 (900337 B).
- **Extração:** `pdftotext -layout -enc UTF-8` (Xpdf/Poppler 4.00, `pdftotext -v`), `pdfinfo`: 49 páginas, legível, sem criptografia; texto extraído 3614 linhas (`wc -l`), 220237 B (`wc -c`), sha256 `f368ff43b23b420aaa602bdd225ac7296af4c3a7dccfc99b1a48f5114adbd9f0`, congelado em `research/tarefas/T-282/fontes-externas/paper-extraido.md`. O texto extraído perde sinais de raiz e expoentes; os expoentes citados abaixo foram **conferidos na imagem** das páginas 2 e 21 (`pdftoppm -r 110`, páginas 2, 21, 22).
- **Profundidade:** corpo lido: §1 (p. 1–3), §7 inteira (p. 20–22), §8 em parte, enunciados de Teorema A/D e Corolário 11 (p. 34), Apêndice E inteiro (p. 40–44), Apêndice G (início, p. 45). **NÃO LIDO:** provas das §§2–6 e Apêndices A–D, F, H; nenhuma referência externa (IPZ01, FG04, DHMTW14 e outras) foi aberta. Afirmações sobre o que uma prova "usa" valem só para o que está nas páginas listadas.
- **Compilação do Lean:** não feita (fora do contrato). **Comparação byte a byte entre `MainResults.lean` e a listagem impressa no Apêndice E:** não feita.

## 2. O que o paper afirma sobre Clique e problemas de grafo

Todas as afirmações abaixo são `[LIDO — texto integral do PDF, §indicada]`; "p." é a página impressa do PDF.

- **Teorema 1 (Teorema Principal)** [LIDO — §1, p. 1–2, expoente conferido na imagem da p. 2]: algoritmo determinístico que conta as atribuições satisfatórias de uma k-CNF com m cláusulas em que ocorrem n variáveis em tempo 2^{O(min{k² n log log n/√(log n), k m/√(log m)})}, com constante absoluta. A nota de rodapé 1 diz que, se a entrada já é esparsa, vale 2^{O(kn/√(log n))}. O paper o chama de refutação de ETH e declara que "does not bear on the P vs NP question directly, nor does it yield any practical algorithms" [LIDO — §1, p. 1]. Declara também que, para 3-CNF com m = 5n, o limite provado não melhora 2^n a menos que n > 10^{10 000}, e que o limite em n sozinho não melhora a menos que n > 10^{10^8} [LIDO — §1, p. 2, conferido na imagem].
- **Teorema 2 (versão simplificada)** [LIDO — §2, p. 4]: para todo ε > 0, algoritmo determinístico que conta as atribuições de uma 3-CNF de n variáveis, qualquer número de cláusulas, em O(2^{εn}). **Sem taxa explícita:** a taxa explícita é a do Teorema 1.
- **Corolário 5** [LIDO — §7, p. 20–21]: s_k = 0 para todo k ≥ 3; logo "both ETH and SETH are false". Isto confirma a parte "refutação de SETH" que a OP-962 relatou por fonte secundária.
- **Corolário 6** [LIDO — §7, p. 21]: para todo k ≥ 3 e δ > 0, contagem de atribuições de k-CNF em O(2^{δn}).
- **Corolário 7** [LIDO — §7, p. 21–22, enunciado e prova lidos no texto e conferidos na imagem da p. 21]: *para todo δ > 0 e k ≥ 3, existem algoritmos determinísticos que, dado um grafo com n vértices (qualquer número de arestas) e um inteiro s, computam em O(2^{δn}) o número de conjuntos independentes de tamanho s e, igualmente, de cliques, coberturas de vértices e conjuntos dominantes de tamanho s e de colorações próprias com k cores; em particular decidem Independent Set, Clique, Vertex Cover, Dominating Set e k-Coloring.*
  - **Redução declarada (contagem):** `x_v` diz se v ∈ S; um circuito de O(n) portas de duas entradas testa |S| = s (citando IPZ01, prova do Teorema 5); uma variável por porta e cláusulas de ≤ 3 literais dão uma 3-CNF Γ com O(n) variáveis e O(n) cláusulas, cujas atribuições satisfatórias estão em bijeção com os S de tamanho s; acrescenta-se a cláusula {¬x_u, ¬x_v} por aresta; o Corolário 6 conta. "As cliques de tamanho s são os conjuntos independentes de tamanho s do grafo complementar." Para Dominating Set o paper dá argumento próprio (encurtamento de cláusulas à Calabro–Impagliazzo–Paturi, §3 daquele artigo).
  - **Redução declarada (decisão):** "for deciding Independent Set, Clique, Vertex Cover and k-Coloring, the corollary follows from prior work": reduções subexponenciais a 3-SAT de IPZ01 (Teoremas 3 a 5, p. 525–526) e Flum–Grohe (FG04, Corolário 7.1) [LIDO — prova do Cor. 7, p. 21]. O paper **não reproduz** essa redução; cita-a.
  - **Expoente declarado:** 2^{δn} para todo δ > 0, derivado do Teorema 2 (sem taxa explícita). **O Corolário 7 não enuncia 2^{O(v log log v/√(log v))}** para Clique. Uma taxa explícita decorreria de aplicar o Teorema 1 (k = 3) à Γ de O(n) variáveis; isso é **derivação minha, não enunciado do paper, e não foi verificada**.
- **Introdução** [LIDO — §1, p. 2]: "Independent Set, Clique, Vertex Cover and Dominating Set on graphs with n vertices can be solved in time O(2^{δn}) for every δ > 0 (see Corollary 7 for Dominating Set; the other improvements follow from prior work [IPZ01, FG04])".
- **Teoria da complexidade além disso** [LIDO — §1, p. 3]: "k-Clique has no algorithm running in time f(k) n^{o(k)} [CHKX06, LMS11]" é dado como consequência de ETH ("Unless ETH fails"), sem tratar do que ocorre com ela se ETH é falsa. O paper **não** enuncia algoritmo n^{o(k)} para k-Clique (ver ausência, §3).
- **Apêndice E** [LIDO — p. 40–44]: o Lean enuncia duas coisas, `ETHIsFalse` (s₃ = 0, em máquinas de Turing multipilha do Mathlib) e `MainTheorem` (Teorema 1, contagem de k-CNF). O Corolário 7 **não** está entre os dois enunciados Lean (as definições `Clique`/grafo não aparecem em `MainResults.lean`, ver §3). O Apêndice declara: provas em Lean 4 v4.33.1 sobre Mathlib; só os três axiomas padrão; aceitas pelo kernel do Lean, por `leanchecker` e, via Comparator, por `nanoda`; "no person is known to have checked" o desenvolvimento Lean, escrito por modelos de IA e revisado por outras instâncias dos mesmos modelos; "its constant is not explicit"; e que a comparação entre prova Lean e prova impressa foi feita por modelos de IA, e que "the strictest of them count it as a different proof of the same statement" [LIDO — p. 40, 44]. Isto é **relato do paper**, não verificação deste projeto.
- **Cobertura de k > 3 no Lean (medida descritiva, não gatilho):** `MainTheorem` tem `∀ (k n : ℕ) … 1 ≤ k → IsKCNF k φ → 2 ≤ φ.length → 4 ≤ n → AllOccur φ → …` [LIDO — `MainResults.lean`, linhas 177–180, `grep -n "def MainTheorem" -A4`]. Cobre todo k ≥ 1, não só k = 3, com constante C única independente de k.

## 3. Ausências (afirmações negativas, com instrumento)

Motor: `research/ferramentas/busca-literal.js buscar` (ripgrep 14.1.1 embutido no harness; `-i` e `-F` nunca combinados; o motor é o "rg-harness", rota que o próprio instrumento declara frágil). Denominador: 1 arquivo (`paper-extraido.md`, 49 páginas) para o paper; 3 arquivos (`README.md`, `MainResults.lean`, `NOTICE`) para o resto; 0 ilegíveis nas duas varreduras (`arquivos_ilegiveis` vazio). Controles positivos: zero-hit só vale com controle e o instrumento os impõe (`CONTROLE_FALHOU` com termo inexistente, testado); controle usado: "Corollary 7" reencontrado no extrato. Para os três arquivos pequenos: "ETHIsFalse" 3 hits e "k-CNF" 4 hits na mesma varredura.

| consulta (literal, sensível a caixa salvo nota) | onde | resultado |
|---|---|---|
| "OpenAI" | paper | 2 linhas: a de §1 "Provenance" (p. 2) e a entrada bibliográfica (p. 25) |
| "OpenAI", "Clique", "clique", "Independent Set", "SETH" | README, MainResults.lean, NOTICE | **0 hits** nos três (controle: "ETHIsFalse"/"k-CNF" reencontrados) |
| "threshold circuit", "majority", "adder", "cardinality", "Hamming weight", "counting circuit", "binary search" | paper | **0 hits** (controle: "Corollary 7") |
| "threshold" | paper | 2 hits, ambos no Apêndice E (limiares de `n`/`m` do enunciado Lean e limiares de Calabro), **não** circuito de limiar |
| "Karp" | paper | 1 hit (referência bibliográfica); o paper não discute a NP-completude de Clique pelo nome do autor |

Leitura disto: o paper **não descreve um circuito de limiar nomeado como tal**; ele usa "a circuit with O(n) gates of two inputs [that] tests whether |S| = s" por citação de IPZ01. Esta ausência de vocabulário não afirma que a construção não exista: a construção está em IPZ01, **não lido**.

## 4. Comparação por afirmação com T-276 (RES-T-276, RC-T-276) e a Nota 2

Legenda de profundidade. T-276/378: lido texto extraído da 378 (Seções 1–2.5, Apêndice C; Seções 3–6 e A, B, D não lidos), literatura só por resumo. T-282/Anthropic: corpo lido nas páginas da §1.

| item de T-276 | o que o paper da Anthropic diz | relação |
|---|---|---|
| 378 Teorema 1.1: contagem de k-CNF em 2^{O(n log log n/√(log n))}, 2^{n/(log n)^{1/2+o(1)}} para m ≤ Dn [LIDO, T-276 §1] | Teorema 1: 2^{O(min{k² n log log n/√(log n), k m/√(log m)})}; para entrada esparsa, 2^{O(kn/√(log n))} [LIDO, §1 p. 1–2] | **confirma a forma do expoente** (a mesma família n·loglog n/√log n, esparso n/√log n) entre dois **enunciados**; os dois **não** foram comparados nas provas. Diferença de forma: o paper traz o fator k² explícito e `min` com a cota em m. |
| 378 sobre Clique, exaustivamente: duas frases de revisão e uma referência; nenhum teorema (T-276 §1) | Corolário 7 enuncia Clique, Independent Set, Vertex Cover, Dominating Set e k-Coloring em O(2^{δn}) para todo δ > 0, para decisão e contagem [LIDO — §7, p. 21–22] | **amplia, com separação**: (i) o que o Cor. 7 traz como argumento próprio do paper é a contagem (incluindo cliques de tamanho s) e Dominating Set; (ii) a **decisão** de Clique em O(2^{δn}) o próprio paper diz que "follow[s] from prior work [IPZ01, FG04]" [LIDO — §1, p. 2; prova do Cor. 7, p. 21], isto é, é 3-SAT subexponencial mais uma redução de 2001 citada e não reproduzida, não evidência nova sobre Clique. Não contradiz a leitura de T-276 sobre a 378 (que cobre só o que foi lido da 378). |
| 378 Cor. 1.3: contagem de conjuntos independentes e q-colorações em 2^{o(v)}; clique só pelo complemento, "não decide por si ω(G) ≥ t" (T-276 §2.3) | Cor. 7 conta **cliques de tamanho s** e decide Clique, com a redução circuito (O(n) portas, |S| = s) + Cor. 6 e o complemento | **amplia e responde parte da ressalva**: o paper trata o tamanho com o teste |S| = s (contagem de tamanho exato) e, para decisão, observa que subconjuntos de cliques são cliques [LIDO — Cor. 7, p. 21]; como "existe clique de tamanho ≥ t" sai disso é o que o enunciado diz, e não verifiquei a decisão além do enunciado. |
| Derivação própria de T-276 (hipótese): clique máximo em poly(v)·2^{O(v log log v/√(log v))} via circuito de limiar de O(v) portas, "fonte não lida" (T-276 §2.3) | Corolário 7: O(2^{δv}) para todo δ > 0; a contagem usa "a circuit with O(n) gates of two inputs" que testa |S| = s, citado de IPZ01 (prova do Teorema 5) [LIDO — p. 21]; o paper não usa vocabulário de limiar (0 hits, §3) e o teste |S| = s conta subconjuntos de tamanho exato, que não é o "limiar" ω(G) ≥ t de T-276 | **confirma a rota em linhas gerais** (complemento, circuito de contagem de O(n) portas, 3-CNF, #SAT) e o enunciado 2^{o(v)} **só por redução citada de 2001 no caso da decisão**; **não confirma a taxa explícita**: o Cor. 7 só dá "para todo δ > 0". A taxa explícita da derivação de T-276 continua derivação própria, agora compatível com o Teorema 1 aplicado a O(n) variáveis (derivação minha, não verificada). |
| Ressalva "subexponencial ≠ polinomial; ETH falsa não implica P = NP" (T-276 §3) | "our result does not bear on the P vs NP question directly" [LIDO — §1 p. 1]; o paper não afirma algoritmo polinomial para nenhum problema NP-difícil (Teoremas 1 e 2 e Cor. 5–7, lidos) | **confirma**. |
| T-276 §2.1: a cota f(k)·n^{o(k)} de k-Clique "perde a hipótese", sem algoritmo | o paper dá a cota como consequência de ETH (p. 3), sem tratar a falsidade; Cor. 7 é em n vértices, **não** em parâmetro k | **confirma a não-transferência**: nenhum teorema lido dá n^{o(k)} para k-Clique. Não afirmo a ausência no resto do paper além das consultas acima: "Clique" capitalizado em 7 linhas (`busca-literal.js`, p. 2, 3, 21, 22 e 23), que li: introdução, revisão de literatura, Cor. 7 e o procedimento `Clique(…)` do pseudocódigo do §8, que é o (K, λ)-clique de redes de tensores, não o problema de grafos. |
| T-276 §3: NP-completude de CLIQUE (Karp, não lido), logo algoritmo polinomial para clique máximo ⇔ P = NP | o paper diz (p. 1) que P vs NP está fora do alcance; "Karp" só como referência (1 hit) | **neutro**: nada a confirmar nem contradizer. |
| RC-T-276 achado 1 (atribuição de CHKX06: ETH vs colapso de W) | o paper atribui a cota "Unless ETH fails" a CHKX06 e LMS11 (§1, p. 3), sem ler o corpo deles | **não resolve**; é a mesma atribuição secundária que a 378 já fazia. CHKX06 continua **não lido**. |

**Nota 2** (`research/objetivos/OBJETIVOS.md`, Objetivo 7; bloco do dono não tocado). Dividida em suas três afirmações:

1. *"um algoritmo polinomial para o clique máximo implica P = NP"* (argumento de Karp, não lido): o paper não toca. **Inalterada.**
2. *"a 378 conta #k-SAT em tempo subexponencial; se estiver correta, a codificação padrão com circuito de limiar de O(v) portas daria clique máximo em 2^{o(v)}, subexponencial e não polinomial"*: o paper da Anthropic enuncia numerado (Cor. 7) Clique em O(2^{δv}) para todo δ > 0. Separação: a **decisão** de Clique o próprio paper diz que segue de trabalho anterior [IPZ01, FG04] [LIDO — §1, p. 2], e só a **contagem** (e Dominating Set) é argumento do paper. O circuito do paper é "a circuit with O(n) gates of two inputs" que testa |S| = s, citado de IPZ01 [LIDO — Cor. 7, prova, p. 21]; não é descrito como circuito de limiar e conta subconjuntos de tamanho exato, não o limiar ω(G) ≥ t. **O que isto muda:** nada além de apontar uma fonte (IPZ01) para um circuito de contagem de O(n) portas; **não** afirmo que o "circuito de limiar" da Nota 2 tenha virado enunciado de segunda fonte. **Não muda quatro coisas:** (a) a construção do circuito segue **não lida pelo projeto** (IPZ01 não aberto), então a dependência "circuito não lido" foi deslocada para "circuito citado e não lido", não removida; (b) a taxa explícita 2^{O(v log log v/√(log v))} não é enunciada para Clique; (c) o Lean da fonte não enuncia o Cor. 7 (só `ETHIsFalse` e `MainTheorem`; se `proof/PaperIndex.lean` tem contraparte, **não foi copiado nem lido**); (d) ambas as fontes (378 e este paper) seguem sem verificação deste projeto.
3. *"A 378 não contém algoritmo para clique"*: isto era afirmação sobre a **378**, e continua verdadeira no que T-276 leu. O paper da Anthropic, **outra fonte**, contém enunciado de Clique em 2^{o(v)}. A frase da Nota 2 não está errada; está incompleta frente à segunda fonte.

**Subexponencial não é polinomial.** O(2^{δv}) para todo δ > 0 e 2^{O(v log log v/√(log v))} são ambos subexponenciais e **ambos superpolinomiais**. O paper diz expressamente que isto não resolve P vs NP diretamente e que as melhorias valem só assintoticamente: pela própria estimativa do paper, o limite com m = 5n não melhora 2^n antes de n > 10^{10 000}, e o limite em n não melhora antes de n > 10^{10^8} [LIDO — §1, p. 2]. **O status do Objetivo 7 (algoritmo polinomial para clique máximo) não muda.**

## 5. Independência entre as fontes (relato, não conclusão)

O paper cita o texto da OpenAI e afirma: "Independently and concurrently, an internal model at OpenAI claims to have proven a similar result [Ope26]" [LIDO — §1 "Provenance", p. 2]; a entrada [Ope26] aponta para `github.com/openai/math/…/The-Exponential-Time-Hypothesis-is-False-October-25-2026/paper.pdf` (p. 25). Declara também "The core algorithm was found on October 16 by an internal Claude research model with 14M output tokens and no human input" [LIDO — p. 2]. O README e o NOTICE **não mencionam a OpenAI** (0 hits, §3). Sobre o método: o paper descreve tensor networks, posto, e soma assinada de redes (§2, p. 3–4, apenas o que a §1 diz); T-276 descreveu a 378 por polinômios de baixo grau, medidas lineares e interpolação (Seções 1–2). **As duas descrições usam palavras diferentes; as provas não foram comparadas por mim.** Esta tarefa **não afirma** que as duas fontes são independentes: "independente" aqui é declaração do paper de uma das partes, e este projeto não a verificou. Duas fontes que declaram o mesmo tipo de resultado **não são verificação** do resultado.

## 6. Critério de morte (pré-registrado em tarefa.md, sem reescrita)

"A tarefa FALHA se o corpo do paper, lido nas seções que enunciam consequências para problemas de grafo e no Apêndice E, NÃO enunciar a implicação para Clique (ou para Independent Set, Vertex Cover ou Dominating Set com a redução explícita para Clique) como teorema, corolário ou proposição numerada, com a redução e o expoente declarados."

**Medição: NÃO disparou.** O Corolário 7 (numerado, p. 21) enuncia Clique (e Independent Set, Vertex Cover, Dominating Set, k-Coloring) com expoente declarado O(2^{δn}) para todo δ > 0, e a prova declara a redução (decisão: por citação a IPZ01 Teoremas 3–5 e FG04; contagem: circuito |S| = s, Γ de O(n) variáveis, complemento). **Ressalvas que o critério não mede, mas que o leitor precisa:** a redução de decisão é citada e não reproduzida; o expoente é "para todo δ > 0", não taxa explícita; o Lean não enuncia o Cor. 7. Corpo do PDF legível, então nenhuma parte desta tarefa é vão de literatura por extração. Vãos de literatura efetivos: IPZ01 (corpo) e `proof/PaperIndex.lean` (não copiado), ambos registrados em `outbox/propostas.md`.

## 7. Anomalias e limites

- **Layout da extração:** o rótulo `[Ope26]` aparece na linha 1788 do texto extraído, junto à entrada Matsuo–Nagatomo, e o corpo da referência OpenAI na linha 1809; é efeito do `-layout` sobre bibliografia em colunas, não conferido na imagem da p. 25. Não afeta nenhuma conclusão.
- **`paper.pdf` tem data de criação 2026-10-26** (`pdfinfo`) e o README o descreve como "Research artifact. Not maintained and not accepting contributions" [LIDO — README]: o artefato pode mudar no `main`; a cópia é do commit fixado.
- **Autoria do paper:** o PDF declara autor "Claude (Anthropic)" e "Hexagon link to appear" [LIDO — README, paper]: não há revisão externa declarada nas partes lidas; a OP-962 relata revisão externa (Williams, Impagliazzo, Paturi) só por fonte secundária, que **não** foi conferida aqui.
- **Número de páginas:** 49 (`pdfinfo`); a contagem de formfeeds no extrato dá 50 por um formfeed final.
- **Sensibilidade a viés:** eu sou um modelo da mesma família citada como autor do paper; isto não afeta a leitura de um PDF, mas é dito.

## 8. A estrutura abstrata deste resultado se aplica a outra frente?

**Sim, limitado.** Estrutura: "um corolário numerado de uma fonte externa converte uma hipótese de derivação própria em enunciado citado, sem verificar nada: a dependência se desloca de 'não lido por mim' para 'citado e não lido'". Frentes candidatas: qualquer nota do projeto que dependa de um sublema "não lido" e passe a ter fonte secundária (as Notas 1 e 2 de OBJETIVOS.md; o sublema IPZ01 desta). Custo de testar: baixo (abrir o corpo de IPZ01, Teoremas 3–5). Risco de falsa analogia: alto — citação não é verificação, e dois documentos gerados por modelos de IA que concordam não são duas verificações.

## 9. Como regenerar

`curl -sL https://raw.githubusercontent.com/anthropics/formal-math/16a5ce41304fcdaea4e0be7c132e1c361dc26da5/eth/<arquivo>` para `README.md`, `MainResults.lean`, `LICENSE`, `NOTICE`, `paper.pdf` (`sha256sum` confere os valores dos sidecars); `pdftotext -layout -enc UTF-8 paper.pdf paper8.txt` (sha256 `f368ff43…d9f0`); `pdftoppm -r 110 -f 21 -l 22 -png paper.pdf pg`; `node research/ferramentas/busca-literal.js buscar --termo "Corollary 7" --arquivo research/tarefas/T-282/fontes-externas/paper-extraido.md` (linhas do arquivo = linhas de `paper8.txt` + 14 de cabeçalho).

## 10. Propostas

Ver `propostas.md` (nota datada proposta para `OBJETIVOS.md`, tarefa de leitura de IPZ01, oportunidade de registro sobre `PaperIndex.lean`).
