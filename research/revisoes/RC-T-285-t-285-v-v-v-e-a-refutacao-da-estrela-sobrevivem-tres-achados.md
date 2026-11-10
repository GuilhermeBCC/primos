---
id: RC-T-285
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-285
ator: critico-T285-s1
severidade: menor
estado: resolvida
origem: T-285
criado_em: 2026-11-10T00:06:29-03:00
atualizado_em: 2026-11-10T00:08:24-03:00
---

# RC-T-285 — T-285 V V' V'' e a refutacao da (estrela) sobrevivem; tres achados menores
## Contrato e execução

Prometido: Proposições V, V′, V″ (§6o) e refutação da (★) (fim do §6m) do consolidado `research/labs/clique-maximo-espacos/polinomio-de-cliques-consolidado-2026-11-09.md` (cópia congelada sha256 c82e6ad7…). Critério de morte da tarefa: falha irreparável em V, V′, V″ ou no contraexemplo da (★). Medido por mim, sem reaproveitar os scripts do executor, em três scripts novos no scratchpad (`C:\Users\guilh\AppData\Local\Temp\claude\0a824a9529cd4241\eba47ec8-d6ad-4a0a-835e-2d7b99a2b55d\scratchpad\crit285.js`, `crit285b.js`, `crit285c.js`; rodados com `node <arquivo>`; motor Node do ambiente, sem `grep` envolvido):
- `crit285.js`: BigInt, k = 3..14: todo N_s inteiro; Ck vale; razão mínima j ≥ 3 = 7,999999 (k = 14); razão j = 2 de 16386,25 (k = 3) a 33554434 (k = 14); ε máximo ≤ 9,2·10⁻⁵ < 2⁻¹¹ em todos. Mesmo script: 900 grafos (moinho, árvore aleatória, anel com B ≥ 4), clique a clique por enumeração própria: 0 divergências em c_1..c_6 contra as fórmulas de V′ e V″; 2-conexos (remoção de cada vértice) = 300/300 no anel, 29/300 no moinho e 44/300 na árvore (só os de bloco único); anel com B = 3 dá c_3 = 4 contra 3 esperado (B ≥ 4 é necessário), com B = 4 dá 15 = 15.
- `crit285c.js`: os N_s dos exemplos por busca do consolidado, recomputados: união disjunta k = 6 n = 28905647 cumpre Ck; moinho k = 6 n = 480154 e n = 478562 (N_2 = 0) cumprem; anel k = 5 n = 1260 (c = 1,1260,1920,728,69,1) e k = 6 n = 478561 cumprem; a união disjunta com os N do moinho falha em j = 2 (c_2²/(c_1c_3) = 2,765) e o moinho passa (4,105): reproduzido à mão (c_1 = 712835 e 480154, c_2 = 744264, c_3 = 281011).
- `crit285b.js`: todos os 4-partidos completos com n ≤ 150, aritmética de ponto fixo BigInt (10⁶⁰), (★) calculada pela definição q ≤ xn(t − T₋) e comparada com z_B ≤ xn ≤ z_A: 24785 na janela com C4, 680 violam (★), menor n = 42 = K_{19,19,3,1} com E = xn(t−T₋) − q ≈ −2,904; 0 divergências entre (★) e a caracterização.
- Releitura passo a passo das provas contra o texto do consolidado (§6m, final; §6o, Proposições V, V′, V″). Leitura do bundle: `prova-contexto.md` lista só fontes incluídas (consolidado, 2 scripts, normas); não achei exclusão que mudaria a conclusão (pergunta 10). Não reconferi o Fato GS (Csikvári Cor. 3.4), já lido pelo corpo no RC-T-284.

## Achados

Nenhum bloqueante. Três menores.

1. **menor — "isso explica o zero em n ≤ 10" generaliza de uma família para todos os grafos.** Trecho (§6m, "Quantos"): "O menor n com violação é 42. Isso explica o zero em n ≤ 10: os contraexemplos começam bem acima." O 42 é o mínimo entre os 4-partidos completos com n ≤ 150, não entre todos os grafos com ω = 4 e C4; o zero em n ≤ 10 é um fato à parte (varredura exaustiva), e grafos fora da família podem violar a (★) com n entre 11 e 41, o que a medição não exclui. Menor conserto: trocar por "o menor n entre 4-partidos completos é 42; é compatível com o zero medido em n ≤ 10, não o prova para outras famílias".
2. **menor — razões 2,765 e 4,105 sustentadas por relato, sem comando.** Trecho (§6o, Conferência de V′): "medido pelo revisor subagente com os mesmos N do moinho de k = 6: a união disjunta falha em j = 2 (razão 2,765), e o moinho passa (4,105)". Nenhum dos 10 comandos do §8 imprime 2,765 (o executor também notou). Eu as reproduzi (ver acima: aritmética direta sobre os N e c_1 citados), então os números procedem; mas o texto os apresenta como fato com fonte "subagente", que AGENTS §2.4 não aceita como fonte regenerável. Menor conserto: citar o comando/fonte (por exemplo `node -e` com os N e c_1 = Σ sN_s) ou marcar como [relato].
3. **menor — a "refutação" da (★) é de enunciado, e o caminho curto dela depende de GS.** Trecho: "(★) ⟺ z_B ≤ x·n ≤ z_A" e "Há pelo menos dois z abaixo de x·n". O contraexemplo K_{19,19,3,1} é aritmética exata, independente de GS (P = Π(1 + a_i x) direto: P(y_R) > 0), e passa. A equivalência geral usa o §6n (raízes reais por GS) e o Lema A. Está escrito ("Mas dar esse y exige saber que as raízes são reais… o Fato GS"), então não é erro; é que o rótulo "prova curta" convive com a dependência de um fato externo sem repetir isso ao lado da equivalência. Menor conserto: acrescentar "usa o Fato GS (§6n)" ao lado de "(★) ⟺ z_B ≤ xn ≤ z_A".

## Explicação rival

Rival barata para V/V′/V″: "N_s é inteiro/Ck vale por acaso numérico (k pequeno) e quebra adiante". Excluída por prova refeita (ε_j, razão pura, j = 2) e por varredura k = 3..14 em BigInt (acima). Rival para a (★): "o contraexemplo é artefato de ponto flutuante". Excluída: refiz com 60 dígitos de ponto fixo BigInt e, à mão, P(y_R) = (1 − 19/18,899)²(1 − 3/18,899)(1 − 1/18,899) > 0; E ≈ −2,904, e 0 divergências entre a definição da (★) e a caracterização nos 24785 casos. Rival para V″: "o anel cria clique nova": só com B = 3 (verificado, c_3 sobe 1), não com B ≥ 4.

## O que não caiu

- **V.** Inteiros (expoente do numerador a(4k+3) ≥ 3a(a−1)/2 para a ≤ k−2); ε_j ≤ Σ 2^{k−(k+12)t} ≤ 2⁻¹¹ (conta de log₈ refeita: a(a−1)−b(b−1) = t(a+b−1), a+b−1 ≤ 2k−6); razão pura 8 (expoente de 8 = a²−a+1−(a²−a) = 1; M cancela); j = 2 com N_2/N_3 = M/8^{k−3} = 2^{k+12}; k = 3 (só j = 2 = k−1, c_3 = 1) coerente com 16386,25. Hipótese Ck tem grafo para todo k ≥ 3: sustentada pela aritmética (exata em BigInt até k = 14).
- **V′.** Cliques de ≥ 3 vértices são 2-conexas, logo dentro de um bloco; arestas em um bloco só; c_1 = 1 + Σ N_s(s−1); condição j = 2 só melhora quando c_1 cai. Fórmula conferida clique a clique em 900 grafos.
- **V″.** 2-conexidade (300/300 por teste direto de remoção de vértice); sem clique nova com B ≥ 4 e necessidade de B ≥ 4 (mutação B = 3); c_1 = Σ N_s(s−1).
- **(★).** Definição do §6m ("O que sobra: a janela") conferida: Q linear em t, w³ − nw² + mw − T com raiz dupla w = xn dá T₋ = x²n³(1−2x) = (9mn − 2n³ − 2D√D)/27 e Q(y_R) = −(t−T₋)/(xn)³, logo P(y_R) ≤ 0 ⟺ q ≤ xn(t−T₋). Contraexemplo: n = 42, m = 516, t = 1558, q = 1083; C4 (266256 ≥ 261744; 2427364 ≥ 2235312); janela (441 < 516 ≤ 522,67); ω = 4; sinal de E negativo. Caracterização: x ∈ [4/9, 1/2] na janela, 2t/m ≤ m/(2n) = an/2 < xn, os dois menores z ficam abaixo de xn (os dois pequenos do Lema A estão abaixo de 2r_2 e os dois menores dos quatro são ≤ eles), então o sinal é o de (1−z_A/xn)(1−z_B/xn). Bloco "O que cai e o que fica": a Redução do §6m só pede algum y ∈ (x1, 0) com P(y) ≤ 0; y = −1/z_A serve (z_A > 2t/m ⟺ y > x1) e, no contraexemplo, y = −1/19 > x1 = −516/3116.
- **Rótulos.** Estado "rascunho"; Carga de GS declarada; Sturm declarado como conferência; "não são mínimos provados" presente; precedência declara não ser afirmação de ausência; relatos de subagente marcados. Nenhuma frase de autoria indevida encontrada.

## Oportunidades

- Registro (não bloqueio): "n ≤ 10 exaustivo" vs. família 4-partida: perguntar se há violador da (★) com ω = 4, C4 e 11 ≤ n ≤ 41 fora dos multipartidos (pergunta de pesquisa; não condiciona este parecer).
- Registro: o consolidado cita ε' com k·2^{−(k+12)t}; a cota é folgada (o termo é s/2), sem consequência.
