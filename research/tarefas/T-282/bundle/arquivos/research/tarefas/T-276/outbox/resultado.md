---
id: RES-T-276
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-276
ator: cientifico-T276-s1
bundle_id: bundle:e6875ae7-128f-4c9a-a07e-a6bf6bc194d2
criado_em: 2026-10-27
atualizado_em: 2026-10-28
---

# RES-T-276 — A família 378 (ETH falsa) contra o Objetivo 7 (algoritmo polinomial para clique máximo)

**Estado: critério de morte DISPARADO (nenhuma consequência específica para clique máximo além do que decorre de "ETH falsa" em geral, e nenhuma linha do projeto muda de leitura); o fechamento coerente é `falhou --por-criterio-de-morte`, como registro.** Rigor R1 (leitura + uma derivação própria não verificada). Isto não é hipótese provada nem avanço. Tudo que depende da 378 é condicional à correção do manuscrito, que este projeto não julgou: o catálogo Lean do release declara `review: status: unchecked` e escopo "Partial progress." [LIDO — extrato de lean/formalization.yaml, seção B do excerto do bundle]; o Lean não foi compilado aqui; o grupo externo (Impagliazzo/Paturi/Williams) não foi consultado por este ator.

## 1. O que a 378 diz, com profundidade de leitura

Fonte: `preprints/The-Exponential-Time-Hypothesis-is-False-October-25-2026/paper.pdf`, commit 7ef5c0cc5ca4b0e072b7a050fca09ab24bc6fa3a, baixado por `curl` em tmpdir vazio (887884 B, `wc -c`), 67 páginas (`pdfinfo`), nada executado. sha256 do PDF `5b1612dc2eebb2cad5b4cbe62d1fed2982f01ab1908c26f70010a651487e8123`; do texto extraído (`pdftotext -layout -enc UTF-8`, Xpdf/Poppler 4.00; 261116 B por `wc -c`; 4834 linhas por `wc -l`) `e7e673b570e2c0d12c10a560300997acb756bcb8e0bdd959c7d30f30f27af57c`, igual ao registrado por T-270.

**Profundidade lida (texto extraído, não o PDF visual):** resumo, Seção 1 inteira (Teorema 1.1, Corolários 1.2–1.4, 1.1.1–1.1.6, 1.2), Seção 2 até a recuperação por coeficientes de Taylor (2.1–2.5, parcial), Apêndice C.1 e C.2 inteiros, início do Apêndice D, parte das referências. **NÃO LIDO:** Seções 3–6, Apêndices A, B e o resto de D (as provas). Qualquer afirmação abaixo sobre "o que a prova usa" vale só para as Seções 1–2 lidas.

- **Teorema 1.1** [LIDO — §1, excerto]: para k fixo ≥ 2, algoritmo determinístico que conta as atribuições satisfatórias (#F) de uma k-CNF com n ≥ 20 variáveis declaradas e m cláusulas em tempo (n+m)^{O_k(1)} · 2^{O_k(n log log n / √(log n))} e espaço (n+m)^{O_k(1)}; para m ≤ Dn, (n+m)^{O_{k,D}(1)} · 2^{O_{k,D}(n/√(log n))}. O texto extraído perde o sinal de raiz; a leitura √(log n) vem de [LIDO — fontes-t270/openai-math/lean-docs/378.md]. O resumo escreve o expoente como n/(log n)^{1/2+o(1)}. A Seção 6.4 dá o expoente mais fraco O_k(n (log log n)²/√(log n)); é esse o que o Lean declara provar (378.md), e o expoente mais agudo do manuscrito de 25/out não está no escopo Lean declarado.
- **Natureza do resultado:** **expoente subexponencial**, 2^{n/(log n)^{1/2+o(1)}}, não polinomial. [LIDO — resumo e Teorema 1.1]
- **Corolário 1.3** [LIDO — §1, prova no excerto]: contar conjuntos independentes e q-colorações próprias (q fixo) em 2^{o(v)}; emparelhamentos perfeitos em 2^{o(v+e)}. A prova codifica conjunto independente como 2-CNF com uma variável por vértice (cláusula (¬x_u ∨ ¬x_w) por aresta).
- **Corolários 1.2 e 1.4, C.1, C.2** [LIDO]: Max-k-SAT aproximado (randomizado), cota inferior de circuito para E^NP (c·n log n, infinitamente muitos n), E^NP sem circuitos de tamanho linear, inversão de mapas de localidade constante. Nenhum trata clique.
- **O que a 378 diz sobre clique, exaustivamente.** `grep -c -E "Clique"` no texto extraído devolveu 4; `grep -n -E "Clique|Karp"` aponta as linhas 247, 249, 295 e 4657. Motor: GNU grep 3.0 (`grep --version`), sem `-i` nem `-F`. São: (i) Gap-ETH exclui aproximação parametrizada de razão o(OPT) para Clique, citando [CCK+20, Cor. 5.3 e 5.6] [LIDO — §1.1.1, uma frase]; (ii) "ETH-based reductions yielded lower bounds for the dependence on solution size in Clique [CHKX06]" [LIDO — §1.1.3, uma frase]; (iii) a referência bibliográfica. **Controles positivos da mesma varredura, mesmo arquivo:** "Subexponential|subexponential" 6 linhas, "Independent Set|independent set" 4, "Max-k-SAT" 2 (`grep -c -E`) — o instrumento lia o texto. **Zero** linhas para "Karp", "P = NP|P=NP" e "k-Clique|k-clique". Denominador: um arquivo (o PDF de 67 páginas extraído), legível; `busca-literal.js` recusou o caminho fora do repositório (`CAMINHO_INVALIDO`) e por isso usei `grep -E` com controles; não há varredura de outras fontes.
- **A própria 378 limita o alcance** [LIDO — §1, depois do Cor. 1.2]: limites da forma 2^{o(n)} não se transferem por reduções polinomiais gerais, logo o resultado "não implica que problemas NP gerais admitam tempo subexponencial". E [LIDO — §1.1.3]: para obter algoritmo mais rápido para um problema-alvo é preciso uma redução desse problema para SAT de largura fixa que controle o número de variáveis; o exemplo dado é Set Splitting com conjuntos de tamanho ≤ k. A 378 nota ainda que o teorema vale para largura k fixa, enquanto a hipótese de CNF-SAT irrestrito deixa a largura crescer [LIDO — §1.1.3].
- **A 378 não afirma P = NP, nem algoritmo polinomial para qualquer problema NP-difícil, nem algoritmo para clique** — afirmação sobre o texto lido (Seções 1, 2.1–2.5, C); as contagens zero acima cobrem o texto integral só para os termos listados. Seções 3–6 e Apêndices não lidos.

## 2. (a) O que ETH falsa muda e não muda para clique

Literatura (profundidade em `research/tarefas/T-276/fontes-externas/literatura-complexidade.md`, congelado no bundle): CHKX06 [LIDO — abstract via buscador; corpo NÃO LIDO], IPZ01 [LIDO — abstract via buscador; corpo NÃO LIDO], Karp 1972 [NÃO LIDO], Cook 1971 [referência na 378; corpo NÃO LIDO].

1. **Cota condicional k-Clique, f(k)·n^{o(k)}.** Chen, Huang, Kanj, Xia, J. Comput. Syst. Sci. 72(8), 2006, 1346–1367 [relato: WebSearch e referência da 378]: o resumo, como devolvido pelo buscador, diz que Clique não é resolvível em f(k)·n^{o(k)} para nenhuma f "a menos que ocorra um colapso" em complexidade parametrizada, e o buscador o descreveu como colapso na hierarquia W — **atribuição NÃO CONFIRMADA e divergente**: as fontes secundárias (Wikipedia, verbete sobre a Exponential time hypothesis; abstract arXiv 2404.08870; segundo RC-T-276 achado 1) dão a cota sob ETH (M[1] ≠ FPT), e ETH falsa dá FPT = M[1], não colapso de W; corpo de CHKX06 NÃO LIDO; a 378 atribui a esse artigo a cota "baseada em ETH". **O que muda:** se a 378 estiver correta, ETH é falsa e essa cota perde a hipótese que a sustentava (a implicação "ETH ⇒ nenhum f(k)n^{o(k)}" fica vazia, não falsa). **O que não muda:** isso **remove um obstáculo condicional, não produz algoritmo**; "perdeu a hipótese" não é "o limite é falso". Nas partes lidas da 378 não há algoritmo n^{o(k)} para k-Clique. A hipótese exata de CHKX06 (ETH/M[1] ≠ FPT ou colapso em W) **não foi lida no corpo**; a 378 e as fontes secundárias dão ETH. Não afirmo que a cota caia por inteiro. [NÃO LIDO — corpo de CHKX06]. (Fundo, não lido: M[1] = FPT equivale a ETH falsa e M[1] ⊆ W[1]; se for assim, W[1] ≠ FPT não é atingida por ETH falsa. Hipótese a verificar.)
2. **Cota condicional clique máximo exato, 2^{o(n)}.** Impagliazzo, Paturi, Zane, J. Comput. Syst. Sci. 63(4), 2001, 512–530 [relato: WebSearch]: o resumo diz que Clique, Independent Set e Vertex Cover são SERF-completos para SNP, i.e. a complexidade subexponencial deles é equivalente à de k-SAT [LIDO — abstract via buscador; corpo NÃO LIDO]. **O que muda:** a cota "clique máximo exato precisa de 2^{Ω(n)}" perde sua hipótese. **O que não muda:** 2^{o(n)} é **subexponencial, não polinomial**.
3. **Derivação própria (HIPÓTESE, não fato da 378, não verificada por revisor):** a 378 mais a codificação padrão dariam clique máximo exato em poly(v)·2^{O(v log log v/√(log v))}. "Existe clique de tamanho ≥ t em G (v vértices)" vira CNF de largura ≤ 3 com O(v) variáveis: uma por vértice, cláusula (¬x_u ∨ ¬x_w) por não-aresta, circuito de contagem de O(v) portas até o limiar t, e a redução circuito → 3-CNF que a própria 378 usa em Cor. 1.2 e 1.3 [LIDO]. Aplica-se o Teorema 1.1 no caso geral (m = Θ(v²), não densidade fixa). **Subexponencial, não polinomial.** Esta derivação é **CONDICIONAL** (i) à correção da 378 e (ii) a um circuito de limiar com O(v) portas (árvore de somadores); um contador sequencial daria O(v·t) variáveis e quebraria a derivação. Fonte do circuito: não lida [NÃO LIDO]. A prova do Cor. 1.2 da 378 usa circuito → 3-CNF com O(n) variáveis (Bar23, Lemas 15.9–15.10) e busca binária sobre o limiar, e o Teorema 1.1 aceita m arbitrário [LIDO — §1]. **Contagem de cliques:** decorre do texto literal do Cor. 1.3 (contagem de conjuntos independentes em 2^{o(v)}) pelo complemento — conjuntos independentes de G são cliques do complemento [LIDO — PDF p.2, Cor. 1.3]; isso conta cliques de todos os tamanhos, não decide por si ω(G) ≥ t. O que a 378 diz **explicitamente** é só contagem de conjuntos independentes (Cor. 1.3), que sozinha não decide α(G) ≥ t.

## 3. (b) Algoritmo polinomial para clique máximo e P vs NP

- O problema de decisão CLIQUE é NP-completo: Karp 1972, *Reducibility among Combinatorial Problems*, in Complexity of Computer Computations, Plenum, pp. 85–103 [NÃO LIDO; citada de memória; a 378 não a cita (`grep -c -E "Karp"` = 0)]. Fonte secundária da NP-completude de CLIQUE: Wikipedia, verbete "Clique problem" [citada como fonte secundária; página consultada pelo revisor crítico, RC-T-276 achado 4; não relida por este ator]. SAT NP-completo: Cook 1971, STOC, pp. 151–158 [referência na 378].
- **Relação lógica (argumento, não experimento):** se o clique máximo tem algoritmo polinomial, CLIQUE (comparar com t) está em P e, pela NP-completude, P = NP. Reciprocamente, P = NP daria algoritmo polinomial para clique máximo (a busca por auto-redução padrão). O dono diz que o objetivo "não é diretamente P vs NP"; vale como foco de método, não como lógica: qualquer algoritmo polinomial correto para clique máximo resolve P vs NP. [juízo, a partir de Karp, NÃO LIDO]
- **Distinções obrigatórias:** subexponencial ≠ polinomial (2^{n/√(log n)} não é poly(n)); "ETH falsa" **não implica** P = NP (a própria 378 diz que não transfere subexponencial a NP geral); a perda das cotas condicionais **remove um obstáculo**, **não fornece algoritmo** para clique.
- A 378, se correta, não afeta P ≠ NP: nenhuma cota inferior incondicional para NP; Cor. 1.4 e C.1 dão cota de circuito para E^NP, não para NP [LIDO].

## 4. (c) O método do Teorema 1.1 transfere para clique?

Resposta fundamentada na parte lida (Seções 1–2.5, C):

- **Não diretamente.** O método conta atribuições de k-CNF de largura k fixa, com ocorrências limitadas (esparsificação e cópia de variáveis, §2), via polinômios de baixo grau, partição em r grupos, medidas lineares compartilhadas e interpolação de Hermite/Taylor [LIDO — §2.1–2.5]. Clique entra por **redução** a k-CNF, e a 378 diz [LIDO] que a redução tem de controlar o número de variáveis e manter largura fixa.
- **Dois regimes:**
  - *Clique máximo, parâmetro v:* a redução de §2(3) usa O(v) variáveis e largura ≤ 3 (hipótese minha); o resultado, condicional à 378 e a um circuito de limiar de O(v) portas (fonte não lida), é 2^{o(v)}: subexponencial, não polinomial.
  - *k-Clique, parâmetro k:* a codificação natural usa k⌈log₂ n⌉ variáveis (cada vaga em binário) e **cláusulas de largura crescente** ≈ 2 log₂ n. O Teorema 1.1 exige largura fixa, e a 378 aponta (§1.1.3) que largura crescente fica de fora. Reduzir a largura a 3 introduz variáveis auxiliares na ordem do número de cláusulas (≈ n² por par de vagas), destruindo o controle do número de variáveis. **Não há transferência imediata para n^{o(k)}** (derivação própria, não verificada; [juízo]).
- O método é dedicado a #SAT/contagem exata; nas partes lidas não há mecanismo que explore estrutura de clique (nem de grafos de Paley). Leitura de §1–2, não das Seções 3–6.

## 5. (d) O que isto significa para as linhas do projeto ligadas ao Objetivo 7

Profundidade: `PSQ-c-021` (enunciado, pilares e consequências), `PSQ-complexidade-np-bacias-crt-resumo` (tabela de resultados e notas datadas), `CES-resultados-np-cm-transition` (início), `.tex` do 09 (resumo). Não li provas nem código. Nada abaixo muda estado epistêmico; é leitura de enunciado.

- **C-021 / PSQ-c-021-isomorfismo-crivo-clique** [LIDO]: afirma "curvatura = 1 ⇒ polinomial; curvatura > 1 ⇒ NP-difícil", classificada em proposta pendente como `observacao / apoiado / R0 / argumento_teorico`. **A 378 não toca**: nada diz sobre curvatura, e a NP-dificuldade de CLIQUE (Karp, NÃO LIDO) não depende de ETH. Consequência para o Objetivo 7: nenhuma. **Divergência registrada (RC-T-276 achado 5):** `REGISTRY.md` l.117 lista C-021 com ✅ e "4 pilares", enquanto o PSQ o classifica, em proposta pendente, como `observacao / apoiado / R0` (rigor R0, sem confirmação); a 378 não resolve essa divergência de estado, que é do projeto.
- **PSQ-complexidade-np-bacias-crt-resumo ("muralha NP")** [LIDO]: K_crit ≈ 0,43·π(B)² é ajuste em faixa finita (nota T-227: não validado analiticamente); o problema é cobertura/Jacobsthal por CRT resolvido por CP-SAT/annealing, **não clique**; a transição K=257 SAT / K=258 timeout não é cota exponencial no sentido de ETH. A 378 não se aplica.
- **CES-resultados-np-cm-transition** [LIDO — tabelas iniciais]: transição SAT→UNSAT na divisibilidade de #E(F_p) por k primos (Lei do Ressonador); saturação aritmética, não clique nem dureza exponencial. A 378 não toca.
- **Escada de Paley (artigos/09_paley_clique_ramsey)** [LIDO — resumo do .tex]: fórmulas fechadas para c_k(P_p), k ≤ 5, e uma "arithmetic complexity staircase": contagem exata de cliques numa família fixa, não algoritmo geral para clique máximo. A 378, sobre k-CNF genérico, não interage.
- **T-275 (ten-proofs item 9, Ramsey multicolor de triângulos):** tarefa paralela, citada sem leitura de conteúdo; relevante a Paley/Ramsey e não duplicada.
- **Resultado do mapeamento:** nenhuma das quatro linhas muda de leitura por causa da 378. A relação delas com o Objetivo 7 continua de motivação e hipótese; nenhuma é algoritmo polinomial para clique máximo.

## 6. Critério de morte (pré-registrado em tarefa.md, sem reescrita)

"Morre se, lido o corpo da 378 (Teorema 1.1, corolários e seção de consequências), não houver nenhuma consequência para o problema do clique máximo além do que já decorre de 'ETH falsa' em geral, e nenhuma linha do projeto ligada ao Objetivo 7 mudar de leitura."

**Medição:** (i) a 378 só menciona Clique em duas frases de revisão de literatura (linhas 247–250 e 295 por `grep -n -E`) mais uma entrada bibliográfica (linha 4657); Cor. 1.3 trata contagem de conjuntos independentes; a consequência para clique máximo exato (2^{o(v)}) decorre de ETH falsa em geral (IPZ01 [abstract]) e da codificação padrão; (ii) nenhuma das quatro linhas muda de leitura. **Disparado.** Restrição: vale para as Seções 1–2 e C lidas; Seções 3–6 e Apêndices A, B, D não lidos, e CHKX06/IPZ01/Karp sem corpo lido. Fechar a negativa com mais profundidade exige ler esses corpos.

## 7. Anomalias e limites

- O expoente do **Lean** (n (log log n)²/√(log n)) é mais fraco que o do manuscrito de 25/out; ambos são 2^{o(n)}; a discrepância não muda a conclusão. [LIDO — 378.md vs Teorema 1.1]
- O manifesto de montagem cita, na exclusão do PDF integral, um "sidecar do excerto" que depois foi substituído por `378-excerto-t276.md` (cujo cabeçalho traz o mesmo sha256 do texto integral). O bundle foi congelado com essa frase.
- As fontes de literatura vieram de um buscador (resumos produzidos por modelo), não do PDF; ScienceDirect devolveu 403 e o PDF da UCSD ECONNREFUSED.
- A conexão caiu uma vez durante a sessão; estado conferido (montando_contexto, sem lease de claim) antes de retomar; `tarefas.js` não falhou de modo estranho e nada de T-273 foi tocado.

## 8. A estrutura abstrata deste resultado se aplica a outra frente?

**Sim, limitado.** Estrutura: "uma cota inferior condicional perde a hipótese; o que sobra é ausência de suporte, não existência de algoritmo". Frentes candidatas: qualquer afirmação do projeto da forma "X é difícil porque ETH/SETH" (T-270 varreu 7 raízes e não achou dependência). Custo de testar: baixo (releitura por afirmação). Risco de falsa analogia: alto — remover hipótese não prova o contrário.

## 9. Como regenerar

`curl -sSfL -o paper.pdf https://raw.githubusercontent.com/openai/math/7ef5c0cc5ca4b0e072b7a050fca09ab24bc6fa3a/preprints/The-Exponential-Time-Hypothesis-is-False-October-25-2026/paper.pdf` em diretório vazio; `pdftotext -layout -enc UTF-8 paper.pdf paper8.txt`; `sha256sum paper8.txt` deve dar `e7e673b5…f57c`; `grep -c -E "Clique" paper8.txt` dá 4; `grep -n -E "Clique|Karp" paper8.txt`; `wc -l < paper8.txt` dá 4834. Excerto: `node research/tarefas/T-270/fontes-externas/scripts/excerto-trechos.js paper8.txt 1-13 72-95 108-114 136-182 237-250 283-326 413-416 3624-3640 3707-3722 4655-4664`.

## 10. Propostas

Ver `propostas.md`.
