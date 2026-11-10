---
id: RC-T-284
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-284
ator: critico-T284-s1
severidade: menor
estado: resolvida
origem: T-284
criado_em: 2026-11-09T23:10:44-03:00
atualizado_em: 2026-11-09T23:14:11-03:00
---

# RC-T-284 — T-284 C4 e Ck sobrevivem a tentativa de refutacao; dois achados menores de rotulo e escopo

## Contrato e execução

Prometido: Teorema C4 (§6n) e Teorema Ck (§6o) do consolidado, com Lema A (§6m para k=4, §6o geral) e o Fato GS (Csikvári, Cor. 3.4). Critério de morte da tarefa: falha irreparável no Lema A geral ou no uso do Cor. 3.4. Medido: releitura passo a passo de ambas as provas contra o texto do consolidado (linhas 840-1080), leitura do PDF de Csikvári (`curl -sL http://real.mtak.hu/8016/1/independence_polynomial_uniqueV2.pdf`, `pdftotext -layout cs.pdf cs.txt`, `wc -l cs.txt` = 508 linhas; `[LIDO — texto completo]`, em especial §1, Lema 2.1, Lema 3.2, Cor. 3.4, Obs. 3.3 e 3.5), e teste independente no scratchpad (`C:\Users\guilh\AppData\Local\Temp\claude\0a824a9529cd4241\eba47ec8-d6ad-4a0a-835e-2d7b99a2b55d\scratchpad\crit.js`, `node crit.js`, Durand-Kerner próprio, 15000 polinômios abstratos k=3..8 com razões extremas e r_1 ≤ (n−1)/2): sinal errado em u_j = 0; polinômios com menos de k−2 raízes pequenas reais em (0,2r_2) = 0; max|z| ≤ 2r_2 = 0. Esse teste NÃO usa os scripts do executor. Não rodei os scripts do executor nem recontei c10.bin; confiro só as provas.

## Achados

Nenhum bloqueante. Dois menores.

1. **menor — "provado" para ω ≥ 6 pode ser vácuo, e o título diz "Todo ω".** Trecho: "ω de 5 a 9: nenhum grafo cumpre Ck" e "Para ω ≥ 6 não há teste em grafos". A prova é válida para a hipótese como escrita, mas nenhum grafo com ω ≥ 6 e a hipótese de Ck é exibido; o teorema pode ser vazio nessa faixa, e "Todo ω" sugere conteúdo que o texto não mostra. O próprio texto já admite a cobertura (seção "Cobertura"), então é rótulo, não erro. Menor conserto: acrescentar ao enunciado ou ao título uma frase "não-vacuidade para ω ≥ 6 não estabelecida".
2. **menor — comparação com Kurtz ancorada em resumo de busca.** Trecho: "É um análogo do critério de Kurtz [LIDO — resumo de busca; lá a desigualdade é estrita]". O marcador está presente e honesto (AGENTS §2.11), mas a afirmação "o papel dele passa para GS e para c_2 < n²/2" descreve o artigo de Kurtz sem o corpo ter sido lido. Menor conserto: recuar para "o resumo de busca indica…; corpo não lido", ou ler o corpo.

## Explicação rival

A rival barata é "o resultado é falso e os 0 de n ≤ 10 são acaso". Excluída por prova: cada passo abaixo foi refeito à mão; o teste abstrato independente não achou falha; e os 0 do executor só cobrem n ≤ 10, o que eu NÃO uso como sustentação. A outra rival, "GS é o que faz o trabalho e o resto é decoração", é declarada pelo próprio texto ("Quem carrega o peso é GS") e é verdade: sem GS há contraexemplo abstrato; com GS a prova fecha.

## O que não caiu

Pontos atacados (1 a 6 do pedido), todos sobreviveram:
- **Razões.** c_j² ≥ 4c_{j−1}c_{j+1} ⟺ r_{j−1} ≥ 4r_j (divisão por c_j c_{j−1} > 0). ρ_i = T_{i+1}/T_i = r_i/(2r_j) com T_i = c_i|u_j|^i, u_j = −1/(2r_j): confere. r_1 = c_2/n ≤ (n−1)/2 < r_0/2 confere.
- **ρ_0 > r_1/r_j ≥ 4.** ρ_0 = n/(2r_j) > 2r_1/(2r_j) = r_1/r_j, e r_1 ≥ 4r_2 ≥ 4r_j porque r_j ≤ r_2 para j ≥ 2. Confere. Para i ≤ j−2 (i ≥ 1) vale até ρ_i ≥ 8.
- **Somas alternadas.** Para cima: T_j − T_{j+1} + … ≥ T_j − T_{j+1} = T_j/2, pois ρ_i ≤ 1/2 e a sequência decresce. Para baixo: −T_{j−1} + (T_{j−2} − … ± T_0), parêntese alternado e estritamente decrescente começando em +, portanto > 0, com qualquer paridade do comprimento. Logo (−1)^j P(u_j) > T_j/2 − T_{j−1} ≥ 0. Confere.
- **Bordas.** j=2: o parêntese é só T_0 > 0 e ρ_1 = r_1/(2r_2) ≥ 2; confere. j=k−1: a soma para cima é T_{k−1} − T_k; confere. k=3: só j=2=k−1, uma raiz em (−∞,u_2), sinais + e −; confere.
- **Contagem de raízes pequenas.** u_{j+1} < u_j de r_{j+1} ≤ r_j/4 (j ≥ 2), com r_j > 0 até j=k−1 porque c_k > 0. Intervalos (u_{j+1},u_j), j=2..k−2, mais (−∞,u_{k−1}), disjuntos: k−3+1 = k−2 raízes distintas. Em z: (2r_{j+1},2r_j) e (0,2r_{k−1}); soma < 2(r_2+…+r_{k−1}) ≤ 2r_2(1+1/4+…) = (8/3)r_2, usando r_l ≤ r_{l−1}/4 para l ≥ 3. Confere.
- **Raiz grande.** n = c_1 = Σz_i (z_i complexos): n = Re Σ z_i ≤ Σ|z_i|, e os dois z não pequenos têm módulo ≤ λ. Se λ ≤ 2r_2: n < (8/3)r_2 + 4r_2 = (20/3)r_2; r_2 ≤ r_1/4 = c_2/(4n) ⇒ n² < (5/3)c_2 ⇒ c_2 > (3/5)n², contra c_2 ≤ n(n−1)/2 < n²/2. Confere (e estrito). Usa k ≥ 3.
- **Cor. 3.4 de Csikvári (lido no PDF).** Convenção I(G,x) = Σ(−1)^k i_k x^k (resumo e §1). P_G(x) = Σ i_k(Ḡ)x^k = I(Ḡ,−x): confere. O Cor. 3.4 afirma que o raio de convergência β de 1/I(G,z) é raiz de I e tem o menor módulo entre as raízes; a prova usa Lema 3.2(a) (coeficientes positivos, para qualquer G, sem conexidade) e Pringsheim (Lema 2.1). Com I_Cs(Ḡ,β)=0, y* = −β é raiz de P_G de menor |y|, logo z = −1/y* = 1/β > 0 tem o maior |z| = λ. Tradução correta. A Obs. 3.5 do PDF ("não excluímos que outra raiz tenha módulo β") bate com o que o texto diz; a prova de Ck só precisa de um z real positivo de módulo λ, que é o que o corolário dá. Obs. 3.3 (lacuna de Fisher: usou |ρ| > β tendo provado ≥) também confere com a nota de precedência.
- **Conjugação e multiplicidade.** O z de GS tem λ > 2r_2 > todos os k−2 pequenos (que são < 2r_2), então é distinto deles mesmo como elemento do multiconjunto; k−1 reais contados com multiplicidade, e o k-ésimo é real porque o polinômio é real (pares conjugados). O caso "z grande coincide com um pequeno" é impossível pela desigualdade estrita.
- **C4 (§6n).** x0 < x1 ⟺ t² > mq. P(x0) ≤ 1 − nt/(2q) < −1 por L0 (4q ≤ (n−3)t < nt) e P(x1) ≥ 1; o conjunto pequeno em z fica em (0,2t/m). n/4 > 2t/m via 8t ≤ 2m²/n < mn ⟸ 2m < n². Também é o caso k=4 de Ck (u_2 = x1, u_3 = x0), então a prova de Ck sozinha já cobre C4. O Bônus ω=3 também confere (3m < 2n²).
- **Escopo.** ω=k com c_k pequeno: coberto, c_{k−1}² ≥ 4c_{k−2}c_k é parte da hipótese. Grafo desconexo: coberto; GS não pede conexidade e c_2 ≤ n(n−1)/2 vale sempre. Fora do escopo declarado: unicidade (não usada) e a metade t ≥ T₋ (Fisher 1989), não reivindicada.
- **Rótulos.** "Estado: rascunho, sem parecer" é coerente com o que a tarefa pede. As seis afirmações marcadas `[relato]` estão assim marcadas e nenhuma sustenta a prova.

## Oportunidades

- Registro (não bloqueio): o argumento de Ck funciona com a hipótese enfraquecida a r_j ≤ r_{j−1}/4 só para j ≥ 2 e r_1 < r_0/2; vale perguntar se razões menores que 4 bastam com GS (pergunta de pesquisa, não conserto).
- Registro: exibir um grafo com ω = 6 que cumpra Ck, ou provar que não existe (decide a não-vacuidade do achado 1).
