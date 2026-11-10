---
id: OP-972
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: research/labs/clique-maximo-espacos/fita-pascal-remocao-2026-11-09.md §9d
destino: lab
papel_alvo: agente-cientifico
criado_em: 2026-11-09
atualizado_em: 2026-11-09
---

# OP-972 — Mapeamento da volta: o que o polinômio de cliques (e I8/I9) diz sobre o grafo; precedência da fórmula P^(k)/k! = soma sobre k-cliques de P(N(T))

## Oportunidade

Hipótese do Guilherme: a volta do dicionário (do polinômio para o grafo) tem estrutura mapeável. Em concreto: as fatorações do polinômio de cliques que não vêm de complemento desconexo (4244 até n=8, §9a) e os grafos com garra no complemento com só raízes reais (8124 de 11883, §9a) caem em poucas famílias descritíveis. Falseável: se as famílias forem tantas quanto os casos, não há mapa.

## Por que vale

A volta é problema aberto publicado: "independence equivalent/unique" (arXiv:1810.05317) e raízes reais além de sem-garra (aberto, resumo de busca). Os dados até n=8 já existem no lab (polinomio-dicionario.js). Também fica pendente a precedência da fórmula P^(k)/k! = Σ_{k-cliques T} P(N(T)) para todo k: arXiv:2205.08133 [LIDO — §4–5] só tem k=3 com G conexo e sem K5 e diz não haver fórmula para derivadas altas.

## Custo estimado

Baixo para listar e classificar até n=8 (minutos). Médio para a precedência: Hoede-Li 1994 e a literatura de Taylor do polinômio multivariado não foram lidos pelo corpo.

## Critério de morte

(a) A fórmula de todo k achada publicada em fonte lida pelo corpo: a parte de precedência morre como novidade. (b) As fatorações acidentais e as raízes reais com garra não se agrupam em famílias com descrição menor que a lista: a parte do mapa morre.

## Busca de duplicata

6 buscas web em 2026-11-09 (§9d da nota de origem). Encontrado: derivadas 1 e 2 (Hoede-Li 1994; arXiv:2205.08133), P(-1) (arXiv:1706.00863), irredutível ⇔ conexo no multivariado (Scott-Sokal cond-mat/0309352, Prop. 2.30, só resumo), Chudnovsky-Seymour. Não encontrado: fórmula de todo k; classificação das fatorações acidentais. Relacionada: OP-971 (precedência de I8/I9).

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## Andamento (2026-11-09, arquiteto, em chat)

Primeira rodada no §6 de [[research/labs/clique-maximo-espacos/polinomio-de-cliques-consolidado-2026-11-09.md]],
com `experimentos/polinomio-volta.js`, sobre todas as classes até n=8.

- **Parte "fatorações acidentais": a hipótese de poucas famílias vira uma família só, com prova de duas linhas.**
  - Fatorar em P(A)·P(B) equivale a ter o mesmo polinômio que o join A∨B.
  - Conferido: 337 classes de polinômio contêm um join e guardam os 4244 grafos não-join.
  - O problema passa a ser o de equivalência, que é aberto na literatura.
- **Parte raízes reais:**
  - 69% dos 8124 grafos com garra e só raízes reais têm ω = 3.
  - A desigualdade em (n, m, t) ainda não foi formulada.
- **Mapa de propriedades:**
  - I1 só recupera o que está nos seus coeficientes.
  - I7 recupera graus, α, conexo, cordal e join até n=8.
  - I7 falha em bipartido (n=8) e em χ, diâmetro e garra no complemento (n=7).
- **Precedência da fórmula de todo k:** continua aberta.
- **2026-11-09, pedido "provar conexo pelo I7": REFUTADO.**
  - `experimentos/i7-conexo.c`, exaustivo, achou 1 par em n=9 e 1 par em n=10 (conexo × desconexo com I7 igual); 0 pares até n=8.
  - Conferido por força bruta em `experimentos/i7-conexo-confere.js`.
  - O par de n=9 também derruba "I7 decide cordal".
  - Detalhes no §6e do consolidado.
- **2026-11-09, pedido "gêmeos de um join": primeira rodada.**
  - `experimentos/gemeos-join.js`, exaustivo até n=9, na visão do complemento (I = polinômio de independência).
  - O fator (1+x) (parceiro com vértice solto) responde por 90%, 86%, 79%, 72% dos gêmeos em n=6..9.
  - Quase todo H conexo com I(H;−1)=0 é gêmeo: falham só 1, 5, 76 (n=7, 8, 9).
  - Lema da folha, provado e conferido sem falha: explica 48% (n=8) e 39% (n=9) dos gêmeos K1 ∪ Y.
  - Detalhes no §6f do consolidado.
- **2026-11-09, pedido "lema da aresta (1+2x)": dois lemas provados, cobertura pequena.**
  - Lema do pendente (generaliza a folha; triângulo pendurado dá 1+2x) e lema do caminho pendurado.
  - `experimentos/gemeos-pendente.js`: identidade conferida sem falha até n=9; explicam 1999 de 25872 gêmeos (1+2x) em n=9.
  - O C6 é gêmeo de K2 ∪ (K4 − aresta) e fica fora dos dois. Detalhes no §6g do consolidado.
- **2026-11-09, pedido "família dos ciclos": família infinita provada.**
  - I(P_{2m}) = I(P_{m−1})·I(C_{m+1}): todo caminho par é gêmeo de um join (prova pelas raízes).
  - 1+2x divide I(C_n) ⟺ n ≡ 2 mod 4; 1+x nunca divide I(C_n).
  - `experimentos/gemeos-ciclos.js`: fórmulas conferidas até 40, fatorações em caminhos e ciclos até 30, parceiros exaustivos até 9 (ciclos: só C6 e C9).
  - Detalhes no §6h do consolidado.
- **2026-11-09, busca de precedência da família dos ciclos: JÁ CONHECIDA.**
  - P_{2n} ~ P_{n−1} ∪ C_{n+1}: Zhang (2012), Chism (2009); Prop. 2.3 de Beaton–Brown–Cameron, arXiv:1810.05317.
  - Classes de caminhos e ciclos resolvidas: Beaton–Brown–Cameron (2019) e Ng, arXiv:2105.01592 (ciclos com parceiro desconexo: só C6, C9, C15).
  - Sobra como possivelmente nosso só o critério 1+2x | I(C_n) ⟺ n ≡ 2 mod 4, de pouco valor. Precedência dos lemas de folha/pendente não buscada.
  - Marcadores de leitura no §6h do consolidado.
- **2026-11-09, precedência dos lemas da folha/pendente: em aberto.**
  - Levit–Mandrescu, arXiv:0904.4819, Lema 2.1: duas folhas a distância 3 ⇒ I(G;−1)=0, mesma técnica, caso particular, sem o grafo Y.
  - Zhang 2012 (Appl. Math. Lett. 25, "A way to construct independence equivalent graphs") não lido: ScienceDirect 403. É o vão que decide a novidade.
- **2026-11-09, Zhang 2012 lido pelo corpo (PDF do Guilherme): vão fechado.**
  - Def. 3.1 / Teo. 3.2 (coindependence mates) é o princípio por trás dos lemas da folha, do pendente e do caminho pendurado; os lemas são receitas dentro dele. Novidade pequena.
  - Lema 2.5 = critério P|P do §6h; Lema 2.6 = P_{2m} ~ P_{m−1} ∪ C_{m+1}.
- **2026-11-09, "voltar ao I7": as duas perguntas do §6e respondidas.**
  - Floresta, cintura e nº de ciclos mais curtos são recuperáveis pelo I7 (provado; conferido em 288266 classes até n=9).
  - Família infinita de pares conexo × desconexo com o mesmo I7: lema de colagem (análogo dos comates de Zhang para o I7), com base de 9 vértices.
  - Scripts: `i7-floresta-cintura.js`, `i7-unicicos.js`, `i7-comates.js`. Detalhes no §6i do consolidado.
- **2026-11-09, "bipartido pelo I7": NÃO recuperável, família infinita de pares conexos.**
  - Pares exaustivos: 0 até n=7, 2 em n=8, 7 em n=9 (`i7-bipartido.js`).
  - Base de n=8 com comates (thetas 2-2-4 × 1-3-4 + folha) + lema de colagem do §6i: floresta colada por um vértice por árvore preserva bipartido × não-bipartido, ambos conexos (`i7-comates.js`). §6j do consolidado.
- **2026-11-09, "raízes reais ω=3": hipótese do §6d RESPONDIDA (rascunho, Razborov como caixa-preta).**
  - Exata: com ω=3, só raízes reais ⟺ 27t ≤ 9mn − 2n³ + 2(n² − 3m)^{3/2}. A raiz menor do discriminante em t é a cota de triângulos de Razborov, e todo grafo fica acima dela.
  - Suficiente e simples: m² ≥ 4nt. Zero não reais em 2663006 grafos com n=10, cobrindo 93,3% dos reais (`omega3-raizes.js <pasta> 10 9`). §6k do consolidado.
- **2026-11-09, "mesma coisa em ω=4": regra geral provada, ω=4 com conjectura aberta.**
  - Proposição G (todo ω): P real ⟺ as densidades de cliques de G são as de um k-partido completo inflado.
  - ω=4: 2250512 de 7269487 grafos não reais em n=10. m² ≥ 4nt e t² ≥ 4mq: zero não reais em 905942 (Conjectura C4); cada metade sozinha falha (`omega4-raizes.js <pasta> 10`). Falha sem direção única (`omega4-direcao.js`). §6l do consolidado.
- **2026-11-09, "provar o cúbico da C4": C4 provada fora de uma janela estreita.**
  - Caso 4m ≤ n²: provado e elementar (método de Kurtz + fato 4q < nt). Cobre 899429 de 905942 grafos C4 em n=10 (`omega4-c4-pecas.js <pasta> 10`).
  - Acima de 8n²/27: C4 vazia (Goodman e Razborov).
  - Janela n²/4 < m ≤ 8n²/27: reduzida a (★) q ≤ x·n·(t − T₋). É apertada, falha em grafos gerais (128 em n=10) e nunca falha sob C4 (`omega4-estrela.js`). Aberto. §6m do consolidado.
- **2026-11-09, "provar a (★)": a (★) não foi provada, mas a C4 foi provada por outra rota, condicional a Goldwurm–Santini (lido por resumo; OP-973).**
  - Prova: Lema A (duas raízes pequenas) + Goldwurm–Santini (a raiz de menor módulo é real) + λ ≥ n/4 > 2t/m. Mesma rota prova o Corolário 2 do §6k sem Razborov.
  - Conferido em todas as tuplas com ω=4 até n=10 (`omega4-c4-prova.js <pasta> 10`). §6n do consolidado.
  - Aberto: o análogo para todo ω (Kurtz sem j=1) e a (★) como pergunta própria.
- **2026-11-09, "generalizar para todo ω": Teorema Ck provado, condicional a Goldwurm–Santini (OP-973).**
  - Enunciado: ω=k ≥ 3 e c_j² ≥ 4c_{j−1}c_{j+1} para 2 ≤ j ≤ k−1 ⇒ raízes reais. É Kurtz sem a condição j=1.
  - Prova: Lema A geral (sinais alternados nos pontos de Kurtz) + GS + c_2 < n²/2.
  - Teste abstrato do Lema A geral sem falha (`omega-geral-lema-a.js 9 200000`). Em ω=5, 116 grafos aleatórios cumprem a hipótese, todos reais; em ω ≥ 6, nenhum (`omega-geral-aleatorio.js 20000`, gerador corrigido). §6o do consolidado.
- **2026-11-09, "ler o artigo de GS": a condição foi retirada.** Csikvári (CPC 22, 2013), lido por inteiro: a prova da C4 e do Ck usa só o Corolário 3.4 dele (β é raiz real de menor módulo). A Observação 3.3 aponta Fisher 1989 como provável precedente da borda T₋ do §6k. OP-973 encerrada. §6n do consolidado.
- **2026-11-09, "ler Fisher 1989": a metade de baixo do Teorema 1 (§6k) é de Fisher.** O resumo do próprio Fisher (CMS 1998) dá t ≥ (9mn − 2n³ − 2(n² − 3m)^{3/2})/27 para n²/4 ≤ m ≤ n²/3, que é exatamente T₋. O corpo de 1989 é pago e não foi lido; se Fisher já lê a cota como raiz do discriminante fica em aberto.
- 2026-11-09: T-284 levou C4 (§6n) e Ck (§6o) pela cadeia cientifico → critico → integrador. Parecer RC-T-284: sobreviveram à refutação, 2 achados menores aplicados; T-284 concluída. Nada promovido à superfície canônica.
- 2026-11-09: achado 1 do RC-T-284 resolvido. Proposição V (§6o): uniões disjuntas de cliques com N_s = M^{k−s}/8^{(k−s)(k−s−1)/2} cumprem Ck para todo k ≥ 3 (conferido em BigInt e Sturm de k=3 a 12 por `omega-geral-uniao-cliques.js`). Exemplos desconexos e enormes; exemplo conexo com ω ≥ 6 segue aberto.
- 2026-11-09: Proposição V′ (§6o): colando os blocos da Proposição V em árvore (ex.: moinho), o grafo fica conexo e ainda cumpre Ck para todo k ≥ 3; menor moinho achado com ω = 6 tem n = 480154 (`omega-geral-uniao-cliques.js 6 8 8 moinho`). Exemplo 2-conexo segue aberto.
- 2026-11-09: Proposição V″ (§6o): os blocos em anel dão grafo 2-conexo que cumpre Ck para todo k ≥ 3; em ω = 5, n = 1260 (`omega-geral-uniao-cliques.js 5 5 20 anel`). Defeito no script de força bruta (comparação de c_j, j ≥ 2, desligada na entrada 41) achado e corrigido. Aberto: 3-conexo.
- 2026-11-09: a (★) é FALSA sob C4. K_{19,19,3,1} (n=42) cumpre C4, está na janela e viola; 680 de 24785 4-partidos completos com n ≤ 150 violam (`omega4-estrela-multipartido.js 150`, sinal exato). Sob C4, (★) ⟺ x·n fica entre os dois maiores z. A C4 segue provada pelo §6n.
- 2026-11-10: T-285 levou as Proposições V, V′, V″ e a refutação da (★) pela cadeia cientifico → critico → integrador. RC-T-285: sobreviveram, 3 achados menores aplicados; T-285 concluída. Nada promovido à superfície canônica.
- **2026-11-10, "fechar a linha": a linha das raízes reais (§6d → §6o) está fechada. §6p do consolidado.**
  - Critério de morte (b), parte raízes reais: a hipótese do mapa sobreviveu em ω ≤ 3, e só em parte em ω ≥ 4. Em
    ω = 3 a regra é uma desigualdade em (n, m, t), exata dado t ≥ T₋ (Fisher 1989, corpo não lido); o §6k não tem
    parecer. Em ω ≥ 4 a regra exata é a Proposição G (pesos de um k-partido inflado, sem parecer), que não é menor
    que a lista; a forma direta, Ck, é só suficiente (C4 cobre 18,1% dos reais com ω = 4 e n = 10,
    `omega4-raizes.js`).
  - Para a volta: "só raízes reais" depende só das contagens de cliques; Ck não força forma (vale em desconexo,
    conexo e 2-conexo).
  - Para o clique máximo [juízo]: pouco; ω é o grau de P.
  - Segue aberto, sem rodada marcada: 3-conexo, violador da (★) fora dos 4-partidos (n = 11..41), corpo de Fisher
    1989, ω = 3 sem Razborov, precedências. Ainda abertas nesta OP: a precedência da fórmula de todo k e os gêmeos
    de um join.
